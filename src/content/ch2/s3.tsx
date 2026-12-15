import {
  AdjugatePipelineFigure,
  InverseAsReverseFigure,
  InvertibilityMapFigure,
} from '@/components/figures/ch2-s3-figures';
import { AdjugateLab } from '@/components/interactive/AdjugateLab';
import { InverseLab } from '@/components/interactive/InverseLab';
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
/*  随堂检验 · §2.3                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s3-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念辨析',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，则下列说法中<strong>错误</strong>的是（　）。
      </>
    ),
    options: [
      <>
        <M>A</M> 可逆的充要条件是 <M>{String.raw`|A|\ne0`}</M>。
      </>,
      <>
        若同阶方阵 <M>A,B</M> 满足 <M>{String.raw`AB=E`}</M>，则 <M>{String.raw`BA=E`}</M>。
      </>,
      <>
        若 <M>A</M> 可逆，则 <M>{String.raw`|A^*|=|A|^2`}</M>。
      </>,
      <>
        若 <M>{String.raw`|A|=0`}</M>，则 <M>{String.raw`A^*=O`}</M>。
      </>,
    ],
    correct: 3,
    explanation: (
      <>
        <p>
          A、B、C 都正确：可逆 <M>{String.raw`\iff |A|\ne0`}</M>；同阶方阵若 <M>{String.raw`AB=E`}</M>，由{' '}
          <M>{String.raw`|A||B|=1`}</M> 可知 <M>A</M> 可逆，从而 <M>{String.raw`BA=E`}</M>；对 3 阶方阵，{' '}
          <M>{String.raw`|A^*|=|A|^{3-1}=|A|^2`}</M>。
        </p>
        <p>
          D 错：<M>{String.raw`|A|=0`}</M> 只说明 <M>A</M> 不可逆，并不说明所有代数余子式都为 0。例如{' '}
          <M>{String.raw`A=\operatorname{diag}(1,1,0)`}</M>，<M>{String.raw`|A|=0`}</M>，但{' '}
          <M>{String.raw`A^*=\operatorname{diag}(0,0,1)\ne O`}</M>，且 <M>{String.raw`AA^*=O=|A|E`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“<M>{String.raw`|A|=0`}</M>”误读成“所有元素/代数余子式都为 0”。<M>{String.raw`|A|=0`}</M> 只表示 <M>A</M>{' '}
        不可逆；<M>{String.raw`A^*`}</M> 完全可能非零，只是它也不可逆。
      </>
    ),
  },
  {
    id: 'ch2-s3-q2',
    type: 'single',
    layer: 'L1',
    tag: '运算性质',
    prompt: (
      <>
        设 <M>A,B</M> 均为 <M>n</M> 阶可逆矩阵，则下列等式中<strong>不一定成立</strong>的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>
      </>,
      <>
        <M>{String.raw`(A+B)^{-1}=A^{-1}+B^{-1}`}</M>
      </>,
      <>
        <M>{String.raw`(A^{T})^{-1}=(A^{-1})^{T}`}</M>
      </>,
      <>
        <M>{String.raw`(A^{-1})^{-1}=A`}</M>
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          A 是“穿脱顺序相反”：先穿 <M>B</M> 再穿 <M>A</M>，脱的时候先脱 <M>A</M>；C 是转置与求逆可交换；D 是求逆的
          对合性。它们都成立。
        </p>
        <p>
          B 不一定成立：取 <M>{String.raw`A=B=E`}</M>，则左边 <M>{String.raw`(2E)^{-1}=\frac12E`}</M>，右边{' '}
          <M>{String.raw`E+E=2E`}</M>，两者不等。更根本的是，<M>{String.raw`A+B`}</M> 甚至未必可逆。
        </p>
      </>
    ),
    pitfall: (
      <>
        把数的分配律 <M>{String.raw`(a+b)^{-1}=a^{-1}+b^{-1}`}</M> 误搬到矩阵上；矩阵求逆不满足“和”的分配律，只满足乘积的“反序”律。
      </>
    ),
  },
  {
    id: 'ch2-s3-q3',
    type: 'boolean',
    layer: 'L2',
    tag: '判定',
    prompt: (
      <>
        设 <M>A,B</M> 为同阶方阵。若 <M>{String.raw`AB=E`}</M>，则一定有 <M>{String.raw`BA=E`}</M>。
      </>
    ),
    answer: true,
    explanation: (
      <>
        <p>
          由 <M>{String.raw`AB=E`}</M> 取行列式得 <M>{String.raw`|A||B|=|E|=1`}</M>，故 <M>{String.raw`|A|\ne0`}</M>，
          <M>A</M> 可逆。设 <M>{String.raw`A^{-1}`}</M> 存在，在 <M>{String.raw`AB=E`}</M> 两边左乘 <M>{String.raw`A^{-1}`}</M>，
          得 <M>{String.raw`B=A^{-1}`}</M>；于是 <M>{String.raw`BA=A^{-1}A=E`}</M>。
        </p>
        <p>
          <strong>注意：</strong>“同阶方阵”不可省略。取 <M>{String.raw`A=\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}`}</M>（<M>{String.raw`2\times3`}</M>）、
          <M>{String.raw`B=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}`}</M>（<M>{String.raw`3\times2`}</M>），则 <M>{String.raw`AB=E_2`}</M>，
          但 <M>{String.raw`BA=\operatorname{diag}(1,1,0)\ne E_3`}</M>。所以非方阵不能套用“一边的逆就是逆”。
        </p>
      </>
    ),
    pitfall: (
      <>
        只记结论“<M>{String.raw`AB=E\Rightarrow BA=E`}</M>”，忘记前提是<strong>同阶方阵</strong>；非方阵时定义都不同。
      </>
    ),
  },
  {
    id: 'ch2-s3-q4',
    type: 'numeric',
    layer: 'L2',
    tag: '伴随与行列式',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=2`}</M>，则 <M>{String.raw`|A^*|=`}</M>（填数值）。
      </>
    ),
    answer: 4,
    prefix: <M>{String.raw`|A^*|=`}</M>,
    answerText: <>4</>,
    explanation: (
      <>
        <p>
          由 <M>{String.raw`AA^*=|A|E`}</M> 取行列式：<M>{String.raw`|A||A^*|=|A|^3`}</M>。因为 <M>{String.raw`|A|=2\ne0`}</M>，两边除以{' '}
          2，得 <M>{String.raw`|A^*|=|A|^2=4`}</M>。
        </p>
        <p>一般地，<M>n</M> 阶方阵满足 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>（<M>{String.raw`n\ge2`}</M>）。</p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`|A^*|`}</M> 误写成 <M>{String.raw`|A|`}</M>（把伴随矩阵当成原矩阵）或 <M>{String.raw`|A|^n`}</M>；指数是{' '}
        <M>{String.raw`n-1`}</M>。
      </>
    ),
  },
  {
    id: 'ch2-s3-q5',
    type: 'matrix',
    layer: 'L2',
    tag: '二阶求逆',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&1\end{pmatrix}`}</M>，求 <M>{String.raw`A^{-1}`}</M>。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [1, -1],
      [-1, 2],
    ],
    prefix: <M>{String.raw`A^{-1}=`}</M>,
    explanation: (
      <>
        <p>
          先算 <M>{String.raw`|A|=2\cdot1-1\cdot1=1\ne0`}</M>，所以可逆。用二阶公式：
        </p>
        <Eq>{String.raw`A^{-1}=\frac{1}{|A|}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\frac11\begin{pmatrix}1&-1\\-1&2\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}.`}</Eq>
        <p>
          验证：<M>{String.raw`AA^{-1}=\begin{pmatrix}2&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&2\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=E`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        二阶伴随矩阵是“主对角线互换、副对角线变号”，即 <M>{String.raw`\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M>；不要漏掉除以{' '}
        <M>{String.raw`|A|`}</M>，也不要把 <M>{String.raw`a,d`}</M> 的位置搞反。
      </>
    ),
  },
  {
    id: 'ch2-s3-q6',
    type: 'multiNumeric',
    layer: 'L3',
    tag: '行列式综合',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=-2`}</M>。则 <M>{String.raw`|A^*|=`}</M>，
        <M>{String.raw`|A^{-1}|=`}</M>。
      </>
    ),
    blanks: [
      { answer: 4, prefix: <M>{String.raw`|A^*|=`}</M>, placeholder: '填数值' },
      { answer: -0.5, prefix: <M>{String.raw`|A^{-1}|=`}</M>, placeholder: '可填分数' },
    ],
    explanation: (
      <>
        <p>
          <M>{String.raw`|A^*|=|A|^{n-1}=(-2)^2=4`}</M>；<M>{String.raw`|A^{-1}|=|A|^{-1}=-\frac12`}</M>。
        </p>
        <p>
          也可以由 <M>{String.raw`AA^*=(-2)E`}</M> 取行列式：<M>{String.raw`(-2)|A^*|=(-2)^3=-8`}</M>，所以{' '}
          <M>{String.raw`|A^*|=4`}</M>；由 <M>{String.raw`AA^{-1}=E`}</M> 得 <M>{String.raw`|A||A^{-1}|=1`}</M>，所以{' '}
          <M>{String.raw`|A^{-1}|=-\frac12`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        <M>{String.raw`|A^*|`}</M> 中指数是 <M>{String.raw`n-1=2`}</M>，别算成 <M>{String.raw`|A|^3`}</M>；<M>{String.raw`|A^{-1}|`}</M>{' '}
        是 <M>{String.raw`|A|`}</M> 的倒数，不是相反数。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 3                                                          */
