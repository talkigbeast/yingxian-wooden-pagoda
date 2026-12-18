# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
NL = chr(10)

# ============================ main.js ============================
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')

def rep(a, b, label, count=1):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, count)
    print('ok', label)

# import TAN22, SEC22, LEVELS
rep("import { VIEW_PRESETS, APOTHEMS, BASE_Y, F1_PLAN, LIGHTING, LEVELS } from './config.js';",
    "import { VIEW_PRESETS, APOTHEMS, BASE_Y, F1_PLAN, LIGHTING, LEVELS, TAN22, SEC22 } from './config.js';", 'import TAN22 SEC22')

# fp state
rep("""  touch: { active: false, x: 0, y: 0, id: null }, touchMode: false,
  lastLoc: '',
};""",
"""  touch: { active: false, x: 0, y: 0, id: null }, touchMode: false,
  lastLoc: '', floor: 0, zone: 'in', // floor 0 前庭/室外 · 1 一层 · 2..5 二层..五层明层；zone 'in' 殿内 / 'balcony' 平座
};

// 上层明层（二至五层）可行走范围与碰撞
const _upperCache = {};
function upperInfo(n) {
  if (_upperCache[n]) return _upperCache[n];
  const lv = LEVELS[n - 1], a = lv.apothem;
  const bayW = (2 * a * TAN22) / 3;
  const w = bayW - 0.42;
  const info = {
    li: n - 2, lv, a, fy: lv.floorY, aOut: a + 1.08, aRail: a + 1.03,
    doorHalf: w / 2 - 0.07, innerR: a * 0.58 * SEC22, altarR: n === 5 ? 2.95 : 2.35,
  };
  _upperCache[n] = info;
  return info;
}
function upperAllowed(x, z, n) {
  return insideOct(x, z, upperInfo(n).a + 0.93);
}
function upperCollidesAt(x, z, n) {
  const u = upperInfo(n);
  const a = u.a;
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4, sa = Math.sin(ang), ca = Math.cos(ang);
    const v = x * sa + z * ca, uu = x * ca - z * sa;
    if (v > a + 0.9) return true; // 平座勾栏
    if (v > a - 0.26 && v < a + 0.24) {
      // 四正面中央门洞敞开可通行，其余为格扇墙
      const open = (i % 2 === 0) && Math.abs(uu) < u.doorHalf;
      if (!open) return true;
    }
  }
  // 内圈柱 8 根
  const cr = 0.62;
  for (let k = 0; k < 8; k++) {
    const ang = (k + 0.5) * Math.PI / 4;
    const dx = x - Math.sin(ang) * u.innerR, dz = z - Math.cos(ang) * u.innerR;
    if (dx * dx + dz * dz < cr * cr) return true;
  }
  // 中心佛坛与造像
  if (x * x + z * z < u.altarR * u.altarR) return true;
  return false;
}
const _FLOOR_CN = ['前庭', '一层', '二层', '三层', '四层', '五层'];
function fpSpawn(n, zone) {
  if (n === 0) return { x: 0, z: 34.6, h: 0, yaw: 0, pitch: 0.085 };
  if (n === 1) {
    if (zone === 'balcony') return { x: 0, z: 13.6, h: 4.4, yaw: Math.PI, pitch: -0.05 };
    return { x: 0, z: F1_PLAN.corridorInnerA - 1.25, h: 4.4, yaw: 0, pitch: 0.12 };
  }
  const u = upperInfo(n);
  if (zone === 'balcony') return { x: 0, z: u.a + 0.55, h: u.fy, yaw: Math.PI, pitch: -0.24 };
  return { x: 0, z: Math.max(3.2, u.a * 0.72), h: u.fy, yaw: 0, pitch: 0.12 };
}
function fpGotoFloor(n, opt = {}) {
  if (state.mode !== 'fp') return;
  n = Math.max(0, Math.min(5, n | 0));
  const zone = opt.zone || 'in';
  fp.floor = n; fp.zone = zone;
  const sp = fpSpawn(n, zone);
  fp.pos.set(sp.x, 0, sp.z);
  fp.floorH = sp.h; fp.smoothY = sp.h;
  fp.yaw = sp.yaw; fp.pitch = sp.pitch;
  fp.vx = fp.vz = 0; fp.bob = 0; fp.keys.clear(); fp.lastLoc = '';
  camera.position.set(fp.pos.x, fp.smoothY + fp.eye, fp.pos.z);
  camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
  updateCompassAndLocation(true);
  fpUpdateUI();
}
function fpToggleBalcony() {
  if (state.mode !== 'fp') return;
  if (fp.floor === 0) { fpGotoFloor(1, { zone: 'balcony' }); return; }
  const to = fp.zone === 'balcony' ? 'in' : 'balcony';
  fpGotoFloor(fp.floor, { zone: to });
}
function fpUpdateUI() {
  $$('#fp-floors [data-floor]').forEach((b) => b.classList.toggle('active', parseInt(b.dataset.floor, 10) === fp.floor));
  const bal = $('#fp-balcony');
  if (bal) {
    if (fp.floor === 0) { bal.style.display = 'none'; }
    else {
      bal.style.display = '';
      bal.classList.toggle('active', fp.zone === 'balcony');
      bal.textContent = fp.floor === 1
        ? (fp.zone === 'balcony' ? '回到殿内' : '出副阶 · 回廊')
        : (fp.zone === 'balcony' ? '返回殿内' : '出平座 · 俯瞰');
    }
  }
}""", 'fp upper helpers')

