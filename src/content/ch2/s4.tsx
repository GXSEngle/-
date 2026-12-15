import { BlockPartitionFigure, BlockTriangularFigure } from '@/components/figures/ch2-s4-figures';
import { BlockMatrixLab } from '@/components/interactive/BlockMatrixLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
  BigQuestion,
  Connection,
  Definition,
  ExamNote,
  Example,
  Figure,
  Insight,
  KeyTakeaway,
  Pitfall,
  Theorem,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';

/* ------------------------------------------------------------------ */
/*  随堂检验 · §2.4                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s4-q1',
    type: 'single',
    layer: 'L1',
    tag: '分块乘法',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{pmatrix}`}</M>，且分块尺寸使下列乘积都有意义，则{' '}
        <M>AB</M> 的右上块（第 1 块行、第 2 块列）是（　）。
      </>
    ),
    options: [
      <><M>{String.raw`A_{11}B_{12}+A_{12}B_{22}`}</M></>,
      <><M>{String.raw`A_{11}B_{11}+A_{12}B_{21}`}</M></>,
      <><M>{String.raw`A_{21}B_{12}+A_{22}B_{22}`}</M></>,
      <><M>{String.raw`B_{11}A_{12}+B_{21}A_{22}`}</M></>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          按块“行乘列”：<M>AB</M> 的第 1 块行是 <M>{String.raw`(A_{11},A_{12})`}</M>，第 2 块列是 <M>{String.raw`(B_{12},B_{22})^{\mathrm T}`}</M>，对应相乘再相加：
        </p>
        <Eq>{String.raw`(AB)_{12}=A_{11}B_{12}+A_{12}B_{22}.`}</Eq>
        <p>
          B 是左上块（<M>{String.raw`A_{11}B_{11}+A_{12}B_{21}`}</M>），C 是右下块；D 把块的位置与左右顺序都写反了。注意块的乘法顺序不能交换：<M>{String.raw`A_{11}B_{12}`}</M> 不能写成{' '}
          <M>{String.raw`B_{12}A_{11}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把块当成数，按“对应位置相乘”或随意交换块顺序；块乘法仍然是“块行 × 块列”，且每个块的左右顺序不能变。
      </>
    ),
  },
  {
    id: 'ch2-s4-q2',
    type: 'single',
    layer: 'L1',
    tag: '分块转置',
    prompt: (
      <>
        设 <M>{String.raw`M=\begin{pmatrix}A&B\\C&D\end{pmatrix}`}</M> 为分块矩阵，则 <M>{String.raw`M^{T}`}</M> 等于（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`\begin{pmatrix}A^{T}&B^{T}\\C^{T}&D^{T}\end{pmatrix}`}</M>
      </>,
      <>
        <M>{String.raw`\begin{pmatrix}A^{T}&C^{T}\\B^{T}&D^{T}\end{pmatrix}`}</M>
      </>,
      <>
        <M>{String.raw`\begin{pmatrix}A&C\\B&D\end{pmatrix}`}</M>
      </>,
      <>
        <M>{String.raw`\begin{pmatrix}D^{T}&B^{T}\\C^{T}&A^{T}\end{pmatrix}`}</M>
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          分块转置要做两件事：<strong>把块的位置按“行列互换”</strong>（原第 1 块行第 2 块列的 <M>B</M> 移到第 2 块行第 1 块列），
          并且<strong>每个块自身也要转置</strong>。所以
        </p>
        <Eq>{String.raw`\begin{pmatrix}A&B\\C&D\end{pmatrix}^{T}=\begin{pmatrix}A^{T}&C^{T}\\B^{T}&D^{T}\end{pmatrix}.`}</Eq>
        <p>
          A 只转置了块内、没有交换块的位置；C 完全没有转置；D 把对角块也交换了，都不对。
        </p>
      </>
    ),
    pitfall: (
      <>
        只把每个块转置而忘记交换块的位置（选 A），或只交换块的位置而忘记块内转置（选 C）。<strong>块的位置与块内部都要“转”</strong>。
      </>
    ),
  },
  {
    id: 'ch2-s4-q3',
    type: 'boolean',
    layer: 'L1',
    tag: '分块转置',
    prompt: (
      <>
        分块矩阵转置时，只需把各个块的位置互换，块内部不需要转置。
      </>
    ),
    answer: false,
    explanation: (
      <>
        <p>
          每个块本身也是矩阵，转置整个大矩阵时，块内元素的行列也要互换。正确公式是{' '}
          <M>{String.raw`\begin{pmatrix}A&B\\C&D\end{pmatrix}^{T}=\begin{pmatrix}A^{T}&C^{T}\\B^{T}&D^{T}\end{pmatrix}`}</M>。
        </p>
        <p>
          可以用 2×2 分块且每块 1×1 的情形检验：此时“块内转置”就是 1×1 不变，公式退化成普通转置；但块大于 1×1 时，块内转置不能省。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“分块转置”记成“只交换块”；记住口诀：<strong>块位置反过来，每块再各自转置</strong>。
      </>
    ),
  },
  {
    id: 'ch2-s4-q4',
    type: 'matrix',
    layer: 'L2',
    tag: '分块对角幂',
    prompt: (
      <>
        设 <M>{String.raw`D=\operatorname{diag}\left(\begin{pmatrix}1&2\\0&1\end{pmatrix},\begin{pmatrix}2&0\\0&3\end{pmatrix}\right)`}</M>，求{' '}
        <M>{String.raw`D^{2}`}</M>。
      </>
    ),
    rows: 4,
    cols: 4,
    answer: [
      [1, 4, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 4, 0],
      [0, 0, 0, 9],
    ],
    prefix: <M>{String.raw`D^{2}=`}</M>,
    explanation: (
      <>
        <p>
          分块对角矩阵的幂等于“各块分别取幂”：
        </p>
        <Eq>{String.raw`D^{2}=\operatorname{diag}\left(\begin{pmatrix}1&2\\0&1\end{pmatrix}^{2},\begin{pmatrix}2&0\\0&3\end{pmatrix}^{2}\right)=\operatorname{diag}\left(\begin{pmatrix}1&4\\0&1\end{pmatrix},\begin{pmatrix}4&0\\0&9\end{pmatrix}\right).`}</Eq>
        <p>
          即 <M>{String.raw`\begin{pmatrix}1&4&0&0\\0&1&0&0\\0&0&4&0\\0&0&0&9\end{pmatrix}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        不要把 <M>{String.raw`D^2`}</M> 算成“每个元素平方”或“整块乘整块”的错误形式；分块对角矩阵的乘法只要分别乘各对角块，非对角零块保持为零。
      </>
    ),
  },
  {
    id: 'ch2-s4-q5',
    type: 'numeric',
    layer: 'L2',
    tag: '分块对角行列式',
    prompt: (
      <>
        设 <M>{String.raw`M=\operatorname{diag}(A,B)`}</M> 是 5 阶分块对角矩阵，其中 <M>A</M> 为 2 阶方阵且 <M>{String.raw`|A|=3`}</M>，<M>B</M> 为 3 阶方阵且{' '}
        <M>{String.raw`|B|=-2`}</M>，则 <M>{String.raw`|M|=`}</M>（填数值）。
      </>
    ),
    answer: -6,
    prefix: <M>{String.raw`|M|=`}</M>,
    explanation: (
      <>
        <p>
          分块对角矩阵的行列式等于各对角块行列式的乘积：
        </p>
        <Eq>{String.raw`|M|=|A|\,|B|=3\times(-2)=-6.`}</Eq>
        <p>
          直观上，按前 2 行展开时，只有 <M>A</M> 部分贡献非零项；剩下的 3 阶就是 <M>B</M>，所以乘起来。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>|M|</M> 当成 <M>{String.raw`|A|+|B|=1`}</M>；分块对角矩阵是“块相乘”的结构，行列式也相乘，不是相加。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 4                                                          */
