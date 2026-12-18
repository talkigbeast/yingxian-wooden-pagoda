import * as THREE from 'three';

// ---------------------------------------------------------------------------
// 应县木塔一层 · 释迦牟尼坐像（据一层实拍与文献重塑）
//   · 贴金彩绘泥塑：圆阔金面、深蓝螺发与肉髻红宝珠、石绿新月眉 / 白毫 / 卷曲胡须、
//     双目微启、长耳垂环；胸腹旧金斑驳（大块剥落灰斑）、朱红通肩袈裟石绿团花宽边、
//     石绿裙腰带与团花裙；结跏趺坐于仰莲座上。
//   · 印相：右手施无畏印（举掌向外、五指朝上），左手手心向上置左膝作与愿印。
// 局部坐标：原点 = 莲台顶面中心，+Z 朝南（佛像正面），单位为米（调用方整体缩放）。
// ---------------------------------------------------------------------------
let _sphereHi = null, _sphereMid = null, _sphereLo = null, _curlGeo = null;
function sphereGeo(kind = 'mid') {
  if (kind === 'hi') return _sphereHi || (_sphereHi = new THREE.SphereGeometry(1, 36, 28));
  if (kind === 'lo') return _sphereLo || (_sphereLo = new THREE.SphereGeometry(1, 10, 8));
  return _sphereMid || (_sphereMid = new THREE.SphereGeometry(1, 22, 16));
}

