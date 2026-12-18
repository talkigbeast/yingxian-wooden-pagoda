// ---------------------------------------------------------------------------
// 应县木塔（佛宫寺释迦塔）—— 建模基准数据
// 单位：米。坐标系：Y 向上，+Z 为南，+X 为东（面南背北）。
// 垂直基准采用“复原设计态”通高 67.31 m；实测现状通高 65.838 m 仅作数据注释。
// ---------------------------------------------------------------------------
export const TAU = Math.PI * 2;
export const OCT = Math.PI / 8;
export const TAN22 = Math.tan(OCT);
export const SEC22 = 1 / Math.cos(OCT);

// 八角形对边距（apothem） = 每面面阔 / (2 * tan 22.5°)
export const apothemFromSide = (s) => s / (2 * TAN22);

// 陈明达实测各层每面面阔（米），依次为：副阶、一层、二层、三层、四层、五层
export const SIDES = [12.53, 9.83, 9.31, 8.94, 8.47, 8.02];
export const APOTHEMS = SIDES.map(apothemFromSide);

export const BASE_Y = 4.4; // 台基设计总高（实测 3.76 m：下层 1.66 + 上层 2.10）
export const LOWER_BASE = { side: 40, h: 1.66 };
export const UPPER_BASE = { a: 17.735, h: BASE_Y - LOWER_BASE.h, diameter: 35.47 };

// 五层明层的楼面标高（由层高逐层累加；五层一栏含 0.96 m 顶部校正，使总计与 67.31 m 对齐）
export const EAVE_RINGS = {
  // 副阶（一层腰檐）
  fujie: { yEave: 9.0, aOut: APOTHEMS[0] + 2.3, yTop: 11.2, aTop: 10.45, lift: 0.38, curvePow: 1.3 },
  // 一层上檐
  f1: { yEave: 13.05, aOut: APOTHEMS[1] + 3.05, yTop: 18.3, aTop: APOTHEMS[2] - 0.14, lift: 0.5, curvePow: 1.42 },
  // 二层檐
  f2: { yEave: 23.7, aOut: APOTHEMS[2] + 3.0, yTop: 27.54, aTop: APOTHEMS[3] - 0.14, lift: 0.46, curvePow: 1.42 },
  // 三层檐
  f3: { yEave: 32.49, aOut: APOTHEMS[3] + 2.9, yTop: 36.4, aTop: APOTHEMS[4] - 0.14, lift: 0.46, curvePow: 1.42 },
  // 四层檐
  f4: { yEave: 41.0, aOut: APOTHEMS[4] + 2.75, yTop: 44.25, aTop: APOTHEMS[5] - 0.14, lift: 0.46, curvePow: 1.42 },
  // 五层攒尖顶
  f5: { yEave: 49.27, aOut: APOTHEMS[5] + 3.5, yTop: 55.54, aTop: 0.92, lift: 0.82, curvePow: 1.5 },
};

export const LEVELS = [
  { id: 'f1', floorY: 4.4, height: 14.65, apothem: APOTHEMS[1], side: SIDES[1], bodyH: 7.3, name: '一层（明层）' },
  { id: 'f2', floorY: 19.05, height: 8.84, apothem: APOTHEMS[2], side: SIDES[2], bodyH: 3.3, name: '二层（明层）' },
  { id: 'f3', floorY: 27.89, height: 8.85, apothem: APOTHEMS[3], side: SIDES[3], bodyH: 3.3, name: '三层（明层）' },
  { id: 'f4', floorY: 36.74, height: 7.83, apothem: APOTHEMS[4], side: SIDES[4], bodyH: 3.0, name: '四层（明层）' },
  { id: 'f5', floorY: 44.57, height: 10.97, heightDoc: 10.01, apothem: APOTHEMS[5], side: SIDES[5], bodyH: 3.35, name: '五层（明层）' },
];

export const FINIAL = { baseY: 55.54, height: 11.77, topY: 67.31 };

export const EAVE_RING_LIST = [
  { key: 'fujie', ringIndex: 0, apothem: APOTHEMS[0], tiers: 2, angs: 1, count: 40, slant: 45, dgH: 1.0, step: 0.44, kind: 'fujie' },
  { key: 'f1', ringIndex: 1, apothem: APOTHEMS[1], tiers: 4, angs: 2, count: 48, slant: 45, dgH: 1.35, step: 0.46, kind: 'eave' },
  { key: 'f2', ringIndex: 2, apothem: APOTHEMS[2], tiers: 4, angs: 2, count: 48, slant: 60, dgH: 1.35, step: 0.45, kind: 'eave' },
  { key: 'f3', ringIndex: 3, apothem: APOTHEMS[3], tiers: 3, angs: 1, count: 48, slant: 45, dgH: 1.3, step: 0.46, kind: 'eave' },
  { key: 'f4', ringIndex: 4, apothem: APOTHEMS[4], tiers: 3, angs: 1, count: 40, slant: 45, dgH: 1.25, step: 0.45, kind: 'eave' },
  { key: 'f5', ringIndex: 5, apothem: APOTHEMS[5], tiers: 3, angs: 0, count: 40, slant: 45, dgH: 1.35, step: 0.46, kind: 'eave' },
];

