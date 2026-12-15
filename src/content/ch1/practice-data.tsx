import type { Question, WrittenQuestion } from '@/components/quiz/types';
import { Eq, M } from '@/components/ui/Tex';

export interface PracticeLayer {
  code: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  title: string;
  strategy: string;
  meta: string;
  questions: Question[];
  written: WrittenQuestion[];
}

/* ------------------------------------------------------------------ L1 */

const L1_QUESTIONS: Question[] = [
  {
    id: 'practice-l1-1',
    type: 'single',
    layer: 'L1',
    tag: '高频',
    prompt: (
      <p>
        排列 <M>{String.raw`3\ 5\ 1\ 4\ 2`}</M> 的逆序数 <M>{String.raw`\tau`}</M>{' '}
        与奇偶性是（ ）。
      </p>
    ),
    options: [
      <>
        <M>{String.raw`\tau=5`}</M>，奇排列
      </>,
      <>
        <M>{String.raw`\tau=6`}</M>，偶排列
      </>,
      <>
        <M>{String.raw`\tau=6`}</M>，奇排列
      </>,
      <>
        <M>{String.raw`\tau=7`}</M>，偶排列
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          按「每个数后面比它小的数的个数」逐项统计：
          <M>{String.raw`3`}</M> 后面有 <M>{String.raw`1,2`}</M>（2 个）；
          <M>{String.raw`5`}</M> 后面有 <M>{String.raw`1,4,2`}</M>（3 个）；
          <M>{String.raw`1`}</M> 后面没有；
          <M>{String.raw`4`}</M> 后面有 <M>{String.raw`2`}</M>（1 个）；
          <M>{String.raw`2`}</M> 后面没有。
        </p>
        <p>
          合计 <M>{String.raw`\tau=2+3+0+1+0=6`}</M>，为偶数，所以是偶排列，选 B。
        </p>
      </>
    ),
    pitfall: (
      <p>
        把「逆序」理解成相邻两数的大小关系，或同一个逆序对在两个数处各数一次。固定「从左往右、只数右边比它小的数」，每对逆序恰好被数一次；逆序数为偶数时是偶排列。
      </p>
    ),
  },
  {
    id: 'practice-l1-2',
    type: 'multiple',
    layer: 'L1',
    tag: '概念辨析',
    prompt: (
      <p>
        关于 <M>{String.raw`n`}</M> 阶行列式的定义与性质，下列说法正确的有（ ）。
      </p>
    ),
    options: [
      <>3 阶行列式共有 6 项，其中 3 项带正号、3 项带负号。</>,
      <>4 阶行列式共有 24 项，可以用对角线法则写出全部项。</>,
      <>上三角行列式的值等于主对角线上元素的乘积。</>,
      <>
        若 <M>{String.raw`n\ge 2`}</M> 阶行列式有两行成比例，则它的值为 0。
      </>,
      <>对换排列中任意两个数，排列的奇偶性可能改变，也可能不变。</>,
    ],
    correct: [0, 2, 3],
    explanation: (
      <>
        <p>
          A 正确：3 阶行列式按定义有 <M>{String.raw`3!=6`}</M> 项，正项、负项各 3 项。
        </p>
        <p>
          B 错误：对角线法则只适用于 2 阶、3 阶；4 阶行列式按定义有{' '}
          <M>{String.raw`4!=24`}</M> 项，而对角线法则只能写出 8 项，会漏项。
        </p>
        <p>
          C 正确：上三角行列式中只有主对角线排列对应的项可能非零，故值为主对角线元素之积。
        </p>
        <p>
          D 正确：两行成比例时，可用「某行提公因子」与「两行相同则值为 0」推出行列式为 0（也可按行拆分证明）。
        </p>
        <p>
          E 错误：对换排列中任意两个数（一次对换）一定改变排列的奇偶性。
        </p>
        <p>所以选 A、C、D。</p>
      </>
    ),
    pitfall: (
      <p>
        「对角线法则可以推广到 4 阶」和「对换可能不改变奇偶性」是两个最常见的误判；三阶的正负项各半是因为 <M>{String.raw`3!`}</M> 个排列中奇、偶排列各占一半。
      </p>
    ),
  },
  {
    id: 'practice-l1-3',
    type: 'boolean',
    layer: 'L1',
    tag: '概念辨析',
    prompt: (
      <p>
        若 <M>{String.raw`n\ge2`}</M> 阶行列式的某一行元素全为 0，则这一行各元素的代数余子式也全为 0。
      </p>
    ),
    answer: false,
    explanation: (
      <>
        <p>
          <M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M>，而 <M>{String.raw`M_{ij}`}</M> 是划去第 <M>{String.raw`i`}</M> 行、第 <M>{String.raw`j`}</M> 列后得到的 <M>{String.raw`n-1`}</M> 阶行列式，不含第 <M>{String.raw`i`}</M> 行的任何元素。所以第 <M>{String.raw`i`}</M> 行全为 0 只能推出 <M>{String.raw`D=0`}</M>，不能推出该行的代数余子式为 0。
        </p>
        <p>
          反例：<M>{String.raw`D=\begin{vmatrix}0&0\\2&3\end{vmatrix}=0`}</M>，但 <M>{String.raw`A_{11}=3`}</M>、<M>{String.raw`A_{12}=-2`}</M>，都不为 0。故说法错误。
        </p>
      </>
    ),
    pitfall: (
      <p>
        把「某行全为 0 ⇒ 行列式为 0」与「该行代数余子式为 0」混为一谈；代数余子式恰好不含它所在行的元素，所以第 <M>{String.raw`i`}</M> 行是否为 0 与 <M>{String.raw`A_{ij}`}</M> 无关。
      </p>
    ),
  },
  {
    id: 'practice-l1-4',
    type: 'single',
    layer: 'L1',
    tag: '期中风格',
    prompt: (
      <p>
        设 <M>{String.raw`n`}</M> 元齐次线性方程组的系数行列式{' '}
        <M>{String.raw`D\neq 0`}</M>，则（ ）。
      </p>
    ),
    options: [
      <>方程组只有零解</>,
      <>方程组有非零解</>,
      <>方程组无解</>,
      <>方程组可能只有零解，也可能有非零解</>,
    ],
    correct: 0,
    explanation: (
        <p>
          齐次方程组一定有零解。当 <M>{String.raw`D\neq 0`}</M> 时，由克拉默法则，
          <M>{String.raw`x_j=\dfrac{D_j}{D}`}</M>；齐次方程组的常数项全为 0，所以每个{' '}
          <M>{String.raw`D_j=0`}</M>，从而 <M>{String.raw`x_j=0`}</M>（<M>{String.raw`j=1,\dots,n`}</M>），
          即只有零解，选 A。
        </p>
    ),
    pitfall: (
      <p>
        把结论记反：<M>{String.raw`D\neq 0`}</M> 时唯一解就是零解；<M>{String.raw`D=0`}</M>{' '}
        时齐次方程组才有非零解。不要看到「齐次」就条件反射地选「有非零解」。
      </p>
    ),
  },
];

