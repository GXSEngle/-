/**
 * 图 2.7–2.9 for §2.3 (inverse matrices & adjugate).
 * All arithmetic is checked in the chapter text and tests.
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

/** 图 2.7 — inverse as the operation that undoes A. */
export function InverseAsReverseFigure() {
  return (
    <svg viewBox="0 0 760 280" role="img" aria-label="逆矩阵是反向操作：先作 A，再作 A 的逆，回到原来的向量；先作 A 的逆，再作 A，也回到原处。">
      <defs>
        <marker id="inv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
        <marker id="inv-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
      </defs>

      <text x={30} y={30} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        FORWARD / BACKWARD
      </text>
      <text x={30} y={54} style={display} fontSize="20" fill="var(--ink)">
        先 A 再 A⁻¹，等于什么都没做
      </text>

      <rect x={30} y={78} width={170} height={92} rx="2" fill="rgba(255,255,255,0.42)" stroke="var(--hairline-strong)" />
      <text x={48} y={101} style={sans} fontSize="10" fill="var(--ink-muted)">
        原来的位置
      </text>
      <text x={48} y={130} style={display} fontSize="17" fill="var(--ink)">
        向量 x
      </text>
      <text x={48} y={154} style={sans} fontSize="11" fill="var(--ink-soft)">
        坐标 (x₁, x₂)ᵀ
      </text>

      <line x1={212} y1={124} x2={300} y2={124} stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#inv-arrow)" />
      <text x={256} y={112} textAnchor="middle" style={display} fontSize="15" fill="var(--teal-deep)">
        作 A
      </text>
      <text x={256} y={146} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--ink-muted)">
        Ax
      </text>

      <rect x={314} y={78} width={156} height={92} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.38)" />
      <text x={332} y={101} style={sans} fontSize="10" fill="var(--teal-deep)">
        变换后的位置
      </text>
      <text x={332} y={130} style={display} fontSize="17" fill="var(--ink)">
        Ax
      </text>
      <text x={332} y={154} style={sans} fontSize="11" fill="var(--ink-soft)">
        坐标被 A 改写
      </text>

      <path d="M 480 166 C 480 205, 258 205, 258 182" fill="none" stroke="var(--rust)" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#inv-arrow-rust)" />
      <text x={362} y={210} textAnchor="middle" style={display} fontSize="15" fill="var(--rust)">
        作 A⁻¹，回到 x
      </text>
      <text x={362} y={230} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
        若 A 可逆，A⁻¹(Ax) = x
      </text>

      <rect x={570} y={78} width={160} height={92} rx="2" fill="rgba(255,255,255,0.42)" stroke="var(--hairline-strong)" />
      <text x={588} y={101} style={sans} fontSize="10" fill="var(--ink-muted)">
        先 A⁻¹ 再 A
      </text>
      <text x={588} y={129} style={display} fontSize="16" fill="var(--ink)">
        A(A⁻¹x) = x
      </text>
      <text x={588} y={154} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        两个方向都回到原处
      </text>

      <line x1={30} y1={250} x2={730} y2={250} stroke="var(--hairline)" />
      <text x={30} y={270} style={mono} fontSize="12.5" fill="var(--ink-soft)">
        AA⁻¹ = A⁻¹A = E  ⇔  A 可逆  ⇔  |A| ≠ 0
      </text>
    </svg>
  );
}

