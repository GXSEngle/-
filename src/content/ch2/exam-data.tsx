import type { TimedExamData } from '@/components/exam/types';
import { Eq, M } from '@/components/ui/Tex';

export const EXAM2: TimedExamData = {
  kicker: 'Chapter 02 · Timed test',
  title: '第二章综合测试',
  durationMinutes: 120,
  totalPoints: 100,
  parts: [
    {
      id: 'choice',
      label: '一',
      title: '选择题',
      instructions: (
        <p>
          共 7 小题，每小题 4 分，共 28 分。每小题只有一个正确答案；请把答案填在题号后。建议控制在 15 分钟内。
        </p>
      ),
      questions: [
        {
          id: 'ch2-exam-c1',
          type: 'choice',
          points: 4,
          topic: '矩阵乘法 · 维数',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 <M>{String.raw`3\times2`}</M> 矩阵，<M>B</M> 为 <M>{String.raw`2\times3`}</M> 矩阵，则下列结论正确的是（　）。
              </p>
            </>
          ),
          options: [
            <><M>AB</M> 无意义，<M>BA</M> 有意义</>,
            <><M>AB</M> 有意义，<M>BA</M> 无意义</>,
            <>
              <M>AB</M> 与 <M>BA</M> 都有意义，阶数分别为 <M>{String.raw`3\times3`}</M> 与 <M>{String.raw`2\times2`}</M>
            </>,
            <><M>A+B</M> 有意义</>,
          ],
          correct: 2,
          explanation: (
            <>
              <p>
                <M>AB</M>：<M>{String.raw`(3\times2)(2\times3)`}</M>，中间 2 = 2，结果是 <M>{String.raw`3\times3`}</M>；<M>BA</M>：{' '}
                <M>{String.raw`(2\times3)(3\times2)`}</M>，中间 3 = 3，结果是 <M>{String.raw`2\times2`}</M>。两者都有意义。
              </p>
              <p>
                <M>A+B</M> 要求同型，而 <M>A</M> 与 <M>B</M> 形状不同，不能相加。选 C。
              </p>
            </>
          ),
          pitfall: (
            <>
              以为“矩阵乘法只有一种顺序”或“不同型不能相乘”；乘法只看“左列 = 右行”，与两个矩阵是否同型无关。
            </>
          ),
        },
        {
          id: 'ch2-exam-c2',
          type: 'choice',
          points: 4,
          topic: '伴随矩阵 · 行列式',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=2`}</M>，则 <M>{String.raw`|A^*|=`}</M>（　）。
              </p>
            </>
          ),
          options: [
            <><M>2</M></>,
            <><M>4</M></>,
            <><M>8</M></>,
            <><M>16</M></>,
          ],
          correct: 1,
          explanation: (
            <>
              <p>
                对 <M>{String.raw`AA^*=|A|E`}</M> 两边取行列式：<M>{String.raw`|A||A^*|=|A|^3`}</M>。因 <M>{String.raw`|A|=2\ne0`}</M>，两边除以 2，得{' '}
                <M>{String.raw`|A^*|=|A|^2=4`}</M>。选 B。
              </p>
            </>
          ),
          pitfall: (
            <>
              把 <M>{String.raw`|A^*|`}</M> 当成 <M>{String.raw`|A|`}</M> 或 <M>{String.raw`|A|^3`}</M>；公式是 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>。
            </>
          ),
        },
        {
          id: 'ch2-exam-c3',
          type: 'choice',
          points: 4,
          topic: '可逆的充要条件',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 <M>n</M> 阶方阵。下列条件中，<strong>不能</strong>推出 <M>A</M> 可逆的是（　）。
              </p>
            </>
          ),
          options: [
            <><M>{String.raw`|A|\ne0`}</M></>,
            <><M>A</M> 可经初等行变换化为 <M>E</M></>,
            <><M>A</M> 是若干初等矩阵的乘积</>,
            <><M>{String.raw`A^*=O`}</M></>,
          ],
          correct: 3,
          explanation: (
            <>
              <p>
                A、B、C 都是可逆的等价条件：<M>{String.raw`|A|\ne0`}</M> 直接判定可逆；<M>{String.raw`A\overset{r}{\sim}E`}</M> 与“<M>A</M> 是初等矩阵乘积”等价于 <M>A</M> 可逆。
              </p>
              <p>
                D 不能推出：若 <M>A</M> 可逆，则 <M>{String.raw`A^{-1}=A^*/|A|`}</M> 存在，<M>{String.raw`|A^*|=|A|^{n-1}\ne0`}</M>，所以 <M>{String.raw`A^*`}</M>{' '}
                一定可逆，不可能等于零矩阵。事实上 <M>{String.raw`A^*=O`}</M> 时 <M>A</M> 必不可逆。选 D。
              </p>
            </>
          ),
          pitfall: (
            <>
              把“<M>{String.raw`A^*=O`}</M>”当作可逆条件；它是“所有代数余子式为 0”，恰好排除了可逆（可逆矩阵的伴随矩阵也可逆）。
            </>
          ),
        },
        {
          id: 'ch2-exam-c4',
          type: 'choice',
          points: 4,
          topic: '矩阵方程 · 配项',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>A,B</M> 为同阶方阵，且满足 <M>{String.raw`AB=3A+5B`}</M>，则 <M>{String.raw`(A-5E)(B-3E)=`}</M>（　）。
              </p>
            </>
          ),
          options: [
            <><M>15E</M></>,
            <><M>8E</M></>,
            <><M>6E</M></>,
            <><M>2E</M></>,
          ],
          correct: 0,
          explanation: (
            <>
              <p>
                展开：
              </p>
              <Eq>{String.raw`(A-5E)(B-3E)=AB-3A-5B+15E.`}</Eq>
              <p>
                由 <M>AB=3A+5B</M>，前四项 <M>AB-3A-5B=O</M>，所以原式等于 <M>15E</M>。选 A。
              </p>
            </>
          ),
          pitfall: (
            <>
              配项时符号或系数写错；先展开目标式、再与已知等式对照，最不容易错。注意常数项要写成 <M>15E</M> 而不是数 15。
            </>
          ),
        },
        {
          id: 'ch2-exam-c5',
          type: 'choice',
          points: 4,
          topic: '伴随 · 逆 · 行列式',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 3 阶可逆矩阵，且满足 <M>{String.raw`A^*=4A^{-1}`}</M>，则 <M>{String.raw`|A|=`}</M>（　）。
              </p>
            </>
          ),
          options: [
            <><M>4</M></>,
            <><M>2</M></>,
            <><M>16</M></>,
            <><M>8</M></>,
          ],
          correct: 0,
          explanation: (
            <>
              <p>
                在 <M>{String.raw`A^*=4A^{-1}`}</M> 两边左乘 <M>A</M>：
              </p>
              <Eq>{String.raw`AA^*=4AA^{-1}=4E.`}</Eq>
              <p>
                而 <M>{String.raw`AA^*=|A|E`}</M>，所以 <M>{String.raw`|A|E=4E`}</M>，即 <M>{String.raw`|A|=4`}</M>。选 A。
              </p>
            </>
          ),
          pitfall: (
            <>
              直接用 <M>{String.raw`|A^*|=|A|^{n-1}`}</M> 与 <M>{String.raw`A^*=4A^{-1}`}</M> 时，要注意 <M>{String.raw`|4A^{-1}|=4^3|A|^{-1}`}</M>，也能得到{' '}
              <M>{String.raw`|A|^2=64`}</M>；但若漏掉 <M>{String.raw`4^3`}</M> 就会算出错误结果。更快的办法是先左乘 <M>A</M>，避免阶数。
            </>
          ),
        },
        {
          id: 'ch2-exam-c6',
          type: 'choice',
          points: 4,
          topic: '含参数秩',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`A=\begin{pmatrix}1&2&1\\2&a&2\\1&2&a\end{pmatrix}`}</M>。若 <M>{String.raw`r(A)=2`}</M>，则 <M>a=</M>（　）。
              </p>
            </>
          ),
          options: [
            <><M>1</M> 或 <M>4</M></>,
            <><M>1</M> 或 <M>{String.raw`-4`}</M></>,
            <><M>0</M> 或 <M>4</M></>,
            <><M>2</M> 或 <M>4</M></>,
          ],
          correct: 0,
          explanation: (
            <>
              <p>
                先算行列式：
              </p>
              <Eq>{String.raw`|A|=\begin{vmatrix}1&2&1\\2&a&2\\1&2&a\end{vmatrix}=(a-1)(a-4).`}</Eq>
              <p>
                当 <M>{String.raw`a\ne1,4`}</M> 时 <M>{String.raw`|A|\ne0`}</M>，<M>{String.raw`r(A)=3`}</M>，不符合。
              </p>
              <p>
                当 <M>a=1</M> 时，第 3 行等于第 1 行，第 2 行为 <M>(2,1,2)`</M>，与第 1 行不成比例，故 <M>{String.raw`r(A)=2`}</M>；当 <M>a=4</M> 时，第 2 行等于第 1 行的 2 倍，
                第 3 行 <M>(1,2,4)</M> 与第 1 行不成比例，故 <M>{String.raw`r(A)=2`}</M>。所以 <M>a=1</M> 或 <M>a=4</M>，选 A。
              </p>
            </>
          ),
          pitfall: (
            <>
              只解 <M>{String.raw`|A|=0`}</M> 就结束；<M>{String.raw`|A|=0`}</M> 只说明秩小于 3，还要逐个检查是否确实为 2（而不是 1）。
            </>
          ),
        },
        {
          id: 'ch2-exam-c7',
          type: 'choice',
          points: 4,
          topic: '逆矩阵 · 结合律',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>A,B,C</M> 为 <M>n</M> 阶方阵，且 <M>{String.raw`ABC=E`}</M>，则下列等式中一定成立的是（　）。
              </p>
            </>
          ),
          options: [
            <><M>{String.raw`ACB=E`}</M></>,
            <><M>{String.raw`BCA=E`}</M></>,
            <><M>{String.raw`CBA=E`}</M></>,
            <><M>{String.raw`BAC=E`}</M></>,
          ],
          correct: 1,
          explanation: (
            <>
              <p>
                由 <M>ABC=E</M>，<M>A</M> 有右逆 <M>BC</M>，故 <M>A</M> 可逆；同理 <M>{String.raw`BC=A^{-1}`}</M>，于是 <M>B,C</M> 都可逆，且 <M>{String.raw`C=(AB)^{-1}=B^{-1}A^{-1}`}</M>。
              </p>
              <p>
                于是
              </p>
              <Eq>{String.raw`BCA=B(B^{-1}A^{-1})A=E.`}</Eq>
              <p>
                其余三个一般不成立（矩阵乘法不交换）。选 B。
              </p>
            </>
          ),
          pitfall: (
            <>
              把 <M>ABC=E</M> 当成“可以任意交换顺序”；<M>ABC=E</M> 只能保证 <M>A,B,C</M> 都可逆，不能保证 <M>A</M> 与 <M>B</M> 可交换。保持原有相对顺序、把 <M>C</M> 用 <M>{String.raw`B^{-1}A^{-1}`}</M> 代入才是安全的。
            </>
          ),
        },
      ],
    },
    {
      id: 'fill',
      label: '二',
      title: '填空题',
      instructions: (
        <p>
          共 5 小题，每小题 4 分，共 20 分。请把最终结果填在横线上；数值可填整数、小数或分数，通式用 <M>n</M> 表示。
        </p>
      ),
      questions: [
        {
          id: 'ch2-exam-f1',
          type: 'fill',
          points: 4,
          topic: '伴随与逆的行列式',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 3 阶方阵，且 <M>{String.raw`|A|=-2`}</M>，则 <M>{String.raw`|A^*|=`}</M>，<M>{String.raw`|A^{-1}|=`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f1',
              kind: 'multiNumeric',
              points: 4,
              label: '填两个数值',
              blanks: [
                {
                  answer: 4,
                  prefix: <M>{String.raw`|A^*|=`}</M>,
                  placeholder: '填数值',
                  answerText: <span>4</span>,
                },
                {
                  answer: -0.5,
                  prefix: <M>{String.raw`|A^{-1}|=`}</M>,
                  placeholder: '可填分数',
                  answerText: <M>{String.raw`-\frac12`}</M>,
                },
              ],
            },
          ],
          explanation: (
            <>
              <p>
                <M>{String.raw`|A^*|=|A|^{n-1}=(-2)^2=4`}</M>；<M>{String.raw`|A^{-1}|=|A|^{-1}=-\frac12`}</M>。
              </p>
              <p>
                也可由 <M>{String.raw`AA^*=(-2)E`}</M> 取行列式：<M>{String.raw`(-2)|A^*|=(-2)^3=-8`}</M>，所以 <M>{String.raw`|A^*|=4`}</M>；由{' '}
                <M>{String.raw`AA^{-1}=E`}</M> 得 <M>{String.raw`|A||A^{-1}|=1`}</M>，所以 <M>{String.raw`|A^{-1}|=-\frac12`}</M>。
              </p>
            </>
          ),
          pitfall: (
            <>
              把 <M>{String.raw`|A^{-1}|`}</M> 写成相反数 2；它是 <M>{String.raw`|A|`}</M> 的倒数。另外 <M>{String.raw`|A^*|`}</M> 的指数为 <M>n-1=2</M>。
            </>
          ),
        },
        {
          id: 'ch2-exam-f2',
          type: 'fill',
          points: 4,
          topic: '乘积求逆',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&5\end{pmatrix}`}</M>，
                <M>{String.raw`B=\begin{pmatrix}1&0\\2&1\end{pmatrix}`}</M>，则 <M>{String.raw`(AB)^{-1}`}</M> 的第 1 行第 2 列元素为{' '}
                <M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f2',
              kind: 'numeric',
              points: 4,
              answer: -2,
              label: '填数值',
              placeholder: '填数值',
            },
          ],
          explanation: (
            <>
              <p>
                先算 <M>{String.raw`AB=\begin{pmatrix}5&2\\12&5\end{pmatrix}`}</M>，其行列式为 <M>{String.raw`25-24=1`}</M>。二阶求逆：
              </p>
              <Eq>{String.raw`(AB)^{-1}=\frac{1}{1}\begin{pmatrix}5&-2\\-12&5\end{pmatrix}=\begin{pmatrix}5&-2\\-12&5\end{pmatrix}.`}</Eq>
              <p>
                第 1 行第 2 列元素为 <M>{String.raw`-2`}</M>。也可用 <M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>，其中 <M>{String.raw`B^{-1}=\begin{pmatrix}1&0\\-2&1\end{pmatrix}`}</M>，
                <M>{String.raw`A^{-1}=\begin{pmatrix}5&-2\\-2&1\end{pmatrix}`}</M>，相乘结果一致。
              </p>
            </>
          ),
          pitfall: (
            <>
              把 <M>{String.raw`(AB)^{-1}`}</M> 算成 <M>{String.raw`A^{-1}B^{-1}`}</M>；另外注意问的是第 1 行第 2 列，不是第 2 行第 1 列（后者为 <M>-12</M>）。
            </>
          ),
        },
        {
          id: 'ch2-exam-f3',
          type: 'fill',
          points: 4,
          topic: '伴随矩阵通式',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 <M>n</M> 阶方阵（<M>{String.raw`n\ge2`}</M>），且 <M>{String.raw`|A|=3`}</M>，则 <M>{String.raw`|A^*|=`}</M>（用{' '}
                <M>n</M> 表示）。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f3',
              kind: 'expression',
              points: 4,
              expected: '3^(n-1)',
              prefix: <M>{String.raw`|A^*|=`}</M>,
              placeholder: '用 n 表示，如 3^(n-1)',
              hint: (
                <>
                  用 <M>n</M> 表示；支持 + − × ÷、乘方 ^、括号与隐式乘法。
                </>
              ),
              answerText: <M>{String.raw`3^{n-1}`}</M>,
            },
          ],
          explanation: (
            <>
              <p>
                由 <M>{String.raw`AA^*=|A|E`}</M> 取行列式：<M>{String.raw`|A||A^*|=|A|^n`}</M>。因 <M>{String.raw`|A|=3\ne0`}</M>，两边除以 3，得{' '}
                <M>{String.raw`|A^*|=|A|^{n-1}=3^{n-1}`}</M>。
              </p>
              <p>
                检验：<M>n=2</M> 时为 3；<M>n=3</M> 时为 9。
              </p>
            </>
          ),
          pitfall: (
            <>
              把指数写成 <M>n</M> 或 <M>n-2</M>；公式是 <M>{String.raw`|A^*|=|A|^{n-1}`}</M>。也不要漏写底数 3。
            </>
          ),
        },
        {
          id: 'ch2-exam-f4',
          type: 'fill',
          points: 4,
          topic: '含参数可逆',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`A=\begin{pmatrix}1&2&0\\0&1&3\\1&0&a\end{pmatrix}`}</M>。若 <M>A</M> 不可逆，则 <M>a=</M>{' '}
                <M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f4',
              kind: 'numeric',
              points: 4,
              answer: -6,
              prefix: <M>{String.raw`a=`}</M>,
              label: '填数值',
            },
          ],
          explanation: (
            <>
              <p>
                按第 1 行展开：
              </p>
              <Eq>{String.raw`|A|=1\cdot\begin{vmatrix}1&3\\0&a\end{vmatrix}-2\cdot\begin{vmatrix}0&3\\1&a\end{vmatrix}=a-2(0-3)=a+6.`}</Eq>
              <p>
                <M>A</M> 不可逆 <M>{String.raw`\iff |A|=0`}</M>，所以 <M>a=-6</M>。
              </p>
            </>
          ),
          pitfall: (
            <>
              把二阶子式 <M>{String.raw`\begin{vmatrix}0&3\\1&a\end{vmatrix}`}</M> 的符号弄错；按第 1 行展开时第二项带有负号，且对应元素是 2。也可以用行变换：<M>{String.raw`r_3-r_1`}</M> 后观察第三行。
            </>
          ),
        },
        {
          id: 'ch2-exam-f5',
          type: 'fill',
          points: 4,
          topic: '二阶求逆',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`A=\begin{pmatrix}1&2\\2&5\end{pmatrix}`}</M>，则 <M>{String.raw`A^{-1}=`}</M>{' '}
                <M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f5',
              kind: 'matrix',
              points: 4,
              rows: 2,
              cols: 2,
              answer: [
                [5, -2],
                [-2, 1],
              ],
              label: '填写 A⁻¹',
              prefix: <M>{String.raw`A^{-1}=`}</M>,
            },
          ],
          explanation: (
            <>
              <p>
                <M>{String.raw`|A|=1\cdot5-2\cdot2=1\ne0`}</M>，所以可逆。二阶公式：
              </p>
              <Eq>{String.raw`A^{-1}=\frac{1}{1}\begin{pmatrix}5&-2\\-2&1\end{pmatrix}=\begin{pmatrix}5&-2\\-2&1\end{pmatrix}.`}</Eq>
              <p>
                验证：<M>{String.raw`\begin{pmatrix}1&2\\2&5\end{pmatrix}\begin{pmatrix}5&-2\\-2&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}`}</M>。
              </p>
            </>
          ),
          pitfall: (
            <>
              忘记“主对调、副变号”：伴随矩阵是 <M>{String.raw`\begin{pmatrix}5&-2\\-2&1\end{pmatrix}`}</M>，不是把元素取倒数；行列式为 1，所以不用再除以别的数。
            </>
          ),
        },
      ],
    },
    {
      id: 'calc',
      label: '三',
      title: '计算题',
      instructions: (
        <p>
          共 4 小题，每小题 8 分，共 32 分。请在草稿纸上写出关键步骤，并把最终结果填入对应矩阵或空格；提交后可对照参考步骤与评分要点。
        </p>
      ),
      questions: [
        {
          id: 'ch2-exam-k1',
          type: 'calc',
          points: 8,
          topic: '矩阵乘法与转置',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设
              </p>
              <Eq>{String.raw`A=\begin{pmatrix}2&1&3\\0&1&2\end{pmatrix},\qquad B=\begin{pmatrix}1&2\\3&1\\0&2\end{pmatrix}.`}</Eq>
              <p>
                （1）求 <M>AB</M>；（2）求 <M>{String.raw`(AB)^{T}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'ab',
              kind: 'matrix',
              points: 4,
              rows: 2,
              cols: 2,
              answer: [
                [5, 11],
                [3, 5],
              ],
              label: '（1）AB',
            },
            {
              id: 'abt',
              kind: 'matrix',
              points: 4,
              rows: 2,
              cols: 2,
              answer: [
                [5, 3],
                [11, 5],
              ],
              label: '（2）(AB)ᵀ',
            },
          ],
          answer: (
            <>
              <p>
                （1）<M>{String.raw`AB=\begin{pmatrix}5&11\\3&5\end{pmatrix}`}</M>；（2）<M>{String.raw`(AB)^{T}=\begin{pmatrix}5&3\\11&5\end{pmatrix}`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）</strong><M>A</M> 为 <M>{String.raw`2\times3`}</M>，<M>B</M> 为 <M>{String.raw`3\times2`}</M>，<M>AB</M> 为 <M>{String.raw`2\times2`}</M>。按“行乘列”：
              </p>
              <Eq>{String.raw`AB=\begin{pmatrix}2\cdot1+1\cdot3+3\cdot0&2\cdot2+1\cdot1+3\cdot2\\0\cdot1+1\cdot3+2\cdot0&0\cdot2+1\cdot1+2\cdot2\end{pmatrix}=\begin{pmatrix}5&11\\3&5\end{pmatrix}.`}</Eq>
              <p>
                <strong>（2）</strong>把 <M>AB</M> 的行与列互换：
              </p>
              <Eq>{String.raw`(AB)^{T}=\begin{pmatrix}5&3\\11&5\end{pmatrix}.`}</Eq>
              <p>
                也可用 <M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M> 核对。
              </p>
            </>
          ),
          pitfall: (
            <>
              <M>AB</M> 的 <M>(1,2)</M> 元是 <M>A</M> 第 1 行与 <M>B</M> 第 2 列配对，不要误用第 1 列；转置时不要只把行变列而忘记对应位置。
            </>
          ),
        },
        {
          id: 'ch2-exam-k2',
          type: 'calc',
          points: 8,
          topic: '伴随矩阵与逆矩阵',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设
              </p>
              <Eq>{String.raw`A=\begin{pmatrix}1&2&0\\2&5&1\\1&1&1\end{pmatrix}.`}</Eq>
              <p>
                （1）求 <M>{String.raw`A^*`}</M>；（2）求 <M>{String.raw`A^{-1}`}</M>，并验证 <M>{String.raw`AA^{-1}=E`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'star',
              kind: 'matrix',
              points: 4,
              rows: 3,
              cols: 3,
              answer: [
                [4, -2, 2],
                [-1, 1, -1],
                [-3, 1, 1],
              ],
              label: '（1）A*',
            },
            {
              id: 'inv',
              kind: 'matrix',
              points: 4,
              rows: 3,
              cols: 3,
              answer: [
                [2, -1, 1],
                [-0.5, 0.5, -0.5],
                [-1.5, 0.5, 0.5],
              ],
              label: '（2）A⁻¹',
              answerText: (
                <M>{String.raw`\begin{pmatrix}2&-1&1\\-\frac12&\frac12&-\frac12\\-\frac32&\frac12&\frac12\end{pmatrix}`}</M>
              ),
            },
          ],
          answer: (
            <>
              <p>
                （1）<M>{String.raw`A^*=\begin{pmatrix}4&-2&2\\-1&1&-1\\-3&1&1\end{pmatrix}`}</M>；
              </p>
              <p>
                （2）<M>{String.raw`|A|=2`}</M>，<M>{String.raw`A^{-1}=\dfrac{1}{2}A^*=\begin{pmatrix}2&-1&1\\-\frac12&\frac12&-\frac12\\-\frac32&\frac12&\frac12\end{pmatrix}`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）</strong>先算 <M>{String.raw`|A|`}</M>：按第 1 行展开，
              </p>
              <Eq>{String.raw`|A|=1\cdot(5\cdot1-1\cdot1)-2\cdot(2\cdot1-1\cdot1)=4-2=2\ne0.`}</Eq>
              <p>
                再算 9 个代数余子式：
              </p>
              <Eq>{String.raw`\begin{aligned}
A_{11}&=4,& A_{12}&=-1,& A_{13}&=-3,\\
A_{21}&=-2,& A_{22}&=1,& A_{23}&=1,\\
A_{31}&=2,& A_{32}&=-1,& A_{33}&=1.
\end{aligned}`}</Eq>
              <p>
                代数余子式矩阵为 <M>{String.raw`\begin{pmatrix}4&-1&-3\\-2&1&1\\2&-1&1\end{pmatrix}`}</M>，转置得
              </p>
              <Eq>{String.raw`A^*=\begin{pmatrix}4&-2&2\\-1&1&-1\\-3&1&1\end{pmatrix}.`}</Eq>
              <p>
                <strong>（2）</strong>因为 <M>{String.raw`|A|=2\ne0`}</M>，所以
              </p>
              <Eq>{String.raw`A^{-1}=\frac{1}{|A|}A^*=\frac12\begin{pmatrix}4&-2&2\\-1&1&-1\\-3&1&1\end{pmatrix}=\begin{pmatrix}2&-1&1\\-\frac12&\frac12&-\frac12\\-\frac32&\frac12&\frac12\end{pmatrix}.`}</Eq>
              <p>
                <strong>验证：</strong>
              </p>
              <Eq>{String.raw`AA^{-1}=\begin{pmatrix}1&2&0\\2&5&1\\1&1&1\end{pmatrix}\begin{pmatrix}2&-1&1\\-\frac12&\frac12&-\frac12\\-\frac32&\frac12&\frac12\end{pmatrix}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}.`}</Eq>
            </>
          ),
          pitfall: (
            <>
              伴随矩阵是代数余子式矩阵的<strong>转置</strong>，只把代数余子式按原位排好会得到 <M>{String.raw`\begin{pmatrix}4&-1&-3\\-2&1&1\\2&-1&1\end{pmatrix}`}</M>；另外注意 <M>{String.raw`A_{12}=-1`}</M>、<M>{String.raw`A_{13}=-3`}</M> 等符号。
            </>
          ),
        },
        {
          id: 'ch2-exam-k3',
          type: 'calc',
          points: 8,
          topic: '含参数矩阵的秩',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设
              </p>
              <Eq>{String.raw`A=\begin{pmatrix}1&2&3&4\\2&4&6&8\\1&1&a&1\\0&0&0&a-1\end{pmatrix}.`}</Eq>
              <p>
                求 <M>a=1</M> 时与 <M>a=2</M> 时 <M>{String.raw`r(A)`}</M> 的值，并写出化行阶梯形的过程。
              </p>
            </>
          ),
          fields: [
            {
              id: 'rank',
              kind: 'multiNumeric',
              points: 8,
              label: '填两个秩',
              blanks: [
                { answer: 2, prefix: <span>a = 1 时 r(A) = </span>, placeholder: '填数值' },
                { answer: 3, prefix: <span>a = 2 时 r(A) = </span>, placeholder: '填数值' },
              ],
            },
          ],
          answer: (
            <>
              <p>
                <M>a=1</M> 时 <M>{String.raw`r(A)=2`}</M>；<M>a=2</M> 时 <M>{String.raw`r(A)=3`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                作初等行变换：<M>{String.raw`r_2-2r_1`}</M>，<M>{String.raw`r_3-r_1`}</M>：
              </p>
              <Eq>{String.raw`A\xrightarrow{\substack{r_2-2r_1\\r_3-r_1}}\begin{pmatrix}1&2&3&4\\0&0&0&0\\0&-1&a-3&-3\\0&0&0&a-1\end{pmatrix}\xrightarrow{r_2\leftrightarrow r_3}\begin{pmatrix}1&2&3&4\\0&-1&a-3&-3\\0&0&0&0\\0&0&0&a-1\end{pmatrix}.`}</Eq>
              <p>
                <strong>当 <M>a=1</M>：</strong>第 4 行 <M>{String.raw`(0,0,0,0)`}</M>，矩阵化为
                <M>{String.raw`\begin{pmatrix}1&2&3&4\\0&-1&-2&-3\\0&0&0&0\\0&0&0&0\end{pmatrix}`}</M>，有 2 个非零行，所以 <M>{String.raw`r(A)=2`}</M>。
              </p>
              <p>
                <strong>当 <M>a=2</M>：</strong>第 3 行仍为零行，第 4 行为 <M>{String.raw`(0,0,0,1)`}</M>，交换第 3、4 行可化为
                <M>{String.raw`\begin{pmatrix}1&2&3&4\\0&-1&-1&-3\\0&0&0&1\\0&0&0&0\end{pmatrix}`}</M>，有 3 个非零行，所以 <M>{String.raw`r(A)=3`}</M>。
              </p>
              <p>
                <strong>评分要点：</strong>正确作 <M>{String.raw`r_2-2r_1`}</M>、<M>{String.raw`r_3-r_1`}</M>（2 分）；a=1 时正确化出 2 个非零行（3 分）；a=2 时正确化出 3 个非零行（3 分）。
              </p>
            </>
          ),
          pitfall: (
            <>
              行阶梯形不要求“每行第一个非零元是 1”，但要求零行在底、主元逐行右移；本题第 3 行在 a=2 时仍为零行，不要把它当成非零行。第 4 行的 <M>a-1</M> 是判断的关键。
            </>
          ),
        },
        {
          id: 'ch2-exam-k4',
          type: 'calc',
          points: 8,
          topic: '矩阵方程 · 提取公因子',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`A=\begin{pmatrix}3&1\\1&1\end{pmatrix}`}</M>，<M>B</M> 为二阶方阵，且满足
              </p>
              <Eq>{String.raw`AB=3A+B.`}</Eq>
              <p>
                求 <M>B</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'b',
              kind: 'matrix',
              points: 8,
              rows: 2,
              cols: 2,
              answer: [
                [3, 3],
                [3, -3],
              ],
              label: '填写 B',
            },
          ],
          answer: (
            <>
              <p><M>{String.raw`B=\begin{pmatrix}3&3\\3&-3\end{pmatrix}`}</M>。</p>
            </>
          ),
          steps: (
            <>
              <p>
                把含 <M>B</M> 的项移到一边：<M>{String.raw`AB-B=3A`}</M>，即 <M>{String.raw`(A-E)B=3A`}</M>。计算
              </p>
              <Eq>{String.raw`A-E=\begin{pmatrix}2&1\\1&0\end{pmatrix},\qquad |A-E|=-1\ne0,`}</Eq>
              <Eq>{String.raw`(A-E)^{-1}=\frac{1}{-1}\begin{pmatrix}0&-1\\-1&2\end{pmatrix}=\begin{pmatrix}0&1\\1&-2\end{pmatrix}.`}</Eq>
              <p>
                两边左乘 <M>{String.raw`(A-E)^{-1}`}</M>：
              </p>
              <Eq>{String.raw`B=3(A-E)^{-1}A=3\begin{pmatrix}0&1\\1&-2\end{pmatrix}\begin{pmatrix}3&1\\1&1\end{pmatrix}=3\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\begin{pmatrix}3&3\\3&-3\end{pmatrix}.`}</Eq>
              <p>
                <strong>检验：</strong><M>{String.raw`AB=\begin{pmatrix}3&1\\1&1\end{pmatrix}\begin{pmatrix}3&3\\3&-3\end{pmatrix}=\begin{pmatrix}12&6\\6&0\end{pmatrix}`}</M>，
                <M>{String.raw`3A+B=\begin{pmatrix}9&3\\3&3\end{pmatrix}+\begin{pmatrix}3&3\\3&-3\end{pmatrix}=\begin{pmatrix}12&6\\6&0\end{pmatrix}`}</M>，相等。
              </p>
              <p>
                <strong>评分要点：</strong>移项并提右公因子 <M>{String.raw`(A-E)B=3A`}</M>（3 分）；判断 <M>{String.raw`A-E`}</M> 可逆并求逆（2 分）；正确算出 <M>B</M> 并检验（3 分）。
              </p>
            </>
          ),
          pitfall: (
            <>
              把 <M>{String.raw`(A-E)B=3A`}</M> 写成 <M>{String.raw`B(A-E)=3A`}</M>，或把 <M>B</M> 算成 <M>{String.raw`3A(A-E)^{-1}`}</M>；<M>B</M> 在右侧被提出，所以 <M>{String.raw`B=3(A-E)^{-1}A`}</M>，顺序不能换。
            </>
          ),
        },
      ],
    },
    {
      id: 'comp',
      label: '四',
      title: '综合题',
      instructions: (
        <p>
          共 2 小题，每小题 10 分，共 20 分。每小题含最终结果自动判分（5 分）与步骤分自评（5 分）；请先写出完整推导，提交后再对照评分要点自评。
        </p>
      ),
      questions: [
        {
          id: 'ch2-exam-z1',
          type: 'comprehensive',
          points: 10,
          selfPoints: 5,
          topic: '转置 · 行列式 · 伴随',
          difficulty: '综合',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 3 阶方阵，满足
              </p>
              <Eq>{String.raw`A^{T}A=9E,\qquad |A|=-27.`}</Eq>
              <p>
                （1）求 <M>{String.raw`|A^*|`}</M>；（2）求 <M>{String.raw`|A+3E|`}</M>，并写出推导过程。
              </p>
            </>
          ),
          fields: [
            {
              id: 'z1-star',
              kind: 'numeric',
              points: 2,
              answer: 729,
              label: '（1）|A*|',
              prefix: <M>{String.raw`|A^*|=`}</M>,
            },
            {
              id: 'z1-det',
              kind: 'numeric',
              points: 3,
              answer: 0,
              label: '（2）|A+3E|',
              prefix: <M>{String.raw`|A+3E|=`}</M>,
            },
          ],
          answer: (
            <>
              <p>（1）<M>{String.raw`|A^*|=729`}</M>；</p>
              <p>（2）<M>{String.raw`|A+3E|=0`}</M>。</p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）</strong><M>{String.raw`|A^*|=|A|^{3-1}=(-27)^2=729`}</M>。
              </p>
              <p>
                <strong>（2）</strong>由 <M>{String.raw`A^{T}A=9E`}</M> 取行列式：<M>{String.raw`|A|^{2}=9^3=729`}</M>，与 <M>{String.raw`|A|=-27`}</M> 一致。关键是把 <M>{String.raw`A^{T}`}</M> 乘进{' '}
                <M>{String.raw`A+3E`}</M>：
              </p>
              <Eq>{String.raw`A^{T}(A+3E)=A^{T}A+3A^{T}=9E+3A^{T}=3(3E+A^{T})=3(A+3E)^{T}.`}</Eq>
              <p>
                两边取行列式，并用 <M>{String.raw`|A^{T}|=|A|=-27`}</M>、<M>{String.raw`|3(A+3E)^{T}|=3^3|A+3E|`}</M>：
              </p>
              <Eq>{String.raw`-27|A+3E|=27|A+3E|\quad\Longrightarrow\quad 54|A+3E|=0\quad\Longrightarrow\quad |A+3E|=0.`}</Eq>
              <p>
                <strong>评分要点（步骤分 5 分）：</strong>写出 <M>{String.raw`A^{T}(A+3E)=A^{T}A+3A^{T}`}</M> 并整理为 <M>{String.raw`3(A+3E)^{T}`}</M>（2 分）；
                两边取行列式并正确提出 <M>{String.raw`3^3`}</M>（2 分）；注意 <M>{String.raw`|A^{T}|=-27`}</M>、得到 <M>|A+3E|=0</M>（1 分）。
              </p>
            </>
          ),
          rubric: [
            '把 Aᵀ 乘进 (A+3E)，写出 Aᵀ(A+3E)=AᵀA+3Aᵀ=3(A+3E)ᵀ（2 分）',
            '两边取行列式，正确使用 |Aᵀ|=|A|=-27 与 |3M|=3³|M|（2 分）',
            '化简得 54|A+3E|=0，从而 |A+3E|=0（1 分）',
          ],
          pitfall: (
            <>
              提出因子 3 时忘记按 3 阶乘方；不要把 <M>{String.raw`|A^{T}|`}</M> 写成 <M>27</M>。条件 <M>{String.raw`|A|=-27`}</M> 与 <M>{String.raw`A^{T}A=9E`}</M> 是相容的（例如 <M>A=-3E</M>）。
            </>
          ),
        },
        {
          id: 'ch2-exam-z2',
          type: 'comprehensive',
          points: 10,
          selfPoints: 5,
          topic: '逆矩阵 · 矩阵方程 · 行列式',
          difficulty: '综合',
          prompt: (
            <>
              <p>
                设
              </p>
              <Eq>{String.raw`A=\begin{pmatrix}1&2&0\\0&1&3\\0&0&1\end{pmatrix},\qquad B=\begin{pmatrix}1&0&2\\2&1&0\\0&1&1\end{pmatrix}.`}</Eq>
              <p>
                （1）求 <M>{String.raw`A^{-1}`}</M>；（2）解矩阵方程 <M>{String.raw`AX=B`}</M>；（3）求 <M>{String.raw`|B|`}</M> 与 <M>{String.raw`|X|`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'z2-ainv',
              kind: 'matrix',
              points: 2,
              rows: 3,
              cols: 3,
              answer: [
                [1, -2, 6],
                [0, 1, -3],
                [0, 0, 1],
              ],
              label: '（1）A⁻¹',
            },
            {
              id: 'z2-x',
              kind: 'matrix',
              points: 2,
              rows: 3,
              cols: 3,
              answer: [
                [-3, 4, 8],
                [2, -2, -3],
                [0, 1, 1],
              ],
              label: '（2）X',
            },
            {
              id: 'z2-dets',
              kind: 'multiNumeric',
              points: 1,
              label: '（3）填 |B| 与 |X|',
              blanks: [
                { answer: 5, prefix: <span>|B| = </span>, placeholder: '填数值' },
                { answer: 5, prefix: <span>|X| = </span>, placeholder: '填数值' },
              ],
            },
          ],
          answer: (
            <>
              <p>
                （1）<M>{String.raw`A^{-1}=\begin{pmatrix}1&-2&6\\0&1&-3\\0&0&1\end{pmatrix}`}</M>；
              </p>
              <p>
                （2）<M>{String.raw`X=A^{-1}B=\begin{pmatrix}-3&4&8\\2&-2&-3\\0&1&1\end{pmatrix}`}</M>；
              </p>
              <p>
                （3）<M>{String.raw`|B|=5`}</M>，<M>{String.raw`|X|=5`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）</strong><M>A</M> 是分块上三角（也可看作 <M>I+N</M>，其中 <M>{String.raw`N^3=O`}</M>）。对 <M>A</M> 作 <M>{String.raw`[A\mid E]`}</M> 行变换，或直接用{' '}
                <M>{String.raw`A^{-1}=I-N+N^2`}</M>：
              </p>
              <Eq>{String.raw`A^{-1}=\begin{pmatrix}1&-2&6\\0&1&-3\\0&0&1\end{pmatrix}.`}</Eq>
              <p>
                <strong>（2）</strong><M>A</M> 可逆，两边左乘 <M>{String.raw`A^{-1}`}</M>：
              </p>
              <Eq>{String.raw`X=A^{-1}B=\begin{pmatrix}1&-2&6\\0&1&-3\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&2\\2&1&0\\0&1&1\end{pmatrix}=\begin{pmatrix}-3&4&8\\2&-2&-3\\0&1&1\end{pmatrix}.`}</Eq>
              <p>
                <strong>（3）</strong>按第 1 行展开 <M>B</M>：<M>{String.raw`|B|=1\cdot(1\cdot1-0\cdot1)+2\cdot(2\cdot1-1\cdot0)=1+4=5`}</M>。又 <M>{String.raw`X=A^{-1}B`}</M>，故{' '}
                <M>{String.raw`|X|=|A^{-1}|\,|B|=|A|^{-1}|B|`}</M>；而 <M>A</M> 是上三角，<M>{String.raw`|A|=1`}</M>，所以 <M>{String.raw`|X|=5`}</M>。
              </p>
              <p>
                <strong>验证：</strong><M>{String.raw`AX=\begin{pmatrix}1&2&0\\0&1&3\\0&0&1\end{pmatrix}\begin{pmatrix}-3&4&8\\2&-2&-3\\0&1&1\end{pmatrix}=\begin{pmatrix}1&0&2\\2&1&0\\0&1&1\end{pmatrix}=B`}</M>。
              </p>
              <p>
                <strong>评分要点（步骤分 5 分）：</strong>正确求出 <M>{String.raw`A^{-1}`}</M>（1 分）；说明左乘 <M>{String.raw`A^{-1}`}</M> 并算对 <M>X</M>（2 分）；
                正确求 <M>{String.raw`|B|`}</M> 并用 <M>{String.raw`|X|=|A|^{-1}|B|`}</M> 求 <M>{String.raw`|X|`}</M>（1 分）；写出验证 <M>AX=B</M>（1 分）。
              </p>
            </>
          ),
          rubric: [
            '正确求出 A⁻¹（可用 [A|E] 行变换或 I−N+N²；1 分）',
            '说明 AX=B ⇒ X=A⁻¹B，并算对 X（2 分）',
            '正确求 |B|=5，并用 |X|=|A|⁻¹|B|=5（1 分）',
            '写出 AX=B 的验证或说明 |A|=1（1 分）',
          ],
          pitfall: (
            <>
              解 <M>AX=B</M> 时右乘 <M>{String.raw`A^{-1}`}</M>；求 <M>{String.raw`|X|`}</M> 时直接把 <M>X</M> 的行列式当成 1 或漏掉 <M>{String.raw`|A^{-1}|`}</M>；注意 <M>{String.raw`|A|=1`}</M> 来自上三角主对角线乘积。
            </>
          ),
        },
      ],
    },
  ],
};
