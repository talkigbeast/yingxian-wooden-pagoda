# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
NL = chr(10)

def rep(a, b, label, count=1):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, count)
    print('ok', label)

# 1) import LEVELS
rep("import { VIEW_PRESETS, APOTHEMS, BASE_Y, F1_PLAN, LIGHTING } from './config.js';",
    "import { VIEW_PRESETS, APOTHEMS, BASE_Y, F1_PLAN, LIGHTING, LEVELS } from './config.js';", 'import LEVELS')

# 2) state.focus
rep("  explode: false,\n  estage: 1,\n  ep: 0,\n};",
    "  explode: false,\n  estage: 1,\n  ep: 0,\n  focus: null, // 当前聚焦：'layer:xxx' 或原子 key\n};", 'state.focus')

# 3) orbit limits
rep("""  controls.minDistance = 7.5;
  controls.maxDistance = 200;
  controls.minPolarAngle = 0.08;
  controls.maxPolarAngle = Math.PI * 0.489;""",
"""  // 自由视角：最近可贴近构件（0.6 m），最远可退到城外；允许低机位仰视（极角接近 180°）
  controls.minDistance = 0.6;
  controls.maxDistance = 420;
  controls.minPolarAngle = 0.01;
  controls.maxPolarAngle = Math.PI * 0.985;""", 'orbit limits')

# 4) clamp target
rep("""function clampOrbitTarget() {
  const t = controls.target;
  const wide = state.explode;
  t.x = THREE.MathUtils.clamp(t.x, wide ? -44 : -26, wide ? 44 : 26);
  t.y = THREE.MathUtils.clamp(t.y, 4, wide ? 108 : 58);
  t.z = THREE.MathUtils.clamp(t.z, wide ? -44 : -26, wide ? 44 : 26);
}""",
"""function clampOrbitTarget() {
  const t = controls.target;
  const wide = state.explode;
  t.x = THREE.MathUtils.clamp(t.x, wide ? -110 : 70, wide ? 110 : 70);
  t.y = THREE.MathUtils.clamp(t.y, wide ? -20 : 0.15, wide ? 140 : 96);
  t.z = THREE.MathUtils.clamp(t.z, wide ? -110 : 70, wide ? 110 : 70);
}""", 'clampOrbitTarget')

# 5) maxDistance resets
s = s.replace("controls.maxDistance = 200;", "controls.maxDistance = 420;")
s = s.replace("if (controls) controls.maxDistance = 200;", "if (controls) controls.maxDistance = 420;")
print('ok maxDistance')

# 6) syncViewUI: focus includes state.focus, updateFocusUI
rep("""  const focus = state.mode === 'orbit' && (state.explode || state.cutaway || state.view !== 'overview');
  document.body.classList.toggle('focus-mode', focus);
  if (state.ready) { updateHotspots(); updateCutLabels(); }""",
"""  const focus = state.mode === 'orbit' && (state.explode || state.cutaway || state.view !== 'overview' || !!state.focus);
  document.body.classList.toggle('focus-mode', focus);
  if (state.ready) { updateHotspots(); updateCutLabels(); updateFocusUI(); }""", 'syncViewUI focus')

# 7) applyPresetNow / setPreset / enterExplode / enterFP reset focus state
rep("""function applyPresetNow(name) {
  if (state.explode) hardResetExplode();
  const p = getPreset(name);""",
"""function applyPresetNow(name) {
  if (state.explode) hardResetExplode();
  resetFocusState();
  const p = getPreset(name);""", 'applyPresetNow reset focus')
rep("""function setPreset(name) {
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });
  if (state.explode) exitExplode({ silent: true, restore: false });
  if (!VIEW_PRESETS[name]) return;""",
"""function setPreset(name) {
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });
  if (state.explode) exitExplode({ silent: true, restore: false });
  resetFocusState();
  if (!VIEW_PRESETS[name]) return;""", 'setPreset reset focus')
rep("""function enterExplode(stage = state.estage || 1, opt = {}) {
  if (!pagoda) return;
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });""",
"""function enterExplode(stage = state.estage || 1, opt = {}) {
  if (!pagoda) return;
  resetFocusState();
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });""", 'enterExplode reset focus')

