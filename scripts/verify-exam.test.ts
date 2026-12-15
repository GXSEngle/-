/**
 * Verification suite for the chapter-1 practice layers and mock exam.
 * It imports the real content data and cross-checks:
 *  - structure / counts / points / labels / question types
 *  - auto-graded answer fields against the shared math helpers
 *  - expression answers against the real expression grader
 *
 * Run: npx vitest run scripts/verify-exam.test.ts
 */
import { describe, expect, it } from 'vitest';
import { PRACTICE_LAYERS } from '@/content/ch1/practice-data';
import { EXAM_CHOICE, EXAM_FILL, EXAM_WRITTEN } from '@/content/ch1/exam-data';
import { gradeExpression, numbersMatch, parseNumericAnswer } from '@/lib/grading';
import {
  cofactor,
  cofactorCombination,
  cramerSolve,
  determinant,
  inversionCount,
  replaceRow,
  tridiagonalSequence,
  type Matrix,
} from '@/lib/math';
import type { Question } from '@/components/quiz/types';

const ALL_QUESTIONS: Question[] = [
  ...PRACTICE_LAYERS.flatMap((layer) => layer.questions),
  ...EXAM_CHOICE,
  ...EXAM_FILL,
];

function findQuestion(id: string): Question {
  const found = ALL_QUESTIONS.find((question) => question.id === id);
  if (!found) throw new Error(`question not found: ${id}`);
  return found;
}

function numericAnswer(id: string): number {
  const question = findQuestion(id);
  if (question.type !== 'numeric') throw new Error(`${id} is not numeric`);
  return question.answer;
}

function multiAnswers(id: string): number[] {
  const question = findQuestion(id);
  if (question.type !== 'multiNumeric') throw new Error(`${id} is not multiNumeric`);
  return question.blanks.map((blank) => blank.answer);
}

function expressionOf(id: string): string {
  const question = findQuestion(id);
  if (question.type !== 'expression') throw new Error(`${id} is not expression`);
  return question.expected;
}

function detCyclic(n: number, a: number, b: number, c: number): Matrix {
  const m: Matrix = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i += 1) {
    m[i][i] = a;
    if (i + 1 < n) m[i][i + 1] = b;
  }
  m[n - 1][0] = c;
  return m;
}

function detAntiDiagonal(values: number[]): Matrix {
  const n = values.length;
  const m: Matrix = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  values.forEach((value, i) => {
    m[i][n - 1 - i] = value;
  });
  return m;
}

function t1(n: number): Matrix {
  return tridiagonalSequence(n, 1, 1, 1).length === n + 1
    ? Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (Math.abs(i - j) <= 1 ? 1 : 0)),
      )
    : [];
}

describe('chapter 1 practice — structure', () => {
  it('has five layers L1–L5 with 4/4/4/4/3 questions (19 total, 3 written)', () => {
    expect(PRACTICE_LAYERS.map((layer) => layer.code)).toEqual(['L1', 'L2', 'L3', 'L4', 'L5']);
    const counts = PRACTICE_LAYERS.map(
      (layer) => layer.questions.length + layer.written.length,
    );
    expect(counts).toEqual([4, 4, 4, 4, 3]);
    expect(counts.reduce((sum, value) => sum + value, 0)).toBe(19);
    const writtenTotal = PRACTICE_LAYERS.reduce((sum, layer) => sum + layer.written.length, 0);
    expect(writtenTotal).toBe(3);
    expect(PRACTICE_LAYERS.find((layer) => layer.code === 'L4')?.written.length).toBe(1);
    expect(PRACTICE_LAYERS.find((layer) => layer.code === 'L5')?.written.length).toBe(2);
  });

  it('covers at least 6 of 8 question types and the required special types', () => {
    const types = new Set(ALL_QUESTIONS.map((question) => question.type));
    expect(types.size).toBeGreaterThanOrEqual(6);
    for (const required of ['single', 'multiple', 'boolean', 'numeric', 'expression', 'multiNumeric', 'order', 'matrix']) {
      expect(types.has(required as Question['type'])).toBe(true);
    }
    const practiceTypes = ALL_QUESTIONS.filter((q) => q.id.startsWith('practice-')).map((q) => q.type);
    expect(practiceTypes.filter((type) => type === 'expression').length).toBeGreaterThanOrEqual(2);
    expect(practiceTypes.filter((type) => type === 'matrix').length).toBeGreaterThanOrEqual(1);
    expect(practiceTypes.filter((type) => type === 'order').length).toBeGreaterThanOrEqual(1);
    expect(practiceTypes.filter((type) => type === 'multiple').length).toBeGreaterThanOrEqual(1);
  });

  it('gives every question a unique id, layer, prompt, explanation and pitfall', () => {
    const ids = ALL_QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of ALL_QUESTIONS) {
      expect(question.prompt).toBeTruthy();
      expect(question.explanation).toBeTruthy();
      expect(question.pitfall).toBeTruthy();
    }
    for (const layer of PRACTICE_LAYERS) {
      for (const question of layer.questions) {
        expect(question.layer).toBe(layer.code);
      }
    }
    const writtenIds = [
      ...PRACTICE_LAYERS.flatMap((layer) => layer.written.map((item) => item.id)),
      ...EXAM_WRITTEN.map((item) => item.id),
    ];
    expect(new Set(writtenIds).size).toBe(writtenIds.length);
    for (const layer of PRACTICE_LAYERS) {
      for (const item of layer.written) {
        expect(item.prompt).toBeTruthy();
        expect(item.answer).toBeTruthy();
        expect(item.steps).toBeTruthy();
        expect(item.pitfall).toBeTruthy();
        expect(item.points).toBeGreaterThan(0);
      }
    }
  });

  it('order question has a valid, non-trivial start order', () => {
    const order = findQuestion('practice-l3-1');
    if (order.type !== 'order') throw new Error('expected order question');
    const sorted = [...order.correctOrder].sort((a, b) => a - b);
    expect(sorted).toEqual(order.items.map((_, index) => index));
    expect(order.items.length).toBe(4);
    if (order.startOrder) {
      expect([...order.startOrder].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
      expect(order.startOrder).not.toEqual(order.correctOrder);
    }
  });
});

