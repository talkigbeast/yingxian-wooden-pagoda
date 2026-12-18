# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

# materials: dedicated rafter wood (lighter weathered tan)
p = base / 'src' / 'materials.js'
s = p.read_text(encoding='utf-8')
a = "  M.railing = std({ map: railTex, bumpMap: railTex, bumpScale: 0.015, roughness: 0.8 });"
b = a + "\n  const rafTex = T.woodTexture({ seed: 41, base: '#7a5a40', dark: '#3e2a1c', light: '#b08a64', vertical: false, repeat: [1, 1] });\n  M.rafterWood = std({ map: rafTex, bumpMap: rafTex, bumpScale: 0.012, roughness: 0.88 });"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')

p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')
def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

rep("""        const flyAt = (tt, dy) => {
          const aa = THREE.MathUtils.lerp(cfg.aOut, cfg.aTop, tt) * 1.012;""",
"""        const flyAt = (tt, dy) => {
          const aa = THREE.MathUtils.lerp(cfg.aOut - 0.035, cfg.aTop, tt);""", 'fly aa')
rep("        const fa = flyAt(0.0, -0.105), fb = flyAt(0.16, -0.215);",
    "        const fa = flyAt(0.0, -0.1), fb = flyAt(0.15, -0.21);", 'fly points')
rep("        const fm = new THREE.Matrix4().compose(fa.clone().add(fb).multiplyScalar(0.5), fquat, new THREE.Vector3(0.078, 0.088, flen + 0.1));",
    "        const fm = new THREE.Matrix4().compose(fa.clone().add(fb).multiplyScalar(0.5), fquat, new THREE.Vector3(0.062, 0.07, flen + 0.05));", 'fly scale')
rep("    instByAtom(rafterList, geo, M.railing, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.95, r.tint * 0.9] });",
    "    instByAtom(rafterList, geo, M.rafterWood, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.96, r.tint * 0.92] });", 'rafter mat')
rep("    instByAtom(feiList, unitBox(), M.railing, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.94, r.tint * 0.88] });",
    "    instByAtom(feiList, unitBox(), M.rafterWood, { cast: false, receive: true, colorOf: (r) => [r.tint, r.tint * 0.96, r.tint * 0.92] });", 'fly mat')
p.write_text(s, encoding='utf-8')
print('done')