/* ------------------------------------------------------------------ */

export function Section4() {
  return (
    <>
      <BigQuestion>
        如果一个大矩阵里有很多 0 或明显的块结构，能不能把它切成几块小矩阵，按“块”来算？切的时候要满足什么条件，才能保证算出来的结果和逐元素计算完全一致？
      </BigQuestion>

      <p className="lead">
        分块矩阵不是新运算，而是一种“把大问题拆小”的组织方式。它的威力在第四章（增广矩阵、方程组）和第五章（分块对角化）会真正显现；在第二章，先学会
        <strong>怎样切、什么时候能乘、块转置为什么是“双重的转置”</strong>。
      </p>

      <p>
        先看一个熟悉的例子：解线性方程组时，我们把系数矩阵与常数项并排写成增广矩阵 <M>{String.raw`[A\mid \boldsymbol{b}]`}</M>。这其实已经是在“分块”：
        左边一块是 <M>A</M>，右边一块是 <M>{String.raw`\boldsymbol{b}`}</M>。分块矩阵把这个朴素想法推广到任意位置：横着切几刀、竖着切几刀，把大矩阵分成若干小块。
      </p>

      <h3>一、分块矩阵的概念</h3>

      <Definition label="定义 2.4.1" title="分块矩阵">
        <p>
          用若干条横线和竖线把矩阵 <M>A</M> 分成若干小块，每个小块称为 <M>A</M> 的<strong>子块</strong>（或块）。以这些子块为元素的矩阵称为{' '}
          <M>A</M> 的<strong>分块矩阵</strong>。例如
        </p>
        <Eq>{String.raw`A=\left(\begin{array}{cc|cc}1&2&0&3\\4&5&1&2\\\hline 3&0&2&1\\1&1&0&4\end{array}\right)=\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix},`}</Eq>
        <p>
          其中 <M>{String.raw`A_{11}=\begin{pmatrix}1&2\\4&5\end{pmatrix}`}</M>、<M>{String.raw`A_{12}=\begin{pmatrix}0&3\\1&2\end{pmatrix}`}</M>、
          <M>{String.raw`A_{21}=\begin{pmatrix}3&0\\1&1\end{pmatrix}`}</M>、<M>{String.raw`A_{22}=\begin{pmatrix}2&1\\0&4\end{pmatrix}`}</M>。
        </p>
      </Definition>

      <p>
        分块方式可以不同：可以按 2+2 行、2+2 列分，也可以按 1+3 行、1+3 列分，甚至可以只横着切成几块。分块本身不改变矩阵，只是换一种“读法”。
        特别地，若一个分块矩阵的非对角块全是零块，且对角块都是方阵，就称为<strong>分块对角矩阵</strong>，记作{' '}
        <M>{String.raw`\operatorname{diag}(A_1,A_2,\dots,A_s)`}</M>；若主对角线下方（或上方）全为零块，则称为<strong>分块上（下）三角矩阵</strong>。
      </p>

      <p>
        先看一个具体的分块线性运算。把下面的 <M>A</M> 与 <M>B</M> 都按 <M>{String.raw`2+2`}</M> 分块：
      </p>
      <Eq>{String.raw`A=\left(\begin{array}{cc|cc}1&2&0&1\\3&-1&0&2\\\hline 0&0&2&1\\0&0&1&3\end{array}\right),\qquad B=\left(\begin{array}{cc|cc}2&-1&1&0\\1&3&2&1\\\hline 1&1&0&2\\0&1&1&-1\end{array}\right).`}</Eq>
      <p>
        按块对应位置相加（每块都是 <M>{String.raw`2\times2`}</M>），得
      </p>
      <Eq>{String.raw`A+B=\left(\begin{array}{cc|cc}3&1&1&1\\4&2&2&3\\\hline 1&1&2&3\\0&1&2&2\end{array}\right);`}</Eq>
      <p>
        按块数乘再相减，得
      </p>
      <Eq>{String.raw`2A-B=\left(\begin{array}{cc|cc}0&5&-1&2\\5&-5&-2&3\\\hline -1&-1&4&0\\0&-1&1&7\end{array}\right).`}</Eq>
      <p>
        这与直接逐元素计算完全一致：只要两个矩阵的分块方式相同，分块加法与数乘就可以“按块做”。但如果分块方式不同（例如一个按 2+2、另一个按 1+3），对应块的尺寸就对不上，必须先统一分块或退回逐元素计算。
      </p>

      <Figure
        label="图 2.10"
        caption={
          <>
            分块乘法的尺寸条件：<M>A</M> 的<strong>列分块</strong>要与 <M>B</M> 的<strong>行分块</strong>一致（图中都是 <M>{String.raw`s_1+s_2`}</M>），这样
            <M>{String.raw`A_{i1}B_{1j}`}</M> 与 <M>{String.raw`A_{i2}B_{2j}`}</M> 才都有意义，才能相加成 <M>{String.raw`C_{ij}`}</M>。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.10 分块与尺寸匹配（窄屏可左右滑动）">
          <BlockPartitionFigure />
        </div>
      </Figure>

      <h3>二、分块矩阵的运算</h3>

      <p>
        分块之后的运算规则，和普通矩阵“长得一样”；但每一条都多了一个前提：<strong>分块方式必须匹配</strong>。下面按加、数乘、转置、乘法的顺序说明。
      </p>

      <Theorem label="定理 2.4.1" title="分块矩阵的线性运算与转置">
        <p>
          设 <M>A,B</M> 的分块方式相同（对应块同型），<M>k</M> 为常数，则：
        </p>
        <ol className="steps">
          <li>
            <strong>加法：</strong><M>{String.raw`A+B=(A_{ij}+B_{ij})`}</M>，对应块相加；
          </li>
          <li>
            <strong>数乘：</strong><M>{String.raw`kA=(kA_{ij})`}</M>，每个块都乘 <M>k</M>；
          </li>
          <li>
            <strong>转置：</strong>若 <M>{String.raw`A=(A_{ij})`}</M>，则 <M>{String.raw`A^{T}=(A_{ji}^{T})`}</M>，即“块位置转置 + 每块内部转置”。
          </li>
        </ol>
        <p>
          例如，若 <M>{String.raw`A=\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix}`}</M>，则
        </p>
        <Eq>{String.raw`A^{T}=\begin{pmatrix}A_{11}^{T}&A_{21}^{T}\\A_{12}^{T}&A_{22}^{T}\end{pmatrix}.`}</Eq>
        <p>
          验证方法：把分块矩阵写回普通矩阵，比较对应位置的元素；每个块内的行列互换，同时块与块的行列位置也互换。
        </p>
      </Theorem>

      <p>
        乘法是分块矩阵的核心。只要 <M>A</M> 的列分块方式与 <M>B</M> 的行分块方式一致，就可以把块当成“数”来用同样的“行乘列”规则：
      </p>

      <Theorem label="定理 2.4.2" title="分块矩阵的乘法">
        <p>
          设 <M>{String.raw`A=(A_{ik})_{m\times s}`}</M> 按列分为 <M>{String.raw`s_1+\cdots+s_t`}</M> 块，<M>{String.raw`B=(B_{kj})_{s\times n}`}</M> 按行分为 <M>{String.raw`s_1+\cdots+s_t`}</M> 块，且内层各块的列数/行数分别匹配，则
        </p>
        <Eq>{String.raw`C=AB=(C_{ij}),\qquad C_{ij}=\sum_{k=1}^{t}A_{ik}B_{kj}.`}</Eq>
        <p>
          也就是说：<strong>块行 × 块列</strong>，每个块乘积的左右顺序不能交换，块与块之间仍按矩阵乘法相加。
        </p>
      </Theorem>

      <p>
        “尺寸匹配”具体指什么？如果 <M>A</M> 的第 <M>k</M> 个块列包含 <M>{String.raw`s_k`}</M> 列，那么 <M>B</M> 的第 <M>k</M> 个块行必须包含 <M>{String.raw`s_k`}</M> 行，这样{' '}
        <M>{String.raw`A_{ik}`}</M> 的列数才等于 <M>{String.raw`B_{kj}`}</M> 的行数；而且每个 <M>{String.raw`A_{ik}B_{kj}`}</M> 的结果块，其行数、列数都要与其它 <M>k</M> 的项一致，才能相加。
        这是“普通矩阵乘法维数条件”的块版本。
      </p>

      <Figure
        label="图 2.11"
        caption={
          <>
            分块上三角矩阵的乘法：设 <M>P,Q</M> 为 2 阶方阵，<M>I</M> 为 2 阶单位矩阵，则{' '}
            <M>{String.raw`\begin{pmatrix}I&P\\0&I\end{pmatrix}\begin{pmatrix}I&0\\Q&I\end{pmatrix}=\begin{pmatrix}I+PQ&P\\Q&I\end{pmatrix}`}</M>。
            按块乘即可，不必展开成 4 阶逐元素相乘；注意 <M>P,Q</M> 的顺序。图中 <M>I</M> 表示单位矩阵，与正文中的 <M>E</M> 同义（下文分块示例沿用 <M>I</M> 记号）。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.11 分块乘法（窄屏可左右滑动）">
          <BlockTriangularFigure />
        </div>
      </Figure>

      <Example
        label="例 2.25"
        title="分块转置：块位置与块内部都要转"
        tag="基础"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\left(\begin{array}{cc|cc}1&2&0&3\\4&5&1&2\\\hline 3&0&2&1\\1&1&0&4\end{array}\right)=\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix}.`}</Eq>
            <p>用分块转置公式求 <M>{String.raw`A^{T}`}</M>，并与直接转置核对。</p>
          </>
        }
        idea={
          <>
            先写出四个块，分别转置；再把块位置交换：<M>{String.raw`A^{T}=\begin{pmatrix}A_{11}^{T}&A_{21}^{T}\\A_{12}^{T}&A_{22}^{T}\end{pmatrix}`}</M>。
          </>
        }
        solution={
          <>
            <p>
              四个块为
            </p>
            <Eq>{String.raw`A_{11}=\begin{pmatrix}1&2\\4&5\end{pmatrix},\ A_{12}=\begin{pmatrix}0&3\\1&2\end{pmatrix},\ A_{21}=\begin{pmatrix}3&0\\1&1\end{pmatrix},\ A_{22}=\begin{pmatrix}2&1\\0&4\end{pmatrix}.`}</Eq>
            <p>
              分别转置：
            </p>
            <Eq>{String.raw`A_{11}^{T}=\begin{pmatrix}1&4\\2&5\end{pmatrix},\ A_{12}^{T}=\begin{pmatrix}0&1\\3&2\end{pmatrix},\ A_{21}^{T}=\begin{pmatrix}3&1\\0&1\end{pmatrix},\ A_{22}^{T}=\begin{pmatrix}2&0\\1&4\end{pmatrix}.`}</Eq>
            <p>
              按公式组装：
            </p>
            <Eq>{String.raw`A^{T}=\begin{pmatrix}A_{11}^{T}&A_{21}^{T}\\A_{12}^{T}&A_{22}^{T}\end{pmatrix}=\left(\begin{array}{cc|cc}1&4&3&1\\2&5&0&1\\\hline 0&1&2&0\\3&2&1&4\end{array}\right).`}</Eq>
            <p>
              直接转置原矩阵：第 1 行 <M>{String.raw`(1,2,0,3)`}</M> 变成第 1 列，依次检查，结果相同。
            </p>
          </>
        }
        keyPoint={
          <>
            分块转置两步走：<strong>块的位置转置</strong>（<M>{String.raw`A_{ij}`}</M> 到 <M>{String.raw`A_{ji}`}</M> 的位置）＋<strong>每块自身转置</strong>。
          </>
        }
        pitfall={
          <>
            只交换 <M>{String.raw`A_{12}`}</M> 与 <M>{String.raw`A_{21}`}</M> 而不对块内转置；或只对块内转置而不交换块位置。两者缺一不可。
          </>
        }
        method={
          <>
            写分块转置时，先写出结果的分块框架；再把每块转置后填到“转置后的位置”；最后抽一个块用直接转置核对。
          </>
        }
      />

      <Example
        label="例 2.26"
        title="分块乘法：2×2 块代替 4×4 逐元素"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`P=\begin{pmatrix}2&0\\0&1\end{pmatrix}`}</M>，
              <M>{String.raw`Q=\begin{pmatrix}0&1\\1&0\end{pmatrix}`}</M>，<M>I</M> 为 2 阶单位矩阵，
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}I&P\\O&I\end{pmatrix},\qquad B=\begin{pmatrix}I&O\\Q&I\end{pmatrix}.`}</Eq>
            <p>
              （1）用分块乘法求 <M>AB</M>，并验证结果与直接相乘一致；
            </p>
            <p>（2）验证 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>（按块计算）。</p>
          </>
        }
        idea={
          <>
            两块都是 2×2 块；<M>A</M> 的列分块为 2+2，<M>B</M> 的行分块也是 2+2，可以按块相乘。注意 <M>P</M> 在 <M>A</M> 的右上、<M>Q</M> 在 <M>B</M> 的左下；块乘法顺序不能交换。
          </>
        }
        solution={
          <>
            <Eq>{String.raw`AB=\begin{pmatrix}I&P\\O&I\end{pmatrix}\begin{pmatrix}I&O\\Q&I\end{pmatrix}=\begin{pmatrix}I\cdot I+P\cdot Q&I\cdot O+P\cdot I\\O\cdot I+I\cdot Q&O\cdot O+I\cdot I\end{pmatrix}=\begin{pmatrix}I+PQ&P\\Q&I\end{pmatrix}.`}</Eq>
            <p>
              算块：
            </p>
            <Eq>{String.raw`PQ=\begin{pmatrix}2&0\\0&1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}0&2\\1&0\end{pmatrix},\qquad I+PQ=\begin{pmatrix}1&2\\1&1\end{pmatrix}.`}</Eq>
            <p>
              所以
            </p>
            <Eq>{String.raw`AB=\left(\begin{array}{cc|cc}1&2&2&0\\1&1&0&1\\\hline 0&1&1&0\\1&0&0&1\end{array}\right).`}</Eq>
            <p>
              直接写出 <M>{String.raw`A=\left(\begin{array}{cc|cc}1&0&2&0\\0&1&0&1\\\hline 0&0&1&0\\0&0&0&1\end{array}\right)`}</M>、
              <M>{String.raw`B=\left(\begin{array}{cc|cc}1&0&0&0\\0&1&0&0\\\hline 0&1&1&0\\1&0&0&1\end{array}\right)`}</M>，直接相乘得
            </p>
            <Eq>{String.raw`AB=\left(\begin{array}{cc|cc}1&2&2&0\\1&1&0&1\\\hline 0&1&1&0\\1&0&0&1\end{array}\right),`}</Eq>
            <p>
              与按块乘法得到的矩阵一致（例如第 1 行第 1 列：<M>{String.raw`1\cdot1+0\cdot0+2\cdot0+0\cdot1=1`}</M>）。
            </p>
            <p>
              <strong>（2）</strong>由 <M>{String.raw`AB=\begin{pmatrix}I+PQ&P\\Q&I\end{pmatrix}`}</M>，按块转置：
            </p>
            <Eq>{String.raw`(AB)^{T}=\begin{pmatrix}(I+PQ)^{T}&Q^{T}\\P^{T}&I\end{pmatrix}=\begin{pmatrix}I+Q^{T}P^{T}&Q^{T}\\P^{T}&I\end{pmatrix}.`}</Eq>
            <p>
              而 <M>{String.raw`B^{T}=\begin{pmatrix}I&Q^{T}\\O&I\end{pmatrix}`}</M>、<M>{String.raw`A^{T}=\begin{pmatrix}I&O\\P^{T}&I\end{pmatrix}`}</M>，所以
            </p>
            <Eq>{String.raw`B^{T}A^{T}=\begin{pmatrix}I+Q^{T}P^{T}&Q^{T}\\P^{T}&I\end{pmatrix}=(AB)^{T}.`}</Eq>
            <p>
              这说明 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M> 在分块层面同样成立（块的顺序也要反过来）。
            </p>
          </>
        }
        keyPoint={
          <>
            分块乘法的每一步都对应普通乘法的“行乘列”，只是把“数”换成了“块”：<M>{String.raw`(AB)_{11}=I\cdot I+P\cdot Q`}</M>，不能写成{' '}
            <M>{String.raw`I+P Q`}</M> 或交换 <M>P,Q</M> 的顺序。
          </>
        }
        pitfall={
          <>
            看见单位块 <M>I</M> 就随意省略，或把 <M>P Q</M> 写成 <M>Q P</M>；块与块不交换，且 <M>I</M> 的尺寸要与相邻块匹配。
          </>
        }
        method={
          <>
            分块乘法四步：<strong>标出块尺寸 → 对齐列分块与行分块 → 按块行乘块列 → 把结果块拼回大矩阵</strong>。最后可用一个块或一行直接核对。
          </>
        }
      />

      <p>
        分块对角矩阵把“互不干扰的几块”并排放在一起。它的幂、逆、行列式都可以逐块处理，这是分块最实用的地方。
      </p>

      <Theorem label="定理 2.4.3" title="分块对角与分块三角矩阵">
        <p>
          设 <M>{String.raw`D=\operatorname{diag}(A_1,A_2,\dots,A_s)`}</M> 为分块对角矩阵，其中每个 <M>{String.raw`A_i`}</M> 是方阵。则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`D^{n}=\operatorname{diag}(A_1^{n},A_2^{n},\dots,A_s^{n})`}</M>（<M>n</M> 为正整数）；
          </li>
          <li>
            若每个 <M>{String.raw`A_i`}</M> 可逆，则 <M>{String.raw`D^{-1}=\operatorname{diag}(A_1^{-1},A_2^{-1},\dots,A_s^{-1})`}</M>；
          </li>
          <li>
            <M>{String.raw`|D|=|A_1||A_2|\cdots|A_s|`}</M>。
          </li>
        </ol>
        <p>
          更一般地，若 <M>{String.raw`M=\begin{pmatrix}A&B\\O&C\end{pmatrix}`}</M> 为分块上三角矩阵，且 <M>A,C</M> 可逆，则
        </p>
        <Eq>{String.raw`M^{-1}=\begin{pmatrix}A^{-1}&-A^{-1}BC^{-1}\\O&C^{-1}\end{pmatrix},\qquad |M|=|A||C|.`}</Eq>
        <p>
          <strong>验证方法：</strong>把 <M>M</M> 与上面的候选逆矩阵按块相乘，左上块 <M>{String.raw`AA^{-1}=I`}</M>，右上块{' '}
          <M>{String.raw`A(-A^{-1}BC^{-1})+BC^{-1}=O`}</M>，左下块为 <M>O</M>，右下块 <M>{String.raw`CC^{-1}=I`}</M>；所以它确实是逆矩阵。行列式可按第一章的展开或“化分块三角”得到。
        </p>
      </Theorem>

      <Example
        label="例 2.27"
        title="分块对角矩阵的幂与逆"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`D=\operatorname{diag}(A,B)`}</M>，其中
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}2&0\\0&3\end{pmatrix},\qquad B=\begin{pmatrix}1&1\\0&1\end{pmatrix}.`}</Eq>
            <p>求 <M>{String.raw`D^{2}`}</M> 与 <M>{String.raw`D^{-1}`}</M>。</p>
          </>
        }
        idea={
          <>
            <M>D</M> 是 4 阶分块对角矩阵；对角块分别取幂、分别求逆，非对角零块保持为零。先算 <M>{String.raw`A^2,A^{-1},B^2,B^{-1}`}</M>，再拼回去。
          </>
        }
        solution={
          <>
            <p>
              <strong>幂：</strong>
            </p>
            <Eq>{String.raw`D^{2}=\operatorname{diag}(A^{2},B^{2})=\operatorname{diag}\left(\begin{pmatrix}4&0\\0&9\end{pmatrix},\begin{pmatrix}1&2\\0&1\end{pmatrix}\right).`}</Eq>
            <p>
              <strong>逆：</strong><M>{String.raw`|A|=6\ne0`}</M>，<M>{String.raw`|B|=1\ne0`}</M>，所以两块都可逆，且
            </p>
            <Eq>{String.raw`A^{-1}=\begin{pmatrix}\frac12&0\\0&\frac13\end{pmatrix},\qquad B^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix},`}</Eq>
            <Eq>{String.raw`D^{-1}=\operatorname{diag}(A^{-1},B^{-1})=\begin{pmatrix}\frac12&0&0&0\\0&\frac13&0&0\\0&0&1&-1\\0&0&0&1\end{pmatrix}.`}</Eq>
            <p>
              乘回 <M>{String.raw`DD^{-1}=E_4`}</M> 即可验证。
            </p>
          </>
        }
        keyPoint={
          <>
            分块对角矩阵：<strong>幂逐块取、逆逐块求、行列式逐块乘</strong>；前提是对角块都是方阵，求逆时每块都可逆。
          </>
        }
        pitfall={
          <>
            把 <M>D</M> 的逆写成“所有元素取倒数”；或忘记非对角块是零块，把结果拼成普通矩阵。分块对角矩阵的非对角块始终保持为零块。
          </>
        }
        method={
          <>
            遇到分块对角矩阵，先把每个对角小块单独处理，再按原位置拼回；不要展开成 4 阶逐元素计算。
          </>
        }
      />

      <Example
        label="例 2.28"
        title="分块三角矩阵的逆与行列式"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`M=\begin{pmatrix}A&B\\O&C\end{pmatrix}`}</M>，其中
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad B=I_2,\quad C=\begin{pmatrix}2&0\\0&2\end{pmatrix}.`}</Eq>
            <p>求 <M>{String.raw`|M|`}</M> 与 <M>{String.raw`M^{-1}`}</M>，并验证。</p>
          </>
        }
        idea={
          <>
            <M>A,C</M> 都可逆（<M>|A|=1</M>、<M>|C|=4</M>），可直接套分块三角矩阵的逆公式；<M>{String.raw`B=I_2`}</M> 让右上角的计算更简单。
          </>
        }
        solution={
          <>
            <p>
              <strong>先算各块：</strong>
            </p>
            <Eq>{String.raw`A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix},\qquad C^{-1}=\begin{pmatrix}\frac12&0\\0&\frac12\end{pmatrix},\qquad B=I_2.`}</Eq>
            <p>
              于是
            </p>
            <Eq>{String.raw`-A^{-1}BC^{-1}=-A^{-1}C^{-1}=-\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}\frac12&0\\0&\frac12\end{pmatrix}=\begin{pmatrix}-\frac12&\frac12\\0&-\frac12\end{pmatrix}.`}</Eq>
            <p>
              所以
            </p>
            <Eq>{String.raw`M^{-1}=\begin{pmatrix}A^{-1}&-A^{-1}BC^{-1}\\O&C^{-1}\end{pmatrix}=\left(\begin{array}{cc|cc}1&-1&-\frac12&\frac12\\0&1&0&-\frac12\\\hline 0&0&\frac12&0\\0&0&0&\frac12\end{array}\right).`}</Eq>
            <p>
              <strong>行列式：</strong><M>{String.raw`|M|=|A||C|=1\times4=4`}</M>。
            </p>
            <p>
              <strong>验证：</strong>按块乘 <M>{String.raw`MM^{-1}`}</M>：左上 <M>{String.raw`AA^{-1}=I_2`}</M>；右上块为{' '}
              <M>{String.raw`A(-A^{-1}BC^{-1})+BC^{-1}`}</M>，利用 <M>{String.raw`AA^{-1}=I_2`}</M> 化简得 <M>{String.raw`-BC^{-1}+BC^{-1}=O`}</M>；左下为{' '}
              <M>O</M>；右下 <M>{String.raw`CC^{-1}=I_2`}</M>。所以确实是 <M>{String.raw`M^{-1}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            分块上三角 <M>{String.raw`M=\begin{pmatrix}A&B\\O&C\end{pmatrix}`}</M> 可逆时：
            <M>{String.raw`M^{-1}=\begin{pmatrix}A^{-1}&-A^{-1}BC^{-1}\\O&C^{-1}\end{pmatrix}`}</M>，且 <M>{String.raw`|M|=|A||C|`}</M>。
            注意右上角是“负号 + 左乘 <M>{String.raw`A^{-1}`}</M> + 右乘 <M>{String.raw`C^{-1}`}</M>”，顺序不能乱。
          </>
        }
        pitfall={
          <>
            把右上角写成 <M>{String.raw`-B^{-1}A^{-1}`}</M> 或漏掉负号；或把分块三角的逆当作分块对角来处理（右上角不是零块）。记不清时，按块乘回验证最快。
          </>
        }
        method={
          <>
            分块三角求逆：<strong>先确认对角块可逆 → 按公式写 → 按块乘回验证</strong>；求行列式直接“对角块行列式相乘”。
          </>
        }
      />

      <BlockMatrixLab />

      <ExamNote title="分块矩阵：得分点与易错点">
        <p>
          <strong>尺寸先写：</strong>做分块乘法前，先在草稿上标出每块的“行数 × 列数”，确认 <M>A</M> 的列分块 = <M>B</M> 的行分块；只要有一个内块不能乘，整体就没有定义。
        </p>
        <p>
          <strong>顺序不能换：</strong><M>{String.raw`C_{ij}=\sum_k A_{ik}B_{kj}`}</M> 中 <M>{String.raw`A_{ik}`}</M> 必须在左、<M>{String.raw`B_{kj}`}</M> 在右；块不是数，不能交换。
        </p>
        <p>
          <strong>转置双重：</strong>块位置转置 + 每块转置；<M>{String.raw`A^{T}`}</M> 的块行数/列数也要随之互换。
        </p>
        <p>
          <strong>常见结构：</strong>分块对角（幂、逆、行列式逐块）、分块三角（逆的右上角公式、行列式相乘）；它们能大幅减少高阶矩阵的计算量。
        </p>
      </ExamNote>

      <Pitfall title="分块矩阵的三个常见错误">
        <ul>
          <li>
            <strong>只交换块、不转置块内：</strong>分块转置是 <M>{String.raw`A^{T}=(A_{ji}^{T})`}</M>，两步都要做。
          </li>
          <li>
            <strong>块顺序随便换：</strong><M>{String.raw`A_{11}B_{12}`}</M> 不能写成 <M>{String.raw`B_{12}A_{11}`}</M>；块乘法仍受矩阵乘法不交换的约束。
          </li>
          <li>
            <strong>忘记零块：</strong>分块对角矩阵的乘法结果仍是对角块与非对角零块；不要把零块“算没了”或把非对角块随便填数。
          </li>
        </ul>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          分块矩阵会在第四章大显身手：把线性方程组的增广矩阵 <M>{String.raw`[A\mid \boldsymbol{b}]`}</M> 作行变换，就是分块地处理系数与常数项；在第五章，分块对角化会把矩阵拆成特征子空间的直和。
          它与 §2.2 的矩阵乘法、§2.3 的逆矩阵是同一套规则在“块”这个层级上的重演。
        </p>
      </Connection>

      <KeyTakeaway
        title="§2.4 带走这五点"
        points={[
          <>
            分块是组织方式，不是新运算：横竖切几刀，把大矩阵分成若干子块；同一矩阵可以有不同的分块方式。
          </>,
          <>
            分块加法/数乘要求对应块同型；分块转置是“块位置转置 + 每块转置”：<M>{String.raw`A^{T}=(A_{ji}^{T})`}</M>。
          </>,
          <>
            分块乘法：<M>{String.raw`A`}</M> 的列分块必须与 <M>B</M> 的行分块一致；<M>{String.raw`C_{ij}=\sum_k A_{ik}B_{kj}`}</M>，块顺序不能交换。
          </>,
          <>
            分块对角：<M>{String.raw`D^n=\operatorname{diag}(A_i^n)`}</M>，<M>{String.raw`D^{-1}=\operatorname{diag}(A_i^{-1})`}</M>，<M>{String.raw`|D|=\prod|A_i|`}</M>（各块可逆/为方阵时）。
          </>,
          <>
            分块上三角 <M>{String.raw`M=\begin{pmatrix}A&B\\O&C\end{pmatrix}`}</M>：可逆时 <M>{String.raw`M^{-1}=\begin{pmatrix}A^{-1}&-A^{-1}BC^{-1}\\O&C^{-1}\end{pmatrix}`}</M>，<M>{String.raw`|M|=|A||C|`}</M>。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.4"
        title="分块矩阵：五道题检查尺寸与转置"
        intro="先标块尺寸，再动手；做错的题回到分块转置与分块乘法的例题重算。"
        questions={questions}
      />
    </>
  );
}
