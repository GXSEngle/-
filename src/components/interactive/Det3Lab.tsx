import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Dices, Pause, Play, RotateCcw } from 'lucide-react';
import { M } from '@/components/ui/Tex';
import { det3, determinantTerms3, fmt, inversionCount, tidy } from '@/lib/math';
import { MatrixEditor } from './MatrixEditor';
import { LabFrame } from './LabFrame';
import './labs-a.css';

const LIMIT = 20;
const TOTAL_STEPS = 6;
const STEP_MS = 1050;

const DEFAULT_MATRIX: number[][] = [
  [2, 0, 1],
  [1, 3, 2],
  [0, 4, 1],
];

interface Preset {
  id: string;
  name: string;
  matrix: number[][];
  hint: string;
}

const PRESETS: Preset[] = [
  {
    id: 'zero-entry',
    name: '含 0',
    matrix: DEFAULT_MATRIX,
    hint: '有些项里出现因子 0，乘积直接为 0；正项之和 10，负项之和 −16',
  },
  {
    id: 'negative',
    name: '含负数',
    matrix: [
      [1, -2, 3],
      [0, 2, -1],
      [4, 1, -1],
    ],
    hint: '注意负号：正项里的乘积也可能为负，负项取负号后也可能为正',
  },
  {
    id: 'singular',
    name: 'det = 0',
    matrix: [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ],
    hint: '正项之和与负项之和都是 225，正好抵消',
  },
];

function clampEntry(value: number): number {
  if (!Number.isFinite(value)) return 0;
  // Keep full precision (e.g. 1/3) so MatrixEditor can keep showing the typed draft;
  // rounding only happens when values are displayed.
  return Math.max(-LIMIT, Math.min(LIMIT, value));
}

function normalizeMatrix(next: number[][]): number[][] {
  return next.map((row) => row.map((value) => clampEntry(value)));
}

function plain(x: number, digits = 4): string {
  return fmt(x, digits).replace('-', '−');
}

function texNum(x: number, digits = 4): string {
  return fmt(x, digits);
}

function factorText(value: number): string {
  const text = plain(value);
  return value < 0 ? `(${text})` : text;
}

function matrixMatches(a: number[][], b: number[][]): boolean {
  return a.every((row, i) => row.every((value, j) => Math.abs(value - (b[i]?.[j] ?? NaN)) < 1e-9));
}

function randomMatrix(): number[][] {
  return Array.from({ length: 3 }, () =>
    Array.from({ length: 3 }, () => Math.floor(Math.random() * 7) - 3),
  );
}

function TermSymbol({ indices }: { indices: Array<[number, number]> }) {
  return (
    <span className="labsa-term-symbol">
      {indices.map(([i, j], position) => (
        <span key={`${i}-${j}`}>
          {position > 0 ? (
            <span className="labsa-term-mul" aria-hidden="true">
              ·
            </span>
          ) : null}
          a<sub>{i + 1}{j + 1}</sub>
        </span>
      ))}
    </span>
  );
}

function signedText(value: number): string {
  if (value > 0) return `+${plain(value)}`;
  return plain(value);
}

