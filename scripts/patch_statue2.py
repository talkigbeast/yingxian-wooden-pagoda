# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'interior.js'
s = p.read_text(encoding='utf-8')
i0 = s.index("  // 简化版小像（二至五层明层用）")
i1 = s.index("  for (let li = 1; li <= 4; li++) {", i0)
new_fn = r'''  // 简化版小像（二至五层明层用）：白粉底彩塑坐像（结跏趺坐、莲座、残彩），非贴金
  function makeSmallBuddha(height, matMain, opt = {}) {
    const grp = new THREE.Group();
    const H = height;
    const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); m.castShadow = true; grp.add(m); return m;
    };
    const S = new THREE.SphereGeometry(1, 14, 10), C = new THREE.CapsuleGeometry(1, 1, 4, 10);
    // 莲座：束腰 + 两重仰莲瓣
    add(new THREE.CylinderGeometry(H * 0.3, H * 0.36, H * 0.08, 16), M.lotusClay, 0, H * 0.04, 0);
    for (let ring = 0; ring < 2; ring++) {
      const n = 12, rr = H * (0.33 - ring * 0.055), yy = H * (0.065 + ring * 0.07), ps = H * (0.088 - ring * 0.012);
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
    // 双臂：上臂下垂，前臂置于膝上（禅定 / 施无畏意向）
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
    return grp;
  }

'''
s = s[:i0] + new_fn + s[i1:]

a = """    const height = li === 4 ? 3.1 : li === 3 ? 2.5 : li === 2 ? 2.7 : 2.6;
    const statueH = height * 0.7;
    const plH = li === 4 ? 0.6 : 0.42;"""
b = """    const height = li === 4 ? 3.5 : li === 3 ? 2.9 : li === 2 ? 3.0 : 2.9;
    const statueH = height * 0.74;
    const plH = li === 4 ? 0.6 : 0.44;"""
assert a in s
s = s.replace(a, b, 1)
a = "      const small = makeSmallBuddha(statueH * (li === 1 ? 0.46 : 0.42), M.clayPale, {});"
b = "      const small = makeSmallBuddha(statueH * (li === 1 ? 0.5 : 0.44), M.clayPale, {});"
assert a in s
s = s.replace(a, b, 1)
a = "      const Lf = new THREE.PointLight(0xffe6c8, 9, Math.max(16, a * 2.6), 2.0);"
b = "      const Lf = new THREE.PointLight(0xffe6c8, 8, Math.max(16, a * 2.6), 2.0);"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('interior statues v2')

p = base / 'src' / 'materials.js'
s = p.read_text(encoding='utf-8')
a = "  M.clayPale = std({ color: '#b6ad9d', roughness: 0.88, metalness: 0.0 });"
b = "  M.clayPale = std({ color: '#a59c8d', roughness: 0.9, metalness: 0.0 });"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')

p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
s = s.replace("if (L) L.intensity = 9 + nf * 8; }", "if (L) L.intensity = 8 + nf * 7; }")
p.write_text(s, encoding='utf-8')
print('done')
