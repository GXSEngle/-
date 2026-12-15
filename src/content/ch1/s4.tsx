import {
  BigQuestion,
  Connection,
  Corollary,
  Definition,
  Example,
  ExamNote,
  Figure,
  Insight,
  KeyTakeaway,
  Pitfall,
  Theorem,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';
import { CofactorLab } from '@/components/interactive/CofactorLab';
import { TridiagonalLab } from '@/components/interactive/TridiagonalLab';
import { CofactorFigure } from '@/components/figures/ch1-s4-CofactorFigure';
import { TridiagonalFigure } from '@/components/figures/ch1-s4-TridiagonalFigure';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';

/* ------------------------------------------------------------------ */
/* 隨堂检验题目                                                        */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 's4-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念',
    prompt: (
      <p>
        设 <M>{String.raw`D`}</M> 是 4 阶行列式，按第 2 行展开。下列各式中正确的是（ ）
      </p>
    ),
    options: [
      <M>{String.raw`D=a_{21}M_{21}+a_{22}M_{22}+a_{23}M_{23}+a_{24}M_{24}`}</M>,
      <M>{String.raw`D=-a_{21}M_{21}+a_{22}M_{22}-a_{23}M_{23}+a_{24}M_{24}`}</M>,
      <M>{String.raw`D=a_{21}A_{12}+a_{22}A_{22}+a_{23}A_{32}+a_{24}A_{42}`}</M>,
      <M>{String.raw`D=a_{21}M_{21}-a_{22}M_{22}+a_{23}M_{23}-a_{24}M_{24}`}</M>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          按第 2 行展开：<M>{String.raw`D=a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}+a_{24}A_{24}`}</M>。又因为{' '}
          <M>{String.raw`A_{2j}=(-1)^{2+j}M_{2j}`}</M>，当 <M>{String.raw`j=1,2,3,4`}</M> 时符号依次为{' '}
          <M>{String.raw`-,+,-,+`}</M>，所以
        </p>
        <Eq>{String.raw`D=-a_{21}M_{21}+a_{22}M_{22}-a_{23}M_{23}+a_{24}M_{24},`}</Eq>
        <p>选 B。</p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`M_{ij}`}</M> 直接当 <M>{String.raw`A_{ij}`}</M> 用，或把 <M>{String.raw`A_{2j}`}</M> 写成{' '}
        <M>{String.raw`A_{j2}`}</M>。按第 2 行展开时，<M>{String.raw`A_{ij}`}</M> 的行标固定为 2，列标才随{' '}
        <M>{String.raw`j`}</M> 变化；选项 C 就是把行标写成了随列变化的 1、2、3、4。
      </>
    ),
  },
  {
    id: 's4-q2',
    type: 'multiNumeric',
    layer: 'L3',
    tag: '高频',
    prompt: (
      <>
        <p>设</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&1&1\\1&2&0\\0&1&3\end{vmatrix}.`}</Eq>
        <p>求下列各和（每空填一个数）：</p>
      </>
    ),
    blanks: [
      {
        prefix: <M>{String.raw`A_{21}+A_{22}+A_{23}=`}</M>,
        answer: 0,
        placeholder: '整数',
      },
      {
        prefix: <M>{String.raw`A_{21}+2A_{22}+3A_{23}=`}</M>,
        answer: 1,
        placeholder: '整数',
      },
      {
        prefix: <M>{String.raw`A_{11}+A_{12}+A_{13}=`}</M>,
        answer: 4,
        placeholder: '整数',
      },
    ],
    explanation: (
      <>
        <p>把系数看成“替换后的新行”：</p>
        <ul>
          <li>
            系数 <M>{String.raw`(1,1,1)`}</M> 恰好是第 1 行。把它作为新第 2 行，第 1、2 行相同，所以{' '}
            <M>{String.raw`A_{21}+A_{22}+A_{23}=\begin{vmatrix}1&1&1\\1&1&1\\0&1&3\end{vmatrix}=0`}</M>。
          </li>
          <li>
            系数 <M>{String.raw`(1,2,3)`}</M> 替换第 2 行，得{' '}
            <M>{String.raw`\begin{vmatrix}1&1&1\\1&2&3\\0&1&3\end{vmatrix}=1\cdot(2\cdot3-3\cdot1)-1\cdot(1\cdot3-3\cdot0)+1\cdot(1\cdot1-2\cdot0)=1`}</M>。
          </li>
          <li>
            系数 <M>{String.raw`(1,1,1)`}</M> 正好是原第 1 行，替换第 1 行后矩阵不变，所以和为{' '}
            <M>{String.raw`D`}</M>。直接算{' '}
            <M>{String.raw`D=1\cdot(2\cdot3-0\cdot1)-1\cdot(1\cdot3-0\cdot0)+1\cdot(1\cdot1-2\cdot0)=6-3+1=4`}</M>。
          </li>
        </ul>
        <p>
          答案依次为 <strong>0，1，4</strong>。
        </p>
      </>
    ),
    pitfall: (
      <>
        第 1 空不是“硬算三个余子式”得到的，而是“新行等于第 1 行 ⇒ 两行相同 ⇒ 0”；第 2 空系数与任何一行都不成比例，要真的写出替换行列式计算；第 3 空不要习惯性填 0——系数等于原第 1 行，结果是 <M>{String.raw`D=4`}</M>，而不是 0。
      </>
    ),
  },
  {
    id: 's4-q3',
    type: 'expression',
    layer: 'L4',
    tag: '期中风格',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`D_n`}</M> 是 <M>{String.raw`n`}</M> 阶三对角行列式：主对角元素全为 3，上副对角元素全为 2，下副对角元素全为 1，其余元素全为 0（<M>{String.raw`n\ge1`}</M>）。例如
        </p>
        <Eq>{String.raw`D_2=\begin{vmatrix}3&2\\1&3\end{vmatrix}.`}</Eq>
        <p>
          用 <M>{String.raw`n`}</M> 表示 <M>{String.raw`D_n`}</M>。
        </p>
      </>
    ),
    expected: '2^(n+1)-1',
    placeholder: '例如 2^n-1 或 n^2+n',
    hint: (
      <>
        先算 <M>{String.raw`D_1,D_2`}</M>，再按第 1 行展开写出递推；对照正文一般模型（主对角{' '}
        <M>{String.raw`a+b`}</M>、上副对角 <M>a</M>、下副对角 <M>b</M>），这里取 <M>{String.raw`a=2,b=1`}</M>。用{' '}
        <M>{String.raw`n=1,2,3`}</M> 检查你的表达式。
      </>
    ),
    answerText: <M>{String.raw`2^{n+1}-1`}</M>,
    explanation: (
      <>
        <p>
          这是正文一般模型取 <M>{String.raw`a=2,b=1`}</M>：主对角 <M>{String.raw`a+b=3`}</M>，上副对角{' '}
          <M>{String.raw`a=2`}</M>，下副对角 <M>{String.raw`b=1`}</M>。两次展开得递推
        </p>
        <Eq>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}=3D_{n-1}-2D_{n-2}\quad(n\ge3),`}</Eq>
        <p>
          起点 <M>{String.raw`D_1=3`}</M>，<M>{String.raw`D_2=3\cdot3-2\cdot1=7`}</M>。因为{' '}
          <M>{String.raw`a\ne b`}</M>，通式为
        </p>
        <Eq>{String.raw`D_n=\frac{a^{n+1}-b^{n+1}}{a-b}=\frac{2^{n+1}-1}{2-1}=2^{n+1}-1.`}</Eq>
        <p>
          检验：<M>{String.raw`n=1`}</M> 得 3，<M>{String.raw`n=2`}</M> 得 7，<M>{String.raw`n=3`}</M> 递推给出{' '}
          <M>{String.raw`3\cdot7-2\cdot3=15=2^4-1`}</M>，均吻合。
        </p>
      </>
    ),
    pitfall: (
      <>
        记清参数对应：上副对角 <M>a</M>、下副对角 <M>b</M>，这里 <M>{String.raw`a=2,b=1`}</M>，分母{' '}
        <M>{String.raw`a-b=1`}</M>；不要写成 <M>{String.raw`2^n-1`}</M>（用 <M>{String.raw`n=1`}</M> 检查：应为 3 而不是 1）；也不要漏掉起点 <M>{String.raw`D_2=7`}</M>。
      </>
    ),
  },
  {
    id: 's4-q4',
    type: 'matrix',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        <p>设</p>
        <Eq>{String.raw`D=\begin{vmatrix}1&2&0\\3&1&1\\0&2&1\end{vmatrix}.`}</Eq>
        <p>
          把 <M>{String.raw`D`}</M> 的代数余子式 <M>{String.raw`A_{ij}`}</M> 按“第 <M>i</M> 行第{' '}
          <M>j</M> 列”填成下面的 3×3 数表（第 1 行依次填 <M>{String.raw`A_{11},A_{12},A_{13}`}</M>，以此类推）。
        </p>
      </>
    ),
    rows: 3,
    cols: 3,
    answer: [
      [-1, -3, 6],
      [-2, 1, -2],
      [2, -1, -5],
    ],
    explanation: (
      <>
        <p>逐个计算，注意符号 <M>{String.raw`(-1)^{i+j}`}</M>：</p>
        <Eq>{String.raw`\begin{aligned}
A_{11}&=\begin{vmatrix}1&1\\2&1\end{vmatrix}=-1,& A_{12}&=-\begin{vmatrix}3&1\\0&1\end{vmatrix}=-3,& A_{13}&=\begin{vmatrix}3&1\\0&2\end{vmatrix}=6,\\
A_{21}&=-\begin{vmatrix}2&0\\2&1\end{vmatrix}=-2,& A_{22}&=\begin{vmatrix}1&0\\0&1\end{vmatrix}=1,& A_{23}&=-\begin{vmatrix}1&2\\0&2\end{vmatrix}=-2,\\
A_{31}&=\begin{vmatrix}2&0\\1&1\end{vmatrix}=2,& A_{32}&=-\begin{vmatrix}1&0\\3&1\end{vmatrix}=-1,& A_{33}&=\begin{vmatrix}1&2\\3&1\end{vmatrix}=-5.
\end{aligned}`}</Eq>
        <p>
          所以数表为 <M>{String.raw`\begin{pmatrix}-1&-3&6\\-2&1&-2\\2&-1&-5\end{pmatrix}`}</M>。检查：按第 1 行展开{' '}
          <M>{String.raw`1\cdot(-1)+2\cdot(-3)+0\cdot6=-7`}</M>；直接算 <M>{String.raw`D=1\cdot(1-2)-2\cdot3=-7`}</M>，一致。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`A_{ij}`}</M> 与 <M>{String.raw`M_{ij}`}</M> 混同（漏符号）；把 <M>{String.raw`A_{ij}`}</M> 填成{' '}
        <M>{String.raw`A_{ji}`}</M>（行列填反）。可以每填完一行，就用“按该行展开是否等于 <M>{String.raw`D`}</M>”来验算。
      </>
    ),
  },
  {
    id: 's4-q5',
    type: 'multiple',
    layer: 'L3',
    tag: '高频',
    prompt: (
      <p>
        设 <M>{String.raw`D`}</M> 是 4 阶行列式，且 <M>{String.raw`D\ne0`}</M>，它的第 2 行为{' '}
        <M>{String.raw`(1,0,3,-2)`}</M>。下列结论中正确的是（多选）
      </p>
    ),
    options: [
      <M>{String.raw`A_{41}+3A_{43}-2A_{44}=0`}</M>,
      <M>{String.raw`A_{21}+3A_{23}-2A_{24}=D`}</M>,
      <M>{String.raw`A_{11}+3A_{13}-2A_{14}=0`}</M>,
      <M>{String.raw`A_{31}+3A_{33}-2A_{34}=D`}</M>,
    ],
    correct: [0, 1, 2],
    explanation: (
      <>
        <p>
          把系数 <M>{String.raw`(1,0,3,-2)`}</M> 看成第 2 行，即{' '}
          <M>{String.raw`a_{21}=1,a_{22}=0,a_{23}=3,a_{24}=-2`}</M>。对第 <M>i</M> 行的余子式求和，等于把第{' '}
          <M>i</M> 行换成 <M>{String.raw`(1,0,3,-2)`}</M> 后的行列式：
        </p>
        <ul>
          <li>
            <M>{String.raw`i=2`}</M>：新行就是原第 2 行，结果为 <M>D</M>，B 正确；
          </li>
          <li>
            <M>{String.raw`i=1,4`}</M>：新行等于第 2 行（另一行），出现两行相同，结果为 0，A、C 正确；
          </li>
          <li>
            <M>{String.raw`i=3`}</M>：新行同样等于第 2 行，结果应为 0；因为 <M>{String.raw`D\ne0`}</M>，D 错误。
          </li>
        </ul>
        <p>
          所以选 <strong>A、B、C</strong>。
        </p>
      </>
    ),
    pitfall: (
      <>
        选项 D 最容易误选：系数来自第 2 行、余子式来自第 3 行，属于“异乘”，结果为 0 而不是 <M>D</M>。只有余子式所在行与系数所在行相同（本题是第 2 行），才等于 <M>D</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  §1.4 行列式按行（列）展开                                          */
/* ------------------------------------------------------------------ */

export function Section4() {
  return (
    <>
      <BigQuestion>
        4 阶行列式按定义展开有 <M>{String.raw`4!=24`}</M> 项，每一项都是 4 个数的乘积；3 阶的对角线法则又不能推广到 4 阶。能不能不数这 24 项，而是把 4 阶行列式拆成几个 3 阶——甚至 2 阶——行列式，一阶一阶地降下来？
      </BigQuestion>

      <p>
        上一节的性质让我们能把行列式化三角、提公因子。但还有一类问题，性质不完全够用：行列式的阶数{' '}
        <M>{String.raw`n`}</M> 是变的，或者题目只给出某一行的元素、却要你算一串余子式的和。这时需要另一种力量：
        <strong>降阶</strong>。
      </p>
      <p>
        回看 3 阶行列式。按对角线法则写出 6 项后，把含 <M>{String.raw`a_{11}`}</M>、含{' '}
        <M>{String.raw`a_{12}`}</M>、含 <M>{String.raw`a_{13}`}</M> 的项分别归在一起：
      </p>
      <Eq>{String.raw`\begin{aligned}
D={}&a_{11}(a_{22}a_{33}-a_{23}a_{32})\\
&-a_{12}(a_{21}a_{33}-a_{23}a_{31})\\
&+a_{13}(a_{21}a_{32}-a_{22}a_{31}).
\end{aligned}`}</Eq>
      <p>
        括号里的三个 2 阶行列式，正好是划去第 1 行与第 <M>j</M> 列后“剩下”的行列式。于是 3 阶被写成了“3 个元素 × 3 个 2 阶行列式”。这一节先把这件事说成一般定理（展开定理），再回答两个考试中反复出现的问题：
      </p>
      <ul>
        <li>
          元素与余子式“不是一家人”时，为什么和会变成 0？（<strong>异乘变零</strong>）
        </li>
        <li>
          给余子式配上一组任意系数，怎样一眼看出它等于哪个行列式？（<strong>替换行/列</strong>）
        </li>
      </ul>
      <p>
        最后，用展开定理处理阶数为 <M>n</M> 的三对角行列式——那类题在考试中常以不同参数出现。
      </p>

      {/* ------------------------------------------------------------ */}
      <h3>一、余子式与代数余子式：把低一阶的行列式“取”出来</h3>

      <p>
        设 <M>{String.raw`D=|a_{ij}|`}</M> 是 <M>n</M> 阶行列式。任取一个元素 <M>{String.raw`a_{ij}`}</M>，它位于第{' '}
        <M>i</M> 行、第 <M>j</M> 列。把这一行和这一列一起划掉，剩下的 <M>{String.raw`(n-1)`}</M>{' '}
        阶行列式只与“划掉哪一行、哪一列”有关。给它一个名字：
      </p>

      <Definition label="定义 1.4.1" title="余子式">
        <p>
          在 <M>n</M> 阶行列式 <M>{String.raw`D=|a_{ij}|`}</M> 中，划去元素 <M>{String.raw`a_{ij}`}</M>{' '}
          所在的第 <M>i</M> 行与第 <M>j</M> 列，剩下的 <M>{String.raw`(n-1)`}</M> 阶行列式称为{' '}
          <M>{String.raw`a_{ij}`}</M> 的<strong>余子式</strong>，记作 <M>{String.raw`M_{ij}`}</M>。
        </p>
      </Definition>

      <Definition label="定义 1.4.2" title="代数余子式">
        <p>
          把余子式 <M>{String.raw`M_{ij}`}</M> 乘上符号 <M>{String.raw`(-1)^{i+j}`}</M>，所得的数称为{' '}
          <M>{String.raw`a_{ij}`}</M> 的<strong>代数余子式</strong>，记作
        </p>
        <Eq>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}.`}</Eq>
      </Definition>

      <p>
        两个定义只差一个符号，但分工不同：<M>{String.raw`M_{ij}`}</M>{' '}
        只负责“划掉后剩下什么”，<M>{String.raw`A_{ij}`}</M> 把“位置带来的正负号”也一并打包进去。注意：
        <M>{String.raw`M_{ij}`}</M> 与 <M>{String.raw`A_{ij}`}</M> 都是一个数；<M>{String.raw`M_{ij}`}</M> 是{' '}
        <M>{String.raw`(n-1)`}</M> 阶行列式，不是“删掉一行一列后的矩阵”。下标的顺序是先 <M>i</M>（行）后{' '}
        <M>j</M>（列），读作“<M>i</M> 行 <M>j</M> 列”。
      </p>
      <p>
        例如在 3 阶行列式中，<M>{String.raw`M_{23}`}</M> 是划去第 2 行、第 3 列后剩下的 2 阶行列式：
      </p>
      <Eq>{String.raw`\begin{aligned}
M_{23}&=\begin{vmatrix}a_{11}&a_{12}\\a_{31}&a_{32}\end{vmatrix}=a_{11}a_{32}-a_{12}a_{31},\\
A_{23}&=(-1)^{2+3}M_{23}=-M_{23}.
\end{aligned}`}</Eq>

      <p>
        符号 <M>{String.raw`(-1)^{i+j}`}</M> 只由行标与列标之和的奇偶决定，把它按位置排出来，就是一张“棋盘”：
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>
                <M>{String.raw`i\backslash j`}</M>
              </th>
              <th>1</th>
              <th>2</th>
              <th>3</th>
              <th>4</th>
              <th>5</th>
              <th>…</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>1</th>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>…</td>
            </tr>
            <tr>
              <th>2</th>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>…</td>
            </tr>
            <tr>
              <th>3</th>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>…</td>
            </tr>
            <tr>
              <th>4</th>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>…</td>
            </tr>
            <tr>
              <th>5</th>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>−</td>
              <td>+</td>
              <td>…</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        棋盘有两个好记的规律：同行、同列相邻位置的符号相反；主对角线上的符号全是 <M>+</M>。更重要的是，符号只由位置{' '}
        <M>{String.raw`(i,j)`}</M> 决定，与元素本身的正负无关：即使 <M>{String.raw`a_{23}=-5`}</M>，
        <M>{String.raw`A_{23}`}</M> 的符号仍由 <M>{String.raw`(-1)^{2+3}=-1`}</M>{' '}
        给出，不会因为元素是负数再翻一次。
      </p>

      <Figure
        label="图 1.8"
        caption={
          <>
            余子式与代数余子式：划去 <M>{String.raw`a_{23}`}</M> 所在的第 2 行、第 3 列，剩下的 3 阶行列式是{' '}
            <M>{String.raw`M_{23}`}</M>；再乘棋盘符号 <M>{String.raw`(-1)^{2+3}=-1`}</M>，得{' '}
            <M>{String.raw`A_{23}=-M_{23}`}</M>。右侧符号棋盘说明：符号只由位置决定，与元素本身的正负无关。
          </>
        }
      >
        <CofactorFigure />
      </Figure>

      <Theorem label="引理 1.4.1" title="代数余子式与它所在的行、列无关">
        <p>
          在 <M>n</M> 阶行列式中，<M>{String.raw`A_{ij}`}</M> 只由划去第 <M>i</M> 行、第 <M>j</M>{' '}
          列后剩下的元素决定。因此 <M>{String.raw`A_{ij}`}</M> 不含第 <M>i</M> 行的任何元素，也不含第{' '}
          <M>j</M> 列的任何元素；换掉第 <M>i</M> 行（或第 <M>j</M> 列）的元素，这些代数余子式一个都不会变。
        </p>
      </Theorem>

      <p>
        这条引理几乎是一眼就能看出来的：<M>{String.raw`M_{ij}`}</M> 的定义就是把第 <M>i</M> 行、第{' '}
        <M>j</M> 列划掉，剩下的式子里当然没有它们。但它的用处很大：它让我们可以“只看余子式、不问那一行”，从而把余子式的线性组合解释成“换了一行之后的行列式”。下一小节会反复用到这一点。
      </p>

      {/* ------------------------------------------------------------ */}
      <h3>二、展开定理：元素要乘“自己的”代数余子式</h3>

      <p>
        现在把 3 阶的观察推广到 <M>n</M> 阶。先给出结论，再验证 3 阶、说明一般情形为什么成立。
      </p>

      <Theorem label="定理 1.4.1" title="按行（列）展开定理">
        <p>
          设 <M>{String.raw`D=|a_{ij}|`}</M> 为 <M>n</M> 阶行列式。对任意一行 <M>i</M>，
        </p>
        <Eq>{String.raw`D=a_{i1}A_{i1}+\cdots+a_{in}A_{in}=\sum_{j=1}^{n}a_{ij}A_{ij};`}</Eq>
        <p>
          对任意一列 <M>j</M>，
        </p>
        <Eq>{String.raw`D=a_{1j}A_{1j}+\cdots+a_{nj}A_{nj}=\sum_{i=1}^{n}a_{ij}A_{ij}.`}</Eq>
      </Theorem>

      <p>
        用一句话说：<strong>行列式等于某一行（列）的每个元素，乘上它自己的代数余子式，再相加。</strong>
        按第 <M>i</M> 行展开，就是把 <M>n</M> 阶行列式写成 <M>n</M> 个 <M>{String.raw`(n-1)`}</M>{' '}
        阶行列式的线性组合。“自己的”三个字很要紧：<M>{String.raw`a_{ij}`}</M> 必须配{' '}
        <M>{String.raw`A_{ij}`}</M>，不能配 <M>{String.raw`A_{ji}`}</M>，也不能配别行的代数余子式。
      </p>

      <p>先用 3 阶把定理“验一遍”。按对角线法则写出 6 项，再按第 1 行分组：</p>
      <Eq>{String.raw`\begin{aligned}
D={}&a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\\
&-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}\\
={}&a_{11}(a_{22}a_{33}-a_{23}a_{32})-a_{12}(a_{21}a_{33}-a_{23}a_{31})\\
&+a_{13}(a_{21}a_{32}-a_{22}a_{31})\\
={}&a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}.
\end{aligned}`}</Eq>
      <Eq>{String.raw`\begin{aligned}
A_{11}&=M_{11}=a_{22}a_{33}-a_{23}a_{32},\\
A_{12}&=-M_{12}=-(a_{21}a_{33}-a_{23}a_{31})\\
&\quad=a_{23}a_{31}-a_{21}a_{33},\\
A_{13}&=M_{13}=a_{21}a_{32}-a_{22}a_{31}.
\end{aligned}`}</Eq>
      <p>
        逐项对照，上面展开式的最后一行正是{' '}
        <M>{String.raw`a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}`}</M>。如果第二项漏掉{' '}
        <M>{String.raw`A_{12}`}</M> 的负号，就会变成{' '}
        <M>{String.raw`+a_{12}(a_{21}a_{33}-a_{23}a_{31})`}</M>，与对角线法则不符——这正是符号{' '}
        <M>{String.raw`(-1)^{i+j}`}</M> 存在的理由。
      </p>

      <p>
        <strong>一般 <M>n</M> 的证明思路（分组）：</strong>按定义，<M>D</M> 是 <M>{String.raw`n!`}</M>{' '}
        项的代数和；每一项都从每一行、每一列各取一个元素。每一项在第 <M>i</M> 行恰好取一个元素，因此可以按“第{' '}
        <M>i</M> 行取的是第 <M>j</M> 列的 <M>{String.raw`a_{ij}`}</M>”把所有项分成 <M>n</M> 组。第{' '}
        <M>j</M> 组有 <M>{String.raw`(n-1)!`}</M> 项，它们都含因子 <M>{String.raw`a_{ij}`}</M>；提出{' '}
        <M>{String.raw`a_{ij}`}</M> 后，剩下各项的乘积恰好是 <M>{String.raw`(n-1)`}</M> 阶行列式{' '}
        <M>{String.raw`M_{ij}`}</M> 展开式中的各项；把符号统一整理（这一组比 <M>{String.raw`M_{ij}`}</M>{' '}
        多出的符号正是 <M>{String.raw`(-1)^{i+j}`}</M>），整组之和就是{' '}
        <M>{String.raw`a_{ij}(-1)^{i+j}M_{ij}=a_{ij}A_{ij}`}</M>。把 <M>{String.raw`j=1,\dots,n`}</M> 的{' '}
        <M>n</M> 组加起来，就得到 <M>{String.raw`D=\sum_j a_{ij}A_{ij}`}</M>。
      </p>
      <p>
        严格写出“符号整理”需要排列语言或对 <M>n</M> 用数学归纳法；这里不展开技术细节，但请记住核心：
        <strong>
          按第 <M>i</M> 行选哪一列来给 <M>{String.raw`n!`}</M> 项分组
        </strong>
        。按列展开的证明完全对称，也可以由转置不变 <M>{String.raw`|A^{T}|=|A|`}</M> 得到。
      </p>

      <p>
        展开定理把 <M>n</M> 阶行列式变成 <M>n</M> 个 <M>{String.raw`(n-1)`}</M>{' '}
        阶行列式的线性组合。但<strong>“能展开”不等于“该展开”</strong>：如果每个低阶行列式都硬算，4 阶展开成 4 个 3
        阶，再各自用对角线法则，仍然要算 24 项。真正省力的做法是“先观察、再选行/列”，通常按下面的顺序判断：
      </p>
      <ol className="steps">
        <li>
          <strong>先看能不能一步出结果。</strong>有全零行（列）→ 0；两行（列）相同或成比例 → 0；三角行列式 → 主对角线乘积；行和相等 → 先把各列加到第一列。这些用 §1.3 的性质，比展开快得多。
        </li>
        <li>
          <strong>需要降阶时，选 0 最多的行或列。</strong>展开式里的 0 项直接消失；如果一行只有一个非零元，展开后就只剩一个余子式，4 阶立刻降成 3 阶。
        </li>
        <li>
          <strong>0 一样多时，选含 1 或 −1 的行或列。</strong>乘 1 不改变大小，乘 −1 只需改符号，比乘 3、乘 −5 更不容易错。
        </li>
        <li>
          <strong>题目已经给出某一行（列）或它的余子式信息时，就选那一行（列）。</strong>展开定理允许按任意一行、任意一列展开；选信息最全的那一行（列），往往一步就能把问题接上。
        </li>
        <li>
          <strong>没有现成的 0，就先用倍加“造” 0。</strong>例如把某一行的 <M>k</M>{' '}
          倍加到另一行，把某一行（列）化为只有一个非零元，再展开；交换两行要变号，某行乘 <M>k</M> 要把{' '}
          <M>k</M> 提出来，别丢。
        </li>
        <li>
          <strong>题目给的是余子式之和或线性组合时，不要展开。</strong>直接用下一小节的替换行/列公式。
        </li>
      </ol>

      <Pitfall title="展开时最容易丢分的三处">
        <ul>
          <li>
            <strong>把余子式当代数余子式。</strong>写着 <M>{String.raw`a_{ij}M_{ij}`}</M>{' '}
            就往下算，忘了乘 <M>{String.raw`(-1)^{i+j}`}</M>。建议先写出{' '}
            <M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M>，把负号显式写出来。
          </li>
          <li>
            <strong>元素与代数余子式错位。</strong>按第 2 行展开，正确写法是{' '}
            <M>{String.raw`a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}+a_{24}A_{24}`}</M>；不要写成{' '}
            <M>{String.raw`a_{21}A_{12}+\cdots`}</M>，也不要把 <M>{String.raw`A_{ij}`}</M> 写成{' '}
            <M>{String.raw`A_{ji}`}</M>。行标固定为展开的那一行，列标才在变。
          </li>
          <li>
            <strong>展开后“跳步”。</strong>先写下“按第 <M>i</M> 行展开”与所有非零项，再算低阶行列式；低阶行列式同样先找
            0 最多的一行，或直接用 2 阶/3 阶公式。过程写清楚，检查时也容易发现符号错。
          </li>
        </ul>
      </Pitfall>

      <Example
        label="例 1.19"
        title="按零最多的行展开：4 阶降为 3 阶"
        tag="基础"
        problem={
          <>
            <p>计算</p>
            <Eq>{String.raw`D=\begin{vmatrix}2&1&0&3\\0&0&1&0\\1&0&2&1\\0&1&0&2\end{vmatrix}.`}</Eq>
          </>
        }
        idea={
          <>
            第 2 行有三个 0，只有一个非零元 <M>{String.raw`a_{23}=1`}</M>；按第 2 行展开，4 阶就只剩一个 3
            阶余子式。注意 <M>{String.raw`A_{23}=(-1)^{2+3}M_{23}=-M_{23}`}</M>，负号不能丢。
          </>
        }
        solution={
          <>
            <p>
              第 2 行的元素为 <M>{String.raw`0,0,1,0`}</M>，按第 2 行展开：
            </p>
            <Eq>{String.raw`D=a_{23}A_{23}=1\cdot(-1)^{2+3}M_{23}=-M_{23}.`}</Eq>
            <p>划去第 2 行、第 3 列，得</p>
            <Eq>{String.raw`\begin{aligned}
