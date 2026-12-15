import { ElementwiseOpsFigure } from '@/components/figures/ch2-s2a-elementwise';
import { MatrixOpsLab } from '@/components/interactive/MatrixOpsLab';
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
/*  In-section quiz (§2.2 上：加法与数乘)                                */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s2a-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念辨析',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}`}</M>，则下列矩阵中，能与 <M>A</M>{' '}
        相加的是（　）。
      </>
    ),
    options: [
      <M>{String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>,
      <M>{String.raw`\begin{pmatrix}-1&0&1\\2&3&4\\5&6&7\end{pmatrix}`}</M>,
      <M>{String.raw`\begin{pmatrix}0&-1&2\\3&0&-1\end{pmatrix}`}</M>,
      <M>{String.raw`\begin{pmatrix}1&0\\0&1\\2&3\end{pmatrix}`}</M>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          <M>A</M> 是 2 行 3 列（2×3）矩阵。两个矩阵能相加，当且仅当它们同型，即行数、列数分别相同，
          所以只有 2×3 矩阵能与 <M>A</M> 相加。
        </p>
        <p>
          四个选项中：第一个是 2×2；第二个是 3×3；第三个是 2×3；第四个是 3×2。只有第三个与 <M>A</M> 同型。
        </p>
      </>
    ),
    pitfall: (
      <>
        看到“都有 6 个元素”就以为能相加：第四个选项也是 6 个元素，但它是 3×2，与 2×3 不同型，仍然不能相加。
      </>
    ),
  },
  {
    id: 'ch2-s2a-q2',
    type: 'matrix',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&-2\\0&3\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}-1&4\\2&-1\end{pmatrix}`}</M>，则 <M>2A-B=</M> ______。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [3, -8],
      [-2, 7],
    ],
    answerText: (
      <M>{String.raw`\begin{pmatrix}3&-8\\-2&7\end{pmatrix}`}</M>
    ),
    explanation: (
      <>
        <p>
          先分别做数乘与负矩阵：<M>{String.raw`2A=\begin{pmatrix}2&-4\\0&6\end{pmatrix}`}</M>，
          <M>{String.raw`-B=\begin{pmatrix}1&-4\\-2&1\end{pmatrix}`}</M>。
        </p>
        <p>
          所以{' '}
          <M>{String.raw`2A-B=2A+(-B)=\begin{pmatrix}2+1&-4+(-4)\\0+(-2)&6+1\end{pmatrix}=\begin{pmatrix}3&-8\\-2&7\end{pmatrix}`}</M>。
          按位置核对：<M>{String.raw`2\cdot 1-(-1)=3`}</M>，<M>{String.raw`2\cdot(-2)-4=-8`}</M>，
          <M>{String.raw`2\cdot 0-2=-2`}</M>，<M>{String.raw`2\cdot 3-(-1)=7`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        做减法时只给 <M>B</M> 的部分元素变号；把 <M>{String.raw`2`}</M> 只乘到 <M>A</M> 的第一行；
        以及把 <M>2A-B</M> 写成 <M>{String.raw`2(A-B)`}</M>（那是 <M>{String.raw`2A-2B`}</M>）。
      </>
    ),
  },
  {
    id: 'ch2-s2a-q3',
    type: 'numeric',
    layer: 'L3',
    tag: '高频',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}2&x\\-1&3\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}1&0\\2&y\end{pmatrix}`}</M>。若{' '}
        <M>{String.raw`2A+B=\begin{pmatrix}5&4\\0&8\end{pmatrix}`}</M>，则 <M>{String.raw`x+y=`}</M> ______。
      </>
    ),
    answer: 4,
    answerText: <>4</>,
    explanation: (
      <>
        <p>
          先算左边：
          <M>{String.raw`2A+B=\begin{pmatrix}4&2x\\-2&6\end{pmatrix}+\begin{pmatrix}1&0\\2&y\end{pmatrix}=\begin{pmatrix}5&2x\\0&6+y\end{pmatrix}`}</M>。
        </p>
        <p>
          与 <M>{String.raw`\begin{pmatrix}5&4\\0&8\end{pmatrix}`}</M> 逐位置比较：<M>{String.raw`2x=4`}</M>，
          得 <M>x=2</M>；<M>{String.raw`6+y=8`}</M>，得 <M>y=2</M>。因此 <M>{String.raw`x+y=4`}</M>。
          检验：<M>{String.raw`2A+B=\begin{pmatrix}5&4\\0&8\end{pmatrix}`}</M>，成立。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`2`}</M> 只乘到 <M>A</M> 的第一行；比较第二行第二列时漏掉 <M>{String.raw`2\times 3=6`}</M>，
        把 <M>{String.raw`6+y=8`}</M> 误写成 <M>y=8</M>。
      </>
    ),
  },
  {
    id: 'ch2-s2a-q4',
    type: 'multiple',
    layer: 'L3',
    tag: '高频',
    prompt: <>设 <M>A</M>、<M>B</M> 为同型矩阵，<M>k</M> 为常数。下列说法正确的有（多选）：</>,
    options: [
      <>
        <M>A+B</M> 与 <M>A</M>、<M>B</M> 同型。
      </>,
      <>
        若 <M>A+B=O</M>，则 <M>B=-A</M>。
      </>,
      <>
        对任意 2 阶方阵 <M>A</M> 与常数 <M>k</M>，都有 <M>{String.raw`|kA|=k|A|`}</M>。
      </>,
      <>
        若 <M>A</M>、<M>B</M> 同为 2 阶方阵，则 <M>{String.raw`|A+B|=|A|+|B|`}</M>。
      </>,
    ],
    correct: [0, 1],
    explanation: (
      <>
        <p>
          A 对：同型矩阵相加，结果仍与它们同型（行数、列数都不变）。
        </p>
        <p>
          B 对：在 <M>A+B=O</M> 两边同时加上 <M>-A</M>，由结合律与 <M>A+(-A)=O</M> 得{' '}
          <M>{String.raw`B=O+(-A)=-A`}</M>；按元素看，<M>{String.raw`a_{ij}+b_{ij}=0`}</M> 也直接推出{' '}
          <M>{String.raw`b_{ij}=-a_{ij}`}</M>。
        </p>
        <p>
          C 错：<M>kA</M> 是把 <M>A</M> 的每个元素都乘 <M>k</M>，也就是每一行都乘 <M>k</M>，2 阶时{' '}
          <M>{String.raw`|kA|=k^2|A|`}</M>。取 <M>{String.raw`A=E_2`}</M>、<M>k=3</M>：
          <M>{String.raw`|3E_2|=9`}</M>，而 <M>{String.raw`3|E_2|=3`}</M>，不相等。
        </p>
        <p>
          D 错：取 <M>{String.raw`A=B=E_2`}</M>，则 <M>{String.raw`|A+B|=|2E_2|=4`}</M>，而{' '}
          <M>{String.raw`|A|+|B|=1+1=2`}</M>。行列式不是逐元素相加的。（也可取{' '}
          <M>{String.raw`A=\operatorname{diag}(1,0)`}</M>、<M>{String.raw`B=\operatorname{diag}(0,1)`}</M>：
          <M>{String.raw`|A+B|=1`}</M>，而 <M>{String.raw`|A|+|B|=0`}</M>。）
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`|kA|`}</M> 当成 <M>{String.raw`k|A|`}</M>（<M>n</M> 阶要乘 <M>{String.raw`k^n`}</M> 次）；
        把行列式对加法“逐项拆开”；以及把“同型矩阵之和仍同型”误当成“和的行列式等于行列式之和”。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  §2.2 上：矩阵的加法与数乘                                            */
/* ------------------------------------------------------------------ */

export function Section2A() {
  return (
    <>
      <BigQuestion>
        同一张销量表，一月一张、二月一张。把两张表“合起来”是什么意思？如果每项数据整体翻倍，表又该怎样变？
        为什么有的表能加，有的表加上去却“没有意义”？
      </BigQuestion>

      <p className="lead">
        §2.1 里，矩阵是一张有结构的数表。从这一节开始，我们像对待数一样对矩阵做运算。最容易想到的两件事——
        把两张同型的表对应位置相加、把一张表的每个数同乘一个倍数——就是矩阵的<strong>加法</strong>与<strong>数乘</strong>。
        它们看起来只是“逐项做算术”，却是整个矩阵运算的地基：矩阵乘法要用它们来拼接，矩阵方程与逆矩阵的许多性质也要回到它们。
      </p>
      <p>
        本节先完成 §2.2 的前两目：<strong>一、矩阵的加法</strong>；<strong>二、数与矩阵的乘法</strong>。
        矩阵与矩阵相乘、矩阵的转置，在下一半接着讲；两半合起来，§2.2 才完整。现在先把“同一个表格的调整”这件事说透。
      </p>

      <h3>一、矩阵的加法</h3>
      <p>
        先回到那张销量表。某书店甲、乙两个门店 1 月、2 月销售 A、B 两种书，销量（单位：本）分别为
      </p>
      <Eq>{String.raw`\begin{aligned}
M_1&=\begin{pmatrix}120&80\\90&110\end{pmatrix},\\
M_2&=\begin{pmatrix}130&70\\85&120\end{pmatrix}.
\end{aligned}`}</Eq>
      <p>
        约定行表示门店（甲、乙），列表示书（A、B）。若问“这两个月合计卖了多少”，自然是<strong>同一家门店、同一种书</strong>
        把两个月的数据相加：
      </p>
      <Eq>{String.raw`\begin{aligned}
M_1+M_2&=\begin{pmatrix}120+130&80+70\\90+85&110+120\end{pmatrix}\\
&=\begin{pmatrix}250&150\\175&230\end{pmatrix}.
\end{aligned}`}</Eq>
      <p>
        结果的第 1 行第 2 列是 150，表示“甲门店两个月共售出 B 书 150 本”；第 2 行第 1 列是 175，表示“乙门店两个月共售出
        A 书 175 本”。注意，我们不是把 8 个数加成一个总数，而是让<strong>位置与位置对齐</strong>，逐位置相加；
        结果仍是一张 2 行 2 列的表，行列含义不变。
      </p>
      <p>
        如果有两张表行数或列数不一样，就不知道谁该与谁对应。例如一张是“两家门店、两种书”，另一张是“三家门店、两种书”，
        硬要对齐就会有一行“没有对象”。因此，矩阵的加法有一个不能省的前提：<strong>同型</strong>。
      </p>

      <Definition label="定义 2.2.1" title="矩阵的加法">
        <p>
          设 <M>{String.raw`A=(a_{ij})`}</M> 与 <M>{String.raw`B=(b_{ij})`}</M> 都是 <M>{String.raw`m\times n`}</M>{' '}
          矩阵（同型）。规定 <M>A+B</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，其第 <M>i</M> 行第 <M>j</M>{' '}
          列的元素为 <M>{String.raw`a_{ij}+b_{ij}`}</M>，即
        </p>
        <Eq>{String.raw`\begin{aligned}
A+B&=(a_{ij}+b_{ij})_{m\times n}\\
&=\begin{pmatrix}
a_{11}+b_{11}&\cdots&a_{1n}+b_{1n}\\
\vdots&&\vdots\\
a_{m1}+b_{m1}&\cdots&a_{mn}+b_{mn}
\end{pmatrix}.
\end{aligned}`}</Eq>
        <p>
          称 <M>A+B</M> 为 <M>A</M> 与 <M>B</M> 的和。若 <M>A</M> 与 <M>B</M> 不同型，则 <M>A+B</M>{' '}
          <strong>没有定义</strong>（不能相加）。
        </p>
      </Definition>

      <p>
        加法是<strong>逐元素</strong>进行的：对应位置相加，结果仍与 <M>A</M>、<M>B</M> 同型。上面销量表里的{' '}
        <M>{String.raw`M_1+M_2`}</M> 正是按这个规则算的。再强调一次：“同型”要求行数相同<strong>并且</strong>列数相同；
        2×2 与 2×3 不能加，2×3 与 3×2 也不能加——即使它们都有 6 个元素。同型是“位置能一一对应”的唯一保证。
      </p>

      <Definition label="定义 2.2.2" title="负矩阵与矩阵的减法">
        <p>
          设 <M>{String.raw`A=(a_{ij})`}</M> 是 <M>{String.raw`m\times n`}</M> 矩阵。称 <M>{String.raw`m\times n`}</M>{' '}
          矩阵 <M>{String.raw`(-a_{ij})`}</M> 为 <M>A</M> 的<strong>负矩阵</strong>，记作 <M>{String.raw`-A`}</M>。
          规定
        </p>
        <Eq>{String.raw`\begin{aligned}
A-B&=A+(-B),\\
(A-B)_{ij}&=a_{ij}-b_{ij}\quad(A,B\text{ 同型}).
\end{aligned}`}</Eq>
        <p>
          于是 <M>{String.raw`A+(-A)=O_{m\times n}`}</M>，其中 <M>{String.raw`O_{m\times n}`}</M>{' '}
          是与 <M>A</M> 同型的零矩阵；<M>{String.raw`A+O_{m\times n}=A`}</M>。减法不满足交换律：一般{' '}
          <M>{String.raw`A-B\ne B-A`}</M>，并且 <M>{String.raw`B-A=-(A-B)`}</M>。
        </p>
      </Definition>

      <p>
        注意：<M>{String.raw`-A`}</M> 是一个矩阵（把 <M>A</M> 的每个元素都变号），不是数；<M>{String.raw`A-B`}</M>{' '}
        也是一个矩阵。只有当 <M>A=B</M> 时才有 <M>{String.raw`A-B=O`}</M>；不要看到“减出 0”就以为结果是一个数 0。
      </p>

      <Theorem label="定理 2.2.1" title="矩阵加法的运算律">
        <p>
          设 <M>A,B,C</M> 都是 <M>{String.raw`m\times n`}</M> 矩阵，<M>O</M> 是 <M>{String.raw`m\times n`}</M>{' '}
          零矩阵，则
        </p>
        <ol>
          <li>
            <M>A+B=B+A</M>（交换律）；
          </li>
          <li>
            <M>(A+B)+C=A+(B+C)</M>（结合律）；
          </li>
          <li>
            <M>A+O=O+A=A</M>（零元）；
          </li>
          <li>
            <M>A+(-A)=(-A)+A=O</M>（负元）。
          </li>
        </ol>
        <p>
          <strong>证明</strong> 固定任意位置 <M>(i,j)</M>。由定义，<M>{String.raw`(A+B)_{ij}=a_{ij}+b_{ij}`}</M>，
          而 <M>{String.raw`a_{ij},b_{ij},c_{ij}`}</M> 都是实数。于是
        </p>
        <Eq>{String.raw`(A+B)_{ij}=a_{ij}+b_{ij}=b_{ij}+a_{ij}=(B+A)_{ij},`}</Eq>
        <p>每个位置都相等，故 <M>A+B=B+A</M>。同理，</p>
        <Eq>{String.raw`\begin{aligned}
[(A+B)+C]_{ij}&=(a_{ij}+b_{ij})+c_{ij}\\
&=a_{ij}+(b_{ij}+c_{ij})\\
&=[A+(B+C)]_{ij},
\end{aligned}`}</Eq>
        <p>
          由实数加法结合律得 (2)；(3)(4) 由 <M>{String.raw`a_{ij}+0=a_{ij}`}</M> 与{' '}
          <M>{String.raw`a_{ij}+(-a_{ij})=0`}</M> 逐位置得到。证毕。
        </p>
        <p>
          由 (4) 与 (2) 还能立刻得到一条常用的结论：若 <M>A+B=O</M>，在两边同时加上 <M>-A</M>，得{' '}
          <M>{String.raw`B=-A`}</M>。运算律成立的前提仍是同型：不同型的矩阵连和都没有定义，更谈不上交换、结合。
        </p>
      </Theorem>

      <h3>二、数与矩阵的乘法</h3>
      <p>
        还是那张 1 月的销量表 <M>{String.raw`M_1`}</M>。如果书店打算把 1 月的销量按 2 倍做一个保守预测，那么每个门店、每种书的数字都要乘 2：
      </p>
      <Eq>{String.raw`2M_1=2\begin{pmatrix}120&80\\90&110\end{pmatrix}
=\begin{pmatrix}240&160\\180&220\end{pmatrix}.`}</Eq>
      <p>
        结果仍是一张 2×2 的表：第 1 行第 2 列的 160 表示“甲门店 B 书的 2 倍量”。这里不是只把某一个数乘 2，也不是把整张表变成一个数，
        而是<strong>每个元素都乘同一个数</strong>。这个“数”在矩阵运算里称为标量，这种运算就叫数乘。
      </p>

      <Definition label="定义 2.2.3" title="数与矩阵的乘法">
        <p>
          设 <M>{String.raw`A=(a_{ij})`}</M> 是 <M>{String.raw`m\times n`}</M> 矩阵，<M>k</M> 是一个数（标量）。
          规定数 <M>k</M> 与矩阵 <M>A</M> 的乘积 <M>kA</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，其第{' '}
          <M>i</M> 行第 <M>j</M> 列的元素为 <M>{String.raw`k\,a_{ij}`}</M>，即
        </p>
        <Eq>{String.raw`kA=(k\,a_{ij})_{m\times n}
=\begin{pmatrix}
k a_{11}&\cdots&k a_{1n}\\
\vdots&&\vdots\\
k a_{m1}&\cdots&k a_{mn}
\end{pmatrix}.`}</Eq>
        <p>
          称 <M>kA</M> 为数 <M>k</M> 与矩阵 <M>A</M> 的<strong>数乘</strong>（也常写 <M>Ak</M>；因为 <M>k</M>{' '}
          是数，二者是同一个矩阵）。无论 <M>A</M> 是否方阵，<M>kA</M> 都有定义，且与 <M>A</M> 同型。
          特别地，<M>1A=A</M>，<M>{String.raw`0A=O_{m\times n}`}</M>，<M>(-1)A=-A</M>，<M>{String.raw`kO_{m\times n}=O_{m\times n}`}</M>。
        </p>
      </Definition>

      <p>
        现在可以回看定义 2.2.2：负矩阵正是 <M>{String.raw`-A=(-1)A`}</M>，于是 <M>{String.raw`A-B=A+(-1)B`}</M>。
        另外注意记号：<M>kA</M> 是“数 <M>k</M> 乘矩阵 <M>A</M>”，而 <M>{String.raw`A^k`}</M> 表示“<M>k</M> 个 <M>A</M> 相乘”，
        后者要等下一半学了矩阵乘法才有定义。现在不要写出 <M>{String.raw`A^2`}</M> 并把它当成数乘。
      </p>

      <Theorem label="定理 2.2.2" title="数乘的运算律">
        <p>
          设 <M>A,B</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，<M>k,l</M> 为任意数，<M>O</M> 为{' '}
          <M>{String.raw`m\times n`}</M> 零矩阵，则
        </p>
        <ol>
          <li>
            <M>(kl)A=k(lA)</M>；
          </li>
          <li>
            <M>(k+l)A=kA+lA</M>；
          </li>
          <li>
            <M>k(A+B)=kA+kB</M>；
          </li>
          <li>
            <M>1A=A</M>，<M>0A=O</M>，<M>(-1)A=-A</M>，<M>kO=O</M>。
          </li>
        </ol>
        <p>
          <strong>证明</strong> 仍逐位置验证。以 (3) 为例，固定 <M>(i,j)</M>：
        </p>
        <Eq>{String.raw`\begin{aligned}
[k(A+B)]_{ij}&=k(a_{ij}+b_{ij})\\
&=k a_{ij}+k b_{ij}=(kA)_{ij}+(kB)_{ij}.
\end{aligned}`}</Eq>
        <p>
          由实数乘法对加法的分配律，两边每个位置相等，故 <M>k(A+B)=kA+kB</M>。其余各条同样由{' '}
          <M>{String.raw`(kl)a_{ij}=k(l a_{ij})`}</M>、<M>{String.raw`(k+l)a_{ij}=k a_{ij}+l a_{ij}`}</M> 逐位置得到。
          证毕。
        </p>
      </Theorem>

      <p>
        有了运算律，矩阵的线性运算就可以像多项式一样整理（前提是参与运算的矩阵同型）。例如
      </p>
      <Eq>{String.raw`\begin{aligned}
2(A+B)-3(A-B)&=2A+2B-3A+3B\\
&=-A+5B.
\end{aligned}`}</Eq>
      <p>
        这里每一步都只是交换、结合、分配与数乘的结合律，没有用到任何“矩阵乘法交换”之类的假设——矩阵乘法还没学，
        我们只用已经证明过的加法与数乘运算律。
      </p>

      <Definition label="定义 2.2.4" title="线性运算与线性组合">
        <p>
          矩阵的加法与数乘统称为矩阵的<strong>线性运算</strong>。设 <M>{String.raw`A_1,A_2,\ldots,A_s`}</M>{' '}
          是同型矩阵，<M>{String.raw`k_1,k_2,\ldots,k_s`}</M> 是数，则
        </p>
        <Eq>{String.raw`k_1A_1+k_2A_2+\cdots+k_sA_s`}</Eq>
        <p>
          称为 <M>{String.raw`A_1,\ldots,A_s`}</M> 的一个<strong>线性组合</strong>，<M>{String.raw`k_1,\ldots,k_s`}</M>{' '}
          称为组合系数。线性组合的结果仍与各 <M>{String.raw`A_i`}</M> 同型。
        </p>
      </Definition>

      <p>
        例如 <M>{String.raw`2A-3B`}</M> 是 <M>A,B</M> 的线性组合（系数为 <M>2,-3</M>），
        <M>{String.raw`2A+B`}</M> 的系数是 <M>2,1</M>。线性组合是后面矩阵乘法、方程组与向量空间的核心语言：
        下一半会看到，矩阵乘积 <M>AB</M> 的每一列都是 <M>A</M> 的列向量的线性组合；而例 2.7 中的{' '}
        <M>{String.raw`2X+A=B`}</M>，本质上是把矩阵 <M>X</M> 用已知矩阵线性表示。
      </p>

      <Insight title="为什么线性运算可以“逐位置”定义">
        <p>
          因为矩阵是表，两张同型的表“合起来”最自然的方式就是同一位置对同一位置；一张表“整体缩放”最自然的方式就是每个数都乘同一个倍数。
          这样定义后，实数的交换律、结合律、分配律可以逐位置“继承”，计算规律与普通数完全平行。
          从变换的角度看也合理：两个变换叠加，像相加；变换整体放大 <M>k</M> 倍，像也乘 <M>k</M>。
          到了下一半，矩阵乘法也是用这里的加法与数乘“拼”出来的——行乘列的结果，正是一串乘积之和。
        </p>
      </Insight>

      <p>
        把加法与数乘的规则放在一张图里看：它们都只发生在“同一位置”上。同型才能加，对应位置相加；数乘则把每个位置都乘 <M>k</M>。
      </p>

      <Figure
        label="图 2.3"
        caption={
          <>
            矩阵的加法与数乘都是逐元素进行的。最上：同型矩阵对应位置相加，突出{' '}
            <M>{String.raw`c_{22}=a_{22}+b_{22}=3+5=8`}</M>；中间：2×2 与 2×3 不同型，
            <M>{String.raw`A+D`}</M> 没有定义，2×3 与 3×2 虽然元素个数相同也不能相加；最下：数乘 <M>kA</M>{' '}
            把每个元素都乘 <M>k</M>，这里 <M>k=3</M>，突出 <M>{String.raw`(3A)_{12}=3\times(-1)=-3`}</M>。
          </>
        }
      >
        <ElementwiseOpsFigure />
      </Figure>

      <h3>三、两个容易混的式子：|kA| 与 k|A|、|A+B| 与 |A|+|B|</h3>
      <p>
        加法与数乘都是“逐元素”的；但行列式不是逐元素的。把矩阵运算与第一章的行列式放在一起，最容易出错的是下面两类式子。
        它们不是新知识，而是第一章的性质在矩阵记号下的“再认识”。
      </p>
      <p>
        <strong>第一，<M>{String.raw`|kA|`}</M> 与 <M>{String.raw`k|A|`}</M> 不是一回事。</strong>
        第一章推论 1.3.1 已经证明：若 <M>A</M> 是 <M>n</M> 阶方阵、<M>k</M> 为常数，则
      </p>
      <Eq>{String.raw`|kA|=k^n|A|.`}</Eq>
      <p>
        用矩阵数乘的语言再看一遍：<M>kA</M> 是把 <M>A</M> 的<strong>每一个元素</strong>都乘 <M>k</M>，
        也就是<strong>每一行</strong>都乘 <M>k</M>。按行列式“某一行乘 <M>k</M>，行列式乘 <M>k</M>”的性质，
        <M>n</M> 行各提出一个 <M>k</M>，共提 <M>n</M> 次，所以得到 <M>{String.raw`k^n|A|`}</M>，而不是{' '}
        <M>{String.raw`k|A|`}</M>。
      </p>
      <p>
        <M>{String.raw`k|A|`}</M> 只是把数 <M>k</M> 乘到“行列式这个数”上；<M>{String.raw`|kA|`}</M>{' '}
        是先做矩阵数乘、再对结果取行列式。取 <M>{String.raw`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>：
        <M>{String.raw`|A|=1\cdot 4-2\cdot 3=-2`}</M>；
        <M>{String.raw`2A=\begin{pmatrix}2&4\\6&8\end{pmatrix}`}</M>，
        <M>{String.raw`|2A|=2\cdot 8-4\cdot 6=-8=2^2|A|`}</M>，而 <M>{String.raw`2|A|=-4`}</M>。请把{' '}
        <M>kA</M>（矩阵）、<M>{String.raw`|kA|`}</M>（数）与 <M>{String.raw`k|A|`}</M>（数，且一般不同）分清楚。
      </p>
      <p>
        <strong>第二，<M>{String.raw`|A+B|`}</M> 一般不等于 <M>{String.raw`|A|+|B|`}</M>。</strong>
        行列式对<strong>每一行</strong>分别线性，但不是“把两个矩阵逐元素相加，再把两个行列式相加”。取
      </p>
      <Eq>{String.raw`A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad B=\begin{pmatrix}0&0\\0&1\end{pmatrix},`}</Eq>
      <p>
        则 <M>{String.raw`|A|=|B|=0`}</M>，但 <M>{String.raw`A+B=E_2`}</M>，<M>{String.raw`|A+B|=1`}</M>；
        再取 <M>{String.raw`A=B=E_2`}</M>，则 <M>{String.raw`|A+B|=|2E_2|=4`}</M>，而{' '}
        <M>{String.raw`|A|+|B|=2`}</M>。两个例子都说明 <M>{String.raw`|A+B|\ne|A|+|B|`}</M>。
      </p>
      <p>
        第一章的“按行（列）拆分”说的是：若某一行（列）的元素是两组数之和，可以把这一行（列）拆成两个行列式之和，
        其余行（列）保持不变。它作用在“一行”上，不是把两个矩阵的行列式直接相加。遇到 <M>{String.raw`|A+B|`}</M>，
        正确的做法是先把 <M>A+B</M> 算出来，再对方阵取行列式；不要拆成 <M>{String.raw`|A|+|B|`}</M>。
      </p>
      <p>
        至于矩阵乘积的行列式，下一节 §2.3 会看到 <M>{String.raw`|AB|=|A||B|`}</M>——那是另一条性质，
        不要与 <M>{String.raw`|A+B|`}</M> 混淆。记住一个总原则：<strong>矩阵的线性运算逐元素，行列式是方阵的读数</strong>，
        两者不是同一种“加法”。
      </p>

      <h3>四、例题：从逐项计算到含参数与实际数据</h3>
      <p>
        五道题从最直接的加减、数乘，走到含参数、实际数据以及与行列式的对比。动笔前先做两件事：<strong>看型</strong>；
        <strong>标出对应位置</strong>。
      </p>

      <Example
        label="例 2.5"
        title="同型矩阵的加法与减法"
        tag="基础"
        problem={
          <>
            <p>
              设{' '}
              <M>{String.raw`A=\begin{pmatrix}2&-1\\3&0\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}0&4\\-2&5\end{pmatrix}`}</M>，
              <M>{String.raw`C=\begin{pmatrix}1&2\\3&4\\5&6\end{pmatrix}`}</M>。求：
            </p>
            <p>（1）<M>A+B</M>；（2）<M>A-B</M> 与 <M>B-A</M>；（3）<M>A+C</M> 是否有定义？为什么？</p>
          </>
        }
        idea={
          <>
            <M>A,B</M> 都是 2×2，同型，可以加减；逐位置相加减。减法用 <M>{String.raw`A-B=A+(-B)`}</M>。
            <M>C</M> 是 3×2，与 <M>A</M> 不同型，先判断型再动手。
          </>
        }
        solution={
          <>
            <p>（1）对应位置相加：</p>
            <Eq>{String.raw`A+B=\begin{pmatrix}2+0&-1+4\\3+(-2)&0+5\end{pmatrix}
=\begin{pmatrix}2&3\\1&5\end{pmatrix}.`}</Eq>
            <p>（2）先写出 <M>{String.raw`-B=\begin{pmatrix}0&-4\\2&-5\end{pmatrix}`}</M>，再逐位置相加：</p>
            <Eq>{String.raw`\begin{aligned}
A-B&=A+(-B)\\
&=\begin{pmatrix}2+0&-1+(-4)\\3+2&0+(-5)\end{pmatrix}
=\begin{pmatrix}2&-5\\5&-5\end{pmatrix},
\end{aligned}`}</Eq>
            <p>而 <M>B-A</M> 逐位置相减：</p>
            <Eq>{String.raw`\begin{pmatrix}0-2&4-(-1)\\-2-3&5-0\end{pmatrix}
=\begin{pmatrix}-2&5\\-5&5\end{pmatrix}.`}</Eq>
            <p>
              可见 <M>{String.raw`A-B\ne B-A`}</M>，而且 <M>{String.raw`B-A=-(A-B)`}</M>：
              <M>{String.raw`A-B`}</M> 与 <M>{String.raw`B-A`}</M> 的对应元素互为相反数，这与实数减法一致。
            </p>
            <p>
              （3）<M>A</M> 是 2×2 矩阵，<M>C</M> 是 3×2 矩阵，行数不同，二者不同型，所以 <M>A+C</M> 没有定义。
              注意它们列数都是 2，但加法要求行数、列数<strong>都</strong>相同。
            </p>
          </>
        }
        keyPoint={
          <>
            减法先化为加负矩阵：<M>{String.raw`A-B=A+(-B)`}</M>；<M>{String.raw`A-B`}</M> 与 <M>{String.raw`B-A`}</M>{' '}
            互为相反矩阵，一般不相等；加法前先核对型，行数、列数缺一不可。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`A-B`}</M> 写成 <M>{String.raw`B-A`}</M>；做减法时只给 <M>B</M> 的部分元素变号；
            看到 <M>C</M> 也有 2 列就以为能与 <M>A</M> 相加。
          </>
        }
        method={<>先看型 → 若同型，逐位置相加减 → 用 <M>{String.raw`B-A=-(A-B)`}</M> 检查符号。</>}
      />

      <Example
        label="例 2.6"
        title="数与矩阵的乘法与线性组合"
        tag="基础"
        problem={
          <>
            设{' '}
            <M>{String.raw`A=\begin{pmatrix}2&-1\\0&3\\4&-2\end{pmatrix}`}</M>，
            <M>{String.raw`B=\begin{pmatrix}1&2\\-1&0\\3&-1\end{pmatrix}`}</M>。求 <M>3A</M>、<M>{String.raw`-2B`}</M>{' '}
            与 <M>{String.raw`3A-2B`}</M>。
          </>
        }
        idea={
          <>
            数乘是每个元素都乘 <M>k</M>；<M>{String.raw`3A-2B`}</M> 是 <M>A,B</M> 的线性组合，先分别数乘，再逐位置相减。
            三个结果都应是 3×2 矩阵。
          </>
        }
        solution={
          <>
            <Eq>{String.raw`3A=3\begin{pmatrix}2&-1\\0&3\\4&-2\end{pmatrix}
=\begin{pmatrix}6&-3\\0&9\\12&-6\end{pmatrix},`}</Eq>
            <Eq>{String.raw`-2B=\begin{pmatrix}-2&-4\\2&0\\-6&2\end{pmatrix}.`}</Eq>
            <p>再逐位置相加 <M>{String.raw`3A+(-2B)`}</M>：</p>
            <Eq>{String.raw`3A-2B=\begin{pmatrix}6-2&-3-4\\0+2&9-0\\12-6&-6-2\end{pmatrix}
=\begin{pmatrix}4&-7\\2&9\\6&-4\end{pmatrix}.`}</Eq>
            <p>
              逐项核对：<M>{String.raw`3\cdot 2-2\cdot 1=4`}</M>，<M>{String.raw`3\cdot(-1)-2\cdot 2=-7`}</M>，
              <M>{String.raw`3\cdot 0-2\cdot(-1)=2`}</M>，<M>{String.raw`3\cdot 3-2\cdot 0=9`}</M>，
              <M>{String.raw`3\cdot 4-2\cdot 3=6`}</M>，<M>{String.raw`3\cdot(-2)-2\cdot(-1)=-4`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            数乘是“每个元素都乘 <M>k</M>”，行、列一个不落；<M>{String.raw`3A-2B`}</M> 是线性组合，系数{' '}
            <M>3</M>、<M>{String.raw`-2`}</M>，其中 <M>{String.raw`-2`}</M> 只作用于 <M>B</M>。
          </>
        }
        pitfall={
          <>
            只乘主对角线或只乘第一行；把 <M>{String.raw`3A-2B`}</M> 误算成 <M>{String.raw`3(A-2B)`}</M>{' '}
            （那是 <M>{String.raw`3A-6B`}</M>）；忘记 <M>{String.raw`-2B`}</M> 的每个元素都要变号并乘 2。
          </>
        }
        method={<>先分别数乘 → 再逐位置相减 → 用“每个位置都乘到、每个元素都变号”检查。</>}
      />

      <Example
        label="例 2.7"
        title="含参数的线性运算与简单矩阵方程"
        tag="高频"
        problem={
          <>
            <p>
              （1）设{' '}
              <M>{String.raw`A=\begin{pmatrix}x&2\\-1&y\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}3&1\\2&-2\end{pmatrix}`}</M>，且{' '}
              <M>{String.raw`2A+B=\begin{pmatrix}11&5\\0&2\end{pmatrix}`}</M>，求 <M>x,y</M>；
            </p>
            <p>（2）在（1）的结果下，求矩阵 <M>X</M>，使 <M>{String.raw`2X+A=B`}</M>。</p>
          </>
        }
        idea={
          <>
            （1）先把 <M>{String.raw`2A+B`}</M> 算成含参数的 2×2 矩阵，再与已知矩阵逐位置比较。（2）把矩阵方程移项，
            得 <M>{String.raw`2X=B-A`}</M>，再两边乘 <M>{String.raw`\dfrac12`}</M>（数乘每个元素）。
          </>
        }
        solution={
          <>
            <p>（1）先算左边：</p>
            <Eq>{String.raw`\begin{aligned}
2A+B&=\begin{pmatrix}2x&4\\-2&2y\end{pmatrix}+\begin{pmatrix}3&1\\2&-2\end{pmatrix}\\
&=\begin{pmatrix}2x+3&5\\0&2y-2\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              与 <M>{String.raw`\begin{pmatrix}11&5\\0&2\end{pmatrix}`}</M> 逐位置比较：
              <M>{String.raw`2x+3=11`}</M>，得 <M>x=4</M>；<M>{String.raw`2y-2=2`}</M>，得 <M>y=2</M>。
              另两个位置 <M>5=5</M>、<M>0=0</M> 自动成立，检验通过。
            </p>
            <p>（2）把 <M>x=4,y=2</M> 代回，得 <M>{String.raw`A=\begin{pmatrix}4&2\\-1&2\end{pmatrix}`}</M>。由</p>
            <Eq>{String.raw`2X+A=B\quad\Longrightarrow\quad 2X=B-A,`}</Eq>
            <p>得</p>
            <Eq>{String.raw`\begin{aligned}
B-A&=\begin{pmatrix}3-4&1-2\\2-(-1)&-2-2\end{pmatrix}\\
&=\begin{pmatrix}-1&-1\\3&-4\end{pmatrix},
\end{aligned}`}</Eq>
            <Eq>{String.raw`\begin{aligned}
X&=\frac12(B-A)=\frac12\begin{pmatrix}-1&-1\\3&-4\end{pmatrix}\\
&=\begin{pmatrix}-\frac12&-\frac12\\[2pt]\frac32&-2\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              检验：<M>{String.raw`2X=\begin{pmatrix}-1&-1\\3&-4\end{pmatrix}`}</M>，所以
            </p>
            <Eq>{String.raw`\begin{aligned}
2X+A&=\begin{pmatrix}-1&-1\\3&-4\end{pmatrix}+\begin{pmatrix}4&2\\-1&2\end{pmatrix}\\
&=\begin{pmatrix}3&1\\2&-2\end{pmatrix}=B,
\end{aligned}`}</Eq>
            <p>成立。</p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`2A+B`}</M> 是 <M>A,B</M> 的线性组合，先算成含参数的矩阵，再逐位置比较；
            解矩阵方程时先移项、合并，再用数乘（乘 <M>{String.raw`\dfrac12`}</M>）作用于每一个元素。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`2A`}</M> 中的 2 只乘部分元素；只比较对角线位置而漏掉非对角位置的检验；
            把 <M>{String.raw`X=(B-A)/2`}</M> 误写成只把 <M>{String.raw`B-A`}</M> 的某一个元素除以 2；
            或者把 <M>{String.raw`2X+A=B`}</M> 误移项为 <M>{String.raw`2X=A-B`}</M>。
          </>
        }
        method={<>线性组合先算成矩阵 → 逐位置比较解参数 → 代回检验；解矩阵方程：移项 → 合并 → 数乘系数。</>}
      />

      <Example
        label="例 2.8"
        title="用矩阵记录两个月的数据：合计、增量与预测"
        tag="建模"
        problem={
          <>
            <p>
              某果园甲、乙两个园区 2025、2026 年采摘苹果、梨的产量（单位：吨）如下表：
            </p>
            <div className="table-scroll">
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th>园区</th>
                    <th>2025 苹果</th>
                    <th>2025 梨</th>
                    <th>2026 苹果</th>
                    <th>2026 梨</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>甲</td>
                    <td>12</td>
                    <td>8</td>
                    <td>15</td>
                    <td>7</td>
                  </tr>
                  <tr>
                    <td>乙</td>
                    <td>9</td>
                    <td>11</td>
                    <td>10</td>
                    <td>13</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              （1）分别写出 2025 年与 2026 年的产量矩阵 <M>{String.raw`M_{2025}`}</M>、<M>{String.raw`M_{2026}`}</M>，
              约定行表示园区（甲、乙）、列表示水果（苹果、梨），并说明 <M>{String.raw`M_{2025}`}</M> 中{' '}
              <M>{String.raw`m_{21}`}</M> 与 <M>{String.raw`m_{12}`}</M> 的实际含义；
            </p>
            <p>（2）求两年合计矩阵 <M>{String.raw`M_{2025}+M_{2026}`}</M>，并解释其中第 2 行第 2 列元素的实际含义；</p>
            <p>
              （3）求 2026 年相对 2025 年的增量矩阵 <M>{String.raw`M_{2026}-M_{2025}`}</M>；哪个元素为负？
              它的实际含义是什么？
            </p>
            <p>（4）若 2027 年按 2026 年的 1.5 倍规划，求规划矩阵。</p>
          </>
        }
        idea={
          <>
            合计对应加法，增量对应减法，按比例规划对应数乘。关键是先约定好行列含义；每个结果都要能回到实际背景解释，
            负号表示“减少”。
          </>
        }
        solution={
          <>
            <p>
              （1）由表，行表示园区、列表示水果：
            </p>
            <Eq>{String.raw`M_{2025}=\begin{pmatrix}12&8\\9&11\end{pmatrix},\qquad
M_{2026}=\begin{pmatrix}15&7\\10&13\end{pmatrix}.`}</Eq>
            <p>
              两者都是 2×2 矩阵。在 <M>{String.raw`M_{2025}`}</M> 中，<M>{String.raw`m_{21}=9`}</M> 表示
              “2025 年乙园区苹果产量 9 吨”；<M>{String.raw`m_{12}=8`}</M> 表示“2025 年甲园区梨产量 8 吨”。
            </p>
            <p>（2）对应位置相加：</p>
            <Eq>{String.raw`\begin{aligned}
M_{2025}+M_{2026}&=\begin{pmatrix}12+15&8+7\\9+10&11+13\end{pmatrix}\\
&=\begin{pmatrix}27&15\\19&24\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              第 2 行第 2 列的元素是 24，表示“乙园区两年梨的产量合计 24 吨”。
            </p>
            <p>（3）对应位置相减：</p>
            <Eq>{String.raw`\begin{aligned}
M_{2026}-M_{2025}&=\begin{pmatrix}15-12&7-8\\10-9&13-11\end{pmatrix}\\
&=\begin{pmatrix}3&-1\\1&2\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              <M>{String.raw`(1,2)`}</M> 位置的元素是 <M>{String.raw`-1`}</M>，表示“甲园区梨的产量 2026 年比 2025 年减少 1 吨”；
              其余三个元素为正，分别表示甲园区苹果增产 3 吨、乙园区苹果增产 1 吨、乙园区梨增产 2 吨。
            </p>
            <p>（4）按 2026 年的 1.5 倍规划，即数乘每个元素：</p>
            <Eq>{String.raw`1.5\,M_{2026}=1.5\begin{pmatrix}15&7\\10&13\end{pmatrix}
=\begin{pmatrix}22.5&10.5\\15&19.5\end{pmatrix}.`}</Eq>
            <p>
              即规划 2027 年甲园区苹果 22.5 吨、梨 10.5 吨，乙园区苹果 15 吨、梨 19.5 吨。
            </p>
          </>
        }
        keyPoint={
          <>
            同一个表格的合计、增量、按比例缩放，分别对应矩阵的加法、减法、数乘；只有行列含义一致、矩阵同型，才能直接算。
            负元素表示“减少”，是实际信息，不是算错。
          </>
        }
        pitfall={
          <>
            把不同年份、不同园区或不同水果错位相加；预测时乘错矩阵（应按 2026 年的 <M>{String.raw`M_{2026}`}</M> 乘 1.5）；
            1.5 倍只乘了部分元素；把增量矩阵的负号丢掉。
          </>
        }
        method={<>先约定行列含义 → 写两期矩阵 → 合计用加法、增量用减法、按比例用数乘 → 带单位解释每个元素（尤其负号）。</>}
      />

      <Example
        label="例 2.9"
        title="运算律与行列式：|kA| 不是 k|A|"
        tag="考试风格"
        problem={
          <>
            <p>
              设{' '}
              <M>{String.raw`A=\begin{pmatrix}1&-2\\3&2\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}2&1\\-1&4\end{pmatrix}`}</M>，<M>k=3</M>。
            </p>
            <p>（1）验证 <M>{String.raw`k(A+B)=kA+kB`}</M>；</p>
            <p>
              （2）计算 <M>{String.raw`|A|`}</M>、<M>{String.raw`|3A|`}</M>、<M>{String.raw`3|A|`}</M>，
              比较并说明 <M>n</M> 阶方阵的 <M>{String.raw`|kA|`}</M> 与 <M>{String.raw`k|A|`}</M> 的关系；
            </p>
            <p>（3）计算 <M>{String.raw`|A+B|`}</M> 与 <M>{String.raw`|A|+|B|`}</M>，能得出什么结论？</p>
          </>
        }
        idea={
          <>
            第（1）问按运算律逐项算；第（2）问先算矩阵 <M>3A</M> 再取行列式，与数 <M>{String.raw`3|A|`}</M> 对照；
            第（3）问先算 <M>A+B</M> 再取行列式，不要拆开。
          </>
        }
        solution={
          <>
            <p>（1）先算 <M>A+B</M>，再数乘；另一边分别数乘后相加：</p>
            <Eq>{String.raw`A+B=\begin{pmatrix}1+2&-2+1\\3+(-1)&2+4\end{pmatrix}
=\begin{pmatrix}3&-1\\2&6\end{pmatrix},`}</Eq>
            <Eq>{String.raw`3(A+B)=3\begin{pmatrix}3&-1\\2&6\end{pmatrix}
=\begin{pmatrix}9&-3\\6&18\end{pmatrix}.`}</Eq>
            <Eq>{String.raw`3A=\begin{pmatrix}3&-6\\9&6\end{pmatrix},\qquad
3B=\begin{pmatrix}6&3\\-3&12\end{pmatrix},`}</Eq>
            <Eq>{String.raw`3A+3B=\begin{pmatrix}9&-3\\6&18\end{pmatrix}.`}</Eq>
            <p>
              所以 <M>{String.raw`3(A+B)=3A+3B`}</M>，验证了分配律。
            </p>
            <p>（2）先算 <M>{String.raw`|A|`}</M> 与 <M>3A</M>：</p>
            <Eq>{String.raw`|A|=1\cdot 2-(-2)\cdot 3=2+6=8,`}</Eq>
            <Eq>{String.raw`3A=\begin{pmatrix}3&-6\\9&6\end{pmatrix},`}</Eq>
            <Eq>{String.raw`|3A|=3\cdot 6-(-6)\cdot 9=18+54=72,`}</Eq>
            <Eq>{String.raw`3|A|=3\cdot 8=24.`}</Eq>
            <p>
              可见 <M>{String.raw`|3A|=72\ne 24=3|A|`}</M>，而 <M>{String.raw`3^2|A|=9\cdot 8=72`}</M>。
              一般地，<M>n</M> 阶方阵 <M>A</M> 满足 <M>{String.raw`|kA|=k^n|A|`}</M>：
              <M>kA</M> 是每一行都乘 <M>k</M>，<M>n</M> 行共提 <M>n</M> 个 <M>k</M>。而 <M>{String.raw`k|A|`}</M>{' '}
              只是把数 <M>k</M> 乘到行列式上，二者一般不同。
            </p>
            <p>
              （3）由（1）已得 <M>{String.raw`A+B=\begin{pmatrix}3&-1\\2&6\end{pmatrix}`}</M>，所以
            </p>
            <Eq>{String.raw`|A+B|=3\cdot 6-(-1)\cdot 2=18+2=20.`}</Eq>
            <p>
              又 <M>{String.raw`|B|=2\cdot 4-1\cdot(-1)=8+1=9`}</M>，所以{' '}
              <M>{String.raw`|A|+|B|=8+9=17`}</M>。比较得 <M>{String.raw`|A+B|=20\ne 17=|A|+|B|`}</M>。
              因此一般不能把 <M>{String.raw`|A+B|`}</M> 拆成 <M>{String.raw`|A|+|B|`}</M>；对矩阵加法，必须先算 <M>A+B</M>，
              再取行列式。
            </p>
          </>
        }
        keyPoint={
          <>
            矩阵的线性运算逐元素；行列式是方阵的“读数”，不是逐元素的。对 <M>n</M> 阶方阵，<M>{String.raw`|kA|=k^n|A|`}</M>，
            一般 <M>{String.raw`|kA|\ne k|A|`}</M>；一般 <M>{String.raw`|A+B|\ne|A|+|B|`}</M>。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`|3A|`}</M> 算成 <M>{String.raw`3|A|`}</M>；把 <M>{String.raw`|A+B|`}</M> 拆成{' '}
            <M>{String.raw`|A|+|B|`}</M>；把这里的“拆不开”与第一章“按一行（列）拆分”混为一谈——后者只拆一行（列），
            其余行（列）不变。
          </>
        }
        method={<>先算矩阵（加法/数乘），再取行列式；遇到 <M>{String.raw`|kA|`}</M> 先数阶数 <M>n</M>；遇到{' '}
          <M>{String.raw`|A+B|`}</M> 先算 <M>A+B</M>，不要拆。</>}
      />

      <p>
        加法和数乘的规则都不难，难在“不重不漏、位置对应”。到实验 2.2 里，选好 <M>A</M>、<M>B</M> 的型号与元素，
        切换加法、减法、数乘，观察每个位置怎样对应；如果两个矩阵不同型，实验会直接告诉你“不能相加”。
        先自己在纸上算，再进实验核对。实验里还有一个“转置”页签，等下一半学完矩阵的转置再回来试；现在先不管它。
      </p>
      <MatrixOpsLab />
      <p>
        试完实验，再回答一次：加法要求什么？数乘对每个元素做了什么？不同型时为什么不能“硬加”？
      </p>

      <ExamNote title="同型、逐元素与行列式：加法/数乘的三条底线">
        <p>
          <strong>第一，先对型号。</strong>只有同型矩阵才能相加、相减，结果仍与它们同型；<M>kA</M> 对任意{' '}
          <M>{String.raw`m\times n`}</M> 矩阵都有定义，且与 <M>A</M> 同型。答题时先写一句“<M>A,B</M> 都是{' '}
          <M>{String.raw`m\times n`}</M> 矩阵，所以 <M>{String.raw`A\pm B`}</M> 有意义”，这既是严谨，也是步骤分。
          不要跳过型直接算；2×3 与 3×2 元素个数相同也不能相加。
        </p>
        <p>
          <strong>第二，逐元素，一个不落。</strong><M>kA</M> 是每个元素都乘 <M>k</M>，不是只乘第一行或主对角线；
          <M>{String.raw`A-B=A+(-B)`}</M> 中 <M>-B</M> 的每个元素都要变号；<M>{String.raw`A+B=O`}</M> 可推出{' '}
          <M>{String.raw`B=-A`}</M>。运算律可以用来整理表达式，例如 <M>{String.raw`2(A+B)-3(A-B)=-A+5B`}</M>。
          另外，<M>kA</M> 是数乘，<M>{String.raw`A^k`}</M> 是 <M>k</M> 个 <M>A</M> 相乘（下一半才定义），不要混写。
        </p>
        <p>
          <strong>第三，分清矩阵运算与行列式。</strong><M>kA</M> 是矩阵，<M>{String.raw`|kA|`}</M> 与{' '}
          <M>{String.raw`k|A|`}</M> 都是数；<M>n</M> 阶方阵 <M>{String.raw`|kA|=k^n|A|`}</M>，不是{' '}
          <M>{String.raw`k|A|`}</M>；一般 <M>{String.raw`|A+B|\ne|A|+|B|`}</M>；行列式只对方阵有定义。
          第一章的按行（列）拆分只拆“一行（列）”，不是把两个矩阵的行列式相加。
        </p>
        <div className="table-scroll">
          <table className="editorial-table">
            <thead>
              <tr>
                <th>题目出现</th>
                <th>先想</th>
                <th>落点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <M>{String.raw`A\pm B`}</M>
                </td>
                <td>是否同型；结果仍同型，对应位置相加减</td>
                <td>定义 2.2.1、2.2.2</td>
              </tr>
              <tr>
                <td>
                  <M>kA</M> 或 <M>{String.raw`2A-3B`}</M>
                </td>
                <td>每个元素乘 <M>k</M>；线性组合</td>
                <td>定义 2.2.3、2.2.4</td>
              </tr>
              <tr>
                <td>
                  <M>{String.raw`2A+B=C`}</M> 求参数或 <M>X</M>
                </td>
                <td>先算含参数的矩阵，再逐位置比较；移项后两边数乘</td>
                <td>例 2.7；定理 2.2.1、2.2.2</td>
              </tr>
              <tr>
                <td>
                  <M>{String.raw`|kA|`}</M>
                </td>
                <td>
                  先看阶数 <M>n</M>，用 <M>{String.raw`|kA|=k^n|A|`}</M>
                </td>
                <td>第一章推论 1.3.1；例 2.9</td>
              </tr>
              <tr>
                <td>
                  <M>{String.raw`|A+B|`}</M>
                </td>
                <td>先算 <M>A+B</M> 再取行列式，不能拆</td>
                <td>例 2.9</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ExamNote>

      <Pitfall title="这些错误，加法与数乘时最常见">
        <ul>
          <li>
            <strong>不同型硬加、硬减。</strong>2×2 与 2×3 不能加；2×3 与 3×2 元素个数相同也不能加。
            “同型”要求行数、列数分别相同，不是“元素个数相同”。
          </li>
          <li>
            <strong>数乘只乘一部分。</strong><M>kA</M> 是每个元素都乘 <M>k</M>，不是只乘第一行、只乘主对角线或只乘某个元素；
            <M>k(A+B)</M> 中 <M>k</M> 也要乘到 <M>B</M>。
          </li>
          <li>
            <strong>减法方向与符号。</strong><M>{String.raw`A-B\ne B-A`}</M>，且 <M>{String.raw`B-A=-(A-B)`}</M>；
            不要把 <M>{String.raw`2A-B`}</M> 写成 <M>{String.raw`2(A-B)`}</M>，也不要把 <M>{String.raw`2X+A=B`}</M>{' '}
            移项成 <M>{String.raw`2X=A-B`}</M>。
          </li>
          <li>
            <strong>行列式与数乘混用。</strong><M>{String.raw`|kA|=k^n|A|`}</M> 不是 <M>{String.raw`k|A|`}</M>；
            <M>{String.raw`|A+B|`}</M> 不能拆成 <M>{String.raw`|A|+|B|`}</M>；<M>kA</M> 与 <M>{String.raw`|kA|`}</M>{' '}
            一个是矩阵、一个是数。
          </li>
          <li>
            <strong>符号混用。</strong><M>kA</M> 是数乘，<M>{String.raw`A^k`}</M> 是矩阵的幂（下一半才定义）；现在不要把 <M>kA</M>{' '}
            写成 <M>{String.raw`A^k`}</M> 或 <M>{String.raw`A\cdot k`}</M> 的“矩阵乘积”。
          </li>
        </ul>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          下一半，我们会让矩阵与矩阵相乘。它<strong>不是</strong>逐元素相乘，而是“行乘列”：乘积的每个元素是一串乘积之和。
          但请注意，那一串乘积之和，正是本节反复练习的<strong>数乘</strong>与<strong>加法</strong>：每一项是数乘，加起来是加法。
          运算律也会继续发挥作用：分配律 <M>A(B+C)=AB+AC</M> 的证明，最后仍要回到逐位置的加法与数乘。
          而“先看型”的习惯会升级为“看维数是否匹配”：<M>{String.raw`(m\times s)(s\times n)=m\times n`}</M>。
        </p>
        <p>
          §2.3 的逆矩阵会大量使用本节的记号：单位矩阵 <M>E</M>、零矩阵 <M>O</M>、负矩阵 <M>{String.raw`-A`}</M>；
          例 2.7 里的 <M>{String.raw`2X+A=B`}</M> 会推广成 <M>{String.raw`AX+B=C`}</M>、<M>{String.raw`AXB=C`}</M>{' '}
          等矩阵方程，求解时仍要先移项、再在两边同乘逆矩阵（左右顺序要小心）。另外，<M>kA</M> 的逆矩阵是{' '}
          <M>{String.raw`(kA)^{-1}=k^{-1}A^{-1}`}</M>（<M>{String.raw`k\ne 0`}</M> 且 <M>A</M> 可逆）——现在只需知道，
          数乘的 <M>k</M> 会以 <M>{String.raw`k^{-1}`}</M> 的形式出现在逆里。§2.4 分块矩阵的加法与数乘，仍是逐块、逐元素进行；
          §2.5 的秩也有 <M>{String.raw`r(kA)=r(A)`}</M>（<M>{String.raw`k\ne 0`}</M>）与{' '}
          <M>{String.raw`r(A+B)\le r(A)+r(B)`}</M> 这类与线性运算相关的性质。
        </p>
        <p>
          从几何上看，数乘 <M>kA</M> 是把变换在每个方向上的作用整体放大 <M>k</M> 倍，而 <M>{String.raw`|kA|=k^n|A|`}</M>{' '}
          正是“每个方向都放大 <M>k</M> 倍，<M>n</M> 维体积放大 <M>{String.raw`k^n`}</M> 倍”的代数表达；
          <M>{String.raw`|A+B|`}</M> 不能拆成 <M>{String.raw`|A|+|B|`}</M>，则说明面积的伸缩不是逐元素相加的。
          第一章的几何直觉与第二章的矩阵运算，在这里第一次对上了话。
        </p>
      </Connection>

      <KeyTakeaway
        title="带走这一点 · 加法与数乘"
        points={[
          <>
            同型才能加减：<M>{String.raw`A\pm B`}</M> 要求 <M>A,B</M> 行数、列数分别相同；结果仍同型，对应位置相加减。
            不同型没有定义（元素个数相同也不行）。
          </>,
          <>
            负矩阵与减法：<M>{String.raw`-A=(-1)A`}</M>，<M>{String.raw`A-B=A+(-B)`}</M>，<M>{String.raw`A+(-A)=O`}</M>；
            <M>{String.raw`A-B`}</M> 与 <M>{String.raw`B-A`}</M> 互为相反矩阵，一般不相等；<M>{String.raw`A+B=O\Rightarrow B=-A`}</M>。
          </>,
          <>
            数乘 <M>kA</M> 把每个元素都乘 <M>k</M>，结果与 <M>A</M> 同型；<M>1A=A</M>、<M>0A=O</M>、
            <M>{String.raw`(-1)A=-A`}</M>、<M>kO=O</M>；<M>kA</M> 是数乘，不是 <M>{String.raw`A^k`}</M>。
          </>,
          <>
            运算律：加法交换、结合、零元、负元；数乘的 <M>(kl)A=k(lA)</M>、<M>(k+l)A=kA+lA</M>、
            <M>k(A+B)=kA+kB</M>。加法与数乘统称线性运算，<M>{String.raw`k_1A_1+\cdots+k_sA_s`}</M> 称为线性组合。
          </>,
          <>
            行列式陷阱：<M>n</M> 阶方阵 <M>{String.raw`|kA|=k^n|A|`}</M>，不是 <M>{String.raw`k|A|`}</M>；
            一般 <M>{String.raw`|A+B|\ne|A|+|B|`}</M>；<M>kA</M> 是矩阵，行列式是方阵的“读数”，两者不能混写。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.2 上（加法与数乘）"
        title="四个小问题，检查加法与数乘过没过关"
        intro={<>先独立完成，再提交；解析会给出关键步骤与易错点。</>}
        questions={questions}
      />

      <p>
        做完这四题，加法与数乘就过关了。下一半，我们让矩阵与矩阵相乘——那时你会发现，“同型”还不够，
        乘法对“行数与列数”有另一套匹配规则；而加法与数乘，正是把矩阵乘法一步步拼出来的零件。
      </p>
    </>
  );
}