# detectLocation upper floors
rep("""function detectLocation(x, z, h) {
  if (h < 0.45) return '佛宫寺院 · 前庭';""",
"""function detectLocation(x, z, h) {
  if (fp.floor >= 2) {
    const u = upperInfo(fp.floor);
    let maxDot = -99;
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4;
      maxDot = Math.max(maxDot, x * Math.sin(ang) + z * Math.cos(ang));
    }
    const cn = _FLOOR_CN[fp.floor];
    if (maxDot > u.a - 0.02) return `${cn} · 平座回廊`;
    return `${cn} · 明层佛殿`;
  }
  if (fp.floor === 1 && fp.zone === 'balcony') return '一层 · 副阶回廊';
  if (fp.floor === 1 && state.mode === 'fp') {
    let maxDot = -99;
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4; maxDot = Math.max(maxDot, x * Math.sin(ang) + z * Math.cos(ang)); }
    if (maxDot > F1_PLAN.outerWallOuterA - 0.05 && fp.zone !== 'balcony') return '副阶回廊';
  }
  if (h < 0.45) return '佛宫寺院 · 前庭';""", 'detectLocation upper')

# tips
rep("""  '一层内槽 · 释迦牟尼佛': '释迦牟尼佛通高约 11 米，头顶为斗八藻井（直径 9.48 m、高 3.14 m）。',
};""",
"""  '一层内槽 · 释迦牟尼佛': '释迦牟尼佛通高约 11 米，头顶为斗八藻井（直径 9.48 m、高 3.14 m）。',
  '一层 · 副阶回廊': '副阶环廊一周，檐下为双杪斗拱；南望前庭、钟鼓楼与山门。',
  '二层 · 明层佛殿': '方形坛座上一佛二菩萨。二层是全塔倾斜最显著处：西南 23 号柱柱头偏移 576.4 mm。',
  '二层 · 平座回廊': '出南门即二层平座，可绕行一周俯瞰前庭；檐下为七铺作双杪双下昂。',
  '三层 · 明层佛殿': '八角坛座上塑四方佛；南檐下“释迦塔”匾为金明昌五年（1194）原匾。',
  '三层 · 平座回廊': '此处外檐斗拱为六铺作；可绕平座一周，近看转角铺作与风铃。',
  '四层 · 明层佛殿': '坛上为释迦、文殊、普贤与二弟子；南檐悬明武宗“天下奇观”匾。',
  '四层 · 平座回廊': '平座铺作减为五铺作，出跳逐层递减；凭栏可见五层攒尖顶与塔刹铁链。',
  '五层 · 明层佛殿': '最高明层：毗卢遮那佛与八大菩萨，上覆八角攒尖顶与斗八藻井。',
  '五层 · 平座回廊': '全塔最高观景处，楼面距地约 44.6 m：南望应县盆地、城郭与远处恒山余脉。',
};""", 'tips upper')

