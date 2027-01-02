// Mars Farm in 3D. The camera is orthographic and lined up exactly with the flat isometric sums in draw.js `sp()` (turned 45°,
// looking down 30°, so a tile is 64 x 32 screen units), which keeps tapping, dragging and every label where they were.
import { polish } from '../../cozy_kit/polish.js';
import { strata } from '../../cozy_kit/surfaces.js';
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';
import { GRID, REGIONS, CROPS, regionOf, HQ, themeForLevel } from './sim.js';

const TAU = Math.PI * 2;
const RISE = 39.19; // screen units for one tile of height

function crater(p, x, z, r) {
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.22, 8, 18), mat(0x8a5a58));
  rim.rotation.x = Math.PI / 2; rim.position.set(x, 0.02, z); rim.receiveShadow = rim.castShadow = true; p.add(rim);
  cyl(p, r * 0.85, r * 0.85, 0.02, 0x5a3840, x, 0.015, z);
}

function astronaut(p, col) {
  const g = group(p);
  const legs = [-1, 1].map((s) => cyl(g, 0.045, 0.045, 0.14, 0x4a4a62, s * 0.06, 0.07, 0, undefined, 8));
  cyl(g, 0.11, 0.13, 0.22, col, 0, 0.25, 0, undefined, 12);
  box(g, 0.14, 0.18, 0.08, 0xc4cee8, 0, 0.27, -0.13);
  ball(g, 0.14, 0xf4f6fc, 0, 0.48, 0);
  ball(g, 0.1, 0x3a9aff, 0, 0.48, 0.07, { rough: 0.1, metal: 0.4 });
  g.userData = { legs };
  g.scale.setScalar(1.25);
  return g;
}

function goat(p) {
  const g = group(p);
  for (const x of [-0.07, 0.07]) for (const z of [-0.1, 0.09]) cyl(g, 0.022, 0.022, 0.13, 0x6a5040, x, 0.065, z, undefined, 6);
  ball(g, 0.12, 0xf6efe4, 0, 0.19, 0).scale.set(1, 0.9, 1.35);
  const head = group(g, 0, 0.3, 0.15);
  ball(head, 0.085, 0xf6efe4);
  ball(head, 0.045, 0xe8b0a8, 0, -0.025, 0.075);
  for (const s of [-1, 1]) { ball(head, 0.016, 0x1a1008, s * 0.035, 0.02, 0.075); cone(head, 0.022, 0.1, 0x8a6a50, s * 0.04, 0.11, -0.01, 6).rotation.z = -s * 0.35; ball(head, 0.035, 0xe8ddd0, s * 0.09, 0.02, 0).scale.set(1.4, 0.6, 0.7); }
  ball(g, 0.04, 0xf6efe4, 0, 0.25, -0.18);
  g.scale.setScalar(1.25);
  return g;
}

/** One plant of a crop, full grown; the field scales it by how far it has grown. */
function plant(p, crop) {
  const g = group(p);
  if (crop === 'wheat') for (let k = 0; k < 5; k++) { const s = group(g, (hash(k) - 0.5) * 0.2, 0, (hash(k + 9) - 0.5) * 0.2); s.rotation.z = (hash(k + 3) - 0.5) * 0.4; cyl(s, 0.011, 0.014, 0.4, 0xd8b43a, 0, 0.2, 0, undefined, 5); ball(s, 0.04, 0xffd84a, 0, 0.44, 0, { glow: 0.15 }).scale.set(0.8, 2, 0.8); }
  else if (crop === 'carrot') { cone(g, 0.085, 0.18, 0xff8a1e, 0, 0.07, 0, 10).rotation.x = Math.PI; for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; const l = ball(g, 0.05, k % 2 ? 0x3fae50 : 0x66cc58, Math.cos(a) * 0.07, 0.24, Math.sin(a) * 0.07); l.scale.set(0.55, 2.2, 0.55); l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); } }
  else { cyl(g, 0.022, 0.03, 0.62, 0x4faa3a, 0, 0.31, 0, undefined, 6); for (let k = 0; k < 4; k++) { const l = box(g, 0.24, 0.012, 0.07, 0x6cc84a, (k % 2 ? 0.11 : -0.11), 0.2 + k * 0.11, 0); l.rotation.z = (k % 2 ? 0.5 : -0.5); } ball(g, 0.055, 0xffd23a, 0.05, 0.42, 0.04, { glow: 0.15 }).scale.set(1, 2, 1); ball(g, 0.03, 0xe8d070, 0, 0.68, 0).scale.set(1, 2.4, 1); }
  return g;
}

