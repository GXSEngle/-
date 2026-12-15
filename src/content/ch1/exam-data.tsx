import type { Question, WrittenQuestion } from '@/components/quiz/types';
import { Eq, M } from '@/components/ui/Tex';

/* ================================================================
   一、选择题（6 × 4 = 24 分）
   ================================================================ */

export const EXAM_CHOICE: Question[] = [
  {
    id: 'exam-choice-1',
    type: 'single',
    tag: '4 分 · 逆序数',
    prompt: (
      <p>
        排列 <M>{String.raw`5\ 2\ 6\ 1\ 4\ 3`}</M> 的逆序数 <M>{String.raw`\tau`}</M>{' '}
        与奇偶性是（ ）。
      </p>
    ),
    options: [
      <>
        <M>{String.raw`\tau=8`}</M>，偶排列
      </>,
      <>
        <M>{String.raw`\tau=9`}</M>，奇排列
      </>,
      <>
        <M>{String.raw`\tau=9`}</M>，偶排列
      </>,
      <>
        <M>{String.raw`\tau=10`}</M>，偶排列
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          从左到右，逐个数「它右边比它小的数」的个数：
        </p>
        <p>
          <M>{String.raw`5`}</M> 右边有 <M>{String.raw`2,1,4,3`}</M>（4 个）；
          <M>{String.raw`2`}</M> 右边有 <M>{String.raw`1`}</M>（1 个）；
          <M>{String.raw`6`}</M> 右边有 <M>{String.raw`1,4,3`}</M>（3 个）；
          <M>{String.raw`1`}</M> 右边没有；
          <M>{String.raw`4`}</M> 右边有 <M>{String.raw`3`}</M>（1 个）；
          <M>{String.raw`3`}</M> 右边没有。
        </p>
        <p>
          合计 <M>{String.raw`\tau=4+1+3+0+1+0=9`}</M>，为奇数，所以是奇排列，选 B。
        </p>
      </>
    ),
    pitfall: (
      <p>
        漏数或重复计数。固定「从左到右，只数右边比它小的数」，每个逆序对恰好被数一次；逆序数为奇数时是奇排列。
      </p>
    ),
  },
  {
    id: 'exam-choice-2',
    type: 'single',
    tag: '4 分 · 行列式性质',
    prompt: (
      <p>
        设 4 阶行列式 <M>{String.raw`D=2`}</M>。把 <M>{String.raw`D`}</M> 的第 1、2 列交换，再把第 3 列乘以 3，最后把第 4 列的 2 倍加到第 2 列，得到行列式 <M>{String.raw`D_1`}</M>，则 <M>{String.raw`D_1=`}</M>（ ）。
      </p>
    ),
    options: [
      <><M>{String.raw`-6`}</M></>,
      <><M>{String.raw`-2`}</M></>,
      <><M>{String.raw`2`}</M></>,
      <><M>{String.raw`6`}</M></>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>逐条读变换，并把每一步对行列式值的影响单独记账：</p>
        <p>① 交换第 1、2 列，行列式变号：<M>{String.raw`D\mapsto -D=-2`}</M>；</p>
        <p>② 第 3 列乘以 3（某列乘 3，行列式值乘 3）：<M>{String.raw`-2\mapsto -6`}</M>；</p>
        <p>③ 把第 4 列的 2 倍加到第 2 列，是倍加变换，行列式的值不变。</p>
        <p>所以 <M>{String.raw`D_1=-6`}</M>，选 A。</p>
      </>
    ),
    pitfall: (
      <p>
        忘记交换两列要变号（会错选 6），或漏掉第 3 列的倍数 3（会错选 −2）；第 4 列的 2 倍加到第 2 列不改变值，不要误乘 2。
      </p>
    ),
  },
  {
    id: 'exam-choice-3',
    type: 'single',
    tag: '4 分 · 拆分与列关系',
    prompt: (
      <p>
        设 3 阶行列式 <M>{String.raw`\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=3`}</M>（<M>{String.raw`\boldsymbol{a}_j`}</M> 为 3 维列向量），则 <M>{String.raw`\det(\boldsymbol{a}_1+\boldsymbol{a}_2,\ \boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{a}_3)=`}</M>（ ）。
      </p>
    ),
    options: [
      <><M>{String.raw`0`}</M></>,
      <><M>{String.raw`3`}</M></>,
      <><M>{String.raw`6`}</M></>,
      <><M>{String.raw`9`}</M></>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          <strong>方法一（倍加还原）：</strong>作列变换 <M>{String.raw`c_2\leftarrow c_2-c_3`}</M>，第 2 列变为 <M>{String.raw`\boldsymbol{a}_2`}</M>；再作 <M>{String.raw`c_1\leftarrow c_1-c_2`}</M>，第 1 列变为 <M>{String.raw`\boldsymbol{a}_1`}</M>。两次都是倍加，行列式值不变，所以原式 <M>{String.raw`=\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=3`}</M>。
        </p>
        <p><strong>方法二（按列拆分）：</strong>前两列同时拆开，共 4 项：</p>
        <Eq>{String.raw`\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)+\det(\boldsymbol{a}_1,\boldsymbol{a}_3,\boldsymbol{a}_3)+\det(\boldsymbol{a}_2,\boldsymbol{a}_2,\boldsymbol{a}_3)+\det(\boldsymbol{a}_2,\boldsymbol{a}_3,\boldsymbol{a}_3).`}</Eq>
        <p>后三项都含相同的两列，值为 0，只剩 <M>{String.raw`D=3`}</M>。选 B。</p>
      </>
    ),
    pitfall: (
      <p>
        不要只看到「列里出现和」就整体乘 2 或乘 8；也不要把整个行列式判成 0——按列拆开后，只有 <M>{String.raw`\det(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)`}</M> 这一项存活。
      </p>
    ),
  },
  {
    id: 'exam-choice-4',
    type: 'single',
    tag: '4 分 · 定义与反对角',
    prompt: (
      <>
        <p>4 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}0&0&0&1\\0&0&2&3\\0&4&5&6\\7&8&9&10\end{vmatrix}`}</Eq>
        <p>的值为（ ）。</p>
      </>
    ),
    options: [
      <><M>{String.raw`-56`}</M></>,
      <><M>{String.raw`0`}</M></>,
      <><M>{String.raw`24`}</M></>,
      <><M>{String.raw`56`}</M></>,
    ],
    correct: 3,
    explanation: (
      <>
        <p>
          按定义，每一项从每行每列各取一个元素。第 1 行只有第 4 列非零，故只能取{' '}
          <M>{String.raw`a_{14}=1`}</M>；于是第 4 列被占用，第 2 行只能取第 3 列的{' '}
          <M>{String.raw`2`}</M>；第 3 行只能取第 2 列的 <M>{String.raw`4`}</M>；第 4 行只能取第 1 列的{' '}
          <M>{String.raw`7`}</M>。
        </p>
        <p>
          唯一非零项对应排列 <M>{String.raw`(4,3,2,1)`}</M>，其逆序数{' '}
          <M>{String.raw`\tau=\dfrac{4\times3}{2}=6`}</M> 为偶数，符号为正，故{' '}
          <M>{String.raw`D=1\times2\times4\times7=56`}</M>，选 D。
        </p>
      </>
    ),
    pitfall: (
      <p>
        误以为只有主对角线乘积（得到 0），或把反对角线排列的符号算成负（得到 −56）。<M>{String.raw`n`}</M>{' '}
        阶反对角线排列的逆序数是 <M>{String.raw`\dfrac{n(n-1)}{2}`}</M>，<M>{String.raw`n=4`}</M>{' '}
        时为偶数。
      </p>
    ),
  },
  {
    id: 'exam-choice-5',
    type: 'single',
    tag: '4 分 · 余子式',
    prompt: (
      <>
        <p>设 3 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&2&3\\4&5&6\\7&8&10\end{vmatrix},`}</Eq>
        <p>
          <M>{String.raw`A_{ij}`}</M> 为元素 <M>{String.raw`a_{ij}`}</M> 的代数余子式，则{' '}
          <M>{String.raw`A_{21}+A_{22}+A_{23}=`}</M>（ ）。
        </p>
      </>
    ),
    options: [
      <><M>{String.raw`-3`}</M></>,
      <><M>{String.raw`-1`}</M></>,
      <><M>{String.raw`0`}</M></>,
      <><M>{String.raw`1`}</M></>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          由替换行公式，<M>{String.raw`A_{21}+A_{22}+A_{23}`}</M> 等于把第 2 行换成{' '}
          <M>{String.raw`(1,1,1)`}</M> 后的行列式：
        </p>
        <Eq>{String.raw`A_{21}+A_{22}+A_{23}=\begin{vmatrix}1&2&3\\1&1&1\\7&8&10\end{vmatrix}=1(10-8)-2(10-7)+3(8-7)=2-6+3=-1.`}</Eq>
        <p>
          也可直接算：<M>{String.raw`A_{21}=4`}</M>，<M>{String.raw`A_{22}=-11`}</M>，
          <M>{String.raw`A_{23}=6`}</M>，和为 <M>{String.raw`-1`}</M>。选 B。
        </p>
      </>
    ),
    pitfall: (
      <p>
        把这当成「按第 2 行展开」而错选 <M>{String.raw`D=-3`}</M>：按第 2 行展开的系数应是该行元素{' '}
        <M>{String.raw`a_{2j}=(4,5,6)`}</M>，而这里系数是 <M>{String.raw`(1,1,1)`}</M>。
      </p>
    ),
  },
  {
    id: 'exam-choice-6',
    type: 'single',
    tag: '4 分 · 克拉默/齐次',
    prompt: (
      <>
        <p>若齐次线性方程组</p>
        <Eq>{String.raw`\begin{cases}\lambda x_1+x_2+x_3=0,\\x_1+x_2+x_3=0,\\x_1+x_2+\lambda x_3=0\end{cases}`}</Eq>
        <p>
          有非零解，则 <M>{String.raw`\lambda=`}</M>（ ）。
        </p>
      </>
    ),
    options: [
      <><M>{String.raw`-2`}</M></>,
      <><M>{String.raw`-1`}</M></>,
      <><M>{String.raw`1`}</M></>,
      <><M>{String.raw`2`}</M></>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          齐次方程组有非零解 <M>{String.raw`\iff`}</M> 系数行列式 <M>{String.raw`D=0`}</M>。系数行列式
        </p>
        <Eq>{String.raw`D=\begin{vmatrix}\lambda&1&1\\1&1&1\\1&1&\lambda\end{vmatrix}\xrightarrow{r_1-r_2,\ r_3-r_2}\begin{vmatrix}\lambda-1&0&0\\1&1&1\\0&0&\lambda-1\end{vmatrix}=(\lambda-1)^2.`}</Eq>
        <p>
          令 <M>{String.raw`D=0`}</M> 得 <M>{String.raw`\lambda=1`}</M>。此时三个方程都是{' '}
          <M>{String.raw`x_1+x_2+x_3=0`}</M>，确有非零解（如{' '}
          <M>{String.raw`(1,-1,0)`}</M>），选 C。
        </p>
      </>
    ),
    pitfall: (
      <p>
        不要套用「三行都是 λ 在对角线上」的熟题结论 <M>{String.raw`(\lambda+2)(\lambda-1)^2`}</M>
        ；本题第 2 行是 <M>{String.raw`(1,1,1)`}</M>，行列式是 <M>{String.raw`(\lambda-1)^2`}</M>，只有{' '}
        <M>{String.raw`\lambda=1`}</M> 一个值（<M>{String.raw`\lambda=-2`}</M> 代入得{' '}
        <M>{String.raw`D=9\neq0`}</M>，只有零解）。
      </p>
    ),
  },
];

