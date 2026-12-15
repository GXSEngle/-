/**
 * Deterministic linear-algebra helpers used by the interactive labs and tests.
 * Matrix convention: array of rows, m[i][j].
 */

export type Matrix = number[][];
export type Vector = number[];

export const EPS = 1e-9;

/** Remove floating-point dust while keeping genuine decimals. */
export function tidy(x: number, digits = 10): number {
  if (!Number.isFinite(x)) return x;
  if (Math.abs(x) < 1e-10) return 0;
  const nearest = Math.round(x);
  if (Math.abs(x - nearest) < 1e-9) return nearest;
  return Number(x.toFixed(digits));
}

/** Compact human-readable number (used in readouts, not for symbolic answers). */
export function fmt(x: number, digits = 4): string {
  const v = tidy(x, digits);
  if (Object.is(v, -0)) return '0';
  if (Number.isInteger(v)) return String(v);
  return String(Number(v.toFixed(digits)));
}

export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('阶乘只对非负整数有定义');
  if (n > 170) return Infinity;
  let out = 1;
  for (let k = 2; k <= n; k += 1) out *= k;
  return out;
}

export function isPermutation(p: number[]): boolean {
  const n = p.length;
  const seen = new Set<number>();
  for (const v of p) {
    if (!Number.isInteger(v) || v < 1 || v > n || seen.has(v)) return false;
    seen.add(v);
  }
  return true;
}

/** All inversion pairs (i < j and p[i] > p[j]); values are returned in order. */
export function inversionPairs(p: number[]): Array<[number, number]> {
  const pairs: Array<[number, number]> = [];
  for (let i = 0; i < p.length; i += 1) {
    for (let j = i + 1; j < p.length; j += 1) {
      if (p[i] > p[j]) pairs.push([p[i], p[j]]);
    }
  }
  return pairs;
}

export function inversionCount(p: number[]): number {
  let count = 0;
  for (let i = 0; i < p.length; i += 1) {
    for (let j = i + 1; j < p.length; j += 1) {
      if (p[i] > p[j]) count += 1;
    }
  }
  return count;
}

export function permutationSign(p: number[]): 1 | -1 {
  return inversionCount(p) % 2 === 0 ? 1 : -1;
}

export function isEvenPermutation(p: number[]): boolean {
  return inversionCount(p) % 2 === 0;
}

/** Generate every permutation of 1..n in lexicographic order (n <= 7). */
export function permutations(n: number): number[][] {
  if (n < 0 || n > 7) throw new Error('仅支持生成 0–7 阶排列');
  const result: number[][] = [];
  const current: number[] = [];
  const used = new Array<boolean>(n + 1).fill(false);
  const backtrack = () => {
    if (current.length === n) {
      result.push([...current]);
      return;
    }
    for (let v = 1; v <= n; v += 1) {
      if (used[v]) continue;
      used[v] = true;
      current.push(v);
      backtrack();
      current.pop();
      used[v] = false;
    }
  };
  backtrack();
  return result;
}

export function assertMatrix(m: Matrix, square = false): void {
  if (!Array.isArray(m) || m.length === 0) throw new Error('矩阵不能为空');
  const cols = m[0].length;
  if (cols === 0 || m.some((row) => row.length !== cols)) throw new Error('矩阵各行长度必须一致');
  if (square && m.length !== cols) throw new Error('需要方阵');
}

export function det2(m: Matrix): number {
  assertMatrix(m);
  if (m.length !== 2 || m[0].length !== 2) throw new Error('det2 需要 2×2 矩阵');
  return tidy(m[0][0] * m[1][1] - m[0][1] * m[1][0]);
}

export function det3(m: Matrix): number {
  assertMatrix(m);
  if (m.length !== 3 || m[0].length !== 3) throw new Error('det3 需要 3×3 矩阵');
  const [a, b, c] = m[0];
  const [d, e, f] = m[1];
  const [g, h, i] = m[2];
  return tidy(
    a * e * i +
      b * f * g +
      c * d * h -
      c * e * g -
      b * d * i -
      a * f * h,
  );
}

