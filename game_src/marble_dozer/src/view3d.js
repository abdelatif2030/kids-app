// «جرّافة الكرات» drawn as a real quarry in 3D: gravel ground, rock banks, a yellow bulldozer with rolling tracks and a
// driver, glossy marbles, pits with coloured rims, tipper trucks that fill up, barriers, tyre bumpers and conveyor belts.
// It only draws: the rules and the physics stay in sim.js. World: x = sim.x - 30, z = sim.y - 45 (y is up).
import * as THREE from 'three';
import { AW, AH, MR } from './sim.js';

const RING = [0x2a8ae8, 0xe8323a, 0xf0b010, 0x2fa85a, 0x8a4ad8];
const BALL = [0x2f9bff, 0xff3a4e, 0xffc814, 0x28c254, 0x9a52f0];
const X = (x) => x - AW / 2;
const Z = (y) => y - AH / 2;

/** Ten Egyptian quarries: name, sand, packed floor, rock, sky. */
export const PLACES = [
  { ar: 'محجر أسوان', en: 'Aswan Quarry', ground: '#d9a066', floor: '#e8bf8a', rock: 0xb87060, sky: 0x9fd4f8 },
  { ar: 'رمال سيوة', en: 'Siwa Sands', ground: '#e8c078', floor: '#f2d69c', rock: 0xc89a5a, sky: 0xaee0ff },
  { ar: 'محجر المقطم', en: 'Mokattam Quarry', ground: '#cdbb95', floor: '#e2d3b0', rock: 0xbfae86, sky: 0xbfdcf0 },
  { ar: 'رمال العلمين', en: 'Alamein Coast', ground: '#efdcae', floor: '#f8ebc6', rock: 0xd8c49a, sky: 0x8fd0ff },
  { ar: 'جبل سيناء', en: 'Sinai Mountain', ground: '#b9785a', floor: '#d49c78', rock: 0x9a5a48, sky: 0x9cc8f0 },
  { ar: 'الصحرا البيضا', en: 'White Desert', ground: '#e8e2d4', floor: '#f6f2e8', rock: 0xf4efe2, sky: 0x86c4ff },
  { ar: 'وادي الجمال', en: 'Wadi El Gemal', ground: '#c99a64', floor: '#e0b884', rock: 0x8a6a4a, sky: 0xa8e0e8 },
  { ar: 'مناجم مرسى علم', en: 'Marsa Alam Mines', ground: '#a88a70', floor: '#c4a68a', rock: 0x6a5a52, sky: 0xffcf9a },
  { ar: 'الواحات بالليل', en: 'Oasis Night', ground: '#6a6488', floor: '#8a84a8', rock: 0x4a4468, sky: 0x1c2456 },
  { ar: 'محجر الأهرامات', en: 'Pyramid Quarry', ground: '#e0b060', floor: '#f0cc88', rock: 0xd0a050, sky: 0xffc890 },
];

const mats = new Map();
function mat(color, shininess = 12, extra) {
  const k = `${color}|${shininess}`;
  if (extra) return new THREE.MeshPhongMaterial({ color, shininess, ...extra });
  if (!mats.has(k)) mats.set(k, new THREE.MeshPhongMaterial({ color, shininess, specular: shininess > 30 ? 0x999999 : 0x222222 }));
  return mats.get(k);
}
function mesh(geo, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  o.receiveShadow = true;
  if (parent) parent.add(o);
  return o;
}
const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cyl = (rt, rb, h, m, x, y, z, p, seg = 16) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);

function tex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const rnd = (k) => ((Math.sin(k * 127.1) * 43758.5453) % 1 + 1) % 1;

/** Sand with thousands of little pebbles. */
function gravel(base, repeat, stones = 2600) {
  return tex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? 'rgba(255,240,210,.07)' : 'rgba(90,50,20,.07)'; g.beginPath(); g.arc(rnd(i) * w, rnd(i + 9) * h, 14 + rnd(i + 3) * 40, 0, 7); g.fill(); }
    for (let i = 0; i < stones; i++) {
      const x = rnd(i + 1) * w, y = rnd(i + 7) * h, r = 0.8 + rnd(i + 13) ** 4 * 5;
      g.fillStyle = 'rgba(60,35,15,.3)'; g.beginPath(); g.arc(x + r * 0.4, y + r * 0.5, r, 0, 7); g.fill();
      g.fillStyle = i % 3 ? 'rgba(255,238,205,.5)' : 'rgba(120,90,60,.45)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
  }, repeat);
}

