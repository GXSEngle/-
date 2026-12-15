import { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { M } from '@/components/ui/Tex';
import { determinant, fmt, replaceColumn, tidy } from '@/lib/math';
import { MatrixEditor } from './MatrixEditor';
import { LabFrame } from './LabFrame';
import './labs-a.css';

const LIMIT = 20;

const DEFAULT_A: number[][] = [
  [2, 1, 0],
  [1, 3, 2],
  [0, 1, 1],
];
const DEFAULT_U: number[] = [1, 2, 0];
const DEFAULT_J = 0;

interface SplitPreset {
  id: string;
  name: string;
  hint: string;
  A: number[][];
  u: number[];
  j: number;
}

const PRESETS: SplitPreset[] = [
  {
    id: 'b-zero',
    name: 'det B = 0',
    hint: 'u 取成第 3 列：B 的第 1、3 列相同，det B = 0，det C = det A',
    A: [
      [3, 1, 2],
      [1, 2, 1],
      [2, 1, 1],
    ],
    u: [2, 1, 1],
    j: 0,
  },
  {
    id: 'c-zero',
    name: 'det C = 0',
    hint: 'v 与第 2 列相同：C 有两列相同，det C = 0，det B = det A',
    A: [
      [3, 1, 2],
      [1, 2, 1],
      [2, 1, 1],
    ],
    u: [2, -1, 1],
    j: 0,
  },
  {
    id: 'a-zero',
    name: 'det A = 0（两项抵消）',
    hint: 'A 被压扁，但 det B = −2、det C = 2 都不为 0，正好抵消',
    A: [
      [1, 1, 0],
      [1, 0, 1],
      [2, 1, 1],
    ],
    u: [1, 1, 0],
    j: 0,
  },
  {
    id: 'v-zero',
    name: 'v = 0',
    hint: '整列都放进 u：C 出现零列，det C = 0，det B = det A',
    A: [
      [2, 1, 0],
      [1, 3, 2],
      [0, 1, 1],
    ],
    u: [2, 1, 0],
    j: 0,
  },
];

function clampEntry(value: number): number {
  if (!Number.isFinite(value)) return 0;
  // Keep full precision (e.g. 1/3) so MatrixEditor can keep showing the typed draft;
  // rounding only happens when values are displayed.
  return Math.max(-LIMIT, Math.min(LIMIT, value));
}

function normalizeMatrix(next: number[][]): number[][] {
  return next.map((row) => row.map((value) => clampEntry(value)));
}

function normalizeVector(next: number[]): number[] {
  return next.map((value) => clampEntry(value));
}

function plain(x: number, digits = 4): string {
  return fmt(x, digits).replace('-', '−');
}

function vecText(values: number[], digits = 3): string {
  return `(${values.map((value) => plain(value, digits)).join(', ')})`;
}

function matrixMatches(a: number[][], b: number[][]): boolean {
  return a.every((row, i) => row.every((value, j) => Math.abs(value - (b[i]?.[j] ?? NaN)) < 1e-9));
}

function vectorMatches(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((value, i) => Math.abs(value - b[i]) < 1e-9);
}

function isZeroVec(values: number[]): boolean {
  return values.every((value) => Math.abs(value) < 1e-9);
}

/** True when a and b are nonzero and proportional (all 2×2 minors vanish). */
function areProportional(a: number[], b: number[]): boolean {
  if (isZeroVec(a) || isZeroVec(b)) return false;
  for (let i = 0; i < a.length; i += 1) {
    for (let k = i + 1; k < a.length; k += 1) {
      if (Math.abs(a[i] * b[k] - a[k] * b[i]) > 1e-7) return false;
    }
  }
  return true;
}

interface StaticMatrixProps {
  matrix: number[][];
  highlightCol: number;
  tone: 'whole' | 'u' | 'v';
  ariaLabel: string;
}

function StaticMatrix({ matrix, highlightCol, tone, ariaLabel }: StaticMatrixProps) {
  return (
    <div className="matrix-static labsa-static-matrix" role="img" aria-label={ariaLabel}>
      <div className="matrix-bracket" aria-hidden="true" />
      <div className="matrix-static-grid">
        {matrix.map((row, i) =>
          row.map((value, k) => (
            <span
              key={`${i}-${k}`}
              className={`matrix-static-cell labsa-static-cell${
                k === highlightCol ? ` is-split is-${tone}` : ''
              }`}
            >
              {plain(value, 3)}
            </span>
          )),
        )}
      </div>
      <div className="matrix-bracket matrix-bracket--right" aria-hidden="true" />
    </div>
  );
}

function StaticVector({ values, tone, ariaLabel }: { values: number[]; tone: 'u' | 'v'; ariaLabel: string }) {
  return (
    <div className="matrix-static labsa-static-vec" role="img" aria-label={ariaLabel}>
      <div className="matrix-bracket" aria-hidden="true" />
      <div className="matrix-static-grid" style={{ gridTemplateColumns: '38px' }}>
        {values.map((value, index) => (
          <span key={index} className={`matrix-static-cell labsa-static-cell is-split is-${tone}`}>
            {plain(value, 3)}
          </span>
        ))}
      </div>
      <div className="matrix-bracket matrix-bracket--right" aria-hidden="true" />
    </div>
  );
}

export function SplitLab() {
  const [A, setA] = useState<number[][]>(() => DEFAULT_A.map((row) => [...row]));
  const [u, setU] = useState<number[]>(() => [...DEFAULT_U]);
  const [j, setJ] = useState(DEFAULT_J);

  const columnJ = useMemo(() => A.map((row) => row[j] ?? 0), [A, j]);
  const v = useMemo(() => columnJ.map((value, i) => tidy(value - (u[i] ?? 0))), [columnJ, u]);
  const B = useMemo(() => replaceColumn(A, j, u), [A, j, u]);
  const C = useMemo(() => replaceColumn(A, j, v), [A, j, v]);

  const detA = useMemo(() => determinant(A), [A]);
  const detB = useMemo(() => determinant(B), [B]);
  const detC = useMemo(() => determinant(C), [C]);
  const sum = tidy(detB + detC);
  const verified = Math.abs(detA - sum) < 1e-6;
  const eqExact =
    Math.abs(Number(fmt(detB, 4)) + Number(fmt(detC, 4)) - Number(fmt(sum, 4))) < 1e-9;

  const uPlusV = useMemo(() => u.map((value, i) => tidy(value + (v[i] ?? 0))), [u, v]);

  const otherCols = useMemo(() => [0, 1, 2].filter((k) => k !== j), [j]);
  const otherCol1 = useMemo(() => A.map((row) => row[otherCols[0]] ?? 0), [A, otherCols]);
  const otherCol2 = useMemo(() => A.map((row) => row[otherCols[1]] ?? 0), [A, otherCols]);

  const uZero = isZeroVec(u);
  const vZero = isZeroVec(v);
  const detAZero = Math.abs(detA) < 1e-9;
  const detBZero = Math.abs(detB) < 1e-9;
  const detCZero = Math.abs(detC) < 1e-9;
  const otherHasZero = isZeroVec(otherCol1) || isZeroVec(otherCol2);
  const otherProportional = areProportional(otherCol1, otherCol2);
  const uPropIndex = otherCols.find((k) => areProportional(u, A.map((row) => row[k] ?? 0)));
  const vPropIndex = otherCols.find((k) => areProportional(v, A.map((row) => row[k] ?? 0)));

  const activePresetId =
    PRESETS.find(
      (preset) => preset.j === j && matrixMatches(preset.A, A) && vectorMatches(preset.u, u),
    )?.id ?? null;

  const reset = useCallback(() => {
    setA(DEFAULT_A.map((row) => [...row]));
    setU([...DEFAULT_U]);
    setJ(DEFAULT_J);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }
      reset();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reset]);

  const handleAChange = (next: number[][]) => {
    if (next.length !== 3 || next.some((row) => row.length !== 3)) return;
    setA(normalizeMatrix(next));
  };

  const handleUChange = (next: number[][]) => {
    if (next.length !== 3) return;
    setU(normalizeVector(next.map((row) => row[0] ?? 0)));
  };

  const applyPreset = (preset: SplitPreset) => {
    setA(normalizeMatrix(preset.A));
    setU(normalizeVector(preset.u));
    setJ(preset.j);
  };

  /* Dynamic explanations, chosen from the actual determinants. */
  const notes: Array<{ tone: 'teal' | 'warm'; text: string }> = [];
  const otherColText = otherCols.map((k) => `第 ${k + 1} 列`).join('、');

  if (uZero && vZero) {
    notes.push({
      tone: 'warm',
      text: `u = v = 0：A 的第 ${j + 1} 列是零列，所以 det A = det B = det C = 0。`,
    });
  } else if (vZero) {
    notes.push({
      tone: 'warm',
      text: `v = 0：C 的第 ${j + 1} 列是零列，所以 det C = 0；此时 B 与 A 完全相同，det B = det A = ${plain(detA)}。`,
    });
  } else if (uZero) {
    notes.push({
      tone: 'warm',
      text: `u = 0：B 的第 ${j + 1} 列是零列，所以 det B = 0；此时 C 与 A 完全相同，det C = det A = ${plain(detA)}。`,
    });
  } else if (otherHasZero) {
    notes.push({
      tone: 'warm',
      text: `其余两列（${otherColText}）中有一列是零列：B 和 C 都含有这个零列，所以 det B = det C = 0；由恒等式也有 det A = 0。`,
    });
  } else if (otherProportional) {
    notes.push({
      tone: 'warm',
      text: `其余两列（${otherColText}）成比例：B 和 C 都包含这两列，所以无论 u、v 怎么取，det B = det C = 0；由恒等式也有 det A = 0。`,
    });
  } else if (detBZero && detCZero) {
    notes.push({
      tone: 'warm',
      text: 'det B = det C = 0：u 和 v 都落在其余两列张成的平面里，B、C 的三列都共面；于是 det A = det B + det C = 0。',
    });
  } else if (detBZero) {
    const extra =
      uPropIndex !== undefined
        ? `这里 u 与第 ${uPropIndex + 1} 列成比例，B 出现了成比例的列，三列共面。`
        : 'u 落在其余两列张成的平面里，B 的三个列向量共面。';
    notes.push({
      tone: 'warm',
      text: `det B = 0：${extra} 体积被压成 0；此时 det A = det C = ${plain(detC)}。`,
    });
  } else if (detCZero) {
    const extra =
      vPropIndex !== undefined
        ? `这里 v 与第 ${vPropIndex + 1} 列成比例，C 出现了成比例的列，三列共面。`
        : 'v 落在其余两列张成的平面里，C 的三个列向量共面。';
    notes.push({
      tone: 'warm',
      text: `det C = 0：${extra} 体积被压成 0；此时 det A = det B = ${plain(detB)}。`,
    });
  } else if (detAZero) {
    notes.push({
      tone: 'warm',
      text: 'det A = 0，但 det B 与 det C 都不为 0：它们一正一负，正好抵消。可见 A 被压扁，并不代表拆出来的两块都为 0。',
    });
  } else {
    notes.push({
      tone: 'teal',
      text: `det B 与 det C 都不为 0：把第 ${j + 1} 列拆成 u + v 后，det A 正好等于这两个行列式之和。`,
    });
  }

  const detAColor = detAZero ? '' : detA > 0 ? ' is-pos' : ' is-neg';
  const detBColor = detBZero ? '' : detB > 0 ? ' is-pos' : ' is-neg';
  const detCColor = detCZero ? '' : detC > 0 ? ' is-pos' : ' is-neg';

  return (
    <LabFrame
      experiment="1.5"
      title="拆开一列：行列式也拆成两份"
      subtitle="只把第 j 列写成 u + v，其余两列在 A、B、C 中逐元素保持不变；观察 det A 是否始终等于 det B + det C。"
      observation={
        <>
          <p>
            如果让 u 与其余某一列成比例，det B 会变成什么？如果让 v = 0 呢？先猜，再动手调 u 验证。
          </p>
          <p>
            <strong>小任务：</strong>不点示例，自己调 u 让 det B 恰好为 0；再换一列拆，验证 det A = det B + det C 是否始终成立。
          </p>
        </>
      }
    >
      <div className="labsa-toolbar">
        <div className="labsa-toolgroup">
          <span className="labsa-control-label">示例</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`lab-btn labsa-preset${activePresetId === preset.id ? ' is-active' : ''}`}
              title={preset.hint}
              aria-pressed={activePresetId === preset.id}
              onClick={() => applyPreset(preset)}
            >
              {preset.name}
            </button>
          ))}
        </div>
        <div className="labsa-toolgroup labs-a-toolgroup--actions">
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-grid-2 labs-a-split-grid">
        <div className="labsa-col">
          <div className="lab-panel">
            <div className="lab-panel-title">第一步 · 选择要拆的列（在拆分示意中高亮）</div>
            <div className="segmented" role="group" aria-label="选择要拆分的列">
              {[0, 1, 2].map((col) => (
                <button
                  key={col}
                  type="button"
                  className={j === col ? 'is-active' : ''}
                  aria-pressed={j === col}
                  onClick={() => setJ(col)}
                >
                  第 {col + 1} 列
                </button>
              ))}
            </div>
            <p className="lab-hint labs-a-hint labs-a-hint--after">
              当前拆第 {j + 1} 列；切换列时 u 保持不变，v 会按新的列重新计算。
            </p>

            <div className="lab-panel-title labs-a-panel-title-gap">第二步 · 编辑 A 和 u，v 自动算出</div>
            <div className="labsa-edit-stack">
              <div className="labsa-edit-field">
                <span className="labsa-edit-label">矩阵 A（可编辑）</span>
                <div className="labsa-matrix-row">
                  <span className="labsa-matrix-name">A =</span>
                  <div className="labsa-matrix labs-a-matrix--3x3">
                    <MatrixEditor
                      value={A}
                      onChange={handleAChange}
                      ariaLabel="三阶矩阵 A"
                      colLabels={['第 1 列', '第 2 列', '第 3 列']}
                      rowLabels={['第 1 行', '第 2 行', '第 3 行']}
                    />
                  </div>
                </div>
              </div>

              <div className="labsa-uv-row">
                <div className="labsa-edit-field">
                  <span className="labsa-edit-label">向量 u（可编辑）</span>
                  <div className="labsa-matrix-row">
                    <span className="labsa-matrix-name">u =</span>
                    <div className="labsa-matrix labs-a-matrix--vec">
                      <MatrixEditor
                        value={u.map((value) => [value])}
                        onChange={handleUChange}
                        ariaLabel="拆分向量 u"
                        compact
                      />
                    </div>
                  </div>
                </div>
                <div className="labsa-edit-field">
                  <span className="labsa-edit-label">v = A 的第 {j + 1} 列 − u（自动）</span>
                  <div className="labsa-matrix-row">
                    <span className="labsa-matrix-name">v =</span>
                    <StaticVector
                      values={v}
                      tone="v"
                      ariaLabel={`向量 v = ${vecText(v)}`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="labsa-uv-check">
              <span>
                u + v = {vecText(uPlusV)} = A 的第 {j + 1} 列
              </span>
              <span className="labsa-check-mark" aria-hidden="true">
                ✓
              </span>
            </p>

            <p className="lab-hint labs-a-hint">
              v 不用手填：v = A 的第 {j + 1} 列 − u。A 与 u 可填整数、小数或分数（如 <code>1/2</code>）；元素限制在 −{LIMIT} 到 {LIMIT}。
            </p>
          </div>
        </div>

        <div className="labsa-col">
          <div className="lab-panel labs-a-split-panel">
            <div className="lab-panel-title">
              拆分示意 · 只拆第 {j + 1} 列，其余两列保持不变
            </div>

            <div className="labsa-split-figure">
              <div className="labsa-split-block">
                <StaticMatrix
                  matrix={A}
                  highlightCol={j}
                  tone="whole"
                  ariaLabel={`矩阵 A：第 ${j + 1} 列（被拆的列）高亮，其余两列保持不变`}
                />
                <div className="labsa-split-caption">
                  <span className="labsa-split-tag is-a">原行列式 A</span>
                  <span className={`labsa-split-det${detAColor}`}>
                    det A = <strong>{plain(detA)}</strong>
                  </span>
                </div>
              </div>

              <div className="labsa-split-branch">
                <span className="labsa-branch-item is-a">
                  第 {j + 1} 列 {vecText(columnJ)}
                </span>
                <span className="labsa-branch-op" aria-hidden="true">
                  =
                </span>
                <span className="labsa-vec-chip is-u">
                  u {vecText(u)}
                </span>
                <span className="labsa-branch-op" aria-hidden="true">
                  +
                </span>
                <span className="labsa-vec-chip is-v">
                  v {vecText(v)}
                </span>
              </div>

              <div className="labsa-split-pair">
                <div className="labsa-split-block">
                  <StaticMatrix
                    matrix={B}
                    highlightCol={j}
                    tone="u"
                    ariaLabel={`矩阵 B：第 ${j + 1} 列替换为 u，其余两列与 A 相同`}
                  />
                  <div className="labsa-split-caption">
                    <span className="labsa-split-tag is-u">B · 第 {j + 1} 列 = u</span>
                    <span className={`labsa-split-det${detBColor}`}>
                      det B = <strong>{plain(detB)}</strong>
                    </span>
                  </div>
                </div>
                <div className="labsa-split-block">
                  <StaticMatrix
                    matrix={C}
                    highlightCol={j}
                    tone="v"
                    ariaLabel={`矩阵 C：第 ${j + 1} 列替换为 v，其余两列与 A 相同`}
                  />
                  <div className="labsa-split-caption">
                    <span className="labsa-split-tag is-v">C · 第 {j + 1} 列 = v</span>
                    <span className={`labsa-split-det${detCColor}`}>
                      det C = <strong>{plain(detC)}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="labsa-eq">
              <div className="labsa-eq-formula">
                <M>{String.raw`\det A = \det B + \det C`}</M>
              </div>
              <div className="labsa-eq-row">
                <span className="labsa-eq-label">det A</span>
                <span className="labsa-eq-op">=</span>
                <span className="labsa-eq-num is-a">{plain(detA)}</span>
              </div>
              <div className="labsa-eq-row">
                <span className="labsa-eq-label">det B + det C</span>
                <span className="labsa-eq-op">=</span>
                <span className="labsa-eq-num is-b">{plain(detB)}</span>
                <span className="labsa-eq-op">+</span>
                <span className="labsa-eq-num is-c">{detC < 0 ? `(${plain(detC)})` : plain(detC)}</span>
                <span className="labsa-eq-op">{eqExact ? '=' : '≈'}</span>
                <span className="labsa-eq-num is-sum">{plain(sum)}</span>
                <span className={`labsa-eq-check${verified ? ' is-ok' : ' is-bad'}`}>
                  {verified ? '✓ 与 det A 相等' : '与 det A 不一致'}
                </span>
              </div>
            </div>

            <div className="lab-legend labs-a-split-legend">
              <span className="lab-legend-item">
                <span className="labsa-swatch labs-a-swatch--sand" /> A 的被拆列
              </span>
              <span className="lab-legend-item">
                <span className="labsa-swatch labs-a-swatch--teal" /> u 列（在 B 中）
              </span>
              <span className="lab-legend-item">
                <span className="labsa-swatch labs-a-swatch--rust" /> v 列（在 C 中）
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="labsa-notes">
        {notes.map((note) => (
          <div key={note.text} className={`lab-note${note.tone === 'warm' ? ' labsa-note--warm' : ''}`} role="status">
            {note.text}
          </div>
        ))}
        <p className="lab-hint labs-a-hint">
          拆分性质一次只拆一列：B、C 的其余两列与 A 完全相同。若同时拆两列，需要连续使用两次性质（得到 4 个行列式），不能一步写成两项。
          {!eqExact ? ' 含分数时数值四舍五入到 4 位小数，末位可能有 ±0.0001 的差异。' : ''}
        </p>
      </div>
    </LabFrame>
  );
}
