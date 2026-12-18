import * as THREE from 'three';
import * as T from './textures.js';

export function createMaterials() {
  const M = {};
  const std = (o) => new THREE.MeshStandardMaterial(o);

  // ---- 木作 ----
  const colTex = T.woodTexture({ seed: 3, base: '#4f2e20', dark: '#2a1811', light: '#86583c', repeat: [1, 1] });
  M.column = std({ map: colTex, bumpMap: colTex, bumpScale: 0.012, roughness: 0.84, color: '#f1e8e0' });

  const beamTex = T.woodTexture({ seed: 8, base: '#45281c', dark: '#22140e', light: '#7c5038', vertical: false, repeat: [2, 1] });
  M.beam = std({ map: beamTex, bumpMap: beamTex, bumpScale: 0.012, roughness: 0.84 });

  const brWarm = T.woodTexture({ seed: 14, base: '#76472e', dark: '#3e2418', light: '#aa7a54', repeat: [1, 1] });
  const brAged = T.woodTexture({ seed: 18, base: '#573828', dark: '#2a1a12', light: '#876147', repeat: [1, 1] });
  const brPale = T.woodTexture({ seed: 22, base: '#8a5a3e', dark: '#4a2c1c', light: '#bd906a', repeat: [1, 1] });
  M.bracketWarm = std({ map: brWarm, bumpMap: brWarm, bumpScale: 0.02, roughness: 0.78 });
  M.bracketAged = std({ map: brAged, bumpMap: brAged, bumpScale: 0.02, roughness: 0.86 });
  M.bracketPale = std({ map: brPale, bumpMap: brPale, bumpScale: 0.02, roughness: 0.74 });

  const railTex = T.woodTexture({ seed: 27, base: '#74392a', dark: '#3c1e15', light: '#a86a4c', vertical: false, repeat: [2, 1] });
  M.railing = std({ map: railTex, bumpMap: railTex, bumpScale: 0.015, roughness: 0.8 });
  const rafTex = T.woodTexture({ seed: 41, base: '#7a5a40', dark: '#3e2a1c', light: '#b08a64', vertical: false, repeat: [1, 1] });
  M.rafterWood = std({ map: rafTex, bumpMap: rafTex, bumpScale: 0.012, roughness: 0.88 });
  const underTex = T.woodTexture({ seed: 51, base: '#5e4534', dark: '#2c1d16', light: '#8a6648', vertical: false, repeat: [2, 2] });
  M.roofUnder = std({ map: underTex, bumpMap: underTex, bumpScale: 0.01, roughness: 0.92, side: THREE.DoubleSide, color: '#d8cfc6' });

  const floorTex = T.woodTexture({ seed: 33, base: '#74503a', dark: '#3a2417', light: '#a47a55', vertical: false, repeat: [6, 6] });
  M.woodFloor = std({ map: floorTex, bumpMap: floorTex, bumpScale: 0.015, roughness: 0.86 });

  const ceilTex = T.woodTexture({ seed: 36, base: '#4e2a1a', dark: '#20100a', light: '#8f5534', vertical: false, repeat: [4, 4] });
  M.ceilingWood = std({ map: ceilTex, roughness: 0.9 });

  // ---- 瓦作 ----
  const tileTex = T.tileTexture();
  M.roof = std({ map: tileTex, bumpMap: tileTex, bumpScale: 0.055, roughness: 0.84, metalness: 0.02, color: '#e9ecef', side: THREE.DoubleSide });
  // 垂脊：青灰陶脊筒（略浅于瓦面沟槽，与实拍灰陶色一致）
  M.ridge = std({ color: '#46484a', roughness: 0.9, metalness: 0.02, side: THREE.DoubleSide });
  M.tileEnd = std({ color: '#e6e2d4', roughness: 0.86 });
  M.tileEndShadow = std({ color: '#9c9788', roughness: 0.9 });
  // 瓦当 / 滴水：风化灰陶（实拍为灰白至青灰色，非金色）；乘色压暗避免夕照下泛金
  M.tileCap = std({ map: T.tileCapTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.92, metalness: 0.0, color: '#89877f' });
  M.tileDrip = std({ map: T.tileDripTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.92, metalness: 0.0, color: '#8b8980' });
  M.railingPanel = std({ map: T.railingPanelTexture(), roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide });
  // 拱眼壁彩画（土黄地青绿行龙）；按面宽横向平铺
  const gongyanTex = T.gongyanTexture();
  M.gongyanRepeat = (rx) => {
    const mat = std({ map: T.cloneTex(gongyanTex, rx, 1), roughness: 0.95, metalness: 0.0, side: THREE.DoubleSide, color: '#b8b0a0' });
    return mat;
  };
  // 套兽（龙首脊兽）：顶点色（灰白石质主体 / 亮鬃角 / 深色口腔）
  M.beast = std({ vertexColors: true, roughness: 0.93, metalness: 0.02 });
  // 檐角风铃：做旧铜钟
  const bellTex = T.bellBodyTexture();
  M.bellBronze = std({ map: bellTex, emissiveMap: bellTex, roughness: 0.66, metalness: 0.15, side: THREE.DoubleSide, color: '#ffffff', emissive: new THREE.Color('#8f7f60'), emissiveIntensity: 0.3 });
  M.bellBronzeDark = std({ color: '#5c5343', roughness: 0.66, metalness: 0.2, side: THREE.DoubleSide, emissive: new THREE.Color('#1c1710'), emissiveIntensity: 0.35 });

  // ---- 石作 ----
  const stoneA = T.stoneTexture({ seed: 11, base: '#b3a998', rows: 3, cols: 2 });
  M.stoneBlocks = (rx = 6, ry = 1) => {
    const m = M._baseStone || (M._baseStone = std({ map: stoneA, bumpMap: stoneA, bumpScale: 0.05, roughness: 0.92 }));
    if (rx === 1 && ry === 1) return m;
    const mat = m.clone();
    mat.map = T.cloneTex(stoneA, rx, ry);
    mat.bumpMap = mat.map;
    return mat;
  };
  const stoneB = T.stoneTexture({ seed: 12, base: '#beb4a2', rows: 5, cols: 3 });
  M.stoneFine = std({ map: stoneB, bumpMap: stoneB, bumpScale: 0.035, roughness: 0.9 });
  M.stoneFineRepeat = (rx, ry) => {
    const mat = M.stoneFine.clone();
    mat.map = T.cloneTex(stoneB, rx, ry);
    mat.bumpMap = mat.map;
    return mat;
  };
  const stoneCap = T.stoneTexture({ seed: 13, base: '#c6bcaa', rows: 2, cols: 4 });
  M.stoneCap = std({ map: stoneCap, bumpMap: stoneCap, bumpScale: 0.03, roughness: 0.86 });
  M.stonePlain = std({ color: '#b9ae9b', roughness: 0.9 });
  M.stoneLight = std({ color: '#cfc5b2', roughness: 0.88 });

  const paving = T.pavingTexture(5);
  M.pavingBase = paving;
  M.paving = (rx, ry) => {
    const mat = std({ map: T.cloneTex(paving, rx, ry), bumpMap: T.cloneTex(paving, rx, ry), bumpScale: 0.05, roughness: 0.94 });
    mat.bumpMap.repeat.set(rx, ry);
    return mat;
  };

  // ---- 灰泥 ----
  const plasterO = T.plasterTexture({ seed: 21, base: '#b9a78e', dark: '#7d6a54' });
  M.plasterOuter = std({ map: plasterO, bumpMap: plasterO, bumpScale: 0.035, roughness: 0.96 });
  M.plasterOuterRepeat = (rx, ry) => {
    const mat = M.plasterOuter.clone();
    mat.map = T.cloneTex(plasterO, rx, ry);
    mat.bumpMap = mat.map;
    return mat;
  };
  const plasterI = T.plasterTexture({ seed: 23, base: '#a18a6e', dark: '#6b5742' });
  plasterI.repeat.set(2, 3);
  M.plasterInner = std({ map: plasterI, bumpMap: plasterI, bumpScale: 0.03, roughness: 0.97, side: THREE.DoubleSide });
  M.plasterWall = std({ map: plasterO, bumpMap: plasterO, bumpScale: 0.03, roughness: 0.96 });
  const redWall = T.plasterTexture({ seed: 29, base: '#9c3d2d', dark: '#6e261c' });
  M.redWall = std({ map: redWall, bumpMap: redWall, bumpScale: 0.03, roughness: 0.95 });

  // ---- 格扇门窗 ----
  // ---- 上层（明层）朱漆木构 / 墙体 ----
  const wallRedTex = T.woodTexture({ seed: 61, base: '#7a3223', dark: '#441810', light: '#a8523a', vertical: true, repeat: [1, 1] });
  M.wallRed = std({ map: wallRedTex, bumpMap: wallRedTex, bumpScale: 0.015, roughness: 0.86 });
  const frameRedTex = T.woodTexture({ seed: 63, base: '#6e2f22', dark: '#3c1710', light: '#9a4a36', vertical: false, repeat: [1, 1] });
  M.frameRed = std({ map: frameRedTex, bumpMap: frameRedTex, bumpScale: 0.012, roughness: 0.8 });
  // ---- 上层彩塑（白粉底彩绘泥塑，非贴金）----
  M.clayPale = std({ color: '#a59c8d', roughness: 0.9, metalness: 0.0 });
  M.clayGold = std({ color: '#c29e63', roughness: 0.62, metalness: 0.22, emissive: new THREE.Color('#2a1a0a'), emissiveIntensity: 0.12 });
  M.lotusClay = std({ color: '#9c7e72', roughness: 0.84 });

  M.windowMats = [];
  const addLattice = (opts, key) => {
    const { map, glow } = T.latticeTexture(opts);
    const m = std({
      map, emissiveMap: glow, emissive: new THREE.Color('#ffc58f'), emissiveIntensity: 0.0,
      roughness: 0.8, metalness: 0.0, side: THREE.DoubleSide,
    });
    M[key] = m;
    M.windowMats.push(m);
    return m;
  };
  addLattice({ door: false, leaves: 4, seed: 41 }, 'latticeWindow');
  addLattice({ door: true, leaves: 4, seed: 42 }, 'latticeDoor4');
  addLattice({ door: true, leaves: 2, seed: 43 }, 'latticeDoor2');
  M.latticeWindow.emissiveIntensity = 0.08;
  M.latticeDoor4.emissiveIntensity = 0.08;
  M.latticeDoor2.emissiveIntensity = 0.08;

  // ---- 大殿门 ----
  const doorT = T.doorTexture(31);
  M.door = std({ map: doorT, bumpMap: doorT, bumpScale: 0.05, roughness: 0.62, metalness: 0.15, side: THREE.DoubleSide });

  // ---- 匾额 ----
  const plaqueDefs = [
    ['junjishengong', '峻极神工', { seal: '永乐御笔', tone: 'blue' }],
    ['tianxiaqiguan', '天下奇观', { seal: '正德御笔', tone: 'blue' }],
    ['shijia', '释迦塔', { seal: '金代原匾', tone: 'wood', vertical: true }],
    ['tiangong', '天宫高耸', { seal: '光绪题', tone: 'blue' }],
    ['wangu', '万古观瞻', { seal: '章弘书', tone: 'wood' }],
    ['tianzhu', '天柱地轴', { seal: '田蕙书', tone: 'blue' }],
    ['yongzhen', '永镇金城', { seal: '陆叙钊书', tone: 'blue' }],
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
  ];
  M.plaques = {};
  for (const [key, text, opts] of plaqueDefs) {
    const tex = T.plaqueTexture(text, opts);
    const mat = std({
      map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffd9a0'), emissiveIntensity: 0.06,
      roughness: 0.52, metalness: 0.28, side: THREE.DoubleSide,
    });
    M.plaques[key] = mat;
    M.windowMats.push(mat);
  }

  // ---- 金属 / 塑像 ----
  M.iron = std({ color: '#3d3833', metalness: 0.72, roughness: 0.52 });
  M.ironLight = std({ color: '#5a5147', metalness: 0.6, roughness: 0.56 });
  // 实拍檐角风铃为做旧铜铁色（非亮铜金色）
  M.bronze = std({ color: '#4e483a', metalness: 0.55, roughness: 0.56, side: THREE.DoubleSide });
  M.bronzeDark = std({ color: '#2e2a22', metalness: 0.55, roughness: 0.6, side: THREE.DoubleSide });
  M.gold = std({ color: '#b18545', metalness: 0.32, roughness: 0.6, emissive: new THREE.Color('#2c1a09'), emissiveIntensity: 0.22 });
  M.goldBright = std({ color: '#d6ab63', metalness: 0.3, roughness: 0.54, emissive: new THREE.Color('#3a210c'), emissiveIntensity: 0.24 });
  M.goldDeep = std({ color: '#7d5a2c', metalness: 0.3, roughness: 0.64 });
  M.skin = std({ color: '#d0a166', metalness: 0.14, roughness: 0.64, emissive: new THREE.Color('#281608'), emissiveIntensity: 0.22 });
  M.hair = std({ color: '#1b2742', metalness: 0.15, roughness: 0.46 });
  M.lotus = std({ color: '#a56650', roughness: 0.64, metalness: 0.08 });
  M.redLacquer = std({ color: '#7e2a1d', roughness: 0.55, metalness: 0.05 });
  M.sash = std({ color: '#78271c', roughness: 0.6, metalness: 0.06 });
  M.jamb = std({ color: '#4a1c12', roughness: 0.84 });
  M.candle = std({ color: '#f3e0bd', roughness: 0.6 });
  M.flame = new THREE.MeshBasicMaterial({ color: '#ffd27a', toneMapped: false });
  M.darkVoid = std({ color: '#120c09', roughness: 1 });

  // ---- 彩画 ----
  M.murals = [];
  for (let i = 0; i < 6; i++) {
    const t = T.muralTexture(i);
    M.murals.push(std({ map: t, roughness: 0.92, emissiveMap: t, emissive: new THREE.Color('#ffb060'), emissiveIntensity: 0.2 }));
  }
  const caisson = T.thousandBuddhaTexture();
  M.caisson = std({ map: caisson, roughness: 0.8, side: THREE.DoubleSide, emissiveMap: caisson, emissive: new THREE.Color('#ffb264'), emissiveIntensity: 0.16 });
  const centerT = T.caissonCenterTexture();
  M.caissonCenter = std({ map: centerT, roughness: 0.75, emissiveMap: centerT, emissive: new THREE.Color('#ffb060'), emissiveIntensity: 0.2 });
  const frieze = T.friezeTexture();
  M.frieze = std({ map: frieze, roughness: 0.85, emissiveMap: frieze, emissive: new THREE.Color('#ffb060'), emissiveIntensity: 0.12, side: THREE.DoubleSide });
  const mand = T.mandorlaTexture();
  M.mandorla = std({ map: mand, roughness: 0.72, emissiveMap: mand, emissive: new THREE.Color('#ffb05a'), emissiveIntensity: 0.34 });
  M.flameGlow = new THREE.MeshBasicMaterial({ color: '#ffcf8a', transparent: true, opacity: 0.85, toneMapped: false });

  // ---- 环境 ----
  M.earth = std({ map: T.earthTexture(), roughness: 1.0 });
  M.farmland = std({ map: T.farmlandTexture(), roughness: 1.0, color: '#ffffff' });
  const barkTex = T.barkTexture();
  M.bark = std({ map: barkTex, bumpMap: barkTex, bumpScale: 0.05, roughness: 0.95, color: '#d8cabc' });
  M.barkPine = std({ map: barkTex, bumpMap: barkTex, bumpScale: 0.05, roughness: 0.92, color: '#b98462' });
  // 叶片卡片材质（透明底 + alphaTest，阴影使用自定义深度材质保证叶形镂空）
  const leafCard = (kind, color, rough = 0.86) => {
    const t = T.leafClusterTexture(kind);
    return std({ map: t, alphaTest: 0.34, side: THREE.DoubleSide, roughness: rough, metalness: 0.0, color });
  };
  M.leafBroad = leafCard('broadleaf', '#ffffff', 0.88);
  M.leafCypress = leafCard('cypress', '#ffffff', 0.9);
  M.leafPine = leafCard('pine', '#ffffff', 0.86);
  M.blobShadow = new THREE.MeshBasicMaterial({ map: T.blobShadowTexture(), transparent: true, opacity: 0.5, depthWrite: false, toneMapped: true, color: '#ffffff' });
  // ---- 释迦牟尼坐像（一层佛殿，据实拍：贴金彩绘、朱红袈裟、石绿团花镶边）----
  M.buddhaBody = std({ map: T.buddhaTorsoTexture(), roughness: 0.62, metalness: 0.24, color: '#eadfce' });
  M.buddhaGold = std({ color: '#b48b54', metalness: 0.26, roughness: 0.6 });
  M.buddhaPale = std({ color: '#c7a067', metalness: 0.24, roughness: 0.58 });
  M.buddhaGrey = std({ color: '#8b7e6b', metalness: 0.12, roughness: 0.76 });
  M.buddhaDeep = std({ color: '#7f5a2e', metalness: 0.34, roughness: 0.62 });
  M.hairBlue = std({ color: '#243a72', metalness: 0.08, roughness: 0.5 });
  M.malachite = std({ color: '#3f7f6a', metalness: 0.06, roughness: 0.56 });
  M.lipRed = std({ color: '#8e3327', metalness: 0.08, roughness: 0.5 });
  M.eyeWhite = std({ color: '#e6d8bd', roughness: 0.44, metalness: 0.05, emissive: new THREE.Color('#3a3226'), emissiveIntensity: 0.08 });
  M.pupil = std({ color: '#1a120e', roughness: 0.25 });
  M.gemRed = std({ color: '#b3212c', roughness: 0.24, metalness: 0.1, emissive: new THREE.Color('#4a0808'), emissiveIntensity: 0.5 });
  M.linen = std({ color: '#c3b69c', roughness: 0.88 });
  const robeClothMap = T.robeClothTexture();
  M.robeCloth = std({ map: robeClothMap, bumpMap: robeClothMap, bumpScale: 0.015, roughness: 0.86, side: THREE.DoubleSide, color: '#c9b2a6' });
  M.robeLapel = std({ map: T.robeLapelTexture(), roughness: 0.78, side: THREE.DoubleSide, color: '#dccbc0' });
  const skirtMap = T.robeSkirtTexture();
  M.robeSkirt = std({ map: skirtMap, bumpMap: skirtMap, bumpScale: 0.012, roughness: 0.84, side: THREE.DoubleSide, color: '#cdb6ab' });
  M.robeTrim = std({ map: T.robeTrimTexture(), roughness: 0.8, side: THREE.DoubleSide, color: '#c8b9a8' });
  M.pitRing = std({ color: '#b9b0a0', roughness: 0.9 });
  M.soil = std({ color: '#5a4a38', roughness: 1.0 });
  // 保留旧引用（若其他模块仍引用）
  M.trunk = M.bark;
  M.leaf = M.leafBroad;
  return M;
}
