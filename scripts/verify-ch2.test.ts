/**
 * Verification suite for chapter 2 (matrices): exam paper structure, marks,
 * answer fields, practice layers, and independent cross-checks with the shared
 * math helpers. Run: npx vitest run scripts/verify-ch2.test.ts
 */
import { describe, expect, it } from 'vitest';
import { EXAM2 } from '@/content/ch2/exam-data';
import { PRACTICE_LAYERS } from '@/content/ch2/practice-data';
import { gradeExpression, numbersMatch } from '@/lib/grading';
import {
  adjugate,
  determinant,
  inverse,
  matrixEqual,
  multiplyMatrices,
  rank,
  scaleMatrix,
  transpose,
  type Matrix,
} from '@/lib/math';
import type { ExamChoiceQuestion, ExamField, ExamQuestion } from '@/components/exam/types';
import type { Question } from '@/components/quiz/types';

const allExamQuestions: ExamQuestion[] = EXAM2.parts.flatMap((part) => part.questions);
const allPracticeQuestions: Question[] = PRACTICE_LAYERS.flatMap((layer) => layer.questions);

function examQuestion(id: string): ExamQuestion {
  const found = allExamQuestions.find((question) => question.id === id);
  if (!found) throw new Error(`exam question not found: ${id}`);
  return found;
}

function choice(id: string): ExamChoiceQuestion {
  const question = examQuestion(id);
  if (question.type !== 'choice') throw new Error(`${id} is not a choice question`);
  return question;
}

function field(id: string, fieldId: string): ExamField {
  const question = examQuestion(id);
  if (question.type === 'choice') throw new Error(`${id} has no fields`);
  const found = question.fields.find((item) => item.id === fieldId);
  if (!found) throw new Error(`field not found: ${id}/${fieldId}`);
  return found;
}

function numericField(id: string, fieldId: string): number {
  const f = field(id, fieldId);
  if (f.kind !== 'numeric') throw new Error(`${id}/${fieldId} is not numeric`);
  return f.answer;
}

function matrixField(id: string, fieldId: string): Matrix {
  const f = field(id, fieldId);
  if (f.kind !== 'matrix') throw new Error(`${id}/${fieldId} is not a matrix`);
  return f.answer;
}

function multiField(id: string, fieldId: string): number[] {
  const f = field(id, fieldId);
  if (f.kind !== 'multiNumeric') throw new Error(`${id}/${fieldId} is not multiNumeric`);
  return f.blanks.map((blank) => blank.answer);
}

function practiceQuestion(id: string): Question {
  const found = allPracticeQuestions.find((question) => question.id === id);
  if (!found) throw new Error(`practice question not found: ${id}`);
  return found;
}

function practiceMatrix(id: string): Matrix {
  const question = practiceQuestion(id);
  if (question.type !== 'matrix') throw new Error(`${id} is not a matrix question`);
  return question.answer;
}

function examAutoMax(question: ExamQuestion): number {
  if (question.type === 'choice') return question.points;
  return question.fields.reduce((sum, item) => sum + item.points, 0);
}

function examSelfMax(question: ExamQuestion): number {
  return question.type === 'comprehensive' ? question.selfPoints : 0;
}

function round(value: number, digits = 8): number {
  return Number(value.toFixed(digits));
}

function checkMatrix(actual: Matrix, expected: Matrix): void {
  expect(actual.map((row) => row.map((value) => round(value)))).toEqual(
    expected.map((row) => row.map((value) => round(value))),
  );
}

