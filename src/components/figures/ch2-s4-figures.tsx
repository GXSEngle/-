/**
 * 图 2.10–2.11 for §2.4 (block matrices).
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

/** 图 2.10 — partition and block-size matching. */
export function BlockPartitionFigure() {
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="分块矩阵的尺寸匹配：A 按行分成 m1、m2，按列分成 s1、s2；B 按行分成 s1、s2，按列分成 n1、n2；则 AB 的块 Cij 等于 Ai1B1j 加 Ai2B2j。">
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        BLOCK MULTIPLICATION
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        把“行乘列”提升到块：先配块行、块列，再做块乘法
      </text>

      {/* A matrix */}
      <g>
        <rect x={48} y={94} width={196} height={128} rx="2" fill="rgba(255,255,255,0.4)" stroke="var(--ink-soft)" strokeWidth="1.3" />
        <line x1={48} y1={158} x2={244} y2={158} stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={150} y1={94} x2={150} y2={222} stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x={99} y={132} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">A₁₁</text>
        <text x={197} y={132} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">A₁₂</text>
        <text x={99} y={196} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">A₂₁</text>
        <text x={197} y={196} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">A₂₂</text>
        <text x={146} y={80} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">A（m × s）</text>
        <text x={66} y={240} style={sans} fontSize="9.5" fill="var(--ink-muted)">行分：m₁ + m₂</text>
        <text x={48} y={260} style={sans} fontSize="9.5" fill="var(--ink-muted)">列分：s₁ + s₂</text>
      </g>

      <text x={270} y={160} style={display} fontSize="22" fill="var(--ink-soft)">×</text>

      {/* B matrix */}
      <g>
        <rect x={306} y={94} width={196} height={128} rx="2" fill="rgba(255,255,255,0.4)" stroke="var(--ink-soft)" strokeWidth="1.3" />
        <line x1={306} y1={158} x2={502} y2={158} stroke="var(--rust)" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={408} y1={94} x2={408} y2={222} stroke="var(--rust)" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x={357} y={132} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">B₁₁</text>
        <text x={455} y={132} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">B₁₂</text>
        <text x={357} y={196} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">B₂₁</text>
        <text x={455} y={196} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">B₂₂</text>
        <text x={404} y={80} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">B（s × n）</text>
        <text x={324} y={240} style={sans} fontSize="9.5" fill="var(--ink-muted)">行分：s₁ + s₂（与 A 的列分一致）</text>
        <text x={306} y={260} style={sans} fontSize="9.5" fill="var(--ink-muted)">列分：n₁ + n₂</text>
      </g>

      <text x={530} y={160} style={display} fontSize="22" fill="var(--ink-soft)">=</text>

      {/* C matrix */}
      <g>
        <rect x={566} y={94} width={160} height={128} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.4)" strokeWidth="1.3" />
        <line x1={566} y1={158} x2={726} y2={158} stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={646} y1={94} x2={646} y2={222} stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x={606} y={132} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">C₁₁</text>
        <text x={686} y={132} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">C₁₂</text>
        <text x={606} y={196} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">C₂₁</text>
        <text x={686} y={196} textAnchor="middle" style={display} fontSize="18" fill="var(--ink)">C₂₂</text>
        <text x={646} y={80} textAnchor="middle" style={sans} fontSize="10" fill="var(--ink-muted)">C = AB（m × n）</text>
        <text x={566} y={240} style={sans} fontSize="9.5" fill="var(--ink-muted)">行分：m₁ + m₂；列分：n₁ + n₂</text>
      </g>

      <line x1={30} y1={272} x2={730} y2={272} stroke="var(--hairline)" />
      <text x={30} y={291} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        每个块：<tspan style={mono} fill="var(--ink)">Cᵢⱼ = Aᵢ₁B₁ⱼ + Aᵢ₂B₂ⱼ</tspan>；要求 <tspan style={mono}>A</tspan> 的列分块与 <tspan style={mono}>B</tspan> 的行分块一致，且内层各块能相乘。
      </text>
    </svg>
  );
}