// 平座铺作（二层、三层、四层、五层）
export const PINGZUO_RINGS = [
  { key: 'p2', floorY: LEVELS[1].floorY, apothem: LEVELS[1].apothem, tiers: 2, count: 40, step: 0.36 },
  { key: 'p3', floorY: LEVELS[2].floorY, apothem: LEVELS[2].apothem, tiers: 2, count: 40, step: 0.36 },
  { key: 'p4', floorY: LEVELS[3].floorY, apothem: LEVELS[3].apothem, tiers: 2, count: 40, step: 0.36 },
  { key: 'p5', floorY: LEVELS[4].floorY, apothem: LEVELS[4].apothem, tiers: 2, count: 32, step: 0.34 },
];

// 第一层平面（同济大学《应县木塔修缮方案研究》口径）
export const F1_PLAN = {
  fujieA: APOTHEMS[0], // 副阶柱圈
  outerWallOuterA: APOTHEMS[1], // 外层墙体/檐柱外皮
  outerWallInnerA: 10.366, // 外槽墙内皮
  corridorInnerA: 7.985, // 内槽墙外皮
  innerShrineA: 5.125, // 内槽净空（对边距，净空直径约 10.25 m）
  southDoorW: 2.8,
  southDoorH: 6.0,
  northDoorW: 2.5,
  northDoorH: 5.4,
  innerDoorW: 2.2,
  innerDoorH: 5.6,
  corridorCeilY: 4.4 + 6.2,
  shrineWallTopY: 4.4 + 7.0,
  domeBaseY: 4.4 + 9.2,
  domeTopY: 4.4 + 9.2 + 3.14,
};

// 斗拱统计（陈明达《应县木塔》口径）
export const DOUGONG = {
  types: 54,
  total: 416,
  column: { types: 10, count: 160 },
  between: { types: 29, count: 136 },
  corner: { types: 15, count: 120 },
  mortiseTypes: 62,
};

export const LIGHTING = {
  golden: {
    label: '夕照',
    sunDir: [-0.58, 0.3, 0.52],
    sunColor: '#ffd6ac',
    sunIntensity: 3.0,
    hemiSky: '#94abd4',
    hemiGround: '#6a5446',
    hemiIntensity: 0.86,
    fillColor: '#ffc6a0',
    fillIntensity: 0.26,
    topColor: '#2f5f9f',
    horizonColor: '#f8c28b',
    bottomColor: '#c9946c',
    skySun: '#ffd7a3',
    cloudColor: '#ffd1a0',
    cloudShadow: '#5c5d88',
    cloudiness: 0.62,
    fogColor: '#e2b48d',
    fogDensity: 0.00145,
    exposure: 1.06,
    windowGlow: 0.09,
    uplight: 0.14,
    stars: 0.0,
    bloom: 0.24,
  },
  day: {
    label: '晴昼',
    sunDir: [0.42, 0.7, 0.36],
    sunColor: '#fff3df',
    sunIntensity: 3.25,
    hemiSky: '#b7d4ff',
    hemiGround: '#7a6149',
    hemiIntensity: 0.85,
    fillColor: '#dbe9ff',
    fillIntensity: 0.28,
    topColor: '#1f58a4',
    horizonColor: '#cfe3f5',
    bottomColor: '#c3cdd2',
    skySun: '#fff6e6',
    cloudColor: '#ffffff',
    cloudShadow: '#9aa9bf',
    cloudiness: 0.5,
    fogColor: '#cfdfee',
    fogDensity: 0.00125,
    exposure: 0.96,
    windowGlow: 0.16,
    uplight: 0.0,
    stars: 0.0,
    bloom: 0.14,
  },
  night: {
    label: '夜阑',
    sunDir: [0.38, 0.52, -0.34],
    sunColor: '#bcd0ff',
    sunIntensity: 0.62,
    hemiSky: '#2a4477',
    hemiGround: '#14110f',
    hemiIntensity: 0.36,
    fillColor: '#ffb26b',
    fillIntensity: 0.16,
    topColor: '#030817',
    horizonColor: '#122244',
    bottomColor: '#0a101c',
    skySun: '#d7e4ff',
    cloudColor: '#2f426d',
    cloudShadow: '#080e1d',
    cloudiness: 0.3,
    fogColor: '#0b1528',
    fogDensity: 0.0017,
    exposure: 1.12,
    windowGlow: 2.4,
    uplight: 1.0,
    stars: 1.0,
    bloom: 0.55,
  },
};

export const VIEW_PRESETS = {
  hero: { pos: [63, 31, 110], target: [-20, 29.8, 0], fov: 39.5, label: '全景' },
  overview: { pos: [58, 34, 109], target: [-17.5, 31.5, 0], fov: 38, label: '全景' },
  front: { pos: [0, 14, 126], target: [0, 31, 0], fov: 38, label: '正视' },
  top: { pos: [38, 98, 94], target: [0, 27, 0], fov: 40, label: '俯瞰' },
  base: { pos: [15.5, 8.6, 39.5], target: [0, 10.2, 7.5], fov: 45, label: '塔基' },
  brackets: { pos: [20.5, 21.6, 26.5], target: [9.4, 21.4, 8.2], fov: 34, label: '斗拱' },
  finial: { pos: [23, 64.0, 34], target: [0, 60.2, 0], fov: 35, label: '塔刹' },
  cutaway: { pos: [68, 41, 98], target: [0, 34, 0], fov: 38, label: '解剖' },
};
