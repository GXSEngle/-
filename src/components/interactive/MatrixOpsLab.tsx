import { Fragment, useId, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { parseNumericAnswer } from '@/lib/grading';
import { addMatrices, canAdd, fmt, scaleMatrix, subtractMatrices, transpose } from '@/lib/math';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import './labs-2a.css';

type View = 'add' | 'sub' | 'scalar' | 'transpose';
type TransposeTarget = 'a' | 'sum';

const VIEWS: Array<{ id: View; label: string }> = [
  { id: 'add', label: '加法' },
  { id: 'sub', label: '减法' },
  { id: 'scalar', label: '数乘' },
  { id: 'transpose', label: '转置' },
];

const MIN_DIM = 1;
const MAX_DIM = 4;
const K_MIN = -5;
const K_MAX = 5;
const DEFAULT_K = 2;

const DEFAULT_A: number[][] = [
  [1, 2],
  [3, 4],
];
const DEFAULT_B: number[][] = [
  [5, -1],
  [0, 2],
];

interface OpsPreset {
  id: string;
  name: string;
  a: number[][];
  b: number[][];
}

const PRESETS: OpsPreset[] = [
  { id: 'same2', name: '同型 2×2', a: DEFAULT_A, b: DEFAULT_B },
  {
    id: 'same23',
    name: '同型 2×3',
    a: [
      [1, 2, 3],
      [4, 5, 6],
    ],
    b: [
      [2, 0, -1],
      [1, 3, 2],
    ],
  },
  {
    id: 'mismatch',
    name: '异型 2×3 / 3×2',
    a: [
      [1, 2, 3],
      [4, 5, 6],
    ],
    b: [
      [1, 0],
      [2, -1],
      [3, 2],
    ],
  },
  {
    id: 'opposite',
    name: '相反数 B = −A',
    a: DEFAULT_A,
    b: [
      [-1, -2],
      [-3, -4],
    ],
  },
];

const SUBSCRIPT_DIGITS = '₀₁₂₃₄₅₆₇₈₉';

function sub(n: number): string {
  return String(n)
    .split('')
    .map((digit) => SUBSCRIPT_DIGITS[Number(digit)])
    .join('');
}

function num(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  return fmt(value, digits).replace('-', '−');
}

/** Wrap negative numbers in parentheses so "1 + (−2)" reads cleanly. */
function factor(value: number): string {
  return value < 0 ? `(${num(value)})` : num(value);
}

function cloneMatrix(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row]);
}

function resizeMatrix(matrix: number[][], rows: number, cols: number): number[][] {
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => matrix[i]?.[j] ?? 0),
  );
}

function matrixMatches(a: number[][], b: number[][]): boolean {
  return (
    a.length === b.length &&
    a.every(
      (row, i) => row.length === b[i].length && row.every((value, j) => Math.abs(value - b[i][j]) < 1e-9),
    )
  );
}

interface StepperProps {
  label: string;
  ariaLabel: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}

