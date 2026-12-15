import { Figure } from '@/components/textbook/Blocks';

/**
 * 图 1.10 — Cramer 法则的几何示意。
 * Three 2×2 systems: unique intersection (D ≠ 0), parallel (D = 0, D1 ≠ 0),
 * coincident (D = 0, D1 = D2 = 0). All line data are verified by hand:
 *   (a) 2x+y=4, x−y=−1  →  (1,2),  D=−3, D1=−3, D2=−6
 *   (b) x+2y=2, x+2y=4  →  parallel, D=0, D1=−4
 *   (c) x+2y=2, 2x+4y=4 →  same line, D=0, D1=D2=0
 */

const INK = '#1b2524';
const INK_SOFT = '#34403e';
const INK_MUTED = '#66706b';
const INK_FAINT = '#8b928d';
const TEAL = '#0f5f5a';
const RUST = '#b0512b';
const GRID = 'rgba(27, 37, 36, 0.08)';
const AXIS = 'rgba(27, 37, 36, 0.52)';

const ORIGIN_Y = 212;
const SCALE = 36;
const PANEL_X = [10, 245, 480];

const ox = (px: number) => px + 30;
const sx = (px: number, value: number) => ox(px) + value * SCALE;
const sy = (value: number) => ORIGIN_Y - value * SCALE;

function Axes({ px }: { px: number }) {
  return (
    <g>
      {[1, 2, 3].map((v) => (
        <g key={v}>
          <line x1={sx(px, v)} y1={sy(0)} x2={sx(px, v)} y2={sy(4)} stroke={GRID} strokeWidth={1} />
          <line x1={sx(px, 0)} y1={sy(v)} x2={sx(px, 4)} y2={sy(v)} stroke={GRID} strokeWidth={1} />
          <text x={sx(px, v)} y={ORIGIN_Y + 10} textAnchor="middle" fontSize={8.5} fill={INK_FAINT}>
            {v}
          </text>
          <text x={ox(px) - 5} y={sy(v) + 3} textAnchor="end" fontSize={8.5} fill={INK_FAINT}>
            {v}
          </text>
        </g>
      ))}
      <line
        x1={px + 20}
        y1={ORIGIN_Y}
        x2={px + 186}
        y2={ORIGIN_Y}
        stroke={AXIS}
        strokeWidth={1.1}
        markerEnd="url(#s5-axis-arrow)"
      />
      <line
        x1={ox(px)}
        y1={ORIGIN_Y + 10}
        x2={ox(px)}
        y2={54}
        stroke={AXIS}
        strokeWidth={1.1}
        markerEnd="url(#s5-axis-arrow)"
      />
      <text x={px + 191} y={ORIGIN_Y + 3.5} fontSize={10} fill={INK_MUTED} fontStyle="italic">
        x
      </text>
      <text x={ox(px) + 6} y={58} fontSize={10} fill={INK_MUTED} fontStyle="italic">
        y
      </text>
      <text x={ox(px) - 5} y={ORIGIN_Y + 10} textAnchor="end" fontSize={9} fill={INK_FAINT}>
        O
      </text>
    </g>
  );
}

function PanelTitle({ px, title, sub }: { px: number; title: string; sub: string }) {
  return (
    <g>
      <text x={px + 4} y={17} fontSize={13} fill={INK} style={{ fontFamily: 'var(--font-display)' }}>
        {title}
      </text>
      <text x={px + 4} y={33} fontSize={10.5} fill={INK_MUTED}>
        {sub}
      </text>
    </g>
  );
}

function LineLabel({
  x,
  y,
  text,
  color,
  anchor = 'start',
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={10.5}
      fontWeight={600}
      fill={color}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {text}
    </text>
  );
}

