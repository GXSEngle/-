import { useMemo, useState, type ReactNode } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import {
  addMatrices,
  cloneMatrix,
  fmt,
  matrixEqual,
  multiplyMatrices,
  transpose,
  type Matrix,
} from '@/lib/math';
import './labs-2b.css';

type PresetId = 'general' | 'zeroBlocks' | 'random' | 'custom';
type ViewMode = 'multiply' | 'transpose';

const DEFAULT_A: Matrix = [
  [2, -1, 0, 1],
  [1, 3, 2, 0],
  [0, 1, -1, 2],
  [2, 0, 1, 1],
];

const DEFAULT_B: Matrix = [
  [1, 2, 0, -1],
  [0, 1, 3, 0],
  [2, 0, 1, 1],
  [-1, 1, 0, 2],
];

const ZERO_A: Matrix = [
  [1, 2, 0, 0],
  [3, 4, 0, 0],
  [0, 0, 2, 1],
  [0, 0, 1, 1],
];

const ZERO_B: Matrix = [
  [2, 0, 0, 0],
  [0, 1, 0, 0],
  [0, 0, 3, 1],
  [0, 0, 1, 2],
];

const SUBS = ['₁', '₂', '₃', '₄'];

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function randomMatrix4(): Matrix {
  return Array.from({ length: 4 }, () =>
    Array.from({ length: 4 }, () => Math.floor(Math.random() * 5) - 2),
  );
}

/** The 2×2 block at block-row br, block-col bc (fixed 2×2 partition of a 4×4). */
function blockOf(matrix: Matrix, br: number, bc: number): Matrix {
  return [0, 1].map((i) => [0, 1].map((j) => matrix[2 * br + i][2 * bc + j]));
}

function blockName(i: number, j: number): string {
  return `C${SUBS[i]}${SUBS[j]}`;
}

