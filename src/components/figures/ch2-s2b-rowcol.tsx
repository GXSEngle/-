/**
 * 图 2.4 — 矩阵乘法的“行 × 列”机制。
 *
 * A = [[2,1,-1],[0,3,2]]（2×3），B = [[1,2],[3,-1],[0,4]]（3×2），
 * C = AB = [[5,-1],[9,5]]。图中高亮 A 的第 2 行与 B 的第 2 列，
 * 并展开 c22 = a21·b12 + a22·b22 + a23·b32 = 0·2 + 3·(−1) + 2·4 = 5。
 * 所有数字均由矩阵元素直接计算，未手工摆放结果。
 */

const A = [
  [2, 1, -1],
  [0, 3, 2],
];
const B = [
  [1, 2],
  [3, -1],
  [0, 4],
];
const C = [
  [5, -1],
  [9, 5],
];

const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

/** Square brackets around a matrix occupying [x, x+w] × [y, y+h]. */
function Bracket({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const t = 7;
  const left = `M ${x + t} ${y - t} L ${x - 2} ${y - t} L ${x - 2} ${y + h + t} L ${x + t} ${y + h + t}`;
  const right = `M ${x + w - t} ${y - t} L ${x + w + 2} ${y - t} L ${x + w + 2} ${y + h + t} L ${x + w - t} ${y + h + t}`;
  return (
    <g stroke="var(--ink-soft)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={left} />
      <path d={right} />
    </g>
  );
}

/** A matrix rendered as a table of entries with square brackets. */
function MatrixGrid({
  x,
  y,
  values,
  cellW = 36,
  cellH = 32,
}: {
  x: number;
  y: number;
  values: number[][];
  cellW?: number;
  cellH?: number;
}) {
  const rows = values.length;
  const cols = values[0].length;
  return (
    <g>
      {values.map((row, r) =>
        row.map((value, c) => (
          <text
            key={`${r}-${c}`}
            x={x + c * cellW + cellW / 2}
            y={y + r * cellH + cellH / 2 + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--ink)"
            style={{ ...display, fontSize: '16px' }}
          >
            {value}
          </text>
        )),
      )}
      <Bracket x={x} y={y} w={cols * cellW} h={rows * cellH} />
    </g>
  );
}

/** The product a_{i1}b_{1j} with matching colours; ends on the subscript baseline. */
function Product({ aSub, bSub }: { aSub: string; bSub: string }) {
  return (
    <>
      <tspan fill="var(--teal-deep)">a</tspan>
      <tspan dy="4" fontSize="11" fontStyle="normal" fill="var(--teal-deep)">
        {aSub}
      </tspan>
      <tspan dy="-4" fill="var(--rust-deep)">
        b
      </tspan>
      <tspan dy="4" fontSize="11" fontStyle="normal" fill="var(--rust-deep)">
        {bSub}
      </tspan>
    </>
  );
}

export function MatMulRowColumnFigure() {
  const cw = 36;
  const ch = 32;
  const ax = 78;
  const ay = 96;
  const bx = 264;
  const by = 96;
  const cx = 450;
  const cy = 96;

  return (
    <div>
      <div
        style={{ overflowX: 'auto' }}
        tabIndex={0}
        role="group"
        aria-label="图 2.4，窄屏可左右滑动查看完整图形"
      >
        <svg
          viewBox="0 0 720 340"
          role="img"
          aria-labelledby="ch2-s2b-rowcol-title ch2-s2b-rowcol-desc"
          style={{ minWidth: 640, width: '100%', height: 'auto', display: 'block' }}
        >
          <title id="ch2-s2b-rowcol-title">矩阵乘法的行乘列机制</title>
          <desc id="ch2-s2b-rowcol-desc">
            A 为 2×3 矩阵，B 为 3×2 矩阵，C=AB 为 2×2 矩阵。高亮 A 的第 2 行与 B 的第 2 列；C 的第
            (2,2) 个元素等于 A 的第 2 行与 B 的第 2 列对应元素相乘再相加：0×2 + 3×(−1) + 2×4 = 5。
          </desc>

          <text x="24" y="28" fill="var(--ink)" style={{ ...sans, fontSize: '13.5px', fontWeight: 600 }}>
            行 × 列：C 的第 (i, j) 个元素由 A 的第 i 行与 B 的第 j 列决定
          </text>

          {/* legend */}
          <rect x="24" y="43" width="14" height="10" fill="var(--teal-wash)" stroke="var(--teal)" strokeWidth="1" />
          <text x="44" y="52" fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
            A 的第 2 行
          </text>
          <rect x="130" y="43" width="14" height="10" fill="var(--rust-wash)" stroke="var(--rust)" strokeWidth="1" />
          <text x="150" y="52" fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
            B 的第 2 列
          </text>
          <rect x="236" y="43" width="14" height="10" fill="var(--sand-light)" stroke="var(--sand-deep)" strokeWidth="1" />
          <text x="256" y="52" fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
            C 的 (2, 2) 元素
          </text>

          {/* labels */}
          <text x={ax} y={84} fill="var(--ink-soft)" style={{ ...sans, fontSize: '12px', fontWeight: 550 }}>
            A（2×3）
          </text>
          <text x={bx} y={84} fill="var(--ink-soft)" style={{ ...sans, fontSize: '12px', fontWeight: 550 }}>
            B（3×2）
          </text>
          <text x={cx} y={84} fill="var(--ink-soft)" style={{ ...sans, fontSize: '12px', fontWeight: 550 }}>
            C = AB（2×2）
          </text>

          {/* A: highlight row 2 first, then draw entries on top */}
          <rect
            x={ax}
            y={ay + ch}
            width={3 * cw}
            height={ch}
            fill="var(--teal-wash)"
            stroke="var(--teal)"
            strokeWidth="1.2"
          />
          <MatrixGrid x={ax} y={ay} values={A} cellW={cw} cellH={ch} />

          {/* B: highlight column 2 first, then draw entries on top */}
          <rect
            x={bx + cw}
            y={by}
            width={cw}
            height={3 * ch}
            fill="var(--rust-wash)"
            stroke="var(--rust)"
            strokeWidth="1.2"
          />
          <MatrixGrid x={bx} y={by} values={B} cellW={cw} cellH={ch} />

          {/* C: highlight c22 first, then draw entries on top */}
          <rect
            x={cx + cw}
            y={cy + ch}
            width={cw}
            height={ch}
            fill="var(--sand-light)"
            stroke="var(--sand-deep)"
            strokeWidth="1.2"
          />
          <MatrixGrid x={cx} y={cy} values={C} cellW={cw} cellH={ch} />

          {/* operators */}
          <text x="228" y="149" textAnchor="middle" fill="var(--ink-muted)" style={{ ...sans, fontSize: '20px' }}>
            ×
          </text>
          <text x="408" y="149" textAnchor="middle" fill="var(--ink-muted)" style={{ ...sans, fontSize: '20px' }}>
            =
          </text>

          {/* small notes under the matrices */}
          <text x={ax} y={178} fill="var(--teal-deep)" style={{ ...sans, fontSize: '11.5px' }}>
            高亮：A 的第 2 行
          </text>
          <text x={bx} y={210} fill="var(--rust-deep)" style={{ ...sans, fontSize: '11.5px' }}>
            高亮：B 的第 2 列
          </text>
          <text x={cx} y={178} fill="var(--sand-deep)" style={{ ...sans, fontSize: '11.5px' }}>
            c
            <tspan dy="3" fontSize="9">
              22
            </tspan>
            <tspan dy="-3"> = 5</tspan>
          </text>

          {/* formula */}
          <text x="78" y="272" fill="var(--ink)" style={{ ...display, fontSize: '18px' }}>
            c
            <tspan dy="4" fontSize="11" fontStyle="normal">
              22
            </tspan>
            <tspan dy="-4" fontStyle="normal"> = 0·2 + 3·(−1) + 2·4</tspan>
          </text>
          {/* symbolic formula, one line above the numeric substitution */}
          <text x="78" y="242" fill="var(--ink)" style={{ ...display, fontSize: '18px' }}>
            c
            <tspan dy="4" fontSize="11" fontStyle="normal">
              22
            </tspan>
            <tspan dy="-4" fontStyle="normal"> = </tspan>
            <Product aSub="21" bSub="12" />
            <tspan dy="-4" fontStyle="normal"> + </tspan>
            <Product aSub="22" bSub="22" />
            <tspan dy="-4" fontStyle="normal"> + </tspan>
            <Product aSub="23" bSub="32" />
          </text>
          <text x="78" y="302" fill="var(--ink)" style={{ ...display, fontSize: '18px' }}>
            <tspan fontStyle="normal">= 0 − 3 + 8 = </tspan>
            <tspan fontStyle="normal" fontWeight="700" fill="var(--teal-deep)">
              5
            </tspan>
          </text>

          <text x="478" y="242" fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
            i = 2 固定，j = 2 固定；
          </text>
          <text x="478" y="266" fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
            k = 1, 2, 3 依次扫过 A 的行
          </text>
          <text x="478" y="290" fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
            与 B 的列，相同 k 的项配对。
          </text>
        </svg>
      </div>
    </div>
  );
}
