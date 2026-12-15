/**
 * Deterministic answer checking. No eval(), no network, no model calls.
 * Numeric answers may be decimals or fractions; expression answers are tested
 * at several integer values of n, so algebraically equivalent forms are accepted.
 */

export interface EvalResult {
  ok: boolean;
  value?: number;
  error?: string;
}

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; name: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' };

function normalizeInput(raw: string): string {
  return raw
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[Ａ-Ｚａ-ｚ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[＋]/g, '+')
    .replace(/[－−–—]/g, '-')
    .replace(/[×·⋅]/g, '*')
    .replace(/[÷／]/g, '/')
    .replace(/[（{]/g, '(')
    .replace(/[）}]/g, ')')
    .replace(/[！]/g, '!')
    .replace(/[＾]/g, '^')
    .replace(/[，]/g, ',')
    .replace(/\*\*/g, '^')
    .replace(/\\cdot|\\times/g, '*')
    .replace(/\\div/g, '/')
    .replace(/\$/g, '')
    .replace(/\\,|\\;|\\!/g, '')
    .replace(/\s+/g, '')
    .trim();
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/[0-9.]/.test(ch)) {
      const match = input.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
      if (!match) throw new Error('数字格式有误');
      const value = Number(match[0]);
      if (!Number.isFinite(value)) throw new Error('数字格式有误');
      tokens.push({ type: 'num', value });
      i += match[0].length;
      continue;
    }
    if (/[A-Za-z]/.test(ch)) {
      const match = input.slice(i).match(/^[A-Za-z]+/);
      const name = match![0].toLowerCase();
      if (name !== 'n') throw new Error(`只支持变量 n，无法识别「${match![0]}」`);
      tokens.push({ type: 'ident', name: 'n' });
      i += match![0].length;
      continue;
    }
    if ('+-*/^!'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i += 1;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i += 1;
      continue;
    }
    throw new Error(`无法识别字符「${ch}」`);
  }
  return tokens;
}

class Parser {
  private pos = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly variables: Record<string, number>,
  ) {}

  parse(): number {
    if (this.tokens.length === 0) throw new Error('请先填写表达式');
    const value = this.parseExpression();
    if (this.pos < this.tokens.length) throw new Error('表达式中有多余内容');
    return value;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private isOp(value: string): boolean {
    const token = this.peek();
    return token?.type === 'op' && token.value === value;
  }

  private parseExpression(): number {
    let value = this.parseTerm();
    while (this.isOp('+') || this.isOp('-')) {
      const op = (this.tokens[this.pos] as { type: 'op'; value: string }).value;
      this.pos += 1;
      const right = this.parseTerm();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }

  private parseTerm(): number {
    let value = this.parseUnary();
    for (;;) {
      if (this.isOp('*') || this.isOp('/')) {
        const op = (this.tokens[this.pos] as { type: 'op'; value: string }).value;
        this.pos += 1;
        const right = this.parseUnary();
        if (op === '*') {
          value *= right;
        } else {
          if (Math.abs(right) < 1e-15) throw new Error('除数不能为 0');
          value /= right;
        }
        continue;
      }
      const next = this.peek();
      if (
        next &&
        (next.type === 'num' || next.type === 'ident' || next.type === 'lparen')
      ) {
        // Implicit multiplication: 2n, n(n-1), (n-1)(n-2)
        value *= this.parseUnary();
        continue;
      }
      break;
    }
    return value;
  }

  private parseUnary(): number {
    if (this.isOp('+')) {
      this.pos += 1;
      return this.parseUnary();
    }
    if (this.isOp('-')) {
      this.pos += 1;
      return -this.parseUnary();
    }
    return this.parsePower();
  }

  private parsePower(): number {
    const base = this.parsePostfix();
    if (this.isOp('^')) {
      this.pos += 1;
      const exponent = this.parseUnary();
      if (!Number.isFinite(exponent) || Math.abs(exponent) > 512) {
        throw new Error('指数过大');
      }
      const value = base ** exponent;
      if (!Number.isFinite(value)) throw new Error('幂运算结果无定义');
      return value;
    }
    return base;
  }

  private parsePostfix(): number {
    let value = this.parsePrimary();
    while (this.isOp('!')) {
      this.pos += 1;
      if (!Number.isInteger(value) || value < 0 || value > 170) {
        throw new Error('阶乘只对 0–170 的整数有定义');
      }
      let result = 1;
      for (let k = 2; k <= value; k += 1) result *= k;
      value = result;
    }
    return value;
  }

  private parsePrimary(): number {
    const token = this.peek();
    if (!token) throw new Error('表达式不完整');
    if (token.type === 'num') {
      this.pos += 1;
      return token.value;
    }
    if (token.type === 'ident') {
      this.pos += 1;
      if (!(token.name in this.variables)) {
        throw new Error(`表达式中出现了未知变量「${token.name}」`);
      }
      return this.variables[token.name];
    }
    if (token.type === 'lparen') {
      this.pos += 1;
      const value = this.parseExpression();
      if (this.peek()?.type !== 'rparen') throw new Error('括号不匹配');
      this.pos += 1;
      return value;
    }
    throw new Error('表达式不完整');
  }
}

/** Safely evaluate an arithmetic expression with the single variable n. */
export function evaluateExpression(raw: string, n = 1): EvalResult {
  try {
    const normalized = normalizeInput(raw);
    if (!normalized) return { ok: false, error: '请先填写表达式' };
    const tokens = tokenize(normalized);
    const value = new Parser(tokens, { n }).parse();
    if (!Number.isFinite(value)) return { ok: false, error: '表达式的结果无定义' };
    return { ok: true, value };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : '表达式无法识别' };
  }
}

