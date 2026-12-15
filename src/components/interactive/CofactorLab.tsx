import { useMemo, useState, type ReactNode } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import {
  cofactor,
  cofactorCombination,
  determinant,
  fmt,
  minor,
  minorMatrix,
  replaceColumn,
  replaceRow,
  tidy,
} from '@/lib/math';
import { parseNumericAnswer } from '@/lib/grading';
import './labs-b.css';

type ExpandMode = 'row' | 'col';
type ReplaceMode = 'row' | 'col';
type PresetId = 'ones' | 'plain' | 'singular' | 'random' | 'custom';

const DEFAULT_MATRIX: number[][] = [
  [1, 1, 1, 1],
  [2, 1, 0, 3],
  [0, 2, 1, 1],
  [1, 0, 2, 1],
];

const PRESETS: Array<{ id: PresetId; label: string; matrix: number[][] }> = [
  { id: 'ones', label: '首行全 1', matrix: DEFAULT_MATRIX },
  {
    id: 'plain',
    label: '普通整数',
    matrix: [
      [2, 0, 1, 0],
      [1, 3, 0, 2],
      [0, 1, 2, 1],
      [3, 0, 1, 2],
    ],
  },
  {
    id: 'singular',
    label: '两行相同（D = 0）',
    matrix: [
      [1, 1, 1, 1],
      [2, 1, 0, 3],
      [1, 1, 1, 1],
      [1, 0, 2, 1],
    ],
  },
];

const PROP_TOL = 1e-7;

function clone(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function randomMatrix4(): number[][] {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const candidate = Array.from({ length: 4 }, () =>
      Array.from({ length: 4 }, () => Math.floor(Math.random() * 7) - 3),
    );
    const det = determinant(candidate);
    if (det !== 0 && Math.abs(det) <= 120) return candidate;
  }
  return clone(PRESETS[1].matrix);
}

function isZeroVector(vector: number[]): boolean {
  return vector.every((value) => Math.abs(value) < 1e-8);
}

/** If u = λ·v for some λ, return λ (zero vectors included); otherwise null. */
function proportionalTo(u: number[], v: number[]): number | null {
  const uZero = isZeroVector(u);
  const vZero = isZeroVector(v);
  if (vZero) return uZero ? 0 : null;
  if (uZero) return 0;
  const pivot = v.findIndex((value) => Math.abs(value) > 1e-8);
  if (pivot < 0) return null;
  const lambda = u[pivot] / v[pivot];
  for (let i = 0; i < u.length; i += 1) {
    const scale = Math.max(1, Math.abs(u[i]), Math.abs(lambda * v[i]));
    if (Math.abs(u[i] - lambda * v[i]) > PROP_TOL * scale) return null;
  }
  return lambda;
}

function proportionalPair(
  vectors: number[][],
): { a: number; b: number; equal: boolean; lambda: number } | null {
  for (let a = 0; a < vectors.length; a += 1) {
    for (let b = a + 1; b < vectors.length; b += 1) {
      const lambda = proportionalTo(vectors[a], vectors[b]);
      if (lambda === null) continue;
      return {
        a,
        b,
        equal: Math.abs(lambda - 1) < PROP_TOL || (isZeroVector(vectors[a]) && isZeroVector(vectors[b])),
        lambda,
      };
    }
  }
  return null;
}

function vectorsOf(matrix: number[][], mode: ReplaceMode): number[][] {
  if (mode === 'row') return matrix.map((row) => [...row]);
  return matrix[0].map((_, column) => matrix.map((row) => row[column]));
}

function singularClause(vectors: number[][], mode: ReplaceMode): string {
  const word = mode === 'row' ? '行' : '列';
  const pair = proportionalPair(vectors);
  if (!pair) return '原矩阵本身 D = 0';
  const { a, b, equal, lambda } = pair;
  if (isZeroVector(vectors[a]) || isZeroVector(vectors[b])) {
    const zeroIndex = isZeroVector(vectors[a]) ? a : b;
    return `原矩阵第 ${zeroIndex + 1} ${word}全为 0，所以 D = 0`;
  }
  if (equal) return `原矩阵第 ${a + 1} ${word}与第 ${b + 1} ${word}相同，所以 D = 0`;
  return `原矩阵第 ${a + 1} ${word}与第 ${b + 1} ${word}成比例（${nice(lambda)} 倍），所以 D = 0`;
}

