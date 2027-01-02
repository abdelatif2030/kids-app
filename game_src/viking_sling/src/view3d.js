// The fort in 3D, over the painted sky. The camera is orthographic in screen pixels with an oblique lean (things that
// are further back move up and to the right), so tops and sides show while every body stays exactly where the flat
// game had it: aiming and touches need no change. sim.js and phys.js are untouched.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';
import { ANCHOR, VIKINGS } from './sim.js';

const TAU = Math.PI * 2;
const LEAN_X = 0.22, LEAN_Y = 0.38;
const EDGE = { wood: 0x8a5420, stone: 0x6c727c, ice: 0x7ac8e8 };
const FACE = { wood: 0xd49a58, stone: 0xb4bac2, ice: 0xbff0ff };

function eyes(g, r, y, z, white = 0.24, pupil = 0.12) {
  const list = [];
  for (const s of [-1, 1]) {
    const e = group(g, s * r * 0.36, y, z);
    ball(e, r * white, 0xffffff, 0, 0, 0, { rough: 0.35 });
    ball(e, r * pupil, 0x1a1208, r * 0.04, 0, r * white * 0.8, { rough: 0.2 });
    ball(e, r * pupil * 0.35, 0xffffff, r * 0.08, r * 0.05, r * white * 0.8 + r * pupil * 0.85, { glow: 0.6 });
    list.push(e);
  }
  return list;
}

function goblin(r, tag) {
  const g = new THREE.Group();
  const boss = tag === 'boss';
  const skin = boss ? 0x4aa04a : 0x7ccc42, dark = 0x2a5a14;
  ball(g, r, skin, 0, 0, 0, { rough: 0.6 });
  for (const s of [-1, 1]) {
    const ear = cone(g, r * 0.34, r * 0.9, skin, s * r * 1.16, r * 0.14, 0, 8); ear.rotation.z = -s * 1.15; ear.scale.z = 0.45;
    const inner = cone(g, r * 0.18, r * 0.55, 0xf0a0a0, s * r * 1.12, r * 0.13, r * 0.14, 8); inner.rotation.z = -s * 1.15; inner.scale.z = 0.3;
    ball(g, r * 0.24, dark, s * r * 0.45, -r * 0.92, r * 0.25).scale.set(1.25, 0.6, 1);
  }
  const eye = eyes(g, r, r * 0.16, r * 0.82);
  ball(g, r * 0.15, 0x68b032, 0, -r * 0.08, r * 1.0).scale.set(1, 0.85, 0.9);
  const mouth = ball(g, r * 0.34, 0x3a1808, 0, -r * 0.42, r * 0.76); mouth.scale.set(1.15, 0.45, 0.5);
  for (const s of [-1, 1]) box(g, r * 0.12, r * 0.16, r * 0.08, 0xffffff, s * r * 0.16, -r * 0.36, r * 0.95);
  if (tag === 'h') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 1.06, 20, 10, 0, TAU, 0, Math.PI * 0.36), mat(0x8a8f98, { metal: 0.7, rough: 0.35 }));
    cap.castShadow = true; g.add(cap);
    box(g, r * 0.22, r * 0.4, r * 0.22, 0xb8bcc4, 0, r * 1.15, 0, { metal: 0.6, rough: 0.35 });
  }
  if (boss) {
    const gold = { metal: 0.55, rough: 0.3, glow: 0.15 };
    cyl(g, r * 0.62, r * 0.66, r * 0.34, 0xffd23a, 0, r * 0.98, 0, gold);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; cone(g, r * 0.16, r * 0.46, 0xffd23a, Math.cos(a) * r * 0.52, r * 1.34, Math.sin(a) * r * 0.52, 8, gold); }
    ball(g, r * 0.12, 0xe8404a, 0, r * 0.98, r * 0.66, { glow: 0.4 });
  }
  g.userData.eye = eye;
  g.userData.mouth = mouth;
  return g;
}

