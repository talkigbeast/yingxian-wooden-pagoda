# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
NL = chr(10)

# ============================ pagoda.js ============================
p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')
def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

# eave fascia thinner / higher so rafters show below it
rep("""    addBox(sector, M.beam, sideLenOut + 0.24, 0.26, 0.2, ang, cfg.aOut - 0.06, 0, cfg.yEave - 0.13);
    addBox(sector, M.bracketAged, sideLenOut * 0.94, 0.18, 0.18, ang, cfg.aOut - 0.42, 0, cfg.yEave - 0.4);""",
"""    addBox(sector, M.beam, sideLenOut + 0.2, 0.12, 0.14, ang, cfg.aOut - 0.03, 0, cfg.yEave - 0.055);
    addBox(sector, M.bracketAged, sideLenOut * 0.94, 0.16, 0.16, ang, cfg.aOut - 0.46, 0, cfg.yEave - 0.42);""", 'eave fascia')

# rafters: follow below the roof curve, visible at eave
rep("""          cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t0, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t0, 1.7) - 0.17,""",
    """          cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t0, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t0, 1.7) - 0.205,""", 'rafter p0 y')
rep("""          cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t1, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t1, 1.7) - 0.1,""",
    """          cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t1, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t1, 1.7) - 0.275,""", 'rafter p1 y')
rep("      const t0 = 0.02, t1 = 0.4;", "      const t0 = 0.006, t1 = 0.4;", 'rafter t0')
rep("        const fa = flyAt(0.002, -0.07), fb = flyAt(0.2, -0.066);",
    "        const fa = flyAt(0.0, -0.105), fb = flyAt(0.16, -0.215);", 'fly y')

# bells slightly larger / rod thicker so they don't read as floating debris
rep("          _m1.compose(_v1.copy(b.pos), _q1.identity(), _s1.set(0.022, 0.24, 0.022));",
    "          _m1.compose(_v1.copy(b.pos), _q1.identity(), _s1.set(0.03, 0.24, 0.03));", 'bell rod')
rep("          b.scale = b.b === 0 ? 1.0 : 0.78;", "          b.scale = b.b === 0 ? 1.22 : 0.95;", 'bell scale')
p.write_text(s, encoding='utf-8')

# ============================ config.js: golden light less saturated ============================
p = base / 'src' / 'config.js'
s = p.read_text(encoding='utf-8')
rep("""    sunDir: [-0.58, 0.3, 0.52],
    sunColor: '#ffc98f',
    sunIntensity: 3.1,
    hemiSky: '#8ea9d6',
    hemiGround: '#6a4a35',
    hemiIntensity: 0.84,
    fillColor: '#ffb178',
    fillIntensity: 0.32,""",
"""    sunDir: [-0.58, 0.3, 0.52],
    sunColor: '#ffd6ac',
    sunIntensity: 3.0,
    hemiSky: '#94abd4',
    hemiGround: '#6a5446',
    hemiIntensity: 0.86,
    fillColor: '#ffc6a0',
    fillIntensity: 0.26,""", 'golden light')
p.write_text(s, encoding='utf-8')

# ============================ textures.js: darker aged lattice paper ============================
p = base / 'src' / 'textures.js'
s = p.read_text(encoding='utf-8')
rep("    gr.addColorStop(0, '#625b4f');" + NL + "    gr.addColorStop(0.35, '#93897a');" + NL + "    gr.addColorStop(0.7, '#7a7264');" + NL + "    gr.addColorStop(1, '#474138');",
    "    gr.addColorStop(0, '#57524a');" + NL + "    gr.addColorStop(0.35, '#837c70');" + NL + "    gr.addColorStop(0.7, '#6c665c');" + NL + "    gr.addColorStop(1, '#413c36');", 'lattice paper darker')
p.write_text(s, encoding='utf-8')
print('done')