M_{23}&=\begin{vmatrix}2&1&3\\1&0&1\\0&1&2\end{vmatrix}\\
&=2(0\cdot2-1\cdot1)-1(1\cdot2-1\cdot0)\\
&\quad+3(1\cdot1-0\cdot0)\\
&=-2-2+3=-1.
\end{aligned}`}</Eq>
            <p>所以</p>
            <Eq>{String.raw`D=-M_{23}=-(-1)=1.`}</Eq>
            <p>
              也可以把 3 阶余子式再按第 2 行（<M>{String.raw`1,0,1`}</M>）展开，结果相同。
            </p>
          </>
        }
        keyPoint={
          <>
            选零最多的行；<M>{String.raw`A_{23}=-M_{23}`}</M>；先定符号再算 3 阶。
          </>
        }
        pitfall={
          <>
            直接把 <M>{String.raw`D=a_{23}M_{23}=-1`}</M> 当答案（漏了{' '}
            <M>{String.raw`(-1)^{2+3}`}</M>）；或划错行列，把 <M>{String.raw`M_{23}`}</M>{' '}
            写成含第 2 行或第 3 列的 3 阶行列式。
          </>
        }
        method={
          <>
            4 阶先找“只有一个非零元”的行或列；展开后得到 3 阶，再用对角线法则或继续按零多的行展开。符号、余子式、低阶计算分三步写。
          </>
        }
      />

      <Example
        label="例 1.20"
        title="含参数：先按零展开，再因式分解"
        tag="理解"
        problem={
          <>
            <p>设</p>
            <Eq>{String.raw`f(x)=\begin{vmatrix}x&0&1&0\\0&x&0&1\\1&0&x&0\\0&1&0&x\end{vmatrix}.`}</Eq>
            <p>
              (1) 求 <M>{String.raw`f(x)`}</M> 的表达式；(2) 求方程 <M>{String.raw`f(x)=0`}</M>{' '}
              的根，并求 <M>{String.raw`f(2)`}</M>。
            </p>
          </>
        }
        idea={
          <>
            第 1 行只有 <M>{String.raw`a_{11}=x`}</M> 与 <M>{String.raw`a_{13}=1`}</M>{' '}
            非零，按第 1 行展开只剩两项；得到的两个 3 阶余子式又都有一行只有一个非零元，继续按零多的行展开。
          </>
        }
        solution={
          <>
            <p>
              按第 1 行展开（<M>{String.raw`a_{12}=a_{14}=0`}</M>）：
            </p>
            <Eq>{String.raw`f(x)=xA_{11}+1\cdot A_{13}.`}</Eq>
            <p>
              先算 <M>{String.raw`A_{11}=M_{11}`}</M>，按 3 阶子式的第 2 行（<M>{String.raw`0,x,0`}</M>）展开：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{11}&=\begin{vmatrix}x&0&1\\0&x&0\\1&0&x\end{vmatrix}\\
&=x\cdot(-1)^{2+2}\begin{vmatrix}x&1\\1&x\end{vmatrix}=x(x^2-1).
\end{aligned}`}</Eq>
            <p>
              再算 <M>{String.raw`A_{13}`}</M>，按 3 阶子式的第 2 行（<M>{String.raw`1,0,0`}</M>）展开：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{13}&=(-1)^{1+3}M_{13}=\begin{vmatrix}0&x&1\\1&0&0\\0&1&x\end{vmatrix}\\