/* ------------------------------------------------------------------ L2 */

const L2_QUESTIONS: Question[] = [
  {
    id: 'practice-l2-1',
    type: 'multiNumeric',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        <p>计算下列行列式（填数值）：</p>
        <p>
          （1）<M>{String.raw`\begin{vmatrix}2&-3\\4&5\end{vmatrix}`}</M>；
        </p>
        <p>
          （2）<M>{String.raw`\begin{vmatrix}2&1&3\\0&2&1\\1&0&2\end{vmatrix}`}</M>。
        </p>
      </>
    ),
    blanks: [
      { prefix: '（1）', answer: 22 },
      { prefix: '（2）', answer: 3 },
    ],
    explanation: (
      <>
        <p>
          （1）二阶行列式等于主对角线乘积减副对角线乘积：
          <M>{String.raw`2\times 5-(-3)\times 4=10+12=22`}</M>。
        </p>
        <p>
          （2）按第 1 行展开：
          <M>{String.raw`2(2\cdot 2-1\cdot 0)-1(0\cdot 2-1\cdot 1)+3(0\cdot 0-2\cdot 1)=8+1-6=3`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <p>
        二阶行列式是 <M>{String.raw`ad-bc`}</M>，不是 <M>{String.raw`ad+bc`}</M>；三阶按行展开时第二项带负号，写成{' '}
        <M>{String.raw`a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}`}</M> 等价形式时别漏符号。
      </p>
    ),
  },
  {
    id: 'practice-l2-2',
    type: 'matrix',
    layer: 'L2',
    tag: '高频',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`A=\begin{pmatrix}1&2&0\\0&1&3\\2&0&1\end{pmatrix}`}</M>，写出{' '}
          <M>{String.raw`A`}</M> 的代数余子式矩阵 <M>{String.raw`(A_{ij})_{3\times 3}`}</M>
          （第 <M>{String.raw`i`}</M> 行第 <M>{String.raw`j`}</M> 列的元素为{' '}
          <M>{String.raw`A_{ij}`}</M>）。
        </p>
      </>
    ),
    rows: 3,
    cols: 3,
    answer: [
      [1, 6, -2],
      [-2, 1, 4],
      [6, -3, 1],
    ],
    prefix: <M>{String.raw`(A_{ij})=`}</M>,
    explanation: (
      <>
        <p>
          <M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M>。例如
          <M>{String.raw`A_{12}=-\begin{vmatrix}0&3\\2&1\end{vmatrix}=-(-6)=6`}</M>，
          <M>{String.raw`A_{23}=-\begin{vmatrix}1&2\\2&0\end{vmatrix}=-(-4)=4`}</M>，
          <M>{String.raw`A_{32}=-\begin{vmatrix}1&0\\0&3\end{vmatrix}=-3`}</M>。
        </p>
        <p>
          逐个算出：
          <M>{String.raw`A_{11}=1,\ A_{12}=6,\ A_{13}=-2;\ A_{21}=-2,\ A_{22}=1,\ A_{23}=4;\ A_{31}=6,\ A_{32}=-3,\ A_{33}=1`}</M>，
          所以
        </p>
        <Eq>{String.raw`(A_{ij})=\begin{pmatrix}1&6&-2\\-2&1&4\\6&-3&1\end{pmatrix}.`}</Eq>
      </>
    ),
    pitfall: (
      <p>
        代数余子式一定要乘 <M>{String.raw`(-1)^{i+j}`}</M>，且第 <M>{String.raw`i`}</M> 行第{' '}
        <M>{String.raw`j`}</M> 列的位置不能写反。例如 <M>{String.raw`A_{12}=-M_{12}`}</M>，而{' '}
        <M>{String.raw`M_{12}=\begin{vmatrix}0&3\\2&1\end{vmatrix}=-6`}</M>，所以{' '}
        <M>{String.raw`A_{12}=6`}</M>；符号只由 <M>{String.raw`(-1)^{i+j}`}</M> 决定，与元素{' '}
        <M>{String.raw`a_{12}=2`}</M> 的正负无关。不要因为余子式里出现 0 或元素看起来是正的，就漏掉{' '}
        <M>{String.raw`(-1)^{i+j}`}</M>。
      </p>
    ),
  },
  {
    id: 'practice-l2-3',
    type: 'numeric',
    layer: 'L2',
    tag: '高频',
    prompt: (
      <p>
        已知 3 阶行列式 <M>{String.raw`D=4`}</M>。先交换第 1、2 行，再把第 3 行乘以 2，所得行列式的值为（填数值）。
      </p>
    ),
    answer: -8,
    explanation: (
      <p>
        交换两行，行列式变号：<M>{String.raw`D\mapsto -D=-4`}</M>；把某一行乘以 2，行列式的值乘以 2
        （不是 <M>{String.raw`2^3`}</M>）：<M>{String.raw`-4\times 2=-8`}</M>。
      </p>
    ),
    pitfall: (
      <p>
        「某一行乘 2」只让行列式乘 2；只有「所有行（整个矩阵）都乘 2」才乘{' '}
        <M>{String.raw`2^3=8`}</M>。另外交换两行后不要忘记变号。
      </p>
    ),
  },
  {
    id: 'practice-l2-4',
    type: 'expression',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <p>
        设 <M>{String.raw`D_n`}</M> 是 <M>{String.raw`n`}</M> 阶行列式，其主对角线上的元素依次为{' '}
        <M>{String.raw`1,2,\dots,n`}</M>，主对角线下方元素全为 0（即上三角行列式）。用{' '}
        <M>{String.raw`n`}</M> 表示 <M>{String.raw`D_n`}</M>。
      </p>
    ),
    expected: 'n!',
    prefix: <M>{String.raw`D_n=`}</M>,
    placeholder: '如 n! 或 n(n-1)/2',
    hint: (
      <>
        支持 + − × ÷、乘方 ^、阶乘 ! 与括号；例如 <code>n!</code> 表示 <M>{String.raw`n`}</M>{' '}
        的阶乘。
      </>
    ),
    answerText: <M>{String.raw`n!`}</M>,
    explanation: (
      <p>
        上三角行列式只有主对角线排列对应的那一项非零，故{' '}
        <M>{String.raw`D_n=1\cdot 2\cdots n=n!`}</M>。
      </p>
    ),
    pitfall: (
      <p>
        三角行列式的值是主对角线元素的乘积，不是它们的和；不要误写成{' '}
        <M>{String.raw`n^n`}</M> 或 <M>{String.raw`\dfrac{n(n+1)}{2}`}</M>。
      </p>
    ),
  },
];

