import { useMemo, useRef, useState } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { determinant, fmt } from '@/lib/math';
import { parseNumericAnswer } from '@/lib/grading';
import './labs-b.css';

type OpKind = 'swap' | 'scale' | 'add';
type PresetId = 'int' | 'zero' | 'random' | 'custom';
type ExamplePresetId = 'int' | 'zero';

interface Step {
  id: number;
  notation: string;
  before: number;
  after: number;
  relation: string;
  property: string;
  checkText: string;
  checkOk: boolean;
  matrixBefore: number[][];
  matrixAfter: number[][];
}

interface ParsedK {
  ok: boolean;
  value: number;
  message: string;
}

const SUB = ['₁', '₂', '₃'];

const PRESETS: Array<{ id: ExamplePresetId; label: string; matrix: number[][] }> = [
  { id: 'int', label: '整数示例', matrix: [[2, 1, 3], [1, 3, 2], [3, 2, 1]] },
  { id: 'zero', label: '含零示例', matrix: [[1, 2, 0], [0, 1, 3], [2, 0, 1]] },
];

const INITIAL_MATRIX: number[][] = PRESETS[0].matrix.map((row) => [...row]);
const SCALE_PRESETS = ['-1', '2', '1/2', '3'];
const ADD_PRESETS = ['-2', '-1', '1', '2'];

function clone(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row]);
}

function sameMatrix(a: number[][], b: number[][]): boolean {
  return a.length === b.length && a.every((row, i) => row.every((value, j) => Math.abs(value - b[i][j]) < 1e-9));
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

/** Best small-denominator fraction for display only; falls back to decimals. */
function smallFraction(x: number, maxDen = 12): { n: number; d: number } | null {
  if (!Number.isFinite(x)) return null;
  for (let d = 1; d <= maxDen; d += 1) {
    const n = Math.round(x * d);
    if (Math.abs(x - n / d) <= 1e-9 * Math.max(1, Math.abs(x))) return { n, d };
  }
  return null;
}

function factorLabel(x: number): string {
  const f = smallFraction(x);
  if (!f) return nice(x, 4);
  return f.d === 1 ? nice(f.n) : `${nice(f.n)}/${f.d}`;
}

function mulCoef(k: number): string {
  if (k === 1) return '1·';
  if (k === -1) return '−';
  const f = smallFraction(k);
  if (f && f.d !== 1) return `(${factorLabel(k)})`;
  return factorLabel(k);
}

function addTerm(k: number, source: string): string {
  if (k === 0) return `+ 0·r${source}`;
  const mag = Math.abs(k);
  const coef = mag === 1 ? '' : `${mulCoef(mag)}`;
  if (k < 0) return `− ${coef}r${source}`;
  return `+ ${coef}r${source}`;
}

function parseFactor(raw: string, { nonzero, label }: { nonzero: boolean; label: string }): ParsedK {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, value: 0, message: `请输入 ${label}。` };
  const parsed = parseNumericAnswer(trimmed);
  if (!parsed.ok || parsed.value === undefined) {
    return { ok: false, value: 0, message: `${label} 需要是数字，可输入整数、小数或分数（如 1/2）。` };
  }
  const value = parsed.value;
  if (!Number.isFinite(value)) {
    return { ok: false, value: 0, message: `${label} 必须是有限的数。` };
  }
  if (nonzero && Math.abs(value) < 1e-12) {
    return {
      ok: false,
      value,
      message: 'k 不能为 0：性质「某行乘 k」要求 k ≠ 0。若 k = 0，整行会变成 0，行列式也变成 0，这一步不可逆。',
    };
  }
  return { ok: true, value, message: '' };
}

function randomMatrix(): number[][] {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const candidate = Array.from({ length: 3 }, () =>
      Array.from({ length: 3 }, () => Math.floor(Math.random() * 7) - 3),
    );
    const det = determinant(candidate);
    if (det !== 0 && Math.abs(det) <= 60) return candidate;
  }
  return [[2, 1, 0], [1, 3, 1], [0, 1, 2]];
}

function relationCheck(kind: OpKind, before: number, after: number, factor: number): boolean {
  const expected = kind === 'add' ? before : before * factor;
  return Math.abs(after - expected) <= 1e-7 * Math.max(1, Math.abs(expected));
}