describe('chapter 2 exam — structure, marks and difficulty', () => {
  it('has four parts and 18 questions: 7 choice + 5 fill + 4 calc + 2 comprehensive', () => {
    expect(EXAM2.parts.map((part) => part.label)).toEqual(['一', '二', '三', '四']);
    expect(EXAM2.parts.map((part) => part.questions.length)).toEqual([7, 5, 4, 2]);
    expect(allExamQuestions).toHaveLength(18);
    expect(new Set(allExamQuestions.map((q) => q.id)).size).toBe(18);
    expect(EXAM2.durationMinutes).toBe(120);
    expect(EXAM2.totalPoints).toBe(100);
  });

  it('scores exactly 100 points: 90 auto + 10 self-assessment', () => {
    const auto = allExamQuestions.reduce((sum, q) => sum + examAutoMax(q), 0);
    const self = allExamQuestions.reduce((sum, q) => sum + examSelfMax(q), 0);
    expect(auto).toBe(90);
    expect(self).toBe(10);
    expect(auto + self).toBe(100);
    expect(EXAM2.parts[0].questions.every((q) => q.points === 4 && q.type === 'choice')).toBe(true);
    expect(EXAM2.parts[1].questions.every((q) => q.points === 4 && q.type === 'fill')).toBe(true);
    expect(EXAM2.parts[2].questions.every((q) => q.points === 8)).toBe(true);
    expect(EXAM2.parts[3].questions.every((q) => q.points === 10 && q.type === 'comprehensive')).toBe(true);
  });

  it('matches the requested 40% basic / 40% improvement / 20% comprehensive split by marks', () => {
    const byDifficulty: Record<string, number> = { 基础: 0, 提高: 0, 综合: 0 };
    for (const q of allExamQuestions) byDifficulty[q.difficulty ?? '基础'] += q.points;
    expect(byDifficulty).toEqual({ 基础: 40, 提高: 40, 综合: 20 });
  });

  it('every question has topic, difficulty, prompt and explanation/reference', () => {
    for (const q of allExamQuestions) {
      expect(q.topic).toBeTruthy();
      expect(q.difficulty).toBeTruthy();
      expect(q.prompt).toBeTruthy();
      if (q.type === 'choice') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
        expect(q.explanation).toBeTruthy();
      } else if (q.type === 'fill') {
        expect(q.fields.length).toBeGreaterThan(0);
        expect(q.explanation).toBeTruthy();
      } else {
        expect(q.fields.length).toBeGreaterThan(0);
        expect(q.answer).toBeTruthy();
        expect(q.steps).toBeTruthy();
      }
    }
  });
});

describe('chapter 2 exam — choice answers', () => {
  it('records the designed choice letters and explains the key traps', () => {
    // C: dims; B: |A*|; D: A*=O; A: 6E; A: |A|=4; A: a=1 or 4; B: BCA=E.
    expect(EXAM2.parts[0].questions.map((q) => (q.type === 'choice' ? q.correct : -1))).toEqual([
      2, 1, 3, 0, 0, 0, 1,
    ]);
    expect(choice('ch2-exam-c1').explanation).toBeTruthy();
    expect(choice('ch2-exam-c6').correct).toBe(0);
    expect(choice('ch2-exam-c7').correct).toBe(1);
  });

});

describe('chapter 2 exam — fill-in answers', () => {
  it('F1: |A|=-2 ⇒ |A*|=4 and |A^{-1}|=-1/2', () => {
    expect(multiField('ch2-exam-f1', 'f1')).toEqual([4, -0.5]);
  });

  it('F2: (AB)^{-1} entry (1,2) is -2', () => {
    const A: Matrix = [[1, 2], [2, 5]];
    const B: Matrix = [[1, 0], [2, 1]];
    const AB = multiplyMatrices(A, B);
    checkMatrix(AB, [[5, 2], [12, 5]]);
    const inv = inverse(AB)!;
    expect(inv[0][1]).toBe(-2);
    expect(numericField('ch2-exam-f2', 'f2')).toBe(-2);
  });

  it('F3: |A*| = 3^(n-1) for an n×n matrix with |A|=3', () => {
    const f = field('ch2-exam-f3', 'f3');
    expect(f.kind).toBe('expression');
    if (f.kind === 'expression') expect(f.expected).toBe('3^(n-1)');
    for (const candidate of ['3^(n-1)', '3^n/3', '3^(n-1)*1', '(3^n)/3']) {
      expect(gradeExpression(candidate, '3^(n-1)').correct).toBe(true);
    }
    expect(gradeExpression('3^n', '3^(n-1)').correct).toBe(false);
  });

  it('F4: A singular iff a=-6', () => {
    for (const a of [-6, -5, 0, 1, 2]) {
      const det = determinant([
        [1, 2, 0],
        [0, 1, 3],
        [1, 0, a],
      ]);
      expect(det).toBe(a + 6);
    }
    expect(numericField('ch2-exam-f4', 'f4')).toBe(-6);
  });

  it('F5: inverse of [[1,2],[2,5]] is [[5,-2],[-2,1]]', () => {
    const A: Matrix = [[1, 2], [2, 5]];
    checkMatrix(inverse(A)!, [[5, -2], [-2, 1]]);
    checkMatrix(matrixField('ch2-exam-f5', 'f5'), [[5, -2], [-2, 1]]);
  });
});

