/**
 * Hero figure for chapter 1: the unit square is sent by A = [[2,1],[1,2]]
 * to a parallelogram of area 3. All coordinates are computed from the matrix,
 * not drawn by eye.
 */
import { M } from '@/components/ui/Tex';

export function DetHeroFigure() {
  const scale = 68;
  const ox = 100;
  const oy = 312;
  const map = (x: number, y: number): [number, number] => [ox + x * scale, oy - y * scale];
  const [uX, uY] = map(2, 1);
  const [vX, vY] = map(1, 2);
  const [sumX, sumY] = map(3, 3);
  const unit = [map(0, 0), map(1, 0), map(1, 1), map(0, 1)];
  const para = [map(0, 0), map(2, 1), map(3, 3), map(1, 2)];
  const gridX = [-1, 0, 1, 2, 3, 4];
  const gridY = [0, 1, 2, 3, 4];

  return (
    <figure className="hero-figure" aria-labelledby="hero-figure-caption">
      <div className="hero-figure-canvas">
        <svg viewBox="0 0 520 390" role="img" aria-labelledby="hero-figure-title hero-figure-desc">
          <title id="hero-figure-title">单位正方形在线性变换下的像</title>
          <desc id="hero-figure-desc">
            矩阵 A 等于第一行 2、1，第二行 1、2。它把边长为 1 的单位正方形映成面积为 3
            的平行四边形，行列式为正，方向保持不变。
          </desc>
          <defs>
            <marker id="hero-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
            </marker>
            <marker id="hero-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
            </marker>
            <marker id="hero-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          {/* coordinate grid */}
          <g className="hero-grid">
            {gridX.map((x) => {
              const [px] = map(x, 0);
              return <line key={`gx-${x}`} x1={px} y1={map(0, 4)[1]} x2={px} y2={map(0, 0)[1]} />;
            })}
            {gridY.map((y) => {
              const [, py] = map(0, y);
              return <line key={`gy-${y}`} x1={map(-1, 0)[0]} y1={py} x2={map(4, 0)[0]} y2={py} />;
            })}
            <line className="hero-axis" x1={map(-1, 0)[0]} y1={oy} x2={map(4, 0)[0] + 8} y2={oy} />
            <line className="hero-axis" x1={ox} y1={map(0, 4)[1]} x2={ox} y2={oy + 8} />
          </g>

          {/* unit square */}
          <polygon
            points={unit.map(([x, y]) => `${x},${y}`).join(' ')}
            fill="var(--sand)"
            fillOpacity="0.34"
            stroke="var(--sand-deep)"
            strokeWidth="1.3"
          />
          <text x={unit[0][0] - 6} y={unit[0][1] - 44} className="hero-svg-small">
            面积 1
          </text>

          {/* image parallelogram */}
          <polygon
            points={para.map(([x, y]) => `${x},${y}`).join(' ')}
            fill="var(--teal)"
            fillOpacity="0.14"
            stroke="var(--teal)"
            strokeWidth="1.8"
          />

          {/* basis vectors and their images */}
          <line x1={ox} y1={oy} x2={map(1, 0)[0]} y2={map(1, 0)[1]} stroke="var(--ink-muted)" strokeWidth="1.2" markerEnd="url(#hero-arrow-ink)" opacity="0.75" />
          <line x1={ox} y1={oy} x2={map(0, 1)[0]} y2={map(0, 1)[1]} stroke="var(--ink-muted)" strokeWidth="1.2" markerEnd="url(#hero-arrow-ink)" opacity="0.75" />
          <text x={map(1, 0)[0] + 8} y={map(1, 0)[1] + 22} className="hero-svg-small">e₁</text>
          <text x={map(0, 1)[0] - 24} y={map(0, 1)[1] + 4} className="hero-svg-small">e₂</text>

          <line x1={ox} y1={oy} x2={uX} y2={uY} stroke="var(--teal)" strokeWidth="2" markerEnd="url(#hero-arrow-teal)" />
          <line x1={ox} y1={oy} x2={vX} y2={vY} stroke="var(--rust)" strokeWidth="2" markerEnd="url(#hero-arrow-rust)" />
          <text x={uX + 8} y={uY + 18} className="hero-svg-label hero-svg-label--teal">Ae₁ = (2, 1)</text>
          <text x={vX - 106} y={vY - 10} className="hero-svg-label hero-svg-label--rust">Ae₂ = (1, 2)</text>

          {/* area annotation */}
          <circle cx="202" cy="210" r="3" fill="var(--teal)" />
          <text x="232" y="148" className="hero-svg-area">面积 = 3</text>
          <text x="234" y="168" className="hero-svg-small">= |det A|</text>

          {/* transform arrow / matrix summary */}
          <g transform="translate(394, 46)">
            <text x="0" y="0" className="hero-svg-small">变换 T(x) = Ax</text>
            <text x="0" y="28" className="hero-svg-area">det A = 3</text>
            <text x="0" y="54" className="hero-svg-small">面积放大 3 倍</text>
            <text x="0" y="74" className="hero-svg-small">方向保持不变</text>
          </g>
        </svg>
      </div>
      <figcaption id="hero-figure-caption" className="hero-figure-caption">
        <span className="figure-label">图 1.0</span>
        <span>
          矩阵 <M>{String.raw`A=\begin{pmatrix}2&1\\1&2\end{pmatrix}`}</M> 把单位正方形（沙色）映成平行四边形（青色）。
          面积从 1 变成 3，恰好是 <M>{String.raw`\det A=2\cdot 2-1\cdot 1=3`}</M>；正号表示方向没有翻转。
        </span>
      </figcaption>
    </figure>
  );
}
