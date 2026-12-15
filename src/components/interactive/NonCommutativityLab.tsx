import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowLeftRight, Check, RotateCcw, X } from 'lucide-react';
import { fmt, isZeroMatrix, matrixEqual, multiplyMatrices } from '@/lib/math';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import './labs-2a.css';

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

function cloneMatrix(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row]);
}

function matrixMatches(a: number[][], b: number[][]): boolean {
  return (
    a.length === b.length &&
    a.every(
      (row, i) => row.length === b[i].length && row.every((value, j) => Math.abs(value - b[i][j]) < 1e-9),
    )
  );
}

interface CommPreset {
  id: string;
  name: string;
  a: number[][];
  b: number[][];
  note: string;
}

const PRESETS: CommPreset[] = [
  {
    id: 'neq',
    name: 'AB ≠ BA',
    a: [
      [1, 2],
      [3, 4],
    ],
    b: [
      [0, 1],
      [1, 0],
    ],
    note: '默认例子：AB 与 BA 不相等，乘法顺序不能随便交换。按“交换 A ↔ B”只会把两个乘积的位置互换，不会改变“是否相等”。',
  },
  {
    id: 'identity',
    name: 'B = E',
    a: [
      [1, 2],
      [3, 4],
    ],
    b: [
      [1, 0],
      [0, 1],
    ],
    note: 'B = E：单位矩阵与任何同阶方阵都可交换，AE = EA = A。',
  },
  {
    id: 'scalar',
    name: 'B = 2E',
    a: [
      [2, -1],
      [3, 1],
    ],
    b: [
      [2, 0],
      [0, 2],
    ],
    note: 'B = 2E：数量矩阵与任何同阶方阵都可交换，A(2E) = (2E)A = 2A。',
  },
  {
    id: 'diagonal',
    name: '同为对角阵',
    a: [
      [2, 0],
      [0, -1],
    ],
    b: [
      [3, 0],
      [0, 5],
    ],
    note: 'A、B 同为对角矩阵：对角元对应相乘，顺序不影响结果。',
  },
  {
    id: 'poly',
    name: 'B = A²',
    a: [
      [1, 2],
      [0, 1],
    ],
    b: [
      [1, 4],
      [0, 1],
    ],
    note: 'B = A²：A 与自己的多项式可交换，A·A² = A²·A = A³。',
  },
  {
    id: 'zeroProduct',
    name: 'AB = O',
    a: [
      [1, 2],
      [2, 4],
    ],
    b: [
      [2, -4],
      [-1, 2],
    ],
    note: 'AB = O，但 A、B 都不是零矩阵 —— 它们是零因子；而且这里 BA ≠ O，正好说明 AB 与 BA 可以完全不同。',
  },
];

const DEFAULT_PRESET = PRESETS[0];
const DEFAULT_A = DEFAULT_PRESET.a;
const DEFAULT_B = DEFAULT_PRESET.b;

interface ProductCardProps {
  name: string;
  title: string;
  matrix: number[][];
  other: number[][];
  equal: boolean;
  showDiffs: boolean;
}

/** One of the two products, with differing entries marked in rust. */
function ProductCard({ name, title, matrix, other, equal, showDiffs }: ProductCardProps) {
  return (
    <div className="lab2a-comm-card">
      <div className="lab2a-comm-card-title">
        <strong>{name}</strong>
        <span>{title}</span>
      </div>
      <div
        className="lab2a-grid"
        style={{ '--lab2a-cols': 2 } as CSSProperties}
        role="group"
        aria-label={`乘积 ${name}${equal ? '，与另一个乘积相等' : showDiffs ? '，不相等的位置已标出' : ''}`}
      >
        {matrix.map((row, i) =>
          row.map((value, j) => {
            const differs =
              showDiffs && !equal && Math.abs(value - other[i][j]) > 1e-9;
            return (
              <span
                key={`${i}-${j}`}
                className={`lab2a-cell${differs ? ' is-diff' : ''}`}
                title={differs ? `${name} 的第 ${i + 1} 行第 ${j + 1} 列与另一个乘积不同` : undefined}
              >
                {num(value)}
              </span>
            );
          }),
        )}
      </div>
    </div>
  );
}

/**
 * Experiment 2.4 — compare AB and BA, swap the factors, and inspect the
 * special cases in which two matrices do commute. Everything is recomputed
 * from math.ts; the diff list is derived from the actual products.
 */
