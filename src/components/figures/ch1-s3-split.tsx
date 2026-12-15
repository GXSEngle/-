/**
 * 图 1.7 — why splitting one row adds areas.
 *
 * Keep the first row w = (3, 0) fixed and let the second row be u = (2, 1),
 * v = (1, 2), u + v = (3, 3). With the base w on the x-axis, the signed area
 * of the parallelogram spanned by w and x is 3 * (height of x). The heights
 * 1, 2, 3 add, so the areas 3, 6, 9 add: 3 + 6 = 9.
 */
export function SplitGeometryFigure() {
  const scale = 34;
  const map = (ox: number, oy: number) => (x: number, y: number): [number, number] => [
    ox + x * scale,
    oy - y * scale,
  ];

  const p1 = map(32, 200);
  const p2 = map(242, 200);
  const p3 = map(452, 200);

  const w1 = p1(3, 0);
  const u = p1(2, 1);
  const wu = p1(5, 1);

  const w2 = p2(3, 0);
  const v = p2(1, 2);
  const wv = p2(4, 2);

  const w3 = p3(3, 0);
  const uv = p3(3, 3);
  const wuv = p3(6, 3);
  const u3 = p3(2, 1);
  const v3 = p3(1, 2);

  const poly = (pts: Array<[number, number]>) => pts.map(([x, y]) => `${x},${y}`).join(' ');
  const origin1 = p1(0, 0);
  const origin2 = p2(0, 0);
  const origin3 = p3(0, 0);

  return (
    <div>
      <div
        style={{ overflowX: 'auto' }}
        tabIndex={0}
        role="group"
        aria-label="图 1.7，窄屏可左右滑动查看完整图形"
      >
        <svg
        viewBox="0 0 660 286"
        role="img"
        aria-labelledby="s3-split-title s3-split-desc"
        style={{ minWidth: 600, width: '100%', height: 'auto', display: 'block' }}
      >
        <title id="s3-split-title">按行拆分的面积示意</title>
        <desc id="s3-split-desc">
          固定底 w=(3,0)，另一条边分别取 u=(2,1)、v=(1,2)、u+v=(3,3)。三个平行四边形同底，高依次为 1、2、3，
          面积依次为 3、6、9，满足 3+6=9，对应 det(w,u+v)=det(w,u)+det(w,v)。
        </desc>
        <defs>
          <marker
            id="s3-split-teal"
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
            id="s3-split-rust"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
          </marker>
        </defs>

        {/* -------- panel 1: base w, side u -------- */}
        <text x="32" y="34" className="hero-svg-label">
          ① 底 w=(3,0)，另一边 u
        </text>
        <polygon
          points={poly([origin1, w1, wu, u])}
          fill="var(--teal)"
          fillOpacity="0.11"
          stroke="var(--teal)"
          strokeWidth="1.6"
        />
        <line x1={origin1[0]} y1={origin1[1]} x2={w1[0]} y2={w1[1]} stroke="var(--teal)" strokeWidth="1.9" markerEnd="url(#s3-split-teal)" />
        <line x1={origin1[0]} y1={origin1[1]} x2={u[0]} y2={u[1]} stroke="var(--rust)" strokeWidth="1.9" markerEnd="url(#s3-split-rust)" />
        <line x1={u[0]} y1={u[1]} x2={u[0]} y2={u[1] + 34} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 4" />
        <text x={u[0] + 7} y={u[1] + 22} className="hero-svg-small">
          h = 1
        </text>
        <text x={u[0] + 35} y={u[1] - 8} style={{ fill: 'var(--rust-deep)', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}>
          u
        </text>
        <text x={(origin1[0] + w1[0]) / 2 - 4} y="217" className="hero-svg-small">
          w
        </text>
        <text x="32" y="242" className="hero-svg-label">
          面积 = 3 × 1 = 3
        </text>

        {/* -------- panel 2: base w, side v -------- */}
        <text x="242" y="34" className="hero-svg-label">
          ② 底 w=(3,0)，另一边 v
        </text>
        <polygon
          points={poly([origin2, w2, wv, v])}
          fill="var(--teal)"
          fillOpacity="0.11"
          stroke="var(--teal)"
          strokeWidth="1.6"
        />
        <line x1={origin2[0]} y1={origin2[1]} x2={w2[0]} y2={w2[1]} stroke="var(--teal)" strokeWidth="1.9" markerEnd="url(#s3-split-teal)" />
        <line x1={origin2[0]} y1={origin2[1]} x2={v[0]} y2={v[1]} stroke="var(--rust)" strokeWidth="1.9" markerEnd="url(#s3-split-rust)" />
        <line x1={v[0]} y1={v[1]} x2={v[0]} y2={v[1] + 68} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 4" />
        <text x={v[0] + 7} y={v[1] + 34} className="hero-svg-small">
          h = 2
        </text>
        <text x={v[0] - 16} y={v[1] + 4} style={{ fill: 'var(--rust-deep)', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}>
          v
        </text>
        <text x={(origin2[0] + w2[0]) / 2 - 4} y="217" className="hero-svg-small">
          w
        </text>
        <text x="242" y="242" className="hero-svg-label">
          面积 = 3 × 2 = 6
        </text>

        {/* -------- panel 3: base w, side u + v -------- */}
        <text x="452" y="34" className="hero-svg-label">
          ③ 底 w=(3,0)，另一边 u + v
        </text>
        <polygon
          points={poly([origin3, w3, wuv, uv])}
          fill="var(--teal)"
          fillOpacity="0.11"
          stroke="var(--teal)"
          strokeWidth="1.6"
        />
        <line x1={origin3[0]} y1={origin3[1]} x2={w3[0]} y2={w3[1]} stroke="var(--teal)" strokeWidth="1.9" markerEnd="url(#s3-split-teal)" />
        {/* dashed u, v and solid u + v */}
        <line x1={origin3[0]} y1={origin3[1]} x2={u3[0]} y2={u3[1]} stroke="var(--rust)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.75" markerEnd="url(#s3-split-rust)" />
        <line x1={origin3[0]} y1={origin3[1]} x2={v3[0]} y2={v3[1]} stroke="var(--rust)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.75" markerEnd="url(#s3-split-rust)" />
        <line x1={origin3[0]} y1={origin3[1]} x2={uv[0]} y2={uv[1]} stroke="var(--rust)" strokeWidth="2.2" markerEnd="url(#s3-split-rust)" />
        <line x1={uv[0]} y1={uv[1]} x2={uv[0]} y2={uv[1] + 102} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 4" />
        <text x={uv[0] + 7} y={uv[1] + 54} className="hero-svg-small">
          h = 3
        </text>
        <text x={u3[0] + 4} y={u3[1] + 19} className="hero-svg-small">
          u
        </text>
        <text x={v3[0] - 15} y={v3[1] + 5} className="hero-svg-small">
          v
        </text>
        <text x={uv[0] + 8} y={uv[1] - 9} style={{ fill: 'var(--rust-deep)', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}>
          u + v
        </text>
        <text x={(origin3[0] + w3[0]) / 2 - 4} y="217" className="hero-svg-small">
          w
        </text>
        <text x="452" y="242" className="hero-svg-label">
          面积 = 3 × 3 = 9
        </text>

        {/* bottom summary */}
        <text x="32" y="271" style={{ fill: 'var(--teal-deep)', fontFamily: 'var(--font-display)', fontSize: 17.5, fontStyle: 'italic' }}>
          3 + 6 = 9：底同为 w，高 1 + 2 = 3，面积相加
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
        ← 左右滑动查看三幅图 →
      </p>
    </div>
  );
}
