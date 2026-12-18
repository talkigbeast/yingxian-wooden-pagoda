import puppeteer from 'puppeteer-core';
import fs from 'fs';
const mode = process.argv[2] || 'probe'; // probe | shots
const W = 1000, H = 620;
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new',
  args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', `--window-size=${W},${H}`],
  defaultViewport: { width: W, height: H },
});
const page = await browser.newPage();
await page.setCacheEnabled(false);
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?tour=1&t=' + Date.now(), { waitUntil: 'domcontentloaded', timeout: 60000 });
try { await page.waitForFunction(() => document.body.classList.contains('ready') && !!window.__YX, { timeout: 120000, polling: 300 }); } catch (e) { errs.push('timeout'); }
await new Promise((r) => setTimeout(r, 1500));
const probe = await page.evaluate(() => {
  const Y = window.__YX;
  return {
    active: Y.tour.active, idx: Y.tour.idx, t: +Y.tour.t.toFixed(2), n: Y.tour.stops.length,
    titles: Y.tour.stops.map((s) => s.title + ':' + s.dur),
    body: document.body.className, pos: Y.fp.pos.toArray().map((v) => +v.toFixed(2)), floor: Y.fp.floor,
    cam: Y.camera.position.toArray().map((v) => +v.toFixed(2)),
    panelTitle: document.getElementById('tour-title').textContent,
    fade: document.getElementById('tour-fade').style.opacity,
    panelVis: getComputedStyle(document.getElementById('tour-panel')).opacity,
  };
});
console.log(JSON.stringify(probe, null, 1));
if (mode === 'shots') {
  fs.mkdirSync('_shots', { recursive: true });
  const plan = [[0, 1.5], [7, 10.8], [9, 11.2], [9, 16.6], [11, 10.4], [11, 15.2]];
  for (const [i, t] of plan) {
    await page.evaluate(([i, t]) => { window.__YX.startTour({ idx: i, t }); }, [i, t]);
    await new Promise((r) => setTimeout(r, 1400));
    const nm = `tour_${String(i).padStart(2, '0')}_${String(t).replace('.', '_')}`;
    await page.screenshot({ path: `_shots/${nm}.png` });
    console.log('saved', nm);
  }
}
if (errs.length) console.log('ERRS', errs.slice(0, 5));
await browser.close();