# 8) insert focus system before explode section
marker = """// ---------------------------------------------------------------------------
// 爆炸分解模式（按层 / 按构件 / 至基础件 + 进度滑杆 + 组合还原）
// ---------------------------------------------------------------------------"""
focus_code = r'''// ---------------------------------------------------------------------------
// 自由聚焦：双击构件 / 选择层位 → 自动取景，可继续自由旋转、仰视、贴近
// ---------------------------------------------------------------------------
const LAYER_NAME = {
  platform: '台基', f1: '一层 · 佛殿', f2: '二层 · 明层', f3: '三层 · 明层', f4: '四层 · 明层', f5: '五层 · 攒尖顶', finial: '塔刹',
};
const LAYER_FOCUS_SUB = {
  platform: '下层方台 40 m · 上层八角对边 35.47 m · 17 处角兽',
  f1: '副阶回廊 · 释迦牟尼坐像 · 斗八藻井 · 六幅壁画',
  f2: '一佛二菩萨 · 平座回廊 · 转角铺作',
  f3: '四方佛 · “释迦塔”金代原匾 · 平座回廊',
  f4: '释迦与文殊普贤 · “天下奇观”匾 · 平座回廊',
  f5: '毗卢遮那佛与八大菩萨 · 八角攒尖顶 · 垂脊铁链',
  finial: '仰莲刹座 · 覆钵 · 五重相轮 · 圆光仰月 · 宝盖宝珠',
};
const PART_LABEL = {
  base: '台基', stairS: '南踏道', stairN: '北踏道', stairE: '东踏道', stairW: '西踏道', rail: '勾栏', lion: '角兽石狮',
  column: '柱网', wall: '墙体与格扇', balcony: '平座与勾栏', dougong: '斗拱', roof: '屋面', plaque: '匾额',
  dark: '暗层斜撑', interior: '室内', shrine: '佛像与佛坛', pole: '刹杆', bowl: '覆钵', rings: '相轮', head: '圆光仰月宝盖', chain: '铁链',
};
const UNIT_LABEL = {
  fujie: '副阶柱', eave: '檐柱', beam: '额枋', inner: '内槽柱', shrine: '佛殿柱', body: '墙身', lattice: '格扇门窗',
  floor: '楼板', rail: '勾栏', ceiling: '回廊顶', corridorWall: '回廊墙', lantern: '宫灯', mural: '壁画', caisson: '斗八藻井',
  altar: '佛坛', buddha: '释迦牟尼坐像', mandorla: '背光', table: '供桌', skin: '瓦面', rafter: '椽飞', tileend: '瓦当滴水',
  ridge: '垂脊', bell: '风铃', dou: '栌斗与散斗', gong: '拱', ang: '下昂', brick: '砖砌刹座', lotus: '仰莲', halo: '圆光',
  moon: '仰月', canopy: '宝盖', pearl: '宝珠', spire: '刹尖', chain: '铁链',
};

const _m4 = new THREE.Matrix4(), _vA = new THREE.Vector3(), _bTmp = new THREE.Box3();
function computeAtomBox(a, skipUpdate = false) {
  const box = new THREE.Box3(); box.makeEmpty();
  if (!skipUpdate) pagoda.root.updateMatrixWorld(true);
  const addObj = (o) => {
    if (o.visible === false) return;
    if (o.isInstancedMesh) {
      const geo = o.geometry;
      if (!geo.boundingSphere) geo.computeBoundingSphere();
      const c0 = geo.boundingSphere.center, r0 = geo.boundingSphere.radius;
      const arr = o.instanceMatrix.array;
      for (let i = 0; i < o.count; i++) {
        _m4.fromArray(arr, i * 16);
        const s = Math.max(
          Math.hypot(_m4.elements[0], _m4.elements[1], _m4.elements[2]),
          Math.hypot(_m4.elements[4], _m4.elements[5], _m4.elements[6]),
          Math.hypot(_m4.elements[8], _m4.elements[9], _m4.elements[10]),
        );
        if (s < 1e-4) continue;
        _m4.premultiply(o.matrixWorld);
        _vA.copy(c0).applyMatrix4(_m4);
        _bTmp.min.set(_vA.x - r0 * s, _vA.y - r0 * s, _vA.z - r0 * s);
        _bTmp.max.set(_vA.x + r0 * s, _vA.y + r0 * s, _vA.z + r0 * s);
        box.union(_bTmp);
      }
      return;
    }
    if (o.isMesh && o.geometry) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      _bTmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
      box.union(_bTmp);
      return;
    }
    for (const ch of o.children) addObj(ch);
  };
  if (a.kind === 'object') addObj(a.obj);
  else for (const ch of a.group.children) addObj(ch);
  return box;
}

function frameBox(box, opt = {}) {
  if (box.isEmpty()) return;
  const c = box.getCenter(new THREE.Vector3());
  const r = Math.max(0.5, box.getSize(new THREE.Vector3()).length() * 0.5);
  const dir = opt.dir ? new THREE.Vector3(opt.dir[0], opt.dir[1], opt.dir[2]) : camera.position.clone().sub(controls.target);
  if (dir.lengthSq() < 1e-4) dir.set(0.52, 0.28, 0.81);
  dir.normalize();
  if (dir.y > 0.84) { dir.y = 0.5; dir.normalize(); }
  const fov = opt.fov || 38;
  const vHalf = (fov * Math.PI / 180) / 2;
  const hHalf = Math.atan(Math.tan(vHalf) * Math.min(1, camera.aspect));
  const dist = (r / Math.sin(Math.min(vHalf, hHalf))) * (opt.pad || 1.16) + r * 0.1;
  const pos = c.clone().addScaledVector(dir, dist);
  if (opt.minY !== undefined && pos.y < opt.minY) pos.y = opt.minY;
  startCamTween(pos, c, fov, opt.snap ? 0.02 : 1.2);
}

function startCamTween(toPos, toTgt, fov, dur) {
  camTween = {
    t: 0, dur,
    fromPos: camera.position.clone(), fromTgt: controls.target.clone(), fromFov: camera.fov,
    toPos: toPos.clone(), toTgt: toTgt.clone(), toFov: fov,
    onDone: () => { controls.enabled = true; controls.update(); },
  };
  controls.enabled = false;
}

function resetFocusState() {
  if (!state.focus) return;
  state.focus = null;
  updateFocusUI();
}

function pickAtom(cx, cy) {
  const rc = new THREE.Raycaster();
  rc.setFromCamera(new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1), camera);
  const hits = rc.intersectObjects(pagoda.root.children, true);
  for (const h of hits) {
    const o0 = h.object;
    if (!o0.isMesh && !o0.isInstancedMesh) continue;
    let o = o0;
    while (o) {
      if (o.userData && o.userData.__atomKey) return { key: o.userData.__atomKey, hit: h };
      if (o.name && o.name.indexOf('atom:') === 0) return { key: o.name.slice(5), hit: h };
      o = o.parent;
    }
  }
  return null;
}

function focusKey(key, opt = {}) {
  const a = pagoda && pagoda.explode.atoms.get(key);
  if (!a) return false;
  if (state.explode) exitExplode({ silent: true, restore: false });
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });
  closeHotspot();
  const box = computeAtomBox(a);
  if (box.isEmpty()) return false;
  state.focus = key;
  const layerIdx = ['f1', 'f2', 'f3', 'f4', 'f5'].indexOf(a.layer);
  const inside = layerIdx >= 0 && ['shrine', 'interior', 'dark'].indexOf(a.part) >= 0;
  if (inside) {
    const lv = LEVELS[layerIdx];
    const c = box.getCenter(new THREE.Vector3());
    const camZ = Math.min(c.z + 0.64 * lv.apothem, lv.apothem - 1.25);
    const pos = new THREE.Vector3(c.x * 0.4, lv.floorY + 1.65, camZ);
    const tgt = new THREE.Vector3(c.x, Math.min(c.y, lv.floorY + (layerIdx === 0 ? 7.2 : 3.4)), c.z);
    startCamTween(pos, tgt, 58, opt.snap ? 0.02 : 1.25);
  } else {
    frameBox(box, { pad: opt.pad || 1.16, fov: opt.fov || 38, minY: 0.9, snap: opt.snap });
  }
  updateFocusUI();
  syncViewUI();
  return true;
}

function focusLayer(layer, opt = {}) {
  if (layer === 'all') { clearFocus(); return; }
  if (state.focus === 'layer:' + layer && !opt.force) { clearFocus(); return; }
  if (state.explode) exitExplode({ silent: true, restore: false });
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });
  closeHotspot();
  pagoda.root.updateMatrixWorld(true);
  const box = new THREE.Box3(); box.makeEmpty();
  for (const a of pagoda.explode.atoms.values()) {
    if (a.layer !== layer) continue;
    const b2 = computeAtomBox(a, true);
    if (!b2.isEmpty()) box.union(b2);
  }
  if (box.isEmpty()) return;
  state.focus = 'layer:' + layer;
  const dir = camera.position.clone().sub(controls.target);
  if (dir.lengthSq() < 1e-3) dir.set(0.52, 0.28, 0.81);
  dir.normalize();
  if (dir.y < 0.08) dir.y = 0.16;
  dir.normalize();
  frameBox(box, { dir: dir.toArray(), pad: 1.14, fov: 36, snap: opt.snap });
  updateFocusUI();
  syncViewUI();
}

function clearFocus(opt = {}) {
  const had = !!state.focus;
  state.focus = null;
  updateFocusUI();
  if (opt.keep || !had) return;
  setPreset('overview');
}

function updateFocusUI() {
  const chip = $('#focus-chip');
  if (chip) {
    if (state.focus && state.mode === 'orbit') {
      let title = '', sub = '';
      if (state.focus.indexOf('layer:') === 0) {
        const l = state.focus.slice(6);
        title = '层级聚焦 · ' + (LAYER_NAME[l] || l);
        sub = LAYER_FOCUS_SUB[l] || '';
      } else {
        const [layer, part, unit] = state.focus.split('|');
        title = (LAYER_NAME[layer] || layer) + ' › ' + (PART_LABEL[part] || part) + ' › ' + (UNIT_LABEL[unit] || unit);
        sub = '已框选该构件：拖动可绕其自由旋转 · 滚轮贴近或拉远 · 右键平移';
      }
      const t = $('#fc-title'), sb = $('#fc-sub');
      if (t) t.textContent = title;
      if (sb) sb.textContent = sub;
      chip.classList.add('show');
    } else {
      chip.classList.remove('show');
    }
  }
  $$('#layer-focus button').forEach((b) => {
    const l = b.dataset.flayer;
    b.classList.toggle('active', l === 'all' ? !state.focus : state.focus === 'layer:' + l);
  });
}

'''
rep(marker, focus_code + marker, 'insert focus system')