/* ================================================================
   二、填空题（5 × 4 = 20 分）
   ================================================================ */

export const EXAM_FILL: Question[] = [
  {
    id: 'exam-fill-1',
    type: 'expression',
    tag: '4 分 · 逆序数通式',
    prompt: (
      <p>
        把 <M>{String.raw`2n,\ 2n-1,\ \dots,\ 2,\ 1`}</M> 排成一个{' '}
        <M>{String.raw`2n`}</M> 阶排列（<M>{String.raw`n\ge 1`}</M>），则它的逆序数{' '}
        <M>{String.raw`\tau`}</M> 为（用 <M>{String.raw`n`}</M> 表示）。
      </p>
    ),
    expected: 'n(2n-1)',
    prefix: <M>{String.raw`\tau=`}</M>,
    placeholder: '用 n 表示，如 n(n-1)/2',
    hint: (
      <>
        用 <M>{String.raw`n`}</M> 表示；支持 + − × ÷、乘方 ^、括号与隐式乘法（如 <code>2n</code>）。
      </>
    ),
    answerText: <M>{String.raw`n(2n-1)`}</M>,
    explanation: (
      <>
        <p>
          这是 <M>{String.raw`2n`}</M> 个数完全倒序的排列：任意两个数中，前面的数都大于后面的数，
          所以每一对位置都构成一个逆序对。
        </p>
        <p>
          <M>{String.raw`2n`}</M> 个数共有{' '}
          <M>{String.raw`\binom{2n}{2}=\dfrac{2n(2n-1)}{2}=n(2n-1)`}</M> 对，故
          逆序数为 <M>{String.raw`n(2n-1)`}</M>。
        </p>
        <p>
          检验：<M>{String.raw`n=1`}</M> 时排列为 <M>{String.raw`2,1`}</M>，逆序数为 1，公式给出{' '}
          <M>{String.raw`1\times1=1`}</M>；<M>{String.raw`n=2`}</M> 时排列为{' '}
          <M>{String.raw`4,3,2,1`}</M>，逆序数为 6，公式给出 <M>{String.raw`2\times3=6`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <p>
        本题是 <M>{String.raw`2n`}</M> 个数倒序，不是 <M>{String.raw`n`}</M> 个数倒序；不要漏掉因子 2 而写成{' '}
        <M>{String.raw`\dfrac{n(n-1)}{2}`}</M>，也不要漏乘 <M>{String.raw`2n-1`}</M>。用{' '}
        <M>{String.raw`n=1,2`}</M> 代回检验最稳。
      </p>
    ),
  },
  {
    id: 'exam-fill-2',
    type: 'numeric',
    tag: '4 分 · 按列展开',
    prompt: (
      <>
        <p>4 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}0&1&2&3\\0&0&1&2\\0&0&0&1\\1&2&3&4\end{vmatrix}`}</Eq>
        <p>的值为（填数值）。</p>
      </>
    ),
    answer: -1,
    prefix: <M>{String.raw`D=`}</M>,
    explanation: (
      <p>
        第 1 列只有 <M>{String.raw`a_{41}=1`}</M> 非零，按第 1 列展开：
        <M>{String.raw`D=1\cdot(-1)^{4+1}\begin{vmatrix}1&2&3\\0&1&2\\0&0&1\end{vmatrix}=-1\times1=-1`}</M>
        （余下的 3 阶行列式是上三角，值为 <M>{String.raw`1\times1\times1=1`}</M>）。
      </p>
    ),
    pitfall: (
      <p>
        展开时漏掉 <M>{String.raw`(-1)^{4+1}`}</M> 的负号；展开应选含 0 最多的第 1 列，若按第 1 行展开会多算三项。
      </p>
    ),
  },
  {
    id: 'exam-fill-3',
    type: 'multiNumeric',
    tag: '4 分 · 余子式与代数余子式',
    prompt: (
      <>
        <p>设 3 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}3&2&1\\2&1&0\\3&3&1\end{vmatrix},`}</Eq>
        <p>
          <M>{String.raw`M_{ij}`}</M> 与 <M>{String.raw`A_{ij}`}</M> 分别为元素 <M>{String.raw`a_{ij}`}</M> 的余子式与代数余子式。填空（每空填一个数值）：
        </p>
        <p>
          （1）<M>{String.raw`A_{11}+A_{12}+A_{13}`}</M>；
        </p>
        <p>
          （2）<M>{String.raw`M_{11}+M_{12}+M_{13}`}</M>。
        </p>
      </>
    ),
    blanks: [
      { prefix: '（1）', answer: 2 },
      { prefix: '（2）', answer: 6 },
    ],
    explanation: (
      <>
        <p>（1）<M>{String.raw`A_{11}+A_{12}+A_{13}`}</M> 等于把第 1 行换成 <M>{String.raw`(1,1,1)`}</M> 后的行列式：</p>
        <Eq>{String.raw`A_{11}+A_{12}+A_{13}=\begin{vmatrix}1&1&1\\2&1&0\\3&3&1\end{vmatrix}=1(1-0)-1(2-0)+1(6-3)=2.`}</Eq>
        <p>
          （2）由 <M>{String.raw`M_{ij}=(-1)^{i+j}A_{ij}`}</M>，第 1 行有 <M>{String.raw`M_{11}=A_{11}`}</M>、<M>{String.raw`M_{12}=-A_{12}`}</M>、<M>{String.raw`M_{13}=A_{13}`}</M>，所以
        </p>
        <Eq>{String.raw`M_{11}+M_{12}+M_{13}=A_{11}-A_{12}+A_{13}=\begin{vmatrix}1&-1&1\\2&1&0\\3&3&1\end{vmatrix}=1(1-0)+1(2-0)+1(6-3)=6.`}</Eq>
        <p>故两空分别填 <M>{String.raw`2`}</M> 与 <M>{String.raw`6`}</M>。</p>
      </>
    ),
    pitfall: (
      <p>
        把 <M>{String.raw`M_{ij}`}</M> 当作 <M>{String.raw`A_{ij}`}</M>（漏掉 <M>{String.raw`(-1)^{i+j}`}</M> 的符号）；第 1 行的符号依次为 <M>{String.raw`+,-,+`}</M>，所以第（2）问的替换向量是 <M>{String.raw`(1,-1,1)`}</M> 而不是 <M>{String.raw`(1,1,1)`}</M>。
      </p>
    ),
  },
  {
    id: 'exam-fill-4',
    type: 'numeric',
    tag: '4 分 · 含参数',
    prompt: (
      <>
        <p>
          若关于 <M>{String.raw`x,y,z`}</M> 的线性方程组
        </p>
        <Eq>{String.raw`\begin{cases}x+y+z=1,\\x+2y+3z=2,\\x+4y+az=3\end{cases}`}</Eq>
        <p>
          有唯一解，则 <M>{String.raw`a`}</M> 不能等于（填数值）。
        </p>
      </>
    ),
    answer: 7,
    prefix: <M>{String.raw`a\neq`}</M>,
    explanation: (
      <>
        <p>系数行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&1&1\\1&2&3\\1&4&a\end{vmatrix}\xrightarrow{r_2-r_1,\ r_3-r_1}\begin{vmatrix}1&1&1\\0&1&2\\0&3&a-1\end{vmatrix}=1\cdot(a-1)-2\cdot3=a-7.`}</Eq>
        <p>
          由克拉默法则，<M>{String.raw`D\neq0`}</M> 即 <M>{String.raw`a\neq7`}</M>{' '}
          时方程组有唯一解。故填 <M>{String.raw`7`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <p>
        算出 <M>{String.raw`a-7`}</M> 后写成 <M>{String.raw`a\neq-7`}</M>；或把「有唯一解」对应成{' '}
        <M>{String.raw`D=0`}</M>。唯一解对应 <M>{String.raw`D\neq0`}</M>。
      </p>
    ),
  },
  {
    id: 'exam-fill-5',
    type: 'numeric',
    tag: '4 分 · n 阶反对角',
    prompt: (
      <p>
        5 阶行列式 <M>{String.raw`D`}</M> 的反对角线上元素依次为{' '}
        <M>{String.raw`2,3,4,5,6`}</M>，其余元素全为 0，则 <M>{String.raw`D`}</M>{' '}
        的值为（填数值）。
      </p>
    ),
    answer: 720,
    prefix: <M>{String.raw`D=`}</M>,
    explanation: (
      <p>
        按定义，只有反对角线对应的排列 <M>{String.raw`(5,4,3,2,1)`}</M> 给出非零项，其逆序数{' '}
        <M>{String.raw`\tau=\dfrac{5\times4}{2}=10`}</M> 为偶数，符号为正；故{' '}
        <M>{String.raw`D=2\times3\times4\times5\times6=720`}</M>。
      </p>
    ),
    pitfall: (
      <p>
        把符号误判为负（得 <M>{String.raw`-720`}</M>）。<M>{String.raw`n`}</M>{' '}
        阶反对角线行列式的符号是 <M>{String.raw`(-1)^{n(n-1)/2}`}</M>，<M>{String.raw`n=5`}</M>{' '}
        时为 <M>{String.raw`(-1)^{10}=1`}</M>。
      </p>
    ),
  },
];

/* ================================================================
   三、应用题（7 题，共 56 分：6+6+8+8+8+10+10）
   ================================================================ */

export const EXAM_WRITTEN: WrittenQuestion[] = [
  {
    id: 'exam-written-1',
    label: '1.',
    title: '循环双对角 n 阶行列式',
    points: 6,
    tag: '定义与 n 阶',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n\ge 2`}</M>，<M>{String.raw`n`}</M> 阶行列式{' '}
          <M>{String.raw`D_n`}</M> 的结构如下（以 <M>{String.raw`n=4`}</M> 为例）：
        </p>
        <Eq>{String.raw`D_4=\begin{vmatrix}a&b&0&0\\0&a&b&0\\0&0&a&b\\c&0&0&a\end{vmatrix},`}</Eq>
        <p>
          即主对角线元素都是 <M>{String.raw`a`}</M>，主对角线上方相邻的副对角线元素都是{' '}
          <M>{String.raw`b`}</M>，左下角 <M>{String.raw`a_{n1}=c`}</M>，其余元素全为 0（<M>{String.raw`a,b,c`}</M>{' '}
          为常数）。
        </p>
        <p>
          （1）写出 <M>{String.raw`D_2`}</M> 与 <M>{String.raw`D_3`}</M>；
        </p>
        <p>
          （2）用行列式的定义证明 <M>{String.raw`D_n=a^n+(-1)^{n-1}b^{n-1}c`}</M>（<M>{String.raw`n\ge 2`}</M>）；
        </p>
        <p>
          （3）取 <M>{String.raw`a=1,\ b=2,\ c=3`}</M>，求 <M>{String.raw`D_5`}</M>。
        </p>
      </>
    ),
    answer: (
      <>
        <p>
          （1）<M>{String.raw`D_2=a^2-bc`}</M>，<M>{String.raw`D_3=a^3+b^2c`}</M>；
        </p>
        <p>
          （2）证明见关键步骤，结论 <M>{String.raw`D_n=a^n+(-1)^{n-1}b^{n-1}c`}</M>；
        </p>
        <p>
          （3）<M>{String.raw`D_5=1+2^4\times3=49`}</M>。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`n=2`}</M> 时{' '}
          <M>{String.raw`D_2=\begin{vmatrix}a&b\\c&a\end{vmatrix}=a^2-bc`}</M>；<M>{String.raw`n=3`}</M>{' '}
          时按第 1 行展开：
        </p>
        <Eq>{String.raw`D_3=\begin{vmatrix}a&b&0\\0&a&b\\c&0&a\end{vmatrix}=a\cdot a^2-b\cdot(0\cdot a-bc)=a^3+b^2c.`}</Eq>
        <p>
          <strong>（2）</strong> 行列式的每一项从每行每列各取一个元素。第 <M>{String.raw`n`}</M>{' '}
          行只有 <M>{String.raw`a_{n1}=c`}</M> 与 <M>{String.raw`a_{nn}=a`}</M> 可能非零，分两种情况：
        </p>
        <p>
          ① 若第 <M>{String.raw`n`}</M> 行取 <M>{String.raw`a_{nn}=a`}</M>，则第 <M>{String.raw`n`}</M>{' '}
          列被占用，第 <M>{String.raw`n-1`}</M> 行只能取第 <M>{String.raw`n-1`}</M> 列的{' '}
          <M>{String.raw`a`}</M>；依次倒推，第 <M>{String.raw`i`}</M> 行取第 <M>{String.raw`i`}</M>{' '}
          列的 <M>{String.raw`a`}</M>。这对应恒等排列，乘积为 <M>{String.raw`a^n`}</M>，符号为{' '}
          <M>{String.raw`+1`}</M>。
        </p>
        <p>
          ② 若第 <M>{String.raw`n`}</M> 行取 <M>{String.raw`a_{n1}=c`}</M>，则第 1 列被占用，第 1 行只能取第 2 列的{' '}
          <M>{String.raw`b`}</M>；第 2 行只能取第 3 列的 <M>{String.raw`b`}</M>；……；第{' '}
          <M>{String.raw`n-1`}</M> 行取第 <M>{String.raw`n`}</M> 列的 <M>{String.raw`b`}</M>。对应排列{' '}
          <M>{String.raw`(2,3,\dots,n,1)`}</M>，其逆序数为 <M>{String.raw`n-1`}</M>（<M>{String.raw`2,3,\dots,n`}</M>{' '}
          每个数都大于 1），符号为 <M>{String.raw`(-1)^{n-1}`}</M>，乘积为{' '}
          <M>{String.raw`b^{n-1}c`}</M>。
        </p>
        <p>
          其余取法都会被迫取到 0，故只有这两项非零：{' '}
          <M>{String.raw`D_n=a^n+(-1)^{n-1}b^{n-1}c`}</M>。
        </p>
        <p>
          <strong>（3）</strong> <M>{String.raw`a=1,b=2,c=3`}</M> 时，{' '}
          <M>{String.raw`D_5=1^5+(-1)^4\cdot2^4\cdot3=1+48=49`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>（1）两个结果（2 分）；（2）指出只有两项非零并写出排列与符号（3 分）；（3）结果 49（1 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        （2）中容易漏掉「第 <M>{String.raw`n`}</M> 行取 <M>{String.raw`c`}</M>」这一类，或把排列{' '}
        <M>{String.raw`(2,3,\dots,n,1)`}</M> 的逆序数误算成 <M>{String.raw`n`}</M>（应为{' '}
        <M>{String.raw`n-1`}</M>）。<M>{String.raw`D_2=a^2-bc`}</M> 可以作为符号的快速检验。
      </p>
    ),
  },
  {
    id: 'exam-written-2',
    label: '2.',
    title: '三对角行列式的递推与通项',
    points: 6,
    tag: '三对角递推',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n\ge1`}</M>，<M>{String.raw`n`}</M> 阶行列式 <M>{String.raw`D_n`}</M> 的主对角线元素都是 5，上副对角线元素都是 2，下副对角线元素都是 3，其余元素全为 0。例如
        </p>
        <Eq>{String.raw`D_4=\begin{vmatrix}5&2&0&0\\3&5&2&0\\0&3&5&2\\0&0&3&5\end{vmatrix}.`}</Eq>
        <p>（1）求 <M>{String.raw`D_1,D_2,D_3`}</M>；</p>
        <p>（2）求 <M>{String.raw`D_n`}</M> 的通项公式，并验证 <M>{String.raw`n=1,2,3`}</M> 的情形。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`D_1=5,\ D_2=19,\ D_3=65`}</M>；</p>
        <p>（2）<M>{String.raw`D_n=3^{n+1}-2^{n+1}`}</M>（<M>{String.raw`n\ge1`}</M>）。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`D_1=5`}</M>；<M>{String.raw`D_2=\begin{vmatrix}5&2\\3&5\end{vmatrix}=25-6=19`}</M>；
        </p>
        <Eq>{String.raw`D_3=\begin{vmatrix}5&2&0\\3&5&2\\0&3&5\end{vmatrix}=5(25-6)-2(15-0)=95-30=65.`}</Eq>
        <p>
          <strong>（2）</strong> 当 <M>{String.raw`n\ge3`}</M> 时按第 1 行展开：<M>{String.raw`D_n=5D_{n-1}+2\cdot(-1)^{1+2}M_{12}`}</M>。而 <M>{String.raw`M_{12}`}</M> 的第一列只有一个非零元 3，划去它所在的行、列后剩下的是同型的 <M>{String.raw`n-2`}</M> 阶行列式，故 <M>{String.raw`M_{12}=3D_{n-2}`}</M>。于是
        </p>
        <Eq>{String.raw`D_n=5D_{n-1}-6D_{n-2}\qquad(n\ge3).`}</Eq>
        <p>由递推式得</p>
        <Eq>{String.raw`D_n-3D_{n-1}=2\bigl(D_{n-1}-3D_{n-2}\bigr),\qquad D_n-2D_{n-1}=3\bigl(D_{n-1}-2D_{n-2}\bigr).`}</Eq>
        <p>
          反复迭代（注意 <M>{String.raw`D_2-3D_1=19-15=4`}</M>，<M>{String.raw`D_2-2D_1=19-10=9`}</M>）：
        </p>
        <Eq>{String.raw`D_n-3D_{n-1}=2^{n-2}\cdot4=2^n,\qquad D_n-2D_{n-1}=3^{n-2}\cdot9=3^n\qquad(n\ge2).`}</Eq>
        <p>两式相减得 <M>{String.raw`D_{n-1}=3^n-2^n`}</M>，即</p>
        <Eq>{String.raw`D_n=3^{n+1}-2^{n+1}\qquad(n\ge1).`}</Eq>
        <p>
          验证：<M>{String.raw`n=1`}</M> 得 <M>{String.raw`9-4=5`}</M>，<M>{String.raw`n=2`}</M> 得 <M>{String.raw`27-8=19`}</M>，<M>{String.raw`n=3`}</M> 得 <M>{String.raw`81-16=65`}</M>，与（1）一致。也可用归纳法：若 <M>{String.raw`D_{n-1}=3^n-2^n`}</M>、<M>{String.raw`D_{n-2}=3^{n-1}-2^{n-1}`}</M>，则 <M>{String.raw`D_n=5(3^n-2^n)-6(3^{n-1}-2^{n-1})=3^{n+1}-2^{n+1}`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>（1）三个值（2 分）；（2）正确展开得 <M>{String.raw`D_n=5D_{n-1}-6D_{n-2}`}</M> 并说明 <M>{String.raw`M_{12}=3D_{n-2}`}</M>（2 分），求出通项并验证（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        上副对角线为 2、下副对角线为 3，展开时第二项是 <M>{String.raw`2\cdot(-1)^{1+2}\cdot3D_{n-2}=-6D_{n-2}`}</M>，乘积是 <M>{String.raw`2\times3=6`}</M>，不要误算成 <M>{String.raw`2^2`}</M> 或 <M>{String.raw`3^2`}</M>；通项 <M>{String.raw`3^{n+1}-2^{n+1}`}</M> 中两项的顺序不要写反（用 <M>{String.raw`n=1`}</M> 检验：<M>{String.raw`9-4=5`}</M>）。
      </p>
    ),
  },
  {
    id: 'exam-written-3',
    label: '3.',
    title: '代数余子式的线性组合',
    points: 8,
    tag: '替换行',
    prompt: (
      <>
        <p>设 4 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}2&1&3&1\\1&2&1&0\\1&0&2&1\\0&1&1&2\end{vmatrix},`}</Eq>
        <p>
          <M>{String.raw`A_{ij}`}</M> 为元素 <M>{String.raw`a_{ij}`}</M> 的代数余子式。求：
        </p>
        <p>
          （1）<M>{String.raw`A_{41}+2A_{42}+A_{43}`}</M>；
        </p>
        <p>
          （2）<M>{String.raw`A_{31}+A_{32}+A_{33}+A_{34}`}</M>。
        </p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`0`}</M>；</p>
        <p>（2）<M>{String.raw`-5`}</M>。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> 系数向量 <M>{String.raw`(1,2,1,0)`}</M> 恰好是第 2 行的元素。由替换行公式，<M>{String.raw`A_{41}+2A_{42}+A_{43}`}</M> 等于把第 4 行换成 <M>{String.raw`(1,2,1,0)`}</M> 后的行列式；此时第 4 行与第 2 行完全相同，故该行列式为 <M>{String.raw`0`}</M>。这也正是异乘变零：<M>{String.raw`\sum_{j=1}^{4}a_{2j}A_{4j}=a_{21}A_{41}+a_{22}A_{42}+a_{23}A_{43}+a_{24}A_{44}=0`}</M>（其中 <M>{String.raw`a_{24}=0`}</M>）。
        </p>
        <p>
          <strong>（2）</strong> 由替换行公式，<M>{String.raw`A_{31}+A_{32}+A_{33}+A_{34}`}</M> 等于把第 3 行换成 <M>{String.raw`(1,1,1,1)`}</M> 后的行列式：
        </p>
        <Eq>{String.raw`B=\begin{vmatrix}2&1&3&1\\1&2&1&0\\1&1&1&1\\0&1&1&2\end{vmatrix}.`}</Eq>
        <p>作 <M>{String.raw`r_1-2r_3,\ r_2-r_3`}</M>（第 4 行第 1 列已经是 0，不必动），再按第 1 列展开：</p>
        <Eq>{String.raw`B=\begin{vmatrix}0&-1&1&-1\\0&1&0&-1\\1&1&1&1\\0&1&1&2\end{vmatrix}=\begin{vmatrix}-1&1&-1\\1&0&-1\\1&1&2\end{vmatrix}.`}</Eq>
        <p>按第 1 行展开这个 3 阶行列式：</p>
        <Eq>{String.raw`\begin{aligned}B&=-1\bigl(0\cdot2-(-1)\cdot1\bigr)-1\bigl(1\cdot2-(-1)\cdot1\bigr)+(-1)\bigl(1\cdot1-0\cdot1\bigr)\\&=-1-3-1=-5.\end{aligned}`}</Eq>
        <p>故（1）为 <M>{String.raw`0`}</M>，（2）为 <M>{String.raw`-5`}</M>。</p>
        <p>
          <strong>评分要点：</strong>（1）识别系数为第 2 行、说明替换后第 2、4 行相同得 0（3 分）；（2）正确写出替换后的 4 阶行列式（2 分），消元与 3 阶计算正确（3 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        （1）的系数 <M>{String.raw`(1,2,1,0)`}</M> 来自第 2 行，而不是第 4 行或第 1 行；替换的是第 4 行，替换后第 2、4 行相同，故为 0（属于异乘变零）。注意 <M>{String.raw`A_{44}`}</M> 的系数是 0。（2）中消去第 1 列时，第 4 行第 1 列原本就是 0，不需要再作 <M>{String.raw`r_4-r_3`}</M>，否则会破坏第 1 列的零。
      </p>
    ),
  },
  {
    id: 'exam-written-4',
    label: '4.',
    title: '行和相等的 4 阶行列式',
    points: 8,
    tag: '性质综合',
    prompt: (
      <>
        <p>计算 4 阶行列式</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&2&3&4\\2&1&4&3\\3&4&2&1\\4&3&1&2\end{vmatrix}.`}</Eq>
        <p>要求写出关键步骤，并说明每一步用到的行列式性质。</p>
      </>
    ),
    answer: (
      <p>
        <M>{String.raw`D=80`}</M>。
      </p>
    ),
    steps: (
      <>
        <p>观察：每一行（以及每一列）的 4 个元素之和都等于 10。</p>
        <p>
          把第 2、3、4 列都加到第 1 列（倍加，行列式值不变），第 1 列全为 10，提出公因子 10：
        </p>
        <Eq>{String.raw`D=10\begin{vmatrix}1&2&3&4\\1&1&4&3\\1&4&2&1\\1&3&1&2\end{vmatrix}.`}</Eq>
        <p>作 <M>{String.raw`r_2-r_1,\ r_3-r_1,\ r_4-r_1`}</M>（倍加，值不变），再按第 1 列展开：</p>
        <Eq>{String.raw`D=10\begin{vmatrix}1&2&3&4\\0&-1&1&-1\\0&2&-1&-3\\0&1&-2&-2\end{vmatrix}=10\begin{vmatrix}-1&1&-1\\2&-1&-3\\1&-2&-2\end{vmatrix}.`}</Eq>
        <p>
          对 3 阶行列式作 <M>{String.raw`r_2+2r_1`}</M>、<M>{String.raw`r_3+r_1`}</M>：
        </p>
        <Eq>{String.raw`\begin{vmatrix}-1&1&-1\\2&-1&-3\\1&-2&-2\end{vmatrix}=\begin{vmatrix}-1&1&-1\\0&1&-5\\0&-1&-3\end{vmatrix}=(-1)\begin{vmatrix}1&-5\\-1&-3\end{vmatrix}=(-1)(-3-5)=8.`}</Eq>
        <p>
          所以 <M>{String.raw`D=10\times8=80`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>发现行和相等并加到第 1 列（2 分）；提出公因子后消元化为 3 阶（3 分）；3 阶计算正确并得 80（3 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        「各行之和相等」应把各列加到同一列（本题加到第 1 列），不是把各行加到某一行；提出公因子 10 后不要忘记乘回去。消元时只做倍加，所以不需要变号。
      </p>
    ),
  },
  {
    id: 'exam-written-5',
    label: '5.',
    title: '克拉默法则与含参数方程组',
    points: 8,
    tag: '克拉默/参数',
    prompt: (
      <>
        <p>
          设含参数 <M>{String.raw`a`}</M> 的线性方程组
        </p>
        <Eq>{String.raw`\begin{cases}x+2y+z=5,\\2x+3y+2z=9,\\x+y+az=4.\end{cases}`}</Eq>
        <p>
          （1）当 <M>{String.raw`a=2`}</M> 时，用克拉默法则求 <M>{String.raw`x,y,z`}</M>；
        </p>
        <p>
          （2）问 <M>{String.raw`a`}</M> 取何值时方程组有唯一解？并说明 <M>{String.raw`a=1`}</M>{' '}
          时方程组的解的情况。
        </p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`x=3,\ y=1,\ z=0`}</M>；</p>
        <p>
          （2）当 <M>{String.raw`a\neq1`}</M> 时有唯一解；当 <M>{String.raw`a=1`}</M> 时有无穷多解，通解为 <M>{String.raw`x=t,\ y=1,\ z=3-t`}</M>（<M>{String.raw`t`}</M> 为任意实数）。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`a=2`}</M> 时，系数行列式
        </p>
        <Eq>{String.raw`D=\begin{vmatrix}1&2&1\\2&3&2\\1&1&2\end{vmatrix}=1(6-2)-2(4-2)+1(2-3)=4-4-1=-1\neq0,`}</Eq>
        <p>
          故可用克拉默法则。分别把第 1、2、3 列换成常数项列 <M>{String.raw`(5,9,4)^{\mathrm T}`}</M>：
        </p>
        <Eq>{String.raw`D_1=\begin{vmatrix}5&2&1\\9&3&2\\4&1&2\end{vmatrix}=-3,\quad D_2=\begin{vmatrix}1&5&1\\2&9&2\\1&4&2\end{vmatrix}=-1,\quad D_3=\begin{vmatrix}1&2&5\\2&3&9\\1&1&4\end{vmatrix}=0.`}</Eq>
        <p>
          所以 <M>{String.raw`x=\dfrac{D_1}{D}=3,\ y=\dfrac{D_2}{D}=1,\ z=\dfrac{D_3}{D}=0`}</M>。代回检验：
          <M>{String.raw`3+2+0=5`}</M>，<M>{String.raw`6+3+0=9`}</M>，<M>{String.raw`3+1+0=4`}</M>，成立。
        </p>
        <p>
          <strong>（2）</strong> 一般地，系数行列式
        </p>
        <Eq>{String.raw`D(a)=\begin{vmatrix}1&2&1\\2&3&2\\1&1&a\end{vmatrix}=1(3a-2)-2(2a-2)+1(2-3)=3a-2-4a+4-1=1-a.`}</Eq>
        <p>
          由克拉默法则，<M>{String.raw`D(a)\neq0`}</M> 即 <M>{String.raw`a\neq1`}</M> 时方程组有唯一解。
        </p>
        <p>当 <M>{String.raw`a=1`}</M> 时，方程组为</p>
        <Eq>{String.raw`\begin{cases}x+2y+z=5,\\2x+3y+2z=9,\\x+y+z=4.\end{cases}`}</Eq>
        <p>
          第 1 式减第 3 式得 <M>{String.raw`y=1`}</M>；第 2 式减第 3 式的 2 倍也得 <M>{String.raw`y=1`}</M>，两式相容。此时第 3 式化为 <M>{String.raw`x+z=3`}</M>，故有无穷多解：取 <M>{String.raw`x=t`}</M>，则 <M>{String.raw`z=3-t`}</M>，即
        </p>
        <Eq>{String.raw`(x,y,z)=(t,\ 1,\ 3-t),\qquad t\in\mathbb{R}.`}</Eq>
        <p>
          例如 <M>{String.raw`(0,1,3)`}</M> 满足三个方程。综上：<M>{String.raw`a\neq1`}</M> 时唯一解；<M>{String.raw`a=1`}</M> 时有无穷多解。
        </p>
        <p>
          <strong>评分要点：</strong>（1）算出 <M>{String.raw`D=-1`}</M>、<M>{String.raw`D_1=-3`}</M>、
          <M>{String.raw`D_2=-1`}</M>、<M>{String.raw`D_3=0`}</M> 并写出解、回代检验（4 分）；（2）求出{' '}
          <M>{String.raw`D(a)=1-a`}</M> 并说明 <M>{String.raw`a\neq1`}</M>（2 分），<M>{String.raw`a=1`}</M>{' '}
          时说明相容并写出含参数的通解（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        （2）不能只写「<M>{String.raw`a\neq1`}</M> 有唯一解」就结束，也不能由 <M>{String.raw`D=0`}</M> 直接断言无解：代回 <M>{String.raw`a=1`}</M> 得 <M>{String.raw`y=1`}</M> 且 <M>{String.raw`x+z=3`}</M>，方程组相容，有无穷多解。写解时用参数 <M>{String.raw`t`}</M> 表示完整解集。
      </p>
    ),
  },
  {
    id: 'exam-written-6',
    label: '6.',
    title: 'det(3+xᵢyⱼ) 的 n 阶探索',
    points: 10,
    tag: 'n 阶探索',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n\ge1`}</M>，<M>{String.raw`x_1,x_2,\dots,x_n`}</M> 与{' '}
          <M>{String.raw`y_1,y_2,\dots,y_n`}</M> 为实数，<M>{String.raw`n`}</M> 阶行列式
        </p>
        <Eq>{String.raw`D_n=\begin{vmatrix}3+x_1y_1&3+x_1y_2&\cdots&3+x_1y_n\\3+x_2y_1&3+x_2y_2&\cdots&3+x_2y_n\\\vdots&\vdots&&\vdots\\3+x_ny_1&3+x_ny_2&\cdots&3+x_ny_n\end{vmatrix}.`}</Eq>
        <p>
          （1）求 <M>{String.raw`D_1`}</M> 与 <M>{String.raw`D_2`}</M>；
        </p>
        <p>
          （2）证明：当 <M>{String.raw`n\ge3`}</M> 时，<M>{String.raw`D_n=0`}</M>。
        </p>
      </>
    ),
    answer: (
      <>
        <p>
          （1）<M>{String.raw`D_1=3+x_1y_1`}</M>，<M>{String.raw`D_2=3(x_1-x_2)(y_1-y_2)`}</M>；
        </p>
        <p>
          （2）当 <M>{String.raw`n\ge3`}</M> 时 <M>{String.raw`D_n=0`}</M>，证明见关键步骤。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`n=1`}</M> 时 <M>{String.raw`D_1=3+x_1y_1`}</M>。当{' '}
          <M>{String.raw`n=2`}</M> 时，按二阶行列式展开：
        </p>
        <Eq>{String.raw`\begin{aligned}D_2&=(3+x_1y_1)(3+x_2y_2)-(3+x_1y_2)(3+x_2y_1)\\&=9+3x_1y_1+3x_2y_2+x_1x_2y_1y_2-\bigl(9+3x_1y_2+3x_2y_1+x_1x_2y_1y_2\bigr)\\&=3(x_1y_1+x_2y_2-x_1y_2-x_2y_1)=3(x_1-x_2)(y_1-y_2).\end{aligned}`}</Eq>
        <p>
          <strong>（2）</strong> 设 <M>{String.raw`n\ge3`}</M>。对 <M>{String.raw`i=2,3,\dots,n`}</M> 作{' '}
          <M>{String.raw`r_i\leftarrow r_i-r_1`}</M>（倍加，行列式值不变）。此时第{' '}
          <M>{String.raw`i`}</M> 行第 <M>{String.raw`j`}</M> 列的元素变为
        </p>
        <Eq>{String.raw`(3+x_iy_j)-(3+x_1y_j)=(x_i-x_1)y_j,`}</Eq>
        <p>
          即第 <M>{String.raw`i`}</M> 行为 <M>{String.raw`(x_i-x_1)(y_1,y_2,\dots,y_n)`}</M>，是向量{' '}
          <M>{String.raw`(y_1,y_2,\dots,y_n)`}</M> 的倍数。
        </p>
        <p>
          因为 <M>{String.raw`n\ge3`}</M>，第 2 行与第 3 行都是 <M>{String.raw`(y_1,\dots,y_n)`}</M>{' '}
          的倍数，故这两行成比例（若某个系数 <M>{String.raw`x_i-x_1=0`}</M>，该行为零行，结论仍成立）。由「两行成比例（或含零行）的行列式为 0」，得{' '}
          <M>{String.raw`D_n=0`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>（1）<M>{String.raw`D_1`}</M> 正确（1 分），<M>{String.raw`D_2`}</M>{' '}
          展开并整理出 <M>{String.raw`3(x_1-x_2)(y_1-y_2)`}</M>（3 分）；（2）作行变换{' '}
          <M>{String.raw`r_i-r_1`}</M> 并写出第 <M>{String.raw`i`}</M> 行是{' '}
          <M>{String.raw`(y_1,\dots,y_n)`}</M> 的倍数（3 分），说明第 2、3 行成比例（或含零行）从而{' '}
          <M>{String.raw`D_n=0`}</M>（3 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        （2）不能只说「各行看起来成比例」，要写清 <M>{String.raw`r_i-r_1`}</M> 之后第{' '}
        <M>{String.raw`i`}</M> 行的具体形式；<M>{String.raw`n\ge3`}</M> 才能保证至少有第 2、3 两行成比例，<M>{String.raw`n=2`}</M>{' '}
        时结论不成立（如（1）中的非零值）。注意本题常数是 3，不要与 <M>{String.raw`2+x_iy_j`}</M> 型的结论混用。
      </p>
    ),
  },
  {
    id: 'exam-written-7',
    label: '7.',
    title: '含参数 4 阶行列式与 |kA|',
    points: 10,
    tag: '综合讨论',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`x`}</M> 为实数，4 阶行列式
        </p>
        <Eq>{String.raw`D(x)=\begin{vmatrix}2&1&1&1\\1&2&1&1\\1&1&2&1\\1&1&1&x\end{vmatrix}.`}</Eq>
        <p>（1）用「各列加到第 1 列」及行变换求 <M>{String.raw`D(2)`}</M>；</p>
        <p>
          （2）对一般 <M>{String.raw`x`}</M>，求 <M>{String.raw`D(x)`}</M> 并证明 <M>{String.raw`D(x)=4x-3`}</M>（提示：<M>{String.raw`c_1\leftarrow c_1+c_2+c_3+c_4`}</M>，再作 <M>{String.raw`r_2-r_1,\ r_3-r_1,\ r_4-r_1`}</M>，按第 2、3 行展开）；
        </p>
        <p>（3）求方程 <M>{String.raw`D(x)=0`}</M> 的根；</p>
        <p>（4）当 <M>{String.raw`x=2`}</M> 时，若把该矩阵的所有元素都乘以 2，求所得行列式的值。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`D(2)=5`}</M>；</p>
        <p>（2）<M>{String.raw`D(x)=4x-3`}</M>；</p>
        <p>（3）<M>{String.raw`x=\dfrac{3}{4}`}</M>；</p>
        <p>（4）<M>{String.raw`80`}</M>。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong> <M>{String.raw`x=2`}</M> 时，每行元素之和都等于 5。作 <M>{String.raw`c_1\leftarrow c_1+c_2+c_3+c_4`}</M>，第 1 列全为 5，提出公因子 5：
        </p>
        <Eq>{String.raw`D(2)=5\begin{vmatrix}1&1&1&1\\1&2&1&1\\1&1&2&1\\1&1&1&2\end{vmatrix}.`}</Eq>
        <p>再作 <M>{String.raw`r_2-r_1,\ r_3-r_1,\ r_4-r_1`}</M>（倍加，值不变）：</p>
        <Eq>{String.raw`D(2)=5\begin{vmatrix}1&1&1&1\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{vmatrix}=5\times1=5.`}</Eq>
        <p>
          <strong>（2）</strong> 对一般 <M>{String.raw`x`}</M>，先作 <M>{String.raw`c_1\leftarrow c_1+c_2+c_3+c_4`}</M>（倍加，值不变）。前 3 行的第 1 个元素都是 <M>{String.raw`2+1+1+1=5`}</M>，第 4 行是 <M>{String.raw`1+1+1+x=3+x`}</M>：
        </p>
        <Eq>{String.raw`D(x)=\begin{vmatrix}5&1&1&1\\5&2&1&1\\5&1&2&1\\3+x&1&1&x\end{vmatrix}.`}</Eq>
        <p>再作 <M>{String.raw`r_2-r_1,\ r_3-r_1,\ r_4-r_1`}</M>：</p>
        <Eq>{String.raw`D(x)=\begin{vmatrix}5&1&1&1\\0&1&0&0\\0&0&1&0\\x-2&0&0&x-1\end{vmatrix}.`}</Eq>
        <p>
          依次按第 2 行、第 3 行展开（这两行都只有一个非零元 1，且位于主对角线上，符号为正），得 2 阶行列式
        </p>
        <Eq>{String.raw`D(x)=\begin{vmatrix}5&1\\x-2&x-1\end{vmatrix}=5(x-1)-(x-2)=4x-3.`}</Eq>
        <p>
          检验：<M>{String.raw`x=2`}</M> 时 <M>{String.raw`4\times2-3=5`}</M>，与（1）一致；<M>{String.raw`x=0`}</M> 时 <M>{String.raw`D(0)=-3`}</M>。
        </p>
        <p>
          <strong>（3）</strong> 令 <M>{String.raw`4x-3=0`}</M>，得 <M>{String.raw`x=\dfrac{3}{4}`}</M>。
        </p>
        <p>
          <strong>（4）</strong> 当 <M>{String.raw`x=2`}</M> 时 <M>{String.raw`D(2)=5`}</M>。把矩阵的所有元素都乘以 2，相当于 4 行各提出一个公因子 2：由 <M>{String.raw`|kA|=k^n|A|`}</M>（<M>{String.raw`n=4`}</M>）得新行列式为
        </p>
        <Eq>{String.raw`2^4\cdot D(2)=16\times5=80.`}</Eq>
        <p>
          <strong>评分要点：</strong>（1）正确求 <M>{String.raw`D(2)=5`}</M>（3 分）；（2）列变换、行变换正确（2 分），展开得 <M>{String.raw`4x-3`}</M> 并检验（2 分）；（3）<M>{String.raw`x=\dfrac{3}{4}`}</M>（1 分）；（4）说明「4 行各提一个 2」得 <M>{String.raw`2^4\cdot5=80`}</M>（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <p>
        （1）中只有 <M>{String.raw`x=2`}</M> 时第 1 列才是 <M>{String.raw`(5,5,5,5)^{\mathrm T}`}</M>，一般 <M>{String.raw`x`}</M> 时第 1 列是 <M>{String.raw`(5,5,5,3+x)^{\mathrm T}`}</M>，不能直接提公因子 5；（2）中按第 2、3 行展开时，它们都是只有一个非零元的单位行，符号为正。（4）是「所有元素乘 2」⇒ 4 行各提一个 2，得 <M>{String.raw`2^4D(2)`}</M>，不是 <M>{String.raw`2D(2)`}</M>。
      </p>
    ),
  },
];
