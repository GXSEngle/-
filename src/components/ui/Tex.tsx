import { useMemo } from 'react';
import katex from 'katex';

interface TexProps {
  children: string;
  className?: string;
}

function render(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex.trim(), {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
    output: 'htmlAndMathml',
  });
}

/** Inline math. Usage: <M>{String.raw`\tau(p)=3`}</M> */
export function M({ children, className = '' }: TexProps) {
  const html = useMemo(() => render(children, false), [children]);
  return (
    <span
      className={`tex-inline ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Display math. Usage: <Eq>{String.raw`D=ad-bc`}</Eq> */
export function Eq({ children, className = '' }: TexProps) {
  const html = useMemo(() => render(children, true), [children]);
  return (
    <div
      className={`tex-display ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
