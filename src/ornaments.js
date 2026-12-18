// ---------------------------------------------------------------------------
// 檐口细部：垂脊（戗脊）扫掠截面、套兽（龙首脊兽）、风铃（四棱方钟 + 铃舌 + 惊鸟牌）
// 依据实拍影片：檐角套兽为灰白石质/陶质龙首（卷鼻、张口、双角后掠、鬃卷、颈鳞），
// 套在角梁端头；檐角风铃为四棱方钟，下口四角外撇成裙，钟面镂空花孔，
// 钟舌下以环系菱形惊鸟牌。
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();

// 给几何体写入统一顶点色（sRGB → linear 由 THREE.Color 自动处理）
function tint(geo, hex) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(hex);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

function place(geo, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], color = '#ffffff' }) {
  const g = tint(geo.clone(), color);
  _q.setFromEuler(_e.set(rot[0], rot[1], rot[2], 'XYZ'));
  _m.compose(_p.set(pos[0], pos[1], pos[2]), _q, _s.set(scale[0], scale[1], scale[2]));
  g.applyMatrix4(_m);
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

function finish(parts) {
  // 统一为非索引、仅保留 position / normal / color 三属性的几何，再合并
  const norm = parts.map((p) => {
    const g = p.index ? p.toNonIndexed() : p.clone();
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.color) {
      const n = g.attributes.position.count;
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    }
    g.morphAttributes = {};
    return g;
  });
  const merged = mergeGeometries(norm, false);
  norm.forEach((g) => g.dispose());
  parts.forEach((g) => g.dispose());
  merged.computeBoundingSphere();
  return merged;
}

