import { useId, useMemo, useState } from 'react';
import { LabFrame } from './LabFrame';
import { Eq, M } from '@/components/ui/Tex';
import { determinant, fmt, tidy, tridiagonalSequence } from '@/lib/math';
import './labs-b.css';

type ModelMode = 'classic' | 'general';

interface Frac {
  n: number;
  d: number;
}

const N_VALUES = [1, 2, 3, 4, 5, 6, 7, 8];

const PARAM_PRESETS: Array<{ label: string; a2: number; b2: number }> = [
  { label: 'a = 1, b = 1（经典）', a2: 2, b2: 2 },
  { label: 'a = 2, b = 1', a2: 4, b2: 2 },
  { label: 'a = 1, b = 2', a2: 2, b2: 4 },
  { label: 'a = b = 2', a2: 4, b2: 4 },
  { label: 'a = 2, b = −1', a2: 4, b2: -2 },
];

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

function makeFrac(n: number, d: number): Frac {
  if (d === 0) return { n: 0, d: 1 };
  let num = n;
  let den = d;
  if (den < 0) {
    num = -num;
    den = -den;
  }
  if (num === 0) return { n: 0, d: 1 };
  const g = gcd(num, den);
  return { n: num / g, d: den / g };
}

function fracValue(f: Frac): number {
  return f.n / f.d;
}

function fracText(f: Frac): string {
  const sign = f.n < 0 ? '−' : '';
  const abs = Math.abs(f.n);
  return f.d === 1 ? `${sign}${abs}` : `${sign}${abs}/${f.d}`;
}

function fracTex(f: Frac): string {
  const sign = f.n < 0 ? '-' : '';
  const abs = Math.abs(f.n);
  return f.d === 1 ? `${sign}${abs}` : `${sign}\\frac{${abs}}{${f.d}}`;
}

/** Parenthesise negative or fractional values in LaTeX. */
function factorTex(f: Frac): string {
  const body = fracTex(f);
  return f.n < 0 || f.d !== 1 ? `\\left(${body}\\right)` : body;
}

function powBaseTex(f: Frac): string {
  return f.n < 0 || f.d !== 1 ? `\\left(${fracTex(f)}\\right)` : fracTex(f);
}

function fracEqual(x: Frac, y: Frac): boolean {
  return x.n * y.d === y.n * x.d;
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function buildTridiagonal(n: number, diag: number, superDiag: number, subDiag: number): number[][] {
  const matrix = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i += 1) {
    matrix[i][i] = tidy(diag);
    if (i + 1 < n) {
      matrix[i][i + 1] = tidy(superDiag);
      matrix[i + 1][i] = tidy(subDiag);
    }
  }
  return matrix;
}

/** a·X or X when the coefficient is ±1, for readable substituted recurrence lines. */
function coefTimesTex(f: Frac, varTex: string): string {
  if (f.n === 1 && f.d === 1) return varTex;
  if (f.n === -1 && f.d === 1) return `-${varTex}`;
  return `${factorTex(f)}${varTex}`;
}

function coefTimesNumTex(f: Frac, valueTex: string): string {
  if (f.n === 1 && f.d === 1) return valueTex;
  if (f.n === -1 && f.d === 1) return `-${valueTex}`;
  return `${factorTex(f)}\\cdot ${valueTex}`;
}

function buildRecurrenceSubTex(n: number, sumF: Frac, abF: Frac, d: Frac[]): string {
  if (n === 1) {
    return String.raw`D_1 = a+b = ${fracTex(sumF)}`;
  }
  const firstSym = coefTimesTex(sumF, `D_{${n - 1}}`);
  const firstNum = coefTimesNumTex(sumF, factorTex(d[n - 1]));
  const result = fracTex(d[n]);
  if (abF.n === 0) {
    return String.raw`D_{${n}} = ${firstSym} = ${firstNum} = ${result}`;
  }
  const absAb = makeFrac(Math.abs(abF.n), abF.d);
  const secondSym = coefTimesTex(absAb, `D_{${n - 2}}`);
  const secondNum = coefTimesNumTex(absAb, factorTex(d[n - 2]));
  const op = abF.n < 0 ? '+' : '-';
  return String.raw`D_{${n}} = ${firstSym} ${op} ${secondSym} = ${firstNum} ${op} ${secondNum} = ${result}`;
}

