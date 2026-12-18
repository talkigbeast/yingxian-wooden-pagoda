# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'interior.js'
s = p.read_text(encoding='utf-8')

if "mergeGeometries" not in s:
    a = "import * as THREE from 'three';"
    b = "import * as THREE from 'three';\nimport { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';"
    assert a in s
    s = s.replace(a, b, 1)
    print('import added')

i0 = s.index("  // 简化版小像（二至五层明层用）")
i1 = s.index("  for (let li = 1; li <= 4; li++) {", i0)
new_fn = r'''  // 简化版小像（二至五层明层用）：白粉底彩塑坐像（结跏趺坐、莲座、残彩），非贴金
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

'''
s = s[:i0] + new_fn + s[i1:]
p.write_text(s, encoding='utf-8')
print('statue merged geometry')