// ---------------------------------------------------------------------------
// 套兽（龙首脊兽）：局部坐标 +Z 朝外（塔外方向），原点位于角梁端头（颈部套筒中点）。
// 尺寸：颈后缘 z≈-0.34，吻端 z≈+0.66，高约 0.55，宽约 0.36。可整体缩放使用。
// 顶点色：石质灰白主体 + 略亮鬃角 + 深色口腔/眼窝。
// ---------------------------------------------------------------------------
export function createBeastGeometry() {
  const B = '#9ea3a0', B2 = '#b7bab3', B3 = '#8b8f8b', D = '#2e2820', DD = '#1e1914';
  const parts = [];
  const add = (geo, o) => parts.push(place(geo, o));
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const sph = (r, ws = 10, hs = 8) => new THREE.SphereGeometry(r, ws, hs);
  const cone = (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg);

  // ---- 颈部套筒（套在角梁/脊端上的厚壁方筒）----
  add(box(0.33, 0.31, 0.34), { pos: [0, 0.01, -0.14], rot: [-0.05, 0, 0], color: B });
  // 套筒口沿
  add(box(0.37, 0.35, 0.045), { pos: [0, 0.005, -0.30], rot: [-0.05, 0, 0], color: B3 });
  // 颈部鳞片（两侧 + 顶面，菱形瓦鳞浮雕）
  for (const sx of [-1, 1]) {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const z = -0.265 + c * 0.088 + (r % 2) * 0.044;
        const y = -0.075 + r * 0.085;
        add(box(0.032, 0.082, 0.082), { pos: [sx * 0.168, y === 0 ? 0.0 : y, z], rot: [Math.PI / 4, 0, 0], color: (r + c) % 2 ? B2 : B3 });
      }
    }
  }
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const z = -0.255 + c * 0.086 + (r % 2) * 0.043;
      const x = -0.105 + r * 0.105;
      add(box(0.084, 0.03, 0.084), { pos: [x, 0.172, z], rot: [0, Math.PI / 4, 0], color: (r + c) % 2 ? B2 : B3 });
    }
  }

  // ---- 头颅与面颊 ----
  add(sph(0.175, 12, 10), { pos: [0, 0.06, 0.14], scale: [1.04, 0.94, 1.06], color: B });
  for (const sx of [-1, 1]) {
    add(sph(0.072, 9, 7), { pos: [sx * 0.105, -0.018, 0.185], scale: [0.78, 0.92, 1.08], color: B });
    // 面颊卷毛
    add(sph(0.048, 8, 6), { pos: [sx * 0.14, -0.05, 0.23], scale: [0.72, 1, 0.9], color: B2 });
  }

  // ---- 眉弓、眼 ----
  for (const sx of [-1, 1]) {
    add(sph(0.04, 8, 6), { pos: [sx * 0.092, 0.10, 0.27], scale: [1, 1, 0.82], color: DD });
    add(box(0.125, 0.052, 0.155), { pos: [sx * 0.086, 0.156, 0.25], rot: [-0.30, 0, sx * 0.42], color: B2 });
    add(box(0.05, 0.04, 0.09), { pos: [sx * 0.05, 0.135, 0.285], rot: [-0.3, 0, sx * 0.35], color: B });
  }

  // ---- 吻部：长吻上扬，鼻头卷起 ----
  add(box(0.205, 0.12, 0.30), { pos: [0, 0.035, 0.40], rot: [-0.07, 0, 0], color: B });
  add(box(0.115, 0.05, 0.25), { pos: [0, 0.108, 0.395], rot: [-0.11, 0, 0], color: B2 }); // 鼻梁棱
  add(sph(0.072, 10, 8), { pos: [0, 0.10, 0.565], scale: [1.3, 0.95, 0.9], color: B2 }); // 卷鼻
  add(sph(0.05, 9, 7), { pos: [0, 0.158, 0.552], scale: [1.5, 0.8, 0.8], color: B2 }); // 鼻头卷唇
  for (const sx of [-1, 1]) {
    add(sph(0.032, 7, 5), { pos: [sx * 0.052, 0.132, 0.582], color: B }); // 鼻翼
    // 上唇缘
    add(box(0.05, 0.062, 0.24), { pos: [sx * 0.083, -0.012, 0.435], rot: [-0.05, 0, 0], color: B });
    // 上獠牙（向下）
    add(cone(0.026, 0.095, 5), { pos: [sx * 0.072, -0.052, 0.515], rot: [Math.PI, 0, 0], color: B2 });
  }

  // ---- 口腔（深色）与下颌 ----
  add(box(0.165, 0.10, 0.25), { pos: [0, -0.05, 0.385], color: D });
  add(box(0.175, 0.07, 0.27), { pos: [0, -0.118, 0.35], rot: [0.17, 0, 0], color: B });
  add(box(0.125, 0.05, 0.10), { pos: [0, -0.148, 0.485], rot: [0.34, 0, 0], color: B }); // 下颌前段
  for (const sx of [-1, 1]) {
    add(cone(0.022, 0.075, 5), { pos: [sx * 0.05, -0.088, 0.492], rot: [0.12, 0, 0], color: B2 }); // 下獠牙
  }
  // 下颌卷须 / 颏下鬃
  add(cone(0.05, 0.17, 6), { pos: [0, -0.225, 0.285], rot: [Math.PI - 0.35, 0, 0], color: B2 });
  for (const sx of [-1, 1]) add(cone(0.038, 0.12, 6), { pos: [sx * 0.075, -0.2, 0.30], rot: [Math.PI - 0.45, 0, sx * 0.35], color: B3 });

  // ---- 双角：向后上方弯掠 ----
  for (const sx of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx * 0.058, 0.195, 0.075),
      new THREE.Vector3(sx * 0.082, 0.272, 0.02),
      new THREE.Vector3(sx * 0.098, 0.312, -0.07),
      new THREE.Vector3(sx * 0.09, 0.295, -0.16),
      new THREE.Vector3(sx * 0.078, 0.248, -0.235),
    ]);
    const horn = new THREE.TubeGeometry(curve, 9, 0.025, 6, false);
    add(horn, { color: B2 });
    add(cone(0.026, 0.085, 6), { pos: [sx * 0.076, 0.242, -0.262], rot: [-1.95, 0, sx * 0.16], color: B2 });
    // 角根座（扁圆隆起）
    add(sph(0.042, 7, 5), { pos: [sx * 0.062, 0.2, 0.07], scale: [1, 0.7, 1], color: B3 });
    // 耳（小叶片，后掠）
    add(cone(0.044, 0.115, 5), { pos: [sx * 0.138, 0.135, 0.035], rot: [-1.05, 0, sx * 0.95], scale: [1, 1, 0.55], color: B });
  }

  // ---- 鬃毛：头顶至后颈的火焰状卷鬃（多排后掠）----
  const maneTop = [[0, 0.215, 0.03, 0.135], [0, 0.232, -0.055, 0.15], [0, 0.235, -0.145, 0.15], [0, 0.225, -0.23, 0.14]];
  for (const [x, y, z, h] of maneTop) add(cone(0.05, h, 6), { pos: [x, y, z], rot: [-0.72, 0, 0], color: B2 });
  for (const sx of [-1, 1]) {
    const rows = [
      [0.095, 0.165, 0.02, 0.12], [0.10, 0.175, -0.06, 0.135], [0.10, 0.175, -0.145, 0.135], [0.095, 0.165, -0.225, 0.12],
      [0.155, 0.075, 0.0, 0.115], [0.165, 0.08, -0.08, 0.125], [0.165, 0.075, -0.16, 0.12], [0.155, 0.07, -0.235, 0.11],
      [0.15, -0.02, 0.045, 0.10], [0.165, -0.02, -0.045, 0.11], [0.165, -0.025, -0.135, 0.11],
    ];
    for (const [x, y, z, h] of rows) {
      add(cone(0.04, h, 6), { pos: [sx * x, y, z], rot: [-0.86, 0, sx * 0.6], color: B2 });
    }
    // 颈侧垂鬃
    for (let k = 0; k < 3; k++) add(cone(0.04, 0.12, 6), { pos: [sx * 0.175, -0.14 - k * 0.005, -0.16 + k * 0.085], rot: [Math.PI * 0.82, 0, sx * 0.55], color: B3 });
  }

  return finish(parts);
}