export function NonCommutativityLab() {
  const [a, setA] = useState<number[][]>(() => cloneMatrix(DEFAULT_A));
  const [b, setB] = useState<number[][]>(() => cloneMatrix(DEFAULT_B));
  const [status, setStatus] = useState(DEFAULT_PRESET.note);
  const [editorEpoch, setEditorEpoch] = useState(0);
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef<number | null>(null);

  const clearFlash = () => {
    if (flashTimer.current !== null) {
      window.clearTimeout(flashTimer.current);
      flashTimer.current = null;
    }
    setFlash(false);
  };

  useEffect(
    () => () => {
      if (flashTimer.current !== null) {
        window.clearTimeout(flashTimer.current);
        flashTimer.current = null;
      }
    },
    [],
  );

  const ab = multiplyMatrices(a, b);
  const ba = multiplyMatrices(b, a);
  const equal = matrixEqual(ab, ba);

  const diffs: Array<{ i: number; j: number; ab: number; ba: number }> = [];
  for (let i = 0; i < ab.length; i += 1) {
    for (let j = 0; j < ab[0].length; j += 1) {
      if (Math.abs(ab[i][j] - ba[i][j]) > 1e-9) {
        diffs.push({ i, j, ab: ab[i][j], ba: ba[i][j] });
      }
    }
  }

  const activePreset =
    PRESETS.find((preset) => matrixMatches(preset.a, a) && matrixMatches(preset.b, b)) ?? null;

  const aIsZero = isZeroMatrix(a);
  const bIsZero = isZeroMatrix(b);
  const abIsZero = isZeroMatrix(ab);
  const baIsZero = isZeroMatrix(ba);
  const zeroFactor = !aIsZero && !bIsZero && (abIsZero || baIsZero);

  /* ---------- handlers ---------- */

  const applyPreset = (preset: CommPreset) => {
    clearFlash();
    setA(cloneMatrix(preset.a));
    setB(cloneMatrix(preset.b));
    setEditorEpoch((value) => value + 1);
    setStatus(preset.note);
  };

  const triggerFlash = () => {
    setFlash(true);
    if (flashTimer.current !== null) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => {
      setFlash(false);
      flashTimer.current = null;
    }, 1000);
  };

  const swapMatrices = () => {
    setA(cloneMatrix(b));
    setB(cloneMatrix(a));
    setEditorEpoch((value) => value + 1);
    setStatus(
      '已交换 A 与 B：两个矩阵互换后，新的 AB 就是原来的 BA，新的 BA 就是原来的 AB。两个乘积的位置对调了，但“是否相等”不会因此改变。',
    );
    triggerFlash();
  };

  const reset = () => {
    clearFlash();
    setA(cloneMatrix(DEFAULT_A));
    setB(cloneMatrix(DEFAULT_B));
    setEditorEpoch((value) => value + 1);
    setStatus(DEFAULT_PRESET.note);
  };

  const handleEditA = (next: number[][]) => {
    if (next.length !== 2 || next.some((row) => row.length !== 2)) return;
    setA(next.map((row) => [...row]));
    setStatus('已修改元素：AB 与 BA 已实时重新计算，请对照上方结果与差异位置。');
  };

  const handleEditB = (next: number[][]) => {
    if (next.length !== 2 || next.some((row) => row.length !== 2)) return;
    setB(next.map((row) => [...row]));
    setStatus('已修改元素：AB 与 BA 已实时重新计算，请对照上方结果与差异位置。');
  };

  return (
    <LabFrame
      experiment="2.4"
      title="AB 与 BA：交换顺序会发生什么？"
      subtitle="两个 2×2 方阵相乘，AB 与 BA 都有定义 —— 但它们未必相等。改一改元素、按一按交换，找出可交换的特殊情形。"
      observation={
        <>
          <p>
            ① 在默认预设下，找出 AB 与 BA 不相等的两个位置；按“交换 A ↔ B”，观察 AB 与 BA 如何互换 —— 是否相等会改变吗？
          </p>
          <p>
            ② 换用“B = 2E”或“B = A²”预设，验证 AB = BA；再想一想：为什么这两种情形一定可交换？
          </p>
          <p>
            ③ 换用“AB = O”预设：A、B 都不是零矩阵，但 AB = O。AB = O 能推出 A = O 或 B = O 吗？再自己改一改元素，找一组 AB = BA 的例子。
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
        <div className="lab2a-toolgroup lab2a-toolgroup--end lab2a-comm-actions">
          <button
            type="button"
            className="lab-btn lab-btn--primary lab2a-comm-swap"
            onClick={swapMatrices}
            aria-label="交换 A 与 B"
          >
            <ArrowLeftRight size={14} aria-hidden="true" /> 交换 A ↔ B
          </button>
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab2a-comm-layout">
        <div className="lab-panel lab2a-comm-edit">
          <div className="lab-panel-title">编辑 A、B（2×2 方阵，可编辑）</div>
          <div className="lab2a-edit-pair">
            <div className="lab2a-edit-box">
              <span className="lab2a-edit-name">A =</span>
              <div className="lab2a-editor">
                <MatrixEditor
                  key={`editor-a-${editorEpoch}`}
                  value={a}
                  onChange={handleEditA}
                  ariaLabel="矩阵 A"
                />
              </div>
            </div>
            <div className="lab2a-edit-box">
              <span className="lab2a-edit-name">B =</span>
              <div className="lab2a-editor">
                <MatrixEditor
                  key={`editor-b-${editorEpoch}`}
                  value={b}
                  onChange={handleEditB}
                  ariaLabel="矩阵 B"
                />
              </div>
            </div>
          </div>
          <p className="lab-hint lab2a-hint">
            元素可填整数、小数或分数（如 <code>1/2</code>）。A、B 同为 2 阶方阵，所以 AB 与 BA 都有定义；若换成不同阶或非方阵，乘积可能没有定义。
          </p>
          <p className="lab-hint lab2a-hint">
            AB 表示 A 在左、B 在右（用 B 先作用、再用 A 作用）；BA 正好相反。按“交换 A ↔ B”可以直观看到两个乘积的位置对调。
          </p>
        </div>

        <div className="lab-panel lab2a-comm-result">
          <div className="lab-panel-title">并排比较 AB 与 BA</div>
          <div className={`lab2a-comm-pair${equal ? ' is-equal' : ''}${flash ? ' is-flash' : ''}`}>
            <ProductCard
              name="AB"
              title="A 在左，B 在右"
              matrix={ab}
              other={ba}
              equal={equal}
              showDiffs={!equal}
            />
            <ProductCard
              name="BA"
              title="B 在左，A 在右"
              matrix={ba}
              other={ab}
              equal={equal}
              showDiffs={!equal}
            />
          </div>

          <div className={`lab2a-equality${equal ? ' is-equal' : ''}`} role="status" aria-live="polite">
            <span className="lab2a-equality-icon" aria-hidden="true">
              {equal ? <Check size={13} /> : <X size={13} />}
            </span>
            <span className="lab2a-equality-title">{equal ? 'AB = BA' : 'AB ≠ BA'}</span>
            <span className="lab2a-equality-text">
              {equal
                ? `两个乘积的 ${ab.length * ab[0].length} 个位置全部相等 → A 与 B 可交换（乘法顺序可以交换）。`
                : `两个乘积有 ${diffs.length} 个位置不相等 → A 与 B 不可交换。锈橙色格子标出的是不相等的位置。`}
            </span>
            {!equal && diffs.length > 0 ? (
              <ul className="lab2a-diff-list" aria-label="不相等的位置">
                {diffs.map((diff) => (
                  <li key={`diff-${diff.i}-${diff.j}`}>
                    第 {diff.i + 1} 行第 {diff.j + 1} 列：AB = {num(diff.ab)}，BA = {num(diff.ba)}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {zeroFactor ? (
            <div className="lab-note lab2a-note--warm lab2a-zero-note" role="status">
              <strong>零因子：</strong>
              {abIsZero && baIsZero ? 'AB = BA = O' : abIsZero ? 'AB = O' : 'BA = O'}，但 A、B 都不是零矩阵。矩阵乘法没有消去律：由 AB = O 不能推出 A = O 或 B = O。
            </div>
          ) : null}

          <div className="lab-note lab2a-comm-status" aria-label="当前操作说明">
            {status}
          </div>
        </div>

        <div className="lab-panel lab2a-why">
          <div className="lab-panel-title">什么时候 AB = BA？——常见充分条件（不是必要条件）</div>
        <ul className="lab2a-why-list">
          <li>
            <strong>其中一个是单位矩阵 E：</strong>AE = EA = A。
          </li>
          <li>
            <strong>其中一个是数量矩阵 kE：</strong>A(kE) = (kE)A = kA；特别地，B = 2E 时 AB = BA = 2A。
          </li>
          <li>
            <strong>A、B 都是同阶对角矩阵：</strong>对角元对应相乘，顺序不影响结果；更一般地，二者都是同一个矩阵的多项式时也可交换。
          </li>
          <li>
            <strong>B 是 A 的多项式：</strong>如 B = A²、B = A + 2E。因为 A 与自己的幂、数乘、和都可交换，所以 A 与 B 可交换。
          </li>
          <li>
            <strong>其中一个是零矩阵 O：</strong>AO = OA = O。当然，A = B 时也显然可交换。
          </li>
        </ul>
          <p className="lab-hint lab2a-why-foot">
            这些只是“可交换”的常见充分条件，不是必要条件。反过来，一般情形下 AB ≠ BA，所以不能随意交换顺序；即使用 AB = O（零因子）也不能推出 A = O 或 B = O。注意：本实验里交换 A 与 B 只会把 AB、BA 两个乘积对调，不会改变它们是否相等。
          </p>
        </div>
      </div>
    </LabFrame>
  );
}
