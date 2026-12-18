# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
NL = chr(10)

# ============================ textures.js ============================
p = base / 'src' / 'textures.js'
s = p.read_text(encoding='utf-8')
def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

# 1) plaqueTexture: add 'aged' tone (weathered light wood board + dark ink characters)
rep("""  // 匾底
  const board = tone === 'wood' ? ['#1c130d', '#2a1c12', '#0d0806'] : ['#0d131d', '#182438', '#090d14'];""",
"""  // 匾底：blue 蓝底金字 / wood 深木底金字 / aged 风化浅木底墨字（对照西、东立面实拍旧匾）
  const aged = tone === 'aged';
  const board = aged ? ['#b7a37c', '#cbb88f', '#9c8862'] : (tone === 'wood' ? ['#1c130d', '#2a1c12', '#0d0806'] : ['#0d131d', '#182438', '#090d14']);""", 'plaque board aged')

rep("""  // 金色边框（回纹简化）
  const px = 16, py = 16;
  ctx.strokeStyle = '#c79a4d';
  ctx.lineWidth = 8;
  ctx.strokeRect(px, py, W - px * 2, H - py * 2);
  ctx.strokeStyle = 'rgba(243,214,150,0.75)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(px + 12, py + 12, W - (px + 12) * 2, H - (py + 12) * 2);
  ctx.strokeStyle = '#8e672d';
  ctx.lineWidth = 2;
  ctx.strokeRect(px + 22, py + 22, W - (px + 22) * 2, H - (py + 22) * 2);""",
"""  // 边框（blue/wood 为贴金线；aged 为深褐木框 + 内侧细线）
  const px = 16, py = 16;
  const fr1 = aged ? '#4a3521' : '#c79a4d';
  const fr2 = aged ? 'rgba(86,64,40,0.85)' : 'rgba(243,214,150,0.75)';
  const fr3 = aged ? '#33241a' : '#8e672d';
  ctx.strokeStyle = fr1;
  ctx.lineWidth = aged ? 22 : 8;
  ctx.strokeRect(px, py, W - px * 2, H - py * 2);
  ctx.strokeStyle = fr2;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(px + (aged ? 18 : 12), py + (aged ? 18 : 12), W - (px + (aged ? 18 : 12)) * 2, H - (py + (aged ? 18 : 12)) * 2);
  if (!aged) {
    ctx.strokeStyle = fr3;
    ctx.lineWidth = 2;
    ctx.strokeRect(px + 22, py + 22, W - (px + 22) * 2, H - (py + 22) * 2);
  }""", 'plaque frame aged')

rep("""    ctx.strokeStyle = '#d9b46a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 46); ctx.quadraticCurveTo(0, 0, 46, 0); ctx.stroke();""",
"""    ctx.strokeStyle = aged ? 'rgba(52,38,24,0.7)' : '#d9b46a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 46); ctx.quadraticCurveTo(0, 0, 46, 0); ctx.stroke();""", 'plaque corners aged')

rep("""  // 贴金大字
  const chars = [...text];
  const gold = ctx.createLinearGradient(0, py + 30, 0, H - py - 30);
  gold.addColorStop(0, '#fff0bf');
  gold.addColorStop(0.28, '#e9c476');
  gold.addColorStop(0.55, '#c99745');
  gold.addColorStop(0.78, '#f0d18b');
  gold.addColorStop(1, '#a5742f');""",
"""  // 大字：aged 为墨书（深褐近黑，带纸面晕染）；其余为贴金
  const chars = [...text];
  const gold = ctx.createLinearGradient(0, py + 30, 0, H - py - 30);
  if (aged) {
    gold.addColorStop(0, '#2e2318'); gold.addColorStop(0.3, '#241b12'); gold.addColorStop(0.6, '#38291b'); gold.addColorStop(0.85, '#1f160f'); gold.addColorStop(1, '#2c2117');
  } else {
    gold.addColorStop(0, '#fff0bf');
    gold.addColorStop(0.28, '#e9c476');
    gold.addColorStop(0.55, '#c99745');
    gold.addColorStop(0.78, '#f0d18b');
    gold.addColorStop(1, '#a5742f');
  }""", 'plaque ink aged')

