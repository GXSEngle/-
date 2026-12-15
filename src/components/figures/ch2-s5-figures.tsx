/**
 * 图 2.12–2.14 for §2.5 (rank, elementary operations, elementary matrices).
 * Numeric examples match the chapter text and tests.
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

function MiniMatrix({
  values,
  x,
  y,
  cell = 34,
  label,
  highlightRows = [],
  highlightCols = [],
  labelColor = 'var(--ink-soft)',
  ariaLabel,
}: {
  values: number[][];
  x: number;
  y: number;
  cell?: number;
  label?: string;
  highlightRows?: number[];
  highlightCols?: number[];
  labelColor?: string;
  ariaLabel?: string;
}) {
  const rows = values.length;
  const cols = values[0].length;
  const w = cols * cell;
  const h = rows * cell;
  return (
    <g role="img" aria-label={ariaLabel ?? label ?? '矩阵'}>
      {label ? (
        <text x={x + w / 2} y={y - 11} textAnchor="middle" style={display} fontSize="15" fill={labelColor}>
          {label}
        </text>
      ) : null}
      {highlightCols.map((col) => (
        <rect
          key={`col-${col}`}
          x={x + col * cell}
          y={y - 2}
          width={cell}
          height={h + 4}
          fill="rgba(15,95,90,0.07)"
        />
      ))}
      {highlightRows.map((row) => (
        <rect
          key={`row-${row}`}
          x={x - 2}
          y={y + row * cell}
          width={w + 4}
          height={cell}
          fill="rgba(176,81,43,0.09)"
        />
      ))}
      <path
        d={`M ${x - 6} ${y - 5} L ${x - 12} ${y - 5} L ${x - 12} ${y + h + 5} L ${x - 6} ${y + h + 5}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      <path
        d={`M ${x + w + 6} ${y - 5} L ${x + w + 12} ${y - 5} L ${x + w + 12} ${y + h + 5} L ${x + w + 6} ${y + h + 5}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      {values.map((row, i) =>
        row.map((value, j) => (
          <text
            key={`${i}-${j}`}
            x={x + j * cell + cell / 2}
            y={y + i * cell + cell / 2 + 5}
            textAnchor="middle"
            style={mono}
            fontSize="14"
            fill={
              highlightRows.includes(i) || highlightCols.includes(j)
                ? 'var(--ink)'
                : 'var(--ink-soft)'
            }
            fontWeight={highlightRows.includes(i) ? 600 : 400}
          >
            {value}
          </text>
        )),
      )}
    </g>
  );
}

/** 图 2.12 — rank = number of nonzero rows of a row-echelon form. */
export function RankEchelonFigure() {
  return (
    <svg viewBox="0 0 760 326" role="img" aria-label="矩阵的秩与行阶梯形：矩阵 A 经初等行变换化为行阶梯形，非零行有 3 行，主元分别位于第 1、2、3 列，所以秩为 3；存在非零 3 阶子式，所有 4 阶子式为零。">
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        RANK = NONZERO ROWS
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        化到行阶梯形：数“非零行”，就是秩
      </text>

      <MiniMatrix
        values={[
          [1, 2, 3, 4],
          [2, 4, 6, 8],
          [1, 1, 1, 1],
          [1, 2, 0, 1],
        ]}
        x={52}
        y={98}
        label="A（原矩阵）"
        ariaLabel="原矩阵 A"
      />

      <path d="M 210 158 L 285 158" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#rank-arrow)" />
      <defs>
        <marker id="rank-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
      </defs>
      <text x={247} y={144} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--teal-deep)">
        初等行变换
      </text>
      <text x={247} y={180} textAnchor="middle" style={sans} fontSize="9" fill="var(--ink-muted)">
        不改变秩
      </text>

      <MiniMatrix
        values={[
          [1, 2, 3, 4],
          [0, -1, -2, -3],
          [0, 0, -3, -3],
          [0, 0, 0, 0],
        ]}
        x={326}
        y={98}
        label="行阶梯形 R"
        highlightRows={[0, 1, 2]}
        highlightCols={[0, 1, 2]}
        labelColor="var(--teal-deep)"
        ariaLabel="行阶梯形矩阵 R"
      />

      <text x={574} y={110} style={sans} fontSize="10" fill="var(--ink-muted)">
        非零行
      </text>
      <text x={574} y={138} style={mono} fontSize="26" fill="var(--ink)">
        3
      </text>
      <text x={574} y={164} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        主元列：1, 2, 3
      </text>
      <text x={574} y={186} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        ⇒ r(A) = 3
      </text>

      <line x1={30} y1={252} x2={730} y2={252} stroke="var(--hairline)" />
      <text x={30} y={274} style={sans} fontSize="11" fill="var(--ink-soft)">
        为什么不是数“非零元素的个数”？因为 <tspan style={mono} fill="var(--ink)">r(A)</tspan> 数的是“最高阶非零子式”：
      </text>
      <text x={30} y={292} style={sans} fontSize="11" fill="var(--ink-soft)">
        图中取第 1、3、4 行与第 1、2、3 列，得到一个非零的 3 阶子式；而第 2 行是第 1 行的 2 倍，所有 4 阶子式都为 0。
      </text>
      <text x={30} y={316} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        因此 r(A) = 3：既有 3 阶非零子式，又没有任何非零的 4 阶子式。
      </text>
    </svg>
  );
}