export function CramerGeometryFigure() {
  const a = PANEL_X[0];
  const b = PANEL_X[1];
  const c = PANEL_X[2];

  return (
    <Figure
      label="图 1.10"
      caption={
        <>
          二阶方程组的三种位置关系（图中两个方程都表示直线，即每行系数不全为 0）：
          <strong>D ≠ 0</strong> 时两直线相交于唯一一点；
          <strong>D = 0</strong> 时可能平行（无解）也可能重合（无穷多解），不能只凭 D = 0 下结论。
          若出现 0 = 非零 或 0 = 0 的退化方程，需回到方程本身判断。
          图（c）中两条直线重合，用青色实线与锈色虚线叠加表示。窄屏可左右滑动查看三幅图。
        </>
      }
    >
      <div className="overflow-x-auto">
        <svg
          className="block h-auto w-full min-w-[640px]"
          viewBox="0 0 700 282"
          role="img"
          aria-labelledby="s5-fig-title s5-fig-desc"
        >
          <title id="s5-fig-title">克拉默法则与两直线位置关系</title>
          <desc id="s5-fig-desc">
            三幅坐标图：左图两条直线 2x+y=4 与 x−y=−1 相交于 (1,2)，系数行列式 D=−3；中图 x+2y=2
            与 x+2y=4 平行，D=0 且 D1=−4；右图 x+2y=2 与 2x+4y=4 重合，D=0 且 D1=D2=0。
          </desc>
          <defs>
            <marker
              id="s5-axis-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={AXIS} />
            </marker>
          </defs>

          {/* ---------------- (a) unique intersection ---------------- */}
          <g>
            <PanelTitle px={a} title="(a) 相交于一点" sub="D = −3 ≠ 0，D₁ = −3，D₂ = −6" />
            <Axes px={a} />
            {/* l1: 2x + y = 4  →  (0,4) to (2,0) */}
            <line
              x1={sx(a, 0)}
              y1={sy(4)}
              x2={sx(a, 2)}
              y2={sy(0)}
              stroke={TEAL}
              strokeWidth={1.9}
              strokeLinecap="round"
            />
            {/* l2: x − y = −1  →  (0,1) to (3,4) */}
            <line
              x1={sx(a, 0)}
              y1={sy(1)}
              x2={sx(a, 3)}
              y2={sy(4)}
              stroke={RUST}
              strokeWidth={1.9}
              strokeLinecap="round"
            />
            <LineLabel x={sx(a, 1.58)} y={sy(1.18)} text="l₁" color={TEAL} />
            <LineLabel x={sx(a, 2.4)} y={sy(3.56)} text="l₂" color={RUST} />
            <circle cx={sx(a, 1)} cy={sy(2)} r={3.6} fill={INK} />
            <circle cx={sx(a, 1)} cy={sy(2)} r={7} fill="none" stroke={INK} strokeWidth={1} opacity={0.35} />
            <text
              x={sx(a, 1) + 10}
              y={sy(2) - 7}
              fontSize={10}
              fill={INK}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              (1, 2)
            </text>
            <text x={a + 4} y={244} fontSize={9.8} fill={INK_SOFT}>
              l₁: 2x + y = 4，l₂: x − y = −1
            </text>
            <text x={a + 4} y={260} fontSize={9.8} fill={INK_MUTED}>
              x = D₁/D = 1，y = D₂/D = 2
            </text>
          </g>

          {/* ---------------- (b) parallel ---------------- */}
          <g>
            <PanelTitle px={b} title="(b) 平行，无解" sub="D = 0，D₁ = −4 ≠ 0" />
            <Axes px={b} />
            {/* l1: x + 2y = 2  →  (0,1) to (2,0) */}
            <line
              x1={sx(b, 0)}
              y1={sy(1)}
              x2={sx(b, 2)}
              y2={sy(0)}
              stroke={TEAL}
              strokeWidth={1.9}
              strokeLinecap="round"
            />
            {/* l2: x + 2y = 4  →  (0,2) to (4,0) */}
            <line
              x1={sx(b, 0)}
              y1={sy(2)}
              x2={sx(b, 4)}
              y2={sy(0)}
              stroke={RUST}
              strokeWidth={1.9}
              strokeLinecap="round"
            />
            <LineLabel x={sx(b, 0.28)} y={sy(0.52)} text="l₁" color={TEAL} />
            <LineLabel x={sx(b, 2.7)} y={sy(0.92)} text="l₂" color={RUST} />
            <text x={b + 4} y={244} fontSize={9.8} fill={INK_SOFT}>
              l₁: x + 2y = 2，l₂: x + 2y = 4
            </text>
            <text x={b + 4} y={260} fontSize={9.8} fill={INK_MUTED}>
              两直线平行不重合，方程组无解
            </text>
          </g>

          {/* ---------------- (c) coincident ---------------- */}
          <g>
            <PanelTitle px={c} title="(c) 重合，无穷多解" sub="D = 0，D₁ = D₂ = 0" />
            <Axes px={c} />
            {/* l1: x + 2y = 2  →  (0,1) to (2,0) */}
            <line
              x1={sx(c, 0)}
              y1={sy(1)}
              x2={sx(c, 2)}
              y2={sy(0)}
              stroke={TEAL}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            {/* l2: 2x + 4y = 4: same line, overlaid dashed rust */}
            <line
              x1={sx(c, 0)}
              y1={sy(1)}
              x2={sx(c, 2)}
              y2={sy(0)}
              stroke={RUST}
              strokeWidth={1.7}
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
            <LineLabel x={sx(c, 0.34)} y={sy(0.58)} text="l₁" color={TEAL} />
            <LineLabel x={sx(c, 1.44)} y={sy(0.5)} text="l₂" color={RUST} />
            <text x={c + 4} y={244} fontSize={9.8} fill={INK_SOFT}>
              l₁: x + 2y = 2，l₂: 2x + 4y = 4
            </text>
            <text x={c + 4} y={260} fontSize={9.8} fill={INK_MUTED}>
              两直线重合，方程组有无穷多解
            </text>
          </g>
        </svg>
      </div>
    </Figure>
  );
}