function rockPile(parent, color, x, z, n, spread, size, seed) {
  for (let i = 0; i < n; i++) {
    const s = size * (0.5 + rnd(seed + i) * 0.9);
    const r = mesh(new THREE.DodecahedronGeometry(s, 0), mat(color), x + (rnd(seed + i + 40) - 0.5) * spread, s * 0.55 + (i % 4 === 3 ? size * 0.8 : 0), z + (rnd(seed + i + 80) - 0.5) * spread, parent);
    r.rotation.set(rnd(i) * 3, rnd(i + 1) * 3, rnd(i + 2) * 3);
  }
}

// ---- the machines ------------------------------------------------------------------------------------------------------

/** The bulldozer. Local +x is forward; the blade is exactly where the physics pushes. */
function bulldozer() {
  const g = new THREE.Group();
  const yellow = mat(0xffc214, 70), dark = mat(0x23232c, 20), steel = mat(0x8d97a8, 90), black = mat(0x141418, 10);
  const links = [];
  for (const s of [-1, 1]) {
    box(5.2, 1.3, 1.1, dark, -0.3, 0.85, s * 1.9, g);
    for (const x of [-2.6, -0.3, 2.0]) { const w = cyl(0.62, 0.62, 1.25, steel, x, 0.72, s * 1.9, g); w.rotation.x = Math.PI / 2; }
    for (let i = 0; i < 22; i++) links.push({ m: box(0.34, 0.22, 1.35, black, 0, 0, s * 1.9, g), i });
    box(4.6, 0.22, 1.35, yellow, -0.4, 1.95, s * 1.95, g); // mudguard
  }
  box(3.9, 1.2, 2.5, yellow, -0.6, 1.9, 0, g);
  box(2.0, 1.3, 2.0, yellow, 1.5, 2.2, 0, g); // engine hood
  for (let i = 0; i < 5; i++) box(0.08, 0.95, 0.16, dark, 2.55, 2.2, -0.6 + i * 0.3, g); // grille
  for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.2, 10, 8), mat(0xfff6c0, 90, { emissive: 0x887730 }), 2.55, 2.75, s * 0.78, g);
  cyl(0.2, 0.2, 1.9, dark, 1.2, 3.6, 0.65, g, 10);
  cyl(0.28, 0.2, 0.35, black, 1.2, 4.65, 0.65, g, 10);
  // the cab: posts, glass, roof, and the driver with a hard hat
  const glass = mat(0x9fe0ff, 120, { transparent: true, opacity: 0.32, depthWrite: false });
  box(2.0, 0.3, 2.4, yellow, -1.3, 2.65, 0, g);
  for (const x of [-2.2, -0.4]) for (const s of [-1, 1]) box(0.16, 2.0, 0.16, dark, x, 3.75, s * 1.1, g);
  box(1.7, 1.5, 0.04, glass, -1.3, 3.8, 1.12, g); box(1.7, 1.5, 0.04, glass, -1.3, 3.8, -1.12, g); box(0.04, 1.5, 2.1, glass, -0.38, 3.8, 0, g);
  box(2.3, 0.3, 2.7, yellow, -1.3, 4.85, 0, g);
  box(0.7, 0.9, 0.9, mat(0x2a6ad8, 20), -1.5, 3.25, 0, g);
  mesh(new THREE.SphereGeometry(0.46, 16, 12), mat(0xf0bc90, 20), -1.45, 4.05, 0, g);
  mesh(new THREE.SphereGeometry(0.52, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xff7a1a, 80), -1.45, 4.2, 0, g);
  cyl(0.62, 0.62, 0.08, mat(0xff7a1a, 80), -1.4, 4.22, 0, g);
  for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.075, 8, 6), black, -1.03, 4.08, s * 0.17, g); }
  const beacon = mesh(new THREE.SphereGeometry(0.28, 12, 8), mat(0xff8a1a, 90, { emissive: 0xff6a00 }), -1.3, 5.15, 0, g);
  // the blade: a curved steel plate with side wings, a cutting edge and hydraulic arms
  const curve = new THREE.CylinderGeometry(1.5, 1.5, 7.2, 20, 1, true, Math.PI / 2 - 0.75, 1.5);
  const plate = mesh(curve, mat(0xffa012, 80, { side: THREE.DoubleSide }), 1.95, 1.45, 0, g);
  plate.rotation.x = Math.PI / 2;
  box(0.35, 0.35, 7.3, steel, 3.2, 0.25, 0, g);
  for (const s of [-1, 1]) {
    box(3.0, 1.7, 0.5, mat(0xffa012, 80), 4.3, 1.1, s * 3.7, g);
    box(3.0, 0.3, 0.6, steel, 4.3, 0.25, s * 3.7, g);
    const arm = cyl(0.22, 0.22, 3.6, steel, 1.3, 1.25, s * 2.75, g, 8); arm.rotation.z = Math.PI / 2;
    const ram = cyl(0.14, 0.14, 2.2, mat(0xe8eef8, 120), 2.3, 2.05, s * 0.9, g, 8); ram.rotation.z = Math.PI / 2 - 0.45;
  }
  let roll = 0;
  g.userData.anim = (t, speed, dt) => {
    roll += speed * dt;
    // the track links travel round: along the top, down the front, back along the ground, up the rear
    const L = 4.6, R = 0.72, P = 2 * L + 2 * Math.PI * R;
    for (const { m, i } of links) {
      let d = (((i / 22) * P + roll) % P + P) % P;
      let x, y, rz = 0;
      if (d < L) { x = -L / 2 + d; y = 1.5; }
      else if (d < L + Math.PI * R) { const a = (d - L) / R; x = L / 2 + Math.sin(a) * R; y = 0.78 + Math.cos(a) * R; rz = -a; }
      else if (d < 2 * L + Math.PI * R) { x = L / 2 - (d - L - Math.PI * R); y = 0.1; }
      else { const a = (d - 2 * L - Math.PI * R) / R; x = -L / 2 - Math.sin(a) * R; y = 0.78 - Math.cos(a) * R; rz = Math.PI - a; }
      m.position.x = x - 0.3; m.position.y = y; m.rotation.z = rz;
    }
    beacon.scale.setScalar(1 + Math.max(0, Math.sin(t * 9)) * 0.35);
    g.position.y = speed > 3 ? Math.sin(t * 38) * 0.05 : 0;
  };
  return g;
}