rep("""    // 阴刻投影
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillText(ch, x + 5, y + 7);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#5a3a16';
    ctx.strokeText(ch, x, y);
    ctx.fillStyle = gold;
    ctx.fillText(ch, x, y);""",
"""    // 阴刻投影 / 墨迹外晕
    ctx.fillStyle = aged ? 'rgba(40,28,16,0.35)' : 'rgba(0,0,0,0.72)';
    ctx.fillText(ch, x + (aged ? 4 : 5), y + (aged ? 5 : 7));
    ctx.lineWidth = aged ? 8 : 5;
    ctx.strokeStyle = aged ? 'rgba(46,34,20,0.55)' : '#5a3a16';
    ctx.strokeText(ch, x, y);
    ctx.fillStyle = gold;
    ctx.fillText(ch, x, y);""", 'plaque ink draw')

# aged plaques: small side inscription should be dark
rep("""    ctx.fillStyle = 'rgba(224,196,138,0.82)';
    ctx.textAlign = 'center';
    [...'金明昌五年七月十五日建'].forEach((ch, i) => ctx.fillText(ch, 62, 120 + i * 38));""",
"""    ctx.fillStyle = aged ? 'rgba(52,38,22,0.8)' : 'rgba(224,196,138,0.82)';
    ctx.textAlign = 'center';
    [...'金明昌五年七月十五日建'].forEach((ch, i) => ctx.fillText(ch, 62, 120 + i * 38));""", 'plaque side text')

# 2) railingPanelTexture: repaint as aged wood openwork panel (开光 + 残彩)
start = s.index("export function railingPanelTexture() {")
end = s.index("\n}\n", start) + 3
new_panel = r'''export function railingPanelTexture() {
  const W = 320, H = 160;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(7731);
  // 旧朱红木底
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#6c3828'); g.addColorStop(0.5, '#7c4533'); g.addColorStop(1, '#5c2e21');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 木纹
  for (let i = 0; i < 60; i++) {
    const y = rnd() * H;
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(30,14,8,0.16)' : 'rgba(196,124,86,0.09)';
    ctx.lineWidth = 1 + rnd() * 2;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 5, W * 0.6, y + (rnd() - 0.5) * 5, W, y + (rnd() - 0.5) * 4); ctx.stroke();
  }
  // 四周边框（深红褐）+ 内缘起线
  ctx.fillStyle = '#4a2418'; ctx.fillRect(0, 0, W, 13); ctx.fillRect(0, H - 13, W, 13); ctx.fillRect(0, 0, 14, H); ctx.fillRect(W - 14, 0, 14, H);
  ctx.strokeStyle = 'rgba(186,120,82,0.4)'; ctx.lineWidth = 2; ctx.strokeRect(15, 14, W - 30, H - 28);
  ctx.strokeStyle = 'rgba(28,12,8,0.55)'; ctx.lineWidth = 2; ctx.strokeRect(20, 19, W - 40, H - 38);
  // 华板开光：中央横长方形透空（内为暗影），两根细棂
  const ox = 58, oy = 42, ow = W - 116, oh = H - 84;
  const og = ctx.createLinearGradient(0, oy, 0, oy + oh);
  og.addColorStop(0, '#1d110d'); og.addColorStop(0.5, '#2a1812'); og.addColorStop(1, '#150c09');
  ctx.fillStyle = og; ctx.fillRect(ox, oy, ow, oh);
  ctx.strokeStyle = '#3c1e15'; ctx.lineWidth = 6; ctx.strokeRect(ox - 3, oy - 3, ow + 6, oh + 6);
  ctx.strokeStyle = 'rgba(200,132,92,0.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(ox - 6, oy - 6, ow + 12, oh + 12);
  for (const bx of [ox + ow * 0.34, ox + ow * 0.66]) {
    ctx.fillStyle = '#6f3a2a'; ctx.fillRect(bx - 3, oy, 6, oh);
    ctx.fillStyle = 'rgba(204,140,100,0.4)'; ctx.fillRect(bx - 3, oy, 1.6, oh);
  }
  // 残存彩画（石绿 / 米白团花，已褪色斑驳）
  const cx = W / 2, cy = H / 2;
  ctx.save();
  ctx.globalAlpha = 0.42;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.2;
    ctx.fillStyle = i % 2 ? '#b9a582' : '#7f9a86';
    ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * 26, cy + Math.sin(a) * 20, 18, 9, a, 0, 6.283); ctx.fill();
  }
  ctx.fillStyle = '#a9503a'; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#d6c091'; ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 6.283); ctx.fill();
  ctx.restore();
  // 旧化磨损：露出灰白木底与污渍
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = rnd() > 0.45 ? 'rgba(26,14,10,0.14)' : 'rgba(196,174,140,0.13)';
    const x = rnd() * W, y = rnd() * H;
    ctx.fillRect(x, y, 2 + rnd() * 6, 1 + rnd() * 3);
  }
  for (let i = 0; i < 10; i++) {
    const x = rnd() * W, y = 14 + rnd() * (H - 28), r = 6 + rnd() * 16;
    const sg = ctx.createRadialGradient(x, y, 1, x, y, r);
    sg.addColorStop(0, 'rgba(190,168,132,0.22)'); sg.addColorStop(1, 'rgba(190,168,132,0)');
    ctx.fillStyle = sg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return toTexture(c, { clamp: true });
}
'''
s = s[:start] + new_panel + s[end:]
p.write_text(s, encoding='utf-8')
print('railingPanelTexture rebuilt')

