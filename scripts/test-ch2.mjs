/**
 * Chapter 2 browser QA: page structure, interactive labs, practice layout,
 * timed exam scoring (auto + self-assessment), and mobile layout.
 * Prerequisite: pnpm dev at http://127.0.0.1:5173.
 */
import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const errors = [];
const page = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

let failed = 0;
function assert(condition, label, extra = '') {
  if (condition) console.log(`PASS: ${label}${extra ? ` (${extra})` : ''}`);
  else { failed += 1; console.error(`FAIL: ${label}${extra ? ` (${extra})` : ''}`); }
}

// ---------- 1. chapter page ----------
await page.goto('http://127.0.0.1:5173/chapter/2', { waitUntil: 'networkidle' });
await page.waitForTimeout(1600);
assert((await page.locator('h1').first().innerText()) === '矩阵', 'chapter 2 h1 is 矩阵');
assert((await page.locator('.book-section').count()) === 6, 'six sections rendered');
assert((await page.locator('.lab-frame').count()) === 9, 'nine interactive labs rendered');
assert((await page.locator('.example-block').count()) === 43, 'worked examples 2.1–2.43 rendered');
assert((await page.locator('.quiz-block').count()) >= 6, 'in-section quizzes rendered');
assert((await page.locator('.katex-error').count()) === 0, 'no KaTeX errors on chapter page');
assert(errors.length === 0, 'no console/page errors on chapter page', errors.slice(0, 3).join(' | '));

// lab core interactions
const labs = page.locator('.lab-frame');
// 2.1 matrix types
await labs.nth(0).getByRole('button', { name: '零矩阵', exact: true }).click();
let text = (await labs.nth(0).innerText()).replace(/\s+/g, ' ');
assert(/零矩阵/.test(text) && /3×3/.test(text), 'lab 2.1 preset shows zero matrix and order');
// 2.3 multiplication step + mismatch
await labs.nth(2).getByRole('button', { name: /不匹配/ }).click();
text = (await labs.nth(2).innerText()).replace(/\s+/g, ' ');
assert(/维数|不匹配|无法相乘|没有定义/.test(text), 'lab 2.3 explains dimension mismatch');
await labs.nth(2).getByRole('button', { name: /2×2 · 2×2/ }).click();
// 2.4 non-commutativity presets
await labs.nth(3).getByRole('button', { name: 'AB ≠ BA' }).click();
text = (await labs.nth(3).innerText()).replace(/\s+/g, ' ');
assert(/不相等|不相等|≠/.test(text), 'lab 2.4 shows AB≠BA for default counterexample');
await labs.nth(3).getByRole('button', { name: 'B = E' }).click();
text = (await labs.nth(3).innerText()).replace(/\s+/g, ' ');
assert(/相等|AB = BA/.test(text), 'lab 2.4 shows AB=BA when B=E');
// 2.5 inverse singular vs invertible
await labs.nth(4).getByRole('button', { name: /奇异/ }).click();
text = (await labs.nth(4).innerText()).replace(/\s+/g, ' ');
assert(/不可逆/.test(text), 'lab 2.5 shows singular warning');
await labs.nth(4).getByRole('button', { name: '可逆整数' }).click();
text = (await labs.nth(4).innerText()).replace(/\s+/g, ' ');
assert(/可逆/.test(text) && /A⁻¹/.test(text), 'lab 2.5 shows invertible matrix and inverse');
// 2.6 adjugate generation
await labs.nth(5).getByRole('button', { name: '全部显示' }).click();
await labs.nth(5).getByRole('button', { name: /转置，得到 A\*/ }).click();
text = (await labs.nth(5).innerText()).replace(/\s+/g, ' ');
assert(/A\*/.test(text) && /验证/.test(text), 'lab 2.6 generates adjugate and verification');
// 2.7 block transpose
await labs.nth(6).getByRole('button', { name: '分块转置', exact: true }).click();
text = (await labs.nth(6).innerText()).replace(/\s+/g, ' ');
assert(/转置/.test(text), 'lab 2.7 switches to block transpose');
// 2.8 rank undo/redo
await labs.nth(7).getByRole('button', { name: /秩 2/ }).click();
await labs.nth(7).getByRole('button', { name: '交换两行' }).click();
await labs.nth(7).getByRole('button', { name: '执行行变换' }).click();
await labs.nth(7).getByRole('button', { name: '撤销' }).click();
assert((await labs.nth(7).getByRole('button', { name: '重做' }).isEnabled()), 'lab 2.8 undo enables redo');
// 2.9 row-ops inverse
text = (await labs.nth(8).innerText()).replace(/\s+/g, ' ');
assert(/\[A \| E\]|A∣E|增广/.test(text), 'lab 2.9 shows [A|E] augment');
await labs.nth(8).getByRole('button', { name: '执行行变换' }).click();
text = (await labs.nth(8).innerText()).replace(/\s+/g, ' ');
assert(/初等矩阵|Eop|E op/.test(text), 'lab 2.9 logs an elementary matrix');
assert(errors.length === 0, 'no console/page errors after lab interactions', errors.slice(0, 3).join(' | '));

// ---------- 2. practice page ----------
const p2 = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
const perrors = [];
p2.on('console', (m) => { if (m.type() === 'error') perrors.push(m.text()); });
p2.on('pageerror', (e) => perrors.push(String(e)));
await p2.goto('http://127.0.0.1:5173/chapter/2/practice', { waitUntil: 'networkidle' });
await p2.waitForTimeout(1000);
assert((await p2.locator('.question-view').count()) === 17, 'practice has 17 auto-graded questions');
assert((await p2.locator('.written-question').count()) === 3, 'practice has 3 written questions');
const written = p2.locator('.written-question').first();
assert((await written.locator('.written-solution, .written-answer, .solution').count()) === 0, 'written solution hidden before reveal');
await written.getByRole('button', { name: /我已写完/ }).click();
await p2.waitForTimeout(300);
assert((await written.locator('.written-solution, .written-answer, .solution').count()) > 0, 'written solution revealed after click');
assert(perrors.length === 0, 'no console/page errors on practice page');