&=1\cdot(-1)^{2+1}\begin{vmatrix}x&1\\1&x\end{vmatrix}\\
&=-(x^2-1)=1-x^2.
\end{aligned}`}</Eq>
            <p>于是</p>
            <Eq>{String.raw`\begin{aligned}
f(x)&=x\cdot x(x^2-1)+(1-x^2)\\
&=x^2(x^2-1)-(x^2-1)\\
&=(x^2-1)^2=(x-1)^2(x+1)^2.
\end{aligned}`}</Eq>
            <p>
              (2) <M>{String.raw`f(x)=0`}</M> 当且仅当 <M>{String.raw`x^2=1`}</M>，即{' '}
              <M>{String.raw`x=1`}</M> 或 <M>{String.raw`x=-1`}</M>（两者都是二重根）；
              <M>{String.raw`f(2)=(2^2-1)^2=9`}</M>。检查：<M>{String.raw`f(0)=1`}</M>，与{' '}
              <M>{String.raw`(0-1)^2(0+1)^2=1`}</M> 一致。
            </p>
          </>
        }
        keyPoint={
          <>
            按零多的行展开；<M>{String.raw`A_{13}`}</M> 的“外层”符号是{' '}
            <M>{String.raw`(-1)^{1+3}=+1`}</M>，但它内部的 3 阶余子式还要再按行展开，里面的符号不能丢；最后因式分解。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`A_{13}`}</M> 算成 <M>{String.raw`x^2-1`}</M>{' '}
            （漏了 3 阶子式内部按第 2 行展开的负号），或把结果写成 <M>{String.raw`x^4-1`}</M>。展开后先合并、再因式分解；用{' '}
            <M>{String.raw`x=0,2`}</M> 代回检验。
          </>
        }
        method={
          <>
            含参数行列式：按零多的行/列展开，把参数问题化成代数方程；能因式分解就因式分解；最后用几个特殊值快速验算。
          </>
        }
      />

      {/* ------------------------------------------------------------ */}
      <h3>三、异乘变零与替换行（列）：把余子式之和“翻译”成行列式</h3>

      <p>
        考试里常见这样的问法：给出一个 4 阶（甚至 5 阶）行列式，不求整个行列式，只求{' '}
        <M>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}`}</M>，或者 <M>{String.raw`2A_{11}-A_{12}+3A_{14}`}</M>{' '}
        这样的线性组合；有时连矩阵都不给全，只告诉你“第 3 行是 <M>{String.raw`(2,-1,0,3)`}</M>，且{' '}
        <M>{String.raw`D=5`}</M>”。如果逐个去算余子式，4 阶要算 4 个 3 阶，5 阶要算 25 个 4 阶，既慢又容易错。
      </p>
      <p>
        化解的办法来自引理 1.4.1：<M>{String.raw`A_{ij}`}</M> 与第 <M>i</M> 行无关。于是，若把第{' '}
        <M>i</M> 行整行换成任意一组数 <M>{String.raw`c_1,\dots,c_n`}</M>，这一行的代数余子式{' '}
        <M>{String.raw`A_{i1},\dots,A_{in}`}</M> 一个都不变；把新行列式按第 <M>i</M> 行展开，正好得到{' '}
        <M>{String.raw`\sum_j c_jA_{ij}`}</M>。这说明：
      </p>
      <p>
        <strong>
          任何一组系数乘第 <M>i</M> 行的代数余子式再相加，都等于把第 <M>i</M> 行换成这组系数后的行列式。
        </strong>
        特别地，如果这组系数恰好是另一行的元素，新行列式就会有两行相同，结果只能是 0。这就是“异乘变零”。
      </p>

      <Theorem label="定理 1.4.2" title="异乘变零">
        <p>
          设 <M>{String.raw`D=|a_{ij}|`}</M> 为 <M>n</M> 阶行列式。对任意{' '}
          <M>{String.raw`i,k\in\{1,2,\dots,n\}`}</M>，
        </p>
        <Eq>{String.raw`\sum_{j=1}^{n}a_{kj}A_{ij}=\begin{cases}D,&k=i,\\0,&k\ne i.\end{cases}`}</Eq>
        <p>
          列的情形完全对称：对任意 <M>{String.raw`j,k\in\{1,\dots,n\}`}</M>，
        </p>
        <Eq>{String.raw`\sum_{i=1}^{n}a_{ik}A_{ij}=\begin{cases}D,&k=j,\\0,&k\ne j.\end{cases}`}</Eq>
      </Theorem>

      <p>
        <strong>证明。</strong>
        <M>{String.raw`k=i`}</M> 时就是定理 1.4.1（按第 <M>i</M> 行展开）。<M>{String.raw`k\ne i`}</M>{' '}
        时，构造一个新行列式 <M>{String.raw`D'`}</M>：把 <M>D</M> 的第 <M>i</M> 行换成第{' '}
        <M>k</M> 行，其余行不动。一方面，<M>{String.raw`D'`}</M> 的第 <M>i</M> 行与第 <M>k</M>{' '}
        行相同，所以 <M>{String.raw`D'=0`}</M>（两行相同，行列式为 0）。另一方面，把{' '}
        <M>{String.raw`D'`}</M> 按第 <M>i</M> 行展开：由引理 1.4.1，第 <M>i</M>{' '}
        行的代数余子式与第 <M>i</M> 行元素无关，仍是原来的 <M>{String.raw`A_{ij}`}</M>，而第{' '}
        <M>i</M> 行的元素现在是 <M>{String.raw`a_{k1},\dots,a_{kn}`}</M>，所以
      </p>
      <Eq>{String.raw`D'=\sum_{j=1}^{n}a_{kj}A_{ij}.`}</Eq>
      <p>
        比较两式，得 <M>{String.raw`\sum_j a_{kj}A_{ij}=0`}</M>。列的情形同理：把第 <M>j</M>{' '}
        列换成第 <M>k</M> 列，出现两列相同；再按第 <M>j</M> 列展开。
      </p>
      <p>
        记忆口诀：<strong>自己的行配自己的代数余子式得 <M>D</M>，别人的行来配得 0。</strong>
        “异乘”指用别的行的元素来乘，“变零”指结果为 0。注意：如果系数是原第 <M>i</M> 行的{' '}
        <M>{String.raw`\lambda`}</M> 倍，结果会是 <M>{String.raw`\lambda D`}</M>，而不是 0（见下面的推论）。
      </p>

      <Theorem label="定理 1.4.3" title="替换行与替换列">
        <p>
          设 <M>{String.raw`D=|a_{ij}|`}</M> 为 <M>n</M> 阶行列式，<M>{String.raw`c_1,\dots,c_n`}</M>{' '}
          为任意一组数。则：
        </p>
        <ul>
          <li>
            把 <M>D</M> 的第 <M>i</M> 行换成 <M>{String.raw`(c_1,\dots,c_n)`}</M>
            、其余行不变，所得行列式等于 <M>{String.raw`\sum_{j=1}^{n}c_jA_{ij}`}</M>；
          </li>
          <li>
            把 <M>D</M> 的第 <M>j</M> 列换成 <M>{String.raw`(c_1,\dots,c_n)^{T}`}</M>
            、其余列不变，所得行列式等于 <M>{String.raw`\sum_{i=1}^{n}c_iA_{ij}`}</M>。
          </li>
        </ul>
      </Theorem>

      <p>
        <strong>证明只需一句话：</strong>替换第 <M>i</M> 行后，由引理 1.4.1，第 <M>i</M>{' '}
        行的代数余子式不变；把新行列式按第 <M>i</M> 行展开，正好是{' '}
        <M>{String.raw`\sum_j c_jA_{ij}`}</M>。列同理：替换第 <M>j</M> 列后按第 <M>j</M> 列展开。
      </p>

      <Corollary label="推论 1.4.1" title="替换后的三种常见结果">
        <p>
          在替换行公式中，令系数向量 <M>{String.raw`c=(c_1,\dots,c_n)`}</M>，则：
        </p>
        <ol>
          <li>
            若 <M>c</M> 就是原第 <M>i</M> 行，则 <M>{String.raw`\sum_j c_jA_{ij}=D`}</M>
            （这正是按第 <M>i</M> 行展开）；
          </li>
          <li>
            若 <M>c</M> 与另一行（第 <M>k</M> 行，<M>{String.raw`k\ne i`}</M>）相同或成比例，则{' '}
            <M>{String.raw`\sum_j c_jA_{ij}=0`}</M>；
          </li>
          <li>
            若 <M>c</M> 是原第 <M>i</M> 行的 <M>{String.raw`\lambda`}</M> 倍，则{' '}
            <M>{String.raw`\sum_j c_jA_{ij}=\lambda D`}</M>。特别地，<M>c=0</M> 时和为 0。
          </li>
        </ol>
        <p>
          把“行”换成“列”，结论完全一样：新列等于原第 <M>j</M> 列 → <M>D</M>；新列与另一列相同或成比例 →
          0；新列是原第 <M>j</M> 列的 <M>{String.raw`\lambda`}</M> 倍 → <M>{String.raw`\lambda D`}</M>。
        </p>
      </Corollary>

      <p>
        这里最容易混淆的是“成比例”的对象：新行与<strong>另一行</strong>成比例，才会出现两行成比例而变零；新行与原第{' '}
        <M>i</M> 行成比例，得到的是 <M>{String.raw`\lambda D`}</M>，不是 0。例如把第 2 行换成原第 2 行的 2 倍，新行列式等于{' '}
        <M>{String.raw`2D`}</M>；只有把第 2 行换成第 1 行（或第 1 行的倍数），才是 0。
      </p>
      <p>
        更一般地，如果新行恰好是其余各行的倍数之和（比如新行 = 第 1 行 + 第 3 行），那么作倍加{' '}
        <M>{String.raw`r_i-r_1-r_3`}</M> 后会出现全零行，行列式也为 0。这个版本在选择题里常出现，本质仍是“新行与已有结构相关”。
      </p>

      <p>
        在进入例题之前，先用实验 1.6 动手验证。上半部分可以切换展开的行或列，查看每个元素的余子式、符号与展开和；下半部分把某一行的系数改一改，观察{' '}
        <M>{String.raw`\sum c_jA_{ij}`}</M>{' '}
        是否自动等于“替换行后的行列式”（也可以切到“替换列”）。建议先自己猜：把系数改成全 1、改成另一行、改成原行，结果分别是多少？再让实验验证。
      </p>
      <CofactorLab />

      <Example
        label="例 1.21"
        title="4 阶余子式求和：把和式读成替换行后的行列式"
        tag="考试风格"
        problem={
          <>
            <p>设</p>
            <Eq>{String.raw`D=\begin{vmatrix}1&1&1&1\\1&2&3&4\\2&1&0&1\\0&2&1&1\end{vmatrix}.`}</Eq>
            <p>
              求 <M>D</M>，并求下列各和：
            </p>
            <p>
              (1) <M>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}`}</M>；
              <br />
              (2) <M>{String.raw`A_{41}+2A_{42}+3A_{43}+4A_{44}`}</M>；
              <br />
              (3) <M>{String.raw`A_{21}+2A_{22}+3A_{23}+4A_{24}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            第 1 行全为 1，第 2 行是 <M>{String.raw`(1,2,3,4)`}</M>，这正是为“替换行”准备的：和式里的系数向量分别是{' '}
            <M>{String.raw`(1,1,1,1)`}</M> 与 <M>{String.raw`(1,2,3,4)`}</M>{' '}
            ，替换后要么与第 1 行相同，要么就是原第 2 行。先算 <M>D</M>：把第 2、3、4 列都减去第 1 列，第 1
            行就只剩一个 1。
          </>
        }
        solution={
          <>
            <p>
              <strong>先算 <M>D</M>。</strong>把第 2、3、4 列都减去第 1 列（倍加，行列式不变）：
            </p>
            <Eq>{String.raw`D=\begin{vmatrix}1&0&0&0\\1&1&2&3\\2&-1&-2&-1\\0&2&1&1\end{vmatrix}=\begin{vmatrix}1&2&3\\-1&-2&-1\\2&1&1\end{vmatrix}.`}</Eq>
            <p>按第 1 行展开这个 3 阶行列式：</p>
            <Eq>{String.raw`\begin{aligned}
D&=1\cdot\begin{vmatrix}-2&-1\\1&1\end{vmatrix}-2\cdot\begin{vmatrix}-1&-1\\2&1\end{vmatrix}\\
&\quad+3\cdot\begin{vmatrix}-1&-2\\2&1\end{vmatrix}\\
&=1\cdot(-2+1)-2\cdot(-1+2)+3\cdot(-1+4)\\
&=-1-2+9=6.
\end{aligned}`}</Eq>
            <p>
              <strong>(1)</strong> 求 <M>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}`}</M>。系数是{' '}
              <M>{String.raw`(1,1,1,1)`}</M>。把它看作替换第 2 行后的新行：
            </p>
            <Eq>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}=\begin{vmatrix}1&1&1&1\\1&1&1&1\\2&1&0&1\\0&2&1&1\end{vmatrix}=0,`}</Eq>
            <p>
              因为新第 2 行与第 1 行相同，两行相同则行列式为 0（也是异乘变零：系数来自第 1 行，乘第 2 行的代数余子式）。
            </p>
            <p>
              <strong>(2)</strong> 求 <M>{String.raw`A_{41}+2A_{42}+3A_{43}+4A_{44}`}</M>。系数是{' '}
              <M>{String.raw`(1,2,3,4)`}</M>，恰好是第 2 行：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{41}+2A_{42}+3A_{43}+4A_{44}&=\begin{vmatrix}1&1&1&1\\1&2&3&4\\2&1&0&1\\1&2&3&4\end{vmatrix}\\
