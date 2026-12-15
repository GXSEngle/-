import { useState, type ReactNode } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import { cramerSolve, determinant, fmt, replaceColumn } from '@/lib/math';
import { parseNumericAnswer } from '@/lib/grading';
import './labs-b.css';

type SystemKind =
  | 'unique'
  | 'no-parallel'
  | 'no-contradiction'
  | 'infinite-coincident'
  | 'infinite-one-line'
  | 'infinite-plane';

type Tone = 'unique' | 'none' | 'infinite';

interface Preset {
  id: string;
  label: string;
  a: number[][];
  b: [number, number];
}

const PRESET_LIST: Preset[] = [
  { id: 'unique', label: '唯一解', a: [[1, 1], [2, -1]], b: [3, 0] },
  { id: 'parallel', label: '无解 · 平行', a: [[1, 1], [2, 2]], b: [1, 3] },
  { id: 'coincident', label: '无穷多 · 重合', a: [[1, 1], [2, 2]], b: [2, 4] },
  { id: 'zero-row', label: '退化 0 = 0', a: [[0, 0], [1, 1]], b: [0, 2] },
  { id: 'contradiction', label: '矛盾 0 = 1', a: [[1, 1], [0, 0]], b: [2, 1] },
];

const DEFAULT_PRESET = PRESET_LIST[0];

