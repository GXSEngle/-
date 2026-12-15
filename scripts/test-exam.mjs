import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); page.on('pageerror',e=>errs.push(String(e)));
await page.goto('http://127.0.0.1:5173/exam', { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);
const assert = (c, m) => { console.log((c?'PASS: ':'FAIL: ') + m); if (!c) process.exitCode = 1; };
assert((await page.locator('.exam-part').count()) === 3, 'three exam parts');
assert((await page.locator('.exam-part-body .question-view').count()) === 11, '6 choice + 5 fill auto-graded questions');
assert((await page.locator('.written-question').count()) === 7, '7 written application questions');
assert((await page.locator('.quiz-explanation').count()) === 0, 'no explanations in DOM before submitting');
assert((await page.locator('.written-solution').count()) === 0, 'no written solutions in DOM before reveal');

// choice Q1 correct index 1 (B)
const q1 = page.locator('.exam-part').nth(0).locator('.question-view').nth(0);
await q1.scrollIntoViewIfNeeded();
await q1.locator('.option-item').nth(1).click();
await q1.locator('button[type=submit]').click();
await page.waitForTimeout(300);
assert((await q1.locator('.feedback-title').innerText()).includes('回答正确'), 'exam choice Q1 accepted B');
await q1.getByRole('button', { name: /查看解析/ }).click();
await page.waitForTimeout(200);
assert((await q1.locator('.quiz-explanation').count()) === 1, 'choice explanation reveals on demand after correct');

// fill Q1
const f1 = page.locator('.exam-part').nth(1).locator('.question-view').nth(0);
await f1.scrollIntoViewIfNeeded();
await f1.locator('.answer-input').fill('n(2n-1)');
await f1.locator('button[type=submit]').click();
await page.waitForTimeout(300);
assert((await f1.locator('.feedback-title').innerText()).includes('回答正确'), 'exam fill Q1 expression accepted');

// written reveal
const w1 = page.locator('.written-question').nth(0);
await w1.scrollIntoViewIfNeeded();
const before = await w1.innerText();
assert(!before.includes('评分要点'), 'written prompt does not expose solution before reveal');
await w1.getByRole('button', { name: /我已写完/ }).click();
await page.waitForTimeout(300);
assert((await w1.locator('.written-solution').count()) === 1, 'written solution revealed after click');
assert((await w1.locator('.written-answer-block').count()) >= 2, 'written answer + steps visible');
await page.screenshot({ path: '_shots/exam-written-reveal.png', fullPage: false });
console.log('errors:', errs);
await browser.close();
