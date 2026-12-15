/**
 * 图 2.5–2.6 for §2.2.3–2.2.4 (matrix multiplication & transpose).
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

/** 图 2.5 — the inner dimensions must match. */
export function DimensionMatchingFigure() {
  return (
    <div
      style={{ overflowX: 'auto' }}
      tabIndex={0}
      role="group"
      aria-label="图 2.5，窄屏可左右滑动查看完整图形"
    >
      <svg
        viewBox="0 0 760 270"
        role="img"
        aria-label="矩阵乘法维数匹配：A 为 m 乘 s，B 为 s 乘 n 时，AB 为 m 乘 n；若 A 为 2 乘 3、B 为 2 乘 3，中间维数 3 与 2 不相等，AB 无定义。"
        style={{ minWidth: 640, width: '100%', height: 'auto', display: 'block' }}
      >
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        DIMENSION MATCHING
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        中间维数必须相同：左矩阵的列数 = 右矩阵的行数
      </text>

      {/* matching case */}
      <g>
        <rect x={36} y={82} width={112} height={60} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.42)" />
        <text x={92} y={105} textAnchor="middle" style={sans} fontSize="10" fill="var(--teal-deep)">
          A（m × s）
        </text>
        <text x={92} y={130} textAnchor="middle" style={mono} fontSize="17" fill="var(--ink)">
          m × s
        </text>

        <text x={164} y={117} textAnchor="middle" style={display} fontSize="18" fill="var(--ink-soft)">
          ×
        </text>

        <rect x={178} y={82} width={112} height={60} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.42)" />
        <text x={234} y={105} textAnchor="middle" style={sans} fontSize="10" fill="var(--teal-deep)">
          B（s × n）
        </text>
        <text x={234} y={130} textAnchor="middle" style={mono} fontSize="17" fill="var(--ink)">
          s × n
        </text>

        <text x={306} y={117} textAnchor="middle" style={display} fontSize="18" fill="var(--ink-soft)">
          =
        </text>

        <rect x={320} y={82} width={112} height={60} rx="2" fill="rgba(255,255,255,0.45)" stroke="var(--hairline-strong)" />
        <text x={376} y={105} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
          C = AB
        </text>
        <text x={376} y={130} textAnchor="middle" style={mono} fontSize="17" fill="var(--ink)">
          m × n
        </text>

        {/* inner dimension connector */}
        <path d="M 142 152 L 142 170 L 184 170 L 184 152" fill="none" stroke="var(--teal)" strokeWidth="1.3" strokeDasharray="3 3" />
        <text x={163} y={188} textAnchor="middle" style={sans} fontSize="10.5" fill="var(--teal-deep)" fontWeight="600">
          同为 s：可以配对
        </text>

        <path d="M 70 142 L 70 205" stroke="var(--ink-faint)" strokeWidth="0.9" strokeDasharray="2 3" />
        <text x={70} y={220} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
          m 行
        </text>
        <path d="M 364 142 L 364 205" stroke="var(--ink-faint)" strokeWidth="0.9" strokeDasharray="2 3" />
        <text x={364} y={220} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
          n 列
        </text>
      </g>

      {/* mismatch case */}
      <line x1={470} y1={76} x2={470} y2={214} stroke="var(--hairline)" />
      <g>
        <rect x={498} y={82} width={92} height={56} rx="2" fill="var(--rust-wash)" stroke="rgba(176,81,43,0.4)" />
        <text x={544} y={104} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--rust)">
          A′（2 × 3）
        </text>
        <text x={544} y={126} textAnchor="middle" style={mono} fontSize="15" fill="var(--ink)">
          2 × 3
        </text>
        <text x={604} y={116} textAnchor="middle" style={display} fontSize="17" fill="var(--ink-soft)">
          ×
        </text>
        <rect x={618} y={82} width={92} height={56} rx="2" fill="var(--rust-wash)" stroke="rgba(176,81,43,0.4)" />
        <text x={664} y={104} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--rust)">
          B′（2 × 3）
        </text>
        <text x={664} y={126} textAnchor="middle" style={mono} fontSize="15" fill="var(--ink)">
          2 × 3
        </text>
        <path d="M 544 148 L 544 162 L 664 162 L 664 148" fill="none" stroke="var(--rust)" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x={604} y={180} textAnchor="middle" style={sans} fontSize="10.5" fill="var(--rust)" fontWeight="600">
          3 ≠ 2：中间维数对不上
        </text>
        <text x={604} y={200} textAnchor="middle" style={sans} fontSize="10.5" fill="var(--ink-muted)">
          A′B′ 没有定义（不是“算出来为 0”）
        </text>
      </g>

      <line x1={30} y1={240} x2={730} y2={240} stroke="var(--hairline)" />
      <text x={30} y={260} style={sans} fontSize={11} fill="var(--ink-soft)">
        形状口诀：<tspan style={mono} fill="var(--ink)">(m × s)(s × n) = m × n</tspan>；结果保留“外边的两个数”，消去“中间相同的 s”。
      </text>
      </svg>
    </div>
  );
}

