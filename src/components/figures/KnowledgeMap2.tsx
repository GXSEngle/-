/**
 * Chapter 2 knowledge map. It shows the dependency chain:
 * concept -> operations -> inverse/adjugate -> rank/elementary operations ->
 * synthesis, with block matrices as a "tool branch" feeding the synthesis.
 */
export function KnowledgeMap2() {
  const node = (
    x: number,
    y: number,
    no: string,
    title: string,
    sub: string,
    variant: 'default' | 'accent' | 'filled' = 'default',
  ) => (
    <g key={no} transform={`translate(${x}, ${y})`} className={`km-node km-node--${variant}`}>
      <rect width="150" height="78" rx="3" />
      <text x="12" y="22" className="km-no">
        {no}
      </text>
      <text x="12" y="44" className="km-title">
        {title}
      </text>
      <text x="12" y="63" className="km-sub">
        {sub}
      </text>
    </g>
  );

  return (
    <figure className="book-figure book-figure--plain knowledge-map" aria-labelledby="km2-caption">
      <div className="book-figure-canvas">
        <svg viewBox="0 0 700 330" role="img" aria-labelledby="km2-title km2-desc">
          <title id="km2-title">第二章知识结构图</title>
          <desc id="km2-desc">
            矩阵的概念引出矩阵的运算；运算引出逆矩阵与伴随矩阵；逆矩阵与行列式共同支撑矩阵的秩与初等变换；分块矩阵是运算的块版本，作为工具分支；最后由综合例题把这些方法用于考试题。
          </desc>
          <defs>
            <marker id="km2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          <text x="24" y="22" className="km-caption">
            一条主线：概念 → 运算 → 逆与伴随 → 秩与初等变换 → 综合；分块是“拆小算大”的工具分支。
          </text>

          {node(24, 44, '§2.1', '矩阵的概念', '数表、阶、类型、相等', 'accent')}
          {node(194, 44, '§2.2', '矩阵的运算', '加减、数乘、乘法、转置', 'default')}
          {node(364, 44, '§2.3', '逆矩阵与伴随', 'AA* = |A|E，矩阵方程', 'default')}
          {node(534, 44, '§2.4', '分块矩阵', '块乘法、块对角、块三角', 'default')}

          {node(194, 178, '§2.5', '秩与初等变换', '子式、阶梯形、初等矩阵', 'default')}
          {node(364, 178, '§2.6', '综合与考试', '识别结构，写全步骤', 'filled')}

          <line x1="174" y1="83" x2="188" y2="83" className="km-edge" markerEnd="url(#km2-arrow)" />
          <line x1="344" y1="83" x2="358" y2="83" className="km-edge" markerEnd="url(#km2-arrow)" />

          <path d="M 452 122 C 430 154, 352 160, 310 174" fill="none" className="km-edge" markerEnd="url(#km2-arrow)" />
          <text x="342" y="152" className="km-side-note">行列式与可逆性</text>

          <path d="M 608 122 C 574 152, 508 160, 480 174" fill="none" className="km-edge" markerEnd="url(#km2-arrow)" />
          <text x="540" y="152" className="km-side-note">块工具</text>

          <line x1="344" y1="217" x2="358" y2="217" className="km-edge" markerEnd="url(#km2-arrow)" />

          <path d="M 270 122 C 268 140, 270 150, 270 164" className="km-note-line" />
          <text x="24" y="156" className="km-side-note">每一步都在回答：怎样把“顺序、条件、步骤”写对？</text>

          <line x1="24" y1="286" x2="676" y2="286" className="km-rule" />
          <text x="24" y="310" className="km-next">
            通向后续章节：向量空间（行秩 = 列秩）→ 线性方程组 → 相似矩阵与二次型
          </text>
          <text x="676" y="310" textAnchor="end" className="km-next-en">
            next: vector spaces
          </text>
        </svg>
      </div>
      <figcaption id="km2-caption" className="book-figure-caption">
        <span className="figure-label">图 2.1</span>
        <span>
          第二章知识结构。§2.4 分块矩阵是 §2.2 运算的“块版本”，它与 §2.5 的秩、初等变换一起服务于 §2.6 的综合；箭头表示“为下一件事提供工具”，不是学习顺序的硬性规定。
        </span>
      </figcaption>
    </figure>
  );
}
