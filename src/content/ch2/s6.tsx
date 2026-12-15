import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MethodMapFigure } from '@/components/figures/ch2-s6-method-map';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
  BigQuestion,
  Connection,
  ExamNote,
  Example,
  Figure,
  KeyTakeaway,
  Pitfall,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';

/* ------------------------------------------------------------------ */
/*  随堂检验 · §2.6                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch2-s6-q1',
    type: 'single',
    layer: 'L3',
    tag: '多项式求逆',
    prompt: (
      <>
        设 <M>A</M> 为 <M>n</M> 阶方阵，且满足 <M>{String.raw`A^2-A-2E=O`}</M>。若 <M>A</M> 可逆，则 <M>{String.raw`A^{-1}=`}</M>（　）。
      </>
    ),
    options: [
      <><M>{String.raw`\dfrac{A-E}{2}`}</M></>,
      <><M>{String.raw`\dfrac{A+E}{2}`}</M></>,
      <><M>{String.raw`A-E`}</M></>,
      <><M>{String.raw`A+E`}</M></>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          由 <M>{String.raw`A^2-A-2E=O`}</M> 移项：<M>{String.raw`A^2-A=2E`}</M>，即 <M>{String.raw`A(A-E)=2E`}</M>，所以
        </p>
        <Eq>{String.raw`A\cdot\frac{A-E}{2}=E.`}</Eq>
        <p>
          因为 <M>A</M> 与 <M>{String.raw`(A-E)/2`}</M> 都是 <M>n</M> 阶方阵，由“同阶方阵若 <M>AB=E</M> 则 <M>BA=E</M>”知它们互为逆矩阵，故{' '}
          <M>{String.raw`A^{-1}=\dfrac{A-E}{2}`}</M>。选 A。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`A^2-A-2E=O`}</M> 直接写成 <M>{String.raw`A^2-A=2`}</M>（漏掉 <M>E</M>）；矩阵等式中的常数必须写成 <M>cE</M>。也不要把符号抄反。
      </>
    ),
  },
  {
    id: 'ch2-s6-q2',
    type: 'single',
    layer: 'L4',
    tag: '伴随与秩',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，满足 <M>{String.raw`|A|=0`}</M> 但 <M>{String.raw`A^*\ne O`}</M>，则 <M>{String.raw`r(A)=`}</M>（　）。
      </>
    ),
    options: [
      <><M>0</M></>,
      <><M>1</M></>,
      <><M>2</M></>,
      <><M>3</M></>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          <M>3</M> 阶方阵的伴随矩阵元素是 2 阶代数余子式，即 <M>{String.raw`A^*`}</M> 的每个元素都是某个 2 阶子式（至多差符号）。<M>{String.raw`A^*\ne O`}</M>{' '}
          说明至少有一个 2 阶子式非零，所以 <M>{String.raw`r(A)\ge2`}</M>。
        </p>
        <p>
          又 <M>{String.raw`|A|=0`}</M>，所以 <M>A</M> 的 3 阶子式（就是 <M>{String.raw`|A|`}</M>）为 0，<M>{String.raw`r(A)<3`}</M>。因此 <M>{String.raw`r(A)=2`}</M>。选 C。
        </p>
      </>
    ),
    pitfall: (
      <>
        由 <M>{String.raw`|A|=0`}</M> 直接选 0 或 1；<M>{String.raw`|A|=0`}</M> 只说明不满秩，<M>{String.raw`A^*\ne O`}</M> 又排除了秩小于 2 的情形。
      </>
    ),
  },
  {
    id: 'ch2-s6-q3',
    type: 'boolean',
    layer: 'L3',
    tag: '秩的不等式',
    prompt: (
      <>
        设 <M>A,B</M> 为同阶方阵。若 <M>r(A)=r(B)</M>，则一定有 <M>r(A+B)=r(A)</M>。
      </>
    ),
    answer: false,
    explanation: (
      <>
        <p>
          反例：<M>{String.raw`A=\begin{pmatrix}1&0\\0&0\end{pmatrix}`}</M>，
          <M>{String.raw`B=\begin{pmatrix}0&0\\0&1\end{pmatrix}`}</M>。两者秩都为 1，但 <M>{String.raw`A+B=E`}</M> 的秩为 2。
        </p>
        <p>
          正确的结论只有“<M>{String.raw`r(A+B)`}</M> 不超过 <M>{String.raw`r(A)+r(B)`}</M>”；两个秩相同的矩阵相加，秩可能变大、变小或不变。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“秩”当成可加的量，或误用 <M>{String.raw`r(A+B)=r(A)+r(B)`}</M>；使用时只写不等式，并举反例说明不能取等。
      </>
    ),
  },
  {
    id: 'ch2-s6-q4',
    type: 'matrix',
    layer: 'L4',
    tag: '乘积求逆',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&5\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}1&1\\0&1\end{pmatrix}`}</M>，求 <M>{String.raw`(AB)^{-1}`}</M>。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [7, -3],
      [-2, 1],
    ],
    prefix: <M>{String.raw`(AB)^{-1}=`}</M>,
    explanation: (
      <>
        <p>
          先算 <M>AB</M>：
        </p>
        <Eq>{String.raw`AB=\begin{pmatrix}1&2\\2&5\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&3\\2&7\end{pmatrix}.`}</Eq>
        <p>
          其行列式 <M>{String.raw`|AB|=1\cdot7-3\cdot2=1`}</M>，所以
        </p>
        <Eq>{String.raw`(AB)^{-1}=\begin{pmatrix}7&-3\\-2&1\end{pmatrix}.`}</Eq>
        <p>
          也可用反序律：<M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}5&-2\\-2&1\end{pmatrix}=\begin{pmatrix}7&-3\\-2&1\end{pmatrix}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        写成 <M>{String.raw`A^{-1}B^{-1}`}</M> 会得到不同的结果；乘积求逆一定要反序：<M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>。算完可用 <M>{String.raw`(AB)(AB)^{-1}=E`}</M> 验证。
      </>
    ),
  },
  {
    id: 'ch2-s6-q5',
    type: 'multiNumeric',
    layer: 'L4',
    tag: '伴随行列式',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=-3`}</M>。则 <M>{String.raw`|A^*|=`}</M>，<M>{String.raw`|2A^*|=`}</M>。
      </>
    ),
    blanks: [
      { answer: 9, prefix: <M>{String.raw`|A^*|=`}</M>, placeholder: '填数值' },
      { answer: 72, prefix: <M>{String.raw`|2A^*|=`}</M>, placeholder: '填数值' },
    ],
    explanation: (
      <>
        <p>
          <M>{String.raw`|A^*|=|A|^{n-1}=(-3)^2=9`}</M>。注意 <M>{String.raw`2A^*`}</M> 是数乘矩阵，提出因子 <M>2</M> 时要按 3 阶乘方：
        </p>
        <Eq>{String.raw`|2A^*|=2^3|A^*|=8\times9=72.`}</Eq>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`|2A^*|`}</M> 算成 <M>{String.raw`2|A^*|=18`}</M>；数乘矩阵的行列式按阶数乘方，这是第一章就有的规则。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 6                                                          */
