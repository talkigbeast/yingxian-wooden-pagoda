import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { VIEW_PRESETS, APOTHEMS, BASE_Y, F1_PLAN, LIGHTING, LEVELS, TAN22, SEC22 } from './config.js';
import { createMaterials } from './materials.js';
import { createPagoda, facePoint } from './pagoda.js';
import { createEnvironment } from './environment.js';
import { AmbientAudio } from './audio.js';
import { initPage } from './page.js';

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));

const params = new URLSearchParams(location.search);
const canvas = $('#scene');
const loader = $('#loader');
const ldr = {
  bar: $('#loader-bar'), pct: $('#loader-pct'), text: $('#loader-text'),
};
const setLoader = (p, text) => {
  if (ldr.bar) ldr.bar.style.width = `${p}%`;
  if (ldr.pct) ldr.pct.textContent = `${String(Math.round(p)).padStart(2, '0')}`;
  if (ldr.text && text) ldr.text.textContent = text;
};
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

const state = {
  mode: 'orbit', // orbit | fp
  time: 'golden',
  view: 'overview',
  cutaway: false,
  prevView: 'overview',
  ready: false,
  soundOn: false,
  heroVisible: true,
  explode: false,
  estage: 1,
  ep: 0,
  focus: null, // 当前聚焦：'layer:xxx' 或原子 key
};

let renderer, scene, camera, controls, composer, bloomPass, env, pagoda, M, audio;
let clock;
let time = 0;
let camTween = null;
let usePost = true;
let sun, hemi, fill; // 环境引用
let glowMats = [];
let pavilionLights = [];

// 渲染性能自适应状态：帧率持续偏低时逐级降分辨率 / 关辉光 / 退化为直接渲染
const perf = { maxPR: 1.6, pr: 1.6, minPR: 0.7, acc: 0, n: 0, t: 0, cool: 0, sampled: false };
let shadowFrames = 8;      // 首帧若干帧刷新阴影贴图
let lastCutState = false;  // 剖视切换时刷新阴影
let _compassW = 0;         // 指南针轨道宽度缓存（避免逐帧读布局）

// ---------------------------------------------------------------------------
// 初始化
// ---------------------------------------------------------------------------
async function init() {
  initPage();

  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const isMobile = coarse || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  // 后处理管线自带 MSAA（多重采样 RT），默认帧缓冲不再重复开抗锯齿
  usePost = !isMobile;
  // 说明：无头截图环境也保留后处理，便于验收辉光效果
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !usePost, powerPreference: 'high-performance', alpha: false });
  } catch (err) {
    showFatal('无法创建 WebGL 上下文。请使用支持 WebGL 2 的现代浏览器（Chrome / Edge / Safari / Firefox）。');
    return;
  }
  if (!renderer.capabilities.isWebGL2) {
    showFatal('当前浏览器不支持 WebGL 2，无法呈现木塔三维场景。');
    return;
  }
  const dprCap = isMobile ? 1.3 : 1.6;
  const pr = Math.min(window.devicePixelRatio || 1, dprCap);
  perf.maxPR = pr; perf.pr = pr;
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // 阴影贴图按需刷新（太阳静态、投影体基本静止）：避免每帧重绘 2048² 阴影图
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xe2b48d, 0.00145);

  camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 2200);
  camera.position.set(84, 58, 140);

  controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 30, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.52;
  controls.zoomSpeed = 0.8;
  controls.panSpeed = 0.7;
  // 自由视角：最近可贴近构件（0.6 m），最远可退到城外；允许低机位仰视（极角接近 180°）
  controls.minDistance = 0.6;
  controls.maxDistance = 420;
  controls.minPolarAngle = 0.01;
  controls.maxPolarAngle = Math.PI * 0.985;
  controls.enabled = false;
  controls.addEventListener('change', clampOrbitTarget);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---- 字体就绪后生成牌匾书法等贴图 ----
  setLoader(12, '研墨 · 题写匾额');
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('700 20px "Noto Serif SC"', '应县木塔佛宫寺释迦塔'),
        document.fonts.load('400 20px "Noto Serif SC"', '应县木塔佛宫寺释迦塔'),
        document.fonts.ready,
      ]),
      new Promise((r) => setTimeout(r, 1400)),
    ]);
  } catch (e) { /* 忽略字体加载失败 */ }
  await nextFrame();

  setLoader(22, '垒石 · 砌筑台基');
  M = createMaterials();
  await nextFrame();

  setLoader(36, '架木 · 铺作 416 组斗拱');
  env = createEnvironment(M, scene);
  sun = env.sun; hemi = env.hemi; fill = env.fill;
  await nextFrame();

  setLoader(56, '举折 · 六重檐与五层明楼');
  pagoda = createPagoda(M, renderer, (p) => setLoader(56 + p * 26, '举折 · 六重檐与五层明楼'));
  scene.add(pagoda.root);
  await nextFrame();

  setLoader(86, '丹青 · 塑像、壁画与藻井');
  // 收集可发光的窗与灯
  scene.traverse((o) => {
    if (o.isMesh && o.material && o.material.userData && o.material.userData.isWindowGlow) {
      if (!glowMats.includes(o.material)) glowMats.push(o.material);
    }
    if (o.isPointLight && o.userData.pavilionLight) pavilionLights.push(o);
  });
  await nextFrame();

  setLoader(94, '布置天光 · 云气与松柏');
  setupHotspots();
  setupCutLabels();
  setupExplodeLabels();
  setupUI();
  setupFP();
  audio = new AmbientAudio();

  // 后处理管线
  if (usePost) setupComposer();

  // 初始时间与视图
  const tParam = params.get('time');
  if (tParam && LIGHTING[tParam]) { state.time = tParam; env.applyImmediate(tParam); }
  syncTimeUI();

  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) clock.getDelta(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 预编译着色器，避免首帧卡顿
  try { renderer.compile(scene, camera); } catch (e) { /* 忽略 */ }

  clock = new THREE.Clock();
  setLoader(99, '开塔 · 即将呈现');
  await nextFrame();

  const debugFP = params.get('fp') === '1';
  const viewParam = params.get('view');
  if (viewParam && VIEW_PRESETS[viewParam]) {
    applyPresetNow(viewParam);
  } else {
    const hp = getPreset('overview');
    camera.position.set(...hp.pos);
    controls.target.set(...hp.target);
    camera.fov = hp.fov; camera.updateProjectionMatrix();
    controls.update();
  }

  // 爆炸分解调试参数：?explode=1&estage=1..3&ep=0..1
  if (params.get('explode') === '1' || params.get('estage')) {
    enterExplode(parseInt(params.get('estage') || '1', 10), { instant: true });
    if (params.get('ep') !== null) setExplodeProgress(parseFloat(params.get('ep')));
  }

  // 首帧渲染
  if (usePost) composer.render(); else renderer.render(scene, camera);

  state.ready = true;
  renderer.setAnimationLoop(loop);

  if (params.get('tour') === '1') {
    hideLoaderImmediate();
    startTour({ idx: parseInt(params.get('stop') || '0', 10) || 0, t: parseFloat(params.get('tp') || '0') || 0 });
  } else if (debugFP) {
    hideLoaderImmediate();
    enterFP({ debug: true, x: parseFloat(params.get('x') || '0'), z: parseFloat(params.get('z') || '34.5'), yaw: parseFloat(params.get('yaw') || '0') * Math.PI / 180, pitch: parseFloat(params.get('pitch') || '7') * Math.PI / 180, h: params.get('h') !== null ? parseFloat(params.get('h')) : null, noHud: params.get('hud') === '0' });
  } else {
    await nextFrame();
    await nextFrame();
    finishLoading();
  }
}

function showFatal(msg) {
  const el = $('#fatal');
  if (el) { el.querySelector('.fatal-msg').textContent = msg; el.classList.add('show'); }
  loader && loader.classList.add('done');
}
function hideLoaderImmediate() {
  loader.classList.add('instant-done');
  document.body.classList.add('ready', 'no-intro');
  if (ldr.bar) ldr.bar.style.width = '100%';
}
function finishLoading() {
  setLoader(100, '开塔');
  setTimeout(() => {
    loader.classList.add('done');
    document.body.classList.add('ready');
    // 开场镜头：由远及近，落位到主视觉
    if (!params.get('fp') && !params.get('view') && !params.get('explode') && !params.get('estage') && params.get('anim') !== '0') {
      const hero = getPreset('overview');
      const fromPos = new THREE.Vector3(84, 58, 140), fromTgt = new THREE.Vector3(0, 30, 0), fromFov = 42;
      camera.position.copy(fromPos); controls.target.copy(fromTgt); camera.fov = fromFov; camera.updateProjectionMatrix();
      flyTo(hero.pos, hero.target, hero.fov, 3000, () => { controls.enabled = true; });
    } else {
      controls.enabled = true;
    }
  }, 420);
  setTimeout(() => { if (loader) loader.style.display = 'none'; }, 1700);
}

// ---------------------------------------------------------------------------
// 后处理
// ---------------------------------------------------------------------------
function setupComposer() {
  const w = window.innerWidth, h = window.innerHeight;
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 2 });
  composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.26, 0.58, 1.02);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
}

function applyRenderScale() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(perf.pr);
  renderer.setSize(w, h, false);
  if (composer) { composer.setPixelRatio(perf.pr); composer.setSize(w, h); }
}
function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  _compassW = 0;
  renderer.setPixelRatio(perf.pr);
  renderer.setSize(w, h, false);
  if (composer) { composer.setPixelRatio(perf.pr); composer.setSize(w, h); }
  shadowFrames = Math.max(shadowFrames, 2);
  onScroll();
}

