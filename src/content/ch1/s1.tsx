import { InversionFigure } from '@/components/figures/ch1-s1-inversion';
import { PermutationLab } from '@/components/interactive/PermutationLab';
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
    id: 's1-q1',
    type: 'numeric',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        排列 <M>{String.raw`4\ 1\ 6\ 2\ 5\ 3`}</M> 的逆序数为 ______。
      </>
    ),
    answer: 7,
    answerText: <>7</>,
    explanation: (
      <>
        <p>
          按「每个数后面比它小的数的个数」逐项统计：4 后面有 1、2、3，共 3
          个；1 后面没有；6 后面有 2、5、3，共 3 个；2 后面没有；5 后面有 3，共 1
          个；3 后面没有。
        </p>
        <p>
          所以 <M>{String.raw`\tau=3+0+3+0+1+0=7`}</M>。逆序对为{' '}
          <M>{String.raw`(4,1),(4,2),(4,3),(6,2),(6,5),(6,3),(5,3)`}</M>，共 7 个。
        </p>
      </>
    ),
    pitfall: (
      <>
        把「前面比它大的」和「后面比它小的」混着用，容易重复或漏计；选一种数法从头用到尾，最后用逆序对列表核对。
      </>
    ),
  },
  {
    id: 's1-q2',
    type: 'expression',
    layer: 'L3',
    tag: '期中风格',
    prompt: (
      <>
        设 n 为正整数，排列{' '}
        <M>{String.raw`1,3,5,\ldots,2n-1,2,4,\ldots,2n`}</M> 的逆序数用 n 表示为 ______。
      </>
    ),
    expected: 'n(n-1)/2',
    placeholder: '用 n 表示，如 2n+1',
    answerText: <M>{String.raw`\dfrac{n(n-1)}{2}`}</M>,
    explanation: (
      <>
        <p>
          前一块是奇数升序，后一块是偶数升序，块内都没有逆序。固定前一块中的奇数{' '}
          <M>{String.raw`2k-1`}</M>：它后面比它小的偶数正好是{' '}
          <M>{String.raw`2,4,\ldots,2k-2`}</M>（<M>{String.raw`k=1`}</M>{' '}
          时为空），共 <M>{String.raw`k-1`}</M> 个。
        </p>
        <p>
          于是{' '}
          <M>{String.raw`\tau=\sum_{k=1}^{n}(k-1)=0+1+\cdots+(n-1)=\dfrac{n(n-1)}{2}`}</M>
          。当 n=1 时，排列为 1 2，逆序数为 0，公式也成立。
        </p>
      </>
    ),
    pitfall: (
      <>
        只看「奇数在前、偶数在后」就下结论；要逐个数清每个奇数后面有多少个更小的偶数，再求和。
      </>
    ),
  },
  {
    id: 's1-q3',
    type: 'boolean',
    layer: 'L2',
    tag: '高频',
    prompt: (
      <>
        判断：对排列作一次对换后，排列的逆序数一定只改变 1（增加 1 或减少 1）。
      </>
    ),
    answer: false,
    trueLabel: '正确',
    falseLabel: '错误',
    explanation: (
      <>
        <p>
          一次对换一定改变奇偶性，所以逆序数的改变量是奇数；但一般对换会同时改变被交换的两个数与中间各数之间的逆序关系，改变量不一定是{' '}
          <M>{String.raw`\pm 1`}</M>。
        </p>
        <p>
          例如 <M>{String.raw`5\ 4\ 3\ 2\ 1`}</M> 的 <M>{String.raw`\tau=10`}</M>，把 5 与 1
          对换得 <M>{String.raw`1\ 4\ 3\ 2\ 5`}</M>，只有 <M>{String.raw`(4,3),(4,2),(3,2)`}</M>{' '}
          三个逆序，<M>{String.raw`\tau=3`}</M>，改变了 <M>{String.raw`-7`}</M>，奇偶性仍然改变。只有相邻对换才保证{' '}
          <M>{String.raw`\tau`}</M> 恰好改变 <M>{String.raw`\pm 1`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把「对换改变奇偶性」误记成「对换使逆序数改变 1」；「改变了 1」只是相邻对换的结论。
      </>
    ),
  },
  {
    id: 's1-q4',
    type: 'multiple',
    layer: 'L2',
    tag: '高频',
    prompt: <>关于排列的奇偶性与对换，下列说法正确的有（多选）：</>,
    options: [
      <>一次对换一定改变排列的奇偶性。</>,
      <>相邻对换会使逆序数恰好增加 1 或减少 1。</>,
      <>
        当 <M>{String.raw`n\ge 2`}</M> 时，n 阶排列中奇排列与偶排列各有{' '}
        <M>{String.raw`\dfrac{n!}{2}`}</M> 个。
      </>,
      <>连续作两次对换后，排列的奇偶性一定与原来相反。</>,
    ],
    correct: [0, 1, 2],
    explanation: (
      <>
        <p>
          A 是定理 1.1.1。B 中相邻两个数交换时，只改变它们二者这一对的逆序关系，所以{' '}
          <M>{String.raw`\tau`}</M> 改变 <M>{String.raw`\pm 1`}</M>。C 由「交换前两个数」配对得到：每一对中一奇一偶，故各占一半。
        </p>
        <p>
          D 错：每作一次对换奇偶性翻转一次；连续两次翻转后，奇偶性与原来相同，而不是相反。
        </p>
      </>
    ),
    pitfall: (
      <>
        把「两次对换」当成「两次改变」；奇偶性只有奇、偶两种状态，翻转两次就回到原状态。
      </>
    ),
  },
  {
    id: 's1-q5',
    type: 'single',
    layer: 'L4',
    tag: '期中风格',
    prompt: (
      <>
        设 n 为正整数。当 n 满足什么条件时，排列{' '}
        <M>{String.raw`1,3,5,\ldots,2n-1,2,4,\ldots,2n`}</M> 是偶排列？
      </>
    ),
    options: [
      <>
        <M>{String.raw`n\equiv 0\pmod 4`}</M> 或 <M>{String.raw`n\equiv 1\pmod 4`}</M>
      </>,
      <>
        <M>{String.raw`n\equiv 0\pmod 4`}</M> 或 <M>{String.raw`n\equiv 3\pmod 4`}</M>
      </>,
      <>
        <M>{String.raw`n\equiv 1\pmod 4`}</M> 或 <M>{String.raw`n\equiv 2\pmod 4`}</M>
      </>,
      <>
        <M>{String.raw`n\equiv 2\pmod 4`}</M> 或 <M>{String.raw`n\equiv 3\pmod 4`}</M>
      </>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          该排列的逆序数为 <M>{String.raw`\tau=\dfrac{n(n-1)}{2}`}</M>（见第 2 题的计数）。偶排列要求{' '}
          <M>{String.raw`\tau`}</M> 为偶数。按 n 除以 4 的余数分类：
        </p>
        <ul>
          <li>
            n=4q 时，<M>{String.raw`\tau=2q(4q-1)`}</M> 为偶数；
          </li>
          <li>
            n=4q+1 时，<M>{String.raw`\tau=(4q+1)\cdot 2q`}</M> 为偶数；
          </li>
          <li>
            n=4q+2 时，<M>{String.raw`\tau=(2q+1)(4q+1)`}</M> 为奇数；
          </li>
          <li>
            n=4q+3 时，<M>{String.raw`\tau=(4q+3)(2q+1)`}</M> 为奇数。
          </li>
        </ul>
        <p>
          所以当且仅当 <M>{String.raw`n\equiv 0`}</M> 或 <M>{String.raw`1\pmod 4`}</M> 时，该排列是偶排列。
        </p>
      </>
    ),
    pitfall: (
      <>
        按 n 的奇偶分类而不是按 n 除以 4 的余数分类。比如 n=2 时 <M>{String.raw`\tau=1`}</M>{' '}
        是奇排列，n=4 时 <M>{String.raw`\tau=6`}</M> 是偶排列，可见只看 n 的奇偶不够。
      </>
    ),
  },
];

