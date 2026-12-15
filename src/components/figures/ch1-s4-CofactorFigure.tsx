/**
 * Figure 1.8 for §1.4: how a minor and an algebraic cofactor are formed.
 * A 4x4 determinant has row 2 and column 3 struck out; the remaining 3x3
 * determinant is M_23, and the sign board shows (-1)^(i+j). Everything in the
 * figure is layout, not data: the sign depends only on position.
 */

const MATRIX = [
  ['a₁₁', 'a₁₂', 'a₁₃', 'a₁₄'],
  ['a₂₁', 'a₂₂', 'a₂₃', 'a₂₄'],
  ['a₃₁', 'a₃₂', 'a₃₃', 'a₃₄'],
  ['a₄₁', 'a₄₂', 'a₄₃', 'a₄₄'],
];

const MINOR = [
  ['a₁₁', 'a₁₂', 'a₁₄'],
  ['a₃₁', 'a₃₂', 'a₃₄'],
  ['a₄₁', 'a₄₂', 'a₄₄'],
];

const SIGN_BOARD = [
  ['+', '−', '+', '−'],
  ['−', '+', '−', '+'],
  ['+', '−', '+', '−'],
  ['−', '+', '−', '+'],
];

export function CofactorFigure() {
  /* 4x4 determinant, top-left at (26, 56). */
  const x0 = 26;
  const y0 = 56;
  const cw = 36;
  const ch = 34;
  const colX = (j: number) => x0 + j * cw;
  const rowY = (i: number) => y0 + i * ch;

  /* 3x3 minor, top-left at (236, 72). */
  const mx0 = 236;
  const my0 = 72;
  const mcw = 34;
  const mch = 31;

  /* 4x4 sign board, top-left at (392, 56). */
  const sx0 = 392;
  const sy0 = 56;
  const scw = 34;
  const sch = 34;

  const struckRow = 1; // row 2
  const struckCol = 2; // column 3

  return (
    <svg viewBox="0 0 560 232" role="img" aria-labelledby="cf-title cf-desc">
      <title id="cf-title">余子式与代数余子式示意</title>
      <desc id="cf-desc">
        在 4 阶行列式中划去第 2 行与第 3 列，剩下由 a11、a12、a14、a31、a32、a34、a41、a42、a44
        组成的 3 阶行列式，就是 a23 的余子式 M23。右侧的符号棋盘给出 (−1)^(i+j) 的规律：第 2 行第 3
        列取负号，所以 A23 等于负的 M23。
      </desc>
      <defs>
        <marker
          id="cf-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
      </defs>

      {/* panel titles */}
      <text x={x0} y="26" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        4 阶行列式 D
      </text>
      <text x={mx0} y="26" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        余子式 M₂₃（3 阶）
      </text>
      <text x={sx0} y="26" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        符号棋盘（+ / −）
      </text>

      {/* column / row indices for the determinant */}
      {[0, 1, 2, 3].map((j) => (
        <text
          key={`m-col-${j}`}
          x={colX(j) + cw / 2}
          y="48"
          textAnchor="middle"
          fill={j === struckCol ? 'var(--rust)' : 'var(--ink-faint)'}
          fontFamily="var(--font-sans)"
          fontSize="9"
          fontWeight={j === struckCol ? 600 : 400}
        >
          {j + 1}
        </text>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <text
          key={`m-row-${i}`}
          x="14"
          y={rowY(i) + ch / 2 + 3}
          textAnchor="end"
          fill={i === struckRow ? 'var(--rust)' : 'var(--ink-faint)'}
          fontFamily="var(--font-sans)"
          fontSize="9"
          fontWeight={i === struckRow ? 600 : 400}
        >
          {i + 1}
        </text>
      ))}

      {/* struck row and column washes */}
      <rect x={x0} y={rowY(struckRow)} width={cw * 4} height={ch} fill="var(--rust)" opacity="0.09" />
      <rect x={colX(struckCol)} y={y0} width={cw} height={ch * 4} fill="var(--rust)" opacity="0.09" />

      {/* grid */}
      {[0, 1, 2, 3, 4].map((k) => (
        <line
          key={`mg-v-${k}`}
          x1={colX(k)}
          y1={y0}
          x2={colX(k)}
          y2={y0 + ch * 4}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <line
          key={`mg-h-${k}`}
          x1={x0}
          y1={rowY(k)}
          x2={x0 + cw * 4}
          y2={rowY(k)}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}

      {/* determinant bars */}
      <line x1={x0 - 6} y1={y0 - 4} x2={x0 - 6} y2={y0 + ch * 4 + 4} stroke="var(--ink)" strokeWidth="1.6" />
      <line
        x1={x0 + cw * 4 + 6}
        y1={y0 - 4}
        x2={x0 + cw * 4 + 6}
        y2={y0 + ch * 4 + 4}
        stroke="var(--ink)"
        strokeWidth="1.6"
      />

      {/* strike-through lines */}
      <line
        x1={x0}
        y1={rowY(struckRow) + ch / 2}
        x2={x0 + cw * 4}
        y2={rowY(struckRow) + ch / 2}
        stroke="var(--rust)"
        strokeWidth="1.4"
        opacity="0.72"
      />
      <line
        x1={colX(struckCol) + cw / 2}
        y1={y0}
        x2={colX(struckCol) + cw / 2}
        y2={y0 + ch * 4}
        stroke="var(--rust)"
        strokeWidth="1.4"
        opacity="0.72"
      />

      {/* keep a23 legible on top of the strike-throughs */}
      <rect
        x={colX(struckCol)}
        y={rowY(struckRow)}
        width={cw}
        height={ch}
        fill="var(--teal-wash)"
        stroke="var(--teal)"
        strokeWidth="1.4"
      />

      {/* entries of the 4x4 determinant */}
      {MATRIX.map((row, i) =>
        row.map((label, j) => {
          const keep = i === struckRow && j === struckCol;
          const struck = i === struckRow || j === struckCol;
          return (
            <text
              key={`m-${i}-${j}`}
              x={colX(j) + cw / 2}
              y={rowY(i) + ch / 2 + 5}
              textAnchor="middle"
              fill={keep ? 'var(--teal-deep)' : struck ? 'var(--ink-muted)' : 'var(--ink)'}
              fontFamily="var(--font-sans)"
              fontSize="13.5"
              fontWeight={keep ? 600 : 450}
            >
              {label}
            </text>
          );
        }),
      )}

      {/* arrow: strike row 2 / column 3 -> minor */}
      <line
        x1="183"
        y1="120"
        x2="224"
        y2="120"
        stroke="var(--rust)"
        strokeWidth="1.4"
        markerEnd="url(#cf-arrow)"
      />
      <text
        x="203"
        y="110"
        textAnchor="middle"
        fill="var(--rust-deep)"
        fontFamily="var(--font-sans)"
        fontSize="10"
        fontWeight="550"
      >
        划去
      </text>

      {/* 3x3 minor */}
      {[0, 1, 2, 3].map((k) => (
        <line
          key={`mg-v-${k}`}
          x1={mx0 + k * mcw}
          y1={my0}
          x2={mx0 + k * mcw}
          y2={my0 + mch * 3}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3].map((k) => (
        <line
          key={`mg-h-${k}`}
          x1={mx0}
          y1={my0 + k * mch}
          x2={mx0 + mcw * 3}
          y2={my0 + k * mch}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      <line x1={mx0 - 6} y1={my0 - 4} x2={mx0 - 6} y2={my0 + mch * 3 + 4} stroke="var(--ink)" strokeWidth="1.6" />
      <line
        x1={mx0 + mcw * 3 + 6}
        y1={my0 - 4}
        x2={mx0 + mcw * 3 + 6}
        y2={my0 + mch * 3 + 4}
        stroke="var(--ink)"
        strokeWidth="1.6"
      />
      {MINOR.map((row, i) =>
        row.map((label, j) => (
          <text
            key={`minor-${i}-${j}`}
            x={mx0 + j * mcw + mcw / 2}
            y={my0 + i * mch + mch / 2 + 5}
            textAnchor="middle"
            fill="var(--ink)"
            fontFamily="var(--font-sans)"
            fontSize="13"
            fontWeight="450"
          >
            {label}
          </text>
        )),
      )}

      {/* sign board */}
      {[0, 1, 2, 3].map((j) => (
        <text
          key={`s-col-${j}`}
          x={sx0 + j * scw + scw / 2}
          y="48"
          textAnchor="middle"
          fill={j === struckCol ? 'var(--rust)' : 'var(--ink-faint)'}
          fontFamily="var(--font-sans)"
          fontSize="9"
          fontWeight={j === struckCol ? 600 : 400}
        >
          {j + 1}
        </text>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <text
          key={`s-row-${i}`}
          x={sx0 - 8}
          y={sy0 + i * sch + sch / 2 + 3}
          textAnchor="end"
          fill={i === struckRow ? 'var(--rust)' : 'var(--ink-faint)'}
          fontFamily="var(--font-sans)"
          fontSize="9"
          fontWeight={i === struckRow ? 600 : 400}
        >
          {i + 1}
        </text>
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <line
          key={`sg-v-${k}`}
          x1={sx0 + k * scw}
          y1={sy0}
          x2={sx0 + k * scw}
          y2={sy0 + sch * 4}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <line
          key={`sg-h-${k}`}
          x1={sx0}
          y1={sy0 + k * sch}
          x2={sx0 + scw * 4}
          y2={sy0 + k * sch}
          stroke="rgba(27, 37, 36, 0.16)"
          strokeWidth="1"
        />
      ))}
      <rect
        x={sx0 + struckCol * scw}
        y={sy0 + struckRow * sch}
        width={scw}
        height={sch}
        fill="var(--rust-wash)"
        stroke="var(--rust)"
        strokeWidth="1.4"
      />
      {SIGN_BOARD.map((row, i) =>
        row.map((sign, j) => {
          const highlight = i === struckRow && j === struckCol;
          return (
            <text
              key={`sign-${i}-${j}`}
              x={sx0 + j * scw + scw / 2}
              y={sy0 + i * sch + sch / 2 + 6}
              textAnchor="middle"
              fill={highlight ? 'var(--rust-deep)' : sign === '+' ? 'var(--teal)' : 'var(--rust)'}
              fontFamily="var(--font-sans)"
              fontSize="18"
              fontWeight={highlight ? 700 : 550}
            >
              {sign}
            </text>
          );
        }),
      )}

      {/* notes under each panel */}
      <text x={x0} y="216" fill="var(--rust-deep)" fontFamily="var(--font-sans)" fontSize="10.5">
        划去第 2 行、第 3 列
      </text>
      <text x={mx0} y="216" fill="var(--teal-deep)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        A₂₃ = −M₂₃
      </text>
      <text x={sx0} y="216" fill="var(--ink-muted)" fontFamily="var(--font-sans)" fontSize="10.5">
        第 2 行、第 3 列取 −
      </text>
    </svg>
  );
}
