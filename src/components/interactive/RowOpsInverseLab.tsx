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
  determinant,
  elementaryMatrix,
  fmt,
  identity,
  inverse,
  isIdentityMatrix,
  matrixEqual,
  multiplyMatrices,
  rank,
  verifyInverse,
  type Matrix,
  type RowOperation,
} from '@/lib/math';
import { parseNumericAnswer } from '@/lib/grading';
import './labs-2b.css';

type PresetId = 'invertible' | 'singular' | 'identity' | 'random' | 'custom';
type OpMode = 'swap' | 'scale' | 'add';

const ROWS = 3;
const SUBS = ['₁', '₂', '₃'];
const DET_EPS = 1e-9;

const DEFAULT_A: Matrix = [
  [1, 2, 1],
  [1, 3, 2],
  [2, 5, 4],
];

const SINGULAR_A: Matrix = [
  [1, 2, 3],
  [0, 1, 4],
  [1, 3, 7],
];

const PRESETS: Array<{ id: PresetId; label: string; matrix: Matrix }> = [
  { id: 'invertible', label: '可逆整数', matrix: DEFAULT_A },
  { id: 'singular', label: '奇异（|A|=0）', matrix: SINGULAR_A },
  { id: 'identity', label: '单位阵 E', matrix: identity(3) },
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

const DEFAULT_K: Record<OpMode, string> = { swap: '', scale: '2', add: '-1' };

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

/** Build [A | E] from a 3×3 matrix A. */
function augment(a: Matrix): Matrix {
  const e = identity(ROWS);
  return a.map((row, i) => [...row, ...e[i]]);
}

function leftOf(aug: Matrix): Matrix {
  return aug.map((row) => row.slice(0, 3));
}

function rightOf(aug: Matrix): Matrix {
  return aug.map((row) => row.slice(3));
}

function randomInvertible3(): Matrix {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const candidate: Matrix = Array.from({ length: 3 }, () =>
      Array.from({ length: 3 }, () => Math.floor(Math.random() * 5) - 2),
    );
    const det = determinant(candidate);
    if (Math.abs(det) > DET_EPS && Math.abs(det) <= 24) return candidate;
  }
  return clone(DEFAULT_A);
}

/** Pretty r-notation, e.g. r₂ ← r₂ − r₁. */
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

