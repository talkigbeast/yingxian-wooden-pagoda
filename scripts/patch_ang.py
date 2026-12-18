# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')
a = """      const L = step * (tiers + 1.05 + a * 0.9) + 0.72;
      const pitch = 0.33 + a * 0.02;"""
b = """      const L = step * (tiers * 0.55 + 0.85 + a * 0.45) + 0.45; // 昂头不越出檐口，避免穿出瓦面
      const pitch = 0.29 + a * 0.02;"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('ang length patched')
