/**
 * Figure 1.3 — Sarrus' diagonal rule for a 3×3 determinant.
 *
 * The first two columns are copied to the right. Three solid teal lines run
 * down-right (positive terms); three dashed rust lines run up-right (negative
 * terms). The entries and the six paths are fixed, so the picture is exact.
 */

/** Row index and column index, rendered as an italic a with a small subscript. */
const ENTRIES: string[][] = [
  ['11', '12', '13', '11', '12'],
  ['21', '22', '23', '21', '22'],
  ['31', '32', '33', '31', '32'],
];
const COL_X = [86, 144, 202, 260, 318];
const ROW_Y = [91, 137, 183];

const POSITIVE_PATHS = [
  [0, 0, 2, 2], // a11 a22 a33
  [1, 0, 3, 2], // a12 a23 a31
  [2, 0, 4, 2], // a13 a21 a32
];
const NEGATIVE_PATHS = [
  [0, 2, 2, 0], // a31 a22 a13
  [1, 2, 3, 0], // a32 a23 a11
  [2, 2, 4, 0], // a33 a21 a12
];

const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

export function SarrusFigure() {
  return (
    <svg
      viewBox="0 0 420 252"
      role="img"
      aria-labelledby="ch1-s2-sarrus-title ch1-s2-sarrus-desc"
    >
      <title id="ch1-s2-sarrus-title">三阶行列式的对角线法则</title>
      <desc id="ch1-s2-sarrus-desc">
        把三阶行列式的前两列抄在右边。向右下的三条实线依次读出 a11a22a33、a12a23a31、a13a21a32，取正号；
        向右上的三条虚线分别对应负项 a13a22a31、a12a21a33、a11a23a32，取负号。
      </desc>

      {/* legend */}
      <line
        x1={18}
        y1={25}
        x2={52}
        y2={25}
        stroke="var(--teal)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <text x={59} y={29} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
        实线：向右下，取正
      </text>
      <line
        x1={252}
        y1={25}
        x2={286}
        y2={25}
        stroke="var(--rust)"
        strokeWidth="1.8"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <text x={293} y={29} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
        虚线：向右上，取负
      </text>

      {/* copy of the first two columns */}
      <line
        x1={231}
        y1={60}
        x2={231}
        y2={212}
        stroke="rgba(27, 37, 36, 0.28)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* negative (up-right) diagonals, drawn first */}
      {NEGATIVE_PATHS.map(([c1, r1, c2, r2]) => (
        <line
          key={`neg-${c1}-${r1}-${c2}-${r2}`}
          x1={COL_X[c1]}
          y1={ROW_Y[r1]}
          x2={COL_X[c2]}
          y2={ROW_Y[r2]}
          stroke="var(--rust)"
          strokeWidth="1.7"
          strokeDasharray="5 4"
          strokeLinecap="round"
          opacity="0.9"
        />
      ))}

      {/* positive (down-right) diagonals */}
      {POSITIVE_PATHS.map(([c1, r1, c2, r2]) => (
        <line
          key={`pos-${c1}-${r1}-${c2}-${r2}`}
          x1={COL_X[c1]}
          y1={ROW_Y[r1]}
          x2={COL_X[c2]}
          y2={ROW_Y[r2]}
          stroke="var(--teal)"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
      ))}

      {/* entries sit above the lines with a paper-coloured halo */}
      {ENTRIES.map((row, r) =>
        row.map((subscript, c) => (
          <text
            key={`${r}-${c}`}
            x={COL_X[c]}
            y={ROW_Y[r] + 3}
            textAnchor="middle"
            fill="var(--ink)"
            style={{
              ...display,
              fontSize: '14px',
              paintOrder: 'stroke',
              stroke: 'var(--paper-light)',
              strokeWidth: '5px',
              strokeLinejoin: 'round',
            }}
          >
            a
            <tspan dy="3.5" fontSize="9" fontStyle="normal">
              {subscript}
            </tspan>
          </text>
        )),
      )}

      <text
        x={210}
        y={236}
        textAnchor="middle"
        fill="var(--ink-muted)"
        style={{ ...sans, fontSize: '10.5px' }}
      >
        虚竖线右边是抄写的前两列
      </text>
    </svg>
  );
}