/** A tipper truck waiting behind a hole; its bed fills with marbles of the hole's colour. */
function tipper(color) {
  const g = new THREE.Group();
  const paint = mat(RING[color], 70), dark = mat(0x22222a, 15), steel = mat(0x9aa4b4, 80);
  box(9.6, 0.5, 4.4, dark, 0, 1.6, 0, g);
  const bed = mat(RING[color], 50);
  box(6.4, 0.4, 5.0, bed, -1.4, 2.05, 0, g);
  for (const s of [-1, 1]) box(6.4, 1.8, 0.35, bed, -1.4, 3.0, s * 2.4, g);
  box(0.35, 1.8, 5.0, bed, -4.55, 3.0, 0, g);
  box(0.35, 2.4, 5.0, bed, 1.75, 3.3, 0, g);
  box(2.6, 2.8, 4.6, paint, 3.5, 3.3, 0, g);
  box(0.1, 1.2, 3.8, mat(0xbfe8ff, 120), 4.82, 3.9, 0, g);
  box(2.8, 0.3, 4.8, steel, 3.5, 4.85, 0, g);
  for (const x of [-3.2, -0.8, 3.4]) for (const s of [-1, 1]) {
    const w = cyl(1.2, 1.2, 0.9, dark, x, 1.2, s * 2.3, g, 18); w.rotation.x = Math.PI / 2;
    const hub = cyl(0.5, 0.5, 1.0, steel, x, 1.2, s * 2.3, g, 10); hub.rotation.x = Math.PI / 2;
  }
  const load = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 12, 8), mat(BALL[color], 110), 60);
  load.count = 0; load.castShadow = true; g.add(load);
  const d = new THREE.Object3D();
  for (let i = 0; i < 60; i++) {
    const layer = Math.floor(i / 24), k = i % 24;
    d.position.set(-4.0 + (k % 6) * 1.03 + layer * 0.3 + rnd(i) * 0.2, 2.75 + layer * 0.75, -1.55 + Math.floor(k / 6) * 1.03 + rnd(i + 5) * 0.2);
    d.updateMatrix(); load.setMatrixAt(i, d.matrix);
  }
  g.userData.load = load;
  return g;
}

function tyres(r, color) {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) { const t = mesh(new THREE.TorusGeometry(r - r * 0.3, r * 0.3, 10, 22), mat(i === 1 ? color : 0x24242c, 25), 0, r * 0.3 + i * r * 0.5, 0, g); t.rotation.x = Math.PI / 2; }
  mesh(new THREE.SphereGeometry(r * 0.45, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xffd23a, 90), 0, r * 1.45, 0, g);
  return g;
}