&=0,
\end{aligned}`}</Eq>
            <p>
              因为新第 4 行等于第 2 行（异乘变零：系数取自第 2 行，余子式是第 4 行的）。
            </p>
            <p>
              <strong>(3)</strong> 求 <M>{String.raw`A_{21}+2A_{22}+3A_{23}+4A_{24}`}</M>。系数同样是{' '}
              <M>{String.raw`(1,2,3,4)`}</M>，但这次余子式是第 2 行的；替换第 2 行后，新行恰好就是原第 2 行：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{21}+2A_{22}+3A_{23}+4A_{24}&=\begin{vmatrix}1&1&1&1\\1&2&3&4\\2&1&0&1\\0&2&1&1\end{vmatrix}\\
&=D=6.
\end{aligned}`}</Eq>
            <p>
              这也正是按第 2 行展开：<M>{String.raw`a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}+a_{24}A_{24}=D`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            余子式之和 = 替换行后的行列式；系数与哪一行相同，决定结果是 0 还是 <M>D</M>；先化零再展开可快速算{' '}
            <M>D</M>。
          </>
        }
        pitfall={
          <>
            不要逐个硬算 16 个余子式；(2) 中系数 <M>{String.raw`(1,2,3,4)`}</M> 来自第 2 行而不是第 3
            行；(2)(3) 的替换行分别是第 4 行、第 2 行，别把“余子式所在的行”和“系数来自的行”弄混。
          </>
        }
        method={
          <>
            看到“<M>{String.raw`\sum c_jA_{ij}`}</M>”，先写出系数向量 <M>c</M> 与余子式所在的行{' '}
            <M>i</M>；替换第 <M>i</M> 行后，若新行等于某行 → 0，若等于原第 <M>i</M> 行 → <M>D</M>
            ，否则再算替换后的行列式。
          </>
        }
      />

      <Example
        label="例 1.22"
        title="按列展开与替换列：余子式之和的列版本"
        tag="考试风格"
        problem={
          <>
            <p>设</p>
            <Eq>{String.raw`D=\begin{vmatrix}1&2&1\\0&1&3\\2&1&0\end{vmatrix}.`}</Eq>
            <p>
              求 <M>D</M>，并求：
              <br />
              (1) <M>{String.raw`A_{12}+A_{22}+A_{32}`}</M>；
              <br />
              (2) <M>{String.raw`A_{12}+2A_{22}+3A_{32}`}</M>；
              <br />
              (3) <M>{String.raw`A_{12}+2A_{32}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            这些和式都是“第 2 列元素的代数余子式”乘上一组系数。先把系数写成列向量，再看它等于哪一列：
            <M>{String.raw`(1,1,1)^{T}`}</M>、<M>{String.raw`(1,2,3)^{T}`}</M>、
            <M>{String.raw`(1,0,2)^{T}`}</M>；其中 <M>{String.raw`(1,0,2)^{T}`}</M> 正好是第 1 列。
          </>
        }
        solution={
          <>
            <p>
              <strong>先算 <M>D</M>。</strong>按第 2 列展开。第 2 列的三个代数余子式为
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{12}&=(-1)^{1+2}\begin{vmatrix}0&3\\2&0\end{vmatrix}=-(0-6)=6,\\
A_{22}&=(-1)^{2+2}\begin{vmatrix}1&1\\2&0\end{vmatrix}=0-2=-2,\\
A_{32}&=(-1)^{3+2}\begin{vmatrix}1&1\\0&3\end{vmatrix}=-(3-0)=-3.
\end{aligned}`}</Eq>
            <p>所以</p>
            <Eq>{String.raw`\begin{aligned}
D&=a_{12}A_{12}+a_{22}A_{22}+a_{32}A_{32}\\
&=2\cdot6+1\cdot(-2)+1\cdot(-3)\\
&=12-2-3=7.
\end{aligned}`}</Eq>
            <p>
              <strong>(1)</strong> 系数 <M>{String.raw`(1,1,1)^{T}`}</M> 替换第 2 列：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{12}+A_{22}+A_{32}&=\begin{vmatrix}1&1&1\\0&1&3\\2&1&0\end{vmatrix}\\
&=1\cdot(0-3)-1\cdot(0-6)\\
&\quad+1\cdot(0-2)\\
&=1.
\end{aligned}`}</Eq>
            <p>
              <strong>(2)</strong> 系数 <M>{String.raw`(1,2,3)^{T}`}</M> 替换第 2 列：
            </p>
            <Eq>{String.raw`\begin{aligned}
A_{12}+2A_{22}+3A_{32}&=\begin{vmatrix}1&1&1\\0&2&3\\2&3&0\end{vmatrix}\\
&=1\cdot(0-9)-1\cdot(0-6)\\
&\quad+1\cdot(0-4)\\
&=-7.
\end{aligned}`}</Eq>
            <p>
              <strong>(3)</strong> 系数 <M>{String.raw`(1,0,2)^{T}`}</M> 恰好是原第 1 列。把它作为第 2 列替换进去，新行列式的第
              1、2 列相同：
            </p>
            <Eq>{String.raw`A_{12}+2A_{32}=\begin{vmatrix}1&1&1\\0&0&3\\2&2&0\end{vmatrix}=0.`}</Eq>
            <p>
              这也是列形式的异乘变零：<M>{String.raw`\sum_i a_{i1}A_{i2}=0`}</M>
              （系数来自第 1 列，余子式是第 2 列的）。
            </p>
          </>
        }
        keyPoint={
          <>
            按列展开与按行展开对称；列余子式之和 = 替换列后的行列式；替换列若等于另一列 → 0，等于原列 →{' '}
            <M>D</M>。
          </>
        }
        pitfall={
          <>
            把替换列写成替换行；算 <M>{String.raw`A_{12}`}</M> 与 <M>{String.raw`A_{32}`}</M>{' '}
            时忘记 <M>{String.raw`(-1)^{i+j}`}</M> 的负号；第 (3) 问中 <M>{String.raw`(1,0,2)^{T}`}</M>{' '}
            是第 1 列而不是第 3 列，替换的是第 2 列。
          </>
        }
        method={
          <>
            系数向量按“列”理解时，替换的是同一列位置的列；先认清“余子式的列指标固定为 2”，再比较系数与各列。
          </>
        }
      />

      <Example
        label="例 1.23"
        title="不给出矩阵，也能求：异乘变零的直接应用"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>D</M> 是某个 4 阶行列式，它的第 3 行为 <M>{String.raw`(2,-1,0,3)`}</M>，且{' '}
              <M>{String.raw`D=5`}</M>。求：
            </p>
            <p>
              (1) <M>{String.raw`2A_{11}-A_{12}+3A_{14}`}</M>；
              <br />
              (2) <M>{String.raw`2A_{31}-A_{32}+3A_{34}`}</M>；
              <br />
              (3) <M>{String.raw`2A_{41}-A_{42}+3A_{44}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            把系数 <M>{String.raw`2,-1,0,3`}</M> 念成第 3 行的四个元素：
            <M>{String.raw`a_{31}=2,a_{32}=-1,a_{33}=0,a_{34}=3`}</M>。于是三个式子都是“系数来自第 3
            行、余子式来自某一行”的和：系数与余子式同一行时是 <M>D</M>，不同行时由异乘变零得 0。矩阵的其他元素根本不用知道。
          </>
        }
        solution={
          <>
            <p>
              记第 3 行为{' '}
              <M>{String.raw`(a_{31},a_{32},a_{33},a_{34})=(2,-1,0,3)`}</M>。注意{' '}
              <M>{String.raw`a_{33}=0`}</M>，所以三个和式中 <M>{String.raw`A_{13},A_{33},A_{43}`}</M>{' '}
              的系数都是 0。
            </p>
            <p>
              <strong>(1)</strong> 系数来自第 3 行，余子式来自第 1 行：
            </p>
            <Eq>{String.raw`2A_{11}-A_{12}+3A_{14}=\sum_{j=1}^{4}a_{3j}A_{1j}=0.`}</Eq>
            <p>
              这是异乘变零（<M>{String.raw`k=3\ne i=1`}</M>）。等价地，把第 1 行换成第 3
              行后，第 1、3 行相同，行列式为 0。
            </p>
            <p>
              <strong>(2)</strong> 系数与余子式都来自第 3 行，正好是按第 3 行展开：
            </p>
            <Eq>{String.raw`\begin{aligned}
2A_{31}-A_{32}+3A_{34}&=a_{31}A_{31}+a_{32}A_{32}\\
&\quad+a_{33}A_{33}+a_{34}A_{34}\\
&=D=5.
\end{aligned}`}</Eq>
            <p>
              <strong>(3)</strong> 系数来自第 3 行，余子式来自第 4 行：
            </p>
            <Eq>{String.raw`2A_{41}-A_{42}+3A_{44}=\sum_{j=1}^{4}a_{3j}A_{4j}=0.`}</Eq>
            <p>
              这是异乘变零（<M>{String.raw`k=3\ne i=4`}</M>）；等价地，把第 4 行换成第 3
              行后，第 3、4 行相同，行列式为 0。
            </p>
          </>
        }
        keyPoint={
          <>
            系数来自第 3 行；同一行（第 3 行）→ <M>D=5</M>，不同行 → 0。不需要知道矩阵的其他元素。
          </>
        }
        pitfall={
          <>
            把 (1) 或 (3) 误判成 <M>D</M> 或 <M>{String.raw`-D`}</M>；把余子式的行标与系数的来源行弄混；
            <M>{String.raw`D=5`}</M> 只对 (2) 有用，(1)(3) 并不需要 <M>D</M> 的值。
          </>
        }
        method={
          <>
            见到“给出一行 + 求余子式组合”，先把组合系数与已知行对齐：同行为展开，异行为异乘变零；必要时用“替换行后两行相同”说明。
          </>
        }
      />

      <ExamNote title="余子式求和：别硬算，先翻译成行列式">
        <p>
          看到“求 <M>{String.raw`A_{21}+A_{22}+\cdots`}</M>”或“求 <M>{String.raw`2A_{11}-A_{12}+3A_{14}`}</M>{' '}
          这类式子，第一反应不应该是逐个求余子式，而是三步：
        </p>
        <ol className="steps">
          <li>
            <strong>找系数向量 <M>c</M> 和余子式所在的行（列）<M>i</M>（<M>j</M>）。</strong>
            把和式写成 <M>{String.raw`\sum_j c_jA_{ij}`}</M>；如果系数来自某一行，就把它记成那一行。
          </li>
          <li>
            <strong>把和式翻译成“替换行（列）后的行列式”。</strong>
            写出新行列式；只改第 <M>i</M> 行（或第 <M>j</M> 列），其余不动。
          </li>
          <li>
            <strong>比较 <M>c</M> 与已有行（列）的关系。</strong>
            <M>c</M> 等于原第 <M>i</M> 行 → <M>D</M>；<M>c</M> 等于或成比例于另一行 → 0；
            <M>c</M> 是其余各行的倍数之和（如两行之和）→ 0；都不是 → 计算替换后的行列式（通常也不难）。
          </li>
        </ol>
        <p>
          <strong>步骤分在哪里：</strong>要写出“由替换行公式，原式 = |…|”，再说明“新行等于第 <M>k</M> 行，故行列式为
          0”或“新行就是原第 <M>i</M> 行，故为 <M>D</M>”。只写一个 0 或 <M>D</M>
          ，过程分很难拿全，阅卷时也无法判断是猜的。
        </p>
        <p>
          <strong>两个高频陷阱：</strong>① 把“与另一行成比例”和“与原第 <M>i</M> 行成比例”混为一谈：前者为 0，后者为{' '}
          <M>{String.raw`\lambda D`}</M>（等于原行时才是 <M>D</M>）；② 替换行时只改了一部分，或把系数放错行（例如系数对应第
          1 行，却去替换第 2 行）。
        </p>
      </ExamNote>

      {/* ------------------------------------------------------------ */}
      <h3>四、三对角行列式：展开一次，得到递推</h3>

      <p>
        前面例题的阶数都是固定的。如果阶数 <M>n</M> 本身是变量，展开之后往往会出现“同类型、低一阶或低两阶”的行列式。把{' '}
        <M>n</M> 阶的记作 <M>{String.raw`D_n`}</M>，把低阶的记作 <M>{String.raw`D_{n-1}`}</M>、
        <M>{String.raw`D_{n-2}`}</M>，就能写出一个<strong>递推关系</strong>。三对角行列式是这类题的代表：除了主对角线和紧挨着它的两条副对角线，其余元素全是
        0。
      </p>
      <p className="term-note">
        术语提示：这里把紧邻主对角线两侧的斜线分别称为<strong>上副对角线</strong>、<strong>下副对角线</strong>；
        它们与 §1.2 从右上角到左下角的“反对角线”不是同一条线，读题时不要混淆。
      </p>

      <p>
        先看数字最简单的<strong>标准模型</strong>：主对角元素全为 2，上、下副对角元素全为 1，其余为 0。记它的{' '}
        <M>n</M> 阶行列式为 <M>{String.raw`D_n`}</M>：
      </p>
      <Eq>{String.raw`D_n=\begin{vmatrix}2&1&0&\cdots&0\\1&2&1&\cdots&0\\0&1&2&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&2\end{vmatrix}.`}</Eq>
      <p>
        直接算前几个：<M>{String.raw`D_1=2`}</M>，<M>{String.raw`D_2=3`}</M>，
        <M>{String.raw`D_3=4`}</M>，<M>{String.raw`D_4=5`}</M>。看起来是{' '}
        <M>{String.raw`D_n=n+1`}</M>，但“看起来”不能当证明。下面用展开定理把递推关系找出来。
      </p>

      <Example
        label="例 1.24"
        title="标准三对角行列式：两次展开得 Dₙ = n+1"
        tag="基础"
        problem={
          <p>
            设 <M>{String.raw`D_n`}</M> 是主对角元素全为 2、上、下副对角元素全为 1、其余元素为 0 的{' '}
            <M>n</M> 阶行列式（<M>{String.raw`n\ge1`}</M>）。求 <M>{String.raw`D_n`}</M>。
          </p>
        }
        idea={
          <>
            按第 1 行展开，第 1 行只有 <M>{String.raw`2,1`}</M> 两个非零元：
            <M>{String.raw`D_n=2M_{11}-M_{12}`}</M>。<M>{String.raw`M_{11}`}</M> 正好是同型的{' '}
            <M>{String.raw`n-1`}</M> 阶行列式 <M>{String.raw`D_{n-1}`}</M>；<M>{String.raw`M_{12}`}</M>{' '}
            的第 1 列只有最上面的 1 非零，按第 1 列展开又得到同型的 <M>{String.raw`n-2`}</M> 阶行列式。
          </>
        }
        solution={
          <>
            <p>
              先算起点（<M>{String.raw`n\ge1`}</M>）：
            </p>
            <Eq>{String.raw`D_1=2,\qquad D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=4-1=3.`}</Eq>
            <p>
              当 <M>{String.raw`n\ge3`}</M> 时，按第 1 行展开（第 1 行为 <M>{String.raw`2,1,0,\dots,0`}</M>）：
            </p>
            <Eq>{String.raw`D_n=2A_{11}+1\cdot A_{12}=2M_{11}-M_{12}.`}</Eq>
            <p>
              其中 <M>{String.raw`M_{11}`}</M> 是划去第 1 行、第 1 列后剩下的 <M>{String.raw`n-1`}</M>{' '}
              阶行列式，形状与原来完全相同，所以 <M>{String.raw`M_{11}=D_{n-1}`}</M>。
            </p>
            <p>
              再看 <M>{String.raw`M_{12}`}</M>：划去第 1 行、第 2 列后，它的第 1 列（原第 1 列）只剩下最上面的 1，其余全是
              0。例如 <M>{String.raw`n=4`}</M> 时
            </p>
            <Eq>{String.raw`M_{12}=\begin{vmatrix}1&1&0\\0&2&1\\0&1&2\end{vmatrix}=1\cdot\begin{vmatrix}2&1\\1&2\end{vmatrix}=D_2.`}</Eq>
            <p>
              一般地，按第 1 列展开得 <M>{String.raw`M_{12}=D_{n-2}`}</M>（剩下的正是 <M>{String.raw`n-2`}</M>{' '}
              阶同型行列式）。于是
            </p>
            <Eq>{String.raw`D_n=2D_{n-1}-D_{n-2}\qquad(n\ge3).`}</Eq>
            <p>
              把递推式移项，得 <M>{String.raw`D_n-D_{n-1}=D_{n-1}-D_{n-2}`}</M>。也就是说，相邻两项的差保持不变：
            </p>
            <Eq>{String.raw`\begin{aligned}
D_n-D_{n-1}&=D_{n-1}-D_{n-2}=\cdots=D_2-D_1\\
&=3-2=1.
\end{aligned}`}</Eq>
            <p>
              所以 <M>{String.raw`\{D_n\}`}</M> 是首项 <M>{String.raw`D_1=2`}</M>、公差 1 的等差数列：
            </p>
            <Eq>{String.raw`D_n=D_1+(n-1)\cdot1=2+n-1=n+1.`}</Eq>
            <p>
              检查起点：<M>{String.raw`D_1=2=1+1`}</M>，<M>{String.raw`D_2=3=2+1`}</M>，均符合。故{' '}
              <M>{String.raw`D_n=n+1`}</M>（<M>{String.raw`n\ge1`}</M>）。
            </p>
          </>
        }
        keyPoint={
          <>
            两次展开：第 1 行展开得 <M>{String.raw`2D_{n-1}-M_{12}`}</M>，再把 <M>{String.raw`M_{12}`}</M>{' '}
            按第 1 列展开得 <M>{String.raw`D_{n-2}`}</M>；递推 <M>{String.raw`D_n=2D_{n-1}-D_{n-2}`}</M>{' '}
            对 <M>{String.raw`n\ge3`}</M> 成立，起点 <M>{String.raw`D_1=2,D_2=3`}</M> 缺一不可。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`A_{12}`}</M> 的符号写丢（应是 <M>{String.raw`-M_{12}`}</M>）；只给{' '}
            <M>{String.raw`D_1`}</M> 不给 <M>{String.raw`D_2`}</M>；递推式对 <M>{String.raw`n=2`}</M>{' '}
            也照套（此时 <M>{String.raw`D_{n-2}`}</M> 没有定义）；把“相邻两项差为 1”误写成“公差为 2”。
          </>
        }
        method={
          <>
            三对角：按第 1 行（或第 1 列）展开 → 一个同型低一阶的余子式 + 一个可按边界列展开的余子式 → 递推；再用等差或数学归纳法求通项。
          </>
        }
      />

      <p>
        标准模型看清楚了“两次展开”的路线。现在把参数放开：主对角不再固定为 2，而是 <M>{String.raw`a+b`}</M>
        ；上副对角为 <M>a</M>，下副对角为 <M>b</M>；其余仍为 0。记这个 <M>n</M> 阶三对角行列式为{' '}
        <M>{String.raw`D_n`}</M>（为简洁，省略参数 <M>{String.raw`a,b`}</M> 的记号）：
      </p>
      <Eq>{String.raw`D_n=\begin{vmatrix}a+b&a&0&\cdots&0\\b&a+b&a&\cdots&0\\0&b&a+b&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&a+b\end{vmatrix}.`}</Eq>
      <p>
        当 <M>{String.raw`a=b=1`}</M> 时，主对角为 2，上、下副对角都为 1，正是例 1.24 的标准模型。所以标准模型是这里的特例；先单独讲它，是因为数字最简单，能把“两次展开”的过程看清楚，而换参数并不会改变方法，只会改变结果。
      </p>
      <p>
        仍然先算起点：<M>{String.raw`D_1=a+b`}</M>，
        <M>{String.raw`D_2=(a+b)^2-ab=a^2+ab+b^2`}</M>。当 <M>{String.raw`n\ge3`}</M>{' '}
        时，按第 1 行展开（第 1 行为 <M>{String.raw`a+b,a,0,\dots,0`}</M>）：
      </p>
      <Eq>{String.raw`D_n=(a+b)A_{11}+aA_{12}=(a+b)D_{n-1}-aM_{12}.`}</Eq>
      <p>
        <M>{String.raw`M_{12}`}</M> 是划去第 1 行、第 2 列后的 <M>{String.raw`(n-1)`}</M>{' '}
        阶行列式。它的第 1 列（原第 1 列）只有最上面的 <M>b</M> 非零（来自原第 2 行第 1 列），其余全是 0；按这一列展开，得{' '}
        <M>{String.raw`M_{12}=bD_{n-2}`}</M>。于是
      </p>
      <Eq>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}\qquad(n\ge3).`}</Eq>
      <p>
        图 1.9 把这两次展开画在了一起：青色的 <M>{String.raw`a_{11}=a+b`}</M> 贡献{' '}
        <M>{String.raw`(a+b)D_{n-1}`}</M>；锈色的 <M>{String.raw`a_{12}=a`}</M> 与{' '}
        <M>{String.raw`M_{12}`}</M> 第 1 列的 <M>b</M> 相乘，贡献{' '}
        <M>{String.raw`-abD_{n-2}`}</M>。
      </p>

      <Figure
        label="图 1.9"
        caption={
          <>
            三对角行列式的两次展开（以 5 阶示意一般 <M>n</M> 阶）。按第 1 行展开，
            <M>{String.raw`a_{11}=a+b`}</M> 的余子式是 <M>{String.raw`D_{n-1}`}</M>；
            <M>{String.raw`a_{12}=a`}</M> 的代数余子式是 <M>{String.raw`-M_{12}`}</M>，而{' '}
            <M>{String.raw`M_{12}`}</M> 按第 1 列展开为 <M>{String.raw`bD_{n-2}`}</M>。于是{' '}
            <M>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`}</M>；当 <M>{String.raw`a=b=1`}</M>{' '}
            时回到标准模型 <M>{String.raw`D_n=n+1`}</M>。
          </>
        }
      >
        <TridiagonalFigure />
      </Figure>

      <Example
        label="例 1.25"
        title="一般三对角行列式：观察、验证与归纳"
        tag="挑战"
        problem={
          <p>
            设 <M>{String.raw`D_n`}</M> 为上面的一般三对角行列式（主对角 <M>{String.raw`a+b`}</M>、上副对角{' '}
            <M>a</M>、下副对角 <M>b</M>，<M>{String.raw`n\ge1`}</M>，<M>{String.raw`a,b`}</M>{' '}
            为实数）。求 <M>{String.raw`D_n`}</M>（用 <M>{String.raw`a,b,n`}</M> 表示）。
          </p>
        }
        idea={
          <>
            先用递推算出前几项，观察规律；猜出通项后，用递推式验证并用数学归纳法证明。注意{' '}
            <M>{String.raw`a\ne b`}</M> 与 <M>{String.raw`a=b`}</M>{' '}
            要分开：通项中含有分母 <M>{String.raw`a-b`}</M>，所以必须先假设 <M>{String.raw`a\ne b`}</M>，再单独处理{' '}
            <M>{String.raw`a=b`}</M>。
          </>
        }
        solution={
          <>
            <p>
              已经算得 <M>{String.raw`D_1=a+b`}</M>，<M>{String.raw`D_2=a^2+ab+b^2`}</M>
              。再用递推（<M>{String.raw`n\ge3`}</M>）算两项：
            </p>
            <Eq>{String.raw`\begin{aligned}
D_3&=(a+b)D_2-abD_1\\
&=(a+b)(a^2+ab+b^2)-ab(a+b)\\
&=a^3+a^2b+ab^2+b^3,\\
D_4&=(a+b)D_3-abD_2\\
&=a^4+a^3b+a^2b^2+ab^3+b^4.
\end{aligned}`}</Eq>
            <p>
              规律已经很明显：<M>{String.raw`D_n`}</M> 是 <M>{String.raw`n+1`}</M> 项的和，从{' '}
              <M>{String.raw`a^n`}</M> 一路降到 <M>{String.raw`b^n`}</M>。也就是说，猜想
            </p>
            <Eq>{String.raw`D_n=a^n+a^{n-1}b+a^{n-2}b^2+\cdots+ab^{n-1}+b^n.`}</Eq>
            <p>
              <strong>情形一：<M>{String.raw`a\ne b`}</M>。</strong>右边乘上 <M>{String.raw`(a-b)`}</M>{' '}
              会“错位相消”：
            </p>
            <Eq>{String.raw`(a-b)(a^n+a^{n-1}b+\cdots+b^n)=a^{n+1}-b^{n+1}.`}</Eq>
            <p>
              因为 <M>{String.raw`a\ne b`}</M>，两边可以除以 <M>{String.raw`a-b`}</M>，所以猜想
            </p>
            <Eq>{String.raw`D_n=\frac{a^{n+1}-b^{n+1}}{a-b}\qquad(a\ne b).`}</Eq>
            <p>
              下面用数学归纳法证明。记 <M>{String.raw`F_n=\dfrac{a^{n+1}-b^{n+1}}{a-b}`}</M>。
            </p>
            <ol className="steps">
              <li>
                <strong>基础。</strong>
                <M>{String.raw`F_1=\dfrac{a^2-b^2}{a-b}=a+b=D_1`}</M>，
                <M>{String.raw`F_2=\dfrac{a^3-b^3}{a-b}=a^2+ab+b^2=D_2`}</M>，所以{' '}
                <M>{String.raw`n=1,2`}</M> 时 <M>{String.raw`D_n=F_n`}</M> 成立。
              </li>
              <li>
                <strong>递推步。</strong>设 <M>{String.raw`n\ge3`}</M>，且{' '}
                <M>{String.raw`D_{n-1}=F_{n-1}`}</M>、<M>{String.raw`D_{n-2}=F_{n-2}`}</M>
                。由递推式，
              </li>
            </ol>
            <Eq>{String.raw`\begin{aligned}
D_n&=(a+b)F_{n-1}-abF_{n-2}\\
&=\frac{(a+b)(a^n-b^n)-ab(a^{n-1}-b^{n-1})}{a-b}\\
&=\frac{a^{n+1}+a^nb-ab^n-b^{n+1}-a^nb+ab^n}{a-b}\\
&=\frac{a^{n+1}-b^{n+1}}{a-b}=F_n.
\end{aligned}`}</Eq>
            <p>
              由数学归纳法，<M>{String.raw`D_n=F_n`}</M> 对所有 <M>{String.raw`n\ge1`}</M> 成立。
            </p>
            <p>
              <strong>情形二：<M>{String.raw`a=b`}</M>。</strong>这时 <M>{String.raw`a-b=0`}</M>
              ，上面的分式没有意义，必须单独处理。此时 <M>{String.raw`D_1=2a`}</M>，
              <M>{String.raw`D_2=3a^2`}</M>，递推式为
            </p>
            <Eq>{String.raw`D_n=2aD_{n-1}-a^2D_{n-2}\qquad(n\ge3).`}</Eq>
            <p>
              观察 <M>{String.raw`D_1=2a=(1+1)a^1`}</M>，<M>{String.raw`D_2=3a^2=(2+1)a^2`}</M>
              ，猜想 <M>{String.raw`D_n=(n+1)a^n`}</M>。验证：<M>{String.raw`n=1,2`}</M> 已成立；若对{' '}
              <M>{String.raw`n-1,n-2`}</M> 成立，则
            </p>
            <Eq>{String.raw`\begin{aligned}
D_n&=2a\cdot n a^{n-1}-a^2\cdot(n-1)a^{n-2}\\
&=2na^n-(n-1)a^n=(n+1)a^n.
\end{aligned}`}</Eq>
            <p>
              由数学归纳法，<M>{String.raw`D_n=(n+1)a^n`}</M>（<M>{String.raw`a=b`}</M>，包括{' '}
              <M>{String.raw`a=b=0`}</M> 的情形）。
            </p>
            <p>综上，</p>
            <Eq>{String.raw`D_n=\begin{cases}\dfrac{a^{n+1}-b^{n+1}}{a-b},&a\ne b,\\[8pt](n+1)a^n,&a=b.\end{cases}`}</Eq>
            <p>
              检验：令 <M>{String.raw`a=b=1`}</M>，第二种情形给出 <M>{String.raw`D_n=n+1`}</M>
              ，与例 1.24 一致；令 <M>{String.raw`a=2,b=1`}</M>，第一种情形给出{' '}
              <M>{String.raw`D_n=2^{n+1}-1`}</M>，前几项为 3, 7, 15, 31, 63，与直接计算一致。
            </p>
            <p>
              另外要注意：<M>{String.raw`a=b`}</M> 时不能把分式硬代进去（会得到 <M>{String.raw`0/0`}</M>
              ），这不是公式“错了”，而是分式在 <M>{String.raw`a=b`}</M> 处没有定义；所以两种情形必须分开写。
            </p>
          </>
        }
        keyPoint={
          <>
            先观察前几项猜出 <M>{String.raw`D_n=a^n+a^{n-1}b+\cdots+b^n`}</M>
            ，再用递推与数学归纳法证明；<M>{String.raw`a\ne b`}</M> 时用{' '}
            <M>{String.raw`(a^{n+1}-b^{n+1})/(a-b)`}</M>，<M>{String.raw`a=b`}</M> 时用{' '}
            <M>{String.raw`(n+1)a^n`}</M>；起点 <M>{String.raw`D_1=a+b`}</M>、<M>{String.raw`D_2=a^2+ab+b^2`}</M>{' '}
            与分支都不能少。
          </>
        }
        pitfall={
          <>
            忘记讨论 <M>{String.raw`a=b`}</M>，直接写分式（分母为 0）；只验证 <M>{String.raw`D_1`}</M>{' '}
            不验证 <M>{String.raw`D_2`}</M>；把 <M>{String.raw`D_2`}</M> 算成 <M>{String.raw`(a+b)^2`}</M>
            （忘了减去 <M>ab</M>）；把 <M>{String.raw`M_{12}`}</M> 中的 <M>b</M> 与 <M>a</M>{' '}
            弄反（上副 <M>a</M>、下副 <M>b</M>，乘积 <M>ab</M> 对称，但推导时位置要对应）。
          </>
        }
        method={
          <>
            参数递推题：先算 <M>{String.raw`D_1,D_2`}</M> 与递推；观察前几项猜通项；用“验证递推 + 数学归纳”证明；最后按参数是否相等分支，并用标准模型/特殊值检验。
          </>
        }
      />

      <p>把 <M>{String.raw`a=2,b=1`}</M> 代入，数列与通式逐项吻合：</p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>
                <M>n</M>
              </th>
              <th>1</th>
              <th>2</th>
              <th>3</th>
              <th>4</th>
              <th>5</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                由递推 / 直接算出的 <M>{String.raw`D_n`}</M>
              </td>
              <td>3</td>
              <td>7</td>
              <td>15</td>
              <td>31</td>
              <td>63</td>
            </tr>
            <tr>
              <td>
                通式 <M>{String.raw`2^{n+1}-1`}</M>
              </td>
              <td>3</td>
              <td>7</td>
              <td>15</td>
              <td>31</td>
              <td>63</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Insight title="留给你的为什么：通式为什么像等比数列求和？">
        <p>
          把 <M>{String.raw`D_n=a^n+a^{n-1}b+\cdots+b^n`}</M>{' '}
          看成“<M>a</M> 与 <M>b</M> 各取若干次”的所有乘积之和，确实很像等比数列求和。但为什么递推式里偏偏是{' '}
          <M>{String.raw`a+b`}</M> 与 <M>{String.raw`ab`}</M>？如果你好奇，可以做一个实验：试着设{' '}
          <M>{String.raw`D_n=x^n`}</M>，代进递推式 <M>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`}</M>
          ，两边约去 <M>{String.raw`x^{n-2}`}</M>，会得到
        </p>
        <Eq>{String.raw`x^2=(a+b)x-ab\quad\Longleftrightarrow\quad (x-a)(x-b)=0.`}</Eq>
        <p>
          两个根恰好是 <M>a</M> 与 <M>b</M>。这暗示了通式是 <M>{String.raw`a^n`}</M> 与{' '}
          <M>{String.raw`b^n`}</M> 的某种组合；当 <M>{String.raw`a=b`}</M>{' '}
          时两根重合，通式变成 <M>{String.raw`(n+1)a^n`}</M>。这个想法在第五章会以“特征值”的语言正式出现；现在不必深究，先把“观察—验证—归纳”这条路走扎实。
        </p>
      </Insight>

      <p>
        实验 1.7 把标准模型与一般模型放在一起。先切换模式、改变 <M>n</M>，看{' '}
        <M>{String.raw`D_1,D_2,\dots,D_n`}</M> 怎样按递推增长；再把 <M>{String.raw`a,b`}</M>{' '}
        调成不同的数、相同的数，观察公式如何从分式 <M>{String.raw`(a^{n+1}-b^{n+1})/(a-b)`}</M>{' '}
        切换到 <M>{String.raw`(n+1)a^n`}</M>。特别建议做三组：<M>{String.raw`a=b=1`}</M>（得到
        2, 3, 4, …）、<M>{String.raw`a=2,b=1`}</M>（得到 3, 7, 15, …）、<M>{String.raw`a=b=2`}</M>
        （得到 4, 12, 32, …）。
      </p>
      <TridiagonalLab />

      <ExamNote title="递推题：把步骤分拿满的书写顺序">
        <p>
          三对角/递推题在期中、期末都容易出，而且步骤分占比高。阅卷时老师找的是下面这几样，建议按顺序写：
        </p>
        <ol className="steps">
          <li>
            <strong>设元与结构。</strong>写“设 <M>{String.raw`D_n`}</M>{' '}
            为……的 <M>n</M> 阶行列式（<M>{String.raw`n\ge1`}</M>）”，把主对角、副对角、其余为 0
            交代清楚；参数题注明 <M>{String.raw`a,b`}</M> 的条件。
          </li>
          <li>
            <strong>第一次展开。</strong>写明“按第 1 行（列）展开”，写出{' '}
            <M>{String.raw`D_n=(a+b)A_{11}+aA_{12}`}</M>；再由 <M>{String.raw`A_{11}=D_{n-1}`}</M>、
            <M>{String.raw`A_{12}=-M_{12}`}</M> 得 <M>{String.raw`D_n=(a+b)D_{n-1}-aM_{12}`}</M>，不要跳步。
          </li>
          <li>
            <strong>第二次展开。</strong>说明 <M>{String.raw`M_{12}`}</M>{' '}
            按第 1 列展开，第 1 列只有 <M>b</M>，故 <M>{String.raw`M_{12}=bD_{n-2}`}</M>
            。这一步是三对角题的核心，漏写会丢分。
          </li>
          <li>
            <strong>递推式与适用范围。</strong>写出{' '}
            <M>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`}</M>，并注明 <M>{String.raw`n\ge3`}</M>
            （因为 <M>{String.raw`D_{n-2}`}</M> 至少要到 <M>{String.raw`n=3`}</M>{' '}
            才有意义）；同时写出两个起点 <M>{String.raw`D_1=a+b`}</M>，
            <M>{String.raw`D_2=a^2+ab+b^2`}</M>。
          </li>
          <li>
            <strong>求通项：观察 + 归纳。</strong>先写前几项，再写“猜想……下面用数学归纳法证明”；归纳要有基础（<M>n=1,2</M>{' '}
            都验证）与递推步。
          </li>
          <li>
            <strong>讨论分支。</strong>
            <M>{String.raw`a\ne b`}</M> 时用 <M>{String.raw`(a^{n+1}-b^{n+1})/(a-b)`}</M>；
            <M>{String.raw`a=b`}</M> 时不能除，单独给 <M>{String.raw`(n+1)a^n`}</M>；最后回代{' '}
            <M>{String.raw`a=b=1`}</M> 检查标准模型 <M>{String.raw`D_n=n+1`}</M>。
          </li>
        </ol>
        <p>
          <strong>常见扣分：</strong>只给答案没有递推；只验 <M>{String.raw`D_1`}</M> 不验{' '}
          <M>{String.raw`D_2`}</M>；递推式写成 <M>{String.raw`n\ge2`}</M>；<M>{String.raw`a=b`}</M>{' '}
          时仍写分式；把上、下副对角的乘积写成 <M>{String.raw`a^2`}</M> 或 <M>{String.raw`b^2`}</M>
          （只有 <M>{String.raw`a=b`}</M> 时才是 <M>{String.raw`a^2`}</M>）。
        </p>
      </ExamNote>

      <Connection label="知识连接 · 从展开到 Cramer 与伴随矩阵">
        <p>
          下一节 <a href="#sec-1-5">§1.5 克拉默法则</a> 的公式{' '}
          <M>{String.raw`x_j=D_j/D`}</M>，本质上就是“按列展开 + 替换列”的组合：<M>{String.raw`D_j`}</M>{' '}
          是把系数行列式的第 <M>j</M> 列换成常数项列后的行列式；把 <M>{String.raw`D_j`}</M> 按第{' '}
          <M>j</M> 列展开得到 <M>{String.raw`\sum_i b_iA_{ij}`}</M>，把 <M>D</M> 按第 <M>j</M> 列展开得到{' '}
          <M>{String.raw`\sum_i a_{ij}A_{ij}`}</M>；再配合异乘变零，就能验证{' '}
          <M>{String.raw`x_j=D_j/D`}</M> 满足每一个方程。今天练的“把余子式之和读成替换列后的行列式”，到下一节会直接变成证明的引擎。
        </p>
        <p>
          到了第二章，代数余子式会排成一张数表——伴随矩阵 <M>{String.raw`A^{*}`}</M>，并出现在逆矩阵公式{' '}
          <M>{String.raw`A^{-1}=\dfrac{A^{*}}{|A|}`}</M>{' '}
          中；今天写的每一个 <M>{String.raw`A_{ij}`}</M> 及其符号，都会在那里再次出现。更远的第五章，三对角递推中“为什么通式是{' '}
          <M>{String.raw`a^n`}</M> 与 <M>{String.raw`b^n`}</M> 的组合”，会由特征值给出解释。现在先把展开、替换与递推这三件事做熟。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            余子式与代数余子式：<M>{String.raw`M_{ij}`}</M> 是划去第 <M>i</M> 行第 <M>j</M> 列后的{' '}
            <M>{String.raw`n-1`}</M> 阶行列式，<M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M>
            ；符号看棋盘，只由位置决定，与元素正负无关。
          </>,
          <>
            展开定理：<M>{String.raw`D=\sum_j a_{ij}A_{ij}=\sum_i a_{ij}A_{ij}`}</M>
            ；元素必须配“自己的”代数余子式；优先选 0 最多或含 1 的行/列，必要时先用倍加造 0。
          </>,
          <>
            异乘变零：<M>{String.raw`\sum_j a_{kj}A_{ij}=0`}</M>（<M>{String.raw`k\ne i`}</M>
            ）；自己的行配自己的代数余子式得 <M>D</M>，别人的行来配得 0；列同理。
          </>,
          <>
            替换行/列：<M>{String.raw`\sum_j c_jA_{ij}`}</M> 等于把第 <M>i</M> 行换成 <M>c</M>{' '}
            后的行列式；新行与另一行相同/成比例 → 0；新行就是原第 <M>i</M> 行 → <M>D</M>；是原行的{' '}
            <M>{String.raw`\lambda`}</M> 倍 → <M>{String.raw`\lambda D`}</M>。
          </>,
          <>
            三对角递推：两次展开得 <M>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`}</M>（
            <M>{String.raw`n\ge3`}</M>），起点 <M>{String.raw`D_1=a+b`}</M>、
            <M>{String.raw`D_2=a^2+ab+b^2`}</M>；<M>{String.raw`a\ne b`}</M> 时{' '}
            <M>{String.raw`D_n=(a^{n+1}-b^{n+1})/(a-b)`}</M>，<M>{String.raw`a=b`}</M> 时{' '}
            <M>{String.raw`D_n=(n+1)a^n`}</M>；标准 2/1 模型是 <M>{String.raw`a=b=1`}</M> 的特例{' '}
            <M>{String.raw`D_n=n+1`}</M>。
          </>,
          <>
            递推题书写：设元、展开、第二次展开、递推与适用范围（<M>{String.raw`n\ge3`}</M>）、两个起点、
            <M>{String.raw`a\ne b`}</M>/<M>{String.raw`a=b`}</M> 分支、归纳验证，一个都不能少。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验"
        title="五道题：展开、余子式求和与三对角"
        intro={
          <p>
            先独立作答，再提交看解析。第 2 题用替换行/列最快；第 3 题是考试风格的三对角通式；第 4 题检查代数余子式的符号；第 5 题检查“异乘”和“自己行”的区别。
          </p>
        }
        questions={questions}
      />

      <p>
        如果这五题能一次全对，说明你已经能独立处理展开、余子式求和与三对角递推；如果还有题没把握，回到对应例题，遮住解答再写一遍。下一节{' '}
        <a href="#sec-1-5">§1.5 克拉默法则</a>{' '}
        会把今天的展开定理与替换列用到线性方程组上——那里你会再次看到 <M>{String.raw`A_{ij}`}</M> 与{' '}
        <M>{String.raw`D_j`}</M> 的身影。
      </p>
    </>
  );
}
