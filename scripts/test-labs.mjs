import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); page.on('pageerror',e=>errs.push(String(e)));
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1400);
const lab = (i) => page.locator('.lab-frame').nth(i);
const texts = async (loc) => (await loc.allInnerTexts()).map(t => t.replace(/\s+/g,' ').trim());
const assert = (cond, msg) => { if (!cond) { console.log('FAIL:', msg); process.exitCode = 1; } else { console.log('PASS:', msg); } };

// Lab 0
{
  const l = lab(0);
  let stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '5' && stats[1] === '奇排列', 'lab0 initial tau=5 odd');
  await l.getByRole('button', { name: /第 1 位：数字 2/ }).click();
  await l.getByRole('button', { name: /第 2 位：数字 5/ }).click();
  stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '6' && stats[1] === '偶排列', `lab0 swap tau 5 -> 6 even (got ${stats.join('|')})`);
  await l.getByRole('button', { name: '重置为升序' }).click();
  stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '0' && stats[1] === '偶排列', 'lab0 reset identity tau=0');
}

// Lab 1
{
  const l = lab(1);
  await l.getByRole('button', { name: /共线/ }).click();
  let stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '0' && stats[1] === '0', `lab1 collinear det=0 area=0 (got ${stats.join('|')})`);
  await l.getByRole('button', { name: /翻转/ }).click();
  stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '−5' && stats[1] === '5' && stats[2] === '翻转', `lab1 flip det=-5 area=5 (got ${stats.join('|')})`);
  const inputs = l.locator('.matrix-cell input');
  await inputs.nth(0).fill('1'); await inputs.nth(1).fill('2'); await inputs.nth(2).fill('3'); await inputs.nth(3).fill('4');
  await inputs.nth(3).blur();
  await page.waitForTimeout(300);
  stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '−2' && stats[1] === '2', `lab1 edit [[1,2],[3,4]] det=-2 (got ${stats.join('|')})`);
}

// Lab 2
{
  const l = lab(2);
  let stats = await texts(l.locator('.lab-stat-value, .lab-readout-value'));
  assert(stats[0] === '−6', `lab2 initial det=-6 (got ${stats[0]})`);
  await l.getByRole('button', { name: 'det = 0' }).click();
  await page.waitForTimeout(200);
  stats = await texts(l.locator('.lab-stat-value, .lab-readout-value'));
  assert(stats[0] === '0' || stats[1] === '0', `lab2 preset det=0 (got ${stats.join('|')})`);
  await l.getByRole('button', { name: '含负数' }).click();
  await page.waitForTimeout(200);
  const stats2 = await texts(l.locator('.lab-stat-value, .lab-readout-value'));
  console.log('lab2 preset negative stats:', stats2.join(' | '));
  await l.getByRole('button', { name: /重新演算/ }).click();
  await page.waitForTimeout(200);
  await l.getByRole('button', { name: /加上下一项/ }).click();
  await page.waitForTimeout(200);
  console.log('lab2 after reset+next, readout:', (await texts(l.locator('.lab-stat-value'))).join('|'));
}

// Lab 3
{
  const l = lab(3);
  let readout = await texts(l.locator('.lab-readout-value'));
  assert(readout[0] === '−18', `lab3 initial det=-18 (got ${readout.join('|')})`);
  await l.getByRole('button', { name: '交换', exact: true }).click();
  await page.waitForTimeout(200);
  readout = await texts(l.locator('.lab-readout-value'));
  assert(readout[0] === '18', `lab3 swap det=18 (got ${readout.join('|')})`);
  const logText = (await l.innerText()).replace(/\s+/g, ' ');
  assert(logText.includes('操作前') && logText.includes('操作后') && logText.includes('r₁ ↔ r₂'), 'lab3 log entry present with before/after and notation');
  await l.getByRole('button', { name: '撤销上一步' }).click();
  await page.waitForTimeout(200);
  readout = await texts(l.locator('.lab-readout-value'));
  assert(readout[0] === '−18', `lab3 undo det=-18 (got ${readout.join('|')})`);
  await l.getByRole('button', { name: '某行乘 k' }).click();
  await page.waitForTimeout(200);
  const btns = await l.locator('button').evaluateAll(els => els.map(e => ({ text: (e.innerText||'').replace(/\s+/g,' ').trim().slice(0,26), aria: e.getAttribute('aria-label') })).filter(x => x.aria || x.text));
  console.log('lab3 after pick scale buttons:', JSON.stringify(btns.slice(-8)));
}