export function shuttle(p) {
  const g = group(p);
  cyl(g, 0.3, 0.3, 1.1, 0xf4f6fc, 0, 0.75, 0, { rough: 0.35, metal: 0.15 }, 20);
  cone(g, 0.3, 0.6, 0xe8404a, 0, 1.6, 0, 20);
  cyl(g, 0.22, 0.3, 0.16, 0x8a90b0, 0, 0.13, 0, { metal: 0.6, rough: 0.3 });
  for (let i = 0; i < 3; i++) { const a = group(g); a.rotation.y = (i / 3) * TAU + 0.5; box(a, 0.34, 0.45, 0.07, 0xe8404a, 0.4, 0.3, 0).rotation.z = 0.45; }
  for (const y of [0.9, 0.55]) { ball(g, 0.1, 0x3a9aff, 0.19, y, 0.19, { rough: 0.1, metal: 0.4 }); }
  const flame = group(g, 0, 0.05, 0);
  for (const [r, h, c] of [[0.24, 0.9, 0xff7a1a], [0.16, 0.65, 0xffc83a], [0.08, 0.4, 0xfff6c0]]) { const f = cone(flame, r, h, c, 0, -h / 2, 0, 14, { glow: 1 }); f.rotation.x = Math.PI; f.castShadow = false; }
  g.userData = { flame };
  return g;
}

