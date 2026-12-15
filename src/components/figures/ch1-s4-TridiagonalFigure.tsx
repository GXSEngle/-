/**
 * Figure 1.9 for §1.4: the two expansions behind the tridiagonal recurrence.
 * A 5x5 instance of the general (a+b, a, b) tridiagonal determinant shows
 * which entries feed (a+b)D_{n-1} and -ab D_{n-2}. The recurrence and base
 * values are printed next to it; the general n case has the same pattern.
 */

const CELLS = [
  ['a+b', 'a', '0', '0', '0'],
  ['b', 'a+b', 'a', '0', '0'],
  ['0', 'b', 'a+b', 'a', '0'],
  ['0', '0', 'b', 'a+b', 'a'],
  ['0', '0', '0', 'b', 'a+b'],
];

export function TridiagonalFigure() {
  const x0 = 24;
  const y0 = 64;
  const cw = 33;
  const ch = 32;
  const colX = (j: number) => x0 + j * cw;
  const rowY = (i: number) => y0 + i * ch;

  return (
    <svg viewBox="0 0 580 288" role="img" aria-labelledby="td-title td-desc">
      <title id="td-title">三对角行列式的两次展开</title>
      <desc id="td-desc">
        以 5 阶为例，三对角行列式的主对角为 a+b，上副对角为 a，下副对角为 b。按第 1 行展开时，
        a11 等于 a+b，它的余子式是 D(n-1)；a12 等于 a，它的代数余子式是负的 M12，而 M12 按第 1
        列展开等于 b 乘 D(n-2)。所以 D(n) 等于 (a+b)D(n-1) 减 abD(n-2)。初始值 D1=a+b，D2=a²+ab+b²；
        当 a=b=1 时就是 D(n)=n+1。
      </desc>

      {/* title and pattern note */}
      <text x={x0} y="24" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        Dₙ（以 5 阶示意）
      </text>
      <text x={x0} y="44" fill="var(--ink-muted)" fontFamily="var(--font-sans)" fontSize="10.5">
        主对角 a+b；上副对角 a；下副对角 b
      </text>

      {/* row 1 highlight */}
      <rect x={x0} y={rowY(0)} width={cw * 5} height={ch} fill="var(--teal-wash)" />
      {/* a12 and b are the two rust cells whose product is ab */}
      <rect x={colX(1)} y={rowY(0)} width={cw} height={ch} fill="var(--rust-wash)" stroke="var(--rust)" strokeWidth="1.3" />
      <rect x={colX(0)} y={rowY(1)} width={cw} height={ch} fill="var(--rust-wash)" stroke="var(--rust)" strokeWidth="1.3" />
      {/* a11 is the teal cell behind (a+b)D_{n-1} */}
      <rect x={colX(0)} y={rowY(0)} width={cw} height={ch} fill="var(--teal-wash)" stroke="var(--teal)" strokeWidth="1.3" />

      {/* grid */}
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <line
          key={`td-v-${k}`}
          x1={colX(k)}
          y1={y0}
          x2={colX(k)}
          y2={y0 + ch * 5}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <line
          key={`td-h-${k}`}
          x1={x0}
          y1={rowY(k)}
          x2={x0 + cw * 5}
          y2={rowY(k)}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      {/* determinant bars */}
      <line x1={x0 - 6} y1={y0 - 4} x2={x0 - 6} y2={y0 + ch * 5 + 4} stroke="var(--ink)" strokeWidth="1.6" />
      <line
        x1={x0 + cw * 5 + 6}
        y1={y0 - 4}
        x2={x0 + cw * 5 + 6}
        y2={y0 + ch * 5 + 4}
        stroke="var(--ink)"
        strokeWidth="1.6"
      />

      {/* entries */}
      {CELLS.map((row, i) =>
        row.map((label, j) => {
          const rust = (i === 0 && j === 1) || (i === 1 && j === 0);
          const teal = i === 0 && j === 0;
          return (
            <text
              key={`td-cell-${i}-${j}`}
              x={colX(j) + cw / 2}
              y={rowY(i) + ch / 2 + 4.5}
              textAnchor="middle"
              fill={rust ? 'var(--rust-deep)' : teal ? 'var(--teal-deep)' : label === '0' ? 'var(--ink-faint)' : 'var(--ink)'}
              fontFamily="var(--font-sans)"
              fontSize="12"
              fontWeight={rust || teal ? 700 : 450}
            >
              {label}
            </text>
          );
        }),
      )}

      {/* legend under the matrix */}
      <rect x={x0} y="242" width="9" height="9" fill="var(--teal-wash)" stroke="var(--teal)" strokeWidth="1" />
      <text x={x0 + 14} y="251" fill="var(--ink-soft)" fontFamily="var(--font-sans)" fontSize="11">
        a₁₁ = a+b → (a+b)Dₙ₋₁
      </text>
      <rect x={x0} y="260" width="9" height="9" fill="var(--rust-wash)" stroke="var(--rust)" strokeWidth="1" />
      <text x={x0 + 14} y="269" fill="var(--ink-soft)" fontFamily="var(--font-sans)" fontSize="11">
        a₁₂ 与 M₁₂ 中的 b → −abDₙ₋₂
      </text>

      {/* right panel: the expansion chain */}
      <text x="220" y="28" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        两次展开：按第 1 行 → 再按第 1 列
      </text>
      <text x="220" y="70" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="14.5">
        Dₙ = a₁₁A₁₁ + a₁₂A₁₂
      </text>
      <text x="220" y="100" fill="var(--ink-soft)" fontFamily="var(--font-sans)" fontSize="14.5">
        = (a+b)·Dₙ₋₁ + a·(−M₁₂)
      </text>
      <text x="220" y="130" fill="var(--ink-soft)" fontFamily="var(--font-sans)" fontSize="14.5">
        = (a+b)·Dₙ₋₁ − a·(b·Dₙ₋₂)
      </text>
      <text x="220" y="164" fill="var(--teal-deep)" fontFamily="var(--font-sans)" fontSize="16" fontWeight="700">
        = (a+b)Dₙ₋₁ − abDₙ₋₂
      </text>

      <line x1="220" y1="184" x2="556" y2="184" stroke="var(--hairline)" strokeWidth="1" />

      <text x="220" y="206" fill="var(--ink-muted)" fontFamily="var(--font-sans)" fontSize="11.5">
        M₁₂ 按第 1 列展开：第 1 列只有 b，剩下 Dₙ₋₂
      </text>
      <text x="220" y="230" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13">
        D₁ = a+b，D₂ = a² + ab + b²
      </text>
      <text x="220" y="254" fill="var(--ink-muted)" fontFamily="var(--font-sans)" fontSize="11.5">
        a = b = 1（标准模型）：Dₙ = n + 1
      </text>
    </svg>
  );
}