function buildFormulaSubTex(
  n: number,
  classic: boolean,
  aF: Frac,
  bF: Frac,
  result: Frac,
): string {
  if (classic) {
    return String.raw`D_{${n}} = ${n}+1 = ${fracTex(result)}`;
  }
  if (aF.n === bF.n && aF.d === bF.d) {
    const base = powBaseTex(aF);
    return String.raw`D_{${n}} = (${n}+1)\cdot ${base}^{${n}} = ${fracTex(result)}`;
  }
  const aBase = powBaseTex(aF);
  const bBase = powBaseTex(bF);
  const numerator = String.raw`${aBase}^{${n + 1}} - ${bBase}^{${n + 1}}`;
  const aT = factorTex(aF);
  const bT = factorTex(bF);
  const denom =
    bF.n < 0 ? `${aT} + ${factorTex(makeFrac(Math.abs(bF.n), bF.d))}` : `${aT} - ${bT}`;
  return String.raw`D_{${n}} = \frac{${numerator}}{${denom}} = ${fracTex(result)}`;
}

export function TridiagonalLab() {
  const uid = useId();
  const aId = `${uid}-a`;
  const bId = `${uid}-b`;

  const [mode, setMode] = useState<ModelMode>('general');
  const [n, setN] = useState(5);
  const [genA2, setGenA2] = useState(4); // a = 2
  const [genB2, setGenB2] = useState(2); // b = 1

  const classic = mode === 'classic';
  const a2 = classic ? 2 : genA2;
  const b2 = classic ? 2 : genB2;
  const aF = useMemo(() => makeFrac(a2, 2), [a2]);
  const bF = useMemo(() => makeFrac(b2, 2), [b2]);
  const aNum = a2 / 2;
  const bNum = b2 / 2;
  const diagNum = aNum + bNum;
  const sumF = useMemo(() => makeFrac(a2 + b2, 2), [a2, b2]);
  const abF = useMemo(() => makeFrac(a2 * b2, 4), [a2, b2]);
  const aEqB = a2 === b2;

  const exactD = useMemo(() => {
    const e: number[] = [1];
    if (n >= 1) {
      e[1] = a2 + b2;
      for (let k = 2; k <= n; k += 1) {
        e[k] = (a2 + b2) * e[k - 1] - a2 * b2 * e[k - 2];
      }
    }
    return e.map((value, k) => makeFrac(value, 2 ** k));
  }, [a2, b2, n]);

  const formulaFor = useMemo(() => {
    return (k: number): Frac => {
      if (a2 === b2) return makeFrac((k + 1) * a2 ** k, 2 ** k);
      return makeFrac(a2 ** (k + 1) - b2 ** (k + 1), (a2 - b2) * 2 ** k);
    };
  }, [a2, b2]);

  const matrix = useMemo(
    () => buildTridiagonal(n, diagNum, aNum, bNum),
    [n, diagNum, aNum, bNum],
  );
  const directDet = useMemo(() => determinant(matrix), [matrix]);
  const numericSeq = useMemo(
    () => tridiagonalSequence(n, diagNum, aNum, bNum),
    [n, diagNum, aNum, bNum],
  );

  const formulaAllMatch = useMemo(
    () => exactD.slice(1).every((value, index) => fracEqual(value, formulaFor(index + 1))),
    [exactD, formulaFor],
  );
  const numericAllMatch = useMemo(
    () =>
      numericSeq
        .slice(1)
        .every(
          (value, index) =>
            Math.abs(value - fracValue(exactD[index + 1])) <=
            1e-7 * Math.max(1, Math.abs(value)),
        ),
    [numericSeq, exactD],
  );
  const directMatch = useMemo(
    () =>
      Math.abs(directDet - fracValue(exactD[n])) <=
      1e-7 * Math.max(1, Math.abs(directDet)),
    [directDet, exactD, n],
  );
  const allOk = formulaAllMatch && numericAllMatch && directMatch;
  const formulaDn = formulaFor(n);

  const recurrenceSymbolic = classic
    ? String.raw`D_n = 2D_{n-1} - D_{n-2}`
    : String.raw`D_n = (a+b)D_{n-1} - abD_{n-2}`;
  const recurrenceSubTex = buildRecurrenceSubTex(n, sumF, abF, exactD);
  const formulaSymbolic = classic
    ? String.raw`D_n = n+1`
    : aEqB
      ? String.raw`D_n = (n+1)a^n`
      : String.raw`D_n = \frac{a^{n+1}-b^{n+1}}{a-b}`;
  const formulaSubTex = buildFormulaSubTex(n, classic, aF, bF, formulaDn);
  const branchNote = classic
    ? '经典模型是 a = b = 1 的特例：D_n = n+1，是首项为 2、公差为 1 的等差数列。'
    : aEqB
      ? 'a = b 时 a − b = 0，除法形式失效；由递推式得 D_n = (n+1)a^n，不能写成分式。'
      : 'a ≠ b 时 a − b ≠ 0，可用等比公式。公式关于 a、b 对称：对调 a、b 相当于把矩阵转置，行列式不变。';

  const baseLine = classic ? (
    <M>{String.raw`D_1=2,\quad D_2=3`}</M>
  ) : (
    <M>{String.raw`D_1=a+b,\quad D_2=a^2+ab+b^2`}</M>
  );

  const setNValue = (value: number) => setN(Math.min(8, Math.max(1, value)));
  const setA = (value: number) => setGenA2(Math.min(6, Math.max(-4, Math.round(value * 2))));
  const setB = (value: number) => setGenB2(Math.min(6, Math.max(-4, Math.round(value * 2))));

  const matrixLabel =
    n === 1
      ? `1 阶矩阵，元素 ${nice(diagNum)}`
      : `${n} 阶三对角矩阵：主对角线 ${fracText(sumF)}，上副对角线 ${fracText(aF)}，下副对角线 ${fracText(bF)}`;

  return (
    <LabFrame
      experiment="1.7"
      title="三对角行列式：从一次展开到递推公式"
      subtitle="调节阶数 n 与参数 a、b，观察主对角为 a+b、上副对角为 a、下副对角为 b 的三对角行列式如何递推；再用通项公式和直接计算相互核对。"
      observation={
        <>
          <p>
            把 a 与 b 对调（例如 a = 2, b = 1 与 a = 1, b = 2），矩阵只是转置，D<sub>n</sub> 会变吗？再看 a = b = 1
            时，为什么 D<sub>n</sub> 恰好是等差数列 n + 1？
          </p>
          <p>
            小任务：取 a = 2, b = 1，让 n 从 1 调到 8，核对 D<sub>n</sub> 是否等于 2<sup>n+1</sup> − 1，以及每一步是否都满足
            D<sub>n</sub> = 3D<sub>n−1</sub> − 2D<sub>n−2</sub>。
          </p>
        </>
      }
    >
      <div className="tm-toolbar">
        <div className="tm-mode-row">
          <span className="lb-toolbar-label">模型</span>
          <div className="segmented" role="group" aria-label="三对角模型">
            <button
              type="button"
              className={mode === 'classic' ? 'is-active' : ''}
              aria-pressed={mode === 'classic'}
              onClick={() => setMode('classic')}
            >
              经典模型 · 2 / 1
            </button>
            <button
              type="button"
              className={mode === 'general' ? 'is-active' : ''}
              aria-pressed={mode === 'general'}
              onClick={() => setMode('general')}
            >
              一般模型 · a+b, a, b
            </button>
          </div>
        </div>
        <div className="tm-n-row" role="group" aria-label="阶数 n（1 到 8）">
          <span className="lb-toolbar-label">
            阶数 n = <b>{n}</b>
          </span>
          <div className="tm-nbtns">
            {N_VALUES.map((value) => (
              <button
                key={value}
                type="button"
                className={`tm-nbtn${n === value ? ' is-active' : ''}`}
                aria-pressed={n === value}
                aria-label={`阶数 n = ${value}`}
                onClick={() => setNValue(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </div>

      {classic ? (
        <p className="lab-note tm-mode-note">
          经典模型：主对角为 2、上下副对角都为 1，即 a = b = 1 的情形。按第一行展开得 D<sub>n</sub> = 2D<sub>n−1</sub> −
          D<sub>n−2</sub>，D<sub>1</sub> = 2，D<sub>2</sub> = 3，所以 D<sub>n</sub> = n + 1。切换到「一般模型」可以自己调 a、b。
        </p>
      ) : (
        <div className="tm-params">
          <div className="tm-param">
            <div className="tm-param-head">
              <label htmlFor={aId}>
                a = <b>{fracText(aF)}</b>
              </label>
              <span className="lab-hint">上副对角</span>
            </div>
            <input
              id={aId}
              type="range"
              className="lab-range"
              min={-2}
              max={3}
              step={0.5}
              value={aNum}
              onChange={(event) => setA(Number(event.target.value))}
              aria-label="参数 a，上副对角，范围 −2 到 3，步长 0.5"
            />
            <div className="tm-range-ends" aria-hidden="true">
              <span>−2</span>
              <span>3</span>
            </div>
          </div>
          <div className="tm-param">
            <div className="tm-param-head">
              <label htmlFor={bId}>
                b = <b>{fracText(bF)}</b>
              </label>
              <span className="lab-hint">下副对角</span>
            </div>
            <input
              id={bId}
              type="range"
              className="lab-range"
              min={-2}
              max={3}
              step={0.5}
              value={bNum}
              onChange={(event) => setB(Number(event.target.value))}
              aria-label="参数 b，下副对角，范围 −2 到 3，步长 0.5"
            />
            <div className="tm-range-ends" aria-hidden="true">
              <span>−2</span>
              <span>3</span>
            </div>
          </div>
          <div className="tm-presets lab-toolbar" role="group" aria-label="参数预设">
            <span className="lab-hint">预设：</span>
            {PARAM_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className="lab-btn lab-btn--sm"
                aria-pressed={genA2 === preset.a2 && genB2 === preset.b2}
                onClick={() => {
                  setGenA2(preset.a2);
                  setGenB2(preset.b2);
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <p className="lab-hint tm-slider-hint">
            主对角为 a + b = {fracText(sumF)}；a、b 可取 −2 到 3 之间的整数或半整数（步长 0.5），分数为精确值。
          </p>
        </div>
      )}

      <div className="tm-matrix-panel">
        <div className="lb-block-head">
          <span>
            {n} 阶三对角矩阵{' '}
            <span className="lab-hint">（只写出非零位置，其余元素为 0）</span>
          </span>
        </div>
        <div className="tm-matrix-wrap">
          <div className="tm-bracket tm-bracket--left" aria-hidden="true" />
          <div
            className="tm-matrix"
            role="img"
            aria-label={matrixLabel}
            style={{
              gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
              maxWidth: `${n * 38}px`,
              fontSize: n <= 5 ? 14 : n <= 6 ? 13 : n <= 7 ? 12 : 11,
            }}
          >
            {matrix.map((row, r) =>
              row.map((value, c) => {
                let kind: 'main' | 'super' | 'sub' | 'zero' = 'zero';
                if (r === c) kind = 'main';
                else if (c === r + 1) kind = 'super';
                else if (r === c + 1) kind = 'sub';
                return (
                  <span key={`${r}-${c}`} className={`tm-cell tm-cell--${kind}`}>
                    {kind === 'zero' ? '0' : nice(value)}
                  </span>
                );
              }),
            )}
          </div>
          <div className="tm-bracket tm-bracket--right" aria-hidden="true" />
        </div>
        <div className="lab-legend tm-legend">
          <span className="lab-legend-item">
            <span className="lab-swatch tm-swatch tm-swatch--main" aria-hidden="true" />
            主对角 a + b = {fracText(sumF)}
          </span>
          <span className="lab-legend-item">
            <span className="lab-swatch tm-swatch tm-swatch--super" aria-hidden="true" />
            上副对角 a = {fracText(aF)}
          </span>
          <span className="lab-legend-item">
            <span className="lab-swatch tm-swatch tm-swatch--sub" aria-hidden="true" />
            下副对角 b = {fracText(bF)}
          </span>
        </div>
      </div>

      <div className="tm-seq-panel">
        <div className="lb-block-head">
          <span>行列式序列</span>
          <span className="lab-hint">
            D<sub>0</sub> = 1（约定）；当前 n = {n}，高亮的是 D<sub>{n}</sub>
          </span>
        </div>
        <div className="tm-seq" role="list" aria-label={`行列式序列 D_1 到 D_${n}`}>
          {exactD.slice(1).map((value, index) => {
            const k = index + 1;
            return (
              <div key={k} className={`tm-seq-item${k === n ? ' is-current' : ''}`} role="listitem">
                <span className="tm-seq-k">
                  D<sub>{k}</sub>
                </span>
                <span className="tm-seq-v">{fracText(value)}</span>
                {value.d !== 1 ? (
                  <span className="tm-seq-dec">≈ {nice(fracValue(value), 4)}</span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="tm-grid">
        <div className="lab-panel tm-panel">
          <div className="lab-panel-title">递推关系（按第一行展开）</div>
          <div className="tm-formula">
            <Eq>{recurrenceSymbolic}</Eq>
          </div>
          <div className="tm-formula tm-formula--sub" aria-live="polite">
            <M>{recurrenceSubTex}</M>
          </div>
          <p className="lab-hint tm-base-line">起点：{baseLine}；约定 D<sub>0</sub> = 1。</p>
        </div>
        <div className="lab-panel tm-panel">
          <div className="lab-panel-title">通项公式</div>
          <div className="tm-formula">
            <Eq>{formulaSymbolic}</Eq>
          </div>
          <div className="tm-formula tm-formula--sub" aria-live="polite">
            <M>{formulaSubTex}</M>
          </div>
          <p className="lab-hint tm-branch-note">{branchNote}</p>
        </div>
      </div>

      <div className={`tm-verify${allOk ? ' is-ok' : ' is-bad'}`} role="status" aria-live="polite">
        <span className="tm-verify-badge">{allOk ? '✓ 核对通过' : '✗ 核对失败'}</span>
        <span className="tm-verify-item">
          递推值 <b>D<sub>{n}</sub> = {fracText(exactD[n])}</b>
        </span>
        <span className="tm-verify-item">
          公式值 <b>{fracText(formulaDn)}</b>
        </span>
        <span className="tm-verify-item">
          直接算矩阵行列式 <b>{nice(directDet, 6)}</b>
        </span>
        <span className="tm-verify-item tm-verify-note">
          {formulaAllMatch ? (
            <>
              公式对 D<sub>1</sub>…D<sub>{n}</sub> 全部成立
            </>
          ) : (
            '公式与递推不一致'
          )}
          {numericAllMatch ? '，递推数值一致' : '，递推数值不一致'}
          {directMatch ? '，直接计算一致' : '，直接计算不一致'}。
        </span>
      </div>

      <div className="tm-expand">
        <div className="lb-block-head">
          <span>为什么会有这个递推？</span>
          <span className="lab-hint">按第一行展开，两次降阶</span>
        </div>
        <p>
          按第一行展开：<M>{String.raw`D_n=(a+b)D_{n-1}+a\cdot A_{12}`}</M>，其中{' '}
          <M>{String.raw`A_{12}=-M_{12}`}</M> 带一个负号。划去第 1 行第 2 列后，剩下的矩阵第一列只有{' '}
          <M>{String.raw`b`}</M>，按这一列展开得 <M>{String.raw`M_{12}=bD_{n-2}`}</M>。于是
        </p>
        <p className="tm-expand-formula">
          <M>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`}</M>
          <span className="tm-expand-sep">，</span>
          <M>{String.raw`D_1=a+b`}</M>
          <span className="tm-expand-sep">，</span>
          <M>{String.raw`D_2=a^2+ab+b^2`}</M>
          <span className="tm-expand-sep">。</span>
        </p>
        <p>
          特别地，a = b = 1 时得到 <M>{String.raw`D_n=2D_{n-1}-D_{n-2}`}</M>，
          <M>{String.raw`D_1=2,\ D_2=3`}</M>，相邻两项之差恒为 1，所以 <M>{String.raw`D_n=n+1`}</M>；这就是「经典模型」。
          一般情形下，把递推式整理（或对 <M>{String.raw`D_n`}</M> 用数学归纳法）即可得到上方公式；a = b 与 a ≠ b
          要分开写，因为 a − b 出现在分母上。
        </p>
      </div>
    </LabFrame>
  );
}