/* ------------------------------------------------------------------ L3 */

const L3_QUESTIONS: Question[] = [
  {
    id: 'practice-l3-1',
    type: 'order',
    layer: 'L3',
    tag: '方法',
    prompt: (
      <p>
        要计算 <M>{String.raw`D=\begin{vmatrix}1&2&3\\2&5&8\\1&5&8\end{vmatrix}`}</M>
        ，下面是把 <M>{String.raw`D`}</M> 化为上三角行列式的步骤（已打乱）。请把它们排成正确的顺序。
      </p>
    ),
    items: [
      <>观察第 1 列：以第 1 行为基准，消去第 2、3 行的首元。</>,
      <>
        <M>{String.raw`r_2\leftarrow r_2-2r_1`}</M>，
        <M>{String.raw`r_3\leftarrow r_3-r_1`}</M>，得第 2 行{' '}
        <M>{String.raw`(0,1,2)`}</M>、第 3 行 <M>{String.raw`(0,3,5)`}</M>。
      </>,
      <>
        <M>{String.raw`r_3\leftarrow r_3-3r_2`}</M>，得第 3 行{' '}
        <M>{String.raw`(0,0,-1)`}</M>。
      </>,
      <>
        化为上三角行列式，值等于对角线元素之积：<M>{String.raw`1\times 1\times(-1)=-1`}</M>。
      </>,
    ],
    correctOrder: [0, 1, 2, 3],
    startOrder: [2, 0, 3, 1],
    hint: '先用第 1 行消第 1 列，再用第 2 行消第 3 行，最后才求值。',
    explanation: (
      <>
        <p>
          倍加变换 <M>{String.raw`r_i\leftarrow r_i+kr_j`}</M>（<M>{String.raw`i\neq j`}</M>）
          不改变行列式的值。先把第 1 列第 2、3 行的非零元消掉，再把第 3 行第 2 列的 3 消掉：
        </p>
        <Eq>{String.raw`\begin{vmatrix}1&2&3\\2&5&8\\1&5&8\end{vmatrix}\xrightarrow{r_2-2r_1,\ r_3-r_1}\begin{vmatrix}1&2&3\\0&1&2\\0&3&5\end{vmatrix}\xrightarrow{r_3-3r_2}\begin{vmatrix}1&2&3\\0&1&2\\0&0&-1\end{vmatrix}=1\cdot1\cdot(-1)=-1.`}</Eq>
      </>
    ),
    pitfall: (
      <p>
        每一步都只能用「另一行」的倍数加到本行，不能 <M>{String.raw`r_i\leftarrow r_i+kr_i`}</M>；本题全程只用倍加，所以行列式符号不变。若中途交换两行，必须变号。
      </p>
    ),
  },
  {
    id: 'practice-l3-2',
    type: 'single',
    layer: 'L3',
    tag: '期中风格',
    prompt: (
      <p>
        设 <M>{String.raw`\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3`}</M> 为 3 维列向量，且{' '}
        <M>{String.raw`\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=2`}</M>。则{' '}
        <M>{String.raw`\det(2\boldsymbol{a}_1,\ 3\boldsymbol{a}_2,\ \boldsymbol{a}_3)=`}</M>
        （ ）。
      </p>
    ),
    options: [
      <><M>{String.raw`6`}</M></>,
      <><M>{String.raw`12`}</M></>,
      <><M>{String.raw`16`}</M></>,
      <><M>{String.raw`24`}</M></>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          由“某列乘 <M>{String.raw`k`}</M>，行列式乘 <M>{String.raw`k`}</M>”（对列同样成立）：从第 1 列提出{' '}
          <M>{String.raw`2`}</M>，从第 2 列提出 <M>{String.raw`3`}</M>，第 3 列不动，所以
        </p>
        <Eq>{String.raw`\det(2\boldsymbol{a}_1,\ 3\boldsymbol{a}_2,\ \boldsymbol{a}_3)=2\times3\times\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=6\times2=12.`}</Eq>
        <p>
          所以选 B。
        </p>
      </>
    ),
    pitfall: (
      <p>
        这里只把第 1 列乘 2、第 2 列乘 3，因子是 <M>{String.raw`2\times3=6`}</M>，结果{' '}
        <M>{String.raw`6\times2=12`}</M>；不要当成整个矩阵乘 2（那会乘 <M>{String.raw`2^3=8`}</M>），也不要漏乘原来的{' '}
        <M>{String.raw`D=2`}</M>。
      </p>
    ),
  },
  {
    id: 'practice-l3-3',
    type: 'numeric',
    layer: 'L3',
    tag: '高频',
    prompt: (
      <p>
        计算行列式{' '}
        <M>{String.raw`D=\begin{vmatrix}3&1&2\\2&3&1\\1&2&3\end{vmatrix}`}</M>（填数值）。
      </p>
    ),
    answer: 18,
    explanation: (
      <>
        <p>
          观察：每一行的元素之和都等于 6。把第 2、3 列加到第 1 列，再提出公因子 6：
        </p>
        <Eq>{String.raw`D=\begin{vmatrix}6&1&2\\6&3&1\\6&2&3\end{vmatrix}=6\begin{vmatrix}1&1&2\\1&3&1\\1&2&3\end{vmatrix}.`}</Eq>
        <p>
          作 <M>{String.raw`r_2-r_1,\ r_3-r_1`}</M>，再按第 1 列展开：
        </p>
        <Eq>{String.raw`D=6\begin{vmatrix}1&1&2\\0&2&-1\\0&1&1\end{vmatrix}=6\bigl(2\cdot1-(-1)\cdot1\bigr)=6\times3=18.`}</Eq>
      </>
    ),
    pitfall: (
      <p>
        只有「每一行（列）的和都相等」时，才能把所有列（行）加到同一列（行）；只把其中一列加过去会改变行列式的值。提出公因子后记得乘回去。
      </p>
    ),
  },
  {
    id: 'practice-l3-4',
    type: 'single',
    layer: 'L3',
    tag: '高频',
    prompt: (
      <p>
        设 <M>{String.raw`\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=5`}</M>，则{' '}
        <M>{String.raw`\det(\boldsymbol{a}_1+2\boldsymbol{a}_2,\ \boldsymbol{a}_2,\ 3\boldsymbol{a}_3)=`}</M>
        （ ）。
      </p>
    ),
    options: [
      <><M>{String.raw`5`}</M></>,
      <><M>{String.raw`15`}</M></>,
      <><M>{String.raw`30`}</M></>,
      <><M>{String.raw`45`}</M></>,
    ],
    correct: 1,
    explanation: (
      <p>
        第 1 列加上第 2 列的 2 倍，行列式的值不变（倍加）；第 3 列乘以 3，行列式的值乘以 3（某列乘{' '}
        <M>{String.raw`k`}</M>，可提出 <M>{String.raw`k`}</M>）。所以原式{' '}
        <M>{String.raw`=3\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=3\times5=15`}</M>，选 B。
      </p>
    ),
    pitfall: (
      <p>
        倍加不改变值，提公因子才会改变值；不要把两列的变换合并成「乘以 6」或「乘以 9」。只有一列乘 3，行列式就乘 3。
      </p>
    ),
  },
];