function barrier(len, kind) {
  const g = new THREE.Group();
  const stripes = tex(128, 32, (c, w, h) => {
    const [a, b] = kind === 'funnel' ? ['#2a8ae8', '#ffffff'] : kind === 'move' ? ['#ff8a1a', '#23232c'] : ['#e8e2d8', '#e8503a'];
    c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b;
    for (let x = -h; x < w; x += 32) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + h, 0); c.lineTo(x + h + 14, 0); c.lineTo(x + 14, h); c.fill(); }
  }, [Math.max(1, Math.round(len / 7)), 1]);
  const side = new THREE.MeshPhongMaterial({ map: stripes, shininess: 30 });
  box(len, 1.8, 0.9, side, 0, 0.9, 0, g);
  box(len, 0.4, 1.5, mat(0x8a8a92), 0, 0.2, 0, g);
  for (const s of [-1, 1]) cyl(0.75, 0.85, 2.2, mat(kind === 'funnel' ? 0x1a5ab8 : 0x6a6a74, 40), s * len / 2, 1.1, 0, g, 12);
  return g;
}

function palm(parent, x, z, s) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  for (let i = 0; i < 6; i++) cyl(0.45 - i * 0.03, 0.55 - i * 0.03, 1.6, mat(i % 2 ? 0x9a6a3a : 0x8a5a30), Math.sin(i * 0.35) * 0.5, 0.8 + i * 1.5, 0, g, 8);
  for (let k = 0; k < 7; k++) {
    const leaf = new THREE.Group(); leaf.position.set(0.5, 9.3, 0); leaf.rotation.y = (k / 7) * Math.PI * 2; g.add(leaf);
    const b = mesh(new THREE.SphereGeometry(1, 10, 6), mat(0x2f9a48, 30), 2.4, -0.4, 0, leaf); b.scale.set(2.7, 0.16, 0.75); b.rotation.z = -0.28;
  }
  parent.add(g);
}

// ---- the view -----------------------------------------------------------------------------------------------------------

