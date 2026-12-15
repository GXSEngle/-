/**
 * Figure 1.5 — the same term a12 a23 a31 read in row order and in column order.
 *
 * Both panels highlight the same three cells, (1,2), (2,3), (3,1). The numbered
 * badges show the order in which the factors are read:
 *   left  (row-fixed):    a12 -> a23 -> a31, columns 231, tau = 2, sign +1;
 *   right (column-fixed): a31 -> a12 -> a23, rows 312, tau = 2, sign +1.
 * The sign agrees, which is the content of the equivalence in §1.2.4.
 */

/** Row index and column index, rendered as an italic a with a small subscript. */
const ENTRIES: string[][] = [
  ['11', '12', '13'],
  ['21', '22', '23'],
  ['31', '32', '33'],
];
const ROW_Y = [102, 146, 190];
const LEFT_X = [71, 117, 163];
const RIGHT_X = [329, 375, 421];

/** cell -> reading order, for the left (row-fixed) and right (column-fixed) panels */
const ROW_FIXED_ORDER: Record<string, number> = { '0,1': 1, '1,2': 2, '2,0': 3 };
const COL_FIXED_ORDER: Record<string, number> = { '0,1': 2, '1,2': 3, '2,0': 1 };

const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

function Grid({
  xs,
  order,
  prefix,
}: {
  xs: number[];
  order: Record<string, number>;
  prefix: string;
}) {
  return (
    <g>
      {xs.map((cx, c) => (
        <text
          key={`${prefix}-col-${c}`}
          x={cx}
          y={72}
          textAnchor="middle"
          fill="var(--ink-muted)"
          style={{ ...sans, fontSize: '10px' }}
        >
          {c + 1}
        </text>
      ))}
      {ROW_Y.map((cy, r) => (
        <text
          key={`${prefix}-row-${r}`}
          x={xs[0] - 31}
          y={cy + 4}
          textAnchor="end"
          fill="var(--ink-muted)"
          style={{ ...sans, fontSize: '10px' }}
        >
          {r + 1}
        </text>
      ))}
      {ENTRIES.map((row, r) =>
        row.map((subscript, c) => {
          const cx = xs[c];
          const cy = ROW_Y[r];
          const badge = order[`${r},${c}`];
          const selected = badge !== undefined;
          return (
            <g key={`${prefix}-cell-${r}-${c}`}>
              <rect
                x={cx - 23}
                y={cy - 22}
                width={46}
                height={44}
                rx={3}
                fill={selected ? 'var(--teal-soft)' : 'rgba(27, 37, 36, 0.022)'}
                stroke={selected ? 'var(--teal)' : 'var(--hairline)'}
                strokeWidth={selected ? 1.3 : 0.9}
              />
              <text
                x={cx}
                y={cy + 3}
                textAnchor="middle"
                fill={selected ? 'var(--teal-deep)' : 'var(--ink-faint)'}
                style={{ ...display, fontSize: '12.5px', fontWeight: selected ? 600 : 400 }}
              >
                a
                <tspan dy="3" fontSize="8" fontStyle="normal">
                  {subscript}
                </tspan>
              </text>
              {selected ? (
                <g>
                  <circle cx={cx - 14} cy={cy - 13} r={6.5} fill="var(--teal)" />
                  <text
                    x={cx - 14}
                    y={cy - 13}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="var(--paper-light)"
                    style={{ ...sans, fontSize: '8.5px', fontWeight: 700 }}
                  >
                    {badge}
                  </text>
                </g>
              ) : null}
            </g>
          );
        }),
      )}
    </g>
  );
}

export function IndexFormsFigure() {
  return (
    <svg
      viewBox="0 0 520 338"
      role="img"
      aria-labelledby="ch1-s2-index-title ch1-s2-index-desc"
    >
      <title id="ch1-s2-index-title">同一个项的行固定写法与列固定写法</title>
      <desc id="ch1-s2-index-desc">
        左图按行 1、2、3 的顺序读，依次选中 a12、a23、a31，列指标排列为 231，逆序数为 2，符号为正；
        右图按列 1、2、3 的顺序读，依次选中 a31、a12、a23，行指标排列为 312，逆序数为 2，符号也为正。
        同一个项 a12a23a31 的两种指标写法符号一致。
      </desc>

      {/* left panel */}
      <text x={48} y={40} fill="var(--ink)" style={{ ...display, fontSize: '13px', fontStyle: 'normal' }}>
        行指标固定
      </text>
      <text x={124} y={40} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
        按行读
      </text>
      <line x1={48} y1={52} x2={186} y2={52} stroke="var(--teal)" strokeWidth="1.2" opacity="0.55" />
      <Grid xs={LEFT_X} order={ROW_FIXED_ORDER} prefix="row" />

      <text x={48} y={242} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
        按行读：①②③ 对应 a12 → a23 → a31
      </text>
      <text x={48} y={262} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
        列指标排列 231，τ(231) = 2
      </text>
      <text x={48} y={282} fill="var(--teal-deep)" style={{ ...sans, fontSize: '11.5px', fontWeight: 600 }}>
        符号 (−1)² = +1
      </text>

      {/* right panel */}
      <text x={306} y={40} fill="var(--ink)" style={{ ...display, fontSize: '13px', fontStyle: 'normal' }}>
        列指标固定
      </text>
      <text x={382} y={40} fill="var(--ink-muted)" style={{ ...sans, fontSize: '10.5px' }}>
        按列读
      </text>
      <line x1={306} y1={52} x2={444} y2={52} stroke="var(--teal)" strokeWidth="1.2" opacity="0.55" />
      <Grid xs={RIGHT_X} order={COL_FIXED_ORDER} prefix="col" />

      <text x={306} y={242} fill="var(--ink-soft)" style={{ ...sans, fontSize: '11.5px' }}>
        按列读：①②③ 对应 a31 → a12 → a23
      </text>
      <text x={306} y={262} fill="var(--ink-muted)" style={{ ...sans, fontSize: '11px' }}>
        行指标排列 312，τ(312) = 2
      </text>
      <text x={306} y={282} fill="var(--teal-deep)" style={{ ...sans, fontSize: '11.5px', fontWeight: 600 }}>
        符号 (−1)² = +1
      </text>

      <line x1={30} y1={298} x2={490} y2={298} stroke="var(--hairline)" strokeWidth="1" />
      <text x={260} y={320} textAnchor="middle" fill="var(--ink)" style={{ ...sans, fontSize: '11.5px' }}>
        同一个项 a12a23a31：两种指标写法，符号都是 +1
      </text>
    </svg>
  );
}
