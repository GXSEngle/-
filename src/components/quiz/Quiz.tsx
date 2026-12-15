import { useId, useState, type ReactNode } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { QuestionView, type QuestionResult } from './QuestionView';
import type { Question } from './types';

interface QuizProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  questions: Question[];
  mode?: 'deck' | 'list';
}

export function Quiz({
  id,
  eyebrow = '随堂检验',
  title = '检查一下，你是否真的懂了',
  intro,
  questions,
  mode = 'deck',
}: QuizProps) {
  const headingId = useId();
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState<Record<string, QuestionResult>>({});
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) return null;

  const total = questions.length;

  const handleResult = (question: Question, result: QuestionResult) => {
    setResults((previous) => ({ ...previous, [question.id]: result }));
  };

  const restart = () => {
    setCurrent(0);
    setResults({});
    setFinished(false);
  };

  if (mode === 'list') {
    return (
      <section className="quiz-block quiz-block--list" id={id} aria-labelledby={headingId}>
        <header className="quiz-head">
          <div className="quiz-head-main">
            <span className="quiz-eyebrow">{eyebrow}</span>
            <h3 className="quiz-title" id={headingId}>
              {title}
            </h3>
          </div>
          <span className="quiz-count-note">共 {total} 题</span>
        </header>
        {intro ? <div className="quiz-intro">{intro}</div> : null}
        <div className="quiz-list">
          {questions.map((question, index) => (
            <QuestionView
              key={question.id}
              question={question}
              number={index + 1}
              total={total}
            />
          ))}
        </div>
      </section>
    );
  }

  const answeredCount = Object.keys(results).length;
  const correctCount = questions.filter((question) => results[question.id]?.correct).length;
  const firstTryCount = questions.filter(
    (question) => results[question.id]?.correct && results[question.id]?.attempts === 1,
  ).length;
  const missed = questions
    .map((question, index) => ({ question, index }))
    .filter(({ question }) => !results[question.id]?.correct);

  if (finished) {
    const ratio = total === 0 ? 0 : correctCount / total;
    const verdict =
      ratio === 1
        ? '这一组全部答对。把方法记住，然后去挑战章末综合题。'
        : ratio >= 0.75
          ? '基本掌握。回看错题的关键步骤，再合上解析重算一次。'
          : '建议先回到本节正文，把定义和性质的适用条件再读一遍，然后重做这组题。';
    return (
      <section className="quiz-block quiz-block--summary" id={id} aria-labelledby={headingId}>
        <header className="quiz-head">
          <div className="quiz-head-main">
            <span className="quiz-eyebrow">{eyebrow} · 完成</span>
            <h3 className="quiz-title" id={headingId}>
              {title}
            </h3>
          </div>
        </header>
        <div className="quiz-summary">
          <div className="quiz-summary-score">
            <span className="quiz-summary-number">
              {correctCount}
              <span className="quiz-summary-denominator"> / {total}</span>
            </span>
            <span className="quiz-summary-caption">答对题数</span>
          </div>
          <div className="quiz-summary-copy">
            <p className="quiz-summary-verdict">{verdict}</p>
            <div className="quiz-summary-stats">
              <span>
                一次答对 <strong>{firstTryCount}</strong> 题
              </span>
              <span>
                共提交 <strong>{Object.values(results).reduce((sum, item) => sum + item.attempts, 0)}</strong> 次
              </span>
              <span>
                已作答 <strong>{answeredCount}</strong> / {total} 题
              </span>
            </div>
            {missed.length > 0 ? (
              <p className="quiz-summary-missed">
                需要回看：{missed.map(({ index }) => `第 ${index + 1} 题`).join('、')}
              </p>
            ) : (
              <p className="quiz-summary-missed quiz-summary-missed--clear">
                <Check size={15} aria-hidden="true" /> 没有需要回看的题目。
              </p>
            )}
            <div className="quiz-summary-actions">
              <button type="button" className="btn btn--primary" onClick={restart}>
                <RotateCcw size={15} aria-hidden="true" />
                再做一次
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const question = questions[current];

  return (
    <section className="quiz-block" id={id} aria-labelledby={headingId}>
      <header className="quiz-head">
        <div className="quiz-head-main">
          <span className="quiz-eyebrow">{eyebrow}</span>
          <h3 className="quiz-title" id={headingId}>
            {title}
          </h3>
        </div>
        <span className="quiz-counter" aria-label={`第 ${current + 1} 题，共 ${total} 题`}>
          <span className="quiz-counter-current">{String(current + 1).padStart(2, '0')}</span>
          <span className="quiz-counter-sep">/</span>
          <span>{String(total).padStart(2, '0')}</span>
        </span>
      </header>
      {intro ? <div className="quiz-intro">{intro}</div> : null}
      <div className="quiz-progress" aria-hidden="true">
        <span style={{ width: `${((current + 1) / total) * 100}%` }} />
      </div>
      <QuestionView
        key={question.id}
        question={question}
        number={current + 1}
        total={total}
        onResult={(result) => handleResult(question, result)}
        onNext={() => {
          if (current < total - 1) {
            setCurrent(current + 1);
          } else {
            setFinished(true);
          }
        }}
        nextLabel={current === total - 1 ? '查看测验结果' : '下一题'}
      />
      <div className="quiz-footnote">
        <span>独立作答后再提交</span>
        <span>解析会在提交后出现</span>
        <span>计算题可重新作答</span>
        <ArrowRight size={13} aria-hidden="true" />
      </div>
    </section>
  );
}
