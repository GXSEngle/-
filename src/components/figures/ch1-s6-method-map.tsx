import { Figure } from '@/components/textbook/Blocks';

/**
 * 图 1.11 — 方法决策图：先判 0，再看结构，最后才降阶/化三角/拆。
 * Pure HTML/CSS (Tailwind) so it stays readable on narrow screens and wraps
 * naturally; the text mirrors the method table in §1.6 without introducing
 * any new claim.
 */

interface Step {
  step: string;
  title: string;
  question: string;
  items: string[];
  outcome: string;
}

const STEPS: Step[] = [
  {
    step: 'Step 01',
    title: '先判 0',
    question: '能不能在 10 秒内结束？',
    items: [
      '有零行或零列',
      '两行（列）相同或成比例',
      '每行（列）元素之和为 0（n≥2）',
    ],
    outcome: '能 ⇒ 直接写 D = 0，不必展开',
  },
  {
    step: 'Step 02',
    title: '再看结构',
    question: '有没有现成的公式或变换？',
    items: [
      '三角 / 反对角 → 对角线乘积 / 反对角公式',
      '行和（列和）相等 → 全部加到一列（行），提公因子',
      '箭形、xᵢyⱼ 型 → 消成三角或构造比例列',
      '三对角 → 按第一行展开，建立 Dₙ 递推',
    ],
    outcome: '有 ⇒ 先变形，再套公式；n 阶题先算 n = 1, 2',
  },
  {
    step: 'Step 03',
    title: '降阶 / 化三角 / 拆',
    question: '结构不明显，怎样算最省？',
    items: [
      '0 多、1 多 → 按该行（列）展开',
      '余子式组合 → 替换行（列），化为一个行列式',
      '有规律可消 → 化上三角，跟踪符号与倍数',
      '某行（列）是和 → 一次拆一行（列），比例项为 0',
    ],
    outcome: '目标：把 n 阶变成三角或低阶',
  },
];

export function MethodDecisionMap() {
  return (
    <Figure
      label="图 1.11"
      caption={
        <>
          做行列式题的顺序：<strong>先判 0，再看结构，最后才降阶、化三角或拆分</strong>。
          三步是“筛选”而不是死板流程：第 1 步能结束就结束；第 2 步认出结构就按对应套路处理；
          都不明显时，才进入第 3 步。含参数的方程组单独走底部一线。
        </>
      }
    >
      <div className="grid gap-x-6 gap-y-5 md:grid-cols-3">
        {STEPS.map((item) => (
          <div key={item.step} className="border-t-2 border-teal pt-3">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-rust">
              {item.step}
            </div>
            <div
              className="mt-1 text-[17px] leading-snug text-ink"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item.title}
            </div>
            <div className="mt-0.5 text-[11.5px] leading-relaxed text-ink-muted">
              {item.question}
            </div>
            <div className="mt-2.5 space-y-1.5">
              {item.items.map((line) => (
                <div key={line} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-soft">
                  <span aria-hidden="true" className="mt-[2px] flex-none text-[10px] text-teal">
                    ●
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-ink/10 pt-2 text-[11.5px] leading-relaxed text-teal-deep">
              {item.outcome}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t-2 border-rust pt-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-rust">
            另一条线
          </span>
          <span
            className="text-[15px] leading-snug text-ink"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            含参数 / 方程组
          </span>
          <span className="text-[11.5px] leading-relaxed text-ink-muted">
            前提：n 个方程 n 个未知量，才可谈系数行列式 D
          </span>
        </div>
        <div className="mt-2.5 grid gap-2 text-[12.5px] leading-relaxed text-ink-soft md:grid-cols-3">
          <div className="border-l border-ink/15 pl-3">
            <span className="font-semibold text-ink">① 算 D 并因式分解</span>
            <br />
            先提公因子、用行和相等或展开，把 D 写成乘积。
          </div>
          <div className="border-l border-ink/15 pl-3">
            <span className="font-semibold text-ink">② D ≠ 0</span>
            <br />
            非齐次：Cramer 求唯一解；齐次：只有零解。
          </div>
          <div className="border-l border-ink/15 pl-3">
            <span className="font-semibold text-ink">③ D = 0</span>
            <br />
            逐支代回：非齐次分无解 / 无穷多解；齐次有非零解。
          </div>
        </div>
      </div>
    </Figure>
  );
}
