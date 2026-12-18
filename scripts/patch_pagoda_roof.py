# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')
NL = chr(10)

def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

# ---------- 1) roof face: ribbed tile geometry ----------
rep(
"""    const R = 12, S = 18;
    const pos = [], uv = [], idx = [];""",
"""    const nRibs = Math.max(8, Math.round((cfg.aOut * TAN22 * 2) / 0.42)); // 筒瓦垄数
    const R = 16, S = nRibs * 4;
    const pos = [], uv = [], idx = [];""", 'roof grid')

rep(
"""        const q = -1 + (2 * k) / S;
        const s = q * half;
        const y = yBase + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 1.7);
        const flare = cfg.lift * 0.14 * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 2.0);
        const aa = a + flare;
        pos.push(nDirX * aa + sDirX * s, y, nDirZ * aa + sDirZ * s);
        uv.push(q * (halfOut / uScale), v);""",
"""        const q = -1 + (2 * k) / S;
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
        uv.push(((q + 1) / 2) * nRibs / 8, v);""", 'roof ribs')

# ---------- 2) tile caps + drip tiles ----------
rep(
"""    // ---- 瓦当（圆形瓦头）+ 滴水 ----
    {
      kit.set(layer, 'roof', 'tileend', ringKey);
      const n = Math.max(12, Math.round(sideLenOut / 0.38));
      for (let k = 0; k < n; k++) {
        const q = -0.985 + (1.97 * (k + 0.5)) / n;
        const s = q * halfO;
        const yy = cfg.yEave + 0.045 + cfg.lift * Math.pow(Math.abs(q), 6);
        const aa = cfg.aOut + 0.045 + cfg.lift * 0.22 * Math.pow(Math.abs(q), 6);
        const x = Math.sin(ang) * aa + Math.cos(ang) * s;
        const z = Math.cos(ang) * aa - Math.sin(ang) * s;
        const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ang);
        const m = new THREE.Matrix4().compose(new THREE.Vector3(x, yy, z), qy, new THREE.Vector3(0.068, 0.068, 0.12));
        tileEndList.push({ m, tint: 0.8 + rnd() * 0.18, a: kit.cur });
        const md = new THREE.Matrix4().compose(new THREE.Vector3(x - Math.sin(ang) * 0.05, yy - 0.13, z - Math.cos(ang) * 0.05), qy, new THREE.Vector3(0.095, 0.06, 0.16));
        tileDripList.push({ m: md, a: kit.cur });
      }
    }""",
"""    // ---- 瓦当（圆盘形瓦头，位于筒瓦垄端）+ 滴水（如意形垂片，位于板瓦沟槽）----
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
        const m = new THREE.Matrix4().compose(new THREE.Vector3(x, yy, z), qe, new THREE.Vector3(0.245, 0.245, 1));
        tileEndList.push({ m, tint: 0.84 + rnd() * 0.18, a: kit.cur });
        if (k < nRibs - 1) {
          const qv = -1 + (k + 1) * 2 / nRibs;
          const sv = qv * halfO;
          const yv = cfg.yEave - 0.072 + cfg.lift * Math.pow(Math.abs(qv), 6);
          const av = cfg.aOut - 0.04 + cfg.lift * 0.14 * Math.pow(Math.abs(qv), 6);
          const xv = Math.sin(ang) * av + Math.cos(ang) * sv;
          const zv = Math.cos(ang) * av - Math.sin(ang) * sv;
          eul.set(0.25, ang, 0, 'YXZ'); qd.setFromEuler(eul);
          const md = new THREE.Matrix4().compose(new THREE.Vector3(xv, yv, zv), qd, new THREE.Vector3(0.215, 0.2, 1));
          tileDripList.push({ m: md, tint: 0.8 + rnd() * 0.18, a: kit.cur });
        }
      }
    }""", 'tile caps/drips')