/** Determinant by partial-pivoting elimination. Works for any square size. */
export function determinant(m: Matrix): number {
  assertMatrix(m, true);
  const n = m.length;
  if (n === 1) return tidy(m[0][0]);
  if (n === 2) return det2(m);
  if (n === 3) return det3(m);
  const a = m.map((row) => [...row]);
  let det = 1;
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let r = col + 1; r < n; r += 1) {
      if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
    }
    if (Math.abs(a[pivot][col]) < 1e-12) return 0;
    if (pivot !== col) {
      [a[pivot], a[col]] = [a[col], a[pivot]];
      det = -det;
    }
    const pivotValue = a[col][col];
    det *= pivotValue;
    for (let r = col + 1; r < n; r += 1) {
      const factor = a[r][col] / pivotValue;
      if (factor === 0) continue;
      for (let c = col; c < n; c += 1) {
        a[r][c] -= factor * a[col][c];
      }
    }
  }
  return tidy(det);
}

export function minorMatrix(m: Matrix, row: number, col: number): Matrix {
  assertMatrix(m, true);
  return m.filter((_, i) => i !== row).map((r) => r.filter((_, j) => j !== col));
}

/** Minor M_ij (row/col are zero-based here). The empty 0×0 minor is 1. */
export function minor(m: Matrix, row: number, col: number): number {
  const reduced = minorMatrix(m, row, col);
  return reduced.length === 0 ? 1 : determinant(reduced);
}

/** Algebraic cofactor A_ij = (-1)^(i+j) M_ij (zero-based arguments). */
export function cofactor(m: Matrix, row: number, col: number): number {
  return tidy((row + col) % 2 === 0 ? 1 : -1) * minor(m, row, col);
}

export function cofactorMatrix(m: Matrix): Matrix {
  return m.map((row, i) => row.map((_, j) => cofactor(m, i, j)));
}

export function replaceRow(m: Matrix, row: number, values: number[]): Matrix {
  return m.map((r, i) => (i === row ? [...values] : [...r]));
}

export function replaceColumn(m: Matrix, col: number, values: number[]): Matrix {
  return m.map((r, i) => r.map((v, j) => (j === col ? values[i] : v)));
}

/** Sum_j coeffs[j] * A_{row,j}; equals the determinant after replacing that row. */
export function cofactorCombination(m: Matrix, row: number, coeffs: number[]): number {
  assertMatrix(m, true);
  return tidy(coeffs.reduce((sum, c, j) => sum + c * cofactor(m, row, j), 0));
}

/** Replace row `row` by coeffs and take the determinant — the "replacement row" trick. */
export function replacedRowDet(m: Matrix, row: number, coeffs: number[]): number {
  return determinant(replaceRow(m, row, coeffs));
}

export function replacedColumnDet(m: Matrix, col: number, coeffs: number[]): number {
  return determinant(replaceColumn(m, col, coeffs));
}

export interface CramerResult {
  status: 'unique' | 'singular';
  D: number;
  determinants: number[];
  solution: number[] | null;
}

/** Cramer's rule for an n×n system A x = b. */
export function cramerSolve(A: Matrix, b: Vector): CramerResult {
  assertMatrix(A, true);
  if (b.length !== A.length) throw new Error('右端向量长度必须与方程个数一致');
  const D = determinant(A);
  if (Math.abs(D) < 1e-10) {
    return { status: 'singular', D: 0, determinants: A.map(() => 0), solution: null };
  }
  const determinants = A.map((_, j) => determinant(replaceColumn(A, j, b)));
  return {
    status: 'unique',
    D,
    determinants,
    solution: determinants.map((dj) => tidy(dj / D)),
  };
}

