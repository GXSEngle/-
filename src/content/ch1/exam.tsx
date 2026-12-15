import { Link } from 'react-router-dom';
import { QuestionView } from '@/components/quiz/QuestionView';
import { WrittenQuestion } from '@/components/quiz/WrittenQuestion';
import { M } from '@/components/ui/Tex';
import { EXAM_CHOICE, EXAM_FILL, EXAM_WRITTEN } from './exam-data';

export function ChapterExam() {
  return (
    <div className="exam-paper">
      <div className="exam-paper-instructions">
        <strong>考试说明</strong>
        <ol>
          <li>
            闭卷，建议用时 120 分钟，满分 100 分；本卷只覆盖第一章「行列式」：选择 6×4=24 分，填空 5×4=20 分，应用 7 题共 56 分。
          </li>
          <li>
            先易后难：选择、填空控制在 35 分钟左右，把时间留给应用题；遇到卡住的题先跳过，回头再算。
          </li>
          <li>
            应用题必须写出关键步骤：展开要写清依据，递推要写起点与递推式，含参数的结论要讨论完整；只写答案最多得一半分。
          </li>
          <li>
            选择、填空提交后即时判分；应用题先独立写完，再点「我已写完，对照解答」核对步骤分。建议整卷完成后再统一回看解析。
          </li>
        </ol>
      </div>

      <section className="exam-part" aria-labelledby="exam-part-1">
        <header className="exam-part-head">
          <span className="exam-part-no" aria-hidden="true">
            一
          </span>
          <div className="exam-part-head-main">
            <h2 id="exam-part-1">选择题</h2>
            <p>每题 4 分，共 24 分。四个选项中只有一个正确，请把答案填在题后括号内。</p>
          </div>
          <span className="exam-part-score">6 题 × 4 分 = 24 分</span>
        </header>
        <div className="exam-part-body">
          {EXAM_CHOICE.map((question, index) => (
            <QuestionView
              key={question.id}
              question={question}
              number={index + 1}
              total={EXAM_CHOICE.length}
            />
          ))}
        </div>
      </section>

      <section className="exam-part" aria-labelledby="exam-part-2">
        <header className="exam-part-head">
          <span className="exam-part-no" aria-hidden="true">
            二
          </span>
          <div className="exam-part-head-main">
            <h2 id="exam-part-2">填空题</h2>
            <p>
              每题 4 分，共 20 分。直接填结果；要求「用 <M>{String.raw`n`}</M> 表示」的题目只填含{' '}
              <M>{String.raw`n`}</M> 的表达式，其余填数值。
            </p>
          </div>
          <span className="exam-part-score">5 题 × 4 分 = 20 分</span>
        </header>
        <div className="exam-part-body">
          {EXAM_FILL.map((question, index) => (
            <QuestionView
              key={question.id}
              question={question}
              number={index + 1}
              total={EXAM_FILL.length}
            />
          ))}
        </div>
      </section>

      <section className="exam-part" aria-labelledby="exam-part-3">
        <header className="exam-part-head">
          <span className="exam-part-no" aria-hidden="true">
            三
          </span>
          <div className="exam-part-head-main">
            <h2 id="exam-part-3">应用题</h2>
            <p>
              共 7 题，满分 56 分。请写出关键步骤与必要说明；先独立完成，再对照解答与评分要点。答案默认隐藏。
            </p>
          </div>
          <span className="exam-part-score">7 题 · 56 分</span>
        </header>
        <div className="exam-part-body">
          {EXAM_WRITTEN.map((question) => (
            <WrittenQuestion key={question.id} question={question} />
          ))}
        </div>
      </section>

      <div className="exam-answer-key-note">
        <strong>交卷之后：</strong>先独立完成整卷，再逐题对照解析与评分要点，重点看步骤分而不是只对最终答案。
        选择、填空错题回到对应小节；应用题若「思路对但步骤缺」，把缺失的那一步（递推起点、展开依据、替换行说明、参数分支）补写一遍。
        批改完成后，可回到{' '}
        <Link to="/practice" className="text-link" style={{ fontSize: 'inherit', display: 'inline' }}>
          五层训练
        </Link>{' '}
        针对薄弱层再练一轮。
      </div>
    </div>
  );
}
