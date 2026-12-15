import type { ReactNode } from 'react';

export type Layer = 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

export const LAYER_META: Record<Layer, { short: string; label: string; hint: string }> = {
  L1: { short: 'L1', label: '概念识别', hint: '选择题 · 判断题 · 性质辨析' },
  L2: { short: 'L2', label: '基础计算', hint: '直接计算 · 公式应用 · 简单填空' },
  L3: { short: 'L3', label: '性质运用', hint: '行列式变换 · 拆分 · 提公因子' },
  L4: { short: 'L4', label: '综合计算', hint: '多知识点结合 · 高阶行列式 · 递推' },
  L5: { short: 'L5', label: '规律探索与证明', hint: '含参数 · n 阶 · 归纳 · 证明' },
};

export interface QuestionBase {
  id: string;
  layer?: Layer;
  /** A short free-form tag, e.g. "期中风格" or "高频". */
  tag?: string;
  prompt: ReactNode;
  explanation: ReactNode;
  pitfall?: ReactNode;
  /** Optional short note shown next to the correct answer. */
  answerNote?: ReactNode;
}

export interface SingleChoiceQuestion extends QuestionBase {
  type: 'single';
  options: ReactNode[];
  correct: number;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: 'multiple';
  options: ReactNode[];
  correct: number[];
}

export interface BooleanQuestion extends QuestionBase {
  type: 'boolean';
  answer: boolean;
  trueLabel?: string;
  falseLabel?: string;
}

export interface NumericQuestion extends QuestionBase {
  type: 'numeric';
  answer: number;
  tolerance?: number;
  placeholder?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  /** How to print the answer in feedback; defaults to the number. */
  answerText?: ReactNode;
}

export interface ExpressionQuestion extends QuestionBase {
  type: 'expression';
  /** Expected expression in n; equivalence is checked on sample points. */
  expected: string;
  placeholder?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  hint?: ReactNode;
  answerText?: ReactNode;
}

export interface MultiBlank {
  prefix?: ReactNode;
  suffix?: ReactNode;
  answer: number;
  placeholder?: string;
  answerText?: ReactNode;
}

export interface MultiNumericQuestion extends QuestionBase {
  type: 'multiNumeric';
  blanks: MultiBlank[];
  tolerance?: number;
}

export interface OrderQuestion extends QuestionBase {
  type: 'order';
  items: ReactNode[];
  /** Indices into items, listed in the correct order. */
  correctOrder: number[];
  /** Optional initial order (indices). Defaults to a deterministic shuffle. */
  startOrder?: number[];
  hint?: ReactNode;
}

export interface MatrixQuestion extends QuestionBase {
  type: 'matrix';
  rows: number;
  cols: number;
  answer: number[][];
  tolerance?: number;
  prefix?: ReactNode;
  suffix?: ReactNode;
  answerText?: ReactNode;
}

export type Question =
  | SingleChoiceQuestion
  | MultipleChoiceQuestion
  | BooleanQuestion
  | NumericQuestion
  | ExpressionQuestion
  | MultiNumericQuestion
  | OrderQuestion
  | MatrixQuestion;

/** A longer, paper-style problem whose solution is revealed after writing. */
export interface WrittenQuestion {
  id: string;
  label: string;
  title?: string;
  points?: number;
  prompt: ReactNode;
  answer: ReactNode;
  steps?: ReactNode;
  pitfall?: ReactNode;
  tag?: string;
}
