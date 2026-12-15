import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  RotateCcw,
  X,
} from 'lucide-react';
import { MatrixEditor } from '@/components/interactive/MatrixEditor';
import { M } from '@/components/ui/Tex';
import { fmt } from '@/lib/math';
import {
  evaluateExpression,
  gradeExpression,
  numbersMatch,
  parseNumericAnswer,
} from '@/lib/grading';
import type { Question } from './types';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export interface QuestionResult {
  correct: boolean;
  attempts: number;
}

interface QuestionViewProps {
  question: Question;
  number: number;
  total: number;
  /** When supplied, a "next" action appears after submission. */
  onNext?: () => void;
  nextLabel?: string;
  onResult?: (result: QuestionResult) => void;
  hideMeta?: boolean;
}

interface Graded {
  correct: boolean;
  answerNode: ReactNode;
}

function shuffleIndices(length: number, seed: string): number[] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i -= 1) {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
    hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
    const j = Math.abs(hash) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function initialOrder(question: Extract<Question, { type: 'order' }>): number[] {
  if (question.startOrder) return [...question.startOrder];
  let order = shuffleIndices(question.items.length, question.id);
  if (order.every((value, index) => value === question.correctOrder[index])) {
    order = [...order.slice(1), order[0]];
  }
  return order;
}

function MatrixDisplay({ value }: { value: number[][] }) {
  return (
    <span className="matrix-static" role="img" aria-label="矩阵">
      <span className="matrix-bracket" aria-hidden="true" />
      <span className="matrix-static-grid" style={{ gridTemplateColumns: `repeat(${value[0]?.length ?? 1}, auto)` }}>
        {value.flatMap((row, i) =>
          row.map((cell, j) => (
            <span key={`${i}-${j}`} className="matrix-static-cell">
              {fmt(cell, 6)}
            </span>
          )),
        )}
      </span>
      <span className="matrix-bracket matrix-bracket--right" aria-hidden="true" />
    </span>
  );
}

function answerSummary(question: Question): ReactNode {
  switch (question.type) {
    case 'single':
      return (
        <>
          选项 <strong>{LETTERS[question.correct]}</strong>
        </>
      );
    case 'multiple':
      return (
        <>
          选项{' '}
          <strong>{question.correct.map((index) => LETTERS[index]).join('、')}</strong>
        </>
      );
    case 'boolean':
      return <strong>{question.answer ? question.trueLabel ?? '正确' : question.falseLabel ?? '错误'}</strong>;
    case 'numeric':
      return question.answerText ?? <strong>{fmt(question.answer, 6)}</strong>;
    case 'expression':
      return question.answerText ?? <code className="answer-code">{question.expected}</code>;
    case 'multiNumeric':
      return (
        <span className="multi-answer-list">
          {question.blanks.map((blank, index) => (
            <span key={index} className="multi-answer-item">
              {question.blanks.length > 1 ? <span className="blank-no">第 {index + 1} 空</span> : null}
              {blank.prefix}
              <strong>{blank.answerText ?? fmt(blank.answer, 6)}</strong>
              {blank.suffix}
            </span>
          ))}
        </span>
      );
    case 'order':
      return (
        <span className="order-answer">
          {question.correctOrder.map((itemIndex, position) => (
            <span key={itemIndex} className="order-answer-item">
              <span className="order-answer-no">{position + 1}</span>
              {question.items[itemIndex]}
            </span>
          ))}
        </span>
      );
    case 'matrix':
      return question.answerText ?? <MatrixDisplay value={question.answer} />;
    default:
      return null;
  }
}

export function QuestionView({
  question,
  number,
  total,
  onNext,
  nextLabel,
  onResult,
  hideMeta = false,
}: QuestionViewProps) {
  const [phase, setPhase] = useState<'answering' | 'submitted'>('answering');
  const [attempts, setAttempts] = useState(0);
  const [result, setResult] = useState<Graded | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [inputError, setInputError] = useState<string | null>(null);

  const [singleChoice, setSingleChoice] = useState<number | null>(null);
  const [multiChoice, setMultiChoice] = useState<number[]>([]);
  const [boolChoice, setBoolChoice] = useState<boolean | null>(null);
  const [textValue, setTextValue] = useState('');
  const [multiValues, setMultiValues] = useState<string[]>(() =>
    question.type === 'multiNumeric' ? question.blanks.map(() => '') : [],
  );
  const [orderValue, setOrderValue] = useState<number[]>(() =>
    question.type === 'order' ? initialOrder(question) : [],
  );
  const [swapSource, setSwapSource] = useState<number | null>(null);
  const [matrixValue, setMatrixValue] = useState<number[][]>(() =>
    question.type === 'matrix'
      ? Array.from({ length: question.rows }, () => new Array<number>(question.cols).fill(0))
      : [],
  );

  const answerNode = useMemo(() => answerSummary(question), [question]);

  const clearInputs = () => {
    setSingleChoice(null);
    setMultiChoice([]);
    setBoolChoice(null);
    setTextValue('');
    if (question.type === 'multiNumeric') setMultiValues(question.blanks.map(() => ''));
    if (question.type === 'order') {
      setOrderValue(initialOrder(question));
      setSwapSource(null);
    }
    if (question.type === 'matrix') {
      setMatrixValue(Array.from({ length: question.rows }, () => new Array<number>(question.cols).fill(0)));
    }
  };

  const retry = () => {
    setPhase('answering');
    setResult(null);
    setShowExplanation(false);
    setInputError(null);
    clearInputs();
  };

  const failInput = (message: string) => {
    setInputError(message);
  };

  const grade = (): { graded?: Graded; error?: string } => {
    switch (question.type) {
      case 'single': {
        if (singleChoice === null) return { error: '先选一个选项，再提交。' };
        return { graded: { correct: singleChoice === question.correct, answerNode } };
      }
      case 'multiple': {
        if (multiChoice.length === 0) return { error: '至少选择一个选项，再提交。' };
        const chosen = new Set(multiChoice);
        const target = new Set(question.correct);
        const correct =
          chosen.size === target.size && [...chosen].every((value) => target.has(value));
        return { graded: { correct, answerNode } };
      }
      case 'boolean': {
        if (boolChoice === null) return { error: '先判断“正确”或“错误”，再提交。' };
        return { graded: { correct: boolChoice === question.answer, answerNode } };
      }
      case 'numeric': {
        const parsed = parseNumericAnswer(textValue);
        if (!parsed.ok || parsed.value === undefined) {
          return { error: parsed.error ?? '请填写数值。' };
        }
        return {
          graded: {
            correct: numbersMatch(parsed.value, question.answer, question.tolerance ?? 1e-6),
            answerNode,
          },
        };
      }
      case 'expression': {
        const parsed = evaluateExpression(textValue, 1);
        if (!parsed.ok) return { error: parsed.error ?? '表达式的写法有误。' };
        const graded = gradeExpression(textValue, question.expected);
        if (!graded.correct) {
          return {
            graded: {
              correct: false,
              answerNode,
            },
          };
        }
        return { graded: { correct: true, answerNode } };
      }
      case 'multiNumeric': {
        const values: number[] = [];
        for (let index = 0; index < question.blanks.length; index += 1) {
          const parsed = parseNumericAnswer(multiValues[index] ?? '');
          if (!parsed.ok || parsed.value === undefined) {
            return { error: `第 ${index + 1} 空：${parsed.error ?? '请填写数值。'}` };
          }
          values.push(parsed.value);
        }
        const correct = values.every((value, index) =>
          numbersMatch(value, question.blanks[index].answer, question.tolerance ?? 1e-6),
        );
        return { graded: { correct, answerNode } };
      }
      case 'order': {
        const correct = orderValue.every((value, index) => value === question.correctOrder[index]);
        return { graded: { correct, answerNode } };
      }
      case 'matrix': {
        const correct = question.answer.every((row, i) =>
          row.every((cell, j) =>
            numbersMatch(matrixValue[i]?.[j] ?? 0, cell, question.tolerance ?? 1e-6),
          ),
        );
        return { graded: { correct, answerNode } };
      }
      default:
        return { error: '无法判分的题型。' };
    }
  };

  const handleSubmit = () => {
    if (phase === 'submitted') return;
    setInputError(null);
    const { graded, error } = grade();
    if (error || !graded) {
      failInput(error ?? '答案格式有误。');
      return;
    }
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setResult(graded);
    setPhase('submitted');
    setShowExplanation(!graded.correct);
    onResult?.({ correct: graded.correct, attempts: nextAttempts });
  };

  const moveOrder = (position: number, direction: -1 | 1) => {
    const target = position + direction;
    if (target < 0 || target >= orderValue.length) return;
    const next = [...orderValue];
    [next[position], next[target]] = [next[target], next[position]];
    setOrderValue(next);
    setSwapSource(null);
  };

  const clickOrder = (position: number) => {
    if (swapSource === null) {
      setSwapSource(position);
    } else if (swapSource === position) {
      setSwapSource(null);
    } else {
      const next = [...orderValue];
      [next[swapSource], next[position]] = [next[position], next[swapSource]];
      setOrderValue(next);
      setSwapSource(null);
    }
  };

  const submitted = phase === 'submitted';
  const correct = result?.correct ?? false;
  const hasNext = Boolean(onNext);

  return (
    <div className={`question-view${submitted ? ' is-submitted' : ''}`}>
      <div className="question-head">
        <div className="question-meta">
          <span className="question-no">
            第 {number} 题<span className="question-of"> / {total}</span>
          </span>
          {!hideMeta && question.layer ? (
            <span className={`layer-chip layer-chip--${question.layer.toLowerCase()}`}>
              {question.layer}
            </span>
          ) : null}
          {!hideMeta && question.layer ? (
            <span className="question-layer-text">
              {question.layer === 'L1'
                ? '概念识别'
                : question.layer === 'L2'
                  ? '基础计算'
                  : question.layer === 'L3'
                    ? '性质运用'
                    : question.layer === 'L4'
                      ? '综合计算'
                      : '规律探索'}
            </span>
          ) : null}
          {question.tag ? <span className="question-tag">{question.tag}</span> : null}
        </div>
        {attempts > 0 && !submitted ? (
          <span className="attempt-note">已尝试 {attempts} 次</span>
        ) : null}
      </div>

      <div className="question-prompt">{question.prompt}</div>

      <form
        className="question-form"
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
      >
        {question.type === 'single' ? (
          <div className="option-list" role="radiogroup" aria-label="选项">
            {question.options.map((option, index) => {
              const selected = singleChoice === index;
              const isCorrectOption = submitted && index === question.correct;
              const isWrongOption = submitted && selected && index !== question.correct;
              return (
                <button
                  key={index}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`option-item${selected ? ' is-selected' : ''}${
                    isCorrectOption ? ' is-correct' : ''
                  }${isWrongOption ? ' is-wrong' : ''}`}
                  onClick={() => !submitted && setSingleChoice(index)}
                  disabled={submitted}
                >
                  <span className="option-letter">{LETTERS[index]}</span>
                  <div className="option-content">{option}</div>
                  {isCorrectOption ? (
                    <Check className="option-mark" size={17} aria-hidden="true" />
                  ) : null}
                  {isWrongOption ? (
                    <X className="option-mark" size={17} aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}

        {question.type === 'multiple' ? (
          <div className="option-list" role="group" aria-label="多选选项">
            {question.options.map((option, index) => {
              const selected = multiChoice.includes(index);
              const isCorrectOption = submitted && question.correct.includes(index);
              const isWrongOption = submitted && selected && !question.correct.includes(index);
              return (
                <button
                  key={index}
                  type="button"
                  role="checkbox"
                  aria-checked={selected}
                  className={`option-item option-item--multi${selected ? ' is-selected' : ''}${
                    isCorrectOption ? ' is-correct' : ''
                  }${isWrongOption ? ' is-wrong' : ''}`}
                  onClick={() => {
                    if (submitted) return;
                    setMultiChoice((previous) =>
                      previous.includes(index)
                        ? previous.filter((value) => value !== index)
                        : [...previous, index].sort((a, b) => a - b),
                    );
                  }}
                  disabled={submitted}
                >
                  <span className="option-letter option-letter--square">{LETTERS[index]}</span>
                  <div className="option-content">{option}</div>
                  {isCorrectOption ? (
                    <Check className="option-mark" size={17} aria-hidden="true" />
                  ) : null}
                  {isWrongOption ? (
                    <X className="option-mark" size={17} aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}

        {question.type === 'boolean' ? (
          <div className="option-list option-list--boolean" role="radiogroup" aria-label="判断">
            {[true, false].map((value) => {
              const label = value
                ? question.trueLabel ?? '正确'
                : question.falseLabel ?? '错误';
              const selected = boolChoice === value;
              const isCorrectOption = submitted && value === question.answer;
              const isWrongOption = submitted && selected && value !== question.answer;
              return (
                <button
                  key={String(value)}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`option-item option-item--boolean${selected ? ' is-selected' : ''}${
                    isCorrectOption ? ' is-correct' : ''
                  }${isWrongOption ? ' is-wrong' : ''}`}
                  onClick={() => !submitted && setBoolChoice(value)}
                  disabled={submitted}
                >
                  <span className="option-letter">{value ? 'T' : 'F'}</span>
                  <span className="option-content">{label}</span>
                  {isCorrectOption ? (
                    <Check className="option-mark" size={17} aria-hidden="true" />
                  ) : null}
                  {isWrongOption ? (
                    <X className="option-mark" size={17} aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}

        {question.type === 'numeric' ? (
          <div className="answer-field">
            <label className="answer-label" htmlFor={`answer-${question.id}`}>
              你的答案
            </label>
            <div className="answer-input-wrap">
              {question.prefix ? <span className="answer-affix">{question.prefix}</span> : null}
              <input
                id={`answer-${question.id}`}
                className="answer-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                placeholder={question.placeholder ?? '整数、小数或分数'}
                value={textValue}
                onChange={(event) => setTextValue(event.target.value)}
                disabled={submitted}
              />
              {question.suffix ? <span className="answer-affix">{question.suffix}</span> : null}
            </div>
            <p className="answer-hint">可填写整数、小数或分数；例如 <code>-3/4</code> 会被识别为 −0.75。</p>
          </div>
        ) : null}

        {question.type === 'expression' ? (
          <div className="answer-field">
            <label className="answer-label" htmlFor={`answer-${question.id}`}>
              用 n 表示你的答案
            </label>
            <div className="answer-input-wrap">
              {question.prefix ? <span className="answer-affix">{question.prefix}</span> : null}
              <input
                id={`answer-${question.id}`}
                className="answer-input answer-input--expression"
                type="text"
                autoComplete="off"
                spellCheck={false}
                placeholder={question.placeholder ?? '例如 n(n-1)/2'}
                value={textValue}
                onChange={(event) => setTextValue(event.target.value)}
                disabled={submitted}
              />
              {question.suffix ? <span className="answer-affix">{question.suffix}</span> : null}
            </div>
            <p className="answer-hint">
              {question.hint ?? '支持 + − × ÷、乘方 ^、阶乘 !、括号与隐式乘法（如 2n）。等价写法均算对。'}
            </p>
          </div>
        ) : null}

        {question.type === 'multiNumeric' ? (
          <div className="answer-field">
            <span className="answer-label">你的答案</span>
            <div className="multi-blank-list">
              {question.blanks.map((blank, index) => (
                <label key={index} className="multi-blank">
                  <span className="multi-blank-label">
                    第 {index + 1} 空
                  </span>
                  <span className="answer-input-wrap">
                    {blank.prefix ? <span className="answer-affix">{blank.prefix}</span> : null}
                    <input
                      className="answer-input"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      spellCheck={false}
                      placeholder={blank.placeholder ?? '数值'}
                      value={multiValues[index] ?? ''}
                      onChange={(event) =>
                        setMultiValues((previous) =>
                          previous.map((value, i) => (i === index ? event.target.value : value)),
                        )
                      }
                      disabled={submitted}
                      aria-label={`第 ${index + 1} 空`}
                    />
                    {blank.suffix ? <span className="answer-affix">{blank.suffix}</span> : null}
                  </span>
                </label>
              ))}
            </div>
            <p className="answer-hint">每空填写一个数；分数可写成 <code>a/b</code>。</p>
          </div>
        ) : null}

        {question.type === 'order' ? (
          <div className="order-field">
            <div className="order-instruction">
              <span>点击两项交换位置，或用右侧箭头逐项调整。</span>
              {question.hint ? <span className="order-hint">{question.hint}</span> : null}
            </div>
            <ol className="order-list">
              {orderValue.map((itemIndex, position) => (
                <li key={itemIndex} className="order-row">
                  <button
                    type="button"
                    className={`order-main${swapSource === position ? ' is-picked' : ''}`}
                    onClick={() => !submitted && clickOrder(position)}
                    aria-pressed={swapSource === position}
                    disabled={submitted}
                  >
                    <span className="order-position">{position + 1}</span>
                    <span className="order-content">{question.items[itemIndex]}</span>
                  </button>
                  <span className="order-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`把第 ${position + 1} 项上移`}
                      onClick={() => moveOrder(position, -1)}
                      disabled={submitted || position === 0}
                    >
                      <ChevronUp size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`把第 ${position + 1} 项下移`}
                      onClick={() => moveOrder(position, 1)}
                      disabled={submitted || position === orderValue.length - 1}
                    >
                      <ChevronDown size={16} />
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {question.type === 'matrix' ? (
          <div className="matrix-answer-field">
            <span className="answer-label">在矩阵中填入你的答案</span>
            <div className="matrix-answer-row">
              {question.prefix ? <span className="answer-affix">{question.prefix}</span> : null}
              <MatrixEditor
                value={matrixValue}
                onChange={setMatrixValue}
                ariaLabel={`第 ${number} 题答案矩阵`}
                compact
              />
              {question.suffix ? <span className="answer-affix">{question.suffix}</span> : null}
            </div>
            <p className="answer-hint">点击格子修改数值；矩阵元素支持整数、小数与分数。</p>
          </div>
        ) : null}

        {inputError ? (
          <p className="question-input-error" role="alert">
            {inputError}
          </p>
        ) : null}

        {!submitted ? (
          <div className="question-actions">
            <button type="submit" className="btn btn--primary">
              提交答案
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <span className="question-rule-hint">先独立作答，提交后再查看解析。</span>
          </div>
        ) : null}
      </form>

      {submitted && result ? (
        <div className="feedback" aria-live="polite">
          <div className={`feedback-banner ${correct ? 'is-correct' : 'is-wrong'}`}>
            <span className="feedback-icon" aria-hidden="true">
              {correct ? <Check size={18} /> : <X size={18} />}
            </span>
            <div className="feedback-banner-main">
              <div className="feedback-title">
                {correct
                  ? attempts > 1
                    ? `答对了——第 ${attempts} 次尝试成功`
                    : '回答正确'
                  : `还没有答对${attempts > 1 ? `（已尝试 ${attempts} 次）` : ''}`}
              </div>
              <div className="feedback-answer">
                <span className="feedback-answer-label">{correct ? '答案' : '正确答案'}</span>
                {result.answerNode}
                {question.answerNote ? (
                  <span className="feedback-answer-note">{question.answerNote}</span>
                ) : null}
              </div>
            </div>
          </div>

          {!correct ? (
            <p className="feedback-guidance">
              先对照下面的关键步骤，找出自己卡在哪一步；然后可以点“重新作答”再算一次。
            </p>
          ) : null}

          {showExplanation ? (
            <div className="quiz-explanation">
              <div className="quiz-explanation-head">
                <span>解题关键</span>
                <div className="quiz-explanation-actions">
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => setShowExplanation(false)}
                    aria-expanded={true}
                  >
                    <ChevronUp size={14} aria-hidden="true" />
                    收起解析
                  </button>
                </div>
              </div>
              <div className="quiz-explanation-body">{question.explanation}</div>
              {question.pitfall ? (
                <div className="quiz-pitfall">
                  <span className="quiz-pitfall-label">易错提醒</span>
                  <div>{question.pitfall}</div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="feedback-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setShowExplanation(true)}
                aria-expanded={false}
              >
                <Eye size={15} aria-hidden="true" />
                查看解析
              </button>
              <button type="button" className="btn btn--ghost" onClick={retry}>
                <RotateCcw size={15} aria-hidden="true" />
                重新作答
              </button>
              {hasNext && onNext ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    if (showExplanation) setShowExplanation(false);
                    onNext();
                  }}
                >
                  {nextLabel ?? '下一题'}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          )}

          {showExplanation ? (
            <div className="feedback-actions">
              <button type="button" className="btn btn--ghost" onClick={retry}>
                <RotateCcw size={15} aria-hidden="true" />
                重新作答
              </button>
              {hasNext && onNext ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    setShowExplanation(false);
                    onNext();
                  }}
                >
                  {nextLabel ?? '下一题'}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}

          {!correct && showExplanation && onNext ? (
            <p className="feedback-next-hint">
              看懂后，点“{nextLabel ?? '下一题'}”继续；也可以重新作答，把这一步真正算对。
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