interface ExplainResult {
  tone: 'zero' | 'same' | 'scaled' | 'generic';
  content: ReactNode;
}

function buildReplacementExplanation(
  matrix: number[][],
  mode: ReplaceMode,
  target: number,
  c: number[],
  D: number,
  detAfter: number,
): ExplainResult {
  const isRow = mode === 'row';
  const word = isRow ? '行' : '列';
  const targetNo = target + 1;
  const vectors = vectorsOf(matrix, mode);
  const targetVector = vectors[target];
  const vecText = `(${c.map((value) => nice(value)).join(', ')})`;
  const sumEl = isRow ? (
    <M>{String.raw`\sum_{j=1}^{4} c_j A_{${targetNo}j}`}</M>
  ) : (
    <M>{String.raw`\sum_{i=1}^{4} c_i A_{i${targetNo}}`}</M>
  );
  const detEl = <M>{String.raw`\det(A')`}</M>;

  if (isZeroVector(c)) {
    return {
      tone: 'zero',
      content: (
        <>
          新{word}全为 0（c = {vecText}）：替换后的矩阵有一{word}全为 0，所以 {detEl} = 0；{sumEl}{' '}
          也等于 0。
        </>
      ),
    };
  }

  let equalMatch = -1;
  let proportionalMatch = -1;
  let proportionalLambda = 0;
  for (let k = 0; k < vectors.length; k += 1) {
    if (k === target) continue;
    const lambda = proportionalTo(c, vectors[k]);
    if (lambda === null) continue;
    if (Math.abs(lambda - 1) < PROP_TOL) {
      equalMatch = k;
      break;
    }
    if (proportionalMatch === -1) {
      proportionalMatch = k;
      proportionalLambda = lambda;
    }
  }

  if (equalMatch >= 0) {
    return {
      tone: 'zero',
      content: (
        <>
          新{word} {vecText} 与第 {equalMatch + 1} {word}完全相同 → 两{word}相同，替换后的行列式为 0；所以{' '}
          {sumEl} = 0。这正是「异乘变零」：用另一{word}的元素乘本{word}的代数余子式，和恒为 0。
        </>
      ),
    };
  }

  if (proportionalMatch >= 0) {
    return {
      tone: 'zero',
      content: (
        <>
          新{word} {vecText} 是第 {proportionalMatch + 1} {word}的 {nice(proportionalLambda)} 倍 → 两{word}
          成比例，替换后的行列式为 0，所以 {sumEl} 也等于 0。两{word}成比例时行列式为 0，这是「异乘变零」的推广。
        </>
      ),
    };
  }

  const targetLambda = proportionalTo(c, targetVector);
  if (targetLambda !== null) {
    if (Math.abs(targetLambda - 1) < PROP_TOL) {
      return {
        tone: 'same',
        content: (
          <>
            新{word}就是原来的第 {targetNo} {word}：替换后矩阵没有变化，所以 {detEl} 仍然等于原行列式 D ={' '}
            {nice(D)}；{sumEl} 也等于 D。
            {Math.abs(D) < 1e-9 ? '（此时原矩阵本身 D = 0。）' : ''}
          </>
        ),
      };
    }
    return {
      tone: 'scaled',
      content: (
        <>
          新{word}是原来第 {targetNo} {word}的 {nice(targetLambda)} 倍 → 由「某{word}乘 k」的性质，行列式变为{' '}
          {nice(targetLambda)}·D = {nice(detAfter)}；{sumEl} 恰好也等于这个值。
        </>
      ),
    };
  }

  if (Math.abs(detAfter) < 1e-9) {
    if (Math.abs(D) < 1e-9) {
      return {
        tone: 'zero',
        content: (
          <>
            {singularClause(vectors, mode)}。换掉第 {targetNo} {word}后，新矩阵的行列式仍为 0。恒等式照样成立：
            {sumEl} = {detEl} = 0——按第 {targetNo} {word}展开替换后的矩阵，得到的正是这个和。
          </>
        ),
      };
    }
    return {
      tone: 'zero',
      content: (
        <>
          新{word} {vecText} 不与任何一{word}成比例，但替换后行列式仍为 0：它可由其余各{word}线性表示（后续会学到的「线性相关」），所以{' '}
          {sumEl} = {detEl} = 0。
        </>
      ),
    };
  }

  if (Math.abs(D) < 1e-9) {
    return {
      tone: 'generic',
      content: (
        <>
          {singularClause(vectors, mode)}；但换掉第 {targetNo} {word}后，新矩阵的行列式不再为 0。恒等式仍然成立：
          {sumEl} = {detEl} = {nice(detAfter)}——按第 {targetNo} {word}展开替换后的矩阵，得到的正是这个和。
        </>
      ),
    };
  }

  return {
    tone: 'generic',
    content: (
      <>
        把第 {targetNo} {word}换成 {vecText} 后，按第 {targetNo} {word}展开：{sumEl} 正好等于 {detEl} ={' '}
        {nice(detAfter)}。替换没有改动其他{word}，所以对应的代数余子式 <M>{String.raw`A_{ij}`}</M> 都与原来相同。
      </>
    ),
  };
}