/** Build an n×n tridiagonal matrix with given diagonal and off-diagonal entries. */
export function tridiagonalMatrix(n: number, diag: number, offDiag: number): Matrix {
  const m: Matrix = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i += 1) {
    m[i][i] = diag;
    if (i + 1 < n) {
      m[i][i + 1] = offDiag;
      m[i + 1][i] = offDiag;
    }
  }
  return m;
}

/**
 * Leading principal minors D_0..D_n of a tridiagonal matrix.
 * diag / superDiag / subDiag may be constants or arrays (index 0..n-1 for diag,
 * 0..n-2 for the off-diagonals); the default is the symmetric case.
 */
export function tridiagonalSequence(
  n: number,
  diag: number | number[],
  superDiag: number | number[] = 0,
  subDiag: number | number[] = superDiag,
): number[] {
  const at = (v: number | number[], i: number): number => (Array.isArray(v) ? v[i] ?? 0 : v);
  const values: number[] = [1];
  for (let k = 1; k <= n; k += 1) {
    const d = at(diag, k - 1);
    const previous = values[k - 1];
    const before = k >= 2 ? values[k - 2] * at(superDiag, k - 2) * at(subDiag, k - 2) : 0;
    values.push(tidy(d * previous - before));
  }
  return values;
}

/** The 3! Leibniz terms of a 3×3 determinant, in expansion-friendly order. */
export interface Det3Term {
  perm: [number, number, number];
  sign: 1 | -1;
  indices: Array<[number, number]>;
  value: number;
}

export function determinantTerms3(m: Matrix): Det3Term[] {
  assertMatrix(m);
  if (m.length !== 3 || m[0].length !== 3) throw new Error('需要 3×3 矩阵');
  const same: Array<[number, number, number]> = [
    [1, 2, 3],
    [2, 3, 1],
    [3, 1, 2],
  ];
  const opposite: Array<[number, number, number]> = [
    [3, 2, 1],
    [2, 1, 3],
    [1, 3, 2],
  ];
  const toTerm = (perm: [number, number, number]): Det3Term => {
    const indices: Array<[number, number]> = perm.map((pj, i) => [i, pj - 1]);
    const value = indices.reduce((product, [i, j]) => product * m[i][j], 1);
    return { perm, sign: permutationSign(perm), indices, value: tidy(value) };
  };
  return [...same.map(toTerm), ...opposite.map(toTerm)];
}

/** Rank via row echelon form (used by later chapters / verification). */
export function rank(m: Matrix): number {
  if (!Array.isArray(m) || m.length === 0) return 0;
  const a = m.map((row) => [...row]);
  const rows = a.length;
  const cols = a[0].length;
  let r = 0;
  for (let c = 0; c < cols && r < rows; c += 1) {
    let pivot = r;
    for (let i = r + 1; i < rows; i += 1) {
      if (Math.abs(a[i][c]) > Math.abs(a[pivot][c])) pivot = i;
    }
    if (Math.abs(a[pivot][c]) < 1e-10) continue;
    [a[pivot], a[r]] = [a[r], a[pivot]];
    const pv = a[r][c];
    for (let i = r + 1; i < rows; i += 1) {
      const f = a[i][c] / pv;
      if (f === 0) continue;
      for (let j = c; j < cols; j += 1) a[i][j] -= f * a[r][j];
    }
    r += 1;
  }
  return r;
}

/* ====================================================================== */
/*  Matrix algebra (chapter 2)                                            */
/* ====================================================================== */

export function cloneMatrix(m: Matrix): Matrix {
  return m.map((row) => [...row]);
}

export function zeros(rows: number, cols: number): Matrix {
  return Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
}

export function identity(n: number): Matrix {
  const out = zeros(n, n);
  for (let i = 0; i < n; i += 1) out[i][i] = 1;
  return out;
}

export function shape(m: Matrix): { rows: number; cols: number } {
  assertMatrix(m);
  return { rows: m.length, cols: m[0].length };
}

export function canAdd(a: Matrix, b: Matrix): boolean {
  return a.length === b.length && a[0]?.length === b[0]?.length;
}

