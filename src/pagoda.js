import * as THREE from 'three';
import {
  TAN22, SEC22, SIDES, APOTHEMS, BASE_Y, LOWER_BASE, UPPER_BASE, EAVE_RINGS, LEVELS, FINIAL,
  EAVE_RING_LIST, PINGZUO_RINGS, F1_PLAN, VIEW_PRESETS,
} from './config.js';
import { buildInterior } from './interior.js';
import { createAtomKit } from './atoms.js';
import { createBeastGeometry, createBellParts, sweepRidge } from './ornaments.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3();
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const _qS = new THREE.Quaternion(), _qY = new THREE.Quaternion();
const _m1 = new THREE.Matrix4(), _s1 = new THREE.Vector3(), _e1 = new THREE.Euler();
const _c1 = new THREE.Color();
const _zeroM = new THREE.Matrix4().makeScale(0, 0, 0);

export function dirOf(angle, out = new THREE.Vector3()) { return out.set(Math.sin(angle), 0, Math.cos(angle)); }
export function tanOf(angle, out = new THREE.Vector3()) { return out.set(Math.cos(angle), 0, -Math.sin(angle)); }
export function facePoint(angle, a, s, y, out = new THREE.Vector3()) {
  return out.set(Math.sin(angle) * a + Math.cos(angle) * s, y, Math.cos(angle) * a - Math.sin(angle) * s);
}

let _unitBox = null;
function unitBox() {
  if (!_unitBox) _unitBox = new THREE.BoxGeometry(1, 1, 1);
  return _unitBox;
}

// 扇区编号：0 南、1 东南、2 东、3 东北、4 北、5 西北、6 西、7 西南
export function sectorOf(x, z) {
  const f = Math.round(Math.atan2(x, z) / (Math.PI / 4));
  return ((f % 8) + 8) % 8;
}

