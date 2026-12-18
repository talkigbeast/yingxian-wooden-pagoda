import puppeteer from 'puppeteer-core';
import fs from 'fs';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--window-size=1440,900'], defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push('PAGEERR ' + e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
await page.goto('http://127.0.0.1:8765/index.html?view=overview&anim=0', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(2200);
fs.mkdirSync('shots/focus', { recursive: true });
const info = () => page.evaluate(() => ({
  focus: __YX.state.focus, view: __YX.state.view,
  chip: document.getElementById('focus-chip').classList.contains('show') ? document.getElementById('fc-title').textContent + ' | ' + document.getElementById('fc-sub').textContent : '',
  cls: document.body.className, cam: __YX.camera.position.toArray().map((v) => +v.toFixed(1)), tgt: __YX.controls.target.toArray().map((v) => +v.toFixed(1)),
  heroOpacity: getComputedStyle(document.querySelector('.hero-copy')).opacity,
  activeLayer: [...document.querySelectorAll('#layer-focus button.active')].map((b) => b.textContent),
}));
const out = {};
out.initial = await info();
// click 三层
await page.click('#layer-focus [data-flayer="f3"]');
await sleep(150);
await page.evaluate(() => __YX.snapTransitions());
await sleep(1400);
out.f3 = await info();
await page.screenshot({ path: 'shots/focus/f3.png' });
// simulated low-angle look up at f3 from below
await page.evaluate(() => { const c = __YX.camera, t = __YX.controls.target; t.set(0, 33, 0); c.position.set(14, 26, 22); __YX.controls.update(); });
await sleep(1200);
out.lowAngle = await info();
await page.screenshot({ path: 'shots/focus/f3_low.png' });
// clear via Esc
await page.keyboard.press('Escape');
await sleep(150);
await page.evaluate(() => __YX.snapTransitions());
await sleep(1200);
out.afterEsc = await info();
// focus atom by key
out.focusKey = await page.evaluate(() => { const r = __YX.focusKey('f1|shrine|buddha|a'); __YX.snapTransitions(); return r; });
await sleep(1500);
out.buddha = await info();
await page.screenshot({ path: 'shots/focus/buddha.png' });
await page.keyboard.press('Escape');
await page.evaluate(() => __YX.snapTransitions());
await sleep(800);
// double click at canvas center-ish to pick whatever is there
await page.mouse.click(720, 470, { clickCount: 2, delay: 60 });
await sleep(200);
await page.evaluate(() => __YX.snapTransitions());
await sleep(1200);
out.dbl = await info();
await page.screenshot({ path: 'shots/focus/dbl.png' });
// finial layer
await page.evaluate(() => __YX.focusLayer('finial'));
await page.evaluate(() => __YX.snapTransitions());
await sleep(1200);
out.finial = await info();
await page.screenshot({ path: 'shots/focus/finial.png' });
// explode then back
await page.keyboard.press('Escape');
await page.evaluate(() => __YX.snapTransitions());
await sleep(600);
out.errs = errs.slice(0, 8);
console.log(JSON.stringify(out, null, 1));
await browser.close();