export function addMatrices(a: Matrix, b: Matrix): Matrix {
  assertMatrix(a);
  assertMatrix(b);
  if (!canAdd(a, b)) throw new Error('只有同型矩阵才能相加');
  return a.map((row, i) => row.map((value, j) => tidy(value + b[i][j])));
}

export function subtractMatrices(a: Matrix, b: Matrix): Matrix {
  assertMatrix(a);
  assertMatrix(b);
  if (!canAdd(a, b)) throw new Error('只有同型矩阵才能相减');
  return a.map((row, i) => row.map((value, j) => tidy(value - b[i][j])));
}

export function scaleMatrix(k: number, m: Matrix): Matrix {
  assertMatrix(m);
  return m.map((row) => row.map((value) => tidy(k * value)));
}

export function negateMatrix(m: Matrix): Matrix {
  return scaleMatrix(-1, m);
}

export function transpose(m: Matrix): Matrix {
  assertMatrix(m);
  const rows = m.length;
  const cols = m[0].length;
  const out: Matrix = Array.from({ length: cols }, () => new Array<number>(rows).fill(0));
  for (let i = 0; i < rows; i += 1) {
    for (let j = 0; j < cols; j += 1) out[j][i] = tidy(m[i][j]);
  }
  return out;
}

export function canMultiply(a: Matrix, b: Matrix): boolean {
  return Array.isArray(a) && Array.isArray(b) && a.length > 0 && b.length > 0 && a[0].length === b.length;
}

export function multiplyMatrices(a: Matrix, b: Matrix): Matrix {
  assertMatrix(a);
  assertMatrix(b);
  if (!canMultiply(a, b)) {
    throw new Error(
      `矩阵乘法维数不匹配：左矩阵为 ${a.length}×${a[0].length}，右矩阵为 ${b.length}×${b[0].length}；左矩阵的列数必须等于右矩阵的行数`,
    );
  }
  const rows = a.length;
  const inner = b.length;
  const cols = b[0].length;
  const out: Matrix = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i += 1) {
    for (let j = 0; j < cols; j += 1) {
      let sum = 0;
      for (let k = 0; k < inner; k += 1) sum += a[i][k] * b[k][j];
      out[i][j] = tidy(sum);
    }
  }
  return out;
}

export function matrixEqual(a: Matrix, b: Matrix, tolerance = 1e-9): boolean {
  if (!canAdd(a, b)) return false;
  return a.every((row, i) =>
    row.every((value, j) => Math.abs(value - b[i][j]) <= tolerance),
  );
}

export function matrixPower(a: Matrix, exponent: number): Matrix {
  assertMatrix(a, true);
  if (!Number.isInteger(exponent) || exponent < 0) throw new Error('矩阵的整数次幂要求指数为非负整数');
  let result = identity(a.length);
  let base = cloneMatrix(a);
  let e = exponent;
  while (e > 0) {
    if (e % 2 === 1) result = multiplyMatrices(result, base);
    e = Math.floor(e / 2);
    if (e > 0) base = multiplyMatrices(base, base);
  }
  return result;
}

/** Cofactor matrix of a square matrix: entry (i,j) = A_ij. */
export function cofactorMatrixSquare(m: Matrix): Matrix {
  assertMatrix(m, true);
  return m.map((row, i) => row.map((_, j) => cofactor(m, i, j)));
}

/**
 * Adjugate (adjoint) matrix A* = (A_ij)^T, where A_ij is the algebraic
 * cofactor. For a 1×1 matrix the convention A* = [1] is used so that
 * A A* = |A| E still holds.
 */
export function adjugate(m: Matrix): Matrix {
  assertMatrix(m, true);
  return transpose(cofactorMatrixSquare(m));
}

