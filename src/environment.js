import * as THREE from 'three';
import { LIGHTING, BASE_Y } from './config.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SKY_FRAG = /* glsl */`
precision highp float;
varying vec3 vDir;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunColor;
uniform vec3 uCloudColor;
uniform vec3 uCloudShadow;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCloudiness;
uniform float uStars;
uniform float uNight;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return s;
}
float starLayer(vec3 d, float scale, float seed, float thresh) {
  vec3 ad = abs(d);
  vec2 uv;
  float face;
  if (ad.x >= ad.y && ad.x >= ad.z) { uv = d.yz / ad.x; face = d.x > 0.0 ? 0.0 : 1.0; }
  else if (ad.y >= ad.x && ad.y >= ad.z) { uv = d.xz / ad.y; face = d.y > 0.0 ? 2.0 : 3.0; }
  else { uv = d.xy / ad.z; face = d.z > 0.0 ? 4.0 : 5.0; }
  uv = uv * scale + face * 41.0 + seed;
  vec2 ip = floor(uv);
  vec2 fp = fract(uv) - 0.5;
  float rnd = hash21(ip);
  if (rnd > thresh) {
    vec2 off = (vec2(hash21(ip + 1.3), hash21(ip + 7.1)) - 0.5) * 0.72;
    float r = 0.032 + 0.055 * hash21(ip + 4.2);
    float dist = length(fp - off) / r;
    float tw = 0.68 + 0.32 * sin(uTime * (0.9 + rnd * 2.6) + rnd * 53.0);
    return smoothstep(1.0, 0.0, dist) * tw * (0.4 + 0.6 * hash21(ip + 9.7));
  }
  return 0.0;
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.34, up));
  // 地平线以下
  col = mix(col, uBottom, smoothstep(0.0, -0.12, d.y));

  // 星空
  if (uStars > 0.005 && d.y > -0.02) {
    float st = starLayer(d, 25.0, 2.0, 0.952) + starLayer(d, 47.0, 7.0, 0.965) * 0.55;
    float band = smoothstep(0.1, 0.9, sin(d.y * 5.0 + d.x * 2.0) * 0.5 + 0.5) * 0.35 + 0.65;
    col += vec3(0.82, 0.9, 1.0) * st * uStars * band * smoothstep(-0.02, 0.14, d.y) * 1.6;
  }

  // 太阳 / 月亮
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(sd, 2400.0) * 14.0 + pow(sd, 160.0) * 0.65 + pow(sd, 12.0) * 0.18 + pow(sd, 3.0) * 0.06);

  // 云层
  vec2 cuv = d.xz / (d.y + 0.2) * 0.62 + vec2(uTime * 0.0045, uTime * 0.0022);
  float f = fbm(cuv * 1.55);
  float f2 = fbm(cuv * 3.4 + vec2(11.0, 3.0));
  float f3 = fbm(cuv * 7.0 + 21.0);
  float dens = f + f2 * 0.26 + f3 * 0.08;
  float cov = smoothstep(0.99 - uCloudiness * 0.48, 1.19 - uCloudiness * 0.28, dens);
  float horizFade = smoothstep(0.015, 0.18, d.y) * (1.0 - smoothstep(0.8, 1.0, d.y) * 0.45);
  cov *= horizFade;
  if (cov > 0.002) {
    float lit = smoothstep(0.34, 0.74, f2 * 0.7 + f * 0.4 + 0.06);
    vec3 ccol = mix(uCloudShadow, uCloudColor, lit);
    ccol += uSunColor * (pow(sd, 4.0) * 0.42 + pow(sd, 1.5) * 0.08) * (0.4 + 0.6 * f2);
    // 云的体积感：上方受光，下方暗
    ccol += vec3(0.06, 0.06, 0.07) * smoothstep(0.55, 0.95, dens) * (1.0 - lit);
    col = mix(col, ccol, cov * 0.9);
  }

  // 远山雾气带
  float haze = exp(-abs(d.y) * 9.0);
  col = mix(col, uHorizon, haze * 0.16);

  // 抖动，减少色带
  col += (hash21(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.012;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

function makeTarget(def) {
  return {
    sunDir: new THREE.Vector3(...def.sunDir).normalize(),
    sunColor: new THREE.Color(def.sunColor),
    sunIntensity: def.sunIntensity,
    hemiSky: new THREE.Color(def.hemiSky),
    hemiGround: new THREE.Color(def.hemiGround),
    hemiIntensity: def.hemiIntensity,
    fillColor: new THREE.Color(def.fillColor),
    fillIntensity: def.fillIntensity,
    topColor: new THREE.Color(def.topColor),
    horizonColor: new THREE.Color(def.horizonColor),
    bottomColor: new THREE.Color(def.bottomColor),
    skySun: new THREE.Color(def.skySun),
    cloudColor: new THREE.Color(def.cloudColor),
    cloudShadow: new THREE.Color(def.cloudShadow),
    cloudiness: def.cloudiness,
    fogColor: new THREE.Color(def.fogColor),
    fogDensity: def.fogDensity,
    exposure: def.exposure,
    windowGlow: def.windowGlow,
    uplight: def.uplight,
    stars: def.stars,
    bloom: def.bloom,
    nightF: def.label === '夜阑' ? 1 : def.label === '夕照' ? 0.3 : 0,
  };
}

function cloneState(s) {
  const o = {};
  for (const k of Object.keys(s)) o[k] = s[k] && s[k].clone ? s[k].clone() : s[k];
  return o;
}

function lerpState(cur, tgt, k) {
  for (const key of Object.keys(tgt)) {
    const a = cur[key], b = tgt[key];
    if (a && a.isColor) a.lerp(b, k);
    else if (a && a.isVector3) a.lerp(b, k).normalize();
    else cur[key] = a + (b - a) * k;
  }
}

export function createEnvironment(M, scene) {
  const P = {};
  // ---------------- 天空 ----------------
  const skyUniforms = {
    uTop: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() },
    uSunColor: { value: new THREE.Color() }, uCloudColor: { value: new THREE.Color() }, uCloudShadow: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uTime: { value: 0 }, uCloudiness: { value: 0.5 }, uStars: { value: 0 }, uNight: { value: 0 },
  };
  const skyMat = new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), skyMat);
  sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky);
  P.sky = sky;

  // ---------------- 灯光 ----------------
  const sun = new THREE.DirectionalLight('#fff', 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -72; sun.shadow.camera.right = 72; sun.shadow.camera.top = 72; sun.shadow.camera.bottom = -72;
  sun.shadow.camera.near = 20; sun.shadow.camera.far = 360;
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.045;
  sun.target.position.set(0, 28, 0);
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#9fb9de', '#5a4638', 0.6);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight('#ffb178', 0.3);
  fill.position.set(-40, 32, -50); fill.target.position.set(0, 30, 0);
  scene.add(fill, fill.target);
  P.sun = sun; P.hemi = hemi; P.fill = fill;

  // 夜景地灯（三束暖光自下而上洗亮木塔）
  const spots = [];
  const spotDefs = [
    { pos: [22, 1.0, 24], tgt: [0, 27, 0] },
    { pos: [-23, 1.0, 15], tgt: [0, 28, 0] },
    { pos: [4, 1.0, -26], tgt: [0, 30, 0] },
  ];
  for (const sd of spotDefs) {
    const sp = new THREE.SpotLight('#ffb066', 0, 120, 0.46, 0.92, 1.35);
    sp.position.set(...sd.pos); sp.target.position.set(...sd.tgt);
    scene.add(sp, sp.target);
    spots.push(sp);
  }
  P.spots = spots;

  // ---------------- 远景地形 ----------------
  const terrain = new THREE.Mesh(new THREE.CircleGeometry(760, 64), M.earth);
  terrain.rotation.x = -Math.PI / 2; terrain.position.y = -0.12; terrain.receiveShadow = false;
  scene.add(terrain);
  // 城外平畴：农田拼布
  const farm = new THREE.Mesh(new THREE.PlaneGeometry(820, 820), M.farmland);
  farm.rotation.x = -Math.PI / 2; farm.position.set(0, -0.06, -3); farm.receiveShadow = false;
  scene.add(farm);

  // 远山剪影（两层）
  const mountainMats = [];
  const mountainMeshes = [];
  P._mountainMeshes = mountainMeshes;
  P._scene = scene;
  function makeRidge(radius, seed, baseH, amp, color) {
    const n = 96, pos = [], idx = [];
    const pts = [];
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    // 生成平滑噪声 (多个正弦叠加)
    const phases = Array.from({ length: 11 }, (_, pi) => [rnd() * 6.28, 2 + pi, 0.8 / (1 + pi * 0.05)]);
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      let h = 0, wsum = 0;
      phases.forEach(([ph, k, w], pi) => { h += Math.sin(a * k + ph) * w; wsum += w; });
      h = h / wsum; // -1..1
      h = Math.pow(Math.max(0.02, h * 0.5 + 0.42), 1.5) * 0.92 + Math.pow(Math.max(0.02, h * 0.5 + 0.42), 2.2) * 0.2;
      const r = radius * (1 + (rnd() - 0.5) * 0.02);
      pts.push(new THREE.Vector3(Math.sin(a) * r, baseH + h * amp, Math.cos(a) * r));
    }
    for (let i = 0; i <= n; i++) {
      const p = pts[i];
      pos.push(p.x, p.y, p.z, p.x, -4, p.z);
    }
    for (let i = 0; i < n; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx); geo.computeVertexNormals();
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, fog: false });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    mountainMats.push(mat); mountainMeshes.push(mesh);
    return mesh;
  }
  makeRidge(470, 1234, 2, 58, '#8b98ad');
  makeRidge(650, 4321, 4, 108, '#9aa7ba');

  // ---------------- 院落铺地 ----------------
  const pavingMat = M.paving(22, 22);
  const courtyard = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), pavingMat);
  courtyard.rotation.x = -Math.PI / 2; courtyard.position.set(0, 0.02, -3); courtyard.receiveShadow = true;
  scene.add(courtyard);
  // 中轴甬路
  const pathMat = (() => {
    const m = M.paving(2.0, 14);
    m.color = new THREE.Color('#d6c9b2'); return m;
  })();
  const axisPath = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 46), pathMat);
  axisPath.rotation.x = -Math.PI / 2; axisPath.position.set(0, 0.03, 25); axisPath.receiveShadow = true; scene.add(axisPath);
  const outsidePath = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 46), pathMat);
  outsidePath.rotation.x = -Math.PI / 2; outsidePath.position.set(0, 0.035, 66); outsidePath.receiveShadow = true; scene.add(outsidePath);

  // ---------------- 城外城镇（灰瓦坡顶民居 + 少量现代楼，对照航拍） ----------------
  buildTown(scene, M);

  // ---------------- 院墙 ----------------
  const wallGroup = new THREE.Group(); scene.add(wallGroup);
  const wallH = 3.6, wallT = 0.72;
  const addWall = (x0, z0, x1, z1) => {
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, ry = Math.atan2(dx, dz);
    const body = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, len), M.redWall);
    body.position.set(cx, wallH / 2, cz); body.rotation.y = ry; body.castShadow = true; body.receiveShadow = true; wallGroup.add(body);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(wallT + 0.25, 0.6, len + 0.05), M.stoneCap);
    plinth.position.set(cx, 0.3, cz); plinth.rotation.y = ry; plinth.receiveShadow = true; wallGroup.add(plinth);
    // 瓦顶压顶
    const capL = new THREE.Mesh(new THREE.BoxGeometry(wallT + 0.95, 0.16, len + 0.2), M.ridge);
    capL.position.set(cx, wallH + 0.34, cz); capL.rotation.y = ry; capL.castShadow = true; wallGroup.add(capL);
    const capR = new THREE.Mesh(new THREE.BoxGeometry(wallT + 0.6, 0.2, len + 0.2), M.ridge);
    capR.position.set(cx, wallH + 0.16, cz); capR.rotation.y = ry; capR.castShadow = true; wallGroup.add(capR);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, len + 0.24), M.ridge);
    ridge.position.set(cx, wallH + 0.5, cz); ridge.rotation.y = ry; wallGroup.add(ridge);
  };
  addWall(-46, 43, -5.6, 43); addWall(5.6, 43, 46, 43);
  addWall(-46, -49, -46, 43); addWall(46, 43, 46, -49); addWall(-46, -49, 46, -49);
  // 山门（南墙缺口处的简化的门楼）
  {
    const gate = new THREE.Group(); scene.add(gate);
    for (const sx of [-4.9, 4.9]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 4.6, 12), M.column); col.position.set(sx, 2.3, 43); col.castShadow = true; gate.add(col);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.5, 12), M.stoneCap); base.position.set(sx, 0.25, 43); gate.add(base);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.42, 0.5), M.beam); lintel.position.set(0, 4.5, 43); lintel.castShadow = true; gate.add(lintel);
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.86, 0.22), M.beam); board.position.set(0, 3.95, 43.1); gate.add(board);
    // 门楼小屋顶
    const roof = new THREE.Mesh(pavilionRoofGeo(6.6, 0.55, 5.0, 6.5, 0.5), M.roof);
    roof.position.set(0, 0, 43); roof.castShadow = true; gate.add(roof);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.26, 1.3), M.ridge); ridge.position.set(0, 6.52, 43); gate.add(ridge);
  }

  // ---------------- 大雄宝殿（塔后背景） ----------------
  buildMainHall(scene, M);

  // ---------------- 钟鼓楼（前院东西两侧） ----------------
  buildPavilion(scene, M, -27, 18.5, 1.0);
  buildPavilion(scene, M, 27, 18.5, 0.94);

  // ---------------- 香炉 ----------------
  buildCenser(scene, M);

  // ---------------- 树木 ----------------
  const trees = [];
  const treeColliders = [];
  const treeDefs = [
    // [x, z, scale, type(0 国槐阔叶, 1 侧柏, 2 油松), hueShift]
    [-36.5, -40, 1.16, 0, 0.0], [36.5, -40, 1.12, 0, 0.6], [-40.5, -17, 1.05, 2, 1.1], [40.5, -14, 1.1, 0, 0.2],
    [-41.5, 9, 1.02, 0, 0.8], [41.5, 8, 1.06, 2, 1.4], [-36, 35.5, 0.96, 0, 0.4], [37, 36, 0.98, 0, 1.0],
    [-22.5, 9.5, 1.16, 2, 0.3], [25.5, -12, 1.08, 2, 0.9], [-31.5, 30, 0.72, 1, 0.0], [32, 30.5, 0.76, 1, 0.2],
    [-32, -27, 0.9, 2, 0.6], [32, -28, 0.92, 0, 0.1], [-11.5, -46.5, 0.86, 1, 0.1], [11.5, -46.5, 0.82, 1, 0.15],
    // 庭院内补植
    [-26.5, -1.5, 0.95, 0, 0.5], [27.5, -3.5, 0.9, 2, 0.2], [-17.5, 34.5, 0.98, 0, 0.7], [17.5, 34, 0.96, 0, 0.3],
    [-19.5, -33.5, 0.92, 1, 0.1], [19.5, -34, 0.95, 0, 0.4], [34.5, 12.5, 0.9, 0, 0.6], [-35, 17.5, 0.92, 2, 0.8],
    // 墙外背景树
    [-52, -22, 1.25, 0, 0.5], [52, -16, 1.28, 0, 0.9], [-53, 12, 1.14, 0, 0.2], [54, 18, 1.18, 0, 0.7],
    [-28, -55, 1.22, 0, 0.3], [25, -56, 1.3, 0, 0.8], [-49, 40, 1.1, 0, 0.1], [50, 39, 1.12, 0, 0.6],
    [-14, -55, 1.0, 1, 0.0], [9, -57, 1.12, 0, 0.4], [-57, 26, 1.15, 0, 0.2], [57, 30, 1.05, 0, 0.7],
    [-38, 50, 1.1, 0, 0.3], [40, 51, 1.05, 0, 0.8], [-21, 51, 0.95, 0, 0.5], [22, 52, 1.0, 1, 0.1],
    [-60, -4, 1.3, 0, 0.9], [60, 2, 1.2, 2, 0.2], [-35, -64, 1.3, 0, 0.6], [33, -65, 1.25, 0, 0.1],
  ];
  treeDefs.forEach(([x, z, sc, type, hue], idx) => {
    const t = makeTree(M, type, sc, hue, idx);
    t.group.position.set(x, 0, z);
    t.group.rotation.y = idx * 1.37;
    t.phase = idx * 1.19;
    scene.add(t.group);
    trees.push(t);
    if (Math.abs(x) < 44 && z > -48 && z < 42) treeColliders.push({ x, z, r: 0.62 * sc });
  });
  P.trees = trees; P.treeColliders = treeColliders;

  // ---------------- 飞鸟（绕塔雨燕） ----------------
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: '#1f1c1a', side: THREE.DoubleSide });
  {
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.25, 0, 0, -0.22, 0.85, 0.05, -0.1], 3));
    wingGeo.computeVertexNormals();
    for (let i = 0; i < 11; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.62, 5), birdMat); body.rotation.x = Math.PI / 2; g.add(body);
      const wl = new THREE.Mesh(wingGeo, birdMat); const wr = new THREE.Mesh(wingGeo, birdMat); wr.scale.x = -1; g.add(wl, wr);
      g.userData = { wl, wr, radius: 23 + (i % 5) * 4.2, height: 33 + (i * 5.3) % 26, speed: 0.24 + (i % 4) * 0.05, phase: i * 1.7, wob: (i % 3) * 0.6 };
      scene.add(g); birds.push(g);
    }
  }
  P.birds = birds;

  // ---------------- 状态 ----------------
  const targets = {};
  for (const k of Object.keys(LIGHTING)) targets[k] = makeTarget(LIGHTING[k]);
  let targetName = 'golden';
  const cur = cloneState(targets.golden);
  P.cur = cur; P.targetName = targetName;

  function applyScene() {
    skyUniforms.uTop.value.copy(cur.topColor);
    skyUniforms.uHorizon.value.copy(cur.horizonColor);
    skyUniforms.uBottom.value.copy(cur.bottomColor);
    skyUniforms.uSunColor.value.copy(cur.skySun);
    skyUniforms.uCloudColor.value.copy(cur.cloudColor);
    skyUniforms.uCloudShadow.value.copy(cur.cloudShadow);
    skyUniforms.uSunDir.value.copy(cur.sunDir);
    skyUniforms.uCloudiness.value = cur.cloudiness;
    skyUniforms.uStars.value = cur.stars;
    skyUniforms.uNight.value = cur.nightF;

    sun.position.copy(cur.sunDir).multiplyScalar(180).add(sun.target.position);
    sun.color.copy(cur.sunColor); sun.intensity = cur.sunIntensity;
    hemi.color.copy(cur.hemiSky); hemi.groundColor.copy(cur.hemiGround); hemi.intensity = cur.hemiIntensity;
    fill.color.copy(cur.fillColor); fill.intensity = cur.fillIntensity;
    // 补光方向：来自太阳的相反一侧偏南，给暗部一点反射光
    fill.position.set(-cur.sunDir.x * 50 + 10, 26, -cur.sunDir.z * 50 + 18);
    spots.forEach((sp) => { sp.intensity = cur.uplight * 1500; });
    if (scene.fog) { scene.fog.color.copy(cur.fogColor); scene.fog.density = cur.fogDensity; }
    // 远山随天光变色
    const c1 = cur.horizonColor.clone().lerp(cur.topColor, 0.68).multiplyScalar(0.74);
    const c2 = cur.horizonColor.clone().lerp(cur.topColor, 0.5).multiplyScalar(0.84);
    mountainMats[0].color.copy(c1); mountainMats[1].color.copy(c2);
  }

  let transitioning = false;
  P.transitionActive = false; // 天光过渡中（主循环据此按需刷新阴影贴图）
  function setTarget(name) {
    if (!targets[name]) return;
    targetName = name; P.targetName = name; transitioning = true;
  }
  P.setTarget = setTarget;
  P.applyImmediate = (name) => {
    if (targets[name]) { targetName = name; P.targetName = name; Object.assign(cur, cloneState(targets[name])); }
    transitioning = false; P.transitionActive = false;
    applyScene();
  };
  applyScene();

  let time = 0;
  P.update = (dt) => {
    time += dt;
    const k = 1 - Math.exp(-dt * 2.3);
    lerpState(cur, targets[targetName], Math.min(1, k));
    if (transitioning) {
      const tg = targets[targetName];
      const diff = Math.max(
        Math.abs(cur.sunIntensity - tg.sunIntensity) / 4,
        Math.abs(cur.hemiIntensity - tg.hemiIntensity),
        Math.abs(cur.exposure - tg.exposure),
        Math.abs(cur.windowGlow - tg.windowGlow) / 2.5,
        Math.abs(cur.uplight - tg.uplight),
        Math.abs(cur.stars - tg.stars),
        Math.abs(cur.fogDensity - tg.fogDensity) * 200,
      );
      if (diff < 0.002) transitioning = false;
      P.transitionActive = transitioning;
    }
    skyUniforms.uTime.value = time;
    applyScene();
    // 树摇曳
    for (const tr of trees) {
      tr.group.rotation.z = Math.sin(time * 0.62 + tr.phase) * 0.008 * tr.sway;
      tr.group.rotation.x = Math.cos(time * 0.5 + tr.phase * 1.3) * 0.006 * tr.sway;
      if (tr.foliage) {
        tr.foliage.rotation.z = Math.sin(time * 0.86 + tr.phase * 1.7) * 0.016 * tr.sway;
        tr.foliage.rotation.x = Math.cos(time * 0.74 + tr.phase) * 0.012 * tr.sway;
      }
    }
    // 飞鸟
    for (const b of birds) {
      const u = b.userData;
      const a = u.phase + time * u.speed;
      const r = u.radius + Math.sin(a * 1.7 + u.wob) * 2.4;
      const y = u.height + Math.sin(a * 2.3 + u.wob) * 2.2;
      b.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      // 朝向切线方向
      const tx = -Math.sin(a), tz = Math.cos(a);
      b.rotation.y = Math.atan2(tx, tz);
      const flap = Math.sin(time * 10.5 + u.phase * 3.0) * 0.55 + 0.15;
      u.wl.rotation.z = flap; u.wr.rotation.z = -flap;
      b.rotation.z = -0.25;
    }
  };

  return P;
}

