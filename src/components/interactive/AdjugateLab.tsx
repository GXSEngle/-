import { useMemo, useState, type ReactNode } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import {
  adjugate,
  cofactor,
  cofactorMatrixSquare,
  determinant,
  fmt,
  identity,
  inverseByAdjugate,
  matrixEqual,
  minor,
  minorMatrix,
  multiplyMatrices,
  scaleMatrix,
  verifyInverse,
  type Matrix,
} from '@/lib/math';
import './labs-2b.css';

type PresetId = 'invertible' | 'singular' | 'identity' | 'random' | 'custom';

const DEFAULT_MATRIX: Matrix = [
  [1, 2, 3],
  [0, 1, 4],
  [5, 6, 0],
];

const PRESETS: Array<{ id: PresetId; label: string; matrix: Matrix }> = [
  { id: 'invertible', label: '可逆整数', matrix: DEFAULT_MATRIX },
  { id: 'singular', label: '奇异（|A|=0）', matrix: [[1, 2, 3], [0, 1, 4], [1, 3, 7]] },
  { id: 'identity', label: '单位阵 E', matrix: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] },
];

const DET_EPS = 1e-9;
const INITIAL_REVEALED = (): boolean[] => [true, false, false, false, false, false, false, false, false];

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function randomInvertible3(): Matrix {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const candidate: Matrix = Array.from({ length: 3 }, () =>
      Array.from({ length: 3 }, () => Math.floor(Math.random() * 5) - 2),
    );
    const det = determinant(candidate);
    if (Math.abs(det) > DET_EPS && Math.abs(det) <= 30) return candidate;
  }
  return clone(DEFAULT_MATRIX);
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

interface CofactorGridProps {
  cof: Matrix;
  revealed: boolean[];
  selected: { r: number; c: number };
  onPick: (r: number, c: number) => void;
}

/** The cofactor matrix C = (A_ij): cells are revealed one at a time. */
function CofactorGrid({ cof, revealed, selected, onPick }: CofactorGridProps) {
  return (
    <div className="lab2b-mat" role="group" aria-label="代数余子式矩阵 C，逐格显示代数余子式 A 下标 i j">
      <span className="lab2b-mat-bracket" aria-hidden="true" />
      <div className="lab2b-mat-grid" style={{ gridTemplateColumns: 'repeat(3, auto)' }}>
        {cof.map((row, r) =>
          row.map((value, c) => {
            const idx = r * 3 + c;
            const isRevealed = revealed[idx];
            const isPicked = selected.r === r && selected.c === c;
            const classes = [
              'lab2b-mat-cell',
              isPicked ? 'is-picked' : '',
              !isRevealed ? 'is-unknown' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={idx}
                type="button"
                className={classes}
                onClick={() => onPick(r, c)}
                aria-pressed={isPicked}
                aria-label={
                  isRevealed
                    ? `代数余子式 A ${r + 1}${c + 1} 等于 ${nice(value)}；点击选中 A 中对应元素`
                    : `代数余子式 A ${r + 1}${c + 1} 尚未生成；点击生成并选中`
                }
              >
                {isRevealed ? nice(value) : '?'}
              </button>
            );
          }),
        )}
      </div>
      <span className="lab2b-mat-bracket lab2b-mat-bracket--right" aria-hidden="true" />
    </div>
  );
}

interface AdjugateGridProps {
  adj: Matrix;
  selected: { r: number; c: number };
  onPick: (r: number, c: number) => void;
}

/** A* = C^T: cell (r, c) holds the cofactor A_{c,r}; clicking selects its source in A. */
function AdjugateGrid({ adj, selected, onPick }: AdjugateGridProps) {
  return (
    <div className="lab2b-mat" role="group" aria-label="伴随矩阵 A 星，点击格子可回到 A 中对应的元素">
      <span className="lab2b-mat-bracket" aria-hidden="true" />
      <div className="lab2b-mat-grid" style={{ gridTemplateColumns: 'repeat(3, auto)' }}>
        {adj.map((row, r) =>
          row.map((value, c) => {
            const sourceR = c;
            const sourceC = r;
            const isPicked = selected.r === sourceR && selected.c === sourceC;
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                className={`lab2b-mat-cell${isPicked ? ' is-picked' : ''}`}
                onClick={() => onPick(sourceR, sourceC)}
                aria-pressed={isPicked}
                aria-label={`A 星第 ${r + 1} 行第 ${c + 1} 列，等于代数余子式 A ${sourceR + 1}${sourceC + 1} = ${nice(value)}；点击回到 A 中对应元素`}
              >
                {nice(value)}
              </button>
            );
          }),
        )}
      </div>
      <span className="lab2b-mat-bracket lab2b-mat-bracket--right" aria-hidden="true" />
    </div>
  );
}