# 9) hotspots hide when focusing
rep("  const show = state.ready && state.mode === 'orbit' && !state.cutaway && !state.explode && state.view === 'overview';\n  if (layer) layer.classList.toggle('hidden-layer', !show);",
    "  const show = state.ready && state.mode === 'orbit' && !state.cutaway && !state.explode && !state.focus && state.view === 'overview';\n  if (layer) layer.classList.toggle('hidden-layer', !show);", 'hotspot hide')

# 10) enterFP reset focus
rep("""function enterFP(opt = {}) {
  if (state.mode === 'fp') return;
  if (state.explode) exitExplode({ silent: true, restore: false });""",
"""function enterFP(opt = {}) {
  if (state.mode === 'fp') return;
  resetFocusState();
  if (state.explode) exitExplode({ silent: true, restore: false });""", 'enterFP reset focus')

# 11) keyboard: Esc clears focus
rep("""      if (e.code === 'Escape' && fp.paused) { exitFP(); }
    } else if (state.ready && document.body.classList.contains('ready') && window.scrollY < window.innerHeight) {""",
"""      if (e.code === 'Escape' && fp.paused) { exitFP(); }
    } else if (state.ready && document.body.classList.contains('ready') && window.scrollY < window.innerHeight) {
      if (e.code === 'Escape' && state.focus) { clearFocus(); return; }""", 'esc clears focus')

