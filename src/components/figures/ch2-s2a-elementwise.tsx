/**
 * 图 2.3 — 加法与数乘都是逐元素进行的。
 *
 * 上：A + B = C，2×2 与 2×2 对应位置相加，突出 c_22 = a_22 + b_22 = 3 + 5 = 8。
 * 中：2×2 与 2×3 不同型，A + D 没有定义；2×3 与 3×2 元素个数相同也不能相加。
 * 下：3A 把 A 的每个元素都乘 3，突出 (3A)_12 = 3 × (−1) = −3。
 * 所有数值按图上的算式逐一核对过。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;

interface NumberGridProps {
  values: number[][];
  x: number;
  y: number;
  cellW?: number;
  cellH?: number;
  fontSize?: number;
  highlight?: Array<[number, number]>;
}

function NumberGrid({
  values,
  x,
  y,
  cellW = 38,
  cellH = 32,
  fontSize = 18,
  highlight = [],
}: NumberGridProps) {
  return (
    <g>
      {values.map((row, i) =>
        row.map((value, j) => {
          const isHighlighted = highlight.some(([r, c]) => r === i && c === j);
          return (
            <g key={`${i}-${j}`}>
              <rect
                x={x + j * cellW}
                y={y + i * cellH}
                width={cellW}
                height={cellH}
                fill={isHighlighted ? 'var(--rust-wash)' : 'var(--paper-light)'}
                stroke={isHighlighted ? 'var(--rust)' : 'var(--hairline)'}
                strokeWidth={isHighlighted ? 1.4 : 0.8}
              />
              <text
                x={x + j * cellW + cellW / 2}
                y={y + i * cellH + cellH / 2 + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isHighlighted ? 'var(--rust-deep)' : 'var(--ink)'}
                style={{ ...display, fontSize: `${fontSize}px` }}
              >
                {value < 0 ? `−${Math.abs(value)}` : String(value)}
              </text>
            </g>
          );
        }),
      )}
    </g>
  );
}

function MatrixParens({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const top = y - 6;
  const bottom = y + h + 6;
  const mid = y + h / 2;
  return (
    <>
      <path
        d={`M ${x - 6} ${top} Q ${x - 17} ${mid} ${x - 6} ${bottom}`}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + w + 6} ${top} Q ${x + w + 17} ${mid} ${x + w + 6} ${bottom}`}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  );
}

export function ElementwiseOpsFigure() {
  return (
    <div
      style={{ overflowX: 'auto' }}
      tabIndex={0}
      role="group"
      aria-label="图 2.3，窄屏可左右滑动查看完整图形"
    >
      <svg
        viewBox="0 0 720 514"
        role="img"
        aria-labelledby="ch2-s2a-fig-title ch2-s2a-fig-desc"
        style={{ minWidth: 620, width: '100%', height: 'auto', display: 'block' }}
      >
        <title id="ch2-s2a-fig-title">矩阵的加法与数乘都是逐元素进行的</title>
        <desc id="ch2-s2a-fig-desc">
          上：矩阵 A 与 B 都是 2 行 2 列，对应位置相加得到 C，其中 a_22 加 b_22 等于 3 加 5 得 8。
          中：矩阵 A 是 2×2，矩阵 D 是 2×3，不同型，所以 A 加 D 没有定义；2×3 与 3×2 虽然都有 6 个元素也不能相加。
          下：k 等于 3 时，3A 的每个元素都是 A 的对应元素乘 3，其中第 1 行第 2 列是 3 乘负 1 得负 3。
        </desc>

        <defs>
          <marker
            id="ch2-s2a-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
          </marker>
        </defs>

        {/* ================= 1. addition ================= */}
        <line x1={28} y1={26} x2={46} y2={26} stroke="var(--teal)" strokeWidth="2" />
        <text x={28} y={50} fill="var(--ink)" style={{ ...display, fontSize: '17.5px' }}>
          同型相加：对应位置相加
        </text>
        <text x={28} y={68} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
          A、B 都是 2×2，结果 C 仍是 2×2
        </text>

        <text x={26} y={122} fill="var(--ink)" style={{ ...display, fontSize: '20px' }}>
          A =
        </text>
        <NumberGrid values={[[2, -1], [0, 3]]} x={64} y={86} cellW={38} cellH={32} highlight={[[1, 1]]} />
        <MatrixParens x={64} y={86} w={76} h={64} />

        <text
          x={158}
          y={122}
          textAnchor="middle"
          fill="var(--ink-soft)"
          style={{ ...sans, fontSize: '20px' }}
        >
          +
        </text>

        <text x={176} y={122} fill="var(--ink)" style={{ ...display, fontSize: '20px' }}>
          B =
        </text>
        <NumberGrid values={[[1, 4], [-2, 5]]} x={216} y={86} cellW={38} cellH={32} highlight={[[1, 1]]} />
        <MatrixParens x={216} y={86} w={76} h={64} />

        <text
          x={310}
          y={122}
          textAnchor="middle"
          fill="var(--ink-soft)"
          style={{ ...sans, fontSize: '20px' }}
        >
          =
        </text>

        <text x={328} y={122} fill="var(--ink)" style={{ ...display, fontSize: '20px' }}>
          C =
        </text>
        <NumberGrid values={[[3, 3], [-2, 8]]} x={368} y={86} cellW={38} cellH={32} highlight={[[1, 1]]} />
        <MatrixParens x={368} y={86} w={76} h={64} />

        <line
          x1={444}
          y1={140}
          x2={472}
          y2={134}
          stroke="var(--rust)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <text x={478} y={108} fill="var(--ink)" style={{ ...sans, fontSize: '12.5px', fontWeight: 600 }}>
          <tspan style={display}>c</tspan>
          <tspan fontSize="9" dy="3">
            22
          </tspan>
          <tspan dy="-3"> = </tspan>
          <tspan style={display}>a</tspan>
          <tspan fontSize="9" dy="3">
            22
          </tspan>
          <tspan dy="-3"> + </tspan>
          <tspan style={display}>b</tspan>
          <tspan fontSize="9" dy="3">
            22
          </tspan>
        </text>
        <text x={478} y={132} fill="var(--rust-deep)" style={{ ...sans, fontSize: '13px', fontWeight: 600 }}>
          = 3 + 5 = 8
        </text>

        <text x={28} y={172} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
          规则：
          <tspan style={display}>c</tspan>
          <tspan fontSize="9" dy="3">
            ij
          </tspan>
          <tspan dy="-3"> = </tspan>
          <tspan style={display}>a</tspan>
          <tspan fontSize="9" dy="3">
            ij
          </tspan>
          <tspan dy="-3"> + </tspan>
          <tspan style={display}>b</tspan>
          <tspan fontSize="9" dy="3">
            ij
          </tspan>
          <tspan dy="-3">，位置 (i, j) 一一对应</tspan>
        </text>

        <line x1={28} y1={186} x2={692} y2={186} stroke="var(--hairline)" strokeWidth="1" />

        {/* ================= 2. mismatch ================= */}
        <line x1={28} y1={202} x2={46} y2={202} stroke="var(--rust)" strokeWidth="2" />
        <text x={28} y={226} fill="var(--ink)" style={{ ...display, fontSize: '17.5px' }}>
          不同型：不能相加
        </text>
        <text x={28} y={244} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
          加法前先看型：行数与列数都要分别相同
        </text>

        <text x={26} y={288} fill="var(--ink)" style={{ ...display, fontSize: '17px' }}>
          A =
        </text>
        <NumberGrid values={[[2, -1], [0, 3]]} x={64} y={260} cellW={28} cellH={24} fontSize={14} />
        <MatrixParens x={64} y={260} w={56} h={48} />

        <text
          x={136}
          y={288}
          textAnchor="middle"
          fill="var(--ink-soft)"
          style={{ ...sans, fontSize: '17px' }}
        >
          +
        </text>

        <text x={154} y={288} fill="var(--ink)" style={{ ...display, fontSize: '17px' }}>
          D =
        </text>
        <NumberGrid
          values={[[1, 2, 3], [4, 5, 6]]}
          x={192}
          y={260}
          cellW={28}
          cellH={24}
          fontSize={14}
        />
        <MatrixParens x={192} y={260} w={84} h={48} />

        <text
          x={292}
          y={288}
          textAnchor="middle"
          fill="var(--ink-soft)"
          style={{ ...sans, fontSize: '17px' }}
        >
          =
        </text>

        <text x={312} y={286} fill="var(--rust-deep)" style={{ ...sans, fontSize: '13px', fontWeight: 700 }}>
          没有定义
        </text>
        <text x={312} y={306} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
          （不存在“和”这个矩阵）
        </text>

        <text x={92} y={326} textAnchor="middle" fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
          2×2
        </text>
        <text x={234} y={326} textAnchor="middle" fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
          2×3
        </text>

        <text x={432} y={284} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
          2×3 与 3×2 虽然都有 6 个元素，
        </text>
        <text x={432} y={304} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
          但不同型，同样不能相加。
        </text>

        <line x1={28} y1={338} x2={692} y2={338} stroke="var(--hairline)" strokeWidth="1" />

        {/* ================= 3. scalar multiplication ================= */}
        <line x1={28} y1={352} x2={46} y2={352} stroke="var(--teal)" strokeWidth="2" />
        <text x={28} y={376} fill="var(--ink)" style={{ ...display, fontSize: '17.5px' }}>
          数乘：每个元素都乘 k
        </text>
        <text x={28} y={394} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
          这里 k = 3；3A 与 A 同型
        </text>

        <text x={26} y={444} fill="var(--ink)" style={{ ...display, fontSize: '20px' }}>
          A =
        </text>
        <NumberGrid values={[[2, -1], [0, 3]]} x={64} y={408} cellW={38} cellH={32} highlight={[[0, 1]]} />
        <MatrixParens x={64} y={408} w={76} h={64} />

        <line
          x1={158}
          y1={442}
          x2={202}
          y2={442}
          stroke="var(--teal)"
          strokeWidth="1.4"
          markerEnd="url(#ch2-s2a-arrow)"
        />
        <text
          x={180}
          y={430}
          textAnchor="middle"
          fill="var(--teal-deep)"
          style={{ ...sans, fontSize: '12px', fontWeight: 700 }}
        >
          ×3
        </text>

        <text x={220} y={444} fill="var(--ink)" style={{ ...display, fontSize: '20px' }}>
          3A =
        </text>
        <NumberGrid values={[[6, -3], [0, 9]]} x={282} y={408} cellW={38} cellH={32} highlight={[[0, 1]]} />
        <MatrixParens x={282} y={408} w={76} h={64} />

        <text x={382} y={428} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
          第 1 行第 2 列：
        </text>
        <text x={382} y={450} fill="var(--rust-deep)" style={{ ...sans, fontSize: '13px', fontWeight: 600 }}>
          3 × (−1) = −3
        </text>
        <text x={382} y={472} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
          每个元素都乘 3，一个不落。
        </text>

        <text x={28} y={496} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
          规则：
          <tspan style={display}>(kA)</tspan>
          <tspan fontSize="9" dy="3">
            ij
          </tspan>
          <tspan dy="-3"> = k · </tspan>
          <tspan style={display}>a</tspan>
          <tspan fontSize="9" dy="3">
            ij
          </tspan>
          <tspan dy="-3">，每个位置都乘 k</tspan>
        </text>
      </svg>
    </div>
  );
}