/** 图 2.13 — an elementary row operation is left multiplication by an elementary matrix. */
export function ElementaryMatrixFigure() {
  return (
    <svg viewBox="0 0 800 284" role="img" aria-label="初等矩阵与初等行变换：对单位矩阵作一次行变换 r2 减去 3 倍 r1 得到初等矩阵 E；E 左乘 A 正好把 A 的第 2 行变为 r2 减 3 倍 r1。">
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        ELEMENTARY MATRIX
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        左乘初等矩阵 = 对矩阵作一次初等行变换
      </text>

      <MiniMatrix
        values={[
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ]}
        x={40}
        y={104}
        label="E（单位矩阵）"
        highlightRows={[1]}
        ariaLabel="三阶单位矩阵"
      />

      <path d="M 158 158 L 212 158" stroke="var(--teal)" strokeWidth="1.5" markerEnd="url(#elem-arrow)" />
      <defs>
        <marker id="elem-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
      </defs>
      <text x={185} y={142} textAnchor="middle" style={sans} fontSize="8.5" fill="var(--teal-deep)">
        r₂ ← r₂ − 3r₁
      </text>

      <MiniMatrix
        values={[
          [1, 0, 0],
          [-3, 1, 0],
          [0, 0, 1],
        ]}
        x={240}
        y={104}
        label="E"
        highlightRows={[1]}
        labelColor="var(--teal-deep)"
        ariaLabel="初等矩阵 E"
      />

      <text x={366} y={158} textAnchor="middle" style={display} fontSize="17" fill="var(--ink-soft)">
        ×
      </text>

      <MiniMatrix
        values={[
          [1, 2, 0],
          [0, 1, 3],
          [2, 0, 1],
        ]}
        x={388}
        y={104}
        label="A"
        ariaLabel="矩阵 A"
      />

      <text x={512} y={158} textAnchor="middle" style={display} fontSize="17" fill="var(--ink-soft)">
        =
      </text>

      <MiniMatrix
        values={[
          [1, 2, 0],
          [-3, -5, 3],
          [2, 0, 1],
        ]}
        x={536}
        y={104}
        label="EA"
        highlightRows={[1]}
        labelColor="var(--rust)"
        ariaLabel="左乘后的矩阵 EA"
      />

      <text x={660} y={114} style={sans} fontSize="10" fill="var(--ink-muted)">
        第 2 行变成了
      </text>
      <text x={660} y={138} style={mono} fontSize="12" fill="var(--ink)">
        (0,1,3) − 3(1,2,0)
      </text>
      <text x={660} y={162} style={mono} fontSize="12" fill="var(--rust)">
        = (−3,−5,3)
      </text>

      <line x1={30} y1={230} x2={770} y2={230} stroke="var(--hairline)" />
      <text x={30} y={252} style={sans} fontSize="11" fill="var(--ink-soft)">
        三种初等矩阵：交换两行 <tspan style={mono}>Eᵢⱼ</tspan>（|E| = −1）；某行乘 k <tspan style={mono}>Eᵢ(k)</tspan>（|E| = k）；
        某行加另一行的 k 倍 <tspan style={mono}>Eᵢⱼ(k)</tspan>（|E| = 1）。
      </text>
      <text x={30} y={274} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        右乘初等矩阵则对应初等列变换；初等矩阵都可逆，逆矩阵仍是同类型的初等矩阵。
      </text>
    </svg>
  );
}

/** 图 2.14 — [A|E] → [E|A⁻¹] and the equivalent conditions for invertibility. */
export function InverseAugmentFlowFigure() {
  return (
    <svg viewBox="0 0 760 286" role="img" aria-label="用初等行变换求逆：[A 竖线 E] 经过初等行变换化为 [E 竖线 A 逆]，右边就是逆矩阵；同时可逆等价于行列式非零、秩为 n、行等价于单位矩阵、可写成初等矩阵的乘积。">
      <text x={30} y={28} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        FINDING A⁻¹
      </text>
      <text x={30} y={51} style={display} fontSize="20" fill="var(--ink)">
        对 [A | E] 作行变换：左边变 E，右边就是 A⁻¹
      </text>

      <text x={36} y={96} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        若 A 可逆，只用初等行变换：
      </text>

      <MiniMatrix
        values={[
          [1, 1, 0],
          [1, 2, 1],
          [0, 1, 2],
        ]}
        x={54}
        y={136}
        label="A"
        ariaLabel="矩阵 A"
      />
      <line x1={174} y1={118} x2={174} y2={246} stroke="var(--ink-faint)" strokeWidth="1.2" />
      <MiniMatrix
        values={[
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ]}
        x={198}
        y={136}
        label="E"
        ariaLabel="单位矩阵 E"
      />

      <path d="M 350 168 L 404 168" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#aug-arrow)" />
      <defs>
        <marker id="aug-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
      </defs>
      <text x={377} y={154} textAnchor="middle" style={sans} fontSize="9.5" fill="var(--teal-deep)">
        初等行变换
      </text>

      <MiniMatrix
        values={[
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ]}
        x={420}
        y={136}
        label="E"
        ariaLabel="化为单位矩阵 E"
      />
      <line x1={540} y1={118} x2={540} y2={246} stroke="var(--ink-faint)" strokeWidth="1.2" />
      <MiniMatrix
        values={[
          [3, -2, 1],
          [-2, 2, -1],
          [1, -1, 1],
        ]}
        x={566}
        y={136}
        label="A⁻¹"
        labelColor="var(--teal-deep)"
        highlightCols={[0, 1, 2]}
        ariaLabel="逆矩阵 A 逆"
      />

      <line x1={30} y1={252} x2={730} y2={252} stroke="var(--hairline)" />
      <text x={30} y={274} style={sans} fontSize="10.5" fill="var(--ink-soft)">
        等价链：<tspan style={mono} fill="var(--ink)">A 可逆 ⇔ |A| ≠ 0 ⇔ r(A) = n ⇔ A 行等价于 E ⇔ A 是若干初等矩阵的乘积</tspan>
      </text>
    </svg>
  );
}
