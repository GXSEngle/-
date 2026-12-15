import { describe, expect, it } from 'vitest';
import {
  cofactor,
  cofactorCombination,
  cofactorMatrix,
  cramerSolve,
  det2,
  det3,
  determinant,
  determinantTerms3,
  factorial,
  inversionCount,
  inversionPairs,
  isEvenPermutation,
  minor,
  permutationSign,
  permutations,
  rank,
  replacedRowDet,
  tridiagonalMatrix,
  tridiagonalSequence,
} from './math';

describe('permutations and inversions', () => {
  it('counts inversions pairwise', () => {
    expect(inversionPairs([3, 1, 4, 2])).toEqual([
      [3, 1],
      [3, 2],
      [4, 2],
    ]);
    expect(inversionCount([3, 1, 4, 2])).toBe(3);
    expect(permutationSign([3, 1, 4, 2])).toBe(-1);
    expect(isEvenPermutation([3, 1, 4, 2])).toBe(false);
    expect(permutationSign([1, 2, 3])).toBe(1);
    expect(inversionCount([5, 4, 3, 2, 1])).toBe(10);
  });

  it('generates n! permutations with half of each parity for n >= 2', () => {
    expect(factorial(5)).toBe(120);
    expect(permutations(4)).toHaveLength(24);
    for (const n of [2, 3, 4, 5]) {
      const list = permutations(n);
      expect(list).toHaveLength(factorial(n));
      const even = list.filter((p) => isEvenPermutation(p)).length;
      expect(even).toBe(list.length / 2);
    }
  });

  it('checks the special permutations used in the text', () => {
    // 1,3,...,2n-1, 2,4,...,2n  has n(n-1)/2 inversions
    for (let n = 1; n <= 8; n += 1) {
      const odds = Array.from({ length: n }, (_, i) => 2 * i + 1);
      const evens = Array.from({ length: n }, (_, i) => 2 * i + 2);
      expect(inversionCount([...odds, ...evens])).toBe((n * (n - 1)) / 2);
    }
    // n+1,...,2n, 1,...,n has n^2 inversions
    for (let n = 1; n <= 8; n += 1) {
      const high = Array.from({ length: n }, (_, i) => n + 1 + i);
      const low = Array.from({ length: n }, (_, i) => i + 1);
      expect(inversionCount([...high, ...low])).toBe(n * n);
    }
    // 2,4,...,2n, 1,3,...,2n-1 has n(n+1)/2 inversions
    for (let n = 1; n <= 8; n += 1) {
      const evens = Array.from({ length: n }, (_, i) => 2 * i + 2);
      const odds = Array.from({ length: n }, (_, i) => 2 * i + 1);
      expect(inversionCount([...evens, ...odds])).toBe((n * (n + 1)) / 2);
    }
  });
});

describe('determinants', () => {
  it('computes 2x2 and 3x3 determinants', () => {
    expect(det2([[3, 1], [2, 4]])).toBe(10);
    expect(det3([[1, 2, 3], [4, 5, 6], [7, 8, 10]])).toBe(-3);
    expect(det3([[2, 1, 3], [0, 4, -1], [5, 2, 2]])).toBe(-45);
  });

  it('agrees with cofactor expansion for random integer matrices', () => {
    let seed = 7;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return (seed % 9) - 4;
    };
    for (const n of [2, 3, 4, 5]) {
      for (let trial = 0; trial < 25; trial += 1) {
        const m = Array.from({ length: n }, () => Array.from({ length: n }, rand));
        const d = determinant(m);
        let expansion = 0;
        for (let j = 0; j < n; j += 1) expansion += m[0][j] * cofactor(m, 0, j);
        expect(d).toBeCloseTo(expansion, 8);
      }
    }
  });

  it('handles singular, triangular and anti-diagonal matrices', () => {
    expect(determinant([[1, 2, 3], [2, 4, 6], [7, 8, 9]])).toBe(0);
    expect(determinant([[2, 0, 0, 0], [5, 3, 0, 0], [1, 2, 4, 0], [7, 9, 1, 6]])).toBe(144);
    for (let n = 4; n <= 7; n += 1) {
      const anti = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (i + j === n - 1 ? i + 1 : 0)),
      );
      const sign = Math.pow(-1, (n * (n - 1)) / 2);
      expect(determinant(anti)).toBeCloseTo(sign * factorial(n), 6);
    }
  });

  it('computes minors, cofactors and the checkerboard sign', () => {
    const m = [[3, 1, 4], [1, 5, 9], [2, 6, 5]];
    expect(minor(m, 0, 0)).toBe(5 * 5 - 9 * 6);
    expect(cofactor(m, 0, 1)).toBe(-(1 * 5 - 9 * 2));
    expect(cofactorMatrix(m)).toEqual([
      [-29, 13, -4],
      [19, 7, -16],
      [-11, -23, 14],
    ]);
    expect(determinant(m)).toBe(3 * -29 + 1 * 13 + 4 * -4);
  });

  it('supports the replacement-row/column trick (异乘变零)', () => {
    const m = [
      [1, 1, 1, 1],
      [1, 2, 3, 4],
      [2, 0, 1, 3],
      [3, 1, 0, 2],
    ];
    const d = determinant(m);
    expect(d).not.toBe(0);
    // Replace row 2 by row 1 => determinant 0; cofactor sum with row 1 entries = 0.
    expect(replacedRowDet(m, 1, m[0])).toBe(0);
    expect(cofactorCombination(m, 1, m[0])).toBe(0);
    // Replacing row 1 by itself => D.
    expect(replacedRowDet(m, 0, m[0])).toBe(d);
    expect(cofactorCombination(m, 0, m[0])).toBe(d);
  });

  it('lists the six Leibniz terms of a 3x3 determinant', () => {
    const terms = determinantTerms3([[1, 2, 3], [4, 5, 6], [7, 8, 10]]);
    expect(terms).toHaveLength(6);
    expect(terms.filter((t) => t.sign === 1)).toHaveLength(3);
    expect(terms.reduce((sum, t) => sum + t.sign * t.value, 0)).toBe(-3);
  });

  it('computes tridiagonal determinants via recurrence', () => {
    const seq = tridiagonalSequence(6, 2, 1);
    expect(seq).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (let n = 1; n <= 6; n += 1) {
      expect(determinant(tridiagonalMatrix(n, 2, 1))).toBe(n + 1);
    }
    const seq2 = tridiagonalSequence(5, 3, 1);
    expect(seq2).toEqual([1, 3, 8, 21, 55, 144]);
  });
});

describe('Cramer and rank', () => {
  it('solves a system by Cramer rule', () => {
    const A = [
      [2, 1, -1],
      [1, 3, 2],
      [3, -1, 1],
    ];
    const b = [3, 14, 2];
    const result = cramerSolve(A, b);
    expect(result.status).toBe('unique');
    expect(result.D).toBe(25);
    expect(result.determinants).toEqual([25, 75, 50]);
    expect(result.solution).toEqual([1, 3, 2]);
    expect(determinant(A.map((r, i) => r.map((v, j) => (j === 0 ? b[i] : v))))).toBe(25);
  });

  it('flags singular systems', () => {
    expect(cramerSolve([[1, 2], [2, 4]], [3, 6]).status).toBe('singular');
  });

  it('computes rank by echelon form', () => {
    expect(rank([[1, 2, 3], [2, 4, 6], [0, 1, 1]])).toBe(2);
    expect(rank([[1, 0], [0, 1]])).toBe(2);
    expect(rank([[0, 0], [0, 0]])).toBe(0);
  });
});
