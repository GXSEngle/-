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
    id: 'ch2-practice-l1-1',
    type: 'single',
    layer: 'L1',
    tag: '概念辨识',
    prompt: (
      <>
        下列关于矩阵的说法中，正确的是（　）。
      </>
    ),
    options: [
      <>两个矩阵相等，当且仅当它们同型且对应元素相等。</>,
      <>零矩阵一定是方阵。</>,
      <>
        若 <M>{String.raw`|A|=|B|`}</M>，则 <M>A=B</M>。
      </>,
      <>
        <M>n</M> 阶矩阵共有 <M>n</M> 个元素。
      </>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          A 对：矩阵相等要求行数、列数都相同，并且每个对应位置的元素相等。
        </p>
        <p>
          B 错：零矩阵可以是任意 <M>{String.raw`m\times n`}</M> 的；C 错：行列式相等只是“算出的数”相等，不推出矩阵相等；D 错：<M>n</M> 阶矩阵有{' '}
          <M>{String.raw`n^2`}</M> 个元素。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“同型”“相等”“行列式相等”混为一谈；判断矩阵相等时，形状与每个元素都要对。
      </>
    ),
  },
  {
    id: 'ch2-practice-l1-2',
    type: 'single',
    layer: 'L1',
    tag: '运算性质',
    prompt: (
      <>
        设 <M>A,B</M> 为同阶方阵，则下列等式一定成立的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>
      </>,
      <>
        <M>{String.raw`(A+B)^{2}=A^{2}+2AB+B^{2}`}</M>
      </>,
      <>
        <M>{String.raw`AB=BA`}</M>
      </>,
      <>
        <M>{String.raw`AB=O\Rightarrow A=O\text{ 或 }B=O`}</M>
      </>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          A 是转置的反序律，恒成立。
        </p>
        <p>
          B 需要 <M>AB=BA</M> 才成立；C 一般不对；D 错，矩阵有零因子，例如{' '}
          <M>{String.raw`\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix}=O`}</M>，但两个因子都非零。
        </p>
      </>
    ),
    pitfall: (
      <>
        把数的乘法公式直接搬到矩阵上；矩阵乘法不交换、有零因子，<M>{String.raw`(A+B)^2`}</M> 与 <M>{String.raw`AB=O`}</M> 的结论都要重新检查。
      </>
    ),
  },
  {
    id: 'ch2-practice-l1-3',
    type: 'multiple',
    layer: 'L1',
    tag: '综合辨析',
    prompt: (
      <>
        下列说法中正确的有（　）。
      </>
    ),
    options: [
      <>单位矩阵既是上三角矩阵，也是下三角矩阵与对角矩阵。</>,
      <>
        同阶方阵 <M>A,B</M> 若满足 <M>{String.raw`AB=E`}</M>，则 <M>{String.raw`BA=E`}</M>。
      </>,
      <>初等行变换不改变矩阵的秩。</>,
      <>
        若 <M>{String.raw`|A|=0`}</M>，则 <M>{String.raw`A^*=O`}</M>。
      </>,
      <>
        <M>{String.raw`r(A+B)\le r(A)+r(B)`}</M>。
      </>,
    ],
    correct: [0, 1, 2, 4],
    explanation: (
      <>
        <p>
          A、B、C、E 都正确：单位矩阵同时具有三种结构；同阶方阵一边乘积为 <M>E</M> 可推出另一边；初等行变换保持秩；
          <M>{String.raw`r(A+B)\le r(A)+r(B)`}</M> 来自“和的行/列不会超过两者独立信息之和”。
        </p>
        <p>
          D 错：<M>{String.raw`|A|=0`}</M> 只说明不可逆。反例 <M>{String.raw`A=\operatorname{diag}(1,1,0)`}</M>，{' '}
          <M>{String.raw`A^*=\operatorname{diag}(0,0,1)\ne O`}</M>，且 <M>{String.raw`AA^*=O=|A|E`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`|A|=0`}</M> 与“所有余子式为 0”混淆；注意伴随矩阵可能非零，但不可逆。
      </>
    ),
  },
  {
    id: 'ch2-practice-l1-4',
    type: 'boolean',
    layer: 'L1',
    tag: '秩与可逆',
    prompt: (
      <>
        设 <M>A</M> 为 <M>n</M> 阶方阵。若 <M>{String.raw`r(A)=n`}</M>，则 <M>A</M> 可逆。
      </>
    ),
    answer: true,
    explanation: (
      <>
        <p>
          <M>n</M> 阶方阵的 <M>n</M> 阶子式只有一个，就是 <M>{String.raw`|A|`}</M>。若 <M>{String.raw`r(A)=n`}</M>，说明存在非零的 <M>n</M> 阶子式，
          即 <M>{String.raw`|A|\ne0`}</M>，所以 <M>A</M> 可逆。
        </p>
        <p>
          反过来也成立：若 <M>A</M> 可逆，则 <M>{String.raw`|A|\ne0`}</M>，其 <M>n</M> 阶子式非零，故 <M>{String.raw`r(A)=n`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        忘记前提“<M>A</M> 为 <M>n</M> 阶方阵”；对非方阵，“<M>{String.raw`r(A)=n`}</M>”与可逆性没有这种对应关系（非方阵本身不谈可逆）。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L2 */

const L2_QUESTIONS: Question[] = [
  {
    id: 'ch2-practice-l2-1',
    type: 'matrix',
    layer: 'L2',
    tag: '矩阵乘法',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&1\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>，求 <M>AB</M>。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [5, 8],
      [4, 6],
    ],
    prefix: <M>{String.raw`AB=`}</M>,
    explanation: (
      <>
        <p>
          <M>{String.raw`(AB)_{11}=2\cdot1+1\cdot3=5`}</M>，<M>{String.raw`(AB)_{12}=2\cdot2+1\cdot4=8`}</M>；
          <M>{String.raw`(AB)_{21}=1\cdot1+1\cdot3=4`}</M>，<M>{String.raw`(AB)_{22}=1\cdot2+1\cdot4=6`}</M>。
        </p>
        <Eq>{String.raw`AB=\begin{pmatrix}5&8\\4&6\end{pmatrix}.`}</Eq>
      </>
    ),
    pitfall: (
      <>
        写成对应元素相乘会得到错误的 <M>{String.raw`\begin{pmatrix}2&2\\3&4\end{pmatrix}`}</M>；矩阵乘法是行乘列再相加。
      </>
    ),
  },
  {
    id: 'ch2-practice-l2-2',
    type: 'numeric',
    layer: 'L2',
    tag: '伴随矩阵',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=2`}</M>，则 <M>{String.raw`|A^*|=`}</M>（填数值）。
      </>
    ),
    answer: 4,
    prefix: <M>{String.raw`|A^*|=`}</M>,
    answerText: <>4</>,
    explanation: (
      <>
        <p>
          由 <M>{String.raw`AA^*=|A|E`}</M> 取行列式：<M>{String.raw`|A||A^*|=|A|^3`}</M>，所以{' '}
          <M>{String.raw`|A^*|=|A|^2=4`}</M>。
        </p>
        <p>一般地，<M>n</M> 阶方阵 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>。</p>
      </>
    ),
    pitfall: (
      <>
        把指数写成 3 或 1；伴随矩阵行列式的指数是 <M>n-1</M>，对 3 阶就是 2。
      </>
    ),
  },
  {
    id: 'ch2-practice-l2-3',
    type: 'multiple',
    layer: 'L2',
    tag: '可逆判定',
    prompt: (
      <>
        下列矩阵中，可逆的有（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`\begin{pmatrix}1&2\\2&4\end{pmatrix}`}</M>
      </>,
      <>
        <M>{String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`}</M>
      </>,
      <>
        <M>{String.raw`\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix}`}</M>
      </>,
      <>
        <M>{String.raw`\begin{pmatrix}1&1\\1&1\end{pmatrix}`}</M>
      </>,
    ],
    correct: [1, 2],
    explanation: (
      <>
        <p>
          A：<M>{String.raw`|A|=4-4=0`}</M>，不可逆；B：<M>{String.raw`|B|=4-6=-2\ne0`}</M>，可逆；D：<M>{String.raw`|D|=1-1=0`}</M>，不可逆。
        </p>
        <p>
          C：按第 1 列展开，<M>{String.raw`|C|=1\cdot(0-24)-0+5\cdot(8-3)=-24+25=1\ne0`}</M>，可逆。
        </p>
      </>
    ),
    pitfall: (
      <>
        只看“有没有零元素”判断可逆；可逆只由行列式是否非零决定。C 虽然看起来普通，但行列式为 1。
      </>
    ),
  },
  {
    id: 'ch2-practice-l2-4',
    type: 'numeric',
    layer: 'L2',
    tag: '行列式乘法',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&5\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}1&0\\2&1\end{pmatrix}`}</M>，则 <M>{String.raw`|AB|=`}</M>（填数值）。
      </>
    ),
    answer: 1,
    prefix: <M>{String.raw`|AB|=`}</M>,
    explanation: (
      <>
        <p>
          <M>{String.raw`|A|=1\cdot5-2\cdot2=1`}</M>，<M>{String.raw`|B|=1\cdot1-0\cdot2=1`}</M>，所以{' '}
          <M>{String.raw`|AB|=|A||B|=1`}</M>。
        </p>
        <p>
          也可先算 <M>{String.raw`AB=\begin{pmatrix}5&2\\12&5\end{pmatrix}`}</M>，行列式为 <M>{String.raw`25-24=1`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`|AB|`}</M> 算成 <M>{String.raw`|A|+|B|=2`}</M>；行列式对乘积是相乘，不是相加。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L3 */

const L3_QUESTIONS: Question[] = [
  {
    id: 'ch2-practice-l3-1',
    type: 'single',
    layer: 'L3',
    tag: '转置与行列式',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，满足 <M>{String.raw`A^{T}A=4E`}</M>，且 <M>{String.raw`|A|=-8`}</M>，则 <M>{String.raw`|A+2E|=`}</M>（　）。
      </>
    ),
    options: [
      <><M>0</M></>,
      <><M>8</M></>,
      <><M>-8</M></>,
      <><M>16</M></>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          把 <M>{String.raw`A^{T}`}</M> 乘进 <M>{String.raw`(A+2E)`}</M>：
        </p>
        <Eq>{String.raw`A^{T}(A+2E)=A^{T}A+2A^{T}=4E+2A^{T}=2(A+2E)^{T}.`}</Eq>
        <p>
          两边取行列式：<M>{String.raw`|A^{T}|\,|A+2E|=2^{3}|A+2E|`}</M>，即 <M>{String.raw`-8|A+2E|=8|A+2E|`}</M>，所以{' '}
          <M>{String.raw`|A+2E|=0`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        右边提出因子 2 时忘记按 3 阶乘方；另外 <M>{String.raw`|A^{T}|=|A|=-8`}</M>，不要漏负号。
      </>
    ),
  },
  {
    id: 'ch2-practice-l3-2',
    type: 'matrix',
    layer: 'L3',
    tag: '乘积求逆',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&1\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}1&0\\2&1\end{pmatrix}`}</M>，求 <M>{String.raw`(AB)^{-1}`}</M>。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [1, -1],
      [-3, 4],
    ],
    prefix: <M>{String.raw`(AB)^{-1}=`}</M>,
    explanation: (
      <>
        <p>
          方法一：先算 <M>{String.raw`AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}4&1\\3&1\end{pmatrix}`}</M>，
          行列式为 <M>{String.raw`4-3=1`}</M>，故 <M>{String.raw`(AB)^{-1}=\begin{pmatrix}1&-1\\-3&4\end{pmatrix}`}</M>。
        </p>
        <p>
          方法二：<M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>，其中 <M>{String.raw`B^{-1}=\begin{pmatrix}1&0\\-2&1\end{pmatrix}`}</M>，
          <M>{String.raw`A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}`}</M>，相乘也得 <M>{String.raw`\begin{pmatrix}1&-1\\-3&4\end{pmatrix}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        写成 <M>{String.raw`A^{-1}B^{-1}`}</M> 会得到不同的结果；乘积求逆要反序。
      </>
    ),
  },
  {
    id: 'ch2-practice-l3-3',
    type: 'numeric',
    layer: 'L3',
    tag: '求秩',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&2&1\\0&1&3\\1&3&4\end{pmatrix}`}</M>，则 <M>{String.raw`r(A)=`}</M>（填数值）。
      </>
    ),
    answer: 2,
    prefix: <M>{String.raw`r(A)=`}</M>,
    explanation: (
      <>
        <p>
          第 3 行 = 第 1 行 + 第 2 行：<M>{String.raw`(1,2,1)+(0,1,3)=(1,3,4)`}</M>。作 <M>{String.raw`r_3-r_1-r_2`}</M> 得零行；
          前两行不成比例，所以 <M>{String.raw`r(A)=2`}</M>。
        </p>
        <p>
          子式验证：<M>{String.raw`\begin{vmatrix}1&2\\0&1\end{vmatrix}=1\ne0`}</M>，且 <M>{String.raw`|A|=0`}</M>，故秩为 2。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“3 行”直接当成秩 3；注意第 3 行是前两行之和，不提供新信息。
      </>
    ),
  },
  {
    id: 'ch2-practice-l3-4',
    type: 'multiNumeric',
    layer: 'L3',
    tag: '伴随与逆',
    prompt: (
      <>
        设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=2`}</M>。则 <M>{String.raw`|A^*|=`}</M>，<M>{String.raw`|A^{-1}|=`}</M>。
      </>
    ),
    blanks: [
      { answer: 4, prefix: <M>{String.raw`|A^*|=`}</M>, placeholder: '填数值' },
      { answer: 0.5, prefix: <M>{String.raw`|A^{-1}|=`}</M>, placeholder: '可填分数' },
    ],
    explanation: (
      <>
        <p>
          <M>{String.raw`|A^*|=|A|^{n-1}=2^2=4`}</M>；<M>{String.raw`|A^{-1}|=|A|^{-1}=\frac12`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        <M>{String.raw`|A^*|`}</M> 的指数是 <M>n-1=2</M>，不要写 <M>{String.raw`|A|^3`}</M>；<M>{String.raw`|A^{-1}|`}</M> 是倒数，不是相反数。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L4 */

const L4_QUESTIONS: Question[] = [
  {
    id: 'ch2-practice-l4-1',
    type: 'single',
    layer: 'L4',
    tag: '逆矩阵性质',
    prompt: (
      <>
        设 <M>A,B</M> 为同阶可逆矩阵，<M>{String.raw`k\ne0`}</M>，则下列等式中正确的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`(A+B)^{-1}=A^{-1}+B^{-1}`}</M>
      </>,
      <>
        <M>{String.raw`(AB)^{-1}=A^{-1}B^{-1}`}</M>
      </>,
      <>
        <M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>
      </>,
      <>
        <M>{String.raw`(kA)^{-1}=kA^{-1}`}</M>
      </>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          C 是乘积求逆的反序律，恒成立；D 应为 <M>{String.raw`(kA)^{-1}=\frac1kA^{-1}`}</M>；B 顺序错了；A 不对，例如{' '}
          <M>{String.raw`A=B=E`}</M> 时左边 <M>{String.raw`\frac12E`}</M>，右边 <M>{String.raw`2E`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把数的运算律照搬到矩阵；乘积的逆要反序，数乘的逆要取倒数，和的逆一般不能拆。
      </>
    ),
  },
  {
    id: 'ch2-practice-l4-2',
    type: 'multiNumeric',
    layer: 'L4',
    tag: '含参数秩',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}a&1&1\\1&a&1\\1&1&a\end{pmatrix}`}</M>。当 <M>a=1</M> 时，<M>{String.raw`r(A)=`}</M>；
        当 <M>a=-2</M> 时，<M>{String.raw`r(A)=`}</M>。
      </>
    ),
    blanks: [
      { answer: 1, prefix: <span>a = 1 时 r(A) = </span>, placeholder: '填数值' },
      { answer: 2, prefix: <span>a = −2 时 r(A) = </span>, placeholder: '填数值' },
    ],
    explanation: (
      <>
        <p>
          <M>a=1</M> 时三行都是 <M>{String.raw`(1,1,1)`}</M>，秩为 1。
        </p>
        <p>
          <M>a=-2</M> 时，<M>{String.raw`A=\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix}`}</M>，三行之和为零，所以不满秩；但第 1、2 行不成比例，
          <M>{String.raw`\begin{vmatrix}-2&1\\1&-2\end{vmatrix}=4-1=3\ne0`}</M>，所以秩为 2。
        </p>
      </>
    ),
    pitfall: (
      <>
        对于 <M>a=-2</M>，只看到“三行之和为零”就写秩为 1；还要检查是否有 2 阶非零子式。秩是最高阶非零子式的阶数。
      </>
    ),
  },
  {
    id: 'ch2-practice-l4-3',
    type: 'matrix',
    layer: 'L4',
    tag: 'XA = B',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix}`}</M>，
        <M>{String.raw`B=\begin{pmatrix}2&1\\1&0\end{pmatrix}`}</M>，解矩阵方程 <M>{String.raw`XA=B`}</M>。
      </>
    ),
    rows: 2,
    cols: 2,
    answer: [
      [2, -1],
      [1, -1],
    ],
    prefix: <M>{String.raw`X=`}</M>,
    explanation: (
      <>
        <p>
          <M>{String.raw`|A|=1\ne0`}</M>，且 <M>{String.raw`A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}`}</M>。因为 <M>X</M> 在 <M>A</M> 的左边，
          两边<strong>右乘</strong> <M>{String.raw`A^{-1}`}</M>：
        </p>
        <Eq>{String.raw`X=BA^{-1}=\begin{pmatrix}2&1\\1&0\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}2&-1\\1&-1\end{pmatrix}.`}</Eq>
        <p>
          验证：<M>{String.raw`XA=\begin{pmatrix}2&-1\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&1\\1&0\end{pmatrix}=B`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        解 <M>XA=B</M> 时写成 <M>{String.raw`X=A^{-1}B`}</M>；<M>X</M> 在右边，应该右乘 <M>{String.raw`A^{-1}`}</M>，得 <M>{String.raw`BA^{-1}`}</M>。
      </>
    ),
  },
];

const L4_WRITTEN: WrittenQuestion[] = [
  {
    id: 'ch2-practice-l4-written',
    label: '4.',
    title: '初等行变换求逆，再解矩阵方程',
    points: 10,
    tag: '期中风格',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&5\end{pmatrix}`}</M>，<M>{String.raw`B=\begin{pmatrix}1&0\\2&1\end{pmatrix}`}</M>。
        </p>
        <p>（1）写出增广矩阵 <M>{String.raw`[A\mid E]`}</M>，用初等行变换求 <M>{String.raw`A^{-1}`}</M>；</p>
        <p>（2）解矩阵方程 <M>{String.raw`AX=B`}</M>；</p>
        <p>（3）验证 <M>{String.raw`AX=B`}</M> 与 <M>{String.raw`AA^{-1}=E`}</M>。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`A^{-1}=\begin{pmatrix}5&-2\\-2&1\end{pmatrix}`}</M>；</p>
        <p>（2）<M>{String.raw`X=\begin{pmatrix}1&-2\\0&1\end{pmatrix}`}</M>；</p>
        <p>（3）验证见关键步骤。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong>写出 <M>{String.raw`[A\mid E]`}</M>，只作初等行变换：
        </p>
        <Eq>{String.raw`\left(\begin{array}{cc|cc}1&2&1&0\\2&5&0&1\end{array}\right)\xrightarrow{r_2-2r_1}\left(\begin{array}{cc|cc}1&2&1&0\\0&1&-2&1\end{array}\right)\xrightarrow{r_1-2r_2}\left(\begin{array}{cc|cc}1&0&5&-2\\0&1&-2&1\end{array}\right).`}</Eq>
        <p>
          左边已是 <M>E</M>，所以 <M>{String.raw`A^{-1}=\begin{pmatrix}5&-2\\-2&1\end{pmatrix}`}</M>。
        </p>
        <p>
          <strong>（2）</strong>因为 <M>A</M> 可逆，<M>AX=B</M> 两边左乘 <M>{String.raw`A^{-1}`}</M>：
        </p>
        <Eq>{String.raw`X=A^{-1}B=\begin{pmatrix}5&-2\\-2&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}.`}</Eq>
        <p>
          <strong>（3）</strong>验证：
        </p>
        <Eq>{String.raw`AA^{-1}=\begin{pmatrix}1&2\\2&5\end{pmatrix}\begin{pmatrix}5&-2\\-2&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=E,`}</Eq>
        <Eq>{String.raw`AX=\begin{pmatrix}1&2\\2&5\end{pmatrix}\begin{pmatrix}1&-2\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\2&1\end{pmatrix}=B.`}</Eq>
        <p>
          <strong>评分要点：</strong>（1）正确写出增广矩阵并作行变换（4 分），得到 <M>{String.raw`A^{-1}`}</M>（2 分）；（2）说明左乘 <M>{String.raw`A^{-1}`}</M> 并算对{' '}
          <M>X</M>（3 分）；（3）正确验证（1 分）。
        </p>
      </>
    ),
    pitfall: (
      <>
        只作行变换却忘记写增广矩阵；或把 <M>X</M> 算成 <M>{String.raw`BA^{-1}`}</M>。行变换求逆时<strong>只能作行变换</strong>，且左右两半同步；最后一定乘回验证。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L5 */

const L5_QUESTIONS: Question[] = [
  {
    id: 'ch2-practice-l5-1',
    type: 'expression',
    layer: 'L5',
    tag: '伴随矩阵通式',
    prompt: (
      <>
        设 <M>A</M> 为 <M>n</M> 阶方阵（<M>{String.raw`n\ge2`}</M>），且 <M>{String.raw`|A|=2`}</M>，则 <M>{String.raw`|A^*|=`}</M>（用{' '}
        <M>n</M> 表示）。
      </>
    ),
    expected: '2^(n-1)',
    prefix: <M>{String.raw`|A^*|=`}</M>,
    placeholder: '用 n 表示，如 2^(n-1)',
    hint: (
      <>
        用 <M>n</M> 表示；支持 + − × ÷、乘方 ^、括号与隐式乘法。
      </>
    ),
    answerText: <M>{String.raw`2^{n-1}`}</M>,
    explanation: (
      <>
        <p>
          由 <M>{String.raw`AA^*=|A|E`}</M> 取行列式：<M>{String.raw`|A||A^*|=|A|^n`}</M>。因为 <M>{String.raw`|A|=2\ne0`}</M>，两边除以 2，得{' '}
          <M>{String.raw`|A^*|=|A|^{n-1}=2^{n-1}`}</M>。
        </p>
        <p>
          检验：<M>n=2</M> 时 <M>{String.raw`2^{1}=2`}</M>；<M>n=3</M> 时 <M>{String.raw`2^{2}=4`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把指数写成 <M>n</M> 或 <M>n-2</M>；公式是 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>，由 <M>{String.raw`|A||A^*|=|A|^n`}</M> 除以 <M>{String.raw`|A|`}</M> 得到。
      </>
    ),
  },
  {
    id: 'ch2-practice-l5-2',
    type: 'single',
    layer: 'L5',
    tag: '伴随与可逆',
    prompt: (
      <>
        设 <M>A</M> 为 <M>n</M> 阶可逆矩阵，且 <M>{String.raw`A^*=3A^{-1}`}</M>，则 <M>{String.raw`|A|=`}</M>（　）。
      </>
    ),
    options: [
      <><M>3</M></>,
      <><M>9</M></>,
      <><M>27</M></>,
      <><M>-3</M></>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          在 <M>{String.raw`A^*=3A^{-1}`}</M> 两边左乘 <M>A</M>：
        </p>
        <Eq>{String.raw`AA^*=3AA^{-1}=3E.`}</Eq>
        <p>
          而 <M>{String.raw`AA^*=|A|E`}</M>，所以 <M>{String.raw`|A|E=3E`}</M>，得 <M>{String.raw`|A|=3`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`|A^*|=|A|^{n-1}`}</M> 与 <M>{String.raw`AA^*=|A|E`}</M> 混用而得到含 <M>n</M> 的答案；本题用 <M>{String.raw`AA^*`}</M> 直接消去 <M>A</M>，与阶数无关。
      </>
    ),
  },
];

const L5_WRITTEN: WrittenQuestion[] = [
  {
    id: 'ch2-practice-l5-written-1',
    label: '3.',
    title: '矩阵多项式：证明可逆并讨论另外两个矩阵',
    points: 10,
    tag: '证明',
    prompt: (
      <>
        <p>
          设 <M>A</M> 为 <M>n</M> 阶方阵，且满足
        </p>
        <Eq>{String.raw`A^2+2A-3E=O.`}</Eq>
        <p>（1）证明 <M>A</M> 可逆，并求 <M>{String.raw`A^{-1}`}</M>；</p>
        <p>（2）判断 <M>{String.raw`A-E`}</M> 与 <M>{String.raw`A+3E`}</M> 是否一定可逆，并说明理由。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`A^{-1}=\dfrac{A+2E}{3}`}</M>；</p>
        <p>
          （2）<M>{String.raw`A-E`}</M> 与 <M>{String.raw`A+3E`}</M> 都<strong>不一定</strong>可逆；取 <M>{String.raw`A=E`}</M>、<M>{String.raw`A=-3E`}</M>{' '}
          分别说明。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong>由 <M>{String.raw`A^2+2A-3E=O`}</M> 得 <M>{String.raw`A^2+2A=3E`}</M>，即
        </p>
        <Eq>{String.raw`A(A+2E)=3E\quad\Longrightarrow\quad A\cdot\frac{A+2E}{3}=E.`}</Eq>
        <p>
          同理 <M>{String.raw`(A+2E)A=3E`}</M>，所以 <M>{String.raw`A^{-1}=\frac13(A+2E)`}</M>。
        </p>
        <p>
          <strong>（2）</strong>原等式可因式分解为
        </p>
        <Eq>{String.raw`(A-E)(A+3E)=A^2+2A-3E=O.`}</Eq>
        <p>
          当 <M>{String.raw`A=E`}</M> 时，<M>{String.raw`A^2+2A-3E=E+2E-3E=O`}</M>，满足条件，但 <M>{String.raw`A-E=O`}</M> 不可逆；
          当 <M>{String.raw`A=-3E`}</M> 时，<M>{String.raw`9E-6E-3E=O`}</M> 也满足条件，但 <M>{String.raw`A+3E=O`}</M> 不可逆。所以两者都<strong>不一定</strong>可逆。
        </p>
        <p>
          <strong>评分要点：</strong>（1）把等式配成 <M>{String.raw`A(A+2E)=3E`}</M>（3 分），说明两边互为逆并写出 <M>{String.raw`A^{-1}`}</M>（2 分）；
          （2）正确因式分解（2 分），用 <M>{String.raw`A=E`}</M>、<M>{String.raw`A=-3E`}</M> 两个反例说明（2 分），结论（1 分）。
        </p>
      </>
    ),
    pitfall: (
      <>
        由 <M>{String.raw`(A-E)(A+3E)=O`}</M> 直接推出 <M>{String.raw`A=E`}</M> 或 <M>{String.raw`A=-3E`}</M>；矩阵有零因子。另，<M>E</M> 不能写成数 1，<M>3E</M> 不能漏掉 <M>E</M>。
      </>
    ),
  },
  {
    id: 'ch2-practice-l5-written-2',
    label: '4.',
    title: 'AB = 2A + B：提取公因子并求逆',
    points: 10,
    tag: '期中风格',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`A=\begin{pmatrix}2&1\\1&3\end{pmatrix}`}</M>，<M>B</M> 为二阶方阵，且满足
        </p>
        <Eq>{String.raw`AB=2A+B.`}</Eq>
        <p>（1）求 <M>B</M>；（2）求 <M>{String.raw`(B-2E)^{-1}`}</M>。</p>
      </>
    ),
    answer: (
      <>
        <p>（1）<M>{String.raw`B=\begin{pmatrix}6&-2\\-2&4\end{pmatrix}`}</M>；</p>
        <p>（2）<M>{String.raw`(B-2E)^{-1}=\begin{pmatrix}\frac12&\frac12\\\frac12&1\end{pmatrix}`}</M>。</p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong>由 <M>AB=2A+B</M> 得 <M>AB-B=2A</M>，即 <M>(A-E)B=2A</M>。
        </p>
        <Eq>{String.raw`A-E=\begin{pmatrix}1&1\\1&2\end{pmatrix},\qquad |A-E|=2-1=1\ne0,`}</Eq>
        <Eq>{String.raw`(A-E)^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}.`}</Eq>
        <p>
          两边左乘 <M>{String.raw`(A-E)^{-1}`}</M>：
        </p>
        <Eq>{String.raw`B=2(A-E)^{-1}A=2\begin{pmatrix}2&-1\\-1&1\end{pmatrix}\begin{pmatrix}2&1\\1&3\end{pmatrix}=2\begin{pmatrix}3&-1\\-1&2\end{pmatrix}=\begin{pmatrix}6&-2\\-2&4\end{pmatrix}.`}</Eq>
        <p>
          <strong>（2）</strong>把 <M>AB=2A+B</M> 移项并加 <M>2E</M>：
        </p>
        <Eq>{String.raw`AB-2A-B+2E=2E\quad\Longrightarrow\quad (A-E)(B-2E)=2E.`}</Eq>
        <p>
          所以 <M>{String.raw`(B-2E)^{-1}=\frac12(A-E)=\begin{pmatrix}\frac12&\frac12\\\frac12&1\end{pmatrix}`}</M>。
        </p>
        <p>
          <strong>检验：</strong><M>{String.raw`B-2E=\begin{pmatrix}4&-2\\-2&2\end{pmatrix}`}</M>，与 <M>{String.raw`\frac12(A-E)`}</M>{' '}
          相乘得 <M>E</M>；<M>AB=2A+B</M> 也可直接验算。
        </p>
        <p>
          <strong>评分要点：</strong>（1）提右公因子 <M>{String.raw`(A-E)B=2A`}</M>（2 分），求 <M>{String.raw`(A-E)^{-1}`}</M>（2 分），算对{' '}
          <M>B</M>（2 分）；（2）配项得到 <M>{String.raw`(A-E)(B-2E)=2E`}</M>（2 分），正确取逆（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>{String.raw`(A-E)B=2A`}</M> 写成 <M>{String.raw`B(A-E)=2A`}</M>；或把 <M>{String.raw`(B-2E)^{-1}`}</M> 写成 <M>{String.raw`2(A-E)^{-1}`}</M>。乘积顺序与倒数关系都要检查。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ Layers */

export const PRACTICE_LAYERS: PracticeLayer[] = [
  {
    code: 'L1',
    title: '概念识别',
    strategy: '先判断“是什么、能不能”，不急着算。矩阵类型、可逆条件、运算性质与秩的基本含义，是后面所有计算的入口。',
    meta: '4 题 · 选择 / 多选 / 判断',
    questions: L1_QUESTIONS,
    written: [],
  },
  {
    code: 'L2',
    title: '基础计算',
    strategy: '把定义和公式变成手上功夫：行乘列、二阶/三阶求逆、伴随行列式、初等变换。算完用形状、行列式或乘回验证。',
    meta: '4 题 · 矩阵 / 数值 / 多选',
    questions: L2_QUESTIONS,
    written: [],
  },
  {
    code: 'L3',
    title: '性质运用',
    strategy: '题目不再直接给数，而是给一个条件。先认出“转置、伴随、逆、行列式”中的哪条恒等式能用，再动笔。',
    meta: '4 题 · 单选 / 矩阵 / 多空',
    questions: L3_QUESTIONS,
    written: [],
  },
  {
    code: 'L4',
    title: '综合计算',
    strategy: '把多个知识点连起来：可逆性质、含参数秩、矩阵方程左右乘、初等行变换求逆。写清楚每一步的依据与顺序。',
    meta: '3 题自动判分 + 1 道书面题',
    questions: L4_QUESTIONS,
    written: L4_WRITTEN,
  },
  {
    code: 'L5',
    title: '规律探索与证明',
    strategy: '面对含参数的 n 阶结论与抽象矩阵证明：先找可用的恒等式与配项，再写完整推导；不要用特例代替证明。',
    meta: '2 题自动判分 + 2 道书面题',
    questions: L5_QUESTIONS,
    written: L5_WRITTEN,
  },
];