function MiniMatrix({
  values,
  x,
  y,
  cell = 31,
  highlight,
  label,
}: {
  values: number[][];
  x: number;
  y: number;
  cell?: number;
  highlight?: [number, number];
  label?: string;
}) {
  const rows = values.length;
  const cols = values[0].length;
  const w = cols * cell;
  const h = rows * cell;
  return (
    <g>
      {label ? (
        <text x={x + w / 2} y={y - 9} textAnchor="middle" style={display} fontSize="13" fill="var(--ink-soft)">
          {label}
        </text>
      ) : null}
      <path
        d={`M ${x - 6} ${y - 4} L ${x - 12} ${y - 4} L ${x - 12} ${y + h + 4} L ${x - 6} ${y + h + 4}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      <path
        d={`M ${x + w + 6} ${y - 4} L ${x + w + 12} ${y - 4} L ${x + w + 12} ${y + h + 4} L ${x + w + 6} ${y + h + 4}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      {values.map((row, i) =>
        row.map((value, j) => {
          const isHi = highlight && highlight[0] === i && highlight[1] === j;
          return (
            <g key={`${i}-${j}`}>
              {isHi ? (
                <rect
                  x={x + j * cell - 1}
                  y={y + i * cell - 1}
                  width={cell - 2}
                  height={cell - 2}
                  fill="var(--rust-wash)"
                  stroke="var(--rust)"
                  strokeWidth="0.9"
                />
              ) : null}
              <text
                x={x + j * cell + (cell - 2) / 2}
                y={y + i * cell + (cell - 2) / 2 + 4.5}
                textAnchor="middle"
                style={mono}
                fontSize="13"
                fill={isHi ? 'var(--rust)' : 'var(--ink)'}
                fontWeight={isHi ? 600 : 400}
              >
                {value}
              </text>
            </g>
          );
        }),
      )}
    </g>
  );
}

/** 图 2.8 — from a cofactor to the adjugate; the transpose reverses (i,j). */
export function AdjugatePipelineFigure() {
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="伴随矩阵生成流程：从三阶矩阵 A 中取元素 a12，划去第 1 行第 2 列得到余子式 M12=-20，乘以 (-1) 的 3 次方得 A12=20；A12 被放到 A* 的第 2 行第 1 列。">
      <defs>
        <marker id="adj-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
        <marker id="adj-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
      </defs>
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        COFACTOR → ADJUGATE
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        先转置，再谈 A*：A* 的 (i, j) 位来自 A 的 (j, i) 位代数余子式
      </text>

      <MiniMatrix values={[[1, 2, 3], [0, 1, 4], [5, 6, 0]]} x={54} y={96} highlight={[0, 1]} label="A" />
      <text x={54} y={212} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        取 a₁₂ = 2（第 1 行、第 2 列）
      </text>

      <path d="M 170 130 L 205 130" stroke="var(--teal)" strokeWidth="1.5" markerEnd="url(#adj-arrow)" />
      <text x={188} y={120} textAnchor="middle" style={sans} fontSize="9" fill="var(--teal-deep)">
        划去第 1 行、第 2 列
      </text>

      <g>
        <rect x={218} y={86} width={138} height={110} fill="rgba(255,255,255,0.4)" stroke="var(--hairline)" />
        <text x={287} y={105} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--ink-muted)">
          余子式 M₁₂
        </text>
        <MiniMatrix values={[[0, 4], [5, 0]]} x={272} y={120} cell={28} />
        <text x={287} y={185} textAnchor="middle" style={display} fontSize="12" fill="var(--ink-soft)">
          M₁₂ = 0·0 − 4·5 = −20
        </text>
      </g>

      <path d="M 368 138 L 402 138" stroke="var(--teal)" strokeWidth="1.5" markerEnd="url(#adj-arrow)" />
      <text x={385} y={128} textAnchor="middle" style={sans} fontSize="9" fill="var(--ink-muted)">
        × (−1)¹⁺²
      </text>

      <g>
        <rect x={414} y={86} width={140} height={110} fill="var(--teal-wash)" stroke="rgba(15,95,90,0.3)" />
        <text x={484} y={105} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--teal-deep)">
          代数余子式 A₁₂
        </text>
        <text x={484} y={145} textAnchor="middle" style={mono} fontSize="17" fill="var(--ink)">
          A₁₂ = (−1)³·(−20) = 20
        </text>
        <text x={484} y={175} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-soft)">
          带符号的数，仍是一个数
        </text>
      </g>

      <path d="M 566 138 L 598 138" stroke="var(--rust)" strokeWidth="1.5" markerEnd="url(#adj-arrow-rust)" />
      <text x={582} y={128} textAnchor="middle" style={sans} fontSize="9" fill="var(--rust)">
        转置后放置
      </text>

      <MiniMatrix values={[[-24, 18, 5], [20, -15, -4], [-5, 4, 1]]} x={628} y={104} highlight={[1, 0]} label="A*" />
      <text x={628} y={220} style={sans} fontSize="10.5" fill="var(--rust)">
        A*₂₁ = A₁₂ = 20
      </text>

      <line x1={30} y1={244} x2={730} y2={244} stroke="var(--hairline)" />
      <text x={30} y={268} style={sans} fontSize="11" fill="var(--ink-soft)">
        口诀：<tspan style={display} fontSize="13" fill="var(--ink)">余子式 → 代数余子式</tspan>（乘符号）→
        <tspan style={display} fontSize="13" fill="var(--ink)">代数余子式矩阵</tspan> → <tspan style={display} fontSize="13" fill="var(--ink)">转置</tspan> → A*。
      </text>
      <text x={30} y={296} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        伴随矩阵的每个元素都是“数”，但排成矩阵后要按矩阵参与运算；A* 的 (i, j) 位是 A 的 (j, i) 位代数余子式。
      </text>
    </svg>
  );
}

