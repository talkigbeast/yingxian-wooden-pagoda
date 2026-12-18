# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent
p = base / 'src' / 'pagoda.js'
s = p.read_text(encoding='utf-8')

start = s.index("  function addBalcony(levelIdx) {")
end = s.index("  // ---------- 开始搭建：从下到上 ----------", start)
new_funcs = r'''  function addBalcony(levelIdx) {
    const lv = LEVELS[levelIdx];
    const layer = 'f' + (levelIdx + 1);
    const a = lv.apothem;
    const fy = lv.floorY;
    const aOut = a + 1.08, aIn = a - 0.22;
    const aRail = aOut - 0.06;
    const y0 = fy + 0.07; // 平座板面
    const halfR = aRail * TAN22;
    const faceW = halfR * 2;
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const sector = sectors[f];
      // ---- 楼板（上、下表面）+ 板边 ----
      kit.set(layer, 'balcony', 'floor');
      const top = new THREE.Mesh(makeRingFace(aOut, aIn, fy + 0.07, f, 0.16, true), M.woodFloor);
      top.receiveShadow = true; top.castShadow = true; sector.add(top);
      const bot = new THREE.Mesh(makeRingFace(aOut, aIn, fy - 0.09, f, 0.16, false), M.beam);
      bot.castShadow = true; sector.add(bot);
      addBox(sector, M.frameRed, faceW + 0.1, 0.11, 0.15, ang, aOut + 0.02, 0, fy + 0.1);
      addBox(sector, M.beam, faceW + 0.1, 0.26, 0.22, ang, aOut - 0.02, 0, fy - 0.05);
      // ---- 勾栏（寻杖 / 盆唇 / 地栿 / 蜀柱小斗 / 华板 / 角柱宝珠）----
      kit.set(layer, 'balcony', 'rail');
      const L = faceW - 0.2; // 寻杖、盆唇、地栿净长：两端抵角柱而不交叠
      // 寻杖（扶手）+ 上压条
      addBox(sector, M.railing, L, 0.125, 0.15, ang, aRail, 0, y0 + 0.99);
      addBox(sector, M.railing, L, 0.035, 0.19, ang, aRail, 0, y0 + 1.06, { cast: false });
      // 盆唇
      addBox(sector, M.railing, L, 0.06, 0.11, ang, aRail, 0, y0 + 0.66);
      // 地栿
      addBox(sector, M.railing, L, 0.1, 0.13, ang, aRail, 0, y0 + 0.15);
      // 每面 +s 端角柱（每角仅设一次，柱头小斗 + 宝珠）
      addBox(sector, M.railing, 0.2, 1.32, 0.2, ang, aRail, halfR, y0 + 0.66);
      addBox(sector, M.railing, 0.27, 0.08, 0.27, ang, aRail, halfR, y0 + 1.34, { cast: false });
      addBox(sector, M.railing, 0.15, 0.09, 0.15, ang, aRail, halfR, y0 + 1.42, { cast: false });
      {
        const p = facePoint(ang, aRail, halfR, y0 + 1.54, new THREE.Vector3());
        const m = new THREE.Matrix4().compose(p, new THREE.Quaternion(), new THREE.Vector3(0.34, 0.4, 0.34));
        balusterList.push({ m, finial: true, a: kit.cur });
      }
      // 每面两根蜀柱（三分点）+ 柱头小斗
      for (const sg of [-1, 1]) {
        const sp = sg * halfR / 3;
        addBox(sector, M.railing, 0.11, 1.0, 0.14, ang, aRail, sp, y0 + 0.5);
        addBox(sector, M.bracketPale, 0.2, 0.07, 0.18, ang, aRail, sp, y0 + 1.035, { cast: false });
        addBox(sector, M.bracketPale, 0.12, 0.07, 0.12, ang, aRail, sp, y0 + 1.10, { cast: false });
      }
      // 华板（三间，位于地栿与盆唇之间；带开光与残彩）
      const bay = faceW / 3;
      for (let b = 0; b < 3; b++) {
        const sc = -halfR + bay * (b + 0.5);
        const pw = bay - (b === 1 ? 0.16 : 0.2);
        addPlane(sector, M.railingPanel, pw, 0.42, ang, aRail - 0.035, sc, y0 + 0.405, { cast: false });
      }
    }
  }

  function addUpperStorey(levelIdx) {
    const lv = LEVELS[levelIdx]; // index 1..4 => 2F..5F
    const layer = 'f' + (levelIdx + 1);
    const { floorY, apothem: a, bodyH } = lv;
    const bodyTop = floorY + bodyH;
    const bayW = (a * TAN22 * 2) / 3;
    const winH = bodyH - 1.04;
    const doorH = bodyH - 0.52;
    const w = bayW - 0.42;
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const sector = sectors[f];
      const half = a * TAN22;
      const isOpenFace = f % 2 === 0; // 四正面（南、东、北、西）中央一间敞开门洞，可步入平座
      // ---- 阑额 + 普拍枋 ----
      kit.set(layer, 'wall', 'body');
      addBox(sector, M.frameRed, half * 2 + 0.02, 0.26, 0.24, ang, a + 0.02, 0, bodyTop - 0.2);
      addBox(sector, M.frameRed, half * 2 + 0.02, 0.14, 0.3, ang, a + 0.05, 0, bodyTop - 0.02);
      // ---- 柱间地栿（四正面中央留出门洞）----
      if (isOpenFace) {
        const sideL = bayW - 0.1;
        for (const sg of [-1, 1]) addBox(sector, M.frameRed, sideL, 0.16, 0.2, ang, a + 0.02, sg * bayW, floorY + 0.12);
      } else {
        addBox(sector, M.frameRed, half * 2, 0.16, 0.2, ang, a + 0.02, 0, floorY + 0.12);
      }
      // ---- 各间格扇 ----
      const centers = [-bayW, 0, bayW];
      for (let b = 0; b < 3; b++) {
        const s = centers[b];
        const isCenter = b === 1;
        if (isCenter) {
          if (isOpenFace) {
            // 敞开式门洞：门框、门簪、低门槛与向内敞开 90° 的两扇门（不占平座）
            kit.set(layer, 'wall', 'body');
            const fw = 0.11;
            addBox(sector, M.frameRed, fw, doorH + 0.08, 0.16, ang, a + 0.075, -w / 2 - 0.035, floorY + 0.16 + doorH / 2);
            addBox(sector, M.frameRed, fw, doorH + 0.08, 0.16, ang, a + 0.075, w / 2 + 0.035, floorY + 0.16 + doorH / 2);
            addBox(sector, M.frameRed, w + 0.32, 0.13, 0.18, ang, a + 0.08, 0, floorY + 0.16 + doorH + 0.035);
            addBox(sector, M.frameRed, w + 0.18, 0.065, 0.2, ang, a + 0.06, 0, floorY + 0.095); // 低门槛（可直接跨过）
            for (const sg of [-1, 1]) addBox(sector, M.redLacquer, 0.16, 0.16, 0.26, ang, a + 0.17, sg * 0.42, floorY + 0.16 + doorH + 0.02);
            kit.set(layer, 'wall', 'lattice');
            const leafW = w / 2;
            const nx = Math.sin(ang), nz = Math.cos(ang);
            for (const side of [-1, 1]) {
              const hinge = facePoint(ang, a - 0.07, side * (w / 2 - 0.015), floorY + 0.17 + doorH / 2, new THREE.Vector3());
              const leaf = new THREE.Mesh(unitPlaneGeo, M.latticeDoor4);
              leaf.scale.set(leafW, doorH - 0.04, 1);
              leaf.position.set(hinge.x - nx * (leafW / 2), hinge.y, hinge.z - nz * (leafW / 2));
              leaf.rotation.y = ang + Math.PI / 2; // 垂直于墙面，向殿内敞开
              leaf.castShadow = true; leaf.receiveShadow = true;
              sector.add(leaf);
            }
          } else {
            // 斜向四面：中央为闭合格扇门
            kit.set(layer, 'wall', 'lattice');
            addPlane(sector, M.latticeDoor2, w, doorH, ang, a + 0.065, s, floorY + 0.16 + doorH / 2);
            kit.set(layer, 'wall', 'body');
            addBox(sector, M.frameRed, 0.1, doorH + 0.08, 0.12, ang, a + 0.075, s - w / 2 - 0.035, floorY + 0.16 + doorH / 2, { cast: false });
            addBox(sector, M.frameRed, 0.1, doorH + 0.08, 0.12, ang, a + 0.075, s + w / 2 + 0.035, floorY + 0.16 + doorH / 2, { cast: false });
            addBox(sector, M.frameRed, w + 0.2, 0.13, 0.16, ang, a + 0.08, s, floorY + 0.16 + doorH + 0.04, { cast: false });
            addBox(sector, M.frameRed, w, 0.12, 0.18, ang, a + 0.06, s, floorY + 0.14, { cast: false });
          }
        } else {
          // 次间：格扇窗 + 窗下红漆槛墙
          kit.set(layer, 'wall', 'body');
          addBox(sector, M.wallRed, w + 0.14, 0.66, 0.14, ang, a - 0.015, s, floorY + 0.5, { cast: false });
          kit.set(layer, 'wall', 'lattice');
          addPlane(sector, M.latticeWindow, w, winH, ang, a + 0.065, s, floorY + 0.8 + winH / 2);
          kit.set(layer, 'wall', 'body');
          addBox(sector, M.frameRed, 0.1, winH + 0.08, 0.12, ang, a + 0.075, s - w / 2 - 0.035, floorY + 0.8 + winH / 2, { cast: false });
          addBox(sector, M.frameRed, 0.1, winH + 0.08, 0.12, ang, a + 0.075, s + w / 2 + 0.035, floorY + 0.8 + winH / 2, { cast: false });
          addBox(sector, M.frameRed, w + 0.2, 0.12, 0.16, ang, a + 0.08, s, floorY + 0.78, { cast: false });
          addBox(sector, M.frameRed, w, 0.08, 0.12, ang, a + 0.06, s, floorY + 0.3, { cast: false });
        }
      }
    }
    // 外侧柱：每面 2 根间柱 + 1 根角柱（+s 端）
    kit.set(layer, 'column', 'eave');
    for (let f = 0; f < 8; f++) {
      const ang = f * Math.PI / 4;
      const half = a * TAN22;
      const R = a * SEC22;
      for (const s of [-half / 3, half / 3]) {
        const p = facePoint(ang, a, s, 0);
        addColumn(p.x, p.z, floorY + 0.02, bodyH - 0.02, 0.26);
      }
      const cAng = ang + Math.PI / 8;
      addColumn(Math.sin(cAng) * R, Math.cos(cAng) * R, floorY + 0.02, bodyH - 0.02, 0.3);
    }
  }

'''
s = s[:start] + new_funcs + s[end:]
print('balcony & upper storey rewritten')

