# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
NL = chr(10)

# ============================ textures.js ============================
p = base / 'src' / 'textures.js'
s = p.read_text(encoding='utf-8')

if 'tileCapTexture' not in s:
    reps = [
        ("ctx.fillStyle = '#393732';", "ctx.fillStyle = '#34373a';"),
        ("trough.addColorStop(0, '#2a2926');", "trough.addColorStop(0, '#26282a');"),
        ("trough.addColorStop(0.2, '#55524c');", "trough.addColorStop(0.2, '#45494d');"),
        ("trough.addColorStop(0.5, '#46443f');", "trough.addColorStop(0.5, '#393d41');"),
        ("trough.addColorStop(0.8, '#55524c');", "trough.addColorStop(0.8, '#45494d');"),
        ("trough.addColorStop(1, '#252422');", "trough.addColorStop(1, '#212325');"),
        ("grad.addColorStop(0, '#3f3d38');", "grad.addColorStop(0, '#36393c');"),
        ("grad.addColorStop(0.16, '#777268');", "grad.addColorStop(0.16, '#63676c');"),
        ("grad.addColorStop(0.45, '#b0a99c');", "grad.addColorStop(0.45, '#9298a0');"),
        ("grad.addColorStop(0.62, '#9b9589');", "grad.addColorStop(0.62, '#7e848b');"),
        ("grad.addColorStop(0.86, '#5f5b53');", "grad.addColorStop(0.86, '#505459');"),
        ("grad.addColorStop(1, '#34322e');", "grad.addColorStop(1, '#2c2f32');"),
        ("ctx.fillStyle = 'rgba(225,217,200,0.42)';", "ctx.fillStyle = 'rgba(206,208,204,0.34)';"),
        ("g.addColorStop(0, 'rgba(86,94,62,0.28)');", "g.addColorStop(0, 'rgba(86,94,74,0.2)');"),
        ("    gr.addColorStop(0, '#6f5a3e');" + NL + "    gr.addColorStop(0.35, '#a28258');" + NL + "    gr.addColorStop(0.7, '#876a47');" + NL + "    gr.addColorStop(1, '#4e3c2a');",
         "    gr.addColorStop(0, '#625b4f');" + NL + "    gr.addColorStop(0.35, '#93897a');" + NL + "    gr.addColorStop(0.7, '#7a7264');" + NL + "    gr.addColorStop(1, '#474138');"),
        ("    const wood = colorMode === 'black' ? '#000' : '#3c1c11';" + NL + "    const woodHi = colorMode === 'black' ? '#000' : '#74391f';",
         "    const wood = colorMode === 'black' ? '#000' : '#3a2218';" + NL + "    const woodHi = colorMode === 'black' ? '#000' : '#6c4631';"),
        ("ctx.strokeStyle = 'rgba(160,95,52,0.42)'; ctx.lineWidth = 1.4;", "ctx.strokeStyle = 'rgba(150,104,72,0.36)'; ctx.lineWidth = 1.4;"),
    ]
    for a, b in reps:
        assert a in s, 'missing in textures: ' + a[:60]
        s = s.replace(a, b)

    extra = r'''

// ---------------------------------------------------------------------------
// 檐口瓦当 / 滴水（实拍：瓦当为浅灰圆形浮雕圆盘，滴水为如意形垂片，风化发白）
// ---------------------------------------------------------------------------
export function tileCapTexture() {
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const cx = 128, cy = 128, R = 112;
  const base = ctx.createRadialGradient(cx - 26, cy - 30, 8, cx, cy, R);
  base.addColorStop(0, '#d9d5c8'); base.addColorStop(0.5, '#bdb9ab'); base.addColorStop(0.86, '#989486'); base.addColorStop(1, '#7c786c');
  ctx.fillStyle = base;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
  ctx.strokeStyle = '#6f6b60'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R - 5, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,228,214,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R - 15, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = 'rgba(86,82,72,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R - 34, 0, 6.283); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    ctx.save(); ctx.translate(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44); ctx.rotate(a);
    const pg = ctx.createLinearGradient(-24, 0, 24, 0);
    pg.addColorStop(0, '#e6e1d2'); pg.addColorStop(0.5, '#b9b5a6'); pg.addColorStop(1, '#77736a');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.ellipse(0, 0, 27, 15, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = 'rgba(90,86,76,0.75)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.strokeStyle = 'rgba(236,232,216,0.55)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    ctx.fillStyle = i % 2 ? 'rgba(226,222,208,0.85)' : 'rgba(104,100,90,0.8)';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76, 6, 0, 6.283); ctx.fill();
  }
  const cg = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 22);
  cg.addColorStop(0, '#efebdc'); cg.addColorStop(0.6, '#a9a598'); cg.addColorStop(1, '#6b675e');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 6.283); ctx.fill();
  const rnd = mulberry32(5521);
  for (let i = 0; i < 40; i++) {
    const a = rnd() * 6.283, r = rnd() * 100;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(70,68,60,0.16)' : 'rgba(240,238,226,0.14)';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2 + rnd() * 7, 0, 6.283); ctx.fill();
  }
  return toTexture(c, { clamp: true });
}

export function tileDripTexture() {
  const W = 256, H = 224;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(22, 16);
    ctx.lineTo(234, 16);
    ctx.quadraticCurveTo(236, 84, 190, 118);
    ctx.quadraticCurveTo(160, 140, 132, 208);
    ctx.quadraticCurveTo(128, 216, 124, 208);
    ctx.quadraticCurveTo(96, 140, 66, 118);
    ctx.quadraticCurveTo(20, 84, 22, 16);
    ctx.closePath();
  };
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#a8a598'); g.addColorStop(0.4, '#cbc7b8'); g.addColorStop(1, '#8f8b7e');
  path(); ctx.fillStyle = g; ctx.fill();
  ctx.save(); path(); ctx.clip();
  ctx.strokeStyle = 'rgba(84,80,70,0.8)'; ctx.lineWidth = 14; path(); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,226,212,0.6)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(38, 30); ctx.lineTo(218, 30); ctx.stroke();
  ctx.strokeStyle = 'rgba(92,88,78,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(128, 36); ctx.lineTo(128, 178); ctx.stroke();
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(128 + sx * 8, 110);
    ctx.bezierCurveTo(128 + sx * 34, 86, 128 + sx * 62, 96, 128 + sx * 58, 70);
    ctx.bezierCurveTo(128 + sx * 54, 54, 128 + sx * 36, 58, 128 + sx * 40, 72);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(128 + sx * 48, 130, 14, 0, 6.283);
    ctx.fillStyle = 'rgba(108,104,92,0.55)'; ctx.fill();
  }
  const rnd = mulberry32(6612);
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(70,68,60,0.14)' : 'rgba(236,232,220,0.14)';
    ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 3 + rnd() * 8, 0, 6.283); ctx.fill();
  }
  ctx.restore();
  return toTexture(c, { clamp: true });
}

// ---------------------------------------------------------------------------
// 平座勾栏华板（暗红地、石绿 / 米白团花，参照实拍平座勾栏彩画）
// ---------------------------------------------------------------------------
export function railingPanelTexture() {
  const W = 512, H = 160;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(7731);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#67301f'); g.addColorStop(0.5, '#7a3a26'); g.addColorStop(1, '#59281a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const y = rnd() * H;
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(30,14,8,0.16)' : 'rgba(190,120,80,0.08)';
    ctx.lineWidth = 1 + rnd() * 2;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 6, W * 0.6, y + (rnd() - 0.5) * 6, W, y + (rnd() - 0.5) * 4); ctx.stroke();
  }
  const frame = (y0, y1, col) => { ctx.fillStyle = col; ctx.fillRect(0, y0, W, y1 - y0); };
  frame(0, 15, '#254b45'); frame(15, 20, '#cdbb95'); frame(20, 25, '#7a2c1e');
  frame(H - 15, H, '#254b45'); frame(H - 20, H - 15, '#cdbb95'); frame(H - 25, H - 20, '#7a2c1e');
  for (let k = 0; k < 3; k++) {
    const cx = (k + 0.5) * W / 3, cy = H / 2;
    ctx.save();
    ctx.strokeStyle = '#3a7d6c'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 62, cy - 34); ctx.quadraticCurveTo(cx, cy - 50, cx + 62, cy - 34);
    ctx.quadraticCurveTo(cx + 76, cy, cx + 62, cy + 34); ctx.quadraticCurveTo(cx, cy + 50, cx - 62, cy + 34);
    ctx.quadraticCurveTo(cx - 76, cy, cx - 62, cy - 34); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = 'rgba(214,196,158,0.8)'; ctx.lineWidth = 2.5; ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 + 0.2;
      ctx.fillStyle = i % 2 ? '#d9c49c' : '#d39a86';
      ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * 22, cy + Math.sin(a) * 17, 15, 8, a, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(96,40,30,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.fillStyle = '#b84b34'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ecd298'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 6.283); ctx.fill();
    ctx.strokeStyle = 'rgba(198,166,104,0.8)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx + sx * 48, cy + 22);
      ctx.bezierCurveTo(cx + sx * 76, cy + 34, cx + sx * 96, cy + 6, cx + sx * 82, cy - 8);
      ctx.bezierCurveTo(cx + sx * 74, cy - 16, cx + sx * 64, cy - 4, cx + sx * 72, cy + 2);
      ctx.stroke();
    }
    if (k > 0) {
      ctx.fillStyle = '#2d5f55'; ctx.fillRect(k * W / 3 - 6, 24, 12, H - 48);
      ctx.fillStyle = 'rgba(206,188,150,0.75)'; ctx.fillRect(k * W / 3 - 1.5, 24, 3, H - 48);
    }
    ctx.restore();
  }
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(26,12,8,0.16)' : 'rgba(222,182,132,0.07)';
    ctx.fillRect(rnd() * W, rnd() * H, 2 + rnd() * 4, 1 + rnd() * 3);
  }
  return toTexture(c, { clamp: true });
}
'''
    s += extra
    p.write_text(s, encoding='utf-8')
    print('textures patched')
