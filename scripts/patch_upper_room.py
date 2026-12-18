# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

# ---------- interior.js ----------
p = base / 'src' / 'interior.js'
s = p.read_text(encoding='utf-8')

def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

rep("""    const head = new THREE.Mesh(new THREE.SphereGeometry(height * 0.105, 16, 12), M.goldBright);""",
    """    const head = new THREE.Mesh(new THREE.SphereGeometry(height * 0.105, 16, 12), M.gold);""", 'small buddha head tone')

rep("""    const fl = new THREE.Mesh(octDiskGeo(a - 0.22, fy + 0.035, 0.07, true), M.woodFloor);
    fl.receiveShadow = true; g.add(fl);""",
"""    const fl = new THREE.Mesh(octDiskGeo(a - 0.22, fy + 0.035, 0.07, true), M.woodFloor);
    fl.receiveShadow = true; g.add(fl);
    // 顶棚（平棊木天花，封住檐下瓦面仰视，形成完整室内）
    const ceilM = new THREE.Mesh(octDiskGeo(a - 0.2, bodyTop + 0.02, 0.5, false), M.ceilingWood);
    ceilM.receiveShadow = false; g.add(ceilM);
    // 天花周圈压条
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      addBox(g, M.beam, (a - 0.3) * TAN22 * 2, 0.2, 0.22, ang, a - 0.32, 0, bodyTop - 0.08, { cast: false });
    }""", 'upper ceiling')

rep("""      const Lf = new THREE.PointLight(0xffe6c8, 24, Math.max(16, a * 2.6), 2.0);
      Lf.position.set(0, fy + Math.min(2.7, bodyH * 0.74), 0);""",
"""      const Lf = new THREE.PointLight(0xffe6c8, 15, Math.max(16, a * 2.6), 2.0);
      Lf.position.set(0, fy + bodyH - 0.5, Math.round(a * 0.1) / 10 + 0.8);""", 'upper light position')

p.write_text(s, encoding='utf-8')

# ---------- main.js ----------
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
rep("  for (let li = 1; li <= 4; li++) { const L = pagoda.interior.lights['upper' + li]; if (L) L.intensity = 26 + nf * 14; }",
    "  for (let li = 1; li <= 4; li++) { const L = pagoda.interior.lights['upper' + li]; if (L) L.intensity = 15 + nf * 11; }", 'upper light loop')
rep("  if (zone === 'balcony') return { x: 0, z: u.a + 0.55, h: u.fy, yaw: Math.PI, pitch: -0.24 };",
    "  if (zone === 'balcony') return { x: 0, z: u.a + 0.22, h: u.fy, yaw: Math.PI, pitch: -0.19 };", 'balcony spawn')
p.write_text(s, encoding='utf-8')

# ---------- index.html note ----------
p = base / 'index.html'
s = p.read_text(encoding='utf-8')
rep("""    <div class="fp-note">现仅开放一层 · 二层以上不可登临</div>""",
    """    <div class="fp-note">可登临一至五层 · 各层平座可俯瞰 · 二层以上造像为示意</div>""", 'fp-note')
p.write_text(s, encoding='utf-8')