// ---------------------------------------------------------------------------
// 风铃（四棱方钟）：返回 { rod, body, clapper, plate } 四套几何
// 局部原点位于檐下挂点（rod 顶端）。rod 为静止挂杆 + 吊环；body/clapper/plate
// 以 y=-0.15 处的挂环为摆动枢轴（几何原点即枢轴）。
// ---------------------------------------------------------------------------
function makeBellBodyGeometry() {
  // 四棱钟身：方形截面，上收下放；下口四角下垂成裙（角尖、面中拱起）
  const NF = 4, NP = 12, NT = 14;
  const pos = [], uv = [], idx = [];
  const H_TOTAL = 0.235;
  for (let f = 0; f < NF; f++) {
    const a = f * Math.PI / 2;
    const sa = Math.sin(a), ca = Math.cos(a);
    const base = pos.length / 3;
    for (let it = 0; it <= NT; it++) {
      const t = it / NT; // 0 顶 → 1 下口
      for (let ip = 0; ip <= NP; ip++) {
        const p = -1 + 2 * ip / NP;
        // 半宽：肩部（t<0.2）由 0.05 外放到 0.074，钟身继续放到 0.105，下口角部再外撇
        let hw, yc;
        if (t < 0.2) {
          const u = t / 0.2, e = u * u * (3 - 2 * u);
          hw = 0.05 + 0.024 * e; yc = -0.004 - 0.046 * e;
        } else {
          const u = (t - 0.2) / 0.8;
          hw = 0.074 + 0.031 * u + 0.006 * u * u * u;
          yc = -0.05 - 0.185 * u;
        }
        const corner = Math.pow(Math.abs(p), 2.3);
        hw += 0.024 * corner * t * t;
        const y = yc - 0.066 * corner * Math.pow(t, 2.1);
        // 局部面坐标：切向 p*hw，法向 hw
        const lx = p * hw, lz = hw;
        const x = sa * lz + ca * lx;
        const z = ca * lz - sa * lx;
        pos.push(x, y, z);
        uv.push((p + 1) / 2, 1 - t);
      }
    }
    for (let it = 0; it < NT; it++) {
      for (let ip = 0; ip < NP; ip++) {
        const A = base + it * (NP + 1) + ip, B = A + 1, C = A + NP + 1, D = C + 1;
        idx.push(A, C, B, B, C, D);
      }
    }
  }
  // 钟顶封口（小方盖 + 顶部穿环）
  {
    for (let f = 0; f < 4; f++) {
      const a0 = f * Math.PI / 2, a1 = (f + 1) * Math.PI / 2;
      const right = pos.length / 3;
      pos.push(0, 0.012, 0);
      pos.push(Math.sin(a0) * 0.05, -0.004, Math.cos(a0) * 0.05);
      pos.push(Math.sin(a1) * 0.05, -0.004, Math.cos(a1) * 0.05);
      uv.push(0.5, 0, 0, 0.2, 1, 0.2);
      idx.push(right, right + 2, right + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const g = finish([geo]);
  // 顶部吊环（竖向圆环，穿在挂杆下环上）
  const ring = new THREE.TorusGeometry(0.026, 0.0072, 6, 12);
  const rg = tint(ring, '#4d4637');
  rg.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.018, 0));
  return finish([g, rg]);
}

export function createBellParts() {
  // ---------- 静止挂杆（原点在檐下挂点）----------
  const rodParts = [];
  {
    const iron = '#2f2b25';
    const topRing = new THREE.TorusGeometry(0.03, 0.009, 6, 12);
    rodParts.push(place(topRing, { pos: [0, -0.018, 0], color: iron })); // 穿在角梁吊钩上
    const bar = new THREE.CylinderGeometry(0.0105, 0.012, 0.094, 6);
    rodParts.push(place(bar, { pos: [0, -0.078, 0], color: iron }));
    const lowRing = new THREE.TorusGeometry(0.023, 0.0072, 6, 12);
    rodParts.push(place(lowRing, { pos: [0, -0.138, 0], color: iron })); // 与钟顶吊环相扣
  }
  const rod = finish(rodParts);

  // ---------- 钟身（摆动枢轴 y=0 即顶部吊环中心）----------
  const body = makeBellBodyGeometry();

  // ---------- 铃舌（细杆 + 舌珠 + 底部小环）----------
  const clapParts = [];
  {
    const dark = '#4b4335';
    const stem = new THREE.CylinderGeometry(0.0065, 0.0075, 0.20, 5);
    clapParts.push(place(stem, { pos: [0, -0.115, 0], color: dark }));
    const ball = new THREE.SphereGeometry(0.042, 8, 6);
    clapParts.push(place(ball, { pos: [0, -0.235, 0], color: dark }));
    // 底部系牌小环
    const loop = new THREE.TorusGeometry(0.018, 0.0052, 5, 10);
    clapParts.push(place(loop, { pos: [0, -0.292, 0], color: dark }));
  }
  const clapper = finish(clapParts);

  // ---------- 惊鸟牌（菱形薄片，微弯）----------
  const plateParts = [];
  {
    const dark = '#463f32';
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.034, -0.045, 0.052, -0.118);
    shape.quadraticCurveTo(0.042, -0.17, 0, -0.235);
    shape.quadraticCurveTo(-0.042, -0.17, -0.052, -0.118);
    shape.quadraticCurveTo(-0.034, -0.045, 0, 0);
    const pg = new THREE.ShapeGeometry(shape, 6);
    const pa = pg.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i); pa.setZ(i, -x * x * 2.2); }
    pg.computeVertexNormals();
    plateParts.push(place(pg, { pos: [0, -0.325, 0], color: dark }));
    // 牌顶小环
    const link = new THREE.TorusGeometry(0.016, 0.005, 5, 10);
    plateParts.push(place(link, { pos: [0, -0.312, 0], color: dark }));
  }
  const plate = finish(plateParts);

  return { rod, body, clapper, plate };
}

