# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'textures.js'
s = p.read_text(encoding='utf-8')
NL = chr(10)
reps = [
    ("    gr.addColorStop(0, '#6f5a3e');" + NL + "    gr.addColorStop(0.35, '#a28258');" + NL + "    gr.addColorStop(0.7, '#876a47');" + NL + "    gr.addColorStop(1, '#4e3c2a');",
     "    gr.addColorStop(0, '#625b4f');" + NL + "    gr.addColorStop(0.35, '#93897a');" + NL + "    gr.addColorStop(0.7, '#7a7264');" + NL + "    gr.addColorStop(1, '#474138');"),
    ("    const wood = colorMode === 'black' ? '#000' : '#3c1c11';" + NL + "    const woodHi = colorMode === 'black' ? '#000' : '#74391f';",
     "    const wood = colorMode === 'black' ? '#000' : '#3a2218';" + NL + "    const woodHi = colorMode === 'black' ? '#000' : '#6c4631';"),
    ("ctx.strokeStyle = 'rgba(160,95,52,0.42)'; ctx.lineWidth = 1.4;", "ctx.strokeStyle = 'rgba(150,104,72,0.36)'; ctx.lineWidth = 1.4;"),
]
changed = 0
for a, b in reps:
    if a in s:
        s = s.replace(a, b); changed += 1
    else:
        print('not found (maybe done):', a[:50])
p.write_text(s, encoding='utf-8')
print('lattice changed', changed)