function viking(type, r) {
  const g = new THREE.Group();
  const giant = type === 'giant';
  ball(g, r, giant ? 0xe8a878 : 0xf6c898, 0, 0, 0, { rough: 0.65 });
  const beard = type === 'bomb' ? 0x3a3a44 : giant ? 0xe0701a : type === 'shield' ? 0xd8b040 : 0xd8501a;
  for (const [x, y, k] of [[-0.6, -0.34, 0.4], [-0.3, -0.62, 0.46], [0, -0.74, 0.5], [0.3, -0.62, 0.46], [0.6, -0.34, 0.4]]) ball(g, r * k, beard, x * r, y * r, r * 0.62);
  for (const s of [-1, 1]) {
    ball(g, r * 0.3, beard, s * r * 0.28, -r * 0.2, r * 0.98).scale.set(1.3, 0.55, 0.7);
    ball(g, r * 0.16, 0xff8a8a, s * r * 0.64, -r * 0.08, r * 0.76).scale.z = 0.4;
    box(g, r * 0.4, r * 0.1, r * 0.1, giant ? 0x3a7ad8 : 0x4a2a10, s * r * 0.36, r * 0.34, r * 0.98).rotation.z = s * 0.28;
  }
  eyes(g, r, r * 0.1, r * 0.84, 0.2, 0.11);
  ball(g, r * 0.18, 0xe8a070, 0, -r * 0.07, r * 1.02);
  const metal = type === 'bomb' ? 0x3a3a48 : giant ? 0x7a8ab0 : 0xa8b0c0;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 1.07, 22, 10, 0, TAU, 0, Math.PI * 0.35), mat(metal, { metal: 0.7, rough: 0.35 }));
  cap.castShadow = true; g.add(cap);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.95, r * 0.09, 8, 24), mat(0xd8b040, { metal: 0.6, rough: 0.35 }));
  rim.rotation.x = Math.PI / 2; rim.position.y = r * 0.49; g.add(rim);
  for (const s of [-1, 1]) {
    cone(g, r * 0.24, r * 0.6, 0xf4ecd0, s * r * 0.96, r * 0.72, 0, 10).rotation.z = -s * 1.05;
    cone(g, r * 0.16, r * 0.55, 0xfffaf0, s * r * 1.22, r * 1.1, 0, 10).rotation.z = -s * 0.25;
  }
  if (type === 'bomb') {
    cyl(g, r * 0.07, r * 0.07, r * 0.4, 0x4a2a10, r * 0.14, r * 1.2, 0).rotation.z = -0.5;
    g.userData.fuse = ball(g, r * 0.17, 0xffb02a, r * 0.3, r * 1.4, 0, { glow: 1.4 });
  }
  if (type === 'shield') {
    const d = cyl(g, r * 0.66, r * 0.66, r * 0.16, 0xb87a3a, r * 0.2, -r * 0.52, r * 1.12); d.rotation.x = Math.PI / 2;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.64, r * 0.08, 8, 24), mat(0x8a8f98, { metal: 0.7, rough: 0.35 }));
    ring.position.set(r * 0.2, -r * 0.52, r * 1.2); g.add(ring);
    ball(g, r * 0.22, 0xe8d870, r * 0.2, -r * 0.52, r * 1.2, { metal: 0.6, rough: 0.3 });
  }
  return g;
}

function crackTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.strokeStyle = 'rgba(30,18,8,.8)'; g.lineWidth = 4; g.lineJoin = 'round';
  for (const [x, dx] of [[28, 1], [68, -1], [102, 1]]) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 14 * dx, 44); g.lineTo(x - 10 * dx, 78); g.lineTo(x + 12 * dx, 128); g.stroke();
    g.beginPath(); g.moveTo(x + 14 * dx, 44); g.lineTo(x + 30 * dx, 62); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeFortView(art) {
  const canvas = document.createElement('canvas');
  canvas.className = 'vs-gl';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xeaf6ff, 0x8a6a48, 1.5));
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.2);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const cam = new THREE.OrthographicCamera(0, 1, 1, 0, -6000, 6000);
  const lean = new THREE.Matrix4().set(1, 0, -LEAN_X, 0, 0, 1, -LEAN_Y, 0, 0, 0, 1, 0, 0, 0, 0, 1);
  const world = new THREE.Group(); scene.add(world);

  const textures = new Map();
  const texture = (m) => {
    let t = textures.get(m);
    if (t === undefined) {
      const img = art()['tex_' + m];
      if (!img) return null;
      t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; textures.set(m, t);
    }
    return t;
  };
  const blockMats = new Map();
  const blockMat = (m) => {
    let list = blockMats.get(m);
    if (!list) {
      const t = texture(m), ice = m === 'ice';
      const make = (color, map) => new THREE.MeshStandardMaterial({ color, map, roughness: ice ? 0.15 : 0.85, transparent: ice, opacity: ice ? 0.82 : 1 });
      const side = make(EDGE[m], null), top = make(t ? 0xffffff : FACE[m], t), front = make(t ? 0xffffff : FACE[m], t);
      list = [side, side, top, side, front, side]; blockMats.set(m, list);
    }
    return list;
  };
  const crack = new THREE.MeshBasicMaterial({ map: crackTexture(), transparent: true, depthWrite: false });
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitPlane = new THREE.PlaneGeometry(1, 1);

  let stage = null; // everything that belongs to one fort: ground, scenery, sling
  let bodies = new Map();
  let key = '';
  let size = '';
  let waiting = null;

  const dropStage = () => {
    if (!stage) return;
    world.remove(stage.root);
    stage.own.forEach((g) => g.dispose());
    if (waiting) world.remove(waiting);
    for (const m of bodies.values()) { world.remove(m); m.userData.own?.dispose(); m.userData.edges?.geometry.dispose(); }
    bodies = new Map(); stage = null; waiting = null;
  };

  function band(parent) {
    const m = new THREE.Mesh(unitBox, mat(0x3a1a08, { rough: 0.7 })); m.castShadow = true; parent.add(m);
    return m;
  }
  function stretch(m, ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    m.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    m.scale.set(Math.hypot(dx, dy, dz) || 0.001, 0.15, 0.15);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(dx, dy, dz).normalize());
  }

  function buildStage(look) {
    const root = new THREE.Group(), own = [];
    const grass = look.ground, top = look.groundTop, snow = look.dress === 'snow';
    const slab = (y, h, color, z0, z1) => { const m = box(root, 100, h, z1 - z0, color, 20, y, (z0 + z1) / 2); own.push(m.geometry); m.castShadow = false; return m; };
    slab(-0.16, 0.32, top, -1.5, 1.0);
    slab(-0.78, 0.92, grass, -1.5, 0.95);
    slab(-6.2, 10, '#8a5e38', -1.5, 0.85);
    for (let i = 0; i < 70; i++) {
      const x = -8 + i * 0.86 + hash(i) * 0.5;
      ball(root, 0.14 + hash(i + 3) * 0.14, grass, x, -1.22 + hash(i + 9) * 0.1, 0.8).scale.set(1.5, 1, 0.5);
      if (i % 2) ball(root, 0.09 + hash(i + 5) * 0.1, i % 4 === 1 ? '#a8825a' : '#5c3e24', x + 0.3, -1.9 - hash(i + 7) * 2.2, 0.86).scale.set(1.4, 0.8, 0.5);
      if (!snow) {
        for (const d of [-0.1, 0.02, 0.13]) { const b = cone(root, 0.04, 0.24 + hash(i + d * 40) * 0.14, top, x + d, 0.1, 0.55 + (i % 3) * 0.12, 5); b.rotation.z = -d * 1.8; }
        if (i % 5 === 2) { ball(root, 0.11, i % 2 ? '#ffffff' : '#ff86b0', x + 0.35, 0.22, 0.72); ball(root, 0.05, '#ffd23a', x + 0.35, 0.22, 0.83); }
      }
    }
    // small things standing behind the fort
    for (let i = 0; i < 16; i++) {
      const x = -4 + i * 3.1 + hash(i + 20) * 1.6, k = 0.6 + hash(i + 31) * 0.5;
      const g = group(root, x, 0, -1.25); g.scale.setScalar(k);
      if (look.dress === 'dunes' || look.dress === 'temple' || look.dress === 'columns') {
        ball(g, 0.34, '#c8a870', 0, 0.16, 0).scale.y = 0.75; ball(g, 0.2, '#b8945c', 0.34, 0.1, 0.1);
      } else if (i % 2) {
        for (const [dx, dy, r] of [[-0.28, 0.22, 0.28], [0.06, 0.34, 0.36], [0.4, 0.2, 0.26]]) ball(g, r, snow ? '#eef6fc' : grass, dx, dy, 0);
      } else {
        cyl(g, 0.09, 0.12, 0.4, '#7a4a24', 0, 0.2, 0, undefined, 8);
        for (let t = 0; t < 3; t++) cone(g, 0.5 - t * 0.12, 0.6, snow ? '#d8ecf4' : '#2f7a46', 0, 0.62 + t * 0.34, 0, 9);
      }
    }
    // the Viking village behind the field: longhouses, shield banners, barrels, camp fires and rune stones
    const cloth = ['#c23a32', '#2a6ab0', '#d99a2b', '#3a8a5a'];
    const roofCol = snow ? '#eef6fc' : ['#a8452e', '#6a8a3a', '#8a5a30'];
    for (let i = 0; i < 20; i++) {
      const x = -5.5 + i * 2.15 + hash(i + 40) * 0.7, kind = [0, 1, 2, 1, 3, 0, 4, 1][i % 8];
      const g = group(root, x, 0, -1.4);
      if (kind === 0) { // longhouse
        g.scale.setScalar(0.8 + hash(i + 2) * 0.3);
        box(g, 1.7, 0.85, 0.3, '#9a6a3c', 0, 0.43, 0);
        for (const dx of [-0.84, -0.42, 0.42, 0.84]) box(g, 0.08, 0.86, 0.06, '#5a3418', dx, 0.43, 0.17);
        const rc = Array.isArray(roofCol) ? roofCol[i % 3] : roofCol;
        for (const s of [-1, 1]) { const r = box(g, 1.15, 0.22, 0.42, rc, s * 0.46, 1.16, 0); r.rotation.z = -s * 0.52; }
        box(g, 0.34, 0.52, 0.06, '#3a1e0c', 0, 0.26, 0.17);
        for (const dx of [-0.62, 0.62]) box(g, 0.22, 0.22, 0.05, '#ffd76a', dx, 0.52, 0.17);
        for (const s of [-1, 1]) { const b = box(g, 0.07, 0.5, 0.07, '#5a3418', s * 0.12, 1.62, 0.1); b.rotation.z = -s * 0.6; }
      } else if (kind === 1) { // banner with a round shield
        cyl(g, 0.05, 0.06, 2.1, '#6a4020', 0, 1.05, 0, undefined, 8);
        const c = cloth[(i >> 1) % 4];
        box(g, 0.62, 0.86, 0.04, c, 0.36, 1.55, 0); box(g, 0.62, 0.1, 0.05, '#f2d27a', 0.36, 1.62, 0.01);
        ball(g, 0.1, '#ffd23a', 0, 2.16, 0);
        const sh = cyl(g, 0.3, 0.3, 0.08, cloth[(i + 1) % 4], 0, 0.55, 0.14, undefined, 18); sh.rotation.x = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 6, 22), mat('#c8c8d0')); rim.position.set(0, 0.55, 0.19); g.add(rim); own.push(rim.geometry);
        ball(g, 0.09, '#e8e8f0', 0, 0.55, 0.2);
      } else if (kind === 2) { // barrels
        for (const [dx, dy] of [[-0.22, 0.24], [0.24, 0.24], [0.02, 0.68]]) {
          cyl(g, 0.2, 0.2, 0.46, '#a8763e', dx, dy, 0, undefined, 12);
          for (const y of [-0.14, 0.14]) cyl(g, 0.215, 0.215, 0.05, '#4a4a52', dx, dy + y, 0, undefined, 12);
        }
      } else if (kind === 3) { // camp fire
        for (const s of [-1, 1]) { const l = cyl(g, 0.07, 0.07, 0.62, '#6a4020', 0, 0.1, 0.1, undefined, 8); l.rotation.z = s * 1.15; }
        cone(g, 0.22, 0.6, '#ff7a1a', 0, 0.42, 0.1, 8); cone(g, 0.12, 0.38, '#ffe04a', 0, 0.34, 0.24, 8);
        for (let t = 0; t < 5; t++) ball(g, 0.08, '#8a8a92', -0.4 + t * 0.2, 0.06, 0.28);
      } else { // rune stone
        const st = cyl(g, 0.2, 0.34, 1.05, snow ? '#b8c8d8' : '#8a8e96', 0, 0.52, 0, undefined, 6); st.scale.z = 0.5;
        ball(g, 0.2, snow ? '#b8c8d8' : '#8a8e96', 0, 1.04, 0).scale.z = 0.5;
        for (const [dy, r] of [[0.75, 0.5], [0.55, -0.6], [0.38, 0.2]]) { const m = box(g, 0.2, 0.035, 0.03, '#6ae0f0', 0, dy, 0.18); m.rotation.z = r; }
      }
      g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    }
    // the sling: one fork arm behind the flying viking, one in front
    const ax = ANCHOR.x, ay = ANCHOR.y;
    const limb = (x0, y0, x1, y1, z, r, color) => {
      const dx = x1 - x0, dy = y1 - y0;
      const m = cyl(root, r * 0.85, r, Math.hypot(dx, dy), color, (x0 + x1) / 2, (y0 + y1) / 2, z, undefined, 10); own.push(m.geometry);
      m.rotation.z = -Math.atan2(dx, dy);
      return m;
    };
    for (const [s, z, color] of [[1, -0.75, '#6a4020'], [-1, 0.75, '#8a5a30']]) {
      limb(ax, 0, ax + s * 0.2, ay - 0.9, z, 0.3, color);
      limb(ax + s * 0.2, ay - 0.9, ax + s * 0.62, ay + 0.2, z, 0.25, color);
      ball(root, 0.26, color, ax + s * 0.62, ay + 0.2, z);
      for (const k of [0, 0.16]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.06, 6, 14), mat('#3a1a08')); ring.rotation.x = Math.PI / 2; ring.position.set(ax + s * 0.56, ay - 0.12 - k, z); root.add(ring); own.push(ring.geometry); }
    }
    const back = band(root), front = band(root);
    const pouch = ball(root, 0.2, '#4a2410', ax, ay, -0.1); pouch.scale.set(0.8, 1.2, 1.2);
    world.add(root);
    return { root, own, back, front, pouch };
  }

  const body = (id, make) => {
    let m = bodies.get(id);
    if (!m) { m = make(); bodies.set(id, m); world.add(m); }
    m.userData.live = true;
    return m;
  };

  function block(o) {
    // each block shows a crop of the picture that fits its size, so planks and stones keep one scale
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const uv = geo.attributes.uv, ku = Math.min(1, o.hw * 2 / 4), kv = Math.min(1, o.hh * 2 / 4), du = hash(o.id || 1) * (1 - ku), dv = hash((o.id || 1) + 7) * (1 - kv);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, du + uv.getX(i) * ku, dv + uv.getY(i) * kv);
    const m = new THREE.Mesh(geo, blockMat(o.mat));
    m.userData.own = geo;
    m.castShadow = true; m.receiveShadow = true;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(unitBox), new THREE.LineBasicMaterial({ color: o.mat === 'wood' ? 0x5a2e0e : o.mat === 'stone' ? 0x3e444e : 0x3a86b0 }));
    m.add(edges);
    const c = new THREE.Mesh(unitPlane, crack); c.position.z = 0.505; c.visible = false; m.add(c);
    m.userData.crack = c; m.userData.edges = edges;
    return m;
  }

  return {
    canvas,
    resize(w, h, dpr) {
      const k = `${w}x${h}x${dpr}`;
      if (k === size) return;
      size = k;
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      cam.left = 0; cam.right = w; cam.top = h; cam.bottom = 0;
      cam.updateProjectionMatrix();
      cam.projectionMatrix.multiply(lean);
    },
    /** S: {w,h,s,camX,gy,shake,level,look,battle,pull,clock} */
    draw(S) {
      const { s, w, h } = S;
      if (key !== `${S.level}` || stage?.battle !== S.battle) {
        dropStage(); key = `${S.level}`;
        stage = buildStage(S.look); stage.battle = S.battle;
      }
      world.scale.setScalar(s);
      world.position.set(-S.camX * s + S.shake, h - S.gy - S.shake * 0.6, 0);
      // the sun and its shadow box sit over the part of the field on screen
      const span = Math.max(w, h) * 0.75;
      const c = sun.shadow.camera;
      sun.target.position.set(w / 2, h - S.gy, 0);
      sun.position.set(w / 2 - span * 0.5, h - S.gy + span * 0.9, span * 0.7);
      if (c.right !== span) { c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = span * 3; c.updateProjectionMatrix(); }

      const b = S.battle;
      for (const m of bodies.values()) m.userData.live = false;
      for (const o of b ? b.world.bodies : []) {
        if (o.kind === 'block' || (o.kind === 'ground' && o.mat === 'stone')) {
          const m = body(o.id ?? o, () => block(o));
          m.position.set(o.x, o.y, 0); m.scale.set(o.hw * 2, o.hh * 2, o.kind === 'block' ? 1.05 : 1.4); m.rotation.z = o.a || 0;
          m.userData.crack.visible = o.kind === 'block' && 1 - Math.max(0, o.hp) / o.maxHp > 0.25;
        } else if (o.kind === 'goblin') {
          const m = body(o.id ?? o, () => goblin(o.r, o.tag || 'g'));
          m.position.set(o.x, o.y, 0); m.rotation.z = (o.a || 0) * 0.6;
          m.rotation.y = -0.35 + Math.sin(S.clock * 1.3 + (o.id || 0)) * 0.12;
          const hurt = b.world.time - o.lastHit < 0.5;
          const blink = !hurt && Math.sin(S.clock * 2 + (o.id || 0)) > 0.97;
          for (const e of m.userData.eye) e.scale.y = blink ? 0.15 : hurt ? 1.25 : 1;
          m.userData.mouth.scale.set(hurt ? 0.6 : 1.15, hurt ? 0.9 : 0.45, 0.5);
        } else if (o.kind === 'viking') {
          const type = b.flight ? b.flight.type : 'axe';
          const m = body(o.id ?? o, () => viking(type, o.r));
          m.position.set(o.x, o.y, 0); m.rotation.z = (o.a || 0) * 0.35; m.rotation.y = 0.25;
        }
      }
      for (const [id, m] of bodies) if (!m.userData.live) { world.remove(m); bodies.delete(id); m.userData.edges?.geometry.dispose(); m.userData.own?.dispose(); }

      // the sling follows the pull, and the next viking waits in it
      const ax = ANCHOR.x, ay = ANCHOR.y;
      const at = S.pull || { x: ax, y: ay };
      stretch(stage.back, ax + 0.62, ay + 0.15, -0.75, at.x, at.y, -0.25);
      stretch(stage.front, ax - 0.62, ay + 0.15, 0.75, at.x, at.y, 0.3);
      stage.pouch.position.set(at.x - 0.12, at.y, 0);
      const next = b ? (b.state === 'aim' ? b.currentType : null) : 'axe';
      if (waiting && waiting.userData.type !== next) { world.remove(waiting); waiting = null; }
      if (next && !waiting) { waiting = viking(next, VIKINGS[next].r); waiting.userData.type = next; world.add(waiting); }
      if (waiting) {
        const p = b ? at : { x: ax + 8, y: 0.62 };
        waiting.position.set(p.x, p.y + Math.sin(S.clock * 3) * (S.pull ? 0 : 0.03), 0.05);
        waiting.rotation.y = 0.35;
      }
      if (waiting?.userData.fuse) waiting.userData.fuse.scale.setScalar(0.8 + Math.random() * 0.4);
      renderer.render(scene, cam);
    },
    dispose() { dropStage(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