# enterFP: use spawn helper + floor param
rep("""  fp.pos.set(opt.x !== undefined ? opt.x : 0, 0, opt.z !== undefined ? opt.z : 34.6);
  fp.yaw = opt.yaw !== undefined ? opt.yaw : 0;
  fp.pitch = opt.pitch !== undefined ? opt.pitch : 0.085;
  fp.vx = fp.vz = 0; fp.bob = 0; fp.keys.clear();
  fp.locked = false; fp.paused = false; fp.everLocked = !opt.debug ? false : false;
  fp.lastLoc = '';
  if (opt.noHud) document.body.classList.add('fp-nohud'); else document.body.classList.remove('fp-nohud');
  const hAuto = opt.h !== null && opt.h !== undefined ? opt.h : (Math.abs(fp.pos.x) < 20 && Math.abs(fp.pos.z) < 20 ? 4.4 : 0);
  fp.floorH = hAuto; fp.smoothY = hAuto;
  camera.fov = 70; camera.near = 0.06; camera.updateProjectionMatrix();""",
"""  const initFloor = Math.max(0, Math.min(5, opt.floor !== undefined ? (opt.floor | 0) : (params.get('floor') ? parseInt(params.get('floor'), 10) : 0)));
  const initZone = opt.zone || params.get('zone') || 'in';
  fp.floor = initFloor; fp.zone = initZone;
  if (opt.x !== undefined && initFloor <= 1 && initZone !== 'balcony' && opt.x !== null) {
    fp.pos.set(opt.x, 0, opt.z !== undefined ? opt.z : 34.6);
    fp.yaw = opt.yaw !== undefined ? opt.yaw : 0;
    fp.pitch = opt.pitch !== undefined ? opt.pitch : 0.085;
    const hAuto = opt.h !== null && opt.h !== undefined ? opt.h : (Math.abs(fp.pos.x) < 20 && Math.abs(fp.pos.z) < 20 ? 4.4 : 0);
    fp.floorH = hAuto; fp.smoothY = hAuto;
  } else {
    const sp = fpSpawn(initFloor, initZone);
    fp.pos.set(sp.x, 0, sp.z);
    fp.floorH = sp.h; fp.smoothY = sp.h; fp.yaw = sp.yaw; fp.pitch = sp.pitch;
  }
  fp.vx = fp.vz = 0; fp.bob = 0; fp.keys.clear();
  fp.locked = false; fp.paused = false; fp.everLocked = !opt.debug ? false : false;
  fp.lastLoc = '';
  if (opt.noHud) document.body.classList.add('fp-nohud'); else document.body.classList.remove('fp-nohud');
  camera.fov = 70; camera.near = 0.06; camera.updateProjectionMatrix();""", 'enterFP floor init')

rep("""  syncViewUI();
  updateCompassAndLocation(true);
  if (!opt.debug) setTimeout(() => { if (state.mode === 'fp' && !fp.locked && !fp.paused && !fp.touchMode) { fp.everLocked = false; requestLock(); } }, 80);""",
"""  syncViewUI();
  updateCompassAndLocation(true);
  fpUpdateUI();
  if (!opt.debug) setTimeout(() => { if (state.mode === 'fp' && !fp.locked && !fp.paused && !fp.touchMode) { fp.everLocked = false; requestLock(); } }, 80);""", 'enterFP ui')

# fp-inside detection & compass
rep("    document.body.classList.toggle('fp-inside', /^一层|^副阶/.test(loc));",
    "    document.body.classList.toggle('fp-inside', /佛殿|内槽|回廊|入口/.test(loc) && !/平座|副阶回廊/.test(loc) && !/^佛宫寺/.test(loc));", 'fp-inside regex')

