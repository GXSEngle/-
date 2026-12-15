/**
 * Figure 1.4 — one term of a 4th-order determinant.
 *
 * The highlighted cells are (1,3), (2,4), (3,2), (4,1): one from every row
 * and every column. Their column indices form p = 3421 with tau(p) = 5, so
 * the term is -a13 a24 a32 a41. Coordinates are fixed constants.
 */

const COL_X = [91, 145, 199, 253];
const ROW_Y = [88, 136, 184, 232];
const SELECTED = new Set(['0,2', '1,3', '2,1', '3,0']);

/** Row index and column index, rendered as an italic a with a small subscript. */
const ENTRIES: string[][] = [
  ['11', '12', '13', '14'],
  ['21', '22', '23', '24'],
  ['31', '32', '33', '34'],
  ['41', '42', '43', '44'],
];

const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

export function TermSelectionFigure() {
  return (
    <svg
      viewBox="0 0 560 330"
      role="img"
      aria-labelledby="ch1-s2-term-title ch1-s2-term-desc"
    >
      <title id="ch1-s2-term-title">四阶行列式中一项的取法</title>
      <desc id="ch1-s2-term-desc">
        在 4 行 4 列的数表中，高亮第 1 行第 3 列、第 2 行第 4 列、第 3 行第 2 列、第 4 行第 1 列，
        每行每列各取一个元素。列指标排列为 3421，逆序数为 5，所以对应的项是负的 a13 a24 a32 a41。
      </desc>

      <text x={50} y={50} textAnchor="end" fill="var(--ink-faint)" style={{ ...sans, fontSize: '9.5px' }}>
        行 / 列
      </text>

      {/* column headers */}
      {COL_X.map((cx, c) => (
        <text
          key={`col-${c}`}
          x={cx}
          y={52}
          textAnchor="middle"
          fill="var(--ink-muted)"
          style={{ ...sans, fontSize: '10.5px' }}
        >
          {c + 1}
        </text>
      ))}

      {/* row headers */}
      {ROW_Y.map((cy, r) => (
        <text
          key={`row-${r}`}
          x={52}
          y={cy + 4}
          textAnchor="end"
          fill="var(--ink-muted)"
          style={{ ...sans, fontSize: '10.5px' }}
        >
          {r + 1}
        </text>
      ))}

      {/* cells */}
      {ENTRIES.map((row, r) =>
        row.map((subscript, c) => {
          const selected = SELECTED.has(`${r},${c}`);
          return (
            <g key={`cell-${r}-${c}`}>
              <rect
                x={COL_X[c] - 25}
                y={ROW_Y[r] - 22}
                width={50}
                height={44}
                rx={3}
                fill={selected ? 'var(--teal-soft)' : 'rgba(27, 37, 36, 0.022)'}
                stroke={selected ? 'var(--teal)' : 'var(--hairline)'}
                strokeWidth={selected ? 1.4 : 0.9}
              />
              <text
                x={COL_X[c]}
                y={ROW_Y[r] + 3}
                textAnchor="middle"
                fill={selected ? 'var(--teal-deep)' : 'var(--ink-faint)'}
                style={{ ...display, fontSize: '13px', fontWeight: selected ? 600 : 400 }}
              >
                a
                <tspan dy="3.2" fontSize="8.5" fontStyle="normal">
                  {subscript}
                </tspan>
              </text>
            </g>
          );
        }),
      )}

      {/* side reading */}
      <line x1={302} y1={62} x2={302} y2={302} stroke="var(--hairline)" strokeWidth="1" />

      <text x={320} y={82} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
        每行、每列恰好取一个元素
      </text>
      <text x={320} y={114} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
        列指标排列
      </text>
      <text x={320} y={144} fill="var(--ink)" style={{ ...display, fontSize: '22px' }}>
        p = 3421
      </text>
      <text x={320} y={182} fill="var(--ink-soft)" style={{ ...sans, fontSize: '14px' }}>
        逆序数 τ(p) = 5
      </text>
      <text x={320} y={216} fill="var(--ink-soft)" style={{ ...sans, fontSize: '14px' }}>
        符号 (−1)⁵ = −1
      </text>
      <text x={320} y={252} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
        这一项：
      </text>
      <text x={320} y={282} fill="var(--rust-deep)" style={{ ...display, fontSize: '18px' }}>
        −a
        <tspan dy="3.2" fontSize="10.5" fontStyle="normal">
          13
        </tspan>
        <tspan dy="-3.2">a</tspan>
        <tspan dy="3.2" fontSize="10.5" fontStyle="normal">
          24
        </tspan>
        <tspan dy="-3.2">a</tspan>
        <tspan dy="3.2" fontSize="10.5" fontStyle="normal">
          32
        </tspan>
        <tspan dy="-3.2">a</tspan>
        <tspan dy="3.2" fontSize="10.5" fontStyle="normal">
          41
        </tspan>
      </text>
      <text x={320} y={314} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
        4! = 24 种取法，对应 24 项
      </text>
    </svg>
  );
}