interface AugEntry {
  aug: Matrix;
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

/** A 3×6 augmented matrix rendered as [A′ | E′] with a dashed divider. */
function AugmentedGrid({
  aug,
  changedRows,
  leftIsIdentity,
}: {
  aug: Matrix;
  changedRows: number[];
  leftIsIdentity: boolean;
}) {
  const left = leftOf(aug);
  const right = rightOf(aug);
  const desc = `左半 ${left.map((row) => row.map((v) => nice(v)).join(' ')).join('；')}；右半 ${right
    .map((row) => row.map((v) => nice(v)).join(' '))
    .join('；')}`;
  return (
    <div className="lab2b-augwrap">
      <div className="lab2b-aug" role="img" aria-label={`增广矩阵：${desc}`}>
        <span className="lab2b-aug-bracket" aria-hidden="true" />
        <div className="lab2b-aug-inner">
          <div className="lab2b-aug-grid lab2b-aug-grid--head" aria-hidden="true">
            <span className="lab2b-aug-corner" />
            <span className="lab2b-aug-halfhead" style={{ gridColumn: 'span 3' }}>
              左半 A′
            </span>
            <span className="lab2b-aug-sep lab2b-aug-sep--head" />
            <span className="lab2b-aug-halfhead" style={{ gridColumn: 'span 3' }}>
              {leftIsIdentity ? '右半 = A⁻¹' : '右半 E′'}
            </span>
          </div>
          {aug.map((row, r) => {
            const changed = changedRows.includes(r);
            return (
              <div className="lab2b-aug-grid" key={r}>
                <span className="lab2b-aug-rowlabel">r{SUBS[r]}</span>
                {[0, 1, 2].map((c) => (
                  <span
                    key={c}
                    className={`lab2b-aug-cell${
                      leftIsIdentity ? ' is-id' : changed ? ' is-changed' : ''
                    }`}
                  >
                    {nice(row[c])}
                  </span>
                ))}
                <span className="lab2b-aug-sep" aria-hidden="true" />
                {[3, 4, 5].map((c) => (
                  <span
                    key={c}
                    className={`lab2b-aug-cell${
                      leftIsIdentity ? ' is-inv' : changed ? ' is-changed' : ''
                    }`}
                  >
                    {nice(row[c])}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
        <span className="lab2b-aug-bracket lab2b-aug-bracket--right" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Compact [A′ | E′] used inside the operation log. */
function MiniAug({ aug, name }: { aug: Matrix; name: string }) {
  const desc = aug.map((row) => row.map((v) => nice(v)).join(' ')).join('；');
  return (
    <span className="lab2b-miniaug" role="img" aria-label={`${name}：${desc}`}>
      {aug.map((row, r) => (
        <span className="lab2b-miniaug-row" key={r}>
          {[0, 1, 2].map((c) => (
            <span key={c}>{nice(row[c])}</span>
          ))}
          <span className="lab2b-miniaug-sep" aria-hidden="true" />
          {[3, 4, 5].map((c) => (
            <span key={c}>{nice(row[c])}</span>
          ))}
        </span>
      ))}
    </span>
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

export function RowOpsInverseLab() {
  const [timeline, setTimeline] = useState<AugEntry[]>(() => [{ aug: augment(DEFAULT_A), op: null }]);
  const [cursor, setCursor] = useState(0);
  const [preset, setPreset] = useState<PresetId>('invertible');

  const [mode, setMode] = useState<OpMode>('add');
  const [swapI, setSwapI] = useState(0);
  const [swapJ, setSwapJ] = useState(1);
  const [scaleI, setScaleI] = useState(0);
  const [addTarget, setAddTarget] = useState(1);
  const [addSource, setAddSource] = useState(0);
  const [kDraft, setKDraft] = useState<string>(DEFAULT_K.add);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement>(null);

  const current = timeline[cursor];
  const originalA = useMemo(() => leftOf(timeline[0].aug), [timeline]);
  const left = useMemo(() => leftOf(current.aug), [current]);
  const right = useMemo(() => rightOf(current.aug), [current]);

  const originalDet = useMemo(() => determinant(originalA), [originalA]);
  const singular = Math.abs(originalDet) < DET_EPS;
  const originalRank = useMemo(() => rank(originalA), [originalA]);
  const leftRank = useMemo(() => rank(left), [left]);
  const leftIsIdentity = useMemo(() => isIdentityMatrix(left), [left]);
  const hasZeroRow = useMemo(
    () => left.some((row) => row.every((value) => Math.abs(value) < 1e-8)),
    [left],
  );

  const lastOp = current.op;
  const changedRows = useMemo<number[]>(() => {
    if (!lastOp) return [];
    if (lastOp.type === 'swap') return [lastOp.i, lastOp.j];
    if (lastOp.type === 'scale') return [lastOp.i];
    return [lastOp.target];
  }, [lastOp]);

  const prevLeft = useMemo<Matrix | null>(
    () => (cursor > 0 ? leftOf(timeline[cursor - 1].aug) : null),
    [cursor, timeline],
  );

  const eop = useMemo<Matrix | null>(() => (lastOp ? elementaryMatrix(lastOp, ROWS) : null), [lastOp]);
  const eopDet = useMemo(() => (eop ? determinant(eop) : null), [eop]);
  const eopTimesPrev = useMemo<Matrix | null>(
    () => (eop && prevLeft ? multiplyMatrices(eop, prevLeft) : null),
    [eop, prevLeft],
  );
  const eopOk = useMemo(
    () => (eopTimesPrev ? matrixEqual(eopTimesPrev, left, 1e-8) : false),
    [eopTimesPrev, left],
  );

  const e3 = useMemo(() => identity(3), []);
  const productLeft = useMemo<Matrix | null>(
    () => (leftIsIdentity ? multiplyMatrices(originalA, right) : null),
    [leftIsIdentity, originalA, right],
  );
  const productRight = useMemo<Matrix | null>(
    () => (leftIsIdentity ? multiplyMatrices(right, originalA) : null),
    [leftIsIdentity, originalA, right],
  );
  const leftOk = productLeft ? matrixEqual(productLeft, e3, 1e-8) : false;
  const rightOk = productRight ? matrixEqual(productRight, e3, 1e-8) : false;
  const inverseVerified = useMemo(
    () => (leftIsIdentity ? verifyInverse(originalA, right) : false),
    [leftIsIdentity, originalA, right],
  );
  const inverseTarget = useMemo<Matrix | null>(() => inverse(originalA), [originalA]);

  const canUndo = cursor > 0;
  const canRedo = cursor < timeline.length - 1;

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
            'k 不能为 0：把某行乘 0 会把这一行变成 0，这不是初等行变换，左半的秩也会改变。',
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
      return { problem: 'k 需要是数字：整数、小数或分数（如 −1、1/2）。', pendingOp: null };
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

  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [cursor, timeline.length]);

  const resetTimeline = (nextA: Matrix) => {
    setTimeline([{ aug: augment(nextA), op: null }]);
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
    resetTimeline(randomInvertible3());
    setPreset('random');
  };

  const resetAll = () => {
    resetTimeline(DEFAULT_A);
    setPreset('invertible');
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
      const nextAug = applyRowOperation(current.aug, pendingOp);
      const nextTimeline: AugEntry[] = [
        ...timeline.slice(0, cursor + 1),
        { aug: nextAug, op: pendingOp },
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
  const eopEl = <M>{String.raw`E_{\mathrm{op}}`}</M>;
  const prevEl = <M>{String.raw`A_{\mathrm{prev}}`}</M>;

  const eopRule = lastOp ? (
    lastOp.type === 'swap' ? (
      <>
        {eopEl} 的来历：把单位矩阵 E 的第 {lastOp.i + 1}、{lastOp.j + 1} 行交换。交换两行改变行列式符号，所以{' '}
        <M>{String.raw`|E_{\mathrm{op}}|=-1`}</M>；{eopEl} 可逆，{eopEl}
        <sup>−1</sup> = {eopEl}。
      </>
    ) : lastOp.type === 'scale' ? (
      <>
        {eopEl} 的来历：把 E 的第 {lastOp.i + 1} 行乘 k = {nice(lastOp.k)}。倍乘一行使行列式乘 k，所以{' '}
        <M>{String.raw`|E_{\mathrm{op}}|=k`}</M> = {eopDet !== null ? nice(eopDet) : '—'}；因为 k ≠ 0，
        {eopEl} 可逆，{eopEl}
        <sup>−1</sup> 是把第 {lastOp.i + 1} 行乘 1/k 的初等矩阵。
      </>
    ) : (
      <>
        {eopEl} 的来历：把 E 的第 {lastOp.target + 1} 行加上第 {lastOp.source + 1} 行的 {nice(lastOp.k)} 倍。
        倍加不改变行列式，所以 <M>{String.raw`|E_{\mathrm{op}}|=1`}</M>；{eopEl}
        <sup>−1</sup> 是把同一行减去 {nice(lastOp.k)} 倍的初等矩阵。
      </>
    )
  ) : null;

  const eopMismatch = inverseTarget && leftIsIdentity && !matrixEqual(right, inverseTarget, 1e-8);

  return (
    <LabFrame
      experiment="2.9"
      title="初等变换求逆：[A | E] → [E | A⁻¹]"
      subtitle={
        <>
          对增广矩阵 <M>{String.raw`[A\,|\,E]`}</M> 的左右两半同时做行变换，记录每一步的初等矩阵{' '}
          <M>{String.raw`E_{\mathrm{op}}`}</M> 与行列式，验证{' '}
          <M>{String.raw`E_{\mathrm{op}}A_{\mathrm{prev}}=A_{\mathrm{new}}`}</M>；左半化为 E 时，右半就是{' '}
          <M>{String.raw`A^{-1}`}</M>。
        </>
      }
      observation={
        <>
          <p>
            为什么对 <M>{String.raw`[A\,|\,E]`}</M> 做同样的行变换就能得到 <M>{String.raw`A^{-1}`}</M>？把每一步想成左乘初等矩阵{' '}
            <M>{String.raw`E_{\mathrm{op}}`}</M>：<M>{String.raw`E_{\mathrm{op}}[A\,|\,E]=[E_{\mathrm{op}}A\,|\,E_{\mathrm{op}}]`}</M>。
            当一串行变换把左半化成 E 时，相当于 <M>{String.raw`A^{-1}A=E`}</M> 且 <M>{String.raw`A^{-1}E=A^{-1}`}</M>，所以右半正好是{' '}
            <M>{String.raw`A^{-1}`}</M>。
          </p>
          <p>
            小任务：选「可逆整数」预设，用「倍加」把左半化成 E（例如先做 <M>{String.raw`r_2\leftarrow r_2-r_1`}</M>、<M>{String.raw`r_3\leftarrow r_3-2r_1`}</M>），每做一步都对照{' '}
            <M>{String.raw`E_{\mathrm{op}}`}</M> 与 <M>{String.raw`|E_{\mathrm{op}}|`}</M>；再换「奇异（|A|=0）」预设试同样步骤：左半的秩始终是
            2，它为什么永远变不成 E？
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
            随机可逆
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

      <section className="lab2b-section lab2b-section--first" aria-labelledby="rowinv-step-one">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">一</span>
          <h5 className="lab2b-section-title" id="rowinv-step-one">
            准备：矩阵 A、|A| 与可逆性
          </h5>
        </div>
        <div className="lab2b-rowinv-prep">
          <div className="lab2b-rowinv-editcol">
            <div className="lab2b-editor-panel">
              <div className="lab2b-editor-head">
                <span>矩阵 A（3×3）</span>
                <span className="lab2b-hint lab2b-inline-hint">
                  可直接改格子；改动会重置 <M>{String.raw`[A\,|\,E]`}</M>
                </span>
              </div>
              <div className="lab2b-matrix-editor lab2b-matrix-editor--3x3">
                <MatrixEditor value={originalA} onChange={handleMatrixEdit} ariaLabel="矩阵 A" />
              </div>
            </div>
          </div>
          <div className="lab2b-rowinv-readcol">
            <div className="lab2b-inv-det">
              <span className="lab2b-inv-det-label">行列式 |A|</span>
              <span className={`lab2b-inv-det-value${Math.abs(originalDet) <= DET_EPS ? ' is-zero' : ''}`}>
                {nice(originalDet)}
              </span>
              <span className="lab2b-inv-det-formula">r(A) = {originalRank}</span>
              <span className={`lab2b-badge ${singular ? 'is-bad' : 'is-ok'}`}>
                {singular ? '✗ A 不可逆' : '✓ A 可逆'}
              </span>
            </div>
            {singular ? (
              <div className="lab2b-warn">
                <strong>|A| = 0，A 不可逆：</strong>初等行变换不改变秩，左半的秩始终只有{' '}
                {originalRank} &lt; 3，所以左半永远不能化成 E（E 的秩是 3）；右半自然也不会是{' '}
                <M>{String.raw`A^{-1}`}</M>。你仍然可以做行变换，观察左半怎样始终保留一个零行或成比例的行。
              </div>
            ) : (
              <div className="lab2b-callout">
                <strong>
                  <M>{String.raw`|A|\ne 0`}</M>，A 可逆：
                </strong>{' '}
                对 <M>{String.raw`[A\,|\,E]`}</M> 做初等行变换，一定能把左半化成 E；这时右半就是{' '}
                <M>{String.raw`A^{-1}`}</M>。3 阶方阵可逆 ⇔ <M>{String.raw`|A|\ne 0`}</M> ⇔{' '}
                <M>{String.raw`r(A)=3`}</M>。
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="lab2b-section" aria-labelledby="rowinv-step-two">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">二</span>
          <h5 className="lab2b-section-title" id="rowinv-step-two">
            对 <M>{String.raw`[A\,|\,E]`}</M> 的左右两半同时做行变换
          </h5>
        </div>
        <div className="lab2b-rowinv-work">
          <div className="lab2b-rowinv-opcol">
            <div className="lab2b-ops">
              <div className="lab2b-block-head">
                <span>选择行变换</span>
                <span className="lab2b-hint">同一个变换同时作用于左半与右半</span>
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
                  <span className="lab2b-hint">
                    {mode === 'scale' ? 'k 可输入分数（如 1/2）或负数。' : 'k 可以为负（相当于减去）；k = 0 不执行。'}
                  </span>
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
                    左右两半同时执行：<strong className="lab2b-op-preview">{previewLabel}</strong>
                  </span>
                ) : (
                  <span className="lab2b-hint">修正上面的问题后就可以执行。</span>
                )}
              </div>
            </div>
          </div>

          <div className="lab2b-rowinv-curcol">
            <div className="lab2b-rowinv-cur">
              <div className="lab2b-block-head">
                <span>
                  当前增广矩阵 <M>{String.raw`[A'\,|\,E']`}</M>
                </span>
                <span className="lab2b-hint lab2b-inline-hint">
                  {leftIsIdentity ? '左半已是 E，右半就是 A⁻¹' : '左半 A′、右半 E′ 同步变化'}
                </span>
              </div>
              <AugmentedGrid aug={current.aug} changedRows={changedRows} leftIsIdentity={leftIsIdentity} />
              <div className="lab2b-legend lab2b-rowinv-legend">
                {leftIsIdentity ? (
                  <>
                    <span className="lab2b-legend-item">
                      <span className="lab2b-swatch lab2b-swatch--teal" aria-hidden="true" />
                      左半 = E
                    </span>
                    <span className="lab2b-legend-item">
                      <span className="lab2b-swatch lab2b-swatch--pair" aria-hidden="true" />
                      右半 = A⁻¹
                    </span>
                  </>
                ) : (
                  <span className="lab2b-legend-item">
                    <span className="lab2b-swatch lab2b-swatch--changed" aria-hidden="true" />
                    高亮 = 最近一次操作改变的行
                  </span>
                )}
              </div>
              <div className="lab2b-rowinv-state lab2b-mt-xs">
                <div className="lab2b-rowinv-state-line">
                  <span>左半是否已化为 E？</span>
                  <span className={`lab2b-badge ${leftIsIdentity ? 'is-ok' : 'is-muted'}`}>
                    {leftIsIdentity ? '✓ 是' : '还不是'}
                  </span>
                </div>
                <div className="lab2b-rowinv-state-line">
                  <span>
                    当前左半的秩 <M>{String.raw`r(A')`}</M> = <strong>{leftRank}</strong>；原矩阵{' '}
                    <M>{String.raw`r(A)`}</M> = <strong>{originalRank}</strong>
                  </span>
                  <span className={`lab2b-badge ${leftRank === originalRank ? 'is-ok' : 'is-bad'}`}>
                    {leftRank === originalRank ? '✓ 秩不变' : '✗ 秩改变了'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lab2b-log-panel lab2b-rowinv-log">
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
                还没有行变换。选一种操作并点「执行行变换」，每一步都会记录在这里（附操作后的{' '}
                <M>{String.raw`[A'\,|\,E']`}</M>）。撤销后可以用「重做」恢复。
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
                      <MiniAug aug={entry.aug} name={`第 ${index + 1} 步操作后的增广矩阵`} />
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="lab2b-history-note">
            每一步都是初等行变换（可逆）：左乘初等矩阵 <M>{String.raw`E_{\mathrm{op}}`}</M>{' '}
            同时作用在左右两半上，所以左半的秩始终不变。
          </div>
        </div>
      </section>

      <section className="lab2b-section" aria-labelledby="rowinv-step-three">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">三</span>
          <h5 className="lab2b-section-title" id="rowinv-step-three">
            每一步对应一个初等矩阵 <M>{String.raw`E_{\mathrm{op}}`}</M>
          </h5>
        </div>
        <p className="lab2b-lead">
          对 <M>{String.raw`[A\,|\,E]`}</M> 做一次行变换，等于在左边乘上相应的初等矩阵{' '}
          <M>{String.raw`E_{\mathrm{op}}`}</M>：<M>{String.raw`E_{\mathrm{op}}[A\,|\,E]=[E_{\mathrm{op}}A\,|\,E_{\mathrm{op}}E]`}</M>。
          所以左半满足 <M>{String.raw`E_{\mathrm{op}}A_{\mathrm{prev}}=A_{\mathrm{new}}`}</M>，而{' '}
          <M>{String.raw`|E_{\mathrm{op}}|\ne 0`}</M>，初等矩阵总是可逆的。
        </p>
        {lastOp && eop && prevLeft && eopTimesPrev && eopDet !== null ? (
          <div className="lab2b-eop">
            <div className="lab2b-eop-head">
              <span>
                最近一次操作：<strong>{opLabel(lastOp)}</strong>
              </span>
              <span className={`lab2b-badge ${eopOk ? 'is-ok' : 'is-bad'}`}>
                <M>{String.raw`|E_{\mathrm{op}}|`}</M> = {nice(eopDet)}
              </span>
            </div>
            <div className="lab2b-eop-eq">
              <StaticMatrix
                matrix={eop}
                small
                label={<M>{String.raw`E_{\mathrm{op}}`}</M>}
                name="本次操作对应的初等矩阵"
                cellClass={(r, c) => (r === c ? 'is-hl' : '')}
              />
              <span className="lab2b-eqop">·</span>
              <StaticMatrix
                matrix={prevLeft}
                small
                label={prevEl}
                name="上一步的左半矩阵"
              />
              <span className="lab2b-eqop">=</span>
              <StaticMatrix
                matrix={eopTimesPrev}
                small
                label={
                  <M>
                    {String.raw`E_{\mathrm{op}}A_{\mathrm{prev}}`}
                  </M>
                }
                name="初等矩阵乘上一步左半的结果"
              />
              <span className={`lab2b-badge ${eopOk ? 'is-ok' : 'is-bad'}`}>
                {eopOk ? '✓ 等于当前左半 A′' : '✗ 不等于当前左半 A′'}
              </span>
            </div>
            <div className="lab2b-eop-rule">{eopRule}</div>
          </div>
        ) : (
          <div className="lab2b-quiet">
            还没有执行行变换。执行一次之后，这里会出现对应的初等矩阵{' '}
            <M>{String.raw`E_{\mathrm{op}}`}</M>、它的行列式，并验证{' '}
            <M>{String.raw`E_{\mathrm{op}}A_{\mathrm{prev}}=A_{\mathrm{new}}`}</M>。
          </div>
        )}
      </section>

      <section className="lab2b-section" aria-labelledby="rowinv-step-four">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">四</span>
          <h5 className="lab2b-section-title" id="rowinv-step-four">
            左半是 E 时：右半就是 <M>{String.raw`A^{-1}`}</M>
          </h5>
        </div>
        <div className={`lab2b-rowinv-result${leftIsIdentity ? ' is-ok' : ''}`}>
          {leftIsIdentity && productLeft && productRight ? (
            <>
              <div className="lab2b-rowinv-state-line lab2b-rowinv-state-line--success" role="status" aria-live="polite">
                <span>✓ 左半已经是 E：右半就是 A⁻¹</span>
                <span className="lab2b-badge is-ok">A 可逆</span>
              </div>
              <div className="lab2b-adj-inv lab2b-mt-sm">
                <span className="lab2b-eq-label">
                  <M>{String.raw`A^{-1}`}</M> =
                </span>
                <StaticMatrix
                  matrix={right}
                  small
                  label={<M>{String.raw`A^{-1}`}</M>}
                  name="右半给出的 A 的逆矩阵"
                />
                <span className="lab2b-hint">
                  右半 E′ 就是 <M>{String.raw`A^{-1}`}</M>：<M>{String.raw`[A\,|\,E]`}</M> 经行变换化成了{' '}
                  <M>{String.raw`[E\,|\,A^{-1}]`}</M>。
                </span>
              </div>
              <div className="lab2b-verify lab2b-mt-sm">
                <div className={`lab2b-verify-row${leftOk ? ' is-ok' : ' is-bad'}`}>
                  <div className="lab2b-verify-head">
                    <span>
                      验证 <M>{String.raw`AA^{-1}`}</M> 是不是单位矩阵 <M>E</M>
                    </span>
                    <span className={`lab2b-badge ${leftOk ? 'is-ok' : 'is-bad'}`}>
                      {leftOk ? '✓ 等于 E' : '✗ 不等于 E'}
                    </span>
                  </div>
                  <div className="lab2b-eqrow">
                    <StaticMatrix
                      matrix={productLeft}
                      small
                      name="原矩阵 A 乘右半 A 逆的乘积"
                      label={<M>{String.raw`AA^{-1}`}</M>}
                      cellClass={(r, c) => (r === c ? 'is-hl' : '')}
                    />
                    <span className="lab2b-eqop">=</span>
                    <StaticMatrix
                      matrix={e3}
                      small
                      name="三阶单位矩阵 E"
                      label={<M>E</M>}
                      cellClass={(r, c) => (r === c ? 'is-hl' : 'is-faint')}
                    />
                    <span className="lab2b-hint">左半化为 E，右半就是 A⁻¹。</span>
                  </div>
                </div>
                <div className={`lab2b-verify-row${rightOk ? ' is-ok' : ' is-bad'}`}>
                  <div className="lab2b-verify-head">
                    <span>
                      验证 <M>{String.raw`A^{-1}A`}</M> 是不是单位矩阵 <M>E</M>
                    </span>
                    <span className={`lab2b-badge ${rightOk ? 'is-ok' : 'is-bad'}`}>
                      {rightOk ? '✓ 等于 E' : '✗ 不等于 E'}
                    </span>
                  </div>
                  <div className="lab2b-eqrow">
                    <StaticMatrix
                      matrix={productRight}
                      small
                      name="右半 A 逆乘原矩阵 A 的乘积"
                      label={<M>{String.raw`A^{-1}A`}</M>}
                      cellClass={(r, c) => (r === c ? 'is-hl' : '')}
                    />
                    <span className="lab2b-eqop">=</span>
                    <StaticMatrix
                      matrix={e3}
                      small
                      name="三阶单位矩阵 E"
                      label={<M>E</M>}
                      cellClass={(r, c) => (r === c ? 'is-hl' : 'is-faint')}
                    />
                    <span className="lab2b-hint">
                      {inverseVerified ? '两边的乘积都是 E，A⁻¹ 验证通过。' : '乘积不是 E，请检查输入。'}
                    </span>
                  </div>
                </div>
              </div>
              {eopMismatch ? (
                <div className="lab2b-warn lab2b-mt-xs">
                  右半与精确的 <M>{String.raw`A^{-1}`}</M> 有数值误差（可能是小数四舍五入造成的），请检查输入或用分数重新操作。
                </div>
              ) : null}
            </>
          ) : singular ? (
            <>
              <div className="lab2b-warn" role="status" aria-live="polite">
                <strong>左半不可能化为 E：</strong>原矩阵 <M>{String.raw`|A|=0`}</M>，A 不可逆。初等行变换不改变秩，左半的秩始终是{' '}
                <M>{String.raw`r(A)`}</M> = {originalRank} &lt; 3；而 E 的秩是 3，所以左半永远不能等于 E，右半也不会是{' '}
                <M>{String.raw`A^{-1}`}</M>。
                {hasZeroRow ? ' 当前左半已经出现全零行，更不可能等于 E。' : ''}
              </div>
              <div className="lab2b-quiet lab2b-mt-xs">
                继续做行变换只会得到与 A 行等价的矩阵：可以把左半化简到出现零行的阶梯形，但左边不会成为 E。想重新试，可以换「可逆整数」预设或点「重置」。
              </div>
            </>
          ) : (
            <>
              <div className="lab2b-rowinv-state-line">
                <span>
                  左半还不是 E（当前左半的秩 <M>{String.raw`r(A')`}</M> = {leftRank}，已达满秩，A 可逆）
                </span>
                <span className="lab2b-badge is-muted">继续消元</span>
              </div>
              <p className="lab2b-hint lab2b-mt-xs">
                目标：让左半的主对角线上都是 1、其余都是 0；每次只做一种行变换，左右两半同时变。左半一旦变成 E，右半就自动是{' '}
                <M>{String.raw`A^{-1}`}</M>，下面的验证也会亮起来。
              </p>
            </>
          )}
        </div>
      </section>
    </LabFrame>
  );
}