const BUILDERS = {
  field(g) {
    box(g, 0.92, 0.07, 0.92, 0x6a2f1e, 0, 0.035, 0);
    for (const z of [-0.26, 0, 0.26]) box(g, 0.86, 0.04, 0.14, 0x8a4228, 0, 0.085, z);
    for (const x of [-0.45, 0.45]) box(g, 0.035, 0.1, 0.92, 0xb9a0a0, x, 0.05, 0);
    return {};
  },
  pen(g) {
    box(g, 0.96, 0.05, 0.96, 0xd8b060, 0, 0.025, 0);
    for (let i = 0; i <= 4; i++) for (const [x, z] of [[-0.46 + i * 0.23, -0.46], [-0.46, -0.46 + i * 0.23], [-0.46 + i * 0.23, 0.46], [0.46, -0.46 + i * 0.23]]) box(g, 0.04, 0.22, 0.04, 0x8a5a30, x, 0.13, z);
    for (const y of [0.1, 0.19]) { for (const z of [-0.46, 0.46]) box(g, 0.94, 0.03, 0.025, 0xb07a46, 0, y, z); for (const x of [-0.46, 0.46]) box(g, 0.025, 0.03, 0.94, 0xb07a46, x, y, 0); }
    box(g, 0.34, 0.24, 0.28, 0xe8e8f0, -0.24, 0.16, -0.26);
    cyl(g, 0.17, 0.17, 0.34, 0xe8884a, -0.24, 0.3, -0.26, undefined, 3).rotation.z = Math.PI / 2;
    box(g, 0.24, 0.09, 0.12, 0x9a6a3a, 0.28, 0.09, -0.3); box(g, 0.2, 0.03, 0.08, 0xf2d04a, 0.28, 0.14, -0.3);
    const goats = [0, 1, 2].map(() => goat(g));
    return { goats };
  },
  home(g) {
    cyl(g, 0.44, 0.46, 0.22, 0xc4cee8, 0, 0.11, 0, undefined, 24);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.41, 24, 14, 0, TAU, 0, Math.PI / 2), mat(0xbfe0ff, { rough: 0.12, metal: 0.2, alpha: 0.78 }));
    dome.position.y = 0.22; dome.scale.y = 1.2; dome.castShadow = true; g.add(dome);
    box(g, 0.2, 0.24, 0.2, 0xffd86a, 0, 0.34, 0, { glow: 0.5 });
    cone(g, 0.2, 0.14, 0xd8603a, 0, 0.53, 0, 4).rotation.y = Math.PI / 4;
    for (let i = 0; i < 6; i++) { const a = group(g, 0, 0.22, 0); a.rotation.y = (i / 6) * TAU; const rib = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.012, 6, 18, Math.PI / 2), mat(0x7a9ac8)); rib.scale.y = 1.2; a.add(rib); }
    box(g, 0.2, 0.22, 0.12, 0xe8eefc, 0, 0.13, 0.45); box(g, 0.11, 0.16, 0.02, 0x4a6a9a, 0, 0.1, 0.52);
    cyl(g, 0.012, 0.012, 0.28, 0x8a8aa0, 0.14, 0.78, 0);
    const lamp = ball(g, 0.035, 0xff5a5a, 0.14, 0.93, 0, { glow: 0.8 });
    return { lamp };
  },
  bakery(g) {
    box(g, 0.78, 0.46, 0.7, 0xf0b070, 0, 0.23, 0);
    for (const s of [-1, 1]) box(g, 0.48, 0.07, 0.84, 0xa04a30, s * 0.2, 0.57, 0).rotation.z = -s * 0.5;
    box(g, 0.2, 0.3, 0.03, 0x5a2a1a, -0.18, 0.15, 0.36);
    const glass = box(g, 0.24, 0.18, 0.03, 0x9acbe8, 0.16, 0.25, 0.36);
    for (let i = 0; i < 6; i++) box(g, 0.12, 0.03, 0.18, i % 2 ? 0xfff0d0 : 0xe0483a, -0.3 + i * 0.12, 0.41, 0.44).rotation.x = 0.35;
    cyl(g, 0.07, 0.08, 0.34, 0x8a8a98, 0.25, 0.68, -0.18);
    ball(g, 0.13, 0xe8b060, 0, 0.78, 0.1).scale.set(1.4, 0.8, 0.9);
    return { glass, smoke: [0.25, 0.9, -0.18] };
  },
  dairy(g) {
    cyl(g, 0.46, 0.48, 0.14, 0x9aa0b8, 0, 0.07, 0, undefined, 24);
    cyl(g, 0.34, 0.34, 0.54, 0xe4ecfa, -0.06, 0.4, 0, { rough: 0.3, metal: 0.25 }, 24);
    ball(g, 0.34, 0xeef4ff, -0.06, 0.66, 0, { rough: 0.3, metal: 0.25 }).scale.y = 0.45;
    const glass = cyl(g, 0.348, 0.348, 0.1, 0x7ab8e8, -0.06, 0.4, 0, undefined, 24);
    cyl(g, 0.17, 0.17, 0.12, 0xffd24a, -0.06, 0.87, 0);
    cyl(g, 0.05, 0.05, 0.34, 0x8a98b8, 0.34, 0.28, 0.1);
    cyl(g, 0.1, 0.1, 0.22, 0xd8e2f4, 0.34, 0.22, 0.26, { metal: 0.4 });
    return { glass, smoke: [-0.06, 0.95, 0] };
  },
  juicer(g) {
    box(g, 0.8, 0.16, 0.8, 0xf0a050, 0, 0.08, 0);
    for (const s of [-0.2, 0.2]) cyl(g, 0.035, 0.035, 0.24, 0x8a5a20, s, 0.28, 0);
    ball(g, 0.36, 0xff9a2a, 0, 0.66, 0, { rough: 0.35 });
    const glass = cyl(g, 0.362, 0.362, 0.1, 0xffd070, 0, 0.66, 0, undefined, 24);
    cyl(g, 0.03, 0.04, 0.12, 0x6a4a1a, 0, 1.05, 0);
    ball(g, 0.11, 0x4cae40, 0.1, 1.08, 0).scale.set(1.6, 0.35, 0.8);
    cyl(g, 0.035, 0.035, 0.42, 0x8a5a20, 0.36, 0.46, 0.14).rotation.z = 0.6;
    cyl(g, 0.09, 0.07, 0.16, 0xffffff, 0.36, 0.24, 0.3);
    return { glass, smoke: [0, 1.1, 0] };
  },
  hq(g) {
    box(g, 1.7, 0.42, 1.7, 0xe0d8f0, 0, 0.21, 0);
    box(g, 1.76, 0.07, 1.76, 0xff8a4a, 0, 0.45, 0);
    for (let i = -2; i <= 2; i++) { box(g, 0.2, 0.18, 0.02, 0x4a7ac0, i * 0.3, 0.22, 0.86, { rough: 0.1, metal: 0.4 }); box(g, 0.02, 0.18, 0.2, 0x4a7ac0, 0.86, 0.22, i * 0.3, { rough: 0.1, metal: 0.4 }); }
    box(g, 0.95, 0.32, 0.95, 0xf4f0fc, 0, 0.64, 0);
    box(g, 0.6, 0.14, 0.02, 0xffe28a, 0, 0.66, 0.485, { glow: 0.5 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 12, 0, TAU, 0, Math.PI / 2), mat(0xbfe0ff, { rough: 0.1, metal: 0.3, alpha: 0.8 }));
    dome.position.set(-0.14, 0.8, -0.14); dome.castShadow = true; g.add(dome);
    cyl(g, 0.025, 0.025, 0.4, 0x8a8aa0, 0.3, 1, 0.3);
    const dish = group(g, 0.3, 1.22, 0.3);
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 10, 0, TAU, 0, 1), mat(0xf0f0fa, { side: true, metal: 0.3, rough: 0.35 }));
    bowl.rotation.x = Math.PI * 0.72; bowl.position.y = 0.16; bowl.castShadow = true; dish.add(bowl);
    ball(dish, 0.04, 0xff5a5a, 0, 0.12, 0.1, { glow: 0.8 });
    // solar panels, the drone pad and the colony flag
    for (const z of [-0.45, 0.35]) { cyl(g, 0.02, 0.02, 0.3, 0x8a8aa0, 1.25, 0.15, z); const p = box(g, 0.6, 0.035, 0.6, 0x2a5ac8, 1.25, 0.33, z, { rough: 0.15, metal: 0.5 }); p.rotation.z = -0.3; box(p, 0.02, 0.01, 0.6, 0xc8d8ff, 0, 0.022, 0); box(p, 0.6, 0.01, 0.02, 0xc8d8ff, 0, 0.022, 0); }
    cyl(g, 0.42, 0.44, 0.05, 0x585872, 0, 0.025, 1.35, undefined, 28);
    for (const x of [-0.13, 0.13]) box(g, 0.06, 0.012, 0.36, 0xffd23a, x, 0.056, 1.35); box(g, 0.26, 0.012, 0.06, 0xffd23a, 0, 0.056, 1.35);
    cyl(g, 0.015, 0.015, 1, 0xcccccc, -0.98, 0.5, 0.7);
    const flag = box(g, 0.36, 0.22, 0.015, 0xff4a5a, -0.79, 0.88, 0.7);
    return { dish, flag };
  },
  spaceport(g) {
    box(g, 1.9, 0.1, 1.9, 0x8a86a6, 0, 0.05, 0);
    cyl(g, 0.82, 0.82, 0.04, 0x55517a, 0, 0.12, 0, undefined, 36);
    const lights = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return ball(g, 0.045, 0xffd23a, Math.cos(a) * 0.8, 0.16, Math.sin(a) * 0.8, { glow: 0.9 }); });
    for (let i = 0; i < 6; i++) box(g, 0.3, 0.02, 0.3, 0xffe08a, -0.82 + i * 0.33, 0.11, 0.86);
    const tower = group(g, -0.74, 0, -0.74);
    for (const x of [-0.13, 0.13]) for (const z of [-0.13, 0.13]) box(tower, 0.04, 1.2, 0.04, 0xf4f2fa, x, 0.6, z);
    for (let i = 1; i < 5; i++) box(tower, 0.32, 0.03, 0.32, 0xaaa6c4, 0, i * 0.27, 0);
    const beacon = ball(tower, 0.06, 0xff4a4a, 0, 1.3, 0, { glow: 0.9 });
    const ship = shuttle(g); ship.position.y = 0.14; ship.userData.flame.visible = false;
    return { lights, beacon, ship };
  },
};

