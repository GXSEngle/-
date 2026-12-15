import { ABvsBAFigure, DimensionMatchingFigure } from '@/components/figures/ch2-s2b-figures';
import { MatMulRowColumnFigure } from '@/components/figures/ch2-s2b-rowcol';
import { MatrixMultiplyLab } from '@/components/interactive/MatrixMultiplyLab';
import { NonCommutativityLab } from '@/components/interactive/NonCommutativityLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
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
/*  随堂检验 · §2.2 下                                                 */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s2b-q1',
    type: 'single',
    layer: 'L1',
    tag: '维数与转置',
    prompt: (
      <>
        设 <M>A</M> 为 <M>{String.raw`2\times3`}</M> 矩阵，<M>B</M> 为 <M>{String.raw`3\times2`}</M> 矩阵。下列说法正确的是（　）。
      </>
    ),
    options: [
      <>
        <M>AB</M> 与 <M>BA</M> 都是 2 阶方阵
      </>,
      <>
        若 <M>{String.raw`AB=O`}</M>，则 <M>A=O</M> 或 <M>B=O</M>
      </>,
      <>
        <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>，且 <M>{String.raw`(AB)^{T}`}</M> 是 2 阶方阵
      </>,
      <>
        <M>{String.raw`(AB)^{T}=A^{T}B^{T}`}</M>
      </>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          <M>AB</M> 是 <M>{String.raw`(2\times3)(3\times2)`}</M>，中间维数都是 3，结果是 <M>{String.raw`2\times2`}</M> 矩阵；而{' '}
          <M>BA</M> 是 <M>{String.raw`(3\times2)(2\times3)`}</M>，结果是 <M>{String.raw`3\times3`}</M> 矩阵，所以 A 错。
        </p>
        <p>
          B 错：矩阵有零因子，<M>{String.raw`AB=O`}</M> 不能推出 <M>A=O</M> 或 <M>B=O</M>（反例见例 2.12）。
        </p>
        <p>
          C 对：<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>；<M>AB</M> 是 2 阶方阵，转置后仍是 2 阶方阵。
        </p>
        <p>
          D 错：<M>{String.raw`A^{T}`}</M> 是 <M>{String.raw`3\times2`}</M>，<M>{String.raw`B^{T}`}</M> 是 <M>{String.raw`2\times3`}</M>，所以{' '}
          <M>{String.raw`A^{T}B^{T}`}</M> 是 <M>{String.raw`3\times3`}</M> 矩阵，连阶数都不对；正确顺序是{' '}
          <M>{String.raw`B^{T}A^{T}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        看到 <M>{String.raw`(AB)^{T}`}</M> 就把转置分别放到 <M>A,B</M> 上；必须<strong>反序</strong>写成{' '}
        <M>{String.raw`B^{T}A^{T}`}</M>。另外，<M>AB</M> 有意义不代表 <M>BA</M> 也有意义。
      </>
    ),
  },
  {
    id: 'ch2-s2b-q2',
    type: 'multiple',
    layer: 'L2',
    tag: '运算律与反例',
    prompt: <>设 <M>A,B,C</M> 为同阶方阵，下列说法正确的有（多选）：</>,
    options: [
      <>
        <M>{String.raw`(AB)C=A(BC)`}</M>
      </>,
      <>
        <M>{String.raw`(A+B)^2=A^2+2AB+B^2`}</M>
      </>,
      <>
        若 <M>{String.raw`A\ne O`}</M> 且 <M>{String.raw`AB=AC`}</M>，则 <M>B=C</M>
      </>,
      <>
        <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>
      </>,
      <>
        若 <M>{String.raw`AB=BA`}</M>，则 <M>{String.raw`(AB)^2=A^2B^2`}</M>
      </>,
    ],
    correct: [0, 3, 4],
    explanation: (
      <>
        <p>
          A 对：这是结合律，对任意可乘矩阵都成立。
        </p>
        <p>
          B 错：正确的是 <M>{String.raw`(A+B)^2=A^2+AB+BA+B^2`}</M>；只有 <M>{String.raw`AB=BA`}</M> 时，中间的{' '}
          <M>{String.raw`AB+BA`}</M> 才能合并成 <M>{String.raw`2AB`}</M>。
        </p>
        <p>
          C 错：矩阵没有消去律；<M>{String.raw`AB=AC`}</M> 且 <M>{String.raw`A\ne O`}</M> 时不能约去 <M>A</M>。例 2.12 中就有{' '}
          <M>{String.raw`AB=AC=O`}</M> 而 <M>{String.raw`B\ne C`}</M> 的反例。
        </p>
        <p>D 对：这是转置的反序律。</p>
        <p>
          E 对：若 <M>{String.raw`AB=BA`}</M>，则 <M>{String.raw`(AB)^2=ABAB=A(BA)B=A(AB)B=A^2B^2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把数的公式照搬到矩阵上；能否交换、能否消去，都要先看条件。E 中若没有 <M>{String.raw`AB=BA`}</M>，结论不成立；B
        中若没有 <M>{String.raw`AB=BA`}</M>，<M>{String.raw`AB+BA`}</M> 不能写成 <M>{String.raw`2AB`}</M>。
      </>
    ),
  },
  {
    id: 'ch2-s2b-q3',
    type: 'boolean',
    layer: 'L3',
    tag: '矩阵的幂',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&3\\0&1\end{pmatrix}`}</M>。对任意正整数 <M>n</M>，都有{' '}
        <M>{String.raw`A^n=\begin{pmatrix}1&3^n\\0&1\end{pmatrix}`}</M>。
      </>
    ),
    answer: false,
    explanation: (
      <>
        <p>
          取 <M>n=2</M>：<M>{String.raw`A^2=\begin{pmatrix}1&6\\0&1\end{pmatrix}`}</M>，而 <M>{String.raw`3^2=9`}</M>，两者不相等，所以命题错误。
        </p>
        <p>
          正确的公式是 <M>{String.raw`A^n=\begin{pmatrix}1&3n\\0&1\end{pmatrix}`}</M>。把 <M>A</M> 写成 <M>{String.raw`A=E+N`}</M>，其中{' '}
          <M>{String.raw`N=\begin{pmatrix}0&3\\0&0\end{pmatrix}`}</M>，则 <M>{String.raw`N^2=O`}</M>。由于 <M>E</M> 与 <M>N</M> 可交换，
          <M>{String.raw`A^n=(E+N)^n=E+nN`}</M>，即 <M>{String.raw`\begin{pmatrix}1&3n\\0&1\end{pmatrix}`}</M>。
        </p>
        <p>
          也可用归纳法：设 <M>{String.raw`A^n=\begin{pmatrix}1&3n\\0&1\end{pmatrix}`}</M>，则{' '}
          <M>{String.raw`A^{n+1}=A^nA=\begin{pmatrix}1&3(n+1)\\0&1\end{pmatrix}`}</M>，成立。
        </p>
      </>
    ),
    pitfall: (
      <>
        把对角矩阵“每个对角元各自乘方”的规律误用到非对角元素上。这里右上角随 <M>n</M> 线性增长（<M>3n</M>），不是指数增长（
        <M>{String.raw`3^n`}</M>）。
      </>
    ),
  },
  {
    id: 'ch2-s2b-q4',
    type: 'numeric',
    layer: 'L3',
    tag: '含参数可交换',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}2&1\\a&3\end{pmatrix}`}</M>，<M>{String.raw`B=\begin{pmatrix}1&1\\1&2\end{pmatrix}`}</M>。若{' '}
        <M>{String.raw`AB=BA`}</M>，则 <M>a=</M> ______。
      </>
    ),
    answer: 1,
    answerText: <M>{String.raw`1`}</M>,
    explanation: (
      <>
        <p>
          先算两边：<M>{String.raw`AB=\begin{pmatrix}3&4\\a+3&a+6\end{pmatrix}`}</M>，
          <M>{String.raw`BA=\begin{pmatrix}2+a&4\\2+2a&7\end{pmatrix}`}</M>。
        </p>
        <p>
          逐位置比较：<M>{String.raw`(1,1)`}</M> 给出 <M>{String.raw`3=2+a`}</M>，即 <M>a=1</M>；<M>{String.raw`(2,2)`}</M> 给出{' '}
          <M>{String.raw`a+6=7`}</M>，也给出 <M>a=1</M>；<M>{String.raw`(2,1)`}</M> 给出 <M>{String.raw`a+3=2+2a`}</M>，同样{' '}
          <M>a=1</M>。所以 <M>a=1</M>。
        </p>
        <p>
          代回检验：<M>{String.raw`A=\begin{pmatrix}2&1\\1&3\end{pmatrix}`}</M> 时，两边都等于{' '}
          <M>{String.raw`\begin{pmatrix}3&4\\4&7\end{pmatrix}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        只比较一个位置就下结论；或把 <M>AB</M> 与 <M>BA</M> 的左右顺序算反。矩阵相等要求四个位置同时相等，最后要代回检验。
      </>
    ),
  },
  {
    id: 'ch2-s2b-q5',
    type: 'matrix',
    layer: 'L3',
    tag: '转置反序',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>，<M>{String.raw`B=\begin{pmatrix}2&1\\0&1\end{pmatrix}`}</M>，求{' '}
        <M>{String.raw`(AB)^{T}`}</M>。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [2, 6],
      [3, 7],
    ],
    prefix: <M>{String.raw`(AB)^{T}=`}</M>,
    explanation: (
      <>
        <p>
          先算 <M>AB</M>：<M>{String.raw`(AB)_{11}=1\cdot2+2\cdot0=2`}</M>，<M>{String.raw`(AB)_{12}=1\cdot1+2\cdot1=3`}</M>，
          <M>{String.raw`(AB)_{21}=3\cdot2+4\cdot0=6`}</M>，<M>{String.raw`(AB)_{22}=3\cdot1+4\cdot1=7`}</M>。
        </p>
        <p>
          所以 <M>{String.raw`AB=\begin{pmatrix}2&3\\6&7\end{pmatrix}`}</M>，转置得{' '}
          <M>{String.raw`(AB)^{T}=\begin{pmatrix}2&6\\3&7\end{pmatrix}`}</M>。
        </p>
        <p>
          按反序律验证：<M>{String.raw`B^{T}A^{T}=\begin{pmatrix}2&6\\3&7\end{pmatrix}`}</M>；而{' '}
          <M>{String.raw`A^{T}B^{T}=\begin{pmatrix}5&3\\8&4\end{pmatrix}`}</M> 并不等于它。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`(AB)^{T}`}</M> 算成 <M>{String.raw`A^{T}B^{T}`}</M>；或者漏掉“先算 <M>AB</M>”这一步，直接把 <M>A,B</M>{' '}
        的转置相乘。转置要反序：<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 2B                                                         */
/* ------------------------------------------------------------------ */

export function Section2B() {
  return (
    <>
      <p className="lead">
        加法与数乘都是“逐元素”的：同型就对应位置相加减，数乘就每个元素乘同一个数，难度只在检查形状。矩阵乘法不一样：它把左矩阵的一整行与右矩阵的一整列配对，再把乘积加起来。这条规则看起来复杂，却恰好是“先做一个变换、再做一个变换”的代数写法。下面从两个具体的两次代换出发，把“行乘列”逼出来。
      </p>

      <h3>三、矩阵与矩阵相乘</h3>

      <h4>1. 两次代换：乘法为什么不是对应元素相乘</h4>

      <p>
        先看一个具体问题。设有一组关系把 <M>{String.raw`x_1,x_2`}</M> 变成 <M>{String.raw`y_1,y_2`}</M>，再把{' '}
        <M>{String.raw`y_1,y_2`}</M> 变成 <M>{String.raw`z_1,z_2`}</M>：
      </p>
      <Eq>{String.raw`\begin{cases} y_1=x_1+2x_2,\\ y_2=3x_1-x_2, \end{cases}\qquad\qquad \begin{cases} z_1=2y_1-y_2,\\ z_2=y_1+y_2. \end{cases}`}</Eq>
      <p>
        直接代入，把 <M>z</M> 写成 <M>x</M> 的关系：
      </p>
      <Eq>{String.raw`z_1=2(x_1+2x_2)-(3x_1-x_2)=-x_1+5x_2,\qquad z_2=(x_1+2x_2)+(3x_1-x_2)=4x_1+x_2.`}</Eq>
      <p>
        于是两次代换合起来的效果是{' '}
        <M>{String.raw`z_1=-x_1+5x_2,\ z_2=4x_1+x_2`}</M>，系数表为{' '}
        <M>{String.raw`\begin{pmatrix}-1&5\\4&1\end{pmatrix}`}</M>。另一方面，第一次代换的系数表是{' '}
        <M>{String.raw`A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}`}</M>，第二次是{' '}
        <M>{String.raw`B=\begin{pmatrix}2&-1\\1&1\end{pmatrix}`}</M>。
      </p>
      <p>
        如果按“对应元素相乘”，会把 <M>A</M> 与 <M>B</M> 的对应位置相乘，得到{' '}
        <M>{String.raw`\begin{pmatrix}2&-2\\3&-1\end{pmatrix}`}</M>；它<strong>不是</strong>正确的系数表。问题出在交叉项：{' '}
        <M>{String.raw`z_1`}</M> 中的 <M>{String.raw`x_1`}</M> 既通过 <M>{String.raw`y_1`}</M> 的{' '}
        <M>{String.raw`2x_1`}</M> 出现，也通过 <M>{String.raw`y_2`}</M> 的 <M>{String.raw`-3x_1`}</M>{' '}
        出现，不能丢掉其中任何一路。
      </p>
      <p>正确的配对方式是“左矩阵的一行 × 右矩阵的一列”：</p>
      <ul>
        <li>
          <M>{String.raw`z_1`}</M> 中 <M>{String.raw`x_1`}</M> 的系数：<M>{String.raw`2\cdot1+(-1)\cdot3=-1`}</M>，即{' '}
          <M>B</M> 的第 1 行与 <M>A</M> 的第 1 列对应相乘再相加；
        </li>
        <li>
          <M>{String.raw`z_1`}</M> 中 <M>{String.raw`x_2`}</M> 的系数：<M>{String.raw`2\cdot2+(-1)\cdot(-1)=5`}</M>，即{' '}
          <M>B</M> 的第 1 行与 <M>A</M> 的第 2 列；
        </li>
        <li>
          <M>{String.raw`z_2`}</M> 中 <M>{String.raw`x_1`}</M> 的系数：<M>{String.raw`1\cdot1+1\cdot3=4`}</M>，即{' '}
          <M>B</M> 的第 2 行与 <M>A</M> 的第 1 列；
        </li>
        <li>
          <M>{String.raw`z_2`}</M> 中 <M>{String.raw`x_2`}</M> 的系数：<M>{String.raw`1\cdot2+1\cdot(-1)=1`}</M>，即{' '}
          <M>B</M> 的第 2 行与 <M>A</M> 的第 2 列。
        </li>
      </ul>
      <p>
        所以“先做 <M>A</M> 所表示的代换、再做 <M>B</M> 所表示的代换”，合起来的系数表就是{' '}
        <M>{String.raw`BA=\begin{pmatrix}-1&5\\4&1\end{pmatrix}`}</M>。注意这里的顺序：<strong>先做的 <M>A</M> 写在右边，后做的 <M>B</M> 写在左边</strong>。把二阶情形写成一般字母就是
      </p>
      <Eq>{String.raw`\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}e&f\\g&h\end{pmatrix}=\begin{pmatrix}ae+bg&af+bh\\ce+dg&cf+dh\end{pmatrix}.`}</Eq>
      <p>
        这个式子已经包含了矩阵乘法的全部秘密：<strong>左矩阵的第 <M>i</M> 行与右矩阵的第 <M>j</M> 列对应相乘再相加</strong>。一般情形只需把“两列”推广成 <M>s</M> 列。
      </p>

      <h4>2. 行乘列：矩阵乘法的定义</h4>

      <Definition label="定义 2.2.5" title="矩阵与矩阵的乘法">
        <p>
          设 <M>{String.raw`A=(a_{ik})_{m\times s}`}</M>，<M>{String.raw`B=(b_{kj})_{s\times n}`}</M>。只有当 <M>A</M>{' '}
          的列数等于 <M>B</M> 的行数（都是 <M>s</M>）时，<M>A</M> 与 <M>B</M> 的乘积 <M>AB</M> 才有定义；它是{' '}
          <M>{String.raw`m\times n`}</M> 矩阵 <M>{String.raw`C=(c_{ij})`}</M>，其中
        </p>
        <Eq>{String.raw`c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{is}b_{sj}=\sum_{k=1}^{s}a_{ik}b_{kj}\qquad(i=1,\dots,m;\ j=1,\dots,n).`}</Eq>
        <p>
          也就是说：<M>AB</M> 的第 <M>i</M> 行第 <M>j</M> 列元素，是 <M>A</M> 的第 <M>i</M> 行与 <M>B</M> 的第{' '}
          <M>j</M> 列对应元素乘积之和。下标 <M>i</M> 来自 <M>A</M> 的行、<M>j</M> 来自 <M>B</M> 的列，<M>k</M>{' '}
          是同时扫过“<M>A</M> 的列”与“<M>B</M> 的行”的配对指标。
        </p>
      </Definition>

      <p>
        定义成立的前提是 <M>A</M> 的列数等于 <M>B</M> 的行数；否则“第 <M>k</M> 个元素”对不上，乘积没有定义。注意：
        <strong>没有定义不等于“等于零矩阵”</strong>，答题时不能写 <M>{String.raw`AB=O`}</M>。另外，<M>AB</M> 中 <M>A</M>{' '}
        在左、<M>B</M> 在右；交换左右得到的 <M>BA</M> 是另一个乘积，形状与数值都可能不同。
      </p>

      <p>
        先看一个元素怎样算出来。图 2.4 取 <M>{String.raw`A=\begin{pmatrix}2&1&-1\\0&3&2\end{pmatrix}`}</M>（<M>{String.raw`2\times3`}</M>）与{' '}
        <M>{String.raw`B=\begin{pmatrix}1&2\\3&-1\\0&4\end{pmatrix}`}</M>（<M>{String.raw`3\times2`}</M>），高亮 <M>A</M> 的第 2 行与{' '}
        <M>B</M> 的第 2 列，展示 <M>{String.raw`c_{22}`}</M> 的配对过程。按同样的方法可以求出全部元素（例 2.10）。
      </p>

      <Figure
        label="图 2.4"
        caption={
          <>
            “行乘列”的一次完整计算：<M>A</M> 的第 2 行 <M>{String.raw`(0,3,2)`}</M> 与 <M>B</M> 的第 2 列{' '}
            <M>{String.raw`(2,-1,4)^{\mathrm T}`}</M> 对应相乘再相加，得{' '}
            <M>{String.raw`c_{22}=0\cdot2+3\cdot(-1)+2\cdot4=5`}</M>。（窄屏可左右滑动查看完整图。）
          </>
        }
      >
        <MatMulRowColumnFigure />
      </Figure>

      <p>
        形状规则同样重要。图 2.5 把“中间维数必须相同”画成了盒子：<M>A</M> 的列数与 <M>B</M> 的行数必须相等；一旦相等，结果{' '}
        <M>AB</M> 的行数来自 <M>A</M>、列数来自 <M>B</M>，即
      </p>
      <Eq>{String.raw`(m\times s)(s\times n)=m\times n.`}</Eq>
      <p>
        中间那个 <M>s</M> 被“消去”，外面两个数保留下来。若中间维数对不上（例如 <M>{String.raw`2\times3`}</M> 乘{' '}
        <M>{String.raw`2\times3`}</M>），乘积就没有定义，而不是等于零矩阵。
      </p>

      <Figure
        label="图 2.5"
        caption={
          <>
            维数匹配：左矩阵的列数必须等于右矩阵的行数；结果的行数来自左矩阵、列数来自右矩阵。图中 <M>{String.raw`A'B'`}</M>{' '}
            的中间维数 3 与 2 不等，因此没有定义。（窄屏可左右滑动查看完整图。）
          </>
        }
      >
        <DimensionMatchingFigure />
      </Figure>

      <Example
        label="例 2.10"
        title="2×3 乘 3×2：AB 与 BA 连形状都不同"
        tag="基础"
        problem={
          <p>
            设 <M>{String.raw`A=\begin{pmatrix}2&1&-1\\0&3&2\end{pmatrix}`}</M>，
            <M>{String.raw`B=\begin{pmatrix}1&2\\3&-1\\0&4\end{pmatrix}`}</M>。求 <M>AB</M> 与 <M>BA</M>，并说明它们的形状。
          </p>
        }
        idea={
          <>
            先写形状：<M>A</M> 是 <M>{String.raw`2\times3`}</M>，<M>B</M> 是 <M>{String.raw`3\times2`}</M>，所以 <M>AB</M> 是{' '}
            <M>{String.raw`2\times2`}</M>；<M>BA</M> 是 <M>{String.raw`(3\times2)(2\times3)`}</M>，结果是{' '}
            <M>{String.raw`3\times3`}</M>。两个乘积都有定义，但形状不同。再按“行乘列”逐格计算。
          </>
        }
        solution={
          <>
            <p>
              <strong>AB（<M>{String.raw`2\times2`}</M>）：</strong>用 <M>A</M> 的行配 <M>B</M> 的列。
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}2\cdot1+1\cdot3+(-1)\cdot0&2\cdot2+1\cdot(-1)+(-1)\cdot4\\0\cdot1+3\cdot3+2\cdot0&0\cdot2+3\cdot(-1)+2\cdot4\end{pmatrix}=\begin{pmatrix}5&-1\\9&5\end{pmatrix}.`}</Eq>
            <p>
              <strong>BA（<M>{String.raw`3\times3`}</M>）：</strong>用 <M>B</M> 的行配 <M>A</M> 的列。
            </p>
            <Eq>{String.raw`BA=\begin{pmatrix}1\cdot2+2\cdot0&1\cdot1+2\cdot3&1\cdot(-1)+2\cdot2\\3\cdot2+(-1)\cdot0&3\cdot1+(-1)\cdot3&3\cdot(-1)+(-1)\cdot2\\0\cdot2+4\cdot0&0\cdot1+4\cdot3&0\cdot(-1)+4\cdot2\end{pmatrix}=\begin{pmatrix}2&7&3\\6&0&-5\\0&12&8\end{pmatrix}.`}</Eq>
            <p>
              <M>AB</M> 是 <M>{String.raw`2\times2`}</M> 矩阵，<M>BA</M> 是 <M>{String.raw`3\times3`}</M> 矩阵，连阶数都不同，当然不相等。
            </p>
          </>
        }
        keyPoint={
          <>
            两个乘积都存在，并不意味着它们同型。<M>AB</M> 与 <M>BA</M> 都有定义的条件是：<M>A</M> 的列数等于 <M>B</M>{' '}
            的行数，且 <M>B</M> 的列数等于 <M>A</M> 的行数，即 <M>A,B</M> 互为“相反形状”；这时 <M>AB</M> 与 <M>BA</M>{' '}
            的阶数分别是 <M>A</M> 的行数与 <M>B</M> 的行数。
          </>
        }
        pitfall={
          <>
            <M>BA</M> 的每个元素都是“<M>B</M> 的行 × <M>A</M> 的列”，不要把 <M>AB</M> 的结果直接转置或照抄；先写出结果形状，再逐格算。
          </>
        }
        method={
          <>
            乘法前先标形状：<M>{String.raw`(2\times3)(3\times2)=2\times2`}</M>，<M>{String.raw`(3\times2)(2\times3)=3\times3`}</M>。形状是检查计算的第一道防线。
          </>
        }
      />

      <p>
        在实验 2.3 中，你可以自己修改 <M>A,B</M> 的行列数与元素，点击 <M>C</M> 的某个元素，看它是 <M>A</M> 的哪一行与{' '}
        <M>B</M> 的哪一列算出来的；也可以故意把中间维数改成不相等，看实验怎样提示“不能相乘”。
      </p>
      <MatrixMultiplyLab />

      <h4>3. 特殊情形：行乘列、列乘行与单位矩阵</h4>

      <p>
        <strong>行矩阵乘列矩阵。</strong> <M>{String.raw`1\times s`}</M> 的行矩阵与 <M>{String.raw`s\times1`}</M>{' '}
        的列矩阵相乘，得到 <M>{String.raw`1\times1`}</M> 矩阵，通常直接写成一个数。例如
      </p>
      <Eq>{String.raw`\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}=1\cdot3+2\cdot4=11.`}</Eq>
      <p>
        <strong>列矩阵乘行矩阵。</strong> <M>{String.raw`m\times1`}</M> 的列向量 <M>{String.raw`\alpha`}</M> 与{' '}
        <M>{String.raw`1\times n`}</M> 的行向量 <M>{String.raw`\beta^{T}`}</M> 相乘，得到 <M>{String.raw`m\times n`}</M>{' '}
        矩阵 <M>{String.raw`\alpha\beta^{T}`}</M>，其第 <M>(i,j)</M> 元是 <M>{String.raw`\alpha_i\beta_j`}</M>。例如
      </p>
      <Eq>{String.raw`\begin{pmatrix}3\\4\end{pmatrix}\begin{pmatrix}1&2\end{pmatrix}=\begin{pmatrix}3&6\\4&8\end{pmatrix}.`}</Eq>
      <p>
        这种矩阵的每一行都是 <M>{String.raw`\beta^{T}`}</M> 的倍数，每一列都是 <M>{String.raw`\alpha`}</M>{' '}
        的倍数；例 2.13 会看到，它的幂特别好算。注意 <M>{String.raw`\alpha\beta^{T}`}</M> 是矩阵，而{' '}
        <M>{String.raw`\beta^{T}\alpha`}</M> 是 <M>{String.raw`1\times1`}</M> 的数，两者不要混。
      </p>
      <p>
        <strong>单位矩阵。</strong> 对任意 <M>{String.raw`m\times n`}</M> 矩阵 <M>A</M>，有
      </p>
      <Eq>{String.raw`E_mA=AE_n=A.`}</Eq>
      <p>
        也就是说，<M>{String.raw`E_m`}</M> 在左边乘不改变 <M>A</M>，<M>{String.raw`E_n`}</M> 在右边乘也不改变 <M>A</M>；<M>E</M>{' '}
        在乘法中就像数 1。若 <M>A</M> 是 <M>n</M> 阶方阵，则 <M>{String.raw`EA=AE=A`}</M>。注意 <M>E</M>{' '}
        的阶数要与 <M>A</M> 的行数或列数匹配，不能随便乘一个 <M>E</M>。
      </p>

      <Example
        label="例 2.11"
        title="AB 与 BA 不相等：2 阶反例与“列乘行”"
        tag="基础"
        problem={
          <>
            <p>
              （1）设 <M>{String.raw`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}2&1\\1&3\end{pmatrix}`}</M>。求 <M>AB</M>、<M>BA</M>，并比较它们是否相等。
            </p>
            <p>
              （2）设 <M>u=(1,2)</M>，<M>{String.raw`v=(3,4)^{T}`}</M>。求 <M>uv</M> 与 <M>vu</M>，并说明它们的形状。
            </p>
          </>
        }
        idea={
          <>
            （1）两个都是 2 阶方阵，乘积都是 2 阶；逐个元素按“行乘列”算，再比较对应位置。（2）<M>u</M> 是{' '}
            <M>{String.raw`1\times2`}</M> 行矩阵，<M>v</M> 是 <M>{String.raw`2\times1`}</M> 列矩阵：<M>uv</M> 是{' '}
            <M>{String.raw`1\times1`}</M>，<M>vu</M> 是 <M>{String.raw`2\times2`}</M>。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}1\cdot2+2\cdot1&1\cdot1+2\cdot3\\3\cdot2+4\cdot1&3\cdot1+4\cdot3\end{pmatrix}=\begin{pmatrix}4&7\\10&15\end{pmatrix},`}</Eq>
            <Eq>{String.raw`BA=\begin{pmatrix}2\cdot1+1\cdot3&2\cdot2+1\cdot4\\1\cdot1+3\cdot3&1\cdot2+3\cdot4\end{pmatrix}=\begin{pmatrix}5&8\\10&14\end{pmatrix}.`}</Eq>
            <p>
              比较对应元素：<M>{String.raw`(AB)_{11}=4\ne5=(BA)_{11}`}</M>，所以 <M>AB\ne BA</M>（也有{' '}
              <M>{String.raw`(AB)_{12}=7\ne8=(BA)_{12}`}</M>）。只要有一个位置不同，两个矩阵就不相等。
            </p>
            <p>
              <strong>（2）</strong>
            </p>
            <Eq>{String.raw`uv=\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}=1\cdot3+2\cdot4=11,`}</Eq>
            <Eq>{String.raw`vu=\begin{pmatrix}3\\4\end{pmatrix}\begin{pmatrix}1&2\end{pmatrix}=\begin{pmatrix}3&6\\4&8\end{pmatrix}.`}</Eq>
            <p>
              <M>uv</M> 是 <M>{String.raw`1\times1`}</M> 矩阵（一个数），<M>vu</M> 是 <M>{String.raw`2\times2`}</M> 矩阵；交换顺序后连形状都变了。
            </p>
          </>
        }
        keyPoint={
          <>
            矩阵乘法一般<strong>不满足交换律</strong>：<M>AB\ne BA</M> 是常态。判断 <M>AB</M> 与 <M>BA</M> 是否相等，先确认同型，再逐位置比较；证明“不相等”只需找到一个不相等的对应元素。
          </>
        }
        pitfall={
          <>
            不要因为 <M>AB</M> 与 <M>BA</M> 都是 2 阶方阵，就以为它们相等；矩阵相等要求每个对应元素都相等。也不要把 <M>uv</M> 与{' '}
            <M>vu</M> 混为一谈：一个是数，一个是矩阵。
          </>
        }
        method={
          <>
            判断 <M>AB</M> 与 <M>BA</M> 是否相等：先确认同型，再逐位比较；若要证明“不相等”，一个反例元素足够。遇到行向量与列向量相乘，先看谁在左、谁在右，写下形状再算。
          </>
        }
      />

      <Figure
        label="图 2.6"
        caption={
          <>
            例 2.11 中的 <M>AB</M> 与 <M>BA</M>：<M>A</M> 在左时得到{' '}
            <M>{String.raw`\begin{pmatrix}4&7\\10&15\end{pmatrix}`}</M>，<M>B</M> 在左时得到{' '}
            <M>{String.raw`\begin{pmatrix}5&8\\10&14\end{pmatrix}`}</M>，两者不相等。从复合变换看，<M>AB</M> 表示先做 <M>B</M>{' '}
            再做 <M>A</M>，<M>BA</M> 表示先做 <M>A</M> 再做 <M>B</M>；顺序不同，结果一般不同。（窄屏可左右滑动查看完整图。）
          </>
        }
      >
        <ABvsBAFigure />
      </Figure>

      <Insight title="为什么乘法不满足交换律，却满足结合律">
        <p>
          从“变换的复合”看最清楚：先做 <M>B</M> 再做 <M>A</M>，与先做 <M>A</M> 再做 <M>B</M>，一般不是同一个变换，所以{' '}
          <M>AB\ne BA</M>。但“先做 <M>C</M>、再做 <M>B</M>、最后做 <M>A</M>”只有一种顺序，无论先结合前两个还是后两个，结果都是同一个三步复合，所以{' '}
          <M>{String.raw`(AB)C=A(BC)`}</M>。交换律涉及“换顺序”，结合律只涉及“加括号”，两者不是一回事。
        </p>
      </Insight>

      <h4>4. 运算律与反例：不交换、零因子、无消去律</h4>

      <Theorem label="定理 2.2.3" title="矩阵乘法的运算律">
        <p>在下述运算都有意义时，矩阵乘法满足：</p>
        <ol className="steps">
          <li>
            <strong>结合律：</strong><M>{String.raw`(AB)C=A(BC)`}</M>；
          </li>
          <li>
            <strong>分配律：</strong><M>{String.raw`A(B+C)=AB+AC`}</M>，<M>{String.raw`(A+B)C=AC+BC`}</M>；
          </li>
          <li>
            <strong>与数乘相容：</strong><M>{String.raw`k(AB)=(kA)B=A(kB)`}</M>（<M>k</M> 为任意数）；
          </li>
          <li>
            <strong>单位矩阵：</strong>若 <M>A</M> 是 <M>{String.raw`m\times n`}</M> 矩阵，则 <M>{String.raw`E_mA=AE_n=A`}</M>。
          </li>
        </ol>
        <p>
          <strong>结合律的证明思路：</strong>比较 <M>{String.raw`(AB)C`}</M> 与 <M>{String.raw`A(BC)`}</M> 的第 <M>(i,j)</M>{' '}
          元，两者都等于{' '}
          <M>{String.raw`\sum_{k}\sum_{l}a_{ik}b_{kl}c_{lj}`}</M>，只是求和次序不同；分配律与数乘相容性逐元素验证即可。
        </p>
      </Theorem>

      <p>
        请特别注意：定理 2.2.3 里<strong>没有交换律</strong>。一般 <M>AB\ne BA</M>；只有当 <M>AB=BA</M>{' '}
        时，才称 <M>A</M> 与 <M>B</M> 可交换。定理也<strong>没有消去律</strong>，并且矩阵乘法<strong>有零因子</strong>：由{' '}
        <M>AB=O</M> 不能推出 <M>A=O</M> 或 <M>B=O</M>；由 <M>AB=AC</M> 且 <M>{String.raw`A\ne O`}</M> 也不能推出{' '}
        <M>B=C</M>。这些结论都与数的乘法不同，例 2.12 会给出具体反例。
      </p>

      <p>
        因此，把数的乘法公式搬到矩阵上时，必须保持 <M>A,B</M> 的左右顺序。一般地，
      </p>
      <Eq>{String.raw`(A+B)^2=A^2+AB+BA+B^2,\qquad (AB)^2=ABAB,`}</Eq>
      <p>
        只有在 <M>AB=BA</M> 时，才有 <M>{String.raw`AB+BA=2AB`}</M>、<M>{String.raw`(AB)^2=A^2B^2`}</M>，以及{' '}
        <M>{String.raw`(A+B)^2=A^2+2AB+B^2`}</M>。同样，
      </p>
      <Eq>{String.raw`(A-B)(A+B)=A^2-AB+BA-B^2,`}</Eq>
      <p>
        一般也不等于 <M>{String.raw`A^2-B^2`}</M>；只有 <M>AB=BA</M> 时才能合并成 <M>{String.raw`A^2-B^2`}</M>。
      </p>

      <Pitfall title="展开公式不能照搬：先看能不能交换">
        <p>
          取 <M>{String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix}`}</M>，<M>{String.raw`B=\begin{pmatrix}1&0\\1&1\end{pmatrix}`}</M>。可以算出
        </p>
        <Eq>{String.raw`A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix},\quad B^2=\begin{pmatrix}1&0\\2&1\end{pmatrix},\quad AB=\begin{pmatrix}2&1\\1&1\end{pmatrix},\quad BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}.`}</Eq>
        <p>于是</p>
        <Eq>{String.raw`(A+B)^2=\begin{pmatrix}5&4\\4&5\end{pmatrix},\qquad A^2+2AB+B^2=\begin{pmatrix}6&4\\4&4\end{pmatrix},`}</Eq>
        <p>
          两者不相等；正确展开是 <M>{String.raw`A^2+AB+BA+B^2`}</M>。这里 <M>AB\ne BA</M>，中间两项不能合并。把数的完全平方公式直接照搬，是本章最常见的失分点之一。
        </p>
      </Pitfall>

      <Example
        label="例 2.12"
        title="零因子与消去律失效"
        tag="反例"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&4\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}2&-2\\-1&1\end{pmatrix}`}</M>，
              <M>{String.raw`C=\begin{pmatrix}2&0\\-1&0\end{pmatrix}`}</M>。
            </p>
            <p>（1）计算 <M>AB</M>，说明“<M>AB=O</M>”能否推出 <M>A=O</M> 或 <M>B=O</M>；</p>
            <p>
              （2）计算 <M>AC</M>，说明“<M>AB=AC</M> 且 <M>{String.raw`A\ne O`}</M>”能否推出 <M>B=C</M>；
            </p>
            <p>
              （3）计算 <M>BA</M>，说明“<M>AB=O</M>”是否意味着“<M>BA=O</M>”。
            </p>
          </>
        }
        idea={
          <>
            直接按“行乘列”计算；观察结果中出现零矩阵，但参与运算的矩阵并不都是零矩阵。三问分别对应零因子、消去律与交换顺序。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}1\cdot2+2\cdot(-1)&1\cdot(-2)+2\cdot1\\2\cdot2+4\cdot(-1)&2\cdot(-2)+4\cdot1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O.`}</Eq>
            <p>
              但 <M>A</M> 与 <M>B</M> 都不是零矩阵。所以 <M>AB=O</M> 不能推出 <M>A=O</M> 或 <M>B=O</M>：矩阵有零因子。
            </p>
            <p>
              <strong>（2）</strong>
            </p>
            <Eq>{String.raw`AC=\begin{pmatrix}1\cdot2+2\cdot(-1)&1\cdot0+2\cdot0\\2\cdot2+4\cdot(-1)&2\cdot0+4\cdot0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O.`}</Eq>
            <p>
              所以 <M>AB=AC=O</M>，但 <M>B\ne C</M>。即使 <M>{String.raw`A\ne O`}</M>，也不能由 <M>AB=AC</M> 约去 <M>A</M> 得到{' '}
              <M>B=C</M>。消去律不成立；只有当 <M>A</M> 可逆时，才能在 <M>AB=AC</M> 两边左乘 <M>{String.raw`A^{-1}`}</M>{' '}
              得到 <M>B=C</M>（§2.3）。
            </p>
            <p>
              <strong>（3）</strong>
            </p>
            <Eq>{String.raw`BA=\begin{pmatrix}2\cdot1+(-2)\cdot2&2\cdot2+(-2)\cdot4\\(-1)\cdot1+1\cdot2&(-1)\cdot2+1\cdot4\end{pmatrix}=\begin{pmatrix}-2&-4\\1&2\end{pmatrix}\ne O.`}</Eq>
            <p>
              所以 <M>AB=O</M> 也不意味着 <M>BA=O</M>：<M>AB</M> 与 <M>BA</M> 是两个不同的乘积。
            </p>
            <p>
              <strong>为什么 <M>A</M> 能把非零矩阵乘成 <M>O</M>？</strong>看列向量：<M>{String.raw`A\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}`}</M>。而{' '}
              <M>B</M> 的两列分别是 <M>{String.raw`(2,-1)^{T}`}</M> 与 <M>{String.raw`(-2,1)^{T}`}</M>，都是{' '}
              <M>{String.raw`(2,-1)^{T}`}</M> 的倍数；<M>C</M> 的非零列也是 <M>{String.raw`(2,-1)^{T}`}</M>。所以用 <M>A</M>{' '}
              左乘它们时，每一列都被送到零向量，结果自然是零矩阵。
            </p>
          </>
        }
        keyPoint={
          <>
            矩阵乘法没有“乘积为零则因子为零”，也没有“两边同除一个矩阵”的消去律；可逆矩阵是例外——可逆时才能消去（§2.3）。另外，<M>AB=O</M> 不能推出 <M>BA=O</M>。
          </>
        }
        pitfall={
          <>
            在矩阵方程中直接约去公因子（如由 <M>AB=AC</M> 划掉 <M>A</M>）是最危险的错误之一；只有确认 <M>A</M> 可逆，才可以左乘{' '}
            <M>{String.raw`A^{-1}`}</M>。也不要以为“两个非零矩阵的乘积一定非零”。
          </>
        }
        method={
          <>
            判断“能否消去”：看公因子是否可逆；找“零因子”反例：让左矩阵的行成比例、右矩阵的列成比例（或直接取简单的分块形式），再逐格验证。证明不成立，只需一个反例。
          </>
        }
      />

      <p>
        在实验 2.4 中，你可以同时观察 <M>AB</M> 与 <M>BA</M>，切换“可交换”“不可交换”“<M>AB=O</M>”等预设，并交换 <M>A,B</M>{' '}
        的位置看结果怎样变化；也可以自己输入矩阵，找一组 <M>AB=BA</M> 的例子。
      </p>
      <NonCommutativityLab />

      <h4>5. 方阵的幂：对角、三角与秩一</h4>

      <Definition label="定义 2.2.6" title="方阵的幂">
        <p>
          设 <M>A</M> 为 <M>n</M> 阶方阵。规定 <M>{String.raw`A^1=A`}</M>，<M>{String.raw`A^{k+1}=A^kA`}</M>（<M>k=1,2,\dots</M>），并约定{' '}
          <M>{String.raw`A^0=E_n`}</M>。称 <M>{String.raw`A^k`}</M> 为 <M>A</M> 的 <M>k</M> 次幂。
        </p>
      </Definition>

      <p>
        只有方阵才有幂：<M>{String.raw`A^2=AA`}</M> 要求 <M>A</M> 的列数等于 <M>A</M> 的行数，即 <M>A</M> 是方阵。由结合律，对非负整数{' '}
        <M>k,l</M> 有
      </p>
      <Eq>{String.raw`A^kA^l=A^{k+l},\qquad (A^k)^l=A^{kl}.`}</Eq>
      <p>
        注意：<M>{String.raw`(AB)^k`}</M> 一般不等于 <M>{String.raw`A^kB^k`}</M>（例如 <M>{String.raw`(AB)^2=ABAB`}</M>，两个{' '}
        <M>B</M> 并不挨着），只有 <M>AB=BA</M> 时才能像数一样交换。下面三类方阵的幂在考试中最常见。
      </p>
      <ul>
        <li>
          <strong>对角矩阵：</strong>若 <M>{String.raw`D=\operatorname{diag}(d_1,\dots,d_n)`}</M>，则{' '}
          <M>{String.raw`D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)`}</M>，每个对角元各自乘方。例如{' '}
          <M>{String.raw`\operatorname{diag}(2,-1)^n=\operatorname{diag}(2^n,(-1)^n)`}</M>。
        </li>
        <li>
          <strong>三角矩阵：</strong>上（下）三角矩阵的幂仍是同型上（下）三角矩阵；具体元素常靠归纳，或把 <M>T</M> 拆成{' '}
          <M>E+N</M> 且 <M>{String.raw`N^2=O`}</M>（见下面的小技巧）。
        </li>
        <li>
          <strong>秩一矩阵：</strong>设 <M>{String.raw`\alpha,\beta`}</M> 为 <M>n</M> 维列向量，<M>{String.raw`A=\alpha\beta^{T}`}</M>。由结合律
        </li>
      </ul>
      <Eq>{String.raw`A^2=(\alpha\beta^{T})(\alpha\beta^{T})=\alpha(\beta^{T}\alpha)\beta^{T}=(\beta^{T}\alpha)\alpha\beta^{T}=(\beta^{T}\alpha)A.`}</Eq>
      <p>
        由于 <M>{String.raw`\beta^{T}\alpha`}</M> 是 <M>{String.raw`1\times1`}</M> 的数，可以提到前面；归纳得
      </p>
      <Eq>{String.raw`A^k=(\beta^{T}\alpha)^{k-1}A\qquad(k\ge1).`}</Eq>
      <p>
        特别地，若 <M>{String.raw`\beta^{T}\alpha=0`}</M>，则 <M>{String.raw`A^2=O`}</M>，从而 <M>{String.raw`A^k=O`}</M>（<M>k\ge2</M>）。注意{' '}
        <M>{String.raw`\beta^{T}\alpha`}</M> 是数，<M>{String.raw`\alpha\beta^{T}`}</M> 是矩阵；也不能把{' '}
        <M>{String.raw`(\alpha\beta^{T})^k`}</M> 写成 <M>{String.raw`\alpha^k(\beta^{T})^k`}</M>。
      </p>
      <p>
        <strong>小技巧（<M>E+N</M> 型）：</strong>若方阵 <M>A</M> 能写成 <M>A=E+N</M> 且 <M>{String.raw`N^2=O`}</M>，则{' '}
        <M>E</M> 与 <M>N</M> 可交换，二项式展开中 <M>{String.raw`N^2`}</M> 及更高次项全为 <M>O</M>，于是
      </p>
      <Eq>{String.raw`A^k=(E+N)^k=E+kN\qquad(k\ge1).`}</Eq>
      <p>
        例 2.13 的三角矩阵就是这种情形：把 <M>T</M> 拆成 <M>E</M> 加一个平方为零的矩阵，<M>{String.raw`T^n`}</M> 立刻算出来。
      </p>

      <Example
        label="例 2.13"
        title="秩一矩阵与三角矩阵的幂"
        tag="考试风格"
        problem={
          <>
            <p>
              （1）设 <M>{String.raw`\alpha=\begin{pmatrix}2\\1\\-1\end{pmatrix}`}</M>，
              <M>{String.raw`\beta=\begin{pmatrix}1\\3\\2\end{pmatrix}`}</M>，<M>{String.raw`A=\alpha\beta^{T}`}</M>。写出 <M>A</M>，求{' '}
              <M>{String.raw`A^2`}</M> 与 <M>{String.raw`A^n`}</M>（<M>n</M> 为正整数）。
            </p>
            <p>
              （2）设 <M>{String.raw`T=\begin{pmatrix}1&2\\0&1\end{pmatrix}`}</M>，求 <M>{String.raw`T^n`}</M>（<M>n</M> 为正整数）。
            </p>
          </>
        }
        idea={
          <>
            （1）<M>A</M> 是一列乘一行（秩一矩阵），先用结合律把中间的 <M>{String.raw`\beta^{T}\alpha`}</M>{' '}
            缩成一个数，再找规律。（2）<M>T</M> 是三角矩阵，可以算 <M>{String.raw`T^2,T^3`}</M> 找规律并用归纳法，也可以写成{' '}
            <M>T=E+N</M>，用 <M>{String.raw`N^2=O`}</M> 的二项式技巧。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>先算内积：
            </p>
            <Eq>{String.raw`\beta^{T}\alpha=1\cdot2+3\cdot1+2\cdot(-1)=2+3-2=3,`}</Eq>
            <p>这是一个数。于是</p>
            <Eq>{String.raw`A=\alpha\beta^{T}=\begin{pmatrix}2\\1\\-1\end{pmatrix}\begin{pmatrix}1&3&2\end{pmatrix}=\begin{pmatrix}2&6&4\\1&3&2\\-1&-3&-2\end{pmatrix},`}</Eq>
            <Eq>{String.raw`A^2=(\alpha\beta^{T})(\alpha\beta^{T})=\alpha(\beta^{T}\alpha)\beta^{T}=3\alpha\beta^{T}=3A=\begin{pmatrix}6&18&12\\3&9&6\\-3&-9&-6\end{pmatrix}.`}</Eq>
            <p>
              由 <M>{String.raw`A^1=3^0A`}</M>、<M>{String.raw`A^2=3A`}</M>，归纳得
            </p>
            <Eq>{String.raw`A^n=3^{n-1}A=3^{n-1}\begin{pmatrix}2&6&4\\1&3&2\\-1&-3&-2\end{pmatrix}\qquad(n\ge1).`}</Eq>
            <p>
              <strong>检验：</strong><M>n=1</M> 时 <M>{String.raw`3^0A=A`}</M>；<M>n=2</M> 时 <M>{String.raw`3^1A=3A`}</M>，与上面一致。
            </p>
            <p>
              <strong>（2）</strong>把 <M>T</M> 写成 <M>T=E+N</M>，其中{' '}
              <M>{String.raw`N=\begin{pmatrix}0&2\\0&0\end{pmatrix}`}</M>。则 <M>{String.raw`N^2=O`}</M>，且 <M>E</M> 与 <M>N</M>{' '}
              可交换，所以
            </p>
            <Eq>{String.raw`T^n=(E+N)^n=E+nN=\begin{pmatrix}1&2n\\0&1\end{pmatrix}.`}</Eq>
            <p>
              <strong>检验：</strong><M>n=1</M> 时为 <M>T</M>；<M>n=2</M> 时为{' '}
              <M>{String.raw`\begin{pmatrix}1&4\\0&1\end{pmatrix}`}</M>；<M>n=3</M> 时为{' '}
              <M>{String.raw`\begin{pmatrix}1&6\\0&1\end{pmatrix}`}</M>。也可以直接用归纳法：若{' '}
              <M>{String.raw`T^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}`}</M>，则 <M>{String.raw`T^{n+1}=T^nT`}</M> 的右上角为{' '}
              <M>{String.raw`2n+2=2(n+1)`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            秩一矩阵 <M>{String.raw`A=\alpha\beta^{T}`}</M> 的幂：<M>{String.raw`A^n=(\beta^{T}\alpha)^{n-1}A`}</M>，核心是结合律与“内积是数”。三角矩阵若可写成{' '}
            <M>A=E+N</M> 且 <M>{String.raw`N^2=O`}</M>，则 <M>{String.raw`A^n=E+nN`}</M>；对角矩阵则每个对角元各自乘方。
          </>
        }
        pitfall={
          <>
            不要把 <M>{String.raw`\beta^{T}\alpha`}</M> 与 <M>{String.raw`\alpha\beta^{T}`}</M> 搞混：前者是数，后者是矩阵；不要把{' '}
            <M>{String.raw`A^n`}</M> 写成 <M>{String.raw`3^nA`}</M>；也不要把 <M>{String.raw`T^n`}</M> 的右上角写成{' '}
            <M>{String.raw`2^n`}</M>（这里是 <M>2n</M>）。
          </>
        }
        method={
          <>
            先识别结构：秩一（一列乘一行）用结合律缩成“数 × 原矩阵”；对角矩阵逐元乘方；三角矩阵用 <M>E+N</M>（<M>{String.raw`N^2=O`}</M>）或归纳法。最后代 <M>n=1,2</M> 检验。
          </>
        }
      />

      <ExamNote title="矩阵乘法：先查维数，再查顺序，最后查反例">
        <p>
          <strong>看到什么信号 → 用什么方法。</strong>“求 <M>AB</M> 或 <M>BA</M>”先写形状 <M>{String.raw`(m\times s)(s\times n)=m\times n`}</M>，中间不等就是“无定义”；“判断能否交换”要么证明 <M>AB=BA</M>，要么给一个反例；“<M>AB=O</M>”立刻想到零因子。
        </p>
        <p>
          <strong>必背结论。</strong>结合律、分配律、<M>{String.raw`k(AB)=(kA)B=A(kB)`}</M>、<M>{String.raw`E_mA=AE_n=A`}</M>；不交换、无消去律、有零因子；
          <M>{String.raw`(A+B)^2=A^2+AB+BA+B^2`}</M>，只有 <M>AB=BA</M> 时才能合并成 <M>{String.raw`A^2+2AB+B^2`}</M>；秩一矩阵{' '}
          <M>{String.raw`A=\alpha\beta^{T}`}</M> 有 <M>{String.raw`A^n=(\beta^{T}\alpha)^{n-1}A`}</M>。
        </p>
        <p>
          <strong>步骤分在哪里。</strong>计算题先标形状、再逐格写“行乘列”的乘积之和；反例题要把“两个非零矩阵”与“乘积为零”都写出来；可交换的证明要按定义把对应位置一一比较。
        </p>
        <p>
          <strong>易错。</strong>把“无定义”写成 <M>{String.raw`AB=O`}</M>；把 <M>{String.raw`(AB)^2`}</M> 写成 <M>{String.raw`A^2B^2`}</M>；由{' '}
          <M>AB=AC</M> 擅自约去 <M>A</M>；计算 <M>BA</M> 时仍用 <M>AB</M> 的配对；把 <M>{String.raw`\beta^{T}\alpha`}</M> 与{' '}
          <M>{String.raw`\alpha\beta^{T}`}</M> 混为一谈；把 <M>{String.raw`T^n`}</M> 的右上角写成 <M>{String.raw`2^n`}</M>。
        </p>
      </ExamNote>

      <h3>四、矩阵的转置</h3>

      <p>
        矩阵乘法还有一位形影不离的伙伴：<strong>转置</strong>。它把一张表的行与列互换；单独看只是“把表翻过来”，但和乘积放在一起，就会出现一条重要的“反序”规律：
        <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>。这一小节先定义转置与对称矩阵，再证明这条规律，并用例题把乘法与转置串起来。
      </p>

      <h4>6. 转置：把行与列互换</h4>

      <Definition label="定义 2.2.7" title="转置矩阵">
        <p>
          把 <M>{String.raw`m\times n`}</M> 矩阵 <M>{String.raw`A=(a_{ij})`}</M> 的行与列互换，得到的{' '}
          <M>{String.raw`n\times m`}</M> 矩阵称为 <M>A</M> 的<strong>转置矩阵</strong>，记作 <M>{String.raw`A^{T}`}</M>，即
        </p>
        <Eq>{String.raw`(A^{T})_{ij}=a_{ji}.`}</Eq>
        <p>
          也就是说，<M>A</M> 的第 <M>i</M> 行变成 <M>{String.raw`A^{T}`}</M> 的第 <M>i</M> 列，<M>A</M> 的第 <M>j</M> 列变成{' '}
          <M>{String.raw`A^{T}`}</M> 的第 <M>j</M> 行。
        </p>
      </Definition>

      <p>
        例如 <M>{String.raw`A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}`}</M> 的转置是{' '}
        <M>{String.raw`A^{T}=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}`}</M>：<M>A</M> 的第 1 行 <M>{String.raw`(1,2,3)`}</M>{' '}
        变成 <M>{String.raw`A^{T}`}</M> 的第 1 列，第 2 行 <M>{String.raw`(4,5,6)`}</M> 变成第 2 列。转置对任意矩阵都有定义；<M>A</M>{' '}
        是 <M>{String.raw`m\times n`}</M> 时，<M>{String.raw`A^{T}`}</M> 是 <M>{String.raw`n\times m`}</M>。若 <M>A</M>{' '}
        是方阵，<M>{String.raw`A^{T}`}</M> 仍是同阶方阵，主对角线上的元素不动，非对角位置 <M>{String.raw`a_{ij}`}</M> 与{' '}
        <M>{String.raw`a_{ji}`}</M> 互换。注意：<M>{String.raw`A^{T}`}</M> 是转置，不是逆矩阵 <M>{String.raw`A^{-1}`}</M>（逆矩阵在 §2.3 才定义）。
      </p>

      <Definition label="定义 2.2.8" title="对称矩阵与反对称矩阵">
        <p>
          设 <M>A</M> 为 <M>n</M> 阶方阵。若 <M>{String.raw`A^{T}=A`}</M>（即 <M>{String.raw`a_{ij}=a_{ji}`}</M>），则称{' '}
          <M>A</M> 为<strong>对称矩阵</strong>；若 <M>{String.raw`A^{T}=-A`}</M>（即 <M>{String.raw`a_{ij}=-a_{ji}`}</M>），则称{' '}
          <M>A</M> 为<strong>反对称矩阵</strong>。
        </p>
      </Definition>

      <p>
        例如 <M>{String.raw`\begin{pmatrix}2&1\\1&3\end{pmatrix}`}</M> 是对称矩阵，<M>{String.raw`\begin{pmatrix}0&2\\-2&0\end{pmatrix}`}</M>{' '}
        是反对称矩阵。对称矩阵与反对称矩阵都<strong>必须是方阵</strong>；反对称矩阵的主对角线元素全为 0（因为 <M>{String.raw`a_{ii}=-a_{ii}`}</M>）。由定义还可直接验证：
        <M>{String.raw`A+A^{T}`}</M> 一定是对称矩阵，<M>{String.raw`A-A^{T}`}</M> 一定是反对称矩阵；任意方阵都可以写成
      </p>
      <Eq>{String.raw`A=\frac{1}{2}(A+A^{T})+\frac{1}{2}(A-A^{T}),`}</Eq>
      <p>
        即一个对称矩阵与一个反对称矩阵之和。判断对称时，先确认 <M>A</M> 是方阵，再检查 <M>{String.raw`A^{T}=A`}</M>{' '}
        是否对每个位置成立（也就是 <M>{String.raw`a_{ij}=a_{ji}`}</M>）。
      </p>

      <h4>7. 转置的运算律：乘积要反序</h4>

      <p>
        先看最重要的反序律。为什么 <M>{String.raw`(AB)^{T}`}</M> 必须写成 <M>{String.raw`B^{T}A^{T}`}</M>，而不是{' '}
        <M>{String.raw`A^{T}B^{T}`}</M>？<M>AB</M> 的 <M>{String.raw`(j,i)`}</M> 元是 <M>A</M> 的第 <M>j</M> 行与{' '}
        <M>B</M> 的第 <M>i</M> 列配对；转置后，这个位置变成 <M>{String.raw`(AB)^{T}`}</M> 的 <M>{String.raw`(i,j)`}</M>{' '}
        元。要让配对保持“同一对”，必须让 <M>B</M> 的列在左边、<M>A</M> 的行在右边——也就是 <M>{String.raw`B^{T}`}</M> 在左、{' '}
        <M>{String.raw`A^{T}`}</M> 在右。写成 <M>{String.raw`A^{T}B^{T}`}</M> 就把配对顺序打乱了（连形状都可能不对）。
      </p>

      <Theorem label="定理 2.2.4" title="转置的运算律">
        <p>在下述运算都有意义时：</p>
        <ol className="steps">
          <li>
            <M>{String.raw`(A^{T})^{T}=A`}</M>；
          </li>
          <li>
            <M>{String.raw`(A+B)^{T}=A^{T}+B^{T}`}</M>；
          </li>
          <li>
            <M>{String.raw`(kA)^{T}=kA^{T}`}</M>（<M>k</M> 为任意数）；
          </li>
          <li>
            <strong>反序律：</strong><M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>。
          </li>
        </ol>
        <p>
          <strong>证明（4）：</strong>设 <M>A</M> 为 <M>{String.raw`m\times s`}</M>，<M>B</M> 为 <M>{String.raw`s\times n`}</M>，则{' '}
          <M>{String.raw`(AB)^{T}`}</M> 与 <M>{String.raw`B^{T}A^{T}`}</M> 都是 <M>{String.raw`n\times m`}</M> 矩阵。它们的第{' '}
          <M>{String.raw`(i,j)`}</M> 元分别为
        </p>
        <Eq>{String.raw`\bigl((AB)^{T}\bigr)_{ij}=(AB)_{ji}=\sum_{k=1}^{s}a_{jk}b_{ki},`}</Eq>
        <Eq>{String.raw`\bigl(B^{T}A^{T}\bigr)_{ij}=\sum_{k=1}^{s}(B^{T})_{ik}(A^{T})_{kj}=\sum_{k=1}^{s}b_{ki}a_{jk}=\sum_{k=1}^{s}a_{jk}b_{ki}.`}</Eq>
        <p>
          两者相等，所以 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>。前三条逐元素验证即可：例如 <M>{String.raw`(A+B)^{T}`}</M> 的第{' '}
          <M>{String.raw`(i,j)`}</M> 元是 <M>{String.raw`a_{ji}+b_{ji}`}</M>，正是 <M>{String.raw`A^{T}+B^{T}`}</M> 的第{' '}
          <M>{String.raw`(i,j)`}</M> 元。
        </p>
      </Theorem>

      <p>
        反序律可以推广到多个因子：<M>{String.raw`(ABC)^{T}=C^{T}B^{T}A^{T}`}</M>，一般地，<M>{String.raw`(A_1A_2\cdots A_k)^{T}=A_k^{T}\cdots A_2^{T}A_1^{T}`}</M>；对幂有{' '}
        <M>{String.raw`(A^k)^{T}=(A^{T})^k`}</M>。记忆口诀：<strong>乘积转置，顺序倒过来</strong>。
      </p>

      <Example
        label="例 2.14"
        title="转置的运算律：逐条验证与反序对比"
        tag="性质"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}2&1\\-1&3\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}1&2\\0&-1\end{pmatrix}`}</M>，<M>k=2</M>。
            </p>
            <p>
              （1）验证 <M>{String.raw`(A^{T})^{T}=A`}</M>、<M>{String.raw`(A+B)^{T}=A^{T}+B^{T}`}</M>、
              <M>{String.raw`(2A)^{T}=2A^{T}`}</M>；
            </p>
            <p>
              （2）求 <M>AB</M>、<M>{String.raw`(AB)^{T}`}</M>、<M>{String.raw`B^{T}A^{T}`}</M> 与{' '}
              <M>{String.raw`A^{T}B^{T}`}</M>，验证 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>，并比较 <M>{String.raw`(AB)^{T}`}</M>{' '}
              与 <M>{String.raw`A^{T}B^{T}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            先写出 <M>{String.raw`A^{T}`}</M> 与 <M>{String.raw`B^{T}`}</M>，再逐条计算。第（2）问先算 <M>AB</M> 再转置；同时算{' '}
            <M>{String.raw`B^{T}A^{T}`}</M> 与 <M>{String.raw`A^{T}B^{T}`}</M> 对照，体会“反序”两个字。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong><M>{String.raw`A^{T}=\begin{pmatrix}2&-1\\1&3\end{pmatrix}`}</M>，
              <M>{String.raw`B^{T}=\begin{pmatrix}1&0\\2&-1\end{pmatrix}`}</M>。
            </p>
            <Eq>{String.raw`(A^{T})^{T}=\begin{pmatrix}2&1\\-1&3\end{pmatrix}=A;`}</Eq>
            <Eq>{String.raw`A+B=\begin{pmatrix}3&3\\-1&2\end{pmatrix},\quad (A+B)^{T}=\begin{pmatrix}3&-1\\3&2\end{pmatrix}=A^{T}+B^{T};`}</Eq>
            <Eq>{String.raw`2A=\begin{pmatrix}4&2\\-2&6\end{pmatrix},\quad (2A)^{T}=\begin{pmatrix}4&-2\\2&6\end{pmatrix}=2A^{T}.`}</Eq>
            <p>
              <strong>（2）</strong>先算 <M>AB</M>：
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}2\cdot1+1\cdot0&2\cdot2+1\cdot(-1)\\(-1)\cdot1+3\cdot0&(-1)\cdot2+3\cdot(-1)\end{pmatrix}=\begin{pmatrix}2&3\\-1&-5\end{pmatrix},`}</Eq>
            <Eq>{String.raw`(AB)^{T}=\begin{pmatrix}2&-1\\3&-5\end{pmatrix}.`}</Eq>
            <p>
              再算 <M>{String.raw`B^{T}A^{T}`}</M>：
            </p>
            <Eq>{String.raw`B^{T}A^{T}=\begin{pmatrix}1&0\\2&-1\end{pmatrix}\begin{pmatrix}2&-1\\1&3\end{pmatrix}=\begin{pmatrix}2&-1\\3&-5\end{pmatrix}=(AB)^{T}.`}</Eq>
            <p>而</p>
            <Eq>{String.raw`A^{T}B^{T}=\begin{pmatrix}2&-1\\1&3\end{pmatrix}\begin{pmatrix}1&0\\2&-1\end{pmatrix}=\begin{pmatrix}0&1\\7&-3\end{pmatrix}\ne(AB)^{T}.`}</Eq>
            <p>
              所以 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M> 成立，而 <M>{String.raw`A^{T}B^{T}`}</M> 不仅数值不同，也不能作为公式使用。
            </p>
          </>
        }
        keyPoint={
          <>
            转置与乘积复合时要<strong>反序</strong>：<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>。另外三条 <M>{String.raw`(A^{T})^{T}=A`}</M>、
            <M>{String.raw`(A+B)^{T}=A^{T}+B^{T}`}</M>、<M>{String.raw`(kA)^{T}=kA^{T}`}</M> 都与顺序无关。
          </>
        }
        pitfall={
          <>
            写成 <M>{String.raw`(AB)^{T}=A^{T}B^{T}`}</M> 是最常见的错；把 <M>A</M> 与 <M>B</M> 的位置对调才是正确的反序。还要注意{' '}
            <M>{String.raw`(kA)^{T}=kA^{T}`}</M> 中的 <M>k</M> 是数，不要与行列式的 <M>{String.raw`|kA|=k^n|A|`}</M> 混。
          </>
        }
        method={
          <>
            遇到含转置的矩阵等式，先问“谁在左、谁在右”；把乘积整体转置时，左右两个因子都要换位。验证时两边分别算，最后逐位置比较。
          </>
        }
      />

      <Example
        label="例 2.15"
        title="(AB)ᵀ 的计算与对称矩阵"
        tag="综合"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&2&3\\0&1&-1\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}2&0\\1&-1\\3&2\end{pmatrix}`}</M>。
            </p>
            <p>
              （1）求 <M>AB</M> 与 <M>{String.raw`(AB)^{T}`}</M>，并验证 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>；
            </p>
            <p>
              （2）求 <M>{String.raw`AA^{T}`}</M> 与 <M>{String.raw`A^{T}A`}</M>，并说明它们都是对称矩阵。
            </p>
          </>
        }
        idea={
          <>
            （1）<M>A</M> 是 <M>{String.raw`2\times3`}</M>，<M>B</M> 是 <M>{String.raw`3\times2`}</M>，所以 <M>AB</M> 与{' '}
            <M>{String.raw`(AB)^{T}`}</M> 都是 2 阶；<M>{String.raw`B^{T}A^{T}`}</M> 是 <M>{String.raw`(2\times3)(3\times2)`}</M>，也是 2 阶。（2）<M>{String.raw`AA^{T}`}</M> 是{' '}
            <M>{String.raw`2\times2`}</M>，<M>{String.raw`A^{T}A`}</M> 是 <M>{String.raw`3\times3`}</M>；一般地，<M>{String.raw`AA^{T}`}</M> 与{' '}
            <M>{String.raw`A^{T}A`}</M> 总是对称矩阵，可用转置性质证明。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>先算 <M>AB</M>：
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}1\cdot2+2\cdot1+3\cdot3&1\cdot0+2\cdot(-1)+3\cdot2\\0\cdot2+1\cdot1+(-1)\cdot3&0\cdot0+1\cdot(-1)+(-1)\cdot2\end{pmatrix}=\begin{pmatrix}13&4\\-2&-3\end{pmatrix},`}</Eq>
            <Eq>{String.raw`(AB)^{T}=\begin{pmatrix}13&-2\\4&-3\end{pmatrix}.`}</Eq>
            <p>
              又 <M>{String.raw`B^{T}=\begin{pmatrix}2&1&3\\0&-1&2\end{pmatrix}`}</M>，
              <M>{String.raw`A^{T}=\begin{pmatrix}1&0\\2&1\\3&-1\end{pmatrix}`}</M>，所以
            </p>
            <Eq>{String.raw`B^{T}A^{T}=\begin{pmatrix}2&1&3\\0&-1&2\end{pmatrix}\begin{pmatrix}1&0\\2&1\\3&-1\end{pmatrix}=\begin{pmatrix}2+2+9&0+1-3\\0-2+6&0-1-2\end{pmatrix}=\begin{pmatrix}13&-2\\4&-3\end{pmatrix}.`}</Eq>
            <p>
              与 <M>{String.raw`(AB)^{T}`}</M> 一致。注意 <M>{String.raw`A^{T}B^{T}`}</M> 是 <M>{String.raw`(3\times2)(2\times3)`}</M>，得到{' '}
              <M>{String.raw`3\times3`}</M> 矩阵，连阶数都与 <M>{String.raw`(AB)^{T}`}</M>（2 阶）不同，更不可能相等。
            </p>
            <p>
              <strong>（2）</strong>
            </p>
            <Eq>{String.raw`AA^{T}=\begin{pmatrix}1&2&3\\0&1&-1\end{pmatrix}\begin{pmatrix}1&0\\2&1\\3&-1\end{pmatrix}=\begin{pmatrix}14&-1\\-1&2\end{pmatrix},`}</Eq>
            <Eq>{String.raw`A^{T}A=\begin{pmatrix}1&0\\2&1\\3&-1\end{pmatrix}\begin{pmatrix}1&2&3\\0&1&-1\end{pmatrix}=\begin{pmatrix}1&2&3\\2&5&5\\3&5&10\end{pmatrix}.`}</Eq>
            <p>
              直接看：<M>{String.raw`AA^{T}`}</M> 的 (1,2) 与 (2,1) 元都是 <M>-1</M>；<M>{String.raw`A^{T}A`}</M> 关于主对角线对称。一般地，由反序律
            </p>
            <Eq>{String.raw`(AA^{T})^{T}=(A^{T})^{T}A^{T}=AA^{T},\qquad (A^{T}A)^{T}=A^{T}(A^{T})^{T}=A^{T}A,`}</Eq>
            <p>
              所以对任意矩阵 <M>A</M>，<M>{String.raw`AA^{T}`}</M> 与 <M>{String.raw`A^{T}A`}</M> 都是对称矩阵。注意：<M>A</M> 是{' '}
              <M>{String.raw`2\times3`}</M> 时，<M>{String.raw`AA^{T}`}</M> 是 2 阶、<M>{String.raw`A^{T}A`}</M> 是 3 阶，二者不同阶，一般也不相等。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>：先算 <M>AB</M> 再转置，与先反序转置再相乘，结果相同。对任意 <M>A</M>，<M>{String.raw`AA^{T}`}</M> 与{' '}
            <M>{String.raw`A^{T}A`}</M> 都是对称矩阵；<M>A</M> 为 <M>{String.raw`m\times n`}</M> 时，前者是 <M>m</M> 阶、后者是 <M>n</M> 阶。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`(AB)^{T}`}</M> 算成 <M>{String.raw`A^{T}B^{T}`}</M>；或误以为 <M>{String.raw`AA^{T}=A^{T}A`}</M>（两者甚至可能不同阶）。验证对称性时，要说明 <M>{String.raw`(AA^{T})^{T}=AA^{T}`}</M> 或逐个检查 <M>{String.raw`a_{ij}=a_{ji}`}</M>。
          </>
        }
        method={
          <>
            算 <M>{String.raw`(AB)^{T}`}</M> 有两条路：直接先算 <M>AB</M> 再转置，或用反序律 <M>{String.raw`B^{T}A^{T}`}</M>；两条路结果应相同，可用作检验。证明对称：算转置，看是否回到原矩阵。
          </>
        }
      />

      <p>
        最后，用一道把乘法、参数与矩阵方程串起来的题收尾。它既检查前面“逐位置比较”的基本功，也为 §2.3 的矩阵方程与逆矩阵做铺垫。
      </p>

      <Example
        label="例 2.16"
        title="含参数的可交换条件与矩阵方程 AX=B"
        tag="综合·铺垫"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&a\end{pmatrix}`}</M>，
              <M>{String.raw`B=\begin{pmatrix}1&1\\1&2\end{pmatrix}`}</M>。
            </p>
            <p>
              （1）若 <M>{String.raw`AB=BA`}</M>，求 <M>a</M>；
            </p>
            <p>
              （2）当 <M>a=3</M> 时，求矩阵 <M>X</M> 使 <M>AX=B</M>，并验证你的答案。
            </p>
          </>
        }
        idea={
          <>
            （1）先按定义算出 <M>AB</M> 与 <M>BA</M>（都含 <M>a</M>），再逐位置比较；四个位置的条件要同时满足。（2）设{' '}
            <M>{String.raw`X=\begin{pmatrix}x&y\\z&w\end{pmatrix}`}</M>，把 <M>AX</M> 乘出来与 <M>B</M> 比较，解四个一次方程；这正是“矩阵方程”的最原始解法。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>先算两边：
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}1&2\\2&a\end{pmatrix}\begin{pmatrix}1&1\\1&2\end{pmatrix}=\begin{pmatrix}3&5\\2+a&2+2a\end{pmatrix},`}</Eq>
            <Eq>{String.raw`BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}\begin{pmatrix}1&2\\2&a\end{pmatrix}=\begin{pmatrix}3&2+a\\5&2+2a\end{pmatrix}.`}</Eq>
            <p>
              由 <M>AB=BA</M>，对应位置分别相等。比较 (1,2) 元得 <M>{String.raw`5=2+a`}</M>，比较 (2,1) 元得{' '}
              <M>{String.raw`2+a=5`}</M>，都给出
            </p>
            <Eq>{String.raw`a=3.`}</Eq>
            <p>
              此时 (1,1) 元两边都是 3，(2,2) 元两边都是 8，四个位置全部一致，所以 <M>a=3</M> 符合要求。
            </p>
            <p>
              <strong>（2）</strong>当 <M>a=3</M> 时，<M>{String.raw`A=\begin{pmatrix}1&2\\2&3\end{pmatrix}`}</M>。设{' '}
              <M>{String.raw`X=\begin{pmatrix}x&y\\z&w\end{pmatrix}`}</M>，则
            </p>
            <Eq>{String.raw`AX=\begin{pmatrix}1&2\\2&3\end{pmatrix}\begin{pmatrix}x&y\\z&w\end{pmatrix}=\begin{pmatrix}x+2z&y+2w\\2x+3z&2y+3w\end{pmatrix}.`}</Eq>
            <p>
              令 <M>AX=B</M>，逐位置比较：
            </p>
            <Eq>{String.raw`\begin{cases} x+2z=1,\\ 2x+3z=1, \end{cases}\qquad\qquad \begin{cases} y+2w=1,\\ 2y+3w=2. \end{cases}`}</Eq>
            <p>
              第一组：第一式乘 2 减去第二式，得 <M>{String.raw`z=1`}</M>，代回得 <M>x=-1</M>。第二组同理：第一式乘 2 减去第二式，得{' '}
              <M>w=0</M>，代回得 <M>y=1</M>。所以
            </p>
            <Eq>{String.raw`X=\begin{pmatrix}-1&1\\1&0\end{pmatrix}.`}</Eq>
            <p>
              <strong>验证：</strong>
            </p>
            <Eq>{String.raw`AX=\begin{pmatrix}1&2\\2&3\end{pmatrix}\begin{pmatrix}-1&1\\1&0\end{pmatrix}=\begin{pmatrix}-1+2&1+0\\-2+3&2+0\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}=B.`}</Eq>
            <p>
              在 §2.3 学了逆矩阵后，会看到只要 <M>{String.raw`|A|\ne0`}</M>，就可以在 <M>AX=B</M> 两边左乘{' '}
              <M>{String.raw`A^{-1}`}</M>，直接写成 <M>{String.raw`X=A^{-1}B`}</M>；现在先用定义逐元素解，能更清楚地看到“矩阵方程就是一组一次方程”。注意这里是 <M>AX=B</M>（<M>X</M> 在右边），不要与 <M>XA=B</M> 混淆。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数的可交换问题：先算 <M>AB</M> 与 <M>BA</M>，再<strong>逐位置比较</strong>，所有条件要同时满足，最后代回检验。解 <M>AX=B</M>：设出未知矩阵的每个元素，乘出来与 <M>B</M> 比较；这一步本质上就是解线性方程组。左右乘的顺序不能乱。
          </>
        }
        pitfall={
          <>
            只比较一个位置就求出 <M>a</M>，没有检查其余位置；解矩阵方程时漏掉某个元素，或把 <M>AX</M> 写成 <M>XA</M>；没验证就交卷。注意 <M>a</M>{' '}
            出现在 <M>AB</M>、<M>BA</M> 的多个位置，必须让所有位置同时相等。
          </>
        }
        method={
          <>
            参数可交换 → 算两边、逐位置列条件、求交集、代回检验；矩阵方程 → 设未知矩阵、乘出等式、逐位置列方程、求解、代回验证。§2.3 会用逆矩阵给出更快的公式，但“代回检验”永远不能省。
          </>
        }
      />

      <ExamNote title="转置与综合：反序、对称、参数与方程">
        <p>
          <strong>转置题的三查。</strong>一查形状：<M>A</M> 为 <M>{String.raw`m\times n`}</M> 时 <M>{String.raw`A^{T}`}</M> 为{' '}
          <M>{String.raw`n\times m`}</M>；二查顺序：<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>，多个因子要倒序；三查方阵：只有方阵才能谈“对称”，且要 <M>{String.raw`A^{T}=A`}</M> 对每个位置成立。
        </p>
        <p>
          <strong>两个免费结论。</strong>对任意矩阵 <M>A</M>，<M>{String.raw`AA^{T}`}</M> 与 <M>{String.raw`A^{T}A`}</M> 都是对称矩阵；对任意方阵 <M>A</M>，<M>{String.raw`A+A^{T}`}</M>{' '}
          对称、<M>{String.raw`A-A^{T}`}</M> 反对称。注意 <M>{String.raw`AA^{T}`}</M> 与 <M>{String.raw`A^{T}A`}</M>{' '}
          的行列数可能不同（<M>A</M> 为 <M>{String.raw`m\times n`}</M> 时分别是 <M>m</M> 阶与 <M>n</M> 阶）。
        </p>
        <p>
          <strong>参数与矩阵方程的检查清单。</strong>先写出所有含参数的乘积；再让对应位置<strong>全部</strong>相等，求出参数；最后代回检验。解{' '}
          <M>AX=B</M> 时先设 <M>X</M> 的每个元素，乘出来后逐位置列方程；注意左右顺序，<M>AX</M> 与 <M>XA</M> 不同。第（2）问也可以用{' '}
          <M>{String.raw`X=A^{-1}B`}</M>（§2.3）另解，但必须先确认 <M>A</M> 可逆。
        </p>
        <p>
          <strong>易错与步骤分。</strong><M>{String.raw`(AB)^{T}\ne A^{T}B^{T}`}</M>；<M>{String.raw`AA^{T}\ne A^{T}A`}</M>（甚至不同阶）；把非方阵谈成“对称”；解方程漏元素、不检验；写“<M>AB=O</M> 所以 <M>A=O</M> 或 <M>B=O</M>”这类假命题。写出“先算 <M>AB</M> 再转置”或“用反序律”的过程，是拿步骤分的关键。
        </p>
      </ExamNote>

      <Connection label="知识连接">
        <p>
          矩阵乘法是“复合”的代数语言，也是后面所有章节的发动机。§2.3 的逆矩阵会立刻用到本节的两条反序律：
          <M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M> 与 <M>{String.raw`(A^{T})^{-1}=(A^{-1})^{T}`}</M>；而例 2.16 的 <M>AX=B</M>{' '}
          在 <M>A</M> 可逆时就是 <M>{String.raw`X=A^{-1}B`}</M>。伴随矩阵 <M>{String.raw`A^{*}`}</M> 的构造（代数余子式矩阵的转置）也离不开本节定义的转置；可逆时，例 2.12 的“不能约去”就变成了“可以左乘 <M>{String.raw`A^{-1}`}</M> 消去”。
        </p>
        <p>
          §2.4 的分块矩阵乘法，仍是“行块乘列块”，只是把元素换成了小块；块顺序不能交换，正是本节 <M>AB\ne BA</M> 的延续。§2.5 的秩会给出{' '}
          <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M> 与 <M>{String.raw`r(A^{T})=r(A)`}</M>，并解释为什么 <M>AB=O</M>{' '}
          时两个非零矩阵可以“互相抵消信息”；<M>{String.raw`AA^{T}`}</M> 与 <M>{String.raw`A^{T}A`}</M>{' '}
          还会在第五章的二次型与正定性中反复出现。
        </p>
        <p>
          往前看，第四章把线性方程组写成 <M>{String.raw`A\boldsymbol{x}=\boldsymbol{b}`}</M>，用的正是“矩阵乘列向量”的“行乘列”；第三章会把 <M>AB=O</M>{' '}
          与向量组的线性相关性联系起来；第五章则会用矩阵描述复合变换与二次型。下一节 §2.3，我们先回答“什么矩阵可以‘反过来乘’”，把矩阵方程真正解出来。
        </p>
      </Connection>

      <KeyTakeaway
        title="§2.2 下带走这五点"
        points={[
          <>
            矩阵乘法是“行乘列再相加”：<M>{String.raw`c_{ij}=\sum_k a_{ik}b_{kj}`}</M>；前提是左矩阵的列数 = 右矩阵的行数，
            <M>{String.raw`(m\times s)(s\times n)=m\times n`}</M>。没有定义不等于零矩阵；<M>AB</M> 与 <M>BA</M> 形状可能不同。
          </>,
          <>
            乘法满足结合律、分配律、与数乘相容，<M>{String.raw`E_mA=AE_n=A`}</M>；但一般 <M>AB\ne BA</M>，没有消去律，且有零因子：<M>AB=O</M>{' '}
            不能推出 <M>A=O</M> 或 <M>B=O</M>。
          </>,
          <>
            <M>{String.raw`(A+B)^2=A^2+AB+BA+B^2`}</M>、<M>{String.raw`(AB)^2=ABAB`}</M>，不能照搬数的公式；只有 <M>AB=BA</M>{' '}
            时才能合并/交换。
          </>,
          <>
            转置：<M>{String.raw`(A^{T})_{ij}=a_{ji}`}</M>，<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>（反序），<M>{String.raw`(A^{T})^{T}=A`}</M>、
            <M>{String.raw`(A+B)^{T}=A^{T}+B^{T}`}</M>、<M>{String.raw`(kA)^{T}=kA^{T}`}</M>；<M>{String.raw`AA^{T}`}</M> 与{' '}
            <M>{String.raw`A^{T}A`}</M> 总是对称矩阵。
          </>,
          <>
            幂：方阵才有 <M>{String.raw`A^n`}</M>，<M>{String.raw`A^0=E`}</M>；对角矩阵逐元乘方，三角矩阵可用 <M>E+N</M>（<M>{String.raw`N^2=O`}</M>），秩一矩阵{' '}
            <M>{String.raw`A=\alpha\beta^{T}`}</M> 有 <M>{String.raw`A^n=(\beta^{T}\alpha)^{n-1}A`}</M>。参数可交换问题逐位置比较，矩阵方程设元解方程并代回检验。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.2（下）"
        title="矩阵乘法与转置：五道题检查配对、顺序与反序"
        intro={<>先写形状再计算；做错的题回到对应例题重算一遍。</>}
        questions={questions}
      />
    </>
  );
}