// ---------------------------------------------------------------------------
// 垂脊（戗脊）截面扫掠
//   pts:   [{ p: Vector3, s: 截面缩放 }] 中心线（由檐角端 → 脊顶）
//   lat:   Vector3 横向单位向量（水平、垂直于脊走向）
//   profile: [[lateral, height], ...] 闭合截面（逆时针，单位：与 s 相乘）
// 生成非索引三角面（每面独立法线 → 叠砌的棱面质感），单一几何体。
// ---------------------------------------------------------------------------
export function sweepRidge(pts, lat, profile) {
  const n = pts.length, m = profile.length;
  const pos = [], idx = [];
  const P = [], L = new THREE.Vector3(), Ng = new THREE.Vector3(), T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const cur = pts[i].p;
    if (i === 0) T.copy(pts[1].p).sub(cur);
    else if (i === n - 1) T.copy(cur).sub(pts[i - 1].p);
    else T.copy(pts[i + 1].p).sub(pts[i - 1].p);
    T.normalize();
    L.copy(lat).addScaledVector(T, -lat.dot(T)).normalize();
    Ng.crossVectors(L, T).normalize();
    const s = pts[i].s;
    const ring = [];
    for (let j = 0; j < m; j++) {
      const q = cur.clone().addScaledVector(L, profile[j][0] * s).addScaledVector(Ng, profile[j][1] * s);
      ring.push(q);
    }
    P.push(ring);
  }
  const push = (q) => { pos.push(q.x, q.y, q.z); return pos.length / 3 - 1; };
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < m; j++) {
      const j2 = (j + 1) % m;
      const a = P[i][j], b = P[i][j2], c = P[i + 1][j], d = P[i + 1][j2];
      const ia = push(a), ib = push(b), ic = push(c), id = push(d);
      idx.push(ia, ib, ic, ib, id, ic);
    }
  }
  // 两端封口（扇形）
  for (const [ri, flip] of [[0, true], [n - 1, false]]) {
    const ring = P[ri];
    const c = new THREE.Vector3();
    ring.forEach((q) => c.add(q)); c.multiplyScalar(1 / m);
    const ic = push(c);
    for (let j = 0; j < m; j++) {
      const ia = push(ring[j]), ib = push(ring[(j + 1) % m]);
      if (flip) idx.push(ic, ib, ia); else idx.push(ic, ia, ib);
    }
  }
  void A; void B;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const g = geo.toNonIndexed();
  g.computeVertexNormals();
  geo.dispose();
  return g;
}