// Lab 4
{
  const l = lab(4);
  const body = await l.innerText();
  assert(body.includes('det B + det C') || body.includes('det A = det B + det C'), 'lab4 shows splitting identity');
  await l.getByRole('button', { name: 'det B = 0' }).click();
  await page.waitForTimeout(250);
  const txt = await l.innerText();
  assert(txt.includes('det B = 0') || txt.includes('det B\n0') || /det B[^\d-]*0/.test(txt), 'lab4 preset det B=0');
  console.log('lab4 preset text includes det B=0:', /det B\s*=?\s*0/.test(txt.replace(/\s+/g,' ')));
}

// Lab 5
{
  const l = lab(5);
  let stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[0] === '6' && stats[1] === '0' && stats[2] === '0', `lab5 initial D=6, sum row2 all1=0 (got ${stats.join('|')})`);
  const row2Btn = l.getByRole('button', { name: /原第 2 行/ });
  console.log('lab5 original-row-2 button count:', await row2Btn.count());
  if (await row2Btn.count()) {
    await row2Btn.first().click();
    await page.waitForTimeout(300);
    stats = await texts(l.locator('.lab-stat-value'));
    assert(stats[0] === '6' && stats[1] === '6' && stats[2] === '6', `lab5 replace row2 by row2 -> 6 (got ${stats.join('|')})`);
  }
}

// Lab 6
{
  const l = lab(6);
  let body = await l.innerText();
  assert(body.includes('63'), 'lab6 D5=63 for a=2,b=1');
  await l.getByRole('button', { name: '经典模型 · 2 / 1' }).click();
  await page.waitForTimeout(250);
  body = await l.innerText();
  assert(/D_?5\s*6|D5\s*6/.test(body.replace(/\s+/g,' ')) || body.includes('= 6'), 'lab6 classic D5=6');
  await l.getByRole('button', { name: '一般模型 · a+b, a, b' }).click();
  await page.waitForTimeout(200);
  await l.getByRole('button', { name: 'a = b = 2' }).click();
  await page.waitForTimeout(250);
  body = await l.innerText();
  assert(body.includes('(n + 1)') || body.includes('(n+1)') || body.includes('(n + 1)a'), 'lab6 a=b branch formula');
  console.log('lab6 a=b=2 body snippet:', body.replace(/\s+/g,' ').slice(0,200));
}

// Lab 7
{
  const l = lab(7);
  let stats = await texts(l.locator('.lab-stat-value'));
  assert(stats[3] === '唯一解' && stats[0] === '−3', `lab7 unique (got ${stats.join('|')})`);
  for (const [name, expected] of [['无解 · 平行','无解'], ['无穷多 · 重合','无穷多解'], ['矛盾 0 = 1','无解']]) {
    await l.getByRole('button', { name }).click();
    await page.waitForTimeout(300);
    stats = await texts(l.locator('.lab-stat-value'));
    assert(stats[3] === expected, `lab7 ${name} -> ${expected} (got ${stats.join('|')})`);
  }
  await l.getByRole('button', { name: '退化 0 = 0' }).click();
  await page.waitForTimeout(300);
  stats = await texts(l.locator('.lab-stat-value'));
  console.log('lab7 degenerate 0=0 status:', stats[3], '| D,D1,D2:', stats.slice(0,3).join(','));
}
console.log('errs:', errs);
await browser.close();
