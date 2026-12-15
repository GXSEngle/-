import { chromium } from 'playwright-core';
const [url, out, width = '1440', height = '1000', full = 'false'] = process.argv.slice(2);
const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', (err) => errors.push(String(err)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.screenshot({ path: out, fullPage: full === 'true' });
console.log('saved', out, 'title:', await page.title());
if (errors.length) console.log('ERRORS:\n' + errors.join('\n'));
await browser.close();