else:
    print('textures already patched')

# ============================ materials.js ============================
p = base / 'src' / 'materials.js'
s = p.read_text(encoding='utf-8')
if 'tileCapTexture' not in s:
    reps = [
        ("M.column = std({ map: colTex, bumpMap: colTex, bumpScale: 0.012, roughness: 0.8, color: '#ffffff' });",
         "M.column = std({ map: colTex, bumpMap: colTex, bumpScale: 0.012, roughness: 0.84, color: '#f1e8e0' });"),
        ("const colTex = T.woodTexture({ seed: 3, base: '#592918', dark: '#29120a', light: '#995830', repeat: [1, 1] });",
         "const colTex = T.woodTexture({ seed: 3, base: '#4f2e20', dark: '#2a1811', light: '#86583c', repeat: [1, 1] });"),
        ("const beamTex = T.woodTexture({ seed: 8, base: '#4f2416', dark: '#24100a', light: '#8f4d2c', vertical: false, repeat: [2, 1] });",
         "const beamTex = T.woodTexture({ seed: 8, base: '#45281c', dark: '#22140e', light: '#7c5038', vertical: false, repeat: [2, 1] });"),
        ("const brWarm = T.woodTexture({ seed: 14, base: '#8d4c28', dark: '#482214', light: '#c6844a', repeat: [1, 1] });",
         "const brWarm = T.woodTexture({ seed: 14, base: '#76472e', dark: '#3e2418', light: '#aa7a54', repeat: [1, 1] });"),
        ("const brAged = T.woodTexture({ seed: 18, base: '#633820', dark: '#2d160d', light: '#965f3a', repeat: [1, 1] });",
         "const brAged = T.woodTexture({ seed: 18, base: '#573828', dark: '#2a1a12', light: '#876147', repeat: [1, 1] });"),
        ("const brPale = T.woodTexture({ seed: 22, base: '#a35f34', dark: '#522814', light: '#d1945a', repeat: [1, 1] });",
         "const brPale = T.woodTexture({ seed: 22, base: '#8a5a3e', dark: '#4a2c1c', light: '#bd906a', repeat: [1, 1] });"),
        ("const railTex = T.woodTexture({ seed: 27, base: '#8a4a28', dark: '#441f12', light: '#c48a58', vertical: false, repeat: [2, 1] });",
         "const railTex = T.woodTexture({ seed: 27, base: '#74392a', dark: '#3c1e15', light: '#a86a4c', vertical: false, repeat: [2, 1] });"),
        ("  M.roof = std({ map: tileTex, bumpMap: tileTex, bumpScale: 0.06, roughness: 0.8, metalness: 0.04, side: THREE.DoubleSide });" + NL + "  M.ridge = std({ color: '#47433d', roughness: 0.88, metalness: 0.02 });" + NL + "  M.tileEnd = std({ color: '#cfc6b3', roughness: 0.82 });" + NL + "  M.tileEndShadow = std({ color: '#958d7e', roughness: 0.9 });",
         "  M.roof = std({ map: tileTex, bumpMap: tileTex, bumpScale: 0.055, roughness: 0.84, metalness: 0.02, color: '#e9ecef', side: THREE.DoubleSide });" + NL + "  M.ridge = std({ color: '#4a4a48', roughness: 0.88, metalness: 0.02 });" + NL + "  M.tileEnd = std({ color: '#e6e2d4', roughness: 0.86 });" + NL + "  M.tileEndShadow = std({ color: '#9c9788', roughness: 0.9 });" + NL + "  M.tileCap = std({ map: T.tileCapTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.86, metalness: 0.02 });" + NL + "  M.tileDrip = std({ map: T.tileDripTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.9 });" + NL + "  M.railingPanel = std({ map: T.railingPanelTexture(), roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide });"),
        ("      map, emissiveMap: glow, emissive: new THREE.Color('#ffb45c'), emissiveIntensity: 0.0,",
         "      map, emissiveMap: glow, emissive: new THREE.Color('#ffc58f'), emissiveIntensity: 0.0,"),
        ("  M.latticeWindow.emissiveIntensity = 0.12;" + NL + "  M.latticeDoor4.emissiveIntensity = 0.12;" + NL + "  M.latticeDoor2.emissiveIntensity = 0.12;",
         "  M.latticeWindow.emissiveIntensity = 0.08;" + NL + "  M.latticeDoor4.emissiveIntensity = 0.08;" + NL + "  M.latticeDoor2.emissiveIntensity = 0.08;"),
    ]
    for a, b in reps:
        assert a in s, 'missing materials: ' + a[:70]
        s = s.replace(a, b)
    p.write_text(s, encoding='utf-8')
    print('materials patched')
else:
    print('materials already patched')
