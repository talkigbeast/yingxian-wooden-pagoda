import * as THREE from 'three';

// ---------------------------------------------------------------------------
// 确定性伪随机 & 画布工具
// ---------------------------------------------------------------------------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(c, { repeat = null, srgb = true, clamp = false } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

export function cloneTex(tex, rx = 1, ry = 1) {
  const t = tex.clone();
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

// ---------------------------------------------------------------------------
// 木纹
// ---------------------------------------------------------------------------
function drawWood(ctx, w, h, seed, colors, vertical = true) {
  const rnd = mulberry32(seed);
  const c0 = colors.base;
  const c1 = colors.dark;
  const c2 = colors.light;
  ctx.save();
  if (!vertical) {
    ctx.translate(w, 0);
    ctx.rotate(Math.PI / 2);
    [w, h] = [h, w];
    ctx.scale(1, 1);
  }
  ctx.fillStyle = c0;
  ctx.fillRect(0, 0, w, h);
  // 大色块
  for (let i = 0; i < 26; i++) {
    const x = rnd() * w;
    const ww = 8 + rnd() * 46;
    const g = ctx.createLinearGradient(x, 0, x + ww, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, rnd() > 0.5 ? hexA(c2, 0.08 + rnd() * 0.12) : hexA(c1, 0.1 + rnd() * 0.16));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, ww, h);
  }
  // 木纹长线
  for (let i = 0; i < 360; i++) {
    const x = rnd() * w;
    const amp = 1 + rnd() * 5;
    const freq = 0.008 + rnd() * 0.02;
    const ph = rnd() * 10;
    ctx.beginPath();
    for (let y = -10; y <= h + 10; y += 14) {
      const xx = x + Math.sin(y * freq + ph) * amp + Math.sin(y * freq * 2.7 + ph) * amp * 0.35;
      if (y === -10) ctx.moveTo(xx, y);
      else ctx.lineTo(xx, y);
    }
    ctx.strokeStyle = rnd() > 0.42 ? hexA(c1, 0.06 + rnd() * 0.2) : hexA(c2, 0.05 + rnd() * 0.15);
    ctx.lineWidth = 0.5 + rnd() * 1.8;
    ctx.stroke();
  }
  // 节疤
  for (let k = 0; k < 4; k++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 4 + rnd() * 10;
    for (let j = 4; j >= 0; j--) {
      ctx.beginPath();
      ctx.ellipse(x, y, r * (j + 1) * 0.55, r * (j + 1) * 1.1, 0, 0, Math.PI * 2);
      ctx.strokeStyle = hexA(c1, 0.12 + j * 0.04);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.fillStyle = hexA(c1, 0.4);
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.45, r * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // 细颗粒
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,235,200,0.035)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 3);
  }
  ctx.restore();
}

function hexA(hex, a) {
  const c = new THREE.Color(hex);
  const s = c.clone().convertLinearToSRGB();
  return `rgba(${Math.round(s.r * 255)},${Math.round(s.g * 255)},${Math.round(s.b * 255)},${a})`;
}

export function woodTexture({ seed = 1, base = '#7d4a2c', dark = '#3a1c10', light = '#c0854f', vertical = true, repeat = [1, 1] } = {}) {
  const c = canvas(512, 512);
  drawWood(c.getContext('2d'), 512, 512, seed, { base, dark, light }, vertical);
  return toTexture(c, { repeat });
}

