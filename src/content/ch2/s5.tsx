import {
  ElementaryMatrixFigure,
  InverseAugmentFlowFigure,
  RankEchelonFigure,
} from '@/components/figures/ch2-s5-figures';
import { RankLab } from '@/components/interactive/RankLab';
import { RowOpsInverseLab } from '@/components/interactive/RowOpsInverseLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
  BigQuestion,
  Connection,
  Corollary,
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
/*  随堂检验 · §2.5                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s5-q1',
    type: 'single',
    layer: 'L1',
    tag: '秩的概念',
    prompt: (
      <>
        设 <M>A</M> 为 <M>{String.raw`4\times5`}</M> 矩阵，且 <M>{String.raw`r(A)=3`}</M>，则下列说法中正确的是（　）。
      </>
    ),
    options: [
      <>
        <M>A</M> 的所有 3 阶子式都不等于 0。
      </>,
      <>
        <M>A</M> 至少有一个 3 阶子式不等于 0，且所有 4 阶子式都等于 0。
      </>,
      <>
        <M>A</M> 的每一行都非零。
      </>,
      <>
        <M>A</M> 至少有 3 个非零元素。
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          秩是“最高阶非零子式的阶数”：<M>{String.raw`r(A)=3`}</M> 表示存在一个 3 阶子式不为 0，而所有 4 阶子式（如果存在）都必须为 0；
          因为 <M>{String.raw`4\times5`}</M> 矩阵有 4 阶子式，所以它们全为 0。
        </p>
        <p>
          A 错：只要求<strong>至少一个</strong> 3 阶子式非零，不要求全部；C、D 更不是秩的定义，例如{' '}
          <M>{String.raw`\begin{pmatrix}1&2&3&4\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix}`}</M> 的秩为 1，非零元素有 4 个，非零行只有 1 行。
        </p>
      </>
    ),
    pitfall: (
      <>
        把秩理解成“非零元素个数”或“非零行数”；秩数的是最高阶非零子式的<strong>阶数</strong>，不是某个计数。
      </>
    ),
  },
  {
    id: 'ch2-s5-q2',
    type: 'matrix',
    layer: 'L2',
    tag: '初等矩阵',
    prompt: (
      <>
        写出 3 阶初等矩阵 <M>E</M>，使得 <M>EA</M> 表示对任意 3 行矩阵 <M>A</M> 作行变换{' '}
        <M>{String.raw`r_1\leftarrow r_1+2r_2`}</M>。
      </>
    ),
    rows: 3,
    cols: 3,
    answer: [
      [1, 2, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
    prefix: <M>{String.raw`E=`}</M>,
    explanation: (
      <>
        <p>
          对单位矩阵 <M>E_3</M> 作同样的行变换 <M>{String.raw`r_1\leftarrow r_1+2r_2`}</M>：第一行变为{' '}
          <M>{String.raw`(1,0,0)+2(0,1,0)=(1,2,0)`}</M>，其余两行不变，所以
        </p>
        <Eq>{String.raw`E=\begin{pmatrix}1&2&0\\0&1&0\\0&0&1\end{pmatrix}.`}</Eq>
        <p>
          验证：<M>{String.raw`EA`}</M> 的第 1 行 = <M>A</M> 第 1 行 + 2 倍第 2 行，其余两行不变，正是{' '}
          <M>{String.raw`r_1\leftarrow r_1+2r_2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>2</M> 写在第一列（<M>{String.raw`\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}`}</M>）会对应“<M>{String.raw`r_2\leftarrow r_2+2r_1`}</M>”；行变换{' '}
        <M>{String.raw`r_1\leftarrow r_1+2r_2`}</M> 要加在<strong>第 1 行</strong>上，所以 2 放在第 1 行第 2 列。
      </>
    ),
  },
  {
    id: 'ch2-s5-q3',
    type: 'boolean',
    layer: 'L1',
    tag: '初等变换',
    prompt: (
      <>
        对矩阵作一次初等行变换，可能改变矩阵的秩。
      </>
    ),
    answer: false,
    explanation: (
      <>
        <p>
          初等行变换不改变矩阵的秩：交换两行只重排子式；某行乘非零常数只让子式乘非零数；某行加另一行的倍数，要么保持子式不变，要么把子式拆成“原矩阵的两个子式之和”，
          不会凭空造出更高阶的非零子式，且操作可逆，所以秩既不增也不减。
        </p>
        <p>
          注意：<M>{String.raw`r_1\leftarrow r_1+kr_1`}</M> 这类“自己加自己的倍数”不是初等变换（也不是倍加定义中的“另一行”），不在讨论范围内。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“倍加操作”写成 <M>{String.raw`r_i\leftarrow r_i+kr_i`}</M>；定义要求“另一行”，且初等变换必须可逆。
      </>
    ),
  },
  {
    id: 'ch2-s5-q4',
    type: 'numeric',
    layer: 'L2',
    tag: '含参数',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&1&1\\1&2&3\\1&3&a\end{pmatrix}`}</M>。若 <M>{String.raw`r(A)=2`}</M>，则 <M>a</M> 的值为（填数值）。
      </>
    ),
    answer: 5,
    prefix: <M>{String.raw`a=`}</M>,
    placeholder: '填数值',
    answerNote: <>5</>,
    explanation: (
      <>
        <p>
          作 <M>{String.raw`r_2-r_1`}</M>、<M>{String.raw`r_3-r_1`}</M>，得
        </p>
        <Eq>{String.raw`\begin{pmatrix}1&1&1\\0&1&2\\0&2&a-1\end{pmatrix}.`}</Eq>
        <p>
          再作 <M>{String.raw`r_3-2r_2`}</M>，第 3 行变为 <M>{String.raw`(0,0,a-5)`}</M>。当 <M>a=5</M> 时第 3 行为零行，前两行不成比例，<M>{String.raw`r(A)=2`}</M>；当 <M>a\ne5</M> 时三个主元 <M>{String.raw`1,1,a-5`}</M> 都非零，<M>{String.raw`r(A)=3`}</M>。故 <M>a=5</M>。
        </p>
        <p>
          另法：<M>{String.raw`|A|=a-5`}</M>（按第 1 列或化上三角即得）。<M>{String.raw`r(A)=2`}</M> 要求 <M>{String.raw`|A|=0`}</M> 且存在非零 2 阶子式；<M>a=5</M> 时第 3 行 <M>{String.raw`=2r_2-r_1`}</M>，且 <M>{String.raw`\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\ne0`}</M>，秩恰为 2。
        </p>
      </>
    ),
    pitfall: (
      <>
        只令 <M>{String.raw`|A|=0`}</M> 就下结论不够：还要确认秩恰好为 2（不是 1）。本题 <M>a=5</M> 时前两行 <M>{String.raw`(1,1,1),(1,2,3)`}</M> 不成比例，秩确为 2。
      </>
    ),
  },
  {
    id: 'ch2-s5-q5',
    type: 'matrix',
    layer: 'L2',
    tag: '[A|E] 求逆',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&1&1\\1&2&1\\1&2&2\end{pmatrix}`}</M>。用初等行变换（<M>{String.raw`[A\mid E]\to[E\mid A^{-1}]`}</M>）求 <M>{String.raw`A^{-1}`}</M>，填入下面的 3×3 矩阵。
      </>
    ),
    rows: 3,
    cols: 3,
    answer: [
      [2, 0, -1],
      [-1, 1, 0],
      [0, -1, 1],
    ],
    prefix: <M>{String.raw`A^{-1}=`}</M>,
    explanation: (
      <>
        <p>只需作行变换，且左右两半同步：</p>
        <Eq>{String.raw`\begin{aligned}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&2&1&0&1&0\\1&2&2&0&0&1\end{array}\right)
&\xrightarrow{\substack{r_2-r_1\\r_3-r_1}}\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&0&-1&1&0\\0&1&1&-1&0&1\end{array}\right)\\
&\xrightarrow{r_3-r_2}\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&0&-1&1&0\\0&0&1&0&-1&1\end{array}\right)\\
&\xrightarrow{\substack{r_1-r_2\\r_1-r_3}}\left(\begin{array}{ccc|ccc}1&0&0&2&0&-1\\0&1&0&-1&1&0\\0&0&1&0&-1&1\end{array}\right).
\end{aligned}`}</Eq>
        <p>
          所以 <M>{String.raw`A^{-1}=\begin{pmatrix}2&0&-1\\-1&1&0\\0&-1&1\end{pmatrix}`}</M>。可乘回验证 <M>{String.raw`AA^{-1}=E`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        只能作行变换；混入列变换后右边就不再是 <M>{String.raw`A^{-1}`}</M>。<M>{String.raw`r_1-r_2`}</M> 与 <M>{String.raw`r_1-r_3`}</M> 都只改第 1 行，先后顺序不影响结果。
      </>
    ),
  },
  {
    id: 'ch2-s5-q6',
    type: 'multiple',
    layer: 'L3',
    tag: '秩的性质',
    prompt: (
      <>
        设 <M>A,B</M> 为同阶方阵，则下列说法正确的是（多选）：
      </>
    ),
    options: [
      <><M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。</>,
      <><M>{String.raw`r(A+B)\le r(A)+r(B)`}</M>。</>,
      <><M>{String.raw`r(A^{T})=r(A)`}</M>。</>,
      <><M>A</M> 可逆时 <M>{String.raw`r(AB)=r(B)`}</M>。</>,
      <><M>{String.raw`r(AB)=r(A)`}</M> 恒成立。</>,
    ],
    correct: [0, 1, 2, 3],
    answerNote: <>A、B、C、D（E 错）</>,
    explanation: (
      <>
        <p>
          A 是定理 2.5.1（6）；B 是定理 2.5.1（5）；C 是转置不改变秩；D 中 <M>A</M> 可逆，左乘 <M>A</M> 相当于若干次初等行变换，不改变 <M>B</M> 的秩。
        </p>
        <p>
          E 错：取 <M>A=E_n</M>、<M>B=O</M>，则 <M>{String.raw`AB=O`}</M>，<M>{String.raw`r(AB)=0`}</M>，而 <M>{String.raw`r(A)=n`}</M>，二者不等。一般只有 <M>{String.raw`r(AB)\le r(A)`}</M>，没有恒等号。
        </p>
      </>
    ),
    pitfall: (
      <>
        D 的前提“<M>A</M> 可逆”不能丢；E 是常见误记。乘法不等式只是上界，不要写成等号或反向。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 5                                                          */