describe('chapter 1 mock exam — structure and marks', () => {
  it('has 6 choice + 5 fill + 7 written, with 24 + 20 + 56 = 100 marks', () => {
    expect(EXAM_CHOICE).toHaveLength(6);
    expect(EXAM_FILL).toHaveLength(5);
    expect(EXAM_WRITTEN).toHaveLength(7);
    expect(EXAM_WRITTEN.map((item) => item.points)).toEqual([6, 6, 8, 8, 8, 10, 10]);
    expect(EXAM_WRITTEN.reduce((sum, item) => sum + (item.points ?? 0), 0)).toBe(56);
    expect(6 * 4 + 5 * 4 + 56).toBe(100);
    expect(EXAM_WRITTEN.map((item) => item.label)).toEqual(['1.', '2.', '3.', '4.', '5.', '6.', '7.']);
    for (const item of EXAM_WRITTEN) {
      expect(item.title).toBeTruthy();
      expect(item.answer).toBeTruthy();
      expect(item.steps).toBeTruthy();
      expect(item.pitfall).toBeTruthy();
    }
  });

  it('exam auto-graded questions carry the 4-mark tag and no L-layer chip', () => {
    for (const question of [...EXAM_CHOICE, ...EXAM_FILL]) {
      expect(question.tag).toContain('4 分');
      expect(question.layer).toBeUndefined();
    }
    for (const question of EXAM_CHOICE) {
      expect(question.type).toBe('single');
      if (question.type === 'single') {
        expect(question.options).toHaveLength(4);
        expect(question.correct).toBeGreaterThanOrEqual(0);
        expect(question.correct).toBeLessThan(4);
      }
    }
    expect(EXAM_FILL.map((question) => question.type)).toEqual([
      'expression',
      'numeric',
      'multiNumeric',
      'numeric',
      'numeric',
    ]);
  });

  it('choice answer letters match the designed correct values', () => {
    // A, B, C, D correspond to indices 0–3.
    // C1 B (tau=9, odd); C2 A (-6); C3 B (3); C4 D (56); C5 B (-1); C6 C (1).
    expect(EXAM_CHOICE.map((question) => (question.type === 'single' ? question.correct : -1))).toEqual([
      1, 0, 1, 3, 1, 2,
    ]);
  });
});

