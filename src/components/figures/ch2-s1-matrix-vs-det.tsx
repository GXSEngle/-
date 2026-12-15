/**
 * 图 2.2 — 矩阵是一张数表，行列式是一个数。
 *
 * 左侧用 2×2 矩阵 A = [[2, -1], [3, 5]] 标出行、列与元素 a_12；右侧把同一组数
 * 写成竖线形式，按对角线法则算出 D = 2×5 − (−1)×3 = 13。下方用 3×2 数表说明：
 * 矩阵可以是长方形，但只有方阵才有阶数、也才能取行列式。
 * 所有数值都按图上的算式手算核对过。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;

const CELL_W = 46;
const CELL_H = 38;

interface NumberGridProps {
  values: number[][];
  x: number;
  y: number;
  cellW?: number;
  cellH?: number;
  fontSize?: number;
  highlight?: Array<[number, number]>;
  highlightFill?: string;
  highlightStroke?: string;
}

function NumberGrid({
  values,
  x,
  y,
  cellW = CELL_W,
  cellH = CELL_H,
  fontSize = 20,
  highlight = [],
  highlightFill = 'var(--rust-wash)',
  highlightStroke = 'var(--rust)',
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
                fill={isHighlighted ? highlightFill : 'var(--paper-light)'}
                stroke={isHighlighted ? highlightStroke : 'var(--hairline)'}
                strokeWidth={isHighlighted ? 1.4 : 0.8}
              />
              <text
                x={x + j * cellW + cellW / 2}
                y={y + i * cellH + cellH / 2 + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isHighlighted ? highlightStroke : 'var(--ink)'}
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
  const top = y - 7;
  const bottom = y + h + 7;
  const mid = y + h / 2;
  return (
    <>
      <path
        d={`M ${x - 7} ${top} Q ${x - 19} ${mid} ${x - 7} ${bottom}`}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + w + 7} ${top} Q ${x + w + 19} ${mid} ${x + w + 7} ${bottom}`}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>
  );
}

function DeterminantBars({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <line x1={x - 9} y1={y - 6} x2={x - 9} y2={y + h + 6} stroke="var(--ink)" strokeWidth="1.8" />
      <line
        x1={x + w + 9}
        y1={y - 6}
        x2={x + w + 9}
        y2={y + h + 6}
        stroke="var(--ink)"
        strokeWidth="1.8"
      />
    </>
  );
}

export function MatrixVsDeterminantFigure() {
  return (
    <div
      style={{ overflowX: 'auto' }}
      tabIndex={0}
      role="group"
      aria-label="图 2.2，窄屏可左右滑动查看完整图形"
    >
      <svg
        viewBox="0 0 680 396"
        role="img"
        aria-labelledby="ch2-s1-fig-title ch2-s1-fig-desc"
        style={{ minWidth: 580, width: '100%', height: 'auto', display: 'block' }}
      >
        <title id="ch2-s1-fig-title">矩阵是一张数表，行列式是一个数</title>
        <desc id="ch2-s1-fig-desc">
          左侧是 2 行 2 列矩阵 A，元素 a_12 等于 −1，标注了第 1、2 行与第 1、2 列；右侧把同一组数写成行列式
          D，按对角线法则算得 2×5 − (−1)×3 = 13，结果是一个数。下方 3×2 数表说明：3 行 2 列也是矩阵，
          但不是方阵，没有阶数，也不能取行列式。
        </desc>

        {/* ---------------- Left: matrix ---------------- */}
        <line x1={36} y1={27} x2={52} y2={27} stroke="var(--teal)" strokeWidth="2" />
        <text x={60} y={31} fill="var(--teal-deep)" style={{ ...sans, fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.08em' }}>
          矩阵
        </text>
        <text x={36} y={56} fill="var(--ink)" style={{ ...display, fontSize: '18.5px' }}>
          一张数表，记录位置与结构
        </text>
        <text x={36} y={76} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
          有行、有列；每个数由位置 (i, j) 定位
        </text>

        {/* column labels */}
        {[0, 1].map((j) => (
          <g key={`col-${j}`}>
            <text
              x={150 + j * CELL_W + CELL_W / 2}
              y={94}
              textAnchor="middle"
              fill="var(--ink-muted)"
              style={{ ...sans, fontSize: '10.5px' }}
            >
              第 {j + 1} 列
            </text>
            <line
              x1={150 + j * CELL_W + CELL_W / 2}
              y1={98}
              x2={150 + j * CELL_W + CELL_W / 2}
              y2={102}
              stroke="var(--hairline-strong)"
              strokeWidth="0.8"
            />
          </g>
        ))}

        {/* row labels */}
        {[0, 1].map((i) => (
          <g key={`row-${i}`}>
            <text
              x={40}
              y={104 + i * CELL_H + CELL_H / 2 + 4}
              fill="var(--ink-muted)"
              style={{ ...sans, fontSize: '10.5px' }}
            >
              第 {i + 1} 行
            </text>
            <line
              x1={92}
              y1={104 + i * CELL_H + CELL_H / 2}
              x2={122}
              y2={104 + i * CELL_H + CELL_H / 2}
              stroke="var(--hairline)"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
          </g>
        ))}

        <text x={94} y={146} fill="var(--ink)" style={{ ...display, fontSize: '21px' }}>
          A =
        </text>
        <NumberGrid values={[[2, -1], [3, 5]]} x={150} y={104} highlight={[[0, 1]]} />
        <MatrixParens x={150} y={104} w={CELL_W * 2} h={CELL_H * 2} />

        {/* a_12 annotation */}
        <line x1={262} y1={123} x2={273} y2={120} stroke="var(--rust)" strokeWidth="1" />
        <text x={278} y={104} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
          元素
        </text>
        <text x={278} y={122} fill="var(--rust-deep)" style={{ ...display, fontSize: '18px' }}>
          a
        </text>
        <text x={289} y={129} fill="var(--rust-deep)" style={{ ...sans, fontSize: '9.5px', fontWeight: 600 }}>
          12
        </text>
        <text x={303} y={122} fill="var(--rust-deep)" style={{ ...sans, fontSize: '12px', fontWeight: 600 }}>
          = −1
        </text>

        <text x={36} y={212} fill="var(--ink-soft)" style={{ ...sans, fontSize: '12px' }}>
          2 行 2 列，记作 2×2 矩阵
        </text>
        <text x={36} y={232} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
          行标 i 在前、列标 j 在后：第 1 行第 2 列的元素是{' '}
          <tspan style={{ ...display, fontSize: '13px' }}>a</tspan>
          <tspan fontSize="8.5" dy="3">
            12
          </tspan>
        </text>

        {/* divider */}
        <line x1={350} y1={28} x2={350} y2={264} stroke="var(--hairline)" strokeWidth="1" />

        {/* ---------------- Right: determinant ---------------- */}
        <line x1={370} y1={27} x2={386} y2={27} stroke="var(--rust)" strokeWidth="2" />
        <text x={394} y={31} fill="var(--rust-deep)" style={{ ...sans, fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.08em' }}>
          行列式
        </text>
        <text x={370} y={56} fill="var(--ink)" style={{ ...display, fontSize: '18.5px' }}>
          一个数：只对方阵有定义
        </text>
        <text x={370} y={76} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
          按固定规则把方阵算成一个数
        </text>

        <text x={396} y={146} fill="var(--ink)" style={{ ...display, fontSize: '21px' }}>
          D =
        </text>
        <NumberGrid values={[[2, -1], [3, 5]]} x={452} y={104} highlight={[[0, 1]]} />
        <DeterminantBars x={452} y={104} w={CELL_W * 2} h={CELL_H * 2} />

        <text x={370} y={212} fill="var(--ink)" style={{ ...sans, fontSize: '13px', fontWeight: 600 }}>
          D = 2×5 − (−1)×3 = 13
        </text>
        <text x={370} y={234} fill="var(--rust-deep)" style={{ ...sans, fontSize: '11.5px', fontWeight: 600 }}>
          结果 13 是一个数，不是数表
        </text>

        {/* ---------------- Bottom strip ---------------- */}
        <line x1={36} y1={272} x2={644} y2={272} stroke="var(--hairline)" strokeWidth="1" />

        <NumberGrid
          values={[[1, 0], [2, -1], [3, 4]]}
          x={52}
          y={298}
          cellW={30}
          cellH={24}
          fontSize={14}
        />
        <MatrixParens x={52} y={298} w={30 * 2} h={24 * 3} />

        <text x={152} y={322} fill="var(--ink-soft)" style={{ ...sans, fontSize: '12.5px' }}>
          3×2 矩阵：3 行 2 列
        </text>
        <text x={152} y={344} fill="var(--rust-deep)" style={{ ...sans, fontSize: '11.5px', fontWeight: 600 }}>
          不是方阵 ⇒ 没有阶数，也不能取行列式
        </text>

        <text x={412} y={322} fill="var(--ink)" style={{ ...display, fontSize: '14px' }}>
          A 是表，|A| 是一个数；
        </text>
        <text x={412} y={346} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11.5px' }}>
          同一个方阵可以两者兼有，但不能混写。
        </text>
      </svg>
    </div>
  );
}
