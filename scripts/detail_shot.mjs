import puppeteer from 'puppeteer-core';
import fs from 'fs';
// usage: node scripts/detail_shot.mjs '<json shots>' [outDir] [W] [H]
const shots = JSON.parse(process.argv[2] || '[]');
const outDir = process.argv[3] || '_shots';
const W = parseInt(process.argv[4] || '1280', 10), H = parseInt(process.argv[5] || '800', 10);
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new',
  args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', `--window-size=${W},${H}`],
  defaultViewport: { width: W, height: H },
});
const page = await browser.newPage();
await page.setCacheEnabled(false);
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?anim=0&t=' + Date.now(), { waitUntil: 'domcontentloaded', timeout: 60000 });
try { await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 }); } catch (e) { errs.push('timeout'); }
await new Promise((r) => setTimeout(r, 1200));
for (const s of shots) {
  await page.evaluate((s) => {
    const Y = window.__YX;
    if (Y.state.explode) Y.exitExplode({ silent: true, restore: false });
    if (Y.state.mode === 'fp') Y.exitFP({ silent: true, restore: false });
    document.body.classList.add('focus-mode');
    if (!document.getElementById('__clean')) {
      const st = document.createElement('style'); st.id = '__clean';
      st.textContent = '#topbar,.dock,.layer-bar,.hero-vignette,.hero-copy,.hero-vertical,.hotspot-layer,.cut-label-layer,.exp-bar,.exp-labels,.fp-hud,.hs-panel,.loader{display:none!important}';
      document.head.appendChild(st);
    }
    Y.controls.minDistance = 0.2; Y.controls.maxDistance = 600; Y.controls.maxPolarAngle = 3.14; Y.controls.minPolarAngle = 0.001;
    if (s.target) Y.controls.target.set(s.target[0], s.target[1], s.target[2]);
    if (s.pos) Y.camera.position.set(s.pos[0], s.pos[1], s.pos[2]);
    Y.camera.fov = s.fov || 38; Y.camera.updateProjectionMatrix();
    Y.controls.update();
    if (s.js) eval(s.js);
  }, s);
  await new Promise((r) => setTimeout(r, s.wait || 1300));
  await page.screenshot({ path: `${outDir}/${s.name}.png` });
  console.log('saved', s.name);
}
if (errs.length) console.log('ERR', errs.slice(0, 6));
await browser.close();
