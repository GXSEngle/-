import { describe, expect, it } from 'vitest';
import {
  addMatrices,
  adjugate,
  applyRowOperation,
  canMultiply,
  cofactorMatrixSquare,
  determinant,
  elementaryMatrix,
  identity,
  inverse,
  inverseByAdjugate,
  isDiagonalMatrix,
  isIdentityMatrix,
  isLowerTriangular,
  isReducedRowEchelon,
  isRowEchelon,
  isSymmetricMatrix,
  isUpperTriangular,
  isZeroMatrix,
  matrixEqual,
  matrixPower,
  matrixTypeLabels,
  multiplyMatrices,
  rank,
  rowEchelonForm,
  scaleMatrix,
  solveLeft,
  solveRight,
  subtractMatrices,
  trace,
  transpose,
  verifyInverse,
  type Matrix,
} from './math';

const A3: Matrix = [
  [1, 2, 3],
  [0, 1, 4],
  [5, 6, 0],
];

describe('matrix addition, scalar multiplication and transpose', () => {
  it('adds/subtracts same-shape matrices and rejects mismatches', () => {
    expect(addMatrices([[1, 2], [3, 4]], [[5, 6], [7, 8]])).toEqual([[6, 8], [10, 12]]);
    expect(subtractMatrices([[5, 6], [7, 8]], [[1, 2], [3, 4]])).toEqual([[4, 4], [4, 4]]);
    expect(scaleMatrix(3, [[1, -2], [0, 4]])).toEqual([[3, -6], [0, 12]]);
    expect(() => addMatrices([[1, 2]], [[1], [2]])).toThrow();
  });

  it('transposes rectangular matrices and is an involution', () => {
    const m = [[1, 2, 3], [4, 5, 6]];
    expect(transpose(m)).toEqual([[1, 4], [2, 5], [3, 6]]);
    expect(transpose(transpose(m))).toEqual(m);
    expect(transpose([[1], [2], [3]])).toEqual([[1, 2, 3]]);
  });

  it('satisfies (A+B)^T=A^T+B^T and (kA)^T=kA^T', () => {
    const a = [[1, 2, 3], [4, 5, 6]];
    const b = [[6, 5, 4], [3, 2, 1]];
    expect(transpose(addMatrices(a, b))).toEqual(addMatrices(transpose(a), transpose(b)));
    expect(transpose(scaleMatrix(2, a))).toEqual(scaleMatrix(2, transpose(a)));
  });
});

describe('matrix multiplication', () => {
  it('multiplies compatible matrices and enforces dimension matching', () => {
    const a = [[1, 2], [3, 4]];
    const b = [[2, 0], [1, 3]];
    expect(multiplyMatrices(a, b)).toEqual([[4, 6], [10, 12]]);
    expect(multiplyMatrices(b, a)).toEqual([[2, 4], [10, 14]]);
    expect(multiplyMatrices(a, b)).not.toEqual(multiplyMatrices(b, a));
    expect(multiplyMatrices([[1, 2, 3]], [[1], [2], [3]])).toEqual([[14]]);
    expect(multiplyMatrices([[1], [2]], [[3, 4]])).toEqual([[3, 4], [6, 8]]);
    expect(canMultiply([[1, 2]], [[3], [4]])).toBe(true);
    expect(canMultiply([[1, 2]], [[3, 4]])).toBe(false);
    expect(() => multiplyMatrices([[1, 2]], [[3, 4]])).toThrow(/维数/);
  });

  it('has identity as two-sided unit and is associative', () => {
    const a = [[1, 2], [3, 4]];
    expect(multiplyMatrices(a, identity(2))).toEqual(a);
    expect(multiplyMatrices(identity(2), a)).toEqual(a);
    const b = [[2, 0], [1, 3]];
    const c = [[0, 1], [2, 1]];
    expect(matrixEqual(multiplyMatrices(multiplyMatrices(a, b), c), multiplyMatrices(a, multiplyMatrices(b, c)))).toBe(true);
  });

  it('does not satisfy cancellation and has zero divisors', () => {
    const a = [[1, 0], [0, 0]];
    const b = [[0, 0], [0, 1]];
    expect(multiplyMatrices(a, b)).toEqual([[0, 0], [0, 0]]);
    expect(a).not.toEqual([[0, 0], [0, 0]]);
    expect(b).not.toEqual([[0, 0], [0, 0]]);
    const c = [[1, 2], [2, 4]];
    const d = [[2, -4], [-1, 2]];
    expect(multiplyMatrices(c, d)).toEqual([[0, 0], [0, 0]]);
  });

  it('transposes products in reverse order: (AB)^T=B^T A^T', () => {
    const a = [[1, 2, 3], [4, 5, 6]];
    const b = [[7, 8], [9, 10], [11, 12]];
    expect(transpose(multiplyMatrices(a, b))).toEqual(multiplyMatrices(transpose(b), transpose(a)));
  });

  it('powers a square matrix and a rank-one matrix', () => {
    expect(matrixPower([[1, 1], [0, 1]], 5)).toEqual([[1, 5], [0, 1]]);
    expect(matrixPower([[2, 0], [0, 3]], 0)).toEqual([[1, 0], [0, 1]]);
    const alpha = [[1], [2]];
    const betaT = [[1, 2]];
    const a = multiplyMatrices(alpha, betaT);
    expect(a).toEqual([[1, 2], [2, 4]]);
    expect(matrixPower(a, 2)).toEqual(scaleMatrix(5, a));
    expect(matrixPower(a, 3)).toEqual(scaleMatrix(25, a));
  });
});

