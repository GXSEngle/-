import { Link } from 'react-router-dom';
import {
  BigQuestion,
  Connection,
  ExamNote,
  Example,
  KeyTakeaway,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';
import { MethodDecisionMap } from '@/components/figures/ch1-s6-method-map';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';

const questions: Question[] = [
  {
    id: 's6-q1',
    type: 'single',
    layer: 'L3',
    tag: '性质',
    prompt:
      '设 4 阶行列式 D = 3。若把行列式中每个元素都乘以 2，再交换第 1 行与第 3 行，所得行列式的值为（ ）',
    options: ['48', '−48', '6', '−6'],
    correct: 1,
    explanation: (
      <>
        <p>
          每个元素都乘 2，相当于每行都提出一个 2，共提出 4 个：<M>{String.raw`|2A|=2^4|A|=16\times3=48`}</M>。
          再交换第 1、3 行，行列式变号，得 <M>{String.raw`-48`}</M>。
        </p>
      </>
    ),
    pitfall:
      '把“每个元素乘 2”误当成只提出一个 2（得到 6 或 −6）；或交换两行忘记变号。',
  },
  {
    id: 's6-q2',
    type: 'multiNumeric',
    layer: 'L4',
    tag: '余子式 / 替换行',
    prompt: (
      <>
        <p>设 4 阶行列式</p>
        <Eq>
          {String.raw`D=\begin{vmatrix}1&1&1&1\\1&2&1&1\\1&1&2&1\\2&1&1&3\end{vmatrix},`}
        </Eq>
        <p>
          记 <M>{String.raw`A_{ij}`}</M> 为元素 <M>{String.raw`a_{ij}`}</M> 的代数余子式，则
        </p>
      </>
    ),
    blanks: [
      {
        prefix: <M>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}=`}</M>,
        answer: 0,
      },
      {
        prefix: <M>{String.raw`A_{41}+2A_{42}+3A_{43}+4A_{44}=`}</M>,
        answer: 3,
      },
    ],
    explanation: (
      <>
        <p>
          <M>{String.raw`\sum_{j=1}^4 c_jA_{ij}`}</M> 等于把第 <M>{String.raw`i`}</M> 行换成{' '}
          <M>{String.raw`(c_1,c_2,c_3,c_4)`}</M> 后的行列式。
        </p>
        <p>
          (1) 替换第 2 行为 <M>{String.raw`(1,1,1,1)`}</M>，与第 1 行相同，故为 <M>{String.raw`0`}</M>。
        </p>
        <p>
          (2) 替换第 4 行为 <M>{String.raw`(1,2,3,4)`}</M>，得行列式
          <M>{String.raw`\begin{vmatrix}1&1&1&1\\1&2&1&1\\1&1&2&1\\1&2&3&4\end{vmatrix}`}</M>。
          把第 1 行分别从第 2、3、4 行减去，再按第 1 列展开：
          <M>{String.raw`1\times\begin{vmatrix}1&0&0\\0&1&0\\1&2&3\end{vmatrix}=3`}</M>。
        </p>
      </>
    ),
    pitfall:
      '系数要放在被求和的代数余子式所在的行上；不要把 (1,2,3,4) 放到列上，也不要把 A_ij 当作 M_ij。',
  },
  {
    id: 's6-q3',
    type: 'expression',
    layer: 'L4',
    tag: '递推 / 期中风格',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`n\ge1`}</M>，<M>{String.raw`D_n`}</M> 为 <M>{String.raw`n`}</M>{' '}
          阶三对角行列式：主对角线元素全为 5，上副对角线元素全为 4，下副对角线元素全为 1，其余元素为 0。
          用 <M>{String.raw`n`}</M> 表示 <M>{String.raw`D_n`}</M>：
        </p>
      </>
    ),
    prefix: <M>{String.raw`D_n=`}</M>,
    expected: '(4^(n+1)-1)/3',
    answerText: (
      <>
        <M>{String.raw`\dfrac{4^{n+1}-1}{3}`}</M>（<M>{String.raw`n\ge1`}</M>）
      </>
    ),
    hint: '先算 D₁ 与 D₂，再按第 1 行展开建立递推；可用 4^(n+1) 这样的写法。',
    explanation: (
      <>
        <p>
          按第 1 行展开：<M>{String.raw`D_n=5D_{n-1}-4\cdot1\cdot D_{n-2}=5D_{n-1}-4D_{n-2}`}</M>（
          <M>{String.raw`n\ge3`}</M>），且 <M>{String.raw`D_1=5`}</M>，
          <M>{String.raw`D_2=25-4=21`}</M>。
        </p>
        <p>
          这对应主对角 <M>{String.raw`a+b=5`}</M>、上副 <M>{String.raw`a=4`}</M>、下副{' '}
          <M>{String.raw`b=1`}</M> 的三对角通式
          <M>{String.raw`D_n=\frac{a^{n+1}-b^{n+1}}{a-b}`}</M>，即{' '}
          <M>{String.raw`D_n=\frac{4^{n+1}-1}{3}`}</M>。验证：<M>{String.raw`n=1`}</M> 时{' '}
          <M>{String.raw`(16-1)/3=5`}</M>，<M>{String.raw`n=2`}</M> 时{' '}
          <M>{String.raw`(64-1)/3=21`}</M>，与直接计算一致。
        </p>
      </>
    ),
    pitfall:
      '递推中副对角线贡献的是乘积 4×1=4；若误把两条副对角线都当成 4，递推会变成 5D_{n−1}−16D_{n−2}，答案就错了。',
  },
  {
    id: 's6-q4',
    type: 'multiple',
    layer: 'L5',
    tag: 'Cramer / 参数',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`\lambda`}</M> 为实数，关于 <M>{String.raw`x,y,z`}</M> 的方程组
        </p>
        <Eq>
          {String.raw`\begin{cases}x+y+z=2,\\x+\lambda y+2z=3,\\x+2y+\lambda z=1.\end{cases}`}
        </Eq>
        <p>下列结论正确的是（多选）。</p>
      </>
    ),
    options: [
      '当 λ ≠ 0 且 λ ≠ 2 时，方程组有唯一解',
      '当 λ = 0 时，方程组有无穷多解',
      '当 λ = 2 时，方程组无解',
      '对任意实数 λ，方程组都有解',
    ],
    correct: [0, 1, 2],
    explanation: (
      <>
        <p>
          系数行列式
          <M>{String.raw`D=\begin{vmatrix}1&1&1\\1&\lambda&2\\1&2&\lambda\end{vmatrix}=(\lambda^2-4)-(\lambda-2)+(2-\lambda)=\lambda(\lambda-2)`}</M>。
          <M>{String.raw`\lambda\ne0,2`}</M> 时 <M>{String.raw`D\ne0`}</M>，有唯一解，A 正确。
        </p>
        <p>
          <M>{String.raw`\lambda=0`}</M> 时，方程组为 <M>{String.raw`x+y+z=2`}</M>，<M>{String.raw`x+2z=3`}</M>，
          <M>{String.raw`x+2y=1`}</M>；由后两式得 <M>{String.raw`x=3-2z`}</M>，
          <M>{String.raw`y=z-1`}</M>，代入第一式恒成立，故有无穷多解，B 正确。
        </p>
        <p>
          <M>{String.raw`\lambda=2`}</M> 时，后两式左边都是 <M>{String.raw`x+2y+2z`}</M>，
          右边分别为 3 和 1，矛盾，故无解，C 正确、D 错误。
        </p>
      </>
    ),
    pitfall:
      '只算出 D 就选 A；或 λ = 0 时没有代回检验、λ = 2 时没有发现后两式矛盾。注意 D = 0 的每个根都要单独讨论。',
  },
];

export function Section6() {
  return (
    <>
      <BigQuestion label="先想一个问题">
        整章学完，如果把书合上，面对一个陌生的行列式或方程组，你脑子里应该先出现什么？
        是“硬算”，还是“先看它有没有结构”？
      </BigQuestion>

      <p>
        §1.6 不再引入新知识。它做两件事：把 §1.1–§1.5 的概念、公式和方法重新串成一张
        <strong>“做题地图”</strong>；再用 6 道考试风格的例题，示范怎样在考场上写出完整、能拿步骤分的解答。
      </p>
      <p>
        这一节可以当作“考前最后一页”：先看内容概要，合上书回忆每一条方法和它的适用条件；
        再独立做例题，对照“思路—解—关键—易错—方法”检查自己的书写；最后用 4 道综合演练检验。
        不要背例题的答案，要背的是<strong>“看到什么信号 → 选什么方法”</strong>。
      </p>

      <h3>一、内容概要</h3>

      <h4>1. 一条主线：五个环节各解决什么问题</h4>
      <p>
        本章的概念不是并列的五块，而是一条链：
        <strong>排列与逆序数</strong>给每一项定符号 → <strong>定义</strong>把所有项统一成一个和式 →{' '}
        <strong>性质</strong>告诉我们行列式在行（列）变换下怎样变化 → <strong>展开</strong>把 n 阶降为低阶 →{' '}
        <strong>克拉默法则</strong>把行列式用回方程组。
      </p>
      <div className="table-scroll">
        <table className="min-w-[660px] lg:min-w-0">
          <thead>
            <tr>
              <th>环节</th>
              <th>回答的问题</th>
              <th>核心工具</th>
              <th>容易忽略的条件</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>§1.1 全排列与逆序数</td>
              <td>每一项的符号由什么决定？</td>
              <td>
                逆序数 <M>{String.raw`\tau`}</M>、<M>{String.raw`(-1)^{\tau}`}</M>、对换改变奇偶性
              </td>
              <td>数逆序不重不漏；<M>{String.raw`n\ge2`}</M> 时奇偶排列各占一半</td>
            </tr>
            <tr>
              <td>§1.2 n 阶行列式的定义</td>
              <td>行列式到底是什么？</td>
              <td>
                取不同行不同列的元素相乘、按排列符号求和；三角、反对角结构
              </td>
              <td>
                共有 <M>{String.raw`n!`}</M> 项；只有 2、3 阶能用对角线法则
              </td>
            </tr>
            <tr>
              <td>§1.3 行列式的性质</td>
              <td>行（列）变换怎样改变行列式？</td>
              <td>转置、交换、倍乘、倍加、按行（列）拆分</td>
              <td>交换变号；倍加要求 <M>{String.raw`i\ne j`}</M>；拆分一次只拆一行（列）</td>
            </tr>
            <tr>
              <td>§1.4 按行（列）展开</td>
              <td>如何把高阶降为低阶？</td>
              <td>余子式与代数余子式、展开定理、异乘变零、替换行、递推</td>
              <td>
                <M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M> 的符号；选 0 多或 1 多的行；递推起点
              </td>
            </tr>
            <tr>
              <td>§1.5 克拉默法则</td>
              <td>方程组何时有唯一解？</td>
              <td>
                <M>{String.raw`D`}</M> 与 <M>{String.raw`D_j`}</M>；齐次组 <M>{String.raw`D\ne0`}</M> 只有零解
              </td>
              <td>
                方程个数 = 未知量个数；<M>{String.raw`D\ne0`}</M>；<M>{String.raw`D=0`}</M> 要另行讨论
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>2. 方法选择：看到什么结构，先做什么</h4>
      <p>
        做行列式题有一个总原则：<strong>先判 0，再看结构，最后才降阶、化三角或拆分。</strong>
        下面这张表把“信号 → 首选方法”列在一起；考场上卡住时，回到这张表逐行对照。
      </p>
      <div className="table-scroll">
        <table className="min-w-[660px] lg:min-w-0">
          <thead>
            <tr>
              <th>看到的结构 / 信号</th>
              <th>首选方法</th>
              <th>关键操作</th>
              <th>注意</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>有零行 / 零列；两行（列）相同或成比例</td>
              <td>直接得 0</td>
              <td>用性质或定义一眼判断</td>
              <td>先看再算；一行为 0 也属于成比例</td>
            </tr>
            <tr>
              <td>每行（列）元素之和相等</td>
              <td>全部加到一列（行），提公因子</td>
              <td>列（行）倍加，化出全 1 列（行），再化三角</td>
              <td>加的是其余列；提出公因子后要乘回去</td>
            </tr>
            <tr>
              <td>三角 / 反对角</td>
              <td>对角线乘积 / 反对角公式</td>
              <td>
                主对角线相乘；反对角乘 <M>{String.raw`(-1)^{n(n-1)/2}`}</M>
              </td>
              <td>反对角符号；<M>{String.raw`n=1`}</M> 也成立</td>
            </tr>
            <tr>
              <td>箭形：第一行（列）多为 1，其余是对角块</td>
              <td>消“箭头” → 三角</td>
              <td>用第 2,…,n 列消第 1 列，再按第 1 列展开</td>
              <td>
                除以 <M>{String.raw`b`}</M> 时要求 <M>{String.raw`b\ne0`}</M>；<M>{String.raw`b=0`}</M> 单独看
              </td>
            </tr>
            <tr>
              <td>三对角 / 递推结构</td>
              <td>按第一行（列）展开，建立递推</td>
              <td>
                写 <M>{String.raw`D_1,D_2`}</M>，得 <M>{String.raw`D_n=pD_{n-1}-qD_{n-2}`}</M>，归纳或套通式
              </td>
              <td>写清 <M>{String.raw`n`}</M> 的范围；符号是减；<M>{String.raw`a=b`}</M> 分支</td>
            </tr>
            <tr>
              <td>某行（列）0 多、1 多</td>
              <td>按该行（列）展开</td>
              <td>元素 × 自己的代数余子式</td>
              <td>
                选 0 最多或 1 最多的行（列）；别漏 <M>{String.raw`(-1)^{i+j}`}</M>
              </td>
            </tr>
            <tr>
              <td>余子式的线性组合</td>
              <td>替换行（列），化为一个新行列式</td>
              <td>
                <M>{String.raw`\sum_j c_jA_{ij}`}</M> = 把第 <M>{String.raw`i`}</M> 行换成{' '}
                <M>{String.raw`(c_1,\cdots,c_n)`}</M>
              </td>
              <td>替换行与已有行相同/成比例 ⇒ 0；系数放对行</td>
            </tr>
            <tr>
              <td>某行（列）是两项之和</td>
              <td>按该行（列）拆分（一次一行/列）</td>
              <td>拆成若干个行列式；比例项、相同项为 0</td>
              <td>多行同时拆要逐层展开（<M>{String.raw`2^n`}</M> 项）</td>
            </tr>
            <tr>
              <td>
                各列含公共向量，或元素呈 <M>{String.raw`c+x_iy_j`}</M> 型
              </td>
              <td>按列拆分；或作行（列）差构造比例行（列）</td>
              <td>
                拆成“对角部分 + 公共部分”；或两行相减，使各行都沿{' '}
                <M>{String.raw`(y_1,\cdots,y_n)`}</M> 方向
              </td>
              <td>
                注意 <M>{String.raw`n=2`}</M> 与 <M>{String.raw`n\ge3`}</M> 的边界不同；常数{' '}
                <M>{String.raw`c`}</M> 要单独提出
              </td>
            </tr>
            <tr>
              <td>含参数 / 方程组</td>
              <td>算 <M>{String.raw`D`}</M> 并因式分解，再分情况</td>
              <td>
                <M>{String.raw`D\ne0`}</M> 用 Cramer；<M>{String.raw`D=0`}</M> 代回原方程组
              </td>
              <td>
                每个使 <M>{String.raw`D=0`}</M> 的根都要讨论；<M>{String.raw`n\times n`}</M> 才能谈 <M>{String.raw`D`}</M>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        把这张表压成一页决策图，就是图 1.11。复习时可以拿它自问：我现在卡在哪一步？是没看出结构，还是条件用错了？
      </p>
      <MethodDecisionMap />

      <h4>3. 必背公式与适用条件</h4>
      <p>
        下面的每一条都要能“连着条件一起背”。公式本身只是半句话，适用条件才是另一半。
      </p>
      <div className="table-scroll">
        <table className="min-w-[660px] lg:min-w-0">
          <thead>
            <tr>
              <th>公式 / 结论</th>
              <th>适用条件与说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <M>{String.raw`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`}</M>；三阶对角线法则
              </td>
              <td>
                直接计算用；三阶对角线法则<strong>只适用于 2、3 阶</strong>，4 阶及以上不能用
              </td>
            </tr>
            <tr>
              <td>三角行列式 = 主对角线元素之积</td>
              <td>上（下）三角、对角行列式；注意是“主对角线”</td>
            </tr>
            <tr>
              <td>
                反对角行列式 <M>{String.raw`=(-1)^{n(n-1)/2}a_{1n}a_{2,n-1}\cdots a_{n1}`}</M>
              </td>
              <td>反对角线形；符号由逆序数决定，<M>{String.raw`n=1`}</M> 也成立</td>
            </tr>
            <tr>
              <td>
                交换两行变号；某行乘 <M>{String.raw`k`}</M> 提 <M>{String.raw`k`}</M>；
                <M>{String.raw`r_i+kr_j`}</M> 不变；<M>{String.raw`|kA|=k^n|A|`}</M>
              </td>
              <td>
                倍加要求 <M>{String.raw`i\ne j`}</M>；<M>{String.raw`|kA|`}</M> 是“每行都乘 <M>{String.raw`k`}</M>”，
                与“某一行乘 <M>{String.raw`k`}</M>”不同
              </td>
            </tr>
            <tr>
              <td>
                按行（列）拆分：<M>{String.raw`|\cdots,\alpha+\beta,\cdots|=|\cdots,\alpha,\cdots|+|\cdots,\beta,\cdots|`}</M>
              </td>
              <td>一次只拆一行（列）；多行同时拆要逐层展开</td>
            </tr>
            <tr>
              <td>
                展开定理 <M>{String.raw`D=\sum_j a_{ij}A_{ij}`}</M>；
                <M>{String.raw`A_{ij}=(-1)^{i+j}M_{ij}`}</M>；
                异乘变零 <M>{String.raw`\sum_j a_{kj}A_{ij}=0\ (k\ne i)`}</M>
              </td>
              <td>
                元素与代数余子式必须同行同列；选 0 多或 1 多的行（列）；<M>{String.raw`A_{ij}`}</M> 不是{' '}
                <M>{String.raw`M_{ij}`}</M>
              </td>
            </tr>
            <tr>
              <td>
                替换行 <M>{String.raw`\sum_j c_jA_{ij}`}</M> = 把第 <M>{String.raw`i`}</M> 行换成{' '}
                <M>{String.raw`(c_1,\cdots,c_n)`}</M> 后的行列式
              </td>
              <td>替换行与已有行相同/成比例 ⇒ 0；系数按列的顺序排</td>
            </tr>
            <tr>
              <td>
                三对角：<M>{String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`}</M>（<M>{String.raw`n\ge3`}</M>）；
                <M>{String.raw`D_n=\frac{a^{n+1}-b^{n+1}}{a-b}`}</M>（<M>{String.raw`a\ne b`}</M>），
                <M>{String.raw`D_n=(n+1)a^n`}</M>（<M>{String.raw`a=b`}</M>）
              </td>
              <td>
                主对角 <M>{String.raw`a+b`}</M>、上副 <M>{String.raw`a`}</M>、下副 <M>{String.raw`b`}</M>；
                写 <M>{String.raw`D_1,D_2`}</M>；<M>{String.raw`a=b`}</M> 单独写一支
              </td>
            </tr>
            <tr>
              <td>
                行和相等型：主对角 <M>{String.raw`a`}</M>、其余 <M>{String.raw`b`}</M> 的 n 阶行列式{' '}
                <M>{String.raw`=(a+(n-1)b)(a-b)^{n-1}`}</M>
              </td>
              <td>
                <M>{String.raw`n\ge2`}</M>；先全部加到一列提公因子；<M>{String.raw`a=b`}</M> 时结果为 0
              </td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`\det(c+x_iy_j)`}</M>：<M>{String.raw`n\ge3`}</M> 时为 0；
                <M>{String.raw`n=2`}</M> 时为 <M>{String.raw`c(x_1-x_2)(y_1-y_2)`}</M>；
                <M>{String.raw`n=1`}</M> 时为 <M>{String.raw`c+x_1y_1`}</M>
              </td>
              <td>
                每行都含常数 <M>{String.raw`c`}</M>；作行差后各行都沿 <M>{String.raw`(y_1,\cdots,y_n)`}</M>{' '}
                方向，<M>{String.raw`n\ge3`}</M> 时至少两行成比例；<M>{String.raw`n=2`}</M> 直接展开
              </td>
            </tr>
            <tr>
              <td>
                克拉默法则 <M>{String.raw`x_j=D_j/D`}</M>
              </td>
              <td>
                n 个方程 n 个未知量且 <M>{String.raw`D\ne0`}</M>；<M>{String.raw`D_j`}</M> 是第{' '}
                <M>{String.raw`j`}</M> 列换成常数项列；<M>{String.raw`D=0`}</M> 不能用
              </td>
            </tr>
            <tr>
              <td>
                齐次组：<M>{String.raw`D\ne0`}</M> ⇔ 只有零解；<M>{String.raw`D=0`}</M> ⇔ 有非零解
              </td>
              <td>
                仅限 n 个方程 n 个未知量；方程个数与未知量个数不等时不能套用
              </td>
            </tr>
            <tr>
              <td>每行（列）元素之和为 0 ⇒ <M>{String.raw`D=0`}</M></td>
              <td>
                把其余列（行）加到第 1 列（行）得零列（行）；<M>{String.raw`n\ge2`}</M>，
                <M>{String.raw`n=1`}</M> 时 <M>{String.raw`a_{11}=0`}</M> 也成立
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>4. 常见失分点：不是不会，而是丢在细节</h4>
      <div className="table-scroll">
        <table className="min-w-[660px] lg:min-w-0">
          <thead>
            <tr>
              <th>类别</th>
              <th>典型错误</th>
              <th>正确做法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>符号</td>
              <td>
                交换两行忘变号；<M>{String.raw`A_{ij}`}</M> 漏 <M>{String.raw`(-1)^{i+j}`}</M>；
                反对角符号写错；提出负公因子漏负号
              </td>
              <td>每一步把依据写在旁边；先定符号，再算数值</td>
            </tr>
            <tr>
              <td>条件</td>
              <td>
                对 <M>{String.raw`D=0`}</M> 的方程组用 Cramer；把 <M>{String.raw`|kA|`}</M> 当成{' '}
                <M>{String.raw`k|A|`}</M>；4 阶用对角线法则；方程个数与未知量个数不等时套齐次推论
              </td>
              <td>公式旁写条件；拿到题先看阶数、方程个数、D 是否可能为 0</td>
            </tr>
            <tr>
              <td>方法</td>
              <td>
                一次拆两列；余子式求和忘乘系数或把 <M>{String.raw`A_{ij}`}</M> 当{' '}
                <M>{String.raw`M_{ij}`}</M>；递推不验证起点；替换行与已有行成比例还硬算
              </td>
              <td>一次只拆一行（列）；先写“替换第 i 行”再算；递推必写 D₁、D₂</td>
            </tr>
            <tr>
              <td>参数</td>
              <td>
                只讨论 <M>{String.raw`D\ne0`}</M>；<M>{String.raw`D=0`}</M> 只写一种情况；漏掉{' '}
                <M>{String.raw`a=b`}</M> 或 <M>{String.raw`b=0`}</M> 分支；约分时忘前提
              </td>
              <td>先因式分解 D，再对每个根代回；写清“当……时”</td>
            </tr>
            <tr>
              <td>书写</td>
              <td>只有答案没有过程；证明题不引依据；解完不回代；结论不完整</td>
              <td>关键步骤单独成行；每步注明性质或定理；回代检验；结论写全</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ExamNote title="进考场前：把“步骤分”写在哪里">
        <p>
          <strong>化三角：</strong>每步操作写出来（如 <M>{String.raw`r_2-2r_1`}</M>），交换与提公因子单独注明。
          只写一个结果，最多拿部分分。
        </p>
        <p>
          <strong>展开：</strong>写清“按第几行（列）展开”，每个元素乘自己的代数余子式，符号不丢。
        </p>
        <p>
          <strong>余子式求和：</strong>先写出“替换第 <M>{String.raw`i`}</M> 行”的公式，再算新行列式；
          能一眼判 0 的（替换行与已有行成比例）先判 0。
        </p>
        <p>
          <strong>递推：</strong>写清按哪一行展开、递推式及 <M>{String.raw`n`}</M> 的范围、<M>{String.raw`D_1,D_2`}</M>，
          再用归纳法验证。只写递推不验证起点，是常见扣分点。
        </p>
        <p>
          <strong>Cramer / 参数：</strong>写出 D 的因式分解、<M>{String.raw`D\ne0`}</M> 的结论、
          <M>{String.raw`D=0`}</M> 的逐支讨论；最后回代检验。每一步“因为……所以……”都值得写出来。
        </p>
      </ExamNote>

      <h3>二、典型例题分析</h3>
      <p>
        下面 6 道题按考场大题的写法给出。建议先遮住“解”，自己写出关键步骤，再对照。
        注意“思路”一栏是拿到题后最先该想的事，“方法”一栏是这一类题的通用套路。
      </p>

      <Example
        label="例 1.30"
        title="先拆分、后还原：一个 4 阶行列式的两种性质用法"
        tag="考试风格"
        problem={
          <>
            <p>设 4 阶行列式</p>
            <Eq>
              {String.raw`D=\begin{vmatrix}2&1&1&1\\1&3&1&1\\1&1&4&1\\1&1&1&5\end{vmatrix}.`}
            </Eq>
            <p>(1) 计算 D；</p>
            <p>
              (2) 记 D 的四列依次为 <M>{String.raw`\gamma_1,\gamma_2,\gamma_3,\gamma_4`}</M>，计算
            </p>
            <Eq>
              {String.raw`D'=\begin{vmatrix}\gamma_1+\gamma_2&\gamma_2+\gamma_3&\gamma_3+\gamma_4&\gamma_4\end{vmatrix}.`}
            </Eq>
          </>
        }
        idea={
          <>
            观察 D 的每一列：都含一个共同的 <M>{String.raw`(1,1,1,1)^T`}</M>。把第 <M>{String.raw`j`}</M>{' '}
            列拆成“对角列 + 全 1 列”，用按列拆分；拆开后凡有两列同时取全 1 列，两列相同，行列式为 0，
            只剩 5 项。第 (2) 问反过来，用列倍加把组合还原成 <M>{String.raw`\gamma_1,\gamma_2,\gamma_3,\gamma_4`}</M>。
          </>
        }
        solution={
          <>
            <p>
              (1) 记 <M>{String.raw`u=(1,1,1,1)^T`}</M>，则 D 的四列分别为
            </p>
            <Eq>
              {String.raw`e_1+u,\qquad 2e_2+u,\qquad 3e_3+u,\qquad 4e_4+u,`}
            </Eq>
            <p>
              其中 <M>{String.raw`e_j`}</M> 是第 <M>{String.raw`j`}</M> 个分量为 1、其余为 0 的列向量。
              按列拆分：每次把一列拆成两项，共 <M>{String.raw`2^4=16`}</M> 项；其中有两列同时取{' '}
              <M>{String.raw`u`}</M> 的项，两列完全相同，值为 0。只留下：
            </p>
            <p>
              ① 四列都取对角列：<M>{String.raw`|e_1,\,2e_2,\,3e_3,\,4e_4|=1\cdot2\cdot3\cdot4=24`}</M>；
            </p>
            <p>
              ② 恰有一列取 <M>{String.raw`u`}</M>：若第 <M>{String.raw`j`}</M> 列取 <M>{String.raw`u`}</M>，
              其余列取对角列，把其余列的公因子提出后，剩下的行列式等于 1，故该项为{' '}
              <M>{String.raw`\prod_{i\ne j}a_i`}</M>（这里 <M>{String.raw`a_1=1,a_2=2,a_3=3,a_4=4`}</M>）：
            </p>
            <Eq>{String.raw`24,\qquad 12,\qquad 8,\qquad 6\qquad(j=1,2,3,4).`}</Eq>
            <p>例如 <M>{String.raw`j=2`}</M> 时，</p>
            <Eq>
              {String.raw`|e_1,\,u,\,3e_3,\,4e_4|=3\cdot4\,|e_1,\,u,\,e_3,\,e_4|=12\cdot1=12,`}
            </Eq>
            <p>
              而 <M>{String.raw`|e_1,u,e_3,e_4|=1`}</M>（按第 1 行展开即可）。
            </p>
            <Eq>{String.raw`D=24+24+12+8+6=74.`}</Eq>
            <p>(2) 对 <M>{String.raw`D'`}</M> 依次作列倍加：</p>
            <Eq>
              {String.raw`\begin{aligned}c_3&\leftarrow c_3-c_4:\quad \gamma_3+\gamma_4-\gamma_4=\gamma_3,\\c_2&\leftarrow c_2-c_3:\quad \gamma_2+\gamma_3-\gamma_3=\gamma_2,\\c_1&\leftarrow c_1-c_2:\quad \gamma_1+\gamma_2-\gamma_2=\gamma_1.\end{aligned}`}
            </Eq>
            <p>
              每次都是“某列加上另一列的 <M>{String.raw`k`}</M> 倍”，行列式不变，故
              <M>{String.raw`D'=|\gamma_1,\gamma_2,\gamma_3,\gamma_4|=D=74`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            拆分时先找“每列共有的部分”；一次拆一列、分层展开；相同列或比例列直接判 0。
            第 (2) 问用倍加还原，注意用更新后的列继续消。
          </>
        }
        pitfall={
          <>
            ① 把四列同时拆开时漏项（应为 16 项，虽然大多数为 0）；② 误以为 <M>{String.raw`D'=0`}</M> 或{' '}
            <M>{String.raw`D'=2D`}</M>；③ 在 (2) 中作 <M>{String.raw`c_3-c_4`}</M>{' '}
            后没有用新列继续消，导致还原失败。
          </>
        }
        method={
          <>
            性质题两条线：<strong>“拆”</strong>（把和拆开，用比例项消去）与<strong>“还”</strong>
            （用倍加把组合还原）。先看哪条线更短，并写清每一步是拆分、倍加还是提公因子。
          </>
        }
      />

      <Example
        label="例 1.31"
        title="箭形行列式：把“箭头”消成三角"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`n\ge2`}</M>，<M>{String.raw`b\ne0`}</M>，计算 <M>{String.raw`n`}</M>{' '}
              阶行列式
            </p>
            <Eq>
              {String.raw`D_n=\begin{vmatrix}a&1&1&\cdots&1\\1&b&0&\cdots&0\\1&0&b&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&0&0&\cdots&b\end{vmatrix},`}
            </Eq>
            <p>
              并求 <M>{String.raw`a=3,\ b=2,\ n=5`}</M> 时的值。
            </p>
          </>
        }
        idea={
          <>
            除第一行、第一列外，其余部分是对角阵。第 2 列到第 <M>{String.raw`n`}</M> 列各自只有一个{' '}
            <M>{String.raw`b`}</M>；把它们各乘 <M>{String.raw`1/b`}</M> 加到第 1 列，第一列除第 1 个元素外全部变成 0，
            直接化成三角形。
          </>
        }
        solution={
          <>
            <p>
              把第 <M>{String.raw`2,3,\cdots,n`}</M> 列各乘 <M>{String.raw`1/b`}</M>{' '}
              后加到第 1 列（倍加，行列式不变）：
            </p>
            <Eq>{String.raw`c_1\leftarrow c_1-\frac1b(c_2+c_3+\cdots+c_n).`}</Eq>
            <p>
              第 <M>{String.raw`j`}</M> 列（<M>{String.raw`j\ge2`}</M>）只在第 <M>{String.raw`j`}</M>{' '}
              行有 <M>{String.raw`b`}</M>，其余为 0，所以
            </p>
            <Eq>
              {String.raw`\frac1b(c_2+\cdots+c_n)=\Bigl(\frac{n-1}{b},1,1,\cdots,1\Bigr)^T.`}
            </Eq>
            <p>
              于是第 1 列变为{' '}
              <M>{String.raw`\bigl(a-\frac{n-1}{b},\,0,\,0,\cdots,0\bigr)^T`}</M>。按第 1 列展开：
              右下角是 <M>{String.raw`n-1`}</M> 阶对角块 <M>{String.raw`\operatorname{diag}(b,\cdots,b)`}</M>，故
            </p>
            <Eq>
              {String.raw`D_n=\Bigl(a-\frac{n-1}{b}\Bigr)b^{n-1}=ab^{n-1}-(n-1)b^{n-2}=b^{n-2}\bigl(ab-(n-1)\bigr).`}
            </Eq>
            <p>
              当 <M>{String.raw`n=2`}</M> 时，<M>{String.raw`D_2=ab-1`}</M>（与直接计算{' '}
              <M>{String.raw`\begin{vmatrix}a&1\\1&b\end{vmatrix}=ab-1`}</M> 一致）；
              当 <M>{String.raw`n=5,\ a=3,\ b=2`}</M> 时，<M>{String.raw`D_5=2^3(6-4)=16`}</M>。
            </p>
            <p>
              <strong>边界说明：</strong>题设 <M>{String.raw`b\ne0`}</M> 是为了能除以 <M>{String.raw`b`}</M>。
              若 <M>{String.raw`b=0`}</M>：<M>{String.raw`n=2`}</M> 时 <M>{String.raw`D_2=-1`}</M>；
              <M>{String.raw`n\ge3`}</M> 时第 2、3 行都是 <M>{String.raw`(1,0,\cdots,0)`}</M>，
              故 <M>{String.raw`D_n=0`}</M>。所以 <M>{String.raw`b=0`}</M> 要单独讨论。
            </p>
          </>
        }
        keyPoint={
          <>
            箭形（爪形）行列式的通用策略：用“箭头”上的 1 把第一列的其余元素消成 0，化成三角形；
            先消再展开，不要一上来就按第一行展开成 <M>{String.raw`n`}</M> 项。
          </>
        }
        pitfall={
          <>
            ① 漏掉 <M>{String.raw`1/b`}</M> 因子，把第一列写成 <M>{String.raw`a-(n-1)`}</M>；
            ② 把 <M>{String.raw`b^{n-1}`}</M> 误写成 <M>{String.raw`b^n`}</M>；③ 没有单独讨论{' '}
            <M>{String.raw`b=0`}</M>；④ 直接按第一行展开，越算越乱。
          </>
        }
        method={
          <>
            遇到“第一行（列）全为 1、其余是对角”的箭形结构：先消箭头 → 三角。
            用 <M>{String.raw`n=2,3`}</M> 验证结果（<M>{String.raw`D_2=ab-1`}</M>，
            <M>{String.raw`D_3=b(ab-2)`}</M>）。
          </>
        }
      />

      <Example
        label="例 1.32"
        title="三对角递推：含参数 a 的考场完整书写"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`a`}</M> 为实数，<M>{String.raw`D_n`}</M> 为 <M>{String.raw`n`}</M>{' '}
              阶三对角行列式：主对角线元素全为 <M>{String.raw`2a`}</M>，上、下副对角线元素全为{' '}
              <M>{String.raw`a`}</M>，其余元素为 0（<M>{String.raw`n\ge1`}</M>）。
            </p>
            <p>
              (1) 建立 <M>{String.raw`D_n`}</M> 的递推关系，并写出 <M>{String.raw`D_1,D_2`}</M>；
            </p>
            <p>
              (2) 证明 <M>{String.raw`D_n=(n+1)a^n`}</M>；
            </p>
            <p>
              (3) 求主对角线全为 4、上、下副对角线全为 2 的 5 阶行列式。
            </p>
          </>
        }
        idea={
          <>
            按第一行展开：第一行只有 <M>{String.raw`2a`}</M> 与 <M>{String.raw`a`}</M>{' '}
            两个非零元；<M>{String.raw`a`}</M> 对应的余子式提出一个 <M>{String.raw`a`}</M>{' '}
            后，正好是 <M>{String.raw`D_{n-2}`}</M>。先算 <M>{String.raw`D_1,D_2`}</M>，再用数学归纳法。
          </>
        }
        solution={
          <>
            <p>
              (1) 当 <M>{String.raw`n\ge3`}</M> 时，按第 1 行展开：
            </p>
            <Eq>
              {String.raw`D_n=2aD_{n-1}-a\begin{vmatrix}a&a&0&\cdots&0\\0&2a&a&\cdots&0\\0&a&2a&\ddots&\vdots\\\vdots&\vdots&\ddots&\ddots&a\\0&0&\cdots&a&2a\end{vmatrix},`}
            </Eq>
            <p>
              其中后面的 <M>{String.raw`n-1`}</M> 阶行列式的第 1 列只有第一个元素{' '}
              <M>{String.raw`a`}</M> 非零，按第 1 列展开得 <M>{String.raw`aD_{n-2}`}</M>。因此
            </p>
            <Eq>
              {String.raw`D_n=2aD_{n-1}-a^2D_{n-2}\qquad(n\ge3),`}
            </Eq>
            <p>又</p>
            <Eq>
              {String.raw`D_1=2a,\qquad D_2=\begin{vmatrix}2a&a\\a&2a\end{vmatrix}=4a^2-a^2=3a^2.`}
            </Eq>
            <p>
              (2) 归纳证明。当 <M>{String.raw`n=1`}</M> 时，<M>{String.raw`D_1=2a=(1+1)a^1`}</M>；
              当 <M>{String.raw`n=2`}</M> 时，<M>{String.raw`D_2=3a^2=(2+1)a^2`}</M>，结论成立。
            </p>
            <p>
              假设 <M>{String.raw`n\ge3`}</M> 时结论对 <M>{String.raw`n-1`}</M>、<M>{String.raw`n-2`}</M>{' '}
              成立，即 <M>{String.raw`D_{n-1}=na^{n-1}`}</M>，
              <M>{String.raw`D_{n-2}=(n-1)a^{n-2}`}</M>。则
            </p>
            <Eq>
              {String.raw`D_n=2a\cdot na^{n-1}-a^2\cdot(n-1)a^{n-2}=\bigl(2n-(n-1)\bigr)a^n=(n+1)a^n.`}
            </Eq>
            <p>
              由数学归纳法，对一切 <M>{String.raw`n\ge1`}</M> 有 <M>{String.raw`D_n=(n+1)a^n`}</M>。
            </p>
            <p>
              (3) 取 <M>{String.raw`a=2`}</M>，<M>{String.raw`n=5`}</M>，得{' '}
              <M>{String.raw`D_5=(5+1)\cdot2^5=192`}</M>。
            </p>
            <p>递推验证：</p>
            <Eq>
              {String.raw`D_1=4,\quad D_2=12,\quad D_3=32,\quad D_4=80,\quad D_5=192.`}
            </Eq>
          </>
        }
        keyPoint={
          <>
            三对角递推题的标准书写：<strong>写清按哪一行展开 → 得递推并注明 n 的范围 → 写出 D₁、D₂ → 归纳验证 → 代回特例</strong>。
            注意归纳时起点 <M>{String.raw`n=1,2`}</M> 都要验证。
          </>
        }
        pitfall={
          <>
            ① 展开时把 <M>{String.raw`-a^2`}</M> 写成 <M>{String.raw`+a^2`}</M>；
            ② 只写递推、不验证 <M>{String.raw`D_1,D_2`}</M>；③ 归纳时不检查 <M>{String.raw`n=1,2`}</M>；
            ④ 把 <M>{String.raw`(n+1)a^n`}</M> 与 <M>{String.raw`(n+1)2^n`}</M>{' '}
            混用（<M>{String.raw`a`}</M> 是参数，2 只是第 (3) 问的取值）。
          </>
        }
        method={
          <>
            <strong>另解（提公因子）：</strong>当 <M>{String.raw`a\ne0`}</M> 时，从每一行提出{' '}
            <M>{String.raw`a`}</M>，得{' '}
            <M>{String.raw`D_n=a^nE_n`}</M>，其中 <M>{String.raw`E_n`}</M> 是主对角 2、上下副对角线 1 的标准三对角行列式，
            由 §1.4 的标准模型 <M>{String.raw`E_n=n+1`}</M>，故 <M>{String.raw`D_n=(n+1)a^n`}</M>。
            当 <M>{String.raw`a=0`}</M> 时，原行列式为零矩阵的行列式，值为 0，而 <M>{String.raw`(n+1)a^n=0`}</M>（<M>{String.raw`n\ge1`}</M>），结论同样成立。
            这也对应 §1.4 一般通式（主对角 <M>{String.raw`a+b`}</M>、上副 <M>{String.raw`a`}</M>、下副{' '}
            <M>{String.raw`b`}</M>）中 <M>{String.raw`a=b`}</M> 的情形。考场上遇到一般{' '}
            <M>{String.raw`(a+b,a,b)`}</M>，按同一框架书写，通式为{' '}
            <M>{String.raw`\frac{a^{n+1}-b^{n+1}}{a-b}`}</M>（<M>{String.raw`a\ne b`}</M>）与{' '}
            <M>{String.raw`(n+1)a^n`}</M>（<M>{String.raw`a=b`}</M>）。
          </>
        }
      />

      <Example
        label="例 1.33"
        title="余子式之和：用替换行把“一堆代数余子式”变成一个行列式"
        tag="考试风格"
        problem={
          <>
            <p>设 4 阶行列式</p>
            <Eq>
              {String.raw`D=\begin{vmatrix}1&1&1&1\\1&2&1&1\\2&1&3&1\\1&1&2&3\end{vmatrix},`}
            </Eq>
            <p>
              记 <M>{String.raw`A_{ij}`}</M> 为元素 <M>{String.raw`a_{ij}`}</M> 的代数余子式。求：
            </p>
            <p>
              (1) <M>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}`}</M>；
            </p>
            <p>
              (2) <M>{String.raw`A_{31}+2A_{32}+3A_{33}+4A_{34}`}</M>；
            </p>
            <p>
              (3) <M>{String.raw`A_{41}+2A_{42}+3A_{43}+4A_{44}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            把系数 <M>{String.raw`(c_1,c_2,c_3,c_4)`}</M> 放到被求和的代数余子式所在的那一行，构造新行列式：
            <M>{String.raw`\sum_j c_jA_{ij}`}</M> 等于把第 <M>{String.raw`i`}</M> 行换成{' '}
            <M>{String.raw`(c_1,c_2,c_3,c_4)`}</M> 后的行列式。替换行与已有行相同或成比例则为 0；否则算新行列式。
          </>
        }
        solution={
          <>
            <p>
              用替换行公式：<M>{String.raw`\sum_{j=1}^4 c_jA_{ij}`}</M> 等于把第 <M>{String.raw`i`}</M>{' '}
              行换成 <M>{String.raw`(c_1,c_2,c_3,c_4)`}</M> 后的行列式。
            </p>
            <p>
              (1) 系数为 <M>{String.raw`(1,1,1,1)`}</M>。替换第 2 行后与第 1 行相同，故{' '}
              <M>{String.raw`A_{21}+A_{22}+A_{23}+A_{24}=0`}</M>。
              （也可直接用异乘变零：第 1 行恰为 <M>{String.raw`(1,1,1,1)`}</M>，故{' '}
              <M>{String.raw`a_{11}A_{21}+a_{12}A_{22}+a_{13}A_{23}+a_{14}A_{24}=0`}</M>。）
            </p>
            <p>
              (2) 系数为 <M>{String.raw`(1,2,3,4)`}</M>。替换第 3 行，得
            </p>
            <Eq>
              {String.raw`B=\begin{vmatrix}1&1&1&1\\1&2&1&1\\1&2&3&4\\1&1&2&3\end{vmatrix}.`}
            </Eq>
            <p>把第 1 行分别从第 2、3、4 行减去：</p>
            <Eq>
              {String.raw`B=\begin{vmatrix}1&1&1&1\\0&1&0&0\\0&1&2&3\\0&0&1&2\end{vmatrix}=1\cdot\begin{vmatrix}1&0&0\\1&2&3\\0&1&2\end{vmatrix}=1\cdot(4-3)=1.`}
            </Eq>
            <p>
              故 <M>{String.raw`A_{31}+2A_{32}+3A_{33}+4A_{34}=1`}</M>。
            </p>
            <p>
              (3) 系数仍为 <M>{String.raw`(1,2,3,4)`}</M>。替换第 4 行，得
            </p>
            <Eq>
              {String.raw`C=\begin{vmatrix}1&1&1&1\\1&2&1&1\\2&1&3&1\\1&2&3&4\end{vmatrix}.`}
            </Eq>
            <p>
              作行变换 <M>{String.raw`r_2-r_1,\ r_3-2r_1,\ r_4-r_1`}</M>，再作{' '}
              <M>{String.raw`r_3+r_2,\ r_4-r_2`}</M>，最后 <M>{String.raw`r_4-2r_3`}</M>（都是倍加，行列式不变）：
            </p>
            <Eq>
              {String.raw`C=\begin{vmatrix}1&1&1&1\\0&1&0&0\\0&-1&1&-1\\0&1&2&3\end{vmatrix}=\begin{vmatrix}1&1&1&1\\0&1&0&0\\0&0&1&-1\\0&0&0&5\end{vmatrix}=5.`}
            </Eq>
            <p>
              故 <M>{String.raw`A_{41}+2A_{42}+3A_{43}+4A_{44}=5`}</M>。
            </p>
            <p>
              追问：若求 <M>{String.raw`A_{41}+A_{42}+A_{43}+A_{44}`}</M>，替换第 4 行为{' '}
              <M>{String.raw`(1,1,1,1)`}</M>，与第 1 行相同，结果为 0。
            </p>
          </>
        }
        keyPoint={
          <>
            看到 <M>{String.raw`\sum c_jA_{ij}`}</M>，第一反应是<strong>“替换第 i 行”</strong>；系数直接搬到第{' '}
            <M>{String.raw`i`}</M> 行，位置不变（<M>{String.raw`A_{ij}`}</M> 已含{' '}
            <M>{String.raw`(-1)^{i+j}`}</M>）。替换行与已有行相同或成比例 ⇒ 0；否则算新行列式。
          </>
        }
        pitfall={
          <>
            ① 把系数放到列上（替换列）而不是行上；② 把 <M>{String.raw`A_{ij}`}</M> 当作{' '}
            <M>{String.raw`M_{ij}`}</M> 而漏掉符号；③ 替换行与已有行成比例却不先判断、硬算；
            ④ 题目若问“余子式之和”，忘记用 <M>{String.raw`M_{ij}=(-1)^{i+j}A_{ij}`}</M> 转换。
          </>
        }
        method={
          <>
            三步：① 看系数向量是否与已有行相同/成比例 → 直接 0（或异乘变零）；② 否则写出替换行后的行列式；
            ③ 用行变换造 0，化三角后取对角乘积。
          </>
        }
      />

      <Example
        label="例 1.34"
        title="含参数方程组：先因式分解 D，再逐支讨论"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`\lambda`}</M> 为实数，讨论方程组
            </p>
            <Eq>
              {String.raw`\begin{cases}\lambda x+y+z=1,\\x+\lambda y+z=1,\\x+y+2z=1\end{cases}`}
            </Eq>
            <p>
              的解：<M>{String.raw`\lambda`}</M> 取何值时有唯一解？唯一时用克拉默法则求解；
              <M>{String.raw`\lambda`}</M> 取何值时无解？<M>{String.raw`\lambda`}</M>{' '}
              取何值时有无穷多解？
            </p>
          </>
        }
        idea={
          <>
            先算系数行列式 <M>{String.raw`D`}</M> 并因式分解，得 <M>{String.raw`D=2\lambda(\lambda-1)`}</M>；
            <M>{String.raw`D\ne0`}</M> 时用 Cramer；<M>{String.raw`D=0`}</M> 的两个根{' '}
            <M>{String.raw`\lambda=0`}</M>、<M>{String.raw`\lambda=1`}</M>{' '}
            分别代回，看是“相加得矛盾”还是“方程重复、有自由变量”。
          </>
        }
        solution={
          <>
            <p>系数行列式</p>
            <Eq>
              {String.raw`D=\begin{vmatrix}\lambda&1&1\\1&\lambda&1\\1&1&2\end{vmatrix}=\lambda(2\lambda-1)-(2-1)+(1-\lambda)=2\lambda^2-2\lambda=2\lambda(\lambda-1).`}
            </Eq>
            <p>
              (1) 当 <M>{String.raw`\lambda\ne0`}</M> 且 <M>{String.raw`\lambda\ne1`}</M> 时，
              <M>{String.raw`D\ne0`}</M>，方程组有唯一解。计算
            </p>
            <Eq>
              {String.raw`D_1=\begin{vmatrix}1&1&1\\1&\lambda&1\\1&1&2\end{vmatrix}=\lambda-1,\qquad D_2=\begin{vmatrix}\lambda&1&1\\1&1&1\\1&1&2\end{vmatrix}=\lambda-1,`}
            </Eq>
            <Eq>
              {String.raw`D_3=\begin{vmatrix}\lambda&1&1\\1&\lambda&1\\1&1&1\end{vmatrix}=(\lambda-1)^2.`}
            </Eq>
            <p>于是</p>
            <Eq>
              {String.raw`x_1=\frac{D_1}{D}=\frac{\lambda-1}{2\lambda(\lambda-1)}=\frac{1}{2\lambda},\quad x_2=\frac{1}{2\lambda},\quad x_3=\frac{D_3}{D}=\frac{(\lambda-1)^2}{2\lambda(\lambda-1)}=\frac{\lambda-1}{2\lambda}.`}
            </Eq>
            <p>
              回代检验（以第 3 式为例）：
              <M>{String.raw`\frac{1}{2\lambda}+\frac{1}{2\lambda}+2\cdot\frac{\lambda-1}{2\lambda}=\frac{2+2\lambda-2}{2\lambda}=1`}</M>，
              第 1、2 式同理成立。
            </p>
            <p>
              (2) 当 <M>{String.raw`\lambda=0`}</M> 时，<M>{String.raw`D=0`}</M>，不能用 Cramer。
              原方程组为
              <M>{String.raw`y+z=1,\ x+z=1,\ x+y+2z=1`}</M>。
              前两式相加得 <M>{String.raw`x+y+2z=2`}</M>，与第三式矛盾，故无解。
              （此时 <M>{String.raw`D_1=D_2=-1\ne0`}</M>，也可由 <M>{String.raw`Dx_j=D_j`}</M> 立即判断无解。）
            </p>
            <p>
              (3) 当 <M>{String.raw`\lambda=1`}</M> 时，<M>{String.raw`D=0`}</M>。原方程组为
              <M>{String.raw`x+y+z=1`}</M>，<M>{String.raw`x+y+z=1`}</M>，
              <M>{String.raw`x+y+2z=1`}</M>。
              第 3 式减第 1 式得 <M>{String.raw`z=0`}</M>，于是 <M>{String.raw`x+y=1`}</M>，
              有无穷多解，例如 <M>{String.raw`(1,0,0)^T`}</M>；更一般地{' '}
              <M>{String.raw`(t,1-t,0)^T`}</M>（<M>{String.raw`t`}</M> 任意）。
              （此时 <M>{String.raw`D_1=D_2=D_3=0`}</M>；注意不能仅由 <M>{String.raw`D_j=0`}</M>{' '}
              断言无穷多解，要回到方程组检查，本题确实相容。）
            </p>
            <p>
              综上：<M>{String.raw`\lambda\ne0`}</M> 且 <M>{String.raw`\lambda\ne1`}</M> 时，唯一解{' '}
              <M>{String.raw`x=\Bigl(\frac{1}{2\lambda},\frac{1}{2\lambda},\frac{\lambda-1}{2\lambda}\Bigr)^T`}</M>；
              <M>{String.raw`\lambda=0`}</M> 时无解；<M>{String.raw`\lambda=1`}</M> 时有无穷多解。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数方程组的标准流程：<strong>算 D → 因式分解 → D ≠ 0 用 Cramer；D = 0 的每个根代回原方程判断</strong>
            无解还是无穷多解（齐次组则是非零解）。
          </>
        }
        pitfall={
          <>
            ① 只写 <M>{String.raw`D\ne0`}</M> 分支；② 看到 <M>{String.raw`D=0`}</M> 就写无解；
            ③ 约去 <M>{String.raw`\lambda-1`}</M> 时忘掉前提 <M>{String.raw`\lambda\ne1`}</M>；
            ④ 把“<M>{String.raw`D=0`}</M> 且 <M>{String.raw`D_j`}</M> 全为 0”直接当成“无穷多解”的充分条件——
            要回原方程组确认。
          </>
        }
        method={
          <>
            口诀：<strong>D ≠ 0 用公式，D = 0 回原式；齐次必有非零解，非齐次看矛盾/自由变量。</strong>
            写结论时按参数分段，一段一句，不漏根。
          </>
        }
      />

      <Example
        label="例 1.35"
        title="一题多解：每行元素之和为 0 的行列式"
        tag="证明 / 一题多解"
        problem={
          <>
            <p>
              设 <M>{String.raw`n\ge2`}</M>，<M>{String.raw`n`}</M> 阶行列式{' '}
              <M>{String.raw`D=|a_{ij}|`}</M> 的每一行元素之和都等于 0，即
            </p>
            <Eq>
              {String.raw`a_{i1}+a_{i2}+\cdots+a_{in}=0\qquad(i=1,2,\cdots,n).`}
            </Eq>
            <p>
              证明 <M>{String.raw`D=0`}</M>；并说明：若 <M>{String.raw`n`}</M> 个方程{' '}
              <M>{String.raw`n`}</M> 个未知量的齐次方程组的系数满足“每行元素之和为 0”，则它有非零解。
            </p>
          </>
        }
        idea={
          <>
            证明某个行列式为 0，两条常用路线：① 用性质化出零行或零列；② 构造齐次组的非零解，
            再用“<M>{String.raw`D\ne0`}</M> ⇒ 只有零解”的逆否命题。本题两条路都通，正好互相印证。
          </>
        }
        solution={
          <>
            <p>
              <strong>证法一（性质：出零列）。</strong>把第 <M>{String.raw`2,3,\cdots,n`}</M>{' '}
              列都加到第 1 列上（列倍加不改变行列式）。第 1 列的第 <M>{String.raw`i`}</M>{' '}
              个元素变成 <M>{String.raw`a_{i1}+a_{i2}+\cdots+a_{in}=0`}</M>，于是第 1 列全为 0，故{' '}
              <M>{String.raw`D=0`}</M>。
            </p>
            <p>
              <strong>证法二（齐次 / 克拉默）。</strong>取{' '}
              <M>{String.raw`x_1=x_2=\cdots=x_n=1`}</M>。第 <M>{String.raw`i`}</M> 个方程的左端为{' '}
              <M>{String.raw`a_{i1}\cdot1+\cdots+a_{in}\cdot1=0`}</M>，所以{' '}
              <M>{String.raw`(1,1,\cdots,1)^T`}</M> 是齐次方程组的一个非零解。若{' '}
              <M>{String.raw`D\ne0`}</M>，由克拉默法则（齐次组的唯一解只能是零解）知方程组只有零解，
              与这个非零解矛盾。故 <M>{String.raw`D=0`}</M>。
            </p>
            <p>
              <strong>说明。</strong>证法二同时给出了齐次方程组的非零解{' '}
              <M>{String.raw`(1,1,\cdots,1)^T`}</M>。注意这里只用了“<M>{String.raw`D\ne0`}</M> ⇒
              只有零解”这一半，它已经由克拉默法则严格证明，不需要等到第四章。
            </p>
            <p>
              同理，若每列元素之和为 0，把第 <M>{String.raw`2,3,\cdots,n`}</M>{' '}
              行都加到第 1 行，也可得 <M>{String.raw`D=0`}</M>（或对转置用证法一）。
              <M>{String.raw`n=1`}</M> 时条件即 <M>{String.raw`a_{11}=0`}</M>，结论也成立；
              <M>{String.raw`n\ge2`}</M> 是为了能“加列 / 加行”。
            </p>
          </>
        }
        keyPoint={
          <>
            证法一用性质（加列出零列），证法二用齐次组（构造非零解，逆否使用 Cramer）。
            考场上写一种即可；能写出两种，说明你把“性质”与“方程组”两条线真正打通了。
          </>
        }
        pitfall={
          <>
            ① 证法二误写“因为 <M>{String.raw`D=0`}</M>，所以有非零解”——这是把待证结论当理由；
            正确顺序是“已有非零解 <M>{String.raw`(1,\cdots,1)^T`}</M>，若 <M>{String.raw`D\ne0`}</M> 则只能有零解，矛盾，故{' '}
            <M>{String.raw`D=0`}</M>”；② 证法一忘了 <M>{String.raw`n\ge2`}</M> 才能加列；
            ③ 反过来不成立：<M>{String.raw`D=0`}</M> 并不要求每行和为 0（例如{' '}
            <M>{String.raw`\begin{vmatrix}1&0\\0&0\end{vmatrix}=0`}</M>）。
          </>
        }
        method={
          <>
            证明 <M>{String.raw`D=0`}</M> 的两大入口：<strong>性质</strong>（零行/零列、比例行/列）与{' '}
            <strong>齐次方程组</strong>（非零解）。看到“行和 / 列和”条件，优先想“全部加到一列（行）”；
            看到“齐次组有非零解”，优先想 <M>{String.raw`D=0`}</M>。
          </>
        }
      />

      <ExamNote title="做完大题，用 60 秒检查这四件事">
        <p>
          <strong>① 特例检验。</strong>n 阶通式代 <M>{String.raw`n=1,2`}</M>，看是否与直接计算一致：
          例 1.31 中 <M>{String.raw`D_2=ab-1`}</M>，例 1.32 中 <M>{String.raw`D_1=2a,\ D_2=3a^2`}</M>；
          递推题一定检查 <M>{String.raw`D_1,D_2`}</M>。边界值（<M>{String.raw`a=b`}</M>、<M>{String.raw`b=0`}</M>、{' '}
          <M>{String.raw`n=1`}</M>）也顺手看一眼。
        </p>
        <p>
          <strong>② 回代或换路核对。</strong>Cramer 的解代回每个方程；余子式求和用替换行算完后，
          可再用“异乘变零”或按另一行展开核对；化三角后用对角线乘积与展开结果对照。
        </p>
        <p>
          <strong>③ 符号检查。</strong>交换几次？代数余子式的 <M>{String.raw`(-1)^{i+j}`}</M> 有没有漏？
          反对角符号对不对？提出负公因子有没有把负号留下？换行/换列时符号是否跟着变了？
        </p>
        <p>
          <strong>④ 量级与结构检查。</strong>
          <M>{String.raw`|kA|=k^n|A|`}</M>：4 阶行列式每个元素乘 2 应放大 16 倍（每行提出一个 2），不是 2 倍；
          4 阶以上不用对角线法则；n 阶答案含 <M>{String.raw`n`}</M> 的指数或多项式时，用{' '}
          <M>{String.raw`n=1,2`}</M> 看量级是否合理。
        </p>
      </ExamNote>

      <Connection label="从第一章到后面">
        <p>
          第一章的方法会在后面不断“升级”。第二章引入矩阵与逆矩阵后，“<M>{String.raw`D\ne0`}</M>”
          将等价于“系数矩阵可逆”，克拉默公式会写成 <M>{String.raw`x=A^{-1}b`}</M>，
          还会出现 <M>{String.raw`|AB|=|A||B|`}</M> 这类新工具；第三章会从向量线性相关的角度解释{' '}
          <M>{String.raw`D=0`}</M> 与“齐次组有非零解”；第四章的高斯消元法会处理方程个数不等、
          <M>{String.raw`D=0`}</M>、无穷多解等一般情形；第五章的特征值则由{' '}
          <M>{String.raw`|\lambda E-A|=0`}</M> 决定。
        </p>
        <p>
          但无论后面走多远，第一章训练的两件事始终有用：<strong>先观察结构，再动笔</strong>；
          <strong>每一步都写清依据与条件</strong>。
        </p>
      </Connection>

      <h3>三、本章自测与下一步</h3>
      <p>
        下面 4 道综合演练覆盖本章四条主线：性质变换、余子式与展开、三对角递推、含参数方程组。
        建议闭卷限时 35 分钟完成，再对照解析。
      </p>
      <Quiz
        eyebrow="本章综合演练"
        title="四道题，检查你是否形成了做题流程"
        intro={
          <p>
            难度从 L3 到 L5：第 1 题性质，第 2 题余子式求和，第 3 题三对角递推（用 n 表示），
            第 4 题含参数方程组的完整讨论。独立完成后再看解析。
          </p>
        }
        questions={questions}
      />

      <KeyTakeaway
        points={[
          <>
            <strong>总顺序：</strong>先判 0（零行/列、比例行/列、行和或列和为 0），再看结构（三角、行和相等、箭形、三对角），
            最后才降阶、化三角或拆分。
          </>,
          <>
            <strong>结构题有固定套路：</strong>三对角 → 展开建递推并验证起点；箭形 → 消箭头化三角；
            余子式组合 → 替换行；行列是和 → 一次拆一行（列）。
          </>,
          <>
            <strong>参数题：</strong>先因式分解 D；D ≠ 0 用公式，D = 0 回原方程组逐支判断；
            n × n 齐次组 D = 0 ⇔ 有非零解；别漏 a = b、b = 0、n = 1 等边界。
          </>,
          <>
            <strong>证明与检查：</strong>证 D = 0 有两条入口（性质出零行/列，或构造齐次非零解）；
            做完用特例、回代、符号与阶数检查，把“思路—依据—条件”写完整。
          </>,
        ]}
      />

      <p>
        到这里，第一章正文结束。接下来有两件事值得做：先到{' '}
        <Link to="/practice" className="text-link">
          五层训练
        </Link>{' '}
        按 L1–L5 逐层查漏补缺（每层 3–4 题，覆盖概念、计算、性质、综合与证明）；
        再限时完成{' '}
        <Link to="/exam" className="text-link">
          期中风格专项卷（100 分）
        </Link>
        ，用 120 分钟模拟一次真实考试，然后对照评分要点自己批改。
        错题不要只看答案：回到对应例题，把“思路”一栏遮住，重新写一遍关键步骤。
      </p>
    </>
  );
}
