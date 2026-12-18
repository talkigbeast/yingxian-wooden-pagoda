import puppeteer from 'puppeteer-core';
import fs from 'fs';
// usage: node scripts/angleshot.mjs <url> <outDir> <W> <H> '<json [{name,cam,tgt,fov,js,wait}]>'
const url = process.argv[2];
const outDir = process.argv[3] || 'shots/ang';
const W = parseInt(process.argv[4] || '1280', 10), H = parseInt(process.argv[5] || '800', 10);
const shots = JSON.parse(process.argv[6] || '[]');
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new',
  args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', `--window-size=${W},${H}`],
  defaultViewport: { width: W, height: H },
});
const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
try { await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 }); } catch (e) { errs.push('timeout'); }
await new Promise((r) => setTimeout(r, 1500));
for (const s of shots) {
  await page.evaluate((s) => {
    const Y = window.__YX;
    if (Y.state.explode) Y.exitExplode({ silent: true, restore: false });
    if (Y.state.mode === 'fp') Y.exitFP({ silent: true, restore: false });
    Y.controls.minDistance = 0.3; Y.controls.maxDistance = 600; Y.controls.maxPolarAngle = 3.12; Y.controls.minPolarAngle = 0.01;
    Y.controls.target.set(s.tgt[0], s.tgt[1], s.tgt[2]);
    Y.camera.position.set(s.cam[0], s.cam[1], s.cam[2]);
    Y.camera.fov = s.fov || 38; Y.camera.updateProjectionMatrix();
    Y.controls.update();
    document.body.classList.add('focus-mode');
    if (s.js) eval(s.js);
  }, s);
  await new Promise((r) => setTimeout(r, s.wait || 1500));
  await page.screenshot({ path: `${outDir}/${s.name}.png` });
  console.log('saved', s.name);
}
if (errs.length) console.log('ERR', errs.slice(0, 6));
await browser.close();