function onScroll() {
  // 离开首屏后暂停 3D 渲染，节省电量
  state.heroVisible = window.scrollY < window.innerHeight * 1.25;
  const top = window.scrollY || document.documentElement.scrollTop;
  const bar = $('#scroll-progress');
  if (bar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, top / max) : 0})`;
  }
  const topbar = $('#topbar');
  if (topbar) topbar.classList.toggle('scrolled', top > 40);
}

// ---------------------------------------------------------------------------
// 视角控制
// ---------------------------------------------------------------------------
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function clampOrbitTarget() {
  const t = controls.target;
  const wide = state.explode;
  t.x = THREE.MathUtils.clamp(t.x, wide ? -110 : -70, wide ? 110 : 70);
  t.y = THREE.MathUtils.clamp(t.y, wide ? -20 : 0.15, wide ? 140 : 96);
  t.z = THREE.MathUtils.clamp(t.z, wide ? -110 : -70, wide ? 110 : 70);
  // 机位最低保持在地面以上（0.42 m）：向下翻转视角时贴地仰视，
  // 不再穿到地下把民居、农田当作悬空方块从底面看穿（画面“满天飞砖”）。
  const MIN_CAM_Y = 0.42;
  if (state.mode !== 'fp' && camera.position.y < MIN_CAM_Y) {
    camera.position.y = MIN_CAM_Y;
    camera.lookAt(t);
  }
}

function flyTo(pos, target, fov, duration = 1500, onDone) {
  const toPos = new THREE.Vector3(...pos), toTgt = new THREE.Vector3(...target);
  camTween = {
    t: 0, dur: duration / 1000,
    fromPos: camera.position.clone(), fromTgt: controls.target.clone(), fromFov: camera.fov,
    toPos, toTgt, toFov: fov, onDone,
  };
  controls.enabled = false;
}

const MOBILE_HERO = { pos: [76, 34, 152], target: [-8.5, 28.2, 0], fov: 39.5 };
function getPreset(name) {
  if (window.innerWidth < 760 && (name === 'hero' || name === 'overview')) return MOBILE_HERO;
  return VIEW_PRESETS[name] || VIEW_PRESETS.hero;
}

function applyPresetNow(name) {
  if (state.explode) hardResetExplode();
  resetFocusState();
  const p = getPreset(name);
  camTween = null;
  if (name === 'cutaway') {
    state.cutaway = true; pagoda.setCutaway(true);
  } else {
    state.cutaway = false; pagoda.setCutaway(false);
  }
  camera.position.set(...p.pos); controls.target.set(...p.target);
  camera.fov = p.fov; camera.updateProjectionMatrix();
  controls.update();
  controls.enabled = true;
  state.view = name === 'cutaway' ? state.view : name;
  syncViewUI();
}

function setPreset(name) {
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });
  if (state.explode) exitExplode({ silent: true, restore: false });
  resetFocusState();
  if (!VIEW_PRESETS[name]) return;
  const p = getPreset(name);
  if (name === 'cutaway') {
    state.cutaway = true; pagoda.setCutaway(true);
    closeHotspot();
  } else {
    if (state.cutaway) { state.cutaway = false; pagoda.setCutaway(false); }
    state.view = name;
  }
  flyTo(p.pos, p.target, p.fov, 1650, () => { controls.enabled = true; });
  syncViewUI();
  syncModeUI();
}

function syncViewUI() {
  $$('#dock [data-view]').forEach((b) => b.classList.toggle('active', !state.explode && !state.cutaway && state.mode === 'orbit' && b.dataset.view === state.view));
  const focus = state.mode === 'orbit' && (state.explode || state.cutaway || state.view !== 'overview' || !!state.focus);
  document.body.classList.toggle('focus-mode', focus);
  if (state.ready) { updateHotspots(); updateCutLabels(); updateFocusUI(); }
  $$('#dock [data-mode]').forEach((b) => {
    const m = b.dataset.mode;
    b.classList.toggle('active', (m === 'fp' && state.mode === 'fp') || (m === 'explode' && state.explode) || (m === 'cutaway' && state.mode === 'orbit' && !state.explode && state.cutaway) || (m === 'orbit' && state.mode === 'orbit' && !state.cutaway && !state.explode));
  });
}

function syncModeUI() { syncViewUI(); }
function syncTimeUI() {
  $$('#dock [data-time]').forEach((b) => b.classList.toggle('active', b.dataset.time === state.time));
}

// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------
// 爆炸分解模式（按层 / 按构件 / 至基础件 + 进度滑杆 + 组合还原）
// ---------------------------------------------------------------------------
const EXPLODE_CAMS = {
  1: { pos: [108, 76, 198], target: [-5, 49.5, 0], fov: 38 },
  2: { pos: [120, 90, 215], target: [-4, 55.5, 0], fov: 38 },
  3: { pos: [132, 100, 239], target: [-4, 58.5, 0], fov: 38 },
};
function explodeCam(stage) {
  const c = EXPLODE_CAMS[stage] || EXPLODE_CAMS[1];
  if (window.innerWidth < 760) {
    return { pos: [c.pos[0] * 1.2, c.pos[1] * 1.16, c.pos[2] * 1.2], target: [c.target[0], c.target[1] + 6, c.target[2]], fov: 40 };
  }
  return c;
}
function hardResetExplode() {
  state.explode = false; state.ep = 0;
  if (pagoda) pagoda.explode.configure(0, 0, true);
  if (controls) controls.maxDistance = 420;
  camTween = null;
  document.body.classList.remove('explode-mode');
  syncExplodeUI();
}
function enterExplode(stage = state.estage || 1, opt = {}) {
  if (!pagoda) return;
  resetFocusState();
  if (state.mode === 'fp') exitFP({ silent: true, restore: false });
  if (state.cutaway) { state.cutaway = false; pagoda.setCutaway(false); }
  if (!state.explode) state.prevView = state.view && state.view !== 'cutaway' ? state.view : 'overview';
  state.explode = true; state.estage = stage; state.ep = 1;
  camTween = null;
  closeHotspot();
  pagoda.explode.configure(stage, 1, !!opt.instant);
  controls.maxDistance = 480;
  document.body.classList.add('explode-mode');
  const c = explodeCam(stage);
  if (opt.instant) {
    camera.position.set(...c.pos); controls.target.set(...c.target);
    camera.fov = c.fov; camera.updateProjectionMatrix();
    controls.update(); controls.enabled = true;
  } else {
    flyTo(c.pos, c.target, c.fov, 1900, () => { controls.enabled = true; });
  }
  syncViewUI(); syncExplodeUI();
}
function exitExplode(opt = {}) {
  if (!state.explode) return;
  state.explode = false; state.ep = 0;
  pagoda.explode.configure(0, 0);
  controls.maxDistance = 420;
  document.body.classList.remove('explode-mode');
  syncExplodeUI();
  if (opt.restore === false) { syncViewUI(); return; }
  const name = state.view && state.view !== 'cutaway' ? state.view : 'overview';
  const p = getPreset(name);
  camTween = {
    t: 0, dur: opt.silent ? 1.3 : 1.7,
    fromPos: camera.position.clone(), fromTgt: controls.target.clone(), fromFov: camera.fov,
    toPos: new THREE.Vector3(...p.pos), toTgt: new THREE.Vector3(...p.target), toFov: p.fov,
    onDone: () => { controls.enabled = true; },
  };
  controls.enabled = false;
  syncViewUI();
}
function setExplodeStage(stage) {
  if (!state.explode) { enterExplode(stage); return; }
  state.estage = stage; state.ep = 1;
  pagoda.explode.configure(stage, 1);
  const c = explodeCam(stage);
  flyTo(c.pos, c.target, c.fov, 1300, () => { controls.enabled = true; });
  syncExplodeUI();
}
function setExplodeProgress(p) {
  p = Math.max(0, Math.min(1, p));
  state.ep = p;
  pagoda.explode.configure(state.estage || 1, p);
  syncExplodeUI();
}
function syncExplodeUI() {
  $$('#exp-stages button').forEach((b) => b.classList.toggle('active', state.explode && parseInt(b.dataset.estage, 10) === state.estage));
  const range = $('#exp-range');
  if (range) range.value = String(Math.round(state.ep * 100));
  const tgl = $('#exp-toggle');
  if (tgl) {
    const out = !!(pagoda && pagoda.explode.state.targetP > 0.5);
    tgl.textContent = out ? '组合还原' : '分解展开';
    tgl.classList.toggle('is-out', out);
  }
}

// 爆炸层标签
let expLabelEls = [];
function setupExplodeLabels() {
  const layer = $('#exp-label-layer');
  if (!layer) return;
  layer.innerHTML = '';
  expLabelEls = pagoda.explode.labels.map((l, i) => {
    const el = document.createElement('div');
    el.className = 'exp-label';
    el.innerHTML = `<span class="el-dot"></span><span class="el-line"></span><span class="el-card"><em>${String(i + 1).padStart(2, '0')}</em><b>${l.label}</b><small>${l.sub}</small></span>`;
    layer.appendChild(el);
    return { def: l, el };
  });
}
const _expV = new THREE.Vector3();
function updateExplodeLabels() {
  const layer = $('#exp-label-layer');
  if (!layer) return;
  const on = state.ready && state.explode && pagoda.explode.state.p > 0.05;
  layer.classList.toggle('show', on);
  if (!on) return;
  const w = window.innerWidth, h = window.innerHeight;
  const items = [];
  for (const { def, el } of expLabelEls) {
    _expV.set(def.anchor[0], def.anchor[1] + pagoda.explode.layerShift(def.layer), def.anchor[2]).project(camera);
    const vis = _expV.z < 1 && _expV.z > -1 && Math.abs(_expV.x) < 0.97 && Math.abs(_expV.y) < 0.92;
    if (!vis) { el.style.display = 'none'; continue; }
    el.style.display = '';
    const ew = el.offsetWidth || 190, eh = el.offsetHeight || 40;
    let px = (_expV.x * 0.5 + 0.5) * w;
    let py = (-_expV.y * 0.5 + 0.5) * h;
    px = Math.max(ew + 2, Math.min(px, w - 6));
    items.push({ el, px, py, ew, eh });
  }
  // 纵向避让：按投影高度排序后逐步下推，再整体上移避免压住控制面板与顶栏
  items.sort((a, b) => a.py - b.py);
  for (let i = 1; i < items.length; i++) {
    const minY = items[i - 1].py + (items[i - 1].eh + items[i].eh) / 2 + 6;
    if (items[i].py < minY) items[i].py = minY;
  }
  const pr = $('#exp-panel')?.getBoundingClientRect();
  const maxBottom = pr && pr.height ? pr.top - 8 : h - 130;
  if (items.length) {
    const last = items[items.length - 1];
    const over = last.py + last.eh / 2 - maxBottom;
    if (over > 0) for (const it of items) it.py -= over;
    const first = items[0];
    const under = 70 - (first.py - first.eh / 2);
    if (under > 0) for (const it of items) it.py += under;
  }
  for (const it of items) {
    it.el.style.left = `${it.px.toFixed(1)}px`;
    it.el.style.top = `${it.py.toFixed(1)}px`;
  }
}

// ---------------------------------------------------------------------------
// 标注（热点）
// ---------------------------------------------------------------------------
const HOTSPOTS = [
  {
    id: 'dougong', label: '斗拱', pos: facePoint(Math.PI / 4, APOTHEMS[2] + 3.7, 2.2, 23.2),
    title: '斗拱 · 中国斗拱博物馆',
    body: '全塔斗拱现存 <b>54 种</b>、<b>416 朵</b>铺作（陈明达《应县木塔》统计口径）：柱头铺作 10 种 160 朵，补间铺作 29 种 136 朵，转角铺作 15 种 120 朵。出跳数由下而上递减——一层外檐为等级最高的双杪双下昂七铺作，五层平座仅两跳五铺作。模型以 416 组程序化铺作实例呼应这一总数。',
    action: { label: '拉近看斗拱', view: 'brackets' },
  },
  {
    id: 'shijia', label: '“释迦塔”匾', pos: new THREE.Vector3(0.85, 30.2, 11.55),
    title: '“释迦塔”匾 · 金代原匾',
    body: '悬于第三层外檐南侧，三字丰润饱满，为金明昌五年（1194 年）王瓛所题，是木塔现存最古老的“身份牌”；匾侧 236 字题记记述历次修葺。其上方四层为明武宗朱厚照“天下奇观”，五层为明成祖朱棣“峻极神工”。',
    action: { label: '飞近南立面', view: 'front' },
  },
  {
    id: 'hidden', label: '明五暗四', pos: facePoint(3 * Math.PI / 4, APOTHEMS[3] + 4.3, 0.6, 38.6),
    title: '明五暗四 · 刚柔分层',
    body: '外观五层六檐，内部实为九层：五个供礼佛的<b>明层</b>（柔性层）与四个满布斜撑的<b>平座暗层</b>（刚性层）相间叠置。暗层如同“铁箍”，把塔身箍成整体；明层短粗的木柱则在地震与风载中依靠自重复位。',
    action: { label: '切开来看看', view: 'cutaway' },
  },
  {
    id: 'finial', label: '塔刹', pos: new THREE.Vector3(1.6, 62.4, 1.0),
    title: '塔刹 · 冠表全塔',
    body: '砖砌仰莲刹座之上为铁质刹身，由覆钵、五重相轮、圆光、仰月、宝盖、宝珠组成；圆光之上为仰月，仰月之下有八条铁链，向下分别固定在攒尖顶八条垂脊末端翘角。塔刹总高 <b>11.77 m</b>（王南整理），另有刹座 2.17 m + 铁刹 9.95 m 的测绘口径。',
    action: { label: '近观塔刹', view: 'finial' },
  },
  {
    id: 'base', label: '台基', pos: facePoint(Math.PI / 4, 19.6, 2.8, 3.0),
    title: '台基 · 千年稳卧',
    body: '台基分两层：下层方形，边长约 <b>40 m</b>、高 1.66 m；上层八角形，对边直径约 <b>35.47 m</b>、高 2.10 m（实测总高 3.76 m）。台面高出地下水位，使木塔底部长期保持干燥；上层台转角与月台望柱上安放辽代石狮角兽。',
    action: { label: '走近塔基', view: 'base' },
  },
];
let hotspotEls = [];
function setupHotspots() {
  const layer = $('#hotspot-layer');
  layer.innerHTML = '';
  hotspotEls = HOTSPOTS.map((h) => {
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.type = 'button';
    btn.innerHTML = `<span class="hs-dot"><i></i></span><span class="hs-label">${h.label}</span>`;
    btn.addEventListener('click', (e) => { e.stopPropagation(); openHotspot(h); });
    layer.appendChild(btn);
    return { def: h, el: btn };
  });
  $('#hs-close')?.addEventListener('click', closeHotspot);
  $('#hs-action')?.addEventListener('click', () => {
    const cur = $('#hs-panel').dataset.view;
    closeHotspot();
    const h = HOTSPOTS.find((x) => x.id === cur);
    if (!h) return;
    if (h.action.view === 'cutaway') { state.prevView = state.view; setPreset('cutaway'); }
    else setPreset(h.action.view);
    if (window.scrollY > 10) window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
function openHotspot(h) {
  const panel = $('#hs-panel');
  panel.dataset.view = h.id;
  $('#hs-title').textContent = h.title;
  $('#hs-body').innerHTML = h.body;
  $('#hs-action').textContent = h.action.label;
  panel.classList.add('open');
}
function closeHotspot() { $('#hs-panel')?.classList.remove('open'); }

const _proj = new THREE.Vector3();
function updateHotspots() {
  const layer = $('#hotspot-layer');
  const show = state.ready && state.mode === 'orbit' && !state.cutaway && !state.explode && !state.focus && state.view === 'overview';
  if (layer) layer.classList.toggle('hidden-layer', !show);
  if (!show) return;
  const w = window.innerWidth, h = window.innerHeight;
  for (const { def, el } of hotspotEls) {
    _proj.copy(def.pos).project(camera);
    const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 0.93 && Math.abs(_proj.y) < 0.86;
    if (!visible) { el.style.display = 'none'; continue; }
    el.style.display = '';
    const x = (_proj.x * 0.5 + 0.5) * w, y = (-_proj.y * 0.5 + 0.5) * h;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    // 面板打开时高亮当前热点
    el.classList.toggle('active', $('#hs-panel')?.dataset.view === def.id && $('#hs-panel')?.classList.contains('open'));
  }
}

// ---------------------------------------------------------------------------
// 剖视标注
// ---------------------------------------------------------------------------
let cutEls = [];
function setupCutLabels() {
  const layer = $('#cut-label-layer');
  layer.innerHTML = '';
  cutEls = pagoda.cutLabels.map((l) => {
    const el = document.createElement('div');
    el.className = `cut-label ${l.type}`;
    el.innerHTML = `<span class="cl-dot"></span><span class="cl-line"></span><span class="cl-card"><b>${l.label}</b><small>${l.sub}</small></span>`;
    layer.appendChild(el);
    return { def: l, el };
  });
}
function updateCutLabels() {
  const layer = $('#cut-label-layer');
  const show = state.ready && state.mode === 'orbit' && state.cutaway && !state.explode;
  if (layer) layer.classList.toggle('show', show);
  if (!show) return;
  const w = window.innerWidth, h = window.innerHeight;
  for (const { def, el } of cutEls) {
    _proj.copy(def.anchor).project(camera);
    if (_proj.z > 1 || _proj.z < -1) { el.style.display = 'none'; continue; }
    el.style.display = '';
    el.style.left = `${((_proj.x * 0.5 + 0.5) * w).toFixed(1)}px`;
    el.style.top = `${((- _proj.y * 0.5 + 0.5) * h).toFixed(1)}px`;
  }
}

// ---------------------------------------------------------------------------
// 第一人称漫游
// ---------------------------------------------------------------------------
const fp = {
  pos: new THREE.Vector3(0, 0, 34.5), floorH: 0, smoothY: 0, eye: 1.66,
  yaw: 0, pitch: 0.08, vx: 0, vz: 0, bob: 0,
  keys: new Set(), locked: false, paused: false, everLocked: false, dragging: false,
  touch: { active: false, x: 0, y: 0, id: null }, touchMode: false,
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
    doorHalf: w / 2 - 0.14, innerR: a * 0.58 * SEC22, altarR: n === 5 ? 2.9 : 2.3,
  };
  _upperCache[n] = info;
  return info;
}
function upperAllowed(x, z, n) {
  return insideOct(x, z, upperInfo(n).a + 0.975);
}
function upperCollidesAt(x, z, n) {
  const u = upperInfo(n);
  const a = u.a;
  // 环形判定：取八角 8 个外法向投影的最大值 Vmax 作为“所在层的环半径”，
  // 避免逐面判定时相邻两面的墙板在转角处相互叠合、把平座四角整块堵死（绕行卡住）。
  let vmax = -1e9, imax = 0, umax = 0;
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4, sa = Math.sin(ang), ca = Math.cos(ang);
    const v = x * sa + z * ca;
    if (v > vmax) { vmax = v; imax = i; umax = x * ca - z * sa; }
  }
  if (vmax > a + 0.94) return true; // 平座勾栏（寻杖内侧）
  if (vmax > a - 0.3 && vmax < a + 0.075) {
    // 墙体环带：仅四正面中央门洞可通行（门洞按所在面切向坐标取通光宽度）
    const open = (imax % 2 === 0) && Math.abs(umax) < u.doorHalf;
    if (!open) return true;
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
  if (zone === 'balcony') return { x: 0, z: u.a + 0.46, h: u.fy, yaw: Math.PI, pitch: -0.15 };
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
}

const BOUNDS = { x: 44.6, zMin: -47.7, zMax: 42.2 };
function insideOct(x, z, a) {
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    if (x * Math.sin(ang) + z * Math.cos(ang) > a) return false;
  }
  return true;
}
function floorCandidate(x, z, curH) {
  if (Math.abs(x) > BOUNDS.x || z > BOUNDS.zMax || z < BOUNDS.zMin) return null;
  const cands = [0];
  if (Math.abs(x) <= 20.32 && Math.abs(z) <= 20.32) cands.push(1.66);
  // 下层月台四出踏步（斜面碰撞高度与视觉踏步对应）
  const s0 = 20.08, s1 = 24.42, len = s1 - s0, riseL = 1.66;
  if (z >= s0 && z <= s1 && Math.abs(x) <= 4.65) cands.push(riseL * (1 - (z - s0) / len));
  if (z <= -s0 && z >= -s1 && Math.abs(x) <= 3.65) cands.push(riseL * (1 - (-z - s0) / len));
  if (x >= s0 && x <= s1 && Math.abs(z) <= 3.05) cands.push(riseL * (1 - (x - s0) / len));
  if (x <= -s0 && x >= -s1 && Math.abs(z) <= 3.05) cands.push(riseL * (1 - (-x - s0) / len));
  // 上层八角台
  if (insideOct(x, z, 17.96)) cands.push(4.4);
  // 上层四出踏步
  const u0 = 17.74, u1 = 20.08, ul = u1 - u0, riseU = 2.74, hw = 2.62;
  if (z >= u0 && z <= u1 && Math.abs(x) <= hw) cands.push(4.4 - riseU * ((z - u0) / ul));
  if (z <= -u0 && z >= -u1 && Math.abs(x) <= hw) cands.push(4.4 - riseU * ((-z - u0) / ul));
  if (x >= u0 && x <= u1 && Math.abs(z) <= hw) cands.push(4.4 - riseU * ((x - u0) / ul));
  if (x <= -u0 && x >= -u1 && Math.abs(z) <= hw) cands.push(4.4 - riseU * ((-x - u0) / ul));

  let best = null, bestD = 1e9;
  const want = curH + 0.05;
  for (const h of cands) {
    if (Math.abs(h - curH) > 0.64) continue;
    const d = Math.abs(h - want);
    if (d < bestD) { bestD = d; best = h; }
  }
  return best;
}
const _colPts = (() => {
  const pts = [];
  const a = APOTHEMS[0], half = a * Math.tan(Math.PI / 8), R = a / Math.cos(Math.PI / 8);
  for (let k = 0; k < 8; k++) { const ang = (k + 0.5) * Math.PI / 4; pts.push({ x: Math.sin(ang) * R, z: Math.cos(ang) * R, r: 0.62 }); }
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    for (const s of [-half / 3, half / 3]) {
      const p = facePoint(ang, a, s, 0);
      pts.push({ x: p.x, z: p.z, r: 0.58 });
    }
  }
  return pts;
})();
const INNER_COLS = (() => {
  const pts = [];
  const R = F1_PLAN.innerShrineA / Math.cos(Math.PI / 8);
  for (let k = 0; k < 8; k++) { const ang = (k + 0.5) * Math.PI / 4; pts.push({ x: Math.sin(ang) * R, z: Math.cos(ang) * R, r: 0.78 }); }
  return pts;
})();

function collidesAt(x, z, h) {
  // 树木
  for (const t of env.treeColliders) {
    const dx = x - t.x, dz = z - t.z, rr = t.r + 0.34;
    if (dx * dx + dz * dz < rr * rr) return true;
  }
  // 香炉
  if ((x + 8.8) * (x + 8.8) + (z - 27.2) * (z - 27.2) < 1.95 * 1.95) return true;
  // 钟鼓楼
  if (Math.abs(Math.abs(x) - 27) < 3.95 && Math.abs(z - 18.5) < 3.95) return true;
  // 大雄宝殿台基
  if (Math.abs(x) < 15.1 && z < -31.1 && z > -46.6) return true;
  // 木塔一层（仅台面高度以上生效）：墙体按“环形”判定（Vmax = 八角外法向投影最大值），
  // 逐面判定会让相邻墙板在转角叠合堵住外槽/副阶回廊四角；门洞按所在面切向坐标留口。
  if (h > 3.9) {
    let vmax = -1e9, imax = 0, umax = 0;
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4;
      const v = x * Math.sin(ang) + z * Math.cos(ang);
      if (v > vmax) { vmax = v; imax = i; umax = x * Math.cos(ang) - z * Math.sin(ang); }
    }
    const halfO = F1_PLAN.outerWallOuterA * Math.tan(Math.PI / 8) + 0.2;
    if (vmax > F1_PLAN.outerWallInnerA - 0.12 && vmax < F1_PLAN.outerWallOuterA + 0.25 && Math.abs(umax) < halfO) {
      const southGap = imax === 0 && Math.abs(umax) < 0.98;
      const northGap = imax === 4 && Math.abs(umax) < 0.86;
      if (!southGap && !northGap) return true;
    }
    const halfI = F1_PLAN.corridorInnerA * Math.tan(Math.PI / 8) + 0.2;
    if (vmax > F1_PLAN.innerShrineA - 0.15 && vmax < F1_PLAN.corridorInnerA + 0.18 && Math.abs(umax) < halfI) {
      const southGap = imax === 0 && Math.abs(umax) < 0.68;
      const northGap = imax === 4 && Math.abs(umax) < 0.68;
      if (!southGap && !northGap) return true;
    }
    // 佛坛
    if (x * x + z * z < 3.38 * 3.38) return true;
    // 副阶柱
    for (const c of _colPts) {
      const dx = x - c.x, dz = z - c.z;
      if (dx * dx + dz * dz < c.r * c.r) return true;
    }
    // 内槽角柱（进入佛殿后）
    if (h > 4.2 && insideOct(x, z, 7.8)) {
      for (const c of INNER_COLS) {
        const dx = x - c.x, dz = z - c.z;
        if (dx * dx + dz * dz < c.r * c.r) return true;
      }
    }
  }
  return false;
}

function detectLocation(x, z, h) {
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
  if (h < 0.45) return '佛宫寺院 · 前庭';
  if (h < 1.52) return '月台 · 石阶';
  if (h < 3.9) {
    if (Math.abs(x) < 2.8 || Math.abs(z) < 2.8) return '上层月台 · 踏道';
    return '下层月台';
  }
  let maxDot = -99;
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    maxDot = Math.max(maxDot, x * Math.sin(ang) + z * Math.cos(ang));
  }
  if (maxDot < F1_PLAN.innerShrineA - 0.1) return '一层内槽 · 释迦牟尼佛';
  if (maxDot < F1_PLAN.corridorInnerA + 0.12) return '一层内殿 · 佛坛前';
  if (maxDot < F1_PLAN.outerWallInnerA - 0.05) return '一层外槽 · 壁画回廊';
  if (maxDot < F1_PLAN.outerWallOuterA + 0.35) return '一层佛殿 · 入口';
  if (maxDot < F1_PLAN.fujieA + 0.6) return '副阶回廊';
  return '上层月台';
}
const LOC_TIPS = {
  '佛宫寺院 · 前庭': '沿中轴甬路向北，登月台入塔。台基下层方台边长约 40 m。',
  '月台 · 石阶': '下层方台高 1.66 m，上层八角台对边直径约 35.47 m。',
  '下层月台': '月台角柱与望柱上共有 17 处辽代石狮角兽。',
  '上层月台': '一层副阶环廊一周，南北设门，匾额“万古观瞻”悬于南门上。',
  '上层月台 · 踏道': '继续向上，可见副阶柱列与“天柱地轴”匾。',
  '一层佛殿 · 入口': '由此入殿。门内是厚达 2.86 m 的内槽墙与回廊。',
  '副阶回廊': '环廊一周共 24 根副阶柱，檐下为双杪斗拱。',
  '一层外槽 · 壁画回廊': '回廊净宽 2.38 m，内槽外壁绘有六幅如来壁画。',
  '一层内殿 · 佛坛前': '坛上为释迦牟尼佛坐像，莲座底径 5.80 m。',
  '一层内槽 · 释迦牟尼佛': '释迦牟尼佛通高约 11 米，头顶为斗八藻井（直径 9.48 m、高 3.14 m）。',
  '一层 · 副阶回廊': '副阶环廊一周，檐下为双杪斗拱；南望前庭、钟鼓楼与山门。',
  '二层 · 明层佛殿': '方形坛座上一佛二菩萨。二层是全塔倾斜最显著处：西南 23 号柱柱头偏移 576.4 mm。',
  '二层 · 平座回廊': '出南门即二层平座，可绕行一周俯瞰前庭；檐下为七铺作双杪双下昂。',
  '三层 · 明层佛殿': '八角坛座上塑四方佛；南檐下“释迦塔”匾为金明昌五年（1194）原匾。',
  '三层 · 平座回廊': '此处外檐斗拱为六铺作；可绕平座一周，近看转角铺作与风铃。',
  '四层 · 明层佛殿': '坛上为释迦、文殊、普贤与二弟子；南檐悬明武宗“天下奇观”匾。',
  '四层 · 平座回廊': '平座铺作减为五铺作，出跳逐层递减；凭栏可见五层攒尖顶与塔刹铁链。',
  '五层 · 明层佛殿': '最高明层：毗卢遮那佛与八大菩萨，上覆八角攒尖顶与斗八藻井。',
  '五层 · 平座回廊': '全塔最高观景处，楼面距地约 44.6 m：南望应县盆地、城郭与远处恒山余脉。',
};

function buildCompass() {
  const track = $('#compass-track');
  if (!track) return;
  const PX = 6.4, CYCLE = 360 * PX;
  const labels = ['北 N', '东北', '东 E', '东南', '南 S', '西南', '西 W', '西北'];
  let html = '';
  for (let c = 0; c < 3; c++) {
    for (let k = 0; k < 24; k++) {
      const deg = k * 15;
      const major = k % 3 === 0;
      const ll = major ? labels[(k / 3) % 8] : '';
      html += `<span class="tick${major ? ' major' : ''}" style="left:${(c * CYCLE + deg * PX).toFixed(1)}px">${ll ? `<span>${ll}</span>` : ''}</span>`;
    }
  }
  track.innerHTML = html;
}

function setupFP() {
  fp.touchMode = window.matchMedia('(pointer: coarse)').matches;
  if (fp.touchMode) document.body.classList.add('touch');
  buildCompass();
  // 键盘
  window.addEventListener('keydown', (e) => {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (tour.active) {
      if (e.code === 'Space' || e.code === 'KeyP') { e.preventDefault(); toggleTourPause(); return; }
      if (e.code === 'ArrowRight' || e.code === 'PageDown') { e.preventDefault(); tourNext(); return; }
      if (e.code === 'ArrowLeft' || e.code === 'PageUp') { e.preventDefault(); tourPrev(); return; }
      if (e.code === 'Escape' || e.code === 'KeyT') { e.preventDefault(); exitTour(); return; }
      return; // 游览中屏蔽移动 / 登临按键
    }
    if (state.mode === 'fp') {
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Space'].includes(e.code)) {
        fp.keys.add(e.code);
        if (e.code !== 'ShiftLeft' && e.code !== 'ShiftRight') e.preventDefault();
      }
      if (e.code === 'Escape' && fp.paused) { exitFP(); return; }
      if (/^Digit[1-5]$/.test(e.code) && !fp.paused) { e.preventDefault(); fpGotoFloor(parseInt(e.code.slice(5), 10)); return; }
      if (e.code === 'KeyB' && !fp.paused) { e.preventDefault(); fpToggleBalcony(); return; }
      if (e.code === 'KeyT' && !fp.paused) { e.preventDefault(); startTour({ idx: 0 }); return; }
    } else if (state.ready && document.body.classList.contains('ready') && window.scrollY < window.innerHeight) {
      if (e.code === 'Escape' && state.focus) { clearFocus(); return; }
      if (e.code === 'KeyF') enterFP();
      else if (e.code === 'KeyT') startTour({ idx: 0 });
      else if (e.code === 'KeyC') setPreset(state.cutaway ? 'overview' : 'cutaway');
      else if (e.code === 'KeyE') { if (state.explode) exitExplode(); else enterExplode(state.estage || 1); }
      else if (/^Digit[1-6]$/.test(e.code)) {
        const map = ['overview', 'front', 'top', 'base', 'brackets', 'finial'];
        setPreset(map[parseInt(e.code.slice(5), 10) - 1]);
      }
    }
  });
  window.addEventListener('keyup', (e) => { fp.keys.delete(e.code); });
  window.addEventListener('blur', () => fp.keys.clear());

  // 指针锁定
  canvas.addEventListener('click', () => {
    if (state.mode === 'fp' && !tour.active && !fp.paused && !fp.locked && !fp.touchMode) requestLock();
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) {
      fp.locked = true; fp.paused = false; fp.everLocked = true; showPause(false);
    } else if (state.mode === 'fp' && fp.everLocked) {
      fp.locked = false; fp.paused = true; showPause(true);
    }
  });
  document.addEventListener('mousemove', (e) => {
    if (state.mode === 'fp' && fp.locked) {
      fp.yaw -= (e.movementX || 0) * 0.00215;
      fp.pitch -= (e.movementY || 0) * 0.00195;
      fp.pitch = THREE.MathUtils.clamp(fp.pitch, -1.2, 1.32);
    }
  });
  // 未锁定时的拖拽环视（触屏 / 无 Pointer Lock 环境）
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'fp' || tour.active || fp.locked || fp.paused) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* */ }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    fp.yaw -= dx * 0.0042; fp.pitch -= dy * 0.0036;
    fp.pitch = THREE.MathUtils.clamp(fp.pitch, -1.2, 1.32);
  });
  const endDrag = (e) => { if (drag && drag.id === e.pointerId) drag = null; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // 触屏虚拟摇杆
  const joy = $('#fp-joystick');
  const knob = $('#fp-joystick-knob');
  if (joy && window.matchMedia('(pointer: coarse)').matches) {
    fp.touchMode = true;
    const rectCenter = () => { const r = joy.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, R: r.width * 0.36 }; };
    const moveJoy = (e) => {
      const c = rectCenter();
      let dx = e.clientX - c.x, dy = e.clientY - c.y;
      const d = Math.hypot(dx, dy);
      if (d > c.R) { dx = dx / d * c.R; dy = dy / d * c.R; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      fp.touch.active = true; fp.touch.x = dx / c.R; fp.touch.y = -dy / c.R;
    };
    const endJoy = () => { fp.touch.active = false; fp.touch.x = 0; fp.touch.y = 0; knob.style.transform = 'translate(0,0)'; };
    joy.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); joy.setPointerCapture(e.pointerId); moveJoy(e); });
    joy.addEventListener('pointermove', (e) => { if (e.pressure > 0 || e.buttons > 0 || joy.hasPointerCapture(e.pointerId)) moveJoy(e); });
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);
  }

  $$('#fp-floors [data-floor]').forEach((b) => b.addEventListener('click', (e) => {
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
  $('#fp-tour')?.addEventListener('click', (e) => { e.stopPropagation(); startTour({ idx: 0 }); });
  $('#tour-prev')?.addEventListener('click', (e) => { e.stopPropagation(); tourPrev(); });
  $('#tour-next')?.addEventListener('click', (e) => { e.stopPropagation(); tourNext(); });
  $('#tour-pause')?.addEventListener('click', (e) => { e.stopPropagation(); toggleTourPause(); });
  $('#tour-exit')?.addEventListener('click', (e) => { e.stopPropagation(); exitTour(); });
  $('#fp-exit')?.addEventListener('click', (e) => { e.stopPropagation(); exitFP(); });
  $('#fp-resume')?.addEventListener('click', (e) => { e.stopPropagation(); requestLockOrDrag(); });
  $('#fp-back')?.addEventListener('click', (e) => { e.stopPropagation(); exitFP(); });
}

function requestLock() {
  if (!canvas.requestPointerLock) { requestLockOrDrag(); return; }
  try {
    const p = canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => { requestLockOrDrag(); });
  } catch (e) { requestLockOrDrag(); }
}
function requestLockOrDrag() {
  if (canvas.requestPointerLock && !fp.touchMode) {
    fp.everLocked = true;
    try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => { fp.paused = false; showPause(false); }); } catch (e) { fp.paused = false; showPause(false); }
    if (!canvas.requestPointerLock) { fp.paused = false; showPause(false); }
  } else { fp.paused = false; showPause(false); }
}
function showPause(show) { $('#fp-pause')?.classList.toggle('show', !!show); }

function enterFP(opt = {}) {
  if (state.mode === 'fp') return;
  resetFocusState();
  if (state.explode) exitExplode({ silent: true, restore: false });
  if (!opt.debug) state.prevView = state.cutaway ? 'overview' : state.view;
  state.mode = 'fp';
  if (state.cutaway) { state.cutaway = false; pagoda.setCutaway(false); }
  camTween = null; controls.enabled = false;
  closeHotspot();
  document.body.classList.add('fp-mode', 'ready');
  const initFloor = Math.max(0, Math.min(5, opt.floor !== undefined ? (opt.floor | 0) : (params.get('floor') ? parseInt(params.get('floor'), 10) : 0)));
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
  camera.fov = 70; camera.near = 0.06; camera.updateProjectionMatrix();
  camera.position.set(fp.pos.x, fp.smoothY + fp.eye, fp.pos.z);
  camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
  showPause(false);
  // 调试模式（URL 参数）直接可拖拽环视；正常模式点击画面后锁定指针
  if (opt.debug) { fp.debugFree = true; }
  syncViewUI();
  updateCompassAndLocation(true);
  fpUpdateUI();
  if (!opt.debug) setTimeout(() => { if (state.mode === 'fp' && !fp.locked && !fp.paused && !fp.touchMode) { fp.everLocked = false; requestLock(); } }, 80);
}

function exitFP(opt = {}) {
  if (state.mode !== 'fp') return;
  if (tour.active) {
    tour.active = false; tour.paused = false;
    document.body.classList.remove('tour-mode');
    _setTourFade(0);
  }
  state.mode = 'orbit';
  document.body.classList.remove('fp-mode', 'fp-nohud', 'fp-inside');
  showPause(false);
  if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch (e) { /* */ } }
  fp.locked = false; fp.paused = false; fp.debugFree = false;
  fp.keys.clear();
  camera.near = 0.1; camera.fov = VIEW_PRESETS[state.prevView]?.fov || 38; camera.updateProjectionMatrix();
  if (opt.restore === false) return;
  const name = state.prevView || 'overview';
  state.view = name;
  const p = getPreset(name);
  // 从当前位置飞出到鸟瞰机位
  camTween = {
    t: 0, dur: opt.silent ? 1.2 : 1.5,
    fromPos: camera.position.clone(), fromTgt: controls.target.clone(),
    fromFov: 68, toPos: new THREE.Vector3(...p.pos), toTgt: new THREE.Vector3(...p.target), toFov: p.fov, onDone: () => { controls.enabled = true; },
  };
  controls.enabled = false;
  syncViewUI();
}

function updateCompassAndLocation(force = false) {
  // 指南针
  let deg = ((-fp.yaw * 180 / Math.PI) % 360 + 360) % 360;
  const track = $('#compass-track');
  if (track) {
    const pxPerDeg = 6.4;
    const cycle = 360 * pxPerDeg;
    const w = _compassW || (track.parentElement ? (_compassW = track.parentElement.clientWidth || 280) : 280);
    const x = w / 2 - deg * pxPerDeg - cycle;
    track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
  }
  const loc = detectLocation(fp.pos.x, fp.pos.z, fp.floorH);
  if (loc !== fp.lastLoc || force) {
    fp.lastLoc = loc;
    const locEl = $('#fp-location'); if (locEl) locEl.textContent = loc;
    const subEl = $('#fp-sub'); if (subEl) { subEl.textContent = LOC_TIPS[loc] || ''; subEl.classList.remove('flash'); void subEl.offsetWidth; subEl.classList.add('flash'); }
    document.body.classList.toggle('fp-inside', /佛殿|内殿|内槽|回廊|入口/.test(loc) && !/平座|副阶回廊/.test(loc) && !/^佛宫寺/.test(loc));
    if (fp.floor >= 2) {
      const z = /平座/.test(loc) ? 'balcony' : 'in';
      if (z !== fp.zone) { fp.zone = z; fpUpdateUI(); }
    } else if (fp.floor === 1) {
      const z = loc === '副阶回廊' ? 'balcony' : 'in';
      if (z !== fp.zone) { fp.zone = z; fpUpdateUI(); }
    }
  }
}

const _fwd = new THREE.Vector3(), _rgt = new THREE.Vector3();
function updateFP(dt) {
  if (fp.paused) {
    camera.position.set(fp.pos.x, fp.smoothY + fp.eye, fp.pos.z);
    camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
    return;
  }
  const k = fp.keys;
  let ix = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
  let iz = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
  if (fp.touch.active) { ix += fp.touch.x; iz += fp.touch.y; }
  const mlen = Math.hypot(ix, iz);
  if (mlen > 1) { ix /= mlen; iz /= mlen; }
  const run = k.has('ShiftLeft') || k.has('ShiftRight');
  const speed = run ? 5.4 : 2.85;
  const sy = Math.sin(fp.yaw), cy = Math.cos(fp.yaw);
  _fwd.set(-sy, 0, -cy); _rgt.set(cy, 0, -sy);
  const tvx = (_fwd.x * iz + _rgt.x * ix) * speed;
  const tvz = (_fwd.z * iz + _rgt.z * ix) * speed;
  const sm = 1 - Math.exp(-dt * (mlen > 0.05 ? 9 : 12));
  fp.vx += (tvx - fp.vx) * sm; fp.vz += (tvz - fp.vz) * sm;
  const dx = fp.vx * dt, dz = fp.vz * dt;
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
  }
  fp.smoothY += (fp.floorH - fp.smoothY) * (1 - Math.exp(-dt * 12));
  const moving = Math.hypot(fp.vx, fp.vz);
  fp.bob += moving * dt * 2.1;
  const bobY = Math.sin(fp.bob * 2.15) * 0.028 * Math.min(1, moving / 2.4);
  camera.position.set(fp.pos.x, fp.smoothY + fp.eye + bobY, fp.pos.z);
  camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
  updateCompassAndLocation();
  // 位置兜底：若因参数被置于非法位置，缓慢回正
  if (fp.floorH === 0 && fp.pos.z < 30) { /* 调试允许 */ }
}

// ---------------------------------------------------------------------------
// 第一视角 · 自动引导游览（前庭 → 一层 → 二至五层 → 五层平座，共 12 站）
// 路径点：{ t 秒, x, y(地面/楼面标高), z, yaw°, pitch° }，Hermite 样条平滑；
// 跨层用淡入淡出衔接，同层各站（出南门、上平座、绕行勾栏）为连续步行路径。
// ---------------------------------------------------------------------------
const tour = { active: false, paused: false, idx: 0, t: 0, stops: null, flash: 0, phase: 0, px: 0, pz: 0, pw: 0 };

function _tourRing(vmax, deg) {
  const ang = deg * Math.PI / 180;
  let m = 0;
  for (let i = 0; i < 8; i++) m = Math.max(m, Math.cos(ang - i * Math.PI / 4));
  const r = vmax / m;
  return [Math.sin(ang) * r, Math.cos(ang) * r];
}

function buildTourStops() {
  const D = Math.PI / 180;
  const K = (t, x, y, z, yawDeg, pitchDeg) => ({ t, x, y, z, yaw: yawDeg * D, pitch: pitchDeg * D });
  const fy = (n) => LEVELS[n - 1].floorY;
  const A = (n) => APOTHEMS[n];
  const F2 = fy(2), F3 = fy(3), F4 = fy(4), F5 = fy(5);
  const a2 = A(2), a3 = A(3), a4 = A(4), a5 = A(5);
  // 平座环带绕行路径点（按角度采样，逆时针由南向东向北；切线朝向 yaw = 270° + 方位角）
  const ringKeys = (t0, t1, y, vmax, deg0, deg1, pitch0, pitch1) => {
    const out = [];
    const n = Math.max(3, Math.round((t1 - t0) / 2.4) + 1);
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), deg = deg0 + (deg1 - deg0) * u;
      const [x, z] = _tourRing(vmax, deg);
      out.push(K(t0 + (t1 - t0) * u, x, y, z, 270 + deg, pitch0 + (pitch1 - pitch0) * u));
    }
    return out;
  };
  const stops = [];
  const P = (s) => { stops.push(s); return s; };

  // 0 · 前庭 → 月台 → 副阶 → 入一层南门（跨过二层台基与踏步）
  P({
    floor: 1, zone: 'in', cut: false, dur: 15.8,
    title: '前庭 · 入塔', text: '自佛宫寺院前庭沿中轴甬路向北，仰望通高 67.31 米的明五暗四全塔与铁刹；继而登下层方台与八角月台，经副阶柱廊、“万古观瞻”南门步入木塔一层。',
    keys: [
      K(0, 0, 0, 37.8, 0, 30), K(2.4, 0, 0, 35.0, 0, 32), K(5.2, 0, 0, 30.4, 0, 20),
      K(7.2, 0, 0, 26.4, 0, 15), K(8.6, 0, 0.4, 23.6, 0, 12), K(9.6, 0, 1.7, 20.9, 0, 10),
      K(11.0, 0, 3.6, 18.55, 0, 7), K(12.0, 0, 4.4, 17.3, 0, 5),
      K(13.4, 0, 4.4, 14.6, 0, 3), K(14.6, 0, 4.4, 12.7, 0, 2), K(15.8, 0, 4.4, 10.9, 0, 2),
    ],
  });
  // 1 · 一层佛殿：外槽壁画回廊 → 内槽门 → 佛坛前
  P({
    floor: 1, zone: 'in', cut: false, dur: 9.2,
    title: '一层 · 释迦牟尼佛殿', text: '穿外槽壁画回廊、过内槽门，内槽佛坛上供奉辽代释迦牟尼坐像，通高约 11 米，莲台底径约 5.8 米；东西两壁画过去七佛。',
    keys: [
      K(0, 0, 4.4, 10.9, 0, 2), K(2.4, 0, 4.4, 8.6, 0, 10), K(4.6, 0, 4.4, 6.6, 0, 26),
      K(6.8, 0, 4.4, 4.75, 0, 48), K(8.8, 0, 4.4, 4.15, 0, 56),
    ],
  });
  // 2 · 仰望释迦与斗八藻井
  P({
    floor: 1, zone: 'in', cut: false, dur: 7.5,
    title: '仰望 · 释迦与斗八藻井', text: '主尊结跏趺坐、施无畏印，头顶为斗八藻井，高 3.14 米、直径约 9.5 米，以千佛纹样层层收进。',
    keys: [K(0, 0, 4.4, 4.15, 0, 56), K(2.2, -0.25, 4.4, 4.1, -4, 64), K(4.4, 0.4, 4.4, 4.08, 6, 62), K(6.4, 0.1, 4.4, 4.1, 2, 50)],
  });
  // 3 · 出南门 → 副阶回廊绕行至东侧
  P({
    floor: 1, zone: 'balcony', cut: false, dur: 21.5,
    title: '副阶回廊 · 绕塔东行', text: '退回南门，沿副阶回廊东行。副阶一周 24 根檐柱，檐下双杪斗拱；廊内是厚 2.86 米的内槽墙与 1.5 米厚的一层外墙。',
    keys: [
      K(0, 0.1, 4.4, 4.1, 2, 50), K(1.4, 0, 4.4, 4.5, 88, 18), K(2.8, 0, 4.4, 5.9, 180, 3),
      K(4.8, 0, 4.4, 8.4, 180, 1), K(6.4, 0, 4.4, 10.6, 180, 1), K(7.8, 0, 4.4, 12.9, 180, 2),
      K(9.0, 0, 4.4, 13.3, 232, 2),
      ...ringKeys(9.9, 21.3, 4.4, 13.3, 8, 100, 1, -2),
    ],
  });
  // 4 · 二层 · 一佛二菩萨
  P({
    floor: 2, zone: 'in', cut: true, dur: 9.2,
    title: '二层 · 一佛二菩萨', text: '二层为明层，方形坛座上塑一佛二菩萨。此层西南 23 号柱倾斜最著，2020 年实测柱头相对柱脚偏移达 576.4 毫米。',
    keys: [
      K(0, 0, F2, a2 - 1.9, 0, 5), K(2.4, 0, F2, a2 - 3.9, 0, 12), K(4.6, 0, F2, 5.4, 0, 24),
      K(6.6, 0, F2, 4.25, 0, 38), K(8.6, 0, F2, 4.15, 28, 44),
    ],
  });
  // 5 · 二层 · 出南门 → 平座俯瞰
  P({
    floor: 2, zone: 'balcony', cut: false, dur: 19.2,
    title: '二层平座 · 出南门俯瞰', text: '推开朱漆格扇门即是二层平座回廊。凭栏俯瞰前庭与寺院院落，檐下为七铺作双杪双下昂，转角出 45° 斜拱。',
    keys: [
      K(0, 0, F2, 4.15, 28, 44), K(1.4, 0, F2, 4.5, 100, 20), K(2.6, 0, F2, 5.4, 170, 6),
      K(3.4, 0, F2, 5.9, 180, 3), K(5.4, 0, F2, 8.0, 180, 1), K(6.6, 0, F2, 9.9, 180, 0),
      K(7.4, 0, F2, 10.9, 180, 0), K(8.2, 0, F2, a2 + 0.54, 180, -1),
      K(9.2, 0.85, F2, a2 + 0.52, 274, -2),
      ...ringKeys(10.0, 18.8, F2, a2 + 0.52, 8, 84, -3, -2),
    ],
  });
  // 6 · 三层 · 四方佛
  P({
    floor: 3, zone: 'in', cut: true, dur: 8.8,
    title: '三层 · 四方佛', text: '三层八角坛座上塑四方佛，斗拱减为六铺作。南檐下“释迦塔”匾为金明昌五年（1194）原匾。',
    keys: [
      K(0, 0, F3, a3 - 1.85, 0, 5), K(2.4, 0, F3, 6.9, 0, 14), K(4.5, 0, F3, 5.0, 0, 26),
      K(6.4, 0, F3, 4.1, 0, 38), K(8.2, 0, F3, 4.05, 26, 44),
    ],
  });
  // 7 · 三层 · 出南门 · 翼角风铃与俯瞰
  P({
    floor: 3, zone: 'balcony', cut: false, dur: 18.2,
    title: '三层平座 · 翼角风铃与俯瞰', text: '出南门沿平座东行：转角处回望檐下，可见翼角起翘、椽飞扇列、垂挂的四棱风铃与六铺作斜拱；凭栏可俯瞰前庭与城郭。',
    keys: [
      K(0, 0, F3, 4.05, 26, 44), K(1.4, 0, F3, 4.4, 100, 20), K(2.6, 0, F3, 5.5, 172, 5),
      K(3.4, 0, F3, 6.0, 180, 3), K(5.2, 0, F3, 7.9, 180, 2), K(6.4, 0, F3, 9.8, 180, 3),
      K(7.4, 0, F3, 11.05, 180, 8), K(8.2, 0.8, F3, a3 + 0.52, 276, 6),
      K(9.4, _tourRing(a3 + 0.52, 16)[0], F3, _tourRing(a3 + 0.52, 16)[1], 288, 10),
      K(10.6, _tourRing(a3 + 0.52, 24)[0], F3, _tourRing(a3 + 0.52, 24)[1], 262, 25),
      K(12.2, _tourRing(a3 + 0.52, 33)[0], F3, _tourRing(a3 + 0.52, 33)[1], 302, 20),
      K(13.8, _tourRing(a3 + 0.52, 50)[0], F3, _tourRing(a3 + 0.52, 50)[1], 322, 2),
      K(15.8, _tourRing(a3 + 0.52, 70)[0], F3, _tourRing(a3 + 0.52, 70)[1], 340, -12),
      K(17.6, _tourRing(a3 + 0.52, 86)[0], F3, _tourRing(a3 + 0.52, 86)[1], 356, -6),
    ],
  });
  // 8 · 四层 · 释迦文殊普贤
  P({
    floor: 4, zone: 'in', cut: true, dur: 8.2,
    title: '四层 · 释迦文殊普贤', text: '四层坛上为释迦、文殊、普贤与二弟子；南檐悬明武宗御笔“天下奇观”匾，平座铺作再减为五铺作。',
    keys: [
      K(0, 0, F4, a4 - 1.85, 0, 5), K(2.2, 0, F4, 6.4, 0, 14), K(4.2, 0, F4, 4.8, 0, 26),
      K(6.0, 0, F4, 4.02, 0, 38), K(7.6, 0, F4, 4.0, 24, 44),
    ],
  });
  // 9 · 四层 · 平座：五铺作转角、翼角风铃与城外俯瞰
  P({
    floor: 4, zone: 'balcony', cut: false, dur: 18.6,
    title: '四层平座 · 转角五铺作与俯瞰', text: '出南门绕至东南角：四层平座铺作减为五铺作，转角斜拱、翼角风铃与垂脊压顶尽在檐下；凭栏东望与南望，城郭、街巷与恒山余脉尽收眼底。',
    keys: [
      K(0, 0, F4, 4.0, 24, 44), K(1.4, 0, F4, 4.4, 100, 20), K(2.6, 0, F4, 5.5, 172, 5),
      K(3.4, 0, F4, 6.0, 180, 3), K(5.2, 0, F4, 7.9, 180, 2), K(6.4, 0, F4, 9.7, 180, 1),
      K(7.4, 0, F4, 10.3, 180, 0), K(8.2, 0.86, F4, a4 + 0.52, 274, -2),
      K(9.6, _tourRing(a4 + 0.52, 16)[0], F4, _tourRing(a4 + 0.52, 16)[1], 288, 10),
      K(11.0, _tourRing(a4 + 0.52, 24)[0], F4, _tourRing(a4 + 0.52, 24)[1], 262, 25),
      K(12.6, _tourRing(a4 + 0.52, 34)[0], F4, _tourRing(a4 + 0.52, 34)[1], 304, 8),
      K(14.4, _tourRing(a4 + 0.52, 52)[0], F4, _tourRing(a4 + 0.52, 52)[1], 322, -10),
      K(16.4, _tourRing(a4 + 0.52, 74)[0], F4, _tourRing(a4 + 0.52, 74)[1], 344, -16),
      K(18.0, _tourRing(a4 + 0.52, 88)[0], F4, _tourRing(a4 + 0.52, 88)[1], 358, -10),
    ],
  });
  // 10 · 五层 · 毗卢遮那佛
  P({
    floor: 5, zone: 'in', cut: true, dur: 8.0,
    title: '五层 · 毗卢遮那佛', text: '最高明层供奉毗卢遮那佛与八大菩萨，上覆八角攒尖顶与斗八藻井；此层之上即砖砌刹座与铁铸塔刹。',
    keys: [
      K(0, 0, F5, a5 - 1.8, 0, 5), K(2.2, 0, F5, 6.2, 0, 14), K(4.0, 0, F5, 4.9, 0, 26),
      K(5.8, 0, F5, 4.2, 0, 38), K(7.4, 0, F5, 4.18, 24, 44),
    ],
  });
  // 11 · 五层平座 · 城郭远眺（终点）
  P({
    floor: 5, zone: 'balcony', cut: false, dur: 18.0,
    title: '五层平座 · 城郭远眺', text: '全塔最高观景处，楼面距地约 44.6 米。凭栏南望应县盆地、城郭与远处恒山余脉；檐上即八角攒尖顶与铁链塔刹。自动游览到此结束，可继续自由漫游。',
    keys: [
      K(0, 0, F5, 4.18, 24, 44), K(1.4, 0, F5, 4.5, 100, 20), K(2.6, 0, F5, 5.5, 172, 5),
      K(3.4, 0, F5, 6.0, 180, 3), K(5.2, 0, F5, 7.8, 180, 2), K(6.4, 0, F5, 9.4, 180, 4),
      K(7.4, 0, F5, 10.3, 180, 8), K(8.6, 0, F5, 10.54, 180, -4), K(10.4, 0, F5, 10.54, 212, -13),
      K(12.6, 0, F5, 10.54, 148, -11), K(14.6, 0, F5, 10.54, 186, -8), K(16.6, 0, F5, 10.54, 176, -17),
    ],
  });

  // yaw 连续化（避免样条跨 ±180° 打转）并按时间排序
  for (const s of stops) {
    s.keys.sort((a, b) => a.t - b.t);
    for (let i = 1; i < s.keys.length; i++) {
      let d = s.keys[i].yaw - s.keys[i - 1].yaw;
      while (d > Math.PI) { s.keys[i].yaw -= Math.PI * 2; d -= Math.PI * 2; }
      while (d < -Math.PI) { s.keys[i].yaw += Math.PI * 2; d += Math.PI * 2; }
    }
  }
  return stops;
}

function evalTourStop(s, t) {
  const ks = s.keys, n = ks.length;
  let i = 0;
  while (i < n - 2 && t > ks[i + 1].t) i++;
  const a = ks[i], b = ks[i + 1], p = ks[i - 1] || a, q = ks[i + 2] || b;
  const h = Math.max(1e-4, b.t - a.t);
  const u = Math.max(0, Math.min(1, (t - a.t) / h));
  const u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const dtP = Math.max(1e-4, b.t - p.t), dtQ = Math.max(1e-4, q.t - a.t);
  const mix = (k) => {
    const av = a[k], bv = b[k];
    const m0 = (i > 0 ? (bv - p[k]) / dtP : (bv - av) / h) * h;
    const m1 = (i + 2 < n ? (q[k] - av) / dtQ : (bv - av) / h) * h;
    return h00 * av + h10 * m0 + h01 * bv + h11 * m1;
  };
  return { x: mix('x'), y: mix('y'), z: mix('z'), yaw: mix('yaw'), pitch: THREE.MathUtils.clamp(mix('pitch'), -1.28, 1.3) };
}

function _tourEls() {
  if (tour.dom === undefined) {
    tour.dom = {
      panel: $('#tour-panel'), count: $('#tour-count'), title: $('#tour-title'), text: $('#tour-text'),
      bar: $('#tour-bar'), prev: $('#tour-prev'), pause: $('#tour-pause'), next: $('#tour-next'),
      exit: $('#tour-exit'), fade: $('#tour-fade'),
    };
  }
  return tour.dom;
}
function syncTourUI() {
  const d = _tourEls(), st = tour.stops; if (!st || !d.title) return;
  const s = st[tour.idx];
  d.count && (d.count.textContent = `${tour.idx + 1} / ${st.length}`);
  d.title && (d.title.textContent = s.title);
  d.text && (d.text.textContent = s.text);
  d.prev && (d.prev.disabled = tour.idx <= 0);
  d.next && (d.next.disabled = tour.idx >= st.length - 1);
  if (d.pause) { d.pause.textContent = tour.paused ? '继续播放' : '暂停'; d.pause.classList.toggle('primary', !tour.paused); }
}
function startTour(opt = {}) {
  if (!tour.stops) tour.stops = buildTourStops();
  if (state.mode !== 'fp') enterFP({ debug: true });
  tour.active = true; tour.paused = false; tour.flash = 0;
  if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch (e) { /* */ } }
  fp.keys.clear(); fp.paused = false; fp.vx = fp.vz = 0; fp.locked = false; showPause(false);
  document.body.classList.add('tour-mode');
  tour.idx = Math.max(0, Math.min(tour.stops.length - 1, opt.idx | 0));
  tour.t = Math.max(0, opt.t || 0);
  const s = tour.stops[tour.idx];
  const e = evalTourStop(s, tour.t);
  tour.px = e.x; tour.pz = e.z; tour.phase = 0;
  if (tour.idx > 0 || tour.t > 0.01) tour.flash = 1;
  // 立即定位，避免首帧闪现
  fp.floor = s.floor; fp.zone = s.zone; fp.pos.set(e.x, 0, e.z); fp.floorH = e.y; fp.smoothY = e.y;
  fp.yaw = e.yaw; fp.pitch = e.pitch; fp.lastLoc = '';
  camera.position.set(e.x, e.y + fp.eye, e.z);
  camera.rotation.set(e.pitch, e.yaw, 0, 'YXZ');
  syncTourUI();
  updateCompassAndLocation(true);
  _setTourFade(tour.idx > 0 && s.cut ? 1 : 0);
}
function _setTourFade(v) {
  const d = _tourEls();
  if (d.fade) d.fade.style.opacity = v.toFixed(3);
}
function exitTour() {
  if (!tour.active) return;
  tour.active = false; tour.paused = false; tour.flash = 0;
  document.body.classList.remove('tour-mode');
  _setTourFade(0);
  fp.vx = fp.vz = 0; fp.locked = false; fp.paused = false; fp.smoothY = fp.floorH;
  camera.position.set(fp.pos.x, fp.smoothY + fp.eye, fp.pos.z);
  camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
  fp.lastLoc = '';
  updateCompassAndLocation(true); fpUpdateUI();
}
function tourGo(idx, opt = {}) {
  if (!tour.active || !tour.stops) return;
  tour.idx = Math.max(0, Math.min(tour.stops.length - 1, idx | 0));
  tour.t = 0; tour.flash = 1; tour.paused = opt.keepPaused ? tour.paused : false;
  tour.phase = 0;
  const s = tour.stops[tour.idx];
  const e = evalTourStop(s, 0);
  tour.px = e.x; tour.pz = e.z;
  // 立即落到目标站起点（切站瞬间不残留上一站机位）
  fp.floor = s.floor; fp.zone = s.zone; fp.pos.set(e.x, 0, e.z); fp.floorH = e.y; fp.smoothY = e.y; fp.yaw = e.yaw; fp.pitch = e.pitch;
  camera.position.set(e.x, e.y + fp.eye, e.z);
  camera.rotation.set(e.pitch, e.yaw, 0, 'YXZ');
  syncTourUI();
  fp.lastLoc = ''; updateCompassAndLocation(true);
}
function tourNext() { if (tour.active) tourGo(tour.idx + 1); }
function tourPrev() { if (tour.active) tourGo(tour.idx - 1); }
function toggleTourPause() { if (!tour.active) return; tour.paused = !tour.paused; syncTourUI(); }

function updateTour(dt) {
  const stops = tour.stops, s = stops[tour.idx];
  if (!tour.paused) tour.t += dt;
  if (tour.t >= s.dur) {
    if (tour.idx < stops.length - 1) {
      tour.idx++; tour.t = Math.min(tour.t - s.dur, 0.001); tour.phase = 0; syncTourUI();
    } else { exitTour(); return; }
  }
  const cur = stops[tour.idx], st = Math.min(tour.t, cur.dur);
  const e = evalTourStop(cur, st);
  // 步行起伏：按水平位移速度驱动
  const moved = Math.hypot(e.x - tour.px, e.z - tour.pz);
  const spd = dt > 1e-4 ? moved / dt : 0;
  tour.px = e.x; tour.pz = e.z;
  tour.phase += Math.min(spd, 4) * dt * 2.15;
  const bobAmp = 0.022 * Math.min(1, spd / 1.3);
  const bob = Math.sin(tour.phase * 2.1) * bobAmp * (tour.paused ? 0 : 1);
  // 同步第一视角状态（退出游览后可就地继续漫游）
  fp.floor = cur.floor; fp.zone = cur.zone;
  fp.pos.set(e.x, 0, e.z); fp.floorH = e.y; fp.smoothY = e.y; fp.yaw = e.yaw; fp.pitch = e.pitch;
  camera.position.set(e.x, e.y + fp.eye + bob, e.z);
  camera.rotation.set(e.pitch, e.yaw, 0, 'YXZ');
  // 淡入淡出：跨层切镜 + 手动跳站闪黑
  let f = 0;
  if (cur.cut) f = Math.max(f, 1 - Math.min(1, st / 0.62));
  const nextCut = tour.idx < stops.length - 1 && stops[tour.idx + 1].cut;
  if (nextCut) f = Math.max(f, Math.max(0, Math.min(1, (st - (cur.dur - 0.45)) / 0.45)));
  if (tour.idx === stops.length - 1) f = Math.max(f, Math.max(0, Math.min(1, (st - (cur.dur - 0.55)) / 0.55)));
  if (tour.flash > 0) { f = Math.max(f, tour.flash); if (!tour.paused) tour.flash = Math.max(0, tour.flash - dt / 0.4); }
  f = Math.max(0, Math.min(1, f));
  _setTourFade(f * f * (3 - 2 * f));
  // 进度条
  const d = _tourEls();
  if (d.bar) {
    let total = 0, before = 0;
    for (let i = 0; i < stops.length; i++) { total += stops[i].dur; if (i < tour.idx) before += stops[i].dur; }
    d.bar.style.width = `${Math.min(100, ((before + st) / total) * 100).toFixed(2)}%`;
  }
  updateCompassAndLocation();
}

// ---------------------------------------------------------------------------
// UI 绑定
// ---------------------------------------------------------------------------
function setupUI() {
  // 视角预设
  $$('#dock [data-view]').forEach((btn) => btn.addEventListener('click', () => setPreset(btn.dataset.view)));
  // 模式
  $$('#dock [data-mode]').forEach((btn) => btn.addEventListener('click', () => {
    const m = btn.dataset.mode;
    if (m === 'fp') { enterFP(); }
    else if (m === 'orbit') {
      if (state.mode === 'fp') { exitFP(); return; }
      if (state.explode) { exitExplode(); return; }
      if (state.cutaway) { state.cutaway = false; pagoda.setCutaway(false); setPreset(state.view || 'overview'); }
    } else if (m === 'cutaway') {
      if (state.explode) exitExplode({ silent: true, restore: false });
      if (state.mode === 'fp') exitFP({ silent: true, restore: false });
      if (state.cutaway) { state.cutaway = false; pagoda.setCutaway(false); setPreset(state.view || 'overview'); }
      else { state.prevView = state.view && state.view !== 'cutaway' ? state.view : 'overview'; setPreset('cutaway'); }
    } else if (m === 'explode') {
      if (state.explode) exitExplode();
      else enterExplode(state.estage || 1);
    }
  }));
  // 层位聚焦 & 构件聚焦
  $$('#layer-focus button').forEach((b) => b.addEventListener('click', () => {
    const l = b.dataset.flayer;
    if (l === 'all') clearFocus(); else focusLayer(l);
  }));
  $('#fc-clear')?.addEventListener('click', () => clearFocus());
  // 双击 / 双指点按构件聚焦（手写检测，兼容指针捕获与触屏）
  let _tapDown = null, _lastTap = { t: 0, x: 0, y: 0 };
  canvas.addEventListener('pointerdown', (e) => { _tapDown = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!_tapDown) return;
    const moved = Math.hypot(e.clientX - _tapDown.x, e.clientY - _tapDown.y);
    _tapDown = null;
    if (moved > 7 || state.mode !== 'orbit' || state.explode || !state.ready) return;
    const now = performance.now();
    if (now - _lastTap.t < 360 && Math.hypot(e.clientX - _lastTap.x, e.clientY - _lastTap.y) < 16) {
      _lastTap.t = 0;
      const hit = pickAtom(e.clientX, e.clientY);
      if (hit && hit.key) focusKey(hit.key);
    } else { _lastTap.t = now; _lastTap.x = e.clientX; _lastTap.y = e.clientY; }
  });
  // 爆炸分解控制条
  $$('#exp-stages button').forEach((b) => b.addEventListener('click', () => setExplodeStage(parseInt(b.dataset.estage, 10))));
  const expRange = $('#exp-range');
  expRange?.addEventListener('input', () => { setExplodeProgress(parseInt(expRange.value, 10) / 100); });
  $('#exp-toggle')?.addEventListener('click', () => {
    if (!state.explode) return;
    const out = pagoda.explode.state.targetP > 0.5;
    if (out) { setExplodeProgress(0); }
    else {
      state.ep = 1;
      pagoda.explode.configure(state.estage || 1, 1);
      syncExplodeUI();
    }
  });
  $('#exp-close')?.addEventListener('click', () => exitExplode());
  // 天光
  $$('#dock [data-time]').forEach((btn) => btn.addEventListener('click', () => {
    const t = btn.dataset.time;
    if (!LIGHTING[t]) return;
    state.time = t; env.setTarget(t); syncTimeUI();
  }));
  // 首屏 CTA
  $('#cta-fp')?.addEventListener('click', () => enterFP());
  $('#cta-orbit')?.addEventListener('click', () => { setPreset('overview'); });
  $('#cta-explore')?.addEventListener('click', () => { $('#section-structure')?.scrollIntoView({ behavior: 'smooth' }); });
  // 自动环绕
  $('#btn-rotate')?.addEventListener('click', () => {
    if (state.mode === 'fp') return;
    controls.autoRotate = !controls.autoRotate;
    controls.autoRotateSpeed = 0.55;
    $('#btn-rotate').classList.toggle('active', controls.autoRotate);
  });
  // 声音
  $('#btn-sound')?.addEventListener('click', async () => {
    if (!audio) return;
    const on = await audio.toggle();
    state.soundOn = on;
    $('#btn-sound').classList.toggle('active', on);
    $('#btn-sound .sound-label').textContent = on ? '风铃 · 鸣' : '风铃 · 静';
  });
  // 全屏
  $('#btn-fullscreen')?.addEventListener('click', () => {
    const el = document.documentElement;
    if (!document.fullscreenElement) { (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el); }
    else { (document.exitFullscreen || document.webkitExitFullscreen || (() => {})).call(document); }
  });
  // 顶栏导航：滚动到编辑区时关闭热点面板
  $$('a[data-scroll]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id && id.startsWith('#')) {
      e.preventDefault();
      $(id)?.scrollIntoView({ behavior: 'smooth' });
      closeHotspot();
    }
  }));
  syncViewUI(); syncTimeUI();
}

// ---------------------------------------------------------------------------
// 主循环
// ---------------------------------------------------------------------------
function loop() {
  const dtRaw = clock.getDelta();
  const dt = Math.min(dtRaw, 0.05);
  const dtTour = Math.min(dtRaw, 0.5); // 游览按真实时间推进（低帧率下不至于慢放）
  time += dt;

  if (!state.heroVisible) return; // 首屏外暂停渲染

  // 相机过渡
  if (camTween) {
    camTween.t += dt;
    const k = Math.min(1, camTween.t / camTween.dur);
    const e = easeInOutCubic(k);
    camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
    controls.target.lerpVectors(camTween.fromTgt, camTween.toTgt, e);
    camera.fov = THREE.MathUtils.lerp(camTween.fromFov, camTween.toFov, e);
    camera.updateProjectionMatrix();
    camera.lookAt(controls.target);
    if (k >= 1) {
      const done = camTween.onDone; camTween = null;
      if (state.mode !== 'fp') controls.enabled = true;
      controls.update();
      done && done();
    }
  } else if (state.mode === 'fp') {
    if (tour.active) updateTour(dtTour); else updateFP(dt);
  } else {
    controls.update();
  }

  // 环境与时间过渡
  env.update(dt);
  const cur = env.cur;
  renderer.toneMappingExposure = cur.exposure;
  if (bloomPass) bloomPass.strength = cur.bloom;
  // 窗纸 / 匾额发光
  for (const m of M.windowMats) m.emissiveIntensity = cur.windowGlow;
  for (const m of glowMats) m.emissiveIntensity = 0.15 + cur.windowGlow * 1.9;
  for (const l of pavilionLights) l.intensity = cur.uplight * 40 + cur.windowGlow * 5;
  // 室内灯光：晴昼以天光为主最亮，夕照次之，夜间叠加油灯补光
  // （旧版二层至五层补光仅 8 cd，点光源平方衰减下几乎照不亮殿内，晴昼反而比夕照更暗）
  const nf = cur.nightF;
  const dusk = THREE.MathUtils.clamp(cur.uplight / 0.14, 0, 1); // 0 晴昼 → 1 夕照/夜阑
  const dayMix = 1 - 0.28 * dusk;
  if (pagoda.interior.lights.shrine) pagoda.interior.lights.shrine.intensity = 60 * dayMix + nf * 26;
  if (pagoda.interior.lights.corridor) pagoda.interior.lights.corridor.intensity = 50 * dayMix + nf * 20;
  if (pagoda.interior.lights.corridorN) pagoda.interior.lights.corridorN.intensity = 36 * dayMix + nf * 14;
  if (pagoda.interior.lights.dome) pagoda.interior.lights.dome.intensity = 28 * dayMix + nf * 10;
  for (let li = 1; li <= 4; li++) { const L = pagoda.interior.lights['upper' + li]; if (L) L.intensity = 46 * dayMix + nf * 26; }

  pagoda.update(time, dt);

  updateHotspots();
  updateCutLabels();
  updateExplodeLabels();

  // 阴影按需刷新：首帧 / 天光过渡（太阳方位变化）/ 剖视切换 / 爆炸分解（构件移动）
  let shadowDirty = false;
  if (shadowFrames > 0) { shadowFrames--; shadowDirty = true; }
  if (env.transitionActive) shadowDirty = true;
  if (state.explode) shadowDirty = true;
  if (state.cutaway !== lastCutState) { lastCutState = state.cutaway; shadowDirty = true; }
  if (shadowDirty) renderer.shadowMap.needsUpdate = true;

  if (usePost && composer) composer.render();
  else renderer.render(scene, camera);

  // 性能自适应（约每 1.5s 采样一次帧率，剔除切屏/卡顿产生的超长帧）：优先保帧率与旋转流畅度
  if (dtRaw < 0.75) { perf.acc += dtRaw; perf.n++; perf.t += dtRaw; }
  if (perf.t >= 1.5 && perf.n >= 8) {
    const fps = perf.n / Math.max(0.001, perf.acc);
    perf.acc = 0; perf.n = 0; perf.t = 0;
    if (perf.cool > 0) perf.cool--;
    else if (state.heroVisible) {
      if (fps < 40 && perf.pr > perf.minPR + 0.01) {
        perf.pr = Math.max(perf.minPR, perf.pr - (fps < 24 ? 0.28 : 0.17));
        applyRenderScale(); perf.cool = 3;
      } else if (fps < 34 && bloomPass && bloomPass.enabled) {
        bloomPass.enabled = false; perf.cool = 3;
      } else if (fps < 22 && usePost && composer) {
        usePost = false; perf.cool = 3;
      } else if (fps > 57 && perf.pr < perf.maxPR - 0.01) {
        perf.pr = Math.min(perf.maxPR, perf.pr + 0.1);
        applyRenderScale(); perf.cool = 5;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 启动
// ---------------------------------------------------------------------------
window.addEventListener('error', (e) => {
  console.error('[Yingxian] runtime error', e.error || e.message);
  if (!state.ready) showFatal('三维场景加载时出现错误：' + (e.message || '未知错误'));
});
init();

// 暴露给调试控制台
function debugPick(nx, ny) {
  const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx, ny), camera);
  const hits = rc.intersectObjects(scene.children, true).slice(0, 8);
  return hits.map((h) => ({ d: +h.distance.toFixed(2), type: h.object.type, inst: h.instanceId, geo: h.object.geometry && h.object.geometry.type, mat: h.object.material && h.object.material.type, col: h.object.material && h.object.material.color && h.object.material.color.getHexString(), em: h.object.material && h.object.material.emissive && h.object.material.emissive.getHexString(), parent: h.object.parent && h.object.parent.name, pos: h.object.getWorldPosition(new THREE.Vector3()).toArray().map(v=>+v.toFixed(2)) }));
}
function snapTransitions() {
  if (camTween) {
    camera.position.copy(camTween.toPos); controls.target.copy(camTween.toTgt); camera.fov = camTween.toFov;
    camera.updateProjectionMatrix(); const d = camTween.onDone; camTween = null; controls.enabled = true; controls.update(); d && d();
  }
  const st = pagoda.explode.state;
  pagoda.explode.configure(st.stage, st.targetP, true);
  updateHotspots(); updateCutLabels(); updateExplodeLabels();
  return { exp: pagoda.explode.state, cam: camera.position.toArray().map((v) => +v.toFixed(1)), tgt: controls.target.toArray().map((v) => +v.toFixed(1)) };
}
window.__YX = { snapTransitions, startTour, exitTour, tourNext, tourPrev, toggleTourPause, get tour() { return tour; }, focusKey, focusLayer, clearFocus, pickAtom, computeAtomBox, fpGotoFloor, fpToggleBalcony, upperCollidesAt, get state() { return state; }, get fp() { return fp; }, get camera() { return camera; }, get controls() { return controls; }, get pagoda() { return pagoda; }, get env() { return env; }, setPreset, applyPresetNow, enterFP, exitFP, closeHotspot, debugPick, floorCandidate, collidesAt, detectLocation, enterExplode, exitExplode, setExplodeStage, setExplodeProgress, get renderer() { return renderer; }, get scene() { return scene; } };