# updateFP movement branch
rep("""  const dx = fp.vx * dt, dz = fp.vz * dt;
  const tryMove = (nx, nz) => {
    const h = floorCandidate(nx, nz, fp.floorH);
    if (h === null) return false;
    if (collidesAt(nx, nz, h)) return false;
    fp.pos.x = nx; fp.pos.z = nz; fp.floorH = h;
    return true;
  };
  if (Math.abs(dx) > 1e-6 || Math.abs(dz) > 1e-6) {
    if (!tryMove(fp.pos.x + dx, fp.pos.z + dz)) {
      if (!tryMove(fp.pos.x + dx, fp.pos.z)) tryMove(fp.pos.x, fp.pos.z + dz);
    }
  }""",
"""  const dx = fp.vx * dt, dz = fp.vz * dt;
  if (fp.floor >= 2) {
    // 上层明层：地面恒为楼面标高，按墙体、门洞、内柱、佛坛与勾栏判定碰撞
    fp.floorH = upperInfo(fp.floor).fy;
    const tryUp = (nx, nz) => {
      if (!upperAllowed(nx, nz, fp.floor) || upperCollidesAt(nx, nz, fp.floor)) return false;
      fp.pos.x = nx; fp.pos.z = nz;
      return true;
    };
    if (Math.abs(dx) > 1e-6 || Math.abs(dz) > 1e-6) {
      if (!tryUp(fp.pos.x + dx, fp.pos.z + dz)) {
        if (!tryUp(fp.pos.x + dx, fp.pos.z)) tryUp(fp.pos.x, fp.pos.z + dz);
      }
    }
  } else {
    const tryMove = (nx, nz) => {
      const h = floorCandidate(nx, nz, fp.floorH);
      if (h === null) return false;
      if (collidesAt(nx, nz, h)) return false;
      fp.pos.x = nx; fp.pos.z = nz; fp.floorH = h;
      return true;
    };
    if (Math.abs(dx) > 1e-6 || Math.abs(dz) > 1e-6) {
      if (!tryMove(fp.pos.x + dx, fp.pos.z + dz)) {
        if (!tryMove(fp.pos.x + dx, fp.pos.z)) tryMove(fp.pos.x, fp.pos.z + dz);
      }
    }
  }""", 'updateFP upper movement')

# keyboard in FP: digits + B
rep("""      if (e.code === 'Escape' && fp.paused) { exitFP(); }
    } else if (state.ready && document.body.classList.contains('ready') && window.scrollY < window.innerHeight) {""",
"""      if (e.code === 'Escape' && fp.paused) { exitFP(); return; }
      if (/^Digit[1-5]$/.test(e.code) && !fp.paused) { e.preventDefault(); fpGotoFloor(parseInt(e.code.slice(5), 10)); return; }
      if (e.code === 'KeyB' && !fp.paused) { e.preventDefault(); fpToggleBalcony(); return; }
    } else if (state.ready && document.body.classList.contains('ready') && window.scrollY < window.innerHeight) {""", 'fp keyboard floors')

# bind fp floor buttons in setupFP
rep("""  $('#fp-exit')?.addEventListener('click', (e) => { e.stopPropagation(); exitFP(); });""",
"""  $$('#fp-floors [data-floor]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const n = parseInt(b.dataset.floor, 10);
    if (state.mode === 'fp') fpGotoFloor(n, { zone: fp.floor === n ? fp.zone : 'in' });
    if (document.pointerLockElement !== canvas && !fp.touchMode && !fp.paused) requestLockOrDrag();
  }));
  $('#fp-balcony')?.addEventListener('click', (e) => {
    e.stopPropagation();
    fpToggleBalcony();
    if (document.pointerLockElement !== canvas && !fp.touchMode && !fp.paused) requestLockOrDrag();
  });
  $('#fp-exit')?.addEventListener('click', (e) => { e.stopPropagation(); exitFP(); });""", 'fp floor bindings')

# upper lights in main loop
rep("  if (pagoda.interior.lights.dome) pagoda.interior.lights.dome.intensity = 20 + nf * 10;",
    "  if (pagoda.interior.lights.dome) pagoda.interior.lights.dome.intensity = 20 + nf * 10;\n  for (let li = 1; li <= 4; li++) { const L = pagoda.interior.lights['upper' + li]; if (L) L.intensity = 26 + nf * 14; }", 'upper lights loop')

# exports
rep("window.__YX = { snapTransitions, focusKey, focusLayer, clearFocus, pickAtom, computeAtomBox, get state() { return state; },",
    "window.__YX = { snapTransitions, focusKey, focusLayer, clearFocus, pickAtom, computeAtomBox, fpGotoFloor, fpToggleBalcony, upperCollidesAt, get state() { return state; },", 'exports fp')

p.write_text(s, encoding='utf-8')
print('main fp patched')

# ============================ interior.js: upper floor lights ============================
p = base / 'src' / 'interior.js'
s = p.read_text(encoding='utf-8')
a = """    // 标签锚点
    cutLabels.push({ type: 'ming', level: li + 1,"""