describe('exam choice — math cross-checks with shared helpers', () => {
  it('C1: permutation 5 2 6 1 4 3 has tau=9 (odd)', () => {
    expect(inversionCount([5, 2, 6, 1, 4, 3])).toBe(9);
  });

  it('C2: D=2 → swap cols 1,2; col3 ×3; col2 += 2·col4 gives -6', () => {
    // Concrete model: start from det = 2, apply exactly the three operations.
    const a: Matrix = [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 2],
    ];
    expect(determinant(a)).toBe(2);
    // swap col 1 and 2
    let b = a.map((row) => [row[1], row[0], row[2], row[3]]);
    // col 3 × 3
    b = b.map((row) => [row[0], row[1], 3 * row[2], row[3]]);
    // col 2 += 2 · col 4
    b = b.map((row) => [row[0], row[1] + 2 * row[3], row[2], row[3]]);
    expect(determinant(b)).toBeCloseTo(2 * -1 * 3 * 1, 9);
    expect(determinant(b)).toBe(-6);
    // independent reading of the multipliers
    expect(2 * -1 * 3).toBe(-6);
  });

  it('C3: det(a1+a2, a2+a3, a3) = det(a1,a2,a3) = 3 (random vectors)', () => {
    const samples: Array<[number[], number[], number[]]> = [
      [[1, 0, 0], [0, 1, 0], [0, 0, 3]],
      [[2, 1, 0], [1, 2, 0], [0, 1, 3]],
      [[1, 2, 1], [0, 1, 3], [2, 0, 1]],
    ];
    for (const [a1, a2, a3] of samples) {
      const d = determinant([a1, a2, a3]);
      if (d === 0) continue;
      const scale = 3 / d;
      const s3 = a3.map((value) => value * scale);
      expect(determinant([a1, a2, s3])).toBeCloseTo(3, 9);
      expect(
        determinant([
          a1.map((v, i) => v + a2[i]),
          a2.map((v, i) => v + s3[i]),
          s3,
        ]),
      ).toBeCloseTo(3, 9);
    }
  });

  it('C4: anti-triangular 4x4 determinant is 56', () => {
    const m = [
      [0, 0, 0, 1],
      [0, 0, 2, 3],
      [0, 4, 5, 6],
      [7, 8, 9, 10],
    ];
    expect(determinant(m)).toBe(56);
    expect(determinant(m)).toBe(1 * 2 * 4 * 7);
  });

  it('C5: A21+A22+A23=-1 and D=-3', () => {
    const m = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 10],
    ];
    expect(determinant(m)).toBe(-3);
    expect(cofactorCombination(m, 1, [1, 1, 1])).toBe(-1);
    expect(determinant(replaceRow(m, 1, [1, 1, 1]))).toBe(-1);
    expect([0, 1, 2].map((j) => cofactor(m, 1, j))).toEqual([4, -11, 6]);
  });

  it('C6: D(lambda)=(lambda-1)^2; only lambda=1 is singular', () => {
    for (let lambda = -3; lambda <= 5; lambda += 1) {
      const m = [
        [lambda, 1, 1],
        [1, 1, 1],
        [1, 1, lambda],
      ];
      expect(determinant(m)).toBeCloseTo((lambda - 1) ** 2, 9);
    }
    expect(determinant([[1, 1, 1], [1, 1, 1], [1, 1, 1]])).toBe(0);
    expect(determinant([[-2, 1, 1], [1, 1, 1], [1, 1, -2]])).toBe(9);
  });
});

describe('exam fill-in — math cross-checks', () => {
  it('F1: 2n,2n-1,...,2,1 has tau=n(2n-1)', () => {
    expect(expressionOf('exam-fill-1').replace(/\s+/g, '')).toBe('n(2n-1)');
    for (let n = 1; n <= 9; n += 1) {
      const perm = Array.from({ length: 2 * n }, (_, k) => 2 * n - k);
      expect(inversionCount(perm)).toBe(n * (2 * n - 1));
    }
  });

  it('F2: determinant is -1', () => {
    const m = [
      [0, 1, 2, 3],
      [0, 0, 1, 2],
      [0, 0, 0, 1],
      [1, 2, 3, 4],
    ];
    expect(numericAnswer('exam-fill-2')).toBe(-1);
    expect(determinant(m)).toBe(-1);
  });

  it('F3: A11+A12+A13=2 and M11+M12+M13=6', () => {
    const m = [
      [3, 2, 1],
      [2, 1, 0],
      [3, 3, 1],
    ];
    expect(determinant(m)).toBe(2);
    // A-sum = replace row 1 by (1,1,1)
    expect(determinant(replaceRow(m, 0, [1, 1, 1]))).toBe(2);
    expect(cofactorCombination(m, 0, [1, 1, 1])).toBe(2);
    // M_1j = (-1)^(1+j) A_1j → replace row 1 by (1,-1,1)
    expect(determinant(replaceRow(m, 0, [1, -1, 1]))).toBe(6);
    const minorSum = [0, 1, 2].reduce(
      (sum, j) => sum + (-1) ** (0 + j) * cofactor(m, 0, j),
      0,
    );
    expect(minorSum).toBe(6);
    expect(multiAnswers('exam-fill-3')).toEqual([2, 6]);
  });

  it('F4: unique solution iff a != 7', () => {
    expect(numericAnswer('exam-fill-4')).toBe(7);
    for (let a = -5; a <= 12; a += 1) {
      const m = [
        [1, 1, 1],
        [1, 2, 3],
        [1, 4, a],
      ];
      expect(determinant(m)).toBe(a - 7);
    }
  });

  it('F5: 5th-order anti-diagonal 2,3,4,5,6 gives 720', () => {
    expect(numericAnswer('exam-fill-5')).toBe(720);
    expect(determinant(detAntiDiagonal([2, 3, 4, 5, 6]))).toBe(720);
  });
});