// ---------------------------------------------------------------------------
// 大雄宝殿（背景建筑，简化歇山/庑殿意向）
// ---------------------------------------------------------------------------
function buildMainHall(scene, M) {
  const hall = new THREE.Group(); hall.name = 'mainHall'; scene.add(hall);
  const cz = -39.2, y0 = 1.3;
  // 台基
  const base = new THREE.Mesh(new THREE.BoxGeometry(29, 1.3, 13.4), M.stoneBlocks(7, 1));
  base.position.set(0, 0.65, cz); base.castShadow = base.receiveShadow = true; hall.add(base);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(29.5, 0.18, 13.9), M.stoneCap);
  cap.position.set(0, 1.34, cz); cap.receiveShadow = true; hall.add(cap);
  // 前出踏步
  for (let i = 0; i < 5; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(7, 0.26 * (i + 1), 0.5), M.stoneCap);
    st.position.set(0, 0.13 * (i + 1), cz + 6.7 + (4 - i) * 0.32 - 0.1); st.receiveShadow = true; hall.add(st);
  }
  // 墙体
  const backZ = cz - 4.6, frontZ = cz + 2.4;
  const wall = new THREE.Mesh(new THREE.BoxGeometry(21.5, 5.9, 6.8), M.redWall);
  wall.position.set(0, y0 + 2.95, (frontZ + backZ) / 2 - 0.2); wall.castShadow = wall.receiveShadow = true; hall.add(wall);
  // 前廊柱
  for (let k = 0; k <= 6; k++) {
    const x = -10.2 + k * 3.4;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 5.9, 12), M.column);
    col.position.set(x, y0 + 2.95, cz + 5.8); col.castShadow = true; hall.add(col);
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.34, 12), M.stoneCap);
    bs.position.set(x, y0 + 0.17, cz + 5.8); hall.add(bs);
  }
  // 前檐额枋
  const beam = new THREE.Mesh(new THREE.BoxGeometry(21.6, 0.46, 0.5), M.beam); beam.position.set(0, y0 + 5.72, cz + 5.8); beam.castShadow = true; hall.add(beam);
  // 前墙格扇门（发光）
  for (const x of [-6.8, -3.4, 0, 3.4, 6.8]) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 4.4), M.latticeDoor4);
    panel.position.set(x, y0 + 2.45, frontZ + 0.02); hall.add(panel);
  }
  // 屋顶
  const roof = new THREE.Mesh(mainHallRoofGeo(14.4, 7.6, 7.2, y0 + 6.35, y0 + 9.75, cz + 0.15), M.roof);
  roof.castShadow = true; roof.receiveShadow = true; hall.add(roof);
  // 檐口木枋
  const eaveY = y0 + 6.3;
  for (const [w, d, x, z] of [[29.2, 0.26, 0, cz + 0.15 + 7.6], [29.2, 0.26, 0, cz + 0.15 - 7.6], [0.26, 15.6, -14.4, cz + 0.15], [0.26, 15.6, 14.4, cz + 0.15]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), M.beam); b.position.set(x, eaveY - 0.1, z); b.castShadow = true; hall.add(b);
  }
  // 正脊
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.42, 0.42), M.ridge); ridge.position.set(0, y0 + 9.86, cz + 0.15); hall.add(ridge);
  // 正吻
  for (const sx of [-1, 1]) {
    const k = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.2, 6), M.ridge); k.position.set(sx * 7.25, y0 + 10.45, cz + 0.15); k.rotation.z = sx * -0.2; hall.add(k);
  }
  // 垂脊
  for (const sx of [-1, 1]) {
    const hx = sx * 14.4, hzF = cz + 0.15 + 7.6, hzB = cz + 0.15 - 7.6;
    const pts = [new THREE.Vector3(hx, eaveY + 0.16, hzF), new THREE.Vector3(sx * 9.6, eaveY + 0.9, cz + 0.15 + 4.7), new THREE.Vector3(sx * 7.2, y0 + 9.95, cz + 0.15)];
    const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.17, 5, false), M.ridge); hall.add(tb);
    const pts2 = [new THREE.Vector3(hx, eaveY + 0.16, hzB), new THREE.Vector3(sx * 9.6, eaveY + 0.9, cz + 0.15 - 4.7), new THREE.Vector3(sx * 7.2, y0 + 9.95, cz + 0.15)];
    const tb2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 10, 0.17, 5, false), M.ridge); hall.add(tb2);
  }
}

