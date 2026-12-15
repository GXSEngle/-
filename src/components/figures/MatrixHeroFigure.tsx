/**
 * Hero figure for chapter 2. The same A = [[2,1],[1,2]] as in the chapter-1
 * hero sends e1 to (2,1) and e2 to (1,2); the two columns of A are exactly
 * those images. All coordinates are computed from the matrix.
 */
import { M } from '@/components/ui/Tex';

export function MatrixHeroFigure() {
  const scale = 58;
  const ox = 92;
  const oy = 300;
  const map = (x: number, y: number): [number, number] => [ox + x * scale, oy - y * scale];
  const [uX, uY] = map(2, 1);
  const [vX, vY] = map(1, 2);
  const [sumX, sumY] = map(3, 3);
  const unit = [map(0, 0), map(1, 0), map(1, 1), map(0, 1)];
  const para = [map(0, 0), map(2, 1), map(3, 3), map(1, 2)];
  const gridX = [-1, 0, 1, 2, 3, 4];
  const gridY = [0, 1, 2, 3, 4];
  const poly = (points: Array<[number, number]>) => points.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <figure className="hero-figure hero-figure--ch2" aria-labelledby="hero2-figure-caption">
      <div className="hero-figure-canvas">
        <svg viewBox="0 0 520 390" role="img" aria-labelledby="hero2-figure-title hero2-figure-desc">
          <title id="hero2-figure-title">矩阵的两列就是两个基向量的像</title>
          <desc id="hero2-figure-desc">
            矩阵 A 第一行 2、1，第二行 1、2。它的第一列 (2,1) 是 e1 的像，第二列 (1,2) 是 e2 的像；单位正方形被映成面积为 3 的平行四边形。
            向量 (1,2) 的像是两列的组合：1 倍第一列加 2 倍第二列，等于 (4,5)。
          </desc>
          <defs>
            <marker id="hero2-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
            </marker>
            <marker id="hero2-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
            </marker>
            <marker id="hero2-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          <text x="22" y="26" className="hero-svg-small" letterSpacing="1.4" fill="var(--rust)">
            A = 2 × 2 变换
          </text>

          {/* grid */}
          {gridX.map((x) => (
            <line key={`gx-${x}`} x1={map(x, 0)[0]} y1={map(0, 0)[1]} x2={map(x, 4)[0]} y2={map(0, 4)[1]} className="hero-grid" />
          ))}
          {gridY.map((y) => (
            <line key={`gy-${y}`} x1={map(0, y)[0]} y1={map(0, y)[1]} x2={map(4, y)[0]} y2={map(4, y)[1]} className="hero-grid" />
          ))}
          <line x1={map(-1, 0)[0]} y1={map(0, 0)[1]} x2={map(4, 0)[0]} y2={map(0, 0)[1]} className="hero-axis" />
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={map(0, 0)[0]} y2={map(0, 4)[1]} className="hero-axis" />

          {/* unit square and image */}
          <polygon points={poly(unit)} fill="var(--rust-wash)" stroke="var(--rust)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.8" />
          <polygon points={poly(para)} fill="rgba(15,95,90,0.14)" stroke="var(--teal)" strokeWidth="1.7" />
          {[unit[1], unit[2], unit[3]].map(([x, y], i) => (
            <circle key={`u-${i}`} cx={x} cy={y} r="2.4" fill="var(--rust)" />
          ))}
          {[para[1], para[2], para[3]].map(([x, y], i) => (
            <circle key={`p-${i}`} cx={x} cy={y} r="2.8" fill="var(--teal)" />
          ))}

          {/* images of basis vectors */}
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={uX} y2={uY} stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#hero2-arrow-teal)" />
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={vX} y2={vY} stroke="var(--rust)" strokeWidth="2.2" markerEnd="url(#hero2-arrow-rust)" />
          <line x1={map(1, 0)[0]} y1={map(1, 0)[1]} x2={map(3, 2)[0]} y2={map(3, 2)[1]} stroke="var(--ink-faint)" strokeWidth="0.9" strokeDasharray="3 4" />
          <line x1={map(0, 1)[0]} y1={map(0, 1)[1]} x2={map(2, 3)[0]} y2={map(2, 3)[1]} stroke="var(--ink-faint)" strokeWidth="0.9" strokeDasharray="3 4" />

          <text x={uX + 8} y={uY + 5} className="hero-svg-label" fill="var(--teal-deep)">
            A e₁ = (2,1)ᵀ
          </text>
          <text x={vX - 6} y={vY - 10} textAnchor="end" className="hero-svg-label" fill="var(--rust)">
            A e₂ = (1,2)ᵀ
          </text>
          <text x={map(0.15, 0.42)[0]} y={map(0.15, 0.42)[1]} className="hero-svg-small" fill="var(--rust)">
            单位正方形
          </text>
          <text x={sumX - 78} y={sumY + 22} className="hero-svg-small" fill="var(--teal-deep)">
            面积 = 3
          </text>

          {/* right-hand reading of the matrix */}
          <g transform="translate(332, 58)">
            <text x="0" y="0" className="hero-svg-small" letterSpacing="1.2" fill="var(--ink-muted)">
              矩阵的两列
            </text>
            <text x="0" y="34" className="hero-svg-area" fill="var(--ink)">
              A =
            </text>
            <g transform="translate(46, 6)">
              <path d="M 4 0 L -4 0 L -4 68 L 4 68" fill="none" stroke="var(--ink-soft)" strokeWidth="1.4" />
              <path d="M 66 0 L 74 0 L 74 68 L 66 68" fill="none" stroke="var(--ink-soft)" strokeWidth="1.4" />
              <rect x="1" y="1" width="27" height="66" fill="var(--teal-wash)" />
              <rect x="37" y="1" width="27" height="66" fill="var(--rust-wash)" />
              <text x="16" y="26" textAnchor="middle" className="hero-svg-matrix" fill="var(--teal-deep)">2</text>
              <text x="52" y="26" textAnchor="middle" className="hero-svg-matrix" fill="var(--rust)">1</text>
              <text x="16" y="57" textAnchor="middle" className="hero-svg-matrix" fill="var(--teal-deep)">1</text>
              <text x="52" y="57" textAnchor="middle" className="hero-svg-matrix" fill="var(--rust)">2</text>
            </g>

            <text x="0" y="104" className="hero-svg-small" fill="var(--teal-deep)">
              第 1 列 = e₁ 的像 = (2,1)ᵀ
            </text>
            <text x="0" y="124" className="hero-svg-small" fill="var(--rust)">
              第 2 列 = e₂ 的像 = (1,2)ᵀ
            </text>

            <line x1="0" y1="146" x2="150" y2="146" stroke="var(--hairline)" />
            <text x="0" y="166" className="hero-svg-small" fill="var(--ink-muted)">
              乘向量 (1,2)ᵀ：
            </text>
            <text x="0" y="188" className="hero-svg-label" fill="var(--ink)">
              A(1,2)ᵀ = 1·(2,1)ᵀ
            </text>
            <text x="0" y="210" className="hero-svg-label" fill="var(--teal-deep)">
              + 2·(1,2)ᵀ = (4,5)ᵀ
            </text>
            <text x="0" y="240" className="hero-svg-small" fill="var(--ink-muted)">
              矩阵乘法 = 列的组合
            </text>
          </g>
        </svg>
      </div>
      <figcaption id="hero2-figure-caption" className="hero-figure-caption">
        <span className="figure-label">图 2.0</span>
        <span>
          同一对基向量在 <M>{String.raw`A=\begin{pmatrix}2&1\\1&2\end{pmatrix}`}</M> 下的像，正好是 <M>A</M> 的两列：
          <M>{String.raw`A\boldsymbol{e}_1=(2,1)^{\mathrm T}`}</M> 与 <M>{String.raw`A\boldsymbol{e}_2=(1,2)^{\mathrm T}`}</M>。矩阵不只是“一张数表”，
          它是“把每个方向送到哪里”的说明书；而 <M>{String.raw`A\boldsymbol{x}`}</M> 就是这些列的组合。
        </span>
      </figcaption>
    </figure>
  );
}
