import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

// usage: node scripts/multishot.mjs <baseUrl> <outDir> <specJson>
const base = process.argv[2] || 'http://127.0.0.1:8765/index.html?anim=0';
const outDir = process.argv[3] || 'shots/run';
const spec = JSON.parse(process.argv[4] || '[{"name":"overview","js":"window.__YX.applyPresetNow(\'overview\'); window.__YX.closeHotspot();"}]');
const W = parseInt(process.argv[5] || '1440', 10), H = parseInt(process.argv[6] || '900', 10);

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${W},${H}`, '--enable-webgl'],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/toNonIndexed\(\)/.test(t)) logs.push(`[${m.type()}] ${t}`); });
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message));
await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 });
try { await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 60000, polling: 250 }); } catch (e) { logs.push('timeout waiting ready'); }
await new Promise((r) => setTimeout(r, 2600));
fs.mkdirSync(outDir, { recursive: true });
for (const item of spec) {
  try {
    const r = await page.evaluate(item.js || '');
    if (r !== undefined) console.log(item.name, '->', JSON.stringify(r));
  } catch (e) { logs.push(`[eval ${item.name}] ${e.message}`); }
  await new Promise((r) => setTimeout(r, item.wait || 1400));
  await page.screenshot({ path: path.join(outDir, item.name + '.png'), type: 'png' });
  console.log('saved', item.name);
}
if (logs.length) console.log('LOGS:\n' + logs.slice(0, 25).join('\n'));
await browser.close();
