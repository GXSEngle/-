import {
  BigQuestion,
  Connection,
  Corollary,
  Example,
  ExamNote,
  Figure,
  Insight,
  KeyTakeaway,
  Pitfall,
  Theorem,
} from '@/components/textbook/Blocks';
import { RowOpGeometryFigure } from '@/components/figures/ch1-s3-row-ops';
import { SplitGeometryFigure } from '@/components/figures/ch1-s3-split';
import { PropertyLab } from '@/components/interactive/PropertyLab';
import { SplitLab } from '@/components/interactive/SplitLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import { Eq, M } from '@/components/ui/Tex';

export function Section3() {
  return (
    <>
      <BigQuestion label="先想一个问题">
        一个 10 阶行列式，按 §1.2 的定义要算 <M>{String.raw`10! = 3{,}628{,}800`}</M>{' '}
        项，每一项还要判断符号。如果每道题都从定义出发硬算，一张卷子恐怕做不完。有没有一种办法，
        几乎不做乘法，只做几步“变形”，就把一个高阶行列式算出来？
      </BigQuestion>

      <p>
        §1.2 把行列式的定义讲清楚了：<M>{String.raw`n`}</M> 阶行列式是 <M>{String.raw`n!`}</M>{' '}
        项带符号的和。定义是根，但直接拿它计算，代价随阶数爆炸：4 阶 24 项，5 阶 120 项，10
        阶三百六十多万项。真正让行列式变得好算的，是它的<strong>性质</strong>：行列式对每一行（每一列）分别是“线性”的，
        交换、倍乘、倍加这些操作对值的影响完全确定。于是我们可以像解方程一样，把复杂的行列式变形为三角形，
        或者一眼识别出成比例、行和相等等结构，把计算量降下来。换句话说，把其余各行固定，行列式可以看成某一行的函数；
        行一变，值就按确定的规律跟着变。
      </p>
      <p>
        这一节要做三件事。第一，从二阶的逐条验算出发，归纳出五条性质，并说清它们为什么成立、几何上是什么意思；
        第二，得到几条常用推论，特别是“成比例行（列）为零”，以及两个容易混淆的警告{' '}
        <M>{String.raw`|kA| = k^n|A|`}</M> 与 <M>{String.raw`|A+B| \ne |A| + |B|`}</M>；第三，用这些性质解决考场上的几类问题：
        化三角形、行列和相等、按行（列）拆分，以及构造比例行（列）的特殊结构。
      </p>
      <p>
        读的时候请始终带着一个问题：<strong>这一步用了哪条性质？</strong>
        把性质写在等号旁边，既能防止用错，也是大题步骤分的来源。为书写方便，下面把 <M>n</M>{' '}
        阶行列式对应的数表记作 <M>A</M>，行列式记作 <M>{String.raw`|A|`}</M> 或{' '}
        <M>{String.raw`\det A`}</M>；矩阵的加法、乘法等运算第二章才会正式学，这里只借用记号。
      </p>

      {/* ------------------------------------------------------------------ */}
      {/* 一、二阶验算与几何直觉                                             */}
      {/* ------------------------------------------------------------------ */}

      <h3>一、先看二阶：五条性质从哪里来</h3>
      <p>
        先不谈 <M>n</M> 阶。二阶行列式只有两项，五条性质都可以直接验算。这些验算不是一般证明，
        但它们告诉我们性质在说什么，也提示了 <M>n</M> 阶时该怎样证明。
      </p>
      <p>
        设 <M>{String.raw`D = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc`}</M>。
        把五种操作逐个用在 <M>D</M> 上：
      </p>
      <ul>
        <li>
          转置：<M>{String.raw`\begin{vmatrix} a & c \\ b & d \end{vmatrix} = ad - cb = ad - bc = D`}</M>。
        </li>
        <li>
          交换两行：<M>{String.raw`\begin{vmatrix} c & d \\ a & b \end{vmatrix} = cb - da = -(ad - bc) = -D`}</M>。
        </li>
        <li>
          第一行乘 <M>k</M>：<M>{String.raw`\begin{vmatrix} ka & kb \\ c & d \end{vmatrix}`}</M>{' '}
          <M>{String.raw`= kad - kbc`}</M> <M>{String.raw`= k(ad - bc) = kD`}</M>。
        </li>
        <li>
          第一行加上第二行的 <M>k</M> 倍：
          <Eq>{String.raw`\begin{vmatrix} a+kc & b+kd \\ c & d \end{vmatrix} = (a+kc)d - (b+kd)c = ad + kcd - bc - kcd = ad - bc = D,`}</Eq>
          <M>{String.raw`+kcd`}</M> 与 <M>{String.raw`-kcd`}</M> 正好抵消，值不变。
        </li>
        <li>
          拆第一行：若第一行为 <M>{String.raw`(\alpha+\alpha',\ \beta+\beta')`}</M>，则
          <Eq>{String.raw`\begin{vmatrix} \alpha+\alpha' & \beta+\beta' \\ c & d \end{vmatrix} = (\alpha+\alpha')d - (\beta+\beta')c = (\alpha d - \beta c) + (\alpha' d - \beta' c),`}</Eq>
          右边正是把第一行分别换成 <M>{String.raw`(\alpha,\beta)`}</M> 与{' '}
          <M>{String.raw`(\alpha',\beta')`}</M> 所得两个行列式之和。
        </li>
      </ul>
      <p>
        列的情形也一样。例如把第二列的 <M>k</M> 倍加到第一列：
      </p>
      <Eq>{String.raw`\begin{vmatrix} a+kb & b \\ c+kd & d \end{vmatrix} = (a+kb)d - b(c+kd) = ad + kbd - bc - kbd = ad - bc = D.`}</Eq>
      <p>
        后面会看到这不是巧合：转置不改变行列式，行与列在行列式里地位相同。
      </p>

      <p>
        为什么这些结论值得信？先看一个便于记忆的几何图像（以二阶为例）。把两行看成从原点出发的两个向量{' '}
        <M>{String.raw`r_1 = (a,b)`}</M>、<M>{String.raw`r_2 = (c,d)`}</M>；二阶行列式{' '}
        <M>{String.raw`ad - bc`}</M> 正是以它们为邻边的平行四边形的有向面积（§1.2
        已经用列向量看过同一件事）。于是五条性质都有了画面：
      </p>
      <ul>
        <li>
          <strong>交换两行</strong>：两个向量还是那两个，只是先后顺序互换；平行四边形作为一个图形没有变，
          但从 <M>{String.raw`r_1`}</M> 转向 <M>{String.raw`r_2`}</M>{' '}
          的绕行方向反了，所以面积数值不变、符号相反。
        </li>
        <li>
          <strong>某行乘 <M>k</M></strong>：一条邻边伸缩为 <M>k</M> 倍，面积变为 <M>k</M>{' '}
          倍；<M>{String.raw`k \lt 0`}</M> 时方向翻转，这个符号已经包含在 <M>k</M> 里。
        </li>
        <li>
          <strong>某行加另一行的 <M>k</M> 倍</strong>：例如 <M>{String.raw`r_1 \mapsto r_1 + k r_2`}</M>；
          以 <M>{String.raw`r_2`}</M> 为底，<M>{String.raw`r_1`}</M> 与 <M>{String.raw`r_1 + k r_2`}</M>{' '}
          的“高”相同，面积不变——这就是剪切。
        </li>
        <li>
          <strong>拆分</strong>：固定 <M>{String.raw`r_2`}</M> 作底，把 <M>{String.raw`r_1`}</M>{' '}
          分成 <M>{String.raw`\alpha + \beta`}</M>；高相加，面积相加。
        </li>
        <li>
          <strong>转置</strong>：把两行写成两列。行向量张成的平行四边形与列向量张成的平行四边形，
          有向面积相同（二阶时都是 <M>{String.raw`ad - bc`}</M>）；这是行列式对行、列一视同仁的根源。
        </li>
      </ul>

      <Figure
        label="图 1.6"
        caption={
          <>
            行变换的几何意义（以二阶的行向量为例）。(a) 交换两行：同一个平行四边形，绕行方向相反，行列式由 5
            变为 −5。(b) 倍加：把 <M>{String.raw`r_1`}</M> 换成 <M>{String.raw`r_1 + r_2`}</M>，底{' '}
            <M>{String.raw`r_2`}</M> 与高都不变，面积仍为 4（虚线为原平行四边形，实线为倍加后）。
          </>
        }
      >
        <RowOpGeometryFigure />
      </Figure>

      <p>
        高维没有这样直观的“面积”图，但上面的每一条在 <M>n</M> 阶都有严格的代数证明，而且证明只用到一件事：
        定义中的每一项从每一行、每一列各取一个元素。下面先陈述性质，再说明证明思路。
      </p>

      {/* ------------------------------------------------------------------ */}
      {/* 二、五条性质                                                       */}
      {/* ------------------------------------------------------------------ */}

      <h3>二、五条性质（定理 1.3.1）</h3>

      <Theorem label="定理 1.3.1" title="行列式在行（列）变换下的五条性质">
        <p>
          设 <M>{String.raw`n \ge 2`}</M>，<M>{String.raw`D = |A|`}</M> 是 <M>n</M> 阶行列式，
          <M>{String.raw`r_i`}</M> 表示第 <M>i</M> 行，<M>{String.raw`c_j`}</M> 表示第{' '}
          <M>j</M> 列。则：
        </p>
        <ol>
          <li>
            <strong>转置不变</strong>：把行与列互换，行列式的值不变，即{' '}
            <M>{String.raw`|A^{T}| = |A|`}</M>。
          </li>
          <li>
            <strong>交换变号</strong>：交换第 <M>i</M>、<M>j</M> 两行（<M>{String.raw`i \ne j`}</M>），行列式变号。
          </li>
          <li>
            <strong>倍乘提出</strong>：用数 <M>k</M> 乘第 <M>i</M> 行的每个元素，行列式等于{' '}
            <M>{String.raw`kD`}</M>；反过来，第 <M>i</M> 行有公因子 <M>k</M> 时可以提出 <M>k</M>。
          </li>
          <li>
            <strong>倍加不变</strong>：把第 <M>j</M> 行的 <M>k</M> 倍加到第 <M>i</M> 行（
            <M>{String.raw`i \ne j`}</M>），行列式的值不变，即 <M>{String.raw`r_i \leftarrow r_i + k r_j`}</M>{' '}
            不改变行列式。
          </li>
          <li>
            <strong>按行拆分</strong>：若第 <M>i</M> 行是两个行向量之和，即{' '}
            <M>{String.raw`r_i = \alpha + \beta`}</M>，则 <M>D</M> 等于两个行列式之和：第{' '}
            <M>i</M> 行分别为 <M>{String.raw`\alpha`}</M>、<M>{String.raw`\beta`}</M>，其余各行不变。
          </li>
        </ol>
        <Eq>{String.raw`r_i \leftrightarrow r_j:\ D' = -D; \qquad r_i \leftarrow k r_i:\ D' = kD; \qquad r_i \leftarrow r_i + k r_j\ (i \ne j):\ D' = D.`}</Eq>
        <p>
          若记 <M>{String.raw`\alpha = (\alpha_1,\dots,\alpha_n)`}</M>、
          <M>{String.raw`\beta = (\beta_1,\dots,\beta_n)`}</M>，拆的是第 1 行时可写成
        </p>
        <Eq>{String.raw`\begin{vmatrix} \alpha+\beta \\ r_2 \\ \vdots \\ r_n \end{vmatrix} = \begin{vmatrix} \alpha \\ r_2 \\ \vdots \\ r_n \end{vmatrix} + \begin{vmatrix} \beta \\ r_2 \\ \vdots \\ r_n \end{vmatrix};`}</Eq>
        <p>
          拆第 <M>i</M> 行时，把 <M>{String.raw`\alpha+\beta`}</M> 放在第 <M>i</M> 行的位置，其余行照抄。
        </p>
        <p>
          <strong>列版本</strong>：交换两列、某列乘 <M>k</M>、某列加另一列的 <M>k</M> 倍、某列拆成两组数之和，
          结论完全相同。下面会说明，行与列的对称性来自“转置不变”。
        </p>
      </Theorem>

      <Insight title="为什么对 n 阶也成立">
        <p>
          二阶验算只说明“在 <M>{String.raw`n=2`}</M> 时对”。<M>n</M> 阶的一般情形，仍然回到 §1.2 的定义：
        </p>
        <Eq>{String.raw`D = \sum_{p_1p_2\cdots p_n} (-1)^{\tau(p_1p_2\cdots p_n)} a_{1p_1}a_{2p_2}\cdots a_{np_n}.`}</Eq>
        <p>
          关键是：<strong>每一项从每一行恰好取一个元素，从每一列也恰好取一个元素</strong>。逐条看：
        </p>
        <ul>
          <li>
            <strong>倍乘</strong>：每一项中来自第 <M>i</M> 行的因子是 <M>{String.raw`a_{i p_i}`}</M>，
            第 <M>i</M> 行乘 <M>k</M> 后变成 <M>{String.raw`k a_{i p_i}`}</M>，所以每一项都多一个因子{' '}
            <M>k</M>，提出 <M>k</M> 即得。
          </li>
          <li>
            <strong>拆分</strong>：第 <M>i</M> 行换成 <M>{String.raw`\alpha+\beta`}</M> 后，每一项中来自第{' '}
            <M>i</M> 行的因子为 <M>{String.raw`\alpha_{p_i}+\beta_{p_i}`}</M>；把乘积按分配律展开，
            正好分成“取 <M>{String.raw`\alpha`}</M>”与“取 <M>{String.raw`\beta`}</M>”两半，分别就是两个行列式。
          </li>
          <li>
            <strong>交换</strong>：交换第 <M>i</M>、<M>j</M> 行后，原来取{' '}
            <M>{String.raw`a_{i p_i}`}</M> 与 <M>{String.raw`a_{j p_j}`}</M> 的位置互换。把排列{' '}
            <M>{String.raw`p`}</M> 中第 <M>i</M>、<M>j</M> 个位置上的数对换，得到新排列{' '}
            <M>{String.raw`p'`}</M>；由 §1.1 的结论，一次对换改变奇偶性，所以符号反号；逐项配对得{' '}
            <M>{String.raw`D' = -D`}</M>。
          </li>
          <li>
            <strong>两行相同 ⇒ 0</strong>：若两行相同，交换它们后数表没有变，但按上一条值应变为相反数，
            所以 <M>{String.raw`D = -D`}</M>，即 <M>{String.raw`D = 0`}</M>。
          </li>
          <li>
            <strong>倍加</strong>：把 <M>{String.raw`r_i`}</M> 换成 <M>{String.raw`r_i + k r_j`}</M>，
            由拆分性质等于“原行列式”加上“第 <M>i</M> 行换成 <M>{String.raw`k r_j`}</M> 的行列式”；
            后者由倍乘提出 <M>k</M> 后，是一个第 <M>i</M>、<M>j</M> 行相同的行列式，等于 0。故值不变。
          </li>
          <li>
            <strong>转置</strong>：把行与列互换后，按 §1.2.4“列指标固定”的写法，
            <Eq>{String.raw`|A^{T}| = \sum_{p_1\cdots p_n} (-1)^{\tau(p_1\cdots p_n)} a_{p_1 1}a_{p_2 2}\cdots a_{p_n n},`}</Eq>
            这恰好就是 §1.2.4 中 <M>D</M> 的表达式，所以 <M>{String.raw`|A^{T}| = |A|`}</M>。
          </li>
        </ul>
        <p>
          所以，真正支撑这些性质的是“每一项取遍每行每列各一个元素”这一结构；几何图形只负责提供记忆线索，
          严格性由定义保证。也正因为证明只用到了行、列指标各取一次，下面的推论与计算技巧可以放心使用。
        </p>
      </Insight>

      {/* ------------------------------------------------------------------ */}
      {/* 三、推论与警告                                                     */}
      {/* ------------------------------------------------------------------ */}

      <h3>三、推论与两个警告（推论 1.3.1）</h3>
      <p>
        五条性质派生出一批几乎每次考试都会用到的结论。它们大多可以直接从“两行相同 ⇒ 0”与“某行乘{' '}
        <M>k</M> 可提出 <M>k</M>”得到。
      </p>

      <Corollary label="推论 1.3.1" title="零行、成比例、|kA| 与 |A+B|">
        <ol>
          <li>
            <strong>零行（列）</strong>：若某一行（列）全为 0，则 <M>{String.raw`D = 0`}</M>。
          </li>
          <li>
            <strong>相同或成比例</strong>：若两行（列）相同，或两行（列）成比例，则{' '}
            <M>{String.raw`D = 0`}</M>。
          </li>
          <li>
            <strong>整体数乘</strong>：对 <M>n</M> 阶方阵 <M>A</M>，有{' '}
            <M>{String.raw`|kA| = k^n|A|`}</M>。
          </li>
          <li>
            <strong>矩阵加法不是数乘</strong>：一般 <M>{String.raw`|A+B| \ne |A| + |B|`}</M>。
          </li>
          <li>
            <strong>预告</strong>：第二章将证明 <M>{String.raw`|AB| = |A||B|`}</M>（<M>A</M>、
            <M>B</M> 为同阶方阵）。
          </li>
        </ol>
      </Corollary>

      <p>
        <strong>零行与成比例。</strong>某行全为 0 时，定义中每一项都含该行的一个 0，故{' '}
        <M>{String.raw`D = 0`}</M>（也可看作某行乘 0、提出 0）。两行相同已由交换性质推出；若第{' '}
        <M>i</M> 行是第 <M>j</M> 行的 <M>k</M> 倍，当 <M>{String.raw`k = 0`}</M> 时第{' '}
        <M>i</M> 行为零行；当 <M>{String.raw`k \ne 0`}</M> 时，从第 <M>i</M> 行提出{' '}
        <M>k</M>，剩下两行相同的行列式，值为 0，故原行列式也为 0。列的情形由转置不变得到。
      </p>
      <p>
        <strong>整体数乘。</strong><M>{String.raw`|kA|`}</M> 表示把数表 <M>A</M> 的每一个元素都乘{' '}
        <M>k</M>，也就是每一行都乘 <M>k</M>；逐行提出 <M>k</M>，共提 <M>n</M> 次，所以{' '}
        <M>{String.raw`|kA| = k^n|A|`}</M>。而“某一行乘 <M>k</M>”只提一次，值只乘{' '}
        <M>k</M>。这两个说法一定要分清。
      </p>
      <p>
        <strong>为什么 <M>{String.raw`|A+B|`}</M> 不能直接拆？</strong>取
      </p>
      <Eq>{String.raw`A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}, \qquad A+B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.`}</Eq>
      <p>
        则 <M>{String.raw`|A| = |B| = 0`}</M>，但 <M>{String.raw`|A+B| = 1`}</M>，而{' '}
        <M>{String.raw`|A| + |B| = 0`}</M>。
        原因在于：<M>{String.raw`A+B`}</M> 是两张数表逐元素相加，所有行（列）都参与了，不只是“某一行变成两组数之和”。
        正确的拆分只针对<strong>同一个行列式</strong>的某一行（列）是两组数之和；看到{' '}
        <M>{String.raw`|A+B|`}</M>，先看 <M>A</M>、<M>B</M> 有几列（行）不同、公共列（行）会不会被加倍，不能直接写成{' '}
        <M>{String.raw`|A| + |B|`}</M>。例 1.16 会仔细处理这种情形。
      </p>
      <p>
        <strong>预告 <M>{String.raw`|AB| = |A||B|`}</M>。</strong>第二章会证明：两个同阶方阵乘积的行列式等于行列式的乘积。
        它说明“连续做两个变换”的伸缩倍数等于各自倍数之积，也说明行列式可以把矩阵乘法变成数的乘法。这里先记住结论与条件，
        不要把它和 <M>{String.raw`|A+B|`}</M> 混在一起。
      </p>
      <p>
        顺带说清记号：<M>{String.raw`|A|`}</M> 是一个<strong>数</strong>，<M>A</M> 是一张<strong>数表</strong>；
        <M>{String.raw`|A|`}</M> 不是绝对值。对行列式做行（列）变换时，等号连接的是行列式的值；不要把矩阵记号与行列式记号混写。
      </p>

      {/* ------------------------------------------------------------------ */}
      {/* 例 1.12                                                            */}
      {/* ------------------------------------------------------------------ */}

      <Example
        label="例 1.12"
        title="先看结构，再动笔：哪些行列式直接为 0"
        tag="基础"
        problem={
          <>
            <p>判断下列行列式的值，并说明理由（不必按定义硬算）：</p>
            <ul>
              <li>
                <M>{String.raw`D_1 = \begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 2 & 4 & 6 \end{vmatrix}`}</M>
              </li>
              <li>
                <M>{String.raw`D_2 = \begin{vmatrix} 2 & 1 & 3 \\ 4 & 5 & 6 \\ 2 & 1 & 3 \end{vmatrix}`}</M>
              </li>
              <li>
                <M>{String.raw`D_3 = \begin{vmatrix} 1 & 2 & 1 \\ 3 & 6 & 2 \\ 2 & 4 & 1 \end{vmatrix}`}</M>
              </li>
              <li>
                <M>{String.raw`D_4 = \begin{vmatrix} 1 & 0 & 3 \\ 4 & 0 & 6 \\ 7 & 0 & 9 \end{vmatrix}`}</M>
              </li>
              <li>
                <M>{String.raw`D_5 = \begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{vmatrix}`}</M>{' '}
                （这一题没有现成的比例行，先想一想。）
              </li>
            </ul>
          </>
        }
        idea={
          <>
            前四题直接找零行（列）、相同行（列）、成比例行（列）；第 5 题的行与行成等差数列，
            试着做一次行差，看能否造出相同行。
          </>
        }
        solution={
          <ol className="steps">
            <li>
              <M>{String.raw`D_1 = 0`}</M>：第 3 行 <M>{String.raw`(2,4,6) = 2(1,2,3)`}</M>{' '}
              是第 1 行的 2 倍，两行成比例（推论 1.3.1(2)）。
            </li>
            <li>
              <M>{String.raw`D_2 = 0`}</M>：第 1 行与第 3 行都是 <M>{String.raw`(2,1,3)`}</M>，两行相同。
            </li>
            <li>
              <M>{String.raw`D_3 = 0`}</M>：第 2 列 <M>{String.raw`(2,6,4)^{T} = 2(1,3,2)^{T}`}</M>{' '}
              是第 1 列的 2 倍，两列成比例；由转置不变，列与行有同样的结论。
            </li>
            <li>
              <M>{String.raw`D_4 = 0`}</M>：第 2 列全为 0，是零列。
            </li>
            <li>
              <M>{String.raw`D_5 = 0`}</M>：先作 <M>{String.raw`r_3 \leftarrow r_3 - r_2`}</M>，再作{' '}
              <M>{String.raw`r_2 \leftarrow r_2 - r_1`}</M>；两次都是倍加，值不变：
              <Eq>{String.raw`D_5 = \begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{vmatrix} \xrightarrow{r_3-r_2} \begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 3 & 3 & 3 \end{vmatrix} \xrightarrow{r_2-r_1} \begin{vmatrix} 1 & 2 & 3 \\ 3 & 3 & 3 \\ 3 & 3 & 3 \end{vmatrix} = 0,`}</Eq>
              最后两行相同。注意第一步用的是原来的第 2 行；如果先作{' '}
              <M>{String.raw`r_2 - r_1`}</M>，第 2 行先变成 <M>{String.raw`(3,3,3)`}</M>，再作{' '}
              <M>{String.raw`r_3 - r_2`}</M> 就得不到相同的两行。
            </li>
          </ol>
        }
        keyPoint={
          <>
            看到行列式先扫三样：零行（列）、相同行（列）、成比例行（列）；有就直接写 0 并注明理由。
            没有现成比例关系时，相邻行相减常能造出常数行或相同行；“等差行”是典型的 0 行列式。
          </>
        }
        pitfall={
          <>
            ① 成比例不要求整数倍，<M>{String.raw`-2`}</M> 倍、<M>{String.raw`\tfrac12`}</M>{' '}
            倍都算；也不一定只在行上，列成比例同样为 0。② 用倍加造相同行时，要写清哪一行用哪一行的当前值；
            操作顺序不同，中间矩阵不同。③ <M>{String.raw`D_5`}</M>{' '}
            不是直接成比例，理由不能写“成比例”，要写“倍加后两行相同”。
          </>
        }
        method={
          <>
            “先看后算”：花五秒钟找结构，往往比立刻化三角省一半时间。即使最后要化三角，发现零行或成比例行也能立刻停止。
          </>
        }
      />

      {/* ------------------------------------------------------------------ */}
      {/* 实验 1.4                                                           */}
      {/* ------------------------------------------------------------------ */}

      <p>
        性质不能只背，还要能预判。下面的操作台让你亲手做交换、倍乘与倍加：动手前先猜一猜行列式会怎么变，
        再点一下核对；操作日志会记下每一步的值和所用性质。
      </p>
      <PropertyLab />
      <p>
        做完之后试着回答三个问题：连续交换两次，值为什么回到原样？为什么倍加操作无论做多少次，值都不变？
        只用交换、非零倍乘、倍加，为什么不可能把一个非零行列式变成 0？如果想让行列式变成 0，需要改变矩阵的什么结构？
      </p>

      {/* ------------------------------------------------------------------ */}
      {/* 四、化三角形                                                       */}
      {/* ------------------------------------------------------------------ */}

      <h3>四、化三角形：把行列式变成对角线乘积</h3>
      <p>
        性质最直接、最常用的用途，是把行列式化成三角形。§1.2 已经证明：上（下）三角行列式等于主对角线元素的乘积。
        因此，只要用性质把行列式变成三角形，计算就只剩乘几个数。具体做法可以固定成四步：
      </p>
      <ol className="steps">
        <li>
          <strong>先观察、先提公因子</strong>：看有没有 <M>1</M> 或 <M>{String.raw`-1`}</M>{' '}
          可以放到左上角；若某行（列）有公因子，先提出来把数字变小。
        </li>
        <li>
          <strong>选主元、做交换</strong>：主元就是左上角用来消元的那个非零元素；若左上角是 0 或不够方便，
          交换两行（列）把合适的数换上来；
          每次交换都要在整个行列式前记一个负号。
        </li>
        <li>
          <strong>逐列消元</strong>：用第 1 行把第 1 列下方消成 0，再用第 2 行把第 2 列下方消成 0……
          每一步都用 <M>{String.raw`r_i \leftarrow r_i + k r_j`}</M>（<M>{String.raw`i \ne j`}</M>），值不变；
          注意保持已经出现的 0 不被破坏。
        </li>
        <li>
          <strong>对角线相乘并核对符号</strong>：化到上三角后，<M>{String.raw`D = (-1)^s \times`}</M>{' '}
          主对角线元素之积，其中 <M>s</M> 是交换次数；再核对提公因子、倍乘带来的倍数。
        </li>
      </ol>
      <p>
        两个习惯：只用倍加消元，交换和倍乘单独“记账”；如果某一列除了已消部分外全为 0，说明找不到非零主元，
        行列式为 0，可以停笔并说明理由。下面先看一个标准例题。
      </p>

      <Example
        label="例 1.13"
        title="化三角形：交换、倍加与符号记录"
        tag="基础"
        problem={
          <>
            <p>计算 4 阶行列式</p>
            <Eq>{String.raw`D = \begin{vmatrix} 2 & 3 & 3 & 3 \\ 1 & 1 & 2 & 0 \\ -1 & 2 & 3 & 3 \\ 3 & 3 & -2 & 3 \end{vmatrix}.`}</Eq>
          </>
        }
        idea={
          <>
            第 2 行第 1 列是 1，把它换到左上角正合适：交换 <M>{String.raw`r_1`}</M> 与{' '}
            <M>{String.raw`r_2`}</M>（记一次负号），再用第 1 行把第 1 列其余元素消成 0。之后每一步都只做倍加，
            值不变，但要把“倍加”与“交换”分开记账。
          </>
        }
        solution={
          <>
            <Eq>{String.raw`\begin{aligned}
D &= \begin{vmatrix} 2 & 3 & 3 & 3 \\ 1 & 1 & 2 & 0 \\ -1 & 2 & 3 & 3 \\ 3 & 3 & -2 & 3 \end{vmatrix}
\xrightarrow{r_1 \leftrightarrow r_2} -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 2 & 3 & 3 & 3 \\ -1 & 2 & 3 & 3 \\ 3 & 3 & -2 & 3 \end{vmatrix} \\
&= -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 2 & 3 & 3 & 3 \\ -1 & 2 & 3 & 3 \\ 3 & 3 & -2 & 3 \end{vmatrix}
\xrightarrow{\substack{r_2 - 2r_1 \\ r_3 + r_1 \\ r_4 - 3r_1}} -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 0 & 1 & -1 & 3 \\ 0 & 3 & 5 & 3 \\ 0 & 0 & -8 & 3 \end{vmatrix} \\
&= -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 0 & 1 & -1 & 3 \\ 0 & 3 & 5 & 3 \\ 0 & 0 & -8 & 3 \end{vmatrix}
\xrightarrow{r_3 - 3r_2} -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 8 & -6 \\ 0 & 0 & -8 & 3 \end{vmatrix} \\
&= -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 8 & -6 \\ 0 & 0 & -8 & 3 \end{vmatrix}
\xrightarrow{r_4 + r_3} -\begin{vmatrix} 1 & 1 & 2 & 0 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 8 & -6 \\ 0 & 0 & 0 & -3 \end{vmatrix} \\
&= -\bigl(1 \cdot 1 \cdot 8 \cdot (-3)\bigr) = 24.
\end{aligned}`}</Eq>
            <p>
              说明：第一步交换 <M>{String.raw`r_1 \leftrightarrow r_2`}</M>，行列式前出现负号；
              后续操作都是倍加，值不变。最后得到上三角行列式，对角线乘积为{' '}
              <M>{String.raw`1 \cdot 1 \cdot 8 \cdot (-3) = -24`}</M>，再乘交换产生的{' '}
              <M>{String.raw`-1`}</M>，得 <M>{String.raw`D = 24`}</M>。
            </p>
            <p>
              注意最后一步 <M>{String.raw`r_4 + r_3`}</M> 用的是<strong>已经更新过</strong>的第 3 行{' '}
              <M>{String.raw`(0,0,8,-6)`}</M>，不是原来的第 3 行。
            </p>
          </>
        }
        keyPoint={
          <>
            本题只交换一次，最终符号为负；上三角行列式等于对角线乘积 <M>{String.raw`-24`}</M>，
            再乘交换产生的 <M>{String.raw`-1`}</M> 得 <M>{String.raw`24`}</M>。每一步在箭头旁标出操作，符号和倍数就不会丢。
          </>
        }
        pitfall={
          <>
            交换后忘记给整个行列式添负号，或把负号只写在一项上；另外 <M>{String.raw`r_4 + r_3`}</M>{' '}
            用的是更新后的第 3 行，不能拿原 <M>{String.raw`r_3`}</M> 来加。
          </>
        }
        method={
          <>
            三角化四步：选主元（<M>1</M> 或 <M>{String.raw`-1`}</M> 优先）→ 交换（记符号）→ 逐列消元（只用倍加）→
            对角线相乘并核对符号。遇到分数主元时，先考虑能否交换或提公因子避免分数。
          </>
        }
      />

      <ExamNote title="步骤分：把「用了哪条性质」写在等号旁边">
        <p>
          三角化题阅卷看两样：结果对不对，等号之间的变形是否合法。只写一个答案，即使对了也可能丢步骤分；
          把操作标在箭头或等号旁，既清楚又不容易漏符号。
        </p>
        <ul>
          <li>
            <strong>交换</strong>：写 <M>{String.raw`r_1 \leftrightarrow r_2`}</M>{' '}
            并在整个行列式前记负号；交换两次负号抵消，别提前约掉。
          </li>
          <li>
            <strong>提公因子</strong>：写清从哪一行（列）提出；提出后该行剩下的元素要真的除以这个因子，最后记得乘回去。
          </li>
          <li>
            <strong>倍加</strong>：写 <M>{String.raw`r_i + k r_j`}</M> 并确认 <M>{String.raw`i \ne j`}</M>；
            倍加不改变值，不需要在行列式外记倍数。
          </li>
          <li>
            <strong>出现成比例行</strong>：直接停笔写“两行成比例，故行列式为 0”，比继续算更稳。
          </li>
          <li>
            <strong>最后检查</strong>：交换次数、提出的公因子、对角线上的负号，分别核对一遍。
          </li>
        </ul>
        <p>
          一个可用的书写格式是：在等号上方或箭头旁写操作，例如{' '}
          <M>{String.raw`r_1 \leftrightarrow r_2`}</M>、<M>{String.raw`r_2 - 2r_1`}</M>、{' '}
          <M>{String.raw`c_1 \leftarrow c_1 + c_2 + c_3 + c_4`}</M>，并在关键一步旁注明“倍加不变”“提公因子”。
        </p>
      </ExamNote>

      <Example
        label="例 1.14"
        title="先提公因子，再消元"
        tag="基础"
        problem={
          <>
            <p>计算</p>
            <Eq>{String.raw`D = \begin{vmatrix} 6 & 9 & 3 \\ 4 & 8 & 2 \\ 10 & 5 & 15 \end{vmatrix}.`}</Eq>
          </>
        }
        idea={
          <>
            三行分别有公因子 3、2、5；先把它们提出来，剩下的数字小很多。提公因子是“某行乘{' '}
            <M>k</M> 可提出 <M>k</M>”的逆用，每次只从一行提。
          </>
        }
        solution={
          <Eq>{String.raw`\begin{aligned}
D &= 3 \cdot 2 \cdot 5 \begin{vmatrix} 2 & 3 & 1 \\ 2 & 4 & 1 \\ 2 & 1 & 3 \end{vmatrix}
= 30 \begin{vmatrix} 2 & 3 & 1 \\ 2 & 4 & 1 \\ 2 & 1 & 3 \end{vmatrix} \\
&= 30 \begin{vmatrix} 2 & 3 & 1 \\ 2 & 4 & 1 \\ 2 & 1 & 3 \end{vmatrix}
\xrightarrow{\substack{r_2 - r_1 \\ r_3 - r_1}} 30 \begin{vmatrix} 2 & 3 & 1 \\ 0 & 1 & 0 \\ 0 & -2 & 2 \end{vmatrix}
\xrightarrow{r_3 + 2r_2} 30 \begin{vmatrix} 2 & 3 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{vmatrix} \\
&= 30 \cdot (2 \cdot 1 \cdot 2) = 120.
\end{aligned}`}</Eq>
        }
        keyPoint={
          <>
            三行分别提出 3、2、5，得到 <M>{String.raw`3 \cdot 2 \cdot 5 = 30`}</M>，最后要乘回去；
            剩下的 3 阶行列式用两次倍加就化成了上三角。
          </>
        }
        pitfall={
          <>
            不要把三行的公因子混在一起只提一次，也不要漏乘回去；只能从某一行或某一列整体提取，
            同一行每个元素都要除以这个因子。
          </>
        }
        method={
          <>
            数字较大时，先横看、竖看有没有公因子；提完再找 1 作主元、找成比例结构。提公因子和三角化经常连用，
            但注意提公因子会改变值，必须记下倍数。
          </>
        }
      />

      {/* ------------------------------------------------------------------ */}
      {/* 五、行列和相等                                                     */}
      {/* ------------------------------------------------------------------ */}

      <h3>五、行列和相等：先“全加”，再提公因子</h3>
      <p>
        再看一类被反复考查的结构：每一行的元素之和相等（或每一列之和相等）。它之所以好算，是因为“全加”之后
        第一列会变成常数，可以提公因子，又正好全是 1 供消元。
      </p>
      <p>
        先看一个二阶的例子：<M>{String.raw`D = \begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix}`}</M>，每行之和都是 3。
        把第 2 列加到第 1 列：
      </p>
      <Eq>{String.raw`D = \begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix} \xrightarrow{c_1 \leftarrow c_1 + c_2} \begin{vmatrix} 3 & 1 \\ 3 & 2 \end{vmatrix} = 3\begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = 3,`}</Eq>
      <p>
        直接算 <M>{String.raw`2 \cdot 2 - 1 \cdot 1 = 3`}</M>，一致。把这个动作推广到 <M>n</M> 阶，就是“行列和相等”的三步：
      </p>
      <ol className="steps">
        <li>
          <strong>看行和（列和）</strong>：若每一行之和都是同一个数 <M>s</M>，则把第 2、3、…、<M>n</M>{' '}
          列都加到第 1 列；若每一列之和相等，则把第 2、…、<M>n</M> 行都加到第 1 行。
        </li>
        <li>
          <strong>提公因子</strong>：此时第 1 列（行）全为 <M>s</M>，提出 <M>s</M>。
        </li>
        <li>
          <strong>消元</strong>：第 1 列全为 1（若做的是行版本，则第 1 行全为 1），用{' '}
          <M>{String.raw`r_i - r_1`}</M>（或 <M>{String.raw`c_j - c_1`}</M>）把它下方（右方）消成 0，
          问题降一阶或直接成三角。
        </li>
      </ol>
      <p>
        注意方向别弄反：<strong>行和相等 → 各列加到第一列；列和相等 → 各行加到第一行</strong>。下面看一个 4 阶的例子。
      </p>

      <Example
        label="例 1.15"
        title="行列和相等：把每一列都加到第一列"
        tag="应用"
        problem={
          <>
            <p>计算</p>
            <Eq>{String.raw`D = \begin{vmatrix} 5 & 1 & 1 & 1 \\ 2 & 3 & 2 & 1 \\ 1 & 1 & 4 & 2 \\ 3 & 1 & 1 & 3 \end{vmatrix}.`}</Eq>
          </>
        }
        idea={
          <>
            先算行和：<M>{String.raw`5+1+1+1=8`}</M>，<M>{String.raw`2+3+2+1=8`}</M>，
            <M>{String.raw`1+1+4+2=8`}</M>，<M>{String.raw`3+1+1+3=8`}</M>，每行都是 8。
            把第 2、3、4 列都加到第 1 列，第一列就全变成 8；提出公因子 8 后第一列全是 1，正好用来消元。
          </>
        }
        solution={
          <>
            <Eq>{String.raw`\begin{aligned}
D &\xrightarrow{c_1 \leftarrow c_1+c_2+c_3+c_4}
\begin{vmatrix} 8 & 1 & 1 & 1 \\ 8 & 3 & 2 & 1 \\ 8 & 1 & 4 & 2 \\ 8 & 1 & 1 & 3 \end{vmatrix}
= 8\begin{vmatrix} 1 & 1 & 1 & 1 \\ 1 & 3 & 2 & 1 \\ 1 & 1 & 4 & 2 \\ 1 & 1 & 1 & 3 \end{vmatrix} \\
&= 8\begin{vmatrix} 1 & 1 & 1 & 1 \\ 1 & 3 & 2 & 1 \\ 1 & 1 & 4 & 2 \\ 1 & 1 & 1 & 3 \end{vmatrix}
\xrightarrow{\substack{r_2 - r_1 \\ r_3 - r_1 \\ r_4 - r_1}}
8\begin{vmatrix} 1 & 1 & 1 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 2 \end{vmatrix}
\\
&= 8 \cdot (1 \cdot 2 \cdot 3 \cdot 2) = 96.
\end{aligned}`}</Eq>
            <p>
              说明：第一步是列倍加（把第 2、3、4 列加到第 1 列），值不变；第二步从第 1 列提出 8，
              原行列式等于剩下行列式的 8 倍（最后要乘回）；第三步用第 1 行分别消去第 2、3、4 行的第 1 个元素，值不变；
              最后上三角行列式等于对角线乘积 <M>{String.raw`1 \cdot 2 \cdot 3 \cdot 2 = 12`}</M>，
              所以 <M>{String.raw`D = 8 \cdot 12 = 96`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            “行和相等”⇒ 各列加到第一列；“列和相等”⇒ 各行加到第一行（因为转置不变）。
            提取公因子后第一列全为 1，用 <M>{String.raw`r_i - r_1`}</M> 一次就能把第一列下方消成 0。
          </>
        }
        pitfall={
          <>
            把“各列加到第一列”误写成“各行加到第一行”：行和相等时，需要对列操作；若把各行加到第一行，
            第一列并不会全相等，不能直接提公因子。另一个易错点是提出 8 后，第一列变成了 1，
            其余三列的元素不要跟着除以 8。
          </>
        }
        method={
          <>
            看到各行（列）的和相等，先做“全加”。n 阶时同样处理：若每行之和为 s，则{' '}
            <M>{String.raw`D = s \cdot D_1`}</M>，其中 <M>{String.raw`D_1`}</M> 的第一列全为 1；
            再作 <M>{String.raw`r_i - r_1`}</M>，右下角通常变成一个容易算的 <M>{String.raw`n-1`}</M> 阶行列式。
          </>
        }
      />

      <p>
        把 4 阶换成 <M>n</M> 阶，同样的三步仍然有效。一个常见的模型是主对角线为 <M>a</M>、其余元素为{' '}
        <M>b</M> 的 <M>n</M> 阶行列式：
      </p>
      <Eq>{String.raw`D_n = \begin{vmatrix} a & b & \cdots & b \\ b & a & \cdots & b \\ \vdots & \vdots & \ddots & \vdots \\ b & b & \cdots & a \end{vmatrix} = \bigl[a + (n-1)b\bigr](a-b)^{n-1}.`}</Eq>
      <p>
        理由：每行之和都是 <M>{String.raw`a+(n-1)b`}</M>；各列加到第一列并提取后，第 2 至第 <M>n</M>{' '}
        行分别减去第 1 行，右下角是 <M>{String.raw`n-1`}</M> 阶对角矩阵，对角元全为{' '}
        <M>{String.raw`a-b`}</M>。<M>{String.raw`n=1`}</M> 时公式也给出 <M>a</M>，可以当作公式的一个检验。
      </p>

      {/* ------------------------------------------------------------------ */}
      {/* 六、按行（列）拆分                                                 */}
      {/* ------------------------------------------------------------------ */}

      <h3>六、按行（列）拆分：一次只拆一行</h3>
      <p>
        刚才用“全加”造出公因子；有时某一行（列）本身就是两组数之和，这时就该把行列式拆开。二阶时已经验证：
        若第一行是 <M>{String.raw`(\alpha+\alpha',\ \beta+\beta')`}</M>，则行列式等于两个行列式之和。
        <M>n</M> 阶的规则完全相同：固定其余各行，某一行是两组数之和，就把行列式拆成两个，其余行照抄。
      </p>
      <p>
        列也一样。把列向量记作 <M>{String.raw`c_1,\dots,c_n`}</M>，若 <M>{String.raw`c_1 = u + v`}</M>，则
      </p>
      <Eq>{String.raw`\det(u+v,\ c_2,\dots,c_n) = \det(u,\ c_2,\dots,c_n) + \det(v,\ c_2,\dots,c_n).`}</Eq>
      <p>
        行与列可以按需要选用：哪边的“和”明显，就往哪边拆。要特别强调：<strong>一次只拆一行（或一列）</strong>。
        若两行同时是两组数之和，要先把其中一行拆成 2 个，再对每个行列式拆另一行，共{' '}
        <M>{String.raw`2 \times 2 = 4`}</M> 个；三行同时拆是 <M>{String.raw`2^3 = 8`}</M> 个。所以准确的说法是：
        行列式对<strong>每一行（列）分别</strong>是线性的，对所有行合起来是“多线性”的，而不是“总能把所有和拆成两项”。
      </p>
      <p>
        拆分的目的通常不是把项数变多，而是让拆出来的行列式出现成比例行（列）、相同行（列）或零行（列），
        从而大部分项为 0；或者让某一项正好是已知的行列式。图 1.7 用面积解释二阶的拆分：固定底{' '}
        <M>{String.raw`w=(3,0)`}</M>，把另一条边从 <M>{String.raw`u=(2,1)`}</M> 换成{' '}
        <M>{String.raw`u+v=(3,3)`}</M>，高从 1 变成 3，面积从 3 变成 9，而{' '}
        <M>{String.raw`9 = 3 + 6`}</M>：<M>u</M> 与 <M>v</M> 各自贡献的高相加，面积也相加。
      </p>

      <Figure
        label="图 1.7"
        caption={
          <>
            按行拆分的面积解释。固定底 <M>{String.raw`w=(3,0)`}</M>，另一条边分别取{' '}
            <M>{String.raw`u=(2,1)`}</M>、<M>{String.raw`v=(1,2)`}</M>、<M>{String.raw`u+v=(3,3)`}</M>，
            三个平行四边形同底，高依次为 1、2、3，面积 3、6、9；<M>{String.raw`3+6=9`}</M> 对应{' '}
            <M>{String.raw`\det(w,u+v)=\det(w,u)+\det(w,v)`}</M>。
          </>
        }
      >
        <SplitGeometryFigure />
      </Figure>

      <p>
        下面这个实验把一列拆成两列之和。先观察：修改 <M>u</M> 或矩阵元素时，两个拆分后的行列式如何变化？
        什么时候其中一项会变成 0？
      </p>
      <SplitLab />
      <p>试完再注意：实验里只拆了一列；如果同时拆两列，项数会变成 4。</p>

      <Example
        label="例 1.16"
        title="按列拆分：A+B 的公共列为什么会加倍"
        tag="考试风格"
        problem={
          <>
            <p>
              设 3 阶方阵 <M>A</M>、<M>B</M> 只有第 1 列不同，第 2、3 列完全相同；已知{' '}
              <M>{String.raw`|A| = 2`}</M>，<M>{String.raw`|B| = 5`}</M>。
              （这里只借用矩阵记号，矩阵运算第二章才系统学。）求：
            </p>
            <p>
              （1）<M>{String.raw`|A+B|`}</M>；　（2）<M>{String.raw`|A-B|`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <M>{String.raw`A+B`}</M> 是逐元素相加：第 1 列是 <M>{String.raw`a_1+b_1`}</M>，
            而第 2、3 列因为 <M>A</M>、<M>B</M> 相同，相加后变成原来的 2 倍。先按列提出公因子，
            再把第 1 列拆成两个行列式之和。
          </>
        }
        solution={
          <>
            <p>
              记 <M>{String.raw`\det(u,v,w)`}</M> 为以列向量 <M>u</M>、<M>v</M>、<M>w</M>{' '}
              为三列的行列式，并设 <M>{String.raw`A=(a_1,c_2,c_3)`}</M>、{' '}
              <M>{String.raw`B=(b_1,c_2,c_3)`}</M>。则 <M>{String.raw`A+B=(a_1+b_1,\ 2c_2,\ 2c_3)`}</M>，所以
            </p>
            <Eq>{String.raw`\begin{aligned}
|A+B| &= \det(a_1+b_1,\ 2c_2,\ 2c_3)
= 2 \cdot 2\,\det(a_1+b_1,\ c_2,\ c_3) \\
&= 4\bigl(\det(a_1,c_2,c_3) + \det(b_1,c_2,c_3)\bigr)
= 4(|A| + |B|) = 4(2+5) = 28.
\end{aligned}`}</Eq>
            <p>
              第一步对第 2、3 列各提出一个 2（某列乘 <M>k</M> 可提出 <M>k</M>）；第二步把第 1 列拆成{' '}
              <M>{String.raw`a_1`}</M> 与 <M>{String.raw`b_1`}</M> 两部分（按列拆分，一次只拆第 1 列）。
            </p>
            <p>
              （2）<M>{String.raw`A-B=(a_1-b_1,\ 0,\ 0)`}</M>，第 2、3 列都成了零列，所以{' '}
              <M>{String.raw`|A-B| = 0`}</M>。
            </p>
            <p>
              用具体数表检验：取{' '}
              <M>{String.raw`A=\begin{pmatrix}1&1&0\\2&0&1\\2&0&0\end{pmatrix}`}</M>、
              <M>{String.raw`B=\begin{pmatrix}0&1&0\\1&0&1\\5&0&0\end{pmatrix}`}</M>，可算得{' '}
              <M>{String.raw`|A|=2`}</M>、<M>{String.raw`|B|=5`}</M>，而{' '}
              <M>{String.raw`A+B=\begin{pmatrix}1&2&0\\3&0&2\\7&0&0\end{pmatrix}`}</M> 的行列式为{' '}
              <M>{String.raw`28`}</M>；<M>{String.raw`A-B`}</M> 的第 2、3 列为零，行列式为 0。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`A+B`}</M> 中，<M>A</M>、<M>B</M> 相同的列被加倍，所以先提公因子；
            不同的那一列才需要拆分。拆分一次只拆一列，其余列保持不变。
          </>
        }
        pitfall={
          <>
            最常见的错误是直接写 <M>{String.raw`|A+B| = |A| + |B| = 7`}</M>。<M>{String.raw`A+B`}</M>{' '}
            的第 2、3 列变成了 <M>{String.raw`2c_2`}</M>、<M>{String.raw`2c_3`}</M>，必须先各提出一个 2（共 4 倍），
            再把第 1 列拆开。另外 <M>{String.raw`|A-B|`}</M> 中公共列相减为 0，所以是 0，不是{' '}
            <M>{String.raw`|A|-|B| = -3`}</M>。
          </>
        }
        method={
          <>
            遇到 <M>{String.raw`|A+B|`}</M>、<M>{String.raw`|A-B|`}</M>{' '}
            或“某列是两组数之和”：先把每一列写成“<M>A</M> 的列 + <M>B</M> 的列”，再逐列处理；
            公共列会变成 <M>{String.raw`2c`}</M> 或 0；一次只拆一列。对行完全同理（用转置或按行拆分）。
          </>
        }
      />

      {/* ------------------------------------------------------------------ */}
      {/* 七、构造比例行                                                     */}
      {/* ------------------------------------------------------------------ */}

      <h3>七、构造比例行（列）：det(2+x_i y_j) 型</h3>
      <p>
        有些行列式没有现成的成比例行，但元素之间有规律；做一次行（列）差，比例关系就会现形。
        最典型的是“常数 + 行标 × 列标”结构：第 <M>i</M> 行第 <M>j</M> 列为{' '}
        <M>{String.raw`c+x_i y_j`}</M>。
      </p>
      <p>
        为什么想到作差？因为每一行都含同一个常数 <M>c</M>，减去第一行后，常数项互相抵消，剩下的部分都沿同一个向量{' '}
        <M>{String.raw`(y_1,\dots,y_n)`}</M> 的方向。若 <M>{String.raw`n \ge 3`}</M>，就至少有两行成比例。
        这个思路不只对 <M>{String.raw`c=2`}</M> 有效：把 2 换成任意常数 <M>c</M>，<M>{String.raw`n \ge 3`}</M>{' '}
        时仍然为 0；而 <M>{String.raw`n=2`}</M> 时不能直接判 0，必须算出来。
      </p>

      <Example
        label="例 1.17"
        title="构造比例行：det(2+x_i y_j) 型 n 阶行列式"
        tag="挑战"
        problem={
          <>
            <p>
              设 <M>n</M> 阶行列式 <M>{String.raw`D_n = \det(2+x_i y_j)_{n \times n}`}</M>，即第{' '}
              <M>i</M> 行第 <M>j</M> 列元素为 <M>{String.raw`2+x_i y_j`}</M>，其中{' '}
              <M>{String.raw`x_i, y_j`}</M> 为任意实数：
            </p>
            <Eq>{String.raw`D_n = \begin{vmatrix}
2+x_1y_1 & 2+x_1y_2 & \cdots & 2+x_1y_n \\
2+x_2y_1 & 2+x_2y_2 & \cdots & 2+x_2y_n \\
\vdots & \vdots & & \vdots \\
2+x_ny_1 & 2+x_ny_2 & \cdots & 2+x_ny_n
\end{vmatrix}.`}</Eq>
            <p>
              求 <M>{String.raw`D_1`}</M>、<M>{String.raw`D_2`}</M>，并证明：当{' '}
              <M>{String.raw`n \ge 3`}</M> 时 <M>{String.raw`D_n = 0`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <M>{String.raw`n=1,2`}</M> 直接算。<M>{String.raw`n \ge 3`}</M>{' '}
            时，先看每行的结构：每行都是“2”加上“<M>{String.raw`x_i`}</M> 乘{' '}
            <M>{String.raw`(y_1,\dots,y_n)`}</M>”。用 <M>{String.raw`r_i - r_1`}</M>（
            <M>{String.raw`i \ge 2`}</M>）把常数 2 消掉，剩下的行都是{' '}
            <M>{String.raw`(y_1,\dots,y_n)`}</M> 的倍数；<M>{String.raw`n \ge 3`}</M>{' '}
            时至少有两行这样，成比例，所以行列式为 0。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）<M>{String.raw`n=1`}</M>。</strong>只有一个元素：
            </p>
            <Eq>{String.raw`D_1 = 2 + x_1y_1.`}</Eq>
            <p>
              <strong>（2）<M>{String.raw`n=2`}</M>。</strong>作倍加 <M>{String.raw`r_2 \leftarrow r_2 - r_1`}</M>，
              第 2 行变成
            </p>
            <Eq>{String.raw`\bigl((x_2-x_1)y_1,\ (x_2-x_1)y_2\bigr) = (x_2-x_1)(y_1,y_2),`}</Eq>
            <p>提出因子 <M>{String.raw`x_2-x_1`}</M>，再按第一行展开：</p>
            <Eq>{String.raw`\begin{aligned}
D_2 &= (x_2-x_1)\begin{vmatrix} 2+x_1y_1 & 2+x_1y_2 \\ y_1 & y_2 \end{vmatrix}
= (x_2-x_1)\bigl[(2+x_1y_1)y_2 - (2+x_1y_2)y_1\bigr] \\
&= (x_2-x_1)\bigl[2(y_2-y_1) + x_1(y_1y_2 - y_2y_1)\bigr]
= 2(x_2-x_1)(y_2-y_1) \\
&= 2(x_1-x_2)(y_1-y_2).
\end{aligned}`}</Eq>
            <p>
              <strong>（3）<M>{String.raw`n \ge 3`}</M>。</strong>对每个{' '}
              <M>{String.raw`i = 2, 3, \dots, n`}</M> 作倍加 <M>{String.raw`r_i \leftarrow r_i - r_1`}</M>。
              这些操作都满足 <M>{String.raw`i \ne 1`}</M>，所以行列式的值不变。第 <M>i</M> 行变为
            </p>
            <Eq>{String.raw`\bigl((2+x_iy_1)-(2+x_1y_1),\ \dots,\ (2+x_iy_n)-(2+x_1y_n)\bigr)
= (x_i-x_1)(y_1,\dots,y_n).`}</Eq>
            <p>
              于是第 2 行至第 <M>n</M> 行都是向量 <M>{String.raw`y=(y_1,\dots,y_n)`}</M> 的倍数：
              第 2 行是 <M>{String.raw`(x_2-x_1)y`}</M>，第 3 行是 <M>{String.raw`(x_3-x_1)y`}</M>。
              由于 <M>{String.raw`n \ge 3`}</M>，这两行都存在：若 <M>{String.raw`x_2=x_1`}</M> 或{' '}
              <M>{String.raw`x_3=x_1`}</M>，其中一行为零行，行列式为 0；否则两行成比例，行列式也为 0。
              综上，<M>{String.raw`n \ge 3`}</M> 时 <M>{String.raw`D_n = 0`}</M>。
            </p>
            <p>
              数值检验：取 <M>{String.raw`x=(1,3,4)`}</M>、<M>{String.raw`y=(2,1,5)`}</M>，三阶行列式为 0；
              取 <M>{String.raw`x=(1,3)`}</M>、<M>{String.raw`y=(2,4)`}</M>，则{' '}
              <M>{String.raw`D_2 = \begin{vmatrix} 4 & 6 \\ 8 & 14 \end{vmatrix} = 8`}</M>，而{' '}
              <M>{String.raw`2(1-3)(2-4) = 8`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            看到“常数 + 行标 × 列标”的结构，先做差消掉常数项，剩下的行都落在同一个向量{' '}
            <M>{String.raw`y`}</M> 的方向上；<M>{String.raw`n \ge 3`}</M> 时至少两行成比例，故为 0。
            <M>{String.raw`n=2`}</M> 时只有一行被消成 <M>{String.raw`y`}</M> 的倍数，不能判 0，必须算出来。
          </>
        }
        pitfall={
          <>
            ① <M>{String.raw`n=2`}</M> 不能套用 <M>{String.raw`n \ge 3`}</M> 的结论；
            <M>{String.raw`D_2`}</M> 一般不为 0（只有当 <M>{String.raw`x_1=x_2`}</M> 或{' '}
            <M>{String.raw`y_1=y_2`}</M> 时才为 0）。② 做 <M>{String.raw`r_i - r_1`}</M>{' '}
            时用的是同一个 <M>{String.raw`r_1`}</M>，不要连锁地减。③ 别漏掉{' '}
            <M>{String.raw`n=1`}</M> 的约定 <M>{String.raw`D_1 = 2+x_1y_1`}</M>。
          </>
        }
        method={
          <>
            这题的核心不是背“<M>{String.raw`\det(2+x_iy_j)`}</M> 的结论”，而是识别结构：每行 = 常数向量 + 标量 ×
            同一向量。类似的 <M>{String.raw`1+x_iy_j`}</M>、<M>{String.raw`a+x_iy_j`}</M>{' '}
            都一样：<M>{String.raw`n \ge 3`}</M> 为 0，<M>{String.raw`n=2`}</M> 用定义算，<M>{String.raw`n=1`}</M>{' '}
            直接写。也可以按列作 <M>{String.raw`c_j - c_1`}</M>，得到同样的结论。
          </>
        }
      />

      {/* ------------------------------------------------------------------ */}
      {/* 八、性质逆用                                                       */}
      {/* ------------------------------------------------------------------ */}

      <h3>八、反过来用性质：由已知 D 求 D′</h3>
      <p>
        前面的题都是“给数表，求值”；考试里还有一类题是“给一个已知值，求变换后的值”。这类题不需要重新计算，
        只需要读清楚新行列式与原行列式的行（列）关系，再逐条套性质。做的时候把“变换”和“结果”一一对应地写出来，
        比在草稿纸上重新化三角快得多，也不容易把符号弄错。
      </p>

      <Example
        label="例 1.18"
        title="读变换：由已知 D 求交换、倍乘、倍加后的行列式"
        tag="综合"
        problem={
          <>
            <p>设 4 阶行列式</p>
            <Eq>{String.raw`D = \begin{vmatrix} 2 & 1 & 3 & 1 \\ 0 & 3 & 1 & 2 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 4 \end{vmatrix} = 48,`}</Eq>
            <p>
              它是上三角行列式，<M>{String.raw`D = 2 \cdot 3 \cdot 2 \cdot 4 = 48`}</M>。
              利用性质求下列行列式的值，不必重新化三角：
            </p>
            <ul>
              <li>
                （1）<M>{String.raw`D_1 = \begin{vmatrix} 0 & 3 & 1 & 2 \\ 2 & 1 & 3 & 1 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 4 \end{vmatrix}`}</M>
              </li>
              <li>
                （2）<M>{String.raw`D_2 = \begin{vmatrix} 2 & 1 & 3 & 1 \\ 0 & 9 & 3 & 6 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 4 \end{vmatrix}`}</M>
              </li>
              <li>
                （3）<M>{String.raw`D_3 = \begin{vmatrix} 2 & 1 & 3 & 1 \\ 0 & 3 & 1 & 2 \\ 0 & 0 & 2 & 1 \\ 2 & 1 & 3 & 5 \end{vmatrix}`}</M>
              </li>
              <li>
                （4）<M>{String.raw`D_4 = \begin{vmatrix} 2 & 4 & 3 & 1 \\ 0 & 4 & 1 & 2 \\ 0 & 2 & 2 & 1 \\ 0 & 0 & 0 & 4 \end{vmatrix}`}</M>
              </li>
            </ul>
            <p>
              （5）设 <M>A</M> 是行列式 <M>D</M> 对应的 4 阶数表，求 <M>{String.raw`|2A|`}</M> 与{' '}
              <M>{String.raw`2|A|`}</M>，并比较。
            </p>
          </>
        }
        idea={
          <>
            逐行、逐列比较新行列式与 <M>D</M> 的对应关系：哪一行（列）被换了位置、乘了倍数，或者加上了另一行（列）的倍数？
            认出变换，再套对应的性质；第（5）问要区分“某行乘 2”和“整个数表乘 2”。
          </>
        }
        solution={
          <ol className="steps">
            <li>
              <strong>交换两行。</strong>比较可见，<M>{String.raw`D_1`}</M> 正是把 <M>D</M> 的第 1、2 行交换所得，
              所以 <M>{String.raw`D_1 = -D = -48`}</M>。
            </li>
            <li>
              <strong>某行乘 3。</strong>第 2 行由 <M>{String.raw`(0,3,1,2)`}</M> 变成了{' '}
              <M>{String.raw`(0,9,3,6)`}</M>，即 <M>{String.raw`r_2 \leftarrow 3r_2`}</M>，其余行不变，
              所以 <M>{String.raw`D_2 = 3D = 144`}</M>。
            </li>
            <li>
              <strong>倍加。</strong>第 4 行由 <M>{String.raw`(0,0,0,4)`}</M> 变成了{' '}
              <M>{String.raw`(2,1,3,5)`}</M>，恰好是原第 4 行加上第 1 行 <M>{String.raw`(2,1,3,1)`}</M>，
              即 <M>{String.raw`r_4 \leftarrow r_4 + r_1`}</M>（<M>{String.raw`4 \ne 1`}</M>），
              所以 <M>{String.raw`D_3 = D = 48`}</M>。
            </li>
            <li>
              <strong>列倍加。</strong>第 2 列由 <M>{String.raw`(1,3,0,0)^{T}`}</M> 变成了{' '}
              <M>{String.raw`(4,4,2,0)^{T}`}</M>，恰好是原第 2 列加原第 3 列{' '}
              <M>{String.raw`(3,1,2,0)^{T}`}</M>，即 <M>{String.raw`c_2 \leftarrow c_2 + c_3`}</M>，
              所以 <M>{String.raw`D_4 = D = 48`}</M>。这一步用的是列的性质，与行完全对称。
            </li>
            <li>
              <strong>整体数乘。</strong><M>{String.raw`|2A|`}</M> 是把 <M>A</M>{' '}
              的每个元素都乘 2，即 4 行都乘 2；逐行提出 2，共提 4 次，所以{' '}
              <M>{String.raw`|2A| = 2^4|A| = 16 \times 48 = 768`}</M>。而{' '}
              <M>{String.raw`2|A| = 96`}</M>，两者不相等——这正是“整个数表乘 2”与“某一行乘 2”的区别：
              <M>{String.raw`n`}</M> 阶时 <M>{String.raw`|2A| = 2^n|A|`}</M>，不是 <M>{String.raw`2|A|`}</M>。
            </li>
          </ol>
        }
        keyPoint={
          <>
            先判断是“行（列）交换”“某行（列）乘 <M>k</M>”“倍加”还是“整个数表乘 <M>k</M>”，再套对应的倍率：
            交换记负号，倍加不变，整表乘 <M>k</M> 要乘 <M>{String.raw`k^n`}</M>。
          </>
        }
        pitfall={
          <>
            ① 把（2）的“某行乘 3”当成整表乘 3，误得 <M>{String.raw`3^4 D`}</M>；② 把{' '}
            <M>{String.raw`|2A|`}</M> 写成 <M>{String.raw`2|A| = 96`}</M>；③ 做（3）时只看到第 4 行变了，
            没认出它是“第 4 行加第 1 行”；④ 做（4）时忘了列也有同样性质。
          </>
        }
        method={
          <>
            这类题先“读变换”：逐行、逐列比较新行列式与 <M>D</M> 的对应关系；只差一行（列）时，不是交换、倍乘、倍加，
            就是它们的组合。若是整个数表每个元素都乘 <M>k</M>，则用 <M>{String.raw`|kA| = k^n|A|`}</M>。
          </>
        }
      />

      {/* ------------------------------------------------------------------ */}
      {/* 九、结构识别与常见错误                                             */}
      {/* ------------------------------------------------------------------ */}

      <h3>九、结构识别与常见错误</h3>

      <ExamNote title="结构识别：看到什么，先想哪条性质">
        <p>
          把这一节的题型压缩成一张“信号—动作”表。考场上先花几秒对号入座，再动笔，比一上来就化三角更稳。
        </p>
        <div className="table-scroll">
          <table className="editorial-table">
            <thead>
              <tr>
                <th>看到的信号</th>
                <th>先想</th>
                <th>落点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>零行（列），或两行（列）相同、成比例</td>
                <td>直接判定为 0，不计算</td>
                <td>推论 1.3.1(1)(2)</td>
              </tr>
              <tr>
                <td>各行之和相等（或各列之和相等）</td>
                <td>各列加到第一列（各行加到第一行），提公因子</td>
                <td>例 1.15；n 阶模型</td>
              </tr>
              <tr>
                <td>
                  某行（列）是两组数之和，或元素形如 <M>{String.raw`a_j + b_j`}</M>
                </td>
                <td>按行（列）拆分，一次只拆一行（列）</td>
                <td>例 1.16；实验 1.5</td>
              </tr>
              <tr>
                <td>
                  第 <M>i</M> 行第 <M>j</M> 列形如 <M>{String.raw`c + x_i y_j`}</M>
                </td>
                <td>
                  作 <M>{String.raw`r_i - r_1`}</M>（或 <M>{String.raw`c_j - c_1`}</M>）构造比例行（列）
                </td>
                <td>
                  例 1.17；<M>{String.raw`n \ge 3`}</M> 时为 0
                </td>
              </tr>
              <tr>
                <td>有 1 或 −1，或有公因子</td>
                <td>先提公因子、选主元，再化上三角</td>
                <td>例 1.13、1.14；实验 1.4</td>
              </tr>
              <tr>
                <td>已知 D，求由交换、倍乘、倍加、转置得到的 D′</td>
                <td>逐条对照性质，写出倍率与符号</td>
                <td>例 1.18</td>
              </tr>
              <tr>
                <td>
                  形如 <M>{String.raw`|A+B|`}</M> 或 <M>{String.raw`|kA|`}</M>
                </td>
                <td>
                  先看公共列是否被加倍；整表乘 <M>k</M> 用 <M>{String.raw`k^n`}</M>
                </td>
                <td>推论 1.3.1(3)(4)；例 1.16</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          动笔前再问自己两句：<strong>这一步改变值吗？</strong>（交换变号、倍乘变倍、倍加不变、拆分不变）；
          <strong>拆的是哪一行（列）？</strong>把答案写在等号旁边，步骤分和正确率都会提高。
        </p>
      </ExamNote>

      <Pitfall title="这些错误，阅卷时最常见">
        <ol>
          <li>
            <strong>交换两行忘记变号。</strong>交换一次值变号，交换两次才回到原值；中途漏掉负号，后面全错。
          </li>
          <li>
            <strong>把“某行乘 k”与“整个数表乘 k”混为一谈。</strong>某行乘 <M>k</M> 只提出一次，值乘{' '}
            <M>k</M>；<M>n</M> 阶数表整体乘 <M>k</M> 要提 <M>n</M> 次，<M>{String.raw`|kA| = k^n|A|`}</M>。
            例如 3 阶时 <M>{String.raw`|2A| = 8|A|`}</M>，不是 <M>{String.raw`2|A|`}</M>。
          </li>
          <li>
            <strong>一次拆两行。</strong>按行拆分一次只拆一行（列）；两行同时是两组数之和，要逐层拆成 4 个行列式，
            三行是 8 个。不能只写两项。
          </li>
          <li>
            <strong>倍加时 <M>{String.raw`i=j`}</M> 或行列混用。</strong>
            <M>{String.raw`r_i + k r_i = (1+k)r_i`}</M> 不是“不变”（<M>{String.raw`k=0`}</M>{' '}
            是白做）；也不存在“把一行的 <M>k</M> 倍加到一列上”这种操作。倍加只能是同一类（行加行、列加列）且{' '}
            <M>{String.raw`i \ne j`}</M>。
          </li>
          <li>
            <strong>把行列式当成矩阵或绝对值。</strong><M>{String.raw`|A|`}</M> 是一个数，<M>A</M>{' '}
            是一张数表；<M>{String.raw`A+B`}</M> 是数表逐元素相加，一般{' '}
            <M>{String.raw`|A+B| \ne |A|+|B|`}</M>；<M>{String.raw`|AB| = |A||B|`}</M>{' '}
            是第二章才证明的方阵乘积性质，不能拿来当 <M>{String.raw`|A+B|`}</M> 的拆分依据。
          </li>
          <li>
            <strong>提公因子只提“一半”。</strong>只能从某一行或某一列整体提取；同一行每个元素都要除以这个因子；
            <M>n</M> 行都有公因子 <M>k</M> 时要逐行提 <M>n</M> 次。
          </li>
        </ol>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          把这一节放回整章看：这些性质是下一节“按行（列）展开”的工具。§1.4 中“异乘变零”的证明，本质上就是
          “两行相同 ⇒ 行列式为 0”；三对角行列式的递推虽然用展开定理推导，但化简与验证时仍离不开本节的性质。
          到了第二章，矩阵乘法会补上最后一块拼图：
          <M>{String.raw`|AB| = |A||B|`}</M>、<M>{String.raw`|A^{-1}| = 1/|A|`}</M>、{' '}
          <M>{String.raw`|kA| = k^n|A|`}</M> 都会从“每一行都乘同一个数”和“行列式的多线性”得到解释；再往后，
          <M>{String.raw`|A| = 0`}</M> 会成为“矩阵不可逆、向量组线性相关、方程组没有唯一解”的统一语言。
        </p>
        <p>
          下一节 §1.4 将从“4 阶按定义要算 24 项”出发，把行列式按一行（列）展开，把 <M>n</M> 阶降成{' '}
          <M>{String.raw`n-1`}</M> 阶；本节的性质会让展开后的计算和“替换行”技巧变得非常干净。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            五条性质（行、列都成立）：<strong>转置不变、交换变号、倍乘提出、倍加不变、按行（列）拆分</strong>。
            几何上对应“换向、伸缩、剪切、按高相加”，以及行与列的对称。
          </>,
          <>
            三个推论：零行（列）、相同或成比例行（列）⇒ 0；<M>{String.raw`|kA| = k^n|A|`}</M>；一般{' '}
            <M>{String.raw`|A+B| \ne |A| + |B|`}</M>。第二章将证明 <M>{String.raw`|AB| = |A||B|`}</M>。
          </>,
          <>
            化三角四步：先观察、提公因子 → 选 1 或 −1 作主元、交换记负号 → 只用倍加逐列消元 →
            对角线相乘并核对符号。
          </>,
          <>
            三类结构：行（列）和相等 → 全加提公因子；某行（列）是两组数之和 → 拆分，一次只拆一行（列）；
            元素形如 <M>{String.raw`c+x_iy_j`}</M> → 作差构造比例行（列），<M>{String.raw`n \ge 3`}</M> 时为 0。
          </>,
          <>
            四个最易失分点：交换忘变号、<M>{String.raw`|kA|`}</M> 与 <M>{String.raw`k|A|`}</M> 混淆、
            拆分一次拆两行、倍加 <M>{String.raw`i \ne j`}</M>。写解答时把用了哪条性质标在等号旁。
          </>,
        ]}
      />

      <Quiz
        title="五道题，检查你是不是真的会用性质"
        intro={
          <>
            合上正文，独立完成下面 5 题。第 3 题是排序题：先想清楚每一步用了哪条性质，再动手排；
            第 5 题先用 <M>{String.raw`n=1,2,3`}</M> 算一算，找出规律，再写出用 <M>n</M> 表示的答案。
          </>
        }
        questions={questions}
      />
    </>
  );
}

const questions: Question[] = [
  {
    id: 's3-q1',
    type: 'single',
    layer: 'L2',
    tag: '高频',
    prompt: (
      <>
        设 <M>A</M> 是 3 阶方阵，且 <M>{String.raw`|A| = 2`}</M>，则 <M>{String.raw`|2A|`}</M> 等于（　）。
      </>
    ),
    options: ['4', '6', '8', '16'],
    correct: 3,
    answerNote: <>16</>,
    explanation: (
      <>
        <M>{String.raw`|2A|`}</M> 表示把 <M>A</M> 的每一行都乘 2。每一行提出一个 2，共 3 行，所以{' '}
        <M>{String.raw`|2A| = 2^3|A| = 8 \times 2 = 16`}</M>。也可以直接记公式{' '}
        <M>{String.raw`|kA| = k^n|A|`}</M>（<M>n</M> 为阶数）。
      </>
    ),
    pitfall: (
      <>
        不要把 <M>{String.raw`|2A|`}</M> 当成 <M>{String.raw`2|A| = 4`}</M>；提出公因子必须按行（列）数计，
        <M>n</M> 行就提 <M>n</M> 次。
      </>
    ),
  },
  {
    id: 's3-q2',
    type: 'numeric',
    layer: 'L3',
    tag: '期中风格',
    prompt: (
      <>
        <p>用性质化简并计算：</p>
        <Eq>{String.raw`D = \begin{vmatrix} 2 & 4 & 6 \\ 1 & 3 & 5 \\ 3 & 7 & 9 \end{vmatrix}.`}</Eq>
      </>
    ),
    answer: -4,
    placeholder: '填一个整数',
    answerText: (
      <>
        <M>{String.raw`-4`}</M>
      </>
    ),
    explanation: (
      <>
        第 1 行有公因子 2，先提出：<M>{String.raw`D = 2\begin{vmatrix} 1 & 2 & 3 \\ 1 & 3 & 5 \\ 3 & 7 & 9 \end{vmatrix}`}</M>。
        再作 <M>{String.raw`r_2 - r_1`}</M>、<M>{String.raw`r_3 - 3r_1`}</M>，得{' '}
        <M>{String.raw`\begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 1 & 0 \end{vmatrix}`}</M>；
        最后 <M>{String.raw`r_3 - r_2`}</M> 得 <M>{String.raw`\begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & -2 \end{vmatrix}`}</M>，
        是上三角行列式，对角线为 <M>{String.raw`1,1,-2`}</M>。所以{' '}
        <M>{String.raw`D = 2 \times 1 \times 1 \times (-2) = -4`}</M>。
      </>
    ),
    pitfall: (
      <>
        提出公因子后别漏乘回去；用 <M>{String.raw`r_3 - 3r_1`}</M> 时第 3 行每个元素都要减 3 倍的第 1 行，
        不能只减第一个元素。
      </>
    ),
  },
  {
    id: 's3-q3',
    type: 'order',
    layer: 'L3',
    tag: '高频',
    prompt: (
      <>
        <p>下面是把 4 阶行列式化为上三角的步骤，请把它们排成正确的化简顺序：</p>
        <Eq>{String.raw`D = \begin{vmatrix} 3 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 \\ 1 & 1 & 3 & 1 \\ 1 & 1 & 1 & 3 \end{vmatrix}.`}</Eq>
      </>
    ),
    items: [
      <>
        观察：每行元素之和都等于 <M>6</M>，把第 2、3、4 列都加到第 1 列
      </>,
      <>
        第 1 列全为 <M>6</M>，从第 1 列提出公因子 <M>6</M>
      </>,
      <>
        用第 1 行消去第 2、3、4 行的第 1 个元素：<M>{String.raw`r_2-r_1,\ r_3-r_1,\ r_4-r_1`}</M>
      </>,
      <>
        得到上三角行列式，<M>{String.raw`D = 6 \times (1 \times 2 \times 2 \times 2) = 48`}</M>
      </>,
    ],
    correctOrder: [0, 1, 2, 3],
    startOrder: [2, 0, 3, 1],
    hint: <>先找“各行之和相等”的信号；提出公因子后第一列全为 1，正好用来消元。</>,
    answerNote: <>顺序：观察行和 → 提公因子 → 消元 → 上三角；答案 48</>,
    explanation: (
      <>
        各行元素之和都等于 <M>6</M>，所以把第 2、3、4 列加到第 1 列，第一列变为全 6（列倍加，值不变）；
        从第 1 列提出 6，第一列全变为 1；再用 <M>{String.raw`r_2-r_1`}</M>、<M>{String.raw`r_3-r_1`}</M>、
        <M>{String.raw`r_4-r_1`}</M> 化为上三角，对角线为 <M>{String.raw`1,2,2,2`}</M>。
        故 <M>{String.raw`D = 6 \times (1 \times 2 \times 2 \times 2) = 48`}</M>。全程只有提公因子与倍加，
        没有交换，不需要额外变号。
      </>
    ),
    pitfall: (
      <>
        分清方向：行和相等是“各列加到第一列”；若误把各行加到第一行，第一列并不会全变成 6。
        提出 6 后别忘了乘回。
      </>
    ),
  },
  {
    id: 's3-q4',
    type: 'multiple',
    layer: 'L2',
    tag: '概念',
    prompt: <>关于行列式的性质，下列说法正确的是（多选）：</>,
    options: [
      <>交换行列式的两行，行列式变号。</>,
      <>若行列式有两行成比例，则行列式为 0。</>,
      <>
        对任意同阶方阵 <M>A</M>、<M>B</M>，都有 <M>{String.raw`|A+B| = |A| + |B|`}</M>。
      </>,
      <>按行（列）拆分一次只能拆一行（列）；若两行同时都是两组数之和，需要逐层拆成 4 个行列式。</>,
    ],
    correct: [0, 1, 3],
    answerNote: <>A、B、D</>,
    explanation: (
      <>
        A 是交换性质；B 由提公因子与“两行相同 ⇒ 0”推出（比例为 0 时是零行）；D 是拆分的多线性——
        一次只拆一行，两行同时拆要拆两次、共 4 项。C 错：行列式对矩阵加法不线性。例如{' '}
        <M>{String.raw`A=\begin{pmatrix}1&0\\0&0\end{pmatrix}`}</M>、
        <M>{String.raw`B=\begin{pmatrix}0&0\\0&1\end{pmatrix}`}</M> 时，<M>{String.raw`|A|=|B|=0`}</M>，
        但 <M>{String.raw`|A+B|=1`}</M>。
      </>
    ),
    pitfall: (
      <>
        C 是最常见的误用：拆分性质说的是“同一个行列式的一行是两组数之和”，不是“两个矩阵相加”。
        另外 B 中两行成比例包括比例为 0（零行）的情形。
      </>
    ),
  },
  {
    id: 's3-q5',
    type: 'expression',
    layer: 'L4',
    tag: '综合',
    prompt: (
      <>
        <p>
          设 <M>n</M> 阶行列式 <M>{String.raw`D_n`}</M> 的主对角线元素都是 3，其余元素都是 1：
        </p>
        <Eq>{String.raw`D_n = \begin{vmatrix} 3 & 1 & \cdots & 1 \\ 1 & 3 & \cdots & 1 \\ \vdots & \vdots & \ddots & \vdots \\ 1 & 1 & \cdots & 3 \end{vmatrix}.`}</Eq>
        <p>
          求 <M>{String.raw`D_n`}</M>（用 <M>n</M> 表示，<M>{String.raw`n \ge 1`}</M>）。
        </p>
      </>
    ),
    expected: '(n+2)*2^(n-1)',
    hint: <>用 n 表示；支持 + − × ÷、^、括号与隐式乘法。可先算 n=1,2,3 检验公式。</>,
    answerText: (
      <>
        <M>{String.raw`(n+2)\cdot 2^{n-1}`}</M>
      </>
    ),
    explanation: (
      <>
        各行元素之和都等于 <M>{String.raw`3 + (n-1)\cdot 1 = n+2`}</M>。把第 2 至第 <M>n</M>{' '}
        列都加到第 1 列，第一列全为 <M>{String.raw`n+2`}</M>，提出公因子 <M>{String.raw`n+2`}</M>；
        此时第一列全为 1。再用第 2 至第 <M>n</M> 行分别减去第 1 行，得到上三角行列式，对角线为{' '}
        <M>{String.raw`1, 2, 2, \dots, 2`}</M>（共 <M>{String.raw`n-1`}</M> 个 2）。
        故 <M>{String.raw`D_n = (n+2)\cdot 2^{n-1}`}</M>。<M>{String.raw`n=1`}</M> 时也成立：
        <M>{String.raw`D_1 = 3`}</M>。
      </>
    ),
    pitfall: (
      <>
        提出公因子后，右下角有 <M>{String.raw`n-1`}</M> 个 <M>2</M>，不是 <M>n</M> 个；
        可用 <M>{String.raw`n=1`}</M> 与 <M>{String.raw`n=2`}</M> 检验：<M>{String.raw`D_1=3`}</M>，
        <M>{String.raw`D_2 = \begin{vmatrix} 3 & 1 \\ 1 & 3 \end{vmatrix} = 8`}</M>。
      </>
    ),
  },
];