/* ------------------------------------------------------------------ L4 */

const L4_QUESTIONS: Question[] = [
  {
    id: 'practice-l4-1',
    type: 'numeric',
    layer: 'L4',
    tag: '综合',
    prompt: (
      <>
        <p>计算 4 阶行列式（提示：先用第 1 行把第 1 列的其余元素消成 0，再化为上三角）</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&2&3&4\\2&6&7&9\\0&2&4&2\\1&2&3&6\end{vmatrix}`}</Eq>
        <p>（填数值）。</p>
      </>
    ),
    answer: 12,
    explanation: (
      <>
        <p>
          作倍加变换（行列式值不变）：<M>{String.raw`r_2\leftarrow r_2-2r_1`}</M>，得第 2 行{' '}
          <M>{String.raw`(0,2,1,1)`}</M>；<M>{String.raw`r_4\leftarrow r_4-r_1`}</M>，得第 4 行{' '}
          <M>{String.raw`(0,0,0,2)`}</M>。再作 <M>{String.raw`r_3\leftarrow r_3-r_2`}</M>（用更新后的第 2 行），得第 3 行{' '}
          <M>{String.raw`(0,0,3,1)`}</M>：
        </p>
        <Eq>{String.raw`D=\begin{vmatrix}1&2&3&4\\0&2&1&1\\0&0&3&1\\0&0&0&2\end{vmatrix}=1\times2\times3\times2=12.`}</Eq>
      </>
    ),
    pitfall: (
      <p>
        <M>{String.raw`r_3\leftarrow r_3-r_2`}</M> 用的是更新后的第 2 行{' '}
        <M>{String.raw`(0,2,1,1)`}</M>，不是原来的 <M>{String.raw`(2,6,7,9)`}</M>；全程只用倍加（没有交换、没有提公因子），所以不需要变号。
      </p>
    ),
  },
  {
    id: 'practice-l4-2',
    type: 'multiNumeric',
    layer: 'L4',
    tag: '高频',
    prompt: (
      <>
        <p>设 4 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}2&1&1&0\\1&2&0&1\\0&1&2&1\\1&0&1&3\end{vmatrix},`}</Eq>
        <p>
          <M>{String.raw`A_{ij}`}</M> 为元素 <M>{String.raw`a_{ij}`}</M> 的代数余子式。填空（每空填一个数值）：
        </p>
        <p>
          （1）<M>{String.raw`A_{31}+A_{32}+A_{33}+A_{34}`}</M>；
        </p>
        <p>
          （2）<M>{String.raw`2A_{41}+4A_{42}+0\cdot A_{43}+2A_{44}`}</M>。
        </p>
      </>
    ),
    blanks: [
      { prefix: '（1）', answer: 6 },
      { prefix: '（2）', answer: 0 },
    ],
    explanation: (
      <>
        <p>
          （1）由替换行公式，<M>{String.raw`A_{31}+A_{32}+A_{33}+A_{34}`}</M> 等于把第 3 行换成{' '}
          <M>{String.raw`(1,1,1,1)`}</M> 后的行列式：
        </p>
        <Eq>{String.raw`\begin{vmatrix}2&1&1&0\\1&2&0&1\\1&1&1&1\\1&0&1&3\end{vmatrix}\xrightarrow{r_1-2r_3,\ r_2-r_3,\ r_4-r_3}\begin{vmatrix}0&-1&-1&-2\\0&1&-1&0\\1&1&1&1\\0&-1&0&2\end{vmatrix}.`}</Eq>
        <p>按第 1 列展开：唯一非零元是第 3 行的 1，符号 <M>{String.raw`(-1)^{3+1}=1`}</M>，故</p>
        <Eq>{String.raw`=\begin{vmatrix}-1&-1&-2\\1&-1&0\\-1&0&2\end{vmatrix}=-1\cdot(-2)-(-1)\cdot2+(-2)\cdot(-1)=6.`}</Eq>
        <p>
          （2）系数向量是 <M>{String.raw`(2,4,0,2)=2(1,2,0,1)`}</M>，恰为第 2 行的 2 倍。由替换行公式，原式等于把第 4 行换成{' '}
          <M>{String.raw`2(1,2,0,1)`}</M> 后的行列式；此时第 2、4 行成比例，故行列式为{' '}
          <M>{String.raw`0`}</M>（也可写成 <M>{String.raw`2\sum_{j=1}^{4}a_{2j}A_{4j}=0`}</M>，即异乘变零）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        （2）的系数向量 <M>{String.raw`(2,4,0,2)`}</M> 是第 2 行的 2 倍，不是第 2 行本身，更不是第 4 行；替换的是第 4 行，替换后第 2、4 行成比例 ⇒ 0，不要误算成 <M>{String.raw`2D`}</M>。第（1）问替换行后要重新消元计算，注意 <M>{String.raw`r_1-2r_3`}</M> 等用的是新的第 3 行。
      </p>
    ),
  },
  {
    id: 'practice-l4-3',
    type: 'multiNumeric',
    layer: 'L4',
    tag: '期中风格',
    prompt: (
      <>
        <p>用克拉默法则解线性方程组</p>
        <Eq>{String.raw`\begin{cases}x+y+2z=9,\\2x+y+z=7,\\x+2y+z=8.\end{cases}`}</Eq>
        <p>
          填出 <M>{String.raw`x,\ y,\ z`}</M> 的值。
        </p>
      </>
    ),
    blanks: [
      { prefix: 'x = ', answer: 1 },
      { prefix: 'y = ', answer: 2 },
      { prefix: 'z = ', answer: 3 },
    ],
    explanation: (
      <>
        <p>系数行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&1&2\\2&1&1\\1&2&1\end{vmatrix}=1(1-2)-1(2-1)+2(4-1)=4\neq0,`}</Eq>
        <p>
          可用克拉默法则。分别把第 1、2、3 列换成常数项列{' '}
          <M>{String.raw`(9,7,8)^{\mathrm T}`}</M>：
        </p>
        <Eq>{String.raw`D_1=\begin{vmatrix}9&1&2\\7&1&1\\8&2&1\end{vmatrix}=4,\quad D_2=\begin{vmatrix}1&9&2\\2&7&1\\1&8&1\end{vmatrix}=8,\quad D_3=\begin{vmatrix}1&1&9\\2&1&7\\1&2&8\end{vmatrix}=12.`}</Eq>
        <p>
          所以 <M>{String.raw`x=\dfrac{D_1}{D}=1,\ y=\dfrac{D_2}{D}=2,\ z=\dfrac{D_3}{D}=3`}</M>
          。代回检验：<M>{String.raw`1+2+6=9`}</M>，<M>{String.raw`2+2+3=7`}</M>，
          <M>{String.raw`1+4+3=8`}</M>，成立。
        </p>
      </>
    ),
    pitfall: (
      <p>
        先确认 <M>{String.raw`D=4\neq0`}</M> 再用克拉默法则；<M>{String.raw`D_j`}</M>{' '}
        只把第 <M>{String.raw`j`}</M> 列换成常数项列，其余两列不动。算完三个比值后用回代检验，比反复核对行列式更快。
      </p>
    ),
  },
];

const L4_WRITTEN: WrittenQuestion[] = [
  {
    id: 'practice-l4-written',
    label: '4.',
    title: '三对角行列式：递推与通项',
    points: 10,
    tag: '期中风格',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n\ge1`}</M>，<M>{String.raw`n`}</M> 阶行列式 <M>{String.raw`D_n`}</M> 的主对角线元素都是 4，上副对角线元素都是 3，下副对角线元素都是 1，其余元素全为 0。例如
        </p>
        <Eq>{String.raw`D_4=\begin{vmatrix}4&3&0&0\\1&4&3&0\\0&1&4&3\\0&0&1&4\end{vmatrix}.`}</Eq>
        <p>（1）求 <M>{String.raw`D_1,D_2`}</M>；</p>
        <p>（2）证明递推关系 <M>{String.raw`D_n=4D_{n-1}-3D_{n-2}`}</M>（<M>{String.raw`n\ge3`}</M>）；</p>
        <p>（3）求 <M>{String.raw`D_n`}</M> 的通项公式，并验证 <M>{String.raw`D_4=121`}</M>。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`D_1=4,\ D_2=13`}</M>；</p>
        <p>（2）证明见关键步骤；</p>
        <p>
          （3）<M>{String.raw`D_n=\dfrac{3^{n+1}-1}{2}`}</M>（<M>{String.raw`n\ge1`}</M>），且 <M>{String.raw`D_4=121`}</M>。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`D_1=4`}</M>；<M>{String.raw`D_2=\begin{vmatrix}4&3\\1&4\end{vmatrix}=16-3=13`}</M>。
        </p>
        <p>
          <strong>（2）</strong> 当 <M>{String.raw`n\ge3`}</M> 时按第 1 行展开：<M>{String.raw`D_n=4D_{n-1}+3\cdot(-1)^{1+2}M_{12}`}</M>。而{' '}
          <M>{String.raw`M_{12}`}</M> 的第一列只有一个非零元 1，划去它所在的行、列后剩下的是同型的{' '}
          <M>{String.raw`n-2`}</M> 阶行列式，故 <M>{String.raw`M_{12}=D_{n-2}`}</M>。于是
        </p>
        <Eq>{String.raw`D_n=4D_{n-1}-3D_{n-2}\qquad(n\ge3).`}</Eq>
        <p>
          <strong>（3）</strong> 由递推式得 <M>{String.raw`D_n-D_{n-1}=3(D_{n-1}-D_{n-2})`}</M>（<M>{String.raw`n\ge3`}</M>），所以
        </p>
        <Eq>{String.raw`D_n-D_{n-1}=3^{n-2}(D_2-D_1)=3^{n-2}\times9=3^n\qquad(n\ge2).`}</Eq>
        <p>于是（<M>{String.raw`n\ge2`}</M>）</p>
        <Eq>{String.raw`D_n=D_1+\sum_{k=2}^{n}(D_k-D_{k-1})=4+(3^2+3^3+\cdots+3^n)=4+\frac{3^{n+1}-9}{2}=\frac{3^{n+1}-1}{2}.`}</Eq>
        <p>
          当 <M>{String.raw`n=1`}</M> 时公式给出 <M>{String.raw`(3^2-1)/2=4=D_1`}</M>，故对一切{' '}
          <M>{String.raw`n\ge1`}</M> 成立。验证：<M>{String.raw`D_3=(3^4-1)/2=40`}</M>，
          <M>{String.raw`D_4=(3^5-1)/2=121`}</M>，与递推 <M>{String.raw`D_4=4\times40-3\times13=160-39=121`}</M> 一致。
        </p>
        <p>
          也可用数学归纳法：<M>{String.raw`n=1,2`}</M> 成立；若 <M>{String.raw`D_{n-1}=(3^n-1)/2`}</M>、
          <M>{String.raw`D_{n-2}=(3^{n-1}-1)/2`}</M>，则
          <M>{String.raw`D_n=4\cdot\dfrac{3^n-1}{2}-3\cdot\dfrac{3^{n-1}-1}{2}=\dfrac{4\cdot3^n-4-3^n+3}{2}=\dfrac{3^{n+1}-1}{2}`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>（1）<M>{String.raw`D_1,D_2`}</M>（2 分）；（2）正确展开并说明{' '}
          <M>{String.raw`M_{12}=D_{n-2}`}</M>、符号为负（4 分）；（3）推出 <M>{String.raw`D_n-D_{n-1}=3^n`}</M>{' '}
          或完成归纳并写出通项（3 分），验证 <M>{String.raw`D_4=121`}</M>（1 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        上副对角线为 3、下副对角线为 1，展开时第二项是{' '}
        <M>{String.raw`3\cdot(-1)^{1+2}M_{12}=-3D_{n-2}`}</M>，乘积是{' '}
        <M>{String.raw`3\times1=3`}</M>；若误把两条副对角线都当成 3，递推会变成{' '}
        <M>{String.raw`4D_{n-1}-9D_{n-2}`}</M>。另外起点是 <M>{String.raw`D_1=4,\ D_2=13`}</M>，不要漏掉。
      </p>
    ),
  },
];

