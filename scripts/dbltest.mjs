import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--window-size=1280,800'], defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 });
await new Promise((r) => setTimeout(r, 2500));
// project a point on the 3F south eave brackets to screen
const pt = await page.evaluate(() => {
  const Y = window.__YX; const v = new Y.camera.position.constructor(0, 31.0, 9.9);
  v.project(Y.camera);
  return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight };
});
console.log('pt', pt);
await page.mouse.click(pt.x, pt.y, { clickCount: 2, delay: 50 });
await new Promise((r) => setTimeout(r, 400));
await page.evaluate(() => window.__YX.snapTransitions());
await new Promise((r) => setTimeout(r, 1800));
const st = await page.evaluate(() => {
  const Y = window.__YX; const hits = Y.debugPick(0, 0);
  return { focus: Y.state.focus, chip: document.getElementById('focus-chip').classList.contains('show') ? document.getElementById('fc-title').textContent : '', cam: Y.camera.position.toArray().map((v) => +v.toFixed(1)), tgt: Y.controls.target.toArray().map((v) => +v.toFixed(1)), cls: document.body.className, hits: hits.slice(0, 2) };
});
await page.screenshot({ path: 'shots/focus/dbl_ok.png' });
console.log(JSON.stringify({ st, errs }, null, 1));
await browser.close();