# ============================ materials.js ============================
p = base / 'src' / 'materials.js'
s = p.read_text(encoding='utf-8')

rep("""  M.windowMats = [];
  const addLattice = (opts, key) => {""",
"""  // ---- 上层（明层）朱漆木构 / 墙体 ----
  const wallRedTex = T.woodTexture({ seed: 61, base: '#7a3223', dark: '#441810', light: '#a8523a', vertical: true, repeat: [1, 1] });
  M.wallRed = std({ map: wallRedTex, bumpMap: wallRedTex, bumpScale: 0.015, roughness: 0.86 });
  const frameRedTex = T.woodTexture({ seed: 63, base: '#6e2f22', dark: '#3c1710', light: '#9a4a36', vertical: false, repeat: [1, 1] });
  M.frameRed = std({ map: frameRedTex, bumpMap: frameRedTex, bumpScale: 0.012, roughness: 0.8 });
  // ---- 上层彩塑（白粉底彩绘泥塑，非贴金）----
  M.clayPale = std({ color: '#b6ad9d', roughness: 0.88, metalness: 0.0 });
  M.clayGold = std({ color: '#c29e63', roughness: 0.62, metalness: 0.22, emissive: new THREE.Color('#2a1a0a'), emissiveIntensity: 0.12 });
  M.lotusClay = std({ color: '#9c7e72', roughness: 0.84 });

  M.windowMats = [];
  const addLattice = (opts, key) => {""", 'materials upper')

# new plaques
rep("""    ['yongzhen', '永镇金城', { seal: '陆叙钊书', tone: 'blue' }],
  ];""",
"""    ['yongzhen', '永镇金城', { seal: '陆叙钊书', tone: 'blue' }],
    // ---- 其余各面匾额（据公开匾额清单：北 / 东 / 西 / 东南面）----
    ['zhengzhi', '正直', { seal: '清雍正', tone: 'aged' }],
    ['xiangyun', '香雲普注', { seal: '缸坊行', tone: 'aged' }],
    ['huagong', '花宮仙梵', { seal: '布鋪行', tone: 'aged' }],
    ['chongxin', '重新真會', { seal: '乾隆', tone: 'aged' }],
    ['shijiachuiji', '釋迦垂跡', { seal: '丙戌', tone: 'aged' }],
    ['ciguang', '慈光遠照', { seal: '油坊行', tone: 'aged' }],
    ['tianhua', '天華雲錦', { seal: '當鋪行', tone: 'aged' }],
    ['wanxiang', '萬象逢春', { seal: '碾房行', tone: 'aged' }],
    ['wanhai', '玩海', { seal: '薛敬之', tone: 'aged' }],
    ['zhongli', '中立不倚', { seal: '蕭綱', tone: 'aged' }],
    ['lingshan', '靈山未散', { seal: '薛恩榮', tone: 'aged' }],
    ['gongchen', '拱辰', { seal: '薛敬之', tone: 'aged' }],
    ['junjit', '峻極于天', { seal: '任緒瀛', tone: 'aged' }],
    ['zhuangguan', '壯觀', { seal: '常禮', tone: 'aged' }],
  ];""", 'materials new plaques')
p.write_text(s, encoding='utf-8')
print('materials patched')