function MinorGrid({ matrix }: { matrix: number[][] }) {
  const label = matrix.map((row) => row.map((value) => nice(value)).join(' ')).join('；');
  return (
    <div className="cb-mini3" role="img" aria-label={`3×3 余子式矩阵：${label}`}>
      {matrix.map((row, r) =>
        row.map((value, c) => (
          <span key={`${r}-${c}`} className="cb-mini3-cell">
            {nice(value)}
          </span>
        )),
      )}
    </div>
  );
}

function ReplacedGrid({ matrix, mode, target }: { matrix: number[][]; mode: ReplaceMode; target: number }) {
  const label = matrix.map((row) => row.map((value) => nice(value)).join(' ')).join('；');
  return (
    <div className="cb-mini4" role="img" aria-label={`替换后的矩阵：${label}`}>
      {matrix.map((row, r) => (
        <div className="cb-mini4-row" key={r}>
          {row.map((value, c) => {
            const replaced = mode === 'row' ? r === target : c === target;
            return (
              <span key={c} className={`cb-mini4-cell${replaced ? ' is-replaced' : ''}`}>
                {nice(value)}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function CofactorLab() {
  const [matrix, setMatrix] = useState<number[][]>(() => clone(DEFAULT_MATRIX));
  const [preset, setPreset] = useState<PresetId>('ones');
  const [editing, setEditing] = useState(false);

  const [expandMode, setExpandMode] = useState<ExpandMode>('row');
  const [line, setLine] = useState(0);
  const [pick, setPick] = useState(0);

  const [replaceMode, setReplaceMode] = useState<ReplaceMode>('row');
  const [replaceTarget, setReplaceTarget] = useState(1);
  const [cDraft, setCDraft] = useState<string[]>(() => DEFAULT_MATRIX[0].map(String));
  const [cValues, setCValues] = useState<number[]>(() => [...DEFAULT_MATRIX[0]]);

  const D = useMemo(() => determinant(matrix), [matrix]);
  const expRow = expandMode === 'row' ? line : pick;
  const expCol = expandMode === 'row' ? pick : line;

  const terms = useMemo(() => {
    return [0, 1, 2, 3].map((k) => {
      const r = expandMode === 'row' ? line : k;
      const c = expandMode === 'row' ? k : line;
      const a = matrix[r][c];
      const Mij = minor(matrix, r, c);
      const Aij = cofactor(matrix, r, c);
      const sign = (r + c) % 2 === 0 ? 1 : -1;
      const product = tidy(a * Aij);
      return { k, r, c, a, Mij, Aij, sign, product };
    });
  }, [matrix, expandMode, line]);

  const expansionSum = useMemo(() => tidy(terms.reduce((sum, term) => sum + term.product, 0)), [terms]);
  const expansionOk = Math.abs(expansionSum - D) <= 1e-7 * Math.max(1, Math.abs(D));
  const selected = terms[pick] ?? terms[0];
  const selRow = selected.r;
  const selCol = selected.c;
  const selMinor = useMemo(() => minorMatrix(matrix, selRow, selCol), [matrix, selRow, selCol]);
  const selMinorValue = selected.Mij;
  const selCofactor = selected.Aij;
  const selSign = selected.sign;

  const cParsed = useMemo(() => cDraft.map((raw) => parseNumericAnswer(raw)), [cDraft]);
  const cValid = cParsed.every((parsed) => parsed.ok && parsed.value !== undefined);

  const replacedMatrix = useMemo(
    () =>
      replaceMode === 'row'
        ? replaceRow(matrix, replaceTarget, cValues)
        : replaceColumn(matrix, replaceTarget, cValues),
    [matrix, replaceMode, replaceTarget, cValues],
  );
  const replacedDet = useMemo(() => determinant(replacedMatrix), [replacedMatrix]);
  const cofactorSum = useMemo(() => {
    if (replaceMode === 'row') return cofactorCombination(matrix, replaceTarget, cValues);
    return tidy(cValues.reduce((sum, value, i) => sum + value * cofactor(matrix, i, replaceTarget), 0));
  }, [matrix, replaceMode, replaceTarget, cValues]);
  const replaceOk = Math.abs(cofactorSum - replacedDet) <= 1e-7 * Math.max(1, Math.abs(cofactorSum), Math.abs(replacedDet));
  const explanation = useMemo(
    () => buildReplacementExplanation(matrix, replaceMode, replaceTarget, cValues, D, replacedDet),
    [matrix, replaceMode, replaceTarget, cValues, D, replacedDet],
  );

  const sumExpression = useMemo(() => {
    let out = '';
    terms.forEach((term, index) => {
      const magnitude = nice(Math.abs(term.product));
      if (index === 0) out += term.product < 0 ? `−${magnitude}` : magnitude;
      else out += term.product < 0 ? ` − ${magnitude}` : ` + ${magnitude}`;
    });
    return out || '0';
  }, [terms]);

  const replaceVectors = useMemo(() => vectorsOf(matrix, replaceMode), [matrix, replaceMode]);
  const targetVector = replaceVectors[replaceTarget] ?? replaceVectors[0];
  const targetWord = replaceMode === 'row' ? '行' : '列';
  const otherWord = expandMode === 'row' ? '行' : '列';

  const resetReplacementDefaults = (nextMatrix: number[][], mode: ReplaceMode, target: number) => {
    const vectors = vectorsOf(nextMatrix, mode);
    const vector = vectors[target] ?? vectors[0];
    setCDraft(vector.map((value) => String(value)));
    setCValues([...vector]);
  };

  const loadPreset = (id: 'ones' | 'plain' | 'singular' | 'random') => {
    const found = id === 'random' ? null : PRESETS.find((item) => item.id === id);
    const next = id === 'random' ? randomMatrix4() : clone(found ? found.matrix : DEFAULT_MATRIX);
    setMatrix(next);
    setPreset(id);
    setEditing(false);
    setExpandMode('row');
    setLine(0);
    setPick(0);
    setReplaceMode('row');
    setReplaceTarget(1);
    resetReplacementDefaults(next, 'row', 0);
  };

  const resetAll = () => {
    setMatrix(clone(DEFAULT_MATRIX));
    setPreset('ones');
    setEditing(false);
    setExpandMode('row');
    setLine(0);
    setPick(0);
    setReplaceMode('row');
    setReplaceTarget(1);
    resetReplacementDefaults(DEFAULT_MATRIX, 'row', 0);
  };

  const handleMatrixEdit = (next: number[][]) => {
    setMatrix(next);
    setPreset('custom');
    resetReplacementDefaults(next, replaceMode, 0);
  };

  const switchExpandMode = (next: ExpandMode) => {
    if (next === expandMode) return;
    const row = expandMode === 'row' ? line : pick;
    const col = expandMode === 'row' ? pick : line;
    if (next === 'col') {
      setLine(col);
      setPick(row);
    } else {
      setLine(row);
      setPick(col);
    }
    setExpandMode(next);
  };

  const handlePickCell = (r: number, c: number) => {
    if (expandMode === 'row') {
      setLine(r);
      setPick(c);
    } else {
      setLine(c);
      setPick(r);
    }
  };

  const switchReplaceMode = (next: ReplaceMode) => {
    if (next === replaceMode) return;
    setReplaceMode(next);
    setReplaceTarget(1);
    resetReplacementDefaults(matrix, next, 0);
  };

  const applyVector = (vector: number[]) => {
    const next = vector.map((value) => tidy(value));
    setCDraft(next.map((value) => String(value)));
    setCValues(next);
  };

  const handleCChange = (index: number, text: string) => {
    const nextDraft = cDraft.map((value, i) => (i === index ? text : value));
    setCDraft(nextDraft);
    const parsed = nextDraft.map((raw) => parseNumericAnswer(raw));
    if (parsed.every((item) => item.ok && item.value !== undefined)) {
      setCValues(parsed.map((item) => item.value as number));
    }
  };

  const handleTargetChange = (index: number) => {
    setReplaceTarget(index);
  };

  const rowHeaderLabel = expandMode === 'row' ? 'j' : 'i';
  const sumLabel =
    replaceMode === 'row' ? (
      <>
        Σ c<sub>j</sub>A<sub>{replaceTarget + 1}j</sub>
      </>
    ) : (
      <>
        Σ c<sub>i</sub>A<sub>i{replaceTarget + 1}</sub>
      </>
    );

  return (
    <LabFrame
      experiment="1.6"
      title="余子式与替换行：把「和」变成一个行列式"
      subtitle="先选一行（或一列）展开，逐项查看余子式、符号与代数余子式；再用系数向量 c 替换某一行，验证 Σ cⱼAᵢⱼ 正好等于替换后的行列式。"
      observation={
        <>
          <p>
            把展开线换到含 0 最多的一行——求和式里哪些项直接变成了 0？再点开其中一项，看看它的 3×3 余子式是什么样子。
          </p>
          <p>
            小任务：在下方替换行里，保持目标为第 2 行、系数取第 1 行，观察 Σ 与替换后行列式为什么同时为 0；再把系数取成原来的第 2 行，看看它们是否变成 D。
          </p>
        </>
      }
    >
      <div className="cb-toolbar lab-toolbar">
        <span className="lb-toolbar-label">示例</span>
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="lab-btn lab-btn--sm"
            aria-pressed={preset === item.id}
            onClick={() => loadPreset(item.id as 'ones' | 'plain' | 'singular')}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          className="lab-btn lab-btn--sm"
          aria-pressed={preset === 'random'}
          onClick={() => loadPreset('random')}
        >
          随机一组
        </button>
        <span className="lb-spacer" aria-hidden="true" />
        <button
          type="button"
          className="lab-btn lab-btn--sm"
          aria-expanded={editing}
          aria-controls="cb-matrix-editor"
          onClick={() => setEditing((value) => !value)}
        >
          {editing ? '收起编辑' : '编辑矩阵'}
        </button>
        <button type="button" className="lab-btn lab-btn--sm" onClick={resetAll}>
          重置
        </button>
      </div>

      {editing ? (
        <div className="cb-editor" id="cb-matrix-editor">
          <div className="lb-block-head">
            <span>修改矩阵元素</span>
            <span className="lab-hint lb-inline-hint">支持整数、小数、分数；改动后系数向量会重置为当前第 1 行（列）</span>
          </div>
          <MatrixEditor
            value={matrix}
            onChange={handleMatrixEdit}
            ariaLabel="4×4 矩阵元素"
            compact
            colLabels={['1', '2', '3', '4']}
          />
        </div>
      ) : null}

      <section className="cb-section" aria-labelledby="cb-part-one">
        <div className="cb-section-head">
          <span className="cb-section-no">一</span>
          <h5 className="cb-section-title" id="cb-part-one">
            按行（列）展开：元素 × 自己的代数余子式
          </h5>
        </div>

        <div className="cb-controls">
          <div className="segmented" role="group" aria-label="展开方式">
            <button
              type="button"
              className={expandMode === 'row' ? 'is-active' : ''}
              aria-pressed={expandMode === 'row'}
              onClick={() => switchExpandMode('row')}
            >
              按行展开
            </button>
            <button
              type="button"
              className={expandMode === 'col' ? 'is-active' : ''}
              aria-pressed={expandMode === 'col'}
              onClick={() => switchExpandMode('col')}
            >
              按列展开
            </button>
          </div>
          <div className="cb-line-btns" role="group" aria-label={expandMode === 'row' ? '选择展开的行' : '选择展开的列'}>
            <span className="cb-ctl-label">展开第</span>
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                type="button"
                className={`cb-line-btn${line === index ? ' is-active' : ''}`}
                aria-pressed={line === index}
                onClick={() => setLine(index)}
                aria-label={`展开第 ${index + 1} ${otherWord}`}
              >
                {index + 1}
              </button>
            ))}
            <span className="cb-ctl-label">{otherWord}</span>
          </div>
          <span className="lab-hint cb-controls-hint">点击矩阵中的任意元素，也能切换展开线并查看它的余子式。</span>
        </div>

        <div className="cb-top">
          <div className="cb-left">
            <div className="cb-matrix" role="group" aria-label="4×4 矩阵，点击元素查看余子式">
              <div className="cb-mrow cb-mrow--head">
                <span className="cb-corner" aria-hidden="true" />
                {[0, 1, 2, 3].map((c) => (
                  <span
                    key={c}
                    className={`cb-head${expandMode === 'col' && line === c ? ' is-line' : ''}`}
                    aria-hidden="true"
                  >
                    {c + 1}
                  </span>
                ))}
              </div>
              {matrix.map((row, r) => (
                <div className="cb-mrow" key={r}>
                  <span
                    className={`cb-head cb-head--row${expandMode === 'row' && line === r ? ' is-line' : ''}`}
                    aria-hidden="true"
                  >
                    {r + 1}
                  </span>
                  {row.map((value, c) => {
                    const onLine = expandMode === 'row' ? r === line : c === line;
                    const isPicked = r === expRow && c === expCol;
                    const isCross = r === expRow || c === expCol;
                    const classes = [
                      'cb-cell',
                      onLine ? 'is-line' : '',
                      isCross && !onLine ? 'is-cross' : '',
                      isPicked ? 'is-picked' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <button
                        key={c}
                        type="button"
                        className={classes}
                        onClick={() => handlePickCell(r, c)}
                        aria-pressed={isPicked}
                        aria-label={`第 ${r + 1} 行第 ${c + 1} 列，元素 ${nice(value)}；点击查看对应余子式`}
                      >
                        {nice(value)}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="cb-legend lab-legend">
              <span className="lab-legend-item">
                <span className="lab-swatch cb-swatch cb-swatch--line" aria-hidden="true" />
                当前展开的{otherWord}
              </span>
              <span className="lab-legend-item">
                <span className="lab-swatch cb-swatch cb-swatch--cross" aria-hidden="true" />
                计算余子式时划去的{otherWord === '行' ? '列' : '行'}
              </span>
              <span className="lab-legend-item">
                <span className="lab-swatch cb-swatch cb-swatch--picked" aria-hidden="true" />
                当前选中的元素
              </span>
            </div>

            <div className="cb-minor">
              <div className="lb-block-head">
                <span>
                  选中的元素 a<sub>{selRow + 1}{selCol + 1}</sub> = {nice(selected.a)}
                </span>
                <span className="lab-hint">
                  划去第 {selRow + 1} 行、第 {selCol + 1} 列
                </span>
              </div>
              <div className="cb-minor-body">
                <MinorGrid matrix={selMinor} />
                <div className="cb-minor-meta">
                  <div>
                    余子式 M<sub>{selRow + 1}{selCol + 1}</sub> = {nice(selMinorValue)}
                  </div>
                  <div>
                    符号 (−1)<sup>{selRow + 1}+{selCol + 1}</sup> = {selSign > 0 ? '+1' : '−1'}
                  </div>
                  <div className="cb-minor-cof">
                    代数余子式 A<sub>{selRow + 1}{selCol + 1}</sub> = {selSign > 0 ? '' : '−'}M<sub>{selRow + 1}{selCol + 1}</sub> = <b>{nice(selCofactor)}</b>
                  </div>
                  <div className="lab-hint">
                    注意：A<sub>ij</sub> 带符号，等于 (−1)<sup>i+j</sup>M<sub>ij</sub>，不要把 M<sub>ij</sub> 直接当成 A<sub>ij</sub>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cb-right">
            <div className="cb-expand-head">
              <span className="cb-expand-title">
                按第 {line + 1} {otherWord}展开
              </span>
              <span className="lab-hint">符号按 (−1)<sup>i+j</sup> 交替；行、列指标都从 1 开始数</span>
            </div>
            <div className="cb-theorem">
              <M>
                {expandMode === 'row'
                  ? String.raw`D=\sum_{j=1}^{4} a_{${line + 1}j}A_{${line + 1}j}`
                  : String.raw`D=\sum_{i=1}^{4} a_{i${line + 1}}A_{i${line + 1}}`}
              </M>
            </div>
            <div className="cb-terms" role="group" aria-label="按所选行或列的展开项">
              <div className="cb-term cb-term--head" aria-hidden="true">
                <span>{rowHeaderLabel}</span>
                <span>a</span>
                <span>M</span>
                <span>符号</span>
                <span>A</span>
                <span>a·A</span>
              </div>
              {terms.map((term) => {
                const isSelected = pick === term.k;
                return (
                  <button
                    key={term.k}
                    type="button"
                    className={`cb-term cb-term--btn${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => setPick(term.k)}
                    aria-label={`第 ${term.k + 1} 项：元素 a(${term.r + 1},${term.c + 1}) = ${nice(term.a)}；余子式 M = ${nice(term.Mij)}；符号 ${term.sign > 0 ? '正' : '负'}；代数余子式 A = ${nice(term.Aij)}；乘积 = ${nice(term.product)}`}
                  >
                    <span className="cb-term-idx">{term.k + 1}</span>
                    <span>{nice(term.a)}</span>
                    <span>{nice(term.Mij)}</span>
                    <span className={term.sign > 0 ? 'cb-sign-plus' : 'cb-sign-minus'}>
                      {term.sign > 0 ? '+' : '−'}
                    </span>
                    <span>{nice(term.Aij)}</span>
                    <span className="cb-term-product">{nice(term.product)}</span>
                  </button>
                );
              })}
            </div>
            <p className="lab-hint cb-terms-note">
              表中 a 为该元素，M 为余子式，A 为代数余子式，a·A 为这一项的乘积。点击任意一项可选中它，左侧会显示对应的 3×3 余子式。
            </p>
            <div className="cb-sum" aria-live="polite">
              <div className="cb-sum-row">
                <span className="cb-sum-label">展开和</span>
                <span className="cb-sum-expr">
                  {sumExpression} = <b>{nice(expansionSum)}</b>
                </span>
              </div>
              <div className="cb-sum-row">
                <span className="cb-sum-label">直接计算 D</span>
                <span className="cb-sum-expr">
                  <b>{nice(D)}</b>
                </span>
                <span className={`cb-badge${expansionOk ? ' is-ok' : ' is-bad'}`}>
                  {expansionOk ? '展开和 = D ✓' : '不一致 ✗'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cb-section cb-replace" aria-labelledby="cb-part-two">
        <div className="cb-section-head">
          <span className="cb-section-no">二</span>
          <h5 className="cb-section-title" id="cb-part-two">
            替换行（列）：余子式之和 = 一个新行列式
          </h5>
        </div>
        <p className="cb-lead">
          选一个目标{targetWord}，再给一组系数 c₁, c₂, c₃, c₄。把目标{targetWord}换成系数向量 c 得到新矩阵 A′；
          计算「系数 × 原矩阵代数余子式」的和，它会与 det(A′) 完全相等。若新{targetWord}与已有{targetWord}
          相同或成比例，两者都为 0；若新{targetWord}就是原来的目标{targetWord}，两者都等于原来的 D。
        </p>

        <div className="cb-controls">
          <div className="segmented" role="group" aria-label="选择替换行或替换列">
            <button
              type="button"
              className={replaceMode === 'row' ? 'is-active' : ''}
              aria-pressed={replaceMode === 'row'}
              onClick={() => switchReplaceMode('row')}
            >
              替换行
            </button>
            <button
              type="button"
              className={replaceMode === 'col' ? 'is-active' : ''}
              aria-pressed={replaceMode === 'col'}
              onClick={() => switchReplaceMode('col')}
            >
              替换列
            </button>
          </div>
          <div className="cb-line-btns" role="group" aria-label={replaceMode === 'row' ? '选择目标行' : '选择目标列'}>
            <span className="cb-ctl-label">目标{targetWord}</span>
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                type="button"
                className={`cb-line-btn${replaceTarget === index ? ' is-active' : ''}`}
                aria-pressed={replaceTarget === index}
                onClick={() => handleTargetChange(index)}
                aria-label={`目标${targetWord} ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="cb-lower">
          <div className="cb-cpanel">
            <div className="lb-block-head">
              <span>系数向量 c</span>
              <span className="lab-hint lb-inline-hint">可输入整数、小数或分数</span>
            </div>
            <div className="cb-cinputs">
              {cDraft.map((raw, index) => (
                <label key={index} className="cb-cinput">
                  <span className="cb-cinput-label">
                    c<sub>{index + 1}</sub>
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    spellCheck={false}
                    className="lab-input"
                    value={raw}
                    onChange={(event) => handleCChange(index, event.target.value)}
                    aria-label={`系数 c${index + 1}`}
                    aria-invalid={!(cParsed[index]?.ok && cParsed[index]?.value !== undefined)}
                  />
                </label>
              ))}
            </div>
            {!cValid ? (
              <p className="lab-error lb-inline-error" role="alert">
                系数需要是数字（整数、小数或分数，如 1/2）。当前仍按上一次有效的系数计算，请修正后继续。
              </p>
            ) : null}
            <div className="cb-presets lab-toolbar" role="group" aria-label="系数向量预设">
              <button
                type="button"
                className="lab-btn lab-btn--sm"
                onClick={() => applyVector(targetVector)}
              >
                原第 {replaceTarget + 1} {targetWord}
              </button>
              {replaceVectors.map((vector, index) => (
                <button
                  key={index}
                  type="button"
                  className="lab-btn lab-btn--sm"
                  onClick={() => applyVector(vector)}
                >
                  用第 {index + 1} {targetWord}
                </button>
              ))}
              <button
                type="button"
                className="lab-btn lab-btn--sm"
                onClick={() => applyVector([1, 1, 1, 1])}
              >
                全 1 向量
              </button>
              <button
                type="button"
                className="lab-btn lab-btn--sm"
                onClick={() => applyVector([1, 2, 3, 4])}
              >
                (1, 2, 3, 4)
              </button>
            </div>
            <p className="lab-hint">
              「用第 k {targetWord}」就是把 c 取成矩阵原来的第 k {targetWord}；当 k 等于目标{targetWord}时，新
              {targetWord}等于原{targetWord}。改动矩阵或切换行/列后，c 会回到第 1 {targetWord}。
            </p>
          </div>

          <div className="cb-rpanel">
            <div className="lab-stats cb-rstats">
              <div className="lab-stat">
                <span className="lab-stat-label">原行列式 D</span>
                <span className={`lab-stat-value${Math.abs(D) < 1e-9 ? ' lab-stat-value--rust' : ''}`}>
                  {nice(D)}
                </span>
              </div>
              <div className="lab-stat">
                <span className="lab-stat-label">{sumLabel}</span>
                <span className="lab-stat-value lab-stat-value--teal">{nice(cofactorSum)}</span>
              </div>
              <div className="lab-stat">
                <span className="lab-stat-label">替换后 det(A′)</span>
                <span className="lab-stat-value lab-stat-value--teal">{nice(replacedDet)}</span>
              </div>
            </div>
            <div className={`cb-eq${replaceOk ? ' is-ok' : ' is-bad'}`} role="status" aria-live="polite">
              <span className="cb-eq-badge">
                {replaceOk ? '✓ 两者相等' : '✗ 两者不相等'}
              </span>
              <span className="cb-eq-text">
                {sumLabel} = {nice(cofactorSum)}；det(A′) = {nice(replacedDet)}
              </span>
            </div>
            <div className="cb-replaced">
              <div className="lb-block-head">
                <span>
                  替换后的矩阵（高亮第 {replaceTarget + 1} {targetWord}）
                </span>
                <span className="lab-hint">新{targetWord}即 c</span>
              </div>
              <ReplacedGrid matrix={replacedMatrix} mode={replaceMode} target={replaceTarget} />
            </div>
          </div>
        </div>

        <div className={`cb-explain cb-explain--${explanation.tone}`} aria-live="polite">
          <span className="cb-explain-label">为什么相等</span>
          <div className="cb-explain-body">{explanation.content}</div>
        </div>
        <p className="lab-hint cb-why">
          恒等式：<M>{String.raw`\sum_{j=1}^{4} c_j A_{ij}`}</M> 等于把第 <M>{String.raw`i`}</M> 行换成{' '}
          <M>{String.raw`(c_1,c_2,c_3,c_4)`}</M> 后的行列式（列同理）。原因：按第 <M>{String.raw`i`}</M>{' '}
          行展开替换后的矩阵，得到的正是这个和；而替换第 <M>{String.raw`i`}</M> 行不会改变{' '}
          <M>{String.raw`M_{ij}`}</M>，所以 <M>{String.raw`A_{ij}`}</M> 仍是原矩阵的代数余子式。
        </p>
      </section>
    </LabFrame>
  );
}