/* ------------------------------------------------------------------ */

export function Section6() {
  return (
    <>
      <BigQuestion>
        合上书，面对一道矩阵综合题，你第一眼先看什么：<strong>结构、条件，还是目标</strong>？
        为什么同样一道题，有人三步就找到入口，有人却列了一页式子还没开始算？
      </BigQuestion>

      <p className="lead">
        这一节不再引入新概念。我们把第二章的内容压缩成一张“方法地图”，再用七道综合例题示范：怎样先看结构、再选公式、最后把步骤写完整。
        如果你时间有限，优先掌握“可逆判定—伴随/逆—矩阵方程—秩与初等变换”这条主线。
      </p>

      <h3>一、内容概要</h3>

      <h4>1. 一张知识网络</h4>
      <p>
        第二章从一个数表出发，逐步把它变成可以运算的对象：
      </p>
      <ul>
        <li>
          <strong>概念（§2.1）：</strong>矩阵、阶、方阵、零矩阵、单位矩阵、对角/三角矩阵、相等。
        </li>
        <li>
          <strong>运算（§2.2）：</strong>加法、数乘、乘法、转置；乘法要求“左列 = 右行”；<M>{String.raw`AB\ne BA`}</M>；转置反序。
        </li>
        <li>
          <strong>逆与伴随（§2.3）：</strong><M>AB=BA=E</M>；<M>{String.raw`AA^*=A^*A=|A|E`}</M>；<M>{String.raw`A^{-1}=A^*/|A|`}</M>；
          <M>{String.raw`|A|\ne0\iff A`}</M> 可逆；矩阵方程左右乘要分清。
        </li>
        <li>
          <strong>分块（§2.4）：</strong>把大矩阵拆成块；块乘法的尺寸条件；分块对角/三角的幂、逆、行列式。
        </li>
        <li>
          <strong>秩与初等变换（§2.5）：</strong>秩 = 最高阶非零子式 = 阶梯形非零行数；初等行/列变换不改变秩；初等矩阵左乘行、右乘列；
          <M>{String.raw`A`}</M> 可逆 <M>{String.raw`\iff A\overset{r}{\sim}E\iff A`}</M> 是初等矩阵乘积；<M>{String.raw`[A\mid E]\to[E\mid A^{-1}]`}</M>；<M>{String.raw`|AB|=|A||B|`}</M>。
        </li>
      </ul>

      <h4>2. 必背公式与适用条件</h4>
      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>公式</th>
              <th>条件 / 说明</th>
              <th>常见用途</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M></td>
              <td>乘积有意义；顺序反</td>
              <td>转置化简、证明对称</td>
            </tr>
            <tr>
              <td><M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M></td>
              <td><M>A,B</M> 同阶可逆；顺序反</td>
              <td>乘积求逆、解矩阵方程</td>
            </tr>
            <tr>
              <td><M>{String.raw`AA^*=A^*A=|A|E`}</M></td>
              <td>任意方阵（<M>{String.raw`n\ge2`}</M>）</td>
              <td>伴随求逆、行列式推导</td>
            </tr>
            <tr>
              <td><M>{String.raw`A^{-1}=\dfrac{1}{|A|}A^*`}</M></td>
              <td><M>A</M> 可逆，即 <M>{String.raw`|A|\ne0`}</M></td>
              <td>二阶/三阶求逆</td>
            </tr>
            <tr>
              <td><M>{String.raw`|AB|=|A||B|`}</M></td>
              <td>同阶方阵；证明见定理 2.5.6</td>
              <td>乘积行列式、伴随/逆行列式</td>
            </tr>
            <tr>
              <td><M>{String.raw`|A^*|=|A|^{n-1}`}</M>，<M>{String.raw`|A^{-1}|=|A|^{-1}`}</M></td>
              <td><M>n</M> 阶（前者 <M>{String.raw`n\ge2`}</M>），<M>A</M> 可逆时后者</td>
              <td>套娃行列式</td>
            </tr>
            <tr>
              <td><M>{String.raw`|kA|=k^{n}|A|`}</M></td>
              <td><M>n</M> 阶方阵；<M>k</M> 为常数</td>
              <td>数乘矩阵的行列式</td>
            </tr>
            <tr>
              <td><M>{String.raw`A`}</M> 可逆 <M>{String.raw`\iff|A|\ne0\iff r(A)=n`}</M></td>
              <td>方阵</td>
              <td>可逆判定、参数讨论</td>
            </tr>
            <tr>
              <td><M>{String.raw`r(A^{T})=r(A)`}</M>，<M>{String.raw`r(kA)=r(A)`}</M></td>
              <td><M>{String.raw`k\ne0`}</M></td>
              <td>秩的性质</td>
            </tr>
            <tr>
              <td><M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M></td>
              <td>可乘；<M>{String.raw`r(A+B)\le r(A)+r(B)`}</M> 同理是上界</td>
              <td>秩的不等式、选择题</td>
            </tr>
            <tr>
              <td><M>{String.raw`r(PAQ)=r(A)`}</M></td>
              <td><M>P,Q</M> 可逆（左/右乘可逆矩阵不改变秩）</td>
              <td>化简、证明秩相等</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. 方法地图</h4>
      <p>
        综合题往往“看起来什么都会一点”。先问自己：题目要的是<strong>逆、行列式、参数、秩，还是幂/证明</strong>？不同的问法对应不同的入口。
      </p>

      <Figure
        label="图 2.15"
        caption={
          <>
            第二章综合题的入口与常用工具。先判断“是否可逆、维数是否匹配、是否含参数”，再选择伴随、初等变换、秩或配项。步骤分往往落在“条件”与“顺序”上。窄屏可左右滑动查看完整图。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 2.15 综合题方法决策图（窄屏可左右滑动）">
          <MethodMapFigure />
        </div>
      </Figure>

      <h4>4. 十条高频失分点</h4>
      <ul>
        <li>
          <strong>矩阵乘法不交换：</strong><M>{String.raw`AB\ne BA`}</M>；<M>{String.raw`(A+B)^2=A^2+AB+BA+B^2`}</M>，不能合并成 <M>2AB</M>。
        </li>
        <li>
          <strong>转置/求逆都反序：</strong><M>{String.raw`(AB)^T=B^TA^T`}</M>，<M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>。
        </li>
        <li>
          <strong><M>AB=O</M> 有零因子：</strong>不能推出 <M>A=O</M> 或 <M>B=O</M>，也不能随便约去 <M>A</M>。
        </li>
        <li>
          <strong>伴随矩阵要转置：</strong><M>{String.raw`(A^*)_{ij}=A_{ji}`}</M>；<M>{String.raw`A^*`}</M> 是矩阵，不是行列式。
        </li>
        <li>
          <strong>可逆先看 <M>{String.raw`|A|`}</M>：</strong>只有 <M>{String.raw`|A|\ne0`}</M> 才可写 <M>{String.raw`A^{-1}=A^*/|A|`}</M>；<M>{String.raw`|A|=0`}</M> 时 <M>{String.raw`A^*`}</M> 未必是零矩阵。
        </li>
        <li>
          <strong>数乘矩阵提因子：</strong><M>{String.raw`|kA|=k^n|A|`}</M>，<M>{String.raw`|kA^*|=k^n|A^*|`}</M>，不要漏 <M>n</M> 次方。
        </li>
        <li>
          <strong>矩阵方程顺序：</strong><M>{String.raw`AX=B\Rightarrow X=A^{-1}B`}</M>，<M>{String.raw`XA=B\Rightarrow X=BA^{-1}`}</M>；提公因子注意左/右。
        </li>
        <li>
          <strong>含参数先讨论：</strong>除以含参数式子（如 <M>a-1</M>）前先分类；令行列式非零要把每个因子都讨论到。
        </li>
        <li>
          <strong>初等变换合法：</strong>倍加必须是“另一行”；倍乘系数非零；化阶梯形时零行在底、主元右移。
        </li>
        <li>
          <strong>秩的等价条件只对方阵：</strong><M>{String.raw`|A|\ne0\iff A`}</M> 可逆 <M>{String.raw`\iff r(A)=n`}</M> 的前提是 <M>A</M> 为 <M>n</M> 阶方阵；非方阵不谈可逆与行列式。
        </li>
      </ul>

      <h3>二、典型例题分析</h3>

      <p>
        下面七道题按“幂与逆 → 伴随/行列式 → 矩阵方程 → 参数秩 → 分块/方程 → 转置与行列式 → 证明”排列。每道题都先给<strong>识别信号</strong>，再给完整步骤；
        建议先自己写 5 分钟，再看解析。
      </p>

      <Example
        label="例 2.37"
        title="矩阵幂与逆：把 A 拆成 E + N"
        tag="综合"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}.`}</Eq>
            <p>
              （1）求 <M>{String.raw`A^{20}`}</M>；（2）求 <M>{String.raw`A^{-1}`}</M>；
            </p>
            <p>
              （3）设 <M>{String.raw`\boldsymbol{\alpha}=\begin{pmatrix}1\\2\\-1\end{pmatrix}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}=\begin{pmatrix}2\\1\\2\end{pmatrix}`}</M>，<M>{String.raw`B=\boldsymbol{\alpha}\boldsymbol{\beta}^{T}`}</M>，求{' '}
              <M>{String.raw`B^{n}`}</M> 与 <M>{String.raw`B^{5}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <M>A</M> 不是对角矩阵，但它是 <M>E+N</M>，其中 <M>N</M> 只有主对角线上方两条非零斜线。算 <M>{String.raw`N^2`}</M> 会发现只剩右上角一个 1，<M>{String.raw`N^3=O`}</M>。
            于是 <M>N</M> 是幂零矩阵，<M>{String.raw`(E+N)^n`}</M> 的二项式展开只有前三项；逆矩阵则用 <M>{String.raw`E-N+N^2`}</M>（因为 <M>{String.raw`N^3=O`}</M>）。
          </>
        }
        solution={
          <>
            <p>
              记
            </p>
            <Eq>{String.raw`N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix},\qquad A=E+N.`}</Eq>
            <p>
              直接计算：
            </p>
            <Eq>{String.raw`N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix},\qquad N^3=O.`}</Eq>
            <p>
              因为 <M>E</M> 与 <M>N</M> 可交换，二项式定理适用：
            </p>
            <Eq>{String.raw`A^n=(E+N)^n=E+nN+\binom n2N^2.`}</Eq>
            <p>
              代入 <M>n=20</M>，<M>{String.raw`\binom{20}{2}=190`}</M>：
            </p>
            <Eq>{String.raw`A^{20}=\begin{pmatrix}1&20&190\\0&1&20\\0&0&1\end{pmatrix}.`}</Eq>
            <p>
              <strong>（2）</strong>由 <M>{String.raw`N^3=O`}</M>，
            </p>
            <Eq>{String.raw`(E+N)(E-N+N^2)=E+N^3=E,`}</Eq>
            <p>
              同理 <M>{String.raw`(E-N+N^2)(E+N)=E`}</M>，所以 <M>A</M> 可逆，且
            </p>
            <Eq>{String.raw`A^{-1}=E-N+N^2=\begin{pmatrix}1&-1&1\\0&1&-1\\0&0&1\end{pmatrix}.`}</Eq>
            <p>
              <strong>（3）</strong>先算内积 <M>{String.raw`\boldsymbol{\beta}^{T}\boldsymbol{\alpha}=2\cdot1+1\cdot2+2\cdot(-1)=2`}</M>，是数。于是
            </p>
            <Eq>{String.raw`B^2=(\boldsymbol{\alpha}\boldsymbol{\beta}^{T})(\boldsymbol{\alpha}\boldsymbol{\beta}^{T})=\boldsymbol{\alpha}(\boldsymbol{\beta}^{T}\boldsymbol{\alpha})\boldsymbol{\beta}^{T}=2B,`}</Eq>
            <p>
              归纳得 <M>{String.raw`B^{n}=2^{n-1}B`}</M>（<M>n\ge1</M>）。而
            </p>
            <Eq>{String.raw`B=\begin{pmatrix}1\\2\\-1\end{pmatrix}\begin{pmatrix}2&1&2\end{pmatrix}=\begin{pmatrix}2&1&2\\4&2&4\\-2&-1&-2\end{pmatrix},`}</Eq>
            <Eq>{String.raw`B^5=2^4B=16B=\begin{pmatrix}32&16&32\\64&32&64\\-32&-16&-32\end{pmatrix}.`}</Eq>
            <p>
              <strong>检验：</strong><M>{String.raw`AA^{-1}=E`}</M> 可直接乘回；<M>{String.raw`A^{20}`}</M> 中 <M>{String.raw`n=1`}</M> 时退化为 <M>A</M>，<M>{String.raw`n=2`}</M> 时 <M>{String.raw`A^2`}</M> 的右上角为 1，与公式 <M>{String.raw`\binom22=1`}</M> 一致。
              <M>{String.raw`B^5`}</M> 也可由 <M>{String.raw`B^2=2B`}</M> 逐步验证。
            </p>
          </>
        }
        keyPoint={
          <>
            形如“对角线上全相同、上方有斜线”的矩阵，优先拆成 <M>cE+N</M>；若 <M>N</M> 幂零（<M>{String.raw`N^k=O`}</M>），用二项式展开，逆矩阵用有限项 <M>{String.raw`E-N+N^2-\cdots`}</M>。
          </>
        }
        pitfall={
          <>
            直接把 <M>{String.raw`A^n`}</M> 当成“每个元素取 n 次方”；或二项式展开时漏掉 <M>{String.raw`\binom n2`}</M> 而写成 <M>{String.raw`nN^2`}</M>。注意二项式定理要求 <M>E</M> 与 <M>N</M> 可交换，这里满足（<M>E</M> 与任何矩阵可交换）。
          </>
        }
        method={
          <>
            矩阵幂三招：<strong>秩一矩阵用 <M>{String.raw`A^n=(\beta^T\alpha)^{n-1}A`}</M>；<M>E+N</M>（幂零）用二项式；分块对角用逐块取幂</strong>。
          </>
        }
      />

      <Example
        label="例 2.38"
        title="由 A* = 5A⁻¹ 反推行列式"
        tag="提高"
        problem={
          <>
            <p>
              设 <M>A</M> 为 3 阶可逆矩阵，且满足
            </p>
            <Eq>{String.raw`A^*=5A^{-1}.`}</Eq>
            <p>
              （1）求 <M>{String.raw`|A|`}</M>；（2）求 <M>{String.raw`|A^*|`}</M>；（3）求 <M>{String.raw`|2A^*|`}</M>。
            </p>
          </>
        }
        idea={
          <>
            条件同时出现 <M>{String.raw`A^*`}</M> 与 <M>{String.raw`A^{-1}`}</M>，第一反应是两边左乘 <M>A</M>，用 <M>{String.raw`AA^*=|A|E`}</M> 与{' '}
            <M>{String.raw`AA^{-1}=E`}</M> 把矩阵方程变成数的方程。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>在 <M>{String.raw`A^*=5A^{-1}`}</M> 两边左乘 <M>A</M>：
            </p>
            <Eq>{String.raw`AA^*=5AA^{-1}=5E.`}</Eq>
            <p>
              另一方面 <M>{String.raw`AA^*=|A|E`}</M>，所以 <M>{String.raw`|A|E=5E`}</M>，即 <M>{String.raw`|A|=5`}</M>。
            </p>
            <p>
              <strong>（2）</strong>由 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>（<M>n=3</M>），
            </p>
            <Eq>{String.raw`|A^*|=|A|^2=5^2=25.`}</Eq>
            <p>
              <strong>（3）</strong>数乘矩阵按 3 阶提因子：
            </p>
            <Eq>{String.raw`|2A^*|=2^3|A^*|=8\times25=200.`}</Eq>
          </>
        }
        keyPoint={
          <>
            看到 <M>{String.raw`A^*`}</M> 与 <M>{String.raw`A^{-1}`}</M> 同时在条件里，立刻想 <M>{String.raw`AA^*=|A|E`}</M> 与 <M>{String.raw`AA^{-1}=E`}</M>，左边都乘 <M>A</M>，就能把矩阵条件变成数。
          </>
        }
        pitfall={
          <>
            由 <M>{String.raw`AA^*=5E`}</M> 直接写 <M>{String.raw`|A|=5`}</M> 而不说明 <M>{String.raw`AA^*=|A|E`}</M>；另外（3）中提出 2 时漏掉 <M>{String.raw`2^3`}</M>。
          </>
        }
        method={
          <>
            抽象伴随题：“左乘 <M>A</M>”是万能第一步；之后分别用 <M>{String.raw`AA^*=|A|E`}</M>、<M>{String.raw`A^{-1}=A^*/|A|`}</M>、<M>{String.raw`AA^{-1}=E`}</M> 做替换。
          </>
        }
      />

      <Example
        label="例 2.39"
        title="AB = 3A + 2B：配项后求 B 与逆"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`A=\begin{pmatrix}3&1\\2&3\end{pmatrix}`}</M>，<M>B</M> 为二阶方阵，满足
            </p>
            <Eq>{String.raw`AB=3A+2B.`}</Eq>
            <p>
              （1）求 <M>B</M>；（2）求 <M>{String.raw`(B-3E)^{-1}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            把含 <M>B</M> 的项移到一边：<M>{String.raw`AB-2B=3A`}</M>。因为 <M>B</M> 都在右边，提<strong>右</strong>公因子：
            <M>{String.raw`(A-2E)B=3A`}</M>。若两边加 <M>6E</M>，还可配成 <M>{String.raw`(A-2E)(B-3E)=6E`}</M>，第（2）问几乎直接读出。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>由 <M>{String.raw`AB-2B=3A`}</M> 得 <M>{String.raw`(A-2E)B=3A`}</M>。计算
            </p>
            <Eq>{String.raw`A-2E=\begin{pmatrix}1&1\\2&1\end{pmatrix},\qquad |A-2E|=1-2=-1\ne0,`}</Eq>
            <Eq>{String.raw`(A-2E)^{-1}=\frac{1}{-1}\begin{pmatrix}1&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}.`}</Eq>
            <p>
              所以
            </p>
            <Eq>{String.raw`B=3(A-2E)^{-1}A=3\begin{pmatrix}-1&1\\2&-1\end{pmatrix}\begin{pmatrix}3&1\\2&3\end{pmatrix}=3\begin{pmatrix}-1&2\\4&-1\end{pmatrix}=\begin{pmatrix}-3&6\\12&-3\end{pmatrix}.`}</Eq>
            <p>
              <strong>（2）</strong>由 <M>{String.raw`(A-2E)B=3A`}</M> 直接配项：两边同时加上 <M>6E</M>，再提公因子。
            </p>
            <Eq>{String.raw`AB-3A-2B+6E=6E\quad\Longrightarrow\quad (A-2E)(B-3E)=6E.`}</Eq>
            <p>
              因为 <M>A-2E</M> 可逆，所以
            </p>
            <Eq>{String.raw`(B-3E)^{-1}=\frac{1}{6}(A-2E)=\frac16\begin{pmatrix}1&1\\2&1\end{pmatrix}=\begin{pmatrix}\frac16&\frac16\\\frac13&\frac16\end{pmatrix}.`}</Eq>
            <p>
              <strong>检验：</strong>
            </p>
            <Eq>{String.raw`AB=\begin{pmatrix}3&1\\2&3\end{pmatrix}\begin{pmatrix}-3&6\\12&-3\end{pmatrix}=\begin{pmatrix}3&15\\30&3\end{pmatrix},\qquad 3A+2B=\begin{pmatrix}9&3\\6&9\end{pmatrix}+\begin{pmatrix}-6&12\\24&-6\end{pmatrix}=\begin{pmatrix}3&15\\30&3\end{pmatrix},`}</Eq>
            <p>
              两者相等。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`(A-2E)(B-3E)=6E`}</M> 的展开是 <M>AB-3A-2B+6E</M>；配项时把 <M>A-2E</M> 中的“2”与 <M>B-3E</M> 中的“3”分别对应 <M>B</M> 的系数 2 与 <M>A</M> 的系数 3。注意顺序，<M>AB</M> 中 <M>A</M> 在左。
          </>
        }
        pitfall={
          <>
            （1）中把 <M>{String.raw`B=3(A-2E)^{-1}A`}</M> 写成 <M>{String.raw`3A(A-2E)^{-1}`}</M>（顺序反了）；（2）中把 <M>{String.raw`(B-3E)^{-1}`}</M> 写成 <M>{String.raw`6(A-2E)^{-1}`}</M> 而不是 <M>{String.raw`\frac16(A-2E)`}</M>（倒数关系弄反）。
          </>
        }
        method={
          <>
            含 <M>{String.raw`AB=\alpha A+\beta B`}</M> 的方程：<strong>配项 <M>{String.raw`(A-\beta E)(B-\alpha E)=\alpha\beta E`}</M></strong>；求哪个矩阵的逆，就看它在哪个因子里，逆等于“另一个因子除以 <M>{String.raw`\alpha\beta`}</M>”。
          </>
        }
      />

      <Example
        label="例 2.40"
        title="含参数的秩：一阶因子决定分界点"
        tag="提高"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&2&a\\2&4&6\\1&1&1\end{pmatrix}.`}</Eq>
            <p>
              讨论 <M>a</M> 为何值时 <M>{String.raw`r(A)=2`}</M>、<M>{String.raw`r(A)=3`}</M>。
            </p>
          </>
        }
        idea={
          <>
            前两行 <M>(1,2,a)</M> 与 <M>(2,4,6)</M>：当 <M>a=3</M> 时第 2 行是第 1 行的 2 倍；<M>{String.raw`a\ne3`}</M> 时两行不成比例。第 3 行 <M>(1,1,1)</M> 不是它们的倍数。
            因此只需看 <M>a=3</M> 与 <M>{String.raw`a\ne3`}</M> 两类；也可算 <M>{String.raw`|A|=6-2a=2(3-a)`}</M> 佐证。
          </>
        }
        solution={
          <>
            <p>
              <strong>先算行列式：</strong>按第 1 行展开或直接算：
            </p>
            <Eq>{String.raw`|A|=1\cdot(4\cdot1-6\cdot1)-2\cdot(2\cdot1-6\cdot1)+a\cdot(2\cdot1-4\cdot1)=6-2a=2(3-a).`}</Eq>
            <p>
              <strong>（1）当 <M>{String.raw`a\ne3`}</M>：</strong><M>{String.raw`|A|\ne0`}</M>，所以 <M>A</M> 可逆，<M>{String.raw`r(A)=3`}</M>。
            </p>
            <p>
              <strong>（2）当 <M>a=3</M>：</strong><M>A</M> 的前两行分别是 <M>(1,2,3)</M> 与 <M>2(1,2,3)</M>，第 3 行是 <M>(1,1,1)</M>。作{' '}
              <M>{String.raw`r_2-2r_1`}</M>，第 2 行变为零行；第 1、3 行不成比例，所以秩为 2。具体地，
            </p>
            <Eq>{String.raw`\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix}\xrightarrow{r_2-2r_1}\begin{pmatrix}1&2&3\\0&0&0\\1&1&1\end{pmatrix}\xrightarrow{r_1\leftrightarrow r_3}\begin{pmatrix}1&1&1\\0&0&0\\1&2&3\end{pmatrix}\xrightarrow{r_3-r_1}\begin{pmatrix}1&1&1\\0&0&0\\0&1&2\end{pmatrix}\xrightarrow{r_2\leftrightarrow r_3}\begin{pmatrix}1&1&1\\0&1&2\\0&0&0\end{pmatrix},`}</Eq>
            <p>
              最后得到行阶梯形，有 2 个非零行，所以 <M>{String.raw`r(A)=2`}</M>。也可指出 2 阶子式{' '}
              <M>{String.raw`\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\ne0`}</M>，而 <M>{String.raw`|A|=0`}</M>，故秩为 2。
            </p>
            <p>
              <strong>结论：</strong><M>a=3</M> 时 <M>{String.raw`r(A)=2`}</M>；<M>{String.raw`a\ne3`}</M> 时 <M>{String.raw`r(A)=3`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数秩题，先找“哪一行/列可能成比例或成和”；分界点常由某个行列式因子（这里是 <M>a-3</M>）给出。算出行列式后，<M>{String.raw`|A|\ne0`}</M> 直接给满秩，<M>{String.raw`|A|=0`}</M> 再单独降秩分析。
          </>
        }
        pitfall={
          <>
            只看到 <M>a=3</M> 时前两行成比例就结束，忘记说明 <M>{String.raw`a\ne3`}</M> 时秩为 3；或把 <M>{String.raw`|A|=2(3-a)`}</M> 的符号算错。含参数必须给出完整分类。
          </>
        }
        method={
          <>
            参数秩：<strong>先算行列式定“满秩区间” → 对每个行列式零点单独化阶梯形 → 用非零子式确认秩</strong>。
          </>
        }
      />

      <Example
        label="例 2.41"
        title="分块三角求逆，再解矩阵方程 AX = B"
        tag="综合"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&2&0\\2&5&0\\1&0&1\end{pmatrix},\qquad B=\begin{pmatrix}1&0\\2&1\\0&1\end{pmatrix}.`}</Eq>
            <p>
              （1）求 <M>{String.raw`A^{-1}`}</M>；（2）解矩阵方程 <M>{String.raw`AX=B`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <M>A</M> 是“左下角有 [1,0]，右下角为 1”的分块下三角矩阵：按 2+1 分块，<M>{String.raw`A=\begin{pmatrix}P&O\\S&R\end{pmatrix}`}</M>，其中{' '}
            <M>{String.raw`P=\begin{pmatrix}1&2\\2&5\end{pmatrix}`}</M>、<M>S=(1,0)</M>、<M>R=(1)</M>。用分块三角求逆公式；再左乘 <M>{String.raw`A^{-1}`}</M> 解方程。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong><M>{String.raw`|P|=1\cdot5-2\cdot2=1`}</M>，所以 <M>{String.raw`P^{-1}=\begin{pmatrix}5&-2\\-2&1\end{pmatrix}`}</M>；<M>R=1</M>，<M>{String.raw`R^{-1}=1`}</M>。于是
            </p>
            <Eq>{String.raw`A^{-1}=\begin{pmatrix}P^{-1}&O\\-R^{-1}SP^{-1}&R^{-1}\end{pmatrix}=\begin{pmatrix}5&-2&0\\-2&1&0\\-5&2&1\end{pmatrix}.`}</Eq>
            <p>
              其中 <M>{String.raw`SP^{-1}=(1,0)\begin{pmatrix}5&-2\\-2&1\end{pmatrix}=(5,-2)`}</M>，取负得 <M>(-5,2)</M>。
              也可用 <M>{String.raw`[A\mid E]`}</M> 行变换得到同样结果。
            </p>
            <p>
              <strong>（2）</strong>因为 <M>{String.raw`|A|=|P|\cdot|R|=1\ne0`}</M>，<M>A</M> 可逆。两边左乘 <M>{String.raw`A^{-1}`}</M>：
            </p>
            <Eq>{String.raw`X=A^{-1}B=\begin{pmatrix}5&-2&0\\-2&1&0\\-5&2&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\\0&1\end{pmatrix}=\begin{pmatrix}1&-2\\0&1\\-1&3\end{pmatrix}.`}</Eq>
            <p>
              <strong>检验：</strong>
            </p>
            <Eq>{String.raw`AX=\begin{pmatrix}1&2&0\\2&5&0\\1&0&1\end{pmatrix}\begin{pmatrix}1&-2\\0&1\\-1&3\end{pmatrix}=\begin{pmatrix}1&0\\2&1\\0&1\end{pmatrix}=B.`}</Eq>
          </>
        }
        keyPoint={
          <>
            分块下三角 <M>{String.raw`A=\begin{pmatrix}P&O\\S&R\end{pmatrix}`}</M> 可逆时，<M>{String.raw`A^{-1}=\begin{pmatrix}P^{-1}&O\\-R^{-1}SP^{-1}&R^{-1}\end{pmatrix}`}</M>；解 <M>AX=B</M> 时左乘 <M>{String.raw`A^{-1}`}</M>，结果是 <M>{String.raw`A^{-1}B`}</M>。
          </>
        }
        pitfall={
          <>
            把分块下三角的逆写成上三角公式（右上角放 <M>{String.raw`-P^{-1}QS^{-1}`}</M>）；或解方程时右乘 <M>{String.raw`A^{-1}`}</M>。注意 <M>A</M> 的可逆性由 <M>{String.raw`|P||R|\ne0`}</M> 保证。
          </>
        }
        method={
          <>
            先看矩阵的零块结构：能分块就分块；分块求逆后，解方程只是“乘逆矩阵”，但仍要检查左右与维数。
          </>
        }
      />

      <Example
        label="例 2.42"
        title="AᵀA = 16E 与 |A| = −64：求 |A*| 与 |A + 4E|"
        tag="综合"
        problem={
          <>
            <p>
              设 <M>A</M> 为 3 阶方阵，满足 <M>{String.raw`A^{T}A=16E`}</M>，且 <M>{String.raw`|A|=-64`}</M>。
            </p>
            <p>
              （1）求 <M>{String.raw`|A^*|`}</M>；（2）求 <M>{String.raw`|A+4E|`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <p>
              （1）直接用 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>。（2）要出现 <M>{String.raw`A+4E`}</M>，把 <M>{String.raw`A^{T}`}</M> 乘进去：
            </p>
            <Eq>{String.raw`A^{T}(A+4E)=A^{T}A+4A^{T}=16E+4A^{T}=4(4E+A^{T})=4(A+4E)^{T}.`}</Eq>
            <p>
              再取行列式，得到关于 <M>{String.raw`|A+4E|`}</M> 的方程。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong><M>{String.raw`|A^*|=|A|^{3-1}=(-64)^2=4096`}</M>。
            </p>
            <p>
              <strong>（2）</strong>由 <M>{String.raw`A^{T}A=16E`}</M>，取行列式：<M>{String.raw`|A|^{2}=|16E|=16^3=4096`}</M>，与 <M>{String.raw`|A|=-64`}</M> 一致。计算：
            </p>
            <Eq>{String.raw`A^{T}(A+4E)=A^{T}A+4A^{T}=16E+4A^{T}=4(4E+A^{T})=4(A+4E)^{T}.`}</Eq>
            <p>
              两边取行列式，并用 <M>{String.raw`|A^{T}|=|A|=-64`}</M> 与 <M>{String.raw`|4M|=4^3|M|`}</M>：
            </p>
            <Eq>{String.raw`|A^{T}|\,|A+4E|=|4(A+4E)^{T}|=4^3|A+4E|.`}</Eq>
            <p>即</p>
            <Eq>{String.raw`-64|A+4E|=64|A+4E|\quad\Longrightarrow\quad 128|A+4E|=0\quad\Longrightarrow\quad |A+4E|=0.`}</Eq>
            <p>
              一个具体例子是 <M>{String.raw`A=-4E`}</M>：它满足 <M>{String.raw`A^{T}A=16E`}</M> 且 <M>{String.raw`|A|=(-4)^3=-64`}</M>，而 <M>{String.raw`A+4E=O`}</M>，行列式为 0。
            </p>
          </>
        }
        keyPoint={
          <>
            “<M>{String.raw`A^{T}A=cE`}</M> + 求 <M>{String.raw`|A+kE|`}</M>”的固定套路：左乘 <M>{String.raw`A^{T}`}</M> 凑出 <M>{String.raw`cE+kA^{T}=k(kE+A^{T})`}</M>，再取行列式，利用 <M>{String.raw`|A|=-k^n`}</M> 得 <M>|A+kE|=0</M>。
          </>
        }
        pitfall={
          <>
            提出因子 4 时忘记 <M>{String.raw`4^3`}</M>，或把 <M>{String.raw`|A^{T}|`}</M> 当成别的数；注意条件给的是 <M>{String.raw`|A|=-64`}</M>，所以 <M>{String.raw`|A^{T}|=-64`}</M>，<M>{String.raw`|A+4E|`}</M> 出现在等式两边且系数相反，才得到 0。
          </>
        }
        method={
          <>
            抽象矩阵行列式：<strong>凑乘积 → 取行列式 → 用 <M>{String.raw`|AB|=|A||B|`}</M>、<M>{String.raw`|A^{T}|=|A|`}</M>、<M>{String.raw`|kA|=k^n|A|`}</M> → 解关于目标行列式的方程</strong>。
          </>
        }
      />

      <Example
        label="例 2.43"
        title="由 AB = A + B 证明 A − E 与 B − E 可逆"
        tag="证明"
        problem={
          <>
            <p>
              设 <M>A,B</M> 为 <M>n</M> 阶方阵，且满足
            </p>
            <Eq>{String.raw`AB=A+B.`}</Eq>
            <p>
              （1）证明 <M>A-E</M> 与 <M>B-E</M> 都可逆，并求 <M>{String.raw`(A-E)^{-1}`}</M> 与 <M>{String.raw`(B-E)^{-1}`}</M>；
            </p>
            <p>（2）证明 <M>{String.raw`AB=BA`}</M>。</p>
          </>
        }
        idea={
          <>
            把 <M>A-E</M> 与 <M>B-E</M> 乘开：<M>{String.raw`(A-E)(B-E)=AB-A-B+E`}</M>。由 <M>AB=A+B</M>，这正是 <M>E</M>。于是{' '}
            <M>(A-E)(B-E)=E</M>；对同阶方阵，一边的逆等于 <M>E</M> 就能推出两边互为逆（定理 2.3.7）。
          </>
        }
        solution={
          <>
            <p>
              由 <M>AB=A+B</M> 得 <M>AB-A-B=O</M>，两边加 <M>E</M>：
            </p>
            <Eq>{String.raw`AB-A-B+E=E.`}</Eq>
            <p>
              左边因式分解：
            </p>
            <Eq>{String.raw`(A-E)(B-E)=A(B-E)-E(B-E)=AB-AE-EB+E^2=AB-A-B+E=E.`}</Eq>
            <p>
              因为 <M>A-E</M>、<M>B-E</M> 都是 <M>n</M> 阶方阵，且 <M>(A-E)(B-E)=E</M>，由“同阶方阵若 <M>XY=E</M>，则 <M>YX=E</M>”可得
              <M>{String.raw`(B-E)(A-E)=E`}</M>。所以 <M>A-E</M> 与 <M>B-E</M> 都可逆，且
            </p>
            <Eq>{String.raw`(A-E)^{-1}=B-E,\qquad (B-E)^{-1}=A-E.`}</Eq>
            <p>
              <strong>（2）</strong>由（1）知 <M>A-E</M> 与 <M>B-E</M> 互为逆矩阵，所以 <M>{String.raw`(B-E)(A-E)=E`}</M>。展开：
            </p>
            <Eq>{String.raw`(B-E)(A-E)=BA-B-A+E=E\quad\Longrightarrow\quad BA=A+B.`}</Eq>
            <p>
              结合已知 <M>{String.raw`AB=A+B`}</M>，得 <M>{String.raw`AB=BA`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            见到 <M>AB=A+B</M>、<M>AB=A-B</M>、<M>AB=A+B+E</M> 这类“乘积 = 和”的等式，就把常数项配成 <M>E</M> 并因式分解；<strong>同阶方阵</strong>的条件下，一边乘积为 <M>E</M> 就足够说明互逆。并且由互逆可反推出 <M>AB=BA</M>。
          </>
        }
        pitfall={
          <>
            由 <M>(A-E)(B-E)=E</M> 只说“<M>B-E</M> 是 <M>A-E</M> 的右逆”，忘记说明同阶方阵可推出左逆；也不要直接写 <M>BA=A+B</M> 而不给理由——它需要由 <M>(B-E)(A-E)=E</M> 展开得到，不能凭空交换顺序。
          </>
        }
        method={
          <>
            证明“某矩阵可逆”：<strong>把它与另一个矩阵乘出 <M>E</M></strong>；若是抽象矩阵，先配项因式分解，再交换角色（同阶方阵一边成立即可）。
          </>
        }
      />

      <ExamNote title="综合题怎样写步骤才拿分">
        <p>
          <strong>先写“因为/所以”：</strong>例如“因为 <M>{String.raw`|A|=2\ne0`}</M>，所以 <M>A</M> 可逆”，不要直接写 <M>{String.raw`A^{-1}=...`}</M> 而不交代可逆性。
        </p>
        <p>
          <strong>矩阵方程先变形，再乘逆：</strong>写出移项、提公因子的每一步；左乘还是右乘要写清楚，例如“两边左乘 <M>{String.raw`A^{-1}`}</M>”。
        </p>
        <p>
          <strong>抽象题先“左乘 A”：</strong>条件含 <M>{String.raw`A^*`}</M>、<M>{String.raw`A^{-1}`}</M>、<M>{String.raw`A^{T}A`}</M> 时，先想能不能两边乘 <M>A</M> 或 <M>{String.raw`A^{T}`}</M>，把矩阵条件变成行列式条件。
        </p>
        <p>
          <strong>参数讨论写全：</strong>用“① 当 a=… 时；② 当 a≠… 时”分点，最后写“综上”。只写一种情况会丢一半分。
        </p>
        <p>
          <strong>结论要落地：</strong>算出矩阵后加一句“经验证 <M>AX=B</M>”或“乘回得 <M>E</M>”；证明题最后写“所以 …… 可逆，且 ……”。
        </p>
      </ExamNote>

      <ExamNote title="抽象题与证明题：先左乘，再配项">
        <p>
          <strong>看到 <M>{String.raw`A^*`}</M>、<M>{String.raw`A^{-1}`}</M>、<M>{String.raw`A^{T}A`}</M>：</strong>先想“两边同时乘 <M>A</M> 或 <M>{String.raw`A^{T}`}</M> 会发生什么”，把矩阵条件变成行列式或单位矩阵条件。
        </p>
        <p>
          <strong>看到 <M>AB=A+B</M> 或 <M>A^2-3A+2E=O</M>：</strong>把常数项移到右边，凑成“一个矩阵 × 另一个矩阵 = 数乘 <M>E</M>”；同阶方阵下，一边乘积为 <M>E</M> 就足够说明互逆。
        </p>
        <p>
          <strong>看到“判断是否一定可逆”：</strong>先找反例（尤其 <M>O</M>、<M>E</M>、幂等/投影型矩阵），再决定能不能证明；证明时写出依据（定义、行列式、秩或初等矩阵）。
        </p>
      </ExamNote>

      <Pitfall title="考前 60 秒检查清单">
        <ul>
          <li>
            <strong>顺序：</strong>乘积的逆与转置是否反序？矩阵方程左乘/右乘是否对应 <M>X</M> 的位置？
          </li>
          <li>
            <strong>阶数：</strong><M>{String.raw`|kA|`}</M>、<M>{String.raw`|2A^*|`}</M>、<M>{String.raw`|A^*|`}</M> 的指数是否用对了 <M>n</M> 与 <M>n-1</M>？
          </li>
          <li>
            <strong>条件：</strong>可逆是否先验证 <M>{String.raw`|A|\ne0`}</M>？<M>AB=E</M> 是否同阶方阵？<M>{String.raw`r(A)=n`}</M> 是否方阵？
          </li>
          <li>
            <strong>符号：</strong><M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M>；伴随矩阵下标是否转置；配项展开后常数项是否为 <M>E</M>。
          </li>
          <li>
            <strong>检验：</strong>求出逆矩阵后是否乘回 <M>E</M>？求出 <M>X</M> 后是否代回原方程？求秩是否数了阶梯形的非零行？
          </li>
        </ul>
      </Pitfall>

      <h3>三、本章自测与下一步</h3>

      <p>
        第一遍读到这里，不要求所有综合题都能独立拿下。先做下面的 5 道综合演练检查“识别信号”，再进入五层训练系统查漏补缺；
        最后用带计时的第二节综合测试（100 分）模拟一次闭卷。
      </p>

      <div className="chapter-end-actions">
        <Link to="/chapter/2/practice" className="btn btn--primary btn--large">
          进入第二章五层训练
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link to="/chapter/2/exam" className="btn btn--outline btn--large">
          第二章综合测试 · 100 分
        </Link>
      </div>

      <Connection label="把第二章放回整本书">
        <p>
          第三章会把 <M>{String.raw`r(A)`}</M> 解释成“行秩 = 列秩”，并把“可逆”说成“列向量组线性无关”；第四章会用 <M>{String.raw`[A\mid \boldsymbol{b}]`}</M> 与秩判定方程组解的情况；
          第五章会计算 <M>{String.raw`|\lambda E-A|`}</M>，再次遇到“行列式为零 ⇔ 不可逆 ⇔ 有非零解”。你在第二章练熟的乘法、逆、伴随、秩与初等变换，会成为后面三章共同的工具。
        </p>
      </Connection>

      <KeyTakeaway
        title="第二章带走这五句"
        points={[
          <>
            矩阵是一张“变换的说明书”：行列式告诉人“伸缩了多少”，矩阵乘法告诉人“先做哪个、再做哪个”。
          </>,
          <>
            乘法是“行乘列再相加”，前提是左列 = 右行；一般 <M>{String.raw`AB\ne BA`}</M>，并且有零因子、没有消去律。
          </>,
          <>
            逆矩阵是“反向操作”：<M>AB=BA=E</M>；方阵 <M>A</M> 可逆 <M>{String.raw`\iff|A|\ne0\iff r(A)=n`}</M>，且 <M>{String.raw`A^{-1}=A^*/|A|`}</M>。
          </>,
          <>
            伴随矩阵是代数余子式矩阵的转置；<M>{String.raw`AA^*=A^*A=|A|E`}</M>，<M>{String.raw`|A^*|=|A|^{n-1}`}</M>；转置与求逆都<strong>反序</strong>。
          </>,
          <>
            矩阵方程先移项、提公因子，再按 <M>X</M> 的位置左/右乘逆矩阵；含参数先讨论可逆条件。
          </>,
          <>
            秩是最高阶非零子式的阶数，也是阶梯形的非零行数；初等变换不改变秩；<M>{String.raw`[A\mid E]\to[E\mid A^{-1}]`}</M>，<M>{String.raw`|AB|=|A||B|`}</M>。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §2.6"
        title="综合演练：五道题检查“识别信号”"
        intro="这些题贴近期中风格，但数字与结构均为原创；做完后回到对应例题复盘。"
        questions={questions}
      />
    </>
  );
}
