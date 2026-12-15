import {
  BigQuestion,
  Connection,
  Corollary,
  Definition,
  ExamNote,
  Example,
  Insight,
  KeyTakeaway,
  Pitfall,
  Theorem,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';
import { CramerLab } from '@/components/interactive/CramerLab';
import { CramerGeometryFigure } from '@/components/figures/ch1-s5-cramer-geometry';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';

const questions: Question[] = [
  {
    id: 's5-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念',
    prompt: '关于 n 个方程 n 个未知量的线性方程组与克拉默法则，下列说法正确的是（ ）',
    options: [
      '只要方程个数等于未知量个数，就可以用克拉默法则求唯一解',
      '若系数行列式 D ≠ 0，则方程组有唯一解，且 x_j = D_j / D（j = 1, …, n）',
      '若系数行列式 D = 0，则方程组一定无解',
      '若系数行列式 D = 0，则方程组一定有无穷多解',
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          克拉默法则需要两个条件：<strong>方程个数等于未知量个数</strong>，且<strong>系数行列式 D ≠ 0</strong>。
          此时解存在且唯一，x<sub>j</sub> = D<sub>j</sub>/D。D = 0 时公式失效，方程组可能无解，也可能有无穷多解：
          例如 x + y = 1, 2x + 2y = 3 的 D = 0 且无解；x + y = 1, 2x + 2y = 2 的 D = 0 且有无穷多解。
        </p>
      </>
    ),
    pitfall:
      '把“n 个方程 n 个未知量”当成唯一解条件；或由 D = 0 直接断言无解 / 无穷多解。',
  },
  {
    id: 's5-q2',
    type: 'boolean',
    layer: 'L2',
    tag: '条件辨析',
    prompt:
      '判断：若 n 个方程 n 个未知量的非齐次线性方程组的系数行列式 D = 0，则该方程组一定有无穷多解。',
    answer: false,
    trueLabel: '正确',
    falseLabel: '错误',
    explanation: (
      <>
        <p>
          D = 0 只说明<strong>不能使用克拉默法则</strong>，并不能确定解的情况。例如方程组
          x + y = 1, 2x + 2y = 3 的系数行列式 D = 1·2 − 1·2 = 0，但两方程矛盾，方程组无解；
          而 x + y = 1, 2x + 2y = 2 的 D = 0，两方程成比例，方程组有无穷多解。
        </p>
      </>
    ),
    pitfall: '把“D = 0”与“无穷多解”画等号；忽略了 D = 0 时可能无解。',
  },
  {
    id: 's5-q3',
    type: 'numeric',
    layer: 'L2',
    tag: '高频',
    prompt: (
      <>
        <p>用克拉默法则解方程组</p>
        <Eq>
          {String.raw`\begin{cases}x+y+z=6,\\2x-y+z=3,\\x+2y-z=2,\end{cases}`}
        </Eq>
        <p>
          则 <M>{String.raw`x_3`}</M> = ______（填数值）。
        </p>
      </>
    ),
    answer: 3,
    explanation: (
      <>
        <p>
          <M>{String.raw`D=\begin{vmatrix}1&1&1\\2&-1&1\\1&2&-1\end{vmatrix}=-1+3+5=7`}</M>；
          把第 3 列换成常数项列 <M>{String.raw`(6,3,2)^T`}</M>，得
          <M>{String.raw`D_3=\begin{vmatrix}1&1&6\\2&-1&3\\1&2&2\end{vmatrix}=21`}</M>，
          故 <M>{String.raw`x_3=D_3/D=21/7=3`}</M>。
        </p>
        <p>
          进一步算得 <M>{String.raw`D_1=7,\ D_2=14`}</M>，所以 <M>{String.raw`x_1=1,\ x_2=2`}</M>；
          回代 <M>{String.raw`x+y+z=1+2+3=6`}</M>，成立。
        </p>
      </>
    ),
    pitfall:
      '构造 D_3 时只把第 3 列换成 (6, 3, 2)^T，前两列保持原样；不要把整行或整列顺序都换掉。',
  },
  {
    id: 's5-q4',
    type: 'multiNumeric',
    layer: 'L3',
    tag: '齐次 / 参数',
    prompt: (
      <>
        <p>若齐次线性方程组</p>
        <Eq>
          {String.raw`\begin{cases}x+y+z=0,\\2x+3y+\lambda z=0,\\x+\lambda y+3z=0\end{cases}`}
        </Eq>
        <p>
          有非零解，则 <M>{String.raw`\lambda`}</M> 的所有可能取值为 ______（从小到大填写）。
        </p>
      </>
    ),
    blanks: [
      { prefix: <M>{String.raw`\lambda_1=`}</M>, answer: 0 },
      { prefix: <M>{String.raw`\lambda_2=`}</M>, answer: 3 },
    ],
    explanation: (
      <>
        <p>
          系数行列式
          <M>{String.raw`D=\begin{vmatrix}1&1&1\\2&3&\lambda\\1&\lambda&3\end{vmatrix}=(9-\lambda^2)-(6-\lambda)+(2\lambda-3)=\lambda(3-\lambda)`}</M>。
          n 个方程 n 个未知量的齐次方程组有非零解 ⇔ D = 0，故 <M>{String.raw`\lambda=0`}</M> 或 <M>{String.raw`\lambda=3`}</M>。
        </p>
        <p>
          检验：<M>{String.raw`\lambda=0`}</M> 时，<M>{String.raw`(3,-2,-1)^T`}</M> 满足三个方程；
          <M>{String.raw`\lambda=3`}</M> 时，<M>{String.raw`(0,1,-1)^T`}</M> 满足三个方程。两根都确实对应非零解。
        </p>
      </>
    ),
    pitfall:
      '不要只写一个根；也别忘了 λ = 0 也可能使 D = 0。求出参数后最好各取一个非零解验证。',
  },
  {
    id: 's5-q5',
    type: 'single',
    layer: 'L3',
    tag: '参数 / 分类',
    prompt: (
      <>
        <p>
          当 <M>{String.raw`a`}</M> 取何值时，方程组
          <M>{String.raw`\begin{cases}ax+y=1,\\x+ay=1\end{cases}`}</M> 有无穷多解？（ ）
        </p>
      </>
    ),
    options: ['a = 1', 'a = −1', 'a = ±1', '不存在这样的 a'],
    correct: 0,
    explanation: (
      <>
        <p>
          <M>{String.raw`D=\begin{vmatrix}a&1\\1&a\end{vmatrix}=a^2-1=(a-1)(a+1)`}</M>。
          有无穷多解要求 D = 0，即 a = 1 或 a = −1。
        </p>
        <p>
          a = 1 时两方程都是 x + y = 1，有无穷多解；a = −1 时两方程为 −x + y = 1 与 x − y = 1，
          相加得 0 = 2，矛盾，无解。所以只有 a = 1。
        </p>
      </>
    ),
    pitfall: '由 D = 0 直接选“a = ±1”，没有把两个根分别代回原方程组检验。',
  },
];

export function Section5() {
  return (
    <>
      <BigQuestion label="先想一个问题">
        二元一次方程组可以用加减消元解出来。既然二阶行列式{' '}
        <M>{String.raw`D=a_{11}a_{22}-a_{12}a_{21}`}</M> 正好出现在消元结果的分母上，
        能不能把解直接写成两个行列式之比？如果分母 <M>{String.raw`D=0`}</M>，这个公式又会告诉我们什么？
      </BigQuestion>

      <p>
        上一节我们用展开定理把高阶行列式降阶，又用 §1.3 的性质把行列式化三角。到这里，“算出一个行列式”已经有了一套办法。
        但行列式最初并不是为了算而算：§1.2 里，二元方程组的解的分母{' '}
        <M>{String.raw`a_{11}a_{22}-a_{12}a_{21}`}</M> 就是系数行列式。现在把这条线索接回来——
        <strong>当方程个数与未知量个数相等、且系数行列式不为 0 时，方程组的解可以用行列式直接写出来。</strong>
        这就是克拉默（Cramer）法则。
      </p>
      <p>
        它不是消元法的替代品：只处理“方程个数 = 未知量个数且 <M>{String.raw`D\ne0`}</M>”这一种情形，
        而且 <M>{String.raw`n`}</M> 较大时计算量不小。但它有两个不可替代的价值：一是给出“唯一解”的明确条件与公式；
        二是让我们能反过来用行列式判断方程组何时有唯一解、齐次方程组何时有非零解——这条思路在后面几章会反复出现。
      </p>

      <h3>一、从二元方程组到二阶行列式</h3>
      <p>先看 2 个方程、2 个未知量的情形：</p>
      <Eq>
        {String.raw`\begin{cases}a_{11}x_1+a_{12}x_2=b_1,\\a_{21}x_1+a_{22}x_2=b_2.\end{cases}`}
      </Eq>
      <p>
        用消元法：第一式乘 <M>{String.raw`a_{22}`}</M>、第二式乘 <M>{String.raw`a_{12}`}</M>{' '}
        后相减，消去 <M>{String.raw`x_2`}</M>；同法消去 <M>{String.raw`x_1`}</M>。整理得
      </p>
      <Eq>
        {String.raw`\begin{aligned}(a_{11}a_{22}-a_{12}a_{21})x_1&=b_1a_{22}-a_{12}b_2,\\(a_{11}a_{22}-a_{12}a_{21})x_2&=a_{11}b_2-b_1a_{21}.\end{aligned}`}
      </Eq>
      <p>把系数与右端分别写成二阶行列式：</p>
      <Eq>
        {String.raw`D=\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix},\qquad D_1=\begin{vmatrix}b_1&a_{12}\\b_2&a_{22}\end{vmatrix},\qquad D_2=\begin{vmatrix}a_{11}&b_1\\a_{21}&b_2\end{vmatrix}.`}
      </Eq>
      <p>
        当 <M>{String.raw`D\ne0`}</M> 时，两式给出
      </p>
      <Eq>
        {String.raw`x_1=\frac{D_1}{D}=\frac{b_1a_{22}-a_{12}b_2}{a_{11}a_{22}-a_{12}a_{21}},\qquad x_2=\frac{D_2}{D}=\frac{a_{11}b_2-b_1a_{21}}{a_{11}a_{22}-a_{12}a_{21}}.`}
      </Eq>
      <p>
        请留意 <M>{String.raw`D_1,D_2`}</M> 的构造：<M>{String.raw`D_1`}</M> 是把 <M>{String.raw`D`}</M>{' '}
        的第 1 列换成常数项列 <M>{String.raw`(b_1,b_2)^T`}</M>，<M>{String.raw`D_2`}</M> 是把第 2 列换成常数项列；
        另一列保持不动。<strong>列的位置不能换错。</strong>
      </p>
      <p>用一个具体例子走一遍：</p>
      <Eq>
        {String.raw`\begin{cases}2x+y=4,\\x-y=-1.\end{cases}`}
      </Eq>
      <p>
        这里
        <M>{String.raw`D=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=-3`}</M>，
        <M>{String.raw`D_1=\begin{vmatrix}4&1\\-1&-1\end{vmatrix}=-3`}</M>，
        <M>{String.raw`D_2=\begin{vmatrix}2&4\\1&-1\end{vmatrix}=-6`}</M>，
        故 <M>{String.raw`x=D_1/D=1`}</M>，<M>{String.raw`y=D_2/D=2`}</M>。
        代入检验：<M>{String.raw`2\cdot1+2=4`}</M>，<M>{String.raw`1-2=-1`}</M>，两式都成立。
      </p>
      <p>
        那么 <M>{String.raw`D=0`}</M> 时发生了什么？此时 <M>{String.raw`a_{11}a_{22}=a_{12}a_{21}`}</M>，
        系数两行成比例（包括有一行为 0 的情形），公式 <M>{String.raw`x_j=D_j/D`}</M> 的分母为 0，不能使用。
        若两个方程都确实表示一条直线（即每行的两个系数不全为 0），则两直线方向相同：要么平行不重合（无解），
        要么重合（无穷多解）。若某个方程退化为 <M>{String.raw`0\cdot x+0\cdot y=b`}</M>，则当{' '}
        <M>{String.raw`b\ne0`}</M> 时出现矛盾、无解，当 <M>{String.raw`b=0`}</M> 时该方程相当于{' '}
        <M>{String.raw`0=0`}</M>，解集由剩下的方程决定。注意：<strong>D = 0 只说明公式失效，
        不直接说明无解还是无穷多解</strong>；具体怎么区分，下面结合实验与例 1.29 看清楚。
      </p>

      <p>
        在把结论推广到 <M>{String.raw`n`}</M> 元之前，先用实验 1.8 把 2×2 的三种情形动手看一遍。
      </p>
      <CramerLab />
      <p>
        实验里可以改系数与常数项，观察 <M>{String.raw`D,D_1,D_2`}</M> 与两条直线的位置关系。请特别留意两件事：
        第一，只改常数项 <M>{String.raw`b`}</M> 时 <M>{String.raw`D`}</M> 不变，但直线会平移，
        <M>{String.raw`D_1,D_2`}</M> 随之改变；第二，当 <M>{String.raw`D=0`}</M> 时，实验不会给出{' '}
        <M>{String.raw`x=D_1/D`}</M> 这样的解，而是回到方程本身：在两条方程都表示直线时区分“平行无解”与
        “重合有无穷多解”，遇到系数全为 0 的退化方程时则提示 <M>{String.raw`0=\text{非零}`}</M>{' '}
        的矛盾或 <M>{String.raw`0=0`}</M> 的冗余。后一种区别在 <M>{String.raw`n`}</M>{' '}
        元方程组里同样存在，只是完整的一般理论要留到第四章。
      </p>

      <h3>二、克拉默法则</h3>
      <p>
        把上面的观察推广到 <M>{String.raw`n`}</M> 元。设有 <M>{String.raw`n`}</M> 个方程、
        <M>{String.raw`n`}</M> 个未知量的线性方程组：
      </p>
      <Eq>
        {String.raw`\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1,\\a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=b_2,\\\qquad\qquad\cdots\cdots\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{nn}x_n=b_n.\end{cases}\tag{1}`}
      </Eq>
      <p>方程个数与未知量个数相等，系数才能排成一个 <M>{String.raw`n`}</M> 阶行列式。</p>

      <Definition label="定义 1.5.1" title="系数行列式与 D_j">
        <p>方程组 (1) 的系数排成的 <M>{String.raw`n`}</M> 阶行列式</p>
        <Eq>
          {String.raw`D=\begin{vmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{vmatrix}`}
        </Eq>
        <p>
          称为<strong>系数行列式</strong>。把 <M>{String.raw`D`}</M> 的第 <M>{String.raw`j`}</M>{' '}
          列换成常数项列 <M>{String.raw`b=(b_1,b_2,\cdots,b_n)^T`}</M>，其余各列保持不动，所得的行列式记为{' '}
          <M>{String.raw`D_j`}</M>（<M>{String.raw`j=1,2,\cdots,n`}</M>），即
        </p>
        <Eq>
          {String.raw`D_j=\begin{vmatrix}a_{11}&\cdots&a_{1,j-1}&b_1&a_{1,j+1}&\cdots&a_{1n}\\\vdots&&\vdots&\vdots&\vdots&&\vdots\\a_{n1}&\cdots&a_{n,j-1}&b_n&a_{n,j+1}&\cdots&a_{nn}\end{vmatrix}.`}
        </Eq>
      </Definition>

      <Theorem label="定理 1.5.1" title="克拉默法则">
        <p>
          若方程组 (1) 的系数行列式 <M>{String.raw`D\ne0`}</M>，则方程组有唯一解，且
        </p>
        <Eq>{String.raw`x_j=\frac{D_j}{D}\qquad(j=1,2,\cdots,n),`}</Eq>
        <p>
          其中 <M>{String.raw`D_j`}</M> 是把 <M>{String.raw`D`}</M> 的第 <M>{String.raw`j`}</M>{' '}
          列换成常数项列后得到的行列式。
        </p>
      </Theorem>

      <p>
        条件要逐条读：<strong>① 方程个数等于未知量个数</strong>；<strong>② 系数行列式 D ≠ 0</strong>；
        <strong>③ 结论是“有唯一解”，并给出公式</strong>。三者缺一不可。最常见的误用是：对 <M>{String.raw`D=0`}</M>{' '}
        的方程组硬写 <M>{String.raw`x_j=D_j/D`}</M>，或者对方程个数与未知量个数不相等的方程组套公式。
      </p>

      <Insight title="为什么 x_j = D_j / D 成立？（了解思路）">
        <p>
          先看一个关键恒等式：对任意解 <M>{String.raw`x=(x_1,\cdots,x_n)^T`}</M>，都有{' '}
          <M>{String.raw`D_j=x_jD`}</M>。因为 <M>{String.raw`D_j`}</M> 只是把 <M>{String.raw`D`}</M>{' '}
          的第 <M>{String.raw`j`}</M> 列换成常数项列、其余列不变，按第 <M>{String.raw`j`}</M> 列展开得
        </p>
        <Eq>{String.raw`D_j=\sum_{i=1}^n b_iA_{ij},`}</Eq>
        <p>
          其中 <M>{String.raw`A_{ij}`}</M> 是 <M>{String.raw`D`}</M> 中元素的代数余子式。把{' '}
          <M>{String.raw`b_i=\sum_{k=1}^n a_{ik}x_k`}</M> 代入并交换求和次序：
        </p>
        <Eq>{String.raw`D_j=\sum_{k=1}^n x_k\Bigl(\sum_{i=1}^n a_{ik}A_{ij}\Bigr).`}</Eq>
        <p>
          括号内：<M>{String.raw`k=j`}</M> 时，它正是按第 <M>{String.raw`j`}</M> 列展开的 <M>{String.raw`D`}</M>；
          <M>{String.raw`k\ne j`}</M> 时，它等于把第 <M>{String.raw`j`}</M> 列换成第 <M>{String.raw`k`}</M>{' '}
          列后的行列式，两列相同，故为 0（列形式的异乘变零）。所以 <M>{String.raw`D_j=x_jD`}</M>。
          当 <M>{String.raw`D\ne0`}</M> 时，任何解都必须满足 <M>{String.raw`x_j=D_j/D`}</M>，解若存在则唯一。
        </p>
        <p>
          再验证 <M>{String.raw`x_j=D_j/D`}</M> 确实是解。把 <M>{String.raw`D_j=\sum_i b_iA_{ij}`}</M>{' '}
          代入第 <M>{String.raw`i`}</M> 个方程的左端，并交换求和次序：
        </p>
        <Eq>
          {String.raw`\sum_{j=1}^n a_{ij}D_j=\sum_{k=1}^n b_k\Bigl(\sum_{j=1}^n a_{ij}A_{kj}\Bigr)=b_iD,`}
        </Eq>
        <p>
          这里 <M>{String.raw`k=i`}</M> 时用按第 <M>{String.raw`i`}</M> 行展开，<M>{String.raw`k\ne i`}</M>{' '}
          时用异乘变零。两边除以 <M>{String.raw`D`}</M>，即得{' '}
          <M>{String.raw`\sum_j a_{ij}(D_j/D)=b_i`}</M>。所以解存在且唯一。
        </p>
        <p>
          这段推导把 §1.4 的展开定理与异乘变零都用上了：<strong>克拉默法则并不是一条新公式，而是展开定理的推论。</strong>
        </p>
      </Insight>

      <p>
        顺便得到一个有用的判断：若 <M>{String.raw`D=0`}</M> 而某个 <M>{String.raw`D_j\ne0`}</M>，
        则由 <M>{String.raw`D x_j=D_j`}</M> 可知方程组一定无解；若 <M>{String.raw`D=0`}</M> 且所有{' '}
        <M>{String.raw`D_j=0`}</M>，这个恒等式只给出 0 = 0，<strong>不能判断</strong>，必须回到方程组本身，
        检查是否矛盾或是否有自由变量。这正是下面参数题要反复做的事。
      </p>

      <Example
        label="例 1.26"
        title="用克拉默法则解三元线性方程组"
        tag="基础"
        problem={
          <>
            <p>用克拉默法则解方程组</p>
            <Eq>
              {String.raw`\begin{cases}2x_1+x_2+3x_3=1,\\x_1+2x_2+x_3=4,\\3x_1+x_2+2x_3=3,\end{cases}`}
            </Eq>
            <p>并回代检验。</p>
          </>
        }
        idea={
          <>
            先算系数行列式 <M>{String.raw`D`}</M>，确认 <M>{String.raw`D\ne0`}</M>；再把第 1、2、3 列分别换成常数项列{' '}
            <M>{String.raw`(1,4,3)^T`}</M>，算出 <M>{String.raw`D_1,D_2,D_3`}</M>；最后作比并回代。
          </>
        }
        solution={
          <>
            <p>系数行列式</p>
            <Eq>
              {String.raw`D=\begin{vmatrix}2&1&3\\1&2&1\\3&1&2\end{vmatrix}=2(4-1)-1(2-3)+3(1-6)=6+1-15=-8\ne0.`}
            </Eq>
            <p>把第 1 列换成常数项列 <M>{String.raw`(1,4,3)^T`}</M>：</p>
            <Eq>
              {String.raw`D_1=\begin{vmatrix}1&1&3\\4&2&1\\3&1&2\end{vmatrix}=1(4-1)-1(8-3)+3(4-6)=3-5-6=-8.`}
            </Eq>
            <p>把第 2 列换成常数项列：</p>
            <Eq>
              {String.raw`D_2=\begin{vmatrix}2&1&3\\1&4&1\\3&3&2\end{vmatrix}=2(8-3)-1(2-3)+3(3-12)=10+1-27=-16.`}
            </Eq>
            <p>把第 3 列换成常数项列：</p>
            <Eq>
              {String.raw`D_3=\begin{vmatrix}2&1&1\\1&2&4\\3&1&3\end{vmatrix}=2(6-4)-1(3-12)+1(1-6)=4+9-5=8.`}
            </Eq>
            <p>
              所以
              <M>{String.raw`x_1=\frac{D_1}{D}=\frac{-8}{-8}=1`}</M>，
              <M>{String.raw`x_2=\frac{D_2}{D}=\frac{-16}{-8}=2`}</M>，
              <M>{String.raw`x_3=\frac{D_3}{D}=\frac{8}{-8}=-1`}</M>。
            </p>
            <p>
              回代检验：<M>{String.raw`2(1)+2+3(-1)=1`}</M>，
              <M>{String.raw`1+2(2)+(-1)=4`}</M>，
              <M>{String.raw`3(1)+2+2(-1)=3`}</M>，三式都成立。
              故方程组的唯一解为 <M>{String.raw`x_1=1,\ x_2=2,\ x_3=-1`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            先算 <M>{String.raw`D`}</M> 并确认 <M>{String.raw`D\ne0`}</M>；<M>{String.raw`D_j`}</M>{' '}
            只在第 <M>{String.raw`j`}</M> 列放常数项；按第一行展开时第二项带负号；最后回代。
          </>
        }
        pitfall={
          <>
            ① 把 <M>{String.raw`D_j`}</M> 的列放错位置；② 计算 <M>{String.raw`D`}</M> 或{' '}
            <M>{String.raw`D_j`}</M> 时漏掉展开的负号；③ 不先确认 <M>{String.raw`D\ne0`}</M> 就写分式。
          </>
        }
        method={
          <>
            克拉默法则计算题的固定四步：<strong>算 D → 判 D ≠ 0 → 逐个算 D_j → 作比并回代</strong>。
            若算出 <M>{String.raw`D=0`}</M>，立即停，转入讨论。
          </>
        }
      />

      <ExamNote title="Cramer 题：条件、D_j 与步骤分">
        <p>
          <strong>先写条件，再写公式。</strong>“因为 <M>{String.raw`D=\cdots\ne0`}</M>，所以由克拉默法则方程组有唯一解”
          这句话本身有步骤分；跳过条件直接写 <M>{String.raw`x_j`}</M>，条件分就没了。
        </p>
        <p>
          <strong>D_j 的构造要让人一眼看懂。</strong>明确写出“把第 j 列换成常数项列”，最好把 <M>{String.raw`D_j`}</M>{' '}
          的行列式写出来再算，不要只写一个结果；计算时至少写出一行展开（或注明用了哪条性质）。
        </p>
        <p>
          <strong>D = 0 不是结论。</strong>它只说明不能用克拉默法则；若 <M>{String.raw`D=0`}</M> 且某个{' '}
          <M>{String.raw`D_j\ne0`}</M>，可判无解；若所有 <M>{String.raw`D_j=0`}</M>，要回原方程组。
          参数题则先因式分解 <M>{String.raw`D`}</M>，再对每个使 <M>{String.raw`D=0`}</M> 的参数值逐一讨论。
        </p>
        <p>
          阅卷时最常见的扣分：漏写“D ≠ 0”、<M>{String.raw`D_j`}</M> 列位置错、D = 0 还套公式、参数漏根、
          解完不回代。把这五点避开，Cramer 题基本不会丢分。
        </p>
      </ExamNote>

      <h3>三、齐次方程组：什么时候只有零解？</h3>
      <p>
        当常数项全为 0 时，方程组
      </p>
      <Eq>
        {String.raw`\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=0,\\a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=0,\\\qquad\qquad\cdots\cdots\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{nn}x_n=0\end{cases}`}
      </Eq>
      <p>
        称为<strong>齐次线性方程组</strong>。显然 <M>{String.raw`x_1=x_2=\cdots=x_n=0`}</M>{' '}
        永远是它的解，称为<strong>零解</strong>。真正的问题是：除了零解，还有没有别的解？
      </p>
      <p>
        若 <M>{String.raw`D\ne0`}</M>，由克拉默法则，把 <M>{String.raw`D`}</M> 的任一列换成零列后行列式为 0，
        即 <M>{String.raw`D_1=D_2=\cdots=D_n=0`}</M>，于是 <M>{String.raw`x_j=D_j/D=0`}</M>，
        只有零解。反过来，若 <M>{String.raw`D=0`}</M>，则一定有非零解。合起来：
      </p>

      <Corollary label="推论 1.5.1" title="齐次方程组的零解与非零解">
        <p>
          设 <M>{String.raw`n`}</M> 个方程 <M>{String.raw`n`}</M> 个未知量的齐次线性方程组的系数行列式为{' '}
          <M>{String.raw`D`}</M>，则
        </p>
        <p>
          (1) <M>{String.raw`D\ne0`}</M> ⇔ 方程组只有零解；
        </p>
        <p>
          (2) <M>{String.raw`D=0`}</M> ⇔ 方程组有非零解。
        </p>
        <p>
          特别地，齐次方程组总有零解；它有非零解当且仅当 <M>{String.raw`D=0`}</M>。
        </p>
      </Corollary>

      <p>
        这里“<M>{String.raw`n`}</M> 个方程 <M>{String.raw`n`}</M> 个未知量”的条件不能丢。
        如果方程个数少于未知量个数（例如 2 个方程 3 个未知量），齐次方程组不用 <M>{String.raw`D=0`}</M>{' '}
        也一定有非零解；如果方程个数多于未知量个数（例如 3 个方程 2 个未知量），则可能只有零解。
        这些情形没有“系数行列式”可谈，第四章会用消元法给出统一判定。
      </p>

      <Insight title="D = 0 时为什么一定有非零解？（了解思路）">
        <p>
          对 <M>{String.raw`n`}</M> 归纳。当 <M>{String.raw`n=1`}</M> 时，<M>{String.raw`D=a_{11}=0`}</M>，
          任取 <M>{String.raw`x_1\ne0`}</M> 都是解。
        </p>
        <p>
          设 <M>{String.raw`n-1`}</M> 阶结论成立，考虑 <M>{String.raw`n`}</M> 阶齐次组。若系数全为 0，
          任取一个非零向量即可；否则交换两行、两列，把某个非零系数放到 <M>{String.raw`(1,1)`}</M> 位置
          （交换只改变 <M>{String.raw`D`}</M> 的符号，不影响 <M>{String.raw`D=0`}</M>；
          交换列相当于给未知量重新编号，最后把解换回原顺序即可）。记 <M>{String.raw`a_{11}\ne0`}</M>。
        </p>
        <p>
          对第 <M>{String.raw`2,\cdots,n`}</M> 个方程作{' '}
          <M>{String.raw`r_i\leftarrow r_i-\frac{a_{i1}}{a_{11}}r_1`}</M>，消去 <M>{String.raw`x_1`}</M>。
          系数行列式变为
        </p>
        <Eq>
          {String.raw`D'=\begin{vmatrix}a_{11}&*\\0&B\end{vmatrix}=a_{11}\det B,`}
        </Eq>
        <p>
          其中 <M>{String.raw`B`}</M> 是右下角的 <M>{String.raw`n-1`}</M> 阶块。行倍加不改变行列式，所以{' '}
          <M>{String.raw`D'=D=0`}</M>；又 <M>{String.raw`a_{11}\ne0`}</M>，故 <M>{String.raw`\det B=0`}</M>。
          由归纳假设，<M>{String.raw`B`}</M> 对应的 <M>{String.raw`n-1`}</M> 元齐次方程组有非零解{' '}
          <M>{String.raw`(x_2,\cdots,x_n)`}</M>。再取
        </p>
        <Eq>{String.raw`x_1=-\frac{1}{a_{11}}\sum_{j=2}^n a_{1j}x_j,`}</Eq>
        <p>
          便满足第一个方程；后 <M>{String.raw`n-1`}</M> 个方程正是 <M>{String.raw`B`}</M> 的方程组，已满足。
          由于 <M>{String.raw`(x_2,\cdots,x_n)`}</M> 不全为 0，所得解非零。归纳完成。
        </p>
        <p>
          这个证明只用到行倍加与按列展开，不依赖第四章；正式学习中，第四章会用消元法给出更一般的判定。
          现在你只需真正相信并会用：<strong>n × n 齐次组，D = 0 ⇔ 有非零解。</strong>
        </p>
      </Insight>

      <Example
        label="例 1.27"
        title="含参数的齐次方程组：何时有非零解？"
        tag="考试风格"
        problem={
          <>
            <p>设 <M>{String.raw`\lambda`}</M> 为实数，问 <M>{String.raw`\lambda`}</M> 取何值时，齐次方程组</p>
            <Eq>
              {String.raw`\begin{cases}\lambda x+y+z=0,\\x+\lambda y+z=0,\\x+y+\lambda z=0\end{cases}`}
            </Eq>
            <p>
              有非零解？并对每个这样的 <M>{String.raw`\lambda`}</M>，写出一个非零解。
            </p>
          </>
        }
        idea={
          <>
            <M>{String.raw`n\times n`}</M> 齐次组有非零解 ⇔ 系数行列式 <M>{String.raw`D=0`}</M>。
            观察三行之和都是 <M>{String.raw`\lambda+2`}</M>：把第 2、3 列加到第 1 列，提公因子后再因式分解。
            最后把每个使 <M>{String.raw`D=0`}</M> 的 <M>{String.raw`\lambda`}</M> 代回原方程组，写出非零解。
          </>
        }
        solution={
          <>
            <p>系数行列式</p>
            <Eq>
              {String.raw`D=\begin{vmatrix}\lambda&1&1\\1&\lambda&1\\1&1&\lambda\end{vmatrix}.`}
            </Eq>
            <p>
              把第 2、3 列都加到第 1 列，第 1 列变为 <M>{String.raw`(\lambda+2,\lambda+2,\lambda+2)^T`}</M>，
              提出公因子 <M>{String.raw`\lambda+2`}</M>；再作 <M>{String.raw`r_2-r_1,\ r_3-r_1`}</M>：
            </p>
            <Eq>
              {String.raw`D=(\lambda+2)\begin{vmatrix}1&1&1\\1&\lambda&1\\1&1&\lambda\end{vmatrix}=(\lambda+2)\begin{vmatrix}1&1&1\\0&\lambda-1&0\\0&0&\lambda-1\end{vmatrix}=(\lambda+2)(\lambda-1)^2.`}
            </Eq>
            <p>
              由推论 1.5.1，齐次方程组有非零解 ⇔ <M>{String.raw`D=0`}</M> ⇔{' '}
              <M>{String.raw`\lambda=1`}</M> 或 <M>{String.raw`\lambda=-2`}</M>。
            </p>
            <p>
              当 <M>{String.raw`\lambda=1`}</M> 时，三个方程都是 <M>{String.raw`x+y+z=0`}</M>，
              取 <M>{String.raw`(1,-1,0)^T`}</M> 即是非零解；验证：<M>{String.raw`1-1+0=0`}</M>。
            </p>
            <p>
              当 <M>{String.raw`\lambda=-2`}</M> 时，方程组为
              <M>{String.raw`-2x+y+z=0`}</M>，<M>{String.raw`x-2y+z=0`}</M>，<M>{String.raw`x+y-2z=0`}</M>。
              第 2 式减第 3 式得 <M>{String.raw`-3y+3z=0`}</M>，即 <M>{String.raw`y=z`}</M>；
              代回第 2 式得 <M>{String.raw`x=y`}</M>，故 <M>{String.raw`x=y=z`}</M>，取{' '}
              <M>{String.raw`(1,1,1)^T`}</M>。验证：<M>{String.raw`-2+1+1=0`}</M>。
            </p>
            <p>
              所以 <M>{String.raw`\lambda=1`}</M> 或 <M>{String.raw`\lambda=-2`}</M> 时方程组有非零解。
            </p>
          </>
        }
        keyPoint={
          <>
            齐次 + 参数：先算 <M>{String.raw`D`}</M> 并因式分解；<M>{String.raw`D=0`}</M>{' '}
            的每个根都要检查，并写出一个非零解验证它确实存在；<M>{String.raw`D\ne0`}</M> 时只有零解。
          </>
        }
        pitfall={
          <>
            ① 只解出 <M>{String.raw`\lambda=1`}</M>，漏掉 <M>{String.raw`\lambda=-2`}</M>；
            ② 把 <M>{String.raw`\lambda=1`}</M> 时的解写成 <M>{String.raw`(0,0,0)`}</M>——那是零解；
            ③ 用“把三列相加”时忘了先写清操作，导致后面符号或倍数出错。
          </>
        }
        method={
          <>
            齐次判定的两种问法：“只有零解” ⇔ <M>{String.raw`D\ne0`}</M>；“有非零解” ⇔{' '}
            <M>{String.raw`D=0`}</M>。含参数时先因式分解 <M>{String.raw`D`}</M>，再对每个根求一个非零解。
          </>
        }
      />

      <h3>四、含参数的方程组：先算 D，再分情况</h3>
      <p>
        参数题真正考的不是公式，而是<strong>讨论的完整性</strong>。建议按下面的顺序写：
      </p>
      <ol className="steps">
        <li>
          写出含参数的系数行列式 <M>{String.raw`D`}</M>，并<strong>因式分解</strong>，找出使{' '}
          <M>{String.raw`D=0`}</M> 的所有参数值。
        </li>
        <li>
          对 <M>{String.raw`D\ne0`}</M> 的取值：非齐次组用克拉默法则得唯一解；齐次组只有零解。
        </li>
        <li>
          对每个使 <M>{String.raw`D=0`}</M> 的参数值，<strong>代回原方程组</strong>，
          判断是无解、无穷多解（非齐次）还是非零解（齐次）。
        </li>
        <li>
          把结论按参数取值分段写全；若只问“有唯一解”，答 <M>{String.raw`D\ne0`}</M> 即可；
          若问“解的情况”，每个分支都要交代。
        </li>
      </ol>

      <Example
        label="例 1.28"
        title="含参数的非齐次方程组：唯一、无解与无穷多解"
        tag="考试风格"
        problem={
          <>
            <p>设 <M>{String.raw`a`}</M> 为实数，讨论方程组</p>
            <Eq>
              {String.raw`\begin{cases}ax+y+z=1,\\x+ay+z=1,\\x+y+az=1\end{cases}`}
            </Eq>
            <p>
              (1) <M>{String.raw`a`}</M> 取何值时方程组有唯一解？有唯一解时用克拉默法则求{' '}
              <M>{String.raw`x_1,x_2,x_3`}</M>；
              <br />
              (2) <M>{String.raw`a`}</M> 取何值时方程组无解？<M>{String.raw`a`}</M>{' '}
              取何值时有无穷多解？
            </p>
          </>
        }
        idea={
          <>
            系数行列式与例 1.27 相同，先因式分解 <M>{String.raw`D=(a+2)(a-1)^2`}</M>。
            <M>{String.raw`D\ne0`}</M> 时用 Cramer；<M>{String.raw`D=0`}</M> 的两个根{' '}
            <M>{String.raw`a=1`}</M> 与 <M>{String.raw`a=-2`}</M> 分别代回原方程组，看是“方程重复”还是“相加得矛盾”。
          </>
        }
        solution={
          <>
            <p>同例 1.27 的算法（第 2、3 列加到第 1 列，提 <M>{String.raw`a+2`}</M>，再作行变换）：</p>
            <Eq>{String.raw`D=(a+2)(a-1)^2.`}</Eq>
            <p>
              (1) 当 <M>{String.raw`a\ne1`}</M> 且 <M>{String.raw`a\ne-2`}</M> 时，<M>{String.raw`D\ne0`}</M>，
              方程组有唯一解。计算
            </p>
            <Eq>
              {String.raw`D_1=\begin{vmatrix}1&1&1\\1&a&1\\1&1&a\end{vmatrix}=\begin{vmatrix}1&1&1\\0&a-1&0\\0&0&a-1\end{vmatrix}=(a-1)^2,`}
            </Eq>
            <p>
              （把第 2、3 行分别减去第 1 行后展开。）由对称性，<M>{String.raw`D_2=D_3=(a-1)^2`}</M>。
              因为 <M>{String.raw`a\ne1`}</M>，可以约去 <M>{String.raw`(a-1)^2`}</M>，得
            </p>
            <Eq>
              {String.raw`x_1=x_2=x_3=\frac{(a-1)^2}{(a+2)(a-1)^2}=\frac{1}{a+2}.`}
            </Eq>
            <p>
              回代：<M>{String.raw`\frac{a}{a+2}+\frac{1}{a+2}+\frac{1}{a+2}=\frac{a+2}{a+2}=1`}</M>，三式都满足。
            </p>
            <p>
              (2) <M>{String.raw`D=0`}</M> ⇔ <M>{String.raw`a=1`}</M> 或 <M>{String.raw`a=-2`}</M>。
            </p>
            <p>
              当 <M>{String.raw`a=1`}</M> 时，三个方程都成为 <M>{String.raw`x+y+z=1`}</M>，
              有无穷多解（例如 <M>{String.raw`(1,0,0)^T`}</M>）。
            </p>
            <p>
              当 <M>{String.raw`a=-2`}</M> 时，把三个方程相加：左边{' '}
              <M>{String.raw`(-2+1+1)(x+y+z)=0`}</M>，右边为 3，得 <M>{String.raw`0=3`}</M>，矛盾，故无解。
              （也可由 <M>{String.raw`D_1=(a-1)^2=9\ne0`}</M> 与 <M>{String.raw`Dx_j=D_j`}</M> 直接判断无解。）
            </p>
            <p>
              综上：<M>{String.raw`a\ne1`}</M> 且 <M>{String.raw`a\ne-2`}</M> 时唯一解{' '}
              <M>{String.raw`x_1=x_2=x_3=\frac{1}{a+2}`}</M>；<M>{String.raw`a=1`}</M> 时无穷多解；
              <M>{String.raw`a=-2`}</M> 时无解。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`D=0`}</M> 的两个根要分别代回：<M>{String.raw`a=1`}</M> 时方程退化为同一个，无穷多解；
            <M>{String.raw`a=-2`}</M> 时三式相加出现 <M>{String.raw`0=3`}</M>，无解。
          </>
        }
        pitfall={
          <>
            ① 只讨论到 <M>{String.raw`D\ne0`}</M> 就结束；② 把 <M>{String.raw`a=1`}</M> 的无穷多解误写成无解，
            或把 <M>{String.raw`a=-2`}</M> 误写成无穷多解；③ 约去 <M>{String.raw`(a-1)^2`}</M>{' '}
            时忘记前提 <M>{String.raw`a\ne1`}</M>。
          </>
        }
        method={
          <>
            含参数非齐次组：<strong>因式分解 D → D ≠ 0 用 Cramer → D = 0 的每个根代回原方程</strong>。
            齐次组则没有“无解”这一支：<M>{String.raw`D=0`}</M> 时必有非零解。
          </>
        }
      />

      <p>
        把例 1.27 与例 1.28 放在一起看，会发现一个关键差别：它们的系数行列式都是{' '}
        <M>{String.raw`(\lambda+2)(\lambda-1)^2`}</M>，<M>{String.raw`D=0`}</M> 的根也相同。
        但齐次组在 <M>{String.raw`D=0`}</M> 时一定有非零解（<M>{String.raw`\lambda=1`}</M> 时{' '}
        <M>{String.raw`(1,-1,0)^T`}</M>，<M>{String.raw`\lambda=-2`}</M> 时{' '}
        <M>{String.raw`(1,1,1)^T`}</M>）；非齐次组在 <M>{String.raw`D=0`}</M> 时却可能无解（
        <M>{String.raw`a=-2`}</M>）或有无穷多解（<M>{String.raw`a=1`}</M>）。
        差别全在常数项：<strong>齐次组的常数项是 0，永远相容；非齐次组要检查方程之间是否矛盾。</strong>
      </p>

      <Example
        label="例 1.29"
        title="二阶含参数方程组：D = 0 的两种可能"
        tag="考试风格"
        problem={
          <>
            <p>设 <M>{String.raw`a`}</M> 为实数，讨论方程组</p>
            <Eq>
              {String.raw`\begin{cases}(a-1)x+2y=1,\\2x+(a-1)y=1\end{cases}`}
            </Eq>
            <p>的解，并说明其几何意义。</p>
          </>
        }
        idea={
          <>
            先算 <M>{String.raw`D=(a-3)(a+1)`}</M> 并顺便算出 <M>{String.raw`D_1,D_2`}</M>。
            <M>{String.raw`D\ne0`}</M> 时用 Cramer；<M>{String.raw`D=0`}</M> 的两个根{' '}
            <M>{String.raw`a=3`}</M> 与 <M>{String.raw`a=-1`}</M> 分别代回：一个方程相同（重合），一个相加得矛盾（平行）。
          </>
        }
        solution={
          <>
            <Eq>
              {String.raw`D=\begin{vmatrix}a-1&2\\2&a-1\end{vmatrix}=(a-1)^2-4=(a-3)(a+1),`}
            </Eq>
            <Eq>
              {String.raw`D_1=\begin{vmatrix}1&2\\1&a-1\end{vmatrix}=a-3,\qquad D_2=\begin{vmatrix}a-1&1\\2&1\end{vmatrix}=a-3.`}
            </Eq>
            <p>
              注意：两个方程的系数 <M>{String.raw`(a-1,2)`}</M> 与 <M>{String.raw`(2,a-1)`}</M>{' '}
              都不可能同时为 0（否则需 <M>{String.raw`a-1=0`}</M> 且 <M>{String.raw`2=0`}</M>，不可能），
              所以对任意 <M>{String.raw`a`}</M> 它们都表示两条真正的直线，下面的几何讨论是合法的。
            </p>
            <p>
              (1) 当 <M>{String.raw`a\ne3`}</M> 且 <M>{String.raw`a\ne-1`}</M> 时，<M>{String.raw`D\ne0`}</M>，
              方程组有唯一解
            </p>
            <Eq>
              {String.raw`x=\frac{D_1}{D}=\frac{a-3}{(a-3)(a+1)}=\frac{1}{a+1},\qquad y=\frac{D_2}{D}=\frac{1}{a+1}.`}
            </Eq>
            <p>
              几何上，两条直线相交于一点 <M>{String.raw`(\frac{1}{a+1},\frac{1}{a+1})`}</M>（在直线{' '}
              <M>{String.raw`y=x`}</M> 上）。回代：<M>{String.raw`\frac{a-1}{a+1}+\frac{2}{a+1}=1`}</M>，成立。
            </p>
            <p>
              (2) 当 <M>{String.raw`a=3`}</M> 时，<M>{String.raw`D=0`}</M>，且{' '}
              <M>{String.raw`D_1=D_2=0`}</M>。方程组成为两个相同的方程 <M>{String.raw`2x+2y=1`}</M>，
              即 <M>{String.raw`x+y=\frac{1}{2}`}</M>。两直线重合，有无穷多解（例如{' '}
              <M>{String.raw`x=0,\ y=\frac{1}{2}`}</M>）。
            </p>
            <p>
              (3) 当 <M>{String.raw`a=-1`}</M> 时，<M>{String.raw`D=0`}</M>，而{' '}
              <M>{String.raw`D_1=D_2=-4\ne0`}</M>。由 <M>{String.raw`Dx=D_1`}</M> 可知无解；直接看方程：
              <M>{String.raw`-2x+2y=1`}</M> 与 <M>{String.raw`2x-2y=1`}</M>，相加得 <M>{String.raw`0=2`}</M>，
              矛盾。两条直线平行不重合。
            </p>
            <p>
              综上：<M>{String.raw`a\ne3,-1`}</M> 时唯一解{' '}
              <M>{String.raw`x=y=\frac{1}{a+1}`}</M>；<M>{String.raw`a=3`}</M> 时无穷多解；
              <M>{String.raw`a=-1`}</M> 时无解。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`D=0`}</M> 的两个根恰好给出两种可能：<M>{String.raw`a=3`}</M> 时{' '}
            <M>{String.raw`D_1=D_2=0`}</M> 且两方程相同（重合，无穷多解）；<M>{String.raw`a=-1`}</M> 时{' '}
            <M>{String.raw`D_1=D_2=-4\ne0`}</M>（平行，无解）。
          </>
        }
        pitfall={
          <>
            ① 看到 <M>{String.raw`D=0`}</M> 就说无解；② 本题恰有 <M>{String.raw`D_1=D_2`}</M>，但不要误以为总是如此；
            ③ 忘记几何对应：<M>{String.raw`D\ne0`}</M> 相交于一点，<M>{String.raw`D=0`}</M> 平行或重合。
          </>
        }
        method={
          <>
            2×2 参数题：<M>{String.raw`D`}</M> 因式分解 → 两根分别代回；顺带记几何（两方程都表示直线时）：
            <M>{String.raw`D\ne0`}</M> 两直线相交于一点，<M>{String.raw`D=0`}</M> 平行（无解）或重合（无穷多解）。
          </>
        }
      />

      <h3>五、适用边界与几何意义</h3>
      <p>
        现在可以总结克拉默法则的适用边界。它是一把“专用工具”，不是万能钥匙：
      </p>
      <ul>
        <li>
          <strong>只适用于方程个数等于未知量个数。</strong>只有这时系数才能排成 <M>{String.raw`n`}</M>{' '}
          阶行列式，<M>{String.raw`D,D_j`}</M> 才有定义。方程个数与未知量个数不等的方程组，不能套用克拉默法则。
        </li>
        <li>
          <strong>只适用于 D ≠ 0。</strong>
          <M>{String.raw`D=0`}</M> 时公式失效：可能无解，也可能无穷多解；<M>{String.raw`n\times n`}</M>{' '}
          齐次组则一定有非零解。此时必须回原方程组讨论。
        </li>
        <li>
          <strong>D_j 也能提供信息。</strong>若 <M>{String.raw`D=0`}</M> 而某个 <M>{String.raw`D_j\ne0`}</M>，
          由 <M>{String.raw`Dx_j=D_j`}</M> 可立即判定无解；若 <M>{String.raw`D=0`}</M> 且所有{' '}
          <M>{String.raw`D_j=0`}</M>，不能仅凭此断定无穷多解，还要检查方程组是否相容。
        </li>
        <li>
          <strong>计算量随 n 增长很快。</strong>
          <M>{String.raw`n`}</M> 元方程组需要算 <M>{String.raw`n+1`}</M> 个 <M>{String.raw`n`}</M>{' '}
          阶行列式；<M>{String.raw`n`}</M> 较大或系数有结构时，先用性质、化三角或消元更省。
          考试中克拉默法则多用于 2–3 阶、参数讨论与理论证明；<M>{String.raw`n\ge4`}</M> 或{' '}
          <M>{String.raw`D=0`}</M> 的一般情形，用第四章的高斯消元法。
        </li>
        <li>
          <strong>几何意义（2×2，在两条方程都表示直线、即每行系数不全为 0 的前提下）。</strong>
          <M>{String.raw`D\ne0`}</M> ⇔ 两条直线相交于一点（此时每一行的系数都不全为 0，两直线确实有定义）；
          <M>{String.raw`D=0`}</M> ⇔ 两条直线平行（无解）或重合（无穷多解）。若某个方程退化为{' '}
          <M>{String.raw`0\cdot x+0\cdot y=b`}</M>，它不属于“两条直线”的几何图像，要回到方程本身判断。
        </li>
      </ul>
      <p>把三种情形画在一起，就是图 1.10：</p>
      <CramerGeometryFigure />
      <p>
        读图时请把行列式与几何对应起来：图（a）中 <M>{String.raw`D=-3\ne0`}</M>，两直线交于{' '}
        <M>{String.raw`(1,2)`}</M>，正好是 <M>{String.raw`x=D_1/D=1,\ y=D_2/D=2`}</M>；
        图（b）中 <M>{String.raw`D=0`}</M> 且 <M>{String.raw`D_1=-4\ne0`}</M>，两直线平行，无解；
        图（c）中 <M>{String.raw`D=0`}</M> 且 <M>{String.raw`D_1=D_2=0`}</M>，两直线重合，有无穷多解。
      </p>
      <Pitfall title="退化情形别漏掉">
        <p>
          图（c）的结论“<M>{String.raw`D=0`}</M> 且 <M>{String.raw`D_1=D_2=0`}</M> ⇒ 无穷多解”有一个前提：
          两个方程都确实是一条直线（每行系数不全为 0）。若方程组里出现 <M>{String.raw`0=1`}</M>{' '}
          这样的矛盾方程（例如 <M>{String.raw`0\cdot x+0\cdot y=1`}</M>），即使{' '}
          <M>{String.raw`D_1=D_2=0`}</M> 也可能无解（例如 <M>{String.raw`0=1`}</M> 与{' '}
          <M>{String.raw`0=0`}</M> 联立）；若出现 <M>{String.raw`0=0`}</M>，该方程是多余的，
          解集由另一个方程决定（通常有无穷多解；若两个方程都退化为 <M>{String.raw`0=0`}</M>，则任意{' '}
          <M>{String.raw`(x,y)`}</M> 都是解）。所以最稳妥的判定永远是：
          <strong>回到方程本身</strong>，看有没有矛盾、有没有自由变量。
        </p>
      </Pitfall>

      <ExamNote title="什么时候不该用克拉默法则？">
        <p>
          <strong>先看方程个数与未知量个数。</strong>不相等 → 不用 Cramer，直接等第四章的消元法。
        </p>
        <p>
          <strong>只看“解的情况”时，不必把每个解算出来。</strong>算 <M>{String.raw`D`}</M>{' '}
          并因式分解，就能回答“何时有唯一解”；<M>{String.raw`D=0`}</M> 的分支再代回原方程。
        </p>
        <p>
          <strong>n ≥ 4 或系数有规律时，先想性质与判定。</strong>化三角、按行（列）展开、用行和相等或递推，
          通常比算 <M>{String.raw`n+1`}</M> 个大行列式更快、更不容易错。
        </p>
        <p>
          <strong>反向用法（证明题）要熟练。</strong>
          <M>{String.raw`n\times n`}</M> 齐次组有非零解 ⇒ <M>{String.raw`D=0`}</M>；<M>{String.raw`D\ne0`}</M> ⇒
          只有零解。例如“每行元素之和为 0 ⇒ <M>{String.raw`D=0`}</M>”就可以用非零解{' '}
          <M>{String.raw`(1,1,\cdots,1)^T`}</M> 来证（见 §1.6 例 1.35）。
        </p>
      </ExamNote>

      <Connection label="知识连接">
        <p>
          克拉默法则只是第一章的“出口”，不是终点。第二章会引入矩阵与逆矩阵，届时“系数行列式{' '}
          <M>{String.raw`D\ne0`}</M>”将等价于“系数矩阵可逆”，Cramer 公式会写成{' '}
          <M>{String.raw`x=A^{-1}b`}</M>；第四章的高斯消元法会处理方程个数不等、<M>{String.raw`D=0`}</M>、
          无穷多解等一般情形，克拉默法则成为其中的特例；第三章则会从向量线性相关的角度解释“<M>{String.raw`D=0`}</M>{' '}
          时齐次组有非零解”。现在把条件与公式用准，后面会轻松很多。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            <strong>克拉默法则：</strong>n 个方程 n 个未知量、<M>{String.raw`D\ne0`}</M> ⇒ 唯一解{' '}
            <M>{String.raw`x_j=D_j/D`}</M>；<M>{String.raw`D_j`}</M> 是第 j 列换成常数项列。两个条件缺一不可。
          </>,
          <>
            <strong>D = 0 时公式失效：</strong>可能无解、也可能无穷多解；<M>{String.raw`D=0`}</M>{' '}
            且某个 <M>{String.raw`D_j\ne0`}</M> ⇒ 无解；所有 <M>{String.raw`D_j=0`}</M>{' '}
            也不能直接下结论，要回到方程组。
          </>,
          <>
            <strong>n × n 齐次组：</strong>总有零解；<M>{String.raw`D\ne0`}</M> ⇔ 只有零解；{' '}
            <M>{String.raw`D=0`}</M> ⇔ 有非零解。方程个数与未知量个数不等时，不能套用这条推论。
          </>,
          <>
            <strong>参数题：</strong>先算 <M>{String.raw`D`}</M> 并因式分解，再对 <M>{String.raw`D=0`}</M>{' '}
            的每个根代回原方程组；Cramer 适合唯一解、参数讨论与理论证明，n 大或 D = 0 时用消元与性质。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验"
        title="克拉默法则：条件、计算与参数讨论"
        intro={
          <p>
            5 道题分别检查：定理条件、D = 0 的辨析、3 阶 Cramer 计算、齐次组含参数、2×2 参数分类。
            先独立完成，再对照解析。
          </p>
        }
        questions={questions}
      />

      <p>
        下一节 §1.6 会把整章内容压缩成一张方法地图，并用 6 道考场风格的例题示范完整书写。
        如果你对 <M>{String.raw`D=0`}</M> 的讨论还不踏实，先回看例 1.28、例 1.29，再继续。
      </p>
    </>
  );
}
