# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

rep("""  if (fp.floor === 1 && fp.zone === 'balcony') return '一层 · 副阶回廊';
  if (fp.floor === 1 && state.mode === 'fp') {
    let maxDot = -99;
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 8; maxDot = Math.max(maxDot, x * Math.sin(ang) + z * Math.cos(ang)); }
    if (maxDot > F1_PLAN.outerWallOuterA - 0.05 && fp.zone !== 'balcony') return '副阶回廊';
  }
""", "", 'remove floor1 special loc') if False else None

# the actual block in file (ang = i * Math.PI / 4)
a = """  if (fp.floor === 1 && fp.zone === 'balcony') return '一层 · 副阶回廊';
  if (fp.floor === 1 && state.mode === 'fp') {
    let maxDot = -99;
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4; maxDot = Math.max(maxDot, x * Math.sin(ang) + z * Math.cos(ang)); }
    if (maxDot > F1_PLAN.outerWallOuterA - 0.05 && fp.zone !== 'balcony') return '副阶回廊';
  }
"""
if a in s:
    s = s.replace(a, "", 1)
    print('ok remove floor1 special loc')
else:
    # fallback: remove the first simple line only
    a1 = "  if (fp.floor === 1 && fp.zone === 'balcony') return '一层 · 副阶回廊';\n"
    assert a1 in s, 'MISSING floor1 loc line'
    s = s.replace(a1, "", 1)
    print('ok removed simple floor1 loc line')

# fp-inside regex add 内殿
rep("    document.body.classList.toggle('fp-inside', /佛殿|内槽|回廊|入口/.test(loc) && !/平座|副阶回廊/.test(loc) && !/^佛宫寺/.test(loc));",
    "    document.body.classList.toggle('fp-inside', /佛殿|内殿|内槽|回廊|入口/.test(loc) && !/平座|副阶回廊/.test(loc) && !/^佛宫寺/.test(loc));", 'fp-inside add 内殿')

# dynamic zone sync
rep("""    document.body.classList.toggle('fp-inside', /佛殿|内殿|内槽|回廊|入口/.test(loc) && !/平座|副阶回廊/.test(loc) && !/^佛宫寺/.test(loc));
  }
}""",
"""    document.body.classList.toggle('fp-inside', /佛殿|内殿|内槽|回廊|入口/.test(loc) && !/平座|副阶回廊/.test(loc) && !/^佛宫寺/.test(loc));
    if (fp.floor >= 2) {
      const z = /平座/.test(loc) ? 'balcony' : 'in';
      if (z !== fp.zone) { fp.zone = z; fpUpdateUI(); }
    } else if (fp.floor === 1) {
      const z = loc === '副阶回廊' ? 'balcony' : 'in';
      if (z !== fp.zone) { fp.zone = z; fpUpdateUI(); }
    }
  }
}""", 'zone sync')
p.write_text(s, encoding='utf-8')
print('done')
