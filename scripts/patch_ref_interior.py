# -*- coding: utf-8 -*-
from pathlib import Path
base = Path(__file__).resolve().parent.parent

# ============================ interior.js ============================
p = base / 'src' / 'interior.js'
s = p.read_text(encoding='utf-8')
i0 = s.index("  // 简化版小佛像（供解剖层使用）")
i1 = s.index("  for (let li = 1; li <= 4; li++) {", i0)
new_buddha = r'''  // 简化版小像（二至五层明层用）：白粉底彩塑 + 莲座 + 残存色绘，非贴金
  function makeSmallBuddha(height, matMain, opt = {}) {
    const grp = new THREE.Group();
    // 莲座：仰莲两重
    const base = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.3, height * 0.36, height * 0.09, 16), M.lotusClay);
    base.position.y = height * 0.045; base.castShadow = true; grp.add(base);
    for (let ring = 0; ring < 2; ring++) {
      const n = 12, rr = height * (0.32 - ring * 0.05), yy = height * (0.075 + ring * 0.07), ps = height * (0.085 - ring * 0.012);
      for (let i = 0; i < n; i++) {
        const a = (i + ring * 0.5) / n * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), ring ? M.lotus : M.lotusClay);
        petal.scale.set(ps, ps * 0.55, ps * 0.62);
        petal.position.set(Math.cos(a) * rr, yy, Math.sin(a) * rr);
        petal.rotation.set(0.55, -a, 0);
        grp.add(petal);
      }
    }
    // 躯干（结跏趺坐的宽肩收腰旋转体）
    const body = new THREE.Mesh(new THREE.LatheGeometry([
      [0.0, 0.16], [0.44, 0.19], [0.5, 0.28], [0.4, 0.4], [0.34, 0.5], [0.38, 0.58], [0.44, 0.64], [0.34, 0.7], [0.16, 0.73], [0.1, 0.75],
    ].map(([r, y]) => new THREE.Vector2(r * height, y * height)), 20), matMain);
    body.scale.z = 0.72; body.position.y = height * 0.14; body.castShadow = true; grp.add(body);
    // 袈裟 / 披帛色带（石绿腰束 + 朱红偏袒右肩斜披）
    const sash = new THREE.Mesh(new THREE.TorusGeometry(height * 0.35, height * 0.045, 6, 22), M.malachite);
    sash.rotation.x = Math.PI / 2; sash.position.y = height * 0.5; sash.scale.set(1, 0.78, 1); grp.add(sash);
    const robe = new THREE.Mesh(new THREE.TorusGeometry(height * 0.39, height * 0.055, 6, 22, Math.PI * 1.1), M.lotus);
    robe.rotation.set(Math.PI / 2, 0, 0.5); robe.position.set(0, height * 0.61, height * 0.02); grp.add(robe);
    // 头、发髻、宝冠
    const headMat = opt.goldFace ? M.clayGold : matMain;
    const head = new THREE.Mesh(new THREE.SphereGeometry(height * 0.115, 16, 12), headMat);
    head.position.y = height * 0.85; head.castShadow = true; grp.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(height * 0.085, 12, 8), M.hair);
    hair.position.y = height * 0.925; hair.scale.set(1, 0.82, 1); grp.add(hair);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.06, height * 0.085, height * 0.07, 10), opt.goldFace ? M.clayGold : M.lotusClay);
    crown.position.y = height * 0.985; grp.add(crown);
    return grp;
  }

'''
s = s[:i0] + new_buddha + s[i1:]

a = """    // 中心佛坛与造像
    setAtom(layer, 'interior', 'shrine');
    const st = new THREE.Group(); st.position.set(0, fy + 0.05, 0); g.add(st);
    const height = li === 4 ? 3.1 : li === 3 ? 2.5 : li === 2 ? 2.7 : 2.6;
    const statueH = height * 0.72;
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.42, height * 0.46, height * 0.22, li === 2 ? 8 : 16), M.goldDeep);
    pedestal.position.y = height * 0.11; pedestal.castShadow = true; st.add(pedestal);
    const sb = makeSmallBuddha(statueH, M.gold);
    sb.position.y = height * 0.22; st.add(sb);
    // 胁侍 / 四方佛的暗示性小像
    if (li >= 1) {
      const nAtt = li === 4 ? 8 : li === 3 ? 4 : li === 2 ? 4 : 5;
      for (let k = 0; k < nAtt; k++) {
        const ang = (k / nAtt) * Math.PI * 2 + (li === 4 ? 0.2 : 0);
        const rr = li === 4 ? 2.3 : 1.65;
        const small = makeSmallBuddha(statueH * 0.3, M.goldBright);
        small.position.set(Math.sin(ang) * rr, height * 0.06, Math.cos(ang) * rr);
        st.add(small);
      }
    }"""
