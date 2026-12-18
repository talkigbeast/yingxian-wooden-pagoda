# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')
reps = [
 ("      const t0 = 0.006, t1 = 0.4;", "      const t0 = 0.0, t1 = 0.11; // 仅檐口一段檐椽，避免直弦穿出凹曲屋面"),
 ("cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t0, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t0, 1.7) - 0.205,",
  "cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t0, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t0, 1.7) - 0.19,"),
 ("cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t1, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t1, 1.7) - 0.275,",
  "cfg.yEave + (cfg.yTop - cfg.yEave) * Math.pow(t1, cfg.curvePow) + cfg.lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t1, 1.7) - 0.275,"),
 ("new THREE.Vector3(0.052, 0.052, len + 0.25));", "new THREE.Vector3(0.055, 0.055, len + 0.2));"),
]
for a, b in reps:
    assert a in s, 'missing: ' + a[:50]
    s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('rafter fixed')