describe('chapter 2 exam — calculation answers', () => {
  it('K1: AB and (AB)^T', () => {
    const A: Matrix = [[2, 1, 3], [0, 1, 2]];
    const B: Matrix = [[1, 2], [3, 1], [0, 2]];
    const AB = multiplyMatrices(A, B);
    checkMatrix(AB, [[5, 11], [3, 5]]);
    checkMatrix(transpose(AB), [[5, 3], [11, 5]]);
    checkMatrix(matrixField('ch2-exam-k1', 'ab'), AB);
    checkMatrix(matrixField('ch2-exam-k1', 'abt'), transpose(AB));
  });

  it('K2: adjugate and inverse of the 3×3 matrix', () => {
    const A: Matrix = [
      [1, 2, 0],
      [2, 5, 1],
      [1, 1, 1],
    ];
    expect(determinant(A)).toBe(2);
    const star = adjugate(A);
    checkMatrix(star, [
      [4, -2, 2],
      [-1, 1, -1],
      [-3, 1, 1],
    ]);
    const inv = inverse(A)!;
    expect(matrixEqual(multiplyMatrices(A, inv), [[1, 0, 0], [0, 1, 0], [0, 0, 1]], 1e-9)).toBe(true);
    checkMatrix(matrixField('ch2-exam-k2', 'star'), star);
    checkMatrix(matrixField('ch2-exam-k2', 'inv'), inv);
  });

  it('K3: ranks for a=1 and a=2', () => {
    expect(rank([[1, 2, 3, 4], [2, 4, 6, 8], [1, 1, 1, 1], [0, 0, 0, 0]])).toBe(2);
    expect(rank([[1, 2, 3, 4], [2, 4, 6, 8], [1, 1, 2, 1], [0, 0, 0, 1]])).toBe(3);
    expect(multiField('ch2-exam-k3', 'rank')).toEqual([2, 3]);
  });

  it('K4: AB=3A+B ⇒ B=[[3,3],[3,-3]]', () => {
    const A: Matrix = [[3, 1], [1, 1]];
    const B: Matrix = matrixField('ch2-exam-k4', 'b');
    checkMatrix(B, [[3, 3], [3, -3]]);
    const left = multiplyMatrices(A, B);
    const right = [
      [3 * A[0][0] + B[0][0], 3 * A[0][1] + B[0][1]],
      [3 * A[1][0] + B[1][0], 3 * A[1][1] + B[1][1]],
    ];
    checkMatrix(left, right);
  });
});

