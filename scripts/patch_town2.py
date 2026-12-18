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

rep("""  const groundMat = new THREE.MeshStandardMaterial({ color: '#8b877c', roughness: 1.0, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(270, 56), groundMat);""",
"""  const groundMat = new THREE.MeshStandardMaterial({ color: '#7f7c75', roughness: 1.0, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(285, 56), groundMat);""", 'ground')

rep("""  while (houses.length < 620 && tries < 12000) {
    tries++;
    const ang = rnd() * Math.PI * 2;
    const rad = 61 + Math.pow(rnd(), 0.82) * 200;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;""",
"""  while (houses.length < 1020 && tries < 40000) {
    tries++;
    const ang = rnd() * Math.PI * 2;
    const rad = Math.sqrt(60 * 60 + rnd() * (252 * 252 - 60 * 60));
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;""", 'sampling')

rep("""    const gx = Math.round(x / 13), gz = Math.round(z / 13);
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
    });""",
"""    const gx = Math.round(x / 10.6), gz = Math.round(z / 10.6);
    const key = gx + ',' + gz;
    if (used.has(key)) continue;
    used.add(key);
    const flip = rnd() > 0.5;
    const w = 8.2 + rnd() * 3.6, d = 5.6 + rnd() * 2.2, h = 2.6 + rnd() * 1.3;
    houses.push({
      x: x + (rnd() - 0.5) * 1.8, z: z + (rnd() - 0.5) * 1.8,
      w: flip ? d : w, d: flip ? w : d, h,
      ry: (rnd() - 0.5) * 0.08 + (rnd() > 0.9 ? 0.3 : 0),
      roofH: 1.65 + rnd() * 0.7, tone: rnd(), kind: rnd(),
    });""", 'houses params')

rep("""  const roofCols = ['#6b6d70', '#77797c', '#5e626b', '#84817b', '#565a63', '#7f7c76', '#9a6a52', '#6f7478'];""",
"""  const roofCols = ['#63666a', '#6e7175', '#585c63', '#767570', '#50545c', '#6f6e69', '#5d6168', '#7a7872', '#686a6d', '#8f6450'];""", 'roof colors')

rep("""  for (let i = 0; i < 34; i++) {
    const ang = rnd() * Math.PI * 2, rad = 190 + rnd() * 150;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 14 + rnd() * 18, d: 10 + rnd() * 12, h: 9 + rnd() * 20, tone: rnd() });
  }""",
"""  for (let i = 0; i < 26; i++) {
    const ang = rnd() * Math.PI * 2, rad = 262 + rnd() * 96;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 15 + rnd() * 18, d: 11 + rnd() * 12, h: 8 + rnd() * 12, tone: rnd() });
  }""", 'modern blocks')

p.write_text(s, encoding='utf-8')
print('town tuned')

# ---------- styles: layer focus above dock, hint margin ----------
p = base / 'styles.css'
s = p.read_text(encoding='utf-8')
a = ".layer-focus {\n  position: absolute; z-index: 21; left: 50%; bottom: 118px;"
b = ".layer-focus {\n  position: absolute; z-index: 21; left: 50%; bottom: 84px;"
assert a in s
s = s.replace(a, b, 1)
if 'margin-bottom: 40px; animation: riseIn 1s ease .95s forwards;' not in s:
    a = "margin-top: 24px; font-size: 12px; color: rgba(244, 235, 220, .6); letter-spacing: .04em; opacity: 0; animation: riseIn 1s ease .95s forwards; }"
    b = "margin-top: 24px; margin-bottom: 40px; font-size: 12px; color: rgba(244, 235, 220, .6); letter-spacing: .04em; opacity: 0; animation: riseIn 1s ease .95s forwards; }"
    assert a in s
    s = s.replace(a, b, 1)
# hide layer strip when hotspot panel open
s += "\nbody:has(.hs-panel.open) .layer-focus { opacity: 0; pointer-events: none; }\n"
p.write_text(s, encoding='utf-8')
print('styles tuned')
