# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'environment.js'
s = p.read_text(encoding='utf-8')

def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

rep("  // ---------------- 院墙 ----------------",
    "  // ---------------- 城外城镇（灰瓦坡顶民居 + 少量现代楼，对照航拍） ----------------\n  buildTown(scene, M);\n\n  // ---------------- 院墙 ----------------", 'call buildTown')

town = r'''

// ---------------------------------------------------------------------------
// 城外城镇：应县县城低层灰瓦民居（实例化坡顶）与远处现代楼房
// 对照航拍：塔被成片灰瓦院落与街巷围绕，南向中轴道路直通山门
// ---------------------------------------------------------------------------
function buildTown(scene, M) {
  const rnd = (() => { let s = 20261216; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  // 城镇地面（压实土 / 街巷底色），覆盖近处农田纹理
  const groundMat = new THREE.MeshStandardMaterial({ color: '#8b877c', roughness: 1.0, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(270, 56), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.045, -4); ground.receiveShadow = false;
  scene.add(ground);

  // ---- 民居：悬山/硬山双坡顶 ----
  // 屋身单位盒（底在 y=0）
  const bodyGeo = new THREE.BoxGeometry(1, 1, 1); bodyGeo.translate(0, 0.5, 0);
  // 双坡屋顶单位几何：x 为长向，脊沿 x，檐口在 z=±0.5、y=0，脊 y=0.5
  const rg = (() => {
    const pos = [], idx = [], uv = [];
    const A = [-0.5, 0, -0.5], B = [0.5, 0, -0.5], C = [0.5, 0, 0.5], D = [-0.5, 0, 0.5];
    const R1 = [-0.5, 0.5, 0], R2 = [0.5, 0.5, 0];
    const quad = (p0, p1, p2, p3) => { const b = pos.length / 3; for (const p of [p0, p1, p2, p3]) { pos.push(p[0], p[1], p[2]); uv.push(p[0] + 0.5, p[2] + 0.5); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const tri = (p0, p1, p2) => { const b = pos.length / 3; for (const p of [p0, p1, p2]) { pos.push(p[0], p[1], p[2]); uv.push(p[0] + 0.5, p[1]); } idx.push(b, b + 1, b + 2); };
    quad(D, C, R2, R1); // 南坡
    quad(B, A, R1, R2); // 北坡
    tri(C, B, R2); tri(A, D, R1); // 两山面
    // 屋脊
    const b = pos.length / 3;
    pos.push(-0.53, 0.5, 0, 0.53, 0.5, 0, 0.53, 0.56, 0, -0.53, 0.56, 0); uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3, b + 2, b + 1, b, b + 3, b + 2, b);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  })();

  const houses = [];
  const used = new Set();
  let tries = 0;
  while (houses.length < 620 && tries < 12000) {
    tries++;
    const ang = rnd() * Math.PI * 2;
    const rad = 61 + Math.pow(rnd(), 0.82) * 200;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    // 寺院范围缓冲（墙外 10 m）
    if (Math.abs(x) < 57 && z > -61 && z < 57) continue;
    // 南向中轴道路留白
    if (Math.abs(x) < 11 && z > 40) continue;
    // 13 m 网格：每格至多一户，留出街巷
    const gx = Math.round(x / 13), gz = Math.round(z / 13);
    const key = gx + ',' + gz;
    if (used.has(key)) continue;
    used.add(key);
    const flip = rnd() > 0.5;
    const w = 7.6 + rnd() * 5.0, d = 5.0 + rnd() * 2.6, h = 2.7 + rnd() * 1.5;
    houses.push({
      x: x + (rnd() - 0.5) * 2.4, z: z + (rnd() - 0.5) * 2.4,
      w: flip ? d : w, d: flip ? w : d, h,
      ry: (rnd() - 0.5) * 0.12 + (rnd() > 0.86 ? 0.35 : 0),
      roofH: 1.5 + rnd() * 0.8, tone: rnd(), kind: rnd(),
    });
  }
  const n = houses.length;
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, metalness: 0 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, metalness: 0.02 });
  const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, n);
  const roofs = new THREE.InstancedMesh(rg, roofMat, n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  const wallCols = ['#b3a794', '#a69a88', '#bdb3a1', '#9c958b', '#c4b8a2', '#a99884', '#b0a08c'];
  const roofCols = ['#6b6d70', '#77797c', '#5e626b', '#84817b', '#565a63', '#7f7c76', '#9a6a52', '#6f7478'];
  houses.forEach((hs, i) => {
    e.set(0, hs.ry, 0, 'YXZ'); q.setFromEuler(e);
    m4.compose(v.set(hs.x, 0, hs.z), q, sc.set(hs.w, hs.h, hs.d));
    bodies.setMatrixAt(i, m4);
    col.set(wallCols[Math.floor(hs.tone * wallCols.length) % wallCols.length]).multiplyScalar(0.9 + (hs.kind * 0.2));
    bodies.setColorAt(i, col);
    m4.compose(v.set(hs.x, hs.h - 0.02, hs.z), q, sc.set(hs.w + 0.7, hs.roofH, hs.d + 0.75));
    roofs.setMatrixAt(i, m4);
    col.set(roofCols[Math.floor(hs.kind * 997 % roofCols.length)]).multiplyScalar(0.86 + hs.tone * 0.26);
    roofs.setColorAt(i, col);
  });
  bodies.instanceMatrix.needsUpdate = true; roofs.instanceMatrix.needsUpdate = true;
  if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  if (roofs.instanceColor) roofs.instanceColor.needsUpdate = true;
  bodies.castShadow = false; bodies.receiveShadow = false; roofs.castShadow = false; roofs.receiveShadow = false;
  scene.add(bodies, roofs);

  // ---- 远处现代楼房（平顶，灰白 / 米色体块，受雾淡化） ----
  const mods = [];
  for (let i = 0; i < 34; i++) {
    const ang = rnd() * Math.PI * 2, rad = 190 + rnd() * 150;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 14 + rnd() * 18, d: 10 + rnd() * 12, h: 9 + rnd() * 20, tone: rnd() });
  }
  const boxGeo = new THREE.BoxGeometry(1, 1, 1); boxGeo.translate(0, 0.5, 0);
  const modMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 });
  const modsIm = new THREE.InstancedMesh(boxGeo, modMat, mods.length);
  const modCols = ['#c8c2b6', '#b9b6b0', '#d3c9b6', '#aeb2b8', '#c9b8a6'];
  mods.forEach((b, i) => {
    m4.compose(v.set(b.x, 0, b.z), q.identity(), sc.set(b.w, b.h, b.d));
    modsIm.setMatrixAt(i, m4);
    modsIm.setColorAt(i, col.set(modCols[Math.floor(b.tone * modCols.length) % modCols.length]).multiplyScalar(0.86 + rnd() * 0.2));
  });
  modsIm.instanceMatrix.needsUpdate = true; if (modsIm.instanceColor) modsIm.instanceColor.needsUpdate = true;
  modsIm.castShadow = false; modsIm.receiveShadow = false;
  scene.add(modsIm);

  // ---- 南向进香道路延伸至城外街巷 ----
  const roadMat = new THREE.MeshStandardMaterial({ color: '#958e80', roughness: 1 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 150), roadMat);
  road.rotation.x = -Math.PI / 2; road.position.set(0, -0.035, 160); road.receiveShadow = false; scene.add(road);
  const roadMat2 = new THREE.MeshStandardMaterial({ color: '#8e8a80', roughness: 1 });
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(420, 6.2), roadMat2);
  cross.rotation.x = -Math.PI / 2; cross.position.set(0, -0.038, 128); cross.receiveShadow = false; scene.add(cross);
}
'''
# append town builder at end of file
s = s + town
p.write_text(s, encoding='utf-8')
print('environment town appended')