export class View {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.cam = new THREE.PerspectiveCamera(34, 1, 1, 900);
    this.scene = new THREE.Scene();
    this.scene.add(new THREE.HemisphereLight(0xfff4e0, 0x8a6a50, 1.5));
    const sun = (this.sun = new THREE.DirectionalLight(0xfff0d0, 1.7));
    sun.position.set(-40, 90, 30);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -65, right: 65, top: 75, bottom: -75, near: 10, far: 220 });
    this.scene.add(sun);
    this.world = new THREE.Group(); this.scene.add(this.world);
    this.dozer = bulldozer(); this.dozer.scale.y = 1.25; this.scene.add(this.dozer);
    this.balls = new THREE.InstancedMesh(new THREE.SphereGeometry(MR, 16, 12), new THREE.MeshPhongMaterial({ shininess: 130, specular: 0xffffff }), 340);
    this.balls.castShadow = true; this.balls.receiveShadow = true; this.balls.frustumCulled = false;
    this.balls.setColorAt(0, new THREE.Color(BALL[0]));
    this.scene.add(this.balls);
    this.dummy = new THREE.Object3D();
    this.tint = new THREE.Color();
    this.dust = [];
    const puff = tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    for (let i = 0; i < 90; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; this.scene.add(s); this.dust.push({ s, k: 1, vx: 0, vy: 0, vz: 0, size: 1, a: 1 }); }
    this.dustI = 0;
    const tread = tex(64, 32, (g) => { g.fillStyle = 'rgba(70,40,20,.55)'; for (let x = 4; x < 64; x += 14) g.fillRect(x, 2, 7, 28); });
    const tg = new THREE.PlaneGeometry(1.9, 1.3); tg.rotateX(-Math.PI / 2);
    this.marks = Array.from({ length: 150 }, () => { const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ map: tread, transparent: true, depthWrite: false, opacity: 0 })); this.scene.add(m); return m; });
    this.markI = 0; this.markAt = null;
    this.sinking = [];
    this.w = 1; this.h = 1; this.rot = false;
  }

  /** Fit the arena (and the trucks behind it) under the top bar, upright or sideways. */
  resize(w, h, dpr, rot, topPx) {
    this.w = w; this.h = h; this.rot = rot;
    this.r.setPixelRatio(dpr);
    this.r.setSize(w, h, false);
    const cam = this.cam;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    const tilt = (rot ? 56 : 62) * (Math.PI / 180);
    const dir = rot ? new THREE.Vector3(Math.cos(tilt), Math.sin(tilt), 0) : new THREE.Vector3(0, Math.sin(tilt), Math.cos(tilt));
    const corners = [];
    for (const x of [-AW / 2 - 2, AW / 2 + 2]) for (const z of [-AH / 2 - (rot ? 8 : 9), AH / 2 + 1]) corners.push(new THREE.Vector3(x, 1, z));
    const yTop = 1 - (2 * topPx) / h, yBot = -0.95, xMax = rot ? 0.86 : 0.98;
    const target = new THREE.Vector3(0, 0, 0);
    const v = new THREE.Vector3();
    const along = rot ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1); // moving the target this way moves the picture up
    const measure = (dist) => {
      cam.position.copy(target).addScaledVector(dir, dist);
      cam.lookAt(target);
      cam.updateMatrixWorld(true);
      let x = 0, lo = 9, hi = -9;
      for (const c of corners) { v.copy(c).project(cam); x = Math.max(x, Math.abs(v.x)); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); }
      return { x, lo, hi };
    };
    let near = 40, far = 600;
    for (let i = 0; i < 22; i++) {
      const dist = (near + far) / 2;
      target.set(0, 0, 0);
      let m = measure(dist);
      for (let k = 0; k < 8; k++) { const off = (m.lo + m.hi) / 2 - (yTop + yBot) / 2; target.addScaledVector(along, -off * dist * 0.3); m = measure(dist); }
      if (m.x <= xMax && m.hi - m.lo <= yTop - yBot) far = dist; else near = dist;
    }
    target.set(0, 0, 0);
    let m = measure(far);
    for (let k = 0; k < 10; k++) { const off = (m.lo + m.hi) / 2 - (yTop + yBot) / 2; target.addScaledVector(along, -off * far * 0.3); m = measure(far); }
    this.fit = { dist: far, dir, target: target.clone() };
    this.look = target.clone();
    this.zoom = 1;
  }

  /** The camera shows the whole quarry first, then comes close and follows the bulldozer. */
  _follow(D, playing, t, dt) {
    const f = this.fit;
    if (!f) return;
    const want = playing && t > 1.8 ? (this.rot ? 1.32 : 1.38) : 1;
    const k = Math.min(1, dt * 2.6);
    this.zoom += (want - this.zoom) * k;
    const free = 1 - 1 / this.zoom; // how far the view may slide without leaving the quarry
    const reach = want === 1 ? 0 : 1;
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    const wx = f.target.x * (1 - free) + clamp(X(D.x), (AW / 2 + 4) * free * 1.25) * reach;
    const wz = f.target.z * (1 - free) + clamp(Z(D.y) - 4, (AH / 2 + 6) * free * 1.15) * reach;
    this.look.x += (wx - this.look.x) * k;
    this.look.z += (wz - this.look.z) * k;
    this.cam.position.copy(this.look).addScaledVector(f.dir, f.dist / this.zoom);
    this.cam.lookAt(this.look);
    this.cam.updateMatrixWorld();
  }

  project(x, y, up = 2) {
    const v = new THREE.Vector3(X(x), up, Z(y)).project(this.cam);
    return [(v.x * 0.5 + 0.5) * this.w, (-v.y * 0.5 + 0.5) * this.h];
  }

  /** Build the quarry of level n around the level definition. */
  build(def, n) {
    this.world.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.world.clear();
    const P = PLACES[(n - 1) % PLACES.length];
    this.place = P;
    const w = this.world;
    this.scene.background = new THREE.Color(P.ground);
    this.scene.fog = new THREE.Fog(new THREE.Color(P.ground), 260, 460);
    const flat = (wx, wz, m, x, y, z) => { const q = mesh(new THREE.PlaneGeometry(wx, wz), m, x, y, z, w); q.rotation.x = -Math.PI / 2; q.castShadow = false; return q; };
    flat(520, 520, new THREE.MeshPhongMaterial({ map: gravel(P.ground, [9, 9]), shininess: 3 }), 0, -0.08, 0);
    flat(AW, AH, new THREE.MeshPhongMaterial({ map: gravel(P.floor, [2, 3], 900), shininess: 6 }), 0, 0, 0);
    // the curb round the arena: concrete blocks, yellow and dark in turn
    const curb = (x1, z1, x2, z2) => {
      const len = Math.hypot(x2 - x1, z2 - z1), count = Math.round(len / 5);
      for (let i = 0; i < count; i++) {
        const f = (i + 0.5) / count;
        const b = box(len / count - 0.25, 1.5, 1.8, mat(i % 2 ? 0xffc214 : 0x3a3a44, 40), x1 + (x2 - x1) * f, 0.75, z1 + (z2 - z1) * f, w);
        b.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      }
    };
    const hw = AW / 2 + 1, hh = AH / 2 + 1;
    curb(-hw, -hh, hw, -hh); curb(-hw, hh, hw, hh); curb(-hw, -hh, -hw, hh); curb(hw, -hh, hw, hh);
    // rock banks, cones, palms and far-off machines
    for (let i = 0; i < 16; i++) {
      const s = i % 2 ? 1 : -1;
      rockPile(w, P.rock, s * (AW / 2 + 9 + rnd(i + n) * 12), -AH / 2 + (i / 16) * AH * 1.05, 7, 9, 2.4, i * 13 + n);
    }
    for (let i = 0; i < 9; i++) rockPile(w, P.rock, -52 + i * 13 + rnd(i) * 6, -AH / 2 - 26 - rnd(i + n) * 10, 8, 10, 3.4, i * 31 + n);
    for (let i = 0; i < 9; i++) rockPile(w, P.rock, -52 + i * 13, AH / 2 + 14 + rnd(i + n) * 10, 6, 9, 2.6, i * 17 + n);
    for (const [x, z] of [[-35, -38], [35, -8], [-35, 22], [35, 40]]) {
      cyl(0.18, 1.2, 3.2, mat(0xff7a1a, 40), x, 1.6, z, w, 12); cyl(0.62, 0.75, 0.6, mat(0xffffff, 40), x, 1.6, z, w, 12); box(2.6, 0.3, 2.6, mat(0x2a2a32), x, 0.15, z, w);
    }
    if (n !== 5 && n !== 8) for (const [x, z, s] of [[-46, -30, 1.2], [47, 12, 1], [-48, 30, 0.9], [46, -46, 1.1]]) palm(w, x, z, s);
    if (n === 10) for (const [x, z, s] of [[-34, -84, 16], [2, -96, 22], [36, -82, 13]]) { const p = mesh(new THREE.ConeGeometry(s, s * 1.1, 4), mat(0xe0b868), x, s * 0.55, z, w); p.rotation.y = Math.PI / 4; }
    // holes: a dark pit with a thick coloured rim in the hole's shape, and a truck behind it
    this.holes = def.holes.map((h, i) => {
      const sides = [40, 3, 5, 4, 4][h.c];
      const turn = h.c === 3 ? Math.PI / 4 : 0;
      const g = new THREE.Group(); g.position.set(X(h.x), 0, Z(h.y)); w.add(g);
      const rimR = h.r * (h.c === 3 ? 1.25 : 1.12);
      const pit = mesh(new THREE.CircleGeometry(rimR, sides), new THREE.MeshBasicMaterial({ color: 0x1a0e18 }), 0, 0.06, 0, g);
      pit.rotation.set(-Math.PI / 2, 0, turn + Math.PI / 2); pit.castShadow = false;
      const rim = mesh(new THREE.TorusGeometry(rimR, 0.7, 8, sides), mat(RING[h.c], 80), 0, 0.3, 0, g);
      rim.rotation.set(-Math.PI / 2, 0, turn + Math.PI / 2);
      const glow = mesh(new THREE.RingGeometry(rimR * 0.45, rimR * 0.6, sides), new THREE.MeshBasicMaterial({ color: RING[h.c], transparent: true, opacity: 0.6, depthWrite: false }), 0, 0.09, 0, g);
      glow.rotation.set(-Math.PI / 2, 0, turn + Math.PI / 2); glow.castShadow = false;
      const truck = tipper(h.c);
      const slot = def.holes.length === 1 ? X(h.x) : -AW / 2 + (AW / def.holes.length) * (def.holes.map((o) => o.x).sort((a, b) => a - b).indexOf(h.x) + 0.5);
      truck.position.set(slot, 0, -AH / 2 - 5.5);
      truck.userData.home = slot;
      w.add(truck);
      return { g, glow, truck, leave: 0, i };
    });
    // walls (moving ones are moved every frame)
    this.walls = null;
    this.wallMeshes = [];
    this.wallDefs = def.walls;
    for (const wl of def.walls) {
      const len = Math.hypot(wl.x2 - wl.x1, wl.y2 - wl.y1);
      const b = barrier(len, wl.funnel ? 'funnel' : wl.move ? 'move' : 'plain');
      b.position.set(X((wl.x1 + wl.x2) / 2), 0, Z((wl.y1 + wl.y2) / 2));
      b.rotation.y = -Math.atan2(wl.y2 - wl.y1, wl.x2 - wl.x1);
      w.add(b); this.wallMeshes.push(b);
    }
    this.bumpers = def.bumpers.map((bm) => { const t = tyres(bm.r, 0xe8406a); t.position.set(X(bm.x), 0, Z(bm.y)); w.add(t); return { t, bm, k: 1 }; });
    this.belts = def.belts.map((b) => {
      const t = tex(64, 64, (g) => { g.fillStyle = '#33333e'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffd23a'; g.beginPath(); g.moveTo(18, 10); g.lineTo(46, 32); g.lineTo(18, 54); g.lineTo(28, 32); g.fill(); }, [b.w / 5, 1]);
      if (b.dx < 0) { t.center.set(0.5, 0.5); t.rotation = Math.PI; }
      flat(b.w, b.h, new THREE.MeshPhongMaterial({ map: t, shininess: 20 }), X(b.x + b.w / 2), 0.14, Z(b.y + b.h / 2));
      for (const s of [0, 1]) { const roll = cyl(0.6, 0.6, b.h + 0.8, mat(0x9aa4b4, 90), X(b.x + s * b.w), 0.45, Z(b.y + b.h / 2), w, 12); roll.rotation.x = Math.PI / 2; }
      return { t, b };
    });
    for (const rp of def.ramps) {
      const t = tex(128, 128, (g) => { g.fillStyle = '#8d97a8'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#ffd23a'; for (let y = 8; y < 128; y += 42) { g.beginPath(); g.moveTo(64, y); g.lineTo(112, y + 30); g.lineTo(112, y + 40); g.lineTo(64, y + 12); g.lineTo(16, y + 40); g.lineTo(16, y + 30); g.fill(); } });
      flat(rp.w, rp.h, new THREE.MeshPhongMaterial({ map: t, shininess: 60 }), X(rp.x + rp.w / 2), 0.16, Z(rp.y + rp.h / 2));
    }
    for (const gt of def.gates) {
      const len = gt.x2 - gt.x1, cx = X((gt.x1 + gt.x2) / 2), cz = Z(gt.y1);
      for (const x of [gt.x1, gt.x2]) { cyl(0.55, 0.7, 6, mat(0x1ab8d8, 80), X(x), 3, cz, w, 12); mesh(new THREE.SphereGeometry(0.85, 12, 8), mat(0x9af0ff, 90, { emissive: 0x1a90a8 }), X(x), 6.4, cz, w); }
      const beam = mesh(new THREE.PlaneGeometry(len, 3.2), new THREE.MeshBasicMaterial({ color: 0x6ae8ff, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }), cx, 1.8, cz, w); beam.castShadow = false;
      const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(128, 80, (g) => { g.fillStyle = '#0c5a78'; g.beginPath(); g.roundRect(4, 4, 120, 72, 22); g.fill(); g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = '900 50px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`×${gt.mul}`, 64, 43); }), depthTest: false }));
      sign.scale.set(7, 4.4, 1); sign.position.set(cx, 6.5, cz); w.add(sign);
    }
    for (const m of this.marks) m.material.opacity = 0;
    for (const d of this.dust) { d.k = 1; d.s.visible = false; }
    this.sinking.forEach((s) => this.scene.remove(s.m)); this.sinking = [];
  }

  puff(x, y, z, o = {}) {
    const d = this.dust[this.dustI++ % this.dust.length];
    d.k = 0; d.size = o.size ?? 2; d.a = o.a ?? 0.6; d.life = o.life ?? 0.9;
    d.vx = (Math.random() - 0.5) * (o.spread ?? 3); d.vy = o.up ?? 2; d.vz = (Math.random() - 0.5) * (o.spread ?? 3);
    d.s.position.set(x, y, z); d.s.material.color.set(o.color ?? this.place.floor); d.s.visible = true;
  }

  /** A marble drops into a pit: a little ball sinks and sparks fly. */
  drop(x, y, c) {
    const m = new THREE.Mesh(this.balls.geometry, mat(BALL[c], 110));
    m.position.set(X(x) + (Math.random() - 0.5) * 3, 1.6, Z(y) + (Math.random() - 0.5) * 3);
    this.scene.add(m); this.sinking.push({ m, k: 0 });
    for (let i = 0; i < 4; i++) this.puff(X(x), 1.5, Z(y), { color: BALL[c], size: 1.1, up: 7, spread: 12, life: 0.55, a: 1 });
  }

  bump(x, y) { for (const b of this.bumpers ?? []) if (Math.hypot(b.bm.x - x, b.bm.y - y) < b.bm.r + 3) b.k = 0; }

  draw(gm, t, dt, counts) {
    const D = gm ? gm.dz : { x: AW / 2 + Math.sin(t * 0.5) * 12, y: AH * 0.66, a: -Math.PI / 2 + Math.cos(t * 0.5) * 0.9, speed: 6 };
    this.dozer.position.x = X(D.x); this.dozer.position.z = Z(D.y);
    this.dozer.rotation.y = -D.a;
    this.dozer.userData.anim(t, D.speed, dt);
    const c = Math.cos(D.a), s = Math.sin(D.a);
    this._follow(D, !!gm && gm.state === 'play', gm ? gm.t : 0, dt);
    if (gm && D.speed > 3) {
      if (Math.random() < dt * 22) this.puff(X(D.x) - c * 3 + (Math.random() - 0.5) * 3, 0.6, Z(D.y) - s * 3 + (Math.random() - 0.5) * 3, { size: 2.4, up: 1.6, a: 0.55 });
      if (!this.markAt || Math.hypot(this.markAt.x - D.x, this.markAt.y - D.y) > 1.5) {
        this.markAt = { x: D.x, y: D.y };
        for (const side of [-1, 1]) { const m = this.marks[this.markI++ % this.marks.length]; m.position.set(X(D.x) - c * 1.8 - s * side * 1.9, 0.05, Z(D.y) - s * 1.8 + c * side * 1.9); m.rotation.y = -D.a; m.material.opacity = 0.75; }
      }
    }
    for (const m of this.marks) if (m.material.opacity > 0) m.material.opacity = Math.max(0, m.material.opacity - dt * 0.16);
    if (Math.random() < dt * (D.speed > 3 ? 9 : 3)) this.puff(X(D.x) + c * 1.2 - s * 0.65, 5, Z(D.y) + s * 1.2 + c * 0.65, { color: 0x6a6a72, size: 1.1, up: 4, spread: 1, a: 0.45 });
    // the marbles
    let n = 0;
    const d = this.dummy;
    const list = gm ? gm.marbles : this.demo || (this.demo = Array.from({ length: 70 }, (_, i) => ({ c: i % 4, x: 14 + (i % 10) * 2.6 + rnd(i) * 1.5, y: 30 + Math.floor(i / 10) * 2.6 + rnd(i + 3) })));
    for (const m of list) {
      if (n >= 340) break;
      d.position.set(X(m.x), MR, Z(m.y)); d.updateMatrix();
      this.balls.setMatrixAt(n, d.matrix); this.balls.setColorAt(n, this.tint.setHex(BALL[m.c])); n++;
    }
    this.balls.count = n;
    this.balls.instanceMatrix.needsUpdate = true;
    if (this.balls.instanceColor) this.balls.instanceColor.needsUpdate = true;
    if (gm) {
      gm.walls.forEach((wl, i) => { if (!wl.move || !this.wallMeshes[i]) return; const g = gm._seg(wl); this.wallMeshes[i].position.set(X((g.x1 + g.x2) / 2), 0, Z((g.y1 + g.y2) / 2)); });
      for (const h of this.holes) {
        const target = gm.holes[h.i].target, got = Math.min(counts[h.i], target);
        h.truck.userData.load.count = Math.round((got / target) * 60);
        // a full truck drives away with its load
        if (got >= target) { h.leave += dt; if (h.leave > 0.7) { const k = h.leave - 0.7; h.truck.position.x = h.truck.userData.home + k * k * 14; if (Math.random() < dt * 14 && k < 3) this.puff(h.truck.position.x - 5, 1, h.truck.position.z, { size: 2.6, a: 0.6 }); } }
        h.glow.scale.setScalar(1 + Math.sin(t * 4 + h.i) * 0.18);
      }
      for (const b of this.belts) b.t.offset.x -= (b.b.speed * dt) / 5;
    }
    for (const b of this.bumpers ?? []) { b.k = Math.min(1, b.k + dt * 4); b.t.scale.setScalar(1 + Math.sin(b.k * Math.PI) * 0.2); }
    for (const p of this.sinking) { p.k += dt * 2.4; p.m.position.y = 1.6 - p.k * 3.4; p.m.scale.setScalar(Math.max(0.01, 1 - p.k * 0.6)); if (p.k >= 1) this.scene.remove(p.m); }
    this.sinking = this.sinking.filter((p) => p.k < 1);
    for (const p of this.dust) {
      if (!p.s.visible) continue;
      p.k += dt / p.life;
      if (p.k >= 1) { p.s.visible = false; continue; }
      p.s.position.x += p.vx * dt; p.s.position.y += p.vy * dt; p.s.position.z += p.vz * dt;
      p.s.scale.setScalar(p.size * (0.7 + p.k * 1.4));
      p.s.material.opacity = p.a * (1 - p.k);
    }
    this.r.render(this.scene, this.cam);
  }

  dispose() {
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.r.dispose();
    try { this.r.forceContextLoss(); } catch (_) { /* fine */ }
  }
}