b = """    // 各层明层补光（随 fx 组，不随爆炸移动）
    {
      const Lf = new THREE.PointLight(0xffe6c8, 24, Math.max(16, a * 2.6), 2.0);
      Lf.position.set(0, fy + Math.min(2.7, bodyH * 0.74), 0);
      g.add(Lf);
      lights['upper' + li] = Lf;
    }
    // 标签锚点
    cutLabels.push({ type: 'ming', level: li + 1,"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('interior upper lights patched')

# ============================ index.html: fp floors bar ============================
p = base / 'index.html'
s = p.read_text(encoding='utf-8')
a = """    <div class="fp-crosshair" aria-hidden="true"><i></i><i></i><b></b></div>"""
b = """    <div class="fp-floors" id="fp-floors" role="toolbar" aria-label="登临楼层">
      <span class="ff-kicker">登临</span>
      <button type="button" data-floor="0">前庭</button>
      <button type="button" data-floor="1">一层</button>
      <button type="button" data-floor="2">二层</button>
      <button type="button" data-floor="3">三层</button>
      <button type="button" data-floor="4">四层</button>
      <button type="button" data-floor="5">五层</button>
      <span class="ff-sep"></span>
      <button type="button" class="fp-balcony" id="fp-balcony">出平座 · 俯瞰</button>
    </div>
    <div class="fp-crosshair" aria-hidden="true"><i></i><i></i><b></b></div>"""
assert a in s
s = s.replace(a, b, 1)
a = """      <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 移动</span>
      <span><kbd>鼠标</kbd> 环视</span>"""
b = """      <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 移动</span>
      <span><kbd>鼠标</kbd> 环视</span>
      <span><kbd>1</kbd>–<kbd>5</kbd> 登临各层</span>
      <span><kbd>B</kbd> 平座俯瞰</span>"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('index fp bar patched')

# ============================ styles.css ============================
p = base / 'styles.css'
s = p.read_text(encoding='utf-8')
s = s.replace(".layer-focus {\n  position: absolute; z-index: 21; left: 50%; bottom: 86px;", ".layer-focus {\n  position: absolute; z-index: 21; left: 50%; bottom: 118px;")
s = s.replace("  .layer-focus { bottom: 152px; left: 8px; right: 8px;", "  .layer-focus { bottom: 168px; left: 8px; right: 8px;")
s += r'''

/* ==========================================================================
   第一视角 · 登临楼层栏
   ========================================================================== */
.fp-floors {
  position: absolute; left: 50%; top: 106px; transform: translateX(-50%); z-index: 3;
  display: flex; align-items: center; gap: 2px; padding: 4px 5px 4px 12px; border-radius: 999px;
  background: rgba(14, 13, 13, .54); border: 1px solid rgba(255, 236, 205, .18);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); white-space: nowrap;
  pointer-events: auto; max-width: calc(100vw - 20px);
}
.fp-floors .ff-kicker { font-size: 10px; letter-spacing: .24em; color: rgba(242, 222, 186, .62); margin-right: 6px; }
.fp-floors .ff-sep { width: 1px; height: 16px; background: rgba(255, 236, 205, .2); margin: 0 5px; flex: none; }
.fp-floors button {
  appearance: none; border: 0; background: transparent; color: rgba(246, 234, 214, .84);
  font-family: var(--serif); font-weight: 700; font-size: 12.5px; letter-spacing: .08em;
  padding: 7px 11px; border-radius: 999px; cursor: pointer; transition: background .22s, color .22s;
}
.fp-floors button:hover { background: rgba(255, 255, 255, .12); color: #fff; }
.fp-floors button.active { background: linear-gradient(135deg, #eacb90, #c99a55); color: #1c1611; }
.fp-floors .fp-balcony { border: 1px solid rgba(236, 201, 135, .34); color: #f2d7a4; }
.fp-floors .fp-balcony.active { border-color: transparent; }
.fp-nohud .fp-floors { display: none !important; }
.fp-paused .fp-floors { pointer-events: none; }
body.fp-mode.fp-inside .fp-loc { top: 20px; }

@media (max-width: 900px) {
  .fp-floors { top: 92px; padding: 3px 4px 3px 8px; overflow-x: auto; justify-content: flex-start; scrollbar-width: none; }
  .fp-floors::-webkit-scrollbar { display: none; }
  .fp-floors .ff-kicker { display: none; }
  .fp-floors button { padding: 6px 9px; font-size: 12px; flex: none; }
  .fp-mode.fp-inside .fp-loc { top: 14px; left: 16px; width: calc(100vw - 120px); }
}
'''
p.write_text(s, encoding='utf-8')
print('styles fp patched')
