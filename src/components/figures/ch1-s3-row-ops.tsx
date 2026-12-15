/**
 * 图 1.6 — the geometry behind two row operations, computed from the actual rows.
 *
 * (a) Swapping two rows keeps the same parallelogram but reverses the order in
 *     which its two sides are traversed, so the signed area flips sign:
 *     |[[3,1],[1,2]]| = 5, |[[1,2],[3,1]]| = -5.
 * (b) Replacing r1 by r1 + r2 keeps the base r2 and the height, so the signed
 *     area is unchanged: |[[1,-2],[2,0]]| = |[[3,-2],[2,0]]| = 4.
 *
 * Every coordinate below is derived from the matrix entries, not placed by eye.
 */
export function RowOpGeometryFigure() {
  /* ---------------- panel (a): swap rows ---------------- */
  const scaleA = 34;
  const oxA = 45;
  const oyA = 225;
  const mapA = (x: number, y: number): [number, number] => [oxA + x * scaleA, oyA - y * scaleA];
  const u = mapA(3, 1);
  const v = mapA(1, 2);
  const uv = mapA(4, 3);
  const originA = mapA(0, 0);
  const polyA = [originA, u, uv, v].map(([x, y]) => `${x},${y}`).join(' ');

  /* ---------------- panel (b): add a multiple of another row ---------------- */
  const scaleB = 36;
  const oxB = 430;
  const oyB = 100;
  const mapB = (x: number, y: number): [number, number] => [oxB + x * scaleB, oyB - y * scaleB];
  const originB = mapB(0, 0);
  const r1 = mapB(1, -2);
  const r2 = mapB(2, 0);
  const r1r2 = mapB(3, -2);
  const r1r2r2 = mapB(5, -2);
  const polyB1 = [originB, r1, r1r2, r2].map(([x, y]) => `${x},${y}`).join(' ');
  const polyB2 = [originB, r1r2, r1r2r2, r2].map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <div>
      <div
        style={{ overflowX: 'auto' }}
        tabIndex={0}
        role="group"
        aria-label="图 1.6，窄屏可左右滑动查看完整图形"
      >
        <svg
        viewBox="0 0 700 296"
        role="img"
        aria-labelledby="s3-rowops-title s3-rowops-desc"
        style={{ minWidth: 640, width: '100%', height: 'auto', display: 'block' }}
      >
        <title id="s3-rowops-title">交换两行与倍加的行列式几何示意</title>
        <desc id="s3-rowops-desc">
          左图：行向量 u=(3,1)、v=(1,2) 张成的平行四边形；按 u 再 v 的绕行方向行列式为 5，交换两行后按 v 再 u
          的绕行方向行列式为 −5。右图：把第一行 r1=(1,−2) 换成 r1+r2=(3,−2)，底 r2=(2,0) 与高都不变，行列式仍为 4。
        </desc>
        <defs>
          <marker
            id="s3-rowops-teal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
          </marker>
          <marker
            id="s3-rowops-rust"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
          </marker>
          <marker
            id="s3-rowops-ink"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
          </marker>
        </defs>

        {/* ---------- panel (a) ---------- */}
        <text x="34" y="28" className="hero-svg-label">
          交换两行：同一平行四边形，方向相反
        </text>

        <polygon
          points={polyA}
          fill="var(--sand)"
          fillOpacity="0.3"
          stroke="var(--sand-deep)"
          strokeWidth="1.4"
        />

        {/* traversal u then v */}
        <line
          x1={originA[0]}
          y1={originA[1]}
          x2={u[0]}
          y2={u[1]}
          stroke="var(--teal)"
          strokeWidth="2"
          markerEnd="url(#s3-rowops-teal)"
        />
        <line
          x1={u[0]}
          y1={u[1]}
          x2={uv[0]}
          y2={uv[1]}
          stroke="var(--teal)"
          strokeWidth="2"
          markerEnd="url(#s3-rowops-teal)"
        />
        {/* traversal v then u */}
        <line
          x1={originA[0]}
          y1={originA[1]}
          x2={v[0]}
          y2={v[1]}
          stroke="var(--rust)"
          strokeWidth="2"
          markerEnd="url(#s3-rowops-rust)"
        />
        <line
          x1={v[0]}
          y1={v[1]}
          x2={uv[0]}
          y2={uv[1]}
          stroke="var(--rust)"
          strokeWidth="2"
          markerEnd="url(#s3-rowops-rust)"
        />

        <text x={originA[0] - 10} y={originA[1] + 14} className="hero-svg-small">
          O
        </text>
        <text
          x={u[0] + 6}
          y={u[1] + 16}
          style={{ fill: 'var(--teal-deep)', fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 600 }}
        >
          u
        </text>
        <text
          x={v[0] - 16}
          y={v[1] - 4}
          style={{ fill: 'var(--rust-deep)', fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 600 }}
        >
          v
        </text>
        <text
          x={uv[0] + 6}
          y={uv[1] - 8}
          className="hero-svg-small"
        >
          u + v
        </text>

        <text x="34" y="262" style={{ fill: 'var(--teal-deep)', fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 550 }}>
          ① 顺序 u → v：D = |u, v| = 5
        </text>
        <text x="34" y="283" style={{ fill: 'var(--rust-deep)', fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 550 }}>
          ② 顺序 v → u：D′ = |v, u| = −5
        </text>

        {/* panel divider */}
        <line x1="352" y1="26" x2="352" y2="286" stroke="var(--hairline)" strokeWidth="1" />

        {/* ---------- panel (b) ---------- */}
        <text x="386" y="28" className="hero-svg-label">
          倍加：r₁ → r₁ + r₂，底与高都不变
        </text>

        {/* sheared target parallelogram */}
        <polygon
          points={polyB2}
          fill="var(--teal)"
          fillOpacity="0.13"
          stroke="var(--teal)"
          strokeWidth="1.7"
        />
        {/* original parallelogram */}
        <polygon
          points={polyB1}
          fill="var(--sand)"
          fillOpacity="0.2"
          stroke="var(--sand-deep)"
          strokeWidth="1.3"
          strokeDasharray="5 4"
        />

        {/* height guide */}
        <line x1={r2[0]} y1={r2[1]} x2="612" y2="100" stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="610" y1="100" x2="610" y2={r1r2[1]} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 4" />
        <text x="615" y="141" className="hero-svg-small">
          h = 2
        </text>

        {/* shared base r2 */}
        <line
          x1={originB[0]}
          y1={originB[1]}
          x2={r2[0]}
          y2={r2[1]}
          stroke="var(--ink-muted)"
          strokeWidth="1.9"
          markerEnd="url(#s3-rowops-ink)"
        />
        {/* r1 */}
        <line
          x1={originB[0]}
          y1={originB[1]}
          x2={r1[0]}
          y2={r1[1]}
          stroke="var(--rust)"
          strokeWidth="1.9"
          markerEnd="url(#s3-rowops-rust)"
        />
        {/* r1 + r2 */}
        <line
          x1={originB[0]}
          y1={originB[1]}
          x2={r1r2[0]}
          y2={r1r2[1]}
          stroke="var(--teal)"
          strokeWidth="2.1"
          markerEnd="url(#s3-rowops-teal)"
        />

        <text x="458" y="91" className="hero-svg-small">
          r₂ = (2, 0)
        </text>
        <text
          x="430"
          y="148"
          textAnchor="end"
          style={{ fill: 'var(--rust-deep)', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}
        >
          r₁
        </text>
        <text
          x="500"
          y="128"
          style={{ fill: 'var(--teal-deep)', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}
        >
          r₁ + r₂
        </text>
        <text x={originB[0] - 10} y={originB[1] + 14} className="hero-svg-small">
          O
        </text>

        <text x="386" y="222" className="hero-svg-small">
          r₁ = (1, −2)，r₂ = (2, 0)：D = 4
        </text>
        <text x="386" y="242" className="hero-svg-small">
          r₁ + r₂ = (3, −2)，r₂：D′ = 4
        </text>
        <text x="386" y="265" style={{ fill: 'var(--teal-deep)', fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 550 }}>
          底 2 × 高 2 = 4：面积不变
        </text>
        </svg>
      </div>
      <p
        className="md:hidden"
        style={{
          margin: '6px 0 0',
          textAlign: 'center',
          fontSize: 11,
          letterSpacing: '0.02em',
          color: 'var(--ink-muted)',
        }}
      >
        ← 左右滑动查看两幅图 →
      </p>
    </div>
  );
}
