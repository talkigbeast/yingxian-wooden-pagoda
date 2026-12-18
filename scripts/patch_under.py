# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

# ---------- materials: roof underside wood ----------
p = base / 'src' / 'materials.js'
s = p.read_text(encoding='utf-8')
a = "  M.rafterWood = std({ map: rafTex, bumpMap: rafTex, bumpScale: 0.012, roughness: 0.88 });"
b = a + "\n  const underTex = T.woodTexture({ seed: 51, base: '#5e4534', dark: '#2c1d16', light: '#8a6648', vertical: false, repeat: [2, 2] });\n  M.roofUnder = std({ map: underTex, bumpMap: underTex, bumpScale: 0.01, roughness: 0.92, side: THREE.DoubleSide, color: '#d8cfc6' });"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('roofUnder material')

# ---------- pagoda: add wooden underside shell per roof face ----------
p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')
a = """    kit.set(layer, 'roof', 'skin', ringKey);
    const mesh = new THREE.Mesh(geo, M.roof);
    mesh.castShadow = true; mesh.receiveShadow = true;
    sector.add(mesh);
"""
b = """    kit.set(layer, 'roof', 'skin', ringKey);
    const mesh = new THREE.Mesh(geo, M.roof);
    mesh.castShadow = true; mesh.receiveShadow = true;
    sector.add(mesh);
    // 屋面底壳（望板）：自下仰视时看到木望板而非瓦面贴图
    const under = new THREE.Mesh(geo, M.roofUnder);
    under.position.y = -0.048; under.castShadow = false; under.receiveShadow = true;
    sector.add(under);
"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('roof underside added')

# ---------- environment: modern blocks subtler ----------
p = base / 'src' / 'environment.js'
s = p.read_text(encoding='utf-8')
a = """  for (let i = 0; i < 26; i++) {
    const ang = rnd() * Math.PI * 2, rad = 262 + rnd() * 96;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 15 + rnd() * 18, d: 11 + rnd() * 12, h: 8 + rnd() * 12, tone: rnd() });
  }"""
b = """  for (let i = 0; i < 20; i++) {
    const ang = rnd() * Math.PI * 2, rad = 292 + rnd() * 96;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 16 + rnd() * 16, d: 11 + rnd() * 10, h: 7 + rnd() * 8, tone: rnd() });
  }"""
assert a in s
s = s.replace(a, b, 1)
a = "  const modCols = ['#c8c2b6', '#b9b6b0', '#d3c9b6', '#aeb2b8', '#c9b8a6'];"
b = "  const modCols = ['#bdb8ad', '#b1aea8', '#c6beb0', '#a8acb2', '#bcae9f'];"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('modern blocks subtler')