describe('exam applications — math cross-checks', () => {
  it('Q1: cyclic bidiagonal D_n=a^n+(-1)^(n-1)b^(n-1)c', () => {
    for (let n = 2; n <= 8; n += 1) {
      for (const [a, b, c] of [[2, 3, 5], [1, 2, 3], [-1, 2, 3], [0, 2, 3], [2, -3, 1]]) {
        expect(determinant(detCyclic(n, a, b, c))).toBeCloseTo(
          a ** n + (-1) ** (n - 1) * b ** (n - 1) * c,
          9,
        );
      }
    }
    expect(determinant(detCyclic(2, 1, 2, 3))).toBe(1 - 2 * 3);
    expect(determinant(detCyclic(3, 1, 2, 3))).toBe(1 + 2 ** 2 * 3);
    expect(determinant(detCyclic(5, 1, 2, 3))).toBe(49);
  });

  it('Q2: diag 5, super 2, sub 3 gives D_n=3^(n+1)-2^(n+1)', () => {
    const seq = tridiagonalSequence(8, 5, 2, 3);
    expect(seq.slice(0, 5)).toEqual([1, 5, 19, 65, 211]);
    for (let n = 1; n <= 8; n += 1) {
      expect(seq[n]).toBeCloseTo(3 ** (n + 1) - 2 ** (n + 1), 8);
    }
    for (let n = 3; n <= 8; n += 1) {
      expect(seq[n]).toBeCloseTo(5 * seq[n - 1] - 6 * seq[n - 2], 8);
    }
    // identities used in the written solution
    for (let n = 2; n <= 8; n += 1) {
      expect(seq[n] - 3 * seq[n - 1]).toBeCloseTo(2 ** n, 8);
      expect(seq[n] - 2 * seq[n - 1]).toBeCloseTo(3 ** n, 8);
    }
  });

  it('Q3: cofactor combinations are 0 and -5; D=1', () => {
    const m = [
      [2, 1, 3, 1],
      [1, 2, 1, 0],
      [1, 0, 2, 1],
      [0, 1, 1, 2],
    ];
    expect(determinant(m)).toBe(1);
    expect(cofactorCombination(m, 3, [1, 2, 1, 0])).toBe(0);
    expect(determinant(replaceRow(m, 3, [1, 2, 1, 0]))).toBe(0);
    expect(cofactorCombination(m, 2, [1, 1, 1, 1])).toBe(-5);
    expect(determinant(replaceRow(m, 2, [1, 1, 1, 1]))).toBe(-5);
    // displayed reduction: r1-2r3, r2-r3, then expand column 1
    const b = replaceRow(m, 2, [1, 1, 1, 1]);
    const r1 = b[0].map((v, j) => v - 2 * b[2][j]);
    const r2 = b[1].map((v, j) => v - b[2][j]);
    expect([r1, r2, b[2], b[3]]).toEqual([
      [0, -1, 1, -1],
      [0, 1, 0, -1],
      [1, 1, 1, 1],
      [0, 1, 1, 2],
    ]);
    const minor3 = [
      [r1[1], r1[2], r1[3]],
      [r2[1], r2[2], r2[3]],
      [b[3][1], b[3][2], b[3][3]],
    ];
    expect(minor3).toEqual([
      [-1, 1, -1],
      [1, 0, -1],
      [1, 1, 2],
    ]);
    expect(determinant(minor3)).toBe(-5);
  });

  it('Q4: row-sum 4x4 determinant is 80', () => {
    const m = [
      [1, 2, 3, 4],
      [2, 1, 4, 3],
      [3, 4, 2, 1],
      [4, 3, 1, 2],
    ];
    expect(m.map((row) => row.reduce((sum, value) => sum + value, 0))).toEqual([10, 10, 10, 10]);
    expect(determinant(m)).toBe(80);
  });

  it('Q5: Cramer at a=2 → (3,1,0); a=1 → infinite solutions (t,1,3-t)', () => {
    const A = [
      [1, 2, 1],
      [2, 3, 2],
      [1, 1, 2],
    ];
    const b = [5, 9, 4];
    const result = cramerSolve(A, b);
    expect(result.status).toBe('unique');
    expect(result.D).toBe(-1);
    expect(result.determinants).toEqual([-3, -1, 0]);
    expect(result.solution).toEqual([3, 1, 0]);
    for (let a = -4; a <= 8; a += 1) {
      const Aa = [
        [1, 2, 1],
        [2, 3, 2],
        [1, 1, a],
      ];
      expect(determinant(Aa)).toBe(1 - a);
    }
    // a=1: consistent, infinitely many solutions (t, 1, 3-t)
    const A1 = [
      [1, 2, 1],
      [2, 3, 2],
      [1, 1, 1],
    ];
    expect(determinant(A1)).toBe(0);
    const eq1 = A1[0].map((value, j) => value - A1[2][j]);
    const eq2 = A1[1].map((value, j) => value - 2 * A1[2][j]);
    expect(eq1).toEqual([0, 1, 0]);
    expect(eq2).toEqual([0, 1, 0]);
    expect(b[0] - b[2]).toBe(1);
    expect(b[1] - 2 * b[2]).toBe(1);
    for (const t of [0, 1, 2, -1, 5]) {
      const sol = [t, 1, 3 - t];
      for (let i = 0; i < 3; i += 1) {
        expect(A1[i].reduce((sum, value, j) => sum + value * sol[j], 0)).toBe(b[i]);
      }
    }
  });

  it('Q6: det(3+x_i y_j) — n=2 formula and n>=3 zero', () => {
    for (let n = 3; n <= 5; n += 1) {
      const x = [1, -2, 3, 0, 5].slice(0, n);
      const y = [2, 1, -1, 4, -2].slice(0, n);
      const m = x.map((xi) => y.map((yj) => 3 + xi * yj));
      expect(determinant(m)).toBe(0);
    }
    for (let n = 3; n <= 6; n += 1) {
      const x = Array.from({ length: n }, (_, i) => ((i * 7) % 5) - 2);
      const y = Array.from({ length: n }, (_, i) => ((i * 3) % 7) - 3);
      const m = x.map((xi) => y.map((yj) => 3 + xi * yj));
      expect(determinant(m)).toBe(0);
    }
    const x1 = 1;
    const x2 = -2;
    const y1 = 2;
    const y2 = 4;
    const m2 = [
      [3 + x1 * y1, 3 + x1 * y2],
      [3 + x2 * y1, 3 + x2 * y2],
    ];
    expect(determinant(m2)).toBe(3 * (x1 - x2) * (y1 - y2));
    expect(3 + x1 * y1).toBe(5);
  });

  it('Q7: D(x)=4x-3; D(2)=5; root 3/4; |2A| at x=2 is 80', () => {
    const base = [
      [2, 1, 1, 1],
      [1, 2, 1, 1],
      [1, 1, 2, 1],
      [1, 1, 1, 2],
    ];
    expect(determinant(base)).toBe(5);
    for (let x = -5; x <= 6; x += 1) {
      const m = [
        [2, 1, 1, 1],
        [1, 2, 1, 1],
        [1, 1, 2, 1],
        [1, 1, 1, x],
      ];
      expect(determinant(m)).toBeCloseTo(4 * x - 3, 9);
    }
    // root: 3/4
    const mRoot = [
      [2, 1, 1, 1],
      [1, 2, 1, 1],
      [1, 1, 2, 1],
      [1, 1, 1, 3 / 4],
    ];
    expect(determinant(mRoot)).toBeCloseTo(0, 9);
    // row-sum method for D(2): add all columns to column 1, factor 5, subtract r1
    const sumRows = (m: Matrix): Matrix =>
      m.map((row) => [row.reduce((s, v) => s + v, 0), row[1], row[2], row[3]]);
    const afterCol = sumRows(base);
    expect(afterCol.map((row) => row[0])).toEqual([5, 5, 5, 5]);
    const factored = afterCol.map((row, j) => row.map((v, col) => (col === 0 ? v / 5 : v)));
    const reduced = factored.map((row, i) => (i === 0 ? row : row.map((v, j) => v - factored[0][j])));
    expect(reduced).toEqual([
      [1, 1, 1, 1],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1],
    ]);
    expect(5 * determinant(reduced)).toBe(5);
    // general x: c1 += c2+c3+c4; r2-r1, r3-r1, r4-r1; 2x2 minor = 4x-3
    const mGen = [
      [5, 1, 1, 1],
      [5, 2, 1, 1],
      [5, 1, 2, 1],
      [3, 1, 1, 0],
    ];
    const r2 = mGen[1].map((v, j) => v - mGen[0][j]);
    const r3 = mGen[2].map((v, j) => v - mGen[0][j]);
    const r4 = mGen[3].map((v, j) => v - mGen[0][j]);
    expect(r2).toEqual([0, 1, 0, 0]);
    expect(r3).toEqual([0, 0, 1, 0]);
    expect(r4).toEqual([-2, 0, 0, -1]);
    expect(determinant([[5, 1], [-2, -1]])).toBe(-3);
    // all elements ×2 at x=2
    const doubled = base.map((row) => row.map((v) => 2 * v));
    expect(determinant(doubled)).toBe(2 ** 4 * determinant(base));
    expect(determinant(doubled)).toBe(80);
  });
});