describe('inverse and adjugate', () => {
  it('computes the 2x2 inverse formula', () => {
    expect(inverse([[2, 1], [1, 1]])).toEqual([[1, -1], [-1, 2]]);
    expect(inverse([[1, 2], [3, 4]])).toEqual([[-2, 1], [1.5, -0.5]]);
    expect(inverse([[1, 2], [2, 4]])).toBeNull();
  });

  it('builds adjugate as the transpose of the cofactor matrix', () => {
    expect(cofactorMatrixSquare(A3)).toEqual([
      [-24, 20, -5],
      [18, -15, 4],
      [5, -4, 1],
    ]);
    expect(adjugate(A3)).toEqual([
      [-24, 18, 5],
      [20, -15, -4],
      [-5, 4, 1],
    ]);
    expect(determinant(A3)).toBe(1);
    expect(adjugate([[1, 2], [3, 4]])).toEqual([[4, -2], [-3, 1]]);
    expect(adjugate([[7]])).toEqual([[1]]);
  });

  it('satisfies AA* = A*A = |A|E', () => {
    for (const m of [A3, [[2, 1], [1, 1]], [[1, 2], [2, 4]], [[2, 0, 1], [1, 3, 2], [0, 1, 1]]]) {
      const d = determinant(m);
      const star = adjugate(m);
      const expected = scaleMatrix(d, identity(m.length));
      expect(matrixEqual(multiplyMatrices(m, star), expected, 1e-8)).toBe(true);
      expect(matrixEqual(multiplyMatrices(star, m), expected, 1e-8)).toBe(true);
    }
  });

  it('computes inverses by adjugate and by Gauss-Jordan; they agree', () => {
    for (const m of [A3, [[2, 1], [1, 1]], [[2, 0, 1], [1, 3, 2], [0, 1, 1]], [[1, 0, 2, 0], [0, 1, 0, 2], [2, 0, 1, 0], [0, 2, 0, 1]]]) {
      const gauss = inverse(m);
      const adj = inverseByAdjugate(m);
      expect(gauss).not.toBeNull();
      expect(adj).not.toBeNull();
      if (gauss && adj) {
        expect(matrixEqual(gauss, adj, 1e-8)).toBe(true);
        expect(verifyInverse(m, gauss)).toBe(true);
      }
    }
    expect(inverse([[1, 2, 3], [2, 4, 6], [0, 1, 1]])).toBeNull();
  });

  it('uses inverted order for products: (AB)^{-1}=B^{-1}A^{-1}', () => {
    const a = [[2, 1], [1, 1]];
    const b = [[1, 2], [0, 1]];
    const invA = inverse(a)!;
    const invB = inverse(b)!;
    expect(matrixEqual(inverse(multiplyMatrices(a, b))!, multiplyMatrices(invB, invA))).toBe(true);
  });

  it('solves AX=B and XA=B when possible', () => {
    const a = [[2, 1], [1, 1]];
    const b = [[1, 0], [0, 1]];
    expect(solveLeft(a, b)).toEqual(inverse(a));
    expect(solveRight(a, b)).toEqual(inverse(a));
    expect(solveLeft([[1, 2], [2, 4]], b)).toBeNull();
  });

  it('matches determinant identities for products, inverses and adjugates', () => {
    const a = [[2, 1], [1, 3]];
    const b = [[1, 2], [0, 4]];
    expect(determinant(multiplyMatrices(a, b))).toBe(determinant(a) * determinant(b));
    expect(determinant(inverse(a)!)).toBeCloseTo(1 / determinant(a), 10);
    for (const m of [A3, [[2, 0, 1], [1, 3, 2], [0, 1, 1]], [[2, 1], [1, 3]]]) {
      const n = m.length;
      expect(determinant(adjugate(m))).toBeCloseTo(Math.pow(determinant(m), n - 1), 8);
    }
    expect(determinant([[0, 1, 2], [3, 4, 5], [6, 7, 8]])).toBe(0);
    expect(determinant(adjugate([[0, 1, 2], [3, 4, 5], [6, 7, 8]]))).toBe(0);
  });
});