function mainHallRoofGeo(halfW, halfD, ridgeHalf, yEave, yRidge, zC) {
  const pos = [], uv = [], idx = [];
  const quad = (a, b, c, d, uw, sl) => {
    const base = pos.length / 3;
    for (const p of [a, b, c, d]) pos.push(...p);
    uv.push(0, 0, uw, 0, uw, sl, 0, sl);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const tri = (a, b, c, uw, sl) => {
    const base = pos.length / 3;
    for (const p of [a, b, c]) pos.push(...p);
    uv.push(0, 0, uw, 0, uw * 0.5, sl);
    idx.push(base, base + 1, base + 2);
  };
  const zF = zC + halfD, zB = zC - halfD;
  const sl = Math.hypot(halfD, yRidge - yEave) / 4.0;
  // 前坡（+z）
  quad([-halfW, yEave, zF], [halfW, yEave, zF], [ridgeHalf, yRidge, zC], [-ridgeHalf, yRidge, zC], halfW * 2 / 3.7, sl);
  // 后坡（-z）
  quad([halfW, yEave, zB], [-halfW, yEave, zB], [-ridgeHalf, yRidge, zC], [ridgeHalf, yRidge, zC], halfW * 2 / 3.7, sl);
  // 两山坡
  tri([-halfW, yEave, zB], [-halfW, yEave, zF], [-ridgeHalf, yRidge, zC], halfD * 2 / 3.7, sl * 1.2);
  tri([halfW, yEave, zF], [halfW, yEave, zB], [ridgeHalf, yRidge, zC], halfD * 2 / 3.7, sl * 1.2);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  return geo;
}

// 方形攒尖小屋顶（用于山门 / 钟鼓楼）
function pavilionRoofGeo(halfOut, halfTop, yEave, yTop, lift) {
  const pos = [], uv = [], idx = [];
  const N = 10, M2 = 12;
  for (let f = 0; f < 4; f++) {
    const ang = f * Math.PI / 2;
    const nx = Math.sin(ang), nz = Math.cos(ang), tx = Math.cos(ang), tz = -Math.sin(ang);
    const baseIdx = pos.length / 3;
    for (let j = 0; j <= M2; j++) {
      const t = j / M2;
      const a = THREE.MathUtils.lerp(halfOut, halfTop, t);
      const y = THREE.MathUtils.lerp(yEave, yTop, Math.pow(t, 1.45));
      for (let k = 0; k <= N; k++) {
        const q = -1 + 2 * k / N;
        const s = q * a;
        const yy = y + lift * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 1.7);
        pos.push(nx * (a + lift * 0.2 * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 2)) + tx * s, yy, nz * (a + lift * 0.2 * Math.pow(Math.abs(q), 6) * Math.pow(1 - t, 2)) + tz * s);
        uv.push(q * (halfOut * 2 / 3.6), t * 1.1);
      }
    }
    for (let j = 0; j < M2; j++) for (let k = 0; k < N; k++) {
      const A = baseIdx + j * (N + 1) + k, B = A + 1, C = A + N + 1, D = C + 1;
      idx.push(A, C, B, B, C, D);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  return geo;
}

function buildPavilion(scene, M, x, z, scale = 1) {
  const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.scale.setScalar(scale); scene.add(grp);
  // 台基
  const base = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.9, 6.8), M.stoneBlocks(3, 1));
  base.position.y = 0.45; base.castShadow = base.receiveShadow = true; grp.add(base);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.16, 7.1), M.stoneCap); cap.position.y = 0.94; grp.add(cap);
  // 一层四柱
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 3.5, 10), M.column);
    c.position.set(sx * 2.35, 1.0 + 1.75, sz * 2.35); c.castShadow = true; grp.add(c);
  }
  // 一层屋顶
  const r1 = new THREE.Mesh(pavilionRoofGeo(4.1, 2.3, 4.35, 6.2, 0.55), M.roof); r1.castShadow = true; grp.add(r1);
  // 上层小室
  const upper = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.1, 3.2), M.redWall); upper.position.y = 6.2 + 0.9; upper.castShadow = true; grp.add(upper);
  const upCols = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 2.1, 8), M.column); c.position.set(sx * 1.55, 7.1, sz * 1.55); grp.add(c);
  }
  // 上层窗（发光）
  const glowMat = new THREE.MeshStandardMaterial({ color: '#2a1810', emissive: new THREE.Color('#ffb057'), emissiveIntensity: 0.3, roughness: 0.7 });
  glowMat.userData.isWindowGlow = true;
  for (const [px, pz, ry] of [[0, 1.62, 0], [0, -1.62, Math.PI], [1.62, 0, Math.PI / 2], [-1.62, 0, -Math.PI / 2]]) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.15), glowMat); w.position.set(px, 7.15, pz); w.rotation.y = ry; grp.add(w);
  }
  // 二层攒尖顶
  const r2 = new THREE.Mesh(pavilionRoofGeo(3.25, 0.24, 8.2, 10.5, 0.75), M.roof); r2.castShadow = true; grp.add(r2);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), M.iron); fin.position.y = 10.85; grp.add(fin);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.0, 8), M.iron); sp.position.y = 11.45; grp.add(sp);
  // 一层内灯光
  const pl = new THREE.PointLight(0xffb060, 0, 11, 2.0); pl.position.set(0, 4.2, 0); pl.userData.pavilionLight = true; grp.add(pl);
  return grp;
}