export function PropertyLab() {
  const [matrix, setMatrix] = useState<number[][]>(() => clone(INITIAL_MATRIX));
  const [log, setLog] = useState<Step[]>([]);
  const [preset, setPreset] = useState<PresetId>('int');
  const [manualEdit, setManualEdit] = useState(false);
  // MatrixEditor keeps an internal draft; remount it after external matrix changes
  // (operations / undo / preset / reset) so its inputs always mirror the model.
  const [matrixRev, setMatrixRev] = useState(0);

  const [op, setOp] = useState<OpKind>('swap');
  const [swapI, setSwapI] = useState(0);
  const [swapJ, setSwapJ] = useState(1);
  const [scaleRow, setScaleRow] = useState(0);
  const [scaleK, setScaleK] = useState('2');
  const [addTarget, setAddTarget] = useState(0);
  const [addSource, setAddSource] = useState(1);
  const [addK, setAddK] = useState('1');

  const nextId = useRef(1);
  const currentDet = useMemo(() => determinant(matrix), [matrix]);
  const scaleParsed = useMemo(() => parseFactor(scaleK, { nonzero: true, label: 'k' }), [scaleK]);
  const addParsed = useMemo(() => parseFactor(addK, { nonzero: false, label: 'k' }), [addK]);
  const swapBlocked = swapI === swapJ;
  const addBlocked = addTarget === addSource;

  const record = (
    nextMatrix: number[][],
    meta: {
      notation: string;
      relation: string;
      property: string;
      kind: OpKind;
      factor: number;
      check: (before: number, after: number) => string;
    },
  ) => {
    const before = determinant(matrix);
    const after = determinant(nextMatrix);
    const step: Step = {
      id: nextId.current,
      notation: meta.notation,
      before,
      after,
      relation: meta.relation,
      property: meta.property,
      checkText: meta.check(before, after),
      checkOk: relationCheck(meta.kind, before, after, meta.factor),
      matrixBefore: clone(matrix),
      matrixAfter: clone(nextMatrix),
    };
    nextId.current += 1;
    setMatrix(nextMatrix);
    setMatrixRev((value) => value + 1);
    setLog((previous) => [...previous, step]);
    setPreset('custom');
    setManualEdit(false);
  };

  const doSwap = () => {
    if (swapBlocked) return;
    const next = clone(matrix);
    [next[swapI], next[swapJ]] = [next[swapJ], next[swapI]];
    record(next, {
      kind: 'swap',
      factor: -1,
      notation: `r${SUB[swapI]} ↔ r${SUB[swapJ]}`,
      relation: 'D′ = −D（×(−1)）',
      property: '性质：交换两行，行列式变号',
      check: (before, after) => `${nice(after)} = −(${nice(before)})`,
    });
  };

  const doScale = () => {
    if (!scaleParsed.ok) return;
    const k = scaleParsed.value;
    const next = clone(matrix);
    next[scaleRow] = next[scaleRow].map((value) => value * k);
    record(next, {
      kind: 'scale',
      factor: k,
      notation: `r${SUB[scaleRow]} ← ${mulCoef(k)}r${SUB[scaleRow]}`,
      relation:
        k === 1
          ? 'D′ = D（×1，不变）'
          : k === -1
            ? 'D′ = −D（×(−1)）'
            : `D′ = ${factorLabel(k)}·D`,
      property: '性质：某行乘 k（k ≠ 0），行列式乘 k',
      check: (before, after) => `${nice(after)} = ${factorLabel(k)} × (${nice(before)})`,
    });
  };

  const doAdd = () => {
    if (addBlocked || !addParsed.ok) return;
    const k = addParsed.value;
    const next = clone(matrix);
    next[addTarget] = next[addTarget].map(
      (value, col) => value + k * next[addSource][col],
    );
    record(next, {
      kind: 'add',
      factor: 1,
      notation: `r${SUB[addTarget]} ← r${SUB[addTarget]} ${addTerm(k, SUB[addSource])}`,
      relation: 'D′ = D（倍加不变）',
      property: '性质：某行加上另一行的 k 倍，行列式不变',
      check: (before, after) => `${nice(after)} = ${nice(before)}`,
    });
  };

  const undo = () => {
    if (log.length === 0) return;
    const last = log[log.length - 1];
    const remaining = log.slice(0, -1);
    setMatrix(clone(last.matrixBefore));
    setMatrixRev((value) => value + 1);
    setLog(remaining);
    setManualEdit(false);
    if (remaining.length === 0) {
      const matched = PRESETS.find((item) => sameMatrix(item.matrix, last.matrixBefore));
      setPreset(matched ? matched.id : 'custom');
    } else {
      setPreset('custom');
    }
  };

  const applyPreset = (id: ExamplePresetId | 'random') => {
    if (id === 'random') {
      setMatrix(randomMatrix());
      setPreset('random');
    } else {
      const found = PRESETS.find((item) => item.id === id);
      if (!found) return;
      setMatrix(clone(found.matrix));
      setPreset(id);
    }
    setMatrixRev((value) => value + 1);
    setLog([]);
    setManualEdit(false);
  };

  const resetAll = () => {
    setMatrix(clone(INITIAL_MATRIX));
    setMatrixRev((value) => value + 1);
    setLog([]);
    setPreset('int');
    setManualEdit(false);
    setOp('swap');
    setSwapI(0);
    setSwapJ(1);
    setScaleRow(0);
    setScaleK('2');
    setAddTarget(0);
    setAddSource(1);
    setAddK('1');
  };

  const handleMatrixEdit = (next: number[][]) => {
    setMatrix(next);
    setLog([]);
    setPreset('custom');
    setManualEdit(true);
  };

  const lastStep = log.length > 0 ? log[log.length - 1] : null;
  const recentSteps = [...log].reverse().slice(0, 8);
  const detIsZero = Math.abs(currentDet) < 1e-9;

  return (
    <LabFrame
      experiment="1.4"
      title="行列式性质操作台：一次行变换，值怎么变？"
      subtitle="交换两行、某行乘非零常数、某行加上另一行的 k 倍——每做一步，观察行列式的值、变化倍数与所用性质。所有数值都由当前矩阵实时计算。"
      observation={
        <>
          <p>
            连续交换同一对行两次，行列式是否回到原值？把某行乘 2、再做一次倍加，观察「× k」与「不变」两种关系怎样区分。
          </p>
          <p>
            小任务：只用交换、非零倍乘、倍加这三种操作，能否把当前这个非零的行列式变成 0？试几种组合，再想想为什么。
          </p>
        </>
      }
    >
      <div className="pb-toolbar lab-toolbar">
        <span className="lb-toolbar-label">示例</span>
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="lab-btn lab-btn--sm"
            aria-pressed={preset === item.id}
            onClick={() => applyPreset(item.id)}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          className="lab-btn lab-btn--sm"
          aria-pressed={preset === 'random'}
          onClick={() => applyPreset('random')}
        >
          随机一组
        </button>
        <span className="lb-spacer" aria-hidden="true" />
        <button type="button" className="lab-btn lab-btn--sm" onClick={undo} disabled={log.length === 0}>
          撤销上一步
        </button>
        <button type="button" className="lab-btn lab-btn--sm" onClick={resetAll}>
          重置
        </button>
      </div>

      <div className="pb-top">
        <div className="pb-matrix-col">
          <div className="lb-block-head">
            <span>当前矩阵 A</span>
            <span className="lab-hint lb-inline-hint">可直接改元素；改动后操作记录清零</span>
          </div>
          <MatrixEditor
            key={matrixRev}
            value={matrix}
            onChange={handleMatrixEdit}
            ariaLabel="3×3 矩阵 A"
          />
          <p className="lab-hint pb-matrix-note">
            r<sub>1</sub>、r<sub>2</sub>、r<sub>3</sub> 分别表示第 1、2、3 行。当前矩阵的行列式{' '}
            <span className="lb-mono">{detIsZero ? '为 0' : '不为 0'}</span>。
          </p>
        </div>

        <div className="pb-control-col">
          <div className="lb-block-head">
            <span>选一种行变换</span>
          </div>
          <div className="segmented pb-tabs" role="group" aria-label="行变换类型">
            {(
              [
                ['swap', '交换两行'],
                ['scale', '某行乘 k'],
                ['add', '某行加另一行的 k 倍'],
              ] as Array<[OpKind, string]>
            ).map(([kind, label]) => (
              <button
                key={kind}
                type="button"
                className={op === kind ? 'is-active' : ''}
                aria-pressed={op === kind}
                onClick={() => setOp(kind)}
              >
                {label}
              </button>
            ))}
          </div>

          {op === 'swap' ? (
            <div className="pb-op-panel" role="group" aria-label="交换两行">
              <div className="pb-op-row">
                <label className="pb-field">
                  交换第
                  <select
                    className="lab-select"
                    value={swapI}
                    onChange={(event) => setSwapI(Number(event.target.value))}
                    aria-label="交换的第一行"
                  >
                    {SUB.map((sub, index) => (
                      <option key={sub} value={index}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                  行
                </label>
                <span className="pb-op-word">与第</span>
                <label className="pb-field">
                  <select
                    className="lab-select"
                    value={swapJ}
                    onChange={(event) => setSwapJ(Number(event.target.value))}
                    aria-label="交换的第二行"
                  >
                    {SUB.map((sub, index) => (
                      <option key={sub} value={index}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                  行
                </label>
                <button
                  type="button"
                  className="lab-btn lab-btn--primary"
                  onClick={doSwap}
                  disabled={swapBlocked}
                >
                  交换
                </button>
              </div>
              {swapBlocked ? (
                <p className="lab-error lb-inline-error">请选择两个不同的行，交换才有意义。</p>
              ) : (
                <p className="lab-hint">
                  记作 r{SUB[swapI]} ↔ r{SUB[swapJ]}。交换一次，两行位置互换，行列式变号。
                </p>
              )}
            </div>
          ) : null}

          {op === 'scale' ? (
            <div className="pb-op-panel" role="group" aria-label="某行乘 k">
              <div className="pb-op-row">
                <label className="pb-field">
                  第
                  <select
                    className="lab-select"
                    value={scaleRow}
                    onChange={(event) => setScaleRow(Number(event.target.value))}
                    aria-label="要乘 k 的行"
                  >
                    {SUB.map((sub, index) => (
                      <option key={sub} value={index}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                  行 × k，k =
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  spellCheck={false}
                  className="lab-input lab-input--num"
                  value={scaleK}
                  onChange={(event) => setScaleK(event.target.value)}
                  aria-label="乘数 k，不能为 0"
                  aria-invalid={!scaleParsed.ok}
                />
                <button
                  type="button"
                  className="lab-btn lab-btn--primary"
                  onClick={doScale}
                  disabled={!scaleParsed.ok}
                >
                  乘以 k
                </button>
              </div>
              <div className="pb-kpresets lab-toolbar" role="group" aria-label="k 的常用取值">
                <span className="lab-hint">常用 k：</span>
                {SCALE_PRESETS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="lab-btn lab-btn--sm"
                    aria-pressed={scaleK === value}
                    onClick={() => setScaleK(value)}
                  >
                    {value.replace('-', '−')}
                  </button>
                ))}
              </div>
              {!scaleParsed.ok ? (
                <p className="lab-error lb-inline-error" role="alert">
                  {scaleParsed.message}
                </p>
              ) : (
                <p className="lab-hint">
                  性质要求 k ≠ 0：这样第 i 行才没有被整行乘 0，操作也可以撤销。k = 1 时矩阵不变，行列式当然也不变。
                </p>
              )}
            </div>
          ) : null}

          {op === 'add' ? (
            <div className="pb-op-panel" role="group" aria-label="某行加另一行的 k 倍">
              <div className="pb-op-row">
                <label className="pb-field">
                  目标行
                  <select
                    className="lab-select"
                    value={addTarget}
                    onChange={(event) => setAddTarget(Number(event.target.value))}
                    aria-label="目标行"
                  >
                    {SUB.map((sub, index) => (
                      <option key={sub} value={index}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="pb-field">
                  + k =
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    spellCheck={false}
                    className="lab-input lab-input--num"
                    value={addK}
                    onChange={(event) => setAddK(event.target.value)}
                    aria-label="被加行的倍数 k"
                    aria-invalid={!addParsed.ok}
                  />
                </label>
                <label className="pb-field">
                  × 第
                  <select
                    className="lab-select"
                    value={addSource}
                    onChange={(event) => setAddSource(Number(event.target.value))}
                    aria-label="被加行"
                  >
                    {SUB.map((sub, index) => (
                      <option key={sub} value={index}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                  行
                </label>
                <button
                  type="button"
                  className="lab-btn lab-btn--primary"
                  onClick={doAdd}
                  disabled={addBlocked || !addParsed.ok}
                >
                  执行倍加
                </button>
              </div>
              <div className="pb-kpresets lab-toolbar" role="group" aria-label="k 的常用取值">
                <span className="lab-hint">常用 k：</span>
                {ADD_PRESETS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="lab-btn lab-btn--sm"
                    aria-pressed={addK === value}
                    onClick={() => setAddK(value)}
                  >
                    {value.replace('-', '−')}
                  </button>
                ))}
              </div>
              {addBlocked ? (
                <p className="lab-error lb-inline-error" role="alert">
                  目标行与被加行不能相同：r<sub>i</sub> + k r<sub>i</sub> 只是把第 i 行整体乘 (1 + k)，没有化简意义。
                </p>
              ) : !addParsed.ok ? (
                <p className="lab-error lb-inline-error" role="alert">
                  {addParsed.message}
                </p>
              ) : (
                <p className="lab-hint">
                  记作 r{SUB[addTarget]} ← r{SUB[addTarget]} + k·r{SUB[addSource]}：只改变目标行，行列式的值不变。k = 0
                  时相当于没有操作。
                </p>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className={`lab-readout pb-readout${detIsZero ? ' pb-readout--zero' : ''}`} aria-live="polite">
        <div className="pb-current">
          <span className="lab-readout-label">当前行列式 |A|</span>
          <span className={`lab-readout-value${detIsZero ? ' lab-readout-value--rust' : ''}`}>
            {nice(currentDet)}
          </span>
        </div>
        {lastStep ? (
          <div className="pb-change">
            <div className="pb-change-line">
              <span className="pb-op-tag">{lastStep.notation}</span>
              <span className="pb-change-dets">
                操作前 <b>{nice(lastStep.before)}</b>
                <span className="lb-arrow" aria-hidden="true">
                  →
                </span>
                操作后 <b>{nice(lastStep.after)}</b>
              </span>
              <span className="pb-relation">{lastStep.relation}</span>
            </div>
            <div className="pb-property">
              <span>{lastStep.property}</span>
              <span className="pb-check">
                核对：{lastStep.checkText} <span aria-hidden="true">{lastStep.checkOk ? '✓' : '✗'}</span>
                <span className="sr-only">{lastStep.checkOk ? '，与性质一致' : '，与性质不一致'}</span>
              </span>
            </div>
          </div>
        ) : (
          <p className="lab-hint pb-readout-hint">
            {manualEdit
              ? '矩阵已手动修改，操作记录已清空。选择一种行变换并应用，观察操作前后的行列式。'
              : '选择一种行变换并应用，这里会显示操作前后的行列式、变化关系与所用性质。'}
          </p>
        )}
      </div>

      <div className="pb-log">
        <div className="pb-log-head">
          <span className="lb-block-head">操作记录</span>
          <span className="lab-hint">
            {log.length === 0
              ? '暂无记录'
              : `共 ${log.length} 步${log.length > 8 ? '，显示最近 8 步' : ''}（最新在上）`}
          </span>
        </div>
        {log.length === 0 ? (
          <p className="lab-hint pb-log-empty">
            还没有操作。每一步都会记录：操作记号、操作前后的行列式、变化关系、所用性质，以及数值核对。
          </p>
        ) : (
          <ol className="pb-log-list">
            {recentSteps.map((step, index) => (
              <li key={step.id} className="pb-log-item">
                <div className="pb-log-line">
                  <span className="pb-log-step">第 {log.length - index} 步</span>
                  <span className="pb-op-tag">{step.notation}</span>
                  <span className="pb-log-dets">
                    {nice(step.before)}
                    <span className="lb-arrow" aria-hidden="true">
                      →
                    </span>
                    {nice(step.after)}
                  </span>
                  <span className="pb-relation">{step.relation}</span>
                </div>
                <div className="pb-log-sub">
                  <span>{step.property}</span>
                  <span className="pb-check">
                    核对：{step.checkText} <span aria-hidden="true">{step.checkOk ? '✓' : '✗'}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>

      <p className="lab-hint pb-footnote">
        三种操作都不会把一个非零行列式变成 0：交换只改变符号，乘非零常数只改变倍数，倍加完全不改变值。这也说明：如果矩阵的行列式非零，它的各行不可能通过这三种操作变得成比例。
      </p>
    </LabFrame>
  );
}
