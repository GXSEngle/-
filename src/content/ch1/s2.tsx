import { IndexFormsFigure } from '@/components/figures/ch1-s2-index';
import { SarrusFigure } from '@/components/figures/ch1-s2-sarrus';
import { TermSelectionFigure } from '@/components/figures/ch1-s2-term';
import { Det2Lab } from '@/components/interactive/Det2Lab';
import { Det3Lab } from '@/components/interactive/Det3Lab';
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

const questions: Question[] = [
  {
    id: 's2-q1',
    type: 'single',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(2,1)^{T}`}</M>，<M>{String.raw`\alpha_2=(-1,3)^{T}`}</M>。以{' '}
        <M>{String.raw`\alpha_1,\alpha_2`}</M> 为邻边的平行四边形的面积，以及从{' '}
        <M>{String.raw`\alpha_1`}</M> 到 <M>{String.raw`\alpha_2`}</M> 的方向分别是：
      </>
    ),
    options: [
      <>
        面积为 7，从 <M>{String.raw`\alpha_1`}</M> 到 <M>{String.raw`\alpha_2`}</M>{' '}
        为逆时针方向
      </>,
      <>
        面积为 7，从 <M>{String.raw`\alpha_1`}</M> 到 <M>{String.raw`\alpha_2`}</M>{' '}
        为顺时针方向
      </>,
      <>
        面积为 5，从 <M>{String.raw`\alpha_1`}</M> 到 <M>{String.raw`\alpha_2`}</M>{' '}
        为逆时针方向
      </>,
      <>
        面积为 5，从 <M>{String.raw`\alpha_1`}</M> 到 <M>{String.raw`\alpha_2`}</M>{' '}
        为顺时针方向
      </>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          以 <M>{String.raw`\alpha_1,\alpha_2`}</M> 为两列的行列式为{' '}
          <M>{String.raw`\begin{vmatrix}2&-1\\1&3\end{vmatrix}=2\cdot 3-(-1)\cdot 1=7`}</M>。
          绝对值 7 就是面积；行列式为正，方向没有翻转，从{' '}
          <M>{String.raw`\alpha_1`}</M> 到 <M>{String.raw`\alpha_2`}</M>{' '}
          为逆时针方向（转角小于 180°）。
        </p>
      </>
    ),
    pitfall: (
      <>
        把两列的顺序写反会得到 <M>{String.raw`-7`}</M>：面积仍是 7，但有向面积反号，方向判断相反。用列向量构造行列式时，顺序不能随意交换。
      </>
    ),
  },
  {
    id: 's2-q2',
    type: 'numeric',
    layer: 'L2',
    tag: '高频',
    prompt: (
      <>
        计算三阶行列式{' '}
        <M>{String.raw`\begin{vmatrix}1&2&0\\3&-1&2\\0&1&4\end{vmatrix}=`}</M> ______。
      </>
    ),
    answer: -30,
    answerText: <M>{String.raw`-30`}</M>,
    explanation: (
      <>
        <p>按对角线法则，先算正项（向右下）的和：</p>
        <ul>
          <li>
            <M>{String.raw`a_{11}a_{22}a_{33}=1\cdot(-1)\cdot 4=-4`}</M>
            ；
          </li>
          <li>
            <M>{String.raw`a_{12}a_{23}a_{31}=2\cdot 2\cdot 0=0`}</M>；
          </li>
          <li>
            <M>{String.raw`a_{13}a_{21}a_{32}=0\cdot 3\cdot 1=0`}</M>。
          </li>
        </ul>
        <p>正项和为 −4。再算负项（向右上）的和：</p>
        <ul>
          <li>
            <M>{String.raw`a_{13}a_{22}a_{31}=0\cdot(-1)\cdot 0=0`}</M>；
          </li>
          <li>
            <M>{String.raw`a_{12}a_{21}a_{33}=2\cdot 3\cdot 4=24`}</M>；
          </li>
          <li>
            <M>{String.raw`a_{11}a_{23}a_{32}=1\cdot 2\cdot 1=2`}</M>。
          </li>
        </ul>
        <p>
          负项和为 26。所以 <M>{String.raw`D=-4-26=-30`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        负项中的元素也可能带负号，例如 <M>{String.raw`a_{11}a_{22}a_{33}=-4`}</M>；把「公式里的负号」和「元素本身的负号」分开处理，先各自求和再相减。
      </>
    ),
  },
  {
    id: 's2-q3',
    type: 'expression',
    layer: 'L3',
    tag: '期中风格',
    prompt: (
      <>
        设 n 为正整数。n 阶行列式的主对角线上元素全为 2，主对角线上方元素全为 1，主对角线下方元素全为
        0，其余位置没有其他非零元素。它的值用 n 表示为 ______。
      </>
    ),
    expected: '2^n',
    answerText: <M>{String.raw`2^n`}</M>,
    explanation: (
      <>
        <p>
          这是一个上三角行列式。由 n 阶行列式的定义，每一项对应一个列指标排列{' '}
          <M>{String.raw`p_1p_2\cdots p_n`}</M>。若某项非零，则每个因子都非零，于是{' '}
          <M>{String.raw`p_i\ge i`}</M> 对每个 i 成立。
        </p>
        <p>
          又因为 <M>{String.raw`p_1,\ldots,p_n`}</M> 是 <M>{String.raw`1,\ldots,n`}</M>{' '}
          的排列，<M>{String.raw`\sum p_i=\sum i`}</M>；每个 <M>{String.raw`p_i\ge i`}</M>{' '}
          且总和相等，只能所有 <M>{String.raw`p_i=i`}</M>。所以只有主对角线这一项{' '}
          <M>{String.raw`a_{11}a_{22}\cdots a_{nn}`}</M> 非零，其余项都含 0。于是{' '}
          <M>{String.raw`D=2\cdot 2\cdots 2=2^n`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        上三角行列式等于主对角线元素之积，不是所有元素之积，也不是把上方元素加起来；此外要写清「其他项都含 0」。
      </>
    ),
  },
  {
    id: 's2-q4',
    type: 'multiple',
    layer: 'L2',
    tag: '高频',
    prompt: <>关于 n 阶行列式及其特殊形式，下列说法正确的有（多选）：</>,
    options: [
      <>
        n 阶行列式共有 <M>{String.raw`n!`}</M> 项；每一项是取自不同行、不同列的 n
        个元素的乘积，并带有由列指标排列决定的符号。
      </>,
      <>上（下）三角行列式与对角行列式的值都等于主对角线上元素的乘积。</>,
      <>4 阶反对角线行列式（只有反对角线上元素可能非零）的值等于反对角线上元素之积的相反数。</>,
      <>3 阶反对角线行列式（只有反对角线上元素可能非零）的值等于反对角线上元素之积的相反数。</>,
    ],
    correct: [0, 1, 3],
    explanation: (
      <>
        <p>
          A 是定义；B 是三角行列式的结论。反对角线行列式等于{' '}
          <M>{String.raw`(-1)^{n(n-1)/2}`}</M> 乘反对角线上元素之积。
        </p>
        <p>
          n=4 时 <M>{String.raw`(-1)^{4\cdot 3/2}=(-1)^6=1`}</M>，所以 4
          阶时为元素之积本身，C 错；n=3 时 <M>{String.raw`(-1)^{3\cdot 2/2}=(-1)^3=-1`}</M>，D 对。
        </p>
      </>
    ),
    pitfall: (
      <>
        把反对角线行列式直接当作「元素之积」或「元素之积的相反数」。符号随 n
        变化：n=2、3 为负，n=4、5 为正，要按 <M>{String.raw`(-1)^{n(n-1)/2}`}</M> 计算。
      </>
    ),
  },
  {
    id: 's2-q5',
    type: 'single',
    layer: 'L3',
    tag: '期中风格',
    prompt: (
      <>
        在 4 阶行列式 <M>{String.raw`D=|a_{ij}|`}</M> 的展开式中，下列各项里，是 D
        的项且符号为负的是（ ）：
      </>
    ),
    options: [
      <M>{String.raw`a_{13}a_{21}a_{34}a_{42}`}</M>,
      <M>{String.raw`a_{14}a_{22}a_{31}a_{43}`}</M>,
      <M>{String.raw`a_{12}a_{23}a_{32}a_{41}`}</M>,
      <M>{String.raw`a_{11}a_{23}a_{34}a_{42}`}</M>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>先看行、列指标是否各为 1,2,3,4 的排列，再算符号：</p>
        <ul>
          <li>
            A：行指标 1,2,3,4；列指标 3,1,4,2，是排列。
            <M>{String.raw`\tau(3142)=2+0+1=3`}</M>，符号{' '}
            <M>{String.raw`(-1)^3=-1`}</M>，是负项。
          </li>
          <li>
            B：列指标 4,2,1,3，<M>{String.raw`\tau(4213)=3+1+0=4`}</M>，正项。
          </li>
          <li>
            C：列指标 2,3,2,1 中 2 重复、4 缺失，不是 D 的项。
          </li>
          <li>
            D：列指标 1,3,4,2，<M>{String.raw`\tau(1342)=0+1+1=2`}</M>，正项。
          </li>
        </ul>
        <p>故选 A。</p>
      </>
    ),
    pitfall: (
      <>
        看到行指标恰好是 1,2,3,4 就直接数逆序，却漏查列指标是否也各出现一次；C
        就是典型的「行指标齐全、列指标重复」的干扰项。
      </>
    ),
  },
];

export function Section2() {
  return (
    <>
      <BigQuestion>
        二阶行列式是 ad−bc，三阶行列式是六项相加减。为什么二阶是 2 项、三阶是 6 项？到了四阶、n
        阶，项数与每一项的符号又该由什么规则决定？
      </BigQuestion>

      <p className="lead">
        上一节我们花了很大力气研究排列与逆序数，目的只有一个：给「从不同行不同列各取一个元素相乘」的每一种取法，确定一个符号。现在，是把它用到行列式上的时候了。
      </p>
      <p>
        这一节按「二阶 → 三阶 → n 阶 → 其他形式」的顺序展开：先从一个二元一次方程组的消元过程里把二阶行列式「挖」出来，看看它为什么自然出现；再把它推广到三阶和
        n 阶，用排列的语言写出统一公式；最后说明定义还可以换几种等价写法，并练习判断某一项的符号。
      </p>
      <p>
        需要提醒的是：本节严格只用定义，不借助下一节的性质，也不提前使用 §1.4
        的展开定理。先把「每一项从哪里来、符号怎么定」看清楚。
      </p>

      <h3>一、二元线性方程组与二阶行列式</h3>
      <p>考虑二元一次方程组</p>
      <Eq>{String.raw`\begin{cases} a_{11}x_1+a_{12}x_2=b_1,\\ a_{21}x_1+a_{22}x_2=b_2, \end{cases}`}</Eq>
      <p>
        其中 <M>{String.raw`a_{ij},b_i`}</M> 是已知数，<M>{String.raw`x_1,x_2`}</M>{' '}
        是未知量。用加减消元法：为了不假设 <M>{String.raw`a_{11}\ne 0`}</M>，不先除，而是直接乘。
      </p>
      <ul>
        <li>
          第一个方程乘 <M>{String.raw`a_{22}`}</M> 减去第二个方程乘{' '}
          <M>{String.raw`a_{12}`}</M>，消去{' '}
          <M>{String.raw`x_2`}</M>，得{' '}
          <M>{String.raw`(a_{11}a_{22}-a_{12}a_{21})x_1=b_1a_{22}-a_{12}b_2`}</M>；
        </li>
        <li>
          第一个方程乘 <M>{String.raw`a_{21}`}</M> 减去第二个方程乘{' '}
          <M>{String.raw`a_{11}`}</M>，消去{' '}
          <M>{String.raw`x_1`}</M>，得{' '}
          <M>{String.raw`(a_{11}a_{22}-a_{12}a_{21})x_2=a_{11}b_2-b_1a_{21}`}</M>。
        </li>
      </ul>
      <p>
        记 <M>{String.raw`D=a_{11}a_{22}-a_{12}a_{21}`}</M>。如果 <M>{String.raw`D\ne 0`}</M>
        ，就有唯一解
      </p>
      <Eq>{String.raw`x_1=\frac{b_1a_{22}-a_{12}b_2}{D},\qquad x_2=\frac{a_{11}b_2-b_1a_{21}}{D}.`}</Eq>
      <p>
        如果 <M>{String.raw`D=0`}</M>，消元后的两个方程左边都是 0，右边分别是{' '}
        <M>{String.raw`b_1a_{22}-a_{12}b_2`}</M> 与{' '}
        <M>{String.raw`a_{11}b_2-b_1a_{21}`}</M>；方程组可能无解，也可能有无穷多解，需要另行讨论（§1.5
        会系统处理）。
      </p>
      <p>
        注意分子也是同样的结构：<M>{String.raw`b_1a_{22}-a_{12}b_2`}</M> 与{' '}
        <M>{String.raw`a_{11}b_2-b_1a_{21}`}</M> 都是「左上乘右下减去右上乘左下」。为了把这三个数紧凑地写出来，我们引入一个记号。
      </p>

      <Definition label="定义 1.2.1" title="二阶行列式">
        <p>
          由四个数排成 2 行 2 列的数表，表达式 <M>{String.raw`a_{11}a_{22}-a_{12}a_{21}`}</M>{' '}
          称为这个数表的<strong>二阶行列式</strong>，记作
        </p>
        <Eq>{String.raw`\begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}=a_{11}a_{22}-a_{12}a_{21}.`}</Eq>
        <p>
          其中 <M>{String.raw`a_{ij}`}</M> 表示第 <M>{String.raw`i`}</M> 行第{' '}
          <M>{String.raw`j`}</M> 列的元素。<M>{String.raw`a_{11},a_{22}`}</M>{' '}
          所在的对角线称为<strong>主对角线</strong>，<M>{String.raw`a_{12},a_{21}`}</M>{' '}
          所在的对角线称为<strong>副对角线</strong>（在 n 阶情形也常称为<strong>反对角线</strong>）。计算口诀是：<strong>主对角线元素之积减去副对角线元素之积</strong>。
        </p>
        <p>
          二阶行列式是一个数，不是一张表；两条竖线也不是绝对值符号。
        </p>
      </Definition>

      <Pitfall title="竖线不是绝对值">
        <p>
          <M>{String.raw`\begin{vmatrix}1&2\\3&4\end{vmatrix}=1\cdot 4-2\cdot 3=-2`}</M>
          ，结果是负数完全正常；不要写成 <M>{String.raw`1\cdot 4+2\cdot 3=10`}</M>，也不要取绝对值。只有当题目问「面积」时，才取{' '}
          <M>{String.raw`|D|`}</M>。
        </p>
      </Pitfall>

      <p>
        用行列式的记号，原方程组的系数行列式就是 <M>{String.raw`D`}</M>。令
      </p>
      <Eq>{String.raw`D_1=\begin{vmatrix} b_1 & a_{12} \\ b_2 & a_{22} \end{vmatrix},\qquad D_2=\begin{vmatrix} a_{11} & b_1 \\ a_{21} & b_2 \end{vmatrix},`}</Eq>
      <p>
        则 <M>{String.raw`D\ne 0`}</M> 时 <M>{String.raw`x_1=D_1/D`}</M>，
        <M>{String.raw`x_2=D_2/D`}</M>。这里只是把消元结果改写；一般 n 元情形的克拉默法则在 §1.5
        正式给出。现在请记住：二阶行列式不是凭空规定的，它就是加减消元时自然出现的那个数。
      </p>
      <p>
        可以看到，<M>{String.raw`D_1`}</M> 是把 <M>{String.raw`D`}</M> 的第一列换成常数项列{' '}
        <M>{String.raw`(b_1,b_2)^{T}`}</M>，<M>{String.raw`D_2`}</M> 是把第二列换成常数项列。
      </p>

      <p>现在换一个角度理解这个数。把二阶行列式的两列分别看成从原点出发的平面向量：</p>
      <Eq>{String.raw`\alpha_1=\begin{pmatrix} a_{11} \\ a_{21} \end{pmatrix},\qquad \alpha_2=\begin{pmatrix} a_{12} \\ a_{22} \end{pmatrix}.`}</Eq>
      <p>
        约定用<strong>列向量</strong>：第一列 <M>{String.raw`(a_{11},a_{21})^{T}`}</M> 是{' '}
        <M>{String.raw`\alpha_1`}</M>，第二列 <M>{String.raw`(a_{12},a_{22})^{T}`}</M> 是{' '}
        <M>{String.raw`\alpha_2`}</M>。以 <M>{String.raw`\alpha_1,\alpha_2`}</M>{' '}
        为邻边的平行四边形的面积等于 <M>{String.raw`|D|`}</M>，而 <M>{String.raw`D`}</M>{' '}
        的符号记录方向：
      </p>
      <ul>
        <li>
          <M>{String.raw`D>0`}</M>：从 <M>{String.raw`\alpha_1`}</M> 逆时针转到{' '}
          <M>{String.raw`\alpha_2`}</M> 的角小于 180°，方向没有翻转；
        </li>
        <li>
          <M>{String.raw`D<0`}</M>：从 <M>{String.raw`\alpha_1`}</M> 顺时针转到{' '}
          <M>{String.raw`\alpha_2`}</M> 的角小于 180°，方向翻转；
        </li>
        <li>
          <M>{String.raw`D=0`}</M>：两列共线（成比例），平行四边形压扁成一条线段，面积为 0。
        </li>
      </ul>
      <p>
        例如 <M>{String.raw`\begin{vmatrix}2&1\\1&2\end{vmatrix}=2\cdot 2-1\cdot 1=3`}</M>
        ：以 <M>{String.raw`(2,1)^{T}`}</M> 和 <M>{String.raw`(1,2)^{T}`}</M>{' '}
        为邻边的平行四边形面积是 3，且从第一列到第二列是逆时针方向。
      </p>
      <p>
        这个结论也可以从「把单位正方形拉成平行四边形」来看：行列式的绝对值就是面积的伸缩倍数，符号表示是否翻转。到了第二章，我们会把这种「把向量送到向量」的规则叫作线性变换，把系数排成的数表叫作矩阵；现在只需要把「二阶行列式
        = 有向面积」这幅图记牢。
      </p>
      <p>
        注意这里用的是两列。如果误把两行当作向量，虽然面积的数值相同，但两个向量的顺序与方向解释都要重新核对；做题时先确认题目说的是列向量还是行向量。
      </p>

      <p>
        在实验 1.2 里，你可以修改四个元素（支持负数与分数），观察平行四边形、面积、行列式的值与符号怎样一起变化。先试一试：固定第一列，改第二列，什么时候行列式变成 0？再让行列式变负，图形发生了什么？
      </p>
      <Det2Lab />

      <Example
        label="例 1.5"
        title="二阶行列式的计算与几何意义"
        tag="基础"
        problem={
          <>
            计算下列二阶行列式，并说明对应平行四边形的面积与方向：
            <ol className="steps">
              <li>
                <M>{String.raw`\begin{vmatrix}3&1\\2&4\end{vmatrix}`}</M>；
              </li>
              <li>
                <M>{String.raw`\begin{vmatrix}2&5\\1&-3\end{vmatrix}`}</M>。
              </li>
            </ol>
          </>
        }
        idea={
          <>
            先认准主对角线 <M>{String.raw`a_{11}a_{22}`}</M> 与副对角线{' '}
            <M>{String.raw`a_{12}a_{21}`}</M>，再相减；几何解释中面积取绝对值，方向看符号。
          </>
        }
        solution={
          <>
            <p>
              (1) <M>{String.raw`D_1=3\cdot 4-1\cdot 2=12-2=10`}</M>。两列为{' '}
              <M>{String.raw`(3,2)^{T}`}</M> 与 <M>{String.raw`(1,4)^{T}`}</M>；面积{' '}
              <M>{String.raw`|D_1|=10`}</M>，<M>{String.raw`D_1>0`}</M>
              ，从第一列到第二列为逆时针方向。
            </p>
            <p>
              (2) <M>{String.raw`D_2=2\cdot(-3)-5\cdot 1=-6-5=-11`}</M>。两列为{' '}
              <M>{String.raw`(2,1)^{T}`}</M> 与 <M>{String.raw`(5,-3)^{T}`}</M>；面积{' '}
              <M>{String.raw`|D_2|=11`}</M>，<M>{String.raw`D_2<0`}</M>，方向翻转。
            </p>
          </>
        }
        keyPoint={
          <>
            主对角线乘积减副对角线乘积；面积 <M>{String.raw`=|D|`}</M>，方向由{' '}
            <M>{String.raw`D`}</M> 的符号决定。
          </>
        }
        pitfall={
          <>
            第 (2) 小题中 <M>{String.raw`ad=2\cdot(-3)=-6`}</M>，<M>{String.raw`bc=5\cdot 1=5`}</M>，
            所以 <M>{String.raw`D=ad-bc=-6-5=-11`}</M>；容易把 <M>{String.raw`-6-5`}</M> 算成{' '}
            <M>{String.raw`-1`}</M>（把减 5 写成了加 5），或漏乘 <M>{String.raw`b=5`}</M>。
            写的时候给每个乘积加括号，先算乘积再相减。
          </>
        }
        method={<>计算前先标出两条对角线；含负号时把负号写进括号；最后再取绝对值判断面积、看符号判断方向。</>}
      />

      <Example
        label="例 1.6"
        title="用二阶行列式解二元一次方程组"
        tag="应用"
        problem={
          <>
            用二阶行列式解方程组{' '}
            <M>{String.raw`\begin{cases}2x_1+3x_2=8,\\ x_1-2x_2=-3.\end{cases}`}</M>
          </>
        }
        idea={
          <>
            先算系数行列式 <M>{String.raw`D`}</M> 并判断它是否为零；<M>{String.raw`D\ne 0`}</M>{' '}
            时再构造 <M>{String.raw`D_1,D_2`}</M>，最后回代检验。
          </>
        }
        solution={
          <>
            <p>系数行列式</p>
            <Eq>{String.raw`D=\begin{vmatrix}2&3\\1&-2\end{vmatrix}=2\cdot(-2)-3\cdot 1=-4-3=-7\ne 0,`}</Eq>
            <p>所以方程组有唯一解。</p>
            <p>
              把第一列换成常数项列 <M>{String.raw`(8,-3)^{T}`}</M>：
            </p>
            <Eq>{String.raw`D_1=\begin{vmatrix}8&3\\-3&-2\end{vmatrix}=8\cdot(-2)-3\cdot(-3)=-16+9=-7.`}</Eq>
            <p>把第二列换成常数项列：</p>
            <Eq>{String.raw`D_2=\begin{vmatrix}2&8\\1&-3\end{vmatrix}=2\cdot(-3)-8\cdot 1=-6-8=-14.`}</Eq>
            <p>因此</p>
            <Eq>{String.raw`x_1=\frac{D_1}{D}=\frac{-7}{-7}=1,\qquad x_2=\frac{D_2}{D}=\frac{-14}{-7}=2.`}</Eq>
            <p>
              回代：<M>{String.raw`2\cdot 1+3\cdot 2=8`}</M>，<M>{String.raw`1-2\cdot 2=-3`}</M>，都成立。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`D_1`}</M> 是把 <M>{String.raw`D`}</M> 的第一列换成常数项，
            <M>{String.raw`D_2`}</M> 是把第二列换成常数项；常数项要按原来的上下顺序摆放。
          </>
        }
        pitfall={
          <>
            不要替换错列；也不要在 <M>{String.raw`D=0`}</M> 时直接写{' '}
            <M>{String.raw`x_1=D_1/D`}</M>。<M>{String.raw`D=0`}</M>{' '}
            时可能无解或有无穷多解，需要另行讨论。
          </>
        }
        method={<>算 D → 判断 D≠0 → 替换列得 D1、D2 → 相除 → 回代。</>}
      />

      <Example
        label="例 1.7"
        title="行列式为零与两列共线"
        tag="理解"
        problem={
          <>
            已知 <M>{String.raw`\begin{vmatrix}a&2\\3&a+1\end{vmatrix}=0`}</M>，求{' '}
            <M>{String.raw`a`}</M> 的值，并说明此时两列向量的几何关系。
          </>
        }
        idea={
          <>
            行列式为零 ⇔ 两列向量共线 ⇔ 面积为零。先把行列式展开成关于{' '}
            <M>{String.raw`a`}</M> 的方程。
          </>
        }
        solution={
          <>
            <p>由主对角线乘积减副对角线乘积：</p>
            <Eq>{String.raw`D=a(a+1)-2\cdot 3=a^2+a-6=(a-2)(a+3).`}</Eq>
            <p>
              令 <M>{String.raw`D=0`}</M>，得 <M>{String.raw`a=2`}</M> 或{' '}
              <M>{String.raw`a=-3`}</M>。
            </p>
            <p>
              当 <M>{String.raw`a=2`}</M> 时，两列为 <M>{String.raw`(2,3)^{T}`}</M> 与{' '}
              <M>{String.raw`(2,3)^{T}`}</M>，相同，共线；当 <M>{String.raw`a=-3`}</M>{' '}
              时，两列为 <M>{String.raw`(-3,3)^{T}`}</M> 与 <M>{String.raw`(2,-2)^{T}`}</M>，满足{' '}
              <M>{String.raw`\alpha_2=-\frac{2}{3}\alpha_1`}</M>
              （方向相反），也共线，面积为 0。
            </p>
            <p>
              所以 <M>{String.raw`a=2`}</M> 或 <M>{String.raw`a=-3`}</M>{' '}
              时，两列共线，平行四边形退化为线段。
            </p>
          </>
        }
        keyPoint={
          <>
            二阶行列式为 0 ⇔ 两列成比例（共线）⇔ 面积 0；解出参数后要回到几何解释确认。
          </>
        }
        pitfall={
          <>
            因式分解后只取一个根：<M>{String.raw`a=-3`}</M>{' '}
            时两列方向相反，但方向相反仍然共线，不能舍去。
          </>
        }
        method={<>把行列式写成方程 → 展开 → 因式分解 → 求全部根 → 用共线/面积解释。</>}
      />

      <ExamNote title="二阶行列式：计算、几何与解方程">
        <p>
          <strong>看到什么信号 → 用什么方法。</strong>给出 2×2 行列式，直接「主对角线乘积减副对角线乘积」；给出两向量、平行四边形面积、共线或方向，先用两列构造行列式；给出二元一次方程组且系数行列式不为零，用{' '}
          <M>{String.raw`D,D_1,D_2`}</M>。
        </p>
        <p>
          <strong>步骤分在哪里。</strong>面积题先写 <M>{String.raw`D=\cdots`}</M>，再写面积{' '}
          <M>{String.raw`=|D|`}</M>；方向题要说明 <M>{String.raw`D`}</M>{' '}
          的符号以及对应的逆时针/顺时针；方程组题要写出 <M>{String.raw`D\ne 0`}</M> 和回代检验。
        </p>
        <p>
          <strong>三个高频错误。</strong>把「面积等于 <M>{String.raw`D`}</M>」漏掉绝对值；把行向量当列向量；在{' '}
          <M>{String.raw`D=0`}</M> 时仍然用除法写 <M>{String.raw`x_1=D_1/D`}</M>。
        </p>
      </ExamNote>

      <h3>二、三阶行列式</h3>
      <p>
        二元一次方程组的消元给出了二阶行列式。对三元一次方程组做类似的加减消元，整理后会出现一个由 9
        个系数决定的数；把它写成更紧凑的形式，就是三阶行列式。这里不重复冗长的消元过程，直接给出定义，并说明它与二阶的「对角线」规则如何衔接。
      </p>

      <Definition label="定义 1.2.2" title="三阶行列式">
        <p>由 9 个数排成 3 行 3 列的数表，其<strong>三阶行列式</strong>定义为</p>
        <Eq>{String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}
        = a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}
        -a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}.`}</Eq>
        <p>
          右边共有 6 项，每项是 3 个元素的乘积；其中 3 项带正号，3 项带负号。
        </p>
      </Definition>

      <p>
        这个公式可以这样记：在 3×3 数表的右边补写前两列，然后画三条向右下的斜线，每条线经过的三个数相乘，前面取正号：
        <M>{String.raw`a_{11}a_{22}a_{33}`}</M>、<M>{String.raw`a_{12}a_{23}a_{31}`}</M>、
        <M>{String.raw`a_{13}a_{21}a_{32}`}</M>（见图 1.3）；再画三条向右上的斜线，每条线经过的三个数相乘，前面取负号：
        <M>{String.raw`a_{13}a_{22}a_{31}`}</M>、<M>{String.raw`a_{12}a_{21}a_{33}`}</M>、
        <M>{String.raw`a_{11}a_{23}a_{32}`}</M>。这就是三阶行列式的<strong>对角线法则</strong>（Sarrus 法则）。
      </p>

      <Figure
        label="图 1.3"
        caption={
          <>
            把前两列抄到右边后，向右下的三条实线依次读出{' '}
            <M>{String.raw`a_{11}a_{22}a_{33}`}</M>、<M>{String.raw`a_{12}a_{23}a_{31}`}</M>、
            <M>{String.raw`a_{13}a_{21}a_{32}`}</M>（取正）；向右上的三条虚线对应负项{' '}
            <M>{String.raw`a_{13}a_{22}a_{31}`}</M>、<M>{String.raw`a_{12}a_{21}a_{33}`}</M>、
            <M>{String.raw`a_{11}a_{23}a_{32}`}</M>（取负）。六条线恰好对应 1,2,3 的全部 6 个排列。
          </>
        }
      >
        <SarrusFigure />
      </Figure>

      <p>
        与 §1.1 的观察对照：这 6 项的列指标排列恰好是 1,2,3 的 6 个全排列。正项对应 123、231、312（逆序数 0、2、2，都是偶数），负项对应
        321、213、132（逆序数 3、1、1，都是奇数）。三阶的符号规则与「排列的奇偶性」完全一致；下一小节会把它推广到 n 阶。
      </p>

      <Pitfall title="对角线法则只适用于二阶、三阶">
        <p>
          四阶行列式一共有 <M>{String.raw`4!=24`}</M> 项，而照搬「补列、画斜线」只能写出 8
          项，既会漏项，也无法覆盖全部取法；五阶有 <M>{String.raw`5!=120`}</M>{' '}
          项，更不可能靠画线完成。四阶及以上必须使用下一小节的 n 阶定义，或者等学过 §1.3 的性质、§1.4
          的展开之后再计算。做题时看到四阶行列式，第一反应应该是「化三角、拆分或展开」，而不是画对角线。
        </p>
      </Pitfall>

      <Insight title="从面积到体积，再到定义">
        <p>
          三阶行列式也有几何意义：它的绝对值是以三列为棱的平行六面体的体积，符号表示三列构成的有向性。二维面积还可以画出来，三维体积已经不容易在纸上画准；到了四维、n
          维，更不可能靠画图定符号。所以从四阶起，我们不再寻找「对角线」，而是回到定义：先规定每一项怎么取、符号怎么定，再把所有项加起来。
        </p>
      </Insight>

      <p>
        在实验 1.3 里，九个元素都可以编辑，六项展开式会逐项列出；你还可以用「逐步演算」观察每一正项、负项对应的三个元素在数表中的位置，以及累计和怎样一步步得到行列式。建议先自己算一遍例
        1.8，再用实验核对每一项。
      </p>
      <Det3Lab />

      <Example
        label="例 1.8"
        title="按对角线法则计算三阶行列式"
        tag="基础"
        problem={
          <>
            计算三阶行列式{' '}
            <M>{String.raw`D=\begin{vmatrix}1&-2&0\\3&1&2\\-1&4&1\end{vmatrix}`}</M>。
          </>
        }
        idea={
          <>
            按对角线法则把六项写全，分成「主方向三项」与「副方向三项」两组，再相减；含 0
            的项也要列出来，避免漏项。
          </>
        }
        solution={
          <>
            <p>正项（向右下）有三项：</p>
            <ul>
              <li>
                <M>{String.raw`a_{11}a_{22}a_{33}=1\cdot 1\cdot 1=1`}</M>；
              </li>
              <li>
                <M>{String.raw`a_{12}a_{23}a_{31}=(-2)\cdot 2\cdot(-1)=4`}</M>；
              </li>
              <li>
                <M>{String.raw`a_{13}a_{21}a_{32}=0\cdot 3\cdot 4=0`}</M>。
              </li>
            </ul>
            <p>
              正项和为 <M>{String.raw`1+4+0=5`}</M>。
            </p>
            <p>负项（向右上）有三项：</p>
            <ul>
              <li>
                <M>{String.raw`a_{13}a_{22}a_{31}=0\cdot 1\cdot(-1)=0`}</M>；
              </li>
              <li>
                <M>{String.raw`a_{12}a_{21}a_{33}=(-2)\cdot 3\cdot 1=-6`}</M>；
              </li>
              <li>
                <M>{String.raw`a_{11}a_{23}a_{32}=1\cdot 2\cdot 4=8`}</M>。
              </li>
            </ul>
            <p>
              负项和为 <M>{String.raw`0+(-6)+8=2`}</M>。所以{' '}
              <M>{String.raw`D=5-2=3`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            六项一个不少；先分别算正项和、负项和，再用正项和减负项和。负项中的元素本身可能带负号，要保留。
          </>
        }
        pitfall={
          <>
            负项中的元素本身可能带负号：
            <M>{String.raw`a_{12}a_{21}a_{33}=(-2)\cdot 3\cdot 1=-6`}</M>
            ，所以负项和是 <M>{String.raw`0+(-6)+8=2`}</M>，不是{' '}
            <M>{String.raw`0+6+8=14`}</M>。分清「公式的负号」与「元素的负号」。
          </>
        }
        method={<>写全六项 → 正项、负项分别求和 → 正项和减负项和；用含 0 的项检查是否漏项。</>}
      />

      <Example
        label="例 1.9"
        title="含参数的三阶行列式与方程"
        tag="理解"
        problem={
          <>
            设 <M>{String.raw`D=\begin{vmatrix}a&2&2\\2&a&2\\2&2&a\end{vmatrix}`}</M>
            。求 <M>{String.raw`D`}</M> 的表达式，并求使 <M>{String.raw`D=0`}</M> 的{' '}
            <M>{String.raw`a`}</M> 的值。
          </>
        }
        idea={
          <>
            把 <M>{String.raw`a`}</M>{' '}
            当作数，直接用对角线法则展开成关于 <M>{String.raw`a`}</M>{' '}
            的三次多项式，再因式分解；求根后代回检验。
          </>
        }
        solution={
          <>
            <p>
              正项：<M>{String.raw`a\cdot a\cdot a=a^3`}</M>，
              <M>{String.raw`2\cdot 2\cdot 2=8`}</M>，<M>{String.raw`2\cdot 2\cdot 2=8`}</M>
              ，正项和为 <M>{String.raw`a^3+16`}</M>。
            </p>
            <p>
              负项：<M>{String.raw`2\cdot a\cdot 2=4a`}</M>，
              <M>{String.raw`2\cdot 2\cdot a=4a`}</M>，<M>{String.raw`a\cdot 2\cdot 2=4a`}</M>
              ，负项和为 <M>{String.raw`12a`}</M>。
            </p>
            <p>
              所以{' '}
              <M>{String.raw`D=a^3+16-12a=a^3-12a+16`}</M>。
            </p>
            <p>
              因式分解：观察到 <M>{String.raw`a=2`}</M> 时{' '}
              <M>{String.raw`8-24+16=0`}</M>，所以有因式 <M>{String.raw`(a-2)`}</M>
              。于是
            </p>
            <Eq>{String.raw`a^3-12a+16=(a-2)(a^2+2a-8)=(a-2)(a+4)(a-2)=(a-2)^2(a+4).`}</Eq>
            <p>
              因此 <M>{String.raw`D=0`}</M> 当且仅当 <M>{String.raw`a=2`}</M> 或{' '}
              <M>{String.raw`a=-4`}</M>。把这两个值代回因式分解式，都得到 0，验证无误。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数的三阶行列式：先展开成多项式，再因式分解；<M>{String.raw`D=0`}</M>{' '}
            的根要全部找出（重根也要写出来）。
          </>
        }
        pitfall={
          <>
            只找到 <M>{String.raw`a=2`}</M> 就结束，漏掉 <M>{String.raw`a=-4`}</M>
            ；或者把 <M>{String.raw`a^3-12a+16`}</M> 分解错。因式分解后把根代回原式检验。
          </>
        }
        method={<>对角线法则展开 → 合并同类项 → 试根/因式分解 → 写出全部实根 → 代回检验。</>}
      />

      <ExamNote title="三阶行列式：先定符号，再下笔">
        <p>
          <strong>看到什么信号 → 用什么方法。</strong>二阶、三阶的具体数字，直接用对角线法则；含 0
          或负号较多时，写全六项并分组；含参数或方程时，先展开成多项式，再因式分解求根。
        </p>
        <p>
          <strong>边界要清楚。</strong>对角线法则只对二阶、三阶有效；四阶有{' '}
          <M>{String.raw`4!=24`}</M> 项，五阶有 <M>{String.raw`5!=120`}</M>{' '}
          项，不能靠画对角线。四阶及以上要等学过定义、性质或展开后再处理。
        </p>
        <p>
          <strong>步骤分在哪里。</strong>计算题写出「由对角线法则，正项和为……，负项和为……，所以{' '}
          <M>{String.raw`D=\cdots`}</M>」；方程题写出因式分解与全部根。只写一个答案，过程分会被扣掉。
        </p>
      </ExamNote>

      <h3>三、n 阶行列式的定义</h3>
      <p>
        四阶行列式有 <M>{String.raw`4!=24`}</M> 项，五阶有 <M>{String.raw`5!=120`}</M>{' '}
        项。逐项列出来已经不现实，更不可能靠画对角线。把二阶、三阶的公式放在一起看，会发现一个共同的结构：
      </p>
      <ul>
        <li>每一项都取 n 个元素相乘，而且这 n 个元素来自不同的行、不同的列；</li>
        <li>
          把行指标按 <M>{String.raw`1,2,\ldots,n`}</M> 的顺序排好后，列指标{' '}
          <M>{String.raw`p_1,p_2,\ldots,p_n`}</M> 恰好是 <M>{String.raw`1,\ldots,n`}</M>{' '}
          的一个排列；
        </li>
        <li>
          每一项的符号是 <M>{String.raw`(-1)^{\tau(p_1p_2\cdots p_n)}`}</M>{' '}
          ，由列指标排列的逆序数决定。
        </li>
      </ul>
      <p>于是，我们不再逐项列举，而是用求和号把所有排列「一网打尽」。</p>

      <Definition label="定义 1.2.3" title="n 阶行列式">
        <p>
          由 <M>{String.raw`n^2`}</M> 个数排成的 n 行 n 列的数表，其 <strong>n 阶行列式</strong>定义为
        </p>
        <Eq>{String.raw`\begin{vmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{vmatrix}
        =\sum_{p_1p_2\cdots p_n}(-1)^{\tau(p_1p_2\cdots p_n)}a_{1p_1}a_{2p_2}\cdots a_{np_n}.`}</Eq>
        <p>
          其中求和号表示对 <M>{String.raw`1,2,\ldots,n`}</M> 的全部 <M>{String.raw`n!`}</M>{' '}
          个排列 <M>{String.raw`p_1p_2\cdots p_n`}</M> 求和；<M>{String.raw`a_{ij}`}</M>{' '}
          表示第 <M>{String.raw`i`}</M> 行第 <M>{String.raw`j`}</M> 列的元素。右边每一项
        </p>
        <Eq>{String.raw`(-1)^{\tau(p_1p_2\cdots p_n)}a_{1p_1}a_{2p_2}\cdots a_{np_n}`}</Eq>
        <p>
          称为行列式的<strong>一般项</strong>（通项）。
        </p>
        <p>
          当 <M>{String.raw`n=1`}</M> 时，按定义 <M>{String.raw`D=|a_{11}|=a_{11}`}</M>
          ，这与一阶行列式只有一个数一致。行列式也常记作 <M>{String.raw`D`}</M>、
          <M>{String.raw`|A|`}</M> 或 <M>{String.raw`\det(a_{ij})`}</M>；到第二章，这张数表会被称为矩阵。
        </p>
      </Definition>

      <p>
        这个定义说明三件事：
      </p>
      <ul>
        <li>
          n 阶行列式共有 <M>{String.raw`n!`}</M> 项；当 <M>{String.raw`n\ge 2`}</M>{' '}
          时，正项与负项各占一半。这是下一段推论的内容。
        </li>
        <li>
          每一项都是 n 个元素的乘积，并且这 n 个元素来自不同的行、不同的列；反过来，从每行每列各取一个元素相乘，一定出现在某一项里。
        </li>
        <li>
          行指标固定按 <M>{String.raw`1,2,\ldots,n`}</M> 排列，列指标取排列；同一行或同一列取两个元素的乘积，不可能是行列式的一项。
        </li>
      </ul>
      <p>
        最后一点很重要：并不是任意 n 个元素相乘都算一项。例如在 4 阶行列式中，
        <M>{String.raw`a_{12}a_{22}a_{33}a_{44}`}</M>{' '}
        中第 2 列出现了两次、第 1 列没有出现，所以它不是 D 的项。
      </p>

      <Corollary label="推论 1.2.1" title="项数与正负项数">
        <p>
          n 阶行列式共有 <M>{String.raw`n!`}</M> 项；当 <M>{String.raw`n\ge 2`}</M>{' '}
          时，其中正项与负项各有 <M>{String.raw`\dfrac{n!}{2}`}</M> 项。
        </p>
        <p>
          <strong>证明</strong> 由定义，每一项与 <M>{String.raw`1,\ldots,n`}</M>{' '}
          的一个排列一一对应；由 §1.1 的定义 1.1.1 与推论 1.1.1，排列共有{' '}
          <M>{String.raw`n!`}</M> 个，且 <M>{String.raw`n\ge 2`}</M>{' '}
          时奇、偶排列各 <M>{String.raw`n!/2`}</M> 个。偶排列对应正项，奇排列对应负项，结论成立。
        </p>
      </Corollary>

      <p>
        图 1.4 以 4 阶行列式为例，画出了其中一项的取法。你可以看到：每行每列各取一个元素；列指标按行顺序写成
        3421，它的逆序数是 5，所以这一项带负号。
      </p>

      <Figure
        label="图 1.4"
        caption={
          <>
            在 4 阶行列式中选定第 1 行第 3 列、第 2 行第 4 列、第 3 行第 2 列、第 4 行第 1
            列，每行每列各取一个元素。列指标排列为 3421，逆序数为 5，所以这一项是{' '}
            <M>{String.raw`-a_{13}a_{24}a_{32}a_{41}`}</M>；4 阶行列式共有{' '}
            <M>{String.raw`4!=24`}</M> 项。
          </>
        }
      >
        <TermSelectionFigure />
      </Figure>

      <p>
        当 <M>{String.raw`n=2`}</M>、<M>{String.raw`n=3`}</M> 时，定义 1.2.3
        回到我们熟悉的公式。<M>{String.raw`n=2`}</M> 时只有两个排列：12（偶，正）与 21（奇，负），所以{' '}
        <M>{String.raw`D=a_{11}a_{22}-a_{12}a_{21}`}</M>。<M>{String.raw`n=3`}</M>{' '}
        时，六个排列对应的项如下：
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>列指标排列 p</th>
              <th>逆序数 τ(p)</th>
              <th>
                符号 <M>{String.raw`(-1)^{\tau}`}</M>
              </th>
              <th>对应的项</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <M>{String.raw`123`}</M>
              </td>
              <td>0</td>
              <td>+</td>
              <td>
                <M>{String.raw`a_{11}a_{22}a_{33}`}</M>
              </td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`231`}</M>
              </td>
              <td>2</td>
              <td>+</td>
              <td>
                <M>{String.raw`a_{12}a_{23}a_{31}`}</M>
              </td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`312`}</M>
              </td>
              <td>2</td>
              <td>+</td>
              <td>
                <M>{String.raw`a_{13}a_{21}a_{32}`}</M>
              </td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`321`}</M>
              </td>
              <td>3</td>
              <td>−</td>
              <td>
                <M>{String.raw`a_{13}a_{22}a_{31}`}</M>
              </td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`213`}</M>
              </td>
              <td>1</td>
              <td>−</td>
              <td>
                <M>{String.raw`a_{12}a_{21}a_{33}`}</M>
              </td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`132`}</M>
              </td>
              <td>1</td>
              <td>−</td>
              <td>
                <M>{String.raw`a_{11}a_{23}a_{32}`}</M>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        把六行加起来，正好是三阶行列式的对角线法则公式。这说明 n
        阶定义不是另起炉灶，而是二阶、三阶公式的统一推广。四阶则有 <M>{String.raw`4!=24`}</M>{' '}
        项，其中正项、负项各 12 项。
      </p>

      <p>
        由定义还能立刻看出：如果行列式有一行（或一列）的元素全为 0，那么每一项都含有这一行（或这一列）的一个因子
        0，所以行列式的值为 0。
      </p>

      <Definition label="定义 1.2.4" title="三角行列式、对角行列式与反对角线行列式">
        <p>设 D 是 n 阶行列式。</p>
        <ul>
          <li>
            若主对角线下方元素全为 0，即 <M>{String.raw`i>j`}</M> 时{' '}
            <M>{String.raw`a_{ij}=0`}</M>，称 D 为<strong>上三角行列式</strong>；
          </li>
          <li>
            若主对角线上方元素全为 0，即 <M>{String.raw`i<j`}</M> 时{' '}
            <M>{String.raw`a_{ij}=0`}</M>，称 D 为<strong>下三角行列式</strong>；
          </li>
          <li>若除主对角线外其余元素全为 0，称 D 为<strong>对角行列式</strong>；</li>
          <li>
            若除反对角线 <M>{String.raw`a_{1n},a_{2,n-1},\ldots,a_{n1}`}</M>{' '}
            外其余元素全为 0，即 <M>{String.raw`i+j\ne n+1`}</M> 时{' '}
            <M>{String.raw`a_{ij}=0`}</M>，称 D 为<strong>反对角线行列式</strong>。
          </li>
        </ul>
        <p>
          这里“反对角线”指从右上角到左下角的对角线；它在 2 阶情形也常被称为“副对角线”。
        </p>
        <p>上三角、下三角与对角行列式统称三角行列式。</p>
      </Definition>

      <Theorem label="定理 1.2.1" title="三角行列式等于主对角线元素之积">
        <p>上三角、下三角与对角行列式的值都等于主对角线上元素的乘积：</p>
        <Eq>{String.raw`\begin{vmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ 0 & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & a_{nn} \end{vmatrix}
        =\begin{vmatrix} a_{11} & 0 & \cdots & 0 \\ a_{21} & a_{22} & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{vmatrix}
        =\begin{vmatrix} a_{11} & 0 & \cdots & 0 \\ 0 & a_{22} & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & a_{nn} \end{vmatrix}
        =a_{11}a_{22}\cdots a_{nn}.`}</Eq>
        <p>
          <strong>证明</strong> 只证上三角，下三角同理。设 <M>{String.raw`p_1p_2\cdots p_n`}</M>{' '}
          是任意排列，对应的项为{' '}
          <M>{String.raw`(-1)^{\tau(p)}a_{1p_1}a_{2p_2}\cdots a_{np_n}`}</M>
          。若这一项非零，则每个因子 <M>{String.raw`a_{i,p_i}`}</M>{' '}
          都非零。由于上三角行列式在主对角线下方全为 0，当 <M>{String.raw`p_i<i`}</M> 时{' '}
          <M>{String.raw`a_{i,p_i}=0`}</M>，所以必须有 <M>{String.raw`p_i\ge i`}</M>{' '}
          对每个 i 成立。
        </p>
        <p>
          又因为 <M>{String.raw`p_1,\ldots,p_n`}</M> 是 <M>{String.raw`1,\ldots,n`}</M>{' '}
          的排列，两边求和相等：
        </p>
        <Eq>{String.raw`\sum_{i=1}^{n}p_i=1+2+\cdots+n=\sum_{i=1}^{n}i.`}</Eq>
        <p>
          如果某个 <M>{String.raw`p_i>i`}</M>，那么为了使总和相等，必有另一个{' '}
          <M>{String.raw`p_j<j`}</M>，与 <M>{String.raw`p_j\ge j`}</M>{' '}
          矛盾。因此只能对所有 i 都有 <M>{String.raw`p_i=i`}</M>，即只有恒等排列{' '}
          <M>{String.raw`p=12\cdots n`}</M>{' '}
          可能给出非零项。它的逆序数为 0，符号为 <M>{String.raw`+1`}</M>，对应的项为{' '}
          <M>{String.raw`a_{11}a_{22}\cdots a_{nn}`}</M>；其他排列至少取到一个 0，贡献为
          0。所以 <M>{String.raw`D=a_{11}a_{22}\cdots a_{nn}`}</M>。
        </p>
        <p>
          下三角行列式：非零要求 <M>{String.raw`p_i\le i`}</M>{' '}
          ，同样由求和相等得 <M>{String.raw`p_i=i`}</M>；对角行列式同时是上三角和下三角，结论相同。
        </p>
      </Theorem>

      <Theorem label="定理 1.2.2" title="反对角线行列式">
        <p>反对角线行列式的值为</p>
        <Eq>{String.raw`\begin{vmatrix} 0 & \cdots & 0 & a_{1n} \\ 0 & \cdots & a_{2,n-1} & 0 \\ \vdots & & \vdots & \vdots \\ a_{n1} & 0 & \cdots & 0 \end{vmatrix}
        =(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}.`}</Eq>
        <p>
          <strong>证明</strong> 设 <M>{String.raw`p_1p_2\cdots p_n`}</M>{' '}
          是任意排列。若某一项非零，则对每个 i，<M>{String.raw`a_{i,p_i}`}</M>{' '}
          必须位于反对角线上，即 <M>{String.raw`i+p_i=n+1`}</M>，所以{' '}
          <M>{String.raw`p_i=n+1-i`}</M>。也就是说，唯一可能非零的项来自排列{' '}
          <M>{String.raw`p=(n,n-1,\ldots,1)`}</M>。
        </p>
        <p>
          这个排列的每个数都比它后面的所有数大，逆序数为{' '}
          <M>{String.raw`(n-1)+(n-2)+\cdots+1=\frac{n(n-1)}{2}`}</M>，符号为{' '}
          <M>{String.raw`(-1)^{\frac{n(n-1)}{2}}`}</M>；对应的乘积是{' '}
          <M>{String.raw`a_{1n}a_{2,n-1}\cdots a_{n1}`}</M>
          。其他排列至少取到一个 0，贡献为 0。所以结论成立。
        </p>
        <p>
          几个常用值：<M>{String.raw`n=2`}</M> 时为 <M>{String.raw`-a_{12}a_{21}`}</M>；
          <M>{String.raw`n=3`}</M> 时为 <M>{String.raw`-a_{13}a_{22}a_{31}`}</M>；
          <M>{String.raw`n=4`}</M> 时为 <M>{String.raw`+a_{14}a_{23}a_{32}a_{41}`}</M>
          。一般地，<M>{String.raw`n=4k`}</M> 或 <M>{String.raw`4k+1`}</M>{' '}
          时符号为正，<M>{String.raw`n=4k+2`}</M> 或 <M>{String.raw`4k+3`}</M>{' '}
          时符号为负（<M>{String.raw`k`}</M> 为非负整数）。
        </p>
      </Theorem>

      <Example
        label="例 1.10"
        title="三角、反对角行列式的计算"
        tag="理解"
        problem={
          <>
            (1) 计算 4 阶上三角行列式{' '}
            <M>{String.raw`D_1=\begin{vmatrix}2&1&3&4\\0&-1&2&5\\0&0&3&-2\\0&0&0&-2\end{vmatrix}`}</M>；
            <br />
            (2) 计算 3 阶反对角线行列式{' '}
            <M>{String.raw`D_2=\begin{vmatrix}0&0&1\\0&2&0\\3&0&0\end{vmatrix}`}</M>；
            <br />
            (3) 设 n 阶反对角线行列式的反对角线上元素全为 1，其余元素全为 0，求它的值（用 n
            表示），并写出 n=1,2,3,4,5 时的值。
          </>
        }
        idea={
          <>
            (1) 上三角：主对角线元素之积；(2) 反对角线：先找唯一非零项，再数逆序数定符号；(3) 套公式{' '}
            <M>{String.raw`(-1)^{n(n-1)/2}`}</M>，按 n 除以 4 的余数看符号。
          </>
        }
        solution={
          <>
            <p>
              (1) 这是上三角行列式（主对角线下方全为 0），由定理 1.2.1，
              <M>{String.raw`D_1=2\cdot(-1)\cdot 3\cdot(-2)=12`}</M>。
            </p>
            <p>
              (2) 这是反对角线行列式，反对角线上元素之积为 <M>{String.raw`1\cdot 2\cdot 3=6`}</M>。
              <M>{String.raw`n=3`}</M> 时符号为{' '}
              <M>{String.raw`(-1)^{3\cdot 2/2}=(-1)^3=-1`}</M>，所以{' '}
              <M>{String.raw`D_2=-6`}</M>。
            </p>
            <p>
              (3) 由定理 1.2.2，{' '}
              <M>{String.raw`D_n=(-1)^{\frac{n(n-1)}{2}}\cdot 1\cdot 1\cdots 1=(-1)^{\frac{n(n-1)}{2}}`}</M>
              。于是 n=1,2,3,4,5 时依次为 1, −1, −1, 1, 1；符号每隔 4 个 n 重复一次：
              <M>{String.raw`n=4k`}</M> 或 <M>{String.raw`4k+1`}</M> 时取{' '}
              <M>{String.raw`+1`}</M>，<M>{String.raw`n=4k+2`}</M> 或{' '}
              <M>{String.raw`4k+3`}</M> 时取 <M>{String.raw`-1`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            上（下）三角只留主对角线排列；反对角线只留排列 <M>{String.raw`n,n-1,\ldots,1`}</M>
            ，符号指数是 <M>{String.raw`\frac{n(n-1)}{2}`}</M>，不要漏。
          </>
        }
        pitfall={
          <>
            把反对角线行列式直接写成反对角线元素之积而漏掉符号；n=3 是负的、n=4
            是正的，不能凭「反对角」三个字猜。
          </>
        }
        method={<>先用定义判断哪些项可能非零（通常只有一项）→ 数该排列的逆序数 → 写出符号与乘积；三角直接套定理，反对角先算 n(n−1)/2 的奇偶。</>}
      />

      <ExamNote title="n 阶定义题：三角、反对角与零行零列">
        <p>
          <strong>看到什么信号 → 用什么方法。</strong>「n 阶上（下）三角、对角、反对角」用定义找唯一非零项；「某行或某列全为 0」立即得 0；「求 n 阶行列式的值」先看结构，不要硬展开。
        </p>
        <p>
          <strong>结论要背准。</strong>三角行列式：只有主对角线排列 <M>{String.raw`12\cdots n`}</M>{' '}
          存活，符号为正，值 <M>{String.raw`=a_{11}a_{22}\cdots a_{nn}`}</M>；反对角线行列式：只有排列{' '}
          <M>{String.raw`n,n-1,\ldots,1`}</M> 存活，
          <M>{String.raw`\tau=\frac{n(n-1)}{2}`}</M>，值{' '}
          <M>{String.raw`=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}`}</M>
          。零行、零列的行列式为 0。
        </p>
        <p>
          <strong>步骤分在哪里。</strong>证明三角或反对角时，要写出「若项非零，则{' '}
          <M>{String.raw`p_i\ge i`}</M>（或 <M>{String.raw`p_i=n+1-i`}</M>）……」，再说明其他排列都取到 0；只写结论会丢过程分。
        </p>
        <p>
          <strong>易错。</strong>反对角线丢符号；把上三角与下三角的方向搞反；把「主对角线乘积」误用到非三角行列式上。
        </p>
      </ExamNote>

      <h3>四、n 阶行列式定义的其他形式</h3>
      <p>
        定义 1.2.3 中，行指标固定为 <M>{String.raw`1,2,\ldots,n`}</M>{' '}
        ，列指标取排列。但在具体问题里，一个乘积的因子未必按行顺序写好，有时按列顺序看更方便。因此还需要两种等价写法：列指标固定的形式，以及行列指标都取排列的一般项形式。
      </p>

      <Theorem label="定理 1.2.3" title="列指标固定的展开式">
        <p>n 阶行列式也可以写成</p>
        <Eq>{String.raw`D=\sum_{i_1i_2\cdots i_n}(-1)^{\tau(i_1i_2\cdots i_n)}a_{i_1 1}a_{i_2 2}\cdots a_{i_n n},`}</Eq>
        <p>
          其中求和号表示对 <M>{String.raw`1,2,\ldots,n`}</M> 的全部排列{' '}
          <M>{String.raw`i_1i_2\cdots i_n`}</M> 求和。
        </p>
        <p>
          <strong>证明</strong> 从定义 1.2.3 出发。任取一个列指标排列{' '}
          <M>{String.raw`p=p_1p_2\cdots p_n`}</M>，对应的项是{' '}
          <M>{String.raw`a_{1p_1}a_{2p_2}\cdots a_{np_n}`}</M>
          。把它按列指标 <M>{String.raw`1,2,\ldots,n`}</M> 的顺序重新排列：第 j 列的元素是{' '}
          <M>{String.raw`a_{p^{-1}(j),j}`}</M>，这里 <M>{String.raw`p^{-1}`}</M>{' '}
          是 <M>{String.raw`p`}</M>{' '}
          的逆排列（<M>{String.raw`p`}</M> 中数字 j 出现在第 i 位，就把{' '}
          <M>{String.raw`p^{-1}`}</M> 的第 j 位记作 i）。于是这一项写成
        </p>
        <Eq>{String.raw`a_{p^{-1}(1),1}a_{p^{-1}(2),2}\cdots a_{p^{-1}(n),n},`}</Eq>
        <p>
          行指标排列正是 <M>{String.raw`p^{-1}`}</M>。一个排列与它的逆排列逆序数相等：<M>{String.raw`p`}</M>{' '}
          的逆序对 <M>{String.raw`(i,j)`}</M>（<M>{String.raw`i<j`}</M>，
          <M>{String.raw`p_i>p_j`}</M>）与 <M>{String.raw`p^{-1}`}</M> 的逆序对{' '}
          <M>{String.raw`(p_j,p_i)`}</M>{' '}
          一一对应。因此 <M>{String.raw`\tau(p^{-1})=\tau(p)`}</M>，符号不变。当{' '}
          <M>{String.raw`p`}</M> 取遍所有排列时，<M>{String.raw`p^{-1}`}</M>{' '}
          也取遍所有排列，于是得到列指标固定的形式。
        </p>
      </Theorem>

      <p>
        图 1.5 把同一个项 <M>{String.raw`a_{12}a_{23}a_{31}`}</M>{' '}
        用这两种写法对照了一遍：左边按行读，列指标排列 231；右边按列读，行指标排列 312。两边数出的逆序数都是
        2，符号都是正号。
      </p>

      <Figure
        label="图 1.5"
        caption={
          <>
            同一个项 <M>{String.raw`a_{12}a_{23}a_{31}`}</M>{' '}
            的两种指标写法。左图按行 <M>{String.raw`1,2,3`}</M> 的顺序读，列指标排列 231，逆序数 2，符号{' '}
            <M>{String.raw`+1`}</M>；右图按列 <M>{String.raw`1,2,3`}</M> 的顺序读，行指标排列
            312，逆序数 2，符号也是 <M>{String.raw`+1`}</M>。两种写法表示同一个项，符号一致。
          </>
        }
      >
        <IndexFormsFigure />
      </Figure>

      <p>
        最后，把行、列指标都放开。设 <M>{String.raw`i_1,\ldots,i_n`}</M> 与{' '}
        <M>{String.raw`j_1,\ldots,j_n`}</M> 都是 <M>{String.raw`1,\ldots,n`}</M>{' '}
        的排列，考虑乘积 <M>{String.raw`a_{i_1j_1}a_{i_2j_2}\cdots a_{i_nj_n}`}</M>
        。它的 n 个因子来自不同行、不同列，因此是行列式的某一项；现在要确定它的符号。
      </p>

      <Theorem label="定理 1.2.4" title="一般项的符号">
        <p>
          设 <M>{String.raw`i_1,\ldots,i_n`}</M> 与 <M>{String.raw`j_1,\ldots,j_n`}</M>{' '}
          都是 <M>{String.raw`1,\ldots,n`}</M> 的排列，则
        </p>
        <Eq>{String.raw`(-1)^{\tau(i_1\cdots i_n)+\tau(j_1\cdots j_n)}a_{i_1j_1}a_{i_2j_2}\cdots a_{i_nj_n}`}</Eq>
        <p>
          是 n 阶行列式 <M>{String.raw`D`}</M>{' '}
          的一项。反过来，<M>{String.raw`D`}</M>{' '}
          的每一项都可以写成这种形式；这个符号与因子的书写顺序无关。
        </p>
        <p>
          <strong>证明</strong> 把乘积的因子按行指标从小到大重新排列，设重排后的列指标依次为{' '}
          <M>{String.raw`p_1,\ldots,p_n`}</M>
          ，则重排后的项为 <M>{String.raw`a_{1p_1}\cdots a_{np_n}`}</M>，由定义其符号为{' '}
          <M>{String.raw`(-1)^{\tau(p)}`}</M>。下面说明{' '}
          <M>{String.raw`\tau(p)`}</M> 与 <M>{String.raw`\tau(i)+\tau(j)`}</M> 奇偶性相同。
        </p>
        <p>
          把 <M>{String.raw`i_1\cdots i_n`}</M> 用若干次对换排成{' '}
          <M>{String.raw`1,2,\ldots,n`}</M>；对 <M>{String.raw`j_1\cdots j_n`}</M>{' '}
          也作同样位置的对换。每作一次对换，两个排列的逆序数奇偶性同时改变，所以{' '}
          <M>{String.raw`\tau(i)+\tau(j)`}</M> 的奇偶性不变。设共作了 m 次对换。由定理 1.1.1，
          <M>{String.raw`m`}</M> 与 <M>{String.raw`\tau(i)`}</M>{' '}
          奇偶性相同；而重排后的行指标已是 <M>{String.raw`1,\ldots,n`}</M>，列指标{' '}
          <M>{String.raw`p`}</M> 满足 <M>{String.raw`\tau(p)`}</M> 与{' '}
          <M>{String.raw`\tau(j)+m`}</M>{' '}
          奇偶性相同。于是 <M>{String.raw`\tau(p)\equiv\tau(i)+\tau(j)\pmod 2`}</M>，符号为{' '}
          <M>{String.raw`(-1)^{\tau(i)+\tau(j)}`}</M>。
        </p>
        <p>
          反过来，任取两个排列 <M>{String.raw`i`}</M> 与 <M>{String.raw`j`}</M>
          ，乘积 <M>{String.raw`a_{i_1j_1}\cdots a_{i_nj_n}`}</M>{' '}
          的因子每行每列各取一个，所以它是 <M>{String.raw`D`}</M>{' '}
          的一项；上面的论证给出了它的符号。如果改变因子的书写顺序，相当于对{' '}
          <M>{String.raw`i`}</M> 序列和 <M>{String.raw`j`}</M>{' '}
          序列同时作同样的对换，两者的逆序数奇偶性同时改变，<M>{String.raw`\tau(i)+\tau(j)`}</M>{' '}
          的奇偶性不变，所以符号是确定的。
        </p>
      </Theorem>

      <p>
        三种写法可以对照记忆（行固定即定义 1.2.3，列固定即定理 1.2.3；表中{' '}
        <M>{String.raw`p`}</M> 为列指标排列，<M>{String.raw`i`}</M>、<M>{String.raw`j`}</M>{' '}
        分别为行、列指标排列）：
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>形式</th>
              <th>写法</th>
              <th>符号</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>行固定</td>
              <td>
                <M>{String.raw`\sum_{p}(-1)^{\tau(p)}a_{1p_1}\cdots a_{np_n}`}</M>
              </td>
              <td>
                <M>{String.raw`(-1)^{\tau(p)}`}</M>
              </td>
            </tr>
            <tr>
              <td>列固定</td>
              <td>
                <M>{String.raw`\sum_{i}(-1)^{\tau(i)}a_{i_1 1}\cdots a_{i_n n}`}</M>
              </td>
              <td>
                <M>{String.raw`(-1)^{\tau(i)}`}</M>
              </td>
            </tr>
            <tr>
              <td>一般项</td>
              <td>
                <M>{String.raw`a_{i_1j_1}a_{i_2j_2}\cdots a_{i_nj_n}`}</M>
              </td>
              <td>
                <M>{String.raw`(-1)^{\tau(i)+\tau(j)}`}</M>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Example
        label="例 1.11"
        title="四阶行列式中一项的符号与含指定因子的项"
        tag="期中风格"
        problem={
          <>
            设 <M>{String.raw`D`}</M> 是 4 阶行列式，记其元素为 <M>{String.raw`a_{ij}`}</M>。
            <ol className="steps">
              <li>
                判断 <M>{String.raw`a_{12}a_{24}a_{31}a_{43}`}</M>{' '}
                是否为 <M>{String.raw`D`}</M> 的项；若是，求它的符号；
              </li>
              <li>用列指标固定的形式重写这一项，并验证符号；</li>
              <li>
                写出 <M>{String.raw`D`}</M> 中同时含 <M>{String.raw`a_{23}`}</M> 与{' '}
                <M>{String.raw`a_{41}`}</M> 且带正号的项。
              </li>
            </ol>
          </>
        }
        idea={
          <>
            先查行、列指标是否各为 <M>{String.raw`1,2,3,4`}</M>{' '}
            的排列；定符号时先把因子按行（或列）排好，再数列指标的逆序数；也可以用一般项公式{' '}
            <M>{String.raw`(-1)^{\tau(i)+\tau(j)}`}</M>。
          </>
        }
        solution={
          <>
            <p>
              (1) 行指标为 1,2,3,4，列指标为 2,4,1,3，都是{' '}
              <M>{String.raw`1,2,3,4`}</M> 的排列，所以它是 <M>{String.raw`D`}</M>{' '}
              的一项。列指标排列 <M>{String.raw`p=2413`}</M> 的逆序数：2 后面比它小的有
              1（1 个）；4 后面比它小的有 1、3（2 个）；共 <M>{String.raw`\tau=3`}</M>
              。符号为 <M>{String.raw`(-1)^3=-1`}</M>，这一项是{' '}
              <M>{String.raw`-a_{12}a_{24}a_{31}a_{43}`}</M>，系数为{' '}
              <M>{String.raw`-1`}</M>。
            </p>
            <p>
              (2) 按列指标 1,2,3,4 的顺序重排：第 1 列是 <M>{String.raw`a_{31}`}</M>，第 2
              列是 <M>{String.raw`a_{12}`}</M>，第 3 列是 <M>{String.raw`a_{43}`}</M>，第 4
              列是 <M>{String.raw`a_{24}`}</M>，所以这项写成{' '}
              <M>{String.raw`a_{31}a_{12}a_{43}a_{24}`}</M>。行指标排列为{' '}
              <M>{String.raw`3,1,4,2`}</M>，<M>{String.raw`\tau(3142)=3`}</M>（3 后面有
              1、2；4 后面有 2），符号 <M>{String.raw`(-1)^3=-1`}</M>，与 (1) 一致。
            </p>
            <p>
              (3) 含 <M>{String.raw`a_{23}`}</M> 与 <M>{String.raw`a_{41}`}</M>{' '}
              的项，必须让第 2 行取第 3 列、第 4 行取第 1 列；剩下的第 1、3 行只能在第 2、4
              列中各取一个。共有 <M>{String.raw`2!=2`}</M> 种配法：
            </p>
            <ul>
              <li>
                第 1 行取第 2 列、第 3 行取第 4 列：列指标排列 2,3,4,1，<M>{String.raw`\tau=3`}</M>
                ，符号为负，项为 <M>{String.raw`-a_{12}a_{23}a_{34}a_{41}`}</M>；
              </li>
              <li>
                第 1 行取第 4 列、第 3 行取第 2 列：列指标排列 4,3,2,1，<M>{String.raw`\tau=6`}</M>
                ，符号为正，项为 <M>{String.raw`a_{14}a_{23}a_{32}a_{41}`}</M>。
              </li>
            </ul>
            <p>
              所以带正号的项是 <M>{String.raw`a_{14}a_{23}a_{32}a_{41}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            是项 ⇔ 行指标、列指标都是 <M>{String.raw`1,\ldots,n`}</M>{' '}
            的排列；符号 <M>{String.raw`=(-1)^{\tau(p)}`}</M>（按行排好后的列排列）或{' '}
            <M>{String.raw`(-1)^{\tau(i)+\tau(j)}`}</M>；含指定因子的项，要把剩余行、列的所有配对列全。
          </>
        }
        pitfall={
          <>
            题目给的因子顺序不是行顺序时，不能直接对列指标数逆序；要先按行（或列）重排。第 (3)
            问有两个配对，不要只写一个。
          </>
        }
        method={<>判断项 → 三步检查；求含指定因子的项 → 固定已用行、列，对剩余行与列作排列，逐一算符号。</>}
      />

      <ExamNote title="一般项符号：先查指标，再数逆序">
        <p>
          <strong>看到什么信号 → 用什么方法。</strong>「判断某项是否为展开式中的项」「求某项的符号或系数」，按三步走：①
          行指标是否 <M>{String.raw`1,\ldots,n`}</M> 各出现一次？② 列指标是否{' '}
          <M>{String.raw`1,\ldots,n`}</M> 各出现一次？③ 符号：按行（或按列）排好后数逆序，或用{' '}
          <M>{String.raw`(-1)^{\tau(i)+\tau(j)}`}</M>。
        </p>
        <p>
          <strong>关于系数。</strong>若项只写元素符号，它在行列式中的系数就是{' '}
          <M>{String.raw`+1`}</M> 或 <M>{String.raw`-1`}</M>
          ；若元素本身含参数，系数等于符号乘上参数因子。符号错了，整项就错了。
        </p>
        <p>
          <strong>步骤分在哪里。</strong>写出排列、逆序数、符号；重排时写清「按行（列）排好后……」。求含指定因子的项时，要说明剩余行与剩余列的所有配对，不要漏项。
        </p>
        <p>
          <strong>易错。</strong>没排序就数逆序；只查行指标不查列指标；把 <M>{String.raw`(-1)`}</M>{' '}
          的指数算错（例如只算 <M>{String.raw`\tau(i)`}</M> 或只算{' '}
          <M>{String.raw`\tau(j)`}</M>，漏掉另一个）。
        </p>
      </ExamNote>

      <Connection label="知识连接">
        <p>
          这一节的定义是整章的地基。下一节 §1.3
          研究行列式的性质：交换两行为什么变号？因为交换两行的位置，相当于把每一项的列指标排列作了一次对换，而对换改变奇偶性——这正是
          §1.1 定理 1.1.1。再往后，§1.4 按行（列）展开、§1.5
          克拉默法则，都是在这个定义上建立起来的；本节只使用定义，没有提前借用它们。
        </p>
        <p>
          到了第二章，这张数表会被叫作矩阵，行列式记作 <M>{String.raw`|A|`}</M> 或{' '}
          <M>{String.raw`\det A`}</M>
          ；矩阵的乘法与逆会带来更多计算行列式的工具，但「每行每列各取一个、按排列定符号」始终是根。
        </p>
        <p>
          下一节，我们先看行列式在行、列变换下怎样变化，学会把复杂的行列式化成正三角——那才是考场上真正省时间的办法。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            二阶行列式{' '}
            <M>{String.raw`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`}</M>
            ；其绝对值是以两列为邻边的平行四边形面积，符号表示从第一列到第二列的方向；<M>{String.raw`D=0`}</M>{' '}
            ⇔ 两列共线。
          </>,
          <>
            三阶行列式用对角线法则：6 项，3 正 3 负；对角线法则只适用于二阶、三阶，四阶起必须用 n
            阶定义或后续的性质、展开。
          </>,
          <>
            n 阶行列式：行指标固定 <M>{String.raw`1,\ldots,n`}</M>
            ，列指标取排列 <M>{String.raw`p=p_1\cdots p_n`}</M>，项为{' '}
            <M>{String.raw`(-1)^{\tau(p)}a_{1p_1}\cdots a_{np_n}`}</M>
            ；共有 <M>{String.raw`n!`}</M> 项，<M>{String.raw`n\ge 2`}</M> 时正负各{' '}
            <M>{String.raw`n!/2`}</M> 项；每行每列各取一个元素。
          </>,
          <>
            三角行列式 <M>{String.raw`=a_{11}a_{22}\cdots a_{nn}`}</M>；反对角线行列式{' '}
            <M>{String.raw`=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}`}</M>
            ；零行、零列的行列式为 0；<M>{String.raw`n=1`}</M> 时{' '}
            <M>{String.raw`|a_{11}|=a_{11}`}</M>。
          </>,
          <>
            列指标固定形式与一般项符号{' '}
            <M>{String.raw`(-1)^{\tau(i)+\tau(j)}`}</M>
            ；判断某项时先查行、列指标是否各为 <M>{String.raw`1,\ldots,n`}</M>{' '}
            的排列，再定符号；因子顺序不是行顺序时，先排序再数逆序。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §1.2"
        title="五道题，检查你是否真的会「用定义」"
        intro={<>先独立完成，再提交；解析会给出关键步骤与易错点。</>}
        questions={questions}
      />
    </>
  );
}