/* ------------------------------------------------------------------ */

export function Section5() {
  return (
    <>
      <BigQuestion>
        一个矩阵里到底有多少“真正独立的信息”？为什么我们可以只做行变换、把矩阵化成阶梯形，然后数一数有几行非零，就得到这个数？
        它和第一章的行列式、§2.3 的可逆性又是什么关系？
      </BigQuestion>

      <p className="lead">
        行列式只对<strong>方阵</strong>说话，而且只回答“是不是满的”；矩阵的秩对任意形状的矩阵说话，回答“里面有多少独立信息”。
        它是第二章的收束点：把第一章的 k 阶子式、§2.3 的可逆判定、§2.2 的矩阵乘法放在同一张桌子上。
      </p>

      <p>
        先看一个现象。矩阵
      </p>
      <Eq>{String.raw`A=\begin{pmatrix}1&2&3&4\\2&4&6&8\\1&1&1&1\\1&2&0&1\end{pmatrix}`}</Eq>
      <p>
        有 4 行，但第 2 行是第 1 行的 2 倍，所以 4 阶子式 <M>{String.raw`|A|=0`}</M>；而第 1、3、4 行与第 1、2、3 列组成的三阶子式等于 3（不为 0）。
        真正“独立”的行只有 3 行，这个“3”就是秩。它不数非零元素，也不数非零行本身，而是数“最多能取出多少行、多少列，使它们的行列式不为 0”。下面把它严格化。
      </p>

      <h3>一、矩阵的秩：最高阶非零子式</h3>

      <p>
        第一章已经多次用到“从矩阵中取若干行、若干列作行列式”。给这种行列式一个名字：
      </p>

      <Definition label="定义 2.5.1" title="k 阶子式">
        <p>
          在 <M>{String.raw`m\times n`}</M> 矩阵 <M>A</M> 中，任取 <M>k</M> 行与 <M>k</M> 列（<M>{String.raw`1\le k\le\min\{m,n\}`}</M>），
          位于这些行与列交叉处的 <M>{String.raw`k^2`}</M> 个元素按原来的相对次序排成一个 <M>k</M> 阶行列式，称为 <M>A</M> 的一个{' '}
          <strong>k 阶子式</strong>。
        </p>
      </Definition>

      <p>
        例如，上面的 <M>A</M> 中取第 1、3、4 行与第 1、2、3 列，得到 3 阶子式
      </p>
      <Eq>{String.raw`\begin{vmatrix}1&2&3\\1&1&1\\1&2&0\end{vmatrix}=3\ne0,`}</Eq>
      <p>
        而取 4 行 4 列得到的 4 阶子式就是 <M>{String.raw`|A|`}</M>，它等于 0。因此 <M>A</M> 有非零 3 阶子式，却没有非零 4 阶子式。
      </p>

      <Definition label="定义 2.5.2" title="矩阵的秩">
        <p>
          矩阵 <M>A</M> 中最高阶非零子式的阶数，称为 <M>A</M> 的<strong>秩</strong>，记作 <M>{String.raw`r(A)`}</M>。若 <M>A</M> 的所有元素全为 0，
          规定 <M>{String.raw`r(A)=0`}</M>。规定 <M>{String.raw`r(O)=0`}</M>，这里 <M>O</M> 为任意零矩阵。
        </p>
      </Definition>

      <p>
        由定义立即得到两条“边界”：若 <M>A</M> 为 <M>{String.raw`m\times n`}</M>，则 <M>{String.raw`0\le r(A)\le\min\{m,n\}`}</M>；且 <M>{String.raw`r(A)=0\iff A=O`}</M>（秩为 0 表示所有 1 阶子式即元素都为 0）。并且
      </p>
      <Eq>{String.raw`r(A)=r(A^{T}).`}</Eq>
      <p>
        后一条成立是因为 <M>A</M> 的 <M>k</M> 阶子式转置后就是 <M>{String.raw`A^{T}`}</M> 的 <M>k</M> 阶子式，行列式不变。特别地，对 <M>n</M> 阶方阵：
      </p>
      <Eq>{String.raw`r(A)=n\iff |A|\ne0\iff A\text{ 可逆};`}</Eq>
      <p>
        因为 <M>n</M> 阶方阵唯一的 <M>n</M> 阶子式就是 <M>{String.raw`|A|`}</M>；而 <M>{String.raw`|A|\ne0\iff A`}</M> 可逆已在 §2.3 证明（稍后我们用初等矩阵再验证一次）。
        所以 <M>{String.raw`r(A)=n`}</M> 时称 <M>A</M> <strong>满秩</strong>，<M>{String.raw`r(A)<n`}</M> 时称 <M>A</M> <strong>降秩</strong>（奇异）；满秩就是“可逆”的另一种说法，<M>{String.raw`|A|=0`}</M> 等价于 <M>{String.raw`r(A)<n`}</M>。
      </p>

      <Figure
        label="图 2.12"
        caption={
          <>
            秩的两种读法：从子式看，<M>{String.raw`r(A)`}</M> 是最高阶非零子式的阶数；从行变换看，把 <M>A</M> 化成行阶梯形后，非零行的行数就是{' '}
            <M>{String.raw`r(A)`}</M>。图中 <M>A</M> 经初等行变换化为 3 个非零行的阶梯形，且确有非零 3 阶子式，所以 <M>{String.raw`r(A)=3`}</M>。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.12 秩与行阶梯形（窄屏可左右滑动）">
          <RankEchelonFigure />
        </div>
      </Figure>

      <Theorem label="定理 2.5.1" title="秩的基本性质">
        <p>
          设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，<M>k</M> 为常数。则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`0\le r(A)\le\min\{m,n\}`}</M>，且 <M>{String.raw`r(A)=0\iff A=O`}</M>；
          </li>
          <li>
            <M>{String.raw`r(A^{T})=r(A)`}</M>；
          </li>
          <li>
            若 <M>k\ne0</M>，则 <M>{String.raw`r(kA)=r(A)`}</M>；
          </li>
          <li>
            若 <M>A</M> 为 <M>n</M> 阶方阵，则 <M>A</M> 可逆 <M>{String.raw`\iff r(A)=n\iff |A|\ne0`}</M>；
          </li>
          <li>
            若 <M>A,B</M> 同型，则 <M>{String.raw`r(A+B)\le r(A)+r(B)`}</M>；
          </li>
          <li>
            若 <M>AB</M> 有意义，则 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。
          </li>
        </ol>
        <p>
          <strong>证明与说明：</strong>（1）中 <M>{String.raw`r(A)=0`}</M> 表示所有 1 阶子式（即元素）都为 0，故 <M>A=O</M>；上界与（2）（4）见上文。（3）若 <M>k\ne0</M>，则 <M>kA</M> 的任一 <M>t</M> 阶子式等于 <M>A</M> 的对应 <M>t</M> 阶子式的 <M>{String.raw`k^{t}`}</M> 倍，而 <M>{String.raw`k^{t}\ne0`}</M>，故非零子式的最高阶数不变。（5）（6）的证明要用到初等变换，放在 §2.5.2 末尾补证。
        </p>
        <p>
          <strong>直观理解：</strong><M>A+B</M> 的每一行是 <M>A</M> 与 <M>B</M> 对应行之和，不会超过两者“独立信息”的总和；<M>AB</M> 的每一列都是 <M>A</M> 的列向量的线性组合，每一行都是 <M>B</M> 的行向量的线性组合，因此不会产生新的独立方向。第三章会从“向量组的秩”再次解释这两条不等式。
        </p>
      </Theorem>

      <Insight title="秩到底在数什么">
        <p>
          把矩阵的每一行看成一个“信息包”。如果某一行可以由其他行加减倍乘得到，它就没有带来新信息。秩就是“最多能留下几个互不冗余的行”——
          等价地，最高能取到几阶非零子式。因为行列式不为 0 恰好意味着这 k 行（连同选出的 k 列）是“满的、没有塌掉”的。这个直觉到第三章会变成“行秩 = 列秩 = 矩阵的秩”。
        </p>
      </Insight>

      <h3>二、矩阵的初等变换</h3>

      <p>
        直接按“最高阶非零子式”的定义去求秩，对 4 阶、5 阶矩阵要检查很多子式，不现实。我们需要一套“把矩阵变简单、但不改变秩”的操作。
        第一章用交换、倍乘、倍加把行列式化三角；现在把这套操作搬到矩阵上。
      </p>

      <Definition label="定义 2.5.3" title="矩阵的初等变换">
        <p>对矩阵作下列三种操作，称为<strong>初等行变换</strong>：</p>
        <ol className="steps">
          <li>
            <strong>交换</strong>两行：记作 <M>{String.raw`r_i\leftrightarrow r_j`}</M>；
          </li>
          <li>
            某行乘非零常数 <M>k</M>：记作 <M>{String.raw`r_i\leftarrow kr_i\ (k\ne0)`}</M>；
          </li>
          <li>
            某行加另一行的 <M>k</M> 倍：记作 <M>{String.raw`r_i\leftarrow r_i+kr_j\ (i\ne j)`}</M>。
          </li>
        </ol>
        <p>
          把“行”换成“列”，得到<strong>初等列变换</strong>：<M>{String.raw`c_i\leftrightarrow c_j`}</M>、<M>{String.raw`c_i\leftarrow kc_i`}</M>、{' '}
          <M>{String.raw`c_i\leftarrow c_i+kc_j`}</M>。初等行变换与初等列变换统称<strong>初等变换</strong>。
        </p>
        <p>
          若 <M>A</M> 经有限次初等变换化为 <M>B</M>，则称 <M>A</M> 与 <M>B</M> <strong>等价</strong>，记作 <M>{String.raw`A\sim B`}</M>；只作初等行变换时，记作{' '}
          <M>{String.raw`A\overset{r}{\sim}B`}</M>。
        </p>
      </Definition>

      <p>
        注意三点。第一，三种操作都是<strong>可逆</strong>的：交换的逆是再交换一次，倍乘的逆是乘 <M>{String.raw`1/k`}</M>，倍加的逆是加 <M>{String.raw`-k`}</M> 倍。
        第二，倍加中“另一行”不能是本行；<M>{String.raw`r_i\leftarrow r_i+kr_i`}</M> 不是初等变换（它会把整行乘 <M>{String.raw`1+k`}</M>，甚至可能把非零行变成零行）。第三，在解线性方程组时只能用行变换，
        但求秩时行、列变换都可以用。
      </p>

      <Theorem label="定理 2.5.2" title="初等变换不改变秩">
        <p>
          若 <M>A</M> 经初等变换化为 <M>B</M>，则 <M>{String.raw`r(A)=r(B)`}</M>。
        </p>
        <p>
          <strong>证明思路（以“把第 j 行的 k 倍加到第 i 行”为例）：</strong>记操作后的矩阵为 <M>{String.raw`A'`}</M>。考察 <M>{String.raw`A'`}</M>{' '}
          的任一 <M>t</M> 阶子式：若它不含第 <M>i</M> 行，则与 <M>A</M> 的同一子式相同；若同时含第 <M>i</M> 行与第 <M>j</M> 行，则相当于在行列式里把第 <M>j</M> 行的{' '}
          <M>k</M> 倍加到第 <M>i</M> 行，值不变；若含第 <M>i</M> 行但不含第 <M>j</M> 行，则按第 <M>i</M> 行拆成两个行列式之和：一个是 <M>A</M> 的{' '}
          <M>t</M> 阶子式，另一个是把第 <M>i</M> 行换成第 <M>j</M> 行后的行列式，它也是 <M>A</M> 的某个 <M>t</M> 阶子式（至多差一个符号）。因此，若{' '}
          <M>{String.raw`A'`}</M> 有非零 <M>t</M> 阶子式，则 <M>A</M> 至少有一个非零 <M>t</M> 阶子式。反过来，该操作的逆操作仍是同类倍加，所以 <M>A</M> 有非零{' '}
          <M>t</M> 阶子式时 <M>{String.raw`A'`}</M> 也有。故最高阶非零子式的阶数不变。交换与倍乘的情形更直接：它们只把子式重排或乘一个非零常数。
        </p>
        <p>
          初等列变换同理（或对 <M>{String.raw`A^{T}`}</M> 用“转置不改变秩”）。所以行、列初等变换都不改变秩。
        </p>
      </Theorem>

      <p>
        接下来把“最简单的矩阵”定下来。我们希望化成一种一眼能数出秩的形状：
      </p>

      <Definition label="定义 2.5.4" title="行阶梯形与行最简形">
        <p>
          满足下列条件的矩阵称为<strong>行阶梯形矩阵</strong>：
        </p>
        <ol className="steps">
          <li>零行（如果存在）都排在矩阵的底部；</li>
          <li>
            每个非零行的第一个非零元（称为<strong>主元</strong>或<strong>首非零元</strong>）所在的列，严格位于上一非零行主元所在列的右边。
          </li>
        </ol>
        <p>
          若行阶梯形还满足：每个非零行的主元都是 1，且主元所在列的其他元素全为 0，则称为<strong>行最简形矩阵</strong>。
        </p>
      </Definition>

      <p>
        例如
      </p>
      <Eq>{String.raw`\begin{pmatrix}1&2&3&4\\0&-1&-2&-3\\0&0&-3&-3\\0&0&0&0\end{pmatrix}`}</Eq>
      <p>
        是行阶梯形（主元分别在第 1、2、3 列）；再做倍乘与倍加，可化为行最简形
        <M>{String.raw`\begin{pmatrix}1&0&0&1\\0&1&0&1\\0&0&1&1\\0&0&0&0\end{pmatrix}`}</M>。行阶梯形不唯一（不同行变换顺序可能得到不同形式），
        行最简形是唯一的；但它们的非零行数相同，都是秩。
      </p>

      <Theorem label="定理 2.5.3" title="行阶梯形的非零行数就是秩">
        <p>
          设 <M>A</M> 经初等行变换化为行阶梯形 <M>R</M>，且 <M>R</M> 有 <M>r</M> 个非零行，则 <M>{String.raw`r(A)=r(R)=r`}</M>。
        </p>
        <p>
          <strong>证明：</strong>初等行变换不改变秩，故只需证 <M>{String.raw`r(R)=r`}</M>。取 <M>R</M> 的前 <M>r</M> 个非零行，以及它们主元所在的 <M>r</M> 列，
          所得 <M>r</M> 阶子式是上三角行列式，主对角线上恰是 <M>r</M> 个非零主元，因此不等于 0，故 <M>{String.raw`r(R)\ge r`}</M>。
          另一方面，<M>R</M> 只有 <M>r</M> 个非零行，任取 <M>{String.raw`r+1`}</M> 行必含零行（如果 <M>{String.raw`r+1`}</M> 行存在的话），
          所以任何 <M>{String.raw`(r+1)`}</M> 阶子式都等于 0，故 <M>{String.raw`r(R)\le r`}</M>。因此 <M>{String.raw`r(R)=r`}</M>。
        </p>
      </Theorem>

      <p>
        这就回答了本节开头的问题：
      </p>
      <div className="callout callout--teal">
        <p>
          <strong>为什么可以用初等行变换求秩？</strong>因为初等行变换不改变秩（定理 2.5.2）；<strong>为什么阶梯形的非零行数就是秩？</strong>因为
          前 <M>r</M> 个主元给出一个非零的 <M>r</M> 阶子式，而零行的存在又保证了所有更高阶子式为 0（定理 2.5.3）。
        </p>
      </div>

      <p>
        求秩的标准步骤：<strong>只用初等行变换</strong>把矩阵化为行阶梯形 → 数非零行的行数。行变换时尽量制造零、避免分数爆炸；每一步只写“交换、倍乘、倍加”。
      </p>

      <Example
        label="例 2.29"
        title="用初等行变换求 4 阶矩阵的秩"
        tag="基础"
        problem={
          <>
            <p>
              求矩阵
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&2&3&4\\2&4&6&8\\1&1&1&1\\1&2&0&1\end{pmatrix}`}</Eq>
            <p>
              的秩，并写出一个非零的 3 阶子式。
            </p>
          </>
        }
        idea={
          <>
            先看行之间的关系：第 2 行是第 1 行的 2 倍；第 3、4 行与第 1 行相减后可得到较简单的行。按标准消元顺序化为行阶梯形，再数非零行。
          </>
        }
        solution={
          <>
            <p>
              作初等行变换：
            </p>
            <Eq>{String.raw`\begin{aligned}
A&\xrightarrow{\substack{r_2-2r_1\\r_3-r_1\\r_4-r_1}}
\begin{pmatrix}1&2&3&4\\0&0&0&0\\0&-1&-2&-3\\0&0&-3&-3\end{pmatrix}\\
&\xrightarrow{r_2\leftrightarrow r_3}
\begin{pmatrix}1&2&3&4\\0&-1&-2&-3\\0&0&0&0\\0&0&-3&-3\end{pmatrix}
\xrightarrow{r_3\leftrightarrow r_4}
\begin{pmatrix}1&2&3&4\\0&-1&-2&-3\\0&0&-3&-3\\0&0&0&0\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              最后一个矩阵是行阶梯形，有 3 个非零行，所以 <M>{String.raw`r(A)=3`}</M>。
            </p>
            <p>
              取第 1、3、4 行与第 1、2、3 列（在原矩阵中），得
            </p>
            <Eq>{String.raw`\begin{vmatrix}1&2&3\\1&1&1\\1&2&0\end{vmatrix}=1\cdot(0-2)-2\cdot(0-1)+3\cdot(2-1)=-2+2+3=3\ne0,`}</Eq>
            <p>
              这验证了 <M>{String.raw`r(A)\ge3`}</M>；而第 2 行是第 1 行的 2 倍，所有 4 阶子式都含成比例的两行，值为 0，所以 <M>{String.raw`r(A)\le3`}</M>。两者合起来仍得{' '}
              <M>{String.raw`r(A)=3`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            化为行阶梯形后，非零行数就是秩；行阶梯形不必唯一，但非零行数唯一。
          </>
        }
        pitfall={
          <>
            作行变换时把“某行加另一行的倍数”写成“某行加自己的倍数”，或把倍乘系数取为 0；另外，不要用列变换去“化”一个正在按行求秩的矩阵（虽然列变换也不改变秩，但混用容易出错，解方程时更是禁止）。
          </>
        }
        method={
          <>
            求秩三步：<strong>观察成比例/成和的行 → 用倍加制造零 → 交换成阶梯形 → 数非零行</strong>；需要验证时，再找一个非零 <M>r</M> 阶子式。
          </>
        }
      />

      <Example
        label="例 2.30"
        title="含参数的 4 阶矩阵：分情况讨论秩"
        tag="含参数"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}a&1&1&1\\1&a&1&1\\1&1&a&1\\1&1&1&a\end{pmatrix}.`}</Eq>
            <p>
              讨论 <M>a</M> 取何值时 <M>{String.raw`r(A)=1,3,4`}</M>，并写出对应条件。
            </p>
          </>
        }
        idea={
          <>
            先看 <M>a=1</M>：四行全为 <M>{String.raw`(1,1,1,1)`}</M>，秩为 1。对 <M>a\ne1</M>，把第 1 行分别从第 2、3、4 行中减去，
            再利用 <M>a-1\ne0</M> 除到简单形式；最后把第 1 行减去后三行之和，看它何时变成零行。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）<M>a=1</M>：</strong>四行都是 <M>{String.raw`(1,1,1,1)`}</M>，所以 <M>{String.raw`r(A)=1`}</M>。
            </p>
            <p>
              <strong>（2）<M>a\ne1</M>：</strong>作 <M>{String.raw`r_2-r_1,\ r_3-r_1,\ r_4-r_1`}</M>，得
            </p>
            <Eq>{String.raw`\begin{pmatrix}a&1&1&1\\1-a&a-1&0&0\\1-a&0&a-1&0\\1-a&0&0&a-1\end{pmatrix}.`}</Eq>
            <p>
              因为 <M>a-1\ne0</M>，把第 2、3、4 行分别除以 <M>a-1</M>（倍乘，秩不变），得
            </p>
            <Eq>{String.raw`\begin{pmatrix}a&1&1&1\\-1&1&0&0\\-1&0&1&0\\-1&0&0&1\end{pmatrix}.`}</Eq>
            <p>
              再作 <M>{String.raw`r_1\leftarrow r_1-r_2-r_3-r_4`}</M>，第 1 行变为
              <M>{String.raw`(a+3,0,0,0)`}</M>，于是
            </p>
            <Eq>{String.raw`\begin{pmatrix}a+3&0&0&0\\-1&1&0&0\\-1&0&1&0\\-1&0&0&1\end{pmatrix}.`}</Eq>
            <p>
              记右端矩阵为 <M>N</M>。它是<strong>下三角矩阵</strong>，行列式等于主对角线乘积：
            </p>
            <Eq>{String.raw`\begin{vmatrix}a+3&0&0&0\\-1&1&0&0\\-1&0&1&0\\-1&0&0&1\end{vmatrix}=a+3.`}</Eq>
            <p>
              当 <M>a=-3</M> 时，第 1 行为零行，<M>{String.raw`|N|=0`}</M>，所以不存在非零 4 阶子式；而后 3 行的第 2、3、4 列构成单位矩阵 <M>I_3</M>，
              给出一个非零的 3 阶子式，故 <M>{String.raw`r(N)=3`}</M>。当 <M>a\ne-3</M> 时，<M>N</M> 是下三角矩阵且 <M>{String.raw`|N|=a+3\ne0`}</M>，故{' '}
              <M>{String.raw`r(N)=4`}</M>。由初等变换不改变秩，<M>{String.raw`r(A)=r(N)`}</M>。
            </p>
            <p>
              <strong>结论：</strong>
              <br />
              <M>a=1</M> 时 <M>{String.raw`r(A)=1`}</M>；<M>a=-3</M> 时 <M>{String.raw`r(A)=3`}</M>；<M>{String.raw`a\ne1`}</M> 且{' '}
              <M>{String.raw`a\ne-3`}</M> 时 <M>{String.raw`r(A)=4`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数求秩，关键是<strong>把参数集中到一个容易判断的地方</strong>；当要除以含参数的式子（这里是 <M>a-1</M>）时，必须先分情况讨论它是否为 0。
          </>
        }
        pitfall={
          <>
            一上来就把行除以 <M>a-1</M> 而忘记 <M>a=1</M> 的情形；或只讨论 <M>a=1</M>，漏掉 <M>a=-3</M> 时第 1 行变为零行的情形。
          </>
        }
        method={
          <>
            含参数秩题：<strong>先看特殊值（常使某行/列成比例或全等）→ 一般情形作行变换 → 提取参数因子 → 讨论因子为 0 → 汇总</strong>。最后可用行列式或子式抽查。
          </>
        }
      />

      <h4>补证：定理 2.5.1 的（5）（6）——秩的加法与乘法不等式</h4>

      <p>
        下面只用本章已经建立的工具（初等变换不改变秩、行阶梯形、转置不改变秩）补上定理 2.5.1 中两条不等式的证明；分块记号见 §2.4。
      </p>

      <p>
        <strong>（5）<M>{String.raw`r(A+B)\le r(A)+r(B)`}</M>。</strong>设 <M>A,B</M> 同为 <M>{String.raw`m\times n`}</M> 矩阵，先看 <M>{String.raw`2m\times2n`}</M> 的分块对角矩阵 <M>{String.raw`M=\begin{pmatrix}A&O\\O&B\end{pmatrix}`}</M>。记 <M>{String.raw`a=r(A)`}</M>、<M>{String.raw`b=r(B)`}</M>，先证 <M>{String.raw`r(M)=a+b`}</M>。
        取 <M>M</M> 的任一 <M>t</M> 阶子式：若选出的 <M>t</M> 行中 <M>p</M> 行来自上半块、<M>q</M> 行来自下半块（<M>p+q=t</M>），选出的 <M>t</M> 列中 <M>p'</M> 列来自左半块、<M>q'</M> 列来自右半块（<M>p'+q'=t</M>）。当 <M>{String.raw`p>p'`}</M> 时，这 <M>p</M> 行在右半块选出的 <M>q'</M> 列上全为 0；按行列式定义，每一项都要从这 <M>p</M> 行各取一个元素，其中至少有 <M>p-p'</M> 行只能取到上述 0，故子式为 0。同理 <M>{String.raw`q>q'`}</M> 时子式也为 0。所以非零子式必须 <M>p=p'</M>、<M>q=q'</M>，于是 <M>p\le a</M>、<M>q\le b</M>、<M>t=p+q\le a+b</M>，即 <M>{String.raw`r(M)\le a+b`}</M>。
        反过来，若 <M>a,b\ge1</M>，取 <M>A</M> 的一个非零 <M>a</M> 阶子式与 <M>B</M> 的一个非零 <M>b</M> 阶子式，拼成 <M>M</M> 的 <M>{String.raw`a+b`}</M> 阶子式；重排行、列后它是分块对角形，值为两者之积（至多差一个符号），非零，所以 <M>{String.raw`r(M)\ge a+b`}</M>（<M>a=0</M> 或 <M>b=0</M> 时只取另一块的非零子式即可）。故 <M>{String.raw`r(M)=a+b`}</M>。
      </p>

      <p>
        再对 <M>M</M> 作初等变换：先把第二块行加到第一块行（即对 <M>i=1,\dots,m</M> 作 <M>{String.raw`r_i\leftarrow r_i+r_{m+i}`}</M>），得 <M>{String.raw`\begin{pmatrix}A&B\\O&B\end{pmatrix}`}</M>；再把第一块列加到第二块列（即对 <M>j=1,\dots,n</M> 作 <M>{String.raw`c_{n+j}\leftarrow c_{n+j}+c_j`}</M>），得
      </p>
      <Eq>{String.raw`\begin{pmatrix}A&A+B\\O&B\end{pmatrix}.`}</Eq>
      <p>
        每一步都是初等变换，秩不变，故这个矩阵的秩仍为 <M>{String.raw`a+b`}</M>。而 <M>A+B</M> 是它的一个子块；<M>A+B</M> 的任一非零子式也是整个矩阵的非零子式，所以 <M>{String.raw`r(A+B)\le a+b=r(A)+r(B)`}</M>。
      </p>

      <p>
        <strong>（6）<M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。</strong>先证：对任意可乘的 <M>X,Y</M>，有 <M>{String.raw`r(XY)\le r(X)`}</M>。
        把 <M>X</M> 用初等行变换化为行阶梯形 <M>R</M>（<M>R</M> 有 <M>r</M> 个非零行，<M>{String.raw`r=r(X)`}</M>）。把同一串行变换同步作用在 <M>XY</M> 上：由于 <M>XY</M> 的第 <M>i</M> 行等于 <M>X</M> 的第 <M>i</M> 行右乘 <M>Y</M>，行变换的线性组合在右乘 <M>Y</M> 后保持，作用完得到的正是 <M>RY</M>。初等行变换不改变秩，所以 <M>{String.raw`r(XY)=r(RY)`}</M>。
        <M>R</M> 只有 <M>r</M> 个非零行，而零行右乘 <M>Y</M> 仍是零行，所以 <M>RY</M> 至多有 <M>r</M> 个非零行；任取 <M>{String.raw`r+1`}</M> 行必含零行（若 <M>{String.raw`r+1`}</M> 行存在），故 <M>{String.raw`r(RY)\le r`}</M>，即 <M>{String.raw`r(XY)\le r(X)`}</M>。
      </p>

      <p>
        取 <M>X=A</M>、<M>Y=B</M> 得 <M>{String.raw`r(AB)\le r(A)`}</M>。再用转置不改变秩：
      </p>
      <Eq>{String.raw`r(AB)=r\bigl((AB)^{T}\bigr)=r(B^{T}A^{T})\le r(B^{T})=r(B),`}</Eq>
      <p>
        其中不等号处取 <M>{String.raw`X=B^{T}`}</M>、<M>{String.raw`Y=A^{T}`}</M>。所以 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。
        这两条不等式在第三章会从“行秩、列秩”的角度得到更概念化的解释；这里给出的证明只依赖本章的子式、初等变换与阶梯形。
      </p>

      <RankLab />

      <h3>三、初等矩阵</h3>

      <p>
        初等行变换是一串“动作”。线性代数喜欢把“动作”也写成矩阵：对单位矩阵作一次初等行变换，得到的矩阵就记录了这次动作；用它左乘一个矩阵，正好完成这次行变换。
      </p>

      <Definition label="定义 2.5.5" title="初等矩阵">
        <p>
          由单位矩阵 <M>E</M> 经过<strong>一次</strong>初等变换得到的矩阵，称为<strong>初等矩阵</strong>。对应三种初等变换，初等矩阵也有三种：
        </p>
        <ol className="steps">
          <li>
            交换第 <M>i,j</M> 行（列）：<M>{String.raw`E_{ij}`}</M>；
          </li>
          <li>
            第 <M>i</M> 行（列）乘 <M>k</M>：<M>{String.raw`E_i(k)`}</M>（<M>k\ne0</M>）；
          </li>
          <li>
            第 <M>j</M> 行的 <M>k</M> 倍加到第 <M>i</M> 行（第 <M>i</M> 列的 <M>k</M> 倍加到第 <M>j</M> 列）：<M>{String.raw`E_{ij}(k)`}</M>。
          </li>
        </ol>
      </Definition>

      <Figure
        label="图 2.13"
        caption={
          <>
            以 3 阶为例：对单位矩阵作 <M>{String.raw`r_2\leftarrow r_2-3r_1`}</M> 得初等矩阵 <M>E</M>；左乘 <M>A</M> 后，<M>A</M> 的第 2 行正好变为{' '}
            <M>{String.raw`(0,1,3)-3(1,2,0)=(-3,-5,3)`}</M>。初等矩阵把“行变换”编码成了矩阵乘法。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.13 初等矩阵与行变换（窄屏可左右滑动）">
          <ElementaryMatrixFigure />
        </div>
      </Figure>

      <Theorem label="定理 2.5.4" title="初等矩阵与初等变换">
        <p>
          设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，则：
        </p>
        <ol className="steps">
          <li>
            对 <M>A</M> 作一次初等行变换，相当于在 <M>A</M> 的<strong>左边</strong>乘相应的 <M>m</M> 阶初等矩阵；
          </li>
          <li>
            对 <M>A</M> 作一次初等列变换，相当于在 <M>A</M> 的<strong>右边</strong>乘相应的 <M>n</M> 阶初等矩阵；
          </li>
          <li>
            初等矩阵都可逆，且逆矩阵仍是同类型的初等矩阵：
            <M>{String.raw`E_{ij}^{-1}=E_{ij}`}</M>，<M>{String.raw`E_i(k)^{-1}=E_i(1/k)`}</M>，<M>{String.raw`E_{ij}(k)^{-1}=E_{ij}(-k)`}</M>；
          </li>
          <li>
            初等矩阵的行列式：<M>{String.raw`|E_{ij}|=-1`}</M>，<M>{String.raw`|E_i(k)|=k`}</M>，<M>{String.raw`|E_{ij}(k)|=1`}</M>。
          </li>
        </ol>
        <p>
          <strong>验证：</strong>以 <M>{String.raw`E_{21}(-3)`}</M> 为例，它是对 <M>E_3</M> 作 <M>{String.raw`r_2\leftarrow r_2-3r_1`}</M> 得到的；左乘任意 3 行矩阵，第 2 行就是“原第 2 行减 3 倍原第 1 行”，其他行不变。
          行列式则直接由第一章的行变换性质得到：交换两行变号、某行乘 <M>k</M> 提因子 <M>k</M>、倍加不变。
        </p>
        <p>
          顺带一提，初等矩阵的转置仍是初等矩阵：<M>{String.raw`E_{ij}^{T}=E_{ij}`}</M>，<M>{String.raw`E_i(k)^{T}=E_i(k)`}</M>，<M>{String.raw`E_{ij}(k)^{T}=E_{ji}(k)`}</M>（转置把“行 <M>i</M> 加行 <M>j</M> 的 <M>k</M> 倍”换成“行 <M>j</M> 加行 <M>i</M> 的 <M>k</M> 倍”）。
        </p>
      </Theorem>

      <p>
        既然每次初等行变换都能写成“左乘一个初等矩阵”，那么“把 <M>A</M> 化成单位矩阵”就可以写成
      </p>
      <Eq>{String.raw`E_k\cdots E_2E_1A=E\quad\Longrightarrow\quad A=E_1^{-1}E_2^{-1}\cdots E_k^{-1},`}</Eq>
      <p>
        即 <M>A</M> 是若干初等矩阵的乘积。反过来，初等矩阵都可逆，乘积也可逆。于是得到“可逆”的另一个等价刻画。
      </p>

      <Theorem label="定理 2.5.5" title="可逆矩阵与初等矩阵">
        <p>设 <M>A</M> 为 <M>n</M> 阶方阵，则下列条件等价：</p>
        <ol className="steps">
          <li><M>A</M> 可逆；</li>
          <li><M>A</M> 可经初等行变换化为单位矩阵 <M>E</M>（即 <M>{String.raw`A\overset{r}{\sim}E`}</M>）；</li>
          <li><M>A</M> 是若干初等矩阵的乘积。</li>
        </ol>
        <p>
          <strong>证明：</strong>（2）⇒（3）：若 <M>{String.raw`E_k\cdots E_1A=E`}</M>，则 <M>{String.raw`A=E_1^{-1}\cdots E_k^{-1}`}</M>，是初等矩阵的乘积。（3）⇒（1）：初等矩阵可逆，乘积也可逆。
          （1）⇒（2）：把 <M>A</M> 化为行阶梯形 <M>R</M>。若 <M>R</M> 有零行，则 <M>R</M> 不可逆（任何矩阵右乘 <M>R</M> 后，对应行仍为 0，不可能得到 <M>E</M>），
          记 <M>{String.raw`PA=R`}</M>，其中 <M>P</M> 是若干初等矩阵的乘积，因而可逆；若 <M>A</M> 可逆，则 <M>{String.raw`R=PA`}</M> 也可逆，与 <M>R</M> 有零行矛盾。所以 <M>R</M> 没有零行；<M>n</M> 阶阶梯形有 <M>n</M> 个非零行时，
          主元恰在每一列，再作倍乘把主元化为 1、倍加把主元上方化为 0，即得 <M>E</M>。
        </p>
      </Theorem>

      <p>
        这个定理给出用初等行变换求逆的具体方法：把 <M>A</M> 与 <M>E</M> 并排成 <M>{String.raw`[A\mid E]`}</M>，只作初等<strong>行</strong>变换，
        当左边变成 <M>E</M> 时，右边就变成了 <M>{String.raw`A^{-1}`}</M>。理由是：这些行变换的乘积记为 <M>P</M>，则
      </p>
      <Eq>{String.raw`P[A\mid E]=[PA\mid PE]=[E\mid P],`}</Eq>
      <p>
        左边 <M>{String.raw`PA=E`}</M> 说明 <M>{String.raw`P=A^{-1}`}</M>，所以右边的 <M>{String.raw`PE=P=A^{-1}`}</M>。这也说明：若 <M>A</M> 不可逆，左边永远化不出 <M>E</M>。
      </p>

      <Figure
        label="图 2.14"
        caption={
          <>
            用 <M>{String.raw`[A\mid E]`}</M> 求逆的流程：只作初等行变换，左边化为 <M>E</M>，右边即 <M>{String.raw`A^{-1}`}</M>。图中例子给出{' '}
            <M>{String.raw`A^{-1}=\begin{pmatrix}3&-2&1\\-2&2&-1\\1&-1&1\end{pmatrix}`}</M>，可乘回验证 <M>{String.raw`AA^{-1}=E`}</M>。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.14 用初等行变换求逆（窄屏可左右滑动）">
          <InverseAugmentFlowFigure />
        </div>
      </Figure>

      <Example
        label="例 2.31"
        title="用 [A | E] 初等行变换求逆"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&1&0\\1&2&1\\0&1&2\end{pmatrix}`}</M>。判断 <M>A</M> 是否可逆；若可逆，用初等行变换求{' '}
              <M>{String.raw`A^{-1}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            写出增广矩阵 <M>{String.raw`[A\mid E]`}</M>，只作初等行变换，把左边化为 <M>E</M>；若左边能化为 <M>E</M>，右边就是逆矩阵，若出现零行则不可逆。
          </>
        }
        solution={
          <>
            <Eq>{String.raw`\begin{aligned}
[A\mid E]&=\left(\begin{array}{ccc|ccc}1&1&0&1&0&0\\1&2&1&0&1&0\\0&1&2&0&0&1\end{array}\right)\\
&\xrightarrow{r_2-r_1}\left(\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&1&-1&1&0\\0&1&2&0&0&1\end{array}\right)\\
&\xrightarrow{r_1-r_2}\left(\begin{array}{ccc|ccc}1&0&-1&2&-1&0\\0&1&1&-1&1&0\\0&1&2&0&0&1\end{array}\right)\\
&\xrightarrow{r_3-r_2}\left(\begin{array}{ccc|ccc}1&0&-1&2&-1&0\\0&1&1&-1&1&0\\0&0&1&1&-1&1\end{array}\right)\\
&\xrightarrow{\substack{r_1+r_3\\r_2-r_3}}\left(\begin{array}{ccc|ccc}1&0&0&3&-2&1\\0&1&0&-2&2&-1\\0&0&1&1&-1&1\end{array}\right).
\end{aligned}`}</Eq>
            <p>
              左边已是 <M>E</M>，所以 <M>A</M> 可逆，且
            </p>
            <Eq>{String.raw`A^{-1}=\begin{pmatrix}3&-2&1\\-2&2&-1\\1&-1&1\end{pmatrix}.`}</Eq>
            <p><strong>验证：</strong></p>
            <Eq>{String.raw`AA^{-1}=\begin{pmatrix}1&1&0\\1&2&1\\0&1&2\end{pmatrix}\begin{pmatrix}3&-2&1\\-2&2&-1\\1&-1&1\end{pmatrix}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=E.`}</Eq>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`[A\mid E]\xrightarrow{\text{行变换}}[E\mid A^{-1}]`}</M>；整个过程中<strong>只能作行变换</strong>，不能混入列变换，否则右边不再是 <M>{String.raw`A^{-1}`}</M>。
          </>
        }
        pitfall={
          <>
            把列变换也用在 <M>{String.raw`[A\mid E]`}</M> 上（例如交换两列），或把 <M>A</M> 与 <M>E</M> 左右写反（写成 <M>{String.raw`[E\mid A]`}</M>）。行变换要同时对左右两半做。
          </>
        }
        method={
          <>
            行变换求逆：<strong>先造主元 1 → 消主元下方 → 消主元上方 → 左边成 E 时右边即逆</strong>。每步都记录清楚，最后一定乘回验算。
          </>
        }
      />

      <RowOpsInverseLab />

      <Example
        label="例 2.32"
        title="初等矩阵：EA 就是一次行变换"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&2&0\\0&1&3\\2&0&1\end{pmatrix}`}</M>，<M>E</M> 是 3 阶初等矩阵，对应行变换{' '}
              <M>{String.raw`r_2\leftarrow r_2-3r_1`}</M>。
            </p>
            <p>
              （1）写出 <M>E</M>，计算 <M>EA</M>；（2）求 <M>{String.raw`E^{-1}`}</M> 与 <M>{String.raw`|E|`}</M>，并说明 <M>{String.raw`E^{-1}`}</M>{' '}
              对应什么行变换。
            </p>
          </>
        }
        idea={
          <>
            对单位矩阵作同样的行变换即得 <M>E</M>；<M>EA</M> 就是把 <M>A</M> 的第 2 行换成“第 2 行减 3 倍第 1 行”。<M>{String.raw`E^{-1}`}</M>{' '}
            把操作倒回去：把第 1 行的 3 倍加到第 2 行。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>对 <M>E_3</M> 作 <M>{String.raw`r_2\leftarrow r_2-3r_1`}</M>：
            </p>
            <Eq>{String.raw`E=\begin{pmatrix}1&0&0\\-3&1&0\\0&0&1\end{pmatrix}.`}</Eq>
            <p>
              于是
            </p>
            <Eq>{String.raw`EA=\begin{pmatrix}1&0&0\\-3&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&2&0\\0&1&3\\2&0&1\end{pmatrix}=\begin{pmatrix}1&2&0\\-3&-5&3\\2&0&1\end{pmatrix}.`}</Eq>
            <p>
              这与直接对 <M>A</M> 作 <M>{String.raw`r_2\leftarrow r_2-3r_1`}</M> 的结果一致：第 2 行 <M>{String.raw`(0,1,3)-3(1,2,0)=(-3,-5,3)`}</M>。
            </p>
            <p>
              <strong>（2）</strong>逆操作是 <M>{String.raw`r_2\leftarrow r_2+3r_1`}</M>，所以
            </p>
            <Eq>{String.raw`E^{-1}=\begin{pmatrix}1&0&0\\3&1&0\\0&0&1\end{pmatrix}=E_{21}(3).`}</Eq>
            <p>
              由第一章的倍加性质，<M>{String.raw`|E|=1`}</M>；也可直接按第 1 列展开验证 <M>{String.raw`|E|=1`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`E_{ij}(k)`}</M> 把第 <M>j</M> 行的 <M>k</M> 倍加到第 <M>i</M> 行，其逆是 <M>{String.raw`E_{ij}(-k)`}</M>，行列式为 1。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`E_{21}(-3)`}</M> 写成对角元为 <M>-3</M> 的对角矩阵：倍加矩阵只在“第 2 行第 1 列”放 <M>-3</M>，对角线上仍是 1；<M>{String.raw`r_2\leftarrow-3r_2`}</M> 才是倍乘矩阵{' '}
            <M>{String.raw`E_2(-3)`}</M>。
          </>
        }
        method={
          <>
            写初等矩阵：<strong>从单位矩阵出发，做哪一次行变换，就得到哪个初等矩阵</strong>；左乘执行行变换，右乘执行列变换；逆矩阵把操作反向。
          </>
        }
      />

      <Example
        label="例 2.33"
        title="乘可逆矩阵不改变秩：r(AB) = r(B)"
        tag="性质"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&1\end{pmatrix}`}</M>，<M>{String.raw`B=\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}`}</M>。
            </p>
            <p>（1）求 <M>AB</M> 与 <M>r(B),r(AB)</M>，验证 <M>{String.raw`r(AB)=r(B)`}</M>；</p>
            <p>（2）证明：若 <M>A</M> 为 <M>n</M> 阶可逆矩阵，<M>B</M> 为 <M>{String.raw`n\times m`}</M> 矩阵，则 <M>{String.raw`r(AB)=r(B)`}</M>。</p>
          </>
        }
        idea={
          <>
            （1）直接算；（2）由定理 2.5.5，<M>A</M> 是初等矩阵的乘积；左乘初等矩阵就是作初等行变换，而初等行变换不改变秩。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}=\begin{pmatrix}4&8&12\\3&6&9\end{pmatrix}.`}</Eq>
            <p>
              <M>B</M> 的第 2 行是第 1 行的 2 倍，第 2 列是第 1 列的 2 倍、第 3 列是第 1 列的 3 倍，故 <M>{String.raw`r(B)=1`}</M>；同理 <M>{String.raw`r(AB)=1`}</M>。
            </p>
            <p>
              <strong>（2）</strong>由定理 2.5.5，<M>A</M> 可写成初等矩阵的乘积 <M>{String.raw`A=E_1E_2\cdots E_k`}</M>。于是
            </p>
            <Eq>{String.raw`AB=E_1E_2\cdots E_kB.`}</Eq>
            <p>
              每次左乘一个初等矩阵，相当于对当前矩阵作一次初等行变换（定理 2.5.4），而初等行变换不改变秩（定理 2.5.2）。因此依次有{' '}
              <M>{String.raw`r(E_kB)=r(B)`}</M>、<M>{String.raw`r(E_{k-1}E_kB)=r(E_kB)`}</M>，⋯，最终 <M>{String.raw`r(AB)=r(B)`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            可逆矩阵左乘，相当于若干次初等行变换，保持秩；同理，可逆矩阵右乘保持秩（若干次初等列变换）。所以 <M>{String.raw`r(PAQ)=r(A)`}</M>（<M>P,Q</M>{' '}
            可逆）。
          </>
        }
        pitfall={
          <>
            把结论记成“<M>{String.raw`r(AB)=r(A)`}</M>”；左乘可逆矩阵保持的是 <M>B</M> 的秩，右乘可逆矩阵保持的是 <M>A</M> 的秩。
            只有当 <M>A</M> 可逆时 <M>{String.raw`r(AB)=r(B)`}</M> 才一定成立；不要与 <M>{String.raw`r(AB)=r(A)`}</M> 混用。
          </>
        }
        method={
          <>
            证明“初等变换/可逆矩阵不改变某性质”：把可逆矩阵拆成初等矩阵乘积，再回到“一次初等变换”的基本性质。
          </>
        }
      />

      <Example
        label="例 2.34"
        title="同一个初等矩阵：左乘做行变换，右乘做列变换"
        tag="理解"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>，<M>{String.raw`E=\begin{pmatrix}1&2\\0&1\end{pmatrix}`}</M>。
            </p>
            <p>分别计算 <M>EA</M> 与 <M>AE</M>，并指出它们分别对应什么初等变换。</p>
          </>
        }
        idea={
          <>
            <M>E</M> 是把单位矩阵第 2 行的 2 倍加到第 1 行得到的；左乘它，对 <M>A</M> 作同样的行变换；右乘它，相当于对 <M>A</M> 作列变换（把第 1 列的 2 倍加到第 2 列）。
          </>
        }
        solution={
          <>
            <p>
              <strong>左乘：</strong>
            </p>
            <Eq>{String.raw`EA=\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}7&10\\3&4\end{pmatrix};`}</Eq>
            <p>
              这是把 <M>A</M> 的第 2 行的 2 倍加到第 1 行：<M>{String.raw`r_1\leftarrow r_1+2r_2`}</M>。
            </p>
            <p>
              <strong>右乘：</strong>
            </p>
            <Eq>{String.raw`AE=\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}1&4\\3&10\end{pmatrix};`}</Eq>
            <p>
              这是把 <M>A</M> 的第 1 列的 2 倍加到第 2 列：<M>{String.raw`c_2\leftarrow c_2+2c_1`}</M>（第 1 列不变，第 2 列变为{' '}
              <M>{String.raw`(2,4)+2(1,3)=(4,10)`}</M>）。
            </p>
          </>
        }
        keyPoint={
          <>
            同一个矩阵 <M>E</M>，放在<strong>左边</strong>执行行变换，放在<strong>右边</strong>执行列变换；两者结果一般不同。
          </>
        }
        pitfall={
          <>
            把 <M>AE</M> 也当成行变换；或把“第 1 列的 2 倍加到第 2 列”写成“第 2 列的 2 倍加到第 1 列”（加法方向反了）。
          </>
        }
        method={
          <>
            记 <M>{String.raw`E_{ij}(k)`}</M>：左乘 → <M>{String.raw`r_i\leftarrow r_i+kr_j`}</M>；右乘 → <M>{String.raw`c_j\leftarrow c_j+kc_i`}</M>。下标的方向由“哪一行/列被加”决定，动手前先写清楚。
          </>
        }
      />

      <p>
        现在补上 §2.3 留下的一个证明。它把“初等矩阵”和“行列式乘法”这两条线接在一起，也是本章“为什么”链条的最后一环。
      </p>

      <Theorem label="定理 2.5.6" title="乘积的行列式（补证）">
        <p>
          设 <M>A,B</M> 均为 <M>n</M> 阶方阵，则
        </p>
        <Eq>{String.raw`|AB|=|A||B|.`}</Eq>
        <p>
          <strong>证明：</strong>先看初等矩阵 <M>E</M>。由第一章，交换两行（列）变号，某行（列）乘 <M>k</M> 提出因子 <M>k</M>，倍加不改变行列式。
          因此对任意同阶方阵 <M>M</M>，都有
        </p>
        <Eq>{String.raw`|EM|=|E||M|.`}</Eq>
        <p>
          其中 <M>{String.raw`|E_{ij}|=-1`}</M>、<M>{String.raw`|E_i(k)|=k`}</M>、<M>{String.raw`|E_{ij}(k)|=1`}</M>。
        </p>
        <p>
          <strong>情形 1：<M>A</M> 可逆。</strong>由定理 2.5.5，<M>{String.raw`A=E_1E_2\cdots E_m`}</M>，其中每个 <M>{String.raw`E_i`}</M> 是初等矩阵。反复使用上式：
        </p>
        <Eq>{String.raw`|AB|=|E_1E_2\cdots E_mB|=|E_1|\,|E_2\cdots E_mB|=\cdots=|E_1|\cdots|E_m|\,|B|.`}</Eq>
        <p>
          取 <M>B=E</M> 得 <M>{String.raw`|A|=|E_1|\cdots|E_m|`}</M>，代回即 <M>{String.raw`|AB|=|A||B|`}</M>。
        </p>
        <p>
          <strong>情形 2：<M>A</M> 不可逆。</strong>把 <M>A</M> 化为行阶梯形 <M>R</M>。若 <M>R</M> 没有零行，则由定理 2.5.5，<M>A</M> 可逆，矛盾；所以 <M>R</M> 有零行，故{' '}
          <M>{String.raw`r(A)=r(R)<n`}</M>，且 <M>{String.raw`|R|=0`}</M>。由于行变换可逆，<M>{String.raw`A=PR`}</M>，其中 <M>P</M> 是若干初等矩阵的乘积，因而可逆。
          由情形 1 对可逆矩阵 <M>P</M> 的结论，
        </p>
        <Eq>{String.raw`|A|=|P||R|=0,\qquad |AB|=|P(RB)|=|P|\,|RB|.`}</Eq>
        <p>
          而 <M>R</M> 的零行乘 <M>B</M> 后仍是零行，所以 <M>RB</M> 也有零行，<M>{String.raw`|RB|=0`}</M>，从而 <M>{String.raw`|AB|=0=|A||B|`}</M>。
        </p>
        <p>
          <strong>注：</strong>§2.3 中我们由 <M>{String.raw`|AB|=|A||B|`}</M> 推出“<M>A</M> 可逆 ⇒ <M>{String.raw`|A|\ne0`}</M>”；这里则由初等矩阵独立得到 <M>A</M> 可逆 ⇒ <M>A</M> 是初等矩阵乘积 ⇒{' '}
          <M>{String.raw`|A|\ne0`}</M>。两条路互相印证，逻辑闭环。
        </p>
      </Theorem>

      <Corollary label="推论 2.5.1" title="可逆的等价条件汇总">
        <p>对 <M>n</M> 阶方阵 <M>A</M>，下列条件等价：</p>
        <ol className="steps">
          <li><M>A</M> 可逆；</li>
          <li><M>{String.raw`|A|\ne0`}</M>；</li>
          <li><M>{String.raw`r(A)=n`}</M>（满秩）；</li>
          <li><M>A</M> 可经初等行变换化为 <M>E</M>；</li>
          <li><M>A</M> 是若干初等矩阵的乘积。</li>
        </ol>
        <p>
          <strong>说明：</strong>（1）⇔（2）见 §2.3；（2）⇔（3）由秩的定义（唯一的 <M>n</M> 阶子式就是 <M>{String.raw`|A|`}</M>）；（1）⇔（4）⇔（5）见定理 2.5.5。
        </p>
      </Corollary>

      <Corollary label="推论 2.5.2" title="乘积与可逆性">
        <p>设 <M>A,B</M> 为 <M>n</M> 阶方阵，则：</p>
        <ol className="steps">
          <li>
            <M>AB</M> 可逆 <M>{String.raw`\iff A`}</M> 与 <M>B</M> 都可逆；
          </li>
          <li>
            若 <M>AB=O</M>，则 <M>A,B</M> 中至少有一个不可逆，即 <M>{String.raw`|A|=0`}</M> 或 <M>{String.raw`|B|=0`}</M>。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>由 <M>{String.raw`|AB|=|A||B|`}</M>，<M>AB</M> 可逆 <M>{String.raw`\iff|AB|\ne0`}</M>，<M>{String.raw`\iff|A||B|\ne0`}</M>，<M>{String.raw`\iff|A|\ne0`}</M> 且 <M>{String.raw`|B|\ne0`}</M>，即 <M>A,B</M> 都可逆；若 <M>AB=O</M>，则 <M>{String.raw`|A||B|=|AB|=0`}</M>，故 <M>{String.raw`|A|=0`}</M> 或 <M>{String.raw`|B|=0`}</M>。
        </p>
      </Corollary>

      <Example
        label="例 2.35"
        title="秩的不等式：加法可能让秩变大，乘法不会超过因子"
        tag="理解"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&4\end{pmatrix}`}</M>，<M>{String.raw`B=\begin{pmatrix}2&0\\1&0\end{pmatrix}`}</M>。求{' '}
              <M>{String.raw`r(A),r(B),r(A+B),r(AB)`}</M>，并验证 <M>{String.raw`r(A+B)\le r(A)+r(B)`}</M> 与{' '}
              <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            四个矩阵都很小，直接用“行成比例”“非零行数”或子式判断秩即可；注意 <M>A,B</M> 的秩都是 1，但它们的和可以是 2 阶满秩。
          </>
        }
        solution={
          <>
            <p>
              <M>A</M> 的第 2 行是第 1 行的 2 倍，<M>{String.raw`r(A)=1`}</M>；<M>B</M> 的第 2 行是第 1 行的 <M>{String.raw`1/2`}</M> 倍，<M>{String.raw`r(B)=1`}</M>。
            </p>
            <Eq>{String.raw`A+B=\begin{pmatrix}3&2\\3&4\end{pmatrix},\qquad |A+B|=12-6=6\ne0\ \Rightarrow\ r(A+B)=2.`}</Eq>
            <Eq>{String.raw`AB=\begin{pmatrix}4&0\\8&0\end{pmatrix}\ \Rightarrow\ r(AB)=1.`}</Eq>
            <p>
              验证：<M>{String.raw`r(A+B)=2\le1+1=r(A)+r(B)`}</M>；<M>{String.raw`r(AB)=1\le\min\{1,1\}=1`}</M>。
            </p>
            <p>
              这个例子说明：两个秩为 1 的矩阵相加，秩可以变成 2（“独立信息”叠加）；但乘积的秩不会超过任一因子的秩（线性组合不会产生新方向）。
            </p>
          </>
        }
        keyPoint={
          <>
            秩对加法<strong>可能增大</strong>，上界是两者秩之和；秩对乘法<strong>不会增大</strong>，上界是两者秩的较小者。两个不等式要分清方向。
          </>
        }
        pitfall={
          <>
            误以为“<M>{String.raw`r(A+B)=r(A)+r(B)`}</M>”总是成立；或把乘法不等式写成 <M>{String.raw`r(AB)\ge\min\{r(A),r(B)\}`}</M>。不等式方向是常考点。
          </>
        }
        method={
          <>
            判断秩的不等式：加法看“信息叠加”，乘法看“线性组合”；举 2 阶例子时，用“行成比例”和“行列式是否为 0”最快。
          </>
        }
      />

      <Example
        label="例 2.36"
        title="含参数的可逆性、[A | E] 求逆与 |AB| 的应用"
        tag="综合"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&a\end{pmatrix}.`}</Eq>
            <p>
              （1）问 <M>a</M> 取何值时 <M>A</M> 可逆？
              <br />
              （2）当 <M>a=0</M> 时，用初等行变换求 <M>{String.raw`A^{-1}`}</M>。
              <br />
              （3）当 <M>a=0</M> 时，设 <M>B</M> 为 3 阶方阵且 <M>{String.raw`|B|=-2`}</M>，求 <M>{String.raw`|2AB|`}</M>、<M>{String.raw`|A^{T}B^{-1}|`}</M> 与 <M>{String.raw`|A^{*}B|`}</M>。
            </p>
          </>
        }
        idea={
          <>
            （1）算 <M>{String.raw`|A|`}</M>，令其非零；或化为行阶梯形看何时出现零行。（2）写出 <M>{String.raw`[A\mid E]`}</M>，用行变换把左边化为 <M>E</M>。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>按第 1 行展开：
            </p>
            <Eq>{String.raw`|A|=1\cdot\begin{vmatrix}1&1\\0&a\end{vmatrix}-1\cdot\begin{vmatrix}0&1\\1&a\end{vmatrix}=a-(-1)=a+1.`}</Eq>
            <p>
              所以 <M>A</M> 可逆 <M>{String.raw`\iff a\ne-1`}</M>。（当 <M>a=-1</M> 时，第 3 行等于第 1 行减第 2 行，秩为 2，不可逆。）
            </p>
            <p>
              <strong>（2）</strong><M>a=0</M> 时，<M>{String.raw`|A|=1\ne0`}</M>，可逆。写出 <M>{String.raw`[A\mid E]`}</M>：
            </p>
            <Eq>{String.raw`\begin{aligned}
[A\mid E]&=\left(\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&1&0&1&0\\1&0&0&0&0&1\end{array}\right)
\xrightarrow{r_1\leftrightarrow r_3}\left(\begin{array}{ccc|ccc}1&0&0&0&0&1\\0&1&1&0&1&0\\1&1&0&1&0&0\end{array}\right)\\
&\xrightarrow{r_3-r_1}\left(\begin{array}{ccc|ccc}1&0&0&0&0&1\\0&1&1&0&1&0\\0&1&0&1&0&-1\end{array}\right)
\xrightarrow{r_2-r_3}\left(\begin{array}{ccc|ccc}1&0&0&0&0&1\\0&0&1&-1&1&1\\0&1&0&1&0&-1\end{array}\right)\\
&\xrightarrow{r_2\leftrightarrow r_3}\left(\begin{array}{ccc|ccc}1&0&0&0&0&1\\0&1&0&1&0&-1\\0&0&1&-1&1&1\end{array}\right).
\end{aligned}`}</Eq>
            <p>
              左边为 <M>E</M>，所以
            </p>
            <Eq>{String.raw`A^{-1}=\begin{pmatrix}0&0&1\\1&0&-1\\-1&1&1\end{pmatrix}.`}</Eq>
            <p><strong>验证：</strong></p>
            <Eq>{String.raw`AA^{-1}=\begin{pmatrix}1&1&0\\0&1&1\\1&0&0\end{pmatrix}\begin{pmatrix}0&0&1\\1&0&-1\\-1&1&1\end{pmatrix}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=E.`}</Eq>
            <p>
              <strong>（3）</strong><M>a=0</M> 时 <M>{String.raw`|A|=1`}</M>，且 <M>{String.raw`|B|=-2\ne0`}</M>，<M>B</M> 可逆。由 <M>{String.raw`|AB|=|A||B|`}</M>（定理 2.5.6）及 <M>{String.raw`|kA|=k^{3}|A|`}</M>、<M>{String.raw`|A^{T}|=|A|`}</M>、<M>{String.raw`|B^{-1}|=|B|^{-1}`}</M>、<M>{String.raw`|A^{*}|=|A|^{2}`}</M>：
            </p>
            <Eq>{String.raw`|2AB|=2^{3}|A||B|=8\cdot1\cdot(-2)=-16,\qquad |A^{T}B^{-1}|=|A|\cdot\frac{1}{|B|}=1\cdot\left(-\frac12\right)=-\frac12,`}</Eq>
            <Eq>{String.raw`|A^{*}B|=|A^{*}|\,|B|=|A|^{2}|B|=1\cdot(-2)=-2.`}</Eq>
          </>
        }
        keyPoint={
          <>
            含参数可逆先用 <M>{String.raw`|A|\ne0`}</M> 定条件，再代入具体参数用 <M>{String.raw`[A\mid E]`}</M> 求逆；乘积的行列式 <M>{String.raw`|AB|=|A||B|`}</M> 把“乘积可逆/为零”转化为行列式来判定。
          </>
        }
        pitfall={
          <>
            行变换中把 <M>{String.raw`r_1\leftrightarrow r_3`}</M> 与倍加的顺序弄乱；交换行会改变行列式符号，但 <M>{String.raw`[A\mid E]`}</M> 的整体行变换只要求左右同步，不必担心符号。求完逆一定要乘回验证。
          </>
        }
        method={
          <>
            参数 + 求逆 + 行列式综合题：<strong>第一问用行列式（快）→ 第二问用 [A|E]（稳）→ 第三问用 |AB|=|A||B| 与 |kA|、|A*| 公式（准）→ 乘回验证</strong>。
          </>
        }
      />

      <ExamNote title="伴随矩阵法与 [A|E] 行变换法：怎么选">
        <p>
          <strong>二阶矩阵：</strong>直接套 <M>{String.raw`A^{-1}=\frac1{|A|}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`}</M> 最快，先算 <M>{String.raw`|A|`}</M> 判可逆。
        </p>
        <p>
          <strong>三阶及以上、只需偶尔求一两个逆：</strong>伴随矩阵法要算 <M>{String.raw`n^2`}</M> 个代数余子式，适合“顺便要求 <M>{String.raw`A^*`}</M>”或矩阵较稀疏的题；
          <M>{String.raw`[A\mid E]`}</M> 行变换法只需按行消元，更适合求逆、解 <M>AX=B</M> 以及判断可逆性。
        </p>
        <p>
          <strong>含参数：</strong>先用 <M>{String.raw`|A|\ne0`}</M> 定可逆条件，再对具体参数用 <M>{String.raw`[A\mid E]`}</M>；若参数使左边出现零行，立即得出不可逆。
          两种方法结果应一致，最后都乘回验证。
        </p>
      </ExamNote>

      <ExamNote title="求秩、初等矩阵、[A|E] 与 |AB|：书写规范与检查清单">
        <p>
          <strong>求秩：</strong>写清“用初等行变换化为行阶梯形”，只写三种合法操作：<M>{String.raw`r_i\leftrightarrow r_j`}</M>、<M>{String.raw`r_i\leftarrow kr_i`}</M>（<M>k\ne0</M>）、<M>{String.raw`r_i\leftarrow r_i+kr_j`}</M>。
          最后写出阶梯形并数非零行；含参数时先分类（如 <M>a=1</M>、<M>a=-3</M>、其余），不要漏情况。
        </p>
        <p>
          <strong>用 [A|E] 求逆：</strong>只能作行变换，左右两半同步；若左边出现零行，说明 <M>A</M> 不可逆，立即停手并说明理由。求完一定写一句“经验证 <M>{String.raw`AA^{-1}=E`}</M>”。
        </p>
        <p>
          <strong>初等矩阵：</strong>左乘行变换、右乘列变换；<M>{String.raw`E_{ij}(k)`}</M> 的逆是 <M>{String.raw`E_{ij}(-k)`}</M>；行列式分别为 <M>-1,k,1</M>。
        </p>
        <p>
          <strong>可逆判定：</strong>选择最省力的条件：具体矩阵 → 算行列式或化行阶梯形；含参数 → 算行列式并因式分解；抽象矩阵 → 用定义凑 <M>AB=E</M>、用初等矩阵乘积或秩。
        </p>
        <p>
          <strong><M>{String.raw`|AB|=|A||B|`}</M> 的用法：</strong>它把“乘积是否可逆”转化为行列式：<M>AB</M> 可逆 <M>{String.raw`\iff A,B`}</M> 都可逆；<M>AB=O</M> 时 <M>A,B</M> 至少有一个不可逆。算 <M>{String.raw`|AB|`}</M>、<M>{String.raw`|A^{T}B^{-1}|`}</M>、<M>{String.raw`|A^{*}B|`}</M> 时先拆成 <M>{String.raw`|A|,|B|`}</M> 与已知公式，不要先算出 <M>AB</M>。
        </p>
      </ExamNote>

      <Pitfall title="五个最容易出错的点">
        <ul>
          <li>
            <strong>秩的定义：</strong>是最高阶非零子式的<strong>阶数</strong>，不是非零元素个数，也不是非零行数（除非已化为阶梯形）。
          </li>
          <li>
            <strong>初等变换：</strong>倍加必须是“另一行”；倍乘系数非零；不要写 <M>{String.raw`r_i\leftarrow r_i+kr_i`}</M>。
          </li>
          <li>
            <strong>行阶梯形：</strong>零行必须在底部；每个非零行主元必须比上一行主元更靠右；主元不一定是 1（行最简形才是 1）。
          </li>
          <li>
            <strong>可逆的等价条件：</strong><M>{String.raw`|A|\ne0\iff r(A)=n\iff A\overset{r}{\sim}E\iff A`}</M> 是初等矩阵乘积；只适用于<strong>方阵</strong>。
          </li>
          <li>
            <strong>初等矩阵方向：</strong>左乘 = 行变换，右乘 = 列变换；<M>{String.raw`E_{ij}(k)`}</M> 的 <M>k</M> 放在“被加行、来源列”的位置。
          </li>
        </ul>
      </Pitfall>

      <Connection label="接下来会看到">
        <p>
          <M>{String.raw`r(A)`}</M> 在第三章会被解释为行秩与列秩，并证明“行秩 = 列秩”；<M>{String.raw`[A\mid E]`}</M> 的行变换求逆与第四章的高斯消元法是同一套动作；
          第五章的特征值问题会反复用到“<M>{String.raw`|A|=0\iff r(A)<n`}</M>”与“可逆矩阵乘不改变秩”。这一节的初等矩阵，是把“操作”与“矩阵乘法”统一起来的关键工具。
        </p>
      </Connection>

      <KeyTakeaway
        title="§2.5 带走这六点"
        points={[
          <>
            秩 <M>{String.raw`r(A)`}</M> 是最高阶非零子式的阶数；<M>{String.raw`0\le r(A)\le\min\{m,n\}`}</M>，<M>{String.raw`r(A^{T})=r(A)`}</M>，<M>{String.raw`r(kA)=r(A)`}</M>（<M>k\ne0</M>）。
          </>,
          <>
            初等行/列变换不改变秩；化行阶梯形后，<strong>非零行数就是秩</strong>。求秩只用行变换即可，数非零行前先确认“零行在底、主元右移”。
          </>,
          <>
            初等矩阵：左乘做行变换，右乘做列变换；<M>{String.raw`E_{ij}^{-1}=E_{ij}`}</M>、<M>{String.raw`E_i(k)^{-1}=E_i(1/k)`}</M>、<M>{String.raw`E_{ij}(k)^{-1}=E_{ij}(-k)`}</M>；行列式 <M>-1,k,1</M>。
          </>,
          <>
            方阵 <M>A</M>：<M>{String.raw`A`}</M> 可逆 <M>{String.raw`\iff|A|\ne0`}</M> <M>{String.raw`\iff r(A)=n`}</M>，也等价于 <M>A</M> 行等价于 <M>E</M>、<M>A</M> 是初等矩阵乘积；
            用 <M>{String.raw`[A\mid E]`}</M> 行变换可求逆。
          </>,
          <>
            <M>{String.raw`|AB|=|A||B|`}</M>（证明见本节定理 2.5.6）；<M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>、<M>{String.raw`r(A+B)\le r(A)+r(B)`}</M>；可逆矩阵左乘/右乘不改变秩。
          </>,
          <>
            含参数秩题：先看特殊值，再作行变换提取参数因子，分情况讨论；求逆题：先判可逆，再 <M>{String.raw`[A\mid E]`}</M>，最后乘回验证。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.5"
        title="秩与初等变换：六道题检查“能不能规范写步骤”"
        intro="答案与解析在提交后出现；第 1–3 题查概念，第 4 题先讨论参数，第 5 题写出 [A|E] 的行变换过程再填矩阵，第 6 题注意多选。"
        questions={questions}
      />
    </>
  );
}