// ---------------------------------------------------------------------------
// 屋瓦：筒瓦 + 板瓦 + 瓦垄叠压
// ---------------------------------------------------------------------------
export function tileTexture() {
  const w = 512, h = 512, cols = 8, rows = 11;
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(77);
  const cw = w / cols, rh = h / rows;
  ctx.fillStyle = '#34373a';
  ctx.fillRect(0, 0, w, h);
  for (let col = -1; col < cols + 1; col++) {
    const x0 = col * cw;
    const bw = cw * 0.52;
    const bx = x0 + (cw - bw) / 2;
    // 板瓦沟槽底色
    const trough = ctx.createLinearGradient(x0, 0, x0 + cw, 0);
    trough.addColorStop(0, '#26282a');
    trough.addColorStop(0.2, '#45494d');
    trough.addColorStop(0.5, '#393d41');
    trough.addColorStop(0.8, '#45494d');
    trough.addColorStop(1, '#212325');
    ctx.fillStyle = trough;
    ctx.fillRect(x0, 0, cw, h);
    // 筒瓦
    const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
    grad.addColorStop(0, '#36393c');
    grad.addColorStop(0.16, '#63676c');
    grad.addColorStop(0.45, '#9298a0');
    grad.addColorStop(0.62, '#7e848b');
    grad.addColorStop(0.86, '#505459');
    grad.addColorStop(1, '#2c2f32');
    for (let r = 0; r < rows; r++) {
      const y0 = r * rh;
      // 每一块筒瓦：上端被上一块压住，下端出挑
      ctx.fillStyle = grad;
      ctx.fillRect(bx, y0 + 1.5, bw, rh - 2.5);
      // 上下叠压阴影
      const sh = ctx.createLinearGradient(0, y0, 0, y0 + rh);
      sh.addColorStop(0, 'rgba(10,10,9,0.72)');
      sh.addColorStop(0.12, 'rgba(10,10,9,0.28)');
      sh.addColorStop(0.3, 'rgba(255,255,255,0)');
      sh.addColorStop(0.8, 'rgba(255,250,235,0.08)');
      sh.addColorStop(0.94, 'rgba(20,18,15,0.35)');
      sh.addColorStop(1, 'rgba(8,8,7,0.85)');
      ctx.fillStyle = sh;
      ctx.fillRect(bx, y0 + 1, bw, rh - 1.5);
      // 瓦唇高光
      ctx.fillStyle = 'rgba(206,208,204,0.34)';
      ctx.beginPath();
      ctx.ellipse(bx + bw * 0.5, y0 + rh - 4.5, bw * 0.36, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // 筒瓦两侧沟影
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(bx - 2, 0, 2.5, h);
    ctx.fillRect(bx + bw - 1, 0, 2.5, h);
  }
  // 风化：青苔、水渍、深浅斑驳
  for (let i = 0; i < 180; i++) {
    const x = rnd() * w, y = rnd() * h, r = 4 + rnd() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rnd() > 0.35;
    g.addColorStop(0, dark ? 'rgba(22,22,19,0.26)' : 'rgba(210,203,186,0.12)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 26; i++) {
    const x = rnd() * w, y = rnd() * h, r = 8 + rnd() * 28;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(86,94,74,0.2)');
    g.addColorStop(1, 'rgba(86,94,62,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = toTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// ---------------------------------------------------------------------------
// 石作：条石、台基、铺地
// ---------------------------------------------------------------------------
export function stoneTexture({ seed = 11, base = '#b6ad9d', rows = 4, cols = 3, size = 512, joint = '#5f574c' } = {}) {
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.fillStyle = joint;
  ctx.fillRect(0, 0, size, size);
  const bh = size / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * bh;
    const off = (r % 2) * (size / cols / 2) + (rnd() - 0.5) * 14;
    for (let k = -1; k < cols + 1; k++) {
      const x = k * (size / cols) + off;
      const w = size / cols;
      const col = new THREE.Color(base).offsetHSL((rnd() - 0.5) * 0.02, (rnd() - 0.5) * 0.05, (rnd() - 0.5) * 0.08);
      ctx.fillStyle = '#' + col.getHexString();
      ctx.fillRect(x + 2.2, y + 2.2, w - 4.4, bh - 4.4);
      // 石面渐变
      const g = ctx.createLinearGradient(x, y, x + w, y + bh);
      g.addColorStop(0, 'rgba(255,250,240,0.1)');
      g.addColorStop(0.5, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(30,25,18,0.14)');
      ctx.fillStyle = g;
      ctx.fillRect(x + 2.2, y + 2.2, w - 4.4, bh - 4.4);
      // 边缘倒角高光
      ctx.fillStyle = 'rgba(255,248,235,0.13)';
      ctx.fillRect(x + 2.2, y + 2.2, w - 4.4, 2);
      ctx.fillStyle = 'rgba(20,16,12,0.2)';
      ctx.fillRect(x + 2.2, y + bh - 4, w - 4.4, 2);
    }
  }
  // 石面斑驳
  for (let i = 0; i < 1700; i++) {
    const x = rnd() * size, y = rnd() * size;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(60,52,42,0.07)' : 'rgba(255,246,230,0.07)';
    ctx.fillRect(x, y, 1 + rnd() * 3, 1 + rnd() * 3);
  }
  for (let i = 0; i < 16; i++) {
    const x = rnd() * size, y = rnd() * size;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 30 + rnd() * 50);
    g.addColorStop(0, 'rgba(74,72,52,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 80, y - 80, 160, 160);
  }
  return toTexture(c);
}

export function pavingTexture(seed = 5) {
  const size = 1024;
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.fillStyle = '#5e5a52';
  ctx.fillRect(0, 0, size, size);
  const cols = 7, rows = 7, cw = size / cols, ch = size / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * cw * 0.5;
    for (let k = -1; k < cols + 1; k++) {
      const x = k * cw + off, y = r * ch;
      const l = 0.36 + (rnd() - 0.5) * 0.08;
      const col = new THREE.Color().setHSL(0.09 + (rnd() - 0.5) * 0.02, 0.06, l);
      ctx.fillStyle = '#' + col.getHexString();
      ctx.fillRect(x + 2.5, y + 2.5, cw - 5, ch - 5);
      const g = ctx.createRadialGradient(x + cw * 0.4, y + ch * 0.35, 4, x + cw * 0.5, y + ch * 0.5, cw * 0.8);
      g.addColorStop(0, 'rgba(255,240,215,0.1)');
      g.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = g;
      ctx.fillRect(x + 2.5, y + 2.5, cw - 5, ch - 5);
    }
  }
  for (let i = 0; i < 5200; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(30,25,20,0.07)' : 'rgba(255,240,220,0.05)';
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 3, 1 + rnd() * 3);
  }
  for (let i = 0; i < 40; i++) {
    const x = rnd() * size, y = rnd() * size, r = 20 + rnd() * 70;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rnd() > 0.5 ? 'rgba(50,54,36,0.16)' : 'rgba(190,170,140,0.1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return toTexture(c);
}

export function plasterTexture({ seed = 21, base = '#bcae98', dark = '#84745f' } = {}) {
  const size = 512;
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * size, y = rnd() * size, r = 20 + rnd() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const darkBlob = rnd() > 0.4;
    g.addColorStop(0, darkBlob ? hexA(dark, 0.16 + rnd() * 0.14) : 'rgba(255,246,225,0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 雨水流痕
  for (let i = 0; i < 26; i++) {
    const x = rnd() * size;
    const w = 3 + rnd() * 12;
    const g = ctx.createLinearGradient(0, 0, 0, size);
    g.addColorStop(0, 'rgba(70,55,40,0.18)');
    g.addColorStop(0.6, 'rgba(70,55,40,0.06)');
    g.addColorStop(1, 'rgba(70,55,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, rnd() * size * 0.3, w, size * (0.4 + rnd() * 0.6));
  }
  // 裂纹
  for (let k = 0; k < 7; k++) {
    let x = rnd() * size, y = rnd() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 0; j < 8; j++) {
      x += (rnd() - 0.5) * 44;
      y += 12 + rnd() * 28;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(52,42,32,0.28)';
    ctx.lineWidth = 1 + rnd();
    ctx.stroke();
  }
  for (let i = 0; i < 1500; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(60,48,35,0.05)' : 'rgba(255,245,225,0.05)';
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  return toTexture(c);
}

// ---------------------------------------------------------------------------
// 格扇门窗（返回 {map, glow}）
// ---------------------------------------------------------------------------
export function latticeTexture({ door = false, leaves = 4, seed = 1, W = 512, H = 768 } = {}) {
  const rnd = mulberry32(seed);
  const mapC = canvas(W, H), glowC = canvas(W, H);
  const m = mapC.getContext('2d'), g = glowC.getContext('2d');
  const paperH = door ? H * 0.68 : H;

  function drawPaper(ctx) {
    const gr = ctx.createLinearGradient(0, 0, 0, paperH);
    gr.addColorStop(0, '#57524a');
    gr.addColorStop(0.35, '#837c70');
    gr.addColorStop(0.7, '#6c665c');
    gr.addColorStop(1, '#413c36');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, W, paperH);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * W, y = rnd() * paperH, r = 10 + rnd() * 60;
      const gg = ctx.createRadialGradient(x, y, 0, x, y, r);
      gg.addColorStop(0, rnd() > 0.5 ? 'rgba(90,60,25,0.09)' : 'rgba(255,246,220,0.12)');
      gg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  function drawGlowPaper(ctx) {
    const gr = ctx.createLinearGradient(0, 0, 0, paperH);
    gr.addColorStop(0, '#fff3d6');
    gr.addColorStop(0.5, '#ffe2ae');
    gr.addColorStop(1, '#f5c987');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, W, paperH);
  }
  function drawWood(ctx, colorMode) {
    // colorMode: 'color' | 'black'
    const wood = colorMode === 'black' ? '#000' : '#3a2218';
    const woodHi = colorMode === 'black' ? '#000' : '#6c4631';
    const thick = W * 0.04;
    // 外框
    ctx.fillStyle = wood;
    ctx.fillRect(0, 0, W, thick);
    ctx.fillRect(0, H - thick, W, thick);
    ctx.fillRect(0, 0, thick, H);
    ctx.fillRect(W - thick, 0, thick, H);
    if (colorMode === 'color') {
      ctx.fillStyle = woodHi;
      ctx.fillRect(thick * 0.5, thick * 0.45, W - thick, 3);
      ctx.fillRect(thick * 0.45, thick, 3, H - thick * 2);
    }
    // 格心区
    const innerX = thick, innerY = thick, innerW = W - thick * 2, innerH = paperH - thick * 2;
    // 步步锦式格网：方格 + 内套方框
    const cell = Math.max(22, innerW / 14);
    ctx.strokeStyle = wood;
    ctx.lineCap = 'square';
    // 主格网
    for (let x = innerX + cell; x < innerX + innerW - 2; x += cell) {
      ctx.lineWidth = (Math.round((x - innerX) / cell) % 3 === 0) ? 8 : 5;
      ctx.beginPath(); ctx.moveTo(x, innerY); ctx.lineTo(x, innerY + innerH); ctx.stroke();
      if (colorMode === 'color') {
        ctx.strokeStyle = 'rgba(150,104,72,0.36)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(x - 1.5, innerY); ctx.lineTo(x - 1.5, innerY + innerH); ctx.stroke();
        ctx.strokeStyle = wood;
      }
    }
    for (let y = innerY + cell; y < innerY + innerH - 2; y += cell) {
      ctx.lineWidth = (Math.round((y - innerY) / cell) % 3 === 0) ? 8 : 5;
      ctx.beginPath(); ctx.moveTo(innerX, y); ctx.lineTo(innerX + innerW, y); ctx.stroke();
      if (colorMode === 'color') {
        ctx.strokeStyle = 'rgba(150,104,72,0.36)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(innerX, y - 1.5); ctx.lineTo(innerX + innerW, y - 1.5); ctx.stroke();
        ctx.strokeStyle = wood;
      }
    }
    // 每扇中的小方框（步步锦）
    for (let li = 0; li < leaves; li++) {
      const lx = thick + (innerW / leaves) * li;
      const lw = innerW / leaves;
      // 扇间立框
      ctx.fillStyle = wood;
      ctx.fillRect(lx - 7, 0, 14, H);
      if (colorMode === 'color') {
        ctx.fillStyle = woodHi;
        ctx.fillRect(lx - 5.5, thick + 6, 2.2, H - thick * 2 - 12);
      }
      // 小方框
      const cols2 = Math.max(2, Math.round(lw / cell));
      const bw = lw / cols2;
      const rows2 = Math.max(3, Math.round(innerH / cell));
      const bh = innerH / rows2;
      ctx.strokeStyle = wood;
      ctx.lineWidth = 4;
      for (let ix = 0; ix < cols2; ix++) {
        for (let iy = 0; iy < rows2; iy++) {
          if ((ix + iy) % 2 === 0) {
            const x = lx + ix * bw + bw * 0.24;
            const y = innerY + iy * bh + bh * 0.24;
            ctx.strokeRect(x, y, bw * 0.52, bh * 0.52);
          }
        }
      }
    }
    // 门扇裙板
    if (door) {
      const y0 = paperH;
      const panelH = H - paperH;
      ctx.fillStyle = colorMode === 'black' ? '#000' : '#3b1b10';
      ctx.fillRect(0, y0, W, panelH);
      // 腰枋
      ctx.fillStyle = colorMode === 'black' ? '#000' : '#5a2a17';
      ctx.fillRect(0, y0 - 6, W, 14);
      for (let li = 0; li < leaves; li++) {
        const lx = thick + (innerW / leaves) * li;
        const lw = innerW / leaves;
        if (colorMode === 'color') {
          const g = ctx.createLinearGradient(lx, y0, lx + lw, H);
          g.addColorStop(0, '#5f2e1a');
          g.addColorStop(0.5, '#48200f');
          g.addColorStop(1, '#34150b');
          ctx.fillStyle = g;
          ctx.fillRect(lx + 8, y0 + 14, lw - 16, panelH - 28);
          // 裙板线脚
          ctx.strokeStyle = '#8b4a28';
          ctx.lineWidth = 3;
          ctx.strokeRect(lx + lw * 0.16, y0 + 28, lw * 0.68, panelH * 0.34);
          ctx.strokeStyle = 'rgba(0,0,0,0.4)';
          ctx.lineWidth = 2;
          ctx.strokeRect(lx + lw * 0.16 + 3, y0 + 31, lw * 0.68, panelH * 0.34);
          ctx.strokeStyle = '#7a3f22';
          ctx.strokeRect(lx + lw * 0.16, y0 + panelH * 0.56, lw * 0.68, panelH * 0.28);
        }
      }
      ctx.fillStyle = colorMode === 'black' ? '#000' : '#3b1b10';
      ctx.fillRect(0, H - thick, W, thick);
    }
  }
  // 上色
  drawPaper(m);
  drawWood(m, 'color');
  // 发光遮罩
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);
  if (!door) {
    drawGlowPaper(g);
  } else {
    g.save();
    g.beginPath(); g.rect(0, 0, W, paperH); g.clip();
    drawGlowPaper(g);
    g.restore();
    if (door) {
      // 裙板不发光
      g.fillStyle = '#000'; g.fillRect(0, paperH, W, H - paperH);
    }
  }
  drawWood(g, 'black');
  // 做旧
  for (let i = 0; i < 900; i++) {
    m.fillStyle = rnd() > 0.5 ? 'rgba(20,10,5,0.06)' : 'rgba(255,220,170,0.04)';
    m.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 5);
  }
  const map = toTexture(mapC, { clamp: true });
  const glow = toTexture(glowC, { clamp: true });
  return { map, glow };
}

// ---------------------------------------------------------------------------
// 匾额书法
// ---------------------------------------------------------------------------
export function plaqueTexture(text, { vertical = false, seal = '御笔', tone = 'blue' } = {}) {
  const W = vertical ? 420 : 1100, H = vertical ? 1100 : 400;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(text.length * 97 + (vertical ? 3 : 7));
  // 匾底：blue 蓝底金字 / wood 深木底金字 / aged 风化浅木底墨字（对照西、东立面实拍旧匾）
  const aged = tone === 'aged';
  const board = aged ? ['#b7a37c', '#cbb88f', '#9c8862'] : (tone === 'wood' ? ['#1c130d', '#2a1c12', '#0d0806'] : ['#0d131d', '#182438', '#090d14']);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, board[0]);
  bg.addColorStop(0.45, board[1]);
  bg.addColorStop(1, board[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  // 木纹/漆面斑驳
  for (let i = 0; i < 160; i++) {
    const y = rnd() * H;
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(255,220,160,0.035)' : 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 0.6 + rnd() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 14, W * 0.7, y + (rnd() - 0.5) * 14, W, y + (rnd() - 0.5) * 8);
    ctx.stroke();
  }
  // 边框（blue/wood 为贴金线；aged 为深褐木框 + 内侧细线）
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
  }
  // 四角云纹
  const corners = [[px + 24, py + 24, 1, 1], [W - px - 24, py + 24, -1, 1], [px + 24, H - py - 24, 1, -1], [W - px - 24, H - py - 24, -1, -1]];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sx, sy);
    ctx.strokeStyle = aged ? 'rgba(52,38,24,0.7)' : '#d9b46a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 46); ctx.quadraticCurveTo(0, 0, 46, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(22, 22, 13, Math.PI * 0.2, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(48, 10, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  // 大字：aged 为墨书（深褐近黑，带纸面晕染）；其余为贴金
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
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const drawChar = (ch, x, y, fs) => {
    ctx.font = `900 ${fs}px "KaiTi","STKaiti","Noto Serif SC","SimSun",serif`;
    // 阴刻投影 / 墨迹外晕
    ctx.fillStyle = aged ? 'rgba(40,28,16,0.35)' : 'rgba(0,0,0,0.72)';
    ctx.fillText(ch, x + (aged ? 4 : 5), y + (aged ? 5 : 7));
    ctx.lineWidth = aged ? 8 : 5;
    ctx.strokeStyle = aged ? 'rgba(46,34,20,0.55)' : '#5a3a16';
    ctx.strokeText(ch, x, y);
    ctx.fillStyle = gold;
    ctx.fillText(ch, x, y);
    // 高光
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.restore();
  };
  if (vertical) {
    const fs = Math.min(230, (H - 190) / chars.length * 0.92);
    const step = (H - 190) / chars.length;
    chars.forEach((ch, i) => drawChar(ch, W / 2, 95 + step * (i + 0.5) + 4, fs));
    // 左侧小字款识
    ctx.save();
    ctx.font = '400 34px "KaiTi","Noto Serif SC",serif';
    ctx.fillStyle = aged ? 'rgba(52,38,22,0.8)' : 'rgba(224,196,138,0.82)';
    ctx.textAlign = 'center';
    [...'金明昌五年七月十五日建'].forEach((ch, i) => ctx.fillText(ch, 62, 120 + i * 38));
    ctx.restore();
    // 印章
    drawSeal(ctx, W - 96, H - 128, 70, seal);
  } else {
    const fs = Math.min(250, (W - 250) / chars.length * 0.9, H * 0.68);
    const usable = W - 250;
    const cell = usable / chars.length;
    // 传统匾额自右向左读
    chars.forEach((ch, i) => drawChar(ch, W - 95 - cell * (i + 0.5), H / 2 + 6, fs));
    drawSeal(ctx, 78, H / 2 - 46, 74, seal);
  }
  const tex = toTexture(c, { clamp: true });
  return tex;
}

function drawSeal(ctx, x, y, size, text) {
  ctx.save();
  ctx.fillStyle = '#a63426';
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x - size / 2, y - size / 2, size, size, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f5e3c2';
  ctx.font = `700 ${text.length > 2 ? size * 0.36 : size * 0.5}px "KaiTi","Noto Serif SC",serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (text.length > 2) {
    ctx.fillText(text.slice(0, 2), x, y - size * 0.2);
    ctx.fillText(text.slice(2), x, y + size * 0.2);
  } else {
    ctx.fillText(text, x, y + 2);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 一层壁画（六幅如来像，程序化写意重绘）
// ---------------------------------------------------------------------------
export function muralTexture(index) {
  const W = 560, H = 720;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(1000 + index * 37);
  const palettes = [
    { bg1: '#4b2a1c', bg2: '#241510', halo: ['#c7933f', '#3d6e62', '#8f2f22'], robe: ['#a34027', '#d07a3f'], trim: '#2f6a62' },
    { bg1: '#263c36', bg2: '#131c1b', halo: ['#d2a24e', '#7b2e22', '#2f6f66'], robe: ['#8f2c22', '#c56b36'], trim: '#c9a154' },
    { bg1: '#4a211e', bg2: '#1f1010', halo: ['#d8a955', '#31615e', '#a94a2c'], robe: ['#2f6d62', '#9a3a26'], trim: '#d4a650' },
    { bg1: '#3e2d1d', bg2: '#1b130c', halo: ['#c99846', '#7e2d21', '#3a6e64'], robe: ['#9c3a24', '#cc7c44'], trim: '#3c7268' },
    { bg1: '#1f3345', bg2: '#0e1720', halo: ['#d9ae5a', '#8c3224', '#2f6f6b'], robe: ['#7d2a22', '#bf6f38'], trim: '#d6aa55' },
    { bg1: '#44291b', bg2: '#1f130c', halo: ['#d3a34d', '#3d665d', '#a03a25'], robe: ['#a34528', '#d38545'], trim: '#2e655f' },
  ];
  const p = palettes[index % palettes.length];
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, p.bg1);
  bg.addColorStop(1, p.bg2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 背景云气
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rnd() > 0.5 ? 'rgba(213,170,95,0.12)' : 'rgba(45,110,100,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 卷云纹
  ctx.strokeStyle = 'rgba(222,186,116,0.34)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const x = 40 + rnd() * (W - 80), y = 60 + rnd() * (H - 120), s = 0.6 + rnd() * 0.8;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-48, 10);
    ctx.bezierCurveTo(-40, -16, -10, -20, -4, 2);
    ctx.bezierCurveTo(2, 24, -24, 28, -26, 10);
    ctx.bezierCurveTo(-28, -2, -10, -4, -8, 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.bezierCurveTo(20, 2, 42, 6, 58, 22);
    ctx.stroke();
    ctx.restore();
  }

  // 头光与身光
  const cx = W / 2, cy = H * 0.4;
  ctx.lineWidth = 14;
  ctx.strokeStyle = p.halo[1];
  ctx.beginPath(); ctx.arc(cx, cy, 205, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.strokeStyle = p.halo[0];
  ctx.beginPath(); ctx.arc(cx, cy, 192, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,198,128,0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, 178, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2;
    ctx.fillStyle = i % 2 ? 'rgba(235,201,130,0.65)' : 'rgba(60,110,100,0.7)';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 164, cy + Math.sin(a) * 164, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  // 身光
  ctx.strokeStyle = p.halo[2];
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.ellipse(cx, cy + 170, 150, 250, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(226,190,116,0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(cx, cy + 170, 136, 236, 0, 0, Math.PI * 2); ctx.stroke();

  // 莲座
  ctx.fillStyle = '#2b6a60';
  ctx.beginPath();
  ctx.ellipse(cx, H * 0.86, 190, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI + (i + 0.5) * (Math.PI / 11);
    const x = cx + Math.cos(a) * 150;
    const y = H * 0.855 + Math.sin(a) * 26;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2);
    const grad = ctx.createLinearGradient(0, -48, 0, 10);
    grad.addColorStop(0, '#e6c88e');
    grad.addColorStop(0.6, '#c77f52');
    grad.addColorStop(1, p.halo[2]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -50);
    ctx.bezierCurveTo(28, -24, 24, 6, 0, 12);
    ctx.bezierCurveTo(-24, 6, -28, -24, 0, -50);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,30,20,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }

  // 佛身：结跏趺坐
  const robe = ctx.createLinearGradient(cx - 140, cy, cx + 140, H * 0.84);
  robe.addColorStop(0, p.robe[1]);
  robe.addColorStop(0.5, p.robe[0]);
  robe.addColorStop(1, '#5e1f18');
  // 双腿
  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(cx - 188, H * 0.82);
  ctx.bezierCurveTo(cx - 175, H * 0.72, cx - 110, H * 0.69, cx - 40, H * 0.72);
  ctx.bezierCurveTo(cx - 15, H * 0.67, cx + 15, H * 0.67, cx + 40, H * 0.72);
  ctx.bezierCurveTo(cx + 110, H * 0.69, cx + 175, H * 0.72, cx + 188, H * 0.82);
  ctx.bezierCurveTo(cx + 130, H * 0.89, cx + 50, H * 0.865, cx, H * 0.88);
  ctx.bezierCurveTo(cx - 50, H * 0.865, cx - 130, H * 0.89, cx - 188, H * 0.82);
  ctx.fill();
  // 躯干
  ctx.beginPath();
  ctx.moveTo(cx - 124, cy + 118);
  ctx.bezierCurveTo(cx - 156, cy + 176, cx - 120, cy + 240, cx - 72, cy + 282);
  ctx.bezierCurveTo(cx - 30, cy + 306, cx + 30, cy + 306, cx + 72, cy + 282);
  ctx.bezierCurveTo(cx + 120, cy + 240, cx + 156, cy + 176, cx + 124, cy + 118);
  ctx.bezierCurveTo(cx + 82, cy + 70, cx + 46, cy + 58, cx + 30, cy + 52);
  ctx.lineTo(cx - 30, cy + 52);
  ctx.bezierCurveTo(cx - 46, cy + 58, cx - 82, cy + 70, cx - 124, cy + 118);
  ctx.fill();
  // 衣纹
  ctx.strokeStyle = 'rgba(55,20,14,0.5)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 104 + i * 9, cy + 136 + i * 22);
    ctx.quadraticCurveTo(cx - 30 + i * 6, cy + 190 + i * 17, cx + 10 + i * 10, cy + 168 + i * 20);
    ctx.stroke();
  }
  // 袈裟斜披（青绿色）
  ctx.fillStyle = p.trim;
  ctx.beginPath();
  ctx.moveTo(cx - 116, cy + 126);
  ctx.bezierCurveTo(cx - 60, cy + 95, cx + 20, cy + 112, cx + 88, cy + 178);
  ctx.bezierCurveTo(cx + 108, cy + 208, cx + 96, cy + 250, cx + 60, cy + 268);
  ctx.bezierCurveTo(cx + 24, cy + 210, cx - 30, cy + 160, cx - 110, cy + 154);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(226,190,116,0.7)';
  ctx.lineWidth = 4;
  ctx.stroke();
  // 双手结定印
  ctx.fillStyle = '#d9b07a';
  ctx.beginPath(); ctx.ellipse(cx, H * 0.755, 62, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,30,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(cx, H * 0.745, 30, 11, 0, 0, Math.PI * 2); ctx.stroke();

  // 颈部、头部
  ctx.fillStyle = '#d9b07a';
  ctx.fillRect(cx - 30, cy + 4, 60, 58);
  ctx.beginPath();
  ctx.ellipse(cx, cy - 54, 66, 80, 0, 0, Math.PI * 2);
  ctx.fill();
  const face = ctx.createLinearGradient(cx - 60, cy - 120, cx + 60, cy + 10);
  face.addColorStop(0, '#f0d2a0');
  face.addColorStop(0.55, '#dab27c');
  face.addColorStop(1, '#b98756');
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.ellipse(cx, cy - 54, 62, 76, 0, 0, Math.PI * 2); ctx.fill();
  // 发髻
  ctx.fillStyle = '#20273b';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 104, 62, 44, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy - 140, 28, 22, 0, 0, Math.PI * 2); ctx.fill();
  // 耳朵
  ctx.fillStyle = '#c99a68';
  ctx.beginPath(); ctx.ellipse(cx - 64, cy - 44, 11, 32, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 64, cy - 44, 11, 32, 0, 0, Math.PI * 2); ctx.fill();
  // 眉眼
  ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 40, cy - 60); ctx.quadraticCurveTo(cx - 26, cy - 70, cx - 12, cy - 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 12, cy - 60); ctx.quadraticCurveTo(cx + 26, cy - 70, cx + 40, cy - 60); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx - 42, cy - 82); ctx.quadraticCurveTo(cx - 26, cy - 90, cx - 10, cy - 84); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 10, cy - 84); ctx.quadraticCurveTo(cx + 26, cy - 90, cx + 42, cy - 82); ctx.stroke();
  // 白毫
  ctx.fillStyle = '#fff3dc'; ctx.beginPath(); ctx.arc(cx, cy - 80, 6, 0, Math.PI * 2); ctx.fill();
  // 鼻、口
  ctx.strokeStyle = 'rgba(105,62,40,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx - 8, cy - 54); ctx.lineTo(cx - 11, cy - 36); ctx.quadraticCurveTo(cx, cy - 28, cx + 10, cy - 36); ctx.stroke();
  ctx.fillStyle = '#9c4436';
  ctx.beginPath(); ctx.ellipse(cx, cy - 14, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(70,30,22,0.7)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(cx - 14, cy - 14); ctx.quadraticCurveTo(cx, cy - 10, cx + 14, cy - 14); ctx.stroke();

  // 两侧胁侍菩萨
  for (const side of [-1, 1]) {
    const x = cx + side * 215, y = H * 0.56;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = 'rgba(218,182,120,0.9)';
    ctx.beginPath(); ctx.ellipse(0, -78, 26, 30, 0, 0, Math.PI * 2); ctx.fill(); // 头
    ctx.fillStyle = '#2a6a62';
    ctx.beginPath(); ctx.ellipse(0, -104, 27, 18, 0, Math.PI, Math.PI * 2); ctx.fill();
    const rb = ctx.createLinearGradient(0, -50, 0, 160);
    rb.addColorStop(0, p.trim); rb.addColorStop(1, p.robe[0]);
    ctx.fillStyle = rb;
    ctx.beginPath();
    ctx.moveTo(-22, -48); ctx.bezierCurveTo(-46, 10, -40, 110, -34, 170);
    ctx.lineTo(34, 170); ctx.bezierCurveTo(40, 110, 46, 10, 22, -48);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(230,200,130,0.6)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = 'rgba(218,182,120,0.9)';
    ctx.beginPath(); ctx.ellipse(0, -28, 16, 22, 0, 0, Math.PI * 2); ctx.fill(); // 净瓶/合掌
    ctx.restore();
  }
  // 飘带/天花
  ctx.strokeStyle = 'rgba(224,188,118,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + (rnd() - 0.5) * 120, 40);
    ctx.bezierCurveTo(cx + (rnd() - 0.5) * 420, 100, cx + (rnd() - 0.5) * 420, 160, cx + (rnd() - 0.5) * 300, 210);
    ctx.stroke();
  }
  ctx.restore();

  // 做旧：烟熏、起甲、裂纹
  const age = ctx.createLinearGradient(0, 0, 0, H);
  age.addColorStop(0, 'rgba(15,8,4,0.34)');
  age.addColorStop(0.3, 'rgba(15,8,4,0.04)');
  age.addColorStop(0.8, 'rgba(20,10,5,0.1)');
  age.addColorStop(1, 'rgba(12,6,3,0.38)');
  ctx.fillStyle = age;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(18,10,6,0.12)' : 'rgba(230,200,150,0.05)';
    const r = 1 + rnd() * 6;
    ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, r, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 22; i++) {
    let x = rnd() * W, y = rnd() * H;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < 5; j++) { x += (rnd() - 0.5) * 30; y += (rnd() - 0.5) * 40; ctx.lineTo(x, y); }
    ctx.strokeStyle = 'rgba(20,12,8,0.3)'; ctx.lineWidth = 1 + rnd(); ctx.stroke();
  }
  // 画框边饰
  ctx.strokeStyle = 'rgba(30,16,10,0.85)'; ctx.lineWidth = 14; ctx.strokeRect(7, 7, W - 14, H - 14);
  ctx.strokeStyle = 'rgba(205,163,88,0.55)'; ctx.lineWidth = 3; ctx.strokeRect(20, 20, W - 40, H - 40);
  return toTexture(c, { clamp: true });
}

// ---------------------------------------------------------------------------
// 大殿门板（朱漆门钉）
// ---------------------------------------------------------------------------
export function doorTexture(seed = 31) {
  const W = 512, H = 1024;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#7e2619');
  g.addColorStop(0.5, '#5c1a12');
  g.addColorStop(1, '#3e100c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 木板拼缝
  for (let i = 0; i < 6; i++) {
    const x = (i + 0.5) * (W / 6);
    ctx.fillStyle = 'rgba(20,6,4,0.42)'; ctx.fillRect(x - 2, 0, 4, H);
    ctx.fillStyle = 'rgba(255,180,130,0.08)'; ctx.fillRect(x + 2, 0, 2, H);
  }
  for (let i = 0; i < 70; i++) {
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(30,8,5,0.25)' : 'rgba(215,125,85,0.1)';
    ctx.lineWidth = 1 + rnd() * 2;
    const x = rnd() * W;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 8, H * 0.3, x - 8, H * 0.6, x + 3, H); ctx.stroke();
  }
  // 门钉
  const rows = 7, cols = 5;
  for (let r = 0; r < rows; r++) {
    for (let cc = 0; cc < cols; cc++) {
      const x = 62 + cc * ((W - 124) / (cols - 1));
      const y = 90 + r * ((H - 190) / (rows - 1));
      const rg = ctx.createRadialGradient(x - 6, y - 8, 2, x, y, 22);
      rg.addColorStop(0, '#ffe6a8');
      rg.addColorStop(0.35, '#c79a45');
      rg.addColorStop(0.8, '#7c5720');
      rg.addColorStop(1, '#3a240c');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(x, y, 19, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath(); ctx.arc(x + 3, y + 5, 20, 0, Math.PI * 2); ctx.globalCompositeOperation = 'destination-over'; ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  // 铺首衔环
  const kx = W / 2, ky = H * 0.58;
  ctx.strokeStyle = '#a97c35'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.arc(kx, ky + 74, 52, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#e0bd76'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(kx, ky + 74, 58, 0, Math.PI * 2); ctx.stroke();
  const kg = ctx.createRadialGradient(kx - 12, ky - 12, 4, kx, ky, 52);
  kg.addColorStop(0, '#f0cf86'); kg.addColorStop(0.6, '#a8762f'); kg.addColorStop(1, '#4b3011');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(kx, ky, 48, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5b3a14';
  ctx.beginPath(); ctx.arc(kx - 16, ky - 6, 8, 0, Math.PI * 2); ctx.arc(kx + 16, ky - 6, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(90,25,15,0.65)';
  ctx.fillRect(kx - 40, ky + 28, 80, 22);
  return toTexture(c, { clamp: true });
}

// ---------------------------------------------------------------------------
// 佛龛背光（火焰纹 + 化身佛）
// ---------------------------------------------------------------------------
export function mandorlaTexture() {
  const W = 768, H = 1024;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1c0e0a';
  ctx.fillRect(0, 0, W, H);
  const cx = W / 2;
  // 舟形背光裁剪
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, 24);
  ctx.bezierCurveTo(cx + 170, 160, cx + 352, 360, cx + 352, 610);
  ctx.bezierCurveTo(cx + 352, 830, cx + 190, 988, cx, 1000);
  ctx.bezierCurveTo(cx - 190, 988, cx - 352, 830, cx - 352, 610);
  ctx.bezierCurveTo(cx - 352, 360, cx - 170, 160, cx, 24);
  ctx.closePath();
  ctx.clip();
  const g = ctx.createRadialGradient(cx, 600, 40, cx, 600, 520);
  g.addColorStop(0, '#ffd88c');
  g.addColorStop(0.25, '#c9863a');
  g.addColorStop(0.55, '#8e3320');
  g.addColorStop(0.8, '#3d6260');
  g.addColorStop(1, '#1d2626');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 火焰纹
  const draws = (n, r0, r1, col, lw) => {
    ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = r0 + Math.sin(i * 3.1) * 14;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * r, 610 + Math.sin(a) * r * 1.12);
      ctx.rotate(a + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(20, -34, -8, -66, 6, -112 + (i % 3) * 8);
      ctx.bezierCurveTo(26, -70, 24, -30, 0, 0);
      ctx.stroke();
      ctx.restore();
    }
  };
  draws(34, 395, 520, 'rgba(245,206,128,0.9)', 6);
  draws(28, 330, 460, 'rgba(255,232,170,0.62)', 4);
  draws(22, 250, 380, 'rgba(50,120,110,0.8)', 5);
  // 内心同心圆
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = i % 2 ? 'rgba(247,215,148,0.7)' : 'rgba(55,120,108,0.72)';
    ctx.lineWidth = i % 2 ? 4 : 8;
    ctx.beginPath();
    ctx.ellipse(cx, 590, 150 + i * 30, 190 + i * 34, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // 化身佛
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    const x = cx + Math.cos(a) * 278, y = 600 + Math.sin(a) * 320;
    ctx.fillStyle = 'rgba(28,18,14,0.55)';
    ctx.beginPath(); ctx.arc(x, y, 32, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f1cf8b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 32, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#f3d28f';
    ctx.beginPath(); ctx.arc(x, y - 8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 13, y + 16); ctx.quadraticCurveTo(x, y - 4, x + 13, y + 16); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // 描金外缘
  ctx.strokeStyle = '#e8c37c'; ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx, 24);
  ctx.bezierCurveTo(cx + 170, 160, cx + 352, 360, cx + 352, 610);
  ctx.bezierCurveTo(cx + 352, 830, cx + 190, 988, cx, 1000);
  ctx.bezierCurveTo(cx - 190, 988, cx - 352, 830, cx - 352, 610);
  ctx.bezierCurveTo(cx - 352, 360, cx - 170, 160, cx, 24);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(40,100,95,0.85)'; ctx.lineWidth = 4;
  ctx.stroke();
  return toTexture(c, { clamp: true });
}

// ---------------------------------------------------------------------------
// 藻井彩画带
// ---------------------------------------------------------------------------
export function caissonTexture() {
  const W = 512, H = 128;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(55);
  ctx.fillStyle = '#143c3c';
  ctx.fillRect(0, 0, W, H);
  // 上下金边
  for (const y of [8, H - 8]) {
    ctx.fillStyle = '#c59a4c'; ctx.fillRect(0, y - 4, W, 8);
    ctx.fillStyle = '#0c2426'; ctx.fillRect(0, y - 14, W, 6);
    ctx.fillStyle = '#7c2b20'; ctx.fillRect(0, y + 8, W, 6);
  }
  // 连续云纹与莲座
  for (let i = 0; i < 4; i++) {
    const x = 64 + i * 128;
    // 莲花
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx.fillStyle = k % 2 ? '#d8a64e' : '#b3422a';
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * 20, 64 + Math.sin(a) * 20, 15, 7, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f0d28e';
    ctx.beginPath(); ctx.arc(x, 64, 10, 0, Math.PI * 2); ctx.fill();
    // 云纹
    ctx.strokeStyle = 'rgba(224,186,112,0.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 26, 64); ctx.bezierCurveTo(x + 40, 34, x + 66, 34, x + 64, 56);
    ctx.bezierCurveTo(x + 84, 50, x + 88, 78, x + 64, 80);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 58, 68, 7, 0, Math.PI * 2); ctx.stroke();
    // 绿云
    ctx.strokeStyle = 'rgba(104,180,160,0.75)';
    ctx.beginPath();
    ctx.moveTo(x - 26, 64); ctx.bezierCurveTo(x - 40, 96, x - 66, 94, x - 62, 72);
    ctx.stroke();
  }
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = 'rgba(240,210,140,0.5)';
    ctx.beginPath(); ctx.arc(rnd() * W, 28 + rnd() * 72, 1.5 + rnd() * 2, 0, Math.PI * 2); ctx.fill();
  }
  const tex = toTexture(c);
  return tex;
}

// 藻井中心团龙
export function caissonCenterTexture() {
  const S = 512;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0f2e30';
  ctx.fillRect(0, 0, S, S);
  ctx.translate(S / 2, S / 2);
  for (let ring = 4; ring >= 0; ring--) {
    ctx.strokeStyle = ring % 2 ? '#c69a4c' : '#2d6e68';
    ctx.lineWidth = 8 - ring;
    ctx.beginPath(); ctx.arc(0, 0, 40 + ring * 46, 0, Math.PI * 2); ctx.stroke();
  }
  // 团龙（盘旋曲线）
  ctx.strokeStyle = '#e6bd6d'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 150; i++) {
    const t = i / 150;
    const a = t * Math.PI * 3.2;
    const r = 20 + t * 168;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = '#8c3a22'; ctx.lineWidth = 6;
  ctx.stroke();
  // 龙鳞点
  for (let i = 0; i < 70; i++) {
    const t = i / 70;
    const a = t * Math.PI * 3.2;
    const r = 20 + t * 168;
    ctx.fillStyle = 'rgba(255,235,180,0.75)';
    ctx.beginPath(); ctx.arc(Math.cos(a) * r + Math.sin(a) * 9, Math.sin(a) * r - Math.cos(a) * 9, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#b64027';
  ctx.beginPath(); ctx.arc(16, -10, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2d38f';
  ctx.beginPath(); ctx.arc(8, -16, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8a34a';
  ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
  return toTexture(c, { clamp: true });
}

export function friezeTexture() {
  const W = 512, H = 128;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2a1512';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#6e2219'; ctx.fillRect(0, 0, W, 16); ctx.fillRect(0, H - 16, W, 16);
  ctx.fillStyle = '#c59b52'; ctx.fillRect(0, 14, W, 4); ctx.fillRect(0, H - 18, W, 4);
  for (let i = 0; i < 8; i++) {
    const x = 32 + i * 64;
    ctx.fillStyle = 'rgba(37,92,86,0.85)';
    ctx.beginPath(); ctx.arc(x, 64, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d3aa5c'; ctx.lineWidth = 4; ctx.stroke();
    // 小坐佛
    ctx.fillStyle = '#e4c282';
    ctx.beginPath(); ctx.arc(x, 56, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 12, 82); ctx.quadraticCurveTo(x, 58, x + 12, 82); ctx.closePath(); ctx.fill();
  }
  return toTexture(c);
}

// 泥土 / 草地纹理
export function earthTexture() {
  const S = 512;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(303);
  ctx.fillStyle = '#8c8a67';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 150; i++) {
    const x = rnd() * S, y = rnd() * S, r = 14 + rnd() * 60;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rnd() > 0.5 ? 'rgba(116,120,80,0.5)' : 'rgba(150,128,92,0.4)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 3000; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(60,60,40,0.2)' : 'rgba(190,180,130,0.15)';
    ctx.fillRect(rnd() * S, rnd() * S, 1 + rnd() * 3, 1 + rnd() * 3);
  }
  return toTexture(c, { repeat: [40, 40] });
}

// 树叶（用于远处的柔和树冠贴图不必要；树采用低多边形体块）
export function barkTexture() {
  const c = canvas(256, 256);
  drawWood(c.getContext('2d'), 256, 256, 909, { base: '#5a4a3a', dark: '#2e241c', light: '#8c7a62' }, true);
  return toTexture(c, { repeat: [2, 2] });
}

// ---------------------------------------------------------------------------
// 远景农田拼布（应县盆地平畴）
// ---------------------------------------------------------------------------
export function farmlandTexture() {
  const S = 1024;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(20261);
  ctx.fillStyle = '#8f8a66';
  ctx.fillRect(0, 0, S, S);
  const palette = ['#8f9465', '#778459', '#63764f', '#9a8a5f', '#a89a6d', '#6d724d', '#54694a', '#9c906b', '#807656', '#657452'];
  const rows = 13;
  let y = -10;
  for (let r = 0; r < rows; r++) {
    const rh = S / rows * (0.75 + rnd() * 0.5);
    let x = -30 - rnd() * 60;
    while (x < S + 40) {
      const rw = S / 15 * (0.6 + rnd() * 1.4);
      ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
      ctx.fillRect(x, y, rw + 1, rh + 1);
      // 田垄
      const strip = rnd() > 0.45;
      const nStrips = 6 + Math.floor(rnd() * 10);
      ctx.strokeStyle = rnd() > 0.5 ? 'rgba(50,55,30,0.16)' : 'rgba(235,222,170,0.13)';
      ctx.lineWidth = 1 + rnd() * 1.2;
      for (let k = 1; k < nStrips; k++) {
        ctx.beginPath();
        if (strip) { const yy = y + (rh * k) / nStrips; ctx.moveTo(x + 2, yy); ctx.lineTo(x + rw - 2, yy); }
        else { const xx = x + (rw * k) / nStrips; ctx.moveTo(xx, y + 2); ctx.lineTo(xx, y + rh - 2); }
        ctx.stroke();
      }
      // 田埂树影
      ctx.fillStyle = 'rgba(46,64,36,0.38)';
      if (rnd() > 0.35) {
        const nT = 2 + Math.floor(rnd() * 4);
        for (let k = 0; k < nT; k++) {
          const tx = x + rnd() * rw, ty = y + (rnd() > 0.5 ? 1 : rh - 1);
          ctx.beginPath(); ctx.arc(tx, ty, 1.4 + rnd() * 2.0, 0, Math.PI * 2); ctx.fill();
        }
      }
      // 沟渠 / 田间路
      if (rnd() > 0.82) {
        ctx.strokeStyle = 'rgba(212,201,170,0.65)';
        ctx.lineWidth = 2 + rnd() * 2.5;
        ctx.beginPath(); ctx.moveTo(x, y + rh); ctx.lineTo(x + rw, y + rh + (rnd() - 0.5) * 4); ctx.stroke();
      }
      x += rw;
    }
    ctx.fillStyle = 'rgba(58,66,42,0.34)';
    ctx.fillRect(-10, y + rh - 1.2, S + 20, 2.4);
    y += rh;
  }
  // 村落（灰瓦土墙聚落）
  for (let v = 0; v < 7; v++) {
    const cx = rnd() * S, cy = rnd() * S, n = 10 + Math.floor(rnd() * 16);
    for (let k = 0; k < n; k++) {
      const bx = cx + (rnd() - 0.5) * 64, by = cy + (rnd() - 0.5) * 46;
      const bw = 5 + rnd() * 9, bh = 4 + rnd() * 7;
      ctx.fillStyle = rnd() > 0.3 ? 'rgba(126,119,106,0.9)' : 'rgba(154,138,114,0.9)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = 'rgba(66,62,56,0.65)';
      ctx.fillRect(bx, by, bw, 2);
    }
  }
  // 蜿蜒乡道
  ctx.strokeStyle = 'rgba(206,192,160,0.6)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(60, 980); ctx.bezierCurveTo(260, 760, 180, 520, 380, 330); ctx.bezierCurveTo(520, 200, 760, 180, 980, 60); ctx.stroke();
  // 轻微整体明暗
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(40,45,25,0.05)' : 'rgba(245,232,190,0.05)';
    ctx.fillRect(rnd() * S, rnd() * S, 2 + rnd() * 4, 2 + rnd() * 4);
  }
  return toTexture(c, { repeat: [1.6, 1.6] });
}

// ---------------------------------------------------------------------------
// 树木叶片簇贴图（透明底，配合 alphaTest 叶片卡片实例）
//   broadleaf 国槐/榆：羽状复叶小卵形叶簇
//   cypress   侧柏：鳞叶羽状小枝（竖向）
//   pine      油松：扇形松针束
// ---------------------------------------------------------------------------
export function leafClusterTexture(kind = 'broadleaf') {
  const S = 512;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const rnd = mulberry32(kind === 'pine' ? 7301 : kind === 'cypress' ? 5203 : 4107);
  const hsl = (h, s, l, a = 1) => `hsla(${h.toFixed(0)},${s.toFixed(0)}%,${l.toFixed(0)}%,${a})`;

  function leaf(x, y, len, wid, ang, h, s, l, vein = true) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = hsl(h, s, l);
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.bezierCurveTo(-len * 0.28, -wid, len * 0.22, -wid * 0.86, len * 0.5, 0);
    ctx.bezierCurveTo(len * 0.22, wid * 0.86, -len * 0.28, wid, -len * 0.5, 0);
    ctx.closePath(); ctx.fill();
    if (vein) {
      ctx.strokeStyle = hsl(h + 8, s * 0.75, l + 10, 0.5); ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-len * 0.44, 0); ctx.lineTo(len * 0.42, 0); ctx.stroke();
    }
    ctx.restore();
  }

  if (kind === 'broadleaf') {
    // 10 根羽状复叶小枝自中心放射
    const twigs = 11;
    for (let t = 0; t < twigs; t++) {
      const ang = (t / twigs) * Math.PI * 2 + (rnd() - 0.5) * 0.55;
      const len = 158 + rnd() * 74;
      const cx = 256 + Math.cos(ang) * 10, cy = 256 + Math.sin(ang) * 10;
      // 小枝
      ctx.strokeStyle = hsl(30, 26, 24); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cx + Math.cos(ang + 0.1) * len * 0.5, cy + Math.sin(ang + 0.1) * len * 0.5, cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx.stroke();
      const n = 8 + Math.floor(rnd() * 4);
      const tone = rnd(); // 每枝基色略有差异
      for (let k = 0; k < n; k++) {
        const u = 0.2 + 0.74 * ((k + 0.5) / n);
        const px = cx + Math.cos(ang) * len * u, py = cy + Math.sin(ang) * len * u;
        for (const side of [-1, 1]) {
          if (k === 0 && side === 1) continue;
          const ll = (36 + rnd() * 14) * (1 - u * 0.28);
          const la = ang + side * (1.02 + rnd() * 0.22) + (rnd() - 0.5) * 0.15;
          const yellow = rnd() > 0.945;
          const h = yellow ? 54 + rnd() * 10 : 88 + rnd() * 26 + tone * 8;
          leaf(px + Math.cos(la) * ll * 0.42, py + Math.sin(la) * ll * 0.42, ll, 9.5 + rnd() * 4.2, la, h, 36 + rnd() * 14, yellow ? 36 + rnd() * 8 : 19 + rnd() * 11 + tone * 4);
        }
      }
      // 顶生叶
      const ll2 = 42 + rnd() * 12;
      leaf(cx + Math.cos(ang) * (len + ll2 * 0.4), cy + Math.sin(ang) * (len + ll2 * 0.4), ll2, 10 + rnd() * 4, ang, 90 + rnd() * 24, 38 + rnd() * 12, 22 + rnd() * 10);
    }
    // 中心补叶，避免空心
    for (let k = 0; k < 14; k++) {
      const a = rnd() * 6.283, rr = 20 + rnd() * 70;
      leaf(256 + Math.cos(a) * rr, 256 + Math.sin(a) * rr, 32 + rnd() * 10, 9.5 + rnd() * 3, a + (rnd() - 0.5), 92 + rnd() * 24, 36 + rnd() * 12, 18 + rnd() * 9);
    }
  } else if (kind === 'cypress') {
    // 自下而上 7 条主枝，密被鳞叶小枝
    const drawSpray = (bx, by, dirAng, len, depth) => {
      const steps = Math.floor(len / 11);
      let x = bx, y = by, a = dirAng;
      for (let i = 0; i < steps; i++) {
        const u = i / steps;
        a += (rnd() - 0.5) * 0.12;
        const nx = x + Math.cos(a) * 11, ny = y + Math.sin(a) * 11;
        ctx.strokeStyle = hsl(118 + rnd() * 14, 26, 20 + rnd() * 5); ctx.lineWidth = 2.6 * (1 - u * 0.5);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
        // 两侧鳞叶小枝
        const bl = (30 + rnd() * 26) * (1 - u * 0.62);
        for (const side of [-1, 1]) {
          if (rnd() > 0.9) continue;
          const ba = a + side * (0.72 + rnd() * 0.3);
          const ex = nx + Math.cos(ba) * bl, ey = ny + Math.sin(ba) * bl;
          ctx.strokeStyle = hsl(128 + rnd() * 16, 24, 21 + rnd() * 5); ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(nx, ny); ctx.quadraticCurveTo(nx + Math.cos(ba) * bl * 0.55, ny + Math.sin(ba) * bl * 0.55 - 2, ex, ey); ctx.stroke();
          // 鳞叶
          const nS = Math.max(3, Math.floor(bl / 6));
          for (let q = 0; q < nS; q++) {
            const v = (q + 0.5) / nS;
            const sx = nx + (ex - nx) * v, sy = ny + (ey - ny) * v;
            const sa = ba + side * 0.5 * (q % 2 ? 1 : -1) + (rnd() - 0.5) * 0.4;
            ctx.save(); ctx.translate(sx, sy); ctx.rotate(sa);
            ctx.fillStyle = hsl(112 + rnd() * 22, 24 + rnd() * 10, 20 + rnd() * 9 + (depth ? 3 : 0));
            ctx.beginPath(); ctx.ellipse(0, 0, 7.2, 2.7, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        }
        // 顶端鳞叶簇
        ctx.fillStyle = hsl(118 + rnd() * 20, 26, 24 + rnd() * 8);
        ctx.beginPath(); ctx.ellipse(nx, ny, 6.5, 3.2, a + 0.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(nx, ny, 6.5, 3.2, a - 0.6, 0, Math.PI * 2); ctx.fill();
        x = nx; y = ny;
      }
    };
    for (let s = 0; s < 7; s++) {
      const bx = 256 + (rnd() - 0.5) * 90 + (s - 3) * 12, by = 492 - rnd() * 16;
      const dirA = -Math.PI / 2 + (s - 3) * 0.13 + (rnd() - 0.5) * 0.14;
      drawSpray(bx, by, dirA, 330 + rnd() * 90, s % 2);
    }
  } else {
    // 松针：8 个扇面自下中部放射
    const cx = 256, cy = 408;
    const fans = 8;
    for (let f = 0; f < fans; f++) {
      const fa = -Math.PI + 0.32 + (f / (fans - 1)) * (Math.PI - 0.64) + (rnd() - 0.5) * 0.2;
      const baseLen = 130 + rnd() * 60;
      // 扇面骨架枝
      ctx.strokeStyle = hsl(28, 28, 24); ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      const ex = cx + Math.cos(fa) * baseLen * 0.82, ey = cy + Math.sin(fa) * baseLen * 0.82;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
      const nN = 26 + Math.floor(rnd() * 12);
      for (let k = 0; k < nN; k++) {
        const spread = (k / (nN - 1) - 0.5) * 1.18 + (rnd() - 0.5) * 0.1;
        const na = fa + spread;
        const nl = baseLen * (0.72 + rnd() * 0.42) * (1 - Math.abs(spread) * 0.22);
        const sx = cx + Math.cos(fa) * (10 + rnd() * 26), sy = cy + Math.sin(fa) * (10 + rnd() * 26) - 4;
        const tx = sx + Math.cos(na) * nl, ty = sy + Math.sin(na) * nl;
        const h = 104 + rnd() * 30, s = 26 + rnd() * 14, l = 15 + rnd() * 11;
        ctx.strokeStyle = hsl(h, s, l); ctx.lineWidth = 2.7 + rnd() * 1.2;
        ctx.beginPath(); ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + Math.cos(na) * nl * 0.5 + (rnd() - 0.5) * 12, sy + Math.sin(na) * nl * 0.5 + (rnd() - 0.5) * 12, tx, ty);
        ctx.stroke();
      }
    }
    // 基部针叶补充
    for (let k = 0; k < 60; k++) {
      const a = -Math.PI + rnd() * Math.PI; const l = 50 + rnd() * 80;
      ctx.strokeStyle = hsl(112 + rnd() * 24, 28 + rnd() * 10, 15 + rnd() * 9); ctx.lineWidth = 2.9;
      ctx.beginPath(); ctx.moveTo(cx + (rnd() - 0.5) * 26, cy);
      ctx.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); ctx.stroke();
    }
  }
  const tex = toTexture(c, { clamp: true });
  tex.anisotropy = 4;
  return tex;
}

// 树下柔和落影（替代昂贵的透明叶片阴影贴图）
export function blobShadowTexture() {
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(311);
  ctx.clearRect(0, 0, S, S);
  const blob = (x, y, r, a) => {
    const g = ctx.createRadialGradient(x, y, r * 0.12, x, y, r);
    g.addColorStop(0, `rgba(18,14,9,${a})`);
    g.addColorStop(0.55, `rgba(18,14,9,${a * 0.62})`);
    g.addColorStop(1, 'rgba(18,14,9,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  };
  blob(128, 128, 112, 0.5);
  for (let i = 0; i < 9; i++) {
    const a = rnd() * 6.28, d = 20 + rnd() * 52;
    blob(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 38 + rnd() * 34, 0.2 + rnd() * 0.18);
  }
  return toTexture(c, { clamp: true });
}

// ---------------------------------------------------------------------------
// 一层释迦牟尼坐像彩绘贴图（据实拍：贴金斑驳、朱红袈裟、石绿边饰团花）
// ---------------------------------------------------------------------------
function blobPath(ctx, cx, cy, rx, ry, rnd, lobes = 9) {
  const ph = Array.from({ length: lobes }, () => rnd() * 6.283);
  const n = 34;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * 6.283;
    const k = 1 + 0.13 * Math.sin(a * 3 + ph[0]) + 0.08 * Math.sin(a * 5 + ph[1]) + 0.05 * Math.sin(a * 7 + ph[2]) + 0.04 * Math.sin(a * 4 + ph[3]);
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

// 躯干：金身 + 烟熏铜绿 + 贴金剥落灰斑（u=0.5 为正面）
export function buddhaTorsoTexture() {
  const W = 1024, H = 1024;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(8801);
  // 底色：旧金
  const g = ctx.createLinearGradient(0, H, 0, 0);
  g.addColorStop(0, '#74542f'); g.addColorStop(0.22, '#a67a43'); g.addColorStop(0.46, '#bf9152');
  g.addColorStop(0.68, '#b3854a'); g.addColorStop(0.86, '#946b3c'); g.addColorStop(1, '#684a2c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // 大块熏黑 / 铜绿（前胸上缘、两腋、腰侧；正面可见区仅 u≈0.41–0.59，即 x≈420–605）
  const darkZones = [
    [474, 200, 44, 30, 0.46], [548, 204, 38, 26, 0.4], [510, 152, 52, 20, 0.4], [512, 214, 86, 24, 0.3],
    [392, 320, 30, 96, 0.5], [634, 320, 30, 96, 0.5], [414, 320, 16, 100, 0.3], [610, 320, 16, 100, 0.3],
    [512, 840, 64, 40, 0.26], [512, 990, 120, 36, 0.42],
  ];
  for (const [cx, cy, rx, ry, a] of darkZones) {
    blobPath(ctx, cx, cy, rx, ry, rnd);
    const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(rx, ry));
    rg.addColorStop(0, `rgba(36,26,18,${a})`); rg.addColorStop(0.6, `rgba(44,32,20,${a * 0.6})`); rg.addColorStop(1, 'rgba(44,32,20,0)');
    ctx.fillStyle = rg; ctx.fill();
  }
  // 腹部受光处仍保留较完整的亮金
  const belly = ctx.createRadialGradient(512, 566, 6, 512, 566, 96);
  belly.addColorStop(0, 'rgba(214,162,94,0.5)'); belly.addColorStop(0.55, 'rgba(198,144,78,0.28)'); belly.addColorStop(1, 'rgba(190,140,76,0)');
  ctx.fillStyle = belly; ctx.fillRect(0, 0, W, H);
  // 前胸整体旧化：烟熏与铜绿斑驳（覆盖正面可见区）
  for (let k = 0; k < 26; k++) {
    const cx = 424 + rnd() * 176, cy = 210 + rnd() * 300, rr = 12 + rnd() * 34;
    blobPath(ctx, cx, cy, rr, rr * (0.6 + rnd() * 0.7), rnd);
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(56,40,22,0.16)' : 'rgba(120,140,96,0.1)';
    ctx.fill();
  }
  // 贴金剥落：大块灰白底灰（照片中胸口数块大斑，均落在正面可见区）
  const patches = [
    [474, 366, 40, 72, 1.0], [550, 392, 29, 55, 0.95], [523, 306, 16, 12, 0.9], [470, 270, 13, 10, 0.85],
    [563, 318, 9, 8, 0.8], [512, 300, 8, 14, 0.7], [456, 448, 10, 16, 0.7], [568, 452, 8, 10, 0.62],
  ];
  for (const [cx, cy, rx, ry, a] of patches) {
    // 外圈暗褐过渡
    blobPath(ctx, cx, cy, rx * 1.1, ry * 1.1, rnd);
    ctx.fillStyle = `rgba(82,64,46,${0.42 * a})`; ctx.fill();
    // 灰泥底
    blobPath(ctx, cx, cy, rx, ry, rnd);
    const pg = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    pg.addColorStop(0, `rgba(198,186,164,${a})`); pg.addColorStop(0.55, `rgba(172,159,138,${a})`); pg.addColorStop(1, `rgba(150,136,116,${a})`);
    ctx.fillStyle = pg; ctx.fill();
    // 斑内残金碎屑 / 裂纹
    ctx.save();
    blobPath(ctx, cx, cy, rx * 0.94, ry * 0.94, rnd); ctx.clip();
    for (let k = 0; k < 16; k++) {
      ctx.fillStyle = rnd() > 0.55 ? 'rgba(206,164,96,0.5)' : 'rgba(96,84,68,0.42)';
      ctx.beginPath(); ctx.ellipse(cx + (rnd() - 0.5) * rx * 1.7, cy + (rnd() - 0.5) * ry * 1.7, 1.6 + rnd() * 5, 1.2 + rnd() * 3, rnd() * 3, 0, 6.283); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(80,66,50,0.4)'; ctx.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.moveTo(cx - rx + rnd() * rx, cy - ry * 0.6); ctx.lineTo(cx - rx * 0.2 + rnd() * rx * 1.2, cy + rnd() * ry * 0.5); ctx.stroke();
    }
    ctx.restore();
  }
  // 水渍垂痕（自剥落处向下）
  for (let k = 0; k < 9; k++) {
    const x = 430 + rnd() * 164, y0 = 380 + rnd() * 90, len = 30 + rnd() * 80;
    const sg = ctx.createLinearGradient(0, y0, 0, y0 + len);
    sg.addColorStop(0, 'rgba(58,40,24,0.16)'); sg.addColorStop(1, 'rgba(58,40,24,0)');
    ctx.strokeStyle = sg; ctx.lineWidth = 2 + rnd() * 3;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + (rnd() - 0.5) * 10, y0 + len); ctx.stroke();
  }
  // 细密金箔高光与旧化颗粒
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * W, y = rnd() * H;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(246,210,140,0.16)' : 'rgba(48,32,18,0.16)';
    ctx.fillRect(x, y, 1 + rnd() * 2.4, 1 + rnd() * 2.4);
  }
  return toTexture(c);
}

// 斜披袈裟宽边（纵向条带：镶边—石绿团花—朱红金云龙—石绿团花—镶边）
export function robeLapelTexture() {
  const W = 256, H = 512;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(9117);
  // 红地
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#6e2019'); g.addColorStop(0.5, '#8a2c21'); g.addColorStop(1, '#6e2019');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 朱红地金云龙卷草
  for (let y = 24; y < H; y += 86) {
    const cx = 128, cy = y;
    ctx.strokeStyle = 'rgba(214,168,94,0.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40, a = t * Math.PI * 2.4 + y * 0.02;
      const r = 6 + t * 34;
      const px = cx + Math.cos(a) * r * (i % 2 ? 1 : 0.82), py = cy + Math.sin(a) * r * 0.9;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = '#e6c17c'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 6.283); ctx.fill();
    ctx.strokeStyle = 'rgba(122,46,32,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(84, cy + 28); ctx.quadraticCurveTo(128, cy + 44, 172, cy + 28); ctx.stroke();
  }
  // 两侧石绿团花带
  const band = (x0, x1) => {
    const bw = x1 - x0, bx = (x0 + x1) / 2;
    ctx.fillStyle = '#1f4b46'; ctx.fillRect(x0, 0, bw, H);
    ctx.fillStyle = 'rgba(38,88,80,0.55)';
    for (let y = 0; y < H; y += 16) ctx.fillRect(x0, y, bw, 7);
    for (let k = 0; k < 4; k++) {
      const cy = 64 + k * 128, r = bw * 0.34;
      // 叶
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047 + k * 0.5;
        ctx.fillStyle = i % 2 ? '#3d7a63' : '#2c6156';
        ctx.beginPath(); ctx.ellipse(bx + Math.cos(a) * r * 1.35, cy + Math.sin(a) * r * 1.35, r * 0.5, r * 0.24, a, 0, 6.283); ctx.fill();
      }
      // 花瓣
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.283 + k * 0.4;
        ctx.fillStyle = i % 2 ? '#e3cda9' : '#d59a8c';
        ctx.beginPath(); ctx.ellipse(bx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r * 0.5, r * 0.27, a, 0, 6.283); ctx.fill();
        ctx.strokeStyle = 'rgba(120,50,38,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.fillStyle = '#c9553a'; ctx.beginPath(); ctx.arc(bx, cy, r * 0.34, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#f0d69a'; ctx.beginPath(); ctx.arc(bx, cy, r * 0.15, 0, 6.283); ctx.fill();
      // 金藤
      ctx.strokeStyle = 'rgba(210,170,96,0.8)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(bx, cy + r * 1.6); ctx.bezierCurveTo(bx + r, cy + r * 1.3, bx - r, cy + r * 2.4, bx, cy + 128 - r * 1.6); ctx.stroke();
    }
  };
  band(22, 92);
  band(164, 234);
  // 镶边（米白/金线/石绿细线）
  const trim = (x0, x1) => {
    ctx.fillStyle = '#d8c6a2'; ctx.fillRect(x0, 0, x1 - x0, H);
    ctx.fillStyle = '#b98d4f'; ctx.fillRect(x0 + 2, 0, 3, H); ctx.fillRect(x1 - 5, 0, 3, H);
    ctx.fillStyle = '#8f2f22'; ctx.fillRect(x0 + (x1 - x0) * 0.42, 0, 4, H);
    // 米白地上的小团花
    for (let y = 28; y < H; y += 56) {
      ctx.fillStyle = '#8f2f22'; ctx.beginPath(); ctx.arc((x0 + x1) / 2, y, 4.6, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#2c6156'; ctx.beginPath(); ctx.arc((x0 + x1) / 2, y + 28, 3.4, 0, 6.283); ctx.fill();
    }
  };
  trim(0, 22); trim(234, 256);
  // 分界线
  for (const x of [22, 92, 164, 234]) { ctx.fillStyle = 'rgba(20,14,10,0.55)'; ctx.fillRect(x - 2, 0, 4, H); }
  // 旧化颗粒
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(30,20,14,0.16)' : 'rgba(240,206,150,0.1)';
    ctx.fillRect(rnd() * W, rnd() * H, 1.6, 1.6);
  }
  return toTexture(c);
}

// 朱红袈裟衣料（袖、披肩、垂袖）：红地 + 暗花云龙 + 金线
export function robeClothTexture() {
  const S = 512;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(7331);
  const g = ctx.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, '#7c261d'); g.addColorStop(0.5, '#8e3025'); g.addColorStop(1, '#6b2019');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  // 织纹
  for (let y = 0; y < S; y += 4) { ctx.fillStyle = 'rgba(40,14,10,0.12)'; ctx.fillRect(0, y, S, 1); }
  for (let x = 0; x < S; x += 4) { ctx.fillStyle = 'rgba(255,220,180,0.035)'; ctx.fillRect(x, 0, 1, S); }
  // 暗花团龙 / 云卷（沥粉堆金）
  const curls = (cx, cy, sc, col) => {
    ctx.strokeStyle = col; ctx.lineWidth = 2.6 * sc; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 30; i++) {
      const t = i / 30, a = t * 6.0 + 0.4, r = (4 + t * 24) * sc;
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.72;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx + 2 * sc, cy - 2 * sc, 2.4 * sc, 0, 6.283); ctx.fill();
  };
  for (let gy = 0; gy < 2; gy++) {
    for (let gx = 0; gx < 2; gx++) {
      const ox = 128 + gx * 256, oy = 128 + gy * 256;
      curls(ox - 28, oy - 10, 1.2, 'rgba(208,162,92,0.62)');
      curls(ox + 30, oy + 24, 0.9, 'rgba(208,162,92,0.5)');
      curls(ox + 8, oy - 46, 0.7, 'rgba(228,190,124,0.45)');
      // 小龙身（S 形）
      ctx.strokeStyle = 'rgba(200,152,84,0.55)'; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(ox - 56, oy + 46); ctx.bezierCurveTo(ox - 18, oy + 60, ox + 10, oy + 26, ox + 46, oy + 44); ctx.bezierCurveTo(ox + 66, oy + 56, ox + 58, oy + 76, ox + 38, oy + 70); ctx.stroke();
      // 鳞点
      for (let k = 0; k < 9; k++) {
        ctx.fillStyle = 'rgba(240,206,140,0.45)';
        ctx.beginPath(); ctx.arc(ox - 44 + k * 11, oy + 48 + Math.sin(k * 0.9) * 8, 2.4, 0, 6.283); ctx.fill();
      }
    }
  }
  // 旧化
  for (let i = 0; i < 60; i++) {
    const x = rnd() * S, y = rnd() * S, r = 8 + rnd() * 26;
    const sg = ctx.createRadialGradient(x, y, 1, x, y, r);
    sg.addColorStop(0, rnd() > 0.5 ? 'rgba(34,14,10,0.24)' : 'rgba(190,96,70,0.14)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(30,10,8,0.2)' : 'rgba(240,180,130,0.1)';
    ctx.fillRect(rnd() * S, rnd() * S, 1.6, 1.6);
  }
  return toTexture(c);
}

// 裙：朱红地 + 石绿/米白团花两行 + 顶部石绿裙腰（v=1 为顶部）
export function robeSkirtTexture() {
  const W = 1024, H = 512;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(6521);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#8a2f23'); g.addColorStop(0.5, '#7a261d'); g.addColorStop(1, '#5c1b15');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 竖向衣褶明暗
  for (let x = 0; x < W; x += 24) {
    const sx = x + Math.sin(x * 0.05) * 5;
    const sg = ctx.createLinearGradient(sx - 12, 0, sx + 12, 0);
    sg.addColorStop(0, 'rgba(30,10,8,0)'); sg.addColorStop(0.5, 'rgba(30,10,8,0.24)'); sg.addColorStop(1, 'rgba(30,10,8,0)');
    ctx.fillStyle = sg; ctx.fillRect(sx - 12, 78, 24, H - 78);
  }
  // 顶部裙腰：石绿地上金团花
  ctx.fillStyle = '#1f4a45'; ctx.fillRect(0, 0, W, 62);
  ctx.fillStyle = '#d9c6a2'; ctx.fillRect(0, 0, W, 8); ctx.fillRect(0, 56, W, 6);
  ctx.fillStyle = '#b88a4c'; ctx.fillRect(0, 9, W, 4); ctx.fillRect(0, 50, W, 4);
  for (let x = 32; x < W; x += 64) {
    ctx.fillStyle = '#c9553a'; ctx.beginPath(); ctx.arc(x, 32, 13, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ecd39a'; ctx.beginPath(); ctx.arc(x, 32, 5, 0, 6.283); ctx.fill();
    ctx.strokeStyle = 'rgba(222,182,108,0.9)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x + 32, 32, 9, 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 32, 32, 3, 0, 6.283); ctx.stroke();
  }
  // 团花两行
  const medallion = (cx, cy, R, variant) => {
    const cols = [
      ['#e4d0ac', '#d49888', '#2e625b', '#c9553a'],
      ['#d8bd90', '#bf7e70', '#3a746a', '#b34a34'],
    ][variant % 2];
    // 外环
    ctx.fillStyle = 'rgba(28,52,48,0.9)'; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, 6.283); ctx.fill();
    ctx.strokeStyle = '#d8b271'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, 6.283); ctx.stroke();
    ctx.fillStyle = cols[2]; ctx.beginPath(); ctx.arc(cx, cy, R * 0.98, 0, 6.283); ctx.fill();
    // 八瓣
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283 + 0.2;
      ctx.fillStyle = i % 2 ? cols[0] : cols[1];
      ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * R * 0.6, cy + Math.sin(a) * R * 0.6, R * 0.44, R * 0.25, a, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(110,44,32,0.55)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    // 内心
    ctx.fillStyle = cols[3]; ctx.beginPath(); ctx.arc(cx, cy, R * 0.32, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#f0d79c'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.13, 0, 6.283); ctx.fill();
    // 水滴 / 云头边饰
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283;
      ctx.fillStyle = i % 2 ? 'rgba(230,196,130,0.9)' : 'rgba(180,74,52,0.9)';
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * R * 1.26, cy + Math.sin(a) * R * 1.26, R * 0.075, 0, 6.283); ctx.fill();
    }
  };
  for (let k = 0; k < 8; k++) medallion(64 + k * 128, 172, 42, k);
  for (let k = 0; k < 6; k++) medallion(106 + k * 170, 372, 50, k + 1);
  // 底边金线
  ctx.fillStyle = '#d8b271'; ctx.fillRect(0, H - 16, W, 5);
  ctx.fillStyle = 'rgba(30,10,8,0.5)'; ctx.fillRect(0, H - 10, W, 10);
  // 旧化颗粒
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(26,12,8,0.2)' : 'rgba(236,190,130,0.12)';
    ctx.fillRect(rnd() * W, rnd() * H, 2, 2);
  }
  return toTexture(c);
}

// 袖口 / 领缘 / 腰带：横向石绿团花镶边（环绕重复）
export function robeTrimTexture() {
  const W = 512, H = 128;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1f4b46'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#dbc9a6'; ctx.fillRect(0, 0, W, 16); ctx.fillRect(0, H - 16, W, 16);
  ctx.fillStyle = '#b88a4c'; ctx.fillRect(0, 16, W, 5); ctx.fillRect(0, H - 21, W, 5);
  ctx.fillStyle = '#8f2f22'; ctx.fillRect(0, 21, W, 6); ctx.fillRect(0, H - 27, W, 6);
  // 米白边上的小红点
  for (let x = 16; x < W; x += 32) { ctx.fillStyle = '#8f2f22'; ctx.beginPath(); ctx.arc(x, 8, 3.2, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(x + 16, H - 8, 3.2, 0, 6.283); ctx.fill(); }
  // 石绿带上的团花与卷草
  for (let i = 0; i < 4; i++) {
    const cx = 64 + i * 128, cy = 64;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * 6.283;
      ctx.fillStyle = k % 2 ? '#e3cda9' : '#d59a8c';
      ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * 19, cy + Math.sin(a) * 19, 15, 8, a, 0, 6.283); ctx.fill();
    }
    ctx.fillStyle = '#c9553a'; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#f0d69a'; ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 6.283); ctx.fill();
    // 卷草
    ctx.strokeStyle = 'rgba(222,186,120,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 26, cy + 4); ctx.bezierCurveTo(cx + 40, cy - 18, cx + 58, cy - 8, cx + 52, cy + 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 26, cy - 4); ctx.bezierCurveTo(cx - 40, cy + 18, cx - 58, cy + 8, cx - 52, cy - 6); ctx.stroke();
    ctx.fillStyle = 'rgba(224,188,124,0.8)';
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(cx + 34 + k * 5, cy + 10 - (k % 2) * 10, 1.8, 0, 6.283); ctx.fill(); }
  }
  return toTexture(c);
}

// 斗八藻井千佛纹（小坐佛龛两排，连续重复）
export function thousandBuddhaTexture() {
  const W = 1024, H = 256;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(4471);
  ctx.fillStyle = '#2a1511'; ctx.fillRect(0, 0, W, H);
  // 上下边饰
  for (const y of [0, H - 18]) {
    ctx.fillStyle = '#c59a4c'; ctx.fillRect(0, y, W, 5);
    ctx.fillStyle = '#6e2219'; ctx.fillRect(0, y + 5, W, 6);
    ctx.fillStyle = '#2c6156'; ctx.fillRect(0, y + 11, W, 4);
  }
  const palettes = [
    ['#e6c98e', '#b64a34', '#2e6a62'], ['#dbbd83', '#8f3a2a', '#356f66'], ['#ecd39d', '#b58a45', '#7c2b20'],
    ['#e2c48a', '#3d7a63', '#a13c2c'], ['#e8cd95', '#a8482f', '#27574f'],
  ];
  const cols = 8, rows = 2;
  const cw = W / cols, ch = (H - 36) / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const cx = (k + 0.5) * cw, cy = 18 + (r + 0.5) * ch;
      const pal = palettes[Math.floor(rnd() * palettes.length)];
      // 龛框（壸门拱）
      ctx.fillStyle = 'rgba(16,26,24,0.75)';
      ctx.beginPath(); ctx.moveTo(cx - 30, cy + 46); ctx.lineTo(cx - 30, cy - 4); ctx.quadraticCurveTo(cx - 28, cy - 44, cx, cy - 46); ctx.quadraticCurveTo(cx + 28, cy - 44, cx + 30, cy - 4); ctx.lineTo(cx + 30, cy + 46); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#d0a659'; ctx.lineWidth = 3.2; ctx.stroke();
      // 头光
      ctx.fillStyle = 'rgba(52,104,92,0.85)'; ctx.beginPath(); ctx.arc(cx, cy - 12, 21, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#e8c98b'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = pal[2]; ctx.beginPath(); ctx.arc(cx, cy - 12, 14, 0, 6.283); ctx.fill();
      // 坐佛
      ctx.fillStyle = pal[0]; ctx.beginPath(); ctx.arc(cx, cy - 14, 8, 0, 6.283); ctx.fill(); // 头
      ctx.fillStyle = '#2a1c14'; ctx.beginPath(); ctx.arc(cx, cy - 20, 5, Math.PI, 0); ctx.fill(); // 发髻
      ctx.fillStyle = pal[1];
      ctx.beginPath(); ctx.moveTo(cx - 15, cy + 24); ctx.quadraticCurveTo(cx - 14, cy - 6, cx, cy - 6); ctx.quadraticCurveTo(cx + 14, cy - 6, cx + 15, cy + 24); ctx.closePath(); ctx.fill();
      // 莲座
      ctx.fillStyle = '#d8b474';
      ctx.beginPath(); ctx.ellipse(cx, cy + 28, 21, 7, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(140,52,36,0.85)';
      for (let s = -2; s <= 2; s++) { ctx.beginPath(); ctx.ellipse(cx + s * 8, cy + 29, 4.5, 2.6, 0, 0, 6.283); ctx.fill(); }
      // 龛间立柱
      ctx.fillStyle = '#7c2b20'; ctx.fillRect((k + 1) * cw - 3, 20, 6, H - 40);
      ctx.fillStyle = 'rgba(220,178,104,0.7)'; ctx.fillRect((k + 1) * cw - 1, 20, 2, H - 40);
    }
  }
  // 旧化
  for (let i = 0; i < 1500; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(20,10,8,0.22)' : 'rgba(236,200,140,0.1)';
    ctx.fillRect(rnd() * W, rnd() * H, 1.8, 1.8);
  }
  return toTexture(c, { repeat: [1, 1] });
}


// ---------------------------------------------------------------------------
// 檐口瓦当 / 滴水（实拍：瓦当为浅灰圆形浮雕圆盘，滴水为如意形垂片，风化发白）
// ---------------------------------------------------------------------------
export function tileCapTexture() {
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const cx = 128, cy = 128, R = 112;
  // 圆盘底：浅灰风化陶
  const base = ctx.createRadialGradient(cx - 26, cy - 30, 8, cx, cy, R);
  base.addColorStop(0, '#d9d5c8'); base.addColorStop(0.5, '#bdb9ab'); base.addColorStop(0.86, '#989486'); base.addColorStop(1, '#7c786c');
  ctx.fillStyle = base;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
  // 外缘
  ctx.strokeStyle = '#6f6b60'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R - 5, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,228,214,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R - 15, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = 'rgba(86,82,72,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R - 34, 0, 6.283); ctx.stroke();
  // 四瓣莲纹浮雕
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
  // 联珠纹
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    ctx.fillStyle = i % 2 ? 'rgba(226,222,208,0.85)' : 'rgba(104,100,90,0.8)';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76, 6, 0, 6.283); ctx.fill();
  }
  // 中心乳钉
  const cg = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 22);
  cg.addColorStop(0, '#efebdc'); cg.addColorStop(0.6, '#a9a598'); cg.addColorStop(1, '#6b675e');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 6.283); ctx.fill();
  // 风化斑
  const rnd = mulberry32(5521);
  for (let i = 0; i < 40; i++) {
    const a = rnd() * 6.283, r = rnd() * 100;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(70,68,60,0.16)' : 'rgba(240,238,226,0.14)';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2 + rnd() * 7, 0, 6.283); ctx.fill();
  }
  const tex = toTexture(c, { clamp: true });
  return tex;
}

export function tileDripTexture() {
  const W = 256, H = 224;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  // 如意形垂片：上宽下尖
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
  // 边框
  ctx.strokeStyle = 'rgba(84,80,70,0.8)'; ctx.lineWidth = 14; path(); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,226,212,0.6)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(38, 30); ctx.lineTo(218, 30); ctx.stroke();
  // 中脊与卷云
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

// ---------------------------------------------------------------------------
// 檐下风铃钟面（实拍：四棱方钟，做旧铜铁色，上部镂空花孔，满布绿锈与污渍）
// UV：单面，u 0→1 横向、v 0→1（图顶为钟肩）
// ---------------------------------------------------------------------------
export function bellBodyTexture() {
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(8823);
  // 铜底
  const g = ctx.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, '#8b7f66'); g.addColorStop(0.35, '#9c8e70'); g.addColorStop(0.75, '#7e7259'); g.addColorStop(1, '#5e5545');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  // 纵向锤痕/流痕
  for (let i = 0; i < 44; i++) {
    const x = rnd() * S, w = 1 + rnd() * 4;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(18,15,11,0.16)' : 'rgba(150,138,108,0.10)';
    ctx.fillRect(x, 20 + rnd() * 40, w, 120 + rnd() * 100);
  }
  // 两侧暗边（棱角阴影）
  for (const [x0, x1] of [[0, 26], [S - 26, S]]) {
    const sg = ctx.createLinearGradient(x0, 0, x1, 0);
    if (x0 === 0) { sg.addColorStop(0, 'rgba(10,8,6,0.55)'); sg.addColorStop(1, 'rgba(10,8,6,0)'); }
    else { sg.addColorStop(0, 'rgba(10,8,6,0)'); sg.addColorStop(1, 'rgba(10,8,6,0.55)'); }
    ctx.fillStyle = sg; ctx.fillRect(x0, 0, x1 - x0, S);
  }
  // 肩部凸箍
  ctx.fillStyle = 'rgba(126,114,88,0.55)'; ctx.fillRect(0, 30, S, 7);
  ctx.fillStyle = 'rgba(14,11,8,0.6)'; ctx.fillRect(0, 37, S, 4);
  // 镂空花孔（中心一朵四瓣 + 四角小孔，合为“海棠”形）
  ctx.fillStyle = '#0e0c09';
  const cy = 74;
  for (const [dx, dy, r] of [[0, -17, 8.5], [0, 17, 8.5], [-17, 0, 8.5], [17, 0, 8.5], [0, 0, 6]]) {
    ctx.beginPath(); ctx.ellipse(128 + dx, cy + dy, r + 3, r, 0, 0, 6.283); ctx.fill();
  }
  ctx.fillStyle = 'rgba(120,108,84,0.5)';
  for (const [dx, dy] of [[-17, -17], [17, -17], [-17, 17], [17, 17]]) { ctx.beginPath(); ctx.arc(128 + dx, cy + dy, 4, 0, 6.283); ctx.fill(); }
  // 下部纹带（凸弦纹两条）
  ctx.fillStyle = 'rgba(18,14,10,0.45)'; ctx.fillRect(0, 176, S, 5);
  ctx.fillStyle = 'rgba(128,116,92,0.4)'; ctx.fillRect(0, 170, S, 5);
  // 绿锈与泥渍
  for (let i = 0; i < 26; i++) {
    const x = rnd() * S, y = 50 + rnd() * 190, r = 8 + rnd() * 26;
    const pg = ctx.createRadialGradient(x, y, 1, x, y, r);
    pg.addColorStop(0, rnd() > 0.45 ? 'rgba(84,112,92,0.34)' : 'rgba(30,24,17,0.34)');
    pg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return toTexture(c, { clamp: true });
}

// ---------------------------------------------------------------------------
// 拱眼壁彩画（实拍：土黄/米白地，青绿行龙卷云，暗红描边，风化斑驳）
// 横向平铺：W 512 × H 192
// ---------------------------------------------------------------------------
export function gongyanTexture() {
  const W = 512, H = 196;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(9127);
  // 地仗：土黄灰泥（米黄至赭黄渐变）
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#ad9a76'); bg.addColorStop(0.28, '#cbbb96'); bg.addColorStop(0.6, '#c2b08a'); bg.addColorStop(1, '#9d8b69');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // 上下枋头：暗红地 + 土黄线 + 白粉线
  ctx.fillStyle = '#57291d'; ctx.fillRect(0, 0, W, 16); ctx.fillRect(0, H - 16, W, 16);
  ctx.fillStyle = '#c7a35e'; ctx.fillRect(0, 15, W, 3.5); ctx.fillRect(0, H - 18.5, W, 3.5);
  ctx.fillStyle = 'rgba(232,222,196,0.5)'; ctx.fillRect(0, 21, W, 1.5); ctx.fillRect(0, H - 22.5, W, 1.5);
  // 一道箍头线
  ctx.strokeStyle = 'rgba(90,52,36,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 28); ctx.lineTo(W, 28); ctx.moveTo(0, H - 28); ctx.lineTo(W, H - 28); ctx.stroke();

  // 青绿行龙 / 卷云带（两段循环，细线勾勒、留白底）
  for (let s2 = 0; s2 < 2; s2++) {
    const ox = s2 * 256;
    ctx.save(); ctx.translate(ox, 0);
    // 淡青绿晕底
    ctx.globalAlpha = 0.55;
    const wash = ctx.createLinearGradient(0, 40, 256, 160);
    wash.addColorStop(0, 'rgba(86,140,128,0)'); wash.addColorStop(0.3, 'rgba(86,140,128,0.28)');
    wash.addColorStop(0.7, 'rgba(70,124,140,0.22)'); wash.addColorStop(1, 'rgba(86,140,128,0)');
    ctx.fillStyle = wash; ctx.beginPath(); ctx.ellipse(128, 100, 118, 44, -0.08, 0, 6.283); ctx.fill();
    ctx.globalAlpha = 1;
    // 龙身（石绿，细长 S 形，深色勾边 + 白粉高光）
    const bodyPath = () => {
      ctx.beginPath();
      ctx.moveTo(14, 122);
      ctx.bezierCurveTo(46, 88, 62, 70, 92, 82);
      ctx.bezierCurveTo(122, 94, 128, 128, 152, 122);
      ctx.bezierCurveTo(178, 116, 186, 76, 214, 72);
      ctx.bezierCurveTo(232, 69, 242, 82, 244, 96);
    };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    bodyPath(); ctx.strokeStyle = '#332a22'; ctx.lineWidth = 15; ctx.stroke();
    bodyPath(); ctx.strokeStyle = '#5d9280'; ctx.lineWidth = 10.5; ctx.stroke();
    bodyPath(); ctx.strokeStyle = 'rgba(158,198,174,0.6)'; ctx.lineWidth = 4; ctx.stroke();
    // 腹甲节线（细密）
    ctx.strokeStyle = 'rgba(40,52,44,0.5)'; ctx.lineWidth = 1.4;
    const segs = [[40, 86], [56, 78], [70, 76], [86, 80], [102, 90], [118, 102], [134, 114], [150, 118], [166, 108], [182, 92], [198, 80], [214, 74], [230, 76]];
    for (const [x, y] of segs) {
      ctx.beginPath(); ctx.moveTo(x - 4, y - 7); ctx.lineTo(x + 5, y + 8); ctx.stroke();
    }
    // 龙首（回望，石青）
    ctx.save(); ctx.translate(244, 96); ctx.rotate(-0.5);
    ctx.fillStyle = '#3f7186'; ctx.beginPath(); ctx.ellipse(0, 0, 15, 9.5, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = '#2b2620'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2f5563'; ctx.beginPath(); ctx.moveTo(10, 3); ctx.lineTo(26, 11); ctx.lineTo(10, 10); ctx.closePath(); ctx.fill(); // 张口
    ctx.strokeStyle = '#d8c08a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-2, -7); ctx.quadraticCurveTo(-16, -22, -28, -28); ctx.stroke(); // 角
    ctx.fillStyle = '#ede0bc'; ctx.beginPath(); ctx.arc(3, -3, 2.4, 0, 6.283); ctx.fill(); // 眼
    ctx.restore();
    // 四爪
    ctx.strokeStyle = '#3e6f7e'; ctx.lineWidth = 4;
    for (const [x, y, a] of [[78, 110, 1.1], [118, 132, 1.9], [176, 104, -0.5]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, -8); ctx.moveTo(0, 0); ctx.lineTo(16, -1); ctx.moveTo(0, 0); ctx.lineTo(12, 8); ctx.stroke();
      ctx.restore();
    }
    // 卷云（石青/石绿细弧）
    for (const [cx, cy, r, flip, col] of [[56, 56, 11, 1, '#457489'], [108, 138, 10, -1, '#3f8372'], [152, 62, 9, 1, '#457489'], [206, 140, 10, -1, '#3f8372'], [232, 52, 8, 1, '#457489']]) {
      ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath();
      if (flip > 0) { ctx.arc(cx, cy, r, 0.25, 4.35); ctx.arc(cx - r * 0.35, cy + r * 0.15, r * 0.55, 4.1, 1.4); }
      else { ctx.arc(cx, cy, r, 2.5, 6.6); ctx.arc(cx + r * 0.35, cy - r * 0.1, r * 0.55, 0.4, 3.9); }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(236,226,200,0.4)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r - 4.5, 0.4, 3.6); ctx.stroke();
    }
    ctx.restore();
  }
  // 降尘、水渍：大面压灰
  for (let i = 0; i < 12; i++) {
    const x = rnd() * W, y = 30 + rnd() * (H - 60), r = 20 + rnd() * 50;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, 'rgba(84,70,50,0.14)'); g.addColorStop(1, 'rgba(84,70,50,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 风化剥落：露白灰泥 / 木底 / 残彩
  for (let i = 0; i < 40; i++) {
    const x = rnd() * W, y = 28 + rnd() * (H - 56), r = 4 + rnd() * 16;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    const pale = rnd() > 0.45;
    g.addColorStop(0, pale ? 'rgba(222,210,184,0.5)' : 'rgba(70,52,34,0.26)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 150; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(50,36,24,0.15)' : 'rgba(226,214,186,0.13)';
    ctx.fillRect(rnd() * W, 22 + rnd() * (H - 44), 1 + rnd() * 4, 1 + rnd() * 3);
  }
  // 细裂纹
  ctx.strokeStyle = 'rgba(60,44,30,0.22)'; ctx.lineWidth = 1;
  for (let i = 0; i < 6; i++) {
    let x = rnd() * W, y = 30 + rnd() * (H - 60);
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 26; y += (rnd() - 0.3) * 18; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  return toTexture(c);
}