/** Matrix inverse via Gauss–Jordan elimination; null when singular. */
export function inverse(m: Matrix): Matrix | null {
  assertMatrix(m, true);
  const n = m.length;
  if (n === 1) return Math.abs(m[0][0]) < 1e-12 ? null : [[tidy(1 / m[0][0])]];
  if (n === 2) {
    const det = det2(m);
    if (Math.abs(det) < 1e-12) return null;
    return [
      [tidy(m[1][1] / det), tidy(-m[0][1] / det)],
      [tidy(-m[1][0] / det), tidy(m[0][0] / det)],
    ];
  }
  const aug: Matrix = m.map((row, i) => [...row, ...identity(n)[i]]);
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let r = col + 1; r < n; r += 1) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[pivot][col])) pivot = r;
    }
    if (Math.abs(aug[pivot][col]) < 1e-10) return null;
    if (pivot !== col) [aug[pivot], aug[col]] = [aug[col], aug[pivot]];
    const pv = aug[col][col];
    aug[col] = aug[col].map((value) => value / pv);
    for (let r = 0; r < n; r += 1) {
      if (r === col) continue;
      const factor = aug[r][col];
      if (Math.abs(factor) < 1e-14) continue;
      aug[r] = aug[r].map((value, c) => value - factor * aug[col][c]);
    }
  }
  return aug.map((row) => row.slice(n).map((value) => tidy(value)));
}

/** Inverse from the adjugate formula A^{-1} = A* / |A|; null if singular. */
export function inverseByAdjugate(m: Matrix): Matrix | null {
  assertMatrix(m, true);
  const det = determinant(m);
  if (Math.abs(det) < 1e-12) return null;
  return adjugate(m).map((row) => row.map((value) => tidy(value / det)));
}

export function verifyInverse(a: Matrix, candidate: Matrix, tolerance = 1e-8): boolean {
  if (!canMultiply(a, candidate) || !canMultiply(candidate, a)) return false;
  return (
    matrixEqual(multiplyMatrices(a, candidate), identity(a.length), tolerance) &&
    matrixEqual(multiplyMatrices(candidate, a), identity(a.length), tolerance)
  );
}

/** Solve A X = B (left multiplication). Returns null when A is singular. */
export function solveLeft(a: Matrix, b: Matrix): Matrix | null {
  const inv = inverse(a);
  if (!inv) return null;
  return multiplyMatrices(inv, b);
}

/** Solve X A = B (right multiplication). Returns null when A is singular. */
export function solveRight(a: Matrix, b: Matrix): Matrix | null {
  const inv = inverse(a);
  if (!inv) return null;
  return multiplyMatrices(b, inv);
}

export type RowOperation =
  | { type: 'swap'; i: number; j: number }
  | { type: 'scale'; i: number; k: number }
  | { type: 'add'; target: number; source: number; k: number };

export function rowOperationLabel(op: RowOperation, oneBased = true): string {
  const offset = oneBased ? 1 : 0;
  if (op.type === 'swap') return `r${op.i + offset} ↔ r${op.j + offset}`;
  if (op.type === 'scale') return `r${op.i + offset} ← ${fmt(op.k)}·r${op.i + offset}`;
  return `r${op.target + offset} ← r${op.target + offset} + ${fmt(op.k)}·r${op.source + offset}`;
}

export function applyRowOperation(m: Matrix, op: RowOperation): Matrix {
  assertMatrix(m);
  const rows = m.length;
  if (op.type === 'swap') {
    if (op.i < 0 || op.j < 0 || op.i >= rows || op.j >= rows || op.i === op.j) {
      throw new Error('行交换需要两个不同的合法行号');
    }
    const next = cloneMatrix(m);
    [next[op.i], next[op.j]] = [next[op.j], next[op.i]];
    return next;
  }
  if (op.type === 'scale') {
    if (op.i < 0 || op.i >= rows) throw new Error('行倍乘的行号越界');
    if (Math.abs(op.k) < 1e-12) throw new Error('行倍乘的系数 k 不能为 0');
    const next = cloneMatrix(m);
    next[op.i] = next[op.i].map((value) => tidy(op.k * value));
    return next;
  }
  if (op.target < 0 || op.source < 0 || op.target >= rows || op.source >= rows || op.target === op.source) {
    throw new Error('倍加操作需要两个不同的合法行号');
  }
  const next = cloneMatrix(m);
  next[op.target] = next[op.target].map((value, j) => tidy(value + op.k * next[op.source][j]));
  return next;
}