# ---------- 3) fly rafters ----------
rep(
"""        const m = new THREE.Matrix4().compose(p0.clone().add(p1).multiplyScalar(0.5), quat, new THREE.Vector3(0.052, 0.052, len + 0.25));
        rafterList.push({ m, tint: 0.82 + rnd() * 0.32, a: kit.cur });
      }""",
"""        const m = new THREE.Matrix4().compose(p0.clone().add(p1).multiplyScalar(0.5), quat, new THREE.Vector3(0.052, 0.052, len + 0.25));
        rafterList.push({ m, tint: 0.82 + rnd() * 0.32, a: kit.cur });
        // 飞椽：压在檐椽之上的方形短椽，檐口一段外挑
        const flyAt = (tt, dy) => {
          const aa = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, tt) * 1.012;
          const ss = q * aa * TAN22;
          return new THREE.Vector3(
            Math.sin(ang) * aa + Math.cos(ang) * ss,
            cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(tt, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - tt, 1.7) + dy,
            Math.cos(ang) * aa - Math.sin(ang) * ss,
          );
        };
        const fa = flyAt(0.002, -0.07), fb = flyAt(0.2, -0.066);
        const fdir = fb.clone().sub(fa), flen = fdir.length();
        const fquat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), fdir.normalize());
        const fm = new THREE.Matrix4().compose(fa.clone().add(fb).multiplyScalar(0.5), fquat, new THREE.Vector3(0.078, 0.088, flen + 0.1));
        feiList.push({ m: fm, tint: 0.88 + rnd() * 0.24, a: kit.cur });
      }""", 'fly rafters')

rep(
"""      const n = Math.max(10, Math.round(sideLenOut / 0.34));
      const t0 = 0.02, t1 = 0.4;""",
"""      const n = nRibs;
      const t0 = 0.02, t1 = 0.4;""", 'rafter count')

rep(
"""  const rafterList = []; // {m, tint, a}
  const tileEndList = []; // {m, tint, a}
  const tileDripList = []; // {m, a}""",
"""  const rafterList = []; // {m, tint, a}
  const feiList = []; // 飞椽 {m, tint, a}
  const tileEndList = []; // {m, tint, a}
  const tileDripList = []; // {m, tint, a}""", 'lists')

# ---------- 4) finalize: instancing ----------
rep(
"""    // 瓦当
    {
      const geo = new THREE.CylinderGeometry(1, 1, 1, 10, 1); geo.rotateX(Math.PI / 2);
      instByAtom(tileEndList, geo, M.tileEnd, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.98, r.tint * 0.93] });
    }
    // 滴水
    instByAtom(tileDripList, unitBox(), M.tileEndShadow, { cast: false, receive: false });
    // 勾栏棂条 + 角饰
    instByAtom(balusterList, unitBox(), M.railing, { cast: true, receive: true, filter: (b) => !b.finial });
    instByAtom(balusterList, new THREE.SphereGeometry(0.5, 10, 8), M.railing, { cast: true, receive: true, filter: (b) => !!b.finial });""",
"""    // 飞椽（方形短椽，压在檐椽之上）
    instByAtom(feiList, unitBox(), M.railing, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.94, r.tint * 0.88] });
    // 瓦当（圆盘浮雕）
    instByAtom(tileEndList, unitPlaneGeo, M.tileCap, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.99, r.tint * 0.96] });
    // 滴水（如意形垂片）
    instByAtom(tileDripList, unitPlaneGeo, M.tileDrip, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.99, r.tint * 0.96] });
    // 勾栏角饰宝珠
    instByAtom(balusterList, new THREE.SphereGeometry(0.5, 10, 8), M.railing, { cast: true, receive: true, filter: (b) => !!b.finial });""", 'finalize tiles')

rep(
"""    stats: { bracketInstances: root.userData.bracketInstances, columns: columnList.length, bells: bellList.length, tileEnds: tileEndList.length, rafters: rafterList.length, atoms: kit.atoms.size },""",
"""    stats: { bracketInstances: root.userData.bracketInstances, columns: columnList.length, bells: bellList.length, tileEnds: tileEndList.length, tileDrips: tileDripList.length, rafters: rafterList.length, feiRafters: feiList.length, atoms: kit.atoms.size },""", 'stats')

