import { Fragment, useCallback, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Check, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { matrixTypeLabels } from '@/lib/math';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import './labs-2a.css';

const MIN_DIM = 1;
const MAX_DIM = 4;

interface TypePreset {
  id: string;
  name: string;
  matrix: number[][];
}

const PRESETS: TypePreset[] = [
  { id: 'identity', name: '单位矩阵', matrix: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] },
  { id: 'zero', name: '零矩阵', matrix: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] },
  { id: 'diagonal', name: '对角矩阵', matrix: [[2, 0, 0], [0, -1, 0], [0, 0, 3]] },
  { id: 'upper', name: '上三角矩阵', matrix: [[2, 1, 3], [0, -1, 2], [0, 0, 4]] },
  { id: 'lower', name: '下三角矩阵', matrix: [[2, 0, 0], [1, -1, 0], [3, 2, 4]] },
  { id: 'row', name: '行矩阵', matrix: [[1, -2, 3]] },
  { id: 'col', name: '列矩阵', matrix: [[1], [-2], [3]] },
  { id: 'general', name: '一般矩阵', matrix: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
];

const DEFAULT_MATRIX = PRESETS[0].matrix;

/** All labels that `matrixTypeLabels` can ever return, in the same order. */
const ALL_TYPES = [
  '零矩阵',
  '单位矩阵',
  '对角矩阵',
  '上三角矩阵',
  '下三角矩阵',
  '方阵',
  '行矩阵',
  '列矩阵',
  '长方矩阵',
] as const;

function cloneMatrix(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row]);
}

/** Resize while keeping the top-left block; new cells start at 0. */
function resizeMatrix(matrix: number[][], rows: number, cols: number): number[][] {
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => matrix[i]?.[j] ?? 0),
  );
}

function matrixMatches(a: number[][], b: number[][]): boolean {
  return (
    a.length === b.length &&
    a.every(
      (row, i) => row.length === b[i].length && row.every((value, j) => Math.abs(value - b[i][j]) < 1e-9),
    )
  );
}

type Branch = 'identity' | 'zero' | 'diagonal' | 'upper' | 'lower' | 'square' | 'row' | 'col' | 'rect';

/** One-paragraph explanation of why the current matrix carries its labels. */
function typeInsight(matrix: number[][], labels: string[]): string {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const square = rows === cols;
  const has = (label: string) => labels.includes(label);
  const notes: string[] = [];
  let branch: Branch = 'rect';

  if (has('单位矩阵')) {
    branch = 'identity';
    notes.push(
      '单位矩阵是最“特殊”的方阵：主对角线全是 1、其余全是 0，所以它同时是方阵、对角矩阵、上三角矩阵和下三角矩阵。',
    );
  } else if (has('零矩阵')) {
    branch = 'zero';
    if (square) {
      notes.push(
        '零矩阵的每个元素都是 0：它是方阵、对角矩阵，也同时是上三角和下三角矩阵；但单位矩阵要求主对角线全为 1，所以它不是单位矩阵。',
      );
    } else {
      notes.push(
        '零矩阵的每个元素都是 0。它不是方阵（没有阶数），因此不称它为对角矩阵或三角矩阵；教材只在方阵中讨论这些类型。',
      );
    }
  } else if (has('对角矩阵')) {
    branch = 'diagonal';
    if (square) {
      notes.push(
        '对角矩阵的非对角位置全为 0，所以它既是上三角矩阵，也是下三角矩阵；对角线上可以是任意数，不必相等。',
      );
    } else {
      notes.push(
        '这是一个非方阵：它没有阶数，也不评定对角、上三角、下三角等类型；教材只在方阵中讨论这些概念。',
      );
    }
  } else if (has('上三角矩阵') && !has('下三角矩阵')) {
    branch = 'upper';
    notes.push('上三角矩阵只要求主对角线下方全为 0，对角线上方可以任意；如果上方也全为 0，就会升级为对角矩阵。');
  } else if (has('下三角矩阵') && !has('上三角矩阵')) {
    branch = 'lower';
    notes.push('下三角矩阵只要求主对角线上方全为 0，对角线下方可以任意；如果下方也全为 0，就会升级为对角矩阵。');
  } else if (has('行矩阵') && has('列矩阵')) {
    branch = 'row';
    notes.push('这个矩阵只有 1 行 1 列，是 1 阶方阵，同时满足行矩阵与列矩阵的定义。');
  } else if (has('行矩阵')) {
    branch = 'row';
    notes.push('只有一行，所以是行矩阵；行矩阵不是方阵（除非 1×1），因此没有阶数，也不讨论对角、上三角与下三角。');
  } else if (has('列矩阵')) {
    branch = 'col';
    notes.push('只有一列，所以是列矩阵；列矩阵不是方阵（除非 1×1），因此没有阶数，也不讨论对角、上三角与下三角。');
  } else if (has('方阵')) {
    branch = 'square';
    notes.push('这是方阵，但主对角线上方和下方都出现了非零元，所以既不是上三角矩阵，也不是下三角矩阵。');
  } else if (has('长方矩阵')) {
    branch = 'rect';
    notes.push('行数与列数不同，是长方矩阵；它没有阶数，也不是对角矩阵、上三角矩阵、下三角矩阵或单位矩阵。');
  }

  if (has('行矩阵') && has('列矩阵') && branch !== 'row' && branch !== 'col') {
    notes.push('它只有 1 行 1 列，所以既是行矩阵，也是列矩阵，同时是 1 阶方阵。');
  } else if (has('行矩阵') && branch !== 'row') {
    notes.push('它只有一行，所以也是行矩阵。');
  } else if (has('列矩阵') && branch !== 'col') {
    notes.push('它只有一列，所以也是列矩阵。');
  }

  return notes.join(' ');
}

