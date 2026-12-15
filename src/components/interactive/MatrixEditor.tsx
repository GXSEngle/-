import { useEffect, useRef, useState } from 'react';
import { parseNumericAnswer } from '@/lib/grading';

interface MatrixEditorProps {
  value: number[][];
  onChange: (next: number[][]) => void;
  ariaLabel?: string;
  rowLabels?: string[];
  colLabels?: string[];
  compact?: boolean;
}

function toDraft(matrix: number[][]): string[][] {
  return matrix.map((row) => row.map((cell) => String(cell)));
}

/**
 * Editable matrix with a stable text-draft layer, so typing "-", "." or a
 * fraction never fights the controlled numeric value. Mobile keyboards get
 * a decimal pad; every cell is individually labelled for screen readers.
 */
export function MatrixEditor({
  value,
  onChange,
  ariaLabel = '可编辑矩阵',
  rowLabels,
  colLabels,
  compact = false,
}: MatrixEditorProps) {
  const [draft, setDraft] = useState<string[][]>(() => toDraft(value));
  const lastEmitted = useRef<string[][]>(toDraft(value));

  useEffect(() => {
    const incoming = toDraft(value);
    if (JSON.stringify(incoming) !== JSON.stringify(lastEmitted.current)) {
      lastEmitted.current = incoming;
      setDraft(incoming);
    }
  }, [value]);

  const emit = (next: number[][]) => {
    lastEmitted.current = toDraft(next);
    onChange(next);
  };

  const handleChange = (row: number, col: number, text: string) => {
    const nextDraft = draft.map((r, i) => r.map((cell, j) => (i === row && j === col ? text : cell)));
    setDraft(nextDraft);
    // Keep the numeric model in sync as soon as every cell parses.
    const parsed: number[][] = [];
    let allValid = true;
    for (const r of nextDraft) {
      const parsedRow: number[] = [];
      for (const cell of r) {
        const result = parseNumericAnswer(cell);
        if (!result.ok || result.value === undefined) {
          allValid = false;
          break;
        }
        parsedRow.push(result.value);
      }
      if (!allValid) break;
      parsed.push(parsedRow);
    }
    if (allValid) emit(parsed);
  };

  const handleBlur = (row: number, col: number) => {
    const cell = draft[row][col];
    const parsed = parseNumericAnswer(cell);
    if (!parsed.ok || parsed.value === undefined) {
      // Restore last valid state instead of leaving a broken cell behind.
      setDraft(toDraft(value));
      lastEmitted.current = toDraft(value);
    }
  };

  const columns = value[0]?.length ?? 0;

  return (
    <div
      className={`matrix-editor${compact ? ' matrix-editor--compact' : ''}`}
      role="group"
      aria-label={ariaLabel}
    >
      <div className="matrix-bracket" aria-hidden="true" />
      <div className="matrix-editor-inner">
        {colLabels ? (
          <div
            className="matrix-col-labels"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            aria-hidden="true"
          >
            {colLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        ) : null}
        <div
          className="matrix-grid"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {value.map((row, i) =>
            row.map((_, j) => (
              <label
                key={`${i}-${j}`}
                className="matrix-cell"
                title={rowLabels ? `${rowLabels[i]} · 第 ${j + 1} 列` : `第 ${i + 1} 行第 ${j + 1} 列`}
              >
                <span className="sr-only">
                  {ariaLabel} 第 {i + 1} 行第 {j + 1} 列
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  spellCheck={false}
                  value={draft[i]?.[j] ?? ''}
                  onChange={(event) => handleChange(i, j, event.target.value)}
                  onBlur={() => handleBlur(i, j)}
                  onFocus={(event) => event.currentTarget.select()}
                  aria-label={`${ariaLabel} 第 ${i + 1} 行第 ${j + 1} 列`}
                />
              </label>
            )),
          )}
        </div>
      </div>
      <div className="matrix-bracket matrix-bracket--right" aria-hidden="true" />
    </div>
  );
}