/** 图 2.11 — block triangular multiplication example. */
export function BlockTriangularFigure() {
  return (
    <svg viewBox="0 0 760 285" role="img" aria-label="分块三角矩阵乘法：A 等于单位块 I 与 P 组成的分块上三角矩阵，B 等于 I、0、Q、I 组成的分块矩阵，则 AB 的左上块为 I 加 PQ，右上块为 P，左下块为 Q，右下块为 I。">
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        BLOCK ARITHMETIC
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        分块之后，只要尺寸匹配，运算规则与普通矩阵完全一样
      </text>

      <text x={30} y={88} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        设 P、Q 均为 2 阶方阵，I 为 2 阶单位矩阵：
      </text>

      <g>
        <rect x={40} y={114} width={140} height={86} rx="2" fill="var(--teal-wash)" stroke="rgba(15,95,90,0.32)" />
        <line x1={40} y1={157} x2={180} y2={157} stroke="var(--teal)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={110} y1={114} x2={110} y2={200} stroke="var(--teal)" strokeWidth="1" strokeDasharray="3 3" />
        <text x={75} y={141} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">I</text>
        <text x={145} y={141} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">P</text>
        <text x={75} y={184} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">0</text>
        <text x={145} y={184} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">I</text>
        <text x={110} y={224} textAnchor="middle" style={display} fontSize="14" fill="var(--teal-deep)">A</text>
      </g>

      <text x={200} y={162} style={display} fontSize="18" fill="var(--ink-soft)">×</text>

      <g>
        <rect x={222} y={114} width={140} height={86} rx="2" fill="var(--rust-wash)" stroke="rgba(176,81,43,0.28)" />
        <line x1={222} y1={157} x2={362} y2={157} stroke="var(--rust)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={292} y1={114} x2={292} y2={200} stroke="var(--rust)" strokeWidth="1" strokeDasharray="3 3" />
        <text x={257} y={141} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">I</text>
        <text x={327} y={141} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">0</text>
        <text x={257} y={184} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">Q</text>
        <text x={327} y={184} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">I</text>
        <text x={292} y={224} textAnchor="middle" style={display} fontSize="14" fill="var(--rust)">B</text>
      </g>

      <text x={382} y={162} style={display} fontSize="18" fill="var(--ink-soft)">=</text>

      <g>
        <rect x={404} y={114} width={164} height={86} rx="2" fill="rgba(255,255,255,0.5)" stroke="var(--hairline-strong)" />
        <line x1={404} y1={157} x2={568} y2={157} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={486} y1={114} x2={486} y2={200} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 3" />
        <text x={445} y={141} textAnchor="middle" style={mono} fontSize="13" fill="var(--ink)">I + PQ</text>
        <text x={527} y={141} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">P</text>
        <text x={445} y={184} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">Q</text>
        <text x={527} y={184} textAnchor="middle" style={mono} fontSize="14" fill="var(--ink)">I</text>
        <text x={486} y={224} textAnchor="middle" style={display} fontSize="14" fill="var(--ink-soft)">AB（2 × 2 块）</text>
      </g>

      <g>
        <text x={606} y={112} style={sans} fontSize="10.5" fill="var(--ink-muted)">按块乘：</text>
        <text x={606} y={134} style={mono} fontSize="11.5" fill="var(--ink)">(AB)₁₁ = I·I + P·Q</text>
        <text x={606} y={156} style={mono} fontSize="11.5" fill="var(--ink)">(AB)₁₂ = I·0 + P·I</text>
        <text x={606} y={178} style={mono} fontSize="11.5" fill="var(--ink)">(AB)₂₁ = 0·I + I·Q</text>
        <text x={606} y={200} style={mono} fontSize="11.5" fill="var(--ink)">(AB)₂₂ = 0·0 + I·I</text>
      </g>

      <line x1={30} y1={254} x2={730} y2={254} stroke="var(--hairline)" />
      <text x={30} y={274} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        注意顺序：<tspan style={mono} fill="var(--ink)">C₁₂ = I·0 + P·I = P</tspan>；若写成 <tspan style={mono}>0·I + I·P</tspan> 就漏掉了 <tspan style={mono}>P</tspan> 的位置。
      </text>
    </svg>
  );
}
