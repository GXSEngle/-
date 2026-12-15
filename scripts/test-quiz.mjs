import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); page.on('pageerror',e=>errs.push(String(e)));
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const quiz = page.locator('.quiz-block').first();
await quiz.scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
const assert = (c, m) => { console.log((c?'PASS: ':'FAIL: ') + m); if (!c) process.exitCode = 1; };
const feedbackTitle = async () => (await quiz.locator('.feedback-title').innerText()).trim();

// Q1 numeric: empty -> error, wrong -> retry -> correct
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(200);
assert((await quiz.locator('.question-input-error').count()) > 0, 'empty submit shows validation error and does not reveal answer');
assert((await quiz.locator('.quiz-explanation').count()) === 0, 'no explanation before submit');
await quiz.locator('.answer-input').fill('6');
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle()).includes('还没有答对'), `wrong answer feedback (got ${await feedbackTitle()})`);
assert((await quiz.locator('.quiz-explanation').count()) === 1, 'wrong answer auto-shows key steps');
assert((await quiz.locator('.feedback-answer').innerText()).includes('7'), 'feedback shows correct answer 7');
assert((await quiz.locator('.quiz-pitfall').count()) === 1, 'wrong answer shows pitfall');
await quiz.getByRole('button', { name: /重新作答/ }).click();
await page.waitForTimeout(200);
await quiz.locator('.answer-input').fill('7');
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle()).includes('第 2 次尝试成功'), `retry correct shows attempt count (got ${await feedbackTitle()})`);
await quiz.getByRole('button', { name: /下一题/ }).click();
await page.waitForTimeout(350);

// Q2 expression
let prompt = await quiz.locator('.question-prompt').innerText();
assert(prompt.includes('逆序数用 n 表示'), 'Q2 expression loaded');
await quiz.locator('.answer-input').fill('n(n-1)/2');
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle()).includes('回答正确'), `expression n(n-1)/2 accepted (got ${await feedbackTitle()})`);
await quiz.getByRole('button', { name: /下一题/ }).click();
await page.waitForTimeout(350);

// Q3 boolean
prompt = await quiz.locator('.question-prompt').innerText();
assert(prompt.includes('对换'), 'Q3 boolean loaded');
await quiz.getByRole('radio', { name: /错误/ }).click();
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle()).includes('回答正确'), `boolean false accepted (got ${await feedbackTitle()})`);
await quiz.getByRole('button', { name: /下一题/ }).click();
await page.waitForTimeout(350);

// Q4 multiple
prompt = await quiz.locator('.question-prompt').innerText();
assert(prompt.includes('多选'), 'Q4 multiple loaded');
for (const label of [/一次对换一定改变排列的奇偶性/, /相邻对换会使逆序数恰好增加/, /奇排列与偶排列各有/]) {
  await quiz.getByRole('checkbox', { name: label }).click();
}
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle()).includes('回答正确'), `multiple choice accepted (got ${await feedbackTitle()})`);
await quiz.getByRole('button', { name: /下一题/ }).click();
await page.waitForTimeout(350);

// Q5 single
prompt = await quiz.locator('.question-prompt').innerText();
assert(prompt.includes('偶排列'), 'Q5 single loaded');
await quiz.locator('.option-item').first().click();
await quiz.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle()).includes('回答正确'), `single choice accepted (got ${await feedbackTitle()})`);
await quiz.getByRole('button', { name: /查看测验结果/ }).click();
await page.waitForTimeout(400);
assert((await quiz.locator('.quiz-summary').count()) === 1, 'summary shown');
const summary = (await quiz.locator('.quiz-summary').innerText()).replace(/\s+/g,' ');
console.log('summary:', summary);
assert(summary.includes('5 / 5') && summary.includes('一次答对 4'), 'summary counts 5/5 and 4 first-try');
await quiz.getByRole('button', { name: /再做一次/ }).click();
await page.waitForTimeout(350);
assert((await quiz.locator('.question-no').innerText()).includes('第 1 题'), 'restart returns to Q1');
console.log('errs:', errs);
await browser.close();
