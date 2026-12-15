import { useId, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, RotateCcw } from 'lucide-react';
import type { WrittenQuestion as WrittenQuestionType } from './types';

interface WrittenQuestionProps {
  question: WrittenQuestionType;
}

/**
 * Paper-style problem: a scratch area for key steps, then a "compare with the
 * solution" action. The reference answer is not in the DOM until requested.
 */
export function WrittenQuestion({ question }: WrittenQuestionProps) {
  const id = useId();
  const [scratch, setScratch] = useState('');
  const [revealed, setRevealed] = useState(false);

  const reset = () => {
    setScratch('');
    setRevealed(false);
  };

  return (
    <article className="written-question" id={`written-${question.id}`}>
      <header className="written-head">
        <div className="written-heading">
          <span className="written-label">{question.label}</span>
          {question.title ? <h4 className="written-title">{question.title}</h4> : null}
          {question.tag ? <span className="written-tag">{question.tag}</span> : null}
        </div>
        {question.points !== undefined ? (
          <span className="written-points">{question.points} 分</span>
        ) : null}
      </header>
      <div className="written-prompt">{question.prompt}</div>
      <div className="written-scratch">
        <label className="written-scratch-label" htmlFor={`scratch-${id}`}>
          在纸上完成演算；如果愿意，也可以把关键步骤记在这里（可选）
        </label>
        <textarea
          id={`scratch-${id}`}
          className="written-textarea"
          rows={3}
          placeholder="例如：先观察第 2 行与第 1 行的关系，再按第 3 行展开……"
          value={scratch}
          onChange={(event) => setScratch(event.target.value)}
        />
      </div>
      {!revealed ? (
        <div className="written-actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setRevealed(true)}
            aria-expanded={false}
            aria-controls={`solution-${id}`}
          >
            <Eye size={15} aria-hidden="true" />
            我已写完，对照解答
          </button>
          <span className="written-hint">建议先完整写出过程，再核对步骤分。</span>
        </div>
      ) : (
        <div className="written-solution" id={`solution-${id}`} aria-live="polite">
          <div className="written-solution-head">
            <span>参考解答与评分要点</span>
            <button
              type="button"
              className="text-btn"
              onClick={() => setRevealed(false)}
              aria-expanded={true}
            >
              <ChevronUp size={14} aria-hidden="true" />
              收起解答
            </button>
          </div>
          <div className="written-answer-block">
            <span className="written-block-label">答案</span>
            <div className="written-block-body">{question.answer}</div>
          </div>
          {question.steps ? (
            <div className="written-answer-block">
              <span className="written-block-label">关键步骤</span>
              <div className="written-block-body">{question.steps}</div>
            </div>
          ) : null}
          {question.pitfall ? (
            <div className="written-pitfall">
              <span className="written-pitfall-label">易错提醒</span>
              <div>{question.pitfall}</div>
            </div>
          ) : null}
          <div className="written-solution-actions">
            <button type="button" className="btn btn--ghost" onClick={reset}>
              <RotateCcw size={15} aria-hidden="true" />
              重新作答
            </button>
            <button type="button" className="text-btn" onClick={() => setRevealed(false)}>
              <ChevronDown size={14} aria-hidden="true" />
              回到题目
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