/* ------------------------------------------------------------------ L5 */

const L5_QUESTIONS: Question[] = [
  {
    id: 'practice-l5-1',
    type: 'expression',
    layer: 'L5',
    tag: '规律探索',
    prompt: (
      <p>
        把 <M>{String.raw`1,\,2n,\,2,\,2n-1,\,\dots,\,n,\,n+1`}</M> 排成一个{' '}
        <M>{String.raw`2n`}</M> 阶排列（<M>{String.raw`n\ge 2`}</M>），用{' '}
        <M>{String.raw`n`}</M> 表示它的逆序数 <M>{String.raw`\tau`}</M>。
      </p>
    ),
    expected: 'n(n-1)',
    prefix: <M>{String.raw`\tau=`}</M>,
    placeholder: '用 n 表示，如 n(n-1)/2',
    answerText: <M>{String.raw`n(n-1)`}</M>,
    explanation: (
      <>
        <p>
          把排列拆成两组看：小数 <M>{String.raw`1,2,\dots,n`}</M> 按升序出现，大数{' '}
          <M>{String.raw`2n,2n-1,\dots,n+1`}</M> 按降序出现，并且交错排列：
          <M>{String.raw`1,2n,2,2n-1,\dots,n,n+1`}</M>。
        </p>
        <p>
          ① 大数之间：<M>{String.raw`2n,2n-1,\dots,n+1`}</M> 完全降序，任意两个大数都构成逆序，共{' '}
          <M>{String.raw`\binom n2=\dfrac{n(n-1)}{2}`}</M> 个。
        </p>
        <p>
          ② 大数与小数之间：大数 <M>{String.raw`2n+1-j`}</M>（<M>{String.raw`j=1,\dots,n`}</M>）出现在第{' '}
          <M>{String.raw`j`}</M> 个小数之后，它后面还有 <M>{String.raw`n-j`}</M> 个小数，且这些小数都比它小，
          所以贡献 <M>{String.raw`n-j`}</M> 个逆序；对 <M>{String.raw`j`}</M> 求和得{' '}
          <M>{String.raw`\dfrac{n(n-1)}{2}`}</M>。
        </p>
        <p>
          ③ 小数之间升序，无逆序；小数在大数前面且更小，也不构成逆序。合计{' '}
          <M>{String.raw`\tau=\dfrac{n(n-1)}{2}+\dfrac{n(n-1)}{2}=n(n-1)`}</M>。例如{' '}
          <M>{String.raw`n=2`}</M> 时排列为 <M>{String.raw`1,4,2,3`}</M>，逆序对是{' '}
          <M>{String.raw`(4,2),(4,3)`}</M>，共 2 个，公式给出 <M>{String.raw`2\times1=2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <p>
        最容易漏掉「大数与大数之间」的逆序：它们按降序出现，任意两个大数都构成逆序。只数大数—小数之间的贡献会得到{' '}
        <M>{String.raw`\dfrac{n(n-1)}{2}`}</M>，只是答案的一半；用 <M>{String.raw`n=2`}</M> 检验可快速发现错误。
      </p>
    ),
  },
];

const L5_WRITTEN: WrittenQuestion[] = [
  {
    id: 'practice-l5-written-1',
    label: '2.',
    title: '周期三对角行列式：从算前几项到发现周期',
    points: 10,
    tag: '规律探索',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n\ge1`}</M>，<M>{String.raw`n`}</M> 阶行列式 <M>{String.raw`D_n`}</M> 的主对角线元素全为 1，上、下副对角线元素也全为 1，其余元素全为 0。例如
        </p>
        <Eq>{String.raw`D_4=\begin{vmatrix}1&1&0&0\\1&1&1&0\\0&1&1&1\\0&0&1&1\end{vmatrix}.`}</Eq>
        <p>（1）计算 <M>{String.raw`D_1,D_2,\dots,D_6`}</M>；</p>
        <p>
          （2）证明递推关系 <M>{String.raw`D_n=D_{n-1}-D_{n-2}`}</M>（<M>{String.raw`n\ge3`}</M>），并由此证明{' '}
          <M>{String.raw`D_{n+6}=D_n`}</M> 对一切 <M>{String.raw`n\ge1`}</M> 成立；
        </p>
        <p>（3）求 <M>{String.raw`D_{2026}`}</M> 的值。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`D_1,D_2,\dots,D_6`}</M> 依次为 <M>{String.raw`1,\ 0,\ -1,\ -1,\ 0,\ 1`}</M>；</p>
        <p>（2）见关键步骤；</p>
        <p>（3）<M>{String.raw`D_{2026}=-1`}</M>。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`D_1=1`}</M>；<M>{String.raw`D_2=\begin{vmatrix}1&1\\1&1\end{vmatrix}=0`}</M>；
        </p>
        <Eq>{String.raw`D_3=\begin{vmatrix}1&1&0\\1&1&1\\0&1&1\end{vmatrix}=1(1-1)-1(1-0)=-1.`}</Eq>
        <p>
          继续直接展开（或利用下面（2）中独立证明的递推），得 <M>{String.raw`D_4=-1,\ D_5=0,\ D_6=1`}</M>。即前 6 项依次为{' '}
          <M>{String.raw`1,\ 0,\ -1,\ -1,\ 0,\ 1`}</M>。
        </p>
        <p>
          <strong>（2）</strong> <M>{String.raw`n\ge3`}</M> 时按第 1 行展开：<M>{String.raw`D_n=D_{n-1}+1\cdot(-1)^{1+2}M_{12}`}</M>。而{' '}
          <M>{String.raw`M_{12}`}</M> 的第一列只有一个非零元 1，划去它所在的行、列后剩下 <M>{String.raw`D_{n-2}`}</M>，故
        </p>
        <Eq>{String.raw`D_n=D_{n-1}-D_{n-2}\qquad(n\ge3).`}</Eq>
        <p>由此，对 <M>{String.raw`n\ge1`}</M>：</p>
        <Eq>{String.raw`D_{n+2}=D_{n+1}-D_n,\qquad D_{n+3}=D_{n+2}-D_{n+1}=(D_{n+1}-D_n)-D_{n+1}=-D_n.`}</Eq>
        <p>
          再把 <M>{String.raw`n`}</M> 换成 <M>{String.raw`n+3`}</M>，得 <M>{String.raw`D_{n+6}=-D_{n+3}=D_n`}</M>，即{' '}
          <M>{String.raw`D_n`}</M> 以 6 为周期。
        </p>
        <p>
          <strong>（3）</strong> <M>{String.raw`2026=6\times337+4`}</M>，故 <M>{String.raw`D_{2026}=D_4=-1`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>（1）前 6 项（3 分）；（2）递推关系正确（2 分），由递推推出{' '}
          <M>{String.raw`D_{n+3}=-D_n`}</M> 进而得周期 6（3 分）；（3）结果 <M>{String.raw`-1`}</M>（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        按第 1 行展开的第二项是 <M>{String.raw`1\cdot(-1)^{1+2}M_{12}=-D_{n-2}`}</M>，写成{' '}
        <M>{String.raw`+D_{n-2}`}</M> 会得到错误的递推和周期；周期是 6，算 <M>{String.raw`D_{2026}`}</M>{' '}
        时先算 <M>{String.raw`2026\bmod 6=4`}</M>，对应 <M>{String.raw`D_4=-1`}</M>，不要与 <M>{String.raw`D_1`}</M> 混淆。
      </p>
    ),
  },
  {
    id: 'practice-l5-written-2',
    label: '3.',
    title: '奇数阶反对称型行列式为什么等于 0',
    points: 10,
    tag: '证明',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n`}</M> 为奇数，<M>{String.raw`n`}</M> 阶行列式{' '}
          <M>{String.raw`D=\det(a_{ij})`}</M> 满足：对任意 <M>{String.raw`i,j=1,2,\dots,n`}</M>，都有{' '}
          <M>{String.raw`a_{ij}=-a_{ji}`}</M>（特别地，<M>{String.raw`a_{ii}=0`}</M>）。
        </p>
        <p>（1）证明 <M>{String.raw`D=0`}</M>；</p>
        <p>
          （2）若把 <M>{String.raw`n`}</M> 改为偶数，结论是否仍成立？若成立，请证明；若不成立，请举出一个反例；
        </p>
        <p>
          （3）计算 3 阶行列式{' '}
          <M>{String.raw`\begin{vmatrix}0&1&2\\-1&0&3\\-2&-3&0\end{vmatrix}`}</M> 的值，验证（1）。
        </p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`D=0`}</M>，证明见关键步骤；</p>
        <p>
          （2）<M>{String.raw`n`}</M> 为偶数时结论不成立，反例：{' '}
          <M>{String.raw`\begin{vmatrix}0&1\\-1&0\end{vmatrix}=1\neq0`}</M>；
        </p>
        <p>（3）值为 <M>{String.raw`0`}</M>。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> 记 <M>{String.raw`A=(a_{ij})`}</M>，则转置后的数表{' '}
          <M>{String.raw`A^{\mathrm T}`}</M> 的第 <M>{String.raw`i`}</M> 行第 <M>{String.raw`j`}</M>{' '}
          列元素为 <M>{String.raw`a_{ji}=-a_{ij}`}</M>。因此 <M>{String.raw`A^{\mathrm T}`}</M>{' '}
          的每一行都是 <M>{String.raw`A`}</M> 对应行的 <M>{String.raw`(-1)`}</M> 倍，即{' '}
          <M>{String.raw`A^{\mathrm T}`}</M> 是把 <M>{String.raw`A`}</M> 的每一行都乘以{' '}
          <M>{String.raw`(-1)`}</M> 所得。
        </p>
        <p>
          由转置不变性，<M>{String.raw`|A^{\mathrm T}|=|A|=D`}</M>；另一方面，逐行提出{' '}
          <M>{String.raw`(-1)`}</M>（共 <M>{String.raw`n`}</M> 行），得{' '}
          <M>{String.raw`|A^{\mathrm T}|=(-1)^n|A|=(-1)^nD`}</M>。于是
        </p>
        <Eq>{String.raw`D=(-1)^nD.`}</Eq>
        <p>
          因为 <M>{String.raw`n`}</M> 为奇数，<M>{String.raw`(-1)^n=-1`}</M>，所以{' '}
          <M>{String.raw`D=-D`}</M>，即 <M>{String.raw`2D=0`}</M>，故 <M>{String.raw`D=0`}</M>。
        </p>
        <p>
          <strong>（2）</strong> 不成立。<M>{String.raw`n=2`}</M> 时，取{' '}
          <M>{String.raw`D=\begin{vmatrix}0&1\\-1&0\end{vmatrix}=0\cdot0-1\cdot(-1)=1\neq0`}</M>，它满足{' '}
          <M>{String.raw`a_{12}=1=-a_{21}`}</M>、<M>{String.raw`a_{11}=a_{22}=0`}</M>，但{' '}
          <M>{String.raw`D\neq0`}</M>。可见（1）的证明中 <M>{String.raw`(-1)^n=-1`}</M> 用到了{' '}
          <M>{String.raw`n`}</M> 为奇数这一条件。
        </p>
        <p>
          <strong>（3）</strong> 按第 1 行展开：
        </p>
        <Eq>{String.raw`\begin{vmatrix}0&1&2\\-1&0&3\\-2&-3&0\end{vmatrix}=0-1\bigl((-1)\cdot0-3\cdot(-2)\bigr)+2\bigl((-1)(-3)-0\cdot(-2)\bigr)=-6+6=0,`}</Eq>
        <p>与（1）的结论一致。</p>
        <p>
          <strong>评分要点：</strong>（1）写出 <M>{String.raw`|A^{\mathrm T}|=D`}</M> 与「每行提{' '}
          <M>{String.raw`(-1)`}</M> 得 <M>{String.raw`(-1)^nD`}</M>」（4 分），利用 <M>{String.raw`n`}</M>{' '}
          为奇数推出 <M>{String.raw`D=0`}</M>（2 分）；（2）结论与反例（2 分）；（3）计算正确（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        不能说「因为 <M>{String.raw`a_{ii}=0`}</M> 所以 <M>{String.raw`D=0`}</M>」（主对角线为 0 的行列式未必为 0，如{' '}
        <M>{String.raw`\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1`}</M>）；也不能把「每一行提{' '}
        <M>{String.raw`(-1)`}</M>」只提一次——是 <M>{String.raw`n`}</M> 行各提一次，得到{' '}
        <M>{String.raw`(-1)^n`}</M>。条件 <M>{String.raw`n`}</M> 为奇数不可省略。
      </p>
    ),
  },
];

/* ------------------------------------------------------------------ layers */

export const PRACTICE_LAYERS: PracticeLayer[] = [
  {
    code: 'L1',
    title: '概念识别',
    strategy:
      '先判断「定义是否用对、条件是否满足」，再动笔。每个选项都要能说出对或错的理由，而不是凭印象。',
    meta: '建议 8 分钟 · 4 题',
    questions: L1_QUESTIONS,
    written: [],
  },
  {
    code: 'L2',
    title: '基础计算',
    strategy:
      '2×2、3×3、三角行列式与余子式：把定义和基本公式用对，比算得快更重要。每题算完用另一种方法抽查一遍。',
    meta: '建议 10 分钟 · 4 题',
    questions: L2_QUESTIONS,
    written: [],
  },
  {
    code: 'L3',
    title: '性质运用',
    strategy:
      '先观察行、列之间的关系，再选性质；一次只做一步，符号记在草稿上。看到「和」「成比例」「行长一样」先想拆分与提公因子。',
    meta: '建议 12 分钟 · 4 题',
    questions: L3_QUESTIONS,
    written: [],
  },
  {
    code: 'L4',
    title: '综合计算',
    strategy:
      '4×4、余子式求和、克拉默法则与递推：先看结构再选方法（替换行、换列消元、化三角），最后用回代或另一种方法验算。',
    meta: '建议 20 分钟 · 4 题（含 1 道书面题）',
    questions: L4_QUESTIONS,
    written: L4_WRITTEN,
  },
  {
    code: 'L5',
    title: '规律探索与证明',
    strategy:
      '从具体 n 写出前几项、发现规律，再用定义、性质或归纳法证明；注意 n 的奇偶、周期等条件，别把「看起来成立」当证明。',
    meta: '建议 25 分钟 · 3 题（含 2 道书面题）',
    questions: L5_QUESTIONS,
    written: L5_WRITTEN,
  },
];
