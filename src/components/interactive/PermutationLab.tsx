import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowLeft, ArrowRight, Dices, RotateCcw } from 'lucide-react';
import { M } from '@/components/ui/Tex';
import { inversionCount, inversionPairs } from '@/lib/math';
import { LabFrame } from './LabFrame';
import './labs-a.css';

const LENGTHS = [4, 5, 6] as const;
type PermLength = (typeof LENGTHS)[number];

/** Sample permutations (never the exam-paper permutation 134782695). */
const SAMPLE: Record<PermLength, number[]> = {
  4: [3, 1, 4, 2],
  5: [2, 5, 1, 4, 3],
  6: [3, 6, 1, 5, 2, 4],
};

const DEFAULT_LENGTH: PermLength = 5;

const ARC_HEIGHT = 62;
const ARC_BASE = 56;

type ViewMode = 'arcs' | 'contrib';

interface PosPair {
  i: number;
  j: number;
  a: number;
  b: number;
}

function identity(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i + 1);
}

function shufflePermutation(n: number): number[] {
  const arr = identity(n);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function arcPath(x1: number, x2: number, span: number): string {
  const lift = 18 + span * 10;
  const controlY = ARC_BASE - lift;
  return `M ${x1} ${ARC_BASE} C ${x1} ${controlY}, ${x2} ${controlY}, ${x2} ${ARC_BASE}`;
}

const announcements: Announcements = {
  onDragStart: ({ active }) => `已拿起数字 ${active.id}。用左右方向键移动，按空格放下，按 Esc 取消。`,
  onDragOver: ({ active, over }) =>
    over ? `数字 ${active.id} 移到数字 ${over.id} 的位置。` : `数字 ${active.id} 不在任何位置上。`,
  onDragEnd: ({ active, over }) =>
    over ? `数字 ${active.id} 已放到数字 ${over.id} 的位置。` : `数字 ${active.id} 已放下。`,
  onDragCancel: ({ active }) => `已取消移动数字 ${active.id}。`,
};

interface PermTileProps {
  value: number;
  index: number;
  selected: boolean;
  linked: boolean;
  muted: boolean;
  showContrib: boolean;
  contrib: number;
  onSelect: (index: number) => void;
}

function PermTile({ value, index, selected, linked, muted, showContrib, contrib, onSelect }: PermTileProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: String(value),
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const classNames = [
    'labsa-tile-wrap',
    isDragging ? 'is-dragging' : '',
    muted ? 'is-muted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={setNodeRef} style={style} className={classNames}>
      <button
        type="button"
        {...attributes}
        {...listeners}
        className={`labsa-tile${selected ? ' is-selected' : ''}${linked && !selected ? ' is-linked' : ''}`}
        aria-pressed={selected}
        aria-label={`第 ${index + 1} 位：数字 ${value}${
          showContrib ? `，后面有 ${contrib} 个数比它小` : ''
        }。点击可选中或交换，也可以拖动，或按空格后用方向键移动。`}
        onClick={() => onSelect(index)}
      >
        <span className="labsa-tile-value">{value}</span>
        {showContrib ? (
          <span className="labsa-tile-badge" aria-hidden="true">
            {contrib}
          </span>
        ) : null}
      </button>
      <span className="labsa-tile-pos" aria-hidden="true">
        {index + 1}
      </span>
    </div>
  );
}

export function PermutationLab() {
  const [length, setLength] = useState<PermLength>(DEFAULT_LENGTH);
  const [perm, setPerm] = useState<number[]>(() => [...SAMPLE[DEFAULT_LENGTH]]);
  const [mode, setMode] = useState<ViewMode>('arcs');
  const [selected, setSelected] = useState<number | null>(null);
  const [hoverPair, setHoverPair] = useState<[number, number] | null>(null);
  const [focusRow, setFocusRow] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [centers, setCenters] = useState<number[]>([]);

  const rowRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const lastDragEndRef = useRef(0);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const pairs = useMemo(() => inversionPairs(perm), [perm]);
  const tau = useMemo(() => inversionCount(perm), [perm]);
  const sign = tau % 2 === 0 ? 1 : -1;
  const maxTau = (length * (length - 1)) / 2;

  /** Inversion pairs with position indices, ordered left-to-right. */
  const posPairs = useMemo<PosPair[]>(() => {
    const posOf = new Map<number, number>();
    perm.forEach((value, index) => posOf.set(value, index));
    return pairs
      .map(([a, b]) => ({ i: posOf.get(a) ?? 0, j: posOf.get(b) ?? 0, a, b }))
      .sort((x, y) => x.i - y.i || x.j - y.j);
  }, [pairs, perm]);

  /** c_i = how many entries to the right of position i are smaller than p_i. */
  const contributions = useMemo(
    () => perm.map((value, i) => perm.slice(i + 1).filter((other) => other < value).length),
    [perm],
  );

  const clearTransient = useCallback(() => {
    setSelected(null);
    setHoverPair(null);
    setFocusRow(null);
  }, []);

  const measure = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const rowRect = row.getBoundingClientRect();
    const nodes = Array.from(row.querySelectorAll<HTMLElement>('.labsa-tile-wrap'));
    setCenters(
      nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return Math.round((rect.left - rowRect.left + rect.width / 2) * 10) / 10;
      }),
    );
  }, []);

  useEffect(() => {
    measure();
    const row = rowRef.current;
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && row) {
      observer = new ResizeObserver(() => measure());
      observer.observe(row);
    }
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, perm, length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
        setHoverPair(null);
        setFocusRow(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const changeLength = (next: PermLength) => {
    setLength(next);
    setPerm([...SAMPLE[next]]);
    clearTransient();
  };

  const resetToIdentity = () => {
    setPerm(identity(length));
    clearTransient();
  };

  const randomize = () => {
    let next = shufflePermutation(length);
    for (let attempt = 0; attempt < 24; attempt += 1) {
      if (inversionCount(next) > 0 && next.join(',') !== perm.join(',')) break;
      next = shufflePermutation(length);
    }
    setPerm(next);
    clearTransient();
  };

  const handleSelect = (index: number) => {
    if (draggingRef.current || Date.now() - lastDragEndRef.current < 320) return;
    setHoverPair(null);
    setFocusRow(null);
    if (selected === null) {
      setSelected(index);
      return;
    }
    if (selected === index) {
      setSelected(null);
      return;
    }
    const from = selected;
    setPerm((prev) => {
      const next = [...prev];
      [next[from], next[index]] = [next[index], next[from]];
      return next;
    });
    setSelected(null);
  };

  const moveSelected = (direction: -1 | 1) => {
    if (selected === null) return;
    const target = selected + direction;
    if (target < 0 || target >= perm.length) return;
    const from = selected;
    setPerm((prev) => {
      const next = [...prev];
      [next[from], next[target]] = [next[target], next[from]];
      return next;
    });
    setSelected(target);
  };

  const handleDragStart = (_event: DragStartEvent) => {
    draggingRef.current = true;
    setDragging(true);
    clearTransient();
  };

  const handleDragEnd = (event: DragEndEvent) => {
    draggingRef.current = false;
    lastDragEndRef.current = Date.now();
    setDragging(false);
    const { active, over } = event;
    if (over && String(active.id) !== String(over.id)) {
      setPerm((prev) => {
        const oldIndex = prev.findIndex((value) => String(value) === String(active.id));
        const newIndex = prev.findIndex((value) => String(value) === String(over.id));
        if (oldIndex < 0 || newIndex < 0) return prev;
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
    clearTransient();
  };

  const handleDragCancel = () => {
    draggingRef.current = false;
    lastDragEndRef.current = Date.now();
    setDragging(false);
    clearTransient();
  };

  const hasActive = selected !== null || hoverPair !== null || focusRow !== null;

  /** Positions that should stand out while a tile, a pair or a contribution row is active. */
  const linkedPositions = useMemo(() => {
    const linked = new Set<number>();
    if (selected !== null) {
      linked.add(selected);
      posPairs.forEach((pair) => {
        if (pair.i === selected || pair.j === selected) {
          linked.add(pair.i);
          linked.add(pair.j);
        }
      });
    }
    if (hoverPair) {
      linked.add(hoverPair[0]);
      linked.add(hoverPair[1]);
    }
    if (focusRow !== null) {
      linked.add(focusRow);
      posPairs.forEach((pair) => {
        if (pair.i === focusRow) linked.add(pair.j);
      });
    }
    return linked;
  }, [selected, hoverPair, focusRow, posPairs]);

  const pairKey = hoverPair ? `${hoverPair[0]}-${hoverPair[1]}` : null;

  const summary = (
    <>
      <p>
        拖动任意数字重排，或者先点一个数、再点另一个数把它俩交换。上面的弧线连接每一对逆序对
        （左边大、右边小的数对），把鼠标或键盘焦点移到某个数、某条逆序对或“贡献表”的某一行上，相关的连线会高亮。
      </p>
      <p>
        <strong>小任务：</strong>① 任意交换两个数，逆序数 <M>{String.raw`\tau`}</M>{' '}
        的奇偶性会改变吗？② 让逆序对恰好有 3 个；③ 让 <M>{String.raw`\tau=0`}</M>，这时排列长什么样？
      </p>
    </>
  );

  return (
    <LabFrame
      experiment="1.1"
      title="排列操作器：逆序对、逆序数与奇偶性"
      subtitle="被拖动的数字会改变排列；逆序对、逆序数 τ 和 (−1)^τ 都从当前排列实时算出。"
      observation={summary}
    >
      <div className="labsa-toolbar">
        <div className="labsa-toolgroup">
          <span className="labsa-control-label">长度 n</span>
          <div className="segmented" role="group" aria-label="排列长度">
            {LENGTHS.map((len) => (
              <button
                key={len}
                type="button"
                className={length === len ? 'is-active' : ''}
                aria-pressed={length === len}
                onClick={() => changeLength(len)}
              >
                {len}
              </button>
            ))}
          </div>
        </div>
        <div className="labsa-toolgroup">
          <span className="labsa-control-label">视图</span>
          <div className="segmented" role="group" aria-label="显示方式">
            <button
              type="button"
              className={mode === 'arcs' ? 'is-active' : ''}
              aria-pressed={mode === 'arcs'}
              onClick={() => {
                setMode('arcs');
                setFocusRow(null);
              }}
            >
              逆序对连线
            </button>
            <button
              type="button"
              className={mode === 'contrib' ? 'is-active' : ''}
              aria-pressed={mode === 'contrib'}
              onClick={() => {
                setMode('contrib');
                setHoverPair(null);
              }}
            >
              每个数的贡献
            </button>
          </div>
        </div>
        <div className="labsa-toolgroup labs-a-toolgroup--actions">
          <button type="button" className="lab-btn" onClick={randomize}>
            <Dices size={14} aria-hidden="true" /> 随机排列
          </button>
          <button type="button" className="lab-btn" onClick={resetToIdentity}>
            <RotateCcw size={14} aria-hidden="true" /> 重置为升序
          </button>
        </div>
      </div>

      <div className="labsa-perm-stage">
        <svg
          className={`labsa-arc-svg${dragging ? ' is-hidden' : ''}`}
          width="100%"
          height={ARC_HEIGHT}
          aria-hidden="true"
          focusable="false"
        >
          {centers.length === perm.length
            ? posPairs.map((pair) => {
                const key = `${pair.i}-${pair.j}`;
                const isHovered = pairKey === key;
                const isSelected = selected !== null && (pair.i === selected || pair.j === selected);
                const isRowFocus = focusRow !== null && pair.i === focusRow;
                const focused = isHovered || isSelected || isRowFocus;
                const dimmed = hasActive && !focused;
                const x1 = centers[pair.i];
                const x2 = centers[pair.j];
                if (x1 === undefined || x2 === undefined) return null;
                return (
                  <g
                    key={key}
                    className={`labsa-arc${focused ? ' is-focus' : ''}${dimmed ? ' is-dim' : ''}`}
                  >
                    <path d={arcPath(x1, x2, pair.j - pair.i)} />
                    <circle cx={x1} cy={ARC_BASE} r={2.4} />
                    <circle cx={x2} cy={ARC_BASE} r={2.4} />
                  </g>
                );
              })
            : null}
          {tau === 0 ? (
            <text x="50%" y={34} textAnchor="middle" className="labsa-arc-empty">
              没有逆序对：这是自然排列
            </text>
          ) : null}
        </svg>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          accessibility={{ announcements }}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <SortableContext items={perm.map(String)} strategy={horizontalListSortingStrategy}>
            <div className="labsa-tiles" ref={rowRef}>
              {perm.map((value, index) => (
                <PermTile
                  key={value}
                  value={value}
                  index={index}
                  selected={selected === index}
                  linked={linkedPositions.has(index)}
                  muted={hasActive && !linkedPositions.has(index)}
                  showContrib={mode === 'contrib'}
                  contrib={contributions[index] ?? 0}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
        <div className="labsa-tile-legend" aria-hidden="true">
          <span>数字 = 排列中的元素</span>
          <span>下方小字 = 位置</span>
          {mode === 'contrib' ? <span>右上角小数字 = 该数的贡献 cᵢ</span> : null}
        </div>
      </div>

      <div className={`labsa-selection-bar${selected !== null ? ' is-active' : ''}`}>
        {selected !== null ? (
          <>
            <span className="labsa-selection-text" aria-live="polite">
              已选中 <strong>{perm[selected]}</strong>（第 {selected + 1} 位）：再点另一个数即可交换，或用按钮左右移动。
            </span>
            <span className="labsa-selection-actions">
              <button
                type="button"
                className="lab-btn lab-btn--sm"
                onClick={() => moveSelected(-1)}
                disabled={selected === 0}
                aria-label="把选中的数左移一位"
              >
                <ArrowLeft size={13} aria-hidden="true" /> 左移
              </button>
              <button
                type="button"
                className="lab-btn lab-btn--sm"
                onClick={() => moveSelected(1)}
                disabled={selected === perm.length - 1}
                aria-label="把选中的数右移一位"
              >
                右移 <ArrowRight size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lab-btn lab-btn--sm lab-btn--ghost"
                onClick={() => setSelected(null)}
              >
                取消
              </button>
            </span>
          </>
        ) : (
          <span className="labsa-selection-text">
            拖住数字可重排；先点一个数、再点另一个数即可交换。键盘：按空格拿起数字，方向键移动，再按空格放下（Esc 取消）。
          </span>
        )}
      </div>

      <div className="lab-stats labs-a-perm-stats">
        <div className="lab-stat">
          <span className="lab-stat-label">逆序数 τ</span>
          <span className="lab-stat-value">{tau}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">奇偶性</span>
          <span className={`lab-stat-value ${sign === 1 ? 'lab-stat-value--teal' : 'lab-stat-value--rust'}`}>
            {sign === 1 ? '偶排列' : '奇排列'}
          </span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">符号 (−1)^τ</span>
          <span className={`lab-stat-value ${sign === 1 ? 'lab-stat-value--teal' : 'lab-stat-value--rust'}`}>
            {sign === 1 ? '+1' : '−1'}
          </span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">最大可能逆序数</span>
          <span className="lab-stat-value">
            {maxTau}
            <span className="labsa-stat-note"> = {length}({length}−1)/2</span>
          </span>
        </div>
      </div>

      <p className="labsa-formula-line">
        <M>{String.raw`\tau(${perm.join('')}) = ${tau}`}</M>
        <span className="labsa-formula-sep" aria-hidden="true">·</span>
        <M>{String.raw`(-1)^{\tau} = (-1)^{${tau}} = ${sign === 1 ? '1' : '-1'}`}</M>
        <span className="labsa-formula-sep" aria-hidden="true">·</span>
        <span>
          当前是{sign === 1 ? '偶' : '奇'}排列
        </span>
      </p>

      {mode === 'arcs' ? (
        <div className="labsa-pair-panel">
          <div className="labsa-panel-head">
            <span className="labsa-panel-title">逆序对列表（左边数 &gt; 右边数）</span>
            <span className="labsa-panel-count">共 {tau} 对</span>
          </div>
          {posPairs.length === 0 ? (
            <p className="labsa-empty">
              没有逆序对：这是自然排列 1 2 … {length}，所以 τ = 0，是偶排列。
            </p>
          ) : (
            <div className="labsa-pairs">
              {posPairs.map((pair) => {
                const key = `${pair.i}-${pair.j}`;
                const isHovered = pairKey === key;
                const isSelected = selected !== null && (pair.i === selected || pair.j === selected);
                return (
                  <button
                    key={key}
                    type="button"
                    className={`labsa-pair${isHovered || isSelected ? ' is-active' : ''}`}
                    onMouseEnter={() => setHoverPair([pair.i, pair.j])}
                    onMouseLeave={() => setHoverPair((current) => (current && current[0] === pair.i && current[1] === pair.j ? null : current))}
                    onFocus={() => setHoverPair([pair.i, pair.j])}
                    onBlur={() => setHoverPair((current) => (current && current[0] === pair.i && current[1] === pair.j ? null : current))}
                    onClick={() => setHoverPair([pair.i, pair.j])}
                    aria-label={`逆序对 (${pair.a}, ${pair.b})：第 ${pair.i + 1} 位的 ${pair.a} 大于第 ${pair.j + 1} 位的 ${pair.b}`}
                  >
                    ({pair.a}, {pair.b})
                  </button>
                );
              })}
            </div>
          )}
          <p className="lab-hint labs-a-pairs-hint">
            每个逆序对写成 (左边的大数, 右边的小数)；把焦点移到某一对上，可以看它在图中对应的弧线。数逆序数时，按“每个数后面比它小的数”来数，正好不重不漏。
          </p>
        </div>
      ) : (
        <div className="labsa-pair-panel">
          <div className="labsa-panel-head">
            <span className="labsa-panel-title">每个数的贡献 cᵢ（后面比它小的数的个数）</span>
            <span className="labsa-panel-count">Σ cᵢ = {tau}</span>
          </div>
          <div className="labsa-contrib">
            <div className="labsa-contrib-row is-head" aria-hidden="true">
              <span>位置</span>
              <span>数值</span>
              <span>后面比它小的数</span>
              <span className="labsa-contrib-count">个数</span>
            </div>
            {perm.map((value, i) => {
              const smaller = perm.slice(i + 1).filter((other) => other < value);
              const count = contributions[i] ?? 0;
              return (
                <button
                  key={`${i}-${value}`}
                  type="button"
                  className={`labsa-contrib-row${focusRow === i ? ' is-active' : ''}`}
                  onMouseEnter={() => setFocusRow(i)}
                  onMouseLeave={() => setFocusRow((current) => (current === i ? null : current))}
                  onFocus={() => setFocusRow(i)}
                  onBlur={() => setFocusRow((current) => (current === i ? null : current))}
                  onClick={() => setFocusRow(i)}
                  aria-label={`第 ${i + 1} 位的 ${value}：后面比它小的数${
                    smaller.length ? `是 ${smaller.join('、')}` : '没有'
                  }，贡献 ${count} 个逆序对`}
                >
                  <span className="labsa-contrib-pos">第 {i + 1} 位</span>
                  <span className="labsa-contrib-value">{value}</span>
                  <span className="labsa-contrib-smaller">
                    {smaller.length ? smaller.join('、') : <span className="labsa-contrib-none">无</span>}
                  </span>
                  <span className="labsa-contrib-count">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="labsa-contrib-total">
            <span>把最后一列相加：</span>
            <span className="labsa-contrib-sum">
              {contributions.join(' + ')} = {tau} = τ
            </span>
          </div>
          <p className="lab-hint labs-a-pairs-hint">
            把鼠标或键盘焦点移到某一行：该数以及所有“在它后面且比它小”的数会在图中高亮，对应的弧线也随之点亮。注意最后一个数的贡献总是 0。
          </p>
        </div>
      )}
    </LabFrame>
  );
}
