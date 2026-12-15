import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { M } from '@/components/ui/Tex';
import { det2, fmt, tidy } from '@/lib/math';
import { MatrixEditor } from './MatrixEditor';
import { LabFrame } from './LabFrame';
import './labs-a.css';

const LIMIT = 20;

const DEFAULT_MATRIX: number[][] = [
  [2, 1],
  [1, 2],
];

interface Preset {
  id: string;
  name: string;
  matrix: number[][];
  hint: string;
}

const PRESETS: Preset[] = [
  { id: 'stretch', name: '拉伸', matrix: [[2, 1], [1, 2]], hint: '两列不共线，正方形被拉成面积 3 的平行四边形' },
  { id: 'flat', name: '共线', matrix: [[1, 2], [2, 4]], hint: '第二列是第一列的 2 倍，平行四边形被压扁成线段' },
  { id: 'flip', name: '翻转', matrix: [[1, 2], [3, 1]], hint: '两列相对转向反了：面积 5，但方向被翻面' },
  { id: 'scale', name: '缩放', matrix: [[0.5, 0], [0, 1.5]], hint: '横向压缩为 0.5 倍、纵向拉伸为 1.5 倍，面积变为 0.75' },
];

const VIEW_W = 400;
const VIEW_H = 330;
const PLOT = { x: 24, y: 12, w: 358, h: 288 };

function clampEntry(value: number): number {
  if (!Number.isFinite(value)) return 0;
  // Keep full precision (e.g. 1/3) so MatrixEditor can keep showing the typed draft;
  // rounding only happens when values are displayed.
  return Math.max(-LIMIT, Math.min(LIMIT, value));
}

function normalizeMatrix(next: number[][]): number[][] {
  return next.map((row) => row.map((value) => clampEntry(value)));
}

function plain(x: number, digits = 4): string {
  return fmt(x, digits).replace('-', '−');
}

function texNum(x: number, digits = 4): string {
  return fmt(x, digits);
}

function niceStep(range: number, maxLines: number): number {
  const raw = Math.max(range, 1e-6) / maxLines;
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const multiple of [1, 2, 5, 10]) {
    if (power * multiple >= raw - 1e-12) return power * multiple;
  }
  return power * 10;
}

function tickValues(min: number, max: number, step: number): number[] {
  const start = Math.ceil(min / step - 1e-9);
  const end = Math.floor(max / step + 1e-9);
  const out: number[] = [];
  for (let k = start; k <= end; k += 1) {
    const value = tidy(k * step, 6);
    if (value >= min - 1e-9 && value <= max + 1e-9) out.push(value);
  }
  return out;
}

function tickLabel(value: number, step: number): string {
  if (Math.abs(value) < 1e-9) return '0';
  const decimals = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
  return fmt(value, decimals).replace('-', '−');
}

function matrixMatches(a: number[][], b: number[][]): boolean {
  return a.every((row, i) => row.every((value, j) => Math.abs(value - (b[i]?.[j] ?? NaN)) < 1e-9));
}