export function Det3Lab() {
  const [matrix, setMatrix] = useState<number[][]>(() => DEFAULT_MATRIX.map((row) => [...row]));
  const [step, setStep] = useState(TOTAL_STEPS);
  const [playing, setPlaying] = useState(false);

  const terms = useMemo(() => determinantTerms3(matrix), [matrix]);
  const det = useMemo(() => det3(matrix), [matrix]);

  const signedTerms = useMemo(
    () =>
      terms.map((term) => ({
        ...term,
        signed: tidy(term.sign * term.value),
        tau: inversionCount(term.perm),
      })),
    [terms],
  );

  const posSum = useMemo(
    () => tidy(signedTerms.filter((term) => term.sign === 1).reduce((sum, term) => sum + term.value, 0)),
    [signedTerms],
  );
  const negSum = useMemo(
    () => tidy(signedTerms.filter((term) => term.sign === -1).reduce((sum, term) => sum + term.signed, 0)),
    [signedTerms],
  );
  const total = tidy(posSum + negSum);
  const cumulative = tidy(signedTerms.slice(0, step).reduce((sum, term) => sum + term.signed, 0));

  const stepRoundedPos = Number(fmt(posSum, 4));
  const stepRoundedNeg = Number(fmt(negSum, 4));
  const stepRoundedTotal = Number(fmt(total, 4));
  const displayExact = Math.abs(stepRoundedPos + stepRoundedNeg - stepRoundedTotal) < 1e-9;

  const currentIndex = step > 0 ? Math.min(step, TOTAL_STEPS) - 1 : null;
  const currentTerm = currentIndex !== null ? signedTerms[currentIndex] : null;

  const activePresetId = PRESETS.find((preset) => matrixMatches(preset.matrix, matrix))?.id ?? null;

  const resetAll = useCallback(() => {
    setPlaying(false);
    setMatrix(DEFAULT_MATRIX.map((row) => [...row]));
    setStep(TOTAL_STEPS);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }
      resetAll();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resetAll]);

  useEffect(() => {
    if (!playing) return undefined;
    if (step >= TOTAL_STEPS) {
      setPlaying(false);
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setStep((current) => Math.min(TOTAL_STEPS, current + 1));
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const handleMatrixChange = (next: number[][]) => {
    if (next.length !== 3 || next.some((row) => row.length !== 3)) return;
    setPlaying(false);
    setMatrix(normalizeMatrix(next));
  };

  const goToStep = (next: number) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(TOTAL_STEPS, next)));
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (step >= TOTAL_STEPS) setStep(0);
    setPlaying(true);
  };

  const resetAnimation = () => {
    setPlaying(false);
    setStep(0);
  };

  const applyPreset = (next: number[][]) => {
    setPlaying(false);
    setMatrix(normalizeMatrix(next));
    setStep(TOTAL_STEPS);
  };

  const randomize = () => {
    let next = randomMatrix();
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const isZero = next.flat().every((value) => value === 0);
      const same = matrixMatches(next, matrix);
      if (!isZero && !same) break;
      next = randomMatrix();
    }
    setPlaying(false);
    setMatrix(next);
    setStep(TOTAL_STEPS);
  };

  const detSign = Math.abs(det) < 1e-9 ? 'zero' : det > 0 ? 'positive' : 'negative';
  const detColorClass =
    detSign === 'positive' ? 'lab-stat-value--teal' : detSign === 'negative' ? 'lab-stat-value--rust' : '';

  const detFormulaTex = String.raw`\det A = (${texNum(stepRoundedPos)}) + (${texNum(stepRoundedNeg)}) ${
    displayExact ? '=' : '\\approx'
  } ${texNum(stepRoundedTotal)}`;

  const miniTone = currentTerm?.sign === 1 ? 'pos' : 'neg';
  const currentContribution = currentTerm ? signedText(currentTerm.signed) : '0';

  const groups = [
    {
      key: 'pos' as const,
      title: '正项 · 3 项',
      subtitle: '列排列为偶排列（τ = 0 或 2），符号 +',
      sum: posSum,
      sumLabel: '正项之和',
      items: signedTerms.slice(0, 3),
      offset: 0,
    },
    {
      key: 'neg' as const,
      title: '负项 · 3 项',
      subtitle: '列排列为奇排列（τ = 1 或 3），符号 −',
      sum: negSum,
      sumLabel: '负项之和',
      items: signedTerms.slice(3, 6),
      offset: 3,
    },
  ];

  return (
    <LabFrame
      experiment="1.3"
      title="三阶行列式：六项展开的来龙去脉"
      subtitle="每一步加上一项：看六个乘积（3 正 3 负）怎样相加成 det A，以及每一项的符号是怎样由列排列的逆序数决定的。"
      observation={
        <>
          <p>
            按“下一步”逐项累加，注意每一步的符号与列排列的逆序数；也可以直接点某一项跳到它，看它用到矩阵里的哪三个元素（每行、每列各一个）。
          </p>
          <p>
            <strong>小任务：</strong>把第 1 行与第 2 行对调，比较交换前后的 det A；再想一想：4 阶行列式按定义有多少项？（4! = 24，而对角线法则只给出 8 项，远远不够。）
          </p>
        </>
      }
    >
      <div className="labsa-toolbar">
        <div className="labsa-toolgroup">
          <span className="labsa-control-label">示例矩阵</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`lab-btn labsa-preset${activePresetId === preset.id ? ' is-active' : ''}`}
              title={`${preset.hint}：[[${preset.matrix[0].join(', ')}], [${preset.matrix[1].join(', ')}], [${preset.matrix[2].join(', ')}]]`}
              aria-pressed={activePresetId === preset.id}
              onClick={() => applyPreset(preset.matrix)}
            >
              {preset.name}
            </button>
          ))}
          <button type="button" className="lab-btn" onClick={randomize}>
            <Dices size={14} aria-hidden="true" /> 随机矩阵
          </button>
        </div>
        <div className="labsa-toolgroup labs-a-toolgroup--actions">
          <button type="button" className="lab-btn" onClick={resetAll}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-grid-2 labs-a-det3-grid">
        <div className="labsa-col">
          <div className="lab-panel">
            <div className="lab-panel-title">矩阵 A（可编辑）· 九个元素</div>
            <div className="labsa-matrix-row">
              <span className="labsa-matrix-name">A =</span>
              <div className="labsa-matrix labs-a-matrix--3x3">
                <MatrixEditor
                  value={matrix}
                  onChange={handleMatrixChange}
                  ariaLabel="三阶矩阵 A"
                  colLabels={['列 1', '列 2', '列 3']}
                  rowLabels={['第 1 行', '第 2 行', '第 3 行']}
                />
              </div>
            </div>
            <p className="lab-hint labs-a-hint">
              元素可填整数、小数或分数（如 <code>1/2</code>），限制在 −{LIMIT} 到 {LIMIT}。改动任意元素，六项与 det A 立即重算。
            </p>
          </div>

          <div className="lab-note labs-a-six-note">
            <strong>六项公式：</strong>正项 a<sub>11</sub>a<sub>22</sub>a<sub>33</sub> + a<sub>12</sub>a<sub>23</sub>a<sub>31</sub> + a<sub>13</sub>a<sub>21</sub>a<sub>32</sub>；负项 −a<sub>13</sub>a<sub>22</sub>a<sub>31</sub> − a<sub>12</sub>a<sub>21</sub>a<sub>33</sub> − a<sub>11</sub>a<sub>23</sub>a<sub>32</sub>。每一项从每行、每列各取一个元素。
          </div>

          <div className="lab-stats labs-a-det3-stats">
            <div className="lab-stat">
              <span className="lab-stat-label">行列式 det A</span>
              <span className={`lab-stat-value ${detColorClass}`}>{plain(det)}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">当前累计（前 {step} 项）</span>
              <span className="lab-stat-value">{plain(cumulative)}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">正项之和</span>
              <span className="lab-stat-value lab-stat-value--teal">{plain(posSum)}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">负项之和</span>
              <span className="lab-stat-value lab-stat-value--rust">{plain(negSum)}</span>
            </div>
          </div>

          <div className="lab-readout labs-a-formula-box">
            <div className="labsa-formula-main">
              <M>{detFormulaTex}</M>
            </div>
            <div className="labsa-formula-sub">
              先算三个正项之和，再算三个负项之和（已带负号），两者相加就是 det A。
              {!displayExact ? ' 含分数时，数值四舍五入到 4 位小数，末位可能有 ±0.0001 的差异。' : ''}
            </div>
          </div>
        </div>

        <div className="labsa-col">
          <div className="lab-panel">
            <div className="lab-panel-title">逐步演算 · 一项一项加上去</div>

            <div className="labsa-step-bar">
              <div className="labsa-step-status">
                <span className="labsa-step-count" aria-live="polite">
                  {step === 0
                    ? '第 0 / 6 步 · 尚未累加'
                    : step >= TOTAL_STEPS
                      ? '第 6 / 6 步 · 六项全部累加'
                      : `第 ${step} / 6 步 · 当前累计 ${plain(cumulative)}`}
                </span>
                <span className="labsa-step-track" aria-hidden="true">
                  {Array.from({ length: TOTAL_STEPS }, (_, index) => (
                    <span
                      key={index}
                      className={`labsa-step-seg${index < 3 ? ' is-pos' : ' is-neg'}${
                        index < step ? ' is-done' : ''
                      }${index === (currentIndex ?? -1) ? ' is-current' : ''}`}
                    />
                  ))}
                </span>
              </div>
              <div className="labsa-step-actions">
                <button
                  type="button"
                  className="lab-btn lab-btn--sm"
                  onClick={() => goToStep(step - 1)}
                  disabled={step === 0}
                  aria-label="上一步：撤销最后累加的一项"
                >
                  <ChevronLeft size={14} aria-hidden="true" /> 上一步
                </button>
                <button
                  type="button"
                  className="lab-btn lab-btn--sm lab-btn--primary"
                  onClick={() => goToStep(step + 1)}
                  disabled={step >= TOTAL_STEPS}
                  aria-label="下一步：加上下一项"
                >
                  下一步 <ChevronRight size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lab-btn lab-btn--sm"
                  onClick={togglePlay}
                  aria-label={playing ? '暂停自动播放' : '自动播放六项累加'}
                >
                  {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                  {playing ? '暂停' : '播放'}
                </button>
                <button
                  type="button"
                  className="lab-btn lab-btn--sm lab-btn--ghost"
                  onClick={resetAnimation}
                  disabled={step === 0 && !playing}
                  aria-label="回到第 0 步，重新演算"
                >
                  <RotateCcw size={13} aria-hidden="true" /> 重置演算
                </button>
              </div>
            </div>

            <div className="labsa-step-body">
              <div
                className="labsa-mini"
                role="img"
                aria-label={
                  currentTerm
                    ? `当前项在矩阵中的位置：${currentTerm.indices
                        .map(([i, j]) => `第 ${i + 1} 行第 ${j + 1} 列`)
                        .join('、')}`
                    : '当前尚未选中任何一项，矩阵中的格子没有高亮'
                }
              >
                <span className="labsa-mini-corner" aria-hidden="true" />
                {[1, 2, 3].map((col) => (
                  <span key={`c${col}`} className="labsa-mini-colhead" aria-hidden="true">
                    列 {col}
                  </span>
                ))}
                {matrix.map((row, i) => (
                  <Fragment key={`r${i}`}>
                    <span className="labsa-mini-rowhead" aria-hidden="true">
                      行 {i + 1}
                    </span>
                    {row.map((value, j) => {
                      const inCurrent =
                        currentTerm?.indices.some(([r, c]) => r === i && c === j) ?? false;
                      return (
                        <span
                          key={`${i}-${j}`}
                          className={`labsa-mini-cell${inCurrent ? ` is-current is-${miniTone}` : ''}`}
                        >
                          {plain(value, 3)}
                        </span>
                      );
                    })}
                  </Fragment>
                ))}
              </div>

              <div
                className={`labsa-current-info${currentTerm ? ' is-active' : ''}${
                  currentTerm?.sign === -1 ? ' is-neg' : ''
                }`}
                aria-live="polite"
              >
                {currentTerm ? (
                  <>
                    <div className="labsa-current-head">
                      <span className="labsa-current-step">第 {step} 项</span>
                      <span className={`labsa-term-sign is-${currentTerm.sign === 1 ? 'plus' : 'minus'}`}>
                        {currentTerm.sign === 1 ? '+' : '−'}
                      </span>
                      <TermSymbol indices={currentTerm.indices} />
                    </div>
                    <p className="labsa-current-meta">
                      列指标排列 ({currentTerm.perm.join(', ')}) 的逆序数 τ = {currentTerm.tau}，所以符号是 (−1)<sup>{currentTerm.tau}</sup> ={' '}
                      {currentTerm.sign === 1 ? '+1' : '−1'}（{currentTerm.sign === 1 ? '正项' : '负项'}）。
                    </p>
                    <p className="labsa-current-calc">
                      本项乘积 = {currentTerm.indices.map(([i, j]) => factorText(matrix[i][j])).join('·')} ={' '}
                      {plain(currentTerm.value)}，带符号贡献 {currentContribution}；累计到这一项 ={' '}
                      <strong>{plain(cumulative)}</strong>。
                    </p>
                  </>
                ) : (
                  <p className="labsa-current-meta">
                    还没有开始累加，累计值为 0。点“下一步”或“播放”，也可以直接点下方任意一项，从那一项开始看。
                  </p>
                )}
              </div>
            </div>

            <p className="lab-hint labs-a-hint">
              小图里高亮的三个格子，就是当前项取到的元素：每行、每列各一个。点击下方任意一项，可以直接跳到那一项。
            </p>
          </div>
        </div>
      </div>

      <div className="labsa-terms-grid">
        {groups.map((group) => (
          <div key={group.key} className={`lab-panel labsa-term-group is-${group.key}`}>
            <div className="labsa-term-group-head">
              <div>
                <div className="labsa-term-group-title">
                  <span className={`labsa-sign-dot is-${group.key}`} aria-hidden="true" />
                  {group.title}
                </div>
                <div className="labsa-term-group-sub">{group.subtitle}</div>
              </div>
              <div className="labsa-term-group-sum">
                <span>{group.sumLabel}</span>
                <strong>{plain(group.sum)}</strong>
              </div>
            </div>
            <div className="labsa-term-list">
              {group.items.map((term, localIndex) => {
                const globalIndex = group.offset + localIndex;
                const isCurrent = currentIndex === globalIndex;
                const isFuture = globalIndex >= step;
                const isDone = globalIndex < step;
                return (
                  <button
                    key={term.perm.join('')}
                    type="button"
                    className={`labsa-term is-${term.sign === 1 ? 'plus' : 'minus'}${
                      isCurrent ? ' is-current' : ''
                    }${isFuture ? ' is-future' : ''}${isDone ? ' is-done' : ''}`}
                    onClick={() => goToStep(globalIndex + 1)}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`第 ${globalIndex + 1} 项，${term.sign === 1 ? '正项' : '负项'}：${term.indices
                      .map(([i, j]) => `a${i + 1}${j + 1}`)
                      .join(' 乘 ')}，列排列 ${term.perm.join('')}，逆序数 ${term.tau}，乘积 ${plain(
                      term.value,
                    )}，带符号贡献 ${signedText(term.signed)}。点击可累计到这一项。`}
                  >
                    <span className="labsa-term-idx">{globalIndex + 1}</span>
                    <span className={`labsa-term-sign is-${term.sign === 1 ? 'plus' : 'minus'}`}>
                      {term.sign === 1 ? '+' : '−'}
                    </span>
                    <span className="labsa-term-main">
                      <span className="labsa-term-symbol-row">
                        <TermSymbol indices={term.indices} />
                      </span>
                      <span className="labsa-term-meta">
                        列排列 ({term.perm.join(', ')}) · τ = {term.tau} · {term.sign === 1 ? '正项' : '负项'}
                      </span>
                    </span>
                    <span className="labsa-term-value">
                      {term.indices.map(([i, j], k) => (
                        <span key={`${i}-${j}`}>
                          {k > 0 ? (
                            <span className="labsa-term-mul" aria-hidden="true">
                              ·
                            </span>
                          ) : null}
                          {factorText(matrix[i][j])}
                        </span>
                      ))}
                      <span className="labsa-term-eq">=</span>
                      <strong>{plain(term.value)}</strong>
                    </span>
                    {isCurrent ? <span className="labsa-term-flag">当前</span> : null}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="lab-hint labs-a-hint">
        含分数或小数时，矩阵中的数按 4 位小数显示，乘积与行列式按实际值计算。注意：对角线法则只适用于 2 阶、3 阶；4 阶按定义有 4! = 24 项，不能只画 8 条对角线。
      </p>
    </LabFrame>
  );
}