function buildCenser(scene, M) {
  const g = new THREE.Group(); g.position.set(-8.8, 0, 27.2); g.scale.setScalar(0.92); scene.add(g);
  // 石座
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.7, 0.36, 8), M.stoneCap); base1.position.y = 0.18; base1.castShadow = true; g.add(base1);
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.3, 0.36, 8), M.stoneBlocks(2, 1)); base2.position.y = 0.54; g.add(base2);
  // 三足
  for (let k = 0; k < 3; k++) {
    const a = k * Math.PI * 2 / 3 + 0.5;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 1.2, 10), M.bronzeDark);
    leg.position.set(Math.sin(a) * 0.78, 1.25, Math.cos(a) * 0.78); leg.castShadow = true; g.add(leg);
  }
  // 炉身
  const body = new THREE.Mesh(new THREE.SphereGeometry(1.15, 24, 16), M.bronze); body.scale.set(1, 0.86, 1); body.position.y = 2.25; body.castShadow = true; g.add(body);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.14, 8, 28), M.bronzeDark); rim.rotation.x = Math.PI / 2; rim.position.y = 3.0; g.add(rim);
  // 双耳
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 8, 16, Math.PI), M.bronzeDark); ear.position.set(sx * 1.02, 3.0, 0); ear.rotation.z = sx * -0.5; g.add(ear);
  }
  // 炉盖（小亭顶）
  const lidTop = new THREE.Mesh(new THREE.ConeGeometry(1.28, 1.1, 8), M.bronzeDark); lidTop.position.y = 4.05; lidTop.castShadow = true; g.add(lidTop);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), M.bronze); knob.position.y = 4.7; g.add(knob);
  // 盖上的镂空小孔（用发光小片暗示香烟）
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 0.5, 8, 1, true), new THREE.MeshBasicMaterial({ color: '#ffb35e', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  glow.position.y = 3.38; g.add(glow);
}

// ---------------------------------------------------------------------------
// 树木生成（程序化骨架 + 叶片卡片实例）
//   type 0 国槐/阔叶乔木 · type 1 侧柏 · type 2 油松
// ---------------------------------------------------------------------------
let _cardGeo = null;
function crossCardGeo() {
  if (_cardGeo) return _cardGeo;
  const g1 = new THREE.PlaneGeometry(1, 1).toNonIndexed();
  const g2 = new THREE.PlaneGeometry(1, 1).toNonIndexed();
  g2.rotateY(Math.PI / 2);
  _cardGeo = mergeGeometries([g1, g2], false);
  return _cardGeo;
}

function buildTrunkGeometry(parts) {
  const geos = [];
  for (const s of parts) {
    const p0 = new THREE.Vector3(s.p0[0], s.p0[1], s.p0[2]);
    const p1 = new THREE.Vector3(s.p1[0], s.p1[1], s.p1[2]);
    const dir = p1.clone().sub(p0);
    const len = dir.length();
    if (len < 0.02) continue;
    const g = new THREE.CylinderGeometry(s.r1, s.r0, len, s.seg || 7, 1, false);
    g.translate(0, len / 2, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    g.applyQuaternion(q);
    g.translate(p0.x, p0.y, p0.z);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(1, Math.round((s.r0 * 6) / 0.35)), uv.getY(i) * Math.max(1, len * 0.45));
    geos.push(g.toNonIndexed());
    g.dispose();
  }
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return merged;
}

function foliageInstances(M, matKey, cards) {
  const mat = M[matKey];
  const im = new THREE.InstancedMesh(crossCardGeo(), mat, cards.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  cards.forEach((cd, i) => {
    e.set(cd.rx, cd.ry, cd.rz, 'YXZ');
    q.setFromEuler(e);
    m.compose(p.set(cd.x, cd.y, cd.z), q, s.set(cd.w, cd.h, 1));
    im.setMatrixAt(i, m);
    c.setRGB(cd.tr, cd.tg, cd.tb);
    im.setColorAt(i, c);
  });
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.castShadow = false; im.receiveShadow = true; // 叶片阴影由树下柔和落影替代，避免透明贴图阴影的巨额开销
  return im;
}

function makeTree(M, type, scale, hue, seed) {
  const group = new THREE.Group();
  const rnd = (() => { let s = (seed * 9173 + 7919) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const parts = [], cards = [];
  const addSeg = (a, b, r0, r1, seg = 7) => parts.push({ p0: [a.x, a.y, a.z], p1: [b.x, b.y, b.z], r0, r1, seg });

  if (type === 1) {
    // ---------------- 侧柏：柱状树冠 ----------------
    const H = (8.8 + rnd() * 2.0) * scale;
    const trH = H * 0.88;
    let prev = V(0, 0, 0), r = 0.36 * scale;
    const nSeg = 5;
    for (let i = 1; i <= nSeg; i++) {
      const t = i / nSeg;
      const cur = V(Math.sin(t * 2.3 + seed) * 0.16 * t * scale, trH * t, Math.cos(t * 1.9 + seed * 1.3) * 0.12 * t * scale);
      addSeg(prev, cur, r, r * 0.8, 8);
      prev = cur; r *= 0.8;
    }
    // 侧枝（斜上短枝，撑起鳞叶体积）
    const nBr = 8 + Math.floor(rnd() * 4);
    for (let b = 0; b < nBr; b++) {
      const y = trH * (0.2 + 0.74 * ((b + rnd() * 0.6) / nBr));
      const ang = b * 2.399 + rnd() * 0.7;
      const l = (1.0 + rnd() * 0.9) * scale * (1.18 - 0.55 * (y / H));
      const a = V(0, y, 0);
      const bp = V(Math.sin(ang) * l, y + l * (0.5 + rnd() * 0.35), Math.cos(ang) * l);
      addSeg(a, bp, 0.085 * scale, 0.03 * scale, 5);
    }
    // 树冠：椭圆/柱状体积内密布竖向枝叶卡片
    const y0 = H * 0.12, y1 = H * 1.03;
    const rMax = (1.5 + rnd() * 0.34) * scale;
    const nCards = Math.round(175 + rnd() * 45);
    for (let i = 0; i < nCards; i++) {
      const u = Math.pow((i + rnd()) / nCards, 0.94);
      const y = y0 + (y1 - y0) * u;
      const prof = Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.065)), 0.6) * (1 - u * 0.3);
      const rr = rMax * Math.max(0.1, prof) * Math.sqrt(rnd());
      const ang = rnd() * 6.283;
      const x = Math.sin(ang) * rr + Math.sin(y * 0.33 + seed) * 0.12 * scale;
      const z = Math.cos(ang) * rr;
      const w = (0.82 + rnd() * 0.5) * scale, h = (1.15 + rnd() * 0.8) * scale;
      const gr = 0.74 + rnd() * 0.32;
      cards.push({
        x, y, z, w, h,
        rx: (rnd() - 0.5) * 0.42, ry: ang + (rnd() - 0.5) * 1.9, rz: (rnd() - 0.5) * 0.42,
        tr: gr * (0.94 + 0.05 * hue), tg: gr * (0.98 + 0.02 * hue), tb: gr * 0.9,
      });
    }
    // 顶部收尖
    for (let i = 0; i < 5; i++) {
      const w = (0.5 + rnd() * 0.25) * scale, h = (0.95 + rnd() * 0.35) * scale;
      cards.push({ x: (rnd() - 0.5) * 0.3 * scale, y: H * (0.98 + rnd() * 0.05), z: (rnd() - 0.5) * 0.3 * scale, w, h, rx: (rnd() - 0.5) * 0.3, ry: rnd() * 6.28, rz: (rnd() - 0.5) * 0.3, tr: 0.9, tg: 0.94, tb: 0.84 });
    }
    const trunk = new THREE.Mesh(buildTrunkGeometry(parts), M.bark);
    trunk.castShadow = true; trunk.receiveShadow = true;
    const fol = foliageInstances(M, 'leafCypress', cards);
    group.add(trunk, fol);
    addTreePit(group, M, scale);
    return { group, sway: 0.55, foliage: fol };
  }

  if (type === 2) {
    // ---------------- 油松：曲干 + 层叠平展枝 + 松针簇 ----------------
    const H = (7.4 + rnd() * 1.8) * scale;
    const trH = H * 0.93;
    const leanX = (rnd() - 0.5) * 0.7, leanZ = (rnd() - 0.5) * 0.55;
    const axisX = (t) => leanX * t * t * scale + Math.sin(t * 3.1 + seed) * 0.16 * scale * Math.sin(t * Math.PI);
    const axisZ = (t) => leanZ * t * t * scale + Math.cos(t * 2.6 + seed * 0.7) * 0.12 * scale * Math.sin(t * Math.PI);
    let prev = V(0, 0, 0), r = 0.38 * scale;
    const nSeg = 4;
    for (let i = 1; i <= nSeg; i++) {
      const t = i / nSeg;
      const cur = V(axisX(t), trH * t, axisZ(t));
      addSeg(prev, cur, r, r * 0.74, 9);
      prev = cur; r *= 0.74;
    }
    const nTiers = 5 + Math.floor(rnd() * 2);
    for (let ti = 0; ti < nTiers; ti++) {
      const f = ti / (nTiers - 1);
      const t = 0.36 + 0.6 * f;
      const y = trH * t;
      const nB = Math.max(3, Math.round(6.2 - f * 2.4 + rnd() * 0.8));
      const Lmax = (3.5 - 1.75 * f + rnd() * 0.5) * scale;
      const rot = ti * 1.17 + rnd() * 0.9 + seed;
      for (let b = 0; b < nB; b++) {
        const ang = rot + b * (6.283 / nB) + (rnd() - 0.5) * 0.55;
        const L = Lmax * (0.7 + rnd() * 0.45);
        const sx = axisX(t), sz = axisZ(t);
        const start = V(sx, y + (rnd() - 0.5) * 0.22 * scale, sz);
        const rise = L * (0.08 + rnd() * 0.14);
        const end = V(sx + Math.sin(ang) * L, y + rise, sz + Math.cos(ang) * L);
        addSeg(start, end, 0.095 * scale * (1 - f * 0.4), 0.022 * scale, 5);
        // 小枝 + 针叶簇
        const nSub = 2 + Math.floor(rnd() * 2);
        for (let sb = 0; sb < nSub; sb++) {
          const tt = 0.52 + 0.5 * ((sb + rnd()) / nSub);
          const bx = sx + (end.x - sx) * tt, bz = sz + (end.z - sz) * tt, by = y + rise * tt;
          const sa = ang + (rnd() > 0.5 ? 1 : -1) * (0.32 + rnd() * 0.55);
          const sl = L * (0.24 + rnd() * 0.2);
          const ex = bx + Math.sin(sa) * sl, ez = bz + Math.cos(sa) * sl, ey = by + sl * (0.04 + rnd() * 0.14);
          addSeg(V(bx, by, bz), V(ex, ey, ez), 0.032 * scale, 0.012 * scale, 4);
          // 松针簇：近水平铺展的卡片
          const w = (1.25 + rnd() * 0.65) * scale, h = (0.9 + rnd() * 0.45) * scale;
          const gr = 0.72 + rnd() * 0.34;
          cards.push({
            x: ex, y: ey + 0.08 * scale, z: ez, w, h,
            rx: -Math.PI / 2 + (rnd() - 0.5) * 0.5, ry: sa + Math.PI + (rnd() - 0.5) * 1.0, rz: (rnd() - 0.5) * 0.5,
            tr: gr * (0.9 + 0.04 * hue), tg: gr * 0.98, tb: gr * 0.86,
          });
        }
        // 枝端大簇
        const w = (1.4 + rnd() * 0.7) * scale, h = (1.0 + rnd() * 0.5) * scale;
        const gr = 0.78 + rnd() * 0.3;
        cards.push({
          x: end.x, y: end.y + 0.2 * scale, z: end.z, w, h,
          rx: -Math.PI / 2 + (rnd() - 0.5) * 0.5, ry: ang + Math.PI + (rnd() - 0.5) * 0.9, rz: (rnd() - 0.5) * 0.5,
          tr: gr * (0.9 + 0.04 * hue), tg: gr * 0.98, tb: gr * 0.86,
        });
      }
    }
    // 顶簇
    for (let i = 0; i < 4; i++) {
      const w = (1.3 + rnd() * 0.5) * scale, h = (0.95 + rnd() * 0.35) * scale;
      const gr = 0.84 + rnd() * 0.2;
      cards.push({
        x: axisX(1) + (rnd() - 0.5) * 0.5 * scale, y: trH + 0.35 * scale + rnd() * 0.25 * scale, z: axisZ(1) + (rnd() - 0.5) * 0.5 * scale, w, h,
        rx: -Math.PI / 2 + (rnd() - 0.5) * 0.55, ry: rnd() * 6.28, rz: (rnd() - 0.5) * 0.55,
        tr: gr * (0.9 + 0.04 * hue), tg: gr * 0.98, tb: gr * 0.86,
      });
    }
    const trunk = new THREE.Mesh(buildTrunkGeometry(parts), M.barkPine);
    trunk.castShadow = true; trunk.receiveShadow = true;
    const fol = foliageInstances(M, 'leafPine', cards);
    group.add(trunk, fol);
    addTreePit(group, M, scale);
    return { group, sway: 0.7, foliage: fol };
  }

  // ---------------- 国槐/阔叶乔木：主干 + 多级分叉 + 叶簇卡片 ----------------
  const H = (9.2 + rnd() * 2.2) * scale;
  const trunkH = (3.0 + rnd() * 0.8) * scale;
  const leanX = (rnd() - 0.5) * 0.55, leanZ = (rnd() - 0.5) * 0.45;
  let prev = V(0, 0, 0), r = 0.46 * scale;
  const nSeg = 3;
  for (let i = 1; i <= nSeg; i++) {
    const t = i / nSeg;
    const cur = V(leanX * t * t * scale, trunkH * t, leanZ * t * t * scale);
    addSeg(prev, cur, r, r * 0.8, 10);
    prev = cur; r *= 0.8;
  }
  const clusters = [];
  const grow = (p, dir, len, rad, depth) => {
    const end = p.clone().addScaledVector(dir, len);
    addSeg(p, end, rad, rad * 0.66, depth >= 1 ? 7 : 5);
    if (depth <= 0) { clusters.push({ p: end, s: 1.0 }); return; }
    const n = depth >= 2 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const az = (k / n) * 6.283 + rnd() * 1.9 + seed;
      const tilt = 0.4 + rnd() * 0.42;
      const upv = Math.abs(dir.y) > 0.92 ? V(1, 0, 0) : V(0, 1, 0);
      const tx = new THREE.Vector3().crossVectors(dir, upv).normalize();
      const tz = new THREE.Vector3().crossVectors(dir, tx).normalize();
      const nd = dir.clone().multiplyScalar(Math.cos(tilt))
        .addScaledVector(tx, Math.sin(tilt) * Math.cos(az))
        .addScaledVector(tz, Math.sin(tilt) * Math.sin(az));
      nd.y += 0.16; nd.normalize();
      const childLen = len * (0.66 + rnd() * 0.16);
      grow(end, nd, childLen, rad * 0.62, depth - 1);
      // 中间簇
      if (depth === 1) clusters.push({ p: end.clone().addScaledVector(dir, len * 0.32), s: 0.92 });
    }
  };
  const nLimb = 3 + (rnd() > 0.4 ? 1 : 0);
  for (let k = 0; k < nLimb; k++) {
    const az = (k / nLimb) * 6.283 + rnd() * 0.9 + seed;
    const tilt = 0.46 + rnd() * 0.34;
    const dir = V(Math.sin(az) * Math.sin(tilt), Math.cos(tilt), Math.cos(az) * Math.sin(tilt)).normalize();
    grow(prev.clone(), dir, (2.55 + rnd() * 0.85) * scale, r * 0.84, 2);
  }
  for (const c of clusters) {
    const num = 4 + Math.floor(rnd() * 2);
    for (let i = 0; i < num; i++) {
      const off = V((rnd() - 0.5) * 1.6 * scale, (rnd() - 0.4) * 1.05 * scale, (rnd() - 0.5) * 1.6 * scale);
      const w = (1.12 + rnd() * 0.62) * scale * c.s;
      const h = w * (0.86 + rnd() * 0.26);
      const gr = 0.72 + rnd() * 0.34;
      cards.push({
        x: c.p.x + off.x, y: c.p.y + off.y, z: c.p.z + off.z, w, h,
        rx: (rnd() - 0.5) * 1.05, ry: rnd() * 6.283, rz: (rnd() - 0.5) * 0.8,
        tr: gr * (0.97 + 0.05 * hue), tg: gr * 0.98, tb: gr * (0.82 - 0.03 * hue),
      });
    }
  }
  const trunk = new THREE.Mesh(buildTrunkGeometry(parts), M.bark);
  trunk.castShadow = true; trunk.receiveShadow = true;
  const fol = foliageInstances(M, 'leafBroad', cards);
  group.add(trunk, fol);
  addTreePit(group, M, scale);
  return { group, sway: 1.0, foliage: fol };
}

