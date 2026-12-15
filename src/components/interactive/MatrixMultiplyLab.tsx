import { Fragment, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, Shuffle } from 'lucide-react';
import { M } from '@/components/ui/Tex';
import {
  canMultiply,
  fmt,
  multiplyMatrices,
  tidy,
} from '@/lib/math';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import './labs-2a.css';

const MIN_DIM = 1;
const MAX_DIM = 4;

const DEFAULT_A: number[][] = [
  [2, 1, 0],
  [-1, 3, 2],
];
const DEFAULT_B: number[][] = [
  [1, 0],
  [2, 1],
  [0, -1],
];

interface MulPreset {
  id: string;
  name: string;
  a: number[][];
  b: number[][];
}

const PRESETS: MulPreset[] = [
  { id: 'default', name: '2×3 · 3×2', a: DEFAULT_A, b: DEFAULT_B },
  {
    id: 'square2',
    name: '2×2 · 2×2',
    a: [
      [2, 1],
      [0, -1],
    ],
    b: [
      [1, 3],
      [4, -2],
    ],
  },
  {
    id: 'square3',
    name: '3×3 · 3×3',
    a: [
      [1, 2, 0],
      [0, 1, 3],
      [2, 0, 1],
    ],
    b: [
      [1, 0, 2],
      [3, 1, 0],
      [0, 2, 1],
    ],
  },
  {
    id: 'mismatch',
    name: '不匹配 2×3 · 2×2',
    a: DEFAULT_A,
    b: [
      [1, 2],
      [3, 4],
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

/** Wrap negative numbers in parentheses so "2·(−1)" reads cleanly. */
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

function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function randomMatrix(rows: number, cols: number): number[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => randomInt(-4, 4)),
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

interface CalcGridProps {
  matrix: number[][];
  ariaLabel: string;
  rowIndices?: boolean;
  colIndices?: boolean;
  highlightRow?: number | null;
  highlightCol?: number | null;
  selected?: { i: number; j: number } | null;
  onSelect?: (i: number, j: number) => void;
}

/**
 * Read-only matrix with row/column highlighting. The editable matrices stay in
 * MatrixEditor; this copy is what paints "A 的第 i 行" and "B 的第 j 列".
 */
function CalcGrid({
  matrix,
  ariaLabel,
  rowIndices = false,
  colIndices = false,
  highlightRow = null,
  highlightCol = null,
  selected = null,
  onSelect,
}: CalcGridProps) {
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
            const classes = [
              'lab2a-cell',
              highlightRow === i ? 'is-row' : '',
              highlightCol === j ? 'is-col' : '',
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
                  aria-label={`c ${i + 1} ${j + 1}，值 ${num(value)}，查看它由 A 的哪一行与 B 的哪一列算出`}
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
 * Experiment 2.3 — matrix multiplication as "row of A × column of B".
 * The product is always recomputed from math.ts; the calculation walk-through
 * highlights the exact row/column that produce the selected entry of C.
 */
export function MatrixMultiplyLab() {
  const [a, setA] = useState<number[][]>(() => cloneMatrix(DEFAULT_A));
  const [b, setB] = useState<number[][]>(() => cloneMatrix(DEFAULT_B));
  const [selected, setSelected] = useState({ i: 0, j: 0 });

  const aRows = a.length;
  const aCols = a[0].length;
  const bRows = b.length;
  const bCols = b[0].length;

  const valid = canMultiply(a, b);
  const product = useMemo(() => (valid ? multiplyMatrices(a, b) : null), [a, b, valid]);
  const cRows = product?.length ?? 0;
  const cCols = product?.[0]?.length ?? 0;
  const safeI = product ? Math.min(selected.i, cRows - 1) : 0;
  const safeJ = product ? Math.min(selected.j, cCols - 1) : 0;
  const count = cRows * cCols;
  const index = product ? safeI * cCols + safeJ : 0;

  const activePreset =
    PRESETS.find((preset) => matrixMatches(preset.a, a) && matrixMatches(preset.b, b)) ?? null;

  /* ---------- current calculation: row i × column j ---------- */

  const terms = useMemo(() => {
    if (!product) return [];
    const inner = aCols;
    return Array.from({ length: inner }, (_, k) => ({
      a: a[safeI][k],
      b: b[k][safeJ],
    }));
  }, [product, a, b, aCols, safeI, safeJ]);

  const products = terms.map((term) => tidy(term.a * term.b));
  const productSumText = products
    .map((value, k) => {
      if (k === 0) return num(value);
      return value < 0 ? ` − ${num(Math.abs(value))}` : ` + ${num(value)}`;
    })
    .join('');

  /* ---------- handlers ---------- */

  const stepTo = (next: number) => {
    if (!product || cCols === 0) return;
    const clamped = Math.max(0, Math.min(count - 1, next));
    setSelected({ i: Math.floor(clamped / cCols), j: clamped % cCols });
  };

  const applyPreset = (preset: MulPreset) => {
    setA(cloneMatrix(preset.a));
    setB(cloneMatrix(preset.b));
    setSelected({ i: 0, j: 0 });
  };

  const randomize = () => {
    const inner = randomInt(2, 3);
    const rows = randomInt(2, 3);
    const cols = randomInt(2, 3);
    setA(randomMatrix(rows, inner));
    setB(randomMatrix(inner, cols));
    setSelected({ i: 0, j: 0 });
  };

  const reset = () => {
    setA(cloneMatrix(DEFAULT_A));
    setB(cloneMatrix(DEFAULT_B));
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

  const alignInner = () => {
    setB((current) => resizeMatrix(current, aCols, current[0].length));
    setSelected({ i: 0, j: 0 });
  };

  const labelI = safeI + 1;
  const labelJ = safeJ + 1;

  return (
    <LabFrame
      experiment="2.3"
      title="矩阵乘法实验室"
      subtitle="C 的第 i 行第 j 列，是 A 的第 i 行与 B 的第 j 列“对应相乘再相加”。改一改元素或维数，逐步看清每个 c_ij 是怎么来的。"
      observation={
        <>
          <p>
            ① 点击 C 中的 c₁₂，确认高亮的是 A 的第 1 行与 B 的第 2 列；再用“上一步 / 下一步”走完 4 个元素。
          </p>
          <p>
            ② 切到“不匹配 2×3 · 2×2”预设，读出维数检查；点“令 B 的行数 = 3”后，C 的形状变成了什么？
          </p>
          <p>
            ③ 把 A 的列数从 3 改成 4（或把 B 的行数改成 4），观察中间维数与 C 的形状如何变化。想一想：为什么 c<sub>ij</sub> 是“行 × 列”，而不是对应元素相乘？
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab2a-toolbar">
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
        <div className="lab2a-toolgroup lab2a-toolgroup--end">
          <button type="button" className="lab-btn lab2a-preset" onClick={randomize}>
            <Shuffle size={13} aria-hidden="true" /> 随机
          </button>
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-grid-2 lab2a-mul-matrices">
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
        元素可填整数、小数或分数（如 <code>1/2</code>）；行数、列数均可在 1–4 之间调整。调整行/列时保留左上角已有元素，新位置补 0。A 的列数必须等于 B 的行数，AB 才有定义。
      </p>

      <div className={`lab2a-dimcheck ${valid ? 'is-ok' : 'is-bad'}`} role="status">
        <span className="lab2a-dimcheck-label">维数检查</span>
        <span
          className="lab2a-dimformula"
          aria-label={`A 是 ${aRows} 乘 ${aCols}，B 是 ${bRows} 乘 ${bCols}${valid ? `，乘积是 ${aRows} 乘 ${bCols}` : '，不能相乘'}`}
        >
          ({aRows}×<span className={valid ? 'is-inner' : 'is-inner-bad'}>{aCols}</span>)(<span className={valid ? 'is-inner' : 'is-inner-bad'}>{bRows}</span>×{bCols})
          {valid ? <span> = {aRows}×{bCols}</span> : <span className="lab2a-dimfail">→ 不能相乘</span>}
        </span>
        <span className="lab2a-dimcheck-note">
          {valid
            ? `中间维数相同：A 的列数 = B 的行数 = ${aCols} ✓。结果取外侧维数：${aRows}×${bCols}。`
            : `中间维数不同：A 的列数 ${aCols} ≠ B 的行数 ${bRows}。`}
        </span>
      </div>

      <div className="lab-panel lab2a-mul-panel">
        {!valid || !product ? (
          <>
            <div className="lab2a-mul-head">
              <div>
                <div className="lab2a-mul-title">结果 C = AB</div>
                <div className="lab2a-mul-sub">维数不匹配，乘积没有定义。</div>
              </div>
            </div>
            <div className="lab-error lab2a-error lab2a-mismatch" role="alert">
              <div className="lab2a-error-head">
                <span className="lab2a-error-tag">维数不匹配</span>
                <strong>AB 没有定义</strong>
              </div>
              <p className="lab2a-error-text">
                A 是 {aRows}×{aCols}，B 是 {bRows}×{bCols}。矩阵乘法要求 <strong>A 的列数 = B 的行数</strong>（中间维数相同）；现在 {aCols} ≠ {bRows}，所以不能相乘。
              </p>
              <div className="lab2a-mismatch-actions">
                <button type="button" className="lab-btn lab-btn--sm" onClick={alignInner}>
                  令 B 的行数 = {aCols}（一键对齐）
                </button>
                <span className="lab-hint">
                  也可以直接调节 B 的行数，或减少 A 的列数，让中间维数相等；右侧预设“2×3 · 3×2”也是合法例子。
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="lab2a-mul-head">
              <div>
                <div className="lab2a-mul-title">结果 C = AB</div>
                <div className="lab2a-mul-sub">
                  单击 C 中的任意元素，查看它由 A 的哪一行与 B 的哪一列算出；也可以用“上一步 / 下一步”逐个走。
                </div>
              </div>
              <div className="lab2a-step-btns" role="group" aria-label="逐步查看 c 的元素">
                <span className="lab2a-step-counter">
                  第 {index + 1} / {count} 个 · c{sub(labelI)}
                  {sub(labelJ)}
                </span>
                <button
                  type="button"
                  className="lab-btn lab-btn--sm"
                  onClick={() => stepTo(index - 1)}
                  disabled={index <= 0}
                >
                  <ChevronLeft size={13} aria-hidden="true" /> 上一步
                </button>
                <button
                  type="button"
                  className="lab-btn lab-btn--sm"
                  onClick={() => stepTo(index + 1)}
                  disabled={index >= count - 1}
                >
                  下一步 <ChevronRight size={13} aria-hidden="true" />
                </button>
                <button type="button" className="lab-btn lab-btn--sm" onClick={() => stepTo(0)}>
                  <RotateCcw size={13} aria-hidden="true" /> 重置步骤
                </button>
              </div>
            </div>

            <div className="lab2a-mul-body">
              <div className="lab2a-mul-c">
                <div className="lab2a-grid-cap">
                  <strong>结果矩阵 C</strong>
                  <span>
                    {cRows}×{cCols}，c<sub>ij</sub> 可点击
                  </span>
                </div>
                <CalcGrid
                  matrix={product}
                  ariaLabel={`结果矩阵 C，${cRows} 行 ${cCols} 列`}
                  rowIndices
                  colIndices
                  selected={{ i: safeI, j: safeJ }}
                  onSelect={(i, j) => setSelected({ i, j })}
                />
                <p className="lab2a-c-hint">
                  行标 r<sub>i</sub>、列标 c<sub>j</sub> 交叉处即 c<sub>ij</sub>；点任意格子切换当前项。
                </p>
              </div>

              <div className="lab2a-mul-detail">
                <div className="lab2a-grid-cap">
                  <strong>这一项怎么算</strong>
                  <span>行 × 列：对应位置相乘，再相加</span>
                </div>
                <div
                  className="lab2a-pair-scroll"
                  tabIndex={0}
                  role="group"
                  aria-label="参与计算的 A 的行与 B 的列，可横向滚动"
                >
                  <div className="lab2a-pair" style={{ '--lab2a-op-rows': aRows } as CSSProperties}>
                    <div className="lab2a-pair-item">
                      <div className="lab2a-grid-cap">
                        <strong className="lab2a-f-a">A</strong> 的第 {labelI} 行
                      </div>
                      <CalcGrid
                        matrix={a}
                        ariaLabel={`矩阵 A，高亮第 ${labelI} 行`}
                        rowIndices
                        highlightRow={safeI}
                      />
                    </div>
                    <span className="lab2a-pair-op" aria-hidden="true">
                      ×
                    </span>
                    <div className="lab2a-pair-item">
                      <div className="lab2a-grid-cap">
                        <strong className="lab2a-f-b">B</strong> 的第 {labelJ} 列
                      </div>
                      <CalcGrid
                        matrix={b}
                        ariaLabel={`矩阵 B，高亮第 ${labelJ} 列`}
                        colIndices
                        highlightCol={safeJ}
                      />
                    </div>
                    <span className="lab2a-pair-op" aria-hidden="true">
                      =
                    </span>
                    <div className="lab2a-pair-item">
                      <div className="lab2a-grid-cap">
                        结果 <strong>c<sub>{labelI}{labelJ}</sub></strong>
                      </div>
                      <span className="lab2a-pair-result">{num(product[safeI][safeJ])}</span>
                    </div>
                  </div>
                </div>

                <div className="lab2a-calc-lines" aria-live="polite">
                  <div className="lab2a-calc-line lab2a-calc-line--sym">
                    <span className="lab2a-calc-eq">
                      c<sub>{labelI}{labelJ}</sub>
                    </span>
                    {' = '}
                    {terms.map((_, k) => (
                      <Fragment key={`sym-${k}`}>
                        {k > 0 ? ' + ' : ''}
                        <span className="lab2a-f-a">
                          a<sub>{labelI}{k + 1}</sub>
                        </span>
                        <span className="lab2a-f-b">
                          b<sub>{k + 1}{labelJ}</sub>
                        </span>
                      </Fragment>
                    ))}
                  </div>
                  <div className="lab2a-calc-line">
                    {'= '}
                    {terms.map((term, k) => (
                      <Fragment key={`num-${k}`}>
                        {k > 0 ? ' + ' : ''}
                        {factor(term.a)}·{factor(term.b)}
                      </Fragment>
                    ))}
                  </div>
                  <div className="lab2a-calc-line lab2a-calc-line--sum">
                    {terms.length > 1
                      ? `= ${productSumText} = ${num(product[safeI][safeJ])}`
                      : `= ${num(product[safeI][safeJ])}`}
                  </div>
                </div>

                <div className="lab2a-calc-general">
                  行 × 列：<M>{String.raw`c_{ij}=\sum_{k=1}^{s}a_{ik}b_{kj}`}</M>
                  ，其中 <M>{String.raw`s`}</M> 是中间维数（A 的列数 = B 的行数）。第 k 项 = A 的第 i 行第 k 个元素 × B 的第 k 行第 j 个元素。
                </div>
              </div>
            </div>

            <p className="lab-hint lab2a-hint lab2a-mul-foot">
              注意：AB 一般不等于 BA（甚至 BA 可能没有定义）；矩阵乘法不满足交换律。可以到实验 2.4 对比 AB 与 BA。
            </p>
          </>
        )}
      </div>
    </LabFrame>
  );
}