function Stepper({ label, ariaLabel, value, min, max, onChange }: StepperProps) {
  return (
    <div className="lab2a-stepper" role="group" aria-label={`${ariaLabel}（当前 ${value}）`}>
      <span className="lab2a-stepper-label">{label}</span>
      <button
        type="button"
        className="lab2a-stepper-btn"
        aria-label={`减少${ariaLabel}`}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
      >
        <Minus size={13} aria-hidden="true" />
      </button>
      <span className="lab2a-stepper-value">{value}</span>
      <button
        type="button"
        className="lab2a-stepper-btn"
        aria-label={`增加${ariaLabel}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        <Plus size={13} aria-hidden="true" />
      </button>
    </div>
  );
}

interface StaticMatrixProps {
  matrix: number[][];
  ariaLabel: string;
  rowIndices?: boolean;
  colIndices?: boolean;
  highlight?: { i: number; j: number } | null;
  tone?: 'a' | 'b';
  selected?: { i: number; j: number } | null;
  onSelect?: (i: number, j: number) => void;
}

/**
 * Read-only matrix used for the "corresponding elements" view and the
 * clickable result. Keeping a static working copy lets us paint the selected
 * source cells without modifying the shared MatrixEditor.
 */
function StaticMatrix({
  matrix,
  ariaLabel,
  rowIndices = false,
  colIndices = false,
  highlight = null,
  tone = 'a',
  selected = null,
  onSelect,
}: StaticMatrixProps) {
  const cols = matrix[0].length;
  const style = { '--lab2a-cols': cols } as CSSProperties;
  return (
    <div
      className={`lab2a-grid${rowIndices ? ' lab2a-grid--labels' : ''}`}
      style={style}
      role="group"
      aria-label={ariaLabel}
    >
      {colIndices ? (
        <>
          {rowIndices ? <span className="lab2a-grid-corner" aria-hidden="true" /> : null}
          {Array.from({ length: cols }, (_, j) => (
            <span key={`head-c-${j}`} className="lab2a-grid-head" aria-hidden="true">
              c{sub(j + 1)}
            </span>
          ))}
        </>
      ) : null}
      {matrix.map((row, i) => (
        <Fragment key={`row-${i}`}>
          {rowIndices ? (
            <span className="lab2a-grid-head lab2a-grid-head--row" aria-hidden="true">
              r{sub(i + 1)}
            </span>
          ) : null}
          {row.map((value, j) => {
            const isSelected = selected?.i === i && selected?.j === j;
            const isHighlight = highlight?.i === i && highlight?.j === j;
            const classes = [
              'lab2a-cell',
              isHighlight ? `is-hl-${tone}` : '',
              isSelected ? 'is-selected' : '',
              onSelect ? 'lab2a-cell--btn' : '',
            ]
              .filter(Boolean)
              .join(' ');
            if (onSelect) {
              return (
                <button
                  key={`cell-${i}-${j}`}
                  type="button"
                  className={classes}
                  aria-pressed={isSelected}
                  aria-label={`结果第 ${i + 1} 行第 ${j + 1} 列，值 ${num(value)}，查看对应算式`}
                  onClick={() => onSelect(i, j)}
                >
                  {num(value)}
                </button>
              );
            }
            return (
              <span key={`cell-${i}-${j}`} className={classes}>
                {num(value)}
              </span>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
}

/**
 * Experiment 2.2 — addition, subtraction, scalar multiplication and transpose.
 * The working panels recompute from math.ts; when shapes disagree, the lab
 * explains why the operation is undefined and offers a one-click shape fix.
 */
export function MatrixOpsLab() {
  const [a, setA] = useState<number[][]>(() => cloneMatrix(DEFAULT_A));
  const [b, setB] = useState<number[][]>(() => cloneMatrix(DEFAULT_B));
  const [view, setView] = useState<View>('add');
  const [transposeTarget, setTransposeTarget] = useState<TransposeTarget>('a');
  const [k, setK] = useState(DEFAULT_K);
  const [kDraft, setKDraft] = useState(String(DEFAULT_K));
  const [selected, setSelected] = useState({ i: 0, j: 0 });
  const kFieldId = useId();

  const aRows = a.length;
  const aCols = a[0].length;
  const bRows = b.length;
  const bCols = b[0].length;

  const compatible = canAdd(a, b);
  const activePreset =
    PRESETS.find((preset) => matrixMatches(preset.a, a) && matrixMatches(preset.b, b)) ?? null;

  const showB =
    view === 'add' || view === 'sub' || (view === 'transpose' && transposeTarget === 'sum');

  const resName =
    view === 'add'
      ? 'A + B'
      : view === 'sub'
        ? 'A − B'
        : view === 'scalar'
          ? 'kA'
          : transposeTarget === 'a'
            ? 'Aᵀ'
            : '(A+B)ᵀ';

  /* ---------- compute the current result ---------- */

  let result: number[][] | null = null;
  let errorKind: 'add' | 'sub' | 'transpose-sum' | null = null;

  if (view === 'add' || view === 'sub') {
    if (compatible) {
      result = view === 'add' ? addMatrices(a, b) : subtractMatrices(a, b);
    } else {
      errorKind = view;
    }
  } else if (view === 'scalar') {
    result = scaleMatrix(k, a);
  } else if (transposeTarget === 'a') {
    result = transpose(a);
  } else if (compatible) {
    result = transpose(addMatrices(a, b));
  } else {
    errorKind = 'transpose-sum';
  }

  const resRows = result?.length ?? 0;
  const resCols = result?.[0]?.length ?? 0;
  // Clamp the selection so shrinking a matrix can never point outside it.
  const si = result ? Math.min(selected.i, resRows - 1) : 0;
  const sj = result ? Math.min(selected.j, resCols - 1) : 0;

  const sourceHighlight = useMemo(() => {
    if (!result) return null;
    if (view === 'transpose') return { i: sj, j: si };
    return { i: si, j: sj };
  }, [result, view, si, sj]);

  /* ---------- per-element formulas ---------- */

  const aName = (i: number, j: number) => `a${sub(i + 1)}${sub(j + 1)}`;
  const bName = (i: number, j: number) => `b${sub(i + 1)}${sub(j + 1)}`;
  const cName = (i: number, j: number) => `c${sub(i + 1)}${sub(j + 1)}`;

  const formulaAt = (i: number, j: number): string => {
    if (!result) return '';
    if (view === 'add') {
      return `${cName(i, j)} = ${aName(i, j)} + ${bName(i, j)} = ${factor(a[i][j])} + ${factor(b[i][j])} = ${num(result[i][j])}`;
    }
    if (view === 'sub') {
      return `${cName(i, j)} = ${aName(i, j)} − ${bName(i, j)} = ${factor(a[i][j])} − ${factor(b[i][j])} = ${num(result[i][j])}`;
    }
    if (view === 'scalar') {
      return `(kA)${sub(i + 1)}${sub(j + 1)} = k·${aName(i, j)} = ${factor(k)}·${factor(a[i][j])} = ${num(result[i][j])}`;
    }
    if (transposeTarget === 'a') {
      return `(Aᵀ)${sub(i + 1)}${sub(j + 1)} = ${aName(j, i)} = ${num(a[j][i])}`;
    }
    return `(A+B)ᵀ${sub(i + 1)}${sub(j + 1)} = ${aName(j, i)} + ${bName(j, i)} = ${factor(a[j][i])} + ${factor(b[j][i])} = ${num(result[i][j])}`;
  };

  /* ---------- handlers ---------- */

  const applyPreset = (preset: OpsPreset) => {
    setA(cloneMatrix(preset.a));
    setB(cloneMatrix(preset.b));
    setSelected({ i: 0, j: 0 });
    if (preset.id === 'mismatch') {
      // Jump to addition so the shape conflict is visible immediately.
      setView('add');
      setTransposeTarget('a');
    }
  };

  const reset = () => {
    setA(cloneMatrix(DEFAULT_A));
    setB(cloneMatrix(DEFAULT_B));
    setView('add');
    setTransposeTarget('a');
    setK(DEFAULT_K);
    setKDraft(String(DEFAULT_K));
    setSelected({ i: 0, j: 0 });
  };

  const matchShapes = () => {
    setB((current) => resizeMatrix(current, a.length, a[0].length));
    setSelected({ i: 0, j: 0 });
  };

  const resizeA = (rows: number, cols: number) => {
    if (rows < MIN_DIM || rows > MAX_DIM || cols < MIN_DIM || cols > MAX_DIM) return;
    setA((current) => resizeMatrix(current, rows, cols));
  };

  const resizeB = (rows: number, cols: number) => {
    if (rows < MIN_DIM || rows > MAX_DIM || cols < MIN_DIM || cols > MAX_DIM) return;
    setB((current) => resizeMatrix(current, rows, cols));
  };

  const applyK = (next: number) => {
    const clamped = Math.max(K_MIN, Math.min(K_MAX, next));
    const rounded = Math.round(clamped * 1000) / 1000;
    setK(rounded);
    setKDraft(String(rounded));
  };

  const handleKText = (text: string) => {
    setKDraft(text);
    const parsed = parseNumericAnswer(text);
    if (parsed.ok && parsed.value !== undefined) {
      setK(Math.max(K_MIN, Math.min(K_MAX, parsed.value)));
    }
  };

  const handleKBlur = () => {
    const parsed = parseNumericAnswer(kDraft);
    if (parsed.ok && parsed.value !== undefined) {
      applyK(parsed.value);
    } else {
      setKDraft(String(k));
    }
  };

  /* ---------- status text ---------- */

  const dimCheckText =
    view === 'add' || view === 'sub'
      ? `A 是 ${aRows}×${aCols}，B 是 ${bRows}×${bCols} → 同型 ✓，可以${view === 'add' ? '相加' : '相减'}。`
      : view === 'scalar'
        ? `kA 与 A 同型（${aRows}×${aCols}）；数乘对矩阵的形状没有限制，每个元素都乘 k。`
        : transposeTarget === 'a'
          ? `A 是 ${aRows}×${aCols} → Aᵀ 是 ${aCols}×${aRows}（行、列互换）。`
          : `A、B 同为 ${aRows}×${aCols} → A+B 是 ${aRows}×${aCols} → (A+B)ᵀ 是 ${aCols}×${aRows}。`;

  const errorMessage =
    errorKind === 'add'
      ? `A 是 ${aRows}×${aCols}，B 是 ${bRows}×${bCols}：不同型，不能相加。只有行数与列数分别相同的矩阵，才能把对应位置的元素相加。`
      : errorKind === 'sub'
        ? `A 是 ${aRows}×${aCols}，B 是 ${bRows}×${bCols}：不同型，不能相减。只有行数与列数分别相同的矩阵，才能把对应位置的元素相减。`
        : `A 是 ${aRows}×${aCols}，B 是 ${bRows}×${bCols}：不同型，A+B 没有定义，因此 (A+B)ᵀ 也不存在。`;

  return (
    <LabFrame
      experiment="2.2"
      title="矩阵的线性运算与转置"
      subtitle="加法、减法逐元素对应；数乘逐元素乘 k；转置把行与列对调。切一切视图，看每一种运算对“型”的要求。"
      observation={
        <>
          <p>
            ① 切到“异型 2×3 / 3×2”预设：加法视图下发生了什么？点“令 B 与 A 同型”后提示为什么消失？
          </p>
          <p>
            ② 在“数乘”视图把 k 调到 0：kA 是什么？再调到 −1，kA 与 A 有什么关系？数乘时 B 参与计算吗？
          </p>
          <p>
            ③ 在“转置”视图切换 Aᵀ 与 (A+B)ᵀ，对照验证 (A+B)ᵀ = Aᵀ + Bᵀ（先用“同型 2×3”预设）。
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab2a-toolbar">
        <div className="lab2a-toolgroup">
          <span className="lab2a-tool-label">视图</span>
          <div className="segmented" role="group" aria-label="运算视图">
            {VIEWS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={view === item.id ? 'is-active' : ''}
                aria-pressed={view === item.id}
                onClick={() => setView(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="lab2a-toolgroup lab2a-toolgroup--end">
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-toolbar lab2a-toolbar lab2a-toolbar--controls">
        <div className="lab2a-toolgroup">
          <span className="lab2a-tool-label">预设</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="lab-btn lab2a-preset"
              aria-pressed={activePreset?.id === preset.id}
              onClick={() => applyPreset(preset)}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid-2 lab2a-ops-matrices">
        <div className="lab-panel">
          <div className="lab2a-matrix-head">
            <div className="lab-panel-title">
              矩阵 A · {aRows}×{aCols}
            </div>
            <div className="lab2a-steppers">
              <Stepper
                label="行"
                ariaLabel="矩阵 A 的行数"
                value={aRows}
                min={MIN_DIM}
                max={MAX_DIM}
                onChange={(rows) => resizeA(rows, aCols)}
              />
              <Stepper
                label="列"
                ariaLabel="矩阵 A 的列数"
                value={aCols}
                min={MIN_DIM}
                max={MAX_DIM}
                onChange={(cols) => resizeA(aRows, cols)}
              />
            </div>
          </div>
          <div className="lab2a-matrix-row">
            <span className="lab2a-matrix-name">A =</span>
            <div className="lab2a-editor" style={{ width: `${aCols * 48 + 26}px` }}>
              <MatrixEditor
                value={a}
                onChange={(next) => setA(next.map((row) => [...row]))}
                ariaLabel="矩阵 A"
                colLabels={Array.from({ length: aCols }, (_, j) => `c${j + 1}`)}
              />
            </div>
          </div>
        </div>

        <div className="lab-panel">
          <div className="lab2a-matrix-head">
            <div className="lab-panel-title">
              矩阵 B · {bRows}×{bCols}
            </div>
            <div className="lab2a-steppers">
              <Stepper
                label="行"
                ariaLabel="矩阵 B 的行数"
                value={bRows}
                min={MIN_DIM}
                max={MAX_DIM}
                onChange={(rows) => resizeB(rows, bCols)}
              />
              <Stepper
                label="列"
                ariaLabel="矩阵 B 的列数"
                value={bCols}
                min={MIN_DIM}
                max={MAX_DIM}
                onChange={(cols) => resizeB(bRows, cols)}
              />
            </div>
          </div>
          <div className="lab2a-matrix-row">
            <span className="lab2a-matrix-name">B =</span>
            <div className="lab2a-editor" style={{ width: `${bCols * 48 + 26}px` }}>
              <MatrixEditor
                value={b}
                onChange={(next) => setB(next.map((row) => [...row]))}
                ariaLabel="矩阵 B"
                colLabels={Array.from({ length: bCols }, (_, j) => `c${j + 1}`)}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="lab-hint lab2a-hint lab2a-hint--between">
        A、B 的元素可填整数、小数或分数（如 <code>1/2</code>）；行数、列数均可在 1–4 之间调整。改任意一格，结果与逐元素算式立即重算。
      </p>

      <div className="lab-panel lab2a-result-panel">
        <div className="lab2a-result-head">
          <div>
            <div className="lab2a-result-title">结果 · {resName}</div>
            <div className="lab2a-result-sub">
              单击结果中的任意元素（或下方任一条算式），查看它对应位置的逐元素计算。
            </div>
          </div>
          {view === 'transpose' ? (
            <div className="lab2a-subview">
              <span className="lab2a-tool-label">转置对象</span>
              <div className="segmented" role="group" aria-label="转置对象">
                <button
                  type="button"
                  className={transposeTarget === 'a' ? 'is-active' : ''}
                  aria-pressed={transposeTarget === 'a'}
                  onClick={() => setTransposeTarget('a')}
                >
                  Aᵀ
                </button>
                <button
                  type="button"
                  className={transposeTarget === 'sum' ? 'is-active' : ''}
                  aria-pressed={transposeTarget === 'sum'}
                  onClick={() => setTransposeTarget('sum')}
                >
                  (A+B)ᵀ
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {errorKind ? (
          <div className="lab-error lab2a-error" role="alert">
            <div className="lab2a-error-head">
              <span className="lab2a-error-tag">维数检查</span>
              <strong>
                {errorKind === 'transpose-sum'
                  ? '不同型：A+B 没有定义'
                  : errorKind === 'add'
                    ? '不同型：不能相加'
                    : '不同型：不能相减'}
              </strong>
            </div>
            <p className="lab2a-error-text">{errorMessage}</p>
            <div className="lab2a-error-actions">
              <button type="button" className="lab-btn lab-btn--sm" onClick={matchShapes}>
                令 B 与 A 同型（{aRows}×{aCols}）
              </button>
              <span className="lab-hint">
                也可以直接用行、列步进器把 A、B 调成同型，或切换“数乘 / 转置 Aᵀ”视图。
              </span>
            </div>
          </div>
        ) : (
          <>
            <div className="lab2a-dimcheck is-ok" role="status">
              <span className="lab2a-dimcheck-label">维数检查</span>
              <span className="lab2a-dimcheck-text">{dimCheckText}</span>
            </div>

            {view === 'scalar' ? (
              <>
                <div className="lab2a-krow">
                  <label className="lab2a-krow-label" htmlFor={kFieldId}>
                    数乘系数 k
                  </label>
                  <input
                    id={kFieldId}
                    type="range"
                    className="lab-range lab2a-krange"
                    min={K_MIN}
                    max={K_MAX}
                    step={0.5}
                    value={k}
                    onChange={(event) => applyK(Number(event.target.value))}
                    aria-label="数乘系数 k 滑块"
                  />
                  <input
                    type="text"
                    inputMode="decimal"
                    className="lab-input lab-input--num lab2a-kinput"
                    value={kDraft}
                    onChange={(event) => handleKText(event.target.value)}
                    onBlur={handleKBlur}
                    aria-label="数乘系数 k 输入框"
                  />
                  <button type="button" className="lab-btn lab-btn--sm" onClick={() => applyK(0)}>
                    k = 0
                  </button>
                  <span className="lab-hint lab2a-khint">k 可调范围 −{Math.abs(K_MIN)} 到 {K_MAX}，允许 0 与负数</span>
                </div>
                {k === 0 ? (
                  <div className="lab-note lab2a-kzero">
                    k = 0 时，A 的每个元素都乘 0，所以 kA = O（零矩阵）。数乘允许 k = 0；这与初等行变换中“某行乘 k（要求 k ≠ 0）”不同。
                  </div>
                ) : null}
              </>
            ) : null}

            <div
              className="lab2a-eq-scroll"
              tabIndex={0}
              role="group"
              aria-label="对应元素矩阵视图，可横向滚动"
            >
              <div className="lab2a-eq">
                <div className="lab2a-eq-item">
                  <span className="lab2a-eq-name">A =</span>
                  <StaticMatrix
                    matrix={a}
                    ariaLabel="矩阵 A 的对应元素视图"
                    highlight={sourceHighlight}
                    tone="a"
                  />
                </div>

                {view === 'add' || view === 'sub' ? (
                  <>
                    <span className="lab2a-eq-op" aria-hidden="true" style={{ '--lab2a-op-rows': aRows } as CSSProperties}>
                      {view === 'add' ? '+' : '−'}
                    </span>
                    <div className="lab2a-eq-item">
                      <span className="lab2a-eq-name">B =</span>
                      <StaticMatrix
                        matrix={b}
                        ariaLabel="矩阵 B 的对应元素视图"
                        highlight={sourceHighlight}
                        tone="b"
                      />
                    </div>
                  </>
                ) : null}

                {view === 'transpose' && transposeTarget === 'sum' ? (
                  <>
                    <span className="lab2a-eq-op" aria-hidden="true" style={{ '--lab2a-op-rows': aRows } as CSSProperties}>
                      +
                    </span>
                    <div className="lab2a-eq-item">
                      <span className="lab2a-eq-name">B =</span>
                      <StaticMatrix
                        matrix={b}
                        ariaLabel="矩阵 B 的对应元素视图"
                        highlight={sourceHighlight}
                        tone="b"
                      />
                    </div>
                  </>
                ) : null}

                {view === 'scalar' ? (
                  <>
                    <span className="lab2a-eq-op" aria-hidden="true" style={{ '--lab2a-op-rows': aRows } as CSSProperties}>
                      ×
                    </span>
                    <div className="lab2a-eq-item lab2a-eq-item--scalar">
                      <span className="lab2a-eq-name">k =</span>
                      <span className="lab2a-eq-scalar" style={{ '--lab2a-op-rows': aRows } as CSSProperties}>{num(k)}</span>
                    </div>
                  </>
                ) : null}

                <span className="lab2a-eq-op" aria-hidden="true" style={{ '--lab2a-op-rows': aRows } as CSSProperties}>
                  {view === 'transpose' ? '→' : '='}
                </span>

                <div className="lab2a-eq-item">
                  <span className="lab2a-eq-name">{resName} =</span>
                  <StaticMatrix
                    matrix={result!}
                    ariaLabel={`结果 ${resName}`}
                    rowIndices
                    colIndices
                    selected={{ i: si, j: sj }}
                    onSelect={(i, j) => setSelected({ i, j })}
                  />
                </div>
              </div>
            </div>

            <div className="lab-legend lab2a-eq-legend">
              <span className="lab-legend-item">
                <span className="lab-swatch lab2a-swatch lab2a-swatch--a" aria-hidden="true" />
                A 中对应的元素{view === 'transpose' ? '（转置时是 aⱼᵢ）' : ''}
              </span>
              {showB ? (
                <span className="lab-legend-item">
                  <span className="lab-swatch lab2a-swatch lab2a-swatch--b" aria-hidden="true" />
                  B 中对应的元素
                </span>
              ) : null}
              <span className="lab-legend-item">
                <span className="lab-swatch lab2a-swatch lab2a-swatch--sel" aria-hidden="true" />
                当前选中的结果元素
              </span>
            </div>

            <div className="lab2a-formula-box">
              <div className="lab2a-formula-main" aria-live="polite">
                {formulaAt(si, sj)}
              </div>
              <div className="lab2a-formula-sub">
                当前选中：第 {si + 1} 行第 {sj + 1} 列（共 {resRows * resCols} 个元素）
              </div>
            </div>

            <div className="lab2a-formula-list" role="group" aria-label="逐元素算式">
              {result!.map((row, i) =>
                row.map((_, j) => {
                  const active = i === si && j === sj;
                  return (
                    <button
                      key={`formula-${i}-${j}`}
                      type="button"
                      className={`lab2a-formula-item${active ? ' is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => setSelected({ i, j })}
                    >
                      {formulaAt(i, j)}
                    </button>
                  );
                }),
              )}
            </div>

            {view === 'transpose' && transposeTarget === 'a' && compatible ? (
              <p className="lab-hint lab2a-hint lab2a-hint--after">
                想看 (A+B)ᵀ？到右上角把“转置对象”切到 (A+B)ᵀ，对照验证 (A+B)ᵀ = Aᵀ + Bᵀ。
              </p>
            ) : null}
            {view === 'scalar' ? (
              <p className="lab-hint lab2a-hint lab2a-hint--after">
                数乘只涉及 A 与 k，B 不参与本次计算；切回加法或减法即可看到 B 的作用。
              </p>
            ) : null}
          </>
        )}
      </div>
    </LabFrame>
  );
}
