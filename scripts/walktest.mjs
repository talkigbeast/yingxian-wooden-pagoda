import puppeteer from 'puppeteer-core';
import { APOTHEMS, F1_PLAN, TAN22, SEC22, LEVELS } from '../src/config.js';
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new',
  args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars', '--window-size=900,600'],
  defaultViewport: { width: 900, height: 600 },
});
const page = await browser.newPage();
await page.setCacheEnabled(false);
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:8765/index.html?anim=0&t=' + Date.now(), { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => document.body.classList.contains('ready'), { timeout: 120000, polling: 300 });
const data = { APOTHEMS, F1_PLAN, TAN22, SEC22, LEVELS };
const res = await page.evaluate(({ APOTHEMS, F1_PLAN, TAN22, SEC22, LEVELS }) => {
  const Y = window.__YX;
  const insideOct = (x, z, a) => { for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4; if (x * Math.sin(ang) + z * Math.cos(ang) > a) return false; } return true; };
  const ringPt = (vmaxTarget, deg) => { const ang = deg * Math.PI / 180; let m = 0; for (let i = 0; i < 8; i++) m = Math.max(m, Math.cos(ang - i * Math.PI / 4)); const r = vmaxTarget / m; return [Math.sin(ang) * r, Math.cos(ang) * r]; };
  const out = {};
  // ---- 上层平座：沿八角环带绕行两周 ----
  for (let n = 2; n <= 5; n++) {
    const a = APOTHEMS[n];
    const bayW = (2 * a * TAN22) / 3, w = bayW - 0.42, doorHalf = w / 2 - 0.14;
    const vTarget = a + 0.5;
    const path = [];
    for (let k = 0; k < 72; k++) path.push(ringPt(vTarget, k * 5));
    path.push(ringPt(vTarget, 0));
    const start = ringPt(vTarget, 180); // 从北侧平座起步
    let pos = [start[0], start[1]], wi = 0, steps = 0, stuck = null, lastD = 1e9, stall = 0, visitedSouth = 0, prevAng = null, turn = 0;
    const allowed = (x, z) => insideOct(x, z, a + 0.975);
    const blocked = (x, z) => !allowed(x, z) || Y.upperCollidesAt(x, z, n);
    // 把路径重排为从起点角开始
    const startIdx = path.findIndex((p) => Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 1.6);
    let seq = path.slice(startIdx).concat(path.slice(0, startIdx + 1));
    const total = seq.length;
    let laps = 0, targetLaps = 2;
    while (steps < 9000) {
      steps++;
      const tp = seq[wi % total];
      const dx = tp[0] - pos[0], dz = tp[1] - pos[1], d = Math.hypot(dx, dz);
      if (d < 0.35) { wi++; if (wi % total === 0) laps++; if (laps >= targetLaps) break; continue; }
      const st = 0.055, nx = pos[0] + dx / d * st, nz = pos[1] + dz / d * st;
      let ok = false;
      if (!blocked(nx, nz)) { pos = [nx, nz]; ok = true; }
      else if (!blocked(nx, pos[1])) { pos = [nx, pos[1]]; ok = true; }
      else if (!blocked(pos[0], nz)) { pos = [pos[0], nz]; ok = true; }
      if (!ok) { stall++; } else { stall = Math.max(0, stall - 2); }
      const ang = Math.atan2(pos[0], pos[1]) * 180 / Math.PI;
      if (prevAng !== null) { let dd = ang - prevAng; if (dd > 180) dd -= 360; if (dd < -180) dd += 360; turn += dd; }
      prevAng = ang;
      if (stall > 60) { stuck = { x: +pos[0].toFixed(2), z: +pos[1].toFixed(2), ang: +ang.toFixed(1), wi }; break; }
    }
    out['floor' + n] = { laps, steps, turn: +turn.toFixed(0), stuck };
  }
  // ---- 一层：副阶回廊、外槽壁画回廊、穿门 ----
  const ringWalk = (vTarget, name) => {
    const path = []; for (let k = 0; k < 72; k++) path.push(ringPt(vTarget, k * 5)); path.push(ringPt(vTarget, 0));
    let pos = ringPt(vTarget, 180), wi = 0, steps = 0, stuck = null, stall = 0, laps = 0, turn = 0, prevAng = null;
    const startIdx = path.findIndex((p) => Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 1.6);
    const seq = path.slice(startIdx).concat(path.slice(0, startIdx + 1));
    const total = seq.length;
    const blocked = (x, z) => { const h = Y.floorCandidate(x, z, 4.4); if (h === null) return true; return Y.collidesAt(x, z, h); };
    while (steps < 9000) {
      steps++;
      const tp = seq[wi % total]; const dx = tp[0] - pos[0], dz = tp[1] - pos[1], d = Math.hypot(dx, dz);
      if (d < 0.35) { wi++; if (wi % total === 0) laps++; if (laps >= 2) break; continue; }
      const st = 0.055, nx = pos[0] + dx / d * st, nz = pos[1] + dz / d * st;
      let ok = false;
      if (!blocked(nx, nz)) { pos = [nx, nz]; ok = true; }
      else if (!blocked(nx, pos[1])) { pos = [nx, pos[1]]; ok = true; }
      else if (!blocked(pos[0], nz)) { pos = [pos[0], nz]; ok = true; }
      if (!ok) stall++; else stall = Math.max(0, stall - 2);
      const ang = Math.atan2(pos[0], pos[1]) * 180 / Math.PI;
      if (prevAng !== null) { let dd = ang - prevAng; if (dd > 180) dd -= 360; if (dd < -180) dd += 360; turn += dd; }
      prevAng = ang;
      if (stall > 60) { stuck = { x: +pos[0].toFixed(2), z: +pos[1].toFixed(2), ang: +ang.toFixed(1) }; break; }
    }
    return { laps, steps, turn: +turn.toFixed(0), stuck };
  };
  out.f1_corridor = ringWalk(9.2);
  out.f1_fujie = ringWalk(13.35);
  // 穿门：副阶回廊 → 南门 → 外槽回廊
  const walkLine = (from, to) => {
    let pos = from.slice(), stall = 0; const blocked = (x, z) => { const h = Y.floorCandidate(x, z, 4.4); if (h === null) return true; return Y.collidesAt(x, z, h); };
    for (let s = 0; s < 1500; s++) {
      const dx = to[0] - pos[0], dz = to[1] - pos[1], d = Math.hypot(dx, dz);
      if (d < 0.12) return { ok: true, pos: pos.map((v) => +v.toFixed(2)) };
      const st = 0.05, nx = pos[0] + dx / d * st, nz = pos[1] + dz / d * st;
      if (!blocked(nx, nz)) pos = [nx, nz]; else if (!blocked(nx, pos[1])) pos = [nx, pos[1]]; else if (!blocked(pos[0], nz)) pos = [pos[0], nz]; else { stall++; if (stall > 40) return { ok: false, pos: pos.map((v) => +v.toFixed(2)) }; }
    }
    return { ok: false, pos: pos.map((v) => +v.toFixed(2)) };
  };
  out.door_south_in = walkLine([0, 13.4], [0, 9.2]);
  out.door_south_out = walkLine([0, 9.2], [0, 13.4]);
  out.inner_south_in = walkLine([0, 7.2], [0, 4.2]);
  out.inner_south_out = walkLine([0, 4.2], [0, 7.2]);
  // 上层穿门：殿内 → 南门 → 平座
  const upDoor = (n) => {
    const a = APOTHEMS[n];
    let pos = [0, a - 1.0]; const to = [0, a + 0.55]; let stall = 0;
    const blocked = (x, z) => !insideOct(x, z, a + 0.975) || Y.upperCollidesAt(x, z, n);
    for (let s = 0; s < 900; s++) {
      const dz = to[1] - pos[1]; const d = Math.abs(dz); if (d < 0.08) return { ok: true, pos: pos.map((v) => +v.toFixed(2)) };
      const nz = pos[1] + Math.sign(dz) * 0.05; if (!blocked(pos[0], nz)) pos = [pos[0], nz]; else { stall++; if (stall > 40) return { ok: false, pos: pos.map((v) => +v.toFixed(2)) }; }
    }
    return { ok: false, pos: pos.map((v) => +v.toFixed(2)) };
  };
  out.updoor = { 2: upDoor(2), 3: upDoor(3), 4: upDoor(4), 5: upDoor(5) };
  return out;
}, data);
console.log(JSON.stringify(res, null, 1));
if (errs.length) console.log('ERR', errs.slice(0, 5));
await browser.close();