describe('row operations, echelon form and rank', () => {
  it('applies row operations and builds matching elementary matrices', () => {
    const m = [[1, 2, 3], [4, 5, 6], [7, 8, 10]];
    const ops = [
      { type: 'swap' as const, i: 0, j: 2 },
      { type: 'scale' as const, i: 1, k: -2 },
      { type: 'add' as const, target: 2, source: 0, k: 3 },
    ];
    for (const op of ops) {
      const e = elementaryMatrix(op, 3);
      expect(multiplyMatrices(e, m)).toEqual(applyRowOperation(m, op));
    }
    expect(() => applyRowOperation(m, { type: 'scale', i: 0, k: 0 })).toThrow();
    expect(() => applyRowOperation(m, { type: 'swap', i: 1, j: 1 })).toThrow();
    expect(() => applyRowOperation(m, { type: 'add', target: 1, source: 1, k: 2 })).toThrow();
  });

  it('recognizes echelon forms', () => {
    expect(isRowEchelon([[1, 2, 3], [0, 0, 4], [0, 0, 0]])).toBe(true);
    expect(isRowEchelon([[0, 1], [1, 0]])).toBe(false);
    expect(isRowEchelon([[0, 0], [0, 0]])).toBe(true);
    expect(isRowEchelon([[1, 2], [0, 0], [0, 1]])).toBe(false);
    expect(isReducedRowEchelon([[1, 0, 2], [0, 1, 3], [0, 0, 0]])).toBe(true);
    expect(isReducedRowEchelon([[1, 0, 2], [0, 2, 3], [0, 0, 0]])).toBe(false);
  });

  it('produces echelon forms whose nonzero rows count the rank', () => {
    const cases: Matrix[] = [
      [[1, 2, 3], [2, 4, 6], [0, 1, 1]],
      [[1, 2, 3, 4], [2, 4, 6, 8], [1, 1, 1, 1]],
      [[0, 0, 0], [0, 0, 0]],
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
      [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
    ];
    for (const m of cases) {
      const e = rowEchelonForm(m);
      expect(e.rank).toBe(rank(m));
      expect(isRowEchelon(e.matrix)).toBe(true);
      expect(rank(e.matrix)).toBe(e.rank);
      expect(e.matrix.filter((row) => row.some((v) => Math.abs(v) > 1e-8))).toHaveLength(e.rank);
    }
  });

  it('computes rank of parameter-dependent matrices', () => {
    for (const a of [-3, -2, 0, 2, 5]) {
      const m = [[1, 1, 1], [1, a, 1], [1, 1, a]];
      expect(rank(m)).toBe(a === 1 ? 1 : 3);
      const m2 = [[1, 2, 3], [2, 4, 6], [1, 1, a]];
      expect(rank(m2)).toBe(2);
    }
    expect(rank([[1, 1, 1], [1, 1, 1], [1, 1, 1]])).toBe(1);
  });

  it('preserves rank under elementary row operations', () => {
    const m = [[1, 2, 3, 4], [2, 4, 6, 8], [1, 1, 1, 1], [0, 1, 2, 3]];
    const r = rank(m);
    const ops = [
      { type: 'swap' as const, i: 0, j: 2 },
      { type: 'scale' as const, i: 1, k: 0.5 },
      { type: 'add' as const, target: 2, source: 0, k: -2 },
    ];
    let current = m;
    for (const op of ops) {
      current = applyRowOperation(current, op);
      expect(rank(current)).toBe(r);
    }
  });

  it('identifies matrix types', () => {
    expect(isZeroMatrix([[0, 0], [0, 0]])).toBe(true);
    expect(isIdentityMatrix(identity(3))).toBe(true);
    expect(isDiagonalMatrix([[2, 0], [0, 1]])).toBe(true);
    expect(isUpperTriangular([[1, 2], [0, 3]])).toBe(true);
    expect(isLowerTriangular([[1, 0], [2, 3]])).toBe(true);
    expect(isSymmetricMatrix([[1, 2], [2, 3]])).toBe(true);
    expect(matrixTypeLabels([[0, 0], [0, 0]])).toEqual(
      expect.arrayContaining(['零矩阵', '对角矩阵', '上三角矩阵', '下三角矩阵', '方阵']),
    );
    expect(matrixTypeLabels(identity(2))).toEqual(expect.arrayContaining(['单位矩阵', '对角矩阵', '方阵']));
    expect(matrixTypeLabels([[1, 2, 3]])).toEqual(expect.arrayContaining(['行矩阵']));
    expect(matrixTypeLabels([[1], [2], [3]])).toEqual(expect.arrayContaining(['列矩阵']));
    expect(matrixTypeLabels([[1, 2], [3, 4]])).toContain('方阵');
    expect(trace(A3)).toBe(2);
  });
});
