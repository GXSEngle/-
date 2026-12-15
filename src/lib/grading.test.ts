import { describe, expect, it } from 'vitest';
import {
  evaluateExpression,
  gradeExpression,
  numbersMatch,
  parseNumericAnswer,
} from './grading';

describe('expression parser', () => {
  it('evaluates arithmetic with precedence and implicit multiplication', () => {
    expect(evaluateExpression('n(n-1)', 5).value).toBe(20);
    expect(evaluateExpression('n^2-n', 5).value).toBe(20);
    expect(evaluateExpression('(n-1)n', 5).value).toBe(20);
    expect(evaluateExpression('2n+1', 5).value).toBe(11);
    expect(evaluateExpression('n(n-1)/2', 6).value).toBe(15);
    expect(evaluateExpression('(n-1)(n-2)', 5).value).toBe(12);
    expect(evaluateExpression('2^3^2', 1).value).toBe(512);
    expect(evaluateExpression('-n^2', 3).value).toBe(-9);
    expect(evaluateExpression('(-n)^2', 3).value).toBe(9);
    expect(evaluateExpression('n!', 5).value).toBe(120);
    expect(evaluateExpression('3!+n', 2).value).toBe(8);
    expect(evaluateExpression('(-1)^{n(n-1)/2}', 3).value).toBe(-1);
    expect(evaluateExpression('n^{2}', 4).value).toBe(16);
  });

  it('normalizes full-width characters, unicode minus and fractions', () => {
    expect(evaluateExpression('−n（n−1）', 4).value).toBe(-12);
    expect(evaluateExpression('２n＋１', 4).value).toBe(9);
    expect(parseNumericAnswer('-3/4').value).toBeCloseTo(-0.75);
    expect(parseNumericAnswer('（1/2）').value).toBeCloseTo(0.5);
    expect(parseNumericAnswer('2.5').value).toBe(2.5);
  });

  it('rejects malformed or unsafe input safely', () => {
    expect(evaluateExpression('', 1).ok).toBe(false);
    expect(evaluateExpression('n+', 1).ok).toBe(false);
    expect(evaluateExpression('2k+1', 1).ok).toBe(false);
    expect(evaluateExpression('alert(1)', 1).ok).toBe(false);
    expect(evaluateExpression('1/0', 1).ok).toBe(false);
    expect(evaluateExpression('(n', 1).ok).toBe(false);
    expect(parseNumericAnswer('').ok).toBe(false);
    expect(parseNumericAnswer('n(n-1)').ok).toBe(false);
  });
});

describe('gradeExpression', () => {
  it('accepts equivalent closed forms', () => {
    expect(gradeExpression('n(n-1)', 'n(n-1)').correct).toBe(true);
    expect(gradeExpression('n^2 - n', 'n(n-1)').correct).toBe(true);
    expect(gradeExpression('(n-1)n', 'n(n-1)').correct).toBe(true);
    expect(gradeExpression('n(n-1)/2', 'n(n-1)/2').correct).toBe(true);
    expect(gradeExpression('(n^2-n)/2', 'n(n-1)/2').correct).toBe(true);
    expect(gradeExpression('n(n+1)/2', 'n(n-1)/2').correct).toBe(false);
    expect(gradeExpression('n^2', 'n(n-1)').correct).toBe(false);
    expect(gradeExpression('n(n-1)+1', 'n(n-1)').correct).toBe(false);
  });

  it('reports parse errors rather than throwing', () => {
    const result = gradeExpression('n(n-', 'n(n-1)');
    expect(result.correct).toBe(false);
    expect(result.error).toBeTruthy();
    expect(gradeExpression('', 'n(n-1)').correct).toBe(false);
  });
});

describe('numbersMatch', () => {
  it('compares integers and decimals with tolerance', () => {
    expect(numbersMatch(3, 3)).toBe(true);
    expect(numbersMatch(3.0000001, 3)).toBe(true);
    expect(numbersMatch(3.01, 3)).toBe(false);
    expect(numbersMatch(-0.75, -0.75)).toBe(true);
  });
});
