# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

p = base / 'index.html'
s = p.read_text(encoding='utf-8')
a = """  <!-- 爆炸分解层标签 -->
  <div class="exp-label-layer" id="exp-label-layer"></div>
"""
b = """  <!-- 爆炸分解层标签 -->
  <div class="exp-label-layer" id="exp-label-layer"></div>

  <!-- 层位自由聚焦条 -->
  <div class="layer-focus" id="layer-focus" role="toolbar" aria-label="层位聚焦">
    <span class="lf-kicker">层位聚焦</span>
    <button type="button" data-flayer="all" class="active">全景</button>
    <button type="button" data-flayer="platform">台基</button>
    <button type="button" data-flayer="f1">一层</button>
    <button type="button" data-flayer="f2">二层</button>
    <button type="button" data-flayer="f3">三层</button>
    <button type="button" data-flayer="f4">四层</button>
    <button type="button" data-flayer="f5">五层</button>
    <button type="button" data-flayer="finial">塔刹</button>
  </div>
  <!-- 自由聚焦信息条 -->
  <div class="focus-chip" id="focus-chip" aria-live="polite">
    <span class="fc-kicker">聚焦</span>
    <div class="fc-text"><b id="fc-title"></b><small id="fc-sub"></small></div>
    <button id="fc-clear" type="button">解除聚焦</button>
  </div>
"""
assert a in s
s = s.replace(a, b, 1)
a = "<span>1–6 机位 · F 入塔 · C 解剖 · E 爆炸分解</span>"
b = "<span>1–6 机位 · 双击构件聚焦 · F 入塔 · C 解剖 · E 爆炸</span>"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('index patched')

p = base / 'styles.css'
s = p.read_text(encoding='utf-8')
s += r'''

/* ==========================================================================
   层位聚焦条 & 自由聚焦信息条
   ========================================================================== */
.layer-focus {
  position: absolute; z-index: 21; left: 50%; bottom: 86px; transform: translateX(-50%);
  display: flex; align-items: center; gap: 2px; padding: 5px 6px 5px 14px; border-radius: 999px;
  background: rgba(15, 14, 14, .58); border: 1px solid rgba(255, 240, 215, .14);
  -webkit-backdrop-filter: blur(16px) saturate(1.2); backdrop-filter: blur(16px) saturate(1.2);
  box-shadow: 0 12px 34px rgba(0, 0, 0, .32); color: #f3e8d6; white-space: nowrap;
  transition: opacity .4s ease, transform .45s ease; pointer-events: auto;
}
.layer-focus .lf-kicker { font-size: 10.5px; letter-spacing: .22em; color: rgba(242, 222, 186, .6); margin-right: 6px; }
.layer-focus button {
  appearance: none; border: 0; background: transparent; color: rgba(244, 232, 212, .84);
  font-family: var(--serif); font-weight: 700; font-size: 12.5px; letter-spacing: .08em;
  padding: 6px 12px; border-radius: 999px; cursor: pointer; transition: background .25s, color .25s;
}
.layer-focus button:hover { background: rgba(255, 255, 255, .1); color: #fff; }
.layer-focus button.active { background: linear-gradient(135deg, #eacb90, #c99a55); color: #1c1611; }
body.explode-mode .layer-focus, body.fp-mode .layer-focus { opacity: 0; pointer-events: none; }

.focus-chip {
  position: absolute; z-index: 27; left: clamp(16px, 3vw, 46px); top: 88px; max-width: min(620px, calc(100vw - 32px));
  display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 14px; border-radius: 10px;
  background: rgba(16, 14, 13, .8); border: 1px solid rgba(240, 215, 175, .22);
  -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); color: #f4e9d7;
  box-shadow: 0 18px 44px rgba(0, 0, 0, .4); opacity: 0; transform: translateY(-8px);
  pointer-events: none; transition: opacity .35s ease, transform .4s ease;
}
.focus-chip.show { opacity: 1; transform: none; pointer-events: auto; }
.focus-chip .fc-kicker { flex: none; font-size: 10px; letter-spacing: .16em; color: #1c1611; background: linear-gradient(135deg, #eacb90, #c99a55); padding: 4px 8px; border-radius: 4px; font-weight: 700; }
.focus-chip .fc-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.focus-chip b { font-family: var(--serif); font-size: 14.5px; letter-spacing: .04em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.focus-chip small { font-size: 11px; color: rgba(240, 226, 202, .62); line-height: 1.45; }
.focus-chip button {
  flex: none; appearance: none; border: 1px solid rgba(240, 215, 175, .3); background: rgba(240, 215, 175, .08);
  color: #f3dfba; font-family: var(--serif); font-weight: 700; font-size: 12px; letter-spacing: .06em;
  padding: 7px 12px; border-radius: 999px; cursor: pointer; transition: background .25s, color .25s;
}
.focus-chip button:hover { background: #e6c384; color: #1c1611; }
body.fp-mode .focus-chip { opacity: 0 !important; pointer-events: none !important; }
body.focus-mode .hero-copy { opacity: 0 !important; }

@media (max-width: 900px) {
  .layer-focus { bottom: 152px; left: 8px; right: 8px; transform: none; overflow-x: auto; justify-content: flex-start; padding: 4px 6px; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
  .layer-focus::-webkit-scrollbar { display: none; }
  .layer-focus .lf-kicker { display: none; }
  .layer-focus button { padding: 6px 10px; font-size: 12px; flex: none; }
  .focus-chip { top: 70px; left: 12px; right: 12px; max-width: none; padding: 8px 10px; gap: 8px; }
  .focus-chip b { font-size: 13px; }
  .focus-chip small { display: none; }
  .focus-chip button { padding: 6px 10px; font-size: 11.5px; }
}
'''
p.write_text(s, encoding='utf-8')
print('styles patched')