function SmallMatrix({
  values,
  x,
  y,
  cell = 36,
  label,
  accent,
}: {
  values: number[][];
  x: number;
  y: number;
  cell?: number;
  label?: string;
  accent?: 'teal' | 'rust';
}) {
  const rows = values.length;
  const cols = values[0].length;
  const w = cols * cell;
  const h = rows * cell;
  const color = accent === 'rust' ? 'var(--rust)' : 'var(--teal-deep)';
  return (
    <g>
      {label ? (
        <text x={x + w / 2} y={y - 10} textAnchor="middle" style={display} fontSize="15" fill={color}>
          {label}
        </text>
      ) : null}
      <path
        d={`M ${x - 6} ${y - 5} L ${x - 12} ${y - 5} L ${x - 12} ${y + h + 5} L ${x - 6} ${y + h + 5}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      <path
        d={`M ${x + w + 6} ${y - 5} L ${x + w + 12} ${y - 5} L ${x + w + 12} ${y + h + 5} L ${x + w + 6} ${y + h + 5}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      {values.map((row, i) =>
        row.map((value, j) => (
          <text
            key={`${i}-${j}`}
            x={x + j * cell + cell / 2}
            y={y + i * cell + cell / 2 + 5}
            textAnchor="middle"
            style={mono}
            fontSize="15"
            fill="var(--ink)"
          >
            {value}
          </text>
        )),
      )}
    </g>
  );
}

/** 图 2.6 — AB and BA need not agree (and may even have different shapes). */
export function ABvsBAFigure() {
  return (
    <div
      style={{ overflowX: 'auto' }}
      tabIndex={0}
      role="group"
      aria-label="图 2.6，窄屏可左右滑动查看完整图形"
    >
      <svg
        viewBox="0 0 760 300"
        role="img"
        aria-label="矩阵乘法不交换：A 等于 1 2 3 4，B 等于 2 1 1 3 时，AB 等于 4 7 10 15，BA 等于 5 8 10 14，二者不相等。"
        style={{ minWidth: 640, width: '100%', height: 'auto', display: 'block' }}
      >
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        AB ≠ BA
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        同样的两个矩阵，换个相乘顺序，结果不同
      </text>

      <SmallMatrix values={[[1, 2], [3, 4]]} x={46} y={96} label="A" />
      <SmallMatrix values={[[2, 1], [1, 3]]} x={156} y={96} label="B" />
      <text x={242} y={135} style={display} fontSize="20" fill="var(--ink-muted)">
        →
      </text>

      <g>
        <rect x={278} y={78} width={180} height={126} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.3)" />
        <text x={368} y={99} textAnchor="middle" style={sans} fontSize="10" fontWeight="600" letterSpacing="0.8" fill="var(--teal-deep)">
          先 B，后 A：AB（2 × 2）
        </text>
        <SmallMatrix values={[[4, 7], [10, 15]]} x={322} y={122} cell={38} />
        <text x={368} y={218} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
          A 在左、B 在右
        </text>
      </g>

      <g>
        <rect x={504} y={78} width={180} height={126} rx="2" fill="var(--rust-wash)" stroke="rgba(176,81,43,0.28)" />
        <text x={594} y={99} textAnchor="middle" style={sans} fontSize="10" fontWeight="600" letterSpacing="0.8" fill="var(--rust)">
          先 A，后 B：BA（2 × 2）
        </text>
        <SmallMatrix values={[[5, 8], [10, 14]]} x={548} y={122} cell={38} accent="rust" />
        <text x={594} y={218} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
          B 在左、A 在右
        </text>
      </g>

      <text x={358} y={252} textAnchor="middle" style={sans} fontSize="11.5" fill="var(--ink-soft)">
        对应位置并不相同：<tspan style={mono} fill="var(--ink)">(AB)₁₂ = 7</tspan>，而 <tspan style={mono} fill="var(--ink)">(BA)₁₂ = 8</tspan>。
      </text>
      <line x1={30} y1={270} x2={730} y2={270} stroke="var(--hairline)" />
      <text x={30} y={288} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        特殊情况下 AB = BA 才成立（如其中一个是数量矩阵 kE，或两者都是同一矩阵的多项式）；一般情况下不能交换。
      </text>
      </svg>
    </div>
  );
}