function isZeroValue(value: number): boolean {
  return Math.abs(value) <= 1e-9;
}

function displayNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return String(Number(value.toFixed(4)));
}

interface StepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}

function Stepper({ label, value, min, max, onChange }: StepperProps) {
  return (
    <div className="lab2a-stepper" role="group" aria-label={`${label}（当前 ${value}）`}>
      <span className="lab2a-stepper-label">{label}</span>
      <button
        type="button"
        className="lab2a-stepper-btn"
        aria-label={`减少${label}`}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
      >
        <Minus size={13} aria-hidden="true" />
      </button>
      <span className="lab2a-stepper-value">{value}</span>
      <button
        type="button"
        className="lab2a-stepper-btn"
        aria-label={`增加${label}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        <Plus size={13} aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * Experiment 2.1 — inspect the shape of a matrix and the type labels it
 * satisfies. Every label is recomputed from math.ts on each edit, so the
 * experiment never hard-codes which types a preset "should" have.
 */
export function MatrixTypeLab() {
  const [matrix, setMatrix] = useState<number[][]>(() => cloneMatrix(DEFAULT_MATRIX));
  const [traceDiagonal, setTraceDiagonal] = useState(true);
  const [traceZeros, setTraceZeros] = useState(true);

  const rows = matrix.length;
  const cols = matrix[0].length;
  const square = rows === cols;

  const labels = useMemo(() => matrixTypeLabels(matrix), [matrix]);
  const activeLabels = useMemo(() => new Set(labels), [labels]);
  const activePreset = PRESETS.find((preset) => matrixMatches(preset.matrix, matrix)) ?? null;

  const diagonalEntries = useMemo(
    () => Array.from({ length: Math.min(rows, cols) }, (_, i) => matrix[i][i]),
    [matrix, rows, cols],
  );
  const zeroCount = useMemo(
    () => matrix.reduce((sum, row) => sum + row.filter(isZeroValue).length, 0),
    [matrix],
  );

  const reset = useCallback(() => {
    setMatrix(cloneMatrix(DEFAULT_MATRIX));
    setTraceDiagonal(true);
    setTraceZeros(true);
  }, []);

  const applyPreset = (preset: TypePreset) => {
    setMatrix(cloneMatrix(preset.matrix));
  };

  const setRows = (next: number) => {
    if (next < MIN_DIM || next > MAX_DIM) return;
    setMatrix((current) => resizeMatrix(current, next, current[0].length));
  };

  const setCols = (next: number) => {
    if (next < MIN_DIM || next > MAX_DIM) return;
    setMatrix((current) => resizeMatrix(current, current.length, next));
  };

  const handleMatrixChange = (next: number[][]) => {
    if (!next.length || !next[0]?.length) return;
    setMatrix(next.map((row) => [...row]));
  };

  const markGridStyle = { '--lab2a-cols': cols } as CSSProperties;

  return (
    <LabFrame
      experiment="2.1"
      title="矩阵类型识别器"
      subtitle="调一调行数、列数，改一改元素，看看同一个矩阵能同时拥有多少种“身份”。"
      observation={
        <>
          <p>
            ① 让矩阵同时是上三角矩阵和下三角矩阵：它必须满足什么条件？再让一个 3×3 方阵既不是上三角也不是下三角（可以直接用“一般矩阵”预设）。
          </p>
          <p>
            ② 分别点“行矩阵”和“列矩阵”预设，读出它们的标签；把它们改成 1×1 或 1×3，标签会怎样变化？
          </p>
          <p>
            ③ 打开“标记主对角线 / 标记零元素”：单位矩阵为什么同时属于那么多类？零矩阵和单位矩阵差在哪里？
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab2a-toolbar">
        <div className="lab2a-toolgroup">
          <span className="lab2a-tool-label">预设</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="lab-btn lab2a-preset"
              aria-pressed={activePreset?.id === preset.id}
              onClick={() => applyPreset(preset)}
            >
              {preset.name}
            </button>
          ))}
        </div>
        <div className="lab2a-toolgroup lab2a-toolgroup--end">
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-toolbar lab2a-toolbar lab2a-toolbar--controls">
        <div className="lab2a-toolgroup">
          <Stepper label="行数" value={rows} min={MIN_DIM} max={MAX_DIM} onChange={setRows} />
          <Stepper label="列数" value={cols} min={MIN_DIM} max={MAX_DIM} onChange={setCols} />
        </div>
        <div className="lab2a-toolgroup lab2a-toolgroup--end">
          <label className="lab2a-toggle">
            <input
              type="checkbox"
              checked={traceDiagonal}
              onChange={(event) => setTraceDiagonal(event.target.checked)}
            />
            <span>标记主对角线</span>
          </label>
          <label className="lab2a-toggle">
            <input
              type="checkbox"
              checked={traceZeros}
              onChange={(event) => setTraceZeros(event.target.checked)}
            />
            <span>标记零元素</span>
          </label>
        </div>
      </div>

      <div className="lab-stats lab2a-stats">
        <div className="lab-stat">
          <span className="lab-stat-label">行数 m</span>
          <span className="lab-stat-value">{rows}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">列数 n</span>
          <span className="lab-stat-value">{cols}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">阶数（仅方阵）</span>
          <span className={`lab-stat-value${square ? ' lab-stat-value--teal' : ''}`}>
            {square ? `${rows} 阶` : '—'}
          </span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">矩阵型</span>
          <span className="lab-stat-value">{rows}×{cols}</span>
        </div>
      </div>

      <div className="lab-grid-2 lab2a-type-grid">
        <div className="lab2a-col">
          <div className="lab-panel">
            <div className="lab-panel-title">矩阵 A（可编辑）· {rows}×{cols}</div>
            <div className="lab2a-matrix-row">
              <span className="lab2a-matrix-name">A =</span>
              <div
                className="lab2a-editor"
                style={{ width: `${cols * 48 + 26}px` }}
              >
                <MatrixEditor
                  value={matrix}
                  onChange={handleMatrixChange}
                  ariaLabel="矩阵 A"
                  colLabels={Array.from({ length: cols }, (_, j) => `c${j + 1}`)}
                />
              </div>
            </div>
            <p className="lab-hint lab2a-hint">
              元素可填整数、小数或分数（如 <code>1/2</code>）；行数、列数可在 1–4 之间调整。改任意一格，类型判定立即更新。
            </p>
          </div>

          <div className="lab-panel">
            <div className="lab-panel-title">元素透视（与左侧矩阵同步，不可编辑）</div>
            <div
              className="lab2a-mark-grid"
              style={markGridStyle}
              aria-hidden="true"
            >
              {matrix.map((row, i) =>
                row.map((value, j) => {
                  const zero = isZeroValue(value);
                  const diagonal = i === j;
                  const classes = [
                    'lab2a-mark-cell',
                    traceDiagonal && diagonal ? 'is-diag' : '',
                    traceZeros && zero ? 'is-zero' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <span key={`${i}-${j}`} className={classes}>
                      {displayNumber(value)}
                    </span>
                  );
                }),
              )}
            </div>
            <div className="lab2a-mark-summary">
              <span>
                主对角线：{diagonalEntries.map((value) => displayNumber(value)).join('，')}
              </span>
              <span>零元素：{zeroCount} 个</span>
            </div>
            <div className="lab-legend lab2a-mark-legend">
              <span className="lab-legend-item">
                <span className="lab-swatch lab2a-swatch lab2a-swatch--diag" aria-hidden="true" />
                青色实框 = 主对角线元素
              </span>
              <span className="lab-legend-item">
                <span className="lab-swatch lab2a-swatch lab2a-swatch--zero" aria-hidden="true" />
                锈橙虚线框 = 零元素
              </span>
            </div>
            {!traceDiagonal && !traceZeros ? (
              <p className="lab-hint lab2a-hint">两个标记都关闭了。勾选上方“标记主对角线 / 标记零元素”重新查看。</p>
            ) : null}
          </div>
        </div>

        <div className="lab2a-col">
          <div className="lab-panel">
            <div className="lab-panel-title">类型判定（实时）</div>
            <p className="lab2a-type-summary" role="status" aria-live="polite">
              当前属于 <strong>{labels.length}</strong> 类：
              <span className="lab2a-type-names">
                {labels.map((label, idx) => (
                  <Fragment key={label}>
                    {idx > 0 ? '、' : null}
                    <span className="lab2a-type-name">{label}</span>
                  </Fragment>
                ))}
              </span>
            </p>
            <div className="lab2a-type-checklist">
              {ALL_TYPES.map((type) => {
                const on = activeLabels.has(type);
                return (
                  <span key={type} className={`lab2a-type-chip ${on ? 'is-on' : 'is-off'}`}>
                    {on ? (
                      <Check size={12} aria-hidden="true" />
                    ) : (
                      <X size={12} aria-hidden="true" />
                    )}
                    {type}
                    <span className="sr-only">{on ? '（属于）' : '（不属于）'}</span>
                  </span>
                );
              })}
            </div>
            <div className="lab-note lab2a-insight">{typeInsight(matrix, labels)}</div>
            <p className="lab-hint lab2a-hint">
              类型不是互斥的：同一矩阵常同时满足多个定义。“对角矩阵 / 上三角 / 下三角 / 单位矩阵”都只在方阵中判定；非方阵只看是否为行矩阵、列矩阵或一般长方形矩阵。判定直接调用课程工具 <code>matrixTypeLabels</code>。
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