// ---------- 3. exam page: scoring ----------
const e2 = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
const eerrors = [];
e2.on('console', (m) => { if (m.type() === 'error') eerrors.push(m.text()); });
e2.on('pageerror', (e) => eerrors.push(String(e)));
await e2.goto('http://127.0.0.1:5173/chapter/2/exam', { waitUntil: 'networkidle' });
await e2.waitForTimeout(1200);
const qs = e2.locator('.te-question');
assert((await qs.count()) === 18, 'exam has 18 questions');
assert(/120:00/.test(await e2.locator('.te-timer').innerText()), 'exam timer starts at 120:00');
assert((await e2.locator('.te-feedback').count()) === 0, 'no explanations before submitting');
// answer a subset: C1(4) F1(4) F2(4) F4(4) F5(4) K1(8) K3(8) K4(8) Z1(5) = 49 auto
await qs.nth(0).locator('.te-options .option-item').nth(2).click();
await qs.nth(7).locator('.te-blank-input').nth(0).fill('4');
await qs.nth(7).locator('.te-blank-input').nth(1).fill('-1/2');
await qs.nth(8).locator('input').fill('-2');
await qs.nth(10).locator('input').fill('-6');
let inputs = qs.nth(11).locator('.matrix-editor input');
for (const [i, v] of [[0, '5'], [1, '-2'], [2, '-2'], [3, '1']]) await inputs.nth(i).fill(v);
for (const [idx, vals] of [[12, ['5', '11', '3', '5', '5', '3', '11', '5']], [15, ['3', '3', '3', '-3']]]) {
  const ins = qs.nth(idx).locator('.matrix-editor input');
  for (let i = 0; i < vals.length; i += 1) await ins.nth(i).fill(vals[i]);
}
await qs.nth(14).locator('.te-blank-input').nth(0).fill('2');
await qs.nth(14).locator('.te-blank-input').nth(1).fill('3');
const z1ins = qs.nth(16).locator('input');
await z1ins.nth(0).fill('729');
await z1ins.nth(1).fill('0');
await e2.getByRole('button', { name: '交卷', exact: true }).click();
await e2.waitForTimeout(300);
assert((await e2.locator('.te-confirm-panel').count()) === 1, 'unanswered questions trigger confirmation dialog');
await e2.getByRole('button', { name: '确认交卷' }).click();
await e2.waitForTimeout(600);
let summary = (await e2.locator('.te-summary').innerText()).replace(/\s+/g, ' ');
assert(/49\s*\/\s*100/.test(summary), 'auto score is 49/100 before self-assessment', summary.slice(0, 80));
assert(/自动判分\s*49\s*\/\s*90/.test(summary), 'auto part is 49/90');
assert(/自评\s*0\s*\/\s*10/.test(summary), 'self part is 0/10 before self-score');
assert((await e2.locator('.te-feedback').count()) >= 18, 'all explanations revealed after submission');
// self-assess Z1 with 5
await e2.locator('.te-question').nth(16).locator('.te-self-btn').nth(5).click();
await e2.waitForTimeout(300);
summary = (await e2.locator('.te-summary').innerText()).replace(/\s+/g, ' ');
assert(/54\s*\/\s*100/.test(summary), 'self score 5 updates total to 54/100', summary.slice(0, 80));
assert(/自评\s*5\s*\/\s*10/.test(summary), 'self score shown as 5/10');
assert(eerrors.length === 0, 'no console/page errors on exam page', eerrors.slice(0, 3).join(' | '));
// reset
await e2.getByRole('button', { name: /重新开始一次/ }).click();
await e2.waitForTimeout(300);
assert((await e2.locator('.te-summary').count()) === 0, 'reset clears score summary');
assert(/120:00/.test(await e2.locator('.te-timer').innerText()), 'reset restores 120:00 timer');

// ---------- 4. mobile layout ----------
for (const width of [390, 360]) {
  const m = await browser.newPage({ viewport: { width, height: 820 }, isMobile: true, hasTouch: true });
  const merrors = [];
  m.on('console', (msg) => { if (msg.type() === 'error') merrors.push(msg.text()); });
  m.on('pageerror', (e) => merrors.push(String(e)));
  await m.goto('http://127.0.0.1:5173/chapter/2', { waitUntil: 'networkidle' });
  await m.waitForTimeout(1200);
  const metrics = await m.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    labs: document.querySelectorAll('.lab-frame').length,
  }));
  assert(metrics.sw <= metrics.cw + 3, `${width}px chapter page has no page-level overflow`, `${metrics.sw}/${metrics.cw}`);
  assert(metrics.labs === 9, `${width}px all nine labs present`);
  assert(merrors.length === 0, `${width}px no console errors on chapter page`);
  await m.goto('http://127.0.0.1:5173/chapter/2/exam', { waitUntil: 'networkidle' });
  await m.waitForTimeout(800);
  const m2 = await m.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  assert(m2.sw <= m2.cw + 3, `${width}px exam page has no page-level overflow`, `${m2.sw}/${m2.cw}`);
  await m.close();
}

await browser.close();
if (failed) { console.error(`\n${failed} assertion(s) failed.`); process.exit(1); }
console.log('\nAll chapter-2 browser QA passed.');