let _pitRingGeo = null, _blobGeo = null;
function addTreePit(group, M, scale, crown = 3.6) {
  // 柔和落影（向东北偏移，呼应西南夕照）
  if (!_blobGeo) { _blobGeo = new THREE.PlaneGeometry(1, 1); _blobGeo.rotateX(-Math.PI / 2); }
  const blob = new THREE.Mesh(_blobGeo, M.blobShadow);
  blob.scale.set(2.0 * crown * scale, 1, 1.65 * crown * scale);
  blob.position.set(1.55 * scale, 0.062, -1.05 * scale);
  blob.renderOrder = 2;
  group.add(blob);
  if (!_pitRingGeo) {
    _pitRingGeo = new THREE.RingGeometry(0.72, 1.0, 22, 1);
    _pitRingGeo.rotateX(-Math.PI / 2);
  }
  const ring = new THREE.Mesh(_pitRingGeo, M.pitRing);
  ring.scale.setScalar(0.98 * scale);
  ring.position.y = 0.052;
  ring.receiveShadow = true;
  group.add(ring);
  const soil = new THREE.Mesh(circleGeo(), M.soil);
  soil.scale.setScalar(0.72 * 0.98 * scale);
  soil.position.y = 0.043;
  soil.receiveShadow = true;
  group.add(soil);
}
let _circleGeo = null;
function circleGeo() {
  if (!_circleGeo) { _circleGeo = new THREE.CircleGeometry(1, 20); _circleGeo.rotateX(-Math.PI / 2); }
  return _circleGeo;
}