export function buildBuddha(M) {
  const g = new THREE.Group();
  g.name = 'buddhaSakyamuni';
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const UP = new THREE.Vector3(0, 1, 0);
  const _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3();

  function add(parent, geo, mat, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, cast = true, order = 'YXZ' } = {}) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz, order); m.scale.set(sx, sy, sz);
    m.castShadow = cast; m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  const sph = (mat, x, y, z, sx, sy, sz, o = {}) => add(g, sphereGeo(o.hi ? 'hi' : o.lo ? 'lo' : 'mid'), mat, x, y, z, { ...o, sx, sy, sz });
  function capsule(mat, p0, p1, r, radial = 12) {
    const dir = p1.clone().sub(p0), len = dir.length();
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 5, radial), mat);
    m.position.copy(p0).add(p1).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(UP, dir.normalize());
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
    return m;
  }
  function tube(mat, pts, r, seg = 24, radial = 6, parent = g, cast = true, tension = 0.5, closed = false) {
    const vs = pts.map((p) => (Array.isArray(p) ? V(p[0], p[1], p[2]) : p));
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(vs, closed, 'catmullrom', tension), seg, r, radial, closed);
    return add(parent, geo, mat, 0, 0, 0, { cast });
  }
  function lathe(mat, profile, seg = 48, { x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rotY = 0, uRepeat = 1, phiStart = 0, phiLength = Math.PI * 2 } = {}) {
    const geo = new THREE.LatheGeometry(profile.map(([r, yy]) => new THREE.Vector2(r, yy)), seg, phiStart, phiLength);
    if (rotY) geo.rotateY(rotY);
    if (uRepeat !== 1) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * uRepeat);
    }
    return add(g, geo, mat, x, y, z, { sx, sy, sz });
  }

  // =========================================================================
  // 1. 躯干（旧金斑驳胸腹）与体表函数
  // =========================================================================
  const SX = 0.7, SZ = 0.55;
  const tProfile = [
    [2.05, 1.45], [2.24, 2.15], [2.05, 2.72], [1.92, 3.2], [1.9, 3.75], [2.05, 4.4], [2.26, 5.05],
    [2.46, 5.65], [2.58, 6.25], [2.52, 6.62], [2.2, 6.9], [1.55, 7.12], [0.86, 7.28],
  ];
  const rAt = (y) => {
    if (y <= tProfile[0][1]) return tProfile[0][0];
    for (let i = 0; i < tProfile.length - 1; i++) {
      const [r0, y0] = tProfile[i], [r1, y1] = tProfile[i + 1];
      if (y >= y0 && y <= y1) return r0 + (r1 - r0) * ((y - y0) / (y1 - y0));
    }
    return tProfile[tProfile.length - 1][0];
  };
  const torso = lathe(M.buddhaBody, tProfile, 56, { sx: SX, sz: SZ, rotY: Math.PI }); // 旋转后 u=0.5 正对 +Z
  torso.castShadow = true;

  // ---- 通肩大衣：肩背红袍（包覆背部与双肩后侧）----
  {
    const prof = [];
    for (let y = 3.7; y <= 7.2; y += 0.14) prof.push([rAt(y) + 0.18, y]);
    lathe(M.robeCloth, prof, 34, { sx: SX + 0.016, sz: SZ + 0.016, phiStart: Math.PI * 0.54, phiLength: Math.PI * 0.92 });
  }
  // ---- 双肩红袍圆隆 ----
  for (const sx of [-1, 1]) sph(M.robeCloth, sx * 1.56, 6.42, 0.02, 0.82, 0.74, 0.86);
  // 肩头披肩向胸上缘过渡的衣褶（两道）
  for (const sx of [-1, 1]) {
    tube(M.robeCloth, [[sx * 1.95, 6.72, 0.25], [sx * 1.35, 6.92, 0.55], [sx * 0.72, 6.95, 0.72], [sx * 0.4, 6.82, 0.76]], 0.17, 16, 7, g, true, 0.5);
  }

  // ---- 斜披袈裟前襟宽边（贴体飘带，自肩颈沿胸侧收至腰间）----
  function lapel(sign) {
    const path = [
      [7.04, 0.34, 0.26], [6.72, 0.42, 0.28], [6.35, 0.52, 0.31], [5.9, 0.64, 0.34], [5.4, 0.78, 0.36],
      [4.9, 0.9, 0.37], [4.4, 0.98, 0.37], [3.9, 0.99, 0.36], [3.45, 0.93, 0.34], [3.1, 0.82, 0.32], [2.9, 0.7, 0.3],
    ];
    const rows = 34, cols = 5;
    const sample = (u) => {
      const f = u * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), t = f - i;
      const a = path[i], b = path[i + 1];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    };
    const pos = [], uv = [], idx = [];
    let vLen = 0, prev = null;
    for (let r = 0; r <= rows; r++) {
      const [y, thC, hw] = sample(r / rows);
      const r0 = rAt(y) + 0.135;
      for (let c = 0; c <= cols; c++) {
        const th = sign * (thC + (c / cols - 0.5) * 2 * hw);
        pos.push(Math.sin(th) * r0 * SX, y, Math.cos(th) * r0 * SZ + 0.025);
        uv.push(c / cols, -vLen / 1.15);
      }
      const cur = V(Math.sin(sign * thC) * r0 * SX, y, Math.cos(thC) * r0 * SZ);
      if (prev) vLen += cur.distanceTo(prev);
      prev = cur;
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const A = r * (cols + 1) + c, B = A + 1, C = A + cols + 1, D = C + 1;
      if (sign > 0) idx.push(A, C, B, B, C, D); else idx.push(A, B, C, B, D, C);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    add(g, geo, M.robeLapel, 0, 0, 0, { cast: true });
  }
  lapel(1); lapel(-1);
  // 领缘镶边（绕颈后连接两襟）
  {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const th = (i / 10 - 0.5) * 1.34;
      const y = 7.02 + Math.abs(th) * 0.05;
      const r0 = rAt(y) + 0.21;
      pts.push(V(Math.sin(th) * r0 * SX, y, Math.cos(th) * r0 * SZ + 0.025));
    }
    tube(M.robeTrim, pts, 0.15, 26, 8, g, true, 0.5);
  }
  // ---- 裙腰（石绿团花腰带）----
  {
    const prof = [[rAt(2.66) + 0.08, 2.66], [rAt(2.82) + 0.16, 2.8], [rAt(2.98) + 0.17, 2.96], [rAt(3.1) + 0.1, 3.1]];
    lathe(M.robeTrim, prof, 46, { sx: SX + 0.005, sz: SZ + 0.022, z: 0.01, uRepeat: 6 });
  }

  // =========================================================================
  // 2. 结跏趺坐：裙、双膝、双足
  // =========================================================================
  const skirtProfile = [[3.08, 0.34], [3.16, 0.55], [3.12, 0.86], [2.98, 1.26], [2.74, 1.76], [2.42, 2.3], [2.12, 2.74], [2.06, 2.88]];
  lathe(M.robeSkirt, skirtProfile, 52, { z: 0.18, sx: SX + 0.02, sz: 0.62 });
  // 双膝圆隆（红袍覆膝）
  for (const sx of [-1, 1]) {
    sph(M.robeCloth, sx * 2.0, 0.84, 0.7, 0.84, 0.64, 0.96);
    // 膝上斜向衣褶
    tube(M.robeCloth, [[sx * 1.35, 1.52, 1.5], [sx * 1.75, 1.44, 1.6], [sx * 2.15, 1.28, 1.56], [sx * 2.5, 1.02, 1.38]], 0.11, 18, 7, g, true, 0.5);
    tube(M.robeCloth, [[sx * 1.42, 1.24, 1.7], [sx * 1.85, 1.16, 1.78], [sx * 2.2, 1.0, 1.7], [sx * 2.48, 0.78, 1.5]], 0.09, 18, 7, g, true, 0.5);
  }
  // 裙面斜向褶线（腰下）
  for (const sx of [-1, 1]) {
    tube(M.robeSkirt, [[sx * 1.3, 2.72, 1.28], [sx * 1.66, 2.1, 1.52], [sx * 1.86, 1.5, 1.7], [sx * 1.78, 1.08, 1.86]], 0.085, 18, 7, g, true, 0.5);
  }

  // ---- 双足（右足叠于左股、足心朝上；左足隐于右股下露趾）----
  {
    // 右足
    sph(M.buddhaPale, 0.7, 1.52, 1.6, 0.64, 0.15, 0.44, { ry: -0.5, rx: 0.02, rz: 0.08, hi: true });
    for (let i = 0; i < 5; i++) {
      const tx = 0.42 + i * 0.135, tz = 1.98 - i * 0.058 - Math.abs(i - 1.5) * 0.015, ty = 1.53 - i * 0.008;
      sph(M.buddhaPale, tx, ty, tz, 0.085, 0.1, 0.15, { ry: 0.5, rx: 0.08, lo: i > 0 });
    }
    // 足心裙纹（石绿线）——足底朝上时可见的掌纹
    tube(M.malachite, [[0.48, 1.665, 1.52], [0.72, 1.675, 1.58], [0.92, 1.65, 1.74]], 0.02, 10, 5, g, false);
    // 左足
    sph(M.buddhaPale, -0.72, 1.33, 1.68, 0.54, 0.13, 0.42, { ry: 0.45, rx: 0.02, hi: true });
    for (let i = 0; i < 4; i++) {
      sph(M.buddhaPale, -1.0 + i * 0.12, 1.32, 2.0 - i * 0.035, 0.08, 0.085, 0.12, { ry: -0.45, lo: true });
    }
  }

  // =========================================================================
  // 3. 双臂、手印（右施无畏 · 左与愿）
  // =========================================================================
  // ---- 右臂：上臂下垂、前臂上举、掌向外 ----
  const shR = V(-1.92, 6.3, 0.06), elR = V(-2.38, 4.55, 0.56), wrR = V(-1.8, 5.98, 1.34);
  capsule(M.robeCloth, shR, elR, 0.55);
  sph(M.robeCloth, elR.x, elR.y, elR.z, 0.55, 0.53, 0.55);
  capsule(M.robeCloth, elR, wrR, 0.44);
  {
    // 袖口镶边（喇叭形，石绿团花）
    const dir = wrR.clone().sub(elR).normalize();
    const cuff = add(g, new THREE.CylinderGeometry(0.52, 0.69, 0.46, 24, 1, true), M.robeTrim, 0, 0, 0, {});
    cuff.position.copy(wrR).addScaledVector(dir, -0.3);
    cuff.quaternion.setFromUnitVectors(UP, dir);
  }
  capsule(M.buddhaGold, wrR.clone().addScaledVector(wrR.clone().sub(elR).normalize(), -0.14), V(-1.72, 6.34, 1.46), 0.165);
  {
    const hand = new THREE.Group();
    hand.position.set(-1.64, 6.52, 1.49);
    hand.rotation.set(-0.08, 0.18, -0.06, 'YXZ');
    g.add(hand);
    add(hand, sphereGeo('hi'), M.buddhaPale, 0, 0, 0, { sx: 0.37, sy: 0.43, sz: 0.115 }); // 掌
    add(hand, sphereGeo('mid'), M.buddhaPale, -0.02, 0.2, -0.03, { sx: 0.33, sy: 0.26, sz: 0.14, rz: 0.04 }); // 掌根肉厚
    // 四指（食指在靠身体中线一侧 +x）
    const fxs = [0.2, 0.07, -0.06, -0.19], flen = [0.46, 0.52, 0.48, 0.38], ffan = [0.06, 0.02, -0.02, -0.07];
    const fingers = [];
    for (let i = 0; i < 4; i++) {
      const p0 = V(fxs[i], 0.28, 0.0), p1 = V(fxs[i] + ffan[i], 0.3 + flen[i], 0.07);
      fingers.push(p0, p1);
      capsuleIn(hand, p0, p1, 0.086, 0.05);
    }
    // 拇指（朝身体中线，略外撇）
    capsuleIn(hand, V(0.29, -0.1, 0.03), V(0.54, 0.25, 0.09), 0.09, 0);
    // 掌心彩绘纹（石绿）
    const palmLine = new THREE.TorusGeometry(0.2, 0.014, 5, 16, Math.PI * 0.62);
    palmLine.rotateZ(-0.55);
    add(hand, palmLine, M.malachite, -0.02, 0.0, 0.114, { rx: -0.05, cast: false });
  }
  function capsuleIn(parent, p0, p1, r, r2) {
    const dir = p1.clone().sub(p0), len = dir.length();
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 5, 12), M.buddhaPale);
    m.position.copy(p0).add(p1).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(UP, dir.normalize());
    m.castShadow = true; parent.add(m);
    if (r2) {
      const tip = new THREE.Mesh(sphereGeo('lo'), M.buddhaPale);
      tip.position.copy(p1); tip.scale.set(r * 0.94, r * 1.05, r * 0.94); parent.add(tip);
    }
    return m;
  }
  // 右臂垂袖：白衬里 + 红袖外摆（自肘、前臂垂落膝侧）
  tube(M.linen, [[-2.12, 5.24, 1.02], [-2.26, 4.55, 1.14], [-2.36, 3.5, 1.22], [-2.14, 2.3, 1.4], [-1.92, 1.5, 1.56]], 0.125, 26, 8, g, true, 0.5);
  tube(M.robeCloth, [[-2.36, 4.7, 0.8], [-2.5, 3.6, 1.12], [-2.3, 2.4, 1.44], [-2.04, 1.55, 1.6]], 0.25, 24, 8, g, true, 0.5);

  // ---- 左臂：前臂下落，手置左膝 ----
  const shL = V(1.92, 6.3, 0.06), elL = V(2.44, 4.5, 0.5), wrL = V(2.04, 2.88, 1.36);
  capsule(M.robeCloth, shL, elL, 0.55);
  sph(M.robeCloth, elL.x, elL.y, elL.z, 0.55, 0.53, 0.55);
  capsule(M.robeCloth, elL, wrL, 0.44);
  {
    const dir = wrL.clone().sub(elL).normalize();
    const cuff = add(g, new THREE.CylinderGeometry(0.51, 0.66, 0.44, 24, 1, true), M.robeTrim, 0, 0, 0, {});
    cuff.position.copy(wrL).addScaledVector(dir, -0.28);
    cuff.quaternion.setFromUnitVectors(UP, dir);
  }
  capsule(M.buddhaGold, wrL.clone().addScaledVector(wrL.clone().sub(elL).normalize(), -0.12), V(1.92, 2.44, 1.54), 0.165);
  {
    // 左手（与愿印：掌心向上、手指自然下垂覆膝）——手背褪色、贴金斑驳
    const hand = new THREE.Group();
    hand.position.set(1.86, 2.0, 1.62);
    hand.rotation.set(0.42, -0.14, 0.05, 'YXZ');
    g.add(hand);
    const grey = M.buddhaGrey;
    add(hand, sphereGeo('hi'), grey, 0, 0, 0, { sx: 0.37, sy: 0.145, sz: 0.47 }); // 掌（掌心朝上）
    const fxs = [0.2, 0.07, -0.06, -0.19];
    for (let i = 0; i < 4; i++) {
      const p0 = V(fxs[i], -0.01, 0.36), p1 = V(fxs[i] * 1.12, -0.13 - (i === 1 ? 0.03 : 0), 0.82 - Math.abs(i - 1.5) * 0.035);
      const dir = p1.clone().sub(p0), len = dir.length();
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.086, len, 5, 12), grey);
      m.position.copy(p0).add(p1).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(UP, dir.normalize());
      m.castShadow = true; hand.add(m);
      const tip = new THREE.Mesh(sphereGeo('lo'), grey); tip.position.copy(p1); tip.scale.setScalar(0.086); hand.add(tip);
    }
    // 拇指（内收）
    {
      const p0 = V(-0.3, 0.0, 0.1), p1 = V(-0.56, -0.05, 0.46);
      const dir = p1.clone().sub(p0), len = dir.length();
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, len, 5, 12), grey);
      m.position.copy(p0).add(p1).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(UP, dir.normalize());
      m.castShadow = true; hand.add(m);
    }
  }
  // 左臂垂袖
  tube(M.robeCloth, [[2.5, 4.3, 0.95], [2.62, 3.2, 1.15], [2.48, 2.2, 1.35], [2.25, 1.58, 1.5]], 0.23, 22, 8, g, true, 0.5);
  tube(M.linen, [[2.42, 4.1, 1.08], [2.54, 3.1, 1.27], [2.4, 2.2, 1.44], [2.2, 1.62, 1.57]], 0.095, 20, 7, g, true, 0.5);

  // =========================================================================
  // 4. 颈与头（金面、螺发、石绿眉须、白毫、长耳环）
  // =========================================================================
  add(g, new THREE.CylinderGeometry(0.56, 0.8, 1.08, 24), M.buddhaGold, 0, 7.68, 0.07, { sx: 1, sy: 1, sz: 0.92 });
  // 颈纹三道
  for (let k = 0; k < 3; k++) {
    const tg = new THREE.TorusGeometry(0.68 - k * 0.02, 0.04, 6, 22, 2.2);
    tg.rotateZ(Math.PI / 2 - 1.1); tg.rotateX(Math.PI / 2 - 0.16);
    add(g, tg, M.buddhaDeep, 0, 7.46 + k * 0.17, 0.05 + k * 0.01, { cast: false });
  }

  const head = new THREE.Group();
  head.position.set(0, 8.88, 0.2);
  head.scale.set(1.1, 1.1, 1.1);
  g.add(head);
  const hs = (mat, x, y, z, sx, sy, sz, o = {}) => add(head, sphereGeo(o.hi ? 'hi' : (o.lo ? 'lo' : 'mid')), mat, x, y, z, { ...o, sx, sy, sz });
  // 头面主体、双颊、下颌
  add(head, sphereGeo('hi'), M.buddhaGold, 0, 0.02, 0, { sx: 0.95, sy: 1.06, sz: 0.92 });
  add(head, sphereGeo('mid'), M.buddhaGold, 0, -0.36, 0.05, { sx: 0.83, sy: 0.68, sz: 0.72 });
  hs(M.buddhaGold, 0, -0.76, 0.34, 0.4, 0.2, 0.27); // 双下巴

  // ---- 石绿新月眉 ----
  for (const sx of [-1, 1]) {
    const arc = Math.PI * 0.78;
    const bg = new THREE.TorusGeometry(0.3, 0.04, 8, 20, arc);
    bg.rotateZ(Math.PI / 2 - arc / 2);
    add(head, bg, M.malachite, sx * 0.37, 0.205, 0.834, { rx: -0.2, rz: sx * 0.1, ry: sx * -0.18 });
  }
  // ---- 白毫相 ----
  {
    const urnaMat = new THREE.MeshStandardMaterial({ color: '#f4ead2', roughness: 0.34, metalness: 0.1, emissive: new THREE.Color('#fff0cc'), emissiveIntensity: 0.55 });
    hs(urnaMat, 0, 0.268, 0.89, 0.062, 0.062, 0.034);
    const rg = new THREE.TorusGeometry(0.084, 0.02, 6, 20);
    add(head, rg, M.malachite, 0, 0.268, 0.88, { cast: false });
  }
  // ---- 双目微启 ----
  for (const sx of [-1, 1]) {
    hs(M.eyeWhite, sx * 0.36, 0.034, 0.862, 0.156, 0.04, 0.044); // 眼白（微启）
    hs(M.pupil, sx * 0.353, 0.03, 0.895, 0.044, 0.034, 0.022); // 瞳仁（微垂视）
    // 上睑（金）与石绿眼线
    const arc = Math.PI * 0.86;
    const lg = new THREE.TorusGeometry(0.172, 0.04, 8, 20, arc);
    lg.rotateZ(Math.PI / 2 - arc / 2);
    add(head, lg, M.buddhaGold, sx * 0.36, 0.046, 0.86, { rx: -0.22, ry: sx * -0.16 });
  }
  // ---- 鼻 ----
  {
    const nb = new THREE.CapsuleGeometry(0.066, 0.2, 4, 12);
    add(head, nb, M.buddhaGold, 0, 0.1, 0.868, { rx: -0.26 });
    hs(M.buddhaGold, 0, -0.1, 0.91, 0.098, 0.088, 0.092);
    for (const sx of [-1, 1]) hs(M.buddhaGold, sx * 0.095, -0.128, 0.868, 0.064, 0.052, 0.062);
    hs(M.buddhaGold, 0, 0.27, 0.86, 0.06, 0.11, 0.06); // 鼻根
  }
  // ---- 唇 ----
  tube(M.lipRed, [[-0.205, -0.44, 0.886], [-0.11, -0.418, 0.904], [0, -0.408, 0.912], [0.11, -0.418, 0.904], [0.205, -0.44, 0.886]], 0.03, 20, 7, head, true, 0.5);
  hs(M.lipRed, 0, -0.474, 0.9, 0.15, 0.056, 0.06);
  tube(M.buddhaDeep, [[-0.18, -0.455, 0.898], [-0.08, -0.45, 0.914], [0, -0.448, 0.92], [0.08, -0.45, 0.914], [0.18, -0.455, 0.898]], 0.012, 18, 5, head, false, 0.5);
  // ---- 石绿卷曲胡须（唇上两撇 + 颏下小卷）----
  for (const sx of [-1, 1]) {
    tube(M.malachite, [[sx * 0.2, -0.4, 0.898], [sx * 0.29, -0.386, 0.884], [sx * 0.37, -0.415, 0.855], [sx * 0.42, -0.466, 0.825], [sx * 0.432, -0.52, 0.806]], 0.021, 20, 6, head, true, 0.5);
  }
  tube(M.malachite, [[0, -0.54, 0.898], [0.012, -0.59, 0.892], [0.03, -0.632, 0.874], [0.022, -0.668, 0.856], [0.0, -0.682, 0.85], [-0.014, -0.66, 0.854]], 0.021, 18, 6, head, true, 0.5);

  // ---- 长耳垂与耳环 ----
  for (const sx of [-1, 1]) {
    hs(M.buddhaGold, sx * 0.99, -0.14, 0.0, 0.155, 0.64, 0.23);
    hs(M.buddhaGold, sx * 0.95, 0.36, -0.01, 0.13, 0.24, 0.18);
    hs(M.buddhaDeep, sx * 1.045, -0.12, 0.125, 0.045, 0.3, 0.05, { lo: true }); // 耳孔
    hs(M.buddhaGold, sx * 0.975, -0.68, 0.02, 0.15, 0.2, 0.17); // 耳垂
    add(head, new THREE.TorusGeometry(0.14, 0.04, 8, 18), M.buddhaPale, sx * 0.975, -0.91, 0.045, { ry: sx * 0.3 });
  }

  // ---- 深蓝螺发：发帽 + 鬓后发壳 + 螺发小卷（实例化）----
  add(head, new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, 0.88), M.hairBlue, 0, 0.07, -0.01, { sx: 0.985, sy: 1.09, sz: 0.955 });
  add(head, new THREE.SphereGeometry(1, 28, 16, Math.PI, Math.PI, 0.0, 1.95), M.hairBlue, 0, 0.07, -0.01, { sx: 0.985, sy: 1.09, sz: 0.955 });
  {
    const curls = [];
    const pushCurl = (x, y, z) => curls.push(V(x, y, z));
    const HX = 0.985 * 1.012, HY = 1.09 * 1.012, HZ = 0.955 * 1.012, HCY = 0.07 + 0.02;
    const rings = [[0.18, 5], [0.42, 10], [0.65, 15], [0.87, 20], [1.1, 24], [1.34, 24], [1.58, 22], [1.8, 18]];
    for (const [lat, n] of rings) {
      for (let k = 0; k < n; k++) {
        const phi = ((k + (lat > 1.1 ? 0.5 : 0)) / n) * Math.PI * 2;
        const frontness = Math.cos(phi);
        if (lat > 0.95 && frontness > 0.24) continue; // 发际以下只留两鬓与后脑
        if (lat > 1.55 && frontness > -0.2) continue; // 后颈发际收高
        pushCurl(Math.sin(lat) * Math.sin(phi) * HX, 0.07 + Math.cos(lat) * HY, Math.sin(lat) * Math.cos(phi) * HZ - 0.01);
      }
    }
    // 肉髻（发髻）上的螺发
    const ux = 0, uy = 1.5, uz = -0.02, ur = 0.52;
    for (const [lat, n] of [[0.22, 4], [0.6, 8], [0.95, 11], [1.3, 12]]) {
      for (let k = 0; k < n; k++) {
        const phi = (k / n) * Math.PI * 2 + lat;
        if (lat > 1.15 && Math.cos(phi) > 0.35) continue;
        pushCurl(ux + Math.sin(lat) * Math.sin(phi) * ur * 1.03, uy + Math.cos(lat) * ur * 1.04, uz + Math.sin(lat) * Math.cos(phi) * ur * 1.03);
      }
    }
    const cg = _curlGeo || (_curlGeo = new THREE.SphereGeometry(0.1, 8, 6));
    const im = new THREE.InstancedMesh(cg, M.hairBlue, curls.length);
    curls.forEach((p, i) => {
      _m.compose(p, _q.identity(), _s.set(1, 0.86, 0.92));
      im.setMatrixAt(i, _m);
    });
    im.castShadow = false; im.receiveShadow = true;
    head.add(im);
    // 肉髻
    hs(M.hairBlue, ux, uy, uz, ur, ur * 1.04, ur, { hi: true });
    // 髻基金箍 + 肉髻正面红宝珠（硕大）
    add(head, new THREE.TorusGeometry(0.42, 0.036, 8, 26), M.buddhaPale, 0, 1.34, -0.02, { rx: Math.PI / 2 - 0.1 });
    hs(M.gemRed, 0, 1.3, 0.43, 0.118, 0.128, 0.086, { hi: true });
    const gemRing = new THREE.TorusGeometry(0.126, 0.026, 6, 20);
    add(head, gemRing, M.buddhaPale, 0, 1.3, 0.45, { rx: -0.36, cast: false });
  }

  return g;
}