/** Elementary matrix corresponding to a row operation (E A performs that operation on A). */
export function elementaryMatrix(op: RowOperation, n: number): Matrix {
  if (!Number.isInteger(n) || n <= 0) throw new Error('阶数必须为正整数');
  const e = identity(n);
  if (op.type === 'swap') {
    if (op.i < 0 || op.j < 0 || op.i >= n || op.j >= n || op.i === op.j) {
      throw new Error('行交换需要两个不同的合法行号');
    }
    [e[op.i], e[op.j]] = [e[op.j], e[op.i]];
    return e;
  }
  if (op.type === 'scale') {
    if (op.i < 0 || op.i >= n) throw new Error('行倍乘的行号越界');
    if (Math.abs(op.k) < 1e-12) throw new Error('行倍乘的系数 k 不能为 0');
    e[op.i][op.i] = tidy(op.k);
    return e;
  }
  if (op.target < 0 || op.source < 0 || op.target >= n || op.source >= n || op.target === op.source) {
    throw new Error('倍加操作需要两个不同的合法行号');
  }
  e[op.target][op.source] = tidy(op.k);
  return e;
}

export interface EchelonResult {
  /** A row-echelon matrix obtained from A by elementary row operations. */
  matrix: Matrix;
  /** Number of nonzero rows (= rank). */
  rank: number;
  /** Zero-based indices of pivot columns. */
  pivots: number[];
  /** Zero-based indices of pivot rows (always 0..rank-1). */
  pivotRows: number[];
  operations: RowOperation[];
}

/**
 * Produce a row-echelon form using partial pivoting. Leading entries are not
 * necessarily normalised to 1 (that is the usual textbook "阶梯形" form).
 */
export function rowEchelonForm(input: Matrix): EchelonResult {
  assertMatrix(input);
  const a = cloneMatrix(input);
  const rows = a.length;
  const cols = a[0].length;
  const pivots: number[] = [];
  const operations: RowOperation[] = [];
  let pivotRow = 0;
  for (let col = 0; col < cols && pivotRow < rows; col += 1) {
    let best = pivotRow;
    for (let r = pivotRow + 1; r < rows; r += 1) {
      if (Math.abs(a[r][col]) > Math.abs(a[best][col])) best = r;
    }
    if (Math.abs(a[best][col]) < 1e-10) continue;
    if (best !== pivotRow) {
      [a[best], a[pivotRow]] = [a[pivotRow], a[best]];
      operations.push({ type: 'swap', i: best, j: pivotRow });
    }
    for (let r = pivotRow + 1; r < rows; r += 1) {
      if (Math.abs(a[r][col]) < 1e-12) continue;
      const k = -a[r][col] / a[pivotRow][col];
      a[r] = a[r].map((value, j) => tidy(value + k * a[pivotRow][j]));
      operations.push({ type: 'add', target: r, source: pivotRow, k: tidy(k) });
    }
    pivots.push(col);
    pivotRow += 1;
  }
  // Clean tiny floating-point residue.
  for (let i = 0; i < rows; i += 1) {
    for (let j = 0; j < cols; j += 1) a[i][j] = tidy(a[i][j], 8);
  }
  return {
    matrix: a,
    rank: pivotRow,
    pivots,
    pivotRows: Array.from({ length: pivotRow }, (_, i) => i),
    operations,
  };
}

/**
 * Textbook row-echelon test: all zero rows at the bottom; in each nonzero row
 * the first nonzero entry (pivot) lies strictly to the right of the pivot in
 * the previous nonzero row.
 */