export interface NumericParse {
  ok: boolean;
  value?: number;
  error?: string;
}

/** Parse a numeric answer: integers, decimals, fractions such as -3/4. */
export function parseNumericAnswer(raw: string): NumericParse {
  const normalized = normalizeInput(raw);
  if (!normalized) return { ok: false, error: '请先填写答案' };
  if (/[A-Za-z]/.test(normalized)) return { ok: false, error: '请填写数值，不要包含字母' };
  const evaluated = evaluateExpression(normalized, 0);
  if (!evaluated.ok) return { ok: false, error: evaluated.error ?? '数值格式有误' };
  return { ok: true, value: evaluated.value };
}

export function numbersMatch(actual: number, expected: number, tolerance = 1e-6): boolean {
  const difference = Math.abs(actual - expected);
  return difference <= Math.max(tolerance, Math.abs(expected) * 1e-7);
}

export interface ExpressionGrade {
  correct: boolean;
  error?: string;
}

const DEFAULT_SAMPLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/**
 * Grade a closed-form expression in n by comparing values on several sample
 * points. Equivalent forms such as n(n-1), n^2-n and (n-1)n are all accepted.
 */
export function gradeExpression(
  raw: string,
  expected: string,
  samples: number[] = DEFAULT_SAMPLES,
): ExpressionGrade {
  const normalized = normalizeInput(raw);
  if (!normalized) return { correct: false, error: '请先填写表达式' };
  let compared = 0;
  let firstError: string | undefined;
  let hasValue = false;
  for (const n of samples) {
    const target = evaluateExpression(expected, n);
    if (!target.ok || target.value === undefined) continue;
    const candidate = evaluateExpression(normalized, n);
    if (!candidate.ok || candidate.value === undefined) {
      if (!firstError) firstError = candidate.error ?? '表达式无法计算';
      else if (candidate.error) firstError = candidate.error;
      // Undefined at one point may mean a domain issue rather than a wrong formula.
      if (candidate.error && /无法识别|不完整|括号|只有|只支持/.test(candidate.error)) {
        return { correct: false, error: candidate.error };
      }
      compared += 1;
      continue;
    }
    compared += 1;
    if (!numbersMatch(candidate.value, target.value, 1e-6)) {
      return { correct: false, error: '这个表达式在测试点上与正确答案不相等' };
    }
    hasValue = true;
  }
  if (compared < 2 || !hasValue) {
    return { correct: false, error: firstError ?? '表达式在测试点上无定义，请检查写法' };
  }
  return { correct: true };
}

export function isExpressionValid(raw: string): boolean {
  return evaluateExpression(raw, 3).ok;
}
