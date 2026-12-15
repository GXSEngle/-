import type { ReactNode } from 'react';

export type ExamDifficulty = '基础' | '提高' | '综合';

export interface ExamFieldBase {
  id: string;
  /** Points awarded for a fully correct answer (for multiNumeric: total across blanks). */
  points: number;
  label?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  hint?: ReactNode;
  placeholder?: string;
  /** How the expected answer is printed in revision feedback. */
  answerText?: ReactNode;
}

export interface ExamMatrixField extends ExamFieldBase {
  kind: 'matrix';
  rows: number;
  cols: number;
  answer: number[][];
  tolerance?: number;
}

export interface ExamNumericField extends ExamFieldBase {
  kind: 'numeric';
  answer: number;
  tolerance?: number;
}

export interface ExamExpressionField extends ExamFieldBase {
  kind: 'expression';
  /** Expected expression (variable n), checked by sample-point equivalence. */
  expected: string;
}

export interface ExamMultiNumericField extends ExamFieldBase {
  kind: 'multiNumeric';
  blanks: Array<{
    answer: number;
    prefix?: ReactNode;
    suffix?: ReactNode;
    placeholder?: string;
    answerText?: ReactNode;
  }>;
  tolerance?: number;
}

export type ExamField =
  | ExamMatrixField
  | ExamNumericField
  | ExamExpressionField
  | ExamMultiNumericField;

export interface ExamQuestionBase {
  id: string;
  /** Total points of the question (including any self-assessed part). */
  points: number;
  topic?: string;
  difficulty?: ExamDifficulty;
  prompt: ReactNode;
}

export interface ExamChoiceQuestion extends ExamQuestionBase {
  type: 'choice';
  options: ReactNode[];
  correct: number;
  explanation: ReactNode;
  pitfall?: ReactNode;
}

export interface ExamFillQuestion extends ExamQuestionBase {
  type: 'fill';
  fields: ExamField[];
  explanation: ReactNode;
  pitfall?: ReactNode;
}

export interface ExamCalcQuestion extends ExamQuestionBase {
  type: 'calc';
  fields: ExamField[];
  /** Short reference answer shown after submission. */
  answer: ReactNode;
  /** Full reference steps shown after submission. */
  steps: ReactNode;
  pitfall?: ReactNode;
}

export interface ExamComprehensiveQuestion extends ExamQuestionBase {
  type: 'comprehensive';
  fields: ExamField[];
  /** Points the student self-assesses after comparing with the rubric. */
  selfPoints: number;
  answer: ReactNode;
  steps: ReactNode;
  rubric: string[];
  pitfall?: ReactNode;
}

export type ExamQuestion =
  | ExamChoiceQuestion
  | ExamFillQuestion
  | ExamCalcQuestion
  | ExamComprehensiveQuestion;

export interface ExamPart {
  id: string;
  /** e.g. "一" */
  label: string;
  title: string;
  instructions?: ReactNode;
  questions: ExamQuestion[];
}

export interface TimedExamData {
  kicker?: string;
  title: string;
  subtitle?: ReactNode;
  durationMinutes: number;
  totalPoints: number;
  parts: ExamPart[];
}