function makePrism({ a, aTop = a, y0, y1, uvS = 1, uvT = 1 }) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    const n = dirOf(ang), t = tanOf(ang);
    const hb = a * TAN22, ht = aTop * TAN22;
    const p = [
      [n.x * a - t.x * hb, y0, n.z * a - t.z * hb],
      [n.x * a + t.x * hb, y0, n.z * a + t.z * hb],
      [n.x * aTop + t.x * ht, y1, n.z * aTop + t.z * ht],
      [n.x * aTop - t.x * ht, y1, n.z * aTop - t.z * ht],
    ];
    const base = pos.length / 3;
    for (const q of p) pos.push(...q);
    uv.push(0, 0, 2 * hb * uvS, 0, 2 * ht * uvS, (y1 - y0) * uvT, 0, (y1 - y0) * uvT);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeOctDisk(a, y, uvS = 0.1, up = true) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    const n = dirOf(ang), t = tanOf(ang);
    const h = a * TAN22;
    const p0 = new THREE.Vector3(n.x * a - t.x * h, y, n.z * a - t.z * h);
    const p1 = new THREE.Vector3(n.x * a + t.x * h, y, n.z * a + t.z * h);
    const c = new THREE.Vector3(0, y, 0);
    const base = pos.length / 3;
    const tri = up ? [c, p0, p1] : [c, p1, p0];
    for (const q of tri) { pos.push(q.x, q.y, q.z); uv.push(q.x * uvS, q.z * uvS); }
    idx.push(base, base + 1, base + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeOctRing(aOut, aIn, y, uvS = 0.1, up = true) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    const n = dirOf(ang), t = tanOf(ang);
    const ho = aOut * TAN22, hi = aIn * TAN22;
    const v = [
      new THREE.Vector3(n.x * aIn - t.x * hi, y, n.z * aIn - t.z * hi),
      new THREE.Vector3(n.x * aIn + t.x * hi, y, n.z * aIn + t.z * hi),
      new THREE.Vector3(n.x * aOut + t.x * ho, y, n.z * aOut + t.z * ho),
      new THREE.Vector3(n.x * aOut - t.x * ho, y, n.z * aOut - t.z * ho),
    ];
    const base = pos.length / 3;
    for (const q of v) { pos.push(q.x, q.y, q.z); uv.push(q.x * uvS, q.z * uvS); }
    if (up) idx.push(base, base + 3, base + 2, base, base + 2, base + 1);
    else idx.push(base, base + 2, base + 3, base, base + 1, base + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeRingFace(aOut, aIn, y, faceIdx, uvS = 0.1, up = true) {
  const ang = faceIdx * Math.PI / 4;
  const n = dirOf(ang), t = tanOf(ang);
  const ho = aOut * TAN22, hi = aIn * TAN22;
  const v = [
    new THREE.Vector3(n.x * aIn - t.x * hi, y, n.z * aIn - t.z * hi),
    new THREE.Vector3(n.x * aIn + t.x * hi, y, n.z * aIn + t.z * hi),
    new THREE.Vector3(n.x * aOut + t.x * ho, y, n.z * aOut + t.z * ho),
    new THREE.Vector3(n.x * aOut - t.x * ho, y, n.z * aOut - t.z * ho),
  ];
  const pos = [], uv = [], idx = [];
  for (const q of v) { pos.push(q.x, q.y, q.z); uv.push(q.x * uvS, q.z * uvS); }
  idx.push(0, 3, 2, 0, 2, 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------
// 爆炸分解偏移表
//   层级顺序：台基 → 一层 → 二层 → 三层 → 四层 → 五层 → 塔刹
//   PART_OFF / partOffset：拆到「部件」（柱、墙、斗拱、屋面、室内、平座、匾额…）
//   UNIT_OFF / unitOffset：拆到「基础件」（瓦面、椽飞、瓦当、垂脊、风铃、栌斗/拱/昂、
//                            斗八藻井、佛像、背光、供桌、相轮各重、圆光、仰月…）
// ---------------------------------------------------------------------------
const LAYERS = ['platform', 'f1', 'f2', 'f3', 'f4', 'f5', 'finial'];
const PART_OFF = {
  'platform|base': [0, 0, 0],
  'platform|stairS': [0, 0, 5.4], 'platform|stairN': [0, 0, -5.4], 'platform|stairE': [5.4, 0, 0], 'platform|stairW': [-5.4, 0, 0],
  'platform|rail': [0, 2.6, 0], 'platform|lion': [0, 4.4, 0],
  'finial|base': [0, 0, 0], 'finial|pole': [0, 0, 0], 'finial|bowl': [0, 2.3, 0],
  'finial|rings': [0, 4.4, 0], 'finial|head': [0, 6.4, 0], 'finial|chain': [0, 8.6, 0],
};
function partOffset(layer, part) {
  const k = layer + '|' + part;
  if (PART_OFF[k]) return PART_OFF[k];
  if (layer === 'platform' || layer === 'finial') return [0, 0, 0];
  switch (part) {
    case 'column': return [0, 0, 0];
    case 'wall': return [0, 1.7, 0];
    case 'balcony': return [0, 0.9, 0];
    case 'dougong': return [0, 3.1, 0];
    case 'roof': return [0, 5.6, 0];
    case 'plaque': return [0, 4.3, 6.6];
    case 'dark': return [0, 0.8, -7.2];
    case 'interior': return layer === 'f1' ? [0, 1.2, 5.0] : [0, 1.0, 4.8];
    case 'shrine': return [0, 0.5, 11.4];
    default: return [0, 0, 0];
  }
}
const UNIT_OFF = {
  'platform|base|lower': [0, -1.5, 0], 'platform|base|upper': [0, 1.5, 0],
  // 一层
  'f1|column|fujie': [0, -0.5, 0], 'f1|column|eave': [0, 0, 0], 'f1|column|beam': [0, 0.9, 0], 'f1|column|shrine': [0, 0.5, 0],
  'f1|wall|body': [0, 0, 0], 'f1|wall|lattice': [0, 1.3, 0],
  'f1|wall|door|S0': [0, 0.6, 2.8], 'f1|wall|door|S1': [0, 0.6, 2.8], 'f1|wall|door|N0': [0, 0.6, -2.8], 'f1|wall|door|N1': [0, 0.6, -2.8],
  'f1|shrine|altar': [0, 0, 0], 'f1|shrine|buddha': [0, 0.4, 2.3], 'f1|shrine|mandorla': [0, 0.5, -2.6], 'f1|shrine|table': [0, -0.5, 4.3],
  'f1|interior|floor': [0, -1.5, 0], 'f1|interior|ceiling': [0, 4.3, 0], 'f1|interior|corridorWall': [0, 0.2, -1.0],
  'f1|interior|lantern': [0, 2.6, 1.0], 'f1|interior|shrineWall': [0, -0.3, 0], 'f1|interior|mural': [0, 1.3, 0.2],
  'f1|interior|caisson': [0, 6.2, 0],
  // 塔刹
  'finial|base|brick': [0, -1.2, 0], 'finial|base|lotus': [0, 0.5, 0],
  'finial|rings|r0': [0, 0, 0], 'finial|rings|r1': [0, 0.85, 0], 'finial|rings|r2': [0, 1.7, 0],
  'finial|rings|r3': [0, 2.55, 0], 'finial|rings|r4': [0, 3.4, 0],
  'finial|head|halo': [0, 0, 0], 'finial|head|moon': [0, 1.3, 0], 'finial|head|canopy': [0, 2.6, 0],
  'finial|head|pearl': [0, 3.9, 0], 'finial|head|spire': [0, 5.2, 0],
};
function unitOffset(a) {
  if (a.layer === 'finial' && a.part === 'chain') {
    const k = parseInt(a.sub.slice(1), 10) || 0;
    const ang = (k + 0.5) * Math.PI / 4;
    return [Math.sin(ang) * 2.4, 0, Math.cos(ang) * 2.4];
  }
  const k4 = `${a.layer}|${a.part}|${a.unit}|${a.sub}`;
  if (UNIT_OFF[k4]) return UNIT_OFF[k4];
  const k3 = `${a.layer}|${a.part}|${a.unit}`;
  if (UNIT_OFF[k3]) return UNIT_OFF[k3];
  switch (a.part) {
    case 'wall': return a.unit === 'lattice' ? [0, 1.3, 0] : [0, 0, 0];
    case 'balcony': return a.unit === 'rail' ? [0, 1.6, 0] : [0, 0, 0];
    case 'dougong':
      if (a.unit === 'dou') return [0, -0.85, 0];
      if (a.unit === 'gong') return [0, 0.4, 0];
      if (a.unit === 'ang') return [0, 1.6, 0.9];
      return [0, 0, 0];
    case 'roof':
      switch (a.unit) {
        case 'rafter': return [0, -1.15, 0];
        case 'skin': return [0, 0.55, 0];
        case 'tileend': return [0, -1.9, 0.75];
        case 'ridge': return [0, 2.1, 0];
        case 'bell': return [0, -2.5, 1.5];
        default: return [0, 0, 0];
      }
    case 'interior':
      switch (a.unit) {
        case 'floor': return [0, -0.8, 0];
        case 'beam': return [0, 1.4, 0];
        case 'shrine': return [0, 0.2, 4.8];
        case 'mural': return [0, 1.2, 0.3];
        default: return [0, 0, 0];
      }
    case 'dark': return a.unit === 'brace' ? [0, 0.8, 0] : [0, 0, 0];
    default: return [0, 0, 0];
  }
}

const EXPLODE_LABELS = [
  { layer: 'platform', label: '台基', sub: '下层方台 40 m · 上层八角对边 35.47 m', anchor: [-33, 9.6, 10] },
  { layer: 'f1', label: '一层 · 副阶与佛殿', sub: '副阶回廊 · 释迦牟尼坐像通高约 11 m', anchor: [-22.5, 12.4, 0] },
  { layer: 'f2', label: '二层 · 平座与暗层', sub: '一佛二菩萨 · 方形坛座', anchor: [-19.5, 24.2, 0] },
  { layer: 'f3', label: '三层 · 平座与暗层', sub: '四方佛 · 八角坛座', anchor: [-19, 32.8, 0] },
  { layer: 'f4', label: '四层 · 平座与暗层', sub: '一佛二菩萨二弟子', anchor: [-18.5, 41.2, 0] },
  { layer: 'f5', label: '五层 · 攒尖顶', sub: '毗卢遮那佛与八大菩萨 · 八角攒尖', anchor: [-18.5, 51, 0] },
  { layer: 'finial', label: '塔刹', sub: '仰莲刹座 · 覆钵 · 五重相轮 · 圆光仰月 · 宝珠', anchor: [-5.4, 61.8, 0] },
];

// ---------------------------------------------------------------------------
// 主构建
// ---------------------------------------------------------------------------
export function createPagoda(M, renderer, onProgress) {
  const root = new THREE.Group();
  root.name = 'YingxianPagoda';
  const kit = createAtomKit(root);
  const sectors = [];
  for (let i = 0; i < 8; i++) sectors.push(kit.sink(i));
  const rnd = (() => { let s = 20241215; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();

  // ---------- 通用小工具 ----------
  function addBox(parent, mat, w, h, d, angle, a, s, y, { rx = 0, ry = 0, rz = 0, cast = true, receive = true } = {}) {
    const mesh = new THREE.Mesh(unitBox(), mat);
    mesh.scale.set(w, h, d);
    facePoint(angle, a, s, y, mesh.position);
    mesh.rotation.set(rx, angle + ry, rz, 'YXZ');
    mesh.castShadow = cast; mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  }
  function addPlane(parent, mat, w, h, angle, a, s, y, { rx = 0, ry = 0, rz = 0, cast = false, receive = true } = {}) {
    const mesh = new THREE.Mesh(unitPlaneGeo, mat);
    mesh.scale.set(w, h, 1);
    facePoint(angle, a, s, y, mesh.position);
    mesh.rotation.set(rx, angle + ry, rz, 'YXZ');
    mesh.castShadow = cast; mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  }
  const unitPlaneGeo = new THREE.PlaneGeometry(1, 1);

  // ---------- 实例收集器 ----------
  let bells = null;
  const bellSets = [];
  const columnList = []; // {x,z,y0,h,r,a}
  function addColumn(x, z, y0, h, r) { columnList.push({ x, z, y0, h, r, a: kit.cur }); }
  const bracketBuckets = new Map(); // atomKey||key -> {atom,type,matKey,mats,tints}
  const rafterList = []; // {m, tint, a}
  const feiList = []; // 飞椽 {m, tint, a}
  const tileEndList = []; // {m, tint, a}
  const tileDripList = []; // {m, tint, a}
  const balusterList = []; // {m, finial?, a}
  const bellList = []; // {pos, phase, b, a}
  const beastList = []; // 套兽（龙首脊兽）{m, a}

  function layerAtY(y) { return y > 44.57 ? 'f5' : y > 36.74 ? 'f4' : y > 27.89 ? 'f3' : y > 19.05 ? 'f2' : 'f1'; }

  // =========================================================================
  // 1. 台基（下层方形 40 m，上层八角 对边距 35.47 m）
  // =========================================================================
  {
    const L = LOWER_BASE.side;
    // ---- 下层方台 ----
    const lower = kit.set('platform', 'base', 'lower');
    const plinth = new THREE.Mesh(unitBox(), M.stoneBlocks(10, 1.0));
    plinth.scale.set(L + 1.4, 0.34, L + 1.4); plinth.position.y = 0.17; plinth.castShadow = plinth.receiveShadow = true; lower.add(plinth);
    const body = new THREE.Mesh(unitBox(), M.stoneBlocks(11, 1.0));
    body.scale.set(L, LOWER_BASE.h - 0.3, L); body.position.y = 0.3 + (LOWER_BASE.h - 0.3) / 2; body.castShadow = body.receiveShadow = true; lower.add(body);
    const cap = new THREE.Mesh(unitBox(), M.stoneCap);
    cap.scale.set(L + 0.5, 0.2, L + 0.5); cap.position.y = LOWER_BASE.h - 0.1; cap.castShadow = cap.receiveShadow = true; lower.add(cap);
    // 下层台面（回廊四周铺地）
    const deckL = new THREE.Mesh(new THREE.PlaneGeometry(L - 0.1, L - 0.1), M.paving(11, 11));
    deckL.rotation.x = -Math.PI / 2; deckL.position.y = LOWER_BASE.h + 0.006; deckL.receiveShadow = true; lower.add(deckL);

    // ---- 上层八角台：须弥座式三层线脚 ----
    const upper = kit.set('platform', 'base', 'upper');
    const aU = UPPER_BASE.a;
    const y0 = LOWER_BASE.h;
    const hU = BASE_Y - LOWER_BASE.h;
    const baseLower = new THREE.Mesh(makePrism({ a: aU + 0.28, y0, y1: y0 + 0.29, uvS: 0.16, uvT: 0.5 }), M.stoneBlocks(8, 1));
    baseLower.castShadow = baseLower.receiveShadow = true; upper.add(baseLower);
    const mid = new THREE.Mesh(makePrism({ a: aU, y0: y0 + 0.29, y1: y0 + hU - 0.3, uvS: 0.16, uvT: 0.5 }), M.stoneBlocks(8, 1));
    mid.castShadow = mid.receiveShadow = true; upper.add(mid);
    const topCap = new THREE.Mesh(makePrism({ a: aU + 0.26, y0: y0 + hU - 0.3, y1: y0 + hU, uvS: 0.16, uvT: 0.8 }), M.stoneCap);
    topCap.castShadow = topCap.receiveShadow = true; upper.add(topCap);
    // 台面：八角石铺地
    const deckU = new THREE.Mesh(makeOctDisk(aU + 0.24, BASE_Y + 0.004, 0.085), M.paving(13, 13));
    deckU.receiveShadow = true; upper.add(deckU);
    // 台面外沿的浅色石压边
    const edge = new THREE.Mesh(makeOctRing(aU + 0.26, aU + 0.02, BASE_Y + 0.012, 0.1), M.stoneCap);
    edge.receiveShadow = true; upper.add(edge);

    // ---- 台阶（下层四出 + 上层四出，各自成原子）----
    const dirs = [
      ['S', 0], ['E', Math.PI / 2], ['N', Math.PI], ['W', -Math.PI / 2],
    ];
    const upperRun = (20.0 - aU) / 13;
    for (const [dn, ang] of dirs) {
      const g = kit.set('platform', 'stair' + dn, 'stair');
      g.rotation.y = ang;
      const big = dn === 'S', w = dn === 'S' ? 9.6 : dn === 'N' ? 7.6 : 6.4;
      buildStairs({ group: g, width: w, startR: L / 2 + 0.25, steps: 9, totalRise: LOWER_BASE.h, run: 0.44, baseY: 0, mat: M.stoneCap, side: M.stoneFine, big });
      buildStairs({ group: g, width: 5.4, startR: aU, steps: 13, totalRise: hU, run: upperRun, baseY: LOWER_BASE.h, mat: M.stoneCap, side: M.stoneFine, lion: true });
    }

    // 上层台石栏杆（四正面留出踏道口）
    kit.set('platform', 'rail', 'rail');
    buildPlatformRail(kit.sink(null), M, aU - 0.12, BASE_Y, 5.4 + 0.9);
    // 月台角兽 / 石狮（实例：八角台角 8 + 上层踏道两侧 8 + 南踏道 1）
    kit.set('platform', 'lion', 'lion');
    buildLions(kit.sink(null), M, aU, upperRun);
  }

  function buildStairs({ group, width, startR, steps, totalRise, run, baseY, mat, side, big = false, lion = false }) {
    const g = group;
    const rise = totalRise / steps;
    const len = run * steps;
    for (let i = 0; i < steps; i++) {
      const top = baseY + totalRise - i * rise;
      const h = top - baseY;
      if (h <= 0.001) continue;
      const step = new THREE.Mesh(unitBox(), mat);
      step.scale.set(width - i * 0.015, h, run + 0.04);
      step.position.set(0, baseY + h / 2, startR + 0.16 + (i + 0.5) * run);
      step.castShadow = step.receiveShadow = true;
      g.add(step);
    }
    // 垂带石（两侧斜梁）
    const slope = Math.atan2(totalRise, len);
    const L = Math.hypot(totalRise, len);
    for (const sx of [-1, 1]) {
      const stringer = new THREE.Mesh(unitBox(), side);
      stringer.scale.set(0.42, 0.52, L + 0.5);
      stringer.position.set(sx * (width / 2 + 0.05), baseY + totalRise / 2 + 0.35, startR + len / 2 + 0.1);
      stringer.rotation.x = slope;
      stringer.castShadow = stringer.receiveShadow = true;
      g.add(stringer);
      // 垂带端头石
      const head = new THREE.Mesh(unitBox(), side);
      head.scale.set(0.48, 0.86, 0.5);
      head.position.set(sx * (width / 2 + 0.05), baseY + 0.43, startR + len + 0.36);
      head.castShadow = head.receiveShadow = true;
      g.add(head);
    }
    if (big) {
      // 南面主踏道两侧的石栏板
      for (const sx of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const t = k / 3 + 0.16;
          const post = new THREE.Mesh(unitBox(), side);
          post.scale.set(0.26, 1.05, 0.26);
          post.position.set(sx * (width / 2 + 0.05), baseY + totalRise * (1 - t) + 0.8, startR + len * t + 0.1);
          post.castShadow = true; g.add(post);
        }
      }
    }
    return g;
  }

  function buildPlatformRail(parent, M, aEdge, yBase, gap) {
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4;
      const half = aEdge * TAN22;
      const segs = [];
      if (i % 2 === 0) {
        segs.push([-half + 0.1, -gap / 2], [gap / 2, half - 0.1]);
      } else {
        segs.push([-half + 0.1, half - 0.1]);
      }
      for (const [s0, s1] of segs) {
        const L = s1 - s0;
        if (L < 0.8) continue;
        const sc = (s0 + s1) / 2;
        addBox(parent, M.stoneLight, L, 0.12, 0.16, ang, aEdge, sc, yBase + 0.86);
        addBox(parent, M.stoneLight, L, 0.16, 0.2, ang, aEdge, sc, yBase + 0.1);
        addBox(parent, M.stoneCap, L, 0.3, 0.08, ang, aEdge, sc, yBase + 0.3);
        // 栏板镂空用两根细立柱代替
        const n = Math.max(2, Math.round(L / 1.7));
        for (let k = 1; k < n; k++) {
          const s = s0 + (L * k) / n;
          addBox(parent, M.stoneLight, 0.16, 0.62, 0.14, ang, aEdge, s, yBase + 0.5);
        }
        for (const s of [s0 + 0.08, s1 - 0.08]) {
          addBox(parent, M.stoneLight, 0.26, 1.02, 0.26, ang, aEdge, s, yBase + 0.51);
        }
      }
    }
  }

  function lionGeometry() {
    if (lionGeometry._g) return lionGeometry._g;
    const parts = [];
    const add = (geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
      const g = geo.clone();
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
      parts.push(g);
    };
    const box = new THREE.BoxGeometry(1, 1, 1);
    const sph = new THREE.SphereGeometry(1, 10, 8);
    add(box, 0, 0.1, 0, 0, 0, 0, 0.62, 0.2, 0.8); // 基座
    add(sph, 0, 0.44, -0.12, 0, 0, 0, 0.26, 0.32, 0.4); // 后躯
    add(sph, 0, 0.56, 0.1, 0.25, 0, 0, 0.22, 0.34, 0.24); // 胸
    add(sph, 0, 0.84, 0.14, 0, 0, 0, 0.3, 0.3, 0.3); // 头
    add(sph, 0, 0.76, 0.27, 0, 0, 0, 0.18, 0.13, 0.16); // 吻
    add(sph, -0.17, 0.7, 0.15, 0, 0, 0, 0.12, 0.16, 0.14); // 鬃
    add(sph, 0.17, 0.7, 0.15, 0, 0, 0, 0.12, 0.16, 0.14);
    add(box, -0.16, 0.23, 0.28, 0, 0, 0, 0.14, 0.28, 0.16); // 前腿
    add(box, 0.16, 0.23, 0.28, 0, 0, 0, 0.14, 0.28, 0.16);
    add(sph, 0, 1.08, 0.13, 0, 0, 0, 0.1, 0.1, 0.1); // 顶珠
    // 合并为单一几何体（各部件均为 position/normal/uv 结构）
    const normalized = parts.map((p) => {
      const gg = p.index ? p.toNonIndexed() : p;
      if (gg !== p) p.dispose();
      return gg;
    });
    const g = mergeGeometries(normalized, false);
    normalized.forEach((gg) => gg.dispose());
    lionGeometry._g = g;
    return g;
  }

  function buildLions(parent, M, aU, upperRun) {
    const geo = lionGeometry();
    const mats = [];
    const put = (x, z, y, ry = 0, sc = 1) => {
      const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sc, sc, sc));
      mats.push(m);
    };
    // 八角上层台 8 个转角
    const R = (aU + 0.02) * SEC22;
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4;
      put(Math.sin(ang) * R, Math.cos(ang) * R, BASE_Y + 0.02, ang, 0.92);
    }
    // 上层踏道两侧望柱顶 8 个
    for (let k = 0; k < 4; k++) {
      const ang = k * Math.PI / 2;
      for (const sx of [-1, 1]) {
        const p = facePoint(ang, aU + upperRun + 0.25, sx * (5.4 / 2 + 0.05), LOWER_BASE.h + 0.01);
        put(p.x, p.z, LOWER_BASE.h + 0.01, ang, 0.82);
      }
    }
    // 南面主踏道口 1 个（共 17 个位置，对应“角兽 17 块”之说）——下承石座
    {
      const p = facePoint(0, LOWER_BASE.side / 2 + 4.25, 0, 0);
      const ped = new THREE.Mesh(unitBox(), M.stoneCap);
      ped.scale.set(0.92, 0.7, 0.92); ped.position.set(p.x, 0.35, p.z); ped.castShadow = ped.receiveShadow = true; parent.add(ped);
      put(p.x, p.z, 0.7, 0, 0.88);
    }
    const im = new THREE.InstancedMesh(geo, M.stoneLight, mats.length);
    mats.forEach((m, i) => im.setMatrixAt(i, m));
    im.castShadow = true; im.receiveShadow = true;
    parent.add(im);
  }

  // =========================================================================
  // 2. 外檐与平座斗拱（共 416 组实例：48×3 + 40×5 + 32）
  // =========================================================================
  const gongGeo = makeGongGeometry();
  const douGeo = makeDouGeometry();
  let bctx = { layer: 'f1', ring: 'a' };

  function pushBracket(atom, key, mat4, tint = 1) {
    const [type, matKey] = key.split('_');
    const bk = atom.key + '||' + key;
    let b = bracketBuckets.get(bk);
    if (!b) { b = { atom, type, matKey, mats: [], tints: [] }; bracketBuckets.set(bk, b); }
    b.mats.push(mat4.clone());
    b.tints.push(tint);
  }
  function addGong(P, matKey, x, y, z, rx, ry, len, thick = 1.02, height = 0.24, tint = 1, cls = 'gong') {
    const atom = kit.ensure(bctx.layer, 'dougong', cls, bctx.ring);
    _e1.set(rx, ry, 0, 'YXZ');
    _q1.setFromEuler(_e1);
    _m1.compose(_v1.set(x, y, z), _q1, _s1.set(thick, height, len));
    _m1.premultiply(P);
    pushBracket(atom, cls + '_' + matKey, _m1, tint);
  }
  function addDou(P, matKey, x, y, z, sx, sy, sz, tint = 1) {
    const atom = kit.ensure(bctx.layer, 'dougong', 'dou', bctx.ring);
    _m1.compose(_v1.set(x, y, z), _q1.identity(), _s1.set(sx, sy, sz));
    _m1.premultiply(P);
    pushBracket(atom, 'dou_' + matKey, _m1, tint);
  }

  function addBracketCluster(px, pz, yBase, angleOut, opt) {
    const { tiers, angs, slant, step, corner, count } = opt;
    const P = new THREE.Matrix4().compose(new THREE.Vector3(px, yBase, pz), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), angleOut), new THREE.Vector3(1, 1, 1));
    const slantRad = (slant || 0) * Math.PI / 180;
    const warm = () => (rnd() > 0.35 ? 'warm' : 'pale');
    const tint = 0.9 + rnd() * 0.16;
    // 栌斗
    addDou(P, 'aged', 0, 0.13, 0.05, 0.48, 0.27, 0.48, tint * 0.95);
    for (let k = 0; k < tiers; k++) {
      const z0 = 0.2 + k * step;
      const yk = 0.4 + k * 0.2;
      const len = step * 1.85 + 0.18;
      const zc = z0 + len / 2 - 0.12;
      // 华拱（径向）
      addGong(P, warm(), 0, yk, zc, 0, 0, len, 1.04, 0.25, tint, 'gong');
      // 跳头横拱
      const zT = z0 + step * 1.12 + 0.06;
      const tLen = (k === tiers - 1 ? 1.5 : 1.08) * (corner ? 1.12 : 1);
      addGong(P, k % 2 ? 'warm' : 'aged', 0, yk + 0.15, zT, 0, Math.PI / 2, tLen, 1.0, 0.22, tint, 'gong');
      // 散斗
      addDou(P, 'pale', 0, yk - 0.27, z0 + 0.02, 0.31, 0.2, 0.31, tint);
      addDou(P, 'warm', 0, yk + 0.29, zT, 0.36, 0.23, 0.36, tint);
      addDou(P, 'pale', -tLen * 0.42, yk + 0.29, zT, 0.27, 0.19, 0.27, tint);
      addDou(P, 'pale', tLen * 0.42, yk + 0.29, zT, 0.27, 0.19, 0.27, tint);
      // 斜拱（补间 / 转角 / 部分柱头）
      const diagOn = slant > 0 && (k >= 1 || tiers <= 2);
      if (diagOn || (corner && k >= 1)) {
        const angles = corner ? [-Math.PI / 4, Math.PI / 4] : (slant > 0 ? [-slantRad, slantRad] : []);
        for (const b of angles) {
          const dl = step * 1.7 + 0.28;
          const dx = Math.sin(b), dz = Math.cos(b);
          const cx = dx * (dl / 2 + 0.08);
          const cz = z0 + dz * (dl / 2 + 0.08) + 0.04;
          addGong(P, 'pale', cx, yk + 0.03, cz, 0, b, dl, 0.96, 0.22, tint, 'gong');
          // 斜拱端头小斗
          addDou(P, 'warm', cx + dx * dl * 0.42, yk + 0.19, cz + dz * dl * 0.42, 0.27, 0.19, 0.27, tint);
        }
      }
    }
    // 下昂（由下至上递减；一、二层双杪双下昂）
    for (let a = 0; a < angs; a++) {
      const kA = tiers - angs + a;
      const L = step * (tiers * 0.55 + 0.85 + a * 0.45) + 0.45; // 昂头不越出檐口，避免穿出瓦面
      const pitch = 0.29 + a * 0.02;
      const yStart = 0.42 + kA * 0.2 + 0.04;
      const zStart = 0.18 + kA * step * 0.86;
      const zc = zStart + (L / 2) * Math.cos(pitch) - 0.1;
      const yc = yStart - (L / 2) * Math.sin(pitch) + 0.03;
      addGong(P, 'aged', 0, yc, zc, pitch, 0, L, 0.92, 0.21, tint, 'ang');
      // 昂头小斗（令拱）
      const tipX = 0, tipY = yStart - L * Math.sin(pitch) + 0.26, tipZ = zStart - 0.1 + L * Math.cos(pitch) - 0.36;
      addGong(P, 'warm', tipX, tipY - 0.13, tipZ, 0, Math.PI / 2, 1.15, 0.96, 0.2, tint, 'gong');
      addDou(P, 'pale', 0, tipY, tipZ, 0.3, 0.2, 0.3, tint);
    }
  }

  function addBracketRing({ a, ceilingY, tiers, angs, count, slant, step, corner = true, layer, ringKey = 'a' }) {
    const prev = bctx;
    bctx = { layer, ring: ringKey };
    const topLocal = 0.4 + (tiers - 1) * 0.2 + 0.32;
    const yBase = ceilingY - topLocal - (angs ? 0.14 : 0.02);
    const nHy = count;
    // 转角
    const R = a * SEC22;
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4;
      addBracketCluster(Math.sin(ang) * R, Math.cos(ang) * R, yBase, ang, { tiers, angs, slant: 0, step: step * 1.04, corner: true, count: nHy });
    }
    const half = a * TAN22;
    // 柱头
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4;
      for (const s of [-half / 3, half / 3]) {
        const p = facePoint(ang, a, s, 0);
        addBracketCluster(p.x, p.z, yBase, ang, { tiers, angs, slant: 0, step, corner: false, count: nHy });
      }
      // 补间
      const list = nHy === 48 ? [-2 * half / 3, 0, 2 * half / 3] : nHy === 40 ? [-2 * half / 3, 2 * half / 3] : [0];
      for (const s of list) {
        const p = facePoint(ang, a, s, 0);
        addBracketCluster(p.x, p.z, yBase, ang, { tiers, angs, slant, step, corner: false, count: nHy });
      }
    }
    bctx = prev;
    return yBase;
  }

  // =========================================================================
  // 3. 屋顶 / 檐口 / 椽飞 / 瓦当 / 风铃
  // =========================================================================
  const roofProfileCache = {};
  function getRoofCurve(cfg) {
    // 采样弧长
    const key = JSON.stringify(cfg);
    if (roofProfileCache[key]) return roofProfileCache[key];
    const N = 40;
    const pts = [];
    let len = 0, prev = null;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const a = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, t);
      const y = cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t, cfg.curvePow);
      const p = new THREE.Vector3(a, y, 0);
      if (prev) len += p.distanceTo(prev);
      pts.push({ t, a, y, len });
      prev = p;
    }
    const total = len;
    const res = { pts, total, key };
    roofProfileCache[key] = res;
    return res;
  }

  function buildRoofFace(cfg, prof, i, sector, { tubeR = 0.13, rafters = true, ornaments = true, uScale = 3.6, vScale = 4.0, layer = 'f1', ringKey = 'a', panel = null } = {}) {
    const ang = i * Math.PI / 4;
    cfg._angle = ang;
    const nRibs = Math.max(8, Math.round((cfg.aOut * TAN22 * 2) / 0.42)); // 筒瓦垄数
    const R = 12, S = nRibs * 4;
    const pos = [], uv = [], idx = [];
    // 弧长查表
    const arcAt = (t) => {
      const f = Math.min(0.9999, Math.max(0, t)) * (prof.pts.length - 1);
      const i0 = Math.floor(f), fr = f - i0;
      return prof.pts[i0].len + (prof.pts[Math.min(i0 + 1, prof.pts.length - 1)].len - prof.pts[i0].len) * fr;
    };
    const halfOut = cfg.aOut * TAN22;
    const sDirX = Math.cos(ang), sDirZ = -Math.sin(ang);
    const nDirX = Math.sin(ang), nDirZ = Math.cos(ang);
    for (let j = 0; j <= R; j++) {
      const t = j / R;
      const a = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, t);
      const half = a * TAN22;
      const yBase = cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t, cfg.curvePow);
      const v = arcAt(t) / vScale;
      for (let k = 0; k <= S; k++) {
        const q = -1 + (2 * k) / S;
        const s = q * half;
        // 筒瓦垄几何起伏：nRibs 条半圆筒瓦 + 板瓦沟槽（与贴图的 8 列筒瓦一一对应）
        const ph = (((q + 1) / 2) * nRibs) % 1;
        let rib = -0.03;
        if (ph > 0.24 && ph < 0.76) {
          const u = (ph - 0.24) / 0.52;
          rib = 0.086 * Math.pow(Math.sin(Math.PI * u), 0.62) - 0.02;
        }
        rib *= 0.7 + 0.3 * Math.min(1, t * 6);
        const y = yBase + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 1.7) + rib;
        const flare = cfg.lift * 0.14 * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 2.0);
        const aa = a + flare;
        pos.push(nDirX * aa + sDirX * s, y, nDirZ * aa + sDirZ * s);
        uv.push(((q + 1) / 2) * nRibs / 8, v);
      }
    }
    for (let j = 0; j < R; j++) {
      for (let k = 0; k < S; k++) {
        const A = j * (S + 1) + k, B = A + 1, C = A + S + 1, D = C + 1;
        idx.push(A, C, B, B, C, D);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    // ---- 瓦面 ----
    kit.set(layer, 'roof', 'skin', ringKey);
    const mesh = new THREE.Mesh(geo, M.roof);
    mesh.castShadow = true; mesh.receiveShadow = true;
    sector.add(mesh);
    // 屋面底壳（望板）：粗网格即可（自下仰视只见木望板质感，无需筒瓦起伏）；
    // 复用整幅高精度瓦面几何会使屋面三角面数翻倍，这里单独生成低模底壳
    let under;
    {
      const R2 = 6, S2 = 12;
      const p2 = [], u2 = [], i2 = [];
      for (let j = 0; j <= R2; j++) {
        const t = j / R2;
        const a = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, t);
        const half = a * TAN22;
        const yBase = cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t, cfg.curvePow);
        const v = arcAt(t) / vScale;
        for (let k = 0; k <= S2; k++) {
          const q = -1 + 2 * k / S2;
          const s = q * half;
          const y = yBase + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 1.7) - 0.048;
          const flare = cfg.lift * 0.14 * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 2.0);
          const aa = a + flare;
          p2.push(nDirX * aa + sDirX * s, y, nDirZ * aa + sDirZ * s);
          u2.push(((q + 1) / 2) * nRibs / 8, v);
        }
      }
      for (let j = 0; j < R2; j++) {
        for (let k = 0; k < S2; k++) {
          const A = j * (S2 + 1) + k, B = A + 1, C = A + S2 + 1, D = C + 1;
          i2.push(A, C, B, B, C, D);
        }
      }
      const ug = new THREE.BufferGeometry();
      ug.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3));
      ug.setAttribute('uv', new THREE.Float32BufferAttribute(u2, 2));
      ug.setIndex(i2);
      ug.computeVertexNormals();
      under = new THREE.Mesh(ug, M.roofUnder);
      under.castShadow = false; under.receiveShadow = true;
      sector.add(under);
    }

    const halfO = halfOut;
    const sideLenOut = halfO * 2;
    // 檐口木枋（上下两道）—— 随瓦面
    addBox(sector, M.beam, sideLenOut + 0.2, 0.12, 0.14, ang, cfg.aOut - 0.03, 0, cfg.yEave - 0.055);
    addBox(sector, M.bracketAged, sideLenOut * 0.94, 0.16, 0.16, ang, cfg.aOut - 0.46, 0, cfg.yEave - 0.42);
    // 檐口望板（白色/浅色底，从下仰视有层次）
    addBox(sector, M.bracketAged, sideLenOut * 0.9, 0.1, 0.38, ang, cfg.aOut - 0.72, 0, cfg.yEave - 0.28);

    // ---- 拱眼壁：普拍枋之上、斗拱之后的彩画板（土黄地青绿行龙，实拍檐下可见）----
    if (panel) {
      const pw = 2 * panel.a * TAN22 - 0.02;
      addPlane(sector, panel.mat, pw, panel.y1 - panel.y0, ang, panel.a, 0, (panel.y0 + panel.y1) / 2, { cast: false });
    }

    // ---- 椽飞（圆椽 + 飞椽）----
    if (rafters) {
      kit.set(layer, 'roof', 'rafter', ringKey);
      const n = nRibs;
      const t0 = 0.0, t1 = 0.11; // 仅檐口一段檐椽，避免直弦穿出凹曲屋面
      for (let k = 0; k < n; k++) {
        const q = -0.965 + (1.93 * (k + 0.5)) / n;
        const a0 = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, t0) * (1 + 0.01);
        const s0 = q * a0 * TAN22;
        const p0 = new THREE.Vector3(
          Math.sin(ang) * a0 + Math.cos(ang) * s0,
          cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t0, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t0, 1.7) - 0.19,
          Math.cos(ang) * a0 - Math.sin(ang) * s0,
        );
        const a1 = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, t1);
        const s1 = q * a1 * TAN22;
        const p1 = new THREE.Vector3(
          Math.sin(ang) * a1 + Math.cos(ang) * s1,
          cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t1, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t1, 1.7) - 0.275,
          Math.cos(ang) * a1 - Math.sin(ang) * s1,
        );
        const dir = p1.clone().sub(p0);
        const len = dir.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
        const m = new THREE.Matrix4().compose(p0.clone().add(p1).multiplyScalar(0.5), quat, new THREE.Vector3(0.055, 0.055, len + 0.2));
        rafterList.push({ m, tint: 0.82 + rnd() * 0.32, a: kit.cur });
        // 飞椽：压在檐椽之上的方形短椽，檐口一段外挑
        const flyAt = (tt, dy) => {
          const aa = THREE.MathUtils.lerp(cfg.aOut - 0.035, cfg.aTop, tt);
          const ss = q * aa * TAN22;
          return new THREE.Vector3(
            Math.sin(ang) * aa + Math.cos(ang) * ss,
            cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(tt, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - tt, 1.7) + dy,
            Math.cos(ang) * aa - Math.sin(ang) * ss,
          );
        };
        const fa = flyAt(0.0, -0.1), fb = flyAt(0.15, -0.21);
        const fdir = fb.clone().sub(fa), flen = fdir.length();
        const fquat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), fdir.normalize());
        const fm = new THREE.Matrix4().compose(fa.clone().add(fb).multiplyScalar(0.5), fquat, new THREE.Vector3(0.062, 0.07, flen + 0.05));
        feiList.push({ m: fm, tint: 0.88 + rnd() * 0.24, a: kit.cur });
      }
    }

    // ---- 瓦当（圆盘形瓦头，位于筒瓦垄端）+ 滴水（如意形垂片，位于板瓦沟槽）----
    {
      kit.set(layer, 'roof', 'tileend', ringKey);
      const qe = new THREE.Quaternion(), qd = new THREE.Quaternion();
      const eul = new THREE.Euler();
      for (let k = 0; k < nRibs; k++) {
        const q = -1 + (k + 0.5) * 2 / nRibs;
        const s = q * halfO;
        const yy = cfg.yEave + 0.055 + cfg.lift * Math.pow(Math.abs(q), 6);
        const aa = cfg.aOut + 0.06 + cfg.lift * 0.14 * Math.pow(Math.abs(q), 6);
        const x = Math.sin(ang) * aa + Math.cos(ang) * s;
        const z = Math.cos(ang) * aa - Math.sin(ang) * s;
        eul.set(0.10, ang, 0, 'YXZ'); qe.setFromEuler(eul);
        const m = new THREE.Matrix4().compose(new THREE.Vector3(x, yy, z), qe, new THREE.Vector3(0.222, 0.222, 1));
        tileEndList.push({ m, tint: 0.84 + rnd() * 0.18, a: kit.cur });
        if (k < nRibs - 1) {
          const qv = -1 + (k + 1) * 2 / nRibs;
          const sv = qv * halfO;
          const yv = cfg.yEave - 0.072 + cfg.lift * Math.pow(Math.abs(qv), 6);
          const av = cfg.aOut - 0.04 + cfg.lift * 0.14 * Math.pow(Math.abs(qv), 6);
          const xv = Math.sin(ang) * av + Math.cos(ang) * sv;
          const zv = Math.cos(ang) * av - Math.sin(ang) * sv;
          eul.set(0.25, ang, 0, 'YXZ'); qd.setFromEuler(eul);
          const md = new THREE.Matrix4().compose(new THREE.Vector3(xv, yv, zv), qd, new THREE.Vector3(0.19, 0.176, 1));
          tileDripList.push({ m: md, tint: 0.8 + rnd() * 0.18, a: kit.cur });
        }
      }
    }

    // ---- 垂脊（戗脊）：叠砌脊身按右侧截面扫掠至檐角起翘；檐角端装龙首套兽 ----
    {
      kit.set(layer, 'roof', 'ridge', ringKey);
      const diag = ang + Math.PI / 8;
      const sc = tubeR / 0.125;
      const dirR = Math.sin(diag), dirC = Math.cos(diag);
      const hipY = (t) => cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t, cfg.curvePow) + cfg.lift * Math.pow(1 - t, 1.7);
      const Rz = (t) => THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, t) * SEC22;
      const R0 = cfg.aOut * SEC22, Y0 = hipY(0);
      const rpts = [];
      // 檐角起翘（翼角）：脊端越出檐口并明显上扬，截面渐收
      const tipPush = (dR, dY, s) => {
        const R = R0 + dR * sc, Y = Y0 + dY * sc;
        rpts.push({ p: new THREE.Vector3(dirR * R, Y, dirC * R), s });
      };
      tipPush(0.245, 0.265, 0.56);
      tipPush(0.205, 0.215, 0.76);
      tipPush(0.145, 0.155, 0.92);
      tipPush(0.065, 0.075, 1.0);
      const NSEG = 20, tEnd = 0.985;
      for (let k = 0; k <= NSEG; k++) {
        const t = (k / NSEG) * tEnd;
        const R = Rz(t);
        const y = hipY(t) + 0.015 + 0.02 * t;
        rpts.push({ p: new THREE.Vector3(dirR * R, y, dirC * R), s: 1.0 - 0.16 * t });
      }
      // 截面：宽扁脊座（两层瓦条）+ 弧顶脊筒，单位 m（× sc）
      const profile = [
        [-0.225, -0.045], [-0.225, 0.045], [-0.185, 0.062], [-0.185, 0.118],
        [-0.148, 0.132], [-0.130, 0.238], [-0.086, 0.298], [-0.030, 0.332],
        [0.030, 0.332], [0.086, 0.298], [0.130, 0.238], [0.148, 0.132],
        [0.185, 0.118], [0.185, 0.062], [0.225, 0.045], [0.225, -0.045],
      ];
      const lat = new THREE.Vector3(dirC, 0, -dirR);
      const ridgeMesh = new THREE.Mesh(sweepRidge(rpts, lat, profile), M.ridge);
      ridgeMesh.castShadow = true; ridgeMesh.receiveShadow = true;
      sector.add(ridgeMesh);
      if (ornaments) {
        // 套兽：龙首套在角梁 / 脊端上，沿对角朝外、吻部略俯（见實拍檐角特写）
        const bs = sc * 0.86;
        const bR = R0 + 0.25 * sc;
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, diag, 0, 'YXZ'));
        const bm = new THREE.Matrix4().compose(
          new THREE.Vector3(dirR * bR, Y0 + 0.29 * sc, dirC * bR), q, new THREE.Vector3(bs, bs, bs),
        );
        beastList.push({ m: bm, a: kit.cur });
      }
      // 脊筒收头小脊尖（套兽后方）
      {
        const p = rpts[0].p, p1 = rpts[1].p;
        const dir = _v1.copy(p1).sub(p).normalize();
        const tipM = new THREE.Mesh(new THREE.ConeGeometry(0.06 * sc, 0.24 * sc, 6), M.ridge);
        tipM.position.copy(p).addScaledVector(dir, 0.03);
        tipM.quaternion.setFromUnitVectors(_v2.set(0, 1, 0), dir);
        tipM.castShadow = true; sector.add(tipM);
      }
    }
    cfg._angle = 0;
  }

  // 风铃位置（96 个：6 重檐 × 8 角 × 2）
  function addBells(cfg, ringKey, layer) {
    const atom = kit.ensure(layer, 'roof', 'bell', ringKey);
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4;
      const R = cfg.aOut * SEC22 + 0.18;
      const y = cfg.yEave + cfg.lift - 0.12;
      for (let b = 0; b < 2; b++) {
        const rr = R + (b === 0 ? 0.22 : -0.12);
        bellList.push({
          pos: new THREE.Vector3(Math.sin(ang) * rr, y - (b === 0 ? 0.02 : 0.08), Math.cos(ang) * rr),
          ang, phase: rnd() * 6.28, len: b === 0 ? 0.52 : 0.38, b, key: ringKey, a: atom,
        });
      }
    }
  }

  // =========================================================================
  // 4. 逐层外立面（明层）
  // =========================================================================
  const roofCfgMap = {
    fujie: EAVE_RINGS.fujie, f1: EAVE_RINGS.f1, f2: EAVE_RINGS.f2, f3: EAVE_RINGS.f3, f4: EAVE_RINGS.f4, f5: EAVE_RINGS.f5,
  };

  const plaquePlacements = [];
  function addPlaque(sectorIdx, key, w, h, angle, a, y, { tilt = 0.06, sink = 0.05 } = {}) {
    const mat = M.plaques[key];
    const mesh = new THREE.Mesh(unitPlaneGeo, mat);
    mesh.scale.set(w, h, 1);
    facePoint(angle, a, 0, y, mesh.position);
    mesh.rotation.set(tilt, angle, 0, 'YXZ');
    mesh.castShadow = true;
    const sector = (sectorIdx === 4) ? sectors[4] : sectors[sectorIdx];
    sector.add(mesh);
    plaquePlacements.push({ key, sectorIdx, angle, a, y });
    // 匾额上下的木托
    addBox(sector, M.beam, w + 0.16, 0.09, 0.16, angle, a - 0.08, 0, y + h / 2 + 0.06);
    addBox(sector, M.beam, w * 0.4, 0.08, 0.14, angle, a - 0.02, 0, y - h / 2 - 0.06);
    return mesh;
  }

  function addBalcony(levelIdx) {
    const lv = LEVELS[levelIdx];
    const layer = 'f' + (levelIdx + 1);
    const a = lv.apothem;
    const fy = lv.floorY;
    const aOut = a + 1.08, aIn = a - 0.22;
    const aRail = aOut - 0.06;
    const y0 = fy + 0.07; // 平座板面
    const halfR = aRail * TAN22;
    const faceW = halfR * 2;
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const sector = sectors[f];
      // ---- 楼板（上、下表面）+ 板边 ----
      kit.set(layer, 'balcony', 'floor');
      const top = new THREE.Mesh(makeRingFace(aOut, aIn, fy + 0.07, f, 0.16, true), M.woodFloor);
      top.receiveShadow = true; top.castShadow = true; sector.add(top);
      const bot = new THREE.Mesh(makeRingFace(aOut, aIn, fy - 0.09, f, 0.16, false), M.beam);
      bot.castShadow = true; sector.add(bot);
      addBox(sector, M.frameRed, faceW + 0.1, 0.11, 0.15, ang, aOut + 0.02, 0, fy + 0.1);
      addBox(sector, M.beam, faceW + 0.1, 0.26, 0.22, ang, aOut - 0.02, 0, fy - 0.05);
      // ---- 勾栏（寻杖 / 盆唇 / 地栿 / 蜀柱小斗 / 华板 / 角柱宝珠）----
      kit.set(layer, 'balcony', 'rail');
      const L = faceW - 0.2; // 寻杖、盆唇、地栿净长：两端抵角柱而不交叠
      // 寻杖（扶手）+ 上压条
      addBox(sector, M.railing, L, 0.125, 0.15, ang, aRail, 0, y0 + 0.99);
      addBox(sector, M.railing, L, 0.035, 0.19, ang, aRail, 0, y0 + 1.06, { cast: false });
      // 盆唇
      addBox(sector, M.railing, L, 0.06, 0.11, ang, aRail, 0, y0 + 0.66);
      // 地栿
      addBox(sector, M.railing, L, 0.1, 0.13, ang, aRail, 0, y0 + 0.15);
      // 每面 +s 端角柱（每角仅设一次，柱头小斗 + 宝珠）
      addBox(sector, M.railing, 0.2, 1.32, 0.2, ang, aRail, halfR, y0 + 0.66);
      addBox(sector, M.railing, 0.27, 0.08, 0.27, ang, aRail, halfR, y0 + 1.34, { cast: false });
      addBox(sector, M.railing, 0.15, 0.09, 0.15, ang, aRail, halfR, y0 + 1.42, { cast: false });
      {
        const p = facePoint(ang, aRail, halfR, y0 + 1.54, new THREE.Vector3());
        const m = new THREE.Matrix4().compose(p, new THREE.Quaternion(), new THREE.Vector3(0.34, 0.4, 0.34));
        balusterList.push({ m, finial: true, a: kit.cur });
      }
      // 每面两根蜀柱（三分点）+ 柱头小斗
      for (const sg of [-1, 1]) {
        const sp = sg * halfR / 3;
        addBox(sector, M.railing, 0.11, 1.0, 0.14, ang, aRail, sp, y0 + 0.5);
        addBox(sector, M.bracketPale, 0.2, 0.07, 0.18, ang, aRail, sp, y0 + 1.035, { cast: false });
        addBox(sector, M.bracketPale, 0.12, 0.07, 0.12, ang, aRail, sp, y0 + 1.10, { cast: false });
      }
      // 华板（三间，位于地栿与盆唇之间；带开光与残彩）
      const bay = faceW / 3;
      for (let b = 0; b < 3; b++) {
        const sc = -halfR + bay * (b + 0.5);
        const pw = bay - (b === 1 ? 0.16 : 0.2);
        addPlane(sector, M.railingPanel, pw, 0.42, ang, aRail - 0.035, sc, y0 + 0.405, { cast: false });
      }
    }
  }

  function addUpperStorey(levelIdx) {
    const lv = LEVELS[levelIdx]; // index 1..4 => 2F..5F
    const layer = 'f' + (levelIdx + 1);
    const { floorY, apothem: a, bodyH } = lv;
    const bodyTop = floorY + bodyH;
    const bayW = (a * TAN22 * 2) / 3;
    const winH = bodyH - 1.04;
    const doorH = bodyH - 0.52;
    const w = bayW - 0.42;
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const sector = sectors[f];
      const half = a * TAN22;
      const isOpenFace = f % 2 === 0; // 四正面（南、东、北、西）中央一间敞开门洞，可步入平座
      // ---- 阑额 + 普拍枋 ----
      kit.set(layer, 'wall', 'body');
      addBox(sector, M.frameRed, half * 2 + 0.02, 0.26, 0.24, ang, a + 0.02, 0, bodyTop - 0.2);
      addBox(sector, M.frameRed, half * 2 + 0.02, 0.14, 0.3, ang, a + 0.05, 0, bodyTop - 0.02);
      // ---- 柱间地栿（四正面中央留出门洞）----
      if (isOpenFace) {
        const sideL = bayW - 0.1;
        for (const sg of [-1, 1]) addBox(sector, M.frameRed, sideL, 0.16, 0.2, ang, a + 0.02, sg * bayW, floorY + 0.12);
      } else {
        addBox(sector, M.frameRed, half * 2, 0.16, 0.2, ang, a + 0.02, 0, floorY + 0.12);
      }
      // ---- 各间格扇 ----
      const centers = [-bayW, 0, bayW];
      for (let b = 0; b < 3; b++) {
        const s = centers[b];
        const isCenter = b === 1;
        if (isCenter) {
          if (isOpenFace) {
            // 敞开式门洞：门框、门簪、低门槛与向内敞开 90° 的两扇门（不占平座）
            kit.set(layer, 'wall', 'body');
            const fw = 0.11;
            addBox(sector, M.frameRed, fw, doorH + 0.08, 0.16, ang, a + 0.075, -w / 2 - 0.035, floorY + 0.16 + doorH / 2);
            addBox(sector, M.frameRed, fw, doorH + 0.08, 0.16, ang, a + 0.075, w / 2 + 0.035, floorY + 0.16 + doorH / 2);
            addBox(sector, M.frameRed, w + 0.32, 0.13, 0.18, ang, a + 0.08, 0, floorY + 0.16 + doorH + 0.035);
            addBox(sector, M.frameRed, w + 0.18, 0.065, 0.2, ang, a + 0.06, 0, floorY + 0.095); // 低门槛（可直接跨过）
            for (const sg of [-1, 1]) addBox(sector, M.redLacquer, 0.16, 0.16, 0.26, ang, a + 0.17, sg * 0.42, floorY + 0.16 + doorH + 0.02);
            kit.set(layer, 'wall', 'lattice');
            const leafW = w / 2;
            const nx = Math.sin(ang), nz = Math.cos(ang);
            for (const side of [-1, 1]) {
              const hinge = facePoint(ang, a - 0.07, side * (w / 2 - 0.015), floorY + 0.17 + doorH / 2, new THREE.Vector3());
              const leaf = new THREE.Mesh(unitPlaneGeo, M.latticeDoor4);
              leaf.scale.set(leafW, doorH - 0.04, 1);
              leaf.position.set(hinge.x - nx * (leafW / 2), hinge.y, hinge.z - nz * (leafW / 2));
              leaf.rotation.y = ang + Math.PI / 2; // 垂直于墙面，向殿内敞开
              leaf.castShadow = true; leaf.receiveShadow = true;
              sector.add(leaf);
            }
          } else {
            // 斜向四面：中央为闭合格扇门
            kit.set(layer, 'wall', 'lattice');
            addPlane(sector, M.latticeDoor2, w, doorH, ang, a + 0.065, s, floorY + 0.16 + doorH / 2);
            kit.set(layer, 'wall', 'body');
            addBox(sector, M.frameRed, 0.1, doorH + 0.08, 0.12, ang, a + 0.075, s - w / 2 - 0.035, floorY + 0.16 + doorH / 2, { cast: false });
            addBox(sector, M.frameRed, 0.1, doorH + 0.08, 0.12, ang, a + 0.075, s + w / 2 + 0.035, floorY + 0.16 + doorH / 2, { cast: false });
            addBox(sector, M.frameRed, w + 0.2, 0.13, 0.16, ang, a + 0.08, s, floorY + 0.16 + doorH + 0.04, { cast: false });
            addBox(sector, M.frameRed, w, 0.12, 0.18, ang, a + 0.06, s, floorY + 0.14, { cast: false });
          }
        } else {
          // 次间：格扇窗 + 窗下红漆槛墙
          kit.set(layer, 'wall', 'body');
          addBox(sector, M.wallRed, w + 0.14, 0.66, 0.14, ang, a - 0.015, s, floorY + 0.5, { cast: false });
          kit.set(layer, 'wall', 'lattice');
          addPlane(sector, M.latticeWindow, w, winH, ang, a + 0.065, s, floorY + 0.8 + winH / 2);
          kit.set(layer, 'wall', 'body');
          addBox(sector, M.frameRed, 0.1, winH + 0.08, 0.12, ang, a + 0.075, s - w / 2 - 0.035, floorY + 0.8 + winH / 2, { cast: false });
          addBox(sector, M.frameRed, 0.1, winH + 0.08, 0.12, ang, a + 0.075, s + w / 2 + 0.035, floorY + 0.8 + winH / 2, { cast: false });
          addBox(sector, M.frameRed, w + 0.2, 0.12, 0.16, ang, a + 0.08, s, floorY + 0.78, { cast: false });
          addBox(sector, M.frameRed, w, 0.08, 0.12, ang, a + 0.06, s, floorY + 0.3, { cast: false });
        }
      }
    }
    // 外侧柱：每面 2 根间柱 + 1 根角柱（+s 端）
    kit.set(layer, 'column', 'eave');
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const half = a * TAN22;
      const R = a * SEC22;
      for (const s of [-half / 3, half / 3]) {
        const p = facePoint(ang, a, s, 0);
        addColumn(p.x, p.z, floorY + 0.02, bodyH - 0.02, 0.26);
      }
      const cAng = ang + Math.PI / 8;
      addColumn(Math.sin(cAng) * R, Math.cos(cAng) * R, floorY + 0.02, bodyH - 0.02, 0.3);
    }
  }

  // ---------- 开始搭建：从下到上 ----------
  // 一层：由 interior.js 搭建室内、佛坛、藻井；这里搭建外檐、副阶与一层立面
  const interior = buildInterior({
    M, solid: kit.sink(null), sectors, addBox, addPlane, addColumn, unitPlaneGeo, facePoint, kit,
  });

  // 副阶柱（24 根）与副阶额枋
  {
    const a = APOTHEMS[0], half = a * TAN22, R = a * SEC22;
    kit.set('f1', 'column', 'fujie');
    for (const s of [-half / 3, half / 3]) {
      for (let f = 0; f < 8; f++) {
        const ang = f * Math.PI / 4;
        const q = facePoint(ang, a, s, 0);
        addColumn(q.x, q.z, BASE_Y + 0.02, 3.62, 0.28);
      }
    }
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4;
      addColumn(Math.sin(ang) * R, Math.cos(ang) * R, BASE_Y + 0.02, 3.62, 0.31);
    }
    // 副阶额枋（连接柱头）
    kit.set('f1', 'column', 'beam');
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const sector = sectors[f];
      addBox(sector, M.beam, half * 2 + 0.04, 0.28, 0.24, ang, a, 0, BASE_Y + 3.4);
      addBox(sector, M.bracketAged, half * 2 + 0.04, 0.14, 0.28, ang, a + 0.02, 0, BASE_Y + 3.63);
    }
  }

  // 一层主体外立面（厚墙 1.5 m；南、北开门）
  {
    const a = F1_PLAN.outerWallOuterA;
    const wallH = F1_PLAN.corridorCeilY - BASE_Y + 0.55; // 到斗拱下皮
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const sector = sectors[f];
      const half = a * TAN22;
      const thick = a - F1_PLAN.outerWallInnerA;
      const isDoor = f === 0 || f === 4;
      const gap = f === 0 ? F1_PLAN.southDoorW : F1_PLAN.northDoorW;
      const doorH = f === 0 ? F1_PLAN.southDoorH : F1_PLAN.northDoorH;
      kit.set('f1', 'wall', 'body');
      // 墙段采用灰泥外皮 + 木骨
      const segs = isDoor ? [[-half, -gap / 2], [gap / 2, half]] : [[-half, half]];
      for (const [s0, s1] of segs) {
        const L = s1 - s0;
        addBox(sector, M.plasterOuterRepeat(Math.max(1, L * 0.52), Math.max(1, wallH * 0.55)), L, wallH, thick, ang, a - thick / 2, (s0 + s1) / 2, BASE_Y + wallH / 2);
      }
      if (isDoor) {
        // 门上过梁墙
        const lintelH = wallH - doorH;
        addBox(sector, M.plasterOuterRepeat(Math.max(1, gap * 0.5), Math.max(1, lintelH * 0.5)), gap, lintelH, thick, ang, a - thick / 2, 0, BASE_Y + doorH + lintelH / 2);
        // 门洞侧壁木护板
        addBox(sector, M.jamb, 0.1, doorH, thick + 0.04, ang, a - thick / 2, -gap / 2 - 0.02, BASE_Y + doorH / 2, { cast: false });
        addBox(sector, M.jamb, 0.1, doorH, thick + 0.04, ang, a - thick / 2, gap / 2 + 0.02, BASE_Y + doorH / 2, { cast: false });
        // 门框（朱漆）
        const fw = 0.26;
        addBox(sector, M.beam, fw, doorH + 0.2, 0.36, ang, a - 0.04, -gap / 2 - 0.05, BASE_Y + doorH / 2 + 0.08);
        addBox(sector, M.beam, fw, doorH + 0.2, 0.36, ang, a - 0.04, gap / 2 + 0.05, BASE_Y + doorH / 2 + 0.08);
        addBox(sector, M.beam, gap + 0.5, 0.3, 0.4, ang, a - 0.02, 0, BASE_Y + doorH + 0.16);
        // 门簪（4 枚）
        for (const s of [-gap * 0.3, -gap * 0.1, gap * 0.1, gap * 0.3]) {
          addBox(sector, M.redLacquer, 0.18, 0.24, 0.3, ang, a + 0.1, s, BASE_Y + doorH + 0.18);
        }
        // 敞开的朱漆板门（向两侧开启）—— 每扇门叶为独立原子
        const leafW = (gap - 0.2) / 2;
        for (const side of [-1, 1]) {
          const hingeS = side * (gap / 2 - 0.12);
          const hinge = new THREE.Group();
          facePoint(ang, a - 0.18, hingeS, BASE_Y + 0.05, hinge.position);
          hinge.rotation.y = ang;
          const uname = (f === 0 ? 'S' : 'N') + (side < 0 ? '0' : '1');
          kit.atomObject(hinge, 'f1', 'wall', 'door', uname);
          hinge.userData.sec = f;
          const openAng = side * 1.92; // 向外旋开（约 110°）
          const inner = new THREE.Group();
          inner.rotation.y = openAng;
          hinge.add(inner);
          const leaf = new THREE.Mesh(unitBox(), M.door);
          leaf.scale.set(leafW, doorH - 0.15, 0.1);
          leaf.position.set(-side * leafW / 2, (doorH - 0.15) / 2, 0);
          leaf.castShadow = true; leaf.receiveShadow = true;
          inner.add(leaf);
        }
      }
      // 一层外立面腰线（石质/木质）
      addBox(sector, M.beam, half * 2 + 0.04, 0.22, 0.3, ang, a + 0.04, 0, F1_PLAN.corridorCeilY + 0.44);
      // 后墙/侧墙上的木骨枋（增加层次）
      if (!isDoor) {
        for (const s of [-half / 3, 0, half / 3]) {
          addBox(sector, M.beam, 0.34, wallH - 0.1, 0.16, ang, a + 0.02, s, BASE_Y + wallH / 2, { cast: false });
        }
      }
    }
    // 一层外檐柱（24 根，高至斗拱下）
    kit.set('f1', 'column', 'eave');
    {
      const half = a * TAN22, R = a * SEC22;
      for (let f = 0; f < 8; f++) {
        const ang = f * Math.PI / 4;
        for (const s of [-half / 3, half / 3]) {
          const p = facePoint(ang, a, s, 0);
          addColumn(p.x, p.z, BASE_Y + 0.02, 7.15, 0.29);
        }
        const ca = ang + Math.PI / 8;
        addColumn(Math.sin(ca) * R, Math.cos(ca) * R, BASE_Y + 0.02, 7.15, 0.33);
      }
    }
  }

  // 二层至五层主体
  for (let li = 1; li <= 4; li++) addUpperStorey(li);

  // 平座（勾栏楼板）
  for (let li = 1; li <= 4; li++) addBalcony(li);

  // ---------- 平座斗拱 ----------
  for (const pz of PINGZUO_RINGS) {
    const layer = 'f' + pz.key.slice(1); // p2→f2 … p5→f5
    addBracketRing({
      a: pz.apothem, ceilingY: pz.floorY - 0.12, tiers: pz.tiers, angs: 0, count: pz.count, slant: 45, step: pz.step,
      layer, ringKey: 'pz',
    });
    // 平座外缘承重枋（在楼板下）
    kit.set(layer, 'balcony', 'floor');
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const aEdge = pz.apothem + 0.92;
      addBox(sectors[f], M.beam, aEdge * TAN22 * 2 + 0.1, 0.22, 0.2, ang, aEdge, 0, pz.floorY - 0.26);
    }
  }

  // ---------- 六重屋檐 ----------
  const ringLayer = { fujie: 'f1', f1: 'f1', f2: 'f2', f3: 'f3', f4: 'f4', f5: 'f5' };
  // 拱眼壁（彩画板）下沿：所在层普拍枋 / 墙顶标高
  const GONGYAN_BASE = {
    fujie: BASE_Y + 3.70, f1: 11.10,
    f2: LEVELS[1].floorY + LEVELS[1].bodyH + 0.05, f3: LEVELS[2].floorY + LEVELS[2].bodyH + 0.05,
    f4: LEVELS[3].floorY + LEVELS[3].bodyH + 0.05, f5: LEVELS[4].floorY + LEVELS[4].bodyH + 0.05,
  };
  for (const ring of EAVE_RING_LIST) {
    const cfg = roofCfgMap[ring.key];
    const layer = ringLayer[ring.key];
    cfg._angle = 0;
    const prof = getRoofCurve(cfg);
    const isTop = ring.key === 'f5';
    // 拱眼壁：a 取斗拱柱心外 0.12 m（在栌斗之后、额枋之前）；高度取普拍枋顶至檐口望板下
    let panel = null;
    {
      const pa = ring.apothem + 0.12;
      const py0 = GONGYAN_BASE[ring.key];
      const py1 = Math.min(py0 + 1.05, cfg.yEave - 0.28);
      if (py1 - py0 > 0.3) {
        const pw = 2 * pa * TAN22;
        const rx = Math.max(1, Math.round(pw / 2.6));
        panel = { a: pa, y0: py0, y1: py1, mat: M.gongyanRepeat(rx) };
      }
    }
    for (let f = 0; f < 8; f++) {
      buildRoofFace(cfg, prof, f, sectors[f], {
        tubeR: isTop ? 0.17 : 0.125,
        ornaments: true,
        uScale: isTop ? 3.2 : 3.6,
        vScale: isTop ? 4.2 : 4.0,
        layer, ringKey: ring.key, panel,
      });
    }
    // 斗拱
    addBracketRing({
      a: ring.apothem, ceilingY: cfg.yEave - 0.12, tiers: ring.tiers, angs: ring.angs, count: ring.count, slant: ring.slant, step: ring.step,
      layer, ringKey: ring.key,
    });
    addBells(cfg, ring.key, layer);
  }

  // ---------- 匾额 ----------
  {
    const a1 = APOTHEMS[1], a2 = APOTHEMS[2], a3 = APOTHEMS[3], a4 = APOTHEMS[4], a5 = APOTHEMS[5];
    kit.set(layerAtY(47.12), 'plaque', 'plaque');
    addPlaque(0, 'junjishengong', 2.9, 1.08, 0, a5 + 0.5, 47.12, { tilt: 0.07 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque');
    addPlaque(0, 'tianxiaqiguan', 3.0, 1.08, 0, a4 + 0.5, 39.62, { tilt: 0.07 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque');
    addPlaque(0, 'shijia', 0.94, 2.42, 0, a3 + 0.58, 30.12, { tilt: 0.05 });
    kit.set(layerAtY(22.02), 'plaque', 'plaque');
    addPlaque(0, 'tiangong', 2.8, 1.02, 0, a2 + 0.5, 22.02, { tilt: 0.07 });
    kit.set(layerAtY(11.6), 'plaque', 'plaque');
    addPlaque(0, 'wangu', 3.0, 1.05, 0, a1 + 0.52, 11.6, { tilt: 0.06 });
    addPlaque(0, 'tianzhu', 2.8, 0.98, 0, APOTHEMS[0] + 0.46, 7.62, { tilt: 0.06 });
    addPlaque(4, 'yongzhen', 2.8, 0.98, Math.PI, APOTHEMS[0] + 0.46, 7.62, { tilt: 0.06 });
    // 二层平座铺作南面中部“正直”匾
    kit.set('f2', 'plaque', 'plaque');
    addPlaque(0, 'zhengzhi', 1.16, 0.66, 0, a2 + 0.98, 18.36, { tilt: 0.08 });
    // 西面（对照西立面旧影：香雲普注 / 花宮仙梵 / 重新真會 / 釋迦垂跡）
    const W6 = 6 * Math.PI / 4;
    kit.set(layerAtY(22.02), 'plaque', 'plaque'); addPlaque(6, 'xiangyun', 2.45, 0.92, W6, a2 + 0.54, 22.02, { tilt: 0.06 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(6, 'huagong', 2.45, 0.92, W6, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque'); addPlaque(6, 'chongxin', 2.35, 0.9, W6, a4 + 0.54, 39.62, { tilt: 0.06 });
    kit.set(layerAtY(47.12), 'plaque', 'plaque'); addPlaque(6, 'shijiachuiji', 2.3, 0.88, W6, a5 + 0.54, 47.12, { tilt: 0.06 });
    // 东面（慈光遠照 / 天華雲錦 / 萬象逢春 / 玩海）
    const E2 = 2 * Math.PI / 4;
    kit.set(layerAtY(22.02), 'plaque', 'plaque'); addPlaque(2, 'ciguang', 2.45, 0.92, E2, a2 + 0.54, 22.02, { tilt: 0.06 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(2, 'tianhua', 2.45, 0.92, E2, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque'); addPlaque(2, 'wanxiang', 2.45, 0.92, E2, a4 + 0.54, 39.62, { tilt: 0.06 });
    kit.set(layerAtY(47.12), 'plaque', 'plaque'); addPlaque(2, 'wanhai', 1.62, 0.88, E2, a5 + 0.54, 47.12, { tilt: 0.06 });
    // 北面（中立不倚 / 靈山未散 / 拱辰）
    const N4 = Math.PI;
    kit.set(layerAtY(22.02), 'plaque', 'plaque'); addPlaque(4, 'zhongli', 2.45, 0.92, N4, a2 + 0.54, 22.02, { tilt: 0.06 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(4, 'lingshan', 2.45, 0.92, N4, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(47.12), 'plaque', 'plaque'); addPlaque(4, 'gongchen', 1.62, 0.88, N4, a5 + 0.54, 47.12, { tilt: 0.06 });
    // 东南面（峻極于天 / 壯觀）
    const SE1 = Math.PI / 4;
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(1, 'junjit', 2.3, 0.9, SE1, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque'); addPlaque(1, 'zhuangguan', 1.62, 0.88, SE1, a4 + 0.54, 39.62, { tilt: 0.06 });
  }

  // =========================================================================
  // 5. 塔刹（砖砌仰莲刹座 + 铁铸覆钵 + 五重相轮 + 圆光仰月宝盖宝珠 + 八条铁链）
  //    文献与实物：刹顶由铁铸圆光、仰月、宝盖和宝珠等组成，中心由铁铸刹杆串联；
  //    铁制仰月之下有 8 条铁链，向下分别固定在塔顶八角攒尖八条垂脊（戗脊）末端。
  // =========================================================================
  {
    const y0 = FINIAL.baseY; // 55.54
    // ---- 砖砌刹座（须弥座三级）----
    {
      const g = kit.set('finial', 'base', 'brick');
      const tier1 = new THREE.Mesh(makePrism({ a: 2.15, y0: y0 - 0.55, y1: y0 + 0.25, uvS: 0.3, uvT: 0.6 }), M.stoneCap);
      tier1.castShadow = true; g.add(tier1);
      const tier2 = new THREE.Mesh(makePrism({ a: 1.78, y0: y0 + 0.25, y1: y0 + 0.75, uvS: 0.35, uvT: 0.7 }), M.redWall);
      tier2.castShadow = true; g.add(tier2);
      const tier3 = new THREE.Mesh(makePrism({ a: 1.98, y0: y0 + 0.75, y1: y0 + 1.05, uvS: 0.3, uvT: 0.6 }), M.stoneCap);
      tier3.castShadow = true; g.add(tier3);
    }
    // ---- 仰莲：两重莲瓣（每重 16 瓣）----
    {
      const g = kit.set('finial', 'base', 'lotus');
      const petalGeo = new THREE.SphereGeometry(1, 10, 8);
      petalGeo.scale(0.42, 0.95, 0.18);
      for (let ringP = 0; ringP < 2; ringP++) {
        const nP = 16, rr = ringP === 0 ? 1.78 : 1.55, yy = y0 + 1.25 + ringP * 0.62, tilt = ringP === 0 ? 0.62 : 0.42, sc = ringP === 0 ? 1.15 : 0.96;
        const im = new THREE.InstancedMesh(petalGeo, M.lotus, nP);
        for (let k = 0; k < nP; k++) {
          const ang = (k + (ringP ? 0.5 : 0)) / nP * Math.PI * 2;
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, ang, 0, 'YXZ'));
          _m1.compose(_v1.set(Math.sin(ang) * rr, yy, Math.cos(ang) * rr), q, _s1.set(sc, sc, sc));
          im.setMatrixAt(k, _m1);
        }
        im.castShadow = true; g.add(im);
      }
    }
    // ---- 刹杆（铁铸，贯穿全部构件）----
    {
      const g = kit.set('finial', 'pole', 'pole');
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 10.2, 10), M.iron);
      pole.position.y = y0 + 1.05 + 5.1; pole.castShadow = true; g.add(pole);
      for (let k = 0; k < 5; k++) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.2 - k * 0.012, 0.035, 6, 16), M.ironLight);
        band.rotation.x = Math.PI / 2; band.position.y = y0 + 1.7 + k * 2.05; g.add(band);
      }
    }
    // ---- 覆钵（倒扣的铁钵，钟形）----
    {
      const g = kit.set('finial', 'bowl', 'bowl');
      const prof = [
        [0.92, 0.0], [1.12, 0.1], [1.36, 0.34], [1.5, 0.7], [1.52, 1.05], [1.42, 1.35], [1.26, 1.56], [1.15, 1.68],
      ].map(([r, y]) => new THREE.Vector2(r, y));
      const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof, 28), M.iron);
      bowl.position.y = y0 + 1.25; bowl.castShadow = true; g.add(bowl);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 8, 28), M.ironLight);
      rim.rotation.x = Math.PI / 2; rim.position.y = y0 + 1.25 + 1.68; g.add(rim);
      for (const [rr, yy] of [[1.52, 0.9], [1.47, 0.45]]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.055, 6, 30), M.ironLight);
        band.rotation.x = Math.PI / 2; band.position.y = y0 + 1.25 + yy; g.add(band);
      }
    }
    // ---- 五重相轮（由下而上收小）----
    const ringRadii = [1.28, 1.16, 1.02, 0.86, 0.7];
    const ringY = [3.32, 4.0, 4.64, 5.24, 5.8];
    for (let k = 0; k < 5; k++) {
      const g = kit.set('finial', 'rings', 'r' + k);
      const rr = ringRadii[k];
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr * 0.94, 0.22, 28), M.iron);
      disc.position.y = y0 + ringY[k]; disc.castShadow = true; g.add(disc);
      const rimT = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.085, 8, 30), M.ironLight);
      rimT.rotation.x = Math.PI / 2; rimT.position.y = y0 + ringY[k] + 0.05; g.add(rimT);
      const rimB = new THREE.Mesh(new THREE.TorusGeometry(rr * 0.94, 0.05, 6, 26), M.iron);
      rimB.rotation.x = Math.PI / 2; rimB.position.y = y0 + ringY[k] - 0.1; g.add(rimB);
    }
    // ---- 圆光（竖立辐条铁轮，面南）----
    {
      const g = kit.set('finial', 'head', 'halo');
      const yH = y0 + 6.72;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.075, 8, 32), M.iron);
      halo.position.set(0, yH, 0); halo.castShadow = true; g.add(halo);
      const haloInner = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.045, 6, 26), M.ironLight);
      haloInner.position.set(0, yH, 0); g.add(haloInner);
      for (let k = 0; k < 8; k++) {
        const ang = k * Math.PI / 4;
        const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.9, 5), M.ironLight);
        spoke.position.set(Math.sin(ang) * 0.42, yH + Math.cos(ang) * 0.42, 0);
        spoke.rotation.z = -ang; g.add(spoke);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 12), M.ironLight);
      hub.rotation.x = Math.PI / 2; hub.position.set(0, yH, 0); g.add(hub);
    }
    // ---- 仰月（新月形，位于圆光之上，开口朝上）----
    {
      const g = kit.set('finial', 'head', 'moon');
      const arc = Math.PI * 1.4;
      const moon = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.075, 8, 24, arc), M.ironLight);
      moon.position.set(0, y0 + 7.72, 0);
      moon.rotation.z = Math.PI / 2 - (arc / 2 + Math.PI);
      moon.castShadow = true; g.add(moon);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), M.iron);
      bead.position.set(0, y0 + 7.42, 0); g.add(bead);
    }
    // ---- 宝盖 ----
    {
      const g = kit.set('finial', 'head', 'canopy');
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.74, 0.4, 18, 1, true), M.iron);
      canopy.position.y = y0 + 8.42; canopy.castShadow = true; g.add(canopy);
      const canopy2 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 18), M.ironLight);
      canopy2.position.y = y0 + 8.6; g.add(canopy2);
    }
    // ---- 宝珠 ----
    {
      const g = kit.set('finial', 'head', 'pearl');
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14), M.ironLight);
      pearl.position.y = y0 + 9.24; pearl.castShadow = true; g.add(pearl);
      const pearl2 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), M.iron);
      pearl2.position.y = y0 + 10.0; pearl2.castShadow = true; g.add(pearl2);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.06, 6, 20), M.ironLight);
      collar.rotation.x = Math.PI / 2; collar.position.y = y0 + 9.68; g.add(collar);
    }
    // ---- 刹尖 ----
    {
      const g = kit.set('finial', 'head', 'spire');
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.2, 1.7, 10), M.iron);
      spire.position.y = y0 + 10.96; spire.castShadow = true; g.add(spire);
      for (let k = 0; k < 3; k++) {
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11 - k * 0.02, 10, 8), M.ironLight);
        bead.position.y = y0 + 10.45 + k * 0.34; g.add(bead);
      }
      const topBall = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), M.ironLight);
      topBall.position.y = y0 + 11.7; g.add(topBall);
    }
    // ---- 八条铁链：上端系于仰月之下（半径 0.36、y0+7.36），下端固定于攒尖顶
    //      八条垂脊（戗脊）末端翘角处；曲线按悬链线近似，中点自然下垂 0.62 m ----
    {
      const cfg = EAVE_RINGS.f5;
      const tEnd = 0.035;
      const aEnd = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, tEnd);
      const rEnd = aEnd * SEC22 + 0.08;
      const yEnd = cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(tEnd, cfg.curvePow) + cfg.lift * Math.pow(1 - tEnd, 1.7) + 0.2;
      const linkTopGeo = new THREE.TorusGeometry(0.085, 0.026, 6, 12);
      const linkEndGeo = new THREE.TorusGeometry(0.1, 0.03, 6, 12);
      for (let k = 0; k < 8; k++) {
        const ang = (k + 0.5) * Math.PI / 4;
        const g = kit.set('finial', 'chain', 'chain', 'c' + k);
        const pTop = new THREE.Vector3(Math.sin(ang) * 0.36, y0 + 7.36, Math.cos(ang) * 0.36);
        const pEnd = new THREE.Vector3(Math.sin(ang) * rEnd, yEnd, Math.cos(ang) * rEnd);
        const sag = 0.62;
        const pA = pTop.clone().lerp(pEnd, 0.25); pA.y -= sag * 0.75;
        const pB = pTop.clone().lerp(pEnd, 0.5); pB.y -= sag;
        const pC = pTop.clone().lerp(pEnd, 0.75); pC.y -= sag * 0.75;
        const curve = new THREE.CatmullRomCurve3([pTop, pA, pB, pC, pEnd], false, 'catmullrom', 0.2);
        const geo = new THREE.TubeGeometry(curve, 28, 0.032, 5, false);
        const chain = new THREE.Mesh(geo, M.iron);
        chain.castShadow = true; g.add(chain);
        // 上端吊环（挂在仰月之下）与下端锚环（套在垂脊末端）
        const ringTop = new THREE.Mesh(linkTopGeo, M.ironLight);
        ringTop.position.copy(pTop); ringTop.rotation.y = ang; g.add(ringTop);
        const ringEnd = new THREE.Mesh(linkEndGeo, M.ironLight);
        ringEnd.position.copy(pEnd); ringEnd.rotation.y = ang + Math.PI / 2; g.add(ringEnd);
      }
    }
  }

  // =========================================================================
  // 6. 收尾：把所有实例合成为 InstancedMesh（按原子分组，支持爆炸）
  // =========================================================================
  finalize();
  onProgress && onProgress(0.86);

  function instByAtom(list, geo, mat, { cast = true, receive = true, colorOf = null, filter = null } = {}) {
    const byAtom = new Map();
    for (const it of list) {
      if (filter && !filter(it)) continue;
      if (!byAtom.has(it.a.key)) byAtom.set(it.a.key, []);
      byAtom.get(it.a.key).push(it);
    }
    for (const [k, arr] of byAtom) {
      const a = kit.atoms.get(k);
      if (!a || a.kind !== 'group') continue;
      const im = new THREE.InstancedMesh(geo, mat, arr.length);
      const mats = [], secs = [];
      arr.forEach((it, i) => {
        im.setMatrixAt(i, it.m);
        mats.push(it.m);
        secs.push(sectorOf(it.m.elements[12], it.m.elements[14]));
        if (colorOf) { const c = colorOf(it); im.setColorAt(i, _c1.setRGB(c[0], c[1], c[2])); }
      });
      im.castShadow = cast; im.receiveShadow = receive;
      kit.registerInst(im, mats, secs);
      a.group.add(im);
    }
  }

  function finalize() {
    // 柱
    {
      const geo = new THREE.CylinderGeometry(1, 0.97, 1, 14, 1);
      const byAtom = new Map();
      for (const c of columnList) {
        if (!byAtom.has(c.a.key)) byAtom.set(c.a.key, []);
        byAtom.get(c.a.key).push(c);
      }
      for (const [k, list] of byAtom) {
        const a = kit.atoms.get(k);
        const im = new THREE.InstancedMesh(geo, M.column, list.length);
        const mats = [], secs = [];
        list.forEach((c, i) => {
          _m1.compose(_v1.set(c.x, c.y0 + c.h / 2, c.z), _q1.identity(), _s1.set(c.r, c.h, c.r));
          im.setMatrixAt(i, _m1);
          mats.push(_m1.clone());
          secs.push(sectorOf(c.x, c.z));
          const v = 0.82 + rnd() * 0.3;
          im.setColorAt(i, _c1.setRGB(v, v * 0.96, v * 0.92));
        });
        im.castShadow = true; im.receiveShadow = true;
        kit.registerInst(im, mats, secs);
        a.group.add(im);
      }
    }
    // 斗拱
    {
      const mats = { warm: M.bracketWarm, aged: M.bracketAged, pale: M.bracketPale };
      let total = 0;
      for (const b of bracketBuckets.values()) {
        const geo = b.type === 'gong' ? gongGeo : douGeo;
        const im = new THREE.InstancedMesh(geo, mats[b.matKey], b.mats.length);
        const secs = [];
        b.mats.forEach((m, i) => {
          im.setMatrixAt(i, m);
          const v = b.tints[i];
          im.setColorAt(i, _c1.setRGB(v, v, v));
          secs.push(sectorOf(m.elements[12], m.elements[14]));
        });
        im.castShadow = true; im.receiveShadow = true;
        kit.registerInst(im, b.mats, secs);
        b.atom.group.add(im);
        total += b.mats.length;
      }
      root.userData.bracketInstances = total;
    }
    // 椽
    {
      const geo = new THREE.CylinderGeometry(1, 1, 1, 6, 1); geo.rotateX(Math.PI / 2);
      instByAtom(rafterList, geo, M.rafterWood, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.96, r.tint * 0.92] });
    }
    // 飞椽（方形短椽，压在檐椽之上）
    instByAtom(feiList, unitBox(), M.rafterWood, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.96, r.tint * 0.92] });
    // 瓦当（圆盘浮雕）
    instByAtom(tileEndList, unitPlaneGeo, M.tileCap, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.99, r.tint * 0.96] });
    // 滴水（如意形垂片）
    instByAtom(tileDripList, unitPlaneGeo, M.tileDrip, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.99, r.tint * 0.96] });
    // 勾栏角饰宝珠
    instByAtom(balusterList, new THREE.SphereGeometry(0.5, 10, 8), M.railing, { cast: true, receive: true, filter: (b) => !!b.finial });
    // 风铃（96 个：静止挂杆 + 四棱方钟 + 铃舌 + 菱形惊鸟牌，每帧摆动）
    {
      const bell = createBellParts();
      const byAtom = new Map();
      for (const b of bellList) {
        if (!byAtom.has(b.a.key)) byAtom.set(b.a.key, []);
        byAtom.get(b.a.key).push(b);
      }
      const qYaw = new THREE.Quaternion();
      for (const [k, list] of byAtom) {
        const a = kit.atoms.get(k);
        const n = list.length;
        const rods = new THREE.InstancedMesh(bell.rod, M.iron, n);
        const bodies = new THREE.InstancedMesh(bell.body, M.bellBronze, n);
        const claps = new THREE.InstancedMesh(bell.clapper, M.bellBronzeDark, n);
        const plates = new THREE.InstancedMesh(bell.plate, M.bellBronzeDark, n);
        const rodMats = [], secs = [];
        list.forEach((b, i) => {
          b.scale = b.b === 0 ? 1.04 : 0.86;
          b.yaw = b.ang - Math.PI / 4; // 钟身棱角朝外（对角方向），与实拍檐角特写一致
          qYaw.setFromAxisAngle(_v1.set(0, 1, 0), b.yaw);
          _m1.compose(_v2.copy(b.pos), qYaw, _s1.set(b.scale, b.scale, b.scale));
          rods.setMatrixAt(i, _m1);
          rodMats.push(_m1.clone());
          secs.push(sectorOf(b.pos.x, b.pos.z));
        });
        rods.castShadow = false;
        kit.registerInst(rods, rodMats, secs);
        bodies.castShadow = false; bodies.receiveShadow = true;
        a.group.add(rods, bodies, claps, plates);
        bellSets.push({ list, bodies, claps, plates, secs });
      }
      updateBells(0);
    }
    // 套兽（龙首脊兽）：按檐圈尺度实例化，每檐角一尊
    if (beastList.length) {
      instByAtom(beastList, createBeastGeometry(), M.beast, { cast: true, receive: true });
    }
  }

  function updateBells(t) {
    if (!bellSets.length) return;
    for (const set of bellSets) {
      const { list, bodies, claps, plates, secs } = set;
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (kit.isHiddenSec(secs[i])) {
          bodies.setMatrixAt(i, _zeroM);
          claps.setMatrixAt(i, _zeroM);
          plates.setMatrixAt(i, _zeroM);
          continue;
        }
        const s = b.scale;
        const sw = Math.sin(t * 1.15 + b.phase) * 0.10 + Math.sin(t * 2.3 + b.phase * 1.7) * 0.042;
        // 摆动枢轴：挂杆下环（局部 y=-0.15·s）
        _v4.set(b.pos.x, b.pos.y - 0.15 * s, b.pos.z);
        _qY.setFromAxisAngle(_v3.set(0, 1, 0), b.yaw);
        // 钟体
        _qS.setFromEuler(_e1.set(sw * 0.72, 0, sw, 'XYZ'));
        _q2.copy(_qS).multiply(_qY);
        _m1.compose(_v4, _q2, _s1.set(s, s, s));
        bodies.setMatrixAt(i, _m1);
        // 铃舌（滞后摆幅）
        const swc = sw * 1.22 + Math.sin(t * 2.9 + b.phase * 1.3) * 0.05;
        _qS.setFromEuler(_e1.set(swc * 0.72, 0, swc, 'XYZ'));
        _q2.copy(_qS).multiply(_qY);
        _m1.compose(_v4, _q2, _s1.set(s, s, s));
        claps.setMatrixAt(i, _m1);
        // 惊鸟牌（更长滞后 + 微扭）
        const swp = sw * 1.55 + Math.sin(t * 1.8 + b.phase * 0.6) * 0.07;
        _qS.setFromEuler(_e1.set(swp * 0.72, Math.sin(t * 2.1 + b.phase) * 0.22, swp, 'XYZ'));
        _q2.copy(_qS).multiply(_qY);
        _m1.compose(_v4, _q2, _s1.set(s, s, s));
        plates.setMatrixAt(i, _m1);
      }
      bodies.instanceMatrix.needsUpdate = true;
      claps.instanceMatrix.needsUpdate = true;
      plates.instanceMatrix.needsUpdate = true;
    }
  }

  kit.finalize();

  // =========================================================================
  // 7. 剖视模式、爆炸分解控制器与每帧更新
  // =========================================================================
  let cutaway = false;
  function setCutaway(on) {
    cutaway = !!on;
    kit.applyCut(cutaway);
  }

  // ---- 爆炸分解：stage 0 组合 / 1 按层 / 2 按构件 / 3 至基础件；p 为 0–1 进度 ----
  const EXP = { stage: 0, p: 0, tP: 0, w: [0, 0, 0], tW: [0, 0, 0], dirty: true };

  function applyExplode() {
    const gap = 7.0 + EXP.w[1] * 1.0;
    const pl = EXP.p;
    const w0 = EXP.w[0], w1 = EXP.w[1], w2 = EXP.w[2];
    for (const a of kit.atoms.values()) {
      let ox = 0, oy = 0, oz = 0;
      if (pl > 0.0001) {
        const li = LAYERS.indexOf(a.layer);
        let y = li * gap * w0;
        if (w1 > 0.0001) { const po = partOffset(a.layer, a.part); ox += po[0] * w1; y += po[1] * w1; oz += po[2] * w1; }
        if (w2 > 0.0001) { const uo = unitOffset(a); ox += uo[0] * w2; y += uo[1] * w2; oz += uo[2] * w2; }
        ox *= pl; oy = y * pl; oz *= pl;
      }
      if (a.kind === 'object') a.obj.position.set(a.base.x + ox, a.base.y + oy, a.base.z + oz);
      else a.group.position.set(ox, oy, oz);
    }
  }

  function configureExplode(stage, p, immediate = false) {
    stage = Math.max(0, Math.min(3, stage | 0));
    p = Math.max(0, Math.min(1, p));
    EXP.stage = stage;
    EXP.tW[0] = stage >= 1 ? 1 : 0;
    EXP.tW[1] = stage >= 2 ? 1 : 0;
    EXP.tW[2] = stage >= 3 ? 1 : 0;
    EXP.tP = p;
    EXP.dirty = true;
    if (immediate) {
      EXP.w = EXP.tW.slice();
      EXP.p = EXP.tP;
      EXP.dirty = false;
      applyExplode();
    }
  }

  function updateExplode(dt) {
    const k = 1 - Math.exp(-dt * 3.4);
    let moving = false;
    for (let i = 0; i < 3; i++) {
      const d = EXP.tW[i] - EXP.w[i];
      if (Math.abs(d) > 0.0004) { EXP.w[i] += d * k; moving = true; } else EXP.w[i] = EXP.tW[i];
    }
    const dp = EXP.tP - EXP.p;
    if (Math.abs(dp) > 0.0004) { EXP.p += dp * k; moving = true; } else EXP.p = EXP.tP;
    if (moving || EXP.dirty) {
      EXP.dirty = false;
      applyExplode();
    }
  }

  const explode = {
    configure: configureExplode,
    get state() { return { stage: EXP.stage, p: EXP.p, targetP: EXP.tP, w: EXP.w.slice() }; },
    get active() { return EXP.p > 0.002 || EXP.tP > 0; },
    layerShift(layer) {
      const li = LAYERS.indexOf(layer);
      const gap = 7.0 + EXP.w[1] * 1.0;
      return li * gap * EXP.w[0] * EXP.p;
    },
    labels: EXPLODE_LABELS,
    atoms: kit.atoms,
  };

  function update(t, dt) {
    updateBells(t);
    interior.update(t, dt);
    updateExplode(dt);
  }

  return {
    root, interior, plaquePlacements, cutLabels: interior.cutLabels,
    setCutaway, update, explode,
    get cutaway() { return cutaway; },
    stats: { bracketInstances: root.userData.bracketInstances, columns: columnList.length, bells: bellList.length, tileEnds: tileEndList.length, tileDrips: tileDripList.length, rafters: rafterList.length, feiRafters: feiList.length, atoms: kit.atoms.size },
  };
}

// ---------------------------------------------------------------------------
// 斗拱构件几何：拱（卷杀端头）与斗（收分方斗）
// ---------------------------------------------------------------------------
function makeGongGeometry() {
  const s = new THREE.Shape();
  const w = 0.5, h = 0.5;
  s.moveTo(-w + 0.045, h);
  s.lineTo(w - 0.045, h);
  s.lineTo(w, h - 0.2);
  s.quadraticCurveTo(w + 0.01, -h + 0.3, w - 0.2, -h);
  s.lineTo(-w + 0.2, -h);
  s.quadraticCurveTo(-w - 0.01, -h + 0.3, -w, h - 0.2);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false, curveSegments: 3 });
  geo.translate(0, 0, -0.07);
  geo.rotateY(Math.PI / 2); // shape X -> -Z, extrude Z -> +X
  geo.computeVertexNormals();
  return geo;
}

function makeDouGeometry() {
  const geo = new THREE.CylinderGeometry(0.7, 0.47, 1, 4, 1);
  geo.rotateY(Math.PI / 4);
  return geo;
}

// 导出给主程序：供“飞览”预设使用的相机位置
export { VIEW_PRESETS };