# ---------- 5) railing panels + post caps ----------
rep(
"""      // 立柱（每面 4 根，角柱略高）
      const bays = [0, 1, 2, 3];
      for (let bi = 0; bi < bays.length; bi++) {
        const s = -half + (2 * half) * bays[bi] / 3;
        const isCorner = bi === 0 || bi === 3;
        addBox(sector, M.railing, 0.15, isCorner ? 1.26 : 1.02, 0.15, ang, aRail, Math.sign(s) * Math.min(Math.abs(s), half - 0.07), y0 + (isCorner ? 0.63 : 0.51));
      }
      for (let k = 1; k < 3; k++) {
        const s = -half + (2 * half) * k / 3;
        addBox(sector, M.railing, 0.11, 0.92, 0.11, ang, aRail, s, y0 + 0.55);
      }
      // 栏板棂条（竖向细条）
      const nBars = Math.round(L / 0.27);
      for (let k = 0; k < nBars; k++) {
        const s = -L / 2 + (L * (k + 0.5)) / nBars;
        // 跳过立柱位置
        if (bays.some((bb) => Math.abs(s - (-half + (2 * half) * bb / 3)) < 0.13)) continue;
        const m = new THREE.Matrix4().compose(
          facePoint(ang, aRail, s, y0 + 0.43, new THREE.Vector3()),
          new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ang),
          new THREE.Vector3(0.045, 0.44, 0.05),
        );
        balusterList.push({ m, a: kit.cur });
      }""",
"""      // 立柱（每面 4 根，角柱略高）+ 蜀柱头小斗
      const bays = [0, 1, 2, 3];
      for (let bi = 0; bi < bays.length; bi++) {
        const s = -half + (2 * half) * bays[bi] / 3;
        const isCorner = bi === 0 || bi === 3;
        const sp = Math.sign(s) * Math.min(Math.abs(s), half - 0.07);
        addBox(sector, M.railing, isCorner ? 0.16 : 0.13, isCorner ? 1.3 : 1.0, 0.15, ang, aRail, sp, y0 + (isCorner ? 0.65 : 0.5));
        if (!isCorner) {
          addBox(sector, M.bracketPale, 0.2, 0.075, 0.18, ang, aRail, sp, y0 + 1.045, { cast: false });
          addBox(sector, M.bracketPale, 0.12, 0.07, 0.12, ang, aRail, sp, y0 + 1.115, { cast: false });
        }
      }
      // 华板（盆唇与地栿之间的彩画栏板，三间各一）
      const bayW2 = (2 * half) / 3;
      for (let b = 0; b < 3; b++) {
        const sc = -half + bayW2 * (b + 0.5);
        addPlane(sector, M.railingPanel, bayW2 - 0.2, 0.43, ang, aRail - 0.02, sc, y0 + 0.42, { cast: false });
        addBox(sector, M.railing, bayW2 - 0.16, 0.045, 0.075, ang, aRail - 0.015, sc, y0 + 0.665, { cast: false });
        addBox(sector, M.railing, bayW2 - 0.16, 0.045, 0.075, ang, aRail - 0.015, sc, y0 + 0.175, { cast: false });
      }""", 'railing panels')

# ---------- 6) open the cardinal lattice doors on upper storeys ----------
rep(
"""        if (isCenter) {
          const doorH = bodyH - 0.52;
          const mat = f % 2 === 0 ? M.latticeDoor4 : M.latticeDoor2;
          kit.set(layer, 'wall', 'lattice');
          addPlane(sector, mat, w, doorH, ang, a + 0.065, s, floorY + 0.16 + doorH / 2);
          kit.set(layer, 'wall', 'body');""",
"""        if (isCenter) {
          const doorH = bodyH - 0.52;
          const mat = f % 2 === 0 ? M.latticeDoor4 : M.latticeDoor2;
          kit.set(layer, 'wall', 'lattice');
          if (f % 2 === 0) {
            // 四正向外开格扇门：双扇敞开约 112°，可由此步入平座回廊
            const leafW = w / 2;
            const theta = 1.95;
            for (const side of [-1, 1]) {
              const hinge = facePoint(ang, a + 0.075, side * w / 2, floorY + 0.16 + doorH / 2, new THREE.Vector3());
              const ry = ang + side * theta;
              const dirS = side === 1 ? -1 : 1;
              const cx = hinge.x + dirS * (leafW / 2) * Math.cos(ry);
              const cz = hinge.z - dirS * (leafW / 2) * Math.sin(ry);
              const leaf = new THREE.Mesh(unitPlaneGeo, mat);
              leaf.scale.set(leafW, doorH, 1);
              leaf.position.set(cx, hinge.y, cz);
              leaf.rotation.y = ry;
              leaf.castShadow = true; leaf.receiveShadow = true;
              sector.add(leaf);
              addBox(sector, M.beam, 0.09, doorH + 0.06, 0.09, ang, a + 0.075, side * (w / 2 - 0.02), floorY + 0.16 + doorH / 2, { cast: false });
            }
          } else {
            addPlane(sector, mat, w, doorH, ang, a + 0.065, s, floorY + 0.16 + doorH / 2);
          }
          kit.set(layer, 'wall', 'body');""", 'open upper doors')

p.write_text(s, encoding='utf-8')
print('pagoda patched')
