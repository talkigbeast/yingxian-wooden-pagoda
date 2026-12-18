# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

# ---------- interior.js: refine small painted-clay figures ----------
p = base / 'src' / 'interior.js'
s = p.read_text(encoding='utf-8')
a = """    // 躯干（结跏趺坐的宽肩收腰旋转体）
    const body = new THREE.Mesh(new THREE.LatheGeometry([
      [0.0, 0.16], [0.44, 0.19], [0.5, 0.28], [0.4, 0.4], [0.34, 0.5], [0.38, 0.58], [0.44, 0.64], [0.34, 0.7], [0.16, 0.73], [0.1, 0.75],
    ].map(([r, y]) => new THREE.Vector2(r * height, y * height)), 20), matMain);
    body.scale.z = 0.72; body.position.y = height * 0.14; body.castShadow = true; grp.add(body);
    // 袈裟 / 披帛色带（石绿腰束 + 朱红偏袒右肩斜披）
    const sash = new THREE.Mesh(new THREE.TorusGeometry(height * 0.35, height * 0.045, 6, 22), M.malachite);
    sash.rotation.x = Math.PI / 2; sash.position.y = height * 0.5; sash.scale.set(1, 0.78, 1); grp.add(sash);
    const robe = new THREE.Mesh(new THREE.TorusGeometry(height * 0.39, height * 0.055, 6, 22, Math.PI * 1.1), M.lotus);
    robe.rotation.set(Math.PI / 2, 0, 0.5); robe.position.set(0, height * 0.61, height * 0.02); grp.add(robe);
    // 头、发髻、宝冠
    const headMat = opt.goldFace ? M.clayGold : matMain;
    const head = new THREE.Mesh(new THREE.SphereGeometry(height * 0.115, 16, 12), headMat);
    head.position.y = height * 0.85; head.castShadow = true; grp.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(height * 0.085, 12, 8), M.hair);
    hair.position.y = height * 0.925; hair.scale.set(1, 0.82, 1); grp.add(hair);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.06, height * 0.085, height * 0.07, 10), opt.goldFace ? M.clayGold : M.lotusClay);
    crown.position.y = height * 0.985; grp.add(crown);
    return grp;"""
b = """    // 躯干（结跏趺坐的宽肩收腰旋转体）
    const body = new THREE.Mesh(new THREE.LatheGeometry([
      [0.0, 0.16], [0.44, 0.19], [0.5, 0.28], [0.4, 0.4], [0.34, 0.5], [0.38, 0.58], [0.44, 0.64], [0.36, 0.7], [0.17, 0.735], [0.1, 0.75],
    ].map(([r, y]) => new THREE.Vector2(r * height, y * height)), 20), matMain);
    body.scale.z = 0.72; body.position.y = height * 0.14; body.castShadow = true; grp.add(body);
    // 双肩
    for (const sx of [-1, 1]) {
      const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), matMain);
      sh.scale.set(height * 0.125, height * 0.1, height * 0.105);
      sh.position.set(sx * height * 0.15, height * 0.685, 0); grp.add(sh);
    }
    // 残存彩绘：腰束（石绿）+ 偏袒右肩斜披（朱红）
    const sash = new THREE.Mesh(new THREE.TorusGeometry(height * 0.325, height * 0.032, 6, 22), M.malachite);
    sash.rotation.x = Math.PI / 2; sash.position.y = height * 0.505; sash.scale.set(1, 0.72, 1); grp.add(sash);
    const robe = new THREE.Mesh(new THREE.TorusGeometry(height * 0.345, height * 0.036, 6, 20, Math.PI * 0.95), M.lotus);
    robe.rotation.set(Math.PI / 2, 0, 0.72); robe.position.set(-height * 0.01, height * 0.61, 0.005); robe.scale.set(1, 0.72, 1); grp.add(robe);
    // 头、发髻、宝冠
    const headMat = opt.goldFace ? M.clayGold : matMain;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.05, height * 0.06, height * 0.07, 10), matMain);
    neck.position.y = height * 0.765; grp.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(height * 0.112, 16, 12), headMat);
    head.position.y = height * 0.845; head.scale.set(0.94, 1.04, 0.94); head.castShadow = true; grp.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(height * 0.084, 12, 8), M.hair);
    hair.position.y = height * 0.918; hair.scale.set(1, 0.78, 1); grp.add(hair);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.045, height * 0.076, height * 0.075, 10), opt.goldFace ? M.clayGold : M.lotusClay);
    crown.position.y = height * 0.975; grp.add(crown);
    return grp;"""
assert a in s
s = s.replace(a, b, 1)
a = "      const Lf = new THREE.PointLight(0xffe6c8, 11, Math.max(16, a * 2.6), 2.0);\n      Lf.position.set(0, fy + bodyH - 0.5, Math.round(a * 0.1) / 10 + 0.8);"
b = "      const Lf = new THREE.PointLight(0xffe6c8, 9, Math.max(16, a * 2.6), 2.0);\n      Lf.position.set(0, fy + Math.min(2.3, bodyH * 0.68), a * 0.12 + 0.4);"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('statue refined')

# ---------- main.js: balcony spawn & upper light loop ----------
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
a = "  if (zone === 'balcony') return { x: 0, z: u.a + 0.22, h: u.fy, yaw: Math.PI, pitch: -0.17 };"
if a not in s:
    a = "  if (zone === 'balcony') return { x: 0, z: u.a + 0.22, h: u.fy, yaw: Math.PI, pitch: -0.19 };"
assert a in s
s = s.replace(a, "  if (zone === 'balcony') return { x: 0, z: u.a + 0.46, h: u.fy, yaw: Math.PI, pitch: -0.15 };", 1)
s = s.replace("if (L) L.intensity = 11 + nf * 9; }", "if (L) L.intensity = 9 + nf * 8; }")
p.write_text(s, encoding='utf-8')
print('main spawn/light tuned')

# ---------- environment.js: smaller modern blocks further away ----------
p = base / 'src' / 'environment.js'
s = p.read_text(encoding='utf-8')
a = """    const ang = rnd() * Math.PI * 2, rad = 292 + rnd() * 96;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 16 + rnd() * 16, d: 11 + rnd() * 10, h: 7 + rnd() * 8, tone: rnd() });"""
b = """    const ang = rnd() * Math.PI * 2, rad = 300 + rnd() * 110;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 15 + rnd() * 14, d: 10 + rnd() * 9, h: 5.5 + rnd() * 6.5, tone: rnd() });"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('modern blocks tuned')
