import { MatrixVsDeterminantFigure } from '@/components/figures/ch2-s1-matrix-vs-det';
import { MatrixTypeLab } from '@/components/interactive/MatrixTypeLab';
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
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';

/* ------------------------------------------------------------------ */
/*  In-section quiz (§2.1)                                             */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s1-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念辨析',
    prompt: <>下列说法中，正确的是（　）。</>,
    options: [
      <>
        <M>{String.raw`3\times 2`}</M> 矩阵与 <M>{String.raw`2\times 3`}</M> 矩阵是同型矩阵。
      </>,
      <>
        若 <M>A</M> 与 <M>B</M> 都是 3 阶方阵，且 <M>{String.raw`|A|=|B|`}</M>，则 <M>A=B</M>。
      </>,
      <>
        单位矩阵一定是方阵，并且同时是对角矩阵、上三角矩阵和下三角矩阵。
      </>,
      <>零矩阵一定是方阵。</>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          A 错：同型要求行数相同、列数也相同；<M>{String.raw`3\times 2`}</M> 是 3 行 2 列，
          <M>{String.raw`2\times 3`}</M> 是 2 行 3 列，不同型。
        </p>
        <p>
          B 错：行列式相等只说明两张表算出的“读数”相同，不说明每个对应元素相等。例如{' '}
          <M>{String.raw`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>、
          <M>{String.raw`B=\begin{pmatrix}2&3\\4&5\end{pmatrix}`}</M>，两者行列式都等于 <M>{String.raw`-2`}</M>，
          但 <M>{String.raw`A\ne B`}</M>。
        </p>
        <p>
          C 对：单位矩阵 <M>{String.raw`E_n`}</M> 是 <M>{String.raw`n\times n`}</M> 方阵；主对角线全为 1、非主对角线全为
          0，所以它是对角矩阵；主对角线下方、上方全为 0，所以它同时是上三角矩阵和下三角矩阵。
        </p>
        <p>
          D 错：零矩阵可以是任意 <M>{String.raw`m\times n`}</M> 的，例如{' '}
          <M>{String.raw`O_{2\times 3}`}</M> 就不是方阵。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“同型”当成“相等”，或把“行列式相等”当成“矩阵相等”；判断零矩阵、单位矩阵时要看所有元素，不能只看形状。
      </>
    ),
  },
  {
    id: 'ch2-s1-q2',
    type: 'matrix',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        写出一个 <M>{String.raw`2\times 2`}</M> 的对角矩阵，使主对角线上的元素依次为 <M>3</M> 与{' '}
        <M>{String.raw`-1`}</M>：
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [3, 0],
      [0, -1],
    ],
    answerText: (
      <M>{String.raw`\begin{pmatrix}3&0\\0&-1\end{pmatrix}`}</M>
    ),
    explanation: (
      <>
        <p>
          对角矩阵要求非主对角线元素全为 0；主对角线按顺序放 <M>3</M>、<M>{String.raw`-1`}</M>，所以答案是{' '}
          <M>{String.raw`\begin{pmatrix}3&0\\0&-1\end{pmatrix}`}</M>。
        </p>
        <p>
          检验：它是 <M>{String.raw`2\times 2`}</M> 方阵，<M>{String.raw`a_{12}=a_{21}=0`}</M>，主对角线依次为{' '}
          <M>3</M>、<M>{String.raw`-1`}</M>，符合定义。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>3</M>、<M>{String.raw`-1`}</M> 放到副对角线上，或忘记给另外两个位置补 0；对角矩阵必须是方阵。
      </>
    ),
  },
  {
    id: 'ch2-s1-q3',
    type: 'numeric',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        若 <M>{String.raw`\begin{pmatrix}x&2\\3&y-1\end{pmatrix}=\begin{pmatrix}5&2\\3&4\end{pmatrix}`}</M>
        ，则 <M>{String.raw`x+y=`}</M> ______。
      </>
    ),
    answer: 10,
    answerText: <>10</>,
    explanation: (
      <>
        <p>
          两边都是 <M>{String.raw`2\times 2`}</M> 矩阵（同型），对应位置逐一相等：
          <M>{String.raw`x=5`}</M>，<M>{String.raw`y-1=4`}</M>，且 <M>2=2</M>、<M>3=3</M> 自动成立。
        </p>
        <p>
          由 <M>{String.raw`y-1=4`}</M> 得 <M>{String.raw`y=5`}</M>，所以 <M>{String.raw`x+y=5+5=10`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`y-1=4`}</M> 误当成 <M>{String.raw`y=4`}</M>；矩阵相等是“对应位置”相等，不是对应行相加或行列式相等。
      </>
    ),
  },
  {
    id: 'ch2-s1-q4',
    type: 'multiple',
    layer: 'L2',
    tag: '高频',
    prompt: <>关于矩阵的类型与阶数，下列说法正确的有（多选）：</>,
    options: [
      <>
        <M>{String.raw`3\times 4`}</M> 矩阵没有阶数。
      </>,
      <>两个矩阵同型，则它们一定相等。</>,
      <>既是上三角矩阵又是下三角矩阵的方阵，一定是对角矩阵。</>,
      <>任意 2 阶方阵一定是上三角矩阵或下三角矩阵。</>,
    ],
    correct: [0, 2],
    explanation: (
      <>
        <p>
          A 对：只有方阵才谈阶数；<M>{String.raw`3\times 4`}</M> 矩阵只能说“3 行 4 列”，没有阶数。
        </p>
        <p>
          B 错：同型只保证形状相同。例如{' '}
          <M>{String.raw`\begin{pmatrix}1&0\\0&1\end{pmatrix}`}</M> 与{' '}
          <M>{String.raw`\begin{pmatrix}2&0\\0&2\end{pmatrix}`}</M> 同型，但对应元素不同，不相等。
        </p>
        <p>
          C 对：上三角要求主对角线下方全为 0，下三角要求主对角线上方全为 0；两者同时满足，就只剩主对角线上的元素可能非零，
          所以是对角矩阵。
        </p>
        <p>
          D 错：<M>{String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M> 是 2 阶方阵，但{' '}
          <M>{String.raw`a_{21}=3\ne 0`}</M>，不是上三角；<M>{String.raw`a_{12}=2\ne 0`}</M>，也不是下三角。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“同型”当成“相等”；把“三角矩阵”当成“所有方阵”；判断“既是上三角又是下三角”时，要同时检查主对角线的上方与下方。
      </>
    ),
  },
  {
    id: 'ch2-s1-q5',
    type: 'boolean',
    layer: 'L3',
    tag: '理解',
    prompt: <>判断：一个矩阵不可能既是行矩阵又是列矩阵。</>,
    answer: false,
    trueLabel: '正确',
    falseLabel: '错误',
    explanation: (
      <>
        <p>
          1×1 矩阵同时满足“只有 1 行”和“只有 1 列”，所以既是行矩阵又是列矩阵。例如{' '}
          <M>{String.raw`\begin{pmatrix}5\end{pmatrix}`}</M> 是 1×1 矩阵：它还是 1 阶方阵、对角矩阵、上三角矩阵和下三角矩阵。
        </p>
        <p>
          行矩阵与列矩阵的交集恰好是 <M>{String.raw`1\times 1`}</M> 矩阵；只要行数大于 1，就不可能同时只有 1 行。所以题目的说法错误。
        </p>
      </>
    ),
    pitfall: (
      <>
        只想到 <M>{String.raw`1\times 3`}</M> 与 <M>{String.raw`3\times 1`}</M> 的形状，忽略了 <M>{String.raw`1\times 1`}</M> 这个交集；
        “行矩阵、列矩阵”的定义并不要求元素个数大于 1。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  §2.1 矩阵的概念                                                     */
/* ------------------------------------------------------------------ */

export function Section1() {
  return (
    <>
      <BigQuestion>
        第一章里，我们盯着一张数表，最后只关心它算出来的那一个数——行列式。可如果我们要记录的是“三次小测中两组的平均分”，
        或者“四天里两种商品的出库量”，一个数显然不够用。把数排成矩形，除了算行列式，它本身能成为什么？
      </BigQuestion>

      <p className="lead">
        从这一章起，我们把数表本身当作研究对象，而不是急着把它算成一个数。这张有结构的数表叫作<strong>矩阵</strong>（matrix）。
        它是线性代数的“名词”；接下来的加法、乘法、逆与秩，都是围绕它展开的“动词”。先别急着算——先学会看清一张表：
        它有几行几列、每个数在什么位置、属于哪一类。
      </p>
      <p>
        第一章已经借用了矩阵的记号：例如把 <M>{String.raw`n`}</M> 阶行列式记作 <M>{String.raw`|A|`}</M>，其中的{' '}
        <M>A</M> 就是一张数表。现在，我们正式把这“一张表”请到舞台中央。
      </p>

      <h3>一、为什么把数排成矩形</h3>
      <p>先看三个场景。它们表面上毫不相干，却都在做同一件事：用一张矩形数表，把全部信息按位置记下来。</p>

      <p>
        <strong>第一，线性方程组的系数表。</strong>考察方程组
      </p>
      <Eq>{String.raw`\begin{cases}
3x-2y+z=4,\\
x+5y=-1,\\
2x-y+4z=7.
\end{cases}`}</Eq>
      <p>
        只要约定未知量的顺序是 <M>x,y,z</M>，这个方程组就被 9 个系数与 3 个常数完全确定：系数是 3 行 3 列的一张表
      </p>
      <Eq>{String.raw`\begin{pmatrix}3&-2&1\\1&5&0\\2&-1&4\end{pmatrix},`}</Eq>
      <p>
        常数项是 3 行 1 列的一张表 <M>{String.raw`(4,-1,7)^{\mathrm{T}}`}</M>。第一章里，当方程个数等于未知量个数时，
        我们对系数表取行列式，用克拉默法则求解；可如果方程个数与未知量个数不相等，系数表依然是 3 行 2 列、4 行 3 列这样的长方形，
        行列式却根本没有定义。可见“数表”本身比“行列式”更基本，值得单独研究。
      </p>

      <p>
        <strong>第二，数据表。</strong>某小组三次小测中甲、乙两组的平均分如下：
      </p>
      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>次数</th>
              <th>甲组</th>
              <th>乙组</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>第 1 次</td>
              <td>82</td>
              <td>78</td>
            </tr>
            <tr>
              <td>第 2 次</td>
              <td>85</td>
              <td>80</td>
            </tr>
            <tr>
              <td>第 3 次</td>
              <td>88</td>
              <td>84</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        把这张表写成矩阵就是{' '}
        <M>{String.raw`\begin{pmatrix}82&78\\85&80\\88&84\end{pmatrix}`}</M>：3 行 2 列，行对应“第几次”，
        列对应“哪一组”。位置自带含义——第 2 行第 1 列的 85 表示“第 2 次甲组 85 分”，不是随便一个数。
        如果把行、列的含义对调，得到的是另一个 2 行 3 列的矩阵；数据没变，表的“形状”与位置关系变了。
      </p>

      <p>
        <strong>第三，平面变换的“说明书”。</strong>考虑变换{' '}
        <M>{String.raw`T:(x,y)\mapsto(2x+3y,\ x-y)`}</M>。每个点 <M>{String.raw`(x,y)`}</M>{' '}
        会被送到哪里，完全由 4 个系数决定。把这 4 个数按行排成{' '}
        <M>{String.raw`\begin{pmatrix}2&3\\1&-1\end{pmatrix}`}</M>，它就把整个变换“记录”下来了。
        这里先埋一个伏笔：学完 §2.2 的矩阵乘法，你会看到对任意点 <M>{String.raw`(x,y)`}</M> 作用这个变换，
        恰好可以写成这张表与列向量 <M>{String.raw`\begin{pmatrix}x\\y\end{pmatrix}`}</M> 的乘积；学完 §2.3
        的逆矩阵，你会看到“把变换反向做回去”对应“求这张表的逆”。矩阵之所以重要，正是因为它把“变换”变成了可以计算的对象。
      </p>

      <p>
        三个场景的共同点是：<strong>把有顺序、有位置关系的一堆数排成矩形，位置本身就是信息。</strong>
        这样的矩形数表就是矩阵。这里必须先把第一章的对象和本章的对象分清：
      </p>
      <ul>
        <li>
          <strong>矩阵是一张表。</strong>它记录的是“哪些数、在什么位置”，本身不是数；
        </li>
        <li>
          <strong>行列式是一个数。</strong>它是对<strong>方阵</strong>按第一章的规则算出的一个读数，例如面积伸缩倍数。
        </li>
      </ul>
      <p>同样四个数，两种写法，含义完全不同：</p>
      <Eq>{String.raw`\begin{aligned}
A&=\begin{pmatrix}2&3\\1&-1\end{pmatrix},\\
|A|&=\begin{vmatrix}2&3\\1&-1\end{vmatrix}=2\cdot(-1)-3\cdot 1=-5.
\end{aligned}`}</Eq>
      <p>
        左边 <M>A</M> 是 2 行 2 列、含 4 个元素的矩阵；右边 <M>{String.raw`|A|`}</M> 是按对角线法则算出的一个数{' '}
        <M>{String.raw`-5`}</M>。矩阵 <M>A</M> 不能与一个数比较大小，也不能说“<M>{String.raw`A=3`}</M>”；而{' '}
        <M>{String.raw`|A|`}</M> 是一个数，可以对它做加减乘除。至于 3 行 2 列的数表，它可以是矩阵，却不能取行列式。
        这种“表”与“读数”的分工，会贯穿整章。
      </p>

      <h3>二、矩阵的定义与记号</h3>
      <p>现在把“矩形数表”写成严格的数学对象。</p>

      <Definition label="定义 2.1.1" title="矩阵">
        <p>
          由 <M>{String.raw`m\times n`}</M> 个数 <M>{String.raw`a_{ij}`}</M>（<M>{String.raw`i=1,2,\ldots,m`}</M>；
          <M>{String.raw`j=1,2,\ldots,n`}</M>）排成的 <M>m</M> 行 <M>n</M> 列的数表
        </p>
        <Eq>{String.raw`A=\begin{pmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
a_{21}&a_{22}&\cdots&a_{2n}\\
\vdots&\vdots&&\vdots\\
a_{m1}&a_{m2}&\cdots&a_{mn}
\end{pmatrix}=(a_{ij})_{m\times n}`}</Eq>
        <p>
          称为一个 <M>{String.raw`m\times n`}</M> <strong>矩阵</strong>，记作 <M>A</M> 或{' '}
          <M>{String.raw`(a_{ij})_{m\times n}`}</M>。其中 <M>{String.raw`a_{ij}`}</M> 称为矩阵的<strong>元素</strong>，
          它位于第 <M>i</M> 行、第 <M>j</M> 列：<M>i</M> 称为行标，<M>j</M> 称为列标（都从 1 开始）。
          <M>m</M> 是行数，<M>n</M> 是列数；<M>{String.raw`m\times n`}</M> 称为矩阵的<strong>型</strong>。
        </p>
        <p>
          本书讨论的矩阵，元素都是实数；元素是复数时结论完全类似。圆括号（或方括号）只是矩阵的记号，不表示任何运算。
        </p>
      </Definition>

      <p>
        读记号时注意两点。第一，<M>{String.raw`m\times n`}</M> 读作“<M>m</M> 行 <M>n</M> 列”，
        写成“<M>{String.raw`m\times n`}</M> 矩阵”而不是“<M>{String.raw`n\times m`}</M> 矩阵”；“<M>{String.raw`\times`}</M>”
        在这里表示“行数乘列数”的约定，不是两个数相乘。第二，元素的下标是“先行列”：
        <M>{String.raw`a_{12}`}</M> 是第 1 行第 2 列的元素，<M>{String.raw`a_{21}`}</M> 是第 2 行第 1 列的元素，
        二者位置不同。例如
      </p>
      <Eq>{String.raw`A=\begin{pmatrix}2&-1\\3&5\end{pmatrix}.`}</Eq>
      <p>
        它的四个元素分别是 <M>{String.raw`a_{11}=2`}</M>、<M>{String.raw`a_{12}=-1`}</M>、
        <M>{String.raw`a_{21}=3`}</M>、<M>{String.raw`a_{22}=5`}</M>。
      </p>
      <p>
        矩阵 <M>A</M> 是整张表，不是其中某一个元素；<M>A</M> 与 <M>{String.raw`a_{ij}`}</M> 是两个不同层次的对象。
        下面这张图把“矩阵的结构”和“矩阵与行列式的区别”放在一起看。
      </p>

      <Figure
        label="图 2.2"
        caption={
          <>
            矩阵与行列式：同一组数，两种对象。左边 <M>A</M> 是 2 行 2 列矩阵，标出了行、列与元素{' '}
            <M>{String.raw`a_{12}=-1`}</M>；右边把同一组数写成竖线形式，按对角线法则算得{' '}
            <M>{String.raw`D=2\times 5-(-1)\times 3=13`}</M>，结果是一个数。下方说明：3×2 数表也是矩阵，
            但它不是方阵，没有阶数，也不能取行列式。
          </>
        }
      >
        <MatrixVsDeterminantFigure />
      </Figure>

      <p>
        从图 2.2 再读一遍区别：矩阵 <M>A</M> 是整张表，包含 4 个元素，可以问“它的第 1 行第 2 列是多少”；
        行列式 <M>D</M> 是这张表按规则算出的一个数，只能问“它等于几”。只有方阵才能取行列式；
        矩阵则可以是任意 <M>{String.raw`m\times n`}</M> 的。下一节你会看到，矩阵可以相加、数乘、相乘，
        而它能不能参与某种运算，首先取决于它的“型”。
      </p>

      <Insight title="矩阵的“型”是身份的一部分">
        <p>
          同样三个数 <M>1,2,3</M>，排成一行是 1×3 的行矩阵，排成一列是 3×1 的列矩阵：它们不同型，也不相等。
          型不是“附带信息”，而是矩阵身份的一部分。下一节你会看到，1×3 与 3×1 不能相加；而它们相乘时，
          谁在左、谁在右，结果的型也不一样。所以写矩阵时，行数、列数要与元素一起交代清楚；只写“几个数”是不够的。
        </p>
      </Insight>

      <h3>三、方阵与几类特殊矩阵</h3>
      <p>
        下面按形状与特殊位置给矩阵分类。这些名字在讲运算、可逆与秩时会反复出现，先把定义与包含关系弄准。
      </p>

      <Definition label="定义 2.1.2" title="方阵与阶">
        <p>
          若矩阵 <M>A</M> 的行数与列数相等，即 <M>{String.raw`m=n`}</M>，则称 <M>A</M> 为{' '}
          <M>n</M> <strong>阶方阵</strong>（或 <M>n</M> 阶矩阵），<M>n</M> 称为 <M>A</M> 的<strong>阶</strong>。
        </p>
        <p>
          只有方阵才谈阶数。当 <M>{String.raw`m\ne n`}</M> 时，<M>A</M> 只是 <M>{String.raw`m\times n`}</M>{' '}
          矩阵，我们只说它有几行几列，不说它的阶数。例如 3×3 矩阵是 3 阶方阵；2×3 矩阵不是方阵，没有阶数。
        </p>
      </Definition>

      <Definition label="定义 2.1.3" title="行矩阵与列矩阵">
        <p>
          只有一行的矩阵称为<strong>行矩阵</strong>（<M>{String.raw`1\times n`}</M> 矩阵）；只有一列的矩阵称为
          <strong>列矩阵</strong>（<M>{String.raw`m\times 1`}</M> 矩阵）：
        </p>
        <Eq>{String.raw`\begin{pmatrix}a_1&a_2&\cdots&a_n\end{pmatrix}\quad(1\times n),`}</Eq>
        <Eq>{String.raw`\begin{pmatrix}b_1\\b_2\\\vdots\\b_m\end{pmatrix}\quad(m\times 1).`}</Eq>
        <p>
          行矩阵与列矩阵也分别称为行向量与列向量（第三章会正式使用向量语言）。它们不一定是方阵；
          但当矩阵是 1×1 时，它同时是行矩阵与列矩阵。
        </p>
      </Definition>

      <Definition label="定义 2.1.4" title="零矩阵与单位矩阵">
        <p>
          所有元素都为 0 的矩阵称为<strong>零矩阵</strong>，记作 <M>O</M>；需要指明型时记作{' '}
          <M>{String.raw`O_{m\times n}`}</M>：
        </p>
        <Eq>{String.raw`O_{m\times n}=\begin{pmatrix}0&0&\cdots&0\\0&0&\cdots&0\\\vdots&\vdots&&\vdots\\0&0&\cdots&0\end{pmatrix}.`}</Eq>
        <p>
          主对角线（从左上角到右下角的 <M>{String.raw`a_{11},a_{22},\ldots,a_{nn}`}</M>）上的元素全为 1、
          其余元素全为 0 的 <M>n</M> 阶方阵，称为 <M>n</M> 阶<strong>单位矩阵</strong>，记作 <M>{String.raw`E_n`}</M>（或简记{' '}
          <M>E</M>）：
        </p>
        <Eq>{String.raw`E_n=\begin{pmatrix}1&0&\cdots&0\\0&1&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&1\end{pmatrix}.`}</Eq>
        <p>
          零矩阵不一定是方阵；单位矩阵一定是方阵。注意 <M>O</M> 与 <M>E</M> 都是矩阵，不是数 0 和 1；
          只有在阶数明确或上下文清楚时才简写，否则 <M>O</M> 要注明型。
        </p>
      </Definition>

      <Definition label="定义 2.1.5" title="对角矩阵与上（下）三角矩阵">
        <p>
          设 <M>{String.raw`A=(a_{ij})`}</M> 是 <M>n</M> 阶方阵。主对角线以外的元素全为 0，即{' '}
          <M>{String.raw`i\ne j`}</M> 时 <M>{String.raw`a_{ij}=0`}</M>，称 <M>A</M> 为<strong>对角矩阵</strong>，
          记作 <M>{String.raw`\operatorname{diag}(d_1,d_2,\ldots,d_n)`}</M>：
        </p>
        <Eq>{String.raw`\begin{pmatrix}d_1&&&\\&d_2&&\\&&\ddots&\\&&&d_n\end{pmatrix}.`}</Eq>
        <p>
          若主对角线<strong>下方</strong>的元素全为 0，即 <M>{String.raw`i>j`}</M> 时 <M>{String.raw`a_{ij}=0`}</M>，
          称 <M>A</M> 为<strong>上三角矩阵</strong>；若主对角线<strong>上方</strong>的元素全为 0，即{' '}
          <M>{String.raw`i<j`}</M> 时 <M>{String.raw`a_{ij}=0`}</M>，称 <M>A</M> 为<strong>下三角矩阵</strong>。
          上三角矩阵与下三角矩阵分别形如
        </p>
        <Eq>{String.raw`\begin{pmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
&a_{22}&\cdots&a_{2n}\\
&&\ddots&\vdots\\
&&&a_{nn}
\end{pmatrix},`}</Eq>
        <Eq>{String.raw`\begin{pmatrix}
a_{11}&&&\\
a_{21}&a_{22}&&\\
\vdots&\vdots&\ddots&\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{pmatrix}.`}</Eq>
        <p>
          上三角矩阵与下三角矩阵统称<strong>三角矩阵</strong>。上面三个矩阵中留白的位置都表示 0，这是排版上的省略，
          不是“没有元素”。三角矩阵与对角矩阵都只对方阵定义；它们的主对角线元素可以是 0，不要求非零。
        </p>
      </Definition>

      <p>这些类型之间有清楚的包含关系，考试里最常错的就是把它们混在一起：</p>
      <ul>
        <li>
          <strong>对角矩阵一定既是上三角，也是下三角。</strong>反过来，若一个方阵既是上三角又是下三角，
          那么主对角线上方、下方的元素都必须为 0，它一定是对角矩阵。简记：上三角 ＋ 下三角 ⇔ 对角。
        </li>
        <li>
          <strong>单位矩阵 <M>{String.raw`E_n`}</M> 同时是方阵、对角矩阵、上三角矩阵、下三角矩阵</strong>；但它不是零矩阵
          （主对角线是 1 而不是 0）。对角矩阵不要求主对角线元素为 1，所以对角矩阵不一定是单位矩阵；
          零方阵 <M>{String.raw`O_n`}</M> 也是对角矩阵，同时也是上、下三角矩阵。
        </li>
        <li>
          <strong>方阵不一定三角。</strong>例如 <M>{String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>{' '}
          既不是上三角（<M>{String.raw`a_{21}=3\ne 0`}</M>），也不是下三角（<M>{String.raw`a_{12}=2\ne 0`}</M>）。
          “三角”是对一部分方阵的额外要求。
        </li>
        <li>
          <strong>2×3 的零矩阵不是对角矩阵，也不是三角矩阵</strong>，因为它不是方阵；只有“同阶的零方阵”才同时是对角、上、下三角矩阵。
        </li>
        <li>
          <strong>1×1 矩阵 <M>{String.raw`(a)`}</M> 是“全能选手”</strong>：它是 1 阶方阵，也是行矩阵、列矩阵、
          对角矩阵、上三角矩阵、下三角矩阵。
        </li>
      </ul>
      <p>
        另外，若对角矩阵的主对角线元素全相同，即 <M>{String.raw`kE=\operatorname{diag}(k,k,\ldots,k)`}</M>，
        它称为<strong>数量矩阵</strong>。它在矩阵运算中扮演“数 <M>k</M>”的角色，§2.3 解矩阵方程时会反复用到。
      </p>

      <h3>四、矩阵相等</h3>
      <p>比较两个矩阵，第一步永远是看形状：行数相同、列数也相同，才谈得上“对应位置”。</p>

      <Definition label="定义 2.1.6" title="同型矩阵与相等矩阵">
        <p>
          设 <M>{String.raw`A=(a_{ij})_{m\times n}`}</M>、<M>{String.raw`B=(b_{ij})_{s\times t}`}</M>。
          若 <M>{String.raw`m=s`}</M> 且 <M>{String.raw`n=t`}</M>，则称 <M>A</M> 与 <M>B</M>{' '}
          <strong>同型</strong>。若 <M>A</M> 与 <M>B</M> 同型，并且对一切 <M>{String.raw`i=1,\ldots,m`}</M>、{' '}
          <M>{String.raw`j=1,\ldots,n`}</M> 都有
        </p>
        <Eq>{String.raw`a_{ij}=b_{ij},`}</Eq>
        <p>
          则称 <M>A</M> 与 <M>B</M> <strong>相等</strong>，记作 <M>A=B</M>。
        </p>
      </Definition>

      <p>把定义拆成三句话：</p>
      <ol>
        <li>
          <strong>不同型一定不相等。</strong>哪怕元素个数相同、元素也相同，也不算相等；例如 2×3 矩阵与 3×2 矩阵不可能相等。
        </li>
        <li>
          <strong>同型是比较的前提，但不是相等的保证。</strong>同型只说明形状一样；还要逐位置核对元素。
        </li>
        <li>
          <strong>比较的是“对应位置”。</strong>不是“把元素打乱后集合相同”，也不是“行列式相等”“行和相等”。
          例如 <M>{String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M> 与{' '}
          <M>{String.raw`\begin{pmatrix}1&3\\2&4\end{pmatrix}`}</M> 含同样的四个数，但 <M>{String.raw`a_{12}=2\ne 3=b_{12}`}</M>，
          所以不相等。
        </li>
      </ol>
      <p>
        矩阵也不能与一个数相等：“<M>{String.raw`A=3`}</M>”没有意义。相等条件最常见的用法是<strong>求参数</strong>：
        先确认同型，再让每个对应位置的元素相等，得到关于参数的方程（组）；有时某些位置会自动成立，正好用来检验答案；
        若出现矛盾，则说明不存在满足条件的参数。下一节的例 2.3 就按这个流程做。
      </p>

      <p>
        定义读完了，先到实验里把“类型”看出来。实验 2.1 允许你调整矩阵的行数、列数与每个元素，
        并实时显示它属于哪些类型。先自己在纸上判断，再看实验的标签，最后试着回答：
        <strong>怎样让一个方阵同时是上三角和下三角？怎样让一个方阵既非上三角也非下三角？</strong>
      </p>
      <MatrixTypeLab />
      <p>
        做完实验你会发现：一个矩阵可以同时属于好几类；判断类型不是“挑一个最像的”，而是把每个定义逐条核对。
        下一节的例题会把这种核对写成规范的解答。
      </p>

      <h3>五、例题：从背景到类型</h3>
      <p>
        下面四道题对应四种最常见的考法：由背景写矩阵、识别类型与阶数、用相等条件求参数、
        区分矩阵与行列式（并看矩阵怎样记录变换）。
      </p>

      <Example
        label="例 2.1"
        title="由方程组与数据表写出矩阵"
        tag="基础"
        problem={
          <>
            <p>
              （1）方程组
            </p>
            <Eq>{String.raw`\begin{cases}
x-2y+z=0,\\
3x+y=4,\\
-x+2z=7
\end{cases}`}</Eq>
            <p>
              的未知量依次为 <M>x,y,z</M>。写出它的系数矩阵 <M>A</M>、未知量列矩阵{' '}
              <M>{String.raw`\boldsymbol{x}`}</M> 与常数项列矩阵 <M>{String.raw`\boldsymbol{b}`}</M>，
              并指出它们的型。
            </p>
            <p>
              （2）某车间连续四天生产甲、乙两种零件，产量（单位：件）如下表：
            </p>
            <div className="table-scroll">
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th>日期</th>
                    <th>甲零件</th>
                    <th>乙零件</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>周一</td>
                    <td>18</td>
                    <td>12</td>
                  </tr>
                  <tr>
                    <td>周二</td>
                    <td>15</td>
                    <td>9</td>
                  </tr>
                  <tr>
                    <td>周三</td>
                    <td>20</td>
                    <td>14</td>
                  </tr>
                  <tr>
                    <td>周四</td>
                    <td>16</td>
                    <td>10</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              约定“行表示日期、列表示零件”，写出表示这四天产量的矩阵 <M>M</M>；
              并写出 <M>{String.raw`m_{32}`}</M> 与 <M>{String.raw`m_{41}`}</M> 的值及实际含义。
            </p>
          </>
        }
        idea={
          <>
            写矩阵就是“按约定把数放到对应位置”：方程组按未知量顺序逐行取系数，缺项补 0；数据表按“行是日期、列是零件”逐行填数。
            下标 <M>{String.raw`m_{ij}`}</M> 表示第 <M>i</M> 行第 <M>j</M> 列。
          </>
        }
        solution={
          <>
            <p>
              （1）按未知量顺序 <M>x,y,z</M> 逐行取系数：第一式中 <M>x,y,z</M> 的系数依次为{' '}
              <M>{String.raw`1,-2,1`}</M>；第二式缺 <M>z</M> 项，系数为 0；第三式缺 <M>y</M> 项，
              系数为 0。因此
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&-2&1\\3&1&0\\-1&0&2\end{pmatrix},`}</Eq>
            <Eq>{String.raw`\boldsymbol{x}=\begin{pmatrix}x\\y\\z\end{pmatrix},\qquad
\boldsymbol{b}=\begin{pmatrix}0\\4\\7\end{pmatrix}.`}</Eq>
            <p>
              <M>A</M> 是 3 行 3 列的，因而是 3 阶方阵；<M>{String.raw`\boldsymbol{x}`}</M> 与{' '}
              <M>{String.raw`\boldsymbol{b}`}</M> 都是 3 行 1 列的列矩阵。注意：缺项的位置必须写 0，
              否则就不是原来的方程组了。
            </p>
            <p>
              （2）行表示周一至周四，列表示甲、乙两种零件，于是
            </p>
            <Eq>{String.raw`M=\begin{pmatrix}
18&12\\
15&9\\
20&14\\
16&10
\end{pmatrix}=(m_{ij})_{4\times 2}.`}</Eq>
            <p>
              <M>M</M> 是 4 行 2 列的矩阵（不是方阵）。<M>{String.raw`m_{32}`}</M> 是第 3 行第 2 列的元素，
              即 <M>{String.raw`m_{32}=14`}</M>，表示“周三生产乙零件 14 件”；<M>{String.raw`m_{41}=16`}</M>{' '}
              是第 4 行第 1 列的元素，表示“周四生产甲零件 16 件”。
            </p>
            <p>
              若把行、列含义对调，写成“行表示零件、列表示日期”，就会得到 2 行 4 列的矩阵；它记录的是同一批数据，
              但矩阵的型与位置都变了，是另一个矩阵。
            </p>
          </>
        }
        keyPoint={
          <>
            写矩阵前先约定“行是什么、列是什么”；系数矩阵缺项补 0；<M>{String.raw`a_{ij}`}</M> 的 <M>i</M>{' '}
            是行标、<M>j</M> 是列标，读数时先找行再找列。
          </>
        }
        pitfall={
          <>
            把系数矩阵的行列写反（写成转置）；漏掉系数 0；把 <M>{String.raw`m_{32}`}</M> 误读成“第 2 行第 3 列”；
            数据表不约定行列含义就动笔，导致行列颠倒。
          </>
        }
        method={<>先约定行列含义（或未知量顺序）→ 逐行逐列填数，缺项补 0 → 写出型 → 按“先行后列”读下标。</>}
      />

      <Example
        label="例 2.2"
        title="识别矩阵的类型与阶数"
        tag="高频"
        problem={
          <>
            <p>
              判断下列矩阵的行数与列数；指出其中哪些是方阵、零矩阵、单位矩阵、对角矩阵、上三角矩阵、下三角矩阵、
              行矩阵、列矩阵。同一个矩阵可能属于多类，请全部指出；若是方阵，写出它的阶数。
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix},\qquad
B=\begin{pmatrix}3&0&0\\0&-2&0\\0&0&5\end{pmatrix},`}</Eq>
            <Eq>{String.raw`C=\begin{pmatrix}2&1&0\\0&-1&3\\0&0&4\end{pmatrix},\qquad
D=\begin{pmatrix}2&0\\-1&3\end{pmatrix},`}</Eq>
            <Eq>{String.raw`M=\begin{pmatrix}1&2&-3\end{pmatrix},\qquad
N=\begin{pmatrix}2\\0\\-1\\5\end{pmatrix},`}</Eq>
            <Eq>{String.raw`P=\begin{pmatrix}0&0&0\\0&0&0\end{pmatrix}.`}</Eq>
          </>
        }
        idea={
          <>
            先数行数、列数，定出型；只有方阵才继续谈阶数、对角与三角。判断对角、上三角、下三角时，按定义检查主对角线以外
            对应区域是否全为 0。零矩阵与单位矩阵则要逐个元素核对。
          </>
        }
        solution={
          <>
            <div className="table-scroll">
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th>矩阵</th>
                    <th>型（行×列）</th>
                    <th>属于哪些类型</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <M>A</M>
                    </td>
                    <td>3×3</td>
                    <td>3 阶方阵；单位矩阵 <M>{String.raw`E_3`}</M>；对角矩阵；上三角；下三角</td>
                  </tr>
                  <tr>
                    <td>
                      <M>B</M>
                    </td>
                    <td>3×3</td>
                    <td>3 阶方阵；对角矩阵；上三角；下三角（不是单位矩阵）</td>
                  </tr>
                  <tr>
                    <td>
                      <M>C</M>
                    </td>
                    <td>3×3</td>
                    <td>3 阶方阵；上三角矩阵（不是对角矩阵）</td>
                  </tr>
                  <tr>
                    <td>
                      <M>D</M>
                    </td>
                    <td>2×2</td>
                    <td>2 阶方阵；下三角矩阵（不是对角矩阵）</td>
                  </tr>
                  <tr>
                    <td>
                      <M>M</M>
                    </td>
                    <td>1×3</td>
                    <td>行矩阵（非方阵）</td>
                  </tr>
                  <tr>
                    <td>
                      <M>N</M>
                    </td>
                    <td>4×1</td>
                    <td>列矩阵（非方阵）</td>
                  </tr>
                  <tr>
                    <td>
                      <M>P</M>
                    </td>
                    <td>2×3</td>
                    <td>零矩阵（非方阵，因而没有阶数，也不是对角或三角矩阵）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>逐条说明：</p>
            <ul>
              <li>
                <M>A</M>：主对角线全为 1，其余全为 0，是 <M>{String.raw`E_3`}</M>；它同时是对角、上三角、下三角矩阵。
              </li>
              <li>
                <M>B</M>：主对角线为 <M>3,-2,5</M>，其余全为 0，是对角矩阵，因此也同时是上、下三角矩阵；
                但主对角线不是全 1，所以不是单位矩阵。
              </li>
              <li>
                <M>C</M>：主对角线下方 <M>{String.raw`a_{21}=a_{31}=a_{32}=0`}</M>，是上三角矩阵；
                但 <M>{String.raw`a_{12}=1\ne 0`}</M>，不是对角矩阵。注意 <M>{String.raw`a_{22}=-1`}</M>{' '}
                是主对角线元素，可以为负、可以为 0，不影响“上三角”。
              </li>
              <li>
                <M>D</M>：主对角线上方 <M>{String.raw`a_{12}=0`}</M>，是下三角矩阵；但{' '}
                <M>{String.raw`a_{21}=-1\ne 0`}</M>，不是对角矩阵。
              </li>
              <li>
                <M>M</M> 只有 1 行，是 1×3 行矩阵；<M>N</M> 只有 1 列，是 4×1 列矩阵；它们都不是方阵。
              </li>
              <li>
                <M>P</M> 的元素全为 0，是 2×3 零矩阵；因为不是方阵，不说它是“对角矩阵”或“三角矩阵”。
              </li>
            </ul>
            <p>
              本题的方阵 <M>A,B,C,D</M> 都属于至少一种三角类型；<M>{String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>{' '}
              则是一个既非上三角也非下三角的 2 阶方阵。
            </p>
          </>
        }
        keyPoint={
          <>
            先定“型”，再判断是否方阵；对角、上三角、下三角只对方阵定义；对角矩阵也是上、下三角矩阵；
            单位矩阵与零方阵都是对角矩阵，但单位矩阵还要求主对角线全为 1。
          </>
        }
        pitfall={
          <>
            把非方阵的零矩阵 <M>P</M> 说成对角矩阵；把对角矩阵当成单位矩阵（对角线上可以是任意数）；
            看到主对角线有 0 就否定上三角；漏写“同时属于”的类型。
          </>
        }
        method={<>数行、列 → 是否方阵 → 看主对角线上下方 → 逐条对照定义、多条标签并列。</>}
      />

      <Example
        label="例 2.3"
        title="由相等矩阵求参数"
        tag="高频"
        problem={
          <>
            <p>
              已知{' '}
              <M>{String.raw`A=\begin{pmatrix}x+y&2x-y&4\\3&x+2y&z-1\end{pmatrix}`}</M> 与{' '}
              <M>{String.raw`B=\begin{pmatrix}5&1&4\\3&8&2\end{pmatrix}`}</M> 满足 <M>A=B</M>，求{' '}
              <M>x,y,z</M>。
            </p>
            <p>
              又问：若把 <M>B</M> 换成{' '}
              <M>{String.raw`B'=\begin{pmatrix}5&1\\4&3\\8&2\end{pmatrix}`}</M>，<M>{String.raw`A=B'`}</M>{' '}
              还可能成立吗？
            </p>
          </>
        }
        idea={
          <>
            <M>A</M> 与 <M>B</M> 都是 2 行 3 列，同型；相等意味着 6 个位置逐一相等。先把每个位置对应的方程列出来，
            解出参数后再回到其余位置检验。
          </>
        }
        solution={
          <>
            <p>
              <M>A</M> 与 <M>B</M> 都是 2×3 矩阵，同型。逐位置比较：
            </p>
            <Eq>{String.raw`\begin{aligned}
a_{11}&:\ x+y=5, & a_{12}&:\ 2x-y=1,\\
a_{13}&:\ 4=4, & a_{21}&:\ 3=3,\\
a_{22}&:\ x+2y=8, & a_{23}&:\ z-1=2.
\end{aligned}`}</Eq>
            <p>
              由前两式相加：<M>{String.raw`(x+y)+(2x-y)=3x=6`}</M>，得 <M>x=2</M>；代回{' '}
              <M>{String.raw`x+y=5`}</M> 得 <M>y=3</M>。
            </p>
            <p>
              用其余位置检验：<M>{String.raw`x+2y=2+6=8`}</M>，与 <M>{String.raw`b_{22}=8`}</M> 一致；
              两个常数位置 <M>4=4</M>、<M>3=3</M> 自动成立。由 <M>{String.raw`z-1=2`}</M> 得 <M>z=3</M>。
            </p>
            <p>
              所以 <M>{String.raw`x=2,\ y=3,\ z=3`}</M>。代回得{' '}
              <M>{String.raw`A=\begin{pmatrix}5&1&4\\3&8&2\end{pmatrix}=B`}</M>，检验通过。
            </p>
            <p>
              若换成 <M>B'</M>：<M>A</M> 是 2×3 矩阵，而 <M>B'</M> 是 3×2 矩阵，二者不同型，
              所以无论 <M>x,y,z</M> 取什么值，都不可能有 <M>{String.raw`A=B'`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            矩阵相等 = 同型 + 每个对应位置相等。先看型；再逐位置列方程；多出来的位置用来检验，出现矛盾就说明无解。
          </>
        }
        pitfall={
          <>
            只比较前几个位置就下结论；忘记核对 <M>{String.raw`x+2y=8`}</M> 这类“检验位”；面对不同型的矩阵还去解方程。
            另外，<M>{String.raw`z-1=2`}</M> 的解是 <M>z=3</M>，不要漏掉减 1。
          </>
        }
        method={<>先定型号 → 逐位置对照 → 解出参数 → 代回所有位置检验 → 不同型直接判无解。</>}
      />

      <Example
        label="例 2.4"
        title="矩阵记录一次伸缩变换：同一张数表，两种对象"
        tag="建模"
        problem={
          <>
            <p>
              平面上的变换 <M>T</M> 把点 <M>{String.raw`(x,y)`}</M> 送到{' '}
              <M>{String.raw`(2x,3y)`}</M>。
            </p>
            <p>
              （1）把 <M>T</M> 对点 <M>{String.raw`(1,0)`}</M>、<M>{String.raw`(0,1)`}</M>、
              <M>{String.raw`(1,1)`}</M> 的作用列成表；
            </p>
            <p>
              （2）用矩阵 <M>A</M> 记录 <M>T</M>：规定 <M>A</M> 的第 1 列是 <M>{String.raw`(1,0)`}</M> 的像，
              第 2 列是 <M>{String.raw`(0,1)`}</M> 的像。写出 <M>A</M> 及其型；
            </p>
            <p>
              （3）计算 <M>{String.raw`|A|`}</M>，并说明矩阵 <M>A</M> 与数 <M>{String.raw`|A|`}</M> 各自回答什么问题；
            </p>
            <p>
              （4）一个含 3 个方程、2 个未知量的线性方程组，其系数矩阵是什么型？能否直接对它用第一章的行列式与克拉默法则？
            </p>
          </>
        }
        idea={
          <>
            “记录变换”就是把关键点的像按约定排成表；（3）中注意区分“表”与“读数”：<M>A</M> 记录每个点去哪，
            <M>{String.raw`|A|`}</M> 是第一章的面积伸缩倍数；（4）回到行列式只对方阵有定义这一条。
          </>
        }
        solution={
          <>
            <p>（1）分别代入 <M>{String.raw`(x,y)`}</M>：</p>
            <div className="table-scroll">
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th>点 <M>{String.raw`(x,y)`}</M></th>
                    <th>像 <M>{String.raw`T(x,y)`}</M></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <M>{String.raw`(1,0)`}</M>
                    </td>
                    <td>
                      <M>{String.raw`(2,0)`}</M>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <M>{String.raw`(0,1)`}</M>
                    </td>
                    <td>
                      <M>{String.raw`(0,3)`}</M>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <M>{String.raw`(1,1)`}</M>
                    </td>
                    <td>
                      <M>{String.raw`(2,3)`}</M>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              （2）把两个坐标轴单位点的像按列排：第 1 列是 <M>{String.raw`(2,0)^{\mathrm{T}}`}</M>，第 2 列是{' '}
              <M>{String.raw`(0,3)^{\mathrm{T}}`}</M>，所以
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}2&0\\0&3\end{pmatrix},`}</Eq>
            <p>
              <M>A</M> 是 2×2 矩阵（2 阶方阵）。它把“横坐标放大 2 倍、纵坐标放大 3 倍”这件事完整地记了下来；
              而点 <M>{String.raw`(1,1)`}</M> 的像 <M>{String.raw`(2,3)`}</M> 正是“横坐标乘 2、纵坐标乘 3”的结果。
            </p>
            <p>
              （3）<M>{String.raw`|A|=2\cdot 3-0\cdot 0=6`}</M>。矩阵 <M>A</M> 回答的是“每个点被送到哪里”，
              它是一张有 4 个元素的表；行列式 <M>{String.raw`|A|=6`}</M> 回答的是“图形的面积被放大多少倍”，
              它是一个数（第一章的几何意义：横、纵方向分别放大 2 倍与 3 倍，面积放大 <M>{String.raw`2\times 3=6`}</M> 倍）。
              同一个方阵 <M>A</M> 可以取行列式，但 <M>A</M> 与 <M>{String.raw`|A|`}</M> 始终是两个不同对象。
            </p>
            <p>
              （4）3 个方程、2 个未知量，系数矩阵有 3 行 2 列，是 3×2 矩阵，不是方阵。行列式只对方阵有定义，
              所以不能对它取行列式，也不能直接套用克拉默法则（克拉默法则要求方程个数等于未知量个数，且系数行列式非零）。
              这也说明：矩阵比行列式“管得宽”——任意 <M>{String.raw`m\times n`}</M> 数表都可以是矩阵，
              而现实中方程个数与未知量个数未必相等，我们更需要研究长方形矩阵本身。
            </p>
          </>
        }
        keyPoint={
          <>
            矩阵记录“结构 / 变换”，行列式给出“读数”。同一个方阵 <M>A</M> 可以取行列式 <M>{String.raw`|A|`}</M>，
            但 <M>A</M> 是表、<M>{String.raw`|A|`}</M> 是数；长方矩阵没有行列式。
          </>
        }
        pitfall={
          <>
            把 <M>A</M> 与 <M>{String.raw`|A|`}</M> 混在一起写；以为任何矩阵都能取行列式；对 3 个方程 2 个未知量的系统硬套克拉默法则；
            记录变换时把两个像按行而不是按列排（本题约定按列）。
          </>
        }
        method={<>先按约定把关键信息排成表 → 写出矩阵与型 → 需要“读数”时再对方阵取行列式；列方程时先检查行长型。</>}
      />

      <ExamNote title="类型、背景与相等：三处必拿的分">
        <p>
          <strong>类型识别先问“是不是方阵”。</strong>阶数、对角、上三角、下三角都只对方阵说；非方阵只谈行数与列数。
          判断时按定义把该为 0 的区域逐块核对，不要凭“看起来像”。一个矩阵可以同时属于多类，答题时把能成立的全部写上：
          单位矩阵也是对角、上、下三角矩阵；零方阵也是对角、上、下三角矩阵；1×1 矩阵同时是行、列、方阵、对角、上下三角矩阵。
        </p>
        <p>
          <strong>由背景写矩阵，先在草稿上写“行表示……，列表示……”。</strong>系数矩阵缺项写 0；数据表的行列含义一旦对调，
          得到的矩阵就不同了（互为转置）。答题时把型与行列含义交代清楚，本身就是步骤分。
        </p>
        <p>
          <strong>相等求参数，流程固定：</strong>先看型（不同型直接判无解），再逐位置列方程，解出参数后把所有位置代回检验；
          多余的位置是“检验位”，若矛盾则无解。不要只比前几个位置就收工。矩阵不能与数比较，<M>A</M> 与{' '}
          <M>{String.raw`|A|`}</M> 不能混用；“3×2 的数表”是矩阵，但没有行列式。
        </p>
        <div className="table-scroll">
          <table className="editorial-table">
            <thead>
              <tr>
                <th>看到的题型</th>
                <th>先做什么</th>
                <th>常见失分点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>判断类型与阶数</td>
                <td>数行列 → 是否方阵 → 查主对角线上下方</td>
                <td>给非方阵谈阶数/对角/三角；漏掉“同时属于多类”</td>
              </tr>
              <tr>
                <td>由方程组/数据表写矩阵</td>
                <td>先约定行列含义或未知量顺序，缺项补 0</td>
                <td>行列颠倒；把系数矩阵写成转置；漏 0</td>
              </tr>
              <tr>
                <td>相等条件求参数</td>
                <td>先看型，再逐位置列方程，最后检验</td>
                <td>只比部分位置；不同型还解方程；漏检验</td>
              </tr>
              <tr>
                <td>矩阵与行列式</td>
                <td>分清“表”与“数”；行列式只对方阵</td>
                <td>给长方矩阵取行列式；把 <M>A</M> 与 <M>{String.raw`|A|`}</M> 混写</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ExamNote>

      <Pitfall title="本节最容易丢分的三件事">
        <ul>
          <li>
            <strong>把“同型”当成“相等”。</strong>同型只说明形状一样；还要每个位置都相等。不同型一定不相等，
            元素个数相同（如 2×3 与 3×2）也不行。
          </li>
          <li>
            <strong>混淆适用范围。</strong>阶数只对方阵；对角、上三角、下三角也只对方阵；行矩阵、列矩阵、零矩阵不一定是方阵。
            同时，对角矩阵也是上、下三角矩阵，零方阵也是对角矩阵，不要漏。
          </li>
          <li>
            <strong>把矩阵与行列式混为一谈。</strong><M>A</M> 是表，<M>{String.raw`|A|`}</M> 是数；同一个方阵可以两者兼有，
            但写法与含义不同。3×2 数表可以是矩阵，却没有行列式。
          </li>
        </ul>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          下一节开始，矩阵就要“动起来”了：§2.2 先讲同型矩阵的加法与数乘（逐元素进行），再讲矩阵与矩阵相乘（行乘列）。
          那时你会看到，<strong>型</strong>决定了两个矩阵能不能相加、能不能相乘；而本节反复练的“对应位置”“逐条核对定义”，
          正是后面检查运算律、解矩阵方程的基本功。
        </p>
        <p>
          再往后，§2.3 的逆矩阵会围绕本节的两个特殊矩阵展开：单位矩阵 <M>E</M> 是“矩阵世界里的 1”，零矩阵 <M>O</M>{' '}
          是“矩阵世界里的 0”；“变换的反向操作”对应逆矩阵，而能不能反向，最终由方阵的行列式 <M>{String.raw`|A|`}</M>{' '}
          是否为零决定。§2.5 的秩与初等变换，会继续研究“矩阵里有多少真正独立的信息”，对角矩阵与三角矩阵则是化简时的标准形状。
        </p>
        <p>
          和第一章的联系也在这里：行列式不再是孤立的一张表算出的数，而是“方阵的一个读数”。同一个 <M>A</M>，
          作为矩阵可以参与运算，作为方阵可以取行列式 <M>{String.raw`|A|`}</M>；分清这两重身份，是学第二章的第一关。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            矩阵是 <M>m</M> 行 <M>n</M> 列的数表 <M>{String.raw`A=(a_{ij})_{m\times n}`}</M>，
            <M>{String.raw`a_{ij}`}</M> 是第 <M>i</M> 行第 <M>j</M> 列元素；矩阵是表，不是数，与行列式{' '}
            <M>{String.raw`|A|`}</M>（一个数）不同。
          </>,
          <>
            只有方阵才谈阶数；对角线、上三角、下三角也只对方阵定义。单位矩阵 <M>{String.raw`E_n`}</M> 也是对角、上、下三角矩阵；
            对角矩阵也是上、下三角矩阵；上三角 ＋ 下三角 ⇔ 对角；零矩阵不一定是方阵。
          </>,
          <>
            矩阵相等 ⇔ 同型且对应位置元素全相等。不同型一定不相等；同型不一定相等。用相等求参数：先看型，
            再逐位置列方程，最后逐位置检验（矛盾则无解）。
          </>,
          <>
            写矩阵先约定行列含义；系数矩阵缺项写 0；数据表的行列对调后是另一个矩阵。记清 <M>{String.raw`a_{ij}`}</M>{' '}
            是“先行后列”。
          </>,
          <>
            矩阵记录“结构 / 变换”，行列式给出“读数”；长方矩阵没有行列式。分清 <M>A</M> 与 <M>{String.raw`|A|`}</M>，
            是下一节学习矩阵运算与后续逆、秩的起点。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.1"
        title="五个小问题，检查矩阵的概念与类型"
        intro={<>先独立完成，再提交；解析会给出关键步骤与易错点。</>}
        questions={questions}
      />
    </>
  );
}