export function isRowEchelon(m: Matrix, tolerance = 1e-8): boolean {
  if (!Array.isArray(m) || m.length === 0) return true;
  let lastPivot = -1;
  let seenZeroRow = false;
  for (const row of m) {
    let first = -1;
    for (let j = 0; j < row.length; j += 1) {
      if (Math.abs(row[j]) > tolerance) {
        first = j;
        break;
      }
    }
    if (first === -1) {
      seenZeroRow = true;
      continue;
    }
    if (seenZeroRow) return false;
    if (first <= lastPivot) return false;
    lastPivot = first;
  }
  return true;
}

export function isReducedRowEchelon(m: Matrix, tolerance = 1e-8): boolean {
  if (!isRowEchelon(m, tolerance)) return false;
  const rows = m.length;
  const cols = m[0]?.length ?? 0;
  for (let i = 0; i < rows; i += 1) {
    let pivot = -1;
    for (let j = 0; j < cols; j += 1) {
      if (Math.abs(m[i][j]) > tolerance) {
        pivot = j;
        break;
      }
    }
    if (pivot === -1) continue;
    if (Math.abs(m[i][pivot] - 1) > tolerance) return false;
    for (let r = 0; r < rows; r += 1) {
      if (r !== i && Math.abs(m[r][pivot]) > tolerance) return false;
    }
  }
  return true;
}

export function isZeroMatrix(m: Matrix, tolerance = 1e-9): boolean {
  return m.every((row) => row.every((value) => Math.abs(value) <= tolerance));
}

export function isIdentityMatrix(m: Matrix, tolerance = 1e-9): boolean {
  if (m.length !== (m[0]?.length ?? -1)) return false;
  return m.every((row, i) => row.every((value, j) => Math.abs(value - (i === j ? 1 : 0)) <= tolerance));
}

export function isDiagonalMatrix(m: Matrix, tolerance = 1e-9): boolean {
  return m.every((row, i) => row.every((value, j) => i === j || Math.abs(value) <= tolerance));
}

export function isUpperTriangular(m: Matrix, tolerance = 1e-9): boolean {
  return m.every((row, i) => row.every((value, j) => j >= i || Math.abs(value) <= tolerance));
}

export function isLowerTriangular(m: Matrix, tolerance = 1e-9): boolean {
  return m.every((row, i) => row.every((value, j) => j <= i || Math.abs(value) <= tolerance));
}

export function isSymmetricMatrix(m: Matrix, tolerance = 1e-9): boolean {
  if (m.length !== (m[0]?.length ?? -1)) return false;
  return matrixEqual(m, transpose(m), tolerance);
}

/** Applicable matrix-type labels, ordered from most specific to most general. */
export function matrixTypeLabels(m: Matrix): string[] {
  assertMatrix(m);
  const rows = m.length;
  const cols = m[0].length;
  const square = rows === cols;
  const labels: string[] = [];
  if (isZeroMatrix(m)) labels.push('零矩阵');
  if (square && isIdentityMatrix(m)) labels.push('单位矩阵');
  if (square && isDiagonalMatrix(m)) labels.push('对角矩阵');
  if (square && isUpperTriangular(m)) labels.push('上三角矩阵');
  if (square && isLowerTriangular(m)) labels.push('下三角矩阵');
  if (square) labels.push('方阵');
  if (rows === 1) labels.push('行矩阵');
  if (cols === 1) labels.push('列矩阵');
  if (!square && rows > 1 && cols > 1) labels.push('长方矩阵');
  return labels;
}

export function trace(m: Matrix): number {
  assertMatrix(m, true);
  return tidy(m.reduce((sum, row, i) => sum + row[i], 0));
}

export function hadamardProduct(a: Matrix, b: Matrix): Matrix {
  if (!canAdd(a, b)) throw new Error('只有同型矩阵才能做对应元素相乘');
  return a.map((row, i) => row.map((value, j) => tidy(value * b[i][j])));
}