export function Det2Lab() {
  const [matrix, setMatrix] = useState<number[][]>(() => DEFAULT_MATRIX.map((row) => [...row]));
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const tealArrow = `det2-teal-${uid}`;
  const rustArrow = `det2-rust-${uid}`;

  const det = useMemo(() => det2(matrix), [matrix]);
  const [a, b] = matrix[0];
  const [c, d] = matrix[1];

  const nearZero = Math.abs(det) < 1e-9;
  const area = Math.abs(det);
  const signState: 'positive' | 'zero' | 'negative' = nearZero ? 'zero' : det > 0 ? 'positive' : 'negative';

  const detRounded = Number(fmt(det, 4));
  const detExact = Math.abs(det - detRounded) < 1e-9;
  const areaRounded = Number(fmt(area, 4));
  const areaExact = Math.abs(area - areaRounded) < 1e-9;

  const cleanEntries = matrix.flat().every((value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7);
  const expandTex = cleanEntries
    ? String.raw`\det A = ad-bc = (${texNum(a)})(${texNum(d)}) - (${texNum(b)})(${texNum(c)}) = ${texNum(detRounded)}`
    : String.raw`\det A = ad-bc ${detExact ? '=' : '\\approx'} ${texNum(detRounded)}`;

  const activePresetId =
    PRESETS.find((preset) => matrixMatches(preset.matrix, matrix))?.id ?? null;

  const c1Zero = Math.abs(a) < 1e-9 && Math.abs(c) < 1e-9;
  const c2Zero = Math.abs(b) < 1e-9 && Math.abs(d) < 1e-9;

  const reset = useCallback(() => {
    setMatrix(DEFAULT_MATRIX.map((row) => [...row]));
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }
      reset();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reset]);

  const handleMatrixChange = (next: number[][]) => {
    const normalized = normalizeMatrix(next);
    if (normalized.length !== 2 || normalized.some((row) => row.length !== 2)) return;
    setMatrix(normalized);
  };

  /* ---------- geometry ---------- */

  const e1 = { x: a, y: c };
  const e2 = { x: b, y: d };
  const sum = { x: a + b, y: c + d };

  const xs = [0, 1, e1.x, e2.x, sum.x];
  const ys = [0, 1, e1.y, e2.y, sum.y];
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const rawSpanX = maxX - minX;
  const rawSpanY = maxY - minY;
  const pad = Math.max(0.55, 0.16 * Math.max(rawSpanX, rawSpanY, 1));
  const dataMinX = minX - pad;
  const dataMaxX = maxX + pad;
  const dataMinY = minY - pad;
  const dataMaxY = maxY + pad;
  const totalX = dataMaxX - dataMinX;
  const totalY = dataMaxY - dataMinY;
  const scale = Math.min(PLOT.w / totalX, PLOT.h / totalY);
  const usedW = totalX * scale;
  const usedH = totalY * scale;
  const offsetX = PLOT.x + (PLOT.w - usedW) / 2 - dataMinX * scale;
  const offsetY = PLOT.y + (PLOT.h - usedH) / 2 + dataMaxY * scale;
  const px = (x: number) => offsetX + x * scale;
  const py = (y: number) => offsetY - y * scale;

  const gridStep = niceStep(Math.max(totalX, totalY), 8);
  const xTicks = tickValues(dataMinX, dataMaxX, gridStep);
  const yTicks = tickValues(dataMinY, dataMaxY, gridStep);

  const originX = px(0);
  const originY = py(0);

  const pE1 = { x: px(e1.x), y: py(e1.y) };
  const pE2 = { x: px(e2.x), y: py(e2.y) };
  const pSum = { x: px(sum.x), y: py(sum.y) };

  const parallelogramPoints = [
    `${originX},${originY}`,
    `${pE1.x},${pE1.y}`,
    `${pSum.x},${pSum.y}`,
    `${pE2.x},${pE2.y}`,
  ].join(' ');

  const unitPoints = [
    `${px(0)},${py(0)}`,
    `${px(1)},${py(0)}`,
    `${px(1)},${py(1)}`,
    `${px(0)},${py(1)}`,
  ].join(' ');

  const clampLabelX = (x: number, halfWidth = 40) =>
    Math.min(PLOT.x + PLOT.w - halfWidth, Math.max(PLOT.x + halfWidth, x));
  const clampLabelY = (y: number) => Math.min(PLOT.y + PLOT.h - 6, Math.max(PLOT.y + 12, y));

  const vectorLabelPos = (
    tip: { x: number; y: number },
    side: 1 | -1,
    originPx: { x: number; y: number },
  ) => {
    const dx = tip.x - originPx.x;
    const dy = tip.y - originPx.y;
    const length = Math.hypot(dx, dy);
    if (length < 8) {
      return { x: originX + 14, y: originY + (side === 1 ? 16 : -12) };
    }
    // Place the label just beyond the arrow tip, so the shaft never runs through the text.
    return {
      x: clampLabelX(tip.x + (dx / length) * 40, 48),
      y: clampLabelY(tip.y + (dy / length) * 38),
    };
  };

  const c1Label = vectorLabelPos(pE1, 1, { x: originX, y: originY });
  const c2Label = vectorLabelPos(pE2, -1, { x: originX, y: originY });

  /**
   * Place the unit-square label at the corner that keeps the largest distance from
   * the origin, the parallelogram centroid and both vector labels.
   */
  const pCentroid = { x: sum.x / 2, y: sum.y / 2 };
  const unitCorners = [
    { x: 0.16, y: 0.16 },
    { x: 0.84, y: 0.16 },
    { x: 0.16, y: 0.84 },
    { x: 0.84, y: 0.84 },
  ];
  const avoidPoints = [
    { x: originX, y: originY },
    { x: px(pCentroid.x), y: py(pCentroid.y) },
    c1Label,
    c2Label,
  ];
  const unitLabelScore = (corner: { x: number; y: number }) => {
    const cx = px(corner.x);
    const cy = py(corner.y);
    return Math.min(...avoidPoints.map((point) => Math.hypot(cx - point.x, cy - point.y)));
  };
  const unitLabel = unitCorners.reduce((best, corner) =>
    unitLabelScore(corner) > unitLabelScore(best) ? corner : best,
  );

  const arrowColor = signState === 'negative' ? 'rust' : signState === 'zero' ? 'ink' : 'teal';
  const fillClass =
    signState === 'positive' ? 'is-positive' : signState === 'negative' ? 'is-negative' : 'is-zero';

  const statusMessage = useMemo(() => {
    if (signState === 'zero') {
      if (c1Zero && c2Zero) {
        return '两列都是零向量：整个平面被压到原点，平行四边形缩成一点，面积 0。';
      }
      if (c1Zero) return '第一列 c₁ 是零向量：平行四边形被压成线段，面积 0，方向无从谈起。';
      if (c2Zero) return '第二列 c₂ 是零向量：平行四边形被压成线段，面积 0，方向无从谈起。';
      return '两列共线（成比例）：平行四边形被压扁成线段，面积 0；两个列向量张不出一个平面。';
    }
    if (signState === 'negative') {
      return `det < 0：方向翻转。两列向量的相对转向与坐标轴相反，平行四边形被“翻面”；面积仍是 |det A| = ${areaExact ? plain(areaRounded) : `≈ ${plain(areaRounded)}`}。`;
    }
    return `det > 0：方向保持。两列不共线，平行四边形面积是单位正方形的 ${areaExact ? plain(areaRounded) : `约 ${plain(areaRounded)}`} 倍。`;
  }, [signState, c1Zero, c2Zero, areaExact, areaRounded]);

  const svgLabel = `坐标平面：单位正方形与由列向量 c₁ = (${plain(a)}, ${plain(c)})、c₂ = (${plain(b)}, ${plain(d)}) 张成的平行四边形。行列式 ${plain(detRounded)}，面积 ${plain(areaRounded)}，${
    signState === 'positive' ? '方向保持' : signState === 'negative' ? '方向翻转' : '被压扁'
  }。`;

  const areaText = areaExact ? plain(areaRounded) : `≈ ${plain(areaRounded)}`;

  return (
    <LabFrame
      experiment="1.2"
      title="二阶行列式：面积与方向"
      subtitle="把 2×2 数表的两列看成平面上的两个向量：行列式告诉你平行四边形有多大、有没有被翻面。"
      observation={
        <>
          <p>
            固定第一列 c₁，只改第二列 c₂：什么时候两个列向量共线、平行四边形被压扁成线段？再把 c₂
            的上下两个数对调，让 det 变负，观察图形怎样“翻面”。
          </p>
          <p>
            <strong>小任务：</strong>让 det 恰好等于 0，并且两列都不是零向量；再让 |det| = 1，看看平行四边形与单位正方形面积相同但形状不同。
          </p>
        </>
      }
    >
      <div className="labsa-toolbar">
        <div className="labsa-toolgroup">
          <span className="labsa-control-label">示例矩阵</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`lab-btn labsa-preset${activePresetId === preset.id ? ' is-active' : ''}`}
              title={`${preset.hint}：[[${preset.matrix[0].join(', ')}], [${preset.matrix[1].join(', ')}]]`}
              aria-pressed={activePresetId === preset.id}
              onClick={() => setMatrix(normalizeMatrix(preset.matrix))}
            >
              {preset.name} · det = {plain(det2(preset.matrix))}
            </button>
          ))}
        </div>
        <div className="labsa-toolgroup labs-a-toolgroup--actions">
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-grid-2 labs-a-det2-grid">
        <div className="labsa-col">
          <div className="lab-panel">
            <div className="lab-panel-title">矩阵 A（可编辑）· 两列即两个向量</div>
            <div className="labsa-matrix-row">
              <span className="labsa-matrix-name">A =</span>
              <div className="labsa-matrix labs-a-matrix--2x2">
                <MatrixEditor
                  value={matrix}
                  onChange={handleMatrixChange}
                  ariaLabel="二阶矩阵 A"
                  colLabels={['c₁', 'c₂']}
                  rowLabels={['第 1 行', '第 2 行']}
                />
              </div>
            </div>
            <p className="lab-hint labs-a-hint">
              记 A = [[a, b], [c, d]]，两列向量是 c₁ = (a, c)ᵀ 与 c₂ = (b, d)ᵀ。可填整数、小数或分数（如 <code>1/2</code>）；元素限制在 −{LIMIT} 到 {LIMIT}。
            </p>
          </div>

          <div className="lab-stats labs-a-det2-stats">
            <div className="lab-stat">
              <span className="lab-stat-label">行列式 det A</span>
              <span
                className={`lab-stat-value ${
                  signState === 'positive'
                    ? 'lab-stat-value--teal'
                    : signState === 'negative'
                      ? 'lab-stat-value--rust'
                      : ''
                }`}
              >
                {plain(detRounded)}
              </span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">面积 |det A|</span>
              <span className="lab-stat-value">{areaText}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">方向（符号）</span>
              <span
                className={`lab-stat-value ${
                  signState === 'positive'
                    ? 'lab-stat-value--teal'
                    : signState === 'negative'
                      ? 'lab-stat-value--rust'
                      : ''
                }`}
              >
                {signState === 'positive' ? '保持' : signState === 'negative' ? '翻转' : '压扁'}
              </span>
            </div>
          </div>

          <div className="lab-readout labs-a-formula-box">
            <div className="labsa-formula-main">
              <M>{expandTex}</M>
            </div>
            <div className="labsa-formula-sub">
              单位正方形面积 1 → 平行四边形面积 |det A| = {areaText}
            </div>
          </div>

          <div className={`lab-note${signState === 'positive' ? '' : ' labsa-note--warm'}`} role="status">
            {statusMessage}
          </div>

          <p className="lab-hint labs-a-hint">
            注意：det A 本身可以为负，负号记录的是方向；面积取 |det A|。“行列式”是一个数，不是绝对值。
          </p>
        </div>

        <div className="labsa-col">
          <div className="lab-panel labs-a-plot-panel">
            <div className="lab-panel-title">坐标平面：单位正方形与变换后的平行四边形</div>
            <svg
              className="labsa-plot-svg"
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              role="img"
              aria-label={svgLabel}
            >
              <defs>
                <marker
                  id={tealArrow}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f5f5a" />
                </marker>
                <marker
                  id={rustArrow}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#b0512b" />
                </marker>
                <marker
                  id={`${tealArrow}-axis`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#66706b" />
                </marker>
              </defs>

              <rect
                x={PLOT.x}
                y={PLOT.y}
                width={PLOT.w}
                height={PLOT.h}
                className="labsa-plot-bg"
                rx="2"
              />

              {/* grid */}
              <g aria-hidden="true">
                {xTicks.map((tick) => (
                  <line
                    key={`gx-${tick}`}
                    x1={px(tick)}
                    y1={PLOT.y}
                    x2={px(tick)}
                    y2={PLOT.y + PLOT.h}
                    className="labsa-grid-line"
                  />
                ))}
                {yTicks.map((tick) => (
                  <line
                    key={`gy-${tick}`}
                    x1={PLOT.x}
                    y1={py(tick)}
                    x2={PLOT.x + PLOT.w}
                    y2={py(tick)}
                    className="labsa-grid-line"
                  />
                ))}
              </g>

              {/* axes */}
              <g aria-hidden="true">
                <line
                  x1={PLOT.x}
                  y1={originY}
                  x2={PLOT.x + PLOT.w - 8}
                  y2={originY}
                  className="labsa-axis-line"
                  markerEnd={`url(#${tealArrow}-axis)`}
                />
                <line
                  x1={originX}
                  y1={PLOT.y + PLOT.h}
                  x2={originX}
                  y2={PLOT.y + 8}
                  className="labsa-axis-line"
                  markerEnd={`url(#${tealArrow}-axis)`}
                />
                <text x={PLOT.x + PLOT.w - 6} y={originY - 7} textAnchor="end" className="labsa-axis-name">
                  x
                </text>
                <text x={originX + 8} y={PLOT.y + 12} className="labsa-axis-name">
                  y
                </text>
              </g>

              {/* tick labels */}
              <g aria-hidden="true">
                {xTicks.map((tick) =>
                  Math.abs(tick) < 1e-9 ? null : (
                    <text
                      key={`tx-${tick}`}
                      x={px(tick)}
                      y={originY + 13}
                      textAnchor="middle"
                      className="labsa-tick"
                    >
                      {tickLabel(tick, gridStep)}
                    </text>
                  ),
                )}
                {yTicks.map((tick) =>
                  Math.abs(tick) < 1e-9 ? null : (
                    <text
                      key={`ty-${tick}`}
                      x={originX - 6}
                      y={py(tick) + 4}
                      textAnchor="end"
                      className="labsa-tick"
                    >
                      {tickLabel(tick, gridStep)}
                    </text>
                  ),
                )}
                <text x={originX - 7} y={originY + 13} textAnchor="end" className="labsa-origin-label">
                  O
                </text>
              </g>

              {/* unit square */}
              <polygon points={unitPoints} className="labsa-unit-square" />

              {/* transformed parallelogram */}
              <polygon points={parallelogramPoints} className={`labsa-parallelogram ${fillClass}`} />

              {/* column vectors */}
              <g aria-hidden="true">
                {!(Math.abs(e1.x) < 1e-9 && Math.abs(e1.y) < 1e-9) ? (
                  <line
                    x1={originX}
                    y1={originY}
                    x2={pE1.x}
                    y2={pE1.y}
                    className="labsa-vector labs-a-vector--teal"
                    markerEnd={`url(#${tealArrow})`}
                  />
                ) : null}
                {!(Math.abs(e2.x) < 1e-9 && Math.abs(e2.y) < 1e-9) ? (
                  <line
                    x1={originX}
                    y1={originY}
                    x2={pE2.x}
                    y2={pE2.y}
                    className="labsa-vector labs-a-vector--rust"
                    markerEnd={`url(#${rustArrow})`}
                  />
                ) : null}
              </g>

              {/* vertex dots */}
              <g aria-hidden="true">
                <circle cx={pE1.x} cy={pE1.y} r={3} className="labsa-dot labs-a-dot--teal" />
                <circle cx={pE2.x} cy={pE2.y} r={3} className="labsa-dot labs-a-dot--rust" />
                <circle cx={pSum.x} cy={pSum.y} r={2.6} className="labsa-dot labs-a-dot--muted" />
                <circle cx={originX} cy={originY} r={3.2} className="labsa-dot labs-a-dot--ink" />
              </g>

              {/* in-plot labels */}
              <g aria-hidden="true">
                <text
                  x={px(unitLabel.x)}
                  y={py(unitLabel.y) + 3}
                  textAnchor="middle"
                  className="labsa-plot-label labs-a-plot-label--sand"
                >
                  面积 1
                </text>
                <text
                  x={c1Label.x}
                  y={c1Label.y}
                  textAnchor="middle"
                  className="labsa-plot-label labs-a-plot-label--teal"
                >
                  c₁ = ({plain(a)}, {plain(c)})
                </text>
                <text
                  x={c2Label.x}
                  y={c2Label.y}
                  textAnchor="middle"
                  className="labsa-plot-label labs-a-plot-label--rust"
                >
                  c₂ = ({plain(b)}, {plain(d)})
                </text>
              </g>
            </svg>

            <div className="lab-legend labs-a-plot-legend">
              <span className="lab-legend-item">
                <span className="labsa-swatch labs-a-swatch--sand" /> 单位正方形（面积 1）
              </span>
              <span className="lab-legend-item">
                <span className={`labsa-swatch labs-a-swatch--${arrowColor}`} /> 平行四边形（面积 {areaText}）
              </span>
              <span className="lab-legend-item">
                <span className="labsa-legend-line labs-a-line--teal" /> c₁
              </span>
              <span className="lab-legend-item">
                <span className="labsa-legend-line labs-a-line--rust" /> c₂
              </span>
            </div>
            <p className="lab-hint labs-a-hint">
              读图：两支箭头是从原点出发的列向量 c₁、c₂；沙色虚线小方块是原来的单位正方形，平行四边形由 0、c₁、c₁+c₂、c₂ 四个顶点围成，面积就是 |det A|。
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