# 12) setupUI: layer focus buttons, chip clear, dblclick
rep("""  // 爆炸分解控制条
  $$('#exp-stages button').forEach((b) => b.addEventListener('click', () => setExplodeStage(parseInt(b.dataset.estage, 10))));""",
"""  // 层位聚焦 & 构件聚焦
  $$('#layer-focus button').forEach((b) => b.addEventListener('click', () => {
    const l = b.dataset.flayer;
    if (l === 'all') clearFocus(); else focusLayer(l);
  }));
  $('#fc-clear')?.addEventListener('click', () => clearFocus());
  canvas.addEventListener('dblclick', (e) => {
    if (state.mode !== 'orbit' || state.explode || !state.ready) return;
    const p = pickAtom(e.clientX, e.clientY);
    if (p && p.key) focusKey(p.key);
  });
  // 爆炸分解控制条
  $$('#exp-stages button').forEach((b) => b.addEventListener('click', () => setExplodeStage(parseInt(b.dataset.estage, 10))));""", 'setupUI focus bindings')

# 13) exports
rep("window.__YX = { snapTransitions, get state() { return state; },",
    "window.__YX = { snapTransitions, focusKey, focusLayer, clearFocus, pickAtom, computeAtomBox, get state() { return state; },", 'exports')

p.write_text(s, encoding='utf-8')
print('main focus patched')