interface BlockCalc {
  i: number;
  j: number;
  a0: Matrix;
  b0: Matrix;
  p0: Matrix;
  a1: Matrix;
  b1: Matrix;
  p1: Matrix;
  sum: Matrix;
  direct: Matrix;
  ok: boolean;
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

export function BlockMatrixLab() {
  const [A, setA] = useState<Matrix>(() => clone(DEFAULT_A));
  const [B, setB] = useState<Matrix>(() => clone(DEFAULT_B));
  const [preset, setPreset] = useState<PresetId>('general');
  const [mode, setMode] = useState<ViewMode>('multiply');
  // 12 steps: four output blocks × (first product, second product, sum).
  const [step, setStep] = useState(0);

  const selected = Math.floor(step / 3);
  const phase = step % 3;
  const blockRow = Math.floor(selected / 2);
  const blockCol = selected % 2;
  const currentK = phase < 2 ? phase : null;

  const directAB = useMemo(() => multiplyMatrices(A, B), [A, B]);

  const calcs = useMemo<BlockCalc[]>(() => {
    const out: BlockCalc[] = [];
    for (let i = 0; i < 2; i += 1) {
      for (let j = 0; j < 2; j += 1) {
        const a0 = blockOf(A, i, 0);
        const b0 = blockOf(B, 0, j);
        const p0 = multiplyMatrices(a0, b0);
        const a1 = blockOf(A, i, 1);
        const b1 = blockOf(B, 1, j);
        const p1 = multiplyMatrices(a1, b1);
        const sum = addMatrices(p0, p1);
        const direct = blockOf(directAB, i, j);
        out.push({ i, j, a0, b0, p0, a1, b1, p1, sum, direct, ok: matrixEqual(sum, direct) });
      }
    }
    return out;
  }, [A, B, directAB]);

  const selectedCalc = calcs[blockRow * 2 + blockCol];
  const allOk = useMemo(() => calcs.every((calc) => calc.ok), [calcs]);

  // Rebuild the full 4×4 product from the block formulas and compare with direct AB.
  const blockwiseC = useMemo<Matrix>(() => {
    const out: Matrix = Array.from({ length: 4 }, () => new Array<number>(4).fill(0));
    for (const calc of calcs) {
      for (let r = 0; r < 2; r += 1) {
        for (let c = 0; c < 2; c += 1) {
          out[2 * calc.i + r][2 * calc.j + c] = calc.sum[r][c];
        }
      }
    }
    return out;
  }, [calcs]);
  const blockwiseOk = useMemo(() => matrixEqual(blockwiseC, directAB, 1e-8), [blockwiseC, directAB]);

  const ABt = useMemo(() => transpose(directAB), [directAB]);
  const BtAt = useMemo(() => multiplyMatrices(transpose(B), transpose(A)), [A, B]);
  const transposeOk = useMemo(() => matrixEqual(ABt, BtAt, 1e-8), [ABt, BtAt]);

  const showHighlights = mode === 'multiply';

  const aQuadClass = (qr: number, qc: number): string => {
    if (!showHighlights) return 'lab2b-blk-q';
    const isRow = qr === blockRow;
    const isPair = currentK !== null && qr === blockRow && qc === currentK;
    return `lab2b-blk-q${isPair ? ' is-pair' : isRow ? ' is-row' : ''}`;
  };

  const bQuadClass = (qr: number, qc: number): string => {
    if (!showHighlights) return 'lab2b-blk-q';
    const isCol = qc === blockCol;
    const isPair = currentK !== null && qr === currentK && qc === blockCol;
    return `lab2b-blk-q${isPair ? ' is-pair' : isCol ? ' is-col' : ''}`;
  };

  const directClass = (r: number, c: number): string => {
    const classes: string[] = [];
    if (mode === 'multiply' && Math.floor(r / 2) === blockRow && Math.floor(c / 2) === blockCol) {
      classes.push('is-hl');
    }
    if (c === 1) classes.push('is-blk-r');
    if (r === 1) classes.push('is-blk-b');
    return classes.join(' ');
  };

  const borderClass = (r: number, c: number): string => {
    const classes: string[] = [];
    if (c === 1) classes.push('is-blk-r');
    if (r === 1) classes.push('is-blk-b');
    return classes.join(' ');
  };

  const loadMatrices = (nextA: Matrix, nextB: Matrix, nextPreset: PresetId) => {
    setA(cloneMatrix(nextA));
    setB(cloneMatrix(nextB));
    setPreset(nextPreset);
    setStep(0);
  };

  const loadPreset = (id: PresetId) => {
    if (id === 'general') loadMatrices(DEFAULT_A, DEFAULT_B, 'general');
    else if (id === 'zeroBlocks') loadMatrices(ZERO_A, ZERO_B, 'zeroBlocks');
  };

  const randomize = () => {
    loadMatrices(randomMatrix4(), randomMatrix4(), 'random');
  };

  const resetAll = () => {
    loadMatrices(DEFAULT_A, DEFAULT_B, 'general');
    setMode('multiply');
    setStep(0);
  };

  const handleEditA = (next: Matrix) => {
    setA(cloneMatrix(next));
    setPreset('custom');
  };

  const handleEditB = (next: Matrix) => {
    setB(cloneMatrix(next));
    setPreset('custom');
  };

  const phaseText = phase === 0 ? '先算第 1 个块乘积' : phase === 1 ? '再算第 2 个块乘积' : '两个块乘积相加';

  const calcsMapped = calcs.map((calc) => ({ calc, idx: calc.i * 2 + calc.j }));

  return (
    <LabFrame
      experiment="2.7"
      title="分块矩阵乘法：把 4×4 拆成 2×2 个 2 阶块"
      subtitle={
        <>
          把 A、B 各分成 2×2 个 2×2 块，逐步查看{' '}
          <M>{String.raw`C_{ij}=A_{i1}B_{1j}+A_{i2}B_{2j}`}</M> 的每一项，再与直接相乘的{' '}
          <M>AB</M> 对照；顺带看看分块转置。
        </>
      }
      observation={
        <>
          <p>
            把输出块切到 <M>{String.raw`C_{12}`}</M>，看看 A 的哪一块行、B 的哪一块列被点亮；再切换到「分块转置」看{' '}
            <M>{String.raw`(AB)^T`}</M> 与 <M>{String.raw`B^TA^T`}</M>。本实验固定 2×2 分块：如果换成 1+3 分块，最终结果
            AB 会变吗？分块乘法为什么要求 A 的列分块方式与 B 的行分块方式一致？
          </p>
          <p>
            小任务：选「含零块」预设，观察 <M>{String.raw`C_{12}`}</M>、<M>{String.raw`C_{21}`}</M>{' '}
            为什么是零块；再验证块也不能随便交换顺序：取一对块比较 <M>{String.raw`A_{ik}B_{kj}`}</M> 与{' '}
            <M>{String.raw`B_{kj}A_{ik}`}</M>（矩阵乘法不交换），并说明为什么公式里不能写成{' '}
            <M>{String.raw`B_{1j}A_{i1}`}</M>。
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab2b-toolbar">
        <span className="lab2b-toolbar-label">示例</span>
        <div className="lab2b-toolgroup">
          <button type="button" className="lab-btn" aria-pressed={preset === 'general'} onClick={() => loadPreset('general')}>
            一般整数
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={preset === 'zeroBlocks'}
            onClick={() => loadPreset('zeroBlocks')}
          >
            含零块
          </button>
          <button type="button" className="lab-btn" aria-pressed={preset === 'random'} onClick={randomize}>
            随机
          </button>
        </div>
        <span className="lab2b-spacer" aria-hidden="true" />
        <button type="button" className="lab-btn" onClick={resetAll}>
          重置
        </button>
      </div>

      <div className="lab2b-blk-modes">
        <div className="segmented" role="group" aria-label="选择分块实验视图">
          <button
            type="button"
            className={mode === 'multiply' ? 'is-active' : ''}
            aria-pressed={mode === 'multiply'}
            onClick={() => setMode('multiply')}
          >
            分块乘法
          </button>
          <button
            type="button"
            className={mode === 'transpose' ? 'is-active' : ''}
            aria-pressed={mode === 'transpose'}
            onClick={() => setMode('transpose')}
          >
            分块转置
          </button>
        </div>
        <span className="lab2b-hint">
          A、B 都按 2×2 分块（虚线）：4×4 = 2 个块行 × 2 个块列，每块 2×2。改格子会实时重算。
        </span>
      </div>

      <div className="lab2b-blk-editors">
        <div className="lab2b-blk-editorpanel">
          <div className="lab2b-editor-head">
            <span>矩阵 A（4×4）</span>
            <span className="lab2b-hint lab2b-inline-hint">
              {mode === 'multiply' ? '高亮：块行 i、当前相乘的块' : '虚线：2×2 分块线'}
            </span>
          </div>
          <div className="lab2b-blk-editor">
            <MatrixEditor value={A} onChange={handleEditA} ariaLabel="矩阵 A" />
            <div className="lab2b-blk-overlay" aria-hidden="true">
              {[0, 1, 2, 3].map((q) => (
                <span key={q} className={aQuadClass(Math.floor(q / 2), q % 2)} />
              ))}
            </div>
            <span className="lab2b-blk-line lab2b-blk-line--v" aria-hidden="true" />
            <span className="lab2b-blk-line lab2b-blk-line--h" aria-hidden="true" />
          </div>
          <div className="lab2b-blk-editor-meta">
            <span>块列 1：</span>
            <span>
              <M>{String.raw`A_{11},A_{21}`}</M>（第 1–2 列）
            </span>
            <span>块列 2：</span>
            <span>
              <M>{String.raw`A_{12},A_{22}`}</M>（第 3–4 列）
            </span>
          </div>
        </div>

        <div className="lab2b-blk-editorpanel">
          <div className="lab2b-editor-head">
            <span>矩阵 B（4×4）</span>
            <span className="lab2b-hint lab2b-inline-hint">
              {mode === 'multiply' ? '高亮：块列 j、当前相乘的块' : '虚线：2×2 分块线'}
            </span>
          </div>
          <div className="lab2b-blk-editor">
            <MatrixEditor value={B} onChange={handleEditB} ariaLabel="矩阵 B" />
            <div className="lab2b-blk-overlay" aria-hidden="true">
              {[0, 1, 2, 3].map((q) => (
                <span key={q} className={bQuadClass(Math.floor(q / 2), q % 2)} />
              ))}
            </div>
            <span className="lab2b-blk-line lab2b-blk-line--v" aria-hidden="true" />
            <span className="lab2b-blk-line lab2b-blk-line--h" aria-hidden="true" />
          </div>
          <div className="lab2b-blk-editor-meta">
            <span>块行 1：</span>
            <span>
              <M>{String.raw`B_{11},B_{12}`}</M>（第 1–2 行）
            </span>
            <span>块行 2：</span>
            <span>
              <M>{String.raw`B_{21},B_{22}`}</M>（第 3–4 行）
            </span>
          </div>
        </div>
      </div>

      <div className="lab2b-legend lab2b-blk-legend">
        {mode === 'multiply' ? (
          <>
            <span className="lab2b-legend-item">
              <span className="lab2b-swatch lab2b-swatch--teal" aria-hidden="true" />
              当前块行 / 块列
            </span>
            <span className="lab2b-legend-item">
              <span className="lab2b-swatch lab2b-swatch--pair" aria-hidden="true" />
              当前正在相乘的一对块
            </span>
          </>
        ) : null}
        <span className="lab2b-legend-item">
          <span className="lab2b-swatch lab2b-swatch--line" aria-hidden="true" />
          2×2 分块线
        </span>
      </div>

      <div className="lab2b-callout lab2b-mt-sm">
        <strong>尺寸匹配：</strong>A 的列分块是「2 列 + 2 列」，B 的行分块是「2 行 + 2 行」，内维一致，所以{' '}
        <M>{String.raw`A_{ik}B_{kj}`}</M> 都有意义（每个内块都是 2×2）；乘积 <M>{String.raw`C_{ij}`}</M>{' '}
        仍是 2×2 块。顺序不能乱：必须是「A 的块 × B 的块」，<M>{String.raw`A_{ik}B_{kj}\ne B_{kj}A_{ik}`}</M>{' '}
        一般也不相等，更不能写成 <M>{String.raw`B_{kj}A_{ik}`}</M>。
      </div>

      {mode === 'multiply' ? (
        <>
          <div className="lab2b-blk-controls lab2b-mt-sm">
            <span className="lab2b-ctl-label">输出块</span>
            <div className="segmented" role="group" aria-label="选择输出块">
              {calcsMapped.map(({ calc, idx }) => (
                <button
                  key={idx}
                  type="button"
                  className={selected === idx ? 'is-active' : ''}
                  aria-pressed={selected === idx}
                  aria-label={`输出块 ${blockName(calc.i, calc.j)}`}
                  onClick={() => setStep(idx * 3)}
                >
                  {blockName(calc.i, calc.j)}
                </button>
              ))}
            </div>
            <span className="lab2b-ctl-label">计算步骤</span>
            <button
              type="button"
              className="lab-btn lab-btn--sm"
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              disabled={step === 0}
            >
              上一步
            </button>
            <button
              type="button"
              className="lab-btn lab-btn--sm"
              onClick={() => setStep((value) => Math.min(11, value + 1))}
              disabled={step === 11}
            >
              下一步
            </button>
            <span className="lab2b-blk-stepinfo" aria-live="polite">
              第 <b>{step + 1}</b> / 12 步 · <b>{blockName(blockRow, blockCol)}</b> · {phaseText}
            </span>
          </div>

          <div className="lab2b-blk-main">
            <div className="lab2b-blk-left">
              <div className="lab2b-block-head">
                <span>分块输出 C = AB</span>
                <span className="lab2b-hint">点击任意块可切换</span>
              </div>
              <div className="lab2b-cblocks" role="group" aria-label="分块输出 C 的四个块">
                {calcsMapped.map(({ calc, idx }) => {
                  const isSelected = selected === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`lab2b-cblock${isSelected ? ' is-selected' : ''}`}
                      onClick={() => setStep(idx * 3)}
                      aria-pressed={isSelected}
                      aria-label={`输出块 ${blockName(calc.i, calc.j)}，点击查看它的计算`}
                    >
                      <span className="lab2b-cblock-label">
                        <M>{String.raw`C_{${calc.i + 1}${calc.j + 1}}`}</M>
                        <span className="lab2b-cblock-tag">{isSelected ? '当前' : ''}</span>
                      </span>
                      <StaticMatrix matrix={calc.sum} small name={`输出块 ${blockName(calc.i, calc.j)}`} />
                    </button>
                  );
                })}
              </div>
              <p className="lab2b-hint lab2b-mt-xs">
                每个块都是 <M>{String.raw`A_{i1}B_{1j}+A_{i2}B_{2j}`}</M> 的结果；下方验证它们与直接相乘的 AB 相同。
              </p>
            </div>

            <div className="lab2b-blk-right">
              <div className="lab2b-block-head">
                <span>
                  当前输出块 <M>{String.raw`C_{${blockRow + 1}${blockCol + 1}}`}</M> 的计算
                </span>
                <span className="lab2b-hint">两个块乘积，再相加</span>
              </div>
              <p className="lab2b-hint lab2b-hint--before">
                <M>{String.raw`C_{${blockRow + 1}${blockCol + 1}}=A_{${blockRow + 1}1}B_{1${blockCol + 1}}+A_{${blockRow + 1}2}B_{2${blockCol + 1}}`}</M>
              </p>
              <div className="lab2b-calc">
                {[0, 1].map((k) => {
                  const aBlock = k === 0 ? selectedCalc.a0 : selectedCalc.a1;
                  const bBlock = k === 0 ? selectedCalc.b0 : selectedCalc.b1;
                  const product = k === 0 ? selectedCalc.p0 : selectedCalc.p1;
                  return (
                    <div
                      key={k}
                      className={`lab2b-calc-row${phase === k ? ' is-active' : ''}`}
                    >
                      <span className="lab2b-calc-tag">第 {k + 1} 项</span>
                      <div className="lab2b-calc-eq">
                        <StaticMatrix
                          matrix={aBlock}
                          small
                          name={`块 A ${blockRow + 1}${k + 1}`}
                          label={<M>{String.raw`A_{${blockRow + 1}${k + 1}}`}</M>}
                        />
                        <span className="lab2b-eqop">×</span>
                        <StaticMatrix
                          matrix={bBlock}
                          small
                          name={`块 B ${k + 1}${blockCol + 1}`}
                          label={<M>{String.raw`B_{${k + 1}${blockCol + 1}}`}</M>}
                        />
                        <span className="lab2b-eqop">=</span>
                        <StaticMatrix
                          matrix={product}
                          small
                          name={`第 ${k + 1} 个块乘积`}
                          label={<M>{String.raw`A_{${blockRow + 1}${k + 1}}B_{${k + 1}${blockCol + 1}}`}</M>}
                        />
                      </div>
                    </div>
                  );
                })}
                <div className={`lab2b-calc-row is-sum${phase === 2 ? ' is-active' : ''}`}>
                  <span className="lab2b-calc-tag">相加</span>
                  <div className="lab2b-calc-eq">
                    <StaticMatrix
                      matrix={selectedCalc.p0}
                      small
                      name="第 1 个块乘积"
                      label={<M>{String.raw`A_{${blockRow + 1}1}B_{1${blockCol + 1}}`}</M>}
                    />
                    <span className="lab2b-eqop">+</span>
                    <StaticMatrix
                      matrix={selectedCalc.p1}
                      small
                      name="第 2 个块乘积"
                      label={<M>{String.raw`A_{${blockRow + 1}2}B_{2${blockCol + 1}}`}</M>}
                    />
                    <span className="lab2b-eqop">=</span>
                    <StaticMatrix
                      matrix={selectedCalc.sum}
                      small
                      name={`输出块 ${blockName(blockRow, blockCol)}`}
                      label={<M>{String.raw`C_{${blockRow + 1}${blockCol + 1}}`}</M>}
                      cellClass={(r, c) => (r === c ? 'is-hl' : '')}
                    />
                    <span className={`lab2b-badge ${selectedCalc.ok ? 'is-ok' : 'is-bad'}`}>
                      {selectedCalc.ok ? '✓ 与直接 AB 一致' : '✗ 与直接 AB 不一致'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lab2b-blk-verify">
            <div className="lab2b-block-head">
              <span>直接按普通矩阵乘法算出的 AB（4×4，虚线为分块线）</span>
              <span className="lab2b-hint">高亮块 = 当前输出块 C_ij</span>
            </div>
            <div className="lab2b-blk-verify-grid">
              <StaticMatrix
                matrix={directAB}
                name="直接相乘得到的 AB"
                label={<M>AB</M>}
                cellClass={directClass}
              />
              <div className="lab2b-col" style={{ flex: '1 1 190px', minWidth: 0 }}>
                <div className="lab2b-adj-result-row is-ok" style={{ marginTop: 0 }}>
                  <span className={`lab2b-badge ${allOk && blockwiseOk ? 'is-ok' : 'is-bad'}`}>
                    {allOk && blockwiseOk ? '✓ 分块乘法与直接 AB 完全一致' : '✗ 有不一致的块'}
                  </span>
                  <span className="lab2b-hint">
                    逐块算出 4 个 <M>{String.raw`C_{ij}`}</M> 再拼成 4×4 矩阵，恰好就是直接相乘的{' '}
                    <M>AB</M>：分块乘法只是把「行 × 列」的过程按块打包，结果不变。
                  </span>
                </div>
                <div className="lab2b-quiet lab2b-mt-xs">
                  当前块 <M>{String.raw`C_{${blockRow + 1}${blockCol + 1}}`}</M> 应等于 AB 中第{' '}
                  {2 * blockRow + 1}–{2 * blockRow + 2} 行、第 {2 * blockCol + 1}–{2 * blockCol + 2} 列的那一块（已高亮）。
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="lab2b-blk-transpose lab2b-mt-sm">
          <p className="lab2b-lead">
            分块转置和普通转置一样有 <M>{String.raw`(AB)^T=B^TA^T`}</M>：<strong>块的位置互换，而且每个块自身也要转置</strong>。
            下面左边是 <M>{String.raw`AB`}</M> 的转置，右边是按分块公式算出的 <M>{String.raw`B^TA^T`}</M>。
          </p>
          <div className="lab2b-eqrow">
            <StaticMatrix
              matrix={ABt}
              name="AB 的转置"
              label={<M>{String.raw`(AB)^T`}</M>}
              cellClass={borderClass}
            />
            <span className="lab2b-eqop">=</span>
            <StaticMatrix
              matrix={BtAt}
              name="B 的转置乘 A 的转置"
              label={<M>{String.raw`B^TA^T`}</M>}
              cellClass={borderClass}
            />
            <span className={`lab2b-badge ${transposeOk ? 'is-ok' : 'is-bad'}`}>
              {transposeOk ? '✓ 相等' : '✗ 不相等'}
            </span>
          </div>
          <div className="lab2b-quiet">
            按块看：<M>{String.raw`[(AB)^T]_{ij}=(C_{ji})^T`}</M>，其中{' '}
            <M>{String.raw`C_{ji}=\sum_{k=1}^{2}A_{jk}B_{ki}`}</M>，转置后变成{' '}
            <M>{String.raw`\sum_{k=1}^{2}(B_{ki})^T(A_{jk})^T`}</M>；而{' '}
            <M>{String.raw`B^T`}</M> 的块 <M>{String.raw`(i,k)`}</M> 是 <M>{String.raw`(B_{ki})^T`}</M>，
            <M>{String.raw`A^T`}</M> 的块 <M>{String.raw`(k,j)`}</M> 是{' '}
            <M>{String.raw`(A_{jk})^T`}</M>，相乘正好得到它。所以：先 <M>{String.raw`B^T`}</M> 后{' '}
            <M>{String.raw`A^T`}</M>，块顺序反过来，每块自己也转置。
          </div>
          <div className="lab2b-quiet">
            小练习：对比「分块乘法」视图里 <M>{String.raw`C_{12}`}</M> 的计算，再看看它在{' '}
            <M>{String.raw`(AB)^T`}</M> 里跑到哪个块（第 2 块行第 1 块列），并确认那个块等于{' '}
            <M>{String.raw`(C_{12})^T`}</M>。
          </div>
        </div>
      )}
    </LabFrame>
  );
}
