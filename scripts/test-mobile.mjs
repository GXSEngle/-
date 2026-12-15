import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); page.on('pageerror',e=>errs.push(String(e)));
const assert = (c, m) => { console.log((c?'PASS: ':'FAIL: ') + m); if (!c) process.exitCode = 1; };

await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2400);
assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `no page overflow at 390 (${await page.evaluate(() => document.documentElement.scrollWidth)} vs ${390})`);

// drawer
await page.getByRole('button', { name: '打开全书目录' }).click();
await page.waitForTimeout(450);
await page.screenshot({ path: '_shots/m-final-drawer.png' });
await page.locator('.sidebar.is-open a', { hasText: '1.4' }).click();
await page.waitForTimeout(2400);
assert((await page.locator('.side-link.is-active').innerText()).includes('1.4'), 'drawer anchor jump updates active section');
await page.screenshot({ path: '_shots/m-final-s4.png' });

// mobile lab screenshots and touch interactions
const labs = page.locator('.lab-frame');
const count = await labs.count();
assert(count === 8, '8 labs present');
for (let i=0;i<count;i++) {
  const lab = labs.nth(i);
  await lab.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const sw = await lab.evaluate(el => el.scrollWidth);
  const cw = await lab.evaluate(el => el.clientWidth);
  if (sw > cw + 2) console.log(`NOTE lab ${i} internal overflow ${sw}/${cw}`);
  await lab.screenshot({ path: `_shots/m-lab-${i}.png` });
}

// PermutationLab touch: tap first tile then second
{
  const l = labs.nth(0);
  await l.scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await l.locator('.labsa-tile').nth(0).tap();
  await l.locator('.labsa-tile').nth(1).tap();
  await page.waitForTimeout(250);
  const tau = await l.locator('.lab-stat-value').first().innerText();
  assert(tau.trim() === '6', `touch swap in PermutationLab changes tau to 6 (got ${tau})`);
}
// Det2Lab touch preset
{
  const l = labs.nth(1);
  await l.scrollIntoViewIfNeeded();
  await l.getByRole('button', { name: /共线/ }).tap();
  await page.waitForTimeout(250);
  const stats = (await l.locator('.lab-stat-value').allInnerTexts()).map(s=>s.trim());
  assert(stats[0] === '0' && stats[1] === '0', `Det2Lab touch preset collinear works (got ${stats.join('|')})`);
}
// PropertyLab touch swap
{
  const l = labs.nth(3);
  await l.scrollIntoViewIfNeeded();
  await l.getByRole('button', { name: '交换', exact: true }).tap();
  await page.waitForTimeout(250);
  const det = (await l.locator('.lab-readout-value').first().innerText()).trim();
  assert(det === '18', `PropertyLab touch swap works (got ${det})`);
}
// CramerLab touch preset
{
  const l = labs.nth(7);
  await l.scrollIntoViewIfNeeded();
  await l.getByRole('button', { name: '无解 · 平行' }).tap();
  await page.waitForTimeout(300);
  const stats = (await l.locator('.lab-stat-value').allInnerTexts()).map(s=>s.trim());
  assert(stats[3] === '无解', `CramerLab touch preset works (got ${stats.join('|')})`);
}

// practice and exam mobile
for (const [route, name] of [['/practice','m-final-practice'], ['/exam','m-final-exam']]) {
  await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${route} no page overflow at 390`);
  await page.screenshot({ path: `_shots/${name}.png` });
}
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await page.waitForTimeout(500);
await page.screenshot({ path: '_shots/m-final-end.png' });
console.log('errors:', errs);
await browser.close();
