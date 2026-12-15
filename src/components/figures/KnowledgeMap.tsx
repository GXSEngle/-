/**
 * Chapter 1 knowledge map. It is a genuine dependency diagram: the definition
 * feeds properties and expansion; expansion feeds Cramer's rule; synthesis
 * gathers the methods for exam-style work.
 */
export function KnowledgeMap() {
  const node = (
    x: number,
    y: number,
    no: string,
    title: string,
    sub: string,
    variant: 'default' | 'accent' | 'filled' = 'default',
  ) => (
    <g key={no} transform={`translate(${x}, ${y})`} className={`km-node km-node--${variant}`}>
      <rect width="178" height="78" rx="3" />
      <text x="14" y="23" className="km-no">
        {no}
      </text>
      <text x="14" y="46" className="km-title">
        {title}
      </text>
      <text x="14" y="65" className="km-sub">
        {sub}
      </text>
    </g>
  );

  return (
    <figure className="book-figure book-figure--plain knowledge-map" aria-labelledby="km-caption">
      <div className="book-figure-canvas">
        <svg viewBox="0 0 700 316" role="img" aria-labelledby="km-title km-desc">
          <title id="km-title">第一章知识结构图</title>
          <desc id="km-desc">
            全排列与逆序数决定行列式每一项的符号；二阶、三阶行列式引向 n
            阶行列式的定义；由定义得到行列式的性质；性质支撑按行（列）展开；展开与性质共同支撑克拉默法则；最后由综合训练把这些方法用于识别结构和计算。
          </desc>
          <defs>
            <marker id="km-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          <text x="24" y="22" className="km-caption">
            一条主线：先定义，再研究性质，用展开降阶，最后回到方程组与综合题。
          </text>

          {node(24, 44, '§1.1', '全排列与逆序数', '为每一项确定符号 (−1)^τ', 'accent')}
          {node(252, 44, '§1.2', 'n 阶行列式的定义', '二阶、三阶是入口，不是终点', 'default')}
          {node(480, 44, '§1.3', '行列式的性质', '交换、倍乘、倍加、按行拆分', 'default')}

          {node(480, 170, '§1.4', '按行（列）展开', '余子式、代数余子式、递推', 'default')}
          {node(252, 170, '§1.5', '克拉默法则', 'D ≠ 0 时的唯一解公式', 'default')}
          {node(24, 170, '§1.6', '综合与考试', '识别结构，选择最短的变换', 'filled')}

          <line x1="202" y1="83" x2="246" y2="83" className="km-edge" markerEnd="url(#km-arrow)" />
          <line x1="430" y1="83" x2="474" y2="83" className="km-edge" markerEnd="url(#km-arrow)" />
          <line x1="569" y1="126" x2="569" y2="164" className="km-edge" markerEnd="url(#km-arrow)" />
          <line x1="478" y1="209" x2="436" y2="209" className="km-edge" markerEnd="url(#km-arrow)" />
          <line x1="250" y1="209" x2="208" y2="209" className="km-edge" markerEnd="url(#km-arrow)" />

          <path d="M 66 128 C 66 140, 98 144, 130 140" className="km-note-line" />
          <text x="24" y="160" className="km-side-note">每一步都在回答：怎样把行列式算得更省？</text>

          <line x1="24" y1="272" x2="676" y2="272" className="km-rule" />
          <text x="24" y="294" className="km-next">
            通向后续章节：矩阵 → 向量空间 → 线性方程组 → 相似矩阵与二次型
          </text>
          <text x="676" y="294" textAnchor="end" className="km-next-en">
            next: matrices
          </text>
        </svg>
      </div>
      <figcaption id="km-caption" className="book-figure-caption">
        <span className="figure-label">图 1.1</span>
        <span>第一章知识结构。箭头表示“为下一件事提供工具”，不是学习顺序的硬性规定；复习时可以沿箭头反向自问：这个结论从哪里来？</span>
      </figcaption>
    </figure>
  );
}
