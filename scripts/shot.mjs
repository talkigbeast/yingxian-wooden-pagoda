import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const url = args[0] || 'http://127.0.0.1:8765/index.html?view=overview';
const out = args[1] || 'shots/out.png';
const width = parseInt(args[2] || '1600', 10);
const height = parseInt(args[3] || '1000', 10);
const waitMs = parseInt(args[4] || '2500', 10);
const evalCode = args[5] || '';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: [
    '--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
    '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${width},${height}`,
    '--enable-webgl', '--disable-features=CalculateNativeWinOcclusion',
  ],
  defaultViewport: { width, height, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
const logs = [];
page.on('console', (msg) => {
  const t = msg.type();
  if (t === 'error' || t === 'warning' || t === 'log') {
    const text = msg.text();
    if (!/toNonIndexed\(\): BufferGeometry is already non-indexed/.test(text)) logs.push(`[${t}] ${text}`);
  }
});
page.on('pageerror', (err) => logs.push(`[pageerror] ${err.message}`));
page.on('requestfailed', (req) => logs.push(`[reqfail] ${req.url()} ${req.failure()?.errorText}`));

const t0 = Date.now();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
// wait until loader done or body.ready or 25s
try {
  await page.waitForFunction(() => document.body.classList.contains('ready') || document.getElementById('loader')?.classList.contains('done'), { timeout: 45000, polling: 250 });
} catch (e) { logs.push('[wait timeout] ready not reached: ' + e.message); }
const tReady = Date.now() - t0;
await new Promise((r) => setTimeout(r, waitMs));
if (evalCode) {
  try { const r = await page.evaluate(evalCode); if (r !== undefined) console.log('EVAL:', JSON.stringify(r)); } catch (e) { logs.push('[eval error] ' + e.message); }
  await new Promise((r) => setTimeout(r, 900));
}
fs.mkdirSync(path.dirname(out), { recursive: true });
await page.screenshot({ path: out, type: 'png' });
console.log('ready in', tReady, 'ms; total', Date.now() - t0, 'ms; saved', out);
if (logs.length) console.log(logs.slice(0, 30).join('\n'));
await browser.close();