/* ------------------------------------------------------------------ */

export function Section3() {
  return (
    <>
      <BigQuestion>
        如果矩阵 <M>A</M> 表示“把输入变成输出”的操作，那么有没有一个矩阵能把这个操作<strong>倒回去</strong>？
        为什么 <M>{String.raw`|A|`}</M> 一旦等于 0，这个“倒带键”就必然失效？
      </BigQuestion>

      <p className="lead">
        行列式回答“这个变换把空间伸缩了多少倍”，逆矩阵回答“怎样把变换撤销”。两者在 <M>{String.raw`AA^*=|A|E`}</M>{' '}
        这一条式子里会合。它既是第一章余子式与展开定理的延续，也是期中考试最爱考的综合点。
      </p>

      <p>
        先看一个最具体的问题。设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&1\end{pmatrix}`}</M>，它把向量{' '}
        <M>{String.raw`\boldsymbol{x}`}</M> 变成 <M>{String.raw`A\boldsymbol{x}`}</M>。如果已知输出{' '}
        <M>{String.raw`\boldsymbol{y}=A\boldsymbol{x}`}</M>，能不能反过来求 <M>{String.raw`\boldsymbol{x}`}</M>？
        这个问题可以写成矩阵方程 <M>{String.raw`A\boldsymbol{x}=\boldsymbol{y}`}</M>。在第一章，我们用克拉默法则解它；现在，我们想找一个<strong>矩阵</strong>{' '}
        <M>{String.raw`A^{-1}`}</M>，使得 <M>{String.raw`\boldsymbol{x}=A^{-1}\boldsymbol{y}`}</M> 对一切{' '}
        <M>{String.raw`\boldsymbol{y}`}</M> 同时成立。这个矩阵就是 <M>A</M> 的逆矩阵。
      </p>

      <h3>一、从“反向操作”说起：逆矩阵的定义</h3>

      <p>
        把“先做 <M>A</M>，再做 <M>B</M>”记作 <M>{String.raw`BA`}</M>（注意：按照复合函数的记法，<M>B</M> 在左边、先作用的是右边的{' '}
        <M>A</M>）。如果做完之后回到了原地，就应当有 <M>{String.raw`BA=E`}</M>；反过来，“先做 <M>B</M> 再做 <M>A</M>”也回到原地，即{' '}
        <M>{String.raw`AB=E`}</M>。这就是逆矩阵定义中为什么要求<strong>两个方向</strong>都等于单位矩阵。
      </p>

      <Definition label="定义 2.3.1" title="逆矩阵">
        <p>
          设 <M>A</M> 是 <M>n</M> 阶方阵。若存在 <M>n</M> 阶方阵 <M>B</M>，使得
        </p>
        <Eq>{String.raw`AB=BA=E,`}</Eq>
        <p>
          则称 <M>A</M> 是<strong>可逆矩阵</strong>（或<strong>非奇异矩阵</strong>），称 <M>B</M> 为 <M>A</M> 的<strong>逆矩阵</strong>，记作{' '}
          <M>{String.raw`A^{-1}`}</M>。若这样的 <M>B</M> 不存在，则称 <M>A</M> 是<strong>不可逆矩阵</strong>（或<strong>奇异矩阵</strong>）。
        </p>
      </Definition>

      <p>
        注意，定义只对<strong>方阵</strong>说“可逆”。对长方形矩阵，虽然有时也能定义左逆或右逆，但那不是本节讨论的逆矩阵，考试中写{' '}
        <M>{String.raw`A^{-1}`}</M> 前必须先确认 <M>A</M> 是方阵。
      </p>

      <Theorem label="定理 2.3.1" title="逆矩阵若存在，则唯一">
        <p>
          若 <M>A</M> 可逆，则它的逆矩阵唯一。
        </p>
        <p>
          <strong>证明：</strong>设 <M>B,C</M> 都是 <M>A</M> 的逆矩阵，即 <M>{String.raw`AB=BA=E`}</M> 且{' '}
          <M>{String.raw`AC=CA=E`}</M>。于是
        </p>
        <Eq>{String.raw`B=BE=B(AC)=(BA)C=EC=C.`}</Eq>
        <p>所以逆矩阵只有一个，记作 <M>{String.raw`A^{-1}`}</M> 是合理的。</p>
      </Theorem>

      <p>
        证明里只用了结合律与单位矩阵，这正是“先做 <M>A</M> 再做 <M>B</M>”与“先做 <M>A</M> 再做 <M>C</M>”都回到原处的直接后果。
        但唯一性并不等于存在性：<strong>存在性</strong>才是求逆的核心。先看最容易处理的二阶情形。
      </p>

      <Theorem label="定理 2.3.2" title="二阶矩阵的逆矩阵公式">
        <p>
          设 <M>{String.raw`A=\begin{pmatrix}a&b\\c&d\end{pmatrix}`}</M>。若 <M>{String.raw`\Delta=ad-bc\ne0`}</M>，则
        </p>
        <Eq>{String.raw`A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix};`}</Eq>
        <p>
          若 <M>{String.raw`ad-bc=0`}</M>，则 <M>A</M> 不可逆。
        </p>
        <p>
          <strong>验证：</strong>记 <M>{String.raw`A^*=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M>，直接相乘：
        </p>
        <Eq>{String.raw`AA^*=\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}=(ad-bc)E.`}</Eq>
        <p>
          同理 <M>{String.raw`A^*A=(ad-bc)E`}</M>。当 <M>{String.raw`\Delta=ad-bc\ne0`}</M> 时，两边同时除以 <M>\Delta</M>，得{' '}
          <M>{String.raw`A\left(\frac1\Delta A^*\right)=\left(\frac1\Delta A^*\right)A=E`}</M>，所以 <M>{String.raw`A^{-1}=\frac1\Delta A^*`}</M>。
          当 <M>{String.raw`\Delta=0`}</M> 时，为什么不可逆？若存在 <M>B</M> 使 <M>{String.raw`AB=E`}</M>，取行列式得{' '}
          <M>{String.raw`\Delta\cdot|B|=1`}</M>，与 <M>{String.raw`\Delta=0`}</M> 矛盾（这一步用到下文的 <M>{String.raw`|AB|=|A||B|`}</M>）。
        </p>
      </Theorem>

      <p>
        这个公式值得单独记牢：<strong>主对角线互换，副对角线变号，再除以行列式</strong>。二阶矩阵的所有求逆题，几乎都可以先套公式、再验算。
      </p>

      <Example
        label="例 2.17"
        title="二阶求逆：先算行列式，再交换变号"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&2\end{pmatrix}`}</M>，判断 <M>A</M> 是否可逆；若可逆，求{' '}
              <M>{String.raw`A^{-1}`}</M> 并验证 <M>{String.raw`AA^{-1}=E`}</M>。
            </p>
          </>
        }
        idea={
          <>
            先算 <M>{String.raw`|A|`}</M>；非零才可逆。再用二阶公式：主对角线上的 <M>2,2</M> 互换，副对角线上的{' '}
            <M>1,1</M> 变号，最后除以 <M>{String.raw`|A|`}</M>。
          </>
        }
        solution={
          <>
            <p>
              <M>{String.raw`|A|=2\cdot2-1\cdot1=3\ne0`}</M>，所以 <M>A</M> 可逆。
            </p>
            <Eq>{String.raw`A^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=\begin{pmatrix}\frac23&-\frac13\\-\frac13&\frac23\end{pmatrix}.`}</Eq>
            <p>验证：</p>
            <Eq>{String.raw`AA^{-1}=\begin{pmatrix}2&1\\1&2\end{pmatrix}\begin{pmatrix}\frac23&-\frac13\\-\frac13&\frac23\end{pmatrix}=\begin{pmatrix}\frac43-\frac13&-\frac23+\frac23\\\frac23-\frac23&-\frac13+\frac43\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=E.`}</Eq>
            <p>
              同理可验 <M>{String.raw`A^{-1}A=E`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`|A|\ne0`}</M> 是可逆的“开关”；<M>{String.raw`A^{-1}`}</M> 的每个元素都带上因子{' '}
            <M>{String.raw`\frac1{|A|}`}</M>。
          </>
        }
        pitfall={
          <>
            不要写成 <M>{String.raw`\begin{pmatrix}2&-1\\-1&2\end{pmatrix}`}</M> 而漏掉 <M>{String.raw`\frac13`}</M>；也不要把符号加到主对角线上。
          </>
        }
        method={
          <>
            二阶求逆四步：<strong>算行列式 → 主对调 → 副变号 → 除以行列式</strong>，最后乘回去验算。
          </>
        }
      />

      <Figure
        label="图 2.7"
        caption={
          <>
            逆矩阵是“反向操作”：沿着 <M>A</M> 走到 <M>{String.raw`A\boldsymbol{x}`}</M>，再沿 <M>{String.raw`A^{-1}`}</M>{' '}
            走回来；两个方向都回到原处，才叫逆矩阵。单位矩阵 <M>E</M> 对应“什么都没做”。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.7 逆矩阵是反向操作（窄屏可左右滑动）">
          <InverseAsReverseFigure />
        </div>
      </Figure>

      <InverseLab />

      <h3>二、余子式回顾：从 M<sub>ij</sub> 到 A<sub>ij</sub></h3>

      <p>
        二阶公式里的 <M>{String.raw`\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M> 其实不是偶然：它正是 <M>A</M> 的<strong>伴随矩阵</strong>。为了看清
        三阶、四阶的情形，我们先把第一章的余子式、代数余子式请回来，并把三个最容易混淆的对象排在一张表里。
      </p>

      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>对象</th>
              <th>记号</th>
              <th>它是什么</th>
              <th>怎么得到</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>余子式</td>
              <td><M>{String.raw`M_{ij}`}</M></td>
              <td>一个数</td>
              <td>划去第 <M>i</M> 行、第 <M>j</M> 列，剩下行列式</td>
            </tr>
            <tr>
              <td>代数余子式</td>
              <td><M>{String.raw`A_{ij}`}</M></td>
              <td>一个带符号的数</td>
              <td><M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M></td>
            </tr>
            <tr>
              <td>伴随矩阵</td>
              <td><M>{String.raw`A^*`}</M></td>
              <td>一个矩阵</td>
              <td>把 <M>{String.raw`A_{ij}`}</M> 排成矩阵后<strong>转置</strong>：<M>{String.raw`(A^*)_{ij}=A_{ji}`}</M></td>
            </tr>
          </tbody>
        </table>
      </div>

      <Definition label="定义 2.3.2" title="伴随矩阵">
        <p>
          设 <M>{String.raw`A=(a_{ij})_{n\times n}`}</M>（<M>{String.raw`n\ge2`}</M>），<M>{String.raw`A_{ij}`}</M> 是元素{' '}
          <M>{String.raw`a_{ij}`}</M> 的代数余子式。称矩阵
        </p>
        <Eq>{String.raw`A^*=\begin{pmatrix}A_{11}&A_{21}&\cdots&A_{n1}\\A_{12}&A_{22}&\cdots&A_{n2}\\\vdots&\vdots&\ddots&\vdots\\A_{1n}&A_{2n}&\cdots&A_{nn}\end{pmatrix}=(A_{ij})^{T}`}</Eq>
        <p>
          为 <M>A</M> 的<strong>伴随矩阵</strong>。约定：1 阶方阵 <M>A=(a)</M> 的伴随矩阵为 <M>{String.raw`A^*=(1)`}</M>，这样 <M>{String.raw`AA^*=|A|E`}</M> 对 <M>n=1</M> 也成立。
        </p>
      </Definition>

      <p>
        请特别注意两件事。第一，<M>{String.raw`A^*`}</M> 的第 <M>i</M> 行第 <M>j</M> 列元素是 <M>{String.raw`A_{ji}`}</M>，不是{' '}
        <M>{String.raw`A_{ij}`}</M>——<strong>转置</strong>这一步千万不能省。第二，<M>{String.raw`A^*`}</M> 本身是矩阵，只有给它取行列式{' '}
        <M>{String.raw`|A^*|`}</M> 才得到一个数；不要写“<M>{String.raw`A^*`}</M> 等于某一行列式”。
      </p>

      <Figure
        label="图 2.8"
        caption={
          <>
            伴随矩阵的生成：先把每个<strong>数</strong> <M>{String.raw`A_{ij}`}</M> 算出来，再按“行列互换”放到{' '}
            <M>{String.raw`A^*`}</M> 中。例子中 <M>{String.raw`A_{12}=20`}</M>，所以它出现在 <M>{String.raw`A^*`}</M> 的第 2 行第 1 列。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.8 伴随矩阵生成流程（窄屏可左右滑动）">
          <AdjugatePipelineFigure />
        </div>
      </Figure>

      <p>
        现在做一次完整的 3 阶计算，看看“余子式 → 代数余子式 → 转置”在数字上究竟怎样落地。
      </p>

      <Example
        label="例 2.18"
        title="计算 3 阶矩阵的伴随矩阵"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&1&1\\0&2&2\\0&1&2\end{pmatrix}`}</M>。求 <M>{String.raw`|A|`}</M>、代数余子式矩阵与伴随矩阵{' '}
              <M>{String.raw`A^*`}</M>，并验证 <M>{String.raw`AA^*=|A|E`}</M>。
            </p>
          </>
        }
        idea={
          <>
            3 阶有 9 个代数余子式，逐个算会慢。先观察：第 1 列后两个元素为 0，按第 1 列展开可得 <M>{String.raw`|A|`}</M>；再按
            “划去第 <M>i</M> 行第 <M>j</M> 列 → 求 2 阶行列式 → 乘符号”的顺序算 9 个 <M>{String.raw`A_{ij}`}</M>，填成代数余子式矩阵后转置。
          </>
        }
        solution={
          <>
            <p>
              <strong>先算行列式：</strong>按第 1 列展开：
            </p>
            <Eq>{String.raw`|A|=1\cdot\begin{vmatrix}2&2\\1&2\end{vmatrix}=1\cdot(4-2)=2.`}</Eq>
            <p>
              <strong>再算代数余子式：</strong>按行列出（每行写 <M>{String.raw`M_{ij}`}</M>、符号与 <M>{String.raw`A_{ij}`}</M>）：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{11}&=+\begin{vmatrix}2&2\\1&2\end{vmatrix}=2,&
A_{12}&=-\begin{vmatrix}0&2\\0&2\end{vmatrix}=0,&
A_{13}&=+\begin{vmatrix}0&2\\0&1\end{vmatrix}=0,\\
A_{21}&=-\begin{vmatrix}1&1\\1&2\end{vmatrix}=-1,&
A_{22}&=+\begin{vmatrix}1&1\\0&2\end{vmatrix}=2,&
A_{23}&=-\begin{vmatrix}1&1\\0&1\end{vmatrix}=-1,\\
A_{31}&=+\begin{vmatrix}1&1\\2&2\end{vmatrix}=0,&
A_{32}&=-\begin{vmatrix}1&1\\0&2\end{vmatrix}=-2,&
A_{33}&=+\begin{vmatrix}1&1\\0&2\end{vmatrix}=2.
\end{aligned}`}</Eq>
            <p>
              代数余子式矩阵为 <M>{String.raw`\begin{pmatrix}2&0&0\\-1&2&-1\\0&-2&2\end{pmatrix}`}</M>。转置得伴随矩阵
            </p>
            <Eq>{String.raw`A^*=\begin{pmatrix}2&-1&0\\0&2&-2\\0&-1&2\end{pmatrix}.`}</Eq>
            <p>
              <strong>验证：</strong>
            </p>
            <Eq>{String.raw`AA^*=\begin{pmatrix}1&1&1\\0&2&2\\0&1&2\end{pmatrix}\begin{pmatrix}2&-1&0\\0&2&-2\\0&-1&2\end{pmatrix}=\begin{pmatrix}2&0&0\\0&2&0\\0&0&2\end{pmatrix}=2E=|A|E.`}</Eq>
            <p>
              同理 <M>{String.raw`A^*A=2E`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            伴随矩阵的定义是“代数余子式矩阵的转置”，所以 <M>{String.raw`A^*`}</M> 的元素下标与 <M>{String.raw`A_{ij}`}</M> 的行列下标正好互换：{' '}
            <M>{String.raw`(A^*)_{ij}=A_{ji}`}</M>。
          </>
        }
        pitfall={
          <>
            直接把代数余子式按原位置排成矩阵（忘记转置）是最常见的错；此外 <M>{String.raw`A_{ij}`}</M> 前的符号由{' '}
            <M>{String.raw`(-1)^{i+j}`}</M> 决定，与元素本身的正负无关。
          </>
        }
        method={
          <>
            3 阶伴随矩阵：<strong>一排余子式、二定符号、三填矩阵、四转置</strong>；最后用 <M>{String.raw`AA^*=|A|E`}</M> 抽查一个元素即可发现多数错误。
          </>
        }
      />

      <AdjugateLab />

      <h3>三、伴随矩阵恒等式与逆矩阵公式</h3>

      <p>
        为什么偏偏要把代数余子式<strong>转置</strong>后排成 <M>{String.raw`A^*`}</M>？因为只有转置之后，<M>{String.raw`A`}</M> 的第 <M>i</M> 行与{' '}
        <M>{String.raw`A^*`}</M> 的第 <M>i</M> 列相乘，才会把“按第 <M>i</M> 行展开”的式子完整地凑出来。
      </p>

      <Theorem label="定理 2.3.3" title="伴随矩阵恒等式">
        <p>
          对任意 <M>n</M> 阶方阵 <M>A</M>（<M>{String.raw`n\ge2`}</M>），都有
        </p>
        <Eq>{String.raw`AA^*=A^*A=|A|E.`}</Eq>
        <p>
          <strong>证明思路：</strong>看 <M>{String.raw`AA^*`}</M> 的第 <M>i</M> 行第 <M>j</M> 列元素：
        </p>
        <Eq>{String.raw`(AA^*)_{ij}=\sum_{k=1}^{n}a_{ik}(A^*)_{kj}=\sum_{k=1}^{n}a_{ik}A_{jk}.`}</Eq>
        <p>
          当 <M>i=j</M> 时，这就是“按第 <M>i</M> 行展开”的公式，等于 <M>{String.raw`|A|`}</M>；当 <M>i\ne j</M> 时，它是把第{' '}
          <M>i</M> 行元素与第 <M>j</M> 行的代数余子式相乘再相加，等于把 <M>A</M> 的第 <M>j</M> 行替换成第 <M>i</M> 行后所得行列式，两行相同，
          值为 0。合起来就是 <M>{String.raw`|A|E`}</M>。同理 <M>{String.raw`A^*A=|A|E`}</M>。
        </p>
      </Theorem>

      <Insight title="为什么转置后正好凑成展开式">
        <p>
          代数余子式 <M>{String.raw`A_{jk}`}</M> 本来“属于”第 <M>j</M> 行第 <M>k</M> 列的位置。把 <M>{String.raw`A_{jk}`}</M>{' '}
          放到 <M>{String.raw`A^*`}</M> 的第 <M>k</M> 行第 <M>j</M> 列后，<M>{String.raw`A`}</M> 的第 <M>i</M> 行与{' '}
          <M>{String.raw`A^*`}</M> 的第 <M>j</M> 列相乘，正好取到 <M>{String.raw`a_{i1}A_{j1}+\cdots+a_{in}A_{jn}`}</M>：
          <M>i=j</M> 时是按行展开，<M>i\ne j</M> 时是“异乘变零”。转置不是装饰，而是让矩阵乘法对上展开式。
        </p>
      </Insight>

      <p>
        有了 <M>{String.raw`AA^*=|A|E`}</M>，逆矩阵公式几乎自动出现：只要 <M>{String.raw`|A|\ne0`}</M>，两边除以{' '}
        <M>{String.raw`|A|`}</M>，就得到
      </p>

      <Theorem label="定理 2.3.4" title="伴随矩阵求逆公式与可逆判定">
        <p>
          设 <M>A</M> 为 <M>n</M> 阶方阵。则
        </p>
        <Eq>{String.raw`A\text{ 可逆}\iff |A|\ne0,`}</Eq>
        <p>且当 <M>A</M> 可逆时，</p>
        <Eq>{String.raw`A^{-1}=\frac{1}{|A|}A^*.`}</Eq>
        <p>
          <strong>证明：</strong>若 <M>{String.raw`|A|\ne0`}</M>，由 <M>{String.raw`AA^*=A^*A=|A|E`}</M> 得
        </p>
        <Eq>{String.raw`A\left(\frac{1}{|A|}A^*\right)=\left(\frac{1}{|A|}A^*\right)A=E,`}</Eq>
        <p>
          所以 <M>A</M> 可逆，且 <M>{String.raw`A^{-1}=\frac{1}{|A|}A^*`}</M>。反过来，若 <M>A</M> 可逆，设逆矩阵为 <M>B</M>，则{' '}
          <M>{String.raw`AB=E`}</M>；两边取行列式，并用定理 2.3.6 <M>{String.raw`|AB|=|A||B|`}</M>，得 <M>{String.raw`|A||B|=1`}</M>，故{' '}
          <M>{String.raw`|A|\ne0`}</M>。
        </p>
      </Theorem>

      <Example
        label="例 2.19"
        title="含参数的可逆条件，以及 a = 0 时的逆矩阵"
        tag="含参数"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}a&1&1\\1&a&1\\1&1&a\end{pmatrix}`}</M>。
            </p>
            <p>（1）问 <M>a</M> 取何值时 <M>A</M> 可逆？</p>
            <p>（2）当 <M>a=0</M> 时，求 <M>{String.raw`A^{-1}`}</M>。</p>
          </>
        }
        idea={
          <>
            （1）可逆 <M>{String.raw`\iff |A|\ne0`}</M>，先算 <M>{String.raw`|A|`}</M> 并因式分解；（2）<M>a=0</M> 时先用伴随矩阵或行变换求{' '}
            <M>{String.raw`A^*`}</M>，再用 <M>{String.raw`A^{-1}=A^*/|A|`}</M>。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>各行元素之和都为 <M>a+2</M>。作 <M>{String.raw`c_1\leftarrow c_1+c_2+c_3`}</M> 并提公因子，再作{' '}
              <M>{String.raw`r_2-r_1,\ r_3-r_1`}</M>：
            </p>
            <Eq>{String.raw`|A|=(a+2)\begin{vmatrix}1&1&1\\1&a&1\\1&1&a\end{vmatrix}=(a+2)\begin{vmatrix}1&1&1\\0&a-1&0\\0&0&a-1\end{vmatrix}=(a+2)(a-1)^2.`}</Eq>
            <p>
              所以 <M>A</M> 可逆 <M>{String.raw`\iff a\ne1`}</M> 且 <M>{String.raw`a\ne-2`}</M>。
            </p>
            <p>
              <strong>（2）</strong>当 <M>a=0</M> 时，<M>{String.raw`A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}`}</M>，{' '}
              <M>{String.raw`|A|=2`}</M>。逐个算代数余子式：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{11}&=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1,& A_{12}&=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=1,& A_{13}&=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1,\\
A_{21}&=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=1,& A_{22}&=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1,& A_{23}&=-\begin{vmatrix}0&1\\1&1\end{vmatrix}=1,\\
A_{31}&=\begin{vmatrix}1&1\\0&1\end{vmatrix}=1,& A_{32}&=-\begin{vmatrix}0&1\\1&1\end{vmatrix}=1,& A_{33}&=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1.
\end{aligned}`}</Eq>
            <p>
              代数余子式矩阵是对称的，所以 <M>{String.raw`A^*=\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}`}</M>。于是
            </p>
            <Eq>{String.raw`A^{-1}=\frac{1}{2}\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}.`}</Eq>
            <p><strong>验证：</strong></p>
            <Eq>{String.raw`AA^*=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}=\begin{pmatrix}2&0&0\\0&2&0\\0&0&2\end{pmatrix}=2E.`}</Eq>
            <p>
              所以 <M>{String.raw`A\cdot\frac12A^*=E`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数可逆题的标准流程：<strong>算行列式 → 因式分解 → 令其非零 → 写条件</strong>。求逆时把数值代入，再套{' '}
            <M>{String.raw`A^{-1}=A^*/|A|`}</M>。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`|A|=(a+2)(a-1)^2`}</M> 的非零条件写成“<M>a\ne1</M>”而漏掉 <M>a\ne-2</M>；也不要忘记{' '}
            <M>{String.raw`(a-1)^2`}</M> 在 <M>a=1</M> 时为 0。含参数题必须把每个因子都讨论到。
          </>
        }
        method={
          <>
            各行和相等时，先“各列加到第 1 列”提出公因子；这是第一章就练过的结构识别，在含参数 3 阶题里同样好用。
          </>
        }
      />

      <h3>四、逆矩阵的性质与行列式关系</h3>

      <p>
        逆矩阵的运算性质几乎都遵循一个原则：<strong>先看顺序，再看是否可逆</strong>。其中“乘积的逆”最容易被写反。
      </p>

      <Theorem label="定理 2.3.5" title="逆矩阵的运算性质">
        <p>设 <M>A,B</M> 均为 <M>n</M> 阶可逆矩阵，<M>k\ne0</M>，则：</p>
        <ol className="steps">
          <li>
            <M>{String.raw`(A^{-1})^{-1}=A`}</M>；
          </li>
          <li>
            <M>{String.raw`(kA)^{-1}=\frac1kA^{-1}`}</M>；
          </li>
          <li>
            <M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>；
          </li>
          <li>
            <M>{String.raw`(A^{T})^{-1}=(A^{-1})^{T}`}</M>；
          </li>
          <li>
            <M>{String.raw`|A^{-1}|=|A|^{-1}`}</M>，<M>{String.raw`|A^*|=|A|^{n-1}`}</M>（<M>{String.raw`n\ge2`}</M>）。
          </li>
        </ol>
        <p>
          <strong>证明（3）：</strong>计算
        </p>
        <Eq>{String.raw`(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AEA^{-1}=AA^{-1}=E,`}</Eq>
        <p>
          同理可验 <M>{String.raw`(B^{-1}A^{-1})(AB)=E`}</M>，所以 <M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>。
        </p>
        <p>
          <strong>证明（5）中的 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>：</strong>对 <M>{String.raw`AA^*=|A|E`}</M> 取行列式，得 <M>{String.raw`|A||A^*|=|A|^n`}</M>。
          当 <M>{String.raw`|A|\ne0`}</M> 时，两边除以 <M>{String.raw`|A|`}</M> 即得。当 <M>{String.raw`|A|=0`}</M>（<M>{String.raw`n\ge2`}</M>）时，<M>{String.raw`AA^*=O`}</M>；
          若 <M>{String.raw`|A^*|\ne0`}</M>，则 <M>{String.raw`A^*`}</M> 可逆，两边右乘 <M>{String.raw`(A^*)^{-1}`}</M> 得 <M>A=O</M>，从而 <M>{String.raw`A^*=O`}</M>，与 <M>{String.raw`|A^*|\ne0`}</M> 矛盾。故 <M>{String.raw`|A^*|=0=|A|^{n-1}`}</M>。其余留作读者按定义验证。
        </p>
      </Theorem>

      <p>
        对于行列式，先补上一条在第一章没有证明、但在第二章反复使用的乘法公式。它的完整证明要用到 §2.5.3 的初等矩阵，这里先把它作为定理陈述，
        并用二阶情形与对角情形验证；学完初等矩阵后回看，会明白它为什么成立。
      </p>

      <Theorem label="定理 2.3.6" title="乘积的行列式">
        <p>
          设 <M>A,B</M> 均为 <M>n</M> 阶方阵，则
        </p>
        <Eq>{String.raw`|AB|=|A||B|.`}</Eq>
        <p>
          <strong>二阶验证：</strong>设 <M>{String.raw`A=\begin{pmatrix}a&b\\c&d\end{pmatrix}`}</M>，
          <M>{String.raw`B=\begin{pmatrix}e&f\\g&h\end{pmatrix}`}</M>，直接展开 <M>{String.raw`|AB|`}</M> 并整理，可得{' '}
          <M>{String.raw`|AB|=(ad-bc)(eh-fg)=|A||B|`}</M>。
        </p>
        <p>
          <strong>对角验证：</strong>若 <M>{String.raw`A=\operatorname{diag}(a_1,\dots,a_n)`}</M>、<M>{String.raw`B=\operatorname{diag}(b_1,\dots,b_n)`}</M>，
          则 <M>{String.raw`AB=\operatorname{diag}(a_1b_1,\dots,a_nb_n)`}</M>，故 <M>{String.raw`|AB|=\prod a_ib_i=(\prod a_i)(\prod b_i)=|A||B|`}</M>。一般 <M>n</M> 的证明见 §2.5.3。
        </p>
      </Theorem>

      <Theorem label="定理 2.3.7" title="同阶方阵：一边的逆就是逆">
        <p>
          设 <M>A,B</M> 为 <M>n</M> 阶方阵。若 <M>{String.raw`AB=E`}</M>，则 <M>{String.raw`BA=E`}</M>，从而 <M>A,B</M> 互为逆矩阵。
        </p>
        <p>
          <strong>证明：</strong>由 <M>{String.raw`AB=E`}</M> 取行列式，得 <M>{String.raw`|A||B|=1`}</M>，所以 <M>{String.raw`|A|\ne0`}</M>。由定理 2.3.4，<M>A</M> 可逆。
          在 <M>{String.raw`AB=E`}</M> 两边左乘 <M>{String.raw`A^{-1}`}</M>，得 <M>{String.raw`B=A^{-1}`}</M>，于是 <M>{String.raw`BA=A^{-1}A=E`}</M>。
        </p>
        <p>
          <strong>为什么强调“同阶方阵”：</strong>若 <M>A</M> 是 <M>{String.raw`m\times n`}</M>、<M>B</M> 是 <M>{String.raw`n\times m`}</M>，则 <M>{String.raw`AB=E_m`}</M>{' '}
          与 <M>{String.raw`BA=E_n`}</M> 是两个不同阶的单位矩阵；当 <M>{String.raw`m\ne n`}</M> 时它们不可能相等，逆矩阵概念也不适用。
        </p>
      </Theorem>

      <p>
        用定理 2.3.6 和 <M>{String.raw`AA^*=|A|E`}</M>，就能推出两个考试常用的行列式公式。
      </p>

      <Example
        label="例 2.20"
        title="伴随、逆与行列式：一条恒等式串起来"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=2`}</M>。求：
              <br />
              （1）<M>{String.raw`|A^*|`}</M>；（2）<M>{String.raw`|A^{-1}|`}</M>；（3）<M>{String.raw`|(2A)^{-1}|`}</M>；
              <br />
              （4）<M>{String.raw`\bigl||A|A^*\bigr|`}</M>。
            </p>
          </>
        }
        idea={
          <>
            把“矩阵的逆/伴随”转成“行列式的乘除”：（1）对 <M>{String.raw`AA^*=|A|E`}</M> 取行列式；（2）对 <M>{String.raw`AA^{-1}=E`}</M>{' '}
            取行列式；（3）先用 <M>{String.raw`(kA)^{-1}=\frac1kA^{-1}`}</M>，再用 <M>{String.raw`|kA|=k^n|A|`}</M>；（4）把{' '}
            <M>{String.raw`|A|`}</M> 看成数，用数乘行列式 <M>{String.raw`|kA|=k^n|A|`}</M>。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>对 <M>{String.raw`AA^*=|A|E`}</M> 两边取行列式（<M>n=3</M>）：
              <M>{String.raw`|A||A^*|=|A|^3`}</M>。因 <M>{String.raw`|A|=2\ne0`}</M>，得{' '}
              <M>{String.raw`|A^*|=|A|^2=4`}</M>。
            </p>
            <p>
              <strong>（2）</strong>对 <M>{String.raw`AA^{-1}=E`}</M> 取行列式：<M>{String.raw`|A||A^{-1}|=1`}</M>，故{' '}
              <M>{String.raw`|A^{-1}|=\frac12`}</M>。
            </p>
            <p>
              <strong>（3）</strong><M>{String.raw`(2A)^{-1}=\frac12A^{-1}`}</M>，所以
            </p>
            <Eq>{String.raw`|(2A)^{-1}|=\left|\frac12A^{-1}\right|=\left(\frac12\right)^3|A^{-1}|=\frac18\cdot\frac12=\frac1{16}.`}</Eq>
            <p>
              <strong>（4）</strong>因为 <M>{String.raw`|A|=2`}</M> 是一个数，<M>{String.raw`|A|A^*=2A^*`}</M>。于是
            </p>
            <Eq>{String.raw`\bigl||A|A^*\bigr|=|2A^*|=2^3|A^*|=8\cdot4=32.`}</Eq>
            <p>也可直接用公式：</p>
            <Eq>{String.raw`\bigl||A|A^*\bigr|=|A|^n|A^*|=|A|^n|A|^{n-1}=|A|^{2n-1}=2^5=32.`}</Eq>
          </>
        }
        keyPoint={
          <>
            把矩阵等式<strong>取行列式</strong>，就把“矩阵的逆/伴随”变成“数的乘除”；把数乘矩阵的因子提出行列式时，要按阶数乘方：
            <M>{String.raw`|kA|=k^n|A|`}</M>。
          </>
        }
        pitfall={
          <>
            （3）里先把 <M>{String.raw`(2A)^{-1}`}</M> 错写成 <M>{String.raw`2A^{-1}`}</M>，或提出 <M>{String.raw`\frac12`}</M> 时忘记乘{' '}
            <M>{String.raw`\left(\frac12\right)^3`}</M>；（4）里把 <M>{String.raw`|A|`}</M> 误当作矩阵，忘记 <M>{String.raw`|A|A^*`}</M>{' '}
            是“数乘矩阵”。
          </>
        }
        method={
          <>
            遇到 <M>{String.raw`|A^*|`}</M>、<M>{String.raw`|A^{-1}|`}</M>、<M>{String.raw`|kA|`}</M>、<M>{String.raw`||A|A^*|`}</M>{' '}
            这类“套娃”题：<strong>先认外层是矩阵还是数，再决定用 <M>{String.raw`|kA|=k^n|A|`}</M> 还是 <M>{String.raw`|AB|=|A||B|`}</M></strong>。
          </>
        }
      />

      <h3>五、矩阵方程：先化简，再左右乘对</h3>

      <p>
        矩阵方程和普通方程最大的区别是：<strong>不能随便除，也不能随便交换顺序</strong>。解方程的第一步永远是把含未知矩阵 <M>X</M> 的项归到一边，
        把已知矩阵的项归到另一边；第二步再看 <M>X</M> 左边还是右边乘着矩阵，决定左乘还是右乘逆矩阵。
      </p>

      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>方程</th>
              <th>化法</th>
              <th>解（在所需矩阵可逆时）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><M>{String.raw`AX=B`}</M></td>
              <td>左边乘 <M>{String.raw`A^{-1}`}</M></td>
              <td><M>{String.raw`X=A^{-1}B`}</M></td>
            </tr>
            <tr>
              <td><M>{String.raw`XA=B`}</M></td>
              <td>右边乘 <M>{String.raw`A^{-1}`}</M></td>
              <td><M>{String.raw`X=BA^{-1}`}</M></td>
            </tr>
            <tr>
              <td><M>{String.raw`AXB=C`}</M></td>
              <td>先左乘 <M>{String.raw`A^{-1}`}</M>，再右乘 <M>{String.raw`B^{-1}`}</M></td>
              <td><M>{String.raw`X=A^{-1}CB^{-1}`}</M></td>
            </tr>
            <tr>
              <td><M>{String.raw`AX+B=C`}</M></td>
              <td>先移项成 <M>{String.raw`AX=C-B`}</M></td>
              <td><M>{String.raw`X=A^{-1}(C-B)`}</M></td>
            </tr>
            <tr>
              <td><M>{String.raw`AX=A+BX`}</M></td>
              <td>移项成 <M>{String.raw`(A-B)X=A`}</M></td>
              <td><M>{String.raw`X=(A-B)^{-1}A`}</M>（若 <M>{String.raw`A-B`}</M> 可逆）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Example
        label="例 2.21"
        title="AX = B 与 XA = B：左右乘的差别"
        tag="基础"
        problem={
          <>
            <p>解下列矩阵方程：</p>
            <p>
              （1）<M>{String.raw`AX=B`}</M>，其中 <M>{String.raw`A=\begin{pmatrix}2&1\\1&1\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}1&0\\2&1\end{pmatrix}`}</M>；
            </p>
            <p>
              （2）<M>{String.raw`XA=B`}</M>，其中 <M>{String.raw`A=\begin{pmatrix}1&2\\0&1\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}3&4\\1&2\end{pmatrix}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            （1）<M>X</M> 在 <M>A</M> 的右边，两边同时<strong>左乘</strong> <M>{String.raw`A^{-1}`}</M>；（2）<M>X</M> 在{' '}
            <M>A</M> 的左边，两边同时<strong>右乘</strong> <M>{String.raw`A^{-1}`}</M>。先确认 <M>{String.raw`|A|\ne0`}</M>。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong><M>{String.raw`|A|=2\cdot1-1\cdot1=1\ne0`}</M>，所以 <M>A</M> 可逆，且{' '}
              <M>{String.raw`A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}`}</M>。两边左乘 <M>{String.raw`A^{-1}`}</M>：
            </p>
            <Eq>{String.raw`X=A^{-1}B=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}-1&-1\\3&2\end{pmatrix}.`}</Eq>
            <p>
              验证：<M>{String.raw`AX=\begin{pmatrix}2&1\\1&1\end{pmatrix}\begin{pmatrix}-1&-1\\3&2\end{pmatrix}=\begin{pmatrix}1&0\\2&1\end{pmatrix}=B`}</M>。
            </p>
            <p>
              <strong>（2）</strong><M>{String.raw`|A|=1\ne0`}</M>，<M>{String.raw`A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}`}</M>。两边右乘{' '}
              <M>{String.raw`A^{-1}`}</M>：
            </p>
            <Eq>{String.raw`X=BA^{-1}=\begin{pmatrix}3&4\\1&2\end{pmatrix}\begin{pmatrix}1&-2\\0&1\end{pmatrix}=\begin{pmatrix}3&-2\\1&0\end{pmatrix}.`}</Eq>
            <p>
              验证：<M>{String.raw`XA=\begin{pmatrix}3&-2\\1&0\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}=B`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            要消去 <M>X</M> 左边的矩阵，就左乘它的逆；要消去 <M>X</M> 右边的矩阵，就右乘它的逆。<M>AX=B</M> 两边左乘 <M>{String.raw`A^{-1}`}</M>，<M>XA=B</M> 两边右乘 <M>{String.raw`A^{-1}`}</M>；<strong>左乘与右乘不能互换</strong>。
          </>
        }
        pitfall={
          <>
            （1）里写成 <M>{String.raw`X=BA^{-1}`}</M>，或（2）里写成 <M>{String.raw`X=A^{-1}B`}</M>，都会把顺序弄反；做完一定代回原方程检验。
          </>
        }
        method={
          <>
            矩阵方程三步：<strong>移项 → 提公因子（注意左右）→ 乘逆矩阵</strong>；含未知矩阵的两项在等式两边时，先全部移到同一边。
          </>
        }
      />

      <p>
        考试里更常见的是“先配项、提公因子，再求逆”的题。它的关键不是硬算，而是把等式改写成“一个已知矩阵 × 一个含 <M>B</M> 的矩阵 = 数乘单位矩阵”
        的形状。
      </p>

      <Example
        label="例 2.22"
        title="由 AB = 4A + 3B 提取公因子求 B"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}4&1\\2&3\end{pmatrix}`}</M>，<M>B</M> 为二阶方阵，且满足
            </p>
            <Eq>{String.raw`AB=4A+3B.`}</Eq>
            <p>
              求 <M>B</M>。
            </p>
          </>
        }
        idea={
          <>
            把含 <M>B</M> 的项都移到左边：<M>{String.raw`AB-3B=4A`}</M>。注意 <M>{String.raw`AB`}</M> 与{' '}
            <M>{String.raw`3B`}</M> 中 <M>B</M> 都在右边，所以可以提<strong>右</strong>公因子：<M>{String.raw`(A-3E)B=4A`}</M>。
            也可以两边加 <M>12E</M> 配成 <M>{String.raw`(A-3E)(B-4E)=12E`}</M>。两条路都先要验证 <M>{String.raw`A-3E`}</M> 可逆。
          </>
        }
        solution={
          <>
            <p>
              <strong>方法一（提右公因子）：</strong>由 <M>{String.raw`AB-3B=4A`}</M> 得
            </p>
            <Eq>{String.raw`(A-3E)B=4A,\qquad A-3E=\begin{pmatrix}1&1\\2&0\end{pmatrix},\quad |A-3E|=-2\ne0.`}</Eq>
            <p>
              所以 <M>{String.raw`A-3E`}</M> 可逆，且 <M>{String.raw`(A-3E)^{-1}=\frac{1}{-2}\begin{pmatrix}0&-1\\-2&1\end{pmatrix}=\begin{pmatrix}0&\frac12\\1&-\frac12\end{pmatrix}`}</M>。
              两边左乘 <M>{String.raw`(A-3E)^{-1}`}</M>：
            </p>
            <Eq>{String.raw`B=4(A-3E)^{-1}A=4\begin{pmatrix}0&\frac12\\1&-\frac12\end{pmatrix}\begin{pmatrix}4&1\\2&3\end{pmatrix}=\begin{pmatrix}0&2\\4&-2\end{pmatrix}\begin{pmatrix}4&1\\2&3\end{pmatrix}=\begin{pmatrix}4&6\\12&-2\end{pmatrix}.`}</Eq>
            <p>
              <strong>方法二（配项）：</strong>两边加 <M>12E</M>：
            </p>
            <Eq>{String.raw`AB-4A-3B+12E=12E\quad\Longrightarrow\quad (A-3E)(B-4E)=12E.`}</Eq>
            <p>
              所以 <M>{String.raw`B-4E=12(A-3E)^{-1}=\begin{pmatrix}0&6\\12&-6\end{pmatrix}`}</M>，从而{' '}
              <M>{String.raw`B=\begin{pmatrix}4&6\\12&-2\end{pmatrix}`}</M>。两种方法结果一致。
            </p>
            <p><strong>检验：</strong></p>
            <Eq>{String.raw`AB=\begin{pmatrix}4&1\\2&3\end{pmatrix}\begin{pmatrix}4&6\\12&-2\end{pmatrix}=\begin{pmatrix}28&22\\44&6\end{pmatrix},`}</Eq>
            <Eq>{String.raw`4A+3B=\begin{pmatrix}16&4\\8&12\end{pmatrix}+\begin{pmatrix}12&18\\36&-6\end{pmatrix}=\begin{pmatrix}28&22\\44&6\end{pmatrix},`}</Eq>
            <p>两者相等。</p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`AB-3B`}</M> 提的是<strong>右</strong>公因子 <M>B</M>，得 <M>{String.raw`(A-3E)B`}</M>；如果写成{' '}
            <M>{String.raw`B(A-3E)`}</M> 就错了。配项时加 <M>12E</M> 的目标是让左边恰好分解成两个矩阵的乘积。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`(A-3E)^{-1}A`}</M> 写成 <M>{String.raw`A(A-3E)^{-1}`}</M>（顺序不可交换）；或把配项写成{' '}
            <M>{String.raw`(A+3E)(B-2E)`}</M>（符号展开不对）。展开一遍 <M>{String.raw`(A-3E)(B-4E)`}</M>，逐项核对符号，最稳。
          </>
        }
        method={
          <>
            含 <M>{String.raw`AB=\alpha A+\beta B`}</M> 的题，通用配项是 <M>{String.raw`(A-\beta E)(B-\alpha E)=\alpha\beta E`}</M>（注意左右顺序与符号）；
            也可以先把含 <M>B</M> 的项归到一边提公因子。两种写法都要先验证相应矩阵可逆。
          </>
        }
      />

      <p>
        还有一种考研和期中都偏爱的“转置 + 行列式”综合题：条件里没有具体矩阵，只有 <M>{String.raw`A^{T}A`}</M> 与 <M>{String.raw`|A|`}</M>，
        却要求另一个矩阵的行列式。突破口是把 <M>{String.raw`A+2E`}</M> 与 <M>{String.raw`A^{T}A=4E`}</M> 凑成“乘积的转置”。
      </p>

      <Example
        label="例 2.23"
        title="由 AᵀA = 4E 与 |A| = −8 求 |A + 2E|"
        tag="综合"
        problem={
          <>
            <p>
              设 <M>A</M> 为 3 阶方阵，满足 <M>{String.raw`A^{T}A=4E`}</M>，且 <M>{String.raw`|A|=-8`}</M>。求{' '}
              <M>{String.raw`|A+2E|`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <p>
              已知的是 <M>{String.raw`A^{T}A`}</M>，要求的是 <M>{String.raw`A+2E`}</M>。把 <M>{String.raw`A^{T}`}</M> 乘进{' '}
              <M>{String.raw`(A+2E)`}</M>：
            </p>
            <Eq>{String.raw`A^{T}(A+2E)=A^{T}A+2A^{T}=4E+2A^{T}=2(2E+A^{T})=2(A+2E)^{T}.`}</Eq>
            <p>
              两边取行列式，左边出现 <M>{String.raw`|A^{T}|=|A|`}</M>，右边出现 <M>{String.raw`2^3|A+2E|`}</M>，于是得到一个关于{' '}
              <M>{String.raw`|A+2E|`}</M> 的方程。
            </p>
          </>
        }
        solution={
          <>
            <p>由 <M>{String.raw`A^{T}A=4E`}</M>，取行列式得 <M>{String.raw`|A^{T}||A|=|A|^2=4^3=64`}</M>，与{' '}
              <M>{String.raw`|A|=-8`}</M> 一致（<M>{String.raw`(-8)^2=64`}</M>）。</p>
            <p>计算：</p>
            <Eq>{String.raw`A^{T}(A+2E)=A^{T}A+2A^{T}=4E+2A^{T}=2(A+2E)^{T}.`}</Eq>
            <p>两边取行列式，并用 <M>{String.raw`|A^{T}|=|A|=-8`}</M>、<M>{String.raw`|2M|=2^3|M|`}</M>：</p>
            <Eq>{String.raw`|A^{T}|\,|A+2E|=|2(A+2E)^{T}|=2^3|A+2E|.`}</Eq>
            <p>代入 <M>{String.raw`|A^{T}|=-8`}</M>：</p>
            <Eq>{String.raw`-8|A+2E|=8|A+2E|\quad\Longrightarrow\quad 16|A+2E|=0\quad\Longrightarrow\quad |A+2E|=0.`}</Eq>
            <p>
              一个具体的例子是 <M>{String.raw`A=-2E`}</M>：它满足 <M>{String.raw`A^{T}A=4E`}</M> 且{' '}
              <M>{String.raw`|A|=(-2)^3=-8`}</M>，而 <M>{String.raw`A+2E=O`}</M>，行列式确实为 0。
            </p>
          </>
        }
        keyPoint={
          <>
            看到 <M>{String.raw`A^{T}A`}</M> 与 <M>{String.raw`A+kE`}</M> 同框，就尝试把 <M>{String.raw`A^{T}`}</M> 乘进去，凑出{' '}
            <M>{String.raw`A^{T}A+kA^{T}=k(kE+A^{T})`}</M>，再取行列式。
          </>
        }
        pitfall={
          <>
            右边 <M>{String.raw`|2(A+2E)^{T}|`}</M> 提出因子 2 时要乘 <M>{String.raw`2^3`}</M>；不要错写成 <M>2|A+2E|</M>。另外{' '}
            <M>{String.raw`|A^{T}|=|A|`}</M> 来自第一章，不要漏掉。
          </>
        }
        method={
          <>
            抽象矩阵行列式题的常用招式：<strong>凑乘积 → 取行列式 → 用 <M>{String.raw`|AB|=|A||B|`}</M> 与 <M>{String.raw`|kA|=k^n|A|`}</M> → 解方程</strong>。
          </>
        }
      />

      <p>
        最后，逆矩阵还经常和“矩阵多项式”一起考。题目不给具体矩阵，而是给一个满足多项式等式的矩阵 <M>A</M>；这时通常把常数项改成数乘单位矩阵，
        再提出 <M>A</M>。
      </p>

      <Example
        label="例 2.24"
        title="由 A² − 3A + 2E = O 判断可逆并求逆"
        tag="证明"
        problem={
          <>
            <p>
              设 <M>A</M> 为 <M>n</M> 阶方阵，且满足
            </p>
            <Eq>{String.raw`A^2-3A+2E=O.`}</Eq>
            <p>
              （1）证明 <M>A</M> 可逆，并求 <M>{String.raw`A^{-1}`}</M>；
              <br />
              （2）判断 <M>{String.raw`A-E`}</M> 与 <M>{String.raw`A-2E`}</M> 是否一定可逆，并说明理由。
            </p>
          </>
        }
        idea={
          <>
            （1）把等式写成 <M>{String.raw`A(\cdots)=E`}</M> 的形状：<M>{String.raw`A^2-3A=-2E`}</M>，即{' '}
            <M>{String.raw`A(3E-A)=2E`}</M>，所以 <M>{String.raw`A\cdot\frac12(3E-A)=E`}</M>。因为 <M>{String.raw`A`}</M> 与{' '}
            <M>{String.raw`3E-A`}</M> 都是 <M>A</M> 的多项式，它们可交换，所以另一边的乘积也为 <M>E</M>。
            <br />
            （2）因式分解：<M>{String.raw`(A-E)(A-2E)=A^2-3A+2E=O`}</M>。两个矩阵乘积为零，不能推出其中某个为零，所以不能直接说{' '}
            <M>{String.raw`A-E`}</M> 或 <M>{String.raw`A-2E`}</M> 可逆；用特例 <M>{String.raw`A=E`}</M>、<M>{String.raw`A=2E`}</M> 说明“不一定”。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>由 <M>{String.raw`A^2-3A+2E=O`}</M> 得
            </p>
            <Eq>{String.raw`A(3E-A)=3A-A^2=2E\quad\Longrightarrow\quad A\cdot\frac{3E-A}{2}=E.`}</Eq>
            <p>
              同理 <M>{String.raw`(3E-A)A=2E`}</M>，所以 <M>{String.raw`A\cdot\frac{3E-A}{2}=\frac{3E-A}{2}\cdot A=E`}</M>。由定义，
              <M>A</M> 可逆，且
            </p>
            <Eq>{String.raw`A^{-1}=\frac12(3E-A).`}</Eq>
            <p>
              <strong>（2）</strong>等式可因式分解为
            </p>
            <Eq>{String.raw`(A-E)(A-2E)=A^2-3A+2E=O.`}</Eq>
            <p>
              但 <M>{String.raw`A=E`}</M> 与 <M>{String.raw`A=2E`}</M> 都满足原等式：当 <M>{String.raw`A=E`}</M> 时{' '}
              <M>{String.raw`A-E=O`}</M> 不可逆；当 <M>{String.raw`A=2E`}</M> 时 <M>{String.raw`A-2E=O`}</M> 不可逆。所以{' '}
              <M>{String.raw`A-E`}</M> 与 <M>{String.raw`A-2E`}</M> 都<strong>不一定</strong>可逆（但 <M>A</M> 一定可逆）。
            </p>
          </>
        }
        keyPoint={
          <>
            由矩阵多项式 <M>{String.raw`f(A)=O`}</M> 证明 <M>A</M> 可逆，套路是<strong>把常数项移到右边，提出 <M>A</M>，凑成 <M>{String.raw`A(\cdots)=cE`}</M></strong>，
            再除以 <M>c</M>。若想证明 <M>{String.raw`A-kE`}</M> 可逆，需要凑出 <M>{String.raw`(A-kE)(\cdots)=cE`}</M>；仅有乘积为零不够。
          </>
        }
        pitfall={
          <>
            由 <M>{String.raw`(A-E)(A-2E)=O`}</M> 直接推出 <M>{String.raw`A=E`}</M> 或 <M>{String.raw`A=2E`}</M>，是把“零因子”当成数的性质；矩阵有零因子，
            并且 <M>{String.raw`A=E`}</M> 时确实使 <M>{String.raw`A-E=O`}</M>。
          </>
        }
        method={
          <>
            多项式等式证可逆：<strong>移常数项 → 提 <M>A</M> → 验证两边都等于 <M>E</M> → 读出逆矩阵</strong>。注意 <M>E</M> 不能写成数 1。
          </>
        }
      />

      <Figure
        label="图 2.9"
        caption={
          <>
            可逆性判定图：先算 <M>{String.raw`|A|`}</M>，非零才可逆；<M>{String.raw`AA^*=A^*A=|A|E`}</M>{' '}
            是对所有方阵都成立的“底层关系”。§2.5 会把可逆条件继续扩充为 <M>{String.raw`r(A)=n`}</M> 与“行等价于 <M>E</M>”。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.9 可逆性判定图（窄屏可左右滑动）">
          <InvertibilityMapFigure />
        </div>
      </Figure>

      <ExamNote title="可逆判定、伴随与行列式：三问三答">
        <p>
          <strong>问 1：能不能直接写 <M>{String.raw`A^{-1}=A^*/|A|`}</M>？</strong>先看 <M>{String.raw`|A|`}</M> 是否为零；只有在 <M>{String.raw`A`}</M>{' '}
          可逆（<M>{String.raw`|A|\ne0`}</M>）时才成立。计算题第一步永远是“算行列式，判可逆”。
        </p>
        <p>
          <strong>问 2：已知 <M>{String.raw`|A|`}</M>，如何快速求 <M>{String.raw`|A^*|`}</M> 与 <M>{String.raw`|A^{-1}|`}</M>？</strong>用{' '}
          <M>{String.raw`|A^*|=|A|^{n-1}`}</M>、<M>{String.raw`|A^{-1}|=|A|^{-1}`}</M>；遇到 <M>{String.raw`|kA|`}</M> 与{' '}
          <M>{String.raw`||A|A^*|`}</M>，先判断“外层是数乘矩阵还是矩阵乘积”，再决定用 <M>{String.raw`k^n`}</M> 还是 <M>{String.raw`|AB|=|A||B|`}</M>。
        </p>
        <p>
          <strong>问 3：矩阵方程先做什么？</strong>先把含 <M>X</M> 的项归到一边，能提公因子就提；再看 <M>X</M> 左边还是右边有矩阵，决定左乘还是右乘逆矩阵。
          <M>{String.raw`AX=B`}</M> 得 <M>{String.raw`X=A^{-1}B`}</M>，<M>{String.raw`XA=B`}</M> 得 <M>{String.raw`X=BA^{-1}`}</M>，顺序不能混。
        </p>
      </ExamNote>

      <Pitfall title="四个高频混淆点">
        <ul>
          <li>
            <strong>余子式 / 代数余子式 / 伴随矩阵：</strong><M>{String.raw`M_{ij}`}</M> 是数，<M>{String.raw`A_{ij}`}</M> 是带符号的数，
            <M>{String.raw`A^*`}</M> 是矩阵且经过转置；<M>{String.raw`(A^*)_{ij}=A_{ji}`}</M>。
          </li>
          <li>
            <strong>乘积的逆 / 乘积的转置：</strong><M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>，<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>，都要反序。
          </li>
          <li>
            <strong><M>{String.raw`AB=E`}</M> 与 <M>{String.raw`BA=E`}</M>：</strong>同阶方阵时二者等价（由 <M>{String.raw`|AB|=|A||B|`}</M> 推得），非方阵不适用。
          </li>
          <li>
            <strong><M>{String.raw`|A|=0`}</M> 与 <M>{String.raw`A^*=O`}</M>：</strong>前者只说明不可逆；<M>{String.raw`A^*`}</M> 可能非零，但仍不可逆。
          </li>
        </ul>
      </Pitfall>

      <Connection label="接下来会看到">
        <p>
          伴随矩阵与逆矩阵的性质在 §2.5 会获得新的解释：<M>{String.raw`|AB|=|A||B|`}</M> 将在初等矩阵之后得到完整证明；可逆条件会扩充为{' '}
          <M>{String.raw`A`}</M> 行等价于 <M>E</M>、<M>{String.raw`r(A)=n`}</M>，并给出 <M>{String.raw`[A|E]`}</M> 求逆的新方法。
          第三章会从向量组的角度重新解释“为什么可逆矩阵的列向量线性无关”；第四章则用逆矩阵和秩判定线性方程组的解。
        </p>
      </Connection>

      <KeyTakeaway
        title="§2.3 带走这五点"
        points={[
          <>
            逆矩阵是“反向操作”：<M>{String.raw`AB=BA=E`}</M>；方阵 <M>A</M> 可逆 <M>{String.raw`\iff|A|\ne0`}</M>，且{' '}
            <M>{String.raw`A^{-1}=A^*/|A|`}</M>。
          </>,
          <>
            伴随矩阵 <M>{String.raw`A^*`}</M> 是代数余子式矩阵的<strong>转置</strong>；恒等式 <M>{String.raw`AA^*=A^*A=|A|E`}</M>{' '}
            永远成立，<M>{String.raw`|A^*|=|A|^{n-1}`}</M>。
          </>,
          <>
            二阶求逆：<strong>主对调、副变号、除以行列式</strong>；三阶求逆：先算 <M>{String.raw`A^*`}</M> 再除以 <M>{String.raw`|A|`}</M>。
          </>,
          <>
            逆矩阵性质记住“反序”：<M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>，<M>{String.raw`(AB)^T=B^TA^T`}</M>；
            行列式与数乘：<M>{String.raw`|kA|=k^n|A|`}</M>、<M>{String.raw`|AB|=|A||B|`}</M>。
          </>,
          <>
            矩阵方程：先移项、提公因子，再看 <M>X</M> 左边还是右边有矩阵，决定左乘还是右乘逆矩阵；含参数时先讨论可逆条件。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.3"
        title="逆矩阵与伴随矩阵：六道题检查“能不能动笔”"
        intro="答案与解析在提交后出现；做错的题先看易错提醒，再回到对应例题重做一遍。"
        questions={questions}
      />
    </>
  );
}