// ---------------------------------------------------------------------------
// 城外城镇：应县县城低层灰瓦民居（实例化坡顶）与远处现代楼房
// 对照航拍：塔被成片灰瓦院落与街巷围绕，南向中轴道路直通山门
// ---------------------------------------------------------------------------
function buildTown(scene, M) {
  const rnd = (() => { let s = 20261216; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  // 城镇地面（压实土 / 街巷底色），覆盖近处农田纹理
  const groundMat = new THREE.MeshStandardMaterial({ color: '#7f7c75', roughness: 1.0, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(285, 56), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.045, -4); ground.receiveShadow = false;
  scene.add(ground);

  // ---- 民居：悬山/硬山双坡顶 ----
  // 屋身单位盒（底在 y=0）
  const bodyGeo = new THREE.BoxGeometry(1, 1, 1); bodyGeo.translate(0, 0.5, 0);
  // 双坡屋顶单位几何：x 为长向，脊沿 x，檐口在 z=±0.5、y=0，脊 y=0.5
  const rg = (() => {
    const pos = [], idx = [], uv = [];
    const A = [-0.5, 0, -0.5], B = [0.5, 0, -0.5], C = [0.5, 0, 0.5], D = [-0.5, 0, 0.5];
    const R1 = [-0.5, 0.5, 0], R2 = [0.5, 0.5, 0];
    const quad = (p0, p1, p2, p3) => { const b = pos.length / 3; for (const p of [p0, p1, p2, p3]) { pos.push(p[0], p[1], p[2]); uv.push(p[0] + 0.5, p[2] + 0.5); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const tri = (p0, p1, p2) => { const b = pos.length / 3; for (const p of [p0, p1, p2]) { pos.push(p[0], p[1], p[2]); uv.push(p[0] + 0.5, p[1]); } idx.push(b, b + 1, b + 2); };
    quad(D, C, R2, R1); // 南坡
    quad(B, A, R1, R2); // 北坡
    tri(C, B, R2); tri(A, D, R1); // 两山面
    // 屋脊
    const b = pos.length / 3;
    pos.push(-0.53, 0.5, 0, 0.53, 0.5, 0, 0.53, 0.56, 0, -0.53, 0.56, 0); uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3, b + 2, b + 1, b, b + 3, b + 2, b);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  })();

  const houses = [];
  const used = new Set();
  let tries = 0;
  while (houses.length < 1020 && tries < 40000) {
    tries++;
    const ang = rnd() * Math.PI * 2;
    const rad = Math.sqrt(60 * 60 + rnd() * (252 * 252 - 60 * 60));
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    // 寺院范围缓冲（墙外 10 m）
    if (Math.abs(x) < 57 && z > -61 && z < 57) continue;
    // 南向中轴道路留白
    if (Math.abs(x) < 11 && z > 40) continue;
    // 13 m 网格：每格至多一户，留出街巷
    const gx = Math.round(x / 10.6), gz = Math.round(z / 10.6);
    const key = gx + ',' + gz;
    if (used.has(key)) continue;
    used.add(key);
    const flip = rnd() > 0.5;
    const w = 8.2 + rnd() * 3.6, d = 5.6 + rnd() * 2.2, h = 2.6 + rnd() * 1.3;
    houses.push({
      x: x + (rnd() - 0.5) * 1.8, z: z + (rnd() - 0.5) * 1.8,
      w: flip ? d : w, d: flip ? w : d, h,
      ry: (rnd() - 0.5) * 0.08 + (rnd() > 0.9 ? 0.3 : 0),
      roofH: 1.65 + rnd() * 0.7, tone: rnd(), kind: rnd(),
    });
  }
  const n = houses.length;
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, metalness: 0 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, metalness: 0.02 });
  const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, n);
  const roofs = new THREE.InstancedMesh(rg, roofMat, n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  const wallCols = ['#b3a794', '#a69a88', '#bdb3a1', '#9c958b', '#c4b8a2', '#a99884', '#b0a08c'];
  const roofCols = ['#63666a', '#6e7175', '#585c63', '#767570', '#50545c', '#6f6e69', '#5d6168', '#7a7872', '#686a6d', '#8f6450'];
  houses.forEach((hs, i) => {
    e.set(0, hs.ry, 0, 'YXZ'); q.setFromEuler(e);
    m4.compose(v.set(hs.x, 0, hs.z), q, sc.set(hs.w, hs.h, hs.d));
    bodies.setMatrixAt(i, m4);
    col.set(wallCols[Math.floor(hs.tone * wallCols.length) % wallCols.length]).multiplyScalar(0.9 + (hs.kind * 0.2));
    bodies.setColorAt(i, col);
    m4.compose(v.set(hs.x, hs.h - 0.02, hs.z), q, sc.set(hs.w + 0.7, hs.roofH, hs.d + 0.75));
    roofs.setMatrixAt(i, m4);
    col.set(roofCols[Math.floor(hs.kind * 997 % roofCols.length)]).multiplyScalar(0.86 + hs.tone * 0.26);
    roofs.setColorAt(i, col);
  });
  bodies.instanceMatrix.needsUpdate = true; roofs.instanceMatrix.needsUpdate = true;
  if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  if (roofs.instanceColor) roofs.instanceColor.needsUpdate = true;
  bodies.castShadow = false; bodies.receiveShadow = false; roofs.castShadow = false; roofs.receiveShadow = false;
  scene.add(bodies, roofs);

  // ---- 远处现代楼房（平顶，灰白 / 米色体块，受雾淡化） ----
  const mods = [];
  for (let i = 0; i < 20; i++) {
    const ang = rnd() * Math.PI * 2, rad = 300 + rnd() * 110;
    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad - 4;
    if (Math.abs(x) < 16 && z > 0) continue;
    mods.push({ x, z, w: 15 + rnd() * 14, d: 10 + rnd() * 9, h: 5.5 + rnd() * 6.5, tone: rnd() });
  }
  const boxGeo = new THREE.BoxGeometry(1, 1, 1); boxGeo.translate(0, 0.5, 0);
  const modMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 });
  const modsIm = new THREE.InstancedMesh(boxGeo, modMat, mods.length);
  const modCols = ['#bdb8ad', '#b1aea8', '#c6beb0', '#a8acb2', '#bcae9f'];
  mods.forEach((b, i) => {
    m4.compose(v.set(b.x, 0, b.z), q.identity(), sc.set(b.w, b.h, b.d));
    modsIm.setMatrixAt(i, m4);
    modsIm.setColorAt(i, col.set(modCols[Math.floor(b.tone * modCols.length) % modCols.length]).multiplyScalar(0.86 + rnd() * 0.2));
  });
  modsIm.instanceMatrix.needsUpdate = true; if (modsIm.instanceColor) modsIm.instanceColor.needsUpdate = true;
  modsIm.castShadow = false; modsIm.receiveShadow = false;
  scene.add(modsIm);

  // ---- 南向进香道路延伸至城外街巷 ----
  const roadMat = new THREE.MeshStandardMaterial({ color: '#958e80', roughness: 1 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 150), roadMat);
  road.rotation.x = -Math.PI / 2; road.position.set(0, -0.035, 160); road.receiveShadow = false; scene.add(road);
  const roadMat2 = new THREE.MeshStandardMaterial({ color: '#8e8a80', roughness: 1 });
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(420, 6.2), roadMat2);
  cross.rotation.x = -Math.PI / 2; cross.position.set(0, -0.038, 128); cross.receiveShadow = false; scene.add(cross);
}
