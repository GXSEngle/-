import { useMemo, useState, type ReactNode } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import {
  adjugate,
  cloneMatrix,
  det2,
  fmt,
  identity,
  inverse,
  matrixEqual,
  multiplyMatrices,
  tidy,
  verifyInverse,
  zeros,
  type Matrix,
} from '@/lib/math';
import './labs-2b.css';

type PresetId = 'invertible' | 'singular' | 'identity' | 'scale' | 'rotation' | 'fraction' | 'random' | 'custom';

const DEFAULT_MATRIX: Matrix = [
  [2, 1],
  [3, 2],
];

const PRESETS: Array<{ id: PresetId; label: string; matrix: Matrix }> = [
  { id: 'invertible', label: '可逆整数', matrix: DEFAULT_MATRIX },
  { id: 'singular', label: '奇异（|A|=0）', matrix: [[1, 2], [2, 4]] },
  { id: 'identity', label: '单位阵 E', matrix: [[1, 0], [0, 1]] },
  { id: 'scale', label: '伸缩', matrix: [[2, 0], [0, 4]] },
  { id: 'rotation', label: '旋转 90°', matrix: [[0, -1], [1, 0]] },
  { id: 'fraction', label: '逆为分数', matrix: [[2, 1], [1, 2]] },
];

const DET_EPS = 1e-9;

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

/** Compact human-readable number with a real minus sign. */
function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

/** Parenthesise negative factors so "1·(−2)" never reads as "1·−2". */
function factor(x: number): string {
  const text = nice(x);
  return x < 0 ? `(${text})` : text;
}

function randomInvertible2(): Matrix {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const candidate: Matrix = [
      [Math.floor(Math.random() * 7) - 3, Math.floor(Math.random() * 7) - 3],
      [Math.floor(Math.random() * 7) - 3, Math.floor(Math.random() * 7) - 3],
    ];
    if (Math.abs(det2(candidate)) > DET_EPS) return candidate;
  }
  return clone(DEFAULT_MATRIX);
}

