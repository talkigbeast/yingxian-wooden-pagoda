# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
a = """  canvas.addEventListener('dblclick', (e) => {
    if (state.mode !== 'orbit' || state.explode || !state.ready) return;
    const p = pickAtom(e.clientX, e.clientY);
    if (p && p.key) focusKey(p.key);
  });"""
b = """  // 双击 / 双指点按构件聚焦（手写检测，兼容指针捕获与触屏）
  let _tapDown = null, _lastTap = { t: 0, x: 0, y: 0 };
  canvas.addEventListener('pointerdown', (e) => { _tapDown = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!_tapDown) return;
    const moved = Math.hypot(e.clientX - _tapDown.x, e.clientY - _tapDown.y);
    _tapDown = null;
    if (moved > 7 || state.mode !== 'orbit' || state.explode || !state.ready) return;
    const now = performance.now();
    if (now - _lastTap.t < 360 && Math.hypot(e.clientX - _lastTap.x, e.clientY - _lastTap.y) < 16) {
      _lastTap.t = 0;
      const hit = pickAtom(e.clientX, e.clientY);
      if (hit && hit.key) focusKey(hit.key);
    } else { _lastTap.t = now; _lastTap.x = e.clientX; _lastTap.y = e.clientY; }
  });"""
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('tap detector added')