describe('practice — auto-graded answers against shared helpers', () => {
  it('L1-1: 3 5 1 4 2 has tau=6 (even)', () => {
    expect(inversionCount([3, 5, 1, 4, 2])).toBe(6);
  });

  it('L1-3: zero row does not force the row cofactors to be zero (false)', () => {
    const m = [
      [0, 0],
      [2, 3],
    ];
    expect(determinant(m)).toBe(0);
    expect([cofactor(m, 0, 0), cofactor(m, 0, 1)]).toEqual([3, -2]);
    const q = findQuestion('practice-l1-3');
    if (q.type !== 'boolean') throw new Error('expected boolean');
    expect(q.answer).toBe(false);
  });

  it('L2-1: 2x2 = 22 and 3x3 = 3', () => {
    expect(determinant([[2, -3], [4, 5]])).toBe(22);
    expect(determinant([[2, 1, 3], [0, 2, 1], [1, 0, 2]])).toBe(3);
    expect(multiAnswers('practice-l2-1')).toEqual([22, 3]);
    expect(2 * (4 - 0) - 1 * (0 - 1) + 3 * (0 - 2)).toBe(3);
  });

  it('L2-2: algebraic cofactor matrix matches computed cofactors', () => {
    const a = [
      [1, 2, 0],
      [0, 1, 3],
      [2, 0, 1],
    ];
    const computed = [0, 1, 2].map((i) => [0, 1, 2].map((j) => cofactor(a, i, j)));
    expect(computed).toEqual([
      [1, 6, -2],
      [-2, 1, 4],
      [6, -3, 1],
    ]);
    const q = findQuestion('practice-l2-2');
    if (q.type !== 'matrix') throw new Error('expected matrix question');
    expect(q.answer).toEqual(computed);
    expect(q.rows).toBe(3);
    expect(q.cols).toBe(3);
    // expansion along row 1 recovers det(A)
    expect(a[0].reduce((sum, value, j) => sum + value * computed[0][j], 0)).toBe(determinant(a));
    // the pitfall example: A12 = -M12 = 6, a12 = 2
    const m12 = determinant([[0, 3], [2, 1]]);
    expect(m12).toBe(-6);
    expect(-m12).toBe(6);
    expect(a[0][1]).toBe(2);
  });

  it('L2-3: swap then multiply a row by 2 gives -8', () => {
    expect(numericAnswer('practice-l2-3')).toBe(-8);
    expect(4 * -1 * 2).toBe(-8);
  });

  it('L2-4: upper triangular diag 1..n gives n!', () => {
    expect(expressionOf('practice-l2-4')).toBe('n!');
    for (let n = 1; n <= 8; n += 1) {
      const m: Matrix = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (i === j ? i + 1 : i < j ? 1 : 0)),
      );
      let factorial = 1;
      for (let k = 2; k <= n; k += 1) factorial *= k;
      expect(determinant(m)).toBe(factorial);
    }
  });

  it('L3-1: reduction order matrix determinant is -1', () => {
    const m = [
      [1, 2, 3],
      [2, 5, 8],
      [1, 5, 8],
    ];
    expect(determinant(m)).toBe(-1);
    const q = findQuestion('practice-l3-1');
    if (q.type !== 'order') throw new Error('expected order question');
    expect(q.correctOrder).toEqual([0, 1, 2, 3]);
  });

  it('L3-2: det(2a1, 3a2, a3) = 6D = 12', () => {
    const a1 = [1, 0, 0];
    const a2 = [0, 1, 0];
    const a3 = [0, 0, 2];
    expect(determinant([a1, a2, a3])).toBe(2);
    expect(determinant([a1.map((v) => 2 * v), a2.map((v) => 3 * v), a3])).toBe(12);
  });

  it('L3-3: row-sum determinant is 18', () => {
    const m = [
      [3, 1, 2],
      [2, 3, 1],
      [1, 2, 3],
    ];
    expect(m.map((row) => row.reduce((s, v) => s + v, 0))).toEqual([6, 6, 6]);
    expect(numericAnswer('practice-l3-3')).toBe(18);
    expect(determinant(m)).toBe(18);
  });

  it('L3-4: det(a1+2a2, a2, 3a3) = 3*5 = 15', () => {
    const a1 = [1, 0, 0];
    const a2 = [0, 1, 0];
    const a3 = [0, 0, 5];
    expect(determinant([a1, a2, a3])).toBe(5);
    expect(
      determinant([
        a1.map((v, i) => v + 2 * a2[i]),
        a2,
        a3.map((v) => 3 * v),
      ]),
    ).toBe(15);
  });

  it('L4-1: row operations reduce to upper triangular with determinant 12', () => {
    const m = [
      [1, 2, 3, 4],
      [2, 6, 7, 9],
      [0, 2, 4, 2],
      [1, 2, 3, 6],
    ];
    expect(numericAnswer('practice-l4-1')).toBe(12);
    expect(determinant(m)).toBe(12);
    const r2 = m[1].map((v, j) => v - 2 * m[0][j]);
    const r4 = m[3].map((v, j) => v - m[0][j]);
    expect(r2).toEqual([0, 2, 1, 1]);
    expect(r4).toEqual([0, 0, 0, 2]);
    const r3 = m[2].map((v, j) => v - r2[j]);
    expect(r3).toEqual([0, 0, 3, 1]);
    expect(determinant([m[0], r2, r3, r4])).toBe(12);
  });

  it('L4-2: cofactor sums are 6 and 0; D=23', () => {
    const m = [
      [2, 1, 1, 0],
      [1, 2, 0, 1],
      [0, 1, 2, 1],
      [1, 0, 1, 3],
    ];
    expect(determinant(m)).toBe(23);
    expect(cofactorCombination(m, 2, [1, 1, 1, 1])).toBe(6);
    expect(determinant(replaceRow(m, 2, [1, 1, 1, 1]))).toBe(6);
    // (2) coefficients (2,4,0,2) = 2 * row 2 → replacement row proportional to row 2 → 0
    expect(cofactorCombination(m, 3, [2, 4, 0, 2])).toBe(0);
    expect(determinant(replaceRow(m, 3, [2, 4, 0, 2]))).toBe(0);
    expect([2, 4, 0, 2]).toEqual(m[1].map((v) => 2 * v));
    expect(multiAnswers('practice-l4-2')).toEqual([6, 0]);
  });

  it('L4-3: Cramer system has D=4 and solution (1,2,3)', () => {
    const a = [
      [1, 1, 2],
      [2, 1, 1],
      [1, 2, 1],
    ];
    const b = [9, 7, 8];
    const result = cramerSolve(a, b);
    expect(result.status).toBe('unique');
    expect(result.D).toBe(4);
    expect(result.determinants).toEqual([4, 8, 12]);
    expect(result.solution).toEqual([1, 2, 3]);
    expect(multiAnswers('practice-l4-3')).toEqual([1, 2, 3]);
  });

  it('L4-4: diag 4, super 3, sub 1 gives D_n=(3^(n+1)-1)/2, D4=121', () => {
    const seq = tridiagonalSequence(8, 4, 3, 1);
    expect(seq.slice(0, 6)).toEqual([1, 4, 13, 40, 121, 364]);
    for (let n = 1; n <= 8; n += 1) {
      expect(seq[n]).toBeCloseTo((3 ** (n + 1) - 1) / 2, 8);
      if (n >= 3) expect(seq[n]).toBeCloseTo(4 * seq[n - 1] - 3 * seq[n - 2], 8);
    }
    expect(seq[4]).toBe(121);
    // identities used in the written solution
    for (let n = 2; n <= 8; n += 1) {
      expect(seq[n] - seq[n - 1]).toBeCloseTo(3 ** n, 8);
    }
  });

  it('L5-1: interleaved 1,2n,2,2n-1,...,n,n+1 has tau=n(n-1)', () => {
    expect(expressionOf('practice-l5-1')).toBe('n(n-1)');
    for (let n = 2; n <= 9; n += 1) {
      const perm: number[] = [];
      for (let k = 1; k <= n; k += 1) {
        perm.push(k, 2 * n + 1 - k);
      }
      expect(inversionCount(perm)).toBe(n * (n - 1));
    }
  });

  it('L5-2: diag 1 / off 1 tridiagonal has period 6; D_2026=-1', () => {
    expect(determinant(t1(1))).toBe(1);
    expect(determinant(t1(2))).toBe(0);
    expect(determinant(t1(3))).toBe(-1);
    const seq = tridiagonalSequence(14, 1, 1, 1);
    expect(seq.slice(1, 7)).toEqual([1, 0, -1, -1, 0, 1]);
    for (let n = 1; n <= 14; n += 1) {
      expect(seq[n]).toBe(seq[((n - 1) % 6) + 1]);
      if (n >= 3) expect(seq[n]).toBe(seq[n - 1] - seq[n - 2]);
    }
    for (let n = 1; n <= 8; n += 1) {
      expect(seq[n + 6]).toBe(seq[n]);
      expect(seq[n + 3]).toBeCloseTo(-seq[n], 12);
    }
    const idx = ((2026 - 1) % 6) + 1;
    expect(idx).toBe(4);
    expect(seq[idx]).toBe(-1);
  });

  it('L5-3: odd-order skew-symmetric determinant is 0; even counterexample', () => {
    const m3 = [
      [0, 1, 2],
      [-1, 0, 3],
      [-2, -3, 0],
    ];
    expect(determinant(m3)).toBe(0);
    // random odd-order skew-symmetric matrices
    for (const n of [3, 5, 7]) {
      const m: Matrix = Array.from({ length: n }, () => new Array<number>(n).fill(0));
      for (let i = 0; i < n; i += 1) {
        for (let j = i + 1; j < n; j += 1) {
          const v = ((i * 3 + j * 5) % 7) - 3;
          m[i][j] = v;
          m[j][i] = -v;
        }
      }
      expect(determinant(m)).toBe(0);
    }
    // n = 2 counterexample
    const m2 = [
      [0, 1],
      [-1, 0],
    ];
    expect(determinant(m2)).toBe(1);
    expect(m2[0][1]).toBe(-m2[1][0]);
  });
});

