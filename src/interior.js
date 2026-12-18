import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TAN22, SEC22, APOTHEMS, BASE_Y, F1_PLAN, LEVELS } from './config.js';
import { buildBuddha } from './buddha.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const _c = new THREE.Color();

export function buildInterior({ M, solid, sectors, addBox, addPlane, addColumn, unitPlaneGeo, facePoint, kit }) {
  const g = solid; // 虚拟容器：所有 add 路由到当前「原子」；点光源进 fx 组，不随爆炸移动
  const setAtom = kit.set;
  const atomObject = kit.atomObject;
  const secOf = (m) => { const f = Math.round(Math.atan2(m.elements[12], m.elements[14]) / (Math.PI / 4)); return ((f % 8) + 8) % 8; };
  const cutLabels = [];
  const lights = {};
  const rndLocal = (() => { let s = 777; return () => { s = (s * 1103515245 + 12345) >>> 0; return s / 4294967296; }; })();

  // ---------- 几何辅助 ----------
  function octDiskGeo(a, y, uvS = 0.1, up = true) {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4, sn = Math.sin(ang), cs = Math.cos(ang), tx = Math.cos(ang), tz = -Math.sin(ang);
      const h = a * TAN22;
      const p0 = [sn * a - tx * h, y, cs * a - tz * h], p1 = [sn * a + tx * h, y, cs * a + tz * h], c = [0, y, 0];
      const tri = up ? [c, p0, p1] : [c, p1, p0];
      const base = pos.length / 3;
      for (const p of tri) { pos.push(...p); uv.push(p[0] * uvS, p[2] * uvS); }
      idx.push(base, base + 1, base + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    return geo;
  }
  function octRingGeo(aOut, aIn, y, uvS = 0.1, up = true) {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4, sn = Math.sin(ang), cs = Math.cos(ang), tx = Math.cos(ang), tz = -Math.sin(ang);
      const ho = aOut * TAN22, hi = aIn * TAN22;
      const v = [
        [sn * aIn - tx * hi, y, cs * aIn - tz * hi], [sn * aIn + tx * hi, y, cs * aIn + tz * hi],
        [sn * aOut + tx * ho, y, cs * aOut + tz * ho], [sn * aOut - tx * ho, y, cs * aOut - tz * ho],
      ];
      const base = pos.length / 3;
      for (const p of v) { pos.push(...p); uv.push(p[0] * uvS, p[2] * uvS); }
      if (up) idx.push(base, base + 3, base + 2, base, base + 2, base + 1);
      else idx.push(base, base + 2, base + 3, base, base + 1, base + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    return geo;
  }
  function octPrismGeo(a, aTop, y0, y1, uvS = 0.2, uvT = 0.5, inward = false) {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4, sn = Math.sin(ang), cs = Math.cos(ang), tx = Math.cos(ang), tz = -Math.sin(ang);
      const hb = a * TAN22, ht = aTop * TAN22;
      const p = [
        [sn * a - tx * hb, y0, cs * a - tz * hb], [sn * a + tx * hb, y0, cs * a + tz * hb],
        [sn * aTop + tx * ht, y1, cs * aTop + tz * ht], [sn * aTop - tx * ht, y1, cs * aTop - tz * ht],
      ];
      const base = pos.length / 3;
      for (const q of p) pos.push(...q);
      uv.push(0, 0, 2 * hb * uvS, 0, 2 * ht * uvS, (y1 - y0) * uvT, 0, (y1 - y0) * uvT);
      if (inward) idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
      else idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    return geo;
  }
  function addOctRingBeam(parent, mat, a, y, w = 0.22, h = 0.26, d = 0.22) {
    for (let i = 0; i < 8; i++) addBox(parent, mat, a * TAN22 * 2 + 0.05, h, d, i * Math.PI / 4, a, 0, y);
    return parent;
  }
  function addRadialBeam(parent, mat, angle, a0, a1, y, w = 0.24, h = 0.28) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat);
    mesh.scale.set(w, h, a1 - a0);
    facePoint(angle, (a0 + a1) / 2, 0, y, mesh.position);
    mesh.rotation.y = angle;
    mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function cylBetween(parent, mat, p0, p1, r) {
    const dir = p1.clone().sub(p0), len = dir.length();
    const geo = new THREE.CylinderGeometry(r, r, len, 7, 1);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(p0).add(p1).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true; parent.add(mesh);
    return mesh;
  }

  // =========================================================================
  // A. 一层地面与回廊
  // =========================================================================
  const FY = BASE_Y; // 4.4
  const CEIL = F1_PLAN.corridorCeilY; // 10.6
  const AW = F1_PLAN.outerWallOuterA; // 11.866
  const WO = F1_PLAN.outerWallInnerA; // 10.366
  const WOI = F1_PLAN.corridorInnerA; // 7.985
  const WI = F1_PLAN.innerShrineA; // 5.125

  // 一层木地板（通铺）
  setAtom('f1', 'interior', 'floor');
  const floor = new THREE.Mesh(octDiskGeo(AW - 0.05, FY + 0.012, 0.06, true), M.woodFloor);
  floor.receiveShadow = true; g.add(floor);
  // 回廊中心石铺甬路（南北门之间）
  {
    const path = new THREE.Mesh(new THREE.PlaneGeometry(F1_PLAN.southDoorW + 0.9, WOI * 2 + 0.2), M.stoneFineRepeat(2, 5));
    path.rotation.x = -Math.PI / 2; path.position.set(0, FY + 0.02, 0); path.receiveShadow = true; g.add(path);
  }
  // 回廊顶
  {
    setAtom('f1', 'interior', 'ceiling');
    const ceil = new THREE.Mesh(octRingGeo(WO + 0.12, WOI - 0.02, CEIL, 0.11, false), M.ceilingWood);
    ceil.receiveShadow = true; g.add(ceil);
    // 天花井口枋
    addOctRingBeam(g, M.beam, WO - 0.02, CEIL - 0.12, 0.24, 0.28, 0.22);
    addOctRingBeam(g, M.beam, WOI + 0.1, CEIL - 0.12, 0.22, 0.26, 0.2);
    // 辐射梁（每面一根）
    for (let i = 0; i < 8; i++) addRadialBeam(g, M.beam, i * Math.PI / 4, WOI, WO, CEIL - 0.1, 0.24, 0.24);
    // 逐间小梁（每面两根，位于 1/3 与 2/3 处）——在每面局部坐标中沿法向从 WOI 到 WO
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4, half = WOI * TAN22;
      for (const s of [-half, 0, half]) {
        // 这里只加内半跨，避免过于密集
      }
    }
  }
  // 回廊外壁内侧（木裙板 + 腰枋）
  setAtom('f1', 'interior', 'corridorWall');
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    const half = WO * TAN22;
    addBox(g, M.beam, half * 2, 0.2, 0.16, ang, WO - 0.04, 0, FY + 1.35, { cast: false });
    addBox(g, M.beam, half * 2, 0.24, 0.18, ang, WO - 0.04, 0, CEIL - 0.42, { cast: false });
    // 木裙板
    addBox(g, M.railing, half * 2 - 0.5, 1.15, 0.1, ang, WO - 0.04, 0, FY + 0.72, { cast: false });
    // 外壁内侧木护墙板 + 立枋（遮住大块灰泥的拉伸纹理）
    addBox(g, M.jamb, half * 2 - 0.62, 2.5, 0.08, ang, WO - 0.1, 0, FY + 2.68, { cast: false });
    for (const ss of [-half / 3, 0, half / 3]) {
      addBox(g, M.beam, 0.16, 2.55, 0.12, ang, WO - 0.12, ss, FY + 2.68, { cast: false });
    }
    addBox(g, M.beam, half * 2 - 0.56, 0.16, 0.13, ang, WO - 0.12, 0, FY + 3.98, { cast: false });
    addBox(g, M.railing, half * 2 - 0.56, 0.14, 0.12, ang, WO - 0.12, 0, FY + 2.3, { cast: false });
  }
  // 回廊悬挂宫灯（4 盏）
  {
    setAtom('f1', 'interior', 'lantern');
    const lanternMat = new THREE.MeshStandardMaterial({ color: '#ffb159', emissive: new THREE.Color('#ff8d2f'), emissiveIntensity: 2.4, roughness: 0.6 });
    const lanternPos = [];
    for (const ang of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]) {
      const rr = 9.15;
      lanternPos.push(new THREE.Vector3(Math.sin(ang) * rr, CEIL - 1.55, Math.cos(ang) * rr));
    }
    // 南门内加一盏，照亮入门口
    lanternPos.push(new THREE.Vector3(0, CEIL - 1.45, 9.2));
    for (const p of lanternPos) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 5), M.iron);
      cord.position.set(p.x, p.y + 0.75, p.z); g.add(cord);
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.5, 8), lanternMat);
      lamp.position.copy(p); g.add(lamp);
      const capT = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.18, 8), M.beam); capT.position.set(p.x, p.y + 0.33, p.z); g.add(capT);
      const capB = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.16, 8), M.beam); capB.rotation.x = Math.PI; capB.position.set(p.x, p.y - 0.32, p.z); g.add(capB);
    }
  }

  // =========================================================================
  // B. 内槽（厚墙 + 壁画 + 门洞）
  // =========================================================================
  const INNER_MID = (WOI + WI) / 2; // 6.555
  const INNER_T = WOI - WI; // 2.86
  const shrineWallOuterTop = CEIL + 0.02;
  const innerWallTop = F1_PLAN.shrineWallTopY; // 11.4
  for (let i = 0; i < 8; i++) {
    setAtom('f1', 'interior', 'shrineWall');
    const ang = i * Math.PI / 4;
    const halfM = INNER_MID * TAN22;
    const thick = INNER_T;
    const isDoor = i === 0 || i === 4;
    const gap = F1_PLAN.innerDoorW;
    const doorH = F1_PLAN.innerDoorH;
    const wallH = innerWallTop - FY;
    if (!isDoor) {
      const wall = addBox(g, M.plasterInner, halfM * 2, wallH, thick, ang, INNER_MID, 0, FY + wallH / 2);
      wall.castShadow = true;
      // 内壁木裙板
      const halfI = WI * TAN22;
      addBox(g, M.beam, halfI * 2 - 0.1, 1.0, 0.12, ang, WI - 0.04, 0, FY + 0.52, { cast: false });
      addBox(g, M.railing, halfI * 2 - 0.5, 0.8, 0.08, ang, WI - 0.01, 0, FY + 0.52, { cast: false });
      addBox(g, M.beam, halfI * 2, 0.2, 0.2, ang, WI - 0.04, 0, FY + 1.1, { cast: false });
    } else {
      // 门洞两侧 + 门楣
      for (const side of [-1, 1]) {
        const s0 = side * gap / 2, s1 = side * halfM;
        const L = Math.abs(s1 - s0);
        const wall = addBox(g, M.plasterInner, L, wallH, thick, ang, INNER_MID, (s0 + s1) / 2, FY + wallH / 2);
        wall.castShadow = true;
      }
      const lintelH = wallH - doorH - 0.2;
      const wallT = addBox(g, M.plasterInner, gap + 0.1, lintelH, thick, ang, INNER_MID, 0, FY + doorH + 0.2 + lintelH / 2);
      wallT.castShadow = true;
      // 门框（厚木框，体现 2.86 m 墙厚）
      for (const side of [-1, 1]) {
        addBox(g, M.beam, 0.26, doorH + 0.12, thick + 0.16, ang, INNER_MID, side * (gap / 2 + 0.11), FY + doorH / 2 + 0.08);
      }
      addBox(g, M.beam, gap + 0.5, 0.3, thick + 0.16, ang, INNER_MID, 0, FY + doorH + 0.16);
      // 门洞侧壁木护板（遮住墙体断面的拉伸纹理）
      addBox(g, M.jamb, 0.09, doorH, thick + 0.04, ang, INNER_MID, -gap / 2 - 0.01, FY + doorH / 2, { cast: false });
      addBox(g, M.jamb, 0.09, doorH, thick + 0.04, ang, INNER_MID, gap / 2 + 0.01, FY + doorH / 2, { cast: false });
      // 门内壁两侧护板
      addBox(g, M.railing, 0.28, doorH, thick + 0.05, ang, INNER_MID, -gap / 2 - 0.24, FY + doorH / 2, { cast: false });
      addBox(g, M.railing, 0.28, doorH, thick + 0.05, ang, INNER_MID, gap / 2 + 0.24, FY + doorH / 2, { cast: false });
    }
  }
  // 内槽壁画（6 幅：北、东北、东、西北、西、西南面朝外）
  {
    setAtom('f1', 'interior', 'mural');
    const muralOrder = [4, 3, 2, 5, 6, 7]; // 对应 M.murals[0..5]
    let mi = 0;
    for (const fi of [1, 2, 3, 5, 6, 7]) {
      const ang = fi * Math.PI / 4;
      const y = FY + 3.25;
      const w = 4.9, h = 4.05;
      const p = addPlane(g, M.murals[mi], w, h, ang, WOI + 0.025, 0, y);
      p.receiveShadow = true;
      // 画框
      addBox(g, M.beam, w + 0.24, 0.15, 0.18, ang, WOI + 0.05, 0, y + h / 2 + 0.08, { cast: false });
      addBox(g, M.beam, w + 0.24, 0.15, 0.2, ang, WOI + 0.06, 0, y - h / 2 - 0.08, { cast: false });
      addBox(g, M.beam, 0.15, h + 0.2, 0.18, ang, WOI + 0.05, -w / 2 - 0.08, y, { cast: false });
      addBox(g, M.beam, 0.15, h + 0.2, 0.18, ang, WOI + 0.05, w / 2 + 0.08, y, { cast: false });
      mi++;
    }
  }
  // 南北门洞两侧壁画（金刚 / 天王，回廊一侧）
  {
    setAtom('f1', 'interior', 'mural');
    for (const [fi, k] of [[0, 0], [4, 1]]) {
      const ang = fi * Math.PI / 4;
      for (const sx of [-1, 1]) {
        const s = sx * (F1_PLAN.innerDoorW / 2 + 0.98);
        const p = addPlane(g, M.murals[(k * 2 + (sx > 0 ? 1 : 0)) % 6], 1.86, 4.2, ang, WOI + 0.03, s, FY + 3.05, { ry: 0 });
        p.receiveShadow = true;
        addBox(g, M.beam, 2.06, 0.14, 0.14, ang, WOI + 0.05, s, FY + 5.18, { cast: false });
        addBox(g, M.beam, 2.06, 0.16, 0.16, ang, WOI + 0.05, s, FY + 0.88, { cast: false });
        addBox(g, M.beam, 0.14, 4.42, 0.14, ang, WOI + 0.05, s - 0.98, FY + 3.05, { cast: false });
        addBox(g, M.beam, 0.14, 4.42, 0.14, ang, WOI + 0.05, s + 0.98, FY + 3.05, { cast: false });
      }
    }
  }
  // 殿内壁画：内槽内壁六幅（过去七佛之六，环拱中央释迦，面朝佛坛）
  {
    setAtom('f1', 'interior', 'mural');
    const order = [1, 2, 3, 5, 6, 7];
    order.forEach((fi, idx) => {
      const ang = fi * Math.PI / 4;
      const p = addPlane(g, M.murals[idx], 3.72, 4.35, ang, WI - 0.015, 0, FY + 3.72, { ry: Math.PI });
      p.receiveShadow = true;
      // 上下木框
      addBox(g, M.beam, 3.94, 0.16, 0.16, ang, WI - 0.05, 0, FY + 5.94, { cast: false });
      addBox(g, M.beam, 3.94, 0.2, 0.2, ang, WI - 0.05, 0, FY + 1.5, { cast: false });
    });
  }
  // 内槽柱（8 根，高 7.0 m）
  {
    setAtom('f1', 'column', 'shrine');
    const R = WI * SEC22;
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4;
      addColumn(Math.sin(ang) * R, Math.cos(ang) * R, FY + 0.02, innerWallTop - FY - 0.02, 0.42);
    }
  }
  // 内槽墙顶之上的高窗/斗栱层（由 11.4 到 13.6，用彩画板围合）
  {
    setAtom('f1', 'interior', 'caisson');
    const drumA = 4.72, y0 = innerWallTop, y1 = F1_PLAN.domeBaseY; // 13.6
    const drum = new THREE.Mesh(octPrismGeo(drumA, drumA, y0, y1, 0.24, 0.25, true), M.frieze);
    drum.receiveShadow = true; g.add(drum);
    // 重复贴图：手工重设 UV（每个面 2 次）
    const uv = drum.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 3.2);
    uv.needsUpdate = true;
    // 上下环梁
    addOctRingBeam(g, M.beam, 5.0, y0 + 0.1, 0.26, 0.24, 0.62);
    addOctRingBeam(g, M.beam, 4.95, y1 - 0.12, 0.26, 0.28, 0.62);
    // 8 根短柱
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4, R = 4.72 * SEC22;
      addColumn(Math.sin(ang) * R, Math.cos(ang) * R, y0, y1 - y0, 0.24);
    }
  }
  // 斗八藻井（底径 9.48 m、高 3.14 m，自 13.6 至 16.74）
  {
    const yBase = F1_PLAN.domeBaseY, yTop = F1_PLAN.domeTopY, aBase = 4.74, aTop = 0.62;
    const steps = 7;
    for (let sIdx = 0; sIdx < steps; sIdx++) {
      const t0 = sIdx / steps, t1 = (sIdx + 1) / steps;
      const e0 = Math.pow(t0, 1.05), e1 = Math.pow(t1, 1.05);
      const a0 = THREE.MathUtils.lerp(aBase, aTop, e0), a1 = THREE.MathUtils.lerp(aBase, aTop, e1);
      const ya = THREE.MathUtils.lerp(yBase, yTop, t0), yb = THREE.MathUtils.lerp(yBase, yTop, t1);
      for (let i = 0; i < 8; i++) {
        const ang = i * Math.PI / 4, sn = Math.sin(ang), cs = Math.cos(ang), tx = Math.cos(ang), tz = -Math.sin(ang);
        const h0 = a0 * TAN22, h1 = a1 * TAN22;
        const p = [
          [sn * a0 - tx * h0, ya, cs * a0 - tz * h0], [sn * a0 + tx * h0, ya, cs * a0 + tz * h0],
          [sn * a1 + tx * h1, yb, cs * a1 + tz * h1], [sn * a1 - tx * h1, yb, cs * a1 - tz * h1],
        ];
        const pos = [], uv = [], idx = [0, 1, 2, 0, 2, 3];
        for (const q of p) pos.push(...q);
        uv.push(0, sIdx * 0.3, 1.4, sIdx * 0.3, 1.4, (sIdx + 1) * 0.3, 0, (sIdx + 1) * 0.3);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        geo.setIndex(idx); geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, M.caisson);
        mesh.receiveShadow = true; g.add(mesh);
      }
      // 每层藻井的八角井口枋
      addOctRingBeam(g, sIdx % 2 ? M.beam : M.beam, a1, yb, 0.12, 0.16, 0.14);
      // 角部短肋（从上一层角点向下一层角点）
      if (sIdx < steps - 1) {
        const R0 = a0 * SEC22, R1 = a1 * SEC22;
      }
    }
    // 中心团龙
    const center = new THREE.Mesh(octDiskGeo(aTop + 0.12, yTop - 0.02, 0.9, false), M.caissonCenter);
    g.add(center);
    // 悬垂宝镜 / 明珠
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), M.goldBright);
    bead.position.set(0, yTop - 0.85, 0); g.add(bead);
    const beadTop = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.5, 8), M.goldDeep);
    beadTop.position.set(0, yTop - 0.4, 0); g.add(beadTop);
  }

  // =========================================================================
  // C. 佛坛、释迦牟尼坐像、背光、供桌
  // =========================================================================
  const altar = new THREE.Group(); atomObject(altar, 'f1', 'shrine', 'altar');
  // 须弥座式八角莲座（底径 5.80 m）
  {
    const seatTiers = [
      { a: 3.05, y0: FY, y1: FY + 0.34, mat: M.goldDeep },
      { a: 2.62, y0: FY + 0.34, y1: FY + 0.86, mat: M.redLacquer },
      { a: 2.96, y0: FY + 0.86, y1: FY + 1.2, mat: M.goldDeep },
      { a: 3.08, y0: FY + 1.2, y1: FY + 1.42, mat: M.lotus },
    ];
    for (const t of seatTiers) {
      const m = new THREE.Mesh(octPrismGeo(t.a, t.a, t.y0, t.y1, 0.12, 0.7, false), t.mat);
      m.castShadow = m.receiveShadow = true; altar.add(m);
    }
    // 束腰上的金色壸门与角柱
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4;
      addBox(altar, M.goldBright, 2.62 * TAN22 * 2 * 0.72, 0.3, 0.1, ang, 2.62 + 0.02, 0, FY + 0.6);
      addBox(altar, M.gold, 0.22, 0.56, 0.22, ang, 2.6, 2.62 * TAN22, FY + 0.6);
    }
    // 仰莲瓣两重（每重 20 瓣）
    const petalGeo = new THREE.SphereGeometry(1, 12, 10);
    petalGeo.scale(0.46, 1.08, 0.24);
    const rings = [
      { n: 24, r: 2.56, y: FY + 1.72, tilt: 0.95, sc: 1.04, mat: M.lotus },
      { n: 20, r: 2.08, y: FY + 1.98, tilt: 0.7, sc: 0.9, mat: M.gold },
      { n: 16, r: 1.55, y: FY + 2.14, tilt: 0.42, sc: 0.75, mat: M.lotus },
    ];
    for (const rg of rings) {
      const im = new THREE.InstancedMesh(petalGeo, rg.mat, rg.n);
      for (let k = 0; k < rg.n; k++) {
        const a2 = (k / rg.n) * Math.PI * 2;
        _q.setFromEuler(new THREE.Euler(rg.tilt, a2, 0, 'YXZ'));
        _m.compose(new THREE.Vector3(Math.sin(a2) * rg.r, rg.y, Math.cos(a2) * rg.r), _q, new THREE.Vector3(rg.sc, rg.sc, rg.sc));
        im.setMatrixAt(k, _m);
      }
      im.castShadow = true; im.receiveShadow = true; altar.add(im);
    }
    // 莲台顶面
    const top = new THREE.Mesh(octDiskGeo(2.75, FY + 1.82, 0.3, true), M.goldDeep);
    top.receiveShadow = true; altar.add(top);
  }
  // 释迦牟尼坐像（据实拍重塑：贴金斑驳、朱红袈裟石绿团花边、施无畏印与与愿印）
  const SEAT_Y = FY + 1.85; // 莲台顶面
  const buddha = buildBuddha(M);
  buddha.position.set(0, SEAT_Y, -0.15);
  buddha.scale.set(0.97, 0.88, 0.97);
  atomObject(buddha, 'f1', 'shrine', 'buddha'); // 注册为原子（位置已是世界坐标）
  {
    // 白毫暖光（极弱柔光，仅提示佛像神态）
    const glow = new THREE.PointLight(0xffd9a0, 1.1, 5, 2);
    glow.position.set(0, SEAT_Y + 8.2, 2.4); g.add(glow);
    lights.urna = glow;
  }
    // 背光（舟形火焰纹）
  {
    setAtom('f1', 'shrine', 'mandorla');
    const mand = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 11.2), M.mandorla);
    mand.position.set(0, FY + 5.9, -2.32);
    mand.receiveShadow = false; g.add(mand);
    // 背光外框（金边立体感）
    const rim = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.12, 6, 40), M.goldDeep);
    rim.position.set(0, FY + 5.9, -2.24); rim.scale.set(0.92, 1.16, 1); g.add(rim);
  }
  // 供桌、香炉、烛台
  {
    setAtom('f1', 'shrine', 'table');
    const tz = 2.85;
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.16, 0.82), M.redLacquer);
    table.position.set(0, FY + 0.98, tz); table.castShadow = true; g.add(table);
    const apron = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 0.12), M.goldDeep);
    apron.position.set(0, FY + 0.68, tz + 0.34); g.add(apron);
    for (const sx of [-1.05, 1.05]) for (const sz of [-0.28, 0.28]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.94, 0.14), M.redLacquer);
      leg.position.set(sx, FY + 0.47, tz + sz); g.add(leg);
    }
    // 香炉
    const censer = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.36, 12), M.bronze);
    censer.position.set(0, FY + 1.26, tz); g.add(censer);
    for (let k = 0; k < 3; k++) {
      const a = k * Math.PI * 2 / 3;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.2, 6), M.bronzeDark);
      leg.position.set(Math.sin(a) * 0.26, FY + 1.04, tz + Math.cos(a) * 0.26); g.add(leg);
    }
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 5, 10), M.bronzeDark);
      ear.position.set(sx * 0.34, FY + 1.46, tz); g.add(ear);
    }
    // 烛台
    for (const sx of [-1.15, 1.15]) {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.11, 1.25, 8), M.goldDeep);
      stand.position.set(sx, FY + 1.68, tz - 0.08); g.add(stand);
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.13, 0.07, 12), M.goldBright);
      dish.position.set(sx, FY + 2.32, tz - 0.08); g.add(dish);
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.065, 0.42, 10), M.candle);
      candle.position.set(sx, FY + 2.56, tz - 0.08); g.add(candle);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), M.flame);
      flame.scale.set(1, 2.1, 1); flame.position.set(sx, FY + 2.84, tz - 0.08); g.add(flame);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffb14e', transparent: true, opacity: 0.25, depthWrite: false, toneMapped: false }));
      halo.position.copy(flame.position); g.add(halo);
    }
    // 两侧立式烛台（高灯）
    for (const sx of [-2.1, 2.1]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 2.4, 8), M.goldDeep);
      pole.position.set(sx, FY + 1.2, 2.4); g.add(pole);
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.1, 12), M.gold);
      dish.position.set(sx, FY + 2.45, 2.4); g.add(dish);
      for (const dx of [-0.16, 0, 0.16]) {
        const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.36, 8), M.candle);
        candle.position.set(sx + dx, FY + 2.68, 2.4 + (dx === 0 ? 0.12 : -0.04)); g.add(candle);
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), M.flame);
        fl.scale.set(1, 2.0, 1); fl.position.set(sx + dx, FY + 2.92, 2.4 + (dx === 0 ? 0.12 : -0.04)); g.add(fl);
      }
    }
  }

  // =========================================================================
  // D. 室内灯光
  // =========================================================================
  {
    const L1 = new THREE.PointLight(0xfff0dc, 44, 26, 2.0);
    L1.position.set(0, FY + 6.9, 4.1); g.add(L1); lights.shrine = L1;
    const L2 = new THREE.PointLight(0xffe8cc, 32, 15, 2.0);
    L2.position.set(0, CEIL - 1.4, 8.4); g.add(L2); lights.corridor = L2;
    const L3 = new THREE.PointLight(0xffe2c4, 10, 10, 2.0);
    L3.position.set(0, FY + 3.1, 4.3); g.add(L3); lights.altar = L3;
    const L2b = new THREE.PointLight(0xffe8cc, 24, 15, 2.0);
    L2b.position.set(0, CEIL - 1.5, -7.6); g.add(L2b); lights.corridorN = L2b;
    // 自藻井口洒下的顶光（照亮佛首与背光上沿）
    const L4 = new THREE.PointLight(0xffe6c8, 16, 12, 2.0);
    L4.position.set(0, FY + 8.9, -0.5); g.add(L4); lights.dome = L4;
  }

  // =========================================================================
  // E. 二层至五层内部（主要为“结构解剖”模式服务）
  // =========================================================================
  const braceBuckets = new Map();
  function addBrace(p0, p1, r = 0.085) {
    const dirv = p1.clone().sub(p0), len = dirv.length();
    _q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dirv.clone().normalize());
    _m.compose(p0.clone().add(p1).multiplyScalar(0.5), _q, new THREE.Vector3(r, r, len));
    const a = kit.cur;
    if (!braceBuckets.has(a.key)) braceBuckets.set(a.key, { atom: a, mats: [], tints: [] });
    const bk = braceBuckets.get(a.key);
    bk.mats.push(_m.clone());
    bk.tints.push(0.82 + rndLocal() * 0.3);
  }
  // 简化版小像（二至五层明层用）：白粉底彩塑坐像（结跏趺坐、莲座、残彩），非贴金
  // 按材质合并几何，每尊仅 4–5 个网格，避免上层造像拖慢渲染
  const _sm = new THREE.Matrix4(), _sq = new THREE.Quaternion(), _se = new THREE.Euler(), _sv = new THREE.Vector3(), _ss = new THREE.Vector3();
  function makeSmallBuddha(height, matMain, opt = {}) {
    const H = height;
    const buckets = new Map();
    const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
      _se.set(rx, ry, rz); _sq.setFromEuler(_se);
      _sm.compose(_sv.set(x, y, z), _sq, _ss.set(sx, sy, sz));
      const g = geo.clone(); g.applyMatrix4(_sm);
      if (!buckets.has(mat)) buckets.set(mat, []);
      buckets.get(mat).push(g);
    };
    const S = new THREE.SphereGeometry(1, 14, 10), C = new THREE.CapsuleGeometry(1, 1, 4, 10);
    // 莲座：束腰 + 两重仰莲瓣
    add(new THREE.CylinderGeometry(H * 0.3, H * 0.36, H * 0.08, 16), M.lotusClay, 0, H * 0.04, 0);
    for (let ring = 0; ring < 2; ring++) {
      const n = ring ? 10 : 12, rr = H * (0.33 - ring * 0.055), yy = H * (0.065 + ring * 0.07), ps = H * (0.088 - ring * 0.012);
      for (let i = 0; i < n; i++) {
        const a = (i + ring * 0.5) / n * Math.PI * 2;
        add(S, ring ? M.lotus : M.lotusClay, Math.cos(a) * rr, yy, Math.sin(a) * rr, ps, ps * 0.5, ps * 0.62, 0.55, -a, 0);
      }
    }
    // 结跏趺坐：双腿盘坐与双膝
    add(S, matMain, 0, H * 0.33, H * 0.02, H * 0.36, H * 0.12, H * 0.25);
    for (const sx of [-1, 1]) add(S, matMain, sx * H * 0.27, H * 0.33, H * 0.06, H * 0.16, H * 0.1, H * 0.2);
    // 躯干（宽肩收腰）与双肩
    add(S, matMain, 0, H * 0.55, 0, H * 0.235, H * 0.23, H * 0.17);
    for (const sx of [-1, 1]) add(S, matMain, sx * H * 0.2, H * 0.66, 0, H * 0.115, H * 0.1, H * 0.1);
    // 双臂：上臂下垂，前臂置于膝上
    for (const sx of [-1, 1]) {
      add(C, matMain, sx * H * 0.265, H * 0.565, H * 0.02, H * 0.06, H * 0.1, H * 0.06, 0.15, 0, -sx * 0.28);
      add(C, matMain, sx * H * 0.2, H * 0.425, H * 0.155, H * 0.052, H * 0.09, H * 0.052, 1.25, sx * 0.55, 0);
    }
    // 残存彩绘：腰束（石绿）+ 偏袒右肩斜披（朱红）
    add(new THREE.TorusGeometry(H * 0.21, H * 0.026, 6, 20), M.malachite, 0, H * 0.455, 0, 1, 0.74, 1, Math.PI / 2, 0, 0);
    add(new THREE.TorusGeometry(H * 0.212, H * 0.03, 6, 16, Math.PI * 0.9), M.lotus, -H * 0.005, H * 0.59, 0, 1, 0.72, 1, Math.PI / 2, 0, 0.8);
    // 颈、头、发髻 / 宝冠（主尊金面肉髻）
    add(new THREE.CylinderGeometry(H * 0.045, H * 0.055, H * 0.08, 10), matMain, 0, H * 0.77, 0);
    add(S, opt.goldFace ? M.clayGold : matMain, 0, H * 0.855, H * 0.012, H * 0.105, H * 0.118, H * 0.1);
    add(S, M.hair, 0, H * 0.9, 0, H * 0.108, H * 0.088, H * 0.102);
    if (opt.goldFace) add(S, M.clayGold, 0, H * 0.975, 0, H * 0.045, H * 0.05, H * 0.045);
    else add(new THREE.CylinderGeometry(H * 0.034, H * 0.068, H * 0.06, 10), M.lotusClay, 0, H * 0.972, 0);
    S.dispose(); C.dispose();
    const grp = new THREE.Group();
    for (const [mat, list] of buckets) {
      const merged = list.length === 1 ? list[0] : mergeGeometries(list, false);
      if (list.length > 1) list.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      grp.add(mesh);
    }
    return grp;
  }

  for (let li = 1; li <= 4; li++) {
    const lv = LEVELS[li];
    const layer = 'f' + (li + 1);
    const fy = lv.floorY, a = lv.apothem, bodyH = lv.bodyH, bodyTop = fy + bodyH;
    const aInner = a * 0.58;
    // 楼板
    setAtom(layer, 'interior', 'floor');
    const fl = new THREE.Mesh(octDiskGeo(a - 0.22, fy + 0.035, 0.07, true), M.woodFloor);
    fl.receiveShadow = true; g.add(fl);
    // 顶棚（平棊木天花，封住檐下瓦面仰视，形成完整室内）
    const ceilM = new THREE.Mesh(octDiskGeo(a - 0.2, bodyTop + 0.02, 0.5, false), M.ceilingWood);
    ceilM.receiveShadow = false; g.add(ceilM);
    // 天花周圈压条
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      addBox(g, M.beam, (a - 0.3) * TAN22 * 2, 0.2, 0.22, ang, a - 0.32, 0, bodyTop - 0.08, { cast: false });
    }
    // 内圈柱 8 根
    setAtom(layer, 'column', 'inner');
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4, R = aInner * SEC22;
      addColumn(Math.sin(ang) * R, Math.cos(ang) * R, fy + 0.04, bodyH - 0.04, 0.3);
    }
    // 内圈额枋 + 放射梁
    setAtom(layer, 'interior', 'beam');
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      addBox(g, M.beam, aInner * TAN22 * 2, 0.24, 0.22, ang, aInner, 0, bodyTop - 0.16);
      addRadialBeam(g, M.beam, ang, aInner, a - 0.15, bodyTop - 0.2, 0.22, 0.26);
    }
    // 中心佛坛与造像（白粉彩塑：主尊 + 胁侍 / 四方佛 / 八大菩萨，示意性）
    setAtom(layer, 'interior', 'shrine');
    const st = new THREE.Group(); st.position.set(0, fy + 0.05, 0); g.add(st);
    const height = li === 4 ? 3.5 : li === 3 ? 2.9 : li === 2 ? 3.0 : 2.9;
    const statueH = height * 0.74;
    const plH = li === 4 ? 0.6 : 0.44;
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.48, height * 0.52, plH, li === 2 ? 8 : 16), M.frameRed);
    plinth.position.y = plH / 2; plinth.castShadow = true; plinth.receiveShadow = true; st.add(plinth);
    const plinthCap = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.5, height * 0.5, 0.07, li === 2 ? 8 : 16), M.clayPale);
    plinthCap.position.y = plH + 0.035; st.add(plinthCap);
    const sb = makeSmallBuddha(statueH, M.clayPale, { goldFace: li === 4 });
    sb.position.y = plH + 0.07; st.add(sb);
    // 胁侍 / 菩萨 / 四方佛（围绕坛座，面向坛心）
    const nAtt = li === 4 ? 8 : li === 3 ? 4 : li === 2 ? 4 : 5;
    for (let k = 0; k < nAtt; k++) {
      const ang = (k / nAtt) * Math.PI * 2 + (li === 4 ? 0.2 : 0) + (li === 1 ? Math.PI / nAtt : 0);
      const rr = li === 4 ? 2.25 : 1.72;
      const small = makeSmallBuddha(statueH * (li === 1 ? 0.5 : 0.44), M.clayPale, {});
      small.position.set(Math.sin(ang) * rr, 0.02, Math.cos(ang) * rr);
      small.rotation.y = ang + Math.PI;
      st.add(small);
    }
    // 各层明层补光（随 fx 组，不随爆炸移动）
    {
      const Lf = new THREE.PointLight(0xffe6c8, 8, Math.max(16, a * 2.6), 2.0);
      Lf.position.set(0, fy + Math.min(2.3, bodyH * 0.68), a * 0.12 + 0.4);
      g.add(Lf);
      lights['upper' + li] = Lf;
    }
    // 标签锚点
    cutLabels.push({ type: 'ming', level: li + 1, label: `${['一', '二', '三', '四', '五'][li]}层明层`, sub: ['', '一佛二菩萨 · 方形坛座', '四方佛 · 八角坛座', '释迦与文殊普贤 · 辽塑', '毗卢遮那佛与八大菩萨'][li], anchor: new THREE.Vector3(0, fy + bodyH * 0.52, a * 0.35) });
  }
  // 一层标签
  cutLabels.push({ type: 'ming', level: 1, label: '一层明层', sub: '释迦牟尼坐像 · 通高约 11 米', anchor: new THREE.Vector3(0, FY + 5.4, 4.2) });
  cutLabels.push({ type: 'base', label: '台基', sub: '下层方台 40 m · 上层八角对边 35.47 m', anchor: new THREE.Vector3(-23.5, 7.6, 10.5) });

  // 暗层斜撑（一至四层平座暗层）
  for (let n = 1; n <= 4; n++) {
    const layer = 'f' + (n + 1);
    setAtom(layer, 'dark', 'brace');
    const aOut = LEVELS[n].apothem + 0.18; // 上一层檐柱圈
    const aIn = aOut * 0.6;
    const y1 = LEVELS[n].floorY - 0.28;
    const y0 = y1 - 1.35;
    const R_out = aOut * SEC22, R_in = aIn * SEC22;
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const halfO = aOut * TAN22, halfI = aIn * TAN22;
      const sA = halfO * 0.82, sB = halfI * 0.82;
      const oL0 = facePoint(ang, aOut, -sA, y0), oR0 = facePoint(ang, aOut, sA, y0);
      const oL1 = facePoint(ang, aOut, -sA, y1), oR1 = facePoint(ang, aOut, sA, y1);
      // 外圈交叉斜撑
      addBrace(oL0, oR1, 0.09); addBrace(oR0, oL1, 0.09);
      // 内圈交叉斜撑
      const iL0 = facePoint(ang, aIn, -sB, y0), iR0 = facePoint(ang, aIn, sB, y0);
      const iL1 = facePoint(ang, aIn, -sB, y1), iR1 = facePoint(ang, aIn, sB, y1);
      addBrace(iL0, iR1, 0.075); addBrace(iR0, iL1, 0.075);
      // 内外圈之间的斜撑（梅花状）
      addBrace(facePoint(ang, aIn, -sB, y0), facePoint(ang, aOut, 0, y1), 0.075);
      addBrace(facePoint(ang, aIn, sB, y0), facePoint(ang, aOut, 0, y1), 0.075);
      addBrace(facePoint(ang, aOut, -sA * 0.8, y0), facePoint(ang, aIn, 0, y1), 0.075);
      addBrace(facePoint(ang, aOut, sA * 0.8, y0), facePoint(ang, aIn, 0, y1), 0.075);
    }
    // 暗层立柱（内外圈短柱）
    setAtom(layer, 'dark', 'column');
    for (let k = 0; k < 8; k++) {
      const ang = (k + 0.5) * Math.PI / 4;
      addColumn(Math.sin(ang) * R_out, Math.cos(ang) * R_out, y0, y1 - y0, 0.26);
      addColumn(Math.sin(ang) * R_in, Math.cos(ang) * R_in, y0, y1 - y0, 0.24);
    }
    const anSubs = ['二层平座 · 藻井穿层', '三层平座 · 斜撑成网', '四层平座 · 叉柱咬合', '五层平座 · 两跳五铺作'];
    cutLabels.push({ type: 'an', level: n, label: `暗层 · ${['一', '二', '三', '四'][n - 1]}`, sub: anSubs[n - 1], anchor: new THREE.Vector3(0, (y0 + y1) / 2, aOut * 0.6) });
  }
  // 暗层斜撑实例化（按原子分组）
  {
    const geo = new THREE.CylinderGeometry(1, 1, 1, 6, 1); geo.rotateX(Math.PI / 2);
    for (const bk of braceBuckets.values()) {
      const im = new THREE.InstancedMesh(geo, M.bracketAged, bk.mats.length);
      const secs = [];
      bk.mats.forEach((m, i) => {
        im.setMatrixAt(i, m);
        im.setColorAt(i, _c.setRGB(bk.tints[i], bk.tints[i] * 0.95, bk.tints[i] * 0.9));
        secs.push(secOf(m));
      });
      im.castShadow = false; im.receiveShadow = true;
      kit.registerInst(im, bk.mats, secs);
      bk.atom.group.add(im);
    }
  }

  // 初始更新
  let cutawayOn = false;
  function setCutaway(on) {
    cutawayOn = on;
  }
  function update(t, dt) {
    const fl = 1 + Math.sin(t * 7.3) * 0.04 + Math.sin(t * 13.7) * 0.025;
    if (lights.altar) lights.altar.intensity = (cutawayOn ? 14 : 12) * fl;
    if (lights.urna) lights.urna.intensity = 1.05 + Math.sin(t * 3.1) * 0.14;
  }

  return { group: null, lights, cutLabels, setCutaway, update };
}