/** Explain the most visible reason a 2×2 determinant vanishes, if there is one. */
function singularReason(m: Matrix): string | null {
  const zeroRow = (row: number[]) => row.every((value) => Math.abs(value) < DET_EPS);
  if (zeroRow(m[0])) return '第 1 行全为 0';
  if (zeroRow(m[1])) return '第 2 行全为 0';
  if (zeroRow([m[0][0], m[1][0]])) return '第 1 列全为 0';
  if (zeroRow([m[0][1], m[1][1]])) return '第 2 列全为 0';
  const pivotCol = Math.abs(m[0][0]) > DET_EPS ? 0 : 1;
  if (Math.abs(m[0][pivotCol]) > DET_EPS) {
    const lambda = m[1][pivotCol] / m[0][pivotCol];
    const same =
      Math.abs(m[1][0] - lambda * m[0][0]) < 1e-8 && Math.abs(m[1][1] - lambda * m[0][1]) < 1e-8;
    if (same) {
      if (Math.abs(lambda - 1) < 1e-8) return '第 1 行与第 2 行完全相同';
      return `第 2 行 = ${nice(lambda)} × 第 1 行，两行成比例`;
    }
  }
  return null;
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

export function InverseLab() {
  const [matrix, setMatrix] = useState<Matrix>(() => clone(DEFAULT_MATRIX));
  const [preset, setPreset] = useState<PresetId>('invertible');

  const [a, b] = matrix[0];
  const [c, d] = matrix[1];

  // A^{-1} = (1/|A|) [[d, -b], [-c, a]]; the numerator is the 2×2 adjugate A*.
  const numerator = useMemo<Matrix>(() => [[d, -b], [-c, a]], [b, c, d, a]);

  const det = useMemo(() => det2(matrix), [matrix]);
  const ad = useMemo(() => tidy(a * d), [a, d]);
  const bc = useMemo(() => tidy(b * c), [b, c]);
  const invertible = Math.abs(det) > DET_EPS;

  const inv = useMemo<Matrix | null>(() => (invertible ? inverse(matrix) : null), [matrix, invertible]);
  const adj = useMemo<Matrix>(() => adjugate(matrix), [matrix]);

  const e2 = useMemo(() => identity(2), []);
  const o2 = useMemo(() => zeros(2, 2), []);

  const productLeft = useMemo<Matrix | null>(
    () => (inv ? multiplyMatrices(matrix, inv) : null),
    [matrix, inv],
  );
  const productRight = useMemo<Matrix | null>(
    () => (inv ? multiplyMatrices(inv, matrix) : null),
    [matrix, inv],
  );
  const leftOk = productLeft ? matrixEqual(productLeft, e2) : false;
  const rightOk = productRight ? matrixEqual(productRight, e2) : false;
  const verified = useMemo(() => (inv ? verifyInverse(matrix, inv) : false), [matrix, inv]);

  const starProduct = useMemo(() => multiplyMatrices(matrix, adj), [matrix, adj]);
  const starOk = useMemo(() => matrixEqual(starProduct, o2), [starProduct, o2]);

  const reason = useMemo(() => (invertible ? null : singularReason(matrix)), [matrix, invertible]);

  // Only fill A ← A^{-1} when the inverse displays as a clean decimal in the editor.
  const invClean = useMemo(() => {
    if (!inv) return false;
    return inv.every((row) => row.every((value) => Math.abs(value * 1000 - Math.round(value * 1000)) < 1e-7));
  }, [inv]);

  const detExpr = useMemo(() => {
    const adText = `${factor(a)}·${factor(d)}`;
    const bcText = `${factor(b)}·${factor(c)}`;
    const bcPart = bc < 0 ? `(${nice(bc)})` : nice(bc);
    return `ad − bc = ${adText} − ${bcText} = ${nice(ad)} − ${bcPart} = ${nice(det)}`;
  }, [a, b, c, d, ad, bc, det]);

  const loadMatrix = (next: Matrix, nextPreset: PresetId) => {
    setMatrix(clone(next));
    setPreset(nextPreset);
  };

  const loadPreset = (id: PresetId) => {
    const found = PRESETS.find((item) => item.id === id);
    if (!found) return;
    loadMatrix(found.matrix, id);
  };

  const randomize = () => {
    loadMatrix(randomInvertible2(), 'random');
  };

  const resetAll = () => {
    loadMatrix(DEFAULT_MATRIX, 'invertible');
  };

  const handleMatrixEdit = (next: Matrix) => {
    setMatrix(clone(next));
    setPreset('custom');
  };

  const applyInverseToA = () => {
    if (!inv || !invClean) return;
    loadMatrix(inv, 'custom');
  };

  return (
    <LabFrame
      experiment="2.5"
      title="逆矩阵探索器：先看 |A|，再求 A⁻¹"
      subtitle="编辑 2×2 矩阵 A，实时读出 |A| = ad − bc 与可逆性；可逆时套二阶公式求出 A⁻¹，并亲手验证 A A⁻¹ = A⁻¹ A = E。"
      observation={
        <>
          <p>
            改动 A 的某一格（例如把 a₂₁ 从 3 改成 4），观察 |A| 从非零跳到 0 的那一瞬间：A 立刻变成不可逆，A⁻¹
            那一栏也随之消失。你能指出是 ad − bc 里的哪一项把它变成 0 的吗？
          </p>
          <p>
            小任务：选「伸缩」预设，点「令 A ← A⁻¹」，比较新的 |A| 与原来的 |A|（提示：|A⁻¹| = 1/|A|）；再选「奇异」预设，确认
            A A* = O，并解释为什么此时不能写 A⁻¹ = A*/|A|。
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
          <button
            type="button"
            className="lab-btn"
            aria-pressed={preset === 'random'}
            onClick={randomize}
          >
            随机可逆
          </button>
        </div>
        <span className="lab2b-spacer" aria-hidden="true" />
        <button type="button" className="lab-btn" onClick={resetAll}>
          重置
        </button>
      </div>

      <section className="lab2b-section lab2b-section--first" aria-labelledby="inv-step-one">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">一</span>
          <h5 className="lab2b-section-title" id="inv-step-one">
            先算 |A| = ad − bc，判断可不可逆
          </h5>
        </div>
        <div className="lab2b-cols">
          <div className="lab2b-col">
            <div className="lab2b-editor-panel">
              <div className="lab2b-editor-head">
                <span>矩阵 A（2×2）</span>
                <span className="lab2b-hint lab2b-inline-hint">直接改格子；支持整数、小数、分数</span>
              </div>
              <div className="lab2b-matrix-editor lab2b-matrix-editor--2x2">
                <MatrixEditor value={matrix} onChange={handleMatrixEdit} ariaLabel="矩阵 A" />
              </div>
            </div>
          </div>
          <div className="lab2b-col">
            <div className="lab2b-inv-det">
              <span className="lab2b-inv-det-label">行列式 |A|</span>
              <span className={`lab2b-inv-det-value${Math.abs(det) <= DET_EPS ? ' is-zero' : ''}`}>
                {nice(det)}
              </span>
              <span className="lab2b-inv-det-formula">{detExpr}</span>
            </div>
            <div className="lab2b-inv-status" aria-live="polite">
              {invertible ? (
                <>
                  <span className="lab2b-badge is-ok">✓ 可逆</span>
                  <span className="lab2b-hint">
                    <M>{String.raw`|A|\ne 0`}</M>，所以 A 可逆，A⁻¹ 存在且唯一。
                  </span>
                </>
              ) : (
                <>
                  <span className="lab2b-badge is-bad">✗ 不可逆</span>
                  <span className="lab2b-hint">
                    <M>{String.raw`|A|=0`}</M>，所以 A 不可逆，A⁻¹ 不存在。
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="lab2b-section" aria-labelledby="inv-step-two">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">二</span>
          <h5 className="lab2b-section-title" id="inv-step-two">
            {invertible ? '套二阶公式求 A⁻¹，并验证 A A⁻¹ = A⁻¹ A = E' : '|A| = 0：为什么 A⁻¹ 不存在'}
          </h5>
        </div>

        {invertible && inv && productLeft && productRight ? (
          <>
            <div className="lab2b-inv-formula">
              <div className="lab2b-inv-formula-line">
                <M>{String.raw`A^{-1}=\dfrac{1}{|A|}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M>
              </div>
              <div className="lab2b-inv-formula-line">
                <span className="lab2b-eq-label">
                  <M>{String.raw`A^{-1}`}</M> =
                </span>
                <M>{String.raw`\dfrac{1}{${nice(det)}}`}</M>
                <span className="lab2b-eqop">·</span>
                <StaticMatrix
                  matrix={numerator}
                  small
                  name="二阶伴随矩阵 A 星"
                  label={<M>{String.raw`A^*`}</M>}
                />
                <span className="lab2b-eqop">=</span>
                <StaticMatrix matrix={inv} name="A 的逆矩阵 A 逆" label={<M>{String.raw`A^{-1}`}</M>} />
                <span className={`lab2b-badge ${verified ? 'is-ok' : 'is-bad'}`}>
                  {verified ? '✓ 验证通过' : '✗ 验证未通过'}
                </span>
              </div>
            </div>

            <div className="lab2b-verify lab2b-mt-sm">
              <div className={`lab2b-verify-row${leftOk && rightOk ? ' is-ok' : ' is-bad'}`}>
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
                    name="A 乘 A 逆的乘积"
                    label={<M>{String.raw`AA^{-1}`}</M>}
                    cellClass={(r, c) => (r === c ? 'is-hl' : '')}
                  />
                  <span className="lab2b-eqop">=</span>
                  <StaticMatrix
                    matrix={e2}
                    small
                    name="二阶单位矩阵 E"
                    label={<M>E</M>}
                    cellClass={(r, c) => (r === c ? 'is-hl' : 'is-faint')}
                  />
                  <span className="lab2b-hint">
                    {leftOk ? '对角线上都是 1，其余都是 0。' : '乘积不是单位矩阵，请检查输入。'}
                  </span>
                </div>
              </div>
              <div className={`lab2b-verify-row${rightOk && leftOk ? ' is-ok' : ' is-bad'}`}>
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
                    name="A 逆乘 A 的乘积"
                    label={<M>{String.raw`A^{-1}A`}</M>}
                    cellClass={(r, c) => (r === c ? 'is-hl' : '')}
                  />
                  <span className="lab2b-eqop">=</span>
                  <StaticMatrix
                    matrix={e2}
                    small
                    name="二阶单位矩阵 E"
                    label={<M>E</M>}
                    cellClass={(r, c) => (r === c ? 'is-hl' : 'is-faint')}
                  />
                  <span className="lab2b-hint">
                    {rightOk ? '左右乘都得到 E，A⁻¹ 确实存在。' : '乘积不是单位矩阵，请检查输入。'}
                  </span>
                </div>
              </div>
            </div>

            <div className="lab2b-inv-actions">
              <button
                type="button"
                className="lab-btn"
                onClick={applyInverseToA}
                disabled={!invClean}
              >
                令 A ← A⁻¹
              </button>
              <span className="lab2b-hint">
                {invClean
                  ? '试试看：把 A 换成 A⁻¹ 后，|A| 变成 1/|A|，而 A⁻¹ 的逆矩阵又回到原来的 A。'
                  : 'A⁻¹ 含循环小数，填入编辑器会损失精度，这一步先不执行；换「可逆整数」「伸缩」或「旋转」再试。'}
              </span>
            </div>

            <div className="lab2b-quiet lab2b-mt-sm">
              公式里分子上的矩阵 <M>{String.raw`\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M> 正是 A 的伴随矩阵{' '}
              <M>A^*</M>：<M>{String.raw`A^{-1}=A^*/|A|`}</M>。实验 2.6 会把它系统地生成出来。
            </div>
          </>
        ) : (
          <div className="lab2b-inv-singular">
            <div className="lab2b-warn" role="status" aria-live="polite">
              <strong>|A| = 0，矩阵 A 不可逆，A⁻¹ 不存在。</strong>{' '}
              {reason ? `原因：${reason}，所以 |A| = 0。` : '因为 ad − bc = 0，所以 |A| = 0。'}{' '}
              二阶公式 <M>{String.raw`A^{-1}=\dfrac{1}{|A|}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M>{' '}
              的分母是 0，不能作除数；另一方面，若 A 可逆，由 <M>{String.raw`AA^{-1}=E`}</M> 取行列式会得到{' '}
              <M>{String.raw`|A|\cdot|A^{-1}|=1`}</M>，与 <M>{String.raw`|A|=0`}</M> 矛盾。
            </div>
            <div className="lab2b-inv-adjnote">
              <span className="lab2b-hint">
                不过分子上的矩阵（伴随矩阵）<M>A^*</M> 仍然算得出来：
              </span>
              <StaticMatrix
                matrix={numerator}
                small
                name="二阶伴随矩阵 A 星"
                label={<M>{String.raw`A^*=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M>}
              />
            </div>
            <div className="lab2b-eqrow">
              <StaticMatrix
                matrix={starProduct}
                small
                name="A 乘伴随矩阵 A 星的乘积"
                label={<M>{String.raw`AA^*`}</M>}
                cellClass={(r, c) => (Math.abs(starProduct[r][c]) > 1e-8 ? 'is-rust' : 'is-faint')}
              />
              <span className="lab2b-eqop">=</span>
              <StaticMatrix
                matrix={o2}
                small
                name="二阶零矩阵"
                label={<M>{String.raw`|A|E=O`}</M>}
                cellClass={() => 'is-faint'}
              />
              <span className={`lab2b-badge ${starOk ? 'is-ok' : 'is-bad'}`}>
                {starOk ? '✓ 等于 O' : '✗ 不等于 O'}
              </span>
            </div>
            <div className="lab2b-quiet">
              这说明 <M>{String.raw`AA^*=|A|E`}</M> 在 <M>{String.raw`|A|=0`}</M> 时仍然成立，只是右边变成了零矩阵{' '}
              <M>O</M>；但 <M>{String.raw`A^{-1}=A^*/|A|`}</M> 不能写，因为分母为 0。换一组可逆的 A，再观察
              <M>{String.raw`AA^*`}</M> 怎样变成 <M>{String.raw`|A|E`}</M>。
            </div>
          </div>
        )}
      </section>
    </LabFrame>
  );
}