export function AdjugateLab() {
  const [matrix, setMatrix] = useState<Matrix>(() => clone(DEFAULT_MATRIX));
  const [preset, setPreset] = useState<PresetId>('invertible');
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [revealed, setRevealed] = useState<boolean[]>(INITIAL_REVEALED);
  const [showAdj, setShowAdj] = useState(false);

  const det = useMemo(() => determinant(matrix), [matrix]);
  const cof = useMemo(() => cofactorMatrixSquare(matrix), [matrix]);
  const adj = useMemo(() => adjugate(matrix), [matrix]);
  const invertible = Math.abs(det) > DET_EPS;

  const revealedCount = useMemo(() => revealed.filter(Boolean).length, [revealed]);
  const allRevealed = revealedCount === 9;

  const selR = selected.r;
  const selC = selected.c;
  const selValue = matrix[selR][selC];
  const selMinor = useMemo(() => minorMatrix(matrix, selR, selC), [matrix, selR, selC]);
  const selM = useMemo(() => minor(matrix, selR, selC), [matrix, selR, selC]);
  const selSign = (selR + selC) % 2 === 0 ? 1 : -1;
  const selA = useMemo(() => cofactor(matrix, selR, selC), [matrix, selR, selC]);

  const e3 = useMemo(() => identity(3), []);
  const expected = useMemo(() => scaleMatrix(det, e3), [det, e3]);
  const productAA = useMemo(() => multiplyMatrices(matrix, adj), [matrix, adj]);
  const productAstarA = useMemo(() => multiplyMatrices(adj, matrix), [adj, matrix]);
  const okAA = useMemo(() => matrixEqual(productAA, expected, 1e-8), [productAA, expected]);
  const okAstarA = useMemo(() => matrixEqual(productAstarA, expected, 1e-8), [productAstarA, expected]);

  const inv = useMemo<Matrix | null>(() => (invertible ? inverseByAdjugate(matrix) : null), [matrix, invertible]);
  const invVerified = useMemo(() => (inv ? verifyInverse(matrix, inv) : false), [matrix, inv]);

  const productAAClass = (r: number, c: number): string => {
    if (r === c && invertible) return 'is-hl';
    return Math.abs(productAA[r]?.[c] ?? 0) > 1e-8 ? 'is-rust' : 'is-faint';
  };
  const productAstarAClass = (r: number, c: number): string => {
    if (r === c && invertible) return 'is-hl';
    return Math.abs(productAstarA[r]?.[c] ?? 0) > 1e-8 ? 'is-rust' : 'is-faint';
  };

  const expectedClass = (r: number, c: number): string => {
    if (r === c && invertible) return 'is-hl';
    return 'is-faint';
  };

  const resetProgression = () => {
    setSelected({ r: 0, c: 0 });
    setRevealed(INITIAL_REVEALED());
    setShowAdj(false);
  };

  const loadMatrix = (next: Matrix, nextPreset: PresetId) => {
    setMatrix(clone(next));
    setPreset(nextPreset);
    resetProgression();
  };

  const loadPreset = (id: PresetId) => {
    const found = PRESETS.find((item) => item.id === id);
    if (!found) return;
    loadMatrix(found.matrix, id);
  };

  const randomize = () => {
    loadMatrix(randomInvertible3(), 'random');
  };

  const resetAll = () => {
    loadMatrix(DEFAULT_MATRIX, 'invertible');
    setEditing(false);
  };

  const handleMatrixEdit = (next: Matrix) => {
    setMatrix(clone(next));
    setPreset('custom');
    resetProgression();
  };

  /** Clicking any cell of A selects it and reveals its cofactor (step by step, any order). */
  const selectCell = (r: number, c: number) => {
    setSelected({ r, c });
    const idx = r * 3 + c;
    if (!revealed[idx]) {
      setRevealed((prev) => prev.map((flag, i) => (i === idx ? true : flag)));
    }
  };

  const revealNext = () => {
    const idx = revealed.findIndex((flag) => !flag);
    if (idx < 0) return;
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    setSelected({ r, c });
    setRevealed((prev) => prev.map((flag, i) => (i === idx ? true : flag)));
  };

  const revealAll = () => {
    setRevealed(Array.from({ length: 9 }, () => true));
  };

  const restart = () => {
    resetProgression();
  };

  const transposeToAdjugate = () => {
    if (!allRevealed || showAdj) return;
    setShowAdj(true);
  };

  return (
    <LabFrame
      experiment="2.6"
      title="伴随矩阵生成器：从余子式到 A*"
      subtitle={
        <>
          点一点 3×3 矩阵里的元素，看余子式 <M>{String.raw`M_{ij}`}</M>、符号{' '}
          <M>{String.raw`(-1)^{i+j}`}</M> 与代数余子式 <M>{String.raw`A_{ij}`}</M>{' '}
          怎样逐格拼成代数余子式矩阵，再转置成 <M>{String.raw`A^*`}</M>，最后验证{' '}
          <M>{String.raw`AA^*=A^*A=|A|E`}</M>。
        </>
      }
      observation={
        <>
          <p>
            先把展开顺序放慢：点击 A 的不同位置，比较 <M>{String.raw`M_{ij}`}</M> 与{' '}
            <M>{String.raw`A_{ij}`}</M> 的符号差别；再点「全部显示」和「转置，得到 A*」，对照 C 与 A*
            中同一个数落在哪一行哪一列。为什么是「先算代数余子式矩阵，再转置」，而不是直接把 A 转置？
          </p>
          <p>
            小任务：选「奇异（|A|=0）」预设，把 9 格全部生成并转置，观察 <M>{String.raw`AA^*`}</M> 与{' '}
            <M>{String.raw`A^*A`}</M> 变成了什么（<M>O</M>）；再想清楚：既然{' '}
            <M>{String.raw`AA^*=|A|E`}</M> 仍然成立，为什么此时不能写{' '}
            <M>{String.raw`A^{-1}=A^*/|A|`}</M>？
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
        <button
          type="button"
          className="lab-btn"
          aria-expanded={editing}
          aria-controls="adj-matrix-editor"
          onClick={() => setEditing((value) => !value)}
        >
          {editing ? '收起编辑' : '编辑矩阵'}
        </button>
        <button type="button" className="lab-btn" onClick={resetAll}>
          重置
        </button>
      </div>

      <section className="lab2b-section lab2b-section--first" aria-labelledby="adj-step-one">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">一</span>
          <h5 className="lab2b-section-title" id="adj-step-one">
            选中一个元素：划去所在行、列，算它的代数余子式
          </h5>
        </div>

        <div className="lab2b-adj-top">
          <div className="lab2b-adj-pickcol">
            <div className="lab2b-block-head">
              <span>矩阵 A（3×3）</span>
              <span className="lab2b-hint lab2b-inline-hint">点击任意元素；它所在的行、列会被划去</span>
            </div>
            <div className="lab2b-pick" role="group" aria-label="矩阵 A，点击元素查看它的余子式与代数余子式">
              <div className="lab2b-pick-row lab2b-pick-row--head" aria-hidden="true">
                <span className="lab2b-pick-corner" />
                {[0, 1, 2].map((c) => (
                  <span key={c} className={`lab2b-pick-head${selC === c ? ' is-line' : ''}`}>
                    {c + 1}
                  </span>
                ))}
              </div>
              {matrix.map((row, r) => (
                <div className="lab2b-pick-row" key={r}>
                  <span
                    className={`lab2b-pick-head lab2b-pick-head--row${selR === r ? ' is-line' : ''}`}
                    aria-hidden="true"
                  >
                    {r + 1}
                  </span>
                  {row.map((value, c) => {
                    const isPicked = selR === r && selC === c;
                    const inSelectedLine = selR === r || selC === c;
                    const isCross = inSelectedLine && !isPicked;
                    const classes = [
                      'lab2b-pick-cell',
                      !isPicked && selR === r ? 'is-row' : '',
                      !isPicked && selC === c ? 'is-col' : '',
                      isCross ? 'is-cross' : '',
                      isPicked ? 'is-picked' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <button
                        key={c}
                        type="button"
                        className={classes}
                        onClick={() => selectCell(r, c)}
                        aria-pressed={isPicked}
                        aria-label={`第 ${r + 1} 行第 ${c + 1} 列，元素 ${nice(value)}；点击查看它的代数余子式`}
                      >
                        {nice(value)}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="lab2b-legend">
              <span className="lab2b-legend-item">
                <span className="lab2b-swatch lab2b-swatch--picked" aria-hidden="true" />
                选中的元素
              </span>
              <span className="lab2b-legend-item">
                <span className="lab2b-swatch lab2b-swatch--cross" aria-hidden="true" />
                计算余子式时划去的行与列
              </span>
            </div>

            {editing ? (
              <div className="lab2b-adj-editor" id="adj-matrix-editor">
                <div className="lab2b-editor-head">
                  <span>修改矩阵 A 的元素</span>
                  <span className="lab2b-hint lab2b-inline-hint">
                    数字直接生效；改动后生成进度会回到第 1 格
                  </span>
                </div>
                <div className="lab2b-matrix-editor lab2b-matrix-editor--3x3">
                  <MatrixEditor value={matrix} onChange={handleMatrixEdit} ariaLabel="矩阵 A" />
                </div>
              </div>
            ) : null}
          </div>

          <div className="lab2b-adj-detail" aria-live="polite">
            <div className="lab2b-block-head">
              <span>
                选中的元素 a<sub>{selR + 1}{selC + 1}</sub> = {nice(selValue)}
              </span>
              <span className="lab2b-hint">划去第 {selR + 1} 行、第 {selC + 1} 列，剩下 2×2</span>
            </div>
            <div className="lab2b-adj-detail-body">
              <StaticMatrix
                matrix={selMinor}
                name={`划去第 ${selR + 1} 行第 ${selC + 1} 列后剩下的 2 阶矩阵`}
                label="剩下的 2×2"
              />
              <div className="lab2b-adj-meta">
                <div>
                  余子式 <M>{String.raw`M_{${selR + 1}${selC + 1}}`}</M> = {nice(selM)}
                  <span className="lab2b-hint">（不带符号）</span>
                </div>
                <div>
                  符号 <M>{String.raw`(-1)^{${selR + 1}+${selC + 1}}`}</M> ={' '}
                  {selSign > 0 ? '+1' : '−1'}
                </div>
                <div className="lab2b-adj-cof">
                  代数余子式 <M>{String.raw`A_{${selR + 1}${selC + 1}}`}</M> ={' '}
                  {selSign > 0 ? '' : '−'}
                  <M>{String.raw`M_{${selR + 1}${selC + 1}}`}</M> = <b>{nice(selA)}</b>
                </div>
                <div className="lab2b-hint">
                  它先填进代数余子式矩阵 C 的第 {selR + 1} 行第 {selC + 1} 列；转置后，它会跑到 A* 的第{' '}
                  {selC + 1} 行第 {selR + 1} 列。
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lab2b-section" aria-labelledby="adj-step-two">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">二</span>
          <h5 className="lab2b-section-title" id="adj-step-two">
            逐格生成代数余子式矩阵 C，再转置得到 A*
          </h5>
        </div>
        <p className="lab2b-lead">
          记 <M>{String.raw`C=(A_{ij})`}</M> 为代数余子式矩阵（按原来的位置排好，<strong>先不转置</strong>）。
          那么伴随矩阵就是 <M>{String.raw`A^*=C^{T}`}</M>，即 <M>{String.raw`A^*_{ij}=A_{ji}`}</M>：
          <strong>先算代数余子式矩阵，再转置</strong>，两步不能合并成「把 A 转置」。
        </p>
        <div className="lab2b-adj-steprow">
          <button type="button" className="lab-btn" onClick={revealNext} disabled={allRevealed}>
            下一步
          </button>
          <button type="button" className="lab-btn" onClick={revealAll} disabled={allRevealed}>
            全部显示
          </button>
          <button type="button" className="lab-btn" onClick={restart}>
            重来
          </button>
          <span className="lab2b-spacer" aria-hidden="true" />
          <span className="lab2b-adj-progress" aria-live="polite">
            已生成 {revealedCount} / 9
          </span>
          <button
            type="button"
            className="lab-btn lab-btn--primary"
            onClick={transposeToAdjugate}
            disabled={!allRevealed || showAdj}
          >
            {showAdj ? '已转置 ✓' : '转置，得到 A*'}
          </button>
        </div>
        <p className="lab2b-hint lab2b-mt-xs">
          点 A 中任意格子可以单独生成那一格（逐格）；「下一步」按行列顺序补下一格；「全部显示」一次补齐 9 格。
        </p>
        {allRevealed && !showAdj ? (
          <div className="lab2b-callout lab2b-mt-xs">
            9 个代数余子式都齐了——下一步：<strong>把 C 转置</strong>，得到伴随矩阵 A*。
          </div>
        ) : null}

        <div className="lab2b-adj-flow lab2b-mt-sm">
          <div className="lab2b-flow-cell">
            <div className="lab2b-block-head">
              <span>
                代数余子式矩阵 <M>{String.raw`C=(A_{ij})`}</M>
              </span>
              <span className="lab2b-hint">点击格子可选中 A 中对应元素</span>
            </div>
            <CofactorGrid cof={cof} revealed={revealed} selected={selected} onPick={selectCell} />
            <span className="lab2b-flow-caption">
              C 的第 {selR + 1} 行第 {selC + 1} 列 = <M>{String.raw`A_{${selR + 1}${selC + 1}}`}</M> ={' '}
              {nice(selA)}
              {revealed[selR * 3 + selC] ? '' : '（尚未生成）'}
            </span>
          </div>

          <div className={`lab2b-flow-arrow${showAdj ? '' : ' lab2b-flow-arrow--wait'}`} aria-hidden="true">
            <span className="lab2b-flow-arrow-glyph">{showAdj ? '→' : '⇢'}</span>
            <span>{showAdj ? '转置' : '待转置'}</span>
          </div>

          <div className="lab2b-flow-cell">
            <div className="lab2b-block-head">
              <span>
                伴随矩阵 <M>{String.raw`A^*=C^{T}`}</M>
              </span>
              {showAdj ? (
                <span className="lab2b-badge is-ok">✓ 已由 C 转置</span>
              ) : (
                <span className="lab2b-hint">生成全部 9 格后转置</span>
              )}
            </div>
            {showAdj ? (
              <>
                <AdjugateGrid adj={adj} selected={selected} onPick={selectCell} />
                <span className="lab2b-flow-caption">
                  A* 的第 {selC + 1} 行第 {selR + 1} 列 = <M>{String.raw`A_{${selR + 1}${selC + 1}}`}</M> ={' '}
                  {nice(selA)}
                </span>
              </>
            ) : (
              <div className="lab2b-adj-placeholder">
                {allRevealed
                  ? '9 格已齐！点上方「转置，得到 A*」，把 C 的行变成列。'
                  : '先把代数余子式矩阵 C 的 9 格全部生成（可逐格点击，也可「下一步」「全部显示」），再转置得到 A*。'}
              </div>
            )}
          </div>
        </div>

        {showAdj ? (
          <div className="lab2b-adj-mapping">
            <strong>转置的对应关系：</strong>A* 的第 i 行第 j 列 = C 的第 j 行第 i 列，即{' '}
            <M>{String.raw`A^*_{ij}=A_{ji}`}</M>。对照高亮：当前选中的{' '}
            <M>{String.raw`A_{${selR + 1}${selC + 1}}`}</M> 在 C 的第 {selR + 1} 行第 {selC + 1} 列，
            转置后落在 A* 的第 {selC + 1} 行第 {selR + 1} 列。注意 A* 不是「把 A 转置」，而是「把代数余子式矩阵 C 转置」。
          </div>
        ) : null}
      </section>

      <section className="lab2b-section" aria-labelledby="adj-step-three">
        <div className="lab2b-section-head">
          <span className="lab2b-section-no">三</span>
          <h5 className="lab2b-section-title" id="adj-step-three">
            验证：A A* = A* A = |A|E
          </h5>
        </div>

        {!showAdj ? (
          <div className="lab2b-quiet">
            先完成第二步的「转置，得到 A*」；这里会自动算出 <M>{String.raw`AA^*`}</M> 与{' '}
            <M>{String.raw`A^*A`}</M>，再和 <M>{String.raw`|A|E`}</M> 逐项对照。
          </div>
        ) : (
          <>
            <div className="lab2b-inv-det">
              <span className="lab2b-inv-det-label">行列式 |A|</span>
              <span className={`lab2b-inv-det-value${invertible ? '' : ' is-zero'}`}>{nice(det)}</span>
              <span className="lab2b-inv-det-formula">
                {invertible ? '|A|E 是对角线上全为 |A| 的数量矩阵' : '|A| = 0，所以 |A|E = O（零矩阵）'}
              </span>
              <span className={`lab2b-badge ${invertible ? 'is-ok' : 'is-bad'}`}>
                {invertible ? '✓ A 可逆' : '✗ A 不可逆'}
              </span>
            </div>

            {!invertible ? (
              <div className="lab2b-warn lab2b-mt-sm">
                <strong>|A| = 0，所以 |A|E = O：</strong>两个乘积都应当是零矩阵。这仍然可以验证成功——所以{' '}
                <M>{String.raw`AA^*=A^*A=|A|E`}</M> 对奇异矩阵也成立；但 <M>{String.raw`A^{-1}=A^*/|A|`}</M>{' '}
                的分母为 0，不能作除数，因此 A 不可逆。
              </div>
            ) : null}

            <div className="lab2b-verify lab2b-mt-sm">
              <div className={`lab2b-verify-row${okAA ? ' is-ok' : ' is-bad'}`}>
                <div className="lab2b-verify-head">
                  <span>
                    <M>{String.raw`AA^*`}</M> 是否等于 <M>{String.raw`|A|E`}</M> = {nice(det)}E
                  </span>
                  <span className={`lab2b-badge ${okAA ? 'is-ok' : 'is-bad'}`}>
                    {okAA ? '✓ 相等' : '✗ 不相等'}
                  </span>
                </div>
                <div className="lab2b-eqrow">
                  <StaticMatrix
                    matrix={productAA}
                    small
                    name="A 乘伴随矩阵 A 星的乘积"
                    label={<M>{String.raw`AA^*`}</M>}
                    cellClass={productAAClass}
                  />
                  <span className="lab2b-eqop">=</span>
                  <StaticMatrix
                    matrix={expected}
                    small
                    name="行列式乘单位矩阵 |A|E"
                    label={<M>{String.raw`|A|E`}</M>}
                    cellClass={expectedClass}
                  />
                </div>
              </div>

              <div className={`lab2b-verify-row${okAstarA ? ' is-ok' : ' is-bad'}`}>
                <div className="lab2b-verify-head">
                  <span>
                    <M>{String.raw`A^*A`}</M> 是否等于 <M>{String.raw`|A|E`}</M> = {nice(det)}E
                  </span>
                  <span className={`lab2b-badge ${okAstarA ? 'is-ok' : 'is-bad'}`}>
                    {okAstarA ? '✓ 相等' : '✗ 不相等'}
                  </span>
                </div>
                <div className="lab2b-eqrow">
                  <StaticMatrix
                    matrix={productAstarA}
                    small
                    name="伴随矩阵 A 星乘 A 的乘积"
                    label={<M>{String.raw`A^*A`}</M>}
                    cellClass={productAstarAClass}
                  />
                  <span className="lab2b-eqop">=</span>
                  <StaticMatrix
                    matrix={expected}
                    small
                    name="行列式乘单位矩阵 |A|E"
                    label={<M>{String.raw`|A|E`}</M>}
                    cellClass={expectedClass}
                  />
                </div>
              </div>
            </div>

            {invertible && inv ? (
              <div className="lab2b-adj-result-row is-ok">
                <div className="lab2b-adj-inv">
                  <span className="lab2b-eq-label">
                    <M>{String.raw`A^{-1}`}</M> =
                  </span>
                  <M>{String.raw`\dfrac{1}{${nice(det)}}`}</M>
                  <span className="lab2b-eqop">·</span>
                  <StaticMatrix
                    matrix={adj}
                    small
                    name="伴随矩阵 A 星"
                    label={<M>A^*</M>}
                    cellClass={(r, c) => (r === c ? 'is-hl' : '')}
                  />
                  <span className="lab2b-eqop">=</span>
                  <StaticMatrix
                    matrix={inv}
                    small
                    name="A 的逆矩阵"
                    label={<M>{String.raw`A^{-1}`}</M>}
                  />
                  <span className={`lab2b-badge ${invVerified ? 'is-ok' : 'is-bad'}`}>
                    {invVerified ? '✓ 验证通过' : '验证未通过'}
                  </span>
                </div>
                <span className="lab2b-hint">
                  这就是伴随矩阵求逆公式：<M>{String.raw`A^{-1}=A^*/|A|`}</M>。把上面的{' '}
                  <M>{String.raw`AA^*=|A|E`}</M> 两边同除以 <M>{String.raw`|A|`}</M>（此时 <M>{String.raw`|A|\ne 0`}</M>）就得到它。
                </span>
              </div>
            ) : (
              <div className="lab2b-warn lab2b-mt-sm">
                <strong>结论：|A| = 0，A 不可逆。</strong> A* 仍然存在，且{' '}
                <M>{String.raw`AA^*=A^*A=O=|A|E`}</M>；但 <M>{String.raw`A^{-1}=A^*/|A|`}</M>{' '}
                要求 |A| ≠ 0，这里分母为 0，所以不能由 A* 求出 A⁻¹。这也再次说明：可逆 ⇔ |A| ≠ 0。
              </div>
            )}
          </>
        )}
      </section>
    </LabFrame>
  );
}