describe('expression & numeric grading of the actual answers', () => {
  it('practice L2-4 "n!" accepts equivalent forms and rejects wrong ones', () => {
    expect(gradeExpression('n!', 'n!').correct).toBe(true);
    expect(gradeExpression('n*(n-1)!', 'n!').correct).toBe(true);
    expect(gradeExpression('n(n+1)/2', 'n!').correct).toBe(false);
  });

  it('practice L5-1 "n(n-1)" accepts equivalent forms and rejects look-alikes', () => {
    expect(gradeExpression('n(n-1)', 'n(n-1)').correct).toBe(true);
    expect(gradeExpression('n^2-n', 'n(n-1)').correct).toBe(true);
    expect(gradeExpression('n(n+1)/2', 'n(n-1)').correct).toBe(false);
    expect(gradeExpression('n^2', 'n(n-1)').correct).toBe(false);
    expect(gradeExpression('(n-1)(n-2)', 'n(n-1)').correct).toBe(false);
  });

  it('exam F1 "n(2n-1)" accepts equivalent forms and rejects look-alikes', () => {
    for (const candidate of ['n(2n-1)', '2n^2-n', '2*n^2 - n', 'n*(2n-1)', 'n(2n−1)']) {
      expect(gradeExpression(candidate, 'n(2n-1)').correct).toBe(true);
    }
    expect(gradeExpression('n(n-1)', 'n(2n-1)').correct).toBe(false);
    expect(gradeExpression('n(n+1)', 'n(2n-1)').correct).toBe(false);
    expect(gradeExpression('n^2', 'n(2n-1)').correct).toBe(false);
  });

  it('numeric/multiNumeric answers parse and match exactly', () => {
    const expected: Array<[string, number[]]> = [
      ['practice-l2-1', [22, 3]],
      ['practice-l2-3', [-8]],
      ['practice-l3-3', [18]],
      ['practice-l4-1', [12]],
      ['practice-l4-2', [6, 0]],
      ['practice-l4-3', [1, 2, 3]],
      ['exam-fill-2', [-1]],
      ['exam-fill-3', [2, 6]],
      ['exam-fill-4', [7]],
      ['exam-fill-5', [720]],
    ];
    for (const [id, values] of expected) {
      if (values.length === 1) {
        const parsed = parseNumericAnswer(String(values[0]));
        expect(parsed.ok).toBe(true);
        expect(numbersMatch(parsed.value as number, numericAnswer(id))).toBe(true);
      } else {
        const blanks = multiAnswers(id);
        expect(blanks).toHaveLength(values.length);
        values.forEach((value, index) => {
          expect(numbersMatch(blanks[index], value)).toBe(true);
        });
      }
    }
  });
});
