/**
 * Figure 1.2 — inversion pairs of the permutation 3 1 4 2.
 *
 * Three arcs connect positions (i, j) with i < j and p_i > p_j; the lower row
 * counts, for each number, how many smaller numbers stand to its right. All
 * coordinates are fixed constants, so the drawing is exactly the arithmetic of
 * tau(3142) = 2 + 0 + 1 + 0 = 3.
 */

const VALUES = [3, 1, 4, 2];
const XS = [120, 210, 300, 390];
const ARCS = [
  { i: 0, j: 1, height: 46, label: '(3, 1)' },
  { i: 0, j: 3, height: 96, label: '(3, 2)' },
  { i: 2, j: 3, height: 46, label: '(4, 2)' },
];
const CONTRIBUTIONS = [2, 0, 1, 0];

const CIRCLE_Y = 150;
const RADIUS = 21;
const ARC_BASE_Y = CIRCLE_Y - RADIUS - 2;

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;

export function InversionFigure() {
  return (
    <svg
      viewBox="0 0 500 272"
      role="img"
      aria-labelledby="ch1-s1-inv-title ch1-s1-inv-desc"
    >
      <title id="ch1-s1-inv-title">排列 3 1 4 2 的逆序对</title>
      <desc id="ch1-s1-inv-desc">
        位置 1 与 2、位置 1 与 4、位置 3 与 4 之间各连一条弧线，对应逆序对 (3,1)、(3,2)、(4,2)。
        每个数右侧比它小的数依次为 2、0、1、0，合计逆序数为 3。
      </desc>

      {/* inversion arcs */}
      {ARCS.map((arc) => {
        const x1 = XS[arc.i];
        const x2 = XS[arc.j];
        const apexY = ARC_BASE_Y - arc.height;
        const controlY = 2 * apexY - ARC_BASE_Y;
        const midX = (x1 + x2) / 2;
        return (
          <g key={arc.label}>
            <path
              d={`M ${x1} ${ARC_BASE_Y} Q ${midX} ${controlY} ${x2} ${ARC_BASE_Y}`}
              fill="none"
              stroke="var(--teal)"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.85"
            />
            <text
              x={midX}
              y={apexY - 8}
              textAnchor="middle"
              fill="var(--teal-deep)"
              style={{ ...sans, fontSize: '11.5px', fontWeight: 600 }}
            >
              {arc.label}
            </text>
          </g>
        );
      })}

      {/* the four entries */}
      {VALUES.map((value, index) => (
        <g key={`${index}-${value}`}>
          <circle
            cx={XS[index]}
            cy={CIRCLE_Y}
            r={RADIUS}
            fill="var(--teal-wash)"
            stroke="var(--teal)"
            strokeWidth="1.3"
          />
          <text
            x={XS[index]}
            y={CIRCLE_Y + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--ink)"
            style={{ ...display, fontSize: '25px' }}
          >
            {value}
          </text>
          <text
            x={XS[index]}
            y={194}
            textAnchor="middle"
            fill="var(--ink-muted)"
            style={{ ...sans, fontSize: '10.5px' }}
          >
            {index + 1}
          </text>
        </g>
      ))}

      <text x={34} y={194} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
        位置
      </text>

      <line x1={34} y1={210} x2={466} y2={210} stroke="var(--hairline)" strokeWidth="1" />

      {/* per-position contributions */}
      <text x={34} y={234} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
        右侧更小个数
      </text>
      {CONTRIBUTIONS.map((count, index) => (
        <text
          key={`count-${index}`}
          x={XS[index]}
          y={234}
          textAnchor="middle"
          fill={count > 0 ? 'var(--rust-deep)' : 'var(--ink-faint)'}
          style={{ ...sans, fontSize: '13px', fontWeight: 600 }}
        >
          {count}
        </text>
      ))}
      <text
        x={466}
        y={256}
        textAnchor="end"
        fill="var(--ink-soft)"
        style={{ ...sans, fontSize: '11.5px' }}
      >
        合计 τ = 2 + 0 + 1 + 0 = 3
      </text>
    </svg>
  );
}