/** 图 2.9 — decisions around invertibility and the role of |A|. */
export function InvertibilityMapFigure() {
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="可逆性判定图：方阵 A 若行列式不为零则可逆，逆矩阵为 A*/|A|；若行列式为零则不可逆。AA* 恒等于 |A|E。">
      <defs>
        <marker id="map-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
        <marker id="map-arrow-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
      </defs>

      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        DECISION MAP
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        一个方阵，先算 |A|，再决定能不能求逆
      </text>

      <rect x={36} y={90} width={160} height={72} rx="2" fill="rgba(255,255,255,0.45)" stroke="var(--hairline-strong)" />
      <text x={116} y={116} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
        已知 n 阶方阵
      </text>
      <text x={116} y={142} textAnchor="middle" style={display} fontSize="20" fill="var(--ink)">
        A
      </text>
      <text x={116} y={186} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
        先算一次 |A|
      </text>

      <path d="M 206 126 L 278 90" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#map-arrow)" />
      <path d="M 206 126 L 278 190" stroke="var(--rust)" strokeWidth="1.6" markerEnd="url(#map-arrow-r)" />
      <text x={240} y={92} textAnchor="middle" style={mono} fontSize="13" fill="var(--teal-deep)">
        |A| ≠ 0
      </text>
      <text x={240} y={206} textAnchor="middle" style={mono} fontSize="13" fill="var(--rust)">
        |A| = 0
      </text>

      <rect x={290} y={48} width={228} height={96} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.35)" />
      <text x={404} y={72} textAnchor="middle" style={sans} fontSize="10" fontWeight="600" letterSpacing="0.8" fill="var(--teal-deep)">
        可逆（非奇异）
      </text>
      <text x={404} y={96} textAnchor="middle" style={display} fontSize="15" fill="var(--ink)">
        A⁻¹ 存在且唯一
      </text>
      <text x={404} y={120} textAnchor="middle" style={mono} fontSize="13" fill="var(--ink)">
        A⁻¹ = A* / |A|
      </text>
      <text x={404} y={138} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--ink-muted)">
        §2.5 还会看到：等价于 r(A) = n
      </text>

      <rect x={290} y={166} width={228} height={86} rx="2" fill="var(--rust-wash)" stroke="rgba(176,81,43,0.28)" />
      <text x={404} y={190} textAnchor="middle" style={sans} fontSize="10" fontWeight="600" letterSpacing="0.8" fill="var(--rust)">
        不可逆（奇异）
      </text>
      <text x={404} y={214} textAnchor="middle" style={display} fontSize="15" fill="var(--ink)">
        A⁻¹ 不存在
      </text>
      <text x={404} y={236} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--ink-muted)">
        不能写 A⁻¹ = A*/|A|（分母为 0）
      </text>

      <rect x={558} y={83} width={168} height={128} rx="2" fill="rgba(255,255,255,0.42)" stroke="var(--hairline-strong)" />
      <text x={642} y={106} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">
        永远成立（无论是否可逆）
      </text>
      <text x={642} y={138} textAnchor="middle" style={mono} fontSize="17" fill="var(--ink)">
        AA* = A*A = |A|E
      </text>
      <text x={642} y={165} textAnchor="middle" style={sans} fontSize="10.5" fill="var(--ink-soft)">
        当 |A| = 0 时，右边是零矩阵
      </text>
      <text x={642} y={186} textAnchor="middle" style={sans} fontSize="10.5" fill="var(--ink-soft)">
        A* 可能不是零矩阵，但仍不可逆
      </text>

      <line x1={30} y1={268} x2={730} y2={268} stroke="var(--hairline)" />
      <text x={30} y={288} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        记忆顺序：<tspan style={mono} fill="var(--ink)">先看 |A| → 非零才可逆 → 用 A*/|A| 求逆 → 最后用 AA* = |A|E 验证</tspan>。
      </text>
    </svg>
  );
}
