import puppeteer from 'puppeteer-core';
import fs from 'fs';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--window-size=1280,800'], defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?fp=1&floor=3&anim=0', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1800);
fs.mkdirSync('shots/fpchk', { recursive: true });
const setFP = async (js) => { await page.evaluate(js); await sleep(2600); };
await setFP(`(() => { const f = __YX.fp; f.pos.set(0, 0, 6.6); f.yaw = Math.PI; f.pitch = 0.02; f.lastLoc = ''; })()`);
await page.screenshot({ path: 'shots/fpchk/s1_f3_look_south_door.png' });
const report = await page.evaluate(() => {
  const Y = __YX; const f = Y.fp; const a = 10.79;
  // 沿 +z 走到勾栏，再绕平座走一圈（采样检查碰撞与可达性）
  let z = 6.6, steps = 0; while (steps < 400) { const nz = z + 0.04; if (Y.upperCollidesAt(0.0, nz, 3)) break; z = nz; steps++; }
  const out = { walkToRailZ: +z.toFixed(2), railAt: +(a + 0.92).toFixed(2), blockedBeforeRail: z < a + 0.9 };
  // 绕行测试：在平座环带上沿八角形走，检查每个角是否可通行
  const ring = []; for (let k = 0; k < 48; k++) { const t = (k / 48) * Math.PI * 2; const rad = (a + 0.58) / Math.cos(Math.PI / 8) * 0.985; const x = Math.sin(t) * rad, zz = Math.cos(t) * rad; ring.push(Y.upperCollidesAt(x, zz, 3) ? 0 : 1); }
  out.ringPass = ring.reduce((s, v) => s + v, 0) + '/' + ring.length;
  return out;
});
console.log('walk report', JSON.stringify(report));
// put on balcony south, overlook
await setFP(`(() => { const f = __YX.fp; f.floor = 3; f.zone = 'balcony'; f.pos.set(0.9, 0, 10.79 + 0.56); f.yaw = Math.PI - 0.32; f.pitch = -0.2; f.lastLoc = ''; })()`);
await page.screenshot({ path: 'shots/fpchk/s2_f3_balcony.png' });
// 5F inside
await page.evaluate(() => { __YX.fpGotoFloor(5, { zone: 'in' }); });
await sleep(2600);
await page.screenshot({ path: 'shots/fpchk/s3_f5_inside.png' });
// 5F balcony overlook
await page.evaluate(() => { __YX.fpGotoFloor(5, { zone: 'balcony' }); });
await sleep(2600);
await page.screenshot({ path: 'shots/fpchk/s4_f5_balcony.png' });
// 2F inside
await page.evaluate(() => { __YX.fpGotoFloor(2, { zone: 'in' }); });
await sleep(2600);
await page.screenshot({ path: 'shots/fpchk/s5_f2_inside.png' });
console.log('errs', errs.slice(0, 5));
await browser.close();