/** Rust-coloured dust clouds drifting round and under the floating farm. */
function dustClouds(n = 18) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 20; i++) { const x = 30 + hash(i) * 68, y = 45 + hash(i + 31) * 38, r = 14 + hash(i + 77) * 22; const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const holder = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0.4, color: i % 3 ? 0xff9a7a : 0xd890e0 }));
    const a = (i / n) * TAU, r = GRID * (0.75 + hash(i + 2) * 0.35), size = 4 + hash(i + 5) * 5;
    m.position.set(GRID / 2 + Math.cos(a) * r, -2.4 - hash(i + 9) * 1.6, GRID / 2 + Math.sin(a) * r); m.scale.set(size, size * 0.5, 1);
    m.userData = { a, r };
    holder.add(m);
  }
  return { group: holder, update(t) { for (const m of holder.children) { const a = m.userData.a + t * 0.015; m.position.x = GRID / 2 + Math.cos(a) * m.userData.r; m.position.z = GRID / 2 + Math.sin(a) * m.userData.r; } } };
}

export class MarsView {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    polish(this.renderer, { exposure: 1.12, saturation: 1.24, glow: 0.36, shadows: false, env: 0.3 });
    this.scene = new THREE.Scene();
    this.scene.add(new THREE.HemisphereLight(0xc8b8ff, 0x8a4a58, 1.15));
    const sun = new THREE.DirectionalLight(0xffc890, 2.7);
    sun.position.set(-11, 10, 7); sun.target.position.set(GRID / 2, 0, GRID / 2); sun.position.add(sun.target.position);
    sun.castShadow = true;
    sun.shadow.mapSize.set(this.lite ? 1024 : 2048, this.lite ? 1024 : 2048);
    const c = sun.shadow.camera; c.left = c.bottom = -11; c.right = c.top = 11; c.near = 1; c.far = 50;
    sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02;
    this.scene.add(sun, sun.target);
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
    this._slab();
    this.ground = group(this.scene);
    this.groundKey = '';
    this.blds = new Map();
    this.dust = dustClouds(); this.scene.add(this.dust.group);
    this.walkers = [];
    this.spots = group(this.scene);
    this.spotMat = new THREE.MeshBasicMaterial({ color: 0x50ff8c, transparent: true, opacity: 0.4, depthWrite: false });
    this.spotKey = null;
    this.ship = shuttle(this.scene); this.ship.visible = false;
    this.puffs = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })); m.visible = false; this.scene.add(m); return m; });
    this.size = '';
  }

  /** The floating island the colony stands on. */
  _slab() {
    const n = GRID, mid = n / 2;
    box(this.scene, n, 0.55, n, 0x9a3e28, mid, -0.35, mid);
    box(this.scene, n + 0.06, 0.1, n + 0.06, 0xc86a40, mid, -0.14, mid);
    const rock = cone(this.scene, n * 0.7, 4.6, 0x6e2a3c, mid, -2.9, mid, 4); rock.rotation.set(Math.PI, Math.PI / 4, 0); rock.castShadow = rock.receiveShadow = false;
    for (let i = 0; i < 46; i++) {
      const t = hash(i + 5) * n, side = i % 2;
      const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25 + hash(i) * 0.45), mat(i % 3 ? 0x852f3c : 0x5a2036));
      b.position.set(side ? n : t, -0.7 - hash(i + 9) * 1.1, side ? t : n); b.rotation.set(i, i * 2, 0); this.scene.add(b);
    }
    this._colony();
  }

  /** The colony round the field: a glass wall with lamps along the far edges, water pipes, solar panels and a rocket pad. */
  _colony() {
    const n = GRID, g = group(this.scene);
    const glass = mat(0xbfe6ff, { rough: 0.08, metal: 0.3, alpha: 0.22 });
    for (const along of [0, 1]) {
      const put = (u, v, y) => (along ? [v, y, u] : [u, y, v]);
      for (let i = 0; i <= n; i += 2) {
        box(g, 0.14, 1.25, 0.14, 0xe8ecf8, ...put(i, -0.1, 0.62));
        ball(g, 0.14, 0xffd86a, ...put(i, -0.1, 1.36)).castShadow = false;
        if (i < n) { const w = box(g, along ? 0.04 : 1.86, 0.72, along ? 1.86 : 0.04, 0xbfe6ff, ...put(i + 1, -0.1, 0.62)); w.material = glass; w.castShadow = false; }
      }
      const pipe = cyl(g, 0.09, 0.09, n, 0x3ac8d8, ...put(n / 2, -0.32, 0.16)); pipe.rotation[along ? 'x' : 'z'] = Math.PI / 2;
      for (let i = 1; i < n; i += 3) box(g, 0.24, 0.24, 0.24, 0xffb030, ...put(i, -0.32, 0.16));
    }
    // solar panels off the left corner, a rocket waiting off the right one
    for (let i = 0; i < 3; i++) { const z = n - 0.9 - i * 1.25; cyl(g, 0.07, 0.07, 0.7, 0x8a90a8, -1.25, 0.1, z); const s = box(g, 0.9, 0.07, 1.05, 0x2a5ad8, -1.25, 0.5, z); s.rotation.z = -0.45; box(g, 0.92, 0.09, 0.05, 0xe8ecf8, -1.25, 0.5, z).rotation.z = -0.45; }
    const r = group(g, n - 0.9, 0, -1.35);
    cyl(r, 0.85, 0.95, 0.2, 0x5a5a78, 0, -0.02, 0);
    cyl(r, 0.34, 0.4, 1.5, 0xf4f6ff, 0, 1.0, 0); cone(r, 0.36, 0.7, 0xe8503a, 0, 2.1, 0);
    ball(r, 0.15, 0x3ac8ff, 0.24, 1.3, 0.24);
    for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.6; box(r, 0.34, 0.55, 0.1, 0xe8503a, Math.cos(a) * 0.45, 0.4, Math.sin(a) * 0.45).rotation.y = -a; }
    // crystals growing out of the rock under the edge
    for (let i = 0; i < 14; i++) { const side = i % 2, q = hash(i * 31 + 3) * n; const c = cone(g, 0.14, 0.6 + hash(i) * 0.5, [0x6ae8ff, 0xd88aff, 0x8affc0][i % 3], side ? n + 0.12 : q, -0.45 - hash(i + 2) * 0.5, side ? q : n + 0.12); c.rotation.set(side ? 0 : 0.7, 0, side ? -0.7 : 0); c.castShadow = false; }
  }

  /** Ground with rocky grain and bumps, one material per colour. */
  _soil(color) {
    this.soils ??= new Map();
    let m = this.soils.get(color);
    if (!m) {
      this.grain ??= strata(0xffffff, 0xb8a8a8);
      m = new THREE.MeshStandardMaterial({ color, map: this.grain.map, normalMap: this.grain.normalMap, roughness: 0.92 });
      this.soils.set(color, m);
    }
    return m;
  }

  _ground(c, th) {
    const key = `${c.level}|${c.regions.map(Number).join('')}`;
    if (key === this.groundKey) return;
    this.groundKey = key;
    this.ground.clear();
    for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
      const open = c.regions[regionOf(x, y)];
      const h = Math.floor(hash(x * 13 + y * 7) * 100);
      const cols = open ? th.open : th.closed;
      const t = box(this.ground, 0.985, 0.12, 0.985, cols[(x + y) % 2], x + 0.5, -0.06, y + 0.5);
        t.material = this._soil(cols[(x + y) % 2]);
      t.castShadow = false;
      if (!open) {
        if (h % 3 === 0) for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1 + hash(h + k) * 0.2), mat(k ? 0xa58583 : 0x7c5a58)); b.position.set(x + 0.3 + k * 0.22, 0.06, y + 0.35 + hash(h + k + 4) * 0.35); b.rotation.set(h, k, h); b.castShadow = b.receiveShadow = true; this.ground.add(b); }
        else if (h % 7 === 1) crater(this.ground, x + 0.5, y + 0.5, 0.3);
      } else if (h % 4 === 0) {
        for (let k = 0; k < 3; k++) ball(this.ground, 0.03 + hash(h + k) * 0.03, th.pebble, x + 0.2 + hash(h + k * 3) * 0.6, 0.01, y + 0.2 + hash(h + k * 5) * 0.6).castShadow = false;
      }
    }
  }

  _building(b) {
    const g = group(this.scene, b.x + (b.w || 1) / 2, 0, b.y + (b.h || 1) / 2);
    const parts = (BUILDERS[b.k] || BUILDERS.home)(g);
    return { g, parts, plants: null, crop: null };
  }

  resize(cw, ch, dpr) {
    const key = `${cw}x${ch}x${dpr}`;
    if (key === this.size) return;
    this.size = key;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(cw, ch, false);
  }

  _aim(G) {
    const ppu = 32 * Math.SQRT2 * G.cam.s;
    const cam = this.camera;
    cam.left = -G.cw / 2 / ppu; cam.right = G.cw / 2 / ppu;
    cam.top = G.vy / ppu; cam.bottom = -(G.ch - G.vy) / ppu;
    cam.updateProjectionMatrix();
    const gx = (G.cam.y / 16 + G.cam.x / 32) / 2, gy = (G.cam.y / 16 - G.cam.x / 32) / 2;
    const d = 60, flat = d * Math.cos(Math.PI / 6) * Math.SQRT1_2;
    cam.position.set(gx + flat, d * 0.5, gy + flat);
    cam.lookAt(gx, 0, gy);
  }

  draw(G) {
    const c = G.c, t = G.clock;
    const th = themeForLevel(c.level);
    this.resize(G.cw, G.ch, G.dpr);
    this._aim(G);
    this._ground(c, th);

    const here = new Set();
    let puff = 0;
    for (const b of c.blds) {
      here.add(b.id);
      let v = this.blds.get(b.id);
      if (!v) { v = this._building(b); this.blds.set(b.id, v); }
      const p = v.parts;
      if (b.k === 'field') {
        if (v.crop !== b.crop) {
          if (v.plants) for (const m of v.plants) v.g.remove(m);
          v.crop = b.crop;
          v.plants = b.crop ? [[-0.23, -0.26], [0.23, -0.26], [-0.23, 0], [0.23, 0], [-0.23, 0.26], [0.23, 0.26]].map(([x, z]) => { const m = plant(v.g, b.crop); m.position.set(x, 0.1, z); return m; }) : null;
        }
        if (v.plants) {
          const gr = Math.min(1, b.t / CROPS[b.crop].time);
          v.plants.forEach((m, i) => { m.scale.setScalar(0.25 + gr * 0.85); m.rotation.z = Math.sin(t * 2 + i + b.x) * (gr >= 1 ? 0.1 : 0.04); });
        }
      } else if (b.k === 'pen') {
        p.goats.forEach((m, i) => {
          const gt = b.goats[i];
          m.visible = !!gt;
          if (!gt) return;
          const a = t * 0.6 + i * 2.1;
          const hop = gt.s === 'eat' ? Math.abs(Math.sin(t * 8)) * 0.03 : gt.happy ? Math.abs(Math.sin(t * 7 + i * 1.7)) * 0.07 : 0;
          m.position.set(0.05 + Math.cos(a) * 0.18 + (i - 1) * 0.14, 0.04 + hop, 0.14 + Math.sin(a * 1.3) * 0.16);
          m.rotation.y = Math.atan2(-Math.sin(a) * 0.18, Math.cos(a * 1.3) * 0.2);
        });
      } else if (b.k === 'home') p.lamp.visible = Math.sin(t * 4 + b.x) > -0.3;
      else if (b.k === 'hq') { p.dish.rotation.y = Math.sin(t * 0.7) * 1.2; p.flag.rotation.y = Math.sin(t * 3) * 0.15; }
      else if (b.k === 'spaceport') {
        p.lights.forEach((m, i) => { m.scale.setScalar(Math.sin(t * 5 + i) > 0 ? 1.2 : 0.6); });
        p.beacon.visible = Math.sin(t * 4) > 0;
        p.ship.visible = !!c.won && (!G.cel || G.cel.t > 5.4);
      }
      if (p.glass) p.glass.material = mat(b.q > 0 ? 0xffe070 : b.k === 'juicer' ? 0xffd070 : 0x7ab8e8, { glow: b.q > 0 ? 0.7 : 0 });
      if (p.smoke && b.q > 0) for (let k = 0; k < 3 && puff < this.puffs.length; k++, puff++) {
        const m = this.puffs[puff], q = (t * 0.7 + k / 3) % 1;
        m.visible = true;
        m.position.set(v.g.position.x + p.smoke[0] + Math.sin(q * 6 + k) * 0.06, p.smoke[1] + q * 0.7, v.g.position.z + p.smoke[2]);
        m.scale.setScalar(0.7 + q * 1.3); m.material.opacity = 0.6 * (1 - q);
      }
    }
    for (; puff < this.puffs.length; puff++) this.puffs[puff].visible = false;
    for (const [id, v] of this.blds) if (!here.has(id)) { this.scene.remove(v.g); this.blds.delete(id); }

    while (this.walkers.length < G.walkers.length) this.walkers.push(astronaut(this.scene, G.walkers[this.walkers.length].col));
    this.walkers.forEach((m, i) => {
      const w = G.walkers[i];
      m.visible = !!w;
      if (!w) return;
      const dx = w.gx - m.position.x, dz = w.gy - m.position.z, moving = Math.hypot(dx, dz) > 0.002;
      if (moving) m.rotation.y = Math.atan2(dx, dz);
      m.position.set(w.gx, moving ? Math.abs(Math.sin(w.ph)) * 0.04 : 0, w.gy);
      m.userData.legs[0].position.y = 0.07 + (moving ? Math.max(0, Math.sin(w.ph)) * 0.05 : 0);
      m.userData.legs[1].position.y = 0.07 + (moving ? Math.max(0, -Math.sin(w.ph)) * 0.05 : 0);
    });

    const spots = G.placing ? G.spotsCache || [] : [];
    const key = G.placing ? `${G.placing}:${spots.length}` : '';
    if (key !== this.spotKey) {
      this.spotKey = key;
      this.spots.clear();
      for (const s of spots) { const m = new THREE.Mesh(new THREE.BoxGeometry(G.placeW * 0.9, 0.04, G.placeW * 0.9), this.spotMat); m.position.set(s.x + G.placeW / 2, 0.14, s.y + G.placeW / 2); this.spots.add(m); }
    }
    this.spotMat.opacity = 0.35 + 0.18 * Math.sin(t * 5);

    // the first shuttle coming down
    const port = c.blds.find((b) => b.k === 'spaceport');
    this.ship.visible = !!(G.cel && port && G.cel.t < 5.4);
    if (this.ship.visible) {
      const u = Math.min(1, G.cel.t / 5), e = 1 - (1 - u) * (1 - u);
      this.ship.position.set(port.x + 1, 0.14 + ((1 - e) * G.ch * 0.9) / (RISE * G.cam.s), port.y + 1);
      this.ship.userData.flame.scale.y = 0.8 + Math.random() * 0.4;
    }
    this.dust.update(performance.now() / 1000);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() { this.renderer.dispose(); this.canvas.remove(); }
}