export function Section1() {
  return (
    <>
      <BigQuestion>
        一个 n 阶行列式要从每一行、每一列各取一个元素相乘，再把所有取法加起来。取法一共有 n!
        种，可每一项前面究竟该放「+」还是「−」？能不能只看取数的位置，就为每一项定出符号？
      </BigQuestion>

      <p className="lead">
        本章导读里，我们把行列式看成一个同时记录「面积伸缩」与「方向」的数。现在换一个角度：先不管几何，只看一张
        n 行 n 列的数表要怎样被算成一个数。
      </p>
      <p>
        最自然的想法是：从每一行、每一列各取一个元素相乘，再把所有取法按一定规则加起来。问题随之而来——取法有多少种？每一项前面的正负号又由什么决定？
      </p>
      <p>
        二阶、三阶时，符号还能靠对角线记住；但四阶就有 24
        种取法，n 阶有 n! 种。要给这么多项统一确定符号，必须先把「取法」本身研究清楚：这种取法就是一个<strong>排列</strong>，而决定符号的，正是排列的<strong>奇偶性</strong>。这一节先专心把排列、逆序数、奇偶性和对换弄清楚；下一节它们会立刻变成行列式定义里的符号规则。
      </p>

      <h3>一、从三阶行列式的六项说起</h3>
      <p>先看一个三阶行列式。把 9 个数排成 3 行 3 列，按对角线法则展开，得到六项：</p>
      <Eq>{String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}
      = a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}
      -a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}.`}</Eq>
      <p>
        暂时不用管这个式子是怎么来的（下一节会正式定义并验证），只看每一项取到的位置。以正项{' '}
        <M>{String.raw`a_{11}a_{22}a_{33}`}</M>{' '}
        为例：它从第 1 行取第 1 列、第 2 行取第 2 列、第 3 行取第 3 列，每行、每列恰好各取了一个数。其他五项也一样：每一项都是「不同行、不同列」的三个数相乘，六项合起来恰好把全部取法列了一遍。
      </p>
      <p>再看每一项中列指标（第二个下标）出现的顺序：</p>
      <ul>
        <li>
          正项：<M>{String.raw`123`}</M>、<M>{String.raw`231`}</M>、<M>{String.raw`312`}</M>；
        </li>
        <li>
          负项：<M>{String.raw`321`}</M>、<M>{String.raw`213`}</M>、<M>{String.raw`132`}</M>。
        </li>
      </ul>
      <p>
        这些顺序恰好是 1,2,3 的全部 6
        种排法。为什么偏偏 123、231、312 带正号，而 321、213、132
        带负号？注意，这不是因为哪一项的数值更大；区别藏在「顺序」本身。要把它说清楚，先要有「排列」的概念。
      </p>

      <h3>二、全排列、逆序与逆序数</h3>
      <Definition label="定义 1.1.1" title="全排列">
        <p>
          由 <M>{String.raw`1,2,\ldots,n`}</M> 组成的一个有序数组{' '}
          <M>{String.raw`p_1p_2\cdots p_n`}</M> 称为一个 <strong>n 阶全排列</strong>（简称<strong>排列</strong>），{' '}
          <M>{String.raw`n`}</M> 称为这个排列的阶数。例如 3 1 4 2 是一个 4 阶排列，2 4 1 3 也是。
        </p>
        <p>
          n 阶排列共有 <M>{String.raw`n!`}</M> 个：第 1 个位置有 n 种选法，第 2 个位置有 n−1
          种选法，……，第 n 个位置只剩 1 种，所以总数为{' '}
          <M>{String.raw`n(n-1)\cdots 2\cdot 1=n!`}</M>。
        </p>
        <p>
          规定 <M>{String.raw`1<2<\cdots<n`}</M> 为自然顺序；排列 <M>{String.raw`12\cdots n`}</M>{' '}
          称为<strong>标准排列</strong>（自然排列）。
        </p>
      </Definition>
      <p>
        当 n=3 时，6 个排列为 123、132、213、231、312、321，正好是上面三阶行列式六项的列指标。排列也可以看成「从位置{' '}
        <M>{String.raw`1,\ldots,n`}</M> 到数字 <M>{String.raw`1,\ldots,n`}</M>{' '}
        的一一对应」：第 i 个位置上的数就是 <M>{String.raw`p_i`}</M>。
      </p>
      <p>
        现在来看那六项。把每个排列里「大的数排在小的数前面」的情况数一数：123 一次也没有；132 有{' '}
        <M>{String.raw`(3,2)`}</M> 一处；213 有 <M>{String.raw`(2,1)`}</M> 一处；231 有{' '}
        <M>{String.raw`(2,1),(3,1)`}</M> 两处；312 有 <M>{String.raw`(3,1),(3,2)`}</M> 两处；321 有{' '}
        <M>{String.raw`(3,2),(3,1),(2,1)`}</M> 三处。数出来的结果恰好是：正项对应偶数次，负项对应奇数次。这提示我们：符号可以由「大数在前」的数对个数来决定。下面把它定义清楚。
      </p>

      <Definition label="定义 1.1.2" title="逆序与逆序数">
        <p>
          设 <M>{String.raw`p_1p_2\cdots p_n`}</M> 是一个排列。如果 <M>{String.raw`i<j`}</M> 但{' '}
          <M>{String.raw`p_i>p_j`}</M>，就称 <M>{String.raw`p_i`}</M> 与 <M>{String.raw`p_j`}</M>{' '}
          构成一个<strong>逆序</strong>（也称一个<strong>逆序对</strong>），记作{' '}
          <M>{String.raw`(p_i,p_j)`}</M>。一个排列中所有逆序的总数称为这个排列的<strong>逆序数</strong>，记作{' '}
          <M>{String.raw`\tau(p_1p_2\cdots p_n)`}</M> 或 <M>{String.raw`\tau(p)`}</M>。用集合的语言写，就是
        </p>
        <Eq>{String.raw`\tau(p_1p_2\cdots p_n)=\#\{(i,j)\mid 1\le i<j\le n,\ p_i>p_j\}.`}</Eq>
        <p>
          其中 <M>{String.raw`\#`}</M> 表示集合中元素的个数。逆序数最小是 0，此时排列就是标准排列{' '}
          <M>{String.raw`12\cdots n`}</M>；最大是 <M>{String.raw`\dfrac{n(n-1)}{2}`}</M>，在完全倒序的排列{' '}
          <M>{String.raw`n,n-1,\ldots,1`}</M> 处取到。
        </p>
      </Definition>

      <p>
        数逆序数有一个原则：<strong>选一种数法，从头用到尾</strong>，保证每个逆序对恰好被数一次。常用的两种数法：
      </p>
      <ul>
        <li>
          <strong>从左到右</strong>：对每个位置上的数，数它前面有几个比它大的数，再把这些个数相加。因为逆序对{' '}
          <M>{String.raw`(p_i,p_j)`}</M> 的两个数中 <M>{String.raw`p_j`}</M>{' '}
          在右边，所以它会在数到 <M>{String.raw`p_j`}</M> 时被数到一次。
        </li>
        <li>
          <strong>从右到左</strong>：对每个位置上的数，数它后面有几个比它小的数，再把这些个数相加。这时每个逆序对在左端的{' '}
          <M>{String.raw`p_i`}</M> 处被数到一次。
        </li>
      </ul>
      <p>
        两种数法只选一种使用，不要一边数「前面比它大的」、一边又数「后面比它小的」，否则同一个逆序对会被重复计算。另外，逆序对不一定是相邻的两个数；不要只数相邻的下降。
      </p>

      <p>
        以 <M>{String.raw`3\ 1\ 4\ 2`}</M> 为例，逆序对为 <M>{String.raw`(3,1),(3,2),(4,2)`}</M>，所以{' '}
        <M>{String.raw`\tau(3142)=3`}</M>。用两种数法核对：
      </p>
      <ul>
        <li>
          从左到右：3 前面没有比它大的数 → 0；1 前面有 3 → 1；4 前面没有比它大的数 → 0；2 前面有 3、4 → 2；合计{' '}
          <M>{String.raw`0+1+0+2=3`}</M>。
        </li>
        <li>
          从右到左：3 后面有 1、2 两个比它小的数 → 2；1 后面没有 → 0；4 后面有 2 → 1；2 后面没有 → 0；合计{' '}
          <M>{String.raw`2+0+1+0=3`}</M>。
        </li>
      </ul>

      <Figure
        label="图 1.2"
        caption={
          <>
            排列 <M>{String.raw`3\ 1\ 4\ 2`}</M>{' '}
            的三个逆序对与逐项计数。弧线连接的两个数满足「位置在前、数值更大」；下方一行数出每个数右侧比它小的数的个数，相加得{' '}
            <M>{String.raw`\tau(3142)=3`}</M>。
          </>
        }
      >
        <InversionFigure />
      </Figure>

      <p>
        在实验 1.1 里，你可以直接拖动数字，或者点击两个数字交换位置，观察逆序对、逆序数和奇偶性怎样实时变化。建议先自己在纸上数一个排列，再到实验里核对；也可以试试：交换任意两个数，奇偶性是否每次都改变？
      </p>
      <PermutationLab />

      <Definition label="定义 1.1.3" title="奇排列、偶排列与排列的符号">
        <p>
          按照逆序数的奇偶性，排列被分成两类：逆序数为奇数的排列称为<strong>奇排列</strong>；逆序数为偶数的排列称为<strong>偶排列</strong>。排列{' '}
          <M>{String.raw`p`}</M> 的<strong>符号</strong>定义为
        </p>
        <Eq>{String.raw`\operatorname{sgn}(p)=(-1)^{\tau(p)}.`}</Eq>
        <p>
          于是偶排列的符号为 <M>{String.raw`+1`}</M>，奇排列的符号为 <M>{String.raw`-1`}</M>。
        </p>
      </Definition>
      <p>
        标准排列 <M>{String.raw`12\cdots n`}</M> 的逆序数为 0，是偶排列，符号为 <M>{String.raw`+1`}</M>；3 1 4 2
        的逆序数为 3，是奇排列，符号为 <M>{String.raw`-1`}</M>。注意{' '}
        <M>{String.raw`(-1)^{\tau(p)}`}</M>{' '}
        只看 <M>{String.raw`\tau(p)`}</M> 的奇偶，与逆序数的具体大小无关：逆序数为 2 的排列是偶排列，逆序数为 5 的排列是奇排列。
      </p>

      <Example
        label="例 1.1"
        title="求具体排列的逆序数并判断奇偶性"
        tag="基础"
        problem={
          <>
            求排列 <M>{String.raw`5\ 2\ 4\ 1\ 3`}</M> 的逆序数，写出所有逆序对，并判断它是奇排列还是偶排列，写出符号。
          </>
        }
        idea={
          <>
            逆序对可能不相邻，逐个数「后面比它小的数」最不容易漏；最后用逆序对列表核对。
          </>
        }
        solution={
          <>
            <p>从右到左，数每个数后面比它小的数的个数：</p>
            <ul>
              <li>5 后面有 2、4、1、3，共 4 个；</li>
              <li>2 后面有 1，共 1 个；</li>
              <li>4 后面有 1、3，共 2 个；</li>
              <li>1 后面没有比它小的数；3 后面也没有。</li>
            </ul>
            <p>
              因此 <M>{String.raw`\tau(52413)=4+1+2+0+0=7`}</M>。逆序对为
              (5,2)、(5,4)、(5,1)、(5,3)、(2,1)、(4,1)、(4,3)，共 7 个，与逐项计数一致。
            </p>
            <p>
              因为 7 是奇数，所以 5 2 4 1 3 是奇排列，符号为{' '}
              <M>{String.raw`\operatorname{sgn}(52413)=(-1)^7=-1`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            逆序数等于「每个数右侧比它小的数的个数」之和；逆序对列表用来核对，不必写进最终答案，但能有效防漏。
          </>
        }
        pitfall={
          <>
            5 后面比它小的数有 4 个，不要因为 4 比 2 大就漏掉；也不要把「前面比它大的」和「后面比它小的」混用。
          </>
        }
        method={<>逐个数贡献 → 列式相加 → 用逆序对列表核对 → 按奇偶性下结论。</>}
      />

      <h3>三、奇偶排列与对换</h3>
      <p>
        奇偶性不只是给排列贴一个标签。今后我们会反复遇到「交换两个数的位置」这种操作；它对奇偶性的影响，是排列理论中最有用的一条性质，也是下一节行列式「交换两行变号」的根源。
      </p>

      <Definition label="定义 1.1.4" title="对换">
        <p>
          在排列中，把任意两个数的位置交换，其余各数保持不动，称为对排列作一次<strong>对换</strong>；如果交换的是相邻的两个数，称为<strong>相邻对换</strong>。
        </p>
        <p>
          例如，把 3 1 4 2 中的 1 与 2 对换，得到 3 2 4 1，这是一次对换；把 1 与 4
          对换，得到 3 4 1 2，这是相邻对换。
        </p>
      </Definition>

      <Theorem label="定理 1.1.1" title="对换改变排列的奇偶性">
        <p>
          作一次对换，排列的奇偶性一定改变：奇排列变成偶排列，偶排列变成奇排列。更一般地，作{' '}
          <M>{String.raw`m`}</M>{' '}
          次对换后，若 <M>{String.raw`m`}</M> 为奇数，排列的奇偶性与原来相反；若{' '}
          <M>{String.raw`m`}</M> 为偶数，排列的奇偶性与原来相同。
        </p>
        <p>
          <strong>证明</strong> 分两步。
        </p>
        <p>
          <strong>第一步：相邻对换。</strong>设相邻的两个数是 <M>{String.raw`a`}</M>（左）与{' '}
          <M>{String.raw`b`}</M>（右）。对换后，<M>{String.raw`a`}</M>、<M>{String.raw`b`}</M>{' '}
          与排列中其余任何数 <M>{String.raw`c`}</M>{' '}
          的左右位置关系都没有改变——<M>{String.raw`c`}</M>{' '}
          要么在它们左边，要么在它们右边；因此由 <M>{String.raw`c`}</M> 与{' '}
          <M>{String.raw`a`}</M>、<M>{String.raw`b`}</M>{' '}
          构成的逆序对数目不变。唯一改变的是 <M>{String.raw`a`}</M> 与 <M>{String.raw`b`}</M>{' '}
          这一对：若原来 <M>{String.raw`a<b`}</M>，则 <M>{String.raw`(a,b)`}</M>{' '}
          不是逆序，交换后 <M>{String.raw`b`}</M> 在前、<M>{String.raw`a`}</M> 在后，成为逆序，{' '}
          <M>{String.raw`\tau`}</M> 增加 1；若原来 <M>{String.raw`a>b`}</M>，则相反，{' '}
          <M>{String.raw`\tau`}</M> 减少 1。所以相邻对换使 <M>{String.raw`\tau`}</M> 改变{' '}
          <M>{String.raw`\pm 1`}</M>，奇偶性改变。
        </p>
        <p>
          <strong>第二步：一般对换。</strong>设要交换位置 <M>{String.raw`i`}</M> 与位置{' '}
          <M>{String.raw`j`}</M>（<M>{String.raw`i<j`}</M>）上的两个数{' '}
          <M>{String.raw`a=p_i`}</M>、<M>{String.raw`b=p_j`}</M>。先把 <M>{String.raw`a`}</M>{' '}
          一步步向右移动，与相邻数对换 <M>{String.raw`j-i`}</M> 次，它就到达位置{' '}
          <M>{String.raw`j`}</M>，同时 <M>{String.raw`b`}</M> 被挤到位置 <M>{String.raw`j-1`}</M>；再把{' '}
          <M>{String.raw`b`}</M> 向左移动，与相邻数对换 <M>{String.raw`j-1-i`}</M> 次，回到位置{' '}
          <M>{String.raw`i`}</M>。这样一共用了{' '}
          <M>{String.raw`(j-i)+(j-1-i)=2(j-i)-1`}</M>{' '}
          次相邻对换，是奇数次，而最终结果恰好只是交换了 <M>{String.raw`a`}</M> 与{' '}
          <M>{String.raw`b`}</M>。由第一步，每作一次相邻对换奇偶性改变一次，奇数次后奇偶性改变。
        </p>
        <p>证毕。</p>
      </Theorem>

      <p>
        这里要区分两件事：<strong>奇偶性改变</strong>不等于<strong>逆序数只改变 1</strong>。一般对换会同时改变被交换的两个数与中间各数之间的逆序关系，逆序数的改变量可能很大。例如 4 3 2 1 的{' '}
        <M>{String.raw`\tau=6`}</M>，交换 4 与 1 得 1 3 2 4，<M>{String.raw`\tau=1`}</M>，改变了{' '}
        <M>{String.raw`-5`}</M>；但 <M>{String.raw`-5`}</M>{' '}
        是奇数，奇偶性仍然改变。只有相邻对换才保证 <M>{String.raw`\tau`}</M> 恰好改变{' '}
        <M>{String.raw`\pm 1`}</M>。
      </p>

      <Corollary label="推论 1.1.1" title="奇、偶排列各占一半">
        <p>
          当 <M>{String.raw`n\ge 2`}</M> 时，n 阶排列中奇排列与偶排列各有{' '}
          <M>{String.raw`\dfrac{n!}{2}`}</M> 个。
        </p>
        <p>
          <strong>证明</strong> 把 n! 个排列两两配对：排列{' '}
          <M>{String.raw`p_1p_2p_3\cdots p_n`}</M> 与只交换前两个数得到的{' '}
          <M>{String.raw`p_2p_1p_3\cdots p_n`}</M>{' '}
          配成一对。因为 <M>{String.raw`n\ge 2`}</M>{' '}
          时同一对中的两个排列不同，而且每一对恰好出现一次。由定理 1.1.1，每对中两个排列奇偶性相反，所以每对恰有一个奇排列和一个偶排列。因此奇、偶排列各有{' '}
          <M>{String.raw`n!/2`}</M> 个。
        </p>
        <p>
          当 n=1 时只有一个排列 1，它是偶排列；所以条件 <M>{String.raw`n\ge 2`}</M> 不能省。
        </p>
      </Corollary>

      <Insight title="为什么奇偶性是排列自身的属性">
        <p>
          把一个排列用对换变成标准排列，不管怎么换，如果用了 m 次对换，那么由定理 1.1.1，原排列的奇偶性由 m
          的奇偶决定：m 为偶数时原排列是偶排列，m 为奇数时原排列是奇排列。因此「把排列变到标准排列所需对换次数的奇偶性」是确定的，它恰好等于{' '}
          <M>{String.raw`\tau`}</M> 的奇偶性。这也说明，为什么可以用{' '}
          <M>{String.raw`(-1)^{\tau}`}</M> 给排列定符号而不必担心「数法不同、符号不同」。
        </p>
      </Insight>

      <h3>四、例题：特殊排列的通式与对换</h3>
      <p>
        考试中，逆序数常以两种面貌出现：给一个具体排列直接求；或者给一个带 n 的特殊排列，求逆序数通式、判断奇偶性。前者靠「不重不漏」，后者靠「分块计数」。下面三道例题分别处理两种特殊排列和一次对换。
      </p>

      <Example
        label="例 1.2"
        title="两块升序的排列（n+1,…,2n,1,…,n）"
        tag="期中风格"
        problem={
          <>
            设 n 为正整数，求排列 <M>{String.raw`n+1,n+2,\ldots,2n,1,2,\ldots,n`}</M>{' '}
            的逆序数，并判断它的奇偶性。
          </>
        }
        idea={
          <>
            排列分成两块，每块内部都是升序；逆序只可能发生在「前一块的数」与「后一块的数」之间。
          </>
        }
        solution={
          <>
            <p>
              把排列写成两块：前一块是 <M>{String.raw`n+1,n+2,\ldots,2n`}</M>（n 个数，升序），后一块是{' '}
              <M>{String.raw`1,2,\ldots,n`}</M>（n 个数，升序）。块内没有逆序。
            </p>
            <p>
              前一块的每个数都大于后一块的每个数，并且位置都在后一块之前，所以前一块的每个数与后一块的每个数都构成逆序对。这样的数对共有{' '}
              <M>{String.raw`n\cdot n=n^2`}</M> 对，故
            </p>
            <Eq>{String.raw`\tau=n^2.`}</Eq>
            <p>
              因此 <M>{String.raw`\operatorname{sgn}=(-1)^{n^2}=(-1)^n`}</M>：n 为奇数时是奇排列，n
              为偶数时是偶排列。例如 n=3 时，排列 4 5 6 1 2 3 的逆序数为 9；n=4 时，排列 5 6 7 8 1 2 3 4
              的逆序数为 16，是偶排列。
            </p>
          </>
        }
        keyPoint={
          <>
            块内有序、块间全逆序：<M>{String.raw`n^2`}</M> 来自 <M>{String.raw`n\times n`}</M>{' '}
            个数对，而不是 <M>{String.raw`n(n-1)/2`}</M>。
          </>
        }
        pitfall={
          <>
            不要在块内再数逆序（块内是升序）；也不要把「跨块数对总数 n×n」误算成 n(n−1)/2。
          </>
        }
        method={<>先分段，判断每段单调性；再数「前段每个数后面有几个后段的数比它小」，逐项相加或直接相乘。</>}
      />

      <Example
        label="例 1.3"
        title="偶数升序接奇数升序：通式与偶排列条件"
        tag="期中风格"
        problem={
          <>
            设 n 为正整数，求排列 <M>{String.raw`2,4,\ldots,2n,1,3,\ldots,2n-1`}</M>{' '}
            的逆序数；并问 n 满足什么条件时，它是偶排列？
          </>
        }
        idea={
          <>
            前一块是偶数升序，后一块是奇数升序；对偶数 <M>{String.raw`2k`}</M>{' '}
            只需数后一块中比它小的奇数有多少个，再对 k 求和。
          </>
        }
        solution={
          <>
            <p>
              前一块 <M>{String.raw`2,4,\ldots,2n`}</M> 与后一块 <M>{String.raw`1,3,\ldots,2n-1`}</M>{' '}
              内部都是升序，块内无逆序。
            </p>
            <p>
              固定前一块中的偶数 <M>{String.raw`2k`}</M>（<M>{String.raw`k=1,2,\ldots,n`}</M>）。它在整个排列中位于后一块所有奇数的前面；后一块中比{' '}
              <M>{String.raw`2k`}</M> 小的奇数是 <M>{String.raw`1,3,\ldots,2k-1`}</M>，共 k 个。因此偶数{' '}
              <M>{String.raw`2k`}</M> 贡献 k 个逆序。对 k 求和：
            </p>
            <Eq>{String.raw`\tau=1+2+\cdots+n=\frac{n(n+1)}{2}.`}</Eq>
            <p>
              要判断奇偶性，按 n 除以 4 的余数分类（<M>{String.raw`q`}</M> 为整数）：
            </p>
            <ul>
              <li>
                n=4q 时，<M>{String.raw`\tau=2q(4q+1)`}</M> 为偶数；
              </li>
              <li>
                n=4q+1 时，<M>{String.raw`\tau=(4q+1)(2q+1)`}</M> 为奇数；
              </li>
              <li>
                n=4q+2 时，<M>{String.raw`\tau=(2q+1)(4q+3)`}</M> 为奇数；
              </li>
              <li>
                n=4q+3 时，<M>{String.raw`\tau=(4q+3)(2q+2)`}</M> 为偶数。
              </li>
            </ul>
            <p>
              所以当 <M>{String.raw`n\equiv 0`}</M> 或 <M>{String.raw`3\pmod 4`}</M>{' '}
              时，排列是偶排列；当 <M>{String.raw`n\equiv 1`}</M> 或 <M>{String.raw`2\pmod 4`}</M>{' '}
              时，是奇排列。例如 n=3 时，排列 2 4 6 1 3 5 的逆序数为 6，是偶排列；n=4 时，排列 2 4 6 8 1 3 5 7
              的逆序数为 10，也是偶排列；n=1 时，排列 2 1 的逆序数为 1，是奇排列。
            </p>
          </>
        }
        keyPoint={
          <>
            偶数 <M>{String.raw`2k`}</M> 的贡献是 k 而不是 n；总逆序数是等差数列{' '}
            <M>{String.raw`1+2+\cdots+n`}</M>。奇偶性要按 n 除以 4 的余数分类，不能只看 n 的奇偶。
          </>
        }
        pitfall={
          <>
            只按 n 的奇偶下结论会出错：n=1 与 n=3 一奇一偶，n=2 与 n=4 也一奇一偶。一律按{' '}
            <M>{String.raw`n\bmod 4`}</M> 讨论。
          </>
        }
        method={<>分块 → 块内无逆序 → 每个元素贡献 → 求和化简 → 按 n mod 4 讨论奇偶性。</>}
      />

      <Example
        label="例 1.4"
        title="一次对换改变了多少逆序"
        tag="理解"
        problem={
          <>
            已知排列 4 3 2 1 的逆序数为 6。
            <ol className="steps">
              <li>把 4 与 1 对换，得到排列 1 3 2 4，求它的逆序数，并验证奇偶性改变；</li>
              <li>这次对换使逆序数改变了多少？是否与「一次对换改变奇偶性」矛盾？</li>
              <li>如果只用相邻对换把 4 3 2 1 变成标准排列 1 2 3 4，至少需要多少次？</li>
            </ol>
          </>
        }
        idea={
          <>
            第 (1) 问直接数；第 (2) 问对照定理，注意「奇偶性改变」不等于「逆序数只变 1」；第 (3) 问利用相邻对换每次只让{' '}
            <M>{String.raw`\tau`}</M> 改变 <M>{String.raw`\pm 1`}</M>。
          </>
        }
        solution={
          <>
            <p>
              (1) 1 3 2 4 中只有 <M>{String.raw`(3,2)`}</M> 一个逆序对，所以{' '}
              <M>{String.raw`\tau(1324)=1`}</M>，是奇排列；而 <M>{String.raw`\tau(4321)=6`}</M>，是偶排列。奇偶性确实改变。
            </p>
            <p>
              (2) 逆序数从 6 变成 1，改变了 <M>{String.raw`1-6=-5`}</M>。这不矛盾。定理 1.1.1
              只断言奇偶性改变，即改变量是奇数；它并没有说改变量一定是{' '}
              <M>{String.raw`\pm 1`}</M>。事实上，把位置 1 与位置 4 上的数对换，可按「把 4 向右移 3 次、再把 1 向左移 2
              次」实现，共 <M>{String.raw`2(4-1)-1=5`}</M>{' '}
              次相邻对换；每个相邻对换使 <M>{String.raw`\tau`}</M> 变化{' '}
              <M>{String.raw`\pm 1`}</M>，所以总变化量是奇数，这里恰好是{' '}
              <M>{String.raw`-5`}</M>。
            </p>
            <p>
              (3) 相邻对换每作一次，<M>{String.raw`\tau`}</M> 只改变{' '}
              <M>{String.raw`\pm 1`}</M>。4 3 2 1 的 <M>{String.raw`\tau=6`}</M>
              ，要变到标准排列的 <M>{String.raw`\tau=0`}</M>，至少需要 6
              次；而用相邻对换把逆序逐个消去（例如冒泡排序）确实可以 6 次完成。所以至少需要 6 次相邻对换。
            </p>
            <p>
              顺便注意：如果允许任意对换，4 3 2 1 可以只用 2 次对换变成标准排列——先交换 4 与 1 得 1 3 2 4，再交换 3 与 2
              得 1 2 3 4。2 是偶数，而原排列的 <M>{String.raw`\tau=6`}</M>{' '}
              也是偶数；所需对换次数的奇偶性仍与 <M>{String.raw`\tau`}</M>{' '}
              的奇偶性一致。所以题目问「至少几次」时，一定要看清是「相邻对换」还是「任意对换」。
            </p>
          </>
        }
        keyPoint={
          <>
            对换改变奇偶性；相邻对换使 <M>{String.raw`\tau`}</M> 恰好改变{' '}
            <M>{String.raw`\pm 1`}</M>；非相邻对换可使 <M>{String.raw`\tau`}</M>{' '}
            改变任意奇数（如 <M>{String.raw`-5`}</M>）。
          </>
        }
        pitfall={
          <>
            把「对换改变奇偶性」理解成「逆序数改变 1」；或把「任意对换」与「相邻对换」的最少次数混为一谈。
          </>
        }
        method={
          <>
            验证奇偶性用定理；需要具体逆序数时重新数；从当前排列到标准排列的最少相邻对换次数等于{' '}
            <M>{String.raw`\tau`}</M>。
          </>
        }
      />

      <ExamNote title="特殊排列与对换：步骤分在哪里">
        <p>
          <strong>看到什么信号 → 用什么方法。</strong>题干出现「n 阶排列」「求逆序数通式」，先分段：每段是否升序或降序？块内有序时只数块间贡献；题干出现「判断奇偶性」「为偶排列的条件」，先把{' '}
          <M>{String.raw`\tau`}</M>{' '}
          化简成 n 的表达式，再按 n 的奇偶或 n 除以 4 的余数分类，最后明确写出「<M>{String.raw`\tau`}</M> 为偶数 ⇔ …」。
        </p>
        <p>
          <strong>步骤分在哪里。</strong>通式题不能只写答案：要写出「每个元素贡献多少」或「块间有 n×n
          对」的理由，再求和；奇偶性题要写出分类依据。只写结论，过程分会被扣掉。
        </p>
        <p>
          <strong>对换题的两个坑。</strong>一是把「对换改变奇偶性」记成「逆序数改变 1」；二是没看清题目问的是「相邻对换」还是「任意对换」。只问奇偶性时直接用定理；问具体逆序数时重新数或分析改变量。
        </p>
      </ExamNote>

      <Pitfall title="本节最容易丢分的三件事">
        <ul>
          <li>
            <strong>重数或漏数。</strong>数逆序时固定一种方向，逐个数贡献；不要只数相邻的逆序，也不要左右开弓。
          </li>
          <li>
            <strong>把「逆序数」与「逆序数奇偶性」混为一谈。</strong>
            <M>{String.raw`\tau=3`}</M> 与 <M>{String.raw`\tau=5`}</M>{' '}
            都是奇排列，但逆序数不同；比较排列的奇偶性只看奇偶，不看大小。
          </li>
          <li>
            <strong>忘记条件。</strong>「奇偶排列各占一半」要求 <M>{String.raw`n\ge 2`}</M>
            ；通式题要注明 n 的取值范围（如 n 为正整数）。
          </li>
        </ul>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          排列与逆序数看起来像组合数学的小游戏，但它们马上要承担本章最关键的工作：<strong>给行列式的每一项定符号</strong>。下一节你会看到，n
          阶行列式的定义就是「从每行每列各取一个元素相乘，再乘上{' '}
          <M>{String.raw`(-1)^{\tau(p)}`}</M> 后求和」。
        </p>
        <p>
          再往后，§1.3 里「交换行列式的两行，行列式变号」，本质上就是这里的一次对换改变排列的奇偶性；§1.4
          按行（列）展开、§1.5 克拉默法则，也会反复用到排列的符号规则。到了第二章，这张数表会被叫作矩阵，行列式记作{' '}
          <M>{String.raw`|A|`}</M>；排列的奇偶性还会在矩阵可逆性、特征值等判定中再次出现。现在多花的几分钟，会在后面省下很多力气。
        </p>
        <p>
          下一节，我们就把排列的符号装进行列式：先算二阶、三阶，再把这条规则推广到 n 阶。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            n 阶全排列共有 <M>{String.raw`n!`}</M> 个；标准排列 <M>{String.raw`12\cdots n`}</M>{' '}
            的逆序数为 0，是偶排列。
          </>,
          <>
            逆序对是「位置在前、数值更大」的数对。数逆序数时固定用「每个数前面比它大的个数」或「每个数后面比它小的个数」逐项相加，不重不漏。
          </>,
          <>
            奇偶性由 <M>{String.raw`\tau`}</M> 的奇偶决定；排列 p 的符号是{' '}
            <M>{String.raw`\operatorname{sgn}(p)=(-1)^{\tau(p)}`}</M>。
          </>,
          <>
            一次对换改变奇偶性；相邻对换使 <M>{String.raw`\tau`}</M> 恰好改变{' '}
            <M>{String.raw`\pm 1`}</M>；连续对换 m 次，m 为奇数时奇偶性相反，m
            为偶数时奇偶性相同。n≥2 时奇、偶排列各有{' '}
            <M>{String.raw`n!/2`}</M> 个。
          </>,
          <>
            特殊排列先分块、再数跨块贡献；奇偶性常需按 n 除以 4 的余数分类讨论。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §1.1"
        title="五个小问题，检查排列这一关过了没有"
        intro={<>先独立完成，再提交；解析会给出关键步骤与易错点。</>}
        questions={questions}
      />
    </>
  );
}