function clone(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function nearZero(x: number, tol = 1e-9): boolean {
  return Math.abs(x) < tol;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

/** Best rational label with small denominator; returns null when none matches closely. */
function rationalize(x: number, maxDen = 100): { n: number; d: number } | null {
  if (!Number.isFinite(x)) return null;
  if (Math.abs(x) < 1e-12) return { n: 0, d: 1 };
  for (let d = 1; d <= maxDen; d += 1) {
    const n = Math.round(x * d);
    if (Math.abs(x - n / d) <= 1e-7 * Math.max(1, Math.abs(x))) {
      const g = gcd(n, d);
      return { n: n / g, d: d / g };
    }
  }
  return null;
}

function shortNum(x: number, digits = 3): string {
  if (!Number.isFinite(x)) return '—';
  const r = rationalize(x);
  if (!r) return nice(x, digits);
  return r.d === 1 ? nice(r.n) : `${nice(r.n)}/${r.d}`;
}

function fullNum(x: number, digits = 4): string {
  if (!Number.isFinite(x)) return '—';
  const r = rationalize(x);
  if (!r) return nice(x, digits);
  if (r.d === 1) return nice(r.n);
  return `${nice(r.n)}/${r.d} ≈ ${nice(x, digits)}`;
}

/** Format a x + b y = c without trailing zero terms. */
function formatEquation(a: number, b: number, c: number): string {
  const parts: Array<{ coef: number; variable: 'x' | 'y' }> = [];
  if (!nearZero(a)) parts.push({ coef: a, variable: 'x' });
  if (!nearZero(b)) parts.push({ coef: b, variable: 'y' });
  if (parts.length === 0) return `0 = ${shortNum(c)}`;
  let left = '';
  parts.forEach((part, index) => {
    const magnitude = Math.abs(part.coef);
    const coefficient = Math.abs(magnitude - 1) < 1e-9 ? '' : nice(magnitude, 3);
    const term = `${coefficient}${part.variable}`;
    if (index === 0) left = part.coef < 0 ? `−${term}` : term;
    else left += part.coef < 0 ? ` − ${term}` : ` + ${term}`;
  });
  return `${left} = ${shortNum(c)}`;
}

function isDetZero(a11: number, a12: number, a21: number, a22: number, D: number): boolean {
  const scale = Math.max(1, Math.abs(a11 * a22), Math.abs(a12 * a21));
  return Math.abs(D) < 1e-9 * scale;
}

function classifySystem(
  a11: number,
  a12: number,
  a21: number,
  a22: number,
  b1: number,
  b2: number,
  D: number,
): SystemKind {
  if (!isDetZero(a11, a12, a21, a22, D)) return 'unique';
  const row1Zero = nearZero(a11) && nearZero(a12);
  const row2Zero = nearZero(a21) && nearZero(a22);
  if (row1Zero && row2Zero) {
    return nearZero(b1) && nearZero(b2) ? 'infinite-plane' : 'no-contradiction';
  }
  if (row1Zero) return nearZero(b1) ? 'infinite-one-line' : 'no-contradiction';
  if (row2Zero) return nearZero(b2) ? 'infinite-one-line' : 'no-contradiction';
  // Both rows are non-degenerate; D = 0 means the coefficients are proportional.
  // The system is consistent iff the constant terms are proportional in the same ratio.
  const c1 = a11 * b2 - a21 * b1;
  const c2 = a12 * b2 - a22 * b1;
  const s1 = Math.max(1, Math.abs(a11 * b2), Math.abs(a21 * b1));
  const s2 = Math.max(1, Math.abs(a12 * b2), Math.abs(a22 * b1));
  const consistent = Math.abs(c1) <= 1e-8 * s1 && Math.abs(c2) <= 1e-8 * s2;
  return consistent ? 'infinite-coincident' : 'no-parallel';
}

interface LineSpec {
  index: 0 | 1;
  a: number;
  b: number;
  c: number;
  degenerate: boolean;
}

function niceRange(required: number): number {
  if (required <= 6) return 6;
  const exponent = Math.pow(10, Math.floor(Math.log10(required)));
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const step of steps) {
    const value = step * exponent;
    if (value >= required - 1e-9) return value;
  }
  return 10 * exponent;
}

function gridStepFor(R: number): number {
  if (R <= 8) return 1;
  if (R <= 12) return 2;
  if (R <= 30) return 5;
  if (R <= 60) return 10;
  if (R <= 120) return 20;
  return 2 * Math.pow(10, Math.floor(Math.log10(R)) - 1);
}

function computePlotRange(lines: LineSpec[], solution: number[] | null): number {
  let required = 6;
  for (const line of lines) {
    if (line.degenerate || nearZero(line.c)) continue;
    const intercepts: number[] = [];
    if (Math.abs(line.a) > 1e-12) intercepts.push(Math.abs(line.c / line.a));
    if (Math.abs(line.b) > 1e-12) intercepts.push(Math.abs(line.c / line.b));
    if (intercepts.length === 0) continue;
    const closest = Math.min(...intercepts);
    if (Number.isFinite(closest) && closest > 6) required = Math.max(required, closest * 1.12);
  }
  if (solution) {
    required = Math.max(required, Math.abs(solution[0]) * 1.12, Math.abs(solution[1]) * 1.12);
  }
  return niceRange(required);
}

interface WorldSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Clip a line a x + b y = c to the square [-R, R]^2 (world coordinates). */
function clipLineToSquare(line: LineSpec, R: number): WorldSegment | null {
  const points: Array<[number, number]> = [];
  const edge = 1e-7;
  if (Math.abs(line.b) > 1e-12) {
    for (const x of [-R, R]) {
      const y = (line.c - line.a * x) / line.b;
      if (y >= -R - edge && y <= R + edge) {
        points.push([x, Math.min(R, Math.max(-R, y))]);
      }
    }
  }
  if (Math.abs(line.a) > 1e-12) {
    for (const y of [-R, R]) {
      const x = (line.c - line.b * y) / line.a;
      if (x >= -R - edge && x <= R + edge) {
        points.push([Math.min(R, Math.max(-R, x)), y]);
      }
    }
  }
  const unique: Array<[number, number]> = [];
  for (const point of points) {
    if (!unique.some((other) => Math.abs(other[0] - point[0]) < 1e-6 && Math.abs(other[1] - point[1]) < 1e-6)) {
      unique.push(point);
    }
  }
  if (unique.length < 2) return null;
  let bestI = 0;
  let bestJ = 1;
  let bestDist = -1;
  for (let i = 0; i < unique.length; i += 1) {
    for (let j = i + 1; j < unique.length; j += 1) {
      const dist = (unique[i][0] - unique[j][0]) ** 2 + (unique[i][1] - unique[j][1]) ** 2;
      if (dist > bestDist) {
        bestDist = dist;
        bestI = i;
        bestJ = j;
      }
    }
  }
  return { x1: unique[bestI][0], y1: unique[bestI][1], x2: unique[bestJ][0], y2: unique[bestJ][1] };
}

export function CramerLab() {
  const [matrix, setMatrix] = useState<number[][]>(() => clone(DEFAULT_PRESET.a));
  const [bDraft, setBDraft] = useState<string[]>(() => DEFAULT_PRESET.b.map(String));
  const [bValues, setBValues] = useState<[number, number]>(() => [...DEFAULT_PRESET.b] as [number, number]);
  // Remount MatrixEditor after preset / reset so its text draft mirrors external changes.
  const [matrixRev, setMatrixRev] = useState(0);

  const [a11, a12] = matrix[0];
  const [a21, a22] = matrix[1];
  const [b1, b2] = bValues;

  const D = determinant(matrix);
  const D1 = determinant(replaceColumn(matrix, 0, [b1, b2]));
  const D2 = determinant(replaceColumn(matrix, 1, [b1, b2]));
  const cramer = cramerSolve(matrix, [b1, b2]);
  const kind = classifySystem(a11, a12, a21, a22, b1, b2, D);
  const singular = kind !== 'unique';
  const solution = singular ? null : cramer.solution ?? [D1 / D, D2 / D];
  const x1 = solution ? solution[0] : 0;
  const x2 = solution ? solution[1] : 0;
  const tone: Tone = kind === 'unique' ? 'unique' : kind.startsWith('no-') ? 'none' : 'infinite';

  const bParsed = bDraft.map((raw) => parseNumericAnswer(raw));
  const bValid = bParsed.every((parsed) => parsed.ok && parsed.value !== undefined);

  const activePreset =
    PRESET_LIST.find(
      (preset) =>
        preset.a.every((row, r) => row.every((value, c) => Math.abs(value - matrix[r][c]) < 1e-9)) &&
        Math.abs(preset.b[0] - bValues[0]) < 1e-9 &&
        Math.abs(preset.b[1] - bValues[1]) < 1e-9,
    )?.id ?? null;

  const applyPreset = (preset: Preset) => {
    setMatrix(clone(preset.a));
    setMatrixRev((value) => value + 1);
    setBDraft(preset.b.map(String));
    setBValues([...preset.b] as [number, number]);
  };

  const resetAll = () => applyPreset(DEFAULT_PRESET);

  const handleMatrixChange = (next: number[][]) => {
    setMatrix(next);
  };

  const handleBChange = (index: number, text: string) => {
    const nextDraft = bDraft.map((value, i) => (i === index ? text : value));
    setBDraft(nextDraft);
    const parsed = nextDraft.map((raw) => parseNumericAnswer(raw));
    if (parsed.every((item) => item.ok && item.value !== undefined)) {
      setBValues([parsed[0].value as number, parsed[1].value as number]);
    }
  };

  const line1: LineSpec = {
    index: 0,
    a: a11,
    b: a12,
    c: b1,
    degenerate: nearZero(a11) && nearZero(a12),
  };
  const line2: LineSpec = {
    index: 1,
    a: a21,
    b: a22,
    c: b2,
    degenerate: nearZero(a21) && nearZero(a22),
  };
  const lines = [line1, line2];
  const realLines = lines.filter((line) => !line.degenerate);
  const eq1 = formatEquation(a11, a12, b1);
  const eq2 = formatEquation(a21, a22, b2);
  const degenerateNote = (line: LineSpec): string => {
    if (!line.degenerate) return '';
    return nearZero(line.c) ? '（不限制 x、y）' : '（矛盾，不表示直线）';
  };

  // ---- Plot geometry ----
  const R = computePlotRange(lines, solution);
  const plot = { W: 360, H: 334, left: 42, top: 12, size: 280 };
  const plotRight = plot.left + plot.size;
  const plotBottom = plot.top + plot.size;
  const toPx = (x: number) => plot.left + ((x + R) / (2 * R)) * plot.size;
  const toPy = (y: number) => plot.top + ((R - y) / (2 * R)) * plot.size;
  const xAxisY = toPy(0);
  const yAxisX = toPx(0);
  const gridStep = gridStepFor(R);
  const labelStep = R <= 8 ? 2 : gridStep * 2;

  const gridValues: number[] = [];
  for (let value = gridStep; value <= R + 1e-9; value += gridStep) {
    gridValues.push(value);
  }
  const tickValues: number[] = [];
  for (let value = labelStep; value <= R + 1e-9; value += labelStep) {
    tickValues.push(value);
  }

  const segments = realLines
    .map((line) => ({ line, segment: clipLineToSquare(line, R) }))
    .filter((item): item is { line: LineSpec; segment: WorldSegment } => item.segment !== null);

  const y0 = xAxisY;
  const x0 = yAxisX;
  const hasIntersection = kind === 'unique' && solution !== null;
  const rawPx = hasIntersection ? toPx(x1) : 0;
  const rawPy = hasIntersection ? toPy(x2) : 0;
  const pointPx = Math.min(plotRight - 2, Math.max(plot.left + 2, rawPx));
  const pointPy = Math.min(plotBottom - 2, Math.max(plot.top + 2, rawPy));
  const labelAnchor: 'start' | 'end' = pointPx > plot.left + plot.size * 0.62 ? 'end' : 'start';
  const labelX = Math.min(plot.W - 8, Math.max(8, pointPx + (labelAnchor === 'end' ? -9 : 9)));
  const labelY = Math.min(plotBottom - 4, Math.max(plot.top + 14, pointPy < plot.top + 26 ? pointPy + 17 : pointPy - 9));
  const intersectionLabel = `(${shortNum(x1)}, ${shortNum(x2)})`;

  const degNotes = lines
    .filter((line) => line.degenerate)
    .map((line) => `${line.index === 0 ? 'L₁' : 'L₂'}：${formatEquation(line.a, line.b, line.c)}（${nearZero(line.c) ? '无限制' : '矛盾'}）`);

  // A short in-plot note when one equation degenerates, placed in a corner the
  // real line does not pass through. Parallel / coincident cases are covered by
  // the plot caption and legend, so they need no extra note.
  const cornerNote: string | null = degNotes.length === 1 ? degNotes[0] : null;

  const noteLine = realLines[0];
  let noteCorner: 'tl' | 'tr' | 'bl' | 'br' = 'tl';
  if (noteLine) {
    if (Math.abs(noteLine.b) < 1e-9) {
      noteCorner = noteLine.c / noteLine.a >= 0 ? 'tl' : 'tr';
    } else if (Math.abs(noteLine.a) < 1e-9) {
      noteCorner = noteLine.c / noteLine.b >= 0 ? 'bl' : 'tl';
    } else if (noteLine.a * noteLine.b < 0) {
      noteCorner = 'tl';
    } else {
      noteCorner = 'bl';
    }
  }
  const noteX = noteCorner === 'tl' || noteCorner === 'bl' ? plot.left + 8 : plotRight - 8;
  const noteY = noteCorner === 'tl' || noteCorner === 'tr' ? plot.top + 16 : plotBottom - 10;
  const noteAnchor: 'start' | 'end' = noteCorner === 'tl' || noteCorner === 'bl' ? 'start' : 'end';

  const plotCaption =
    kind === 'unique'
      ? '两直线相交于一点'
      : kind === 'no-parallel'
        ? '两直线平行且不重合'
        : kind === 'no-contradiction'
          ? '出现矛盾方程，无公共点'
          : kind === 'infinite-coincident'
            ? '两直线重合'
            : kind === 'infinite-one-line'
              ? '一个方程退化为 0 = 0'
              : '两个方程都退化为 0 = 0';

  const plotStatusAria =
    kind === 'unique'
      ? `两直线相交，交点为 ${intersectionLabel}`
      : kind === 'no-parallel'
        ? '两直线平行且不重合，没有交点'
        : kind === 'no-contradiction'
          ? '出现矛盾方程，没有公共点'
          : kind === 'infinite-coincident'
            ? '两直线重合，有无穷多个公共点'
            : kind === 'infinite-one-line'
              ? '一个方程退化为 0 = 0，解集是一条直线'
              : '两个方程都退化为 0 = 0，整个平面都是解';

  // ---- Status text ----
  let badge = '';
  let title = '';
  let body: ReactNode = null;

  if (kind === 'unique') {
    badge = 'D ≠ 0 · Cramer 适用';
    title = '两条直线相交于一点，Cramer 法则给出唯一解';
    body = (
      <>
        <p>
          系数行列式 <M>{String.raw`D\neq 0`}</M>，所以 <M>{String.raw`x_1=\frac{D_1}{D}`}</M>、
          <M>{String.raw`x_2=\frac{D_2}{D}`}</M> 都有意义；几何上，两条直线相交于唯一一点。
        </p>
        <div className="cm-solution">
          <div className="cm-sol-item">
            <span className="cm-sol-label">
              x<sub>1</sub> = D<sub>1</sub> / D
            </span>
            <span className="cm-sol-calc">
              = ({nice(D1)}) / ({nice(D)})
            </span>
            <span className="cm-sol-value">
              x<sub>1</sub> = {fullNum(x1)}
            </span>
          </div>
          <div className="cm-sol-item">
            <span className="cm-sol-label">
              x<sub>2</sub> = D<sub>2</sub> / D
            </span>
            <span className="cm-sol-calc">
              = ({nice(D2)}) / ({nice(D)})
            </span>
            <span className="cm-sol-value">
              x<sub>2</sub> = {fullNum(x2)}
            </span>
          </div>
        </div>
      </>
    );
  } else if (kind === 'no-parallel') {
    badge = 'D = 0 · Cramer 不适用';
    title = '两条直线平行且不重合 → 无解';
    body = (
      <>
        <p>
          两个方程的系数成比例、常数项不成同一比例：两条直线斜率相同、截距不同，<b>平行且不重合</b>，没有公共点，所以方程组
          <b>无解</b>。
        </p>
        <p>
          <M>{String.raw`D=0`}</M>，<M>{String.raw`x_1=\frac{D_1}{D}`}</M>、
          <M>{String.raw`x_2=\frac{D_2}{D}`}</M> 的分母为 0，不能这样求。此时 D<sub>1</sub>、D<sub>2</sub>{' '}
          不全为 0，但它们不是解——D = 0 时 Cramer 法则不适用，要回到方程本身判断。
        </p>
      </>
    );
  } else if (kind === 'no-contradiction') {
    badge = 'D = 0 · Cramer 不适用';
    title = '出现 0 = 非零数的矛盾 → 无解';
    const contradictions: string[] = [];
    if (nearZero(a11) && nearZero(a12) && !nearZero(b1)) contradictions.push(`第 1 个方程：0 = ${shortNum(b1)}`);
    if (nearZero(a21) && nearZero(a22) && !nearZero(b2)) contradictions.push(`第 2 个方程：0 = ${shortNum(b2)}`);
    body = (
      <>
        <p>
          {contradictions.join('；')}，左边为 0 而右边不为 0，这是矛盾等式，所以方程组<b>无解</b>。
        </p>
        <p>
          {realLines.length > 0
            ? '另一个方程虽然表示一条直线，但无法同时满足这个矛盾等式；在图上只有一条真正的直线。'
            : '两个方程左边全为 0，常数项却不全为 0；图上没有任何一条真正的直线。'}
          此时 <M>{String.raw`D=0`}</M>，Cramer 法则不适用。
        </p>
      </>
    );
  } else if (kind === 'infinite-coincident') {
    badge = 'D = 0 · Cramer 不适用';
    title = '两条直线重合 → 无穷多解';
    body = (
      <>
        <p>
          两个方程的系数与常数项成比例，表示的是同一条直线：<b>两直线重合</b>。因此公共解是直线{' '}
          <b>{formatEquation(line1.a, line1.b, line1.c)}</b> 上的所有点，方程组有<b>无穷多解</b>。
        </p>
        <p>
          此时 <M>{String.raw`D=0`}</M>，且 D<sub>1</sub> = D<sub>2</sub> = 0；但 D = 0 不能作分母，仍然不能写{' '}
          <M>{String.raw`x_1=\frac{D_1}{D}`}</M>，Cramer 法则不适用。
        </p>
      </>
    );
  } else if (kind === 'infinite-one-line') {
    badge = 'D = 0 · Cramer 不适用';
    title = '一个方程退化为 0 = 0，解集是一条直线 → 无穷多解';
    const realLine = line1.degenerate ? line2 : line1;
    body = (
      <>
        <p>
          其中一个方程退化为 <b>0 = 0</b>，对 x、y 没有限制；另一个方程给出直线{' '}
          <b>{formatEquation(realLine.a, realLine.b, realLine.c)}</b>。
        </p>
        <p>
          解集是这条直线上的所有点，所以方程组有<b>无穷多解</b>。此时 <M>{String.raw`D=0`}</M>，Cramer
          法则不适用。
        </p>
      </>
    );
  } else {
    badge = 'D = 0 · Cramer 不适用';
    title = '两个方程都退化为 0 = 0 → 无穷多解';
    body = (
      <>
        <p>
          两个方程都退化为 <b>0 = 0</b>：任意一对 (x, y) 都满足方程，<b>解集是整个坐标平面</b>，所以方程组有
          <b>无穷多解</b>。
        </p>
        <p>
          此时 <M>{String.raw`D=0`}</M>，Cramer 法则不适用；图上两条“直线”都退化成了恒等式，没有真正的直线可画。
        </p>
      </>
    );
  }

  const conclusionText = kind === 'unique' ? '唯一解' : kind.startsWith('no-') ? '无解' : '无穷多解';

  return (
    <LabFrame
      experiment="1.8"
      title="克拉默法则与两直线：D ≠ 0 时唯一解，D = 0 时呢？"
      subtitle="修改系数矩阵与常数项，实时查看 D、D₁、D₂、Cramer 解与两直线的位置关系；D = 0 时不能笼统说「无解」，要区分平行、重合与退化情形。"
      observation={
        <>
          <p>
            固定系数不变，只改常数项 b₁、b₂，两条直线怎样平移？交点坐标与 D₁、D₂ 又怎样变化？
          </p>
          <p>
            小任务：把系数改成使 D = 0 的一组数，分别做出「无解（平行）」和「无穷多解（重合）」两种情形；再想想为什么这时不能写
            x₁ = D₁/D、x₂ = D₂/D。
          </p>
        </>
      }
    >
      <div className="cm-toolbar lab-toolbar">
        <span className="lb-toolbar-label">示例</span>
        {PRESET_LIST.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="lab-btn lab-btn--sm"
            aria-pressed={activePreset === preset.id}
            onClick={() => applyPreset(preset)}
          >
            {preset.label}
          </button>
        ))}
        <span className="lb-spacer" aria-hidden="true" />
        <button type="button" className="lab-btn lab-btn--sm" onClick={resetAll}>
          重置
        </button>
      </div>

      <div className="cm-grid">
        <div className="cm-inputs">
          <div className="lb-block-head">
            <span>方程组</span>
            <span className="lab-hint lb-inline-hint">改系数或常数项，图像与结果实时更新</span>
          </div>
          <div className="cm-eq-preview" aria-live="polite">
            <div className="cm-eq-line">
              <span className="cm-eq-tag">L₁</span>
              <span className="cm-eq-text">{eq1}</span>
            </div>
            <div className="cm-eq-line">
              <span className="cm-eq-tag">L₂</span>
              <span className="cm-eq-text">{eq2}</span>
            </div>
          </div>

          <div className="cm-editor-row">
            <div className="cm-matrix-block">
              <div className="cb-ctl-label">系数矩阵 A（每行一个方程）</div>
              <MatrixEditor
                key={matrixRev}
                value={matrix}
                onChange={handleMatrixChange}
                ariaLabel="系数矩阵 A"
                colLabels={['x', 'y']}
              />
            </div>
            <div className="cm-b-block">
              <div className="cb-ctl-label">常数项 b</div>
              <div className="cm-b-inputs">
                <label className="cm-binput">
                  <span className="cm-binput-label">
                    b<sub>1</sub> =
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    spellCheck={false}
                    className="lab-input"
                    value={bDraft[0]}
                    onChange={(event) => handleBChange(0, event.target.value)}
                    aria-label="常数项 b1"
                    aria-invalid={!(bParsed[0]?.ok && bParsed[0]?.value !== undefined)}
                  />
                </label>
                <label className="cm-binput">
                  <span className="cm-binput-label">
                    b<sub>2</sub> =
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    spellCheck={false}
                    className="lab-input"
                    value={bDraft[1]}
                    onChange={(event) => handleBChange(1, event.target.value)}
                    aria-label="常数项 b2"
                    aria-invalid={!(bParsed[1]?.ok && bParsed[1]?.value !== undefined)}
                  />
                </label>
              </div>
            </div>
          </div>
          {!bValid ? (
            <p className="lab-error lb-inline-error" role="alert">
              常数项需要是数字（可输入整数、小数或分数，如 1/2）。当前仍按上一次有效的常数项计算，请修正后继续。
            </p>
          ) : null}
          <p className="lab-hint">
            矩阵第 1 行是 L₁ 中 x、y 的系数，第 2 行是 L₂ 的系数。系数和常数项可输入任意数；坐标图会自动调整范围（至少显示
            ±6），保证当前直线与交点可见。
          </p>
        </div>

        <div className="cm-plot-panel">
          <div className="lb-block-head">
            <span>两直线的位置关系</span>
            <span className="lab-hint">{plotCaption}</span>
          </div>
          <svg
            className="cm-svg"
            viewBox={`0 0 ${plot.W} ${plot.H}`}
            role="img"
            aria-label={`坐标图：${eq1}；${eq2}；${plotStatusAria}。横轴 x，纵轴 y，范围 ±${shortNum(R)}。`}
          >
            <title>两条直线的位置关系</title>
            <desc>
              {`直线 L₁：${eq1}；直线 L₂：${eq2}。${plotStatusAria}。`}
            </desc>
            <rect
              x={plot.left}
              y={plot.top}
              width={plot.size}
              height={plot.size}
              className="cm-plot-box"
            />
            {gridValues.map((value) => (
              <g key={`grid-${value}`}>
                <line
                  x1={toPx(value)}
                  y1={plot.top}
                  x2={toPx(value)}
                  y2={plotBottom}
                  className="cm-grid-line"
                />
                <line
                  x1={toPx(-value)}
                  y1={plot.top}
                  x2={toPx(-value)}
                  y2={plotBottom}
                  className="cm-grid-line"
                />
                <line
                  x1={plot.left}
                  y1={toPy(value)}
                  x2={plotRight}
                  y2={toPy(value)}
                  className="cm-grid-line"
                />
                <line
                  x1={plot.left}
                  y1={toPy(-value)}
                  x2={plotRight}
                  y2={toPy(-value)}
                  className="cm-grid-line"
                />
              </g>
            ))}

            {/* axes */}
            <line x1={plot.left} y1={y0} x2={plotRight + 5} y2={y0} className="cm-axis" />
            <line x1={x0} y1={plotBottom} x2={x0} y2={plot.top - 5} className="cm-axis" />
            <polygon
              points={`${plotRight + 9},${y0} ${plotRight + 3},${y0 - 3.2} ${plotRight + 3},${y0 + 3.2}`}
              className="cm-axis-arrow"
            />
            <polygon
              points={`${x0},${plot.top - 9} ${x0 - 3.2},${plot.top - 3} ${x0 + 3.2},${plot.top - 3}`}
              className="cm-axis-arrow"
            />
            <text x={plotRight + 12} y={y0 + 4} textAnchor="middle" className="cm-axis-name">
              x
            </text>
            <text x={x0 + 8} y={plot.top - 1} className="cm-axis-name">
              y
            </text>
            <text x={x0 - 6} y={y0 + 13} textAnchor="end" className="cm-origin">
              O
            </text>

            {/* tick labels */}
            {tickValues.map((value) => (
              <g key={`tick-${value}`}>
                <text x={toPx(value)} y={plotBottom + 16} textAnchor="middle" className="cm-tick-label">
                  {nice(value)}
                </text>
                <text x={toPx(-value)} y={plotBottom + 16} textAnchor="middle" className="cm-tick-label">
                  {nice(-value)}
                </text>
                <text x={plot.left - 6} y={toPy(value) + 3} textAnchor="end" className="cm-tick-label">
                  {nice(value)}
                </text>
                <text x={plot.left - 6} y={toPy(-value) + 3} textAnchor="end" className="cm-tick-label">
                  {nice(-value)}
                </text>
              </g>
            ))}

            {/* lines */}
            {segments.map(({ line, segment }) => (
              <line
                key={`line-${line.index}`}
                x1={toPx(segment.x1)}
                y1={toPy(segment.y1)}
                x2={toPx(segment.x2)}
                y2={toPy(segment.y2)}
                className={`cm-line ${line.index === 0 ? 'cm-line--1' : 'cm-line--2'}`}
              />
            ))}

            {/* intersection */}
            {hasIntersection ? (
              <g>
                <line
                  x1={pointPx}
                  y1={pointPy}
                  x2={pointPx}
                  y2={y0}
                  className="cm-drop-line"
                />
                <line
                  x1={pointPx}
                  y1={pointPy}
                  x2={x0}
                  y2={pointPy}
                  className="cm-drop-line"
                />
                <circle cx={pointPx} cy={pointPy} r={4.6} className="cm-intersection" />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor={labelAnchor}
                  className="cm-intersection-label"
                >
                  {intersectionLabel}
                </text>
              </g>
            ) : null}

            {/* notes for degenerate equations / no real lines */}
            {realLines.length === 0 ? (
              <>
                <text x={plot.left + plot.size / 2} y={plot.top + plot.size / 2 - 6} textAnchor="middle" className="cm-plot-note">
                  {kind === 'infinite-plane' ? '两个方程都是 0 = 0' : '两个方程都不表示直线'}
                </text>
                <text x={plot.left + plot.size / 2} y={plot.top + plot.size / 2 + 14} textAnchor="middle" className="cm-plot-note">
                  {kind === 'infinite-plane' ? '任意 (x, y) 都是解' : '出现 0 = 非零数，矛盾'}
                </text>
              </>
            ) : cornerNote ? (
              <text
                x={noteX}
                y={noteY}
                textAnchor={noteAnchor}
                className="cm-plot-note"
              >
                {cornerNote}
              </text>
            ) : null}
          </svg>
          <div className="cm-legend lab-legend">
            <span className="lab-legend-item">
              <span className="lab-swatch cm-swatch cm-swatch--l1" aria-hidden="true" />
              L₁（实线）：{eq1}
              {degenerateNote(line1)}
            </span>
            <span className="lab-legend-item">
              <span className="lab-swatch cm-swatch cm-swatch--l2" aria-hidden="true" />
              L₂（虚线）：{eq2}
              {degenerateNote(line2)}
            </span>
          </div>
        </div>
      </div>

      <div className="lab-stats cm-stats">
        <div className="lab-stat">
          <span className="lab-stat-label">D（系数行列式）</span>
          <span className={`lab-stat-value${singular ? ' lab-stat-value--rust' : ' lab-stat-value--teal'}`}>
            {nice(D)}
          </span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">D₁（第 1 列换为 b）</span>
          <span className="lab-stat-value">{nice(D1)}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">D₂（第 2 列换为 b）</span>
          <span className="lab-stat-value">{nice(D2)}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">解的情况</span>
          <span
            className={`lab-stat-value${
              tone === 'none' ? ' lab-stat-value--rust' : tone === 'unique' ? ' lab-stat-value--teal' : ''
            }`}
          >
            {conclusionText}
          </span>
        </div>
      </div>
      <p className="lab-hint cm-formulas">
        <M>{String.raw`D=a_{11}a_{22}-a_{12}a_{21}`}</M>
        <span aria-hidden="true">，</span>
        <M>{String.raw`D_1=b_1a_{22}-a_{12}b_2`}</M>
        <span aria-hidden="true">，</span>
        <M>{String.raw`D_2=a_{11}b_2-b_1a_{21}`}</M>
        <span>；其中 D₁ 是把第 1 列换成常数项列，D₂ 是把第 2 列换成常数项列。</span>
      </p>

      <div className={`cm-status cm-status--${tone}`} role="status" aria-live="polite">
        <div className="cm-status-head">
          <span className={`cm-badge cm-badge--${tone}`}>{badge}</span>
          <span className="cm-status-title">{title}</span>
        </div>
        <div className="cm-status-body">{body}</div>
      </div>

      <p className="lab-hint cm-boundary">
        Cramer 法则的边界：只适用于「方程个数 = 未知量个数」且 D ≠ 0 的情形，此时才有唯一解{' '}
        <M>{String.raw`x_j=\frac{D_j}{D}`}</M>。D = 0 时它不给解：可能是两直线平行不重合（无解）、重合或退化成一条直线（无穷多解），也可能出现
        0 = 非零数的矛盾（无解），都要回到方程本身判断。n ≥ 4 时计算量也很大，通常改用消元或行列式性质。
      </p>
    </LabFrame>
  );
}
