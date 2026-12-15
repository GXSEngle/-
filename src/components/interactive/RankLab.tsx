import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import {
  applyRowOperation,
  fmt,
  isRowEchelon,
  rank,
  rowEchelonForm,
  type Matrix,
  type RowOperation,
} from '@/lib/math';
import { parseNumericAnswer } from '@/lib/grading';
import './labs-2b.css';

type PresetId = 'echelon' | 'rank2' | 'rank1' | 'zero' | 'random' | 'custom';
type OpMode = 'swap' | 'scale' | 'add';

const ROWS = 3;
const COLS = 4;
const SUBS = ['₁', '₂', '₃'];

const DEFAULT_MATRIX: Matrix = [
  [1, 2, 1, 3],
  [2, 4, 2, 6],
  [0, 1, 1, 2],
];

const ZERO_MATRIX: Matrix = Array.from({ length: ROWS }, () => new Array<number>(COLS).fill(0));

const PRESETS: Array<{ id: PresetId; label: string; matrix: Matrix }> = [
  { id: 'echelon', label: '阶梯形（满秩）', matrix: [[1, 2, 3, 4], [0, 1, 2, 3], [0, 0, 1, 2]] },
  { id: 'rank2', label: '秩 2', matrix: DEFAULT_MATRIX },
  { id: 'rank1', label: '秩 1', matrix: [[1, 2, 3, 4], [2, 4, 6, 8], [3, 6, 9, 12]] },
  { id: 'zero', label: '零矩阵', matrix: ZERO_MATRIX },
];

const SCALE_K_PRESETS: Array<{ label: string; value: number }> = [
  { label: '−1', value: -1 },
  { label: '2', value: 2 },
  { label: '1/2', value: 0.5 },
];

const ADD_K_PRESETS: Array<{ label: string; value: number }> = [
  { label: '−2', value: -2 },
  { label: '−1', value: -1 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
];

const DEFAULT_K: Record<OpMode, string> = { swap: '', scale: '2', add: '-2' };

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function randomMatrix(): Matrix {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const candidate: Matrix = Array.from({ length: ROWS }, () =>
      Array.from({ length: COLS }, () => Math.floor(Math.random() * 7) - 3),
    );
    const r = rank(candidate);
    if (r >= 2 && r <= 3 && !isRowEchelon(candidate)) return candidate;
  }
  return clone(DEFAULT_MATRIX);
}

/** Pretty r-notation, e.g. r₂ ← r₂ − 2·r₁ (lowercase subscripts, real minus sign). */
function opLabel(op: RowOperation): string {
  if (op.type === 'swap') return `r${SUBS[op.i]} ↔ r${SUBS[op.j]}`;
  if (op.type === 'scale') return `r${SUBS[op.i]} ← ${nice(op.k)}·r${SUBS[op.i]}`;
  const sign = op.k < 0 ? '−' : '+';
  const magnitude = Math.abs(op.k);
  const target = `r${SUBS[op.target]}`;
  const source = `r${SUBS[op.source]}`;
  if (Math.abs(magnitude - 1) < 1e-12) return `${target} ← ${target} ${sign} ${source}`;
  return `${target} ← ${target} ${sign} ${nice(magnitude)}·${source}`;
}

interface TimelineEntry {
  matrix: Matrix;
  op: RowOperation | null;
}

interface StaticMatrixProps {
  matrix: Matrix;
  label?: ReactNode;
  name: string;
  small?: boolean;
  cellClass?: (row: number, col: number) => string;
}

function StaticMatrix({ matrix, label, name, small = false, cellClass }: StaticMatrixProps) {
  const cols = matrix[0]?.length ?? 0;
  const desc = matrix.map((row) => row.map((value) => nice(value)).join(' ')).join('；');
  return (
    <div className="lab2b-matwrap">
      {label ? <span className="lab2b-mat-label">{label}</span> : null}
      <div className={`lab2b-mat${small ? ' lab2b-mat--sm' : ''}`} role="img" aria-label={`${name}：${desc}`}>
        <span className="lab2b-mat-bracket" aria-hidden="true" />
        <div className="lab2b-mat-grid" style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}>
          {matrix.map((row, r) =>
            row.map((value, c) => (
              <span
                key={`${r}-${c}`}
                className={`lab2b-mat-cell${cellClass ? ` ${cellClass(r, c)}` : ''}`}
              >
                {nice(value)}
              </span>
            )),
          )}
        </div>
        <span className="lab2b-mat-bracket lab2b-mat-bracket--right" aria-hidden="true" />
      </div>
    </div>
  );
}

function RowSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <select
      className="lab-select lab2b-select"
      aria-label={label}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    >
      {Array.from({ length: ROWS }, (_, i) => (
        <option key={i} value={i}>
          第 {i + 1} 行
        </option>
      ))}
    </select>
  );
}

const ROW_INDEXES = Array.from({ length: ROWS }, (_, i) => i);

export function RankLab() {
  const [timeline, setTimeline] = useState<TimelineEntry[]>(() => [
    { matrix: clone(DEFAULT_MATRIX), op: null },
  ]);
  const [cursor, setCursor] = useState(0);
  const [preset, setPreset] = useState<PresetId>('rank2');

  const [mode, setMode] = useState<OpMode>('add');
  const [swapI, setSwapI] = useState(0);
  const [swapJ, setSwapJ] = useState(1);
  const [scaleI, setScaleI] = useState(0);
  const [addTarget, setAddTarget] = useState(1);
  const [addSource, setAddSource] = useState(0);
  const [kDraft, setKDraft] = useState<string>(DEFAULT_K.add);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement>(null);

  const current = timeline[cursor].matrix;
  const currentOp = timeline[cursor].op;
  const canUndo = cursor > 0;
  const canRedo = cursor < timeline.length - 1;

  const currentRank = useMemo(() => rank(current), [current]);
  const echelon = useMemo(() => rowEchelonForm(current), [current]);
  const rowEchelonNow = useMemo(() => isRowEchelon(current), [current]);
  const consistent = currentRank === echelon.rank;

  const changedRows = useMemo<number[]>(() => {
    if (!currentOp) return [];
    if (currentOp.type === 'swap') return [currentOp.i, currentOp.j];
    if (currentOp.type === 'scale') return [currentOp.i];
    return [currentOp.target];
  }, [currentOp]);

  const kParsed = useMemo(() => parseNumericAnswer(kDraft), [kDraft]);
  const kValue = kParsed.ok && kParsed.value !== undefined ? kParsed.value : null;

  const { problem, pendingOp } = useMemo<{ problem: string | null; pendingOp: RowOperation | null }>(() => {
    if (mode === 'swap') {
      if (swapI === swapJ) {
        return { problem: '交换两行要选两个不同的行；当前两行相同，矩阵不会变化。', pendingOp: null };
      }
      return { problem: null, pendingOp: { type: 'swap', i: swapI, j: swapJ } };
    }
    if (mode === 'scale') {
      if (kDraft.trim() === '') {
        return { problem: '请输入 k（k 不能为 0）。', pendingOp: null };
      }
      if (kValue === null) {
        return { problem: 'k 需要是数字：整数、小数或分数（如 1/2、−3）。', pendingOp: null };
      }
      if (Math.abs(kValue) < 1e-12) {
        return {
          problem:
            'k 不能为 0：把一行乘 0 会把整行变成 0，这不是初等行变换，而且会改变秩（矩阵不再可逆）。',
          pendingOp: null,
        };
      }
      return { problem: null, pendingOp: { type: 'scale', i: scaleI, k: kValue } };
    }
    if (addTarget === addSource) {
      return { problem: '倍加要把一行加到另一行上；目标行与来源行不能相同。', pendingOp: null };
    }
    if (kDraft.trim() === '') {
      return { problem: '请输入 k。', pendingOp: null };
    }
    if (kValue === null) {
      return { problem: 'k 需要是数字：整数、小数或分数（如 −2、1/2）。', pendingOp: null };
    }
    if (Math.abs(kValue) < 1e-12) {
      return {
        problem: 'k = 0 时目标行不变，不构成有效的倍加操作；请取 k ≠ 0（k 可以为负）。',
        pendingOp: null,
      };
    }
    return { problem: null, pendingOp: { type: 'add', target: addTarget, source: addSource, k: kValue } };
  }, [mode, swapI, swapJ, scaleI, addTarget, addSource, kDraft, kValue]);

  const entries = timeline.slice(1, cursor + 1);

  // Keep the newest log entry in view after applying / redoing.
  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [cursor, timeline.length]);

  const resetTimeline = (matrix: Matrix) => {
    setTimeline([{ matrix: clone(matrix), op: null }]);
    setCursor(0);
    setRuntimeError(null);
  };

  const loadPreset = (id: PresetId) => {
    const found = PRESETS.find((item) => item.id === id);
    if (!found) return;
    resetTimeline(found.matrix);
    setPreset(id);
  };

  const randomize = () => {
    resetTimeline(randomMatrix());
    setPreset('random');
  };

  const resetAll = () => {
    resetTimeline(DEFAULT_MATRIX);
    setPreset('rank2');
    setMode('add');
    setSwapI(0);
    setSwapJ(1);
    setScaleI(0);
    setAddTarget(1);
    setAddSource(0);
    setKDraft(DEFAULT_K.add);
  };

  const handleMatrixEdit = (next: Matrix) => {
    resetTimeline(next);
    setPreset('custom');
  };

  const switchMode = (next: OpMode) => {
    if (next === mode) return;
    setMode(next);
    setRuntimeError(null);
    if (next === 'scale') setKDraft(DEFAULT_K.scale);
    if (next === 'add') setKDraft(DEFAULT_K.add);
  };

  const handleKChange = (text: string) => {
    setKDraft(text);
    setRuntimeError(null);
  };

  const applyOperation = () => {
    if (!pendingOp) return;
    try {
      const next = applyRowOperation(current, pendingOp);
      const nextTimeline: TimelineEntry[] = [
        ...timeline.slice(0, cursor + 1),
        { matrix: next, op: pendingOp },
      ];
      setTimeline(nextTimeline);
      setCursor(nextTimeline.length - 1);
      setRuntimeError(null);
    } catch (error) {
      setRuntimeError(error instanceof Error ? error.message : '行变换无法执行。');
    }
  };

  const undo = () => {
    setCursor((value) => Math.max(0, value - 1));
    setRuntimeError(null);
  };

  const redo = () => {
    setCursor((value) => Math.min(timeline.length - 1, value + 1));
    setRuntimeError(null);
  };

  const handleKKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (pendingOp) applyOperation();
    }
  };

  const previewLabel = pendingOp ? opLabel(pendingOp) : null;
  const kPresets = mode === 'scale' ? SCALE_K_PRESETS : mode === 'add' ? ADD_K_PRESETS : [];
  const showK = mode !== 'swap';

  const pivotClass = (r: number, c: number): string => {
    if (r < echelon.pivots.length && echelon.pivots[r] === c) return 'is-pivot';
    return '';
  };

  const changedText =
    changedRows.length === 0
      ? null
      : changedRows.length === 1
        ? `第 ${changedRows[0] + 1} 行`
        : `${changedRows.map((row) => `第 ${row + 1} 行`).join('、')}`;

  return (
    <LabFrame
      experiment="2.8"
      title="矩阵秩实验室：用行变换把矩阵化成阶梯形"
      subtitle={
        <>
          对 3×4 矩阵做三种初等行变换，观察哪些行在变、秩是否改变；随时检查当前是否为行阶梯形，并和自动化出的阶梯形对照。
          支持撤销 / 重做。
        </>
      }
      observation={
        <>
          <p>
            哪种行变换会改变秩？试着把默认矩阵化成行阶梯形，数一数非零行的个数；再想想能不能通过行变换把秩 2 变成秩 3，或者把秩变成
            0。把「某行乘 k」的 k 填成 0，看看它为什么被禁止。
          </p>
          <p>
            小任务：依次执行 <M>{String.raw`r_2\leftarrow r_2-2r_1`}</M>、交换 <M>{String.raw`r_2`}</M> 与{' '}
            <M>{String.raw`r_3`}</M>，观察秩与「是否行阶梯形」的变化；再撤销两步、重做一步。为什么「倍加」和「倍乘非零
            k」不会改变秩，而「某行乘 0」会？
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab2b-toolbar">
        <span className="lab2b-toolbar-label">示例</span>
        <div className="lab2b-toolgroup">
          {PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="lab-btn"
              aria-pressed={preset === item.id}
              onClick={() => loadPreset(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button type="button" className="lab-btn" aria-pressed={preset === 'random'} onClick={randomize}>
            随机
          </button>
        </div>
        <span className="lab2b-spacer" aria-hidden="true" />
        <div className="lab2b-toolgroup lab2b-toolgroup--actions">
          <button
            type="button"
            className="lab-btn"
            onClick={undo}
            disabled={!canUndo}
            title="撤销上一步行变换"
          >
            撤销
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={redo}
            disabled={!canRedo}
            title="重做被撤销的行变换"
          >
            重做
          </button>
          <button type="button" className="lab-btn" onClick={resetAll}>
            重置
          </button>
        </div>
      </div>

      <div className="lab2b-rank-top">
        <div className="lab2b-rank-editorcol">
          <div className="lab2b-rank-editorpanel">
            <div className="lab2b-editor-head">
              <span>当前矩阵（3×4）</span>
              <span className="lab2b-hint lab2b-inline-hint">
                可直接改格子（会清空操作记录）；其余操作请用行变换
              </span>
            </div>
            <div className="lab2b-rank-editor">
              <MatrixEditor value={current} onChange={handleMatrixEdit} ariaLabel="当前矩阵" />
              <div className="lab2b-rank-ov" aria-hidden="true">
                {changedRows.map((row) => (
                  <span
                    key={row}
                    className="lab2b-rank-band"
                    style={{
                      top: `calc((100% - 6px) * ${row} / 3 + ${row * 3}px)`,
                      height: 'calc((100% - 6px) / 3)',
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="lab2b-rank-changed">
              <span className="lab2b-swatch lab2b-swatch--changed" aria-hidden="true" />
              {changedText ? (
                <>
                  高亮 = 最近一次操作改变的行：<strong>{changedText}</strong>
                </>
              ) : (
                <>高亮 = 最近一次操作改变的行。执行一次行变换后，变化的行会在这里亮起来。</>
              )}
            </div>
          </div>
        </div>

        <div className="lab2b-rank-statuscol">
          <div className="lab-stats lab2b-rank-stats">
            <div className="lab-stat">
              <span className="lab-stat-label">是否行阶梯形</span>
              <span className={`lab-stat-value ${rowEchelonNow ? 'lab-stat-value--teal' : 'lab-stat-value--rust'}`}>
                {rowEchelonNow ? '是' : '否'}
              </span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">秩 r(A)</span>
              <span className="lab-stat-value lab-stat-value--teal">{currentRank}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">自动阶梯形非零行数</span>
              <span className="lab-stat-value">{echelon.rank}</span>
            </div>
          </div>
          <div className="lab2b-rank-eq">
            <span>
              <M>{String.raw`r(A)`}</M> = <strong>{currentRank}</strong>；自动行阶梯形有{' '}
              <strong>{echelon.rank}</strong> 个非零行
            </span>
            <span className={`lab2b-badge ${consistent ? 'is-ok' : 'is-bad'}`}>
              {consistent ? '✓ 两者一致' : '✗ 不一致'}
            </span>
          </div>

          <div className="lab2b-rank-echelon">
            <div className="lab2b-block-head">
              <span>自动行阶梯形（参考）</span>
              <span className="lab2b-hint lab2b-inline-hint">由 rowEchelonForm 算出；主元已标出</span>
            </div>
            <div className="lab2b-scroll">
              <StaticMatrix
                matrix={echelon.matrix}
                name="自动行阶梯形"
                label="自动化的行阶梯形"
                cellClass={pivotClass}
              />
            </div>
            <div className="lab2b-rank-echelon-legend">
              <span className="lab2b-legend-item">
                <span className="lab2b-swatch lab2b-swatch--pivot" aria-hidden="true" />
                主元（每行第一个非零元）
              </span>
              <span>{echelon.pivots.length ? `主元列：第 ${echelon.pivots.map((p) => p + 1).join('、')} 列` : '无主元'}</span>
            </div>
            <p className="lab2b-hint lab2b-mt-xs">
              {rowEchelonNow
                ? '当前矩阵本身已经是行阶梯形：直接数非零行，就是秩。'
                : '当前矩阵还不是行阶梯形：可以继续用行变换消元，也可以参考这个自动结果。行变换不改变秩，所以它的非零行数始终等于 r(A)。'}
            </p>
          </div>
        </div>
      </div>

      <div className="lab2b-rank-work">
        <div className="lab2b-rank-opcol">
          <div className="lab2b-ops">
            <div className="lab2b-block-head">
              <span>选择一种初等行变换</span>
              <span className="lab2b-hint">只对左边「当前矩阵」操作</span>
            </div>
            <div className="lab2b-oprow">
              <div className="segmented" role="group" aria-label="选择行变换类型">
                <button
                  type="button"
                  className={mode === 'swap' ? 'is-active' : ''}
                  aria-pressed={mode === 'swap'}
                  onClick={() => switchMode('swap')}
                >
                  交换两行
                </button>
                <button
                  type="button"
                  className={mode === 'scale' ? 'is-active' : ''}
                  aria-pressed={mode === 'scale'}
                  onClick={() => switchMode('scale')}
                >
                  某行乘 k
                </button>
                <button
                  type="button"
                  className={mode === 'add' ? 'is-active' : ''}
                  aria-pressed={mode === 'add'}
                  onClick={() => switchMode('add')}
                >
                  某行加另一行 k 倍
                </button>
              </div>
            </div>

            {mode === 'swap' ? (
              <div className="lab2b-oprow">
                <span className="lab2b-field-label">交换</span>
                <RowSelect label="交换的第一个行号" value={swapI} onChange={setSwapI} />
                <span className="lab2b-field-label">与</span>
                <RowSelect label="交换的第二个行号" value={swapJ} onChange={setSwapJ} />
              </div>
            ) : null}

            {mode === 'scale' ? (
              <div className="lab2b-oprow">
                <span className="lab2b-field-label">把</span>
                <RowSelect label="要倍乘的行" value={scaleI} onChange={setScaleI} />
                <span className="lab2b-field-label">乘 k（k ≠ 0）</span>
              </div>
            ) : null}

            {mode === 'add' ? (
              <div className="lab2b-oprow">
                <span className="lab2b-field-label">把</span>
                <RowSelect label="倍加的目标行" value={addTarget} onChange={setAddTarget} />
                <span className="lab2b-field-label">加上</span>
                <RowSelect label="倍加的来源行" value={addSource} onChange={setAddSource} />
                <span className="lab2b-field-label">的 k 倍</span>
              </div>
            ) : null}

            {showK ? (
              <div className="lab2b-oprow">
                <span className="lab2b-field-label">k =</span>
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  spellCheck={false}
                  className="lab-input lab2b-kinput"
                  aria-label={mode === 'scale' ? '倍乘系数 k' : '倍加系数 k'}
                  placeholder="k"
                  value={kDraft}
                  onChange={(event) => handleKChange(event.target.value)}
                  onKeyDown={handleKKeyDown}
                  aria-invalid={kValue === null || Math.abs(kValue) < 1e-12}
                />
                <div className="lab2b-ksets" role="group" aria-label="k 的常用取值">
                  {kPresets.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="lab-btn"
                      aria-pressed={kValue !== null && Math.abs(kValue - item.value) < 1e-12}
                      onClick={() => handleKChange(item.label)}
                    >
                      k = {item.label}
                    </button>
                  ))}
                </div>
                {mode === 'scale' ? (
                  <span className="lab2b-hint">k 可输入分数（如 1/2）或负数；k = 1 时这一行不变。</span>
                ) : (
                  <span className="lab2b-hint">k 可以为负（相当于减去）；k = 0 不执行。</span>
                )}
              </div>
            ) : null}

            {problem ? (
              <p className="lab-error lab2b-error" role="alert">
                {problem}
              </p>
            ) : null}
            {runtimeError ? (
              <p className="lab-error lab2b-error" role="alert">
                {runtimeError}
              </p>
            ) : null}

            <div className="lab2b-apply-row">
              <button
                type="button"
                className="lab-btn lab-btn--primary"
                onClick={applyOperation}
                disabled={!pendingOp}
              >
                执行行变换
              </button>
              {previewLabel ? (
                <span className="lab2b-hint">
                  将要执行：<strong className="lab2b-op-preview">{previewLabel}</strong>
                </span>
              ) : (
                <span className="lab2b-hint">修正上面的问题后就可以执行。</span>
              )}
            </div>
          </div>
        </div>

        <div className="lab2b-rank-logcol">
          <div className="lab2b-log-panel">
            <div className="lab2b-block-head">
              <span>操作记录</span>
              <span className="lab2b-hint lab2b-inline-hint">
                {entries.length > 0 ? `已记录 ${entries.length} 步` : '还没有操作'}
                {cursor < timeline.length - 1 ? `；有 ${timeline.length - 1 - cursor} 步已撤销，可重做` : ''}
              </span>
            </div>
            <div className="lab2b-log-scroll" ref={logRef}>
              {entries.length === 0 ? (
                <div className="lab2b-log-empty">
                  还没有行变换。选一种操作并点「执行行变换」，每一步都会记录在这里（附操作后的矩阵）。撤销后可以用「重做」恢复。
                </div>
              ) : (
                <ol className="lab2b-log">
                  {entries.map((entry, index) => (
                    <li
                      key={index}
                      className={`lab2b-log-item${index === entries.length - 1 ? ' is-latest' : ''}`}
                    >
                      <span className="lab2b-log-idx">{index + 1}</span>
                      <span className="lab2b-log-op">{entry.op ? opLabel(entry.op) : '初始矩阵'}</span>
                      <span className="lab2b-log-meta">操作后</span>
                      <span className="lab2b-log-mini">
                        <StaticMatrix
                          matrix={entry.matrix}
                          small
                          name={`第 ${index + 1} 步操作后的矩阵`}
                        />
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <div className="lab2b-history-note">
              每一步都是初等行变换（可逆），所以秩始终不变；把矩阵化成行阶梯形后，数非零行就得到秩。
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