b = """    // 中心佛坛与造像（白粉彩塑：主尊 + 胁侍 / 四方佛 / 八大菩萨，示意性）
    setAtom(layer, 'interior', 'shrine');
    const st = new THREE.Group(); st.position.set(0, fy + 0.05, 0); g.add(st);
    const height = li === 4 ? 3.1 : li === 3 ? 2.5 : li === 2 ? 2.7 : 2.6;
    const statueH = height * 0.7;
    const plH = li === 4 ? 0.6 : 0.42;
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.48, height * 0.52, plH, li === 2 ? 8 : 16), M.frameRed);
    plinth.position.y = plH / 2; plinth.castShadow = true; plinth.receiveShadow = true; st.add(plinth);
    const plinthCap = new THREE.Mesh(new THREE.CylinderGeometry(height * 0.5, height * 0.5, 0.07, li === 2 ? 8 : 16), M.clayPale);
    plinthCap.position.y = plH + 0.035; st.add(plinthCap);
    const sb = makeSmallBuddha(statueH, M.clayPale, { goldFace: li === 4 });
    sb.position.y = plH + 0.07; st.add(sb);
    // 胁侍 / 菩萨 / 四方佛（围绕坛座，面向坛心）
    const nAtt = li === 4 ? 8 : li === 3 ? 4 : li === 2 ? 4 : 5;
    for (let k = 0; k < nAtt; k++) {
      const ang = (k / nAtt) * Math.PI * 2 + (li === 4 ? 0.2 : 0) + (li === 1 ? Math.PI / nAtt : 0);
      const rr = li === 4 ? 2.25 : 1.72;
      const small = makeSmallBuddha(statueH * (li === 1 ? 0.46 : 0.42), M.clayPale, {});
      small.position.set(Math.sin(ang) * rr, 0.02, Math.cos(ang) * rr);
      small.rotation.y = ang + Math.PI;
      st.add(small);
    }"""
assert a in s, 'upper shrine block missing'
s = s.replace(a, b, 1)
a = "      const Lf = new THREE.PointLight(0xffe6c8, 15, Math.max(16, a * 2.6), 2.0);"
b = "      const Lf = new THREE.PointLight(0xffe6c8, 11, Math.max(16, a * 2.6), 2.0);"
assert a in s
s = s.replace(a, b, 1)
p.write_text(s, encoding='utf-8')
print('interior upper statues patched')

# ============================ main.js ============================
p = base / 'src' / 'main.js'
s = p.read_text(encoding='utf-8')
def rep(a, b, label):
    global s
    assert a in s, 'MISSING: ' + label
    s = s.replace(a, b, 1)
    print('ok', label)

rep("""    doorHalf: w / 2 - 0.07, innerR: a * 0.58 * SEC22, altarR: n === 5 ? 2.95 : 2.35,""",
    """    doorHalf: w / 2 - 0.14, innerR: a * 0.58 * SEC22, altarR: n === 5 ? 2.9 : 2.3,""", 'upperInfo doorHalf')
rep("""function upperAllowed(x, z, n) {
  return insideOct(x, z, upperInfo(n).a + 0.93);
}""",
"""function upperAllowed(x, z, n) {
  return insideOct(x, z, upperInfo(n).a + 0.95);
}""", 'upperAllowed')
rep("""    if (v > a + 0.9) return true; // 平座勾栏
    if (v > a - 0.26 && v < a + 0.24) {""",
"""    if (v > a + 0.92) return true; // 平座勾栏（寻杖内侧）
    if (v > a - 0.3 && v < a + 0.15) {""", 'upperCollidesAt bands')
rep("  for (let li = 1; li <= 4; li++) { const L = pagoda.interior.lights['upper' + li]; if (L) L.intensity = 15 + nf * 11; }",
    "  for (let li = 1; li <= 4; li++) { const L = pagoda.interior.lights['upper' + li]; if (L) L.intensity = 11 + nf * 9; }", 'upper light loop')
p.write_text(s, encoding='utf-8')
print('main patched')