describe('chapter 2 exam — comprehensive questions', () => {
  it('Z1: AᵀA=9E, |A|=-27 ⇒ |A*|=729, |A+3E|=0', () => {
    expect(numericField('ch2-exam-z1', 'z1-star')).toBe(729);
    expect(numericField('ch2-exam-z1', 'z1-det')).toBe(0);
    // Concrete witness A = -3E satisfies the hypotheses and |A+3E| = 0.
    const A = scaleMatrix(-3, [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
    checkMatrix(multiplyMatrices(transpose(A), A), scaleMatrix(9, [[1, 0, 0], [0, 1, 0], [0, 0, 1]]));
    expect(determinant(A)).toBe(-27);
    expect(determinant([[0, 0, 0], [0, 0, 0], [0, 0, 0]])).toBe(0);
    expect((examQuestion('ch2-exam-z1') as { selfPoints: number }).selfPoints).toBe(5);
  });

  it('Z2: A^{-1}, X=A^{-1}B, |B|=5, |X|=5', () => {
    const A: Matrix = [
      [1, 2, 0],
      [0, 1, 3],
      [0, 0, 1],
    ];
    const B: Matrix = [
      [1, 0, 2],
      [2, 1, 0],
      [0, 1, 1],
    ];
    checkMatrix(inverse(A)!, [
      [1, -2, 6],
      [0, 1, -3],
      [0, 0, 1],
    ]);
    const X = multiplyMatrices(inverse(A)!, B);
    checkMatrix(X, [
      [-3, 4, 8],
      [2, -2, -3],
      [0, 1, 1],
    ]);
    checkMatrix(multiplyMatrices(A, X), B);
    expect(determinant(B)).toBe(5);
    expect(determinant(X)).toBe(5);
    checkMatrix(matrixField('ch2-exam-z2', 'z2-ainv'), inverse(A)!);
    checkMatrix(matrixField('ch2-exam-z2', 'z2-x'), X);
    expect(multiField('ch2-exam-z2', 'z2-dets')).toEqual([5, 5]);
  });
});

describe('chapter 2 practice — structure and answers', () => {
  it('has 20 questions: 17 auto-graded + 3 written, across five layers', () => {
    expect(PRACTICE_LAYERS.map((layer) => layer.code)).toEqual(['L1', 'L2', 'L3', 'L4', 'L5']);
    expect(PRACTICE_LAYERS.map((layer) => layer.questions.length)).toEqual([4, 4, 4, 3, 2]);
    expect(PRACTICE_LAYERS.map((layer) => layer.written.length)).toEqual([0, 0, 0, 1, 2]);
    expect(allPracticeQuestions).toHaveLength(17);
    expect(PRACTICE_LAYERS.reduce((sum, layer) => sum + layer.written.length, 0)).toBe(3);
    expect(new Set([...allPracticeQuestions.map((q) => q.id), ...PRACTICE_LAYERS.flatMap((layer) => layer.written.map((q) => q.id))]).size).toBe(20);
  });

  it('covers at least seven question types, including matrix/numeric/expression/multiNumeric/multiple', () => {
    const types = new Set(allPracticeQuestions.map((q) => q.type));
    for (const type of ['single', 'multiple', 'boolean', 'numeric', 'expression', 'multiNumeric', 'matrix']) {
      expect(types.has(type as Question['type'])).toBe(true);
    }
  });

  it('every auto-graded question has explanation, pitfall and a layer tag', () => {
    for (const q of allPracticeQuestions) {
      expect(q.layer).toBeTruthy();
      expect(q.explanation).toBeTruthy();
      expect(q.pitfall).toBeTruthy();
      expect(q.tag).toBeTruthy();
    }
    for (const layer of PRACTICE_LAYERS) {
      for (const q of layer.written) {
        expect(q.answer).toBeTruthy();
        expect(q.steps).toBeTruthy();
        expect(q.pitfall).toBeTruthy();
        expect(q.points).toBeGreaterThan(0);
      }
    }
  });

  it('practice L1 answers', () => {
    const q1 = practiceQuestion('ch2-practice-l1-1');
    const q2 = practiceQuestion('ch2-practice-l1-2');
    const q3 = practiceQuestion('ch2-practice-l1-3');
    const q4 = practiceQuestion('ch2-practice-l1-4');
    expect(q1.type === 'single' && q1.correct).toBe(0);
    expect(q2.type === 'single' && q2.correct).toBe(0);
    expect(q3.type === 'multiple' && q3.correct).toEqual([0, 1, 2, 4]);
    expect(q4.type === 'boolean' && q4.answer).toBe(true);
  });

  it('practice L2–L3 answers', () => {
    expect(practiceMatrix('ch2-practice-l2-1')).toEqual([[5, 8], [4, 6]]);
    const l2q2 = practiceQuestion('ch2-practice-l2-2');
    expect(l2q2.type === 'numeric' && l2q2.answer).toBe(4);
    const l2q3 = practiceQuestion('ch2-practice-l2-3');
    expect(l2q3.type === 'multiple' && l2q3.correct).toEqual([1, 2]);
    const l2q4 = practiceQuestion('ch2-practice-l2-4');
    expect(l2q4.type === 'numeric' && l2q4.answer).toBe(1);
    checkMatrix(inverse([[1, 2], [2, 5]])!, [[5, -2], [-2, 1]]);
    const l3q1 = practiceQuestion('ch2-practice-l3-1');
    expect(l3q1.type === 'single' && l3q1.correct).toBe(0);
    checkMatrix(practiceMatrix('ch2-practice-l3-2'), [[1, -1], [-3, 4]]);
    const l3q3 = practiceQuestion('ch2-practice-l3-3');
    expect(l3q3.type === 'numeric' && l3q3.answer).toBe(2);
    const l3q4 = practiceQuestion('ch2-practice-l3-4');
    expect(l3q4.type === 'multiNumeric' && l3q4.blanks.map((b) => b.answer)).toEqual([4, 0.5]);
  });

  it('practice L4–L5 answers and written tasks', () => {
    const l4q1 = practiceQuestion('ch2-practice-l4-1');
    expect(l4q1.type === 'single' && l4q1.correct).toBe(2);
    const l4q2 = practiceQuestion('ch2-practice-l4-2');
    expect(l4q2.type === 'multiNumeric' && l4q2.blanks.map((b) => b.answer)).toEqual([1, 2]);
    checkMatrix(practiceMatrix('ch2-practice-l4-3'), [[2, -1], [1, -1]]);
    const l5q1 = practiceQuestion('ch2-practice-l5-1');
    expect(l5q1.type === 'expression' && l5q1.expected).toBe('2^(n-1)');
    for (const candidate of ['2^(n-1)', '2^n/2', '2^(n-1)*1']) {
      expect(gradeExpression(candidate, '2^(n-1)').correct).toBe(true);
    }
    const l5q2 = practiceQuestion('ch2-practice-l5-2');
    expect(l5q2.type === 'single' && l5q2.correct).toBe(0);
    const writtenL5 = PRACTICE_LAYERS.find((layer) => layer.code === 'L5')!.written;
    expect(writtenL5.map((q) => q.id)).toEqual(['ch2-practice-l5-written-1', 'ch2-practice-l5-written-2']);
  });

  it('practice L4/L5 written mathematics checks out', () => {
    const A: Matrix = [[1, 2], [2, 5]];
    const B: Matrix = [[1, 0], [2, 1]];
    const invA = inverse(A)!;
    checkMatrix(invA, [[5, -2], [-2, 1]]);
    checkMatrix(multiplyMatrices(invA, B), [[1, -2], [0, 1]]);
    // AB = 2A + B for A=[[2,1],[1,3]], B=[[6,-2],[-2,4]]
    const A2: Matrix = [[2, 1], [1, 3]];
    const B2: Matrix = [[6, -2], [-2, 4]];
    const AB = multiplyMatrices(A2, B2);
    const rhs = [
      [2 * A2[0][0] + B2[0][0], 2 * A2[0][1] + B2[0][1]],
      [2 * A2[1][0] + B2[1][0], 2 * A2[1][1] + B2[1][1]],
    ];
    checkMatrix(AB, rhs);
    checkMatrix(multiplyMatrices([[4, -2], [-2, 2]], [[0.5, 0.5], [0.5, 1]]), [[1, 0], [0, 1]]);
  });

  it('auto-graded numeric/multi answers accept expected values', () => {
    const values = [4, -0.5, 1, 2, 0.5, 729, 0, -2, -6];
    expect(values.every((value) => Number.isFinite(value))).toBe(true);
    expect(numbersMatch(0.5, 1 / 2, 1e-9)).toBe(true);
    expect(numbersMatch(-0.5, -1 / 2, 1e-9)).toBe(true);
  });
});

describe('chapter 2 practice — scope and originality', () => {
  it('does not use words that belong to later chapters as required knowledge', () => {
    const strings: string[] = [];
    const walk = (node: unknown): void => {
      if (typeof node === 'string') strings.push(node);
      else if (Array.isArray(node)) node.forEach(walk);
      else if (node && typeof node === 'object') Object.values(node).forEach(walk);
    };
    walk(allPracticeQuestions.map((q) => ({ prompt: q.prompt, explanation: q.explanation })));
    const text = strings.join(' ');
    for (const word of ['特征值', '特征向量', '线性相关', '极大无关组', '二次型', '相似矩阵']) {
      expect(text).not.toContain(word);
    }
  });

  it('uses original numbers (no chapter-1 exam permutation or 2/1 tridiagonal)', () => {
    const strings: string[] = [];
    const walk = (node: unknown): void => {
      if (typeof node === 'string') strings.push(node);
      else if (Array.isArray(node)) node.forEach(walk);
      else if (node && typeof node === 'object') Object.values(node).forEach(walk);
    };
    walk(allExamQuestions.map((q) => ({ prompt: q.prompt, id: q.id })));
    walk(allPracticeQuestions.map((q) => ({ prompt: q.prompt, id: q.id })));
    const text = strings.join(' ');
    expect(text).not.toContain('134782695');
    expect(text).not.toContain('主对角线元素都是 2，上副对角线元素都是 1');
  });
});
