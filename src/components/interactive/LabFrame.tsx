import type { ReactNode } from 'react';

interface LabFrameProps {
  experiment: string;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  observation?: ReactNode;
  id?: string;
}

/**
 * Shared frame for the "experiment" labs. Kept editorial rather than card-like:
 * a thin rule, a labelled experiment number, the interactive canvas, and one
 * focused observation prompt.
 */
export function LabFrame({ experiment, title, subtitle, children, observation, id }: LabFrameProps) {
  const headingId = `lab-title-${experiment.replace(/[^a-z0-9]/gi, '-')}`;
  return (
    <figure className="lab-frame" id={id} aria-labelledby={headingId}>
      <header className="lab-head">
        <div className="lab-head-main">
          <span className="lab-eyebrow">实验 {experiment}</span>
          <h4 className="lab-title" id={headingId}>
            {title}
          </h4>
          {subtitle ? <p className="lab-subtitle">{subtitle}</p> : null}
        </div>
        <span className="lab-live-mark" aria-hidden="true">
          <span className="lab-live-dot" />
          可操作
        </span>
      </header>
      <div className="lab-body">{children}</div>
      {observation ? (
        <div className="lab-observation">
          <span className="lab-observation-label">观察与思考</span>
          <div className="lab-observation-body">{observation}</div>
        </div>
      ) : null}
    </figure>
  );
}
