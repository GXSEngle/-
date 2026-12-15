import type { ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/*  Opening question                                                   */
/* ------------------------------------------------------------------ */

export function BigQuestion({
  children,
  label = '先想一个问题',
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <div className="big-question">
      <div className="big-question-kicker">
        <span className="kicker-rule" aria-hidden="true" />
        {label}
      </div>
      <p className="big-question-text">{children}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Formal blocks                                                      */
/* ------------------------------------------------------------------ */

export function Definition({
  label,
  title,
  children,
}: {
  label: string;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside className="editorial-block definition-block" aria-label={`${label}${title ? `：${String(title)}` : ''}`}>
      <div className="editorial-block-head">
        <span className="editorial-label">{label}</span>
        {title ? <span className="editorial-title">{title}</span> : null}
      </div>
      <div className="editorial-body">{children}</div>
    </aside>
  );
}

export function Theorem({
  label,
  title,
  children,
}: {
  label: string;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside className="editorial-block theorem-block" aria-label={`${label}${title ? `：${String(title)}` : ''}`}>
      <div className="editorial-block-head">
        <span className="editorial-label">{label}</span>
        {title ? <span className="editorial-title">{title}</span> : null}
      </div>
      <div className="editorial-body">{children}</div>
    </aside>
  );
}

export function Corollary({
  label,
  title,
  children,
}: {
  label: string;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside className="editorial-block corollary-block" aria-label={`${label}${title ? `：${String(title)}` : ''}`}>
      <div className="editorial-block-head">
        <span className="editorial-label">{label}</span>
        {title ? <span className="editorial-title">{title}</span> : null}
      </div>
      <div className="editorial-body">{children}</div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Worked example                                                     */
/* ------------------------------------------------------------------ */

interface ExampleProps {
  label: string;
  title?: ReactNode;
  tag?: string;
  problem: ReactNode;
  idea?: ReactNode;
  solution: ReactNode;
  keyPoint?: ReactNode;
  pitfall?: ReactNode;
  method?: ReactNode;
}

export function Example({
  label,
  title,
  tag,
  problem,
  idea,
  solution,
  keyPoint,
  pitfall,
  method,
}: ExampleProps) {
  return (
    <article className="example-block">
      <header className="example-head">
        <div className="example-heading">
          <span className="example-label">{label}</span>
          {title ? <h4 className="example-title">{title}</h4> : null}
        </div>
        {tag ? <span className="example-tag">{tag}</span> : null}
      </header>
      <div className="example-row example-row--problem">
        <span className="row-label">题目</span>
        <div className="row-content">{problem}</div>
      </div>
      {idea ? (
        <div className="example-row example-row--idea">
          <span className="row-label">思路</span>
          <div className="row-content">{idea}</div>
        </div>
      ) : null}
      <div className="example-row example-row--solution">
        <span className="row-label">解</span>
        <div className="row-content">{solution}</div>
      </div>
      {keyPoint ? (
        <div className="example-row example-row--key">
          <span className="row-label">关键</span>
          <div className="row-content">{keyPoint}</div>
        </div>
      ) : null}
      {pitfall ? (
        <div className="example-row example-row--pitfall">
          <span className="row-label">易错</span>
          <div className="row-content">{pitfall}</div>
        </div>
      ) : null}
      {method ? (
        <div className="example-row example-row--method">
          <span className="row-label">方法</span>
          <div className="row-content">{method}</div>
        </div>
      ) : null}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Notes                                                              */
/* ------------------------------------------------------------------ */

export function ExamNote({
  title,
  children,
}: {
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside className="exam-note">
      <div className="exam-note-head">
        <span className="exam-note-dot" aria-hidden="true" />
        <span className="exam-note-label">考试视角</span>
        {title ? <span className="exam-note-title">{title}</span> : null}
      </div>
      <div className="exam-note-body">{children}</div>
    </aside>
  );
}

export function Pitfall({
  title = '易错提醒',
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="pitfall-block">
      <div className="pitfall-label">{title}</div>
      <div className="pitfall-body">{children}</div>
    </aside>
  );
}

export function Insight({
  title = '为什么可以这样',
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="insight-block">
      <div className="insight-label">{title}</div>
      <div className="insight-body">{children}</div>
    </aside>
  );
}

export function Connection({
  label = '知识连接',
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className="connection-block">
      <div className="connection-label">{label}</div>
      <div className="connection-body">{children}</div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Figures and takeaways                                              */
/* ------------------------------------------------------------------ */

export function Figure({
  label,
  caption,
  children,
  wide = false,
  tone = 'paper',
}: {
  label?: string;
  caption?: ReactNode;
  children: ReactNode;
  wide?: boolean;
  tone?: 'paper' | 'plain' | 'wash';
}) {
  return (
    <figure className={`book-figure book-figure--${tone}${wide ? ' book-figure--wide' : ''}`}>
      <div className="book-figure-canvas">{children}</div>
      {label || caption ? (
        <figcaption className="book-figure-caption">
          {label ? <span className="figure-label">{label}</span> : null}
          {caption ? <span>{caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function KeyTakeaway({
  points,
  title = '带走这一点',
}: {
  points: ReactNode[];
  title?: string;
}) {
  return (
    <aside className="key-takeaway">
      <div className="key-takeaway-head">
        <span className="key-takeaway-mark" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <ol className="key-takeaway-list">
        {points.map((point, index) => (
          <li key={index}>
            <span className="key-takeaway-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>{point}</div>
          </li>
        ))}
      </ol>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Small typographic helpers                                          */
/* ------------------------------------------------------------------ */

export function Term({ children }: { children: ReactNode }) {
  return <strong className="term-emphasis">{children}</strong>;
}

export function Aside({
  label = '旁注',
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className="margin-aside">
      <span className="margin-aside-label">{label}</span>
      <div>{children}</div>
    </aside>
  );
}
