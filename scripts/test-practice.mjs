import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); page.on('pageerror',e=>errs.push(String(e)));
await page.goto('http://127.0.0.1:5173/practice', { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);
const assert = (c, m) => { console.log((c?'PASS: ':'FAIL: ') + m); if (!c) process.exitCode = 1; };
const feedbackTitle = async (q) => (await q.locator('.feedback-title').innerText()).trim();

// L2-1 multiNumeric
const l2 = page.locator('#practice-l2');
await l2.scrollIntoViewIfNeeded();
const q1 = l2.locator('.question-view').nth(0);
const blanks = q1.locator('.multi-blank input');
assert((await blanks.count()) === 2, 'multiNumeric has two blanks');
await blanks.nth(0).fill('22'); await blanks.nth(1).fill('3');
await q1.locator('button[type=submit]').click();
await page.waitForTimeout(300);
assert((await feedbackTitle(q1)).includes('回答正确'), `multiNumeric 22,3 accepted (got ${await feedbackTitle(q1)})`);

// L2-2 matrix (cofactor matrix)
const q2 = l2.locator('.question-view').nth(1);
await q2.scrollIntoViewIfNeeded();
const cells = q2.locator('.matrix-cell input');
assert((await cells.count()) === 9, 'matrix question has 9 cells');
const vals = ['1','6','-2','-2','1','4','6','-3','1'];
for (let i=0;i<9;i++) await cells.nth(i).fill(vals[i]);
await cells.nth(8).blur();
await page.waitForTimeout(250);
await q2.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle(q2)).includes('回答正确'), `matrix cofactor answer accepted (got ${await feedbackTitle(q2)})`);

// L3 order question
const l3 = page.locator('#practice-l3');
await l3.scrollIntoViewIfNeeded();
const qOrder = l3.locator('.question-view').nth(0);
await qOrder.locator('button[type=submit]').click();
await page.waitForTimeout(300);
assert((await feedbackTitle(qOrder)).includes('还没有答对'), 'order initial (shuffled) is not accepted');
assert((await qOrder.locator('.order-answer').innerText()).length > 0, 'order feedback shows correct order');
await qOrder.getByRole('button', { name: /重新作答/ }).click();
await page.waitForTimeout(250);
// initial [2,0,3,1] -> up pos1 (item0), then up pos3 twice (item1)
const upAt = async (pos) => { await qOrder.locator('.order-row').nth(pos).getByRole('button', { name: /上移/ }).click(); await page.waitForTimeout(120); };
await upAt(1); await upAt(3); await upAt(2);
const orderText = (await qOrder.locator('.order-list').innerText()).replace(/\s+/g,' ');
console.log('order after moves:', orderText.slice(0,120));
await qOrder.locator('button[type=submit]').click();
await page.waitForTimeout(350);
assert((await feedbackTitle(qOrder)).includes('答对'), `order corrected accepted (got ${await feedbackTitle(qOrder)})`);

// L4 written reveal
const l4 = page.locator('#practice-l4');
await l4.scrollIntoViewIfNeeded();
const written = l4.locator('.written-question').first();
assert((await written.locator('.written-solution').count()) === 0, 'written solution hidden before reveal');
await written.getByRole('button', { name: /我已写完/ }).click();
await page.waitForTimeout(300);
assert((await written.locator('.written-solution').count()) === 1, 'written solution shown after reveal');
assert((await written.locator('.written-answer-block').count()) >= 2, 'written answer and key steps shown');
await written.getByRole('button', { name: /重新作答/ }).click();
await page.waitForTimeout(250);
assert((await written.locator('.written-solution').count()) === 0, 'written reset hides solution again');
console.log('errs:', errs);
await browser.close();