def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

# plaques: add west / east / north / southeast façade plaques and 2F 平座 "正直"
rep("""    addPlaque(0, 'tianzhu', 2.8, 0.98, 0, APOTHEMS[0] + 0.46, 7.62, { tilt: 0.06 });
    addPlaque(4, 'yongzhen', 2.8, 0.98, Math.PI, APOTHEMS[0] + 0.46, 7.62, { tilt: 0.06 });
  }""",
"""    addPlaque(0, 'tianzhu', 2.8, 0.98, 0, APOTHEMS[0] + 0.46, 7.62, { tilt: 0.06 });
    addPlaque(4, 'yongzhen', 2.8, 0.98, Math.PI, APOTHEMS[0] + 0.46, 7.62, { tilt: 0.06 });
    // 二层平座铺作南面中部“正直”匾
    kit.set('f2', 'plaque', 'plaque');
    addPlaque(0, 'zhengzhi', 1.16, 0.66, 0, a2 + 0.98, 18.36, { tilt: 0.08 });
    // 西面（对照西立面旧影：香雲普注 / 花宮仙梵 / 重新真會 / 釋迦垂跡）
    const W6 = 6 * Math.PI / 4;
    kit.set(layerAtY(22.02), 'plaque', 'plaque'); addPlaque(6, 'xiangyun', 2.45, 0.92, W6, a2 + 0.54, 22.02, { tilt: 0.06 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(6, 'huagong', 2.45, 0.92, W6, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque'); addPlaque(6, 'chongxin', 2.35, 0.9, W6, a4 + 0.54, 39.62, { tilt: 0.06 });
    kit.set(layerAtY(47.12), 'plaque', 'plaque'); addPlaque(6, 'shijiachuiji', 2.3, 0.88, W6, a5 + 0.54, 47.12, { tilt: 0.06 });
    // 东面（慈光遠照 / 天華雲錦 / 萬象逢春 / 玩海）
    const E2 = 2 * Math.PI / 4;
    kit.set(layerAtY(22.02), 'plaque', 'plaque'); addPlaque(2, 'ciguang', 2.45, 0.92, E2, a2 + 0.54, 22.02, { tilt: 0.06 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(2, 'tianhua', 2.45, 0.92, E2, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque'); addPlaque(2, 'wanxiang', 2.45, 0.92, E2, a4 + 0.54, 39.62, { tilt: 0.06 });
    kit.set(layerAtY(47.12), 'plaque', 'plaque'); addPlaque(2, 'wanhai', 1.62, 0.88, E2, a5 + 0.54, 47.12, { tilt: 0.06 });
    // 北面（中立不倚 / 靈山未散 / 拱辰）
    const N4 = Math.PI;
    kit.set(layerAtY(22.02), 'plaque', 'plaque'); addPlaque(4, 'zhongli', 2.45, 0.92, N4, a2 + 0.54, 22.02, { tilt: 0.06 });
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(4, 'lingshan', 2.45, 0.92, N4, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(47.12), 'plaque', 'plaque'); addPlaque(4, 'gongchen', 1.62, 0.88, N4, a5 + 0.54, 47.12, { tilt: 0.06 });
    // 东南面（峻極于天 / 壯觀）
    const SE1 = Math.PI / 4;
    kit.set(layerAtY(30.12), 'plaque', 'plaque'); addPlaque(1, 'junjit', 2.3, 0.9, SE1, a3 + 0.54, 30.12, { tilt: 0.06 });
    kit.set(layerAtY(39.62), 'plaque', 'plaque'); addPlaque(1, 'zhuangguan', 1.62, 0.88, SE1, a4 + 0.54, 39.62, { tilt: 0.06 });
  }""", 'plaques all faces')

p.write_text(s, encoding='utf-8')
print('pagoda patched')
