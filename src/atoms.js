import * as THREE from 'three';

// ---------------------------------------------------------------------------
// 爆炸分解「原子」组件系统
// 每个原子 = 建筑上一个可独立移动的组装单元，键为 `层|部件|基础件|细分`。
// 绝大多数原子是坐标已为世界坐标的 THREE.Group；香炉、门扇、佛像等自带局部
// 变换的复合组则注册为 object 原子，爆炸时直接平移其世界位置。
// ---------------------------------------------------------------------------
export function createAtomKit(root) {
  const atoms = new Map();
  const fx = new THREE.Group(); fx.name = 'fx'; root.add(fx);
  const cutObjs = [];
  const cutInsts = [];
  const HIDDEN = [0, 1, 2]; // 剖视隐藏：南、东南、东三个扇区
  const zeroM = new THREE.Matrix4().makeScale(0, 0, 0);
  const tmpM = new THREE.Matrix4();

  const kit = {
    atoms, fx, cur: null, cutaway: false, HIDDEN,
    isHiddenSec(sec) { return kit.cutaway && HIDDEN.includes(sec); },
  };

  const keyOf = (layer, part, unit, sub) => `${layer}|${part}|${unit}|${sub || 'a'}`;

  kit.ensure = (layer, part, unit, sub) => {
    const key = keyOf(layer, part, unit, sub);
    let a = atoms.get(key);
    if (!a) {
      a = { key, layer, part, unit, sub: sub || 'a', kind: 'group', group: new THREE.Group() };
      a.group.name = 'atom:' + key;
      root.add(a.group);
      atoms.set(key, a);
    }
    return a;
  };

  kit.set = (layer, part, unit, sub) => {
    const a = kit.ensure(layer, part, unit, sub);
    kit.cur = a;
    return a.group;
  };

  // 注册一个已经带世界变换的对象为原子（不改变 kit.cur）
  kit.atomObject = (obj, layer, part, unit, sub) => {
    const key = keyOf(layer, part, unit, sub);
    const a = { key, layer, part, unit, sub: sub || 'a', kind: 'object', obj, group: null };
    atoms.set(key, a);
    obj.userData.__atomKey = key;
    if (!obj.parent) root.add(obj);
    return obj;
  };

  // 虚拟容器：所有 add 都路由到当前原子；灯光进 fx 组（不随爆炸移动）
  kit.sink = (sec) => {
    const s = {
      isSink: true,
      add(obj) {
        if (!obj) return s;
        if (obj.isLight) { fx.add(obj); return s; }
        if (sec !== undefined && sec !== null && !obj.isLight) obj.userData.sec = sec;
        if (obj.userData && obj.userData.__atomKey) {
          if (!obj.parent) root.add(obj);
          return s;
        }
        const a = kit.cur;
        if (!a) { root.add(obj); return s; }
        (a.kind === 'object' ? a.obj : a.group).add(obj);
        return s;
      },
    };
    return s;
  };

  // 注册受剖视控制的实例化网格（记录基准矩阵与所在扇区）
  kit.registerInst = (im, mats, secs) => {
    const n = mats.length;
    if (!im.userData.inst) {
      const base = new Float32Array(n * 16);
      mats.forEach((m, i) => base.set(m.elements, i * 16));
      im.userData.inst = { base, sec: Uint8Array.from(secs), n };
      cutInsts.push(im);
    }
  };

  kit.collect = () => {
    cutObjs.length = 0;
    for (const a of atoms.values()) {
      if (a.kind === 'object') {
        if (a.obj.userData.sec !== undefined) cutObjs.push(a.obj);
        continue;
      }
      for (const ch of a.group.children) {
        if (ch.isInstancedMesh) continue;
        if (ch.userData && ch.userData.sec !== undefined) cutObjs.push(ch);
      }
    }
  };

  kit.applyCut = (on) => {
    kit.cutaway = !!on;
    for (const o of cutObjs) {
      o.visible = !(kit.cutaway && HIDDEN.includes(o.userData.sec));
    }
    for (const im of cutInsts) {
      const mt = im.userData.inst;
      for (let i = 0; i < mt.n; i++) {
        if (kit.cutaway && HIDDEN.includes(mt.sec[i])) im.setMatrixAt(i, zeroM);
        else { tmpM.fromArray(mt.base, i * 16); im.setMatrixAt(i, tmpM); }
      }
      im.instanceMatrix.needsUpdate = true;
    }
  };

  kit.finalize = () => {
    for (const a of atoms.values()) {
      a.base = a.kind === 'object' ? a.obj.position.clone() : new THREE.Vector3();
    }
    kit.collect();
  };

  return kit;
}
