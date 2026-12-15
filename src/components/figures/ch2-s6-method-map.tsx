/**
 * 图 2.15 — decision map for chapter 2 exam-style problems.
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

function Branch({
  x,
  title,
  accent,
  items,
  width = 200,
}: {
  x: number;
  title: string;
  accent: string;
  items: string[];
  width?: number;
}) {
  return (
    <g>
      <rect x={x} y={96} width={width} height={30} rx="2" fill={accent} opacity="0.12" />
      <rect x={x} y={96} width={width} height={30} rx="2" fill="none" stroke={accent} strokeWidth="1.1" />
      <text x={x + width / 2} y={116} textAnchor="middle" style={sans} fontSize="11" fontWeight="600" fill={accent}>
        {title}
      </text>
      {items.map((item, index) => (
        <g key={item}>
          <circle cx={x + 13} cy={151 + index * 27} r="2.2" fill={accent} />
          <text x={x + 22} y={155 + index * 27} style={sans} fontSize="10.5" fill="var(--ink-soft)">
            {item}
          </text>
        </g>
      ))}
    </g>
  );
}

export function MethodMapFigure() {
  return (
    <svg viewBox="0 0 760 390" role="img" aria-label="第二章综合题方法决策图：看到求逆或矩阵方程，先判可逆再移项提公因子；看到行列式，凑乘积并套用伴随、逆、数乘公式；看到参数，先讨论可逆或秩的条件；看到求秩，化行阶梯形数非零行；看到求幂或证明，考虑秩一矩阵、二项式或配项。">
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        METHOD MAP
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        综合题先认“问什么”，再选“怎么动”
      </text>

      <rect x={244} y={62} width={272} height={28} rx="2" fill="rgba(255,255,255,0.5)" stroke="var(--hairline-strong)" />
      <text x={380} y={81} textAnchor="middle" style={mono} fontSize="12" fill="var(--ink)">
        先判：能否可逆？维数是否匹配？是否含参数？
      </text>

      <Branch
        x={26}
        title="求逆 / 解矩阵方程"
        accent="var(--teal-deep)"
        items={[
          '先看 |A| ≠ 0（或 r(A)=n）',
          '二阶：主对调、副变号、除以 |A|',
          '三阶：伴随法或 [A|E] 行变换',
          '方程：移项 → 提公因子 → 左/右乘逆',
          '结果乘回验证',
        ]}
        width={162}
      />
      <Branch
        x={198}
        title="行列式 / 伴随"
        accent="var(--rust)"
        items={[
          '|AB| = |A||B|，|kA| = kⁿ|A|',
          '|A*| = |A|ⁿ⁻¹，|A⁻¹| = |A|⁻¹',
          'AA* = A*A = |A|E',
          '凑乘积再取行列式',
          '注意 n 与因子 kⁿ',
        ]}
        width={162}
      />
      <Branch
        x={370}
        title="含参数 / 可逆性"
        accent="#8a6a2a"
        items={[
          '算 |A| 并因式分解',
          '每个因子都可能为零',
          '分情况：a=… / a≠…',
          '求逆前先确认可逆',
          '用特值代回检验',
        ]}
        width={162}
      />
      <Branch
        x={542}
        title="求秩 / 初等变换"
        accent="var(--teal-deep)"
        items={[
          '只用行变换化阶梯形',
          '数非零行；主元右移',
          '含参数：先特殊值，再一般',
          '可逆⇔r(A)=n⇔|A|≠0',
          'r(AB)≤min{r(A),r(B)}',
        ]}
        width={190}
      />

      <line x1={30} y1={286} x2={730} y2={286} stroke="var(--hairline)" />
      <text x={30} y={310} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        求幂 / 证明：
        <tspan style={mono} fill="var(--ink)"> A=αβᵀ → Aⁿ=(βᵀα)ⁿ⁻¹A</tspan>；
        <tspan style={mono} fill="var(--ink)"> A=I+N（N 幂零）→ 二项式展开</tspan>；
        <tspan style={mono} fill="var(--ink)"> AB=A+B → (A-E)(B-E)=E</tspan>。
      </text>
      <text x={30} y={336} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        证明可逆的三种入口：① 定义 <tspan style={mono}>AB=BA=E</tspan>；② 行列式 <tspan style={mono}>|A|≠0</tspan>；③ 秩 <tspan style={mono}>r(A)=n</tspan> / 初等矩阵乘积。
      </text>
      <text x={30} y={366} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        写步骤时：先写“因为 / 条件”，再写“所以 / 等式”，最后用“经验证 / 代回”收尾。步骤分往往就在条件与顺序上。
      </text>
    </svg>
  );
}
