// The 3D shop. Built from the level's layout; every frame it copies the rules' state onto the models: things growing,
// stacks on backs, machines working, plates on the counter, guests walking, helpers carrying, new parts popping in,
// things flying from hand to hand, smoke, confetti and whatever falls from this place's sky.
import * as THREE from 'three';
import { makeSkyDome, makeSun } from '../../cozy_kit/cine.js';
import { mottle } from '../../cozy_kit/scenery.js';
import { Child } from '../../cozy_kit/people3d.js';
import { freeTree } from '../../cozy_kit/free3d.js';
import { COUNTER, COUNTER_ZONE, CASH_ZONE, CART_ZONE, BIN, BOUNDS } from './data.js';
import { Bag, LIT, GLOW, itemGeo, makeItem, SPOTS, makeAnimal } from './models.js';
import { THEMES, SCENERY } from './themes.js';

const easeBack = (t) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const V = THREE.Vector3;
const rnd = (n) => { const v = Math.sin(n * 91.7 + 17.3) * 43758.5453; return v - Math.floor(v); };

let _dot;
function dotTexture() {
  if (_dot) return _dot;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.55, 'rgba(255,255,255,0.85)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  _dot = new THREE.CanvasTexture(c);
  return _dot;
}

/** Points that fly and fall: confetti and sparkles (gravity > 0) or soft smoke that rises and fades (smoke). */
class Particles {
  constructor(scene, n, { size, gravity, opacity = 1 }) {
    this.n = n;
    this.gravity = gravity;
    this.pos = new Float32Array(n * 3).fill(-99);
    this.col = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.pts = new THREE.Points(this.g, new THREE.PointsMaterial({ size, map: dotTexture(), vertexColors: true, transparent: true, opacity, depthWrite: false }));
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.i = 0;
  }
  emit(x, y, z, vx, vy, vz, color, life = 1) {
    const k = this.i++ % this.n;
    this.pos.set([x, y, z], k * 3);
    this.vel.set([vx, vy, vz], k * 3);
    const c = new THREE.Color(color);
    this.col.set([c.r, c.g, c.b], k * 3);
    this.life[k] = life;
  }
  burst(x, y, z, n = 30, colors = [0xffd23a, 0xff7a3a, 0xff4f6a, 0x7adf6a, 0x5ab0ff]) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 1.5 + Math.random() * 3.5;
      this.emit(x, y, z, Math.cos(a) * s, 3 + Math.random() * 5, Math.sin(a) * s, colors[i % colors.length], 1.1 + Math.random() * 0.4);
    }
  }
  update(dt) {
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      this.life[k] -= dt;
      this.vel[k * 3 + 1] -= this.gravity * dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.life[k] <= 0 || this.pos[k * 3 + 1] < 0) { this.life[k] = 0; this.pos[k * 3 + 1] = -99; }
    }
    this.g.attributes.position.needsUpdate = true;
    this.g.attributes.color.needsUpdate = true;
  }
}

/** A fixed row of places for carried or waiting things; `show(list of kinds)` fills them. */
class Items {
  constructor(parent, n, scale, place, cast = true) {
    this.slots = [];
    for (let i = 0; i < n; i++) {
      const m = makeItem('pie', scale);
      m.castShadow = cast;
      place(m, i);
      m.visible = false;
      parent.add(m);
      this.slots.push({ m, kind: null, pop: 1, scale });
    }
  }
  show(kinds, dt) {
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      const kind = kinds[i] ?? null;
      if (kind !== s.kind) {
        if (kind) { s.m.geometry = itemGeo(kind); s.pop = 0; }
        s.kind = kind;
        s.m.visible = !!kind;
      }
      if (s.pop < 1) { s.pop = Math.min(1, s.pop + dt * 6); s.m.scale.setScalar(s.scale * Math.max(0.05, easeBack(s.pop))); }
    }
  }
}
const repeat = (kind, n) => (n > 0 ? new Array(n).fill(kind) : []);

// ---- machines ------------------------------------------------------------------------------------------------------
// each returns the still part in `b` (and glowing bits in `g`) and, when it moves, a part and what it does.

const MACHINE = {
  oven(b, g) {
    b.box(0xc4552f, 0, 0.6, 0, 2.5, 1.2, 1.9); for (let i = 0; i < 5; i++) b.box(0x9a3c20, 0, 0.2 + i * 0.23, 0, 2.53, 0.04, 1.93);
    b.ball(0xd0603a, 0, 1.2, 0, 1.18, 0.85, 0.82, 20); b.cyl(0x8e3a20, 0.6, 2.3, -0.35, 0.24, 1.1, 0.85, 10); b.ring(0x6a2a18, 0.6, 2.86, -0.35, 0.22, 0.3);
    b.box(0x2a1208, 0, 0.9, 0.98, 1.1, 0.55, 0.1); b.cyl(0x2a1208, 0, 1.17, 0.98, 0.55, 0.1, 1, 18, Math.PI / 2); b.ring(0xf0d8b0, 0, 1.17, 1.04, 0.6, 0.13, 0, 0, 0, Math.PI); b.box(0xe8d8c4, 0, 0.6, 1.1, 1.5, 0.13, 0.35);
    const fire = new Bag().ball(0xff7a1a, -0.17, 0, 0, 0.3, 0.9, 0.3, 10).ball(0xffc23a, 0.17, -0.04, 0.03, 0.24, 1, 0.3, 10).ball(0xfff0a0, 0, -0.06, 0.07, 0.13, 1, 0.3, 8).mesh(GLOW, { cast: false });
    fire.position.set(0, 0.9, 1.04);
    return { part: fire, anim: (m, t, on) => m.scale.set(1, on ? 1 + Math.sin(t * 17) * 0.18 : 0.4, 1), smoke: [0.6, 2.95, -0.35], puff: 0xf4e8dc };
  },
  pizza(b) {
    b.box(0x8a90a0, 0, 0.5, 0, 2.5, 1, 1.9); b.ball(0xc8683a, 0, 1, 0, 1.25, 0.95, 0.9, 20); for (let k = 0; k < 9; k++) { const a = 0.25 + k * 0.33; b.box(0xe8b088, Math.cos(a) * 0.78, 1 + Math.sin(a) * 0.72, 0.86, 0.22, 0.22, 0.1, 0, 0, a); }
    b.box(0x241008, 0, 1.15, 0.86, 1.05, 0.6, 0.14); b.cyl(0x6a6a78, -0.7, 2.2, -0.2, 0.2, 0.9, 1, 10); b.box(0x3a9a4a, -1.05, 1.15, 0.9, 0.22, 0.5, 0.1); b.box(0xffffff, -1.28, 1.15, 0.9, 0.22, 0.5, 0.1); b.box(0xd8382a, -1.51, 1.15, 0.9, 0.22, 0.5, 0.1);
    const fire = new Bag().ball(0xff6a1a, -0.15, 0, 0, 0.3, 0.8, 0.3).ball(0xffd04a, 0.18, -0.02, 0.04, 0.2, 1, 0.3).mesh(GLOW, { cast: false });
    fire.position.set(0, 1.05, 0.95);
    return { part: fire, anim: (m, t, on) => m.scale.set(1, on ? 1 + Math.sin(t * 19) * 0.2 : 0.4, 1), smoke: [-0.7, 2.7, -0.2], puff: 0xe8e8f0 };
  },
  mixer(b) {
    b.box(0x58c8c0, 0, 0.35, 0, 2.3, 0.7, 1.7); b.box(0xffffff, 0, 0.72, 0, 2.4, 0.08, 1.8); b.box(0x58c8c0, -0.8, 1.5, -0.35, 0.5, 1.5, 0.5); b.box(0x58c8c0, -0.3, 2.3, -0.35, 1.5, 0.42, 0.55); b.ball(0xffffff, 0.42, 2.3, -0.35, 0.32);
    b.cyl(0xff8ab0, 0.25, 1.2, 0, 0.5, 0.88, 1.45, 20); b.ring(0xffffff, 0.25, 1.65, 0, 0.74, 0.08); b.cyl(0xffc0d4, 0.25, 1.62, 0, 0.66, 0.03, 1, 20);
    for (const x of [-0.6, -0.3, 0]) b.ball(0xffe258, x, 0.4, 0.88, 0.09);
    const w = new Bag().cyl(0xd8d8e4, 0, 0.35, 0, 0.06, 0.8, 1, 8).ring(0xd8d8e4, 0, -0.1, 0, 0.3, 0.14, 0).ring(0xd8d8e4, 0, -0.1, 0, 0.3, 0.14, 0, Math.PI / 2).mesh();
    w.position.set(0.25, 1.75, 0);
    return { part: w, anim: (m, t, on) => { m.rotation.y = on ? t * 14 : 0; m.position.x = 0.25 + (on ? Math.sin(t * 9) * 0.1 : 0); }, smoke: [0.25, 1.9, 0], puff: 0xffe0ec };
  },
  mill(b) {
    b.cyl(0xe8d8b8, 0, 0.9, -0.1, 0.95, 1.8, 0.72, 10); b.cone(0x3a78b8, 0, 2.3, -0.1, 0.95, 1.1, 10); b.box(0x8a5230, 0, 0.5, 0.82, 0.6, 1, 0.12); b.box(0x9a6a3a, 0.9, 0.25, 0.6, 0.7, 0.5, 0.7); b.ball(0xfffaf0, 0.9, 0.52, 0.6, 0.3, 0.5);
    const h = new Bag();
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; h.box(0x9a6a3a, Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0, 1.4, 0.07, 0.06, 0, 0, a); h.box(0xfffaf0, Math.cos(a) * 0.9 - Math.sin(a) * 0.15, Math.sin(a) * 0.9 + Math.cos(a) * 0.15, 0, 0.95, 0.3, 0.04, 0, 0, a); }
    h.ball(0x8a5230, 0, 0, 0.05, 0.16);
    const m = h.mesh();
    m.position.set(0, 1.75, 0.82);
    return { part: m, anim: (o, t, on, dt) => { o.rotation.z += dt * (on ? 5 : 0.5); }, smoke: [0.9, 0.8, 0.6], puff: 0xffffff };
  },
  press(b) {
    b.box(0x2aa870, 0, 0.35, 0, 2.2, 0.7, 1.6); b.box(0xfff4d0, 0, 0.72, 0, 2.35, 0.08, 1.75); b.cyl(0xffa818, -0.35, 1.5, -0.15, 0.62, 1.45, 1.08, 18); for (const y of [0.9, 2.15]) b.ring(0xd8d8e4, -0.35, y, -0.15, 0.68, 0.1);
    b.box(0x8a90a0, 0.5, 1.5, -0.15, 0.6, 0.14, 0.14); b.cyl(0xffd040, 0.72, 0.98, 0.15, 0.22, 0.42, 1.25, 12); for (const s of [-1, 1]) b.cyl(0x8a90a0, -0.35 + s * 0.75, 1.9, -0.15, 0.06, 2.3, 1, 8); b.box(0x8a90a0, -0.35, 3.05, -0.15, 1.6, 0.14, 0.14);
    const p = new Bag().cyl(0xd8d8e4, 0, 0, 0, 0.58, 0.14, 1, 18).cyl(0x8a90a0, 0, 0.5, 0, 0.09, 0.9, 1, 8).ball(0xe8483a, 0, 1, 0, 0.18).mesh();
    p.position.set(-0.35, 2.35, -0.15);
    return { part: p, anim: (m, t, on) => { m.position.y = on ? 2.05 + Math.abs(Math.sin(t * 5)) * 0.35 : 2.35; m.rotation.y = on ? t * 4 : 0; } };
  },
  ice(b) {
    b.box(0x48a8f0, 0, 0.6, 0, 2.3, 1.2, 1.7); b.box(0xffffff, 0, 1.24, 0, 2.42, 0.1, 1.82); b.box(0xd8f0ff, -0.4, 1.85, -0.2, 1.1, 1.1, 0.9); b.cone(0xffffff, -0.4, 2.75, -0.2, 0.75, 0.7, 12); b.ball(0xe8283c, -0.4, 3.15, -0.2, 0.18);
    for (let k = 0; k < 6; k++) b.box(0xe8f8ff, 0.55 + (k % 2) * 0.35, 1.42 + Math.floor(k / 2) * 0.2, 0.1 - (k % 3) * 0.25, 0.26, 0.26, 0.26, k);
    const c = new Bag().cyl(0xd8d8e4, 0, 0, 0, 0.35, 0.1, 1, 16, Math.PI / 2).box(0x607890, 0, 0.12, 0.07, 0.08, 0.5, 0.05).ball(0xe8483a, 0, 0.36, 0.1, 0.09).mesh();
    c.position.set(-0.4, 1.85, 0.32);
    return { part: c, anim: (m, t, on) => { m.rotation.z = on ? -t * 9 : 0; }, smoke: [0.6, 1.9, 0], puff: 0xd8f4ff };
  },
  stove(b) {
    b.box(0x4a4a58, 0, 0.65, 0, 2.2, 1.3, 1.6); b.box(0x2a2a34, 0, 1.34, 0, 2.34, 0.1, 1.74); b.box(0x2a2a34, 0, 0.6, 0.82, 1.3, 0.75, 0.06); b.cyl(0x4a4a58, -0.85, 2.3, -0.4, 0.17, 2, 1, 10);
    b.cyl(0xc8d0dc, 0.2, 1.75, 0, 0.62, 0.75, 1.06, 20); b.ring(0xe8eef8, 0.2, 2.12, 0, 0.66, 0.09); b.cyl(0x6a3418, 0.2, 2.09, 0, 0.6, 0.03, 1, 20); b.ring(0x8a90a0, 0.9, 1.9, 0, 0.18, 0.3, 0);
    const fire = new Bag(); for (let k = 0; k < 4; k++) fire.cone(k % 2 ? 0xffd04a : 0xff6a1a, -0.4 + k * 0.27, 0.05 + (k % 2) * 0.05, 0, 0.17, 0.5, 6); const m = fire.mesh(GLOW, { cast: false }); m.position.set(0, 0.55, 0.88);
    return { part: m, anim: (o, t, on) => o.scale.set(1, on ? 1 + Math.sin(t * 15) * 0.25 : 0.35, 1), smoke: [0.2, 2.3, 0], puff: 0xffffff };
  },
  candy(b) {
    b.box(0xff5aa0, 0, 0.55, 0, 2.2, 1.1, 1.6); b.box(0xffffff, 0, 1.14, 0, 2.32, 0.1, 1.72); b.ring(0xffd23a, 0, 1.25, 0, 0.62, 0.22);
    b.ball(0xbfe8ff, 0, 2.05, 0, 0.85, 1, 1, 18); b.cone(0xff5aa0, 0, 3.15, 0, 0.5, 0.5, 14); b.ball(0xffd23a, 0, 3.48, 0, 0.15);
    for (let k = 0; k < 5; k++) b.box(k % 2 ? 0xffffff : 0x58c8f0, -0.8 + k * 0.4, 0.55, 0.82, 0.22, 0.9, 0.05, 0, 0, 0.35);
    const s = new Bag(); for (let k = 0; k < 14; k++) { const a = k * 2.4; const r = 0.35 + (k % 3) * 0.2; s.ball([0xff3a80, 0x38d070, 0xffb820, 0x9a6aff][k % 4], Math.cos(a) * r, -0.4 + (k % 5) * 0.2, Math.sin(a) * r + 0.25, 0.17); } const m = s.mesh(GLOW, { cast: false }); m.position.set(0, 2.05, 0.55); m.scale.setScalar(0.8);
    return { part: m, anim: (o, t, on) => { o.rotation.z = on ? t * 3 : Math.sin(t) * 0.1; }, smoke: [0, 3.4, 0], puff: 0xffc8e4 };
  },
  jelly(b) {
    b.box(0x38b870, 0, 0.55, 0, 2.2, 1.1, 1.6); b.box(0xffffff, 0, 1.14, 0, 2.32, 0.1, 1.72); b.cyl(0x9affc8, -0.25, 1.9, 0, 0.6, 1.4, 1.25, 18); b.cyl(0xd8382a, -0.25, 2.72, 0, 0.55, 0.22, 1, 18); b.box(0x8a90a0, 0.6, 1.9, 0, 0.9, 0.14, 0.14); b.cyl(0x8a90a0, 1, 1.6, 0.1, 0.14, 0.5, 0.7, 8);
    const s = new Bag(); for (let k = 0; k < 5; k++) s.itemAt(k % 2 ? 'gummy' : 'strawberry', Math.cos(k * 1.26) * 0.3, k * 0.17 - 0.4, Math.sin(k * 1.26) * 0.25 + 0.5, 0.7); const m = s.mesh(); m.position.set(-0.25, 1.9, 0.25);
    return { part: m, anim: (o, t, on) => { o.position.y = 1.9 + (on ? Math.sin(t * 8) * 0.08 : 0); o.rotation.y = on ? Math.sin(t * 3) * 0.4 : 0; } };
  },
  spinner(b) {
    b.box(0x8a78e8, 0, 0.5, 0, 2.2, 1, 1.6); b.cyl(0xd0c8ff, 0, 1.35, 0, 0.75, 0.7, 1.35, 22); b.ring(0xffffff, 0, 1.7, 0, 1.02, 0.07); b.cyl(0x8a90a0, 0, 1.75, 0, 0.14, 0.35, 1, 10); for (let k = -2; k <= 2; k++) b.ball(0xffe258, k * 0.35, 0.65, 0.82, 0.08);
    const s = new Bag(); for (let k = 0; k < 9; k++) { const a = k * 0.7; s.ball(k % 2 ? 0xff9ad0 : 0xffc0e4, Math.cos(a) * 0.55, (k % 3) * 0.14, Math.sin(a) * 0.55, 0.24); } const m = s.mesh(); m.position.set(0, 1.8, 0);
    return { part: m, anim: (o, t, on, dt) => { o.rotation.y += dt * (on ? 9 : 0.4); o.scale.setScalar(on ? 1 : 0.55); } };
  },
  rocket(b, g) {
    b.cyl(0xc8d0e8, 0, 0.25, 0, 1.25, 0.5, 0.92, 20); b.cyl(0xf4f6ff, 0, 1.4, 0, 0.95, 1.9, 0.88, 20); b.cone(0xe8485a, 0, 3, 0, 0.9, 1.3, 20); for (const s of [-1, 1]) { b.box(0xe8485a, s * 1.05, 0.9, 0, 0.45, 1.2, 0.18, 0, 0, s * 0.35); }
    b.ring(0x8a48e8, 0, 1.4, 0.9, 0.48, 0.18, 0); g.cyl(0x201848, 0, 1.4, 0.88, 0.45, 0.1, 1, 18, Math.PI / 2);
    const s = new Bag(); for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; s.ball(k % 2 ? 0xffb040 : 0x60e8ff, Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0, 0.13, 1, 0.3); } const m = s.mesh(GLOW, { cast: false }); m.position.set(0, 1.4, 0.98);
    return { part: m, anim: (o, t, on, dt) => { o.rotation.z += dt * (on ? 7 : 0.3); o.scale.setScalar(on ? 1 : 0.5); }, smoke: [0, 3.7, 0], puff: 0xb8c8ff };
  },
};

export class BakeryWorld {
  constructor(scene, bakery, quality, chefKind, base) {
    this.scene = scene;
    this.b = bakery;
    this.quality = quality;
    this.base = base;
    this.theme = THEMES[bakery.level.theme];
    this.root = new THREE.Group();
    scene.add(this.root);
    this.pops = [];
    this.spinners = [];
    this.parts = []; // toggled by what is built: {obj, needs}
    this.flying = [];
    this._light();
    this._ground();
    this._scenery();
    this._counter();
    this._sources();
    this._machines();
    this._extras();
    this._people(chefKind);
    this._pads();
    this.sparkles = new Particles(this.root, 420, { size: 0.26, gravity: 9 });
    this.smoke = new Particles(this.root, 90, { size: 1, gravity: -0.4, opacity: 0.45 });
    this._weather();
    this.syncUnlocked(true);
  }

  _add(mesh) { this.root.add(mesh); return mesh; }

  _light() {
    const t = this.theme;
    this.skyDome = makeSkyDome(t.sky);
    this.root.add(this.skyDome);
    this.scene.fog = new THREE.Fog(new THREE.Color(t.sky.horizon), 48, 110);
    this.scene.background = new THREE.Color(t.sky.horizon);
    this.root.add(new THREE.HemisphereLight(t.hemi[0], t.hemi[1], t.hemi[2]));
    this.sun = makeSun(this.root, t.sky, { lite: this.quality.low, span: 22 });
  }

  _ground() {
    const t = this.theme;
    const tex = (rx, ry, o) => mottle(rx, ry, o);
    const plane = (w, d, color, x, z, y, map) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color, map: map ?? null }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, y, z);
      m.receiveShadow = true;
      return this._add(m);
    };
    const ground = tex(14, 14, { base: 232, vary: 60 });
    if (t.island) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(18, 13, 3, 48), new THREE.MeshLambertMaterial({ color: t.ground, map: ground }));
      disc.position.set(0, -1.52, 2);
      disc.receiveShadow = true;
      this._add(disc);
      const under = new Bag().cyl(t.path, 0, -5.4, 2, 13, 4.8, 1, 24, Math.PI).cone(t.plank, 0, -10, 2, 9, 5, 12, Math.PI);
      this._add(under.mesh(LIT, { cast: false }));
    } else plane(130, t.sky.horizon && this.b.level.theme === 'beach' ? 36 : 90, t.ground, 0, this.b.level.theme === 'beach' ? 5.2 : 2, -0.02, ground);
    const b = new Bag();
    const flat = (color, x, z, y, r, sx = 1) => b.cyl(color, x, y - 0.01, z, r, 0.02, 1, 12).parts.at(-1);
    for (let i = 0; i < 60; i++) { const x = -16 + rnd(i) * 32; const z = -1 + rnd(i + 1) * 17; if (t.island && Math.hypot(x, z - 2) > 16) continue; flat(t.patch[i % 3], x, z, 0.004 + (i % 7) * 0.0004, 0.5 + rnd(i + 2) * 1.4); }
    // tufts and little stones so the ground is never one flat colour
    for (let i = 0; i < 260; i++) {
      const x = -12.4 + rnd(i + 40) * 24.8; const z = -0.2 + rnd(i + 80) * 14.4;
      if (i % 9 === 0) b.ball(0xd8d0c0, x, 0.02, z, 0.09 + rnd(i) * 0.1, 0.5, 1, 6);
      else if (!t.snowy && this.b.level.theme !== 'beach' && this.b.level.theme !== 'space') for (let k = -1; k <= 1; k++) b.cone(new THREE.Color(t.ground).offsetHSL(0, 0, -0.07 + k * 0.02), x + k * 0.1, 0.13, z, 0.06, 0.3 - Math.abs(k) * 0.08, 4, 0, 0, -k * 0.35);
    }
    this._add(b.mesh(LIT, { cast: false, receive: true }));
    // the shop floor
    const floor = tex(10, 3, { base: 235, vary: 45, speck: 30 });
    plane(BOUNDS.x1 - BOUNDS.x0, 6.4, t.floor, 0, -3.6, 0.02, floor);
    const p = new Bag();
    if (t.checker) for (let x = 0; x < 16; x++) for (let z = 0; z < 4; z++) { if ((x + z) % 2) p.box(t.checker, BOUNDS.x0 + 0.775 + x * 1.55, 0.016, -6 + z * 1.6, 1.55, 0.012, 1.6); }
    else for (let x = BOUNDS.x0 + 1.5; x < BOUNDS.x1; x += 1.5) p.box(t.plank, x, 0.018, -3.6, 0.06, 0.012, 6.4);
    p.box(t.plank, 0, 0.05, -0.38, BOUNDS.x1 - BOUNDS.x0, 0.1, 0.2);
    // the street the guests walk along, and the path to the fields
    p.box(t.path, 0, 0.004, -9.6, 44, 0.018, 3.4);
    for (let x = -20; x < 21; x += 1.1) for (const z of [-11.35, -7.85]) p.box(0xe0d4c0, x, 0.07, z, 0.95, 0.14, 0.26);
    for (let i = 0; i < 16; i++) p.cyl(t.path, Math.sin(i) * 0.25, 0.012, 0.2 + i * 0.82, 0.75 + rnd(i) * 0.25, 0.012, 1, 10);
    this._add(p.mesh(LIT, { cast: false, receive: true }));
  }

  _scenery() {
    const b = new Bag();
    const g = new Bag();
    const ctx = { root: this.root, spin: (obj, fn) => { this.root.add(obj); this.spinners.push(fn); fn(0); } };
    SCENERY[this.b.level.theme](b, g, ctx);
    // a fence with posts round the yard
    const t = this.theme;
    for (const s of [-1, 1]) {
      for (let z = -0.6; z <= 13.4; z += 1.4) { b.box(t.fence, s * 12.65, 0.4, z, 0.14, 0.8, 0.14); b.ball(t.fence, s * 12.65, 0.84, z, 0.1); }
      for (const y of [0.3, 0.6]) b.box(t.fence, s * 12.65, y, 6.4, 0.07, 0.09, 14);
    }
    for (let x = -12.6; x <= 12.7; x += 1.4) { b.box(t.fence, x, 0.35, 13.7, 0.14, 0.7, 0.14); b.ball(t.fence, x, 0.74, 13.7, 0.1); }
    for (const y of [0.26, 0.52]) b.box(t.fence, 0, y, 13.7, 25.3, 0.08, 0.07);
    this._add(b.mesh(LIT, { cast: true, receive: true }));
    this._add(g.mesh(GLOW, { cast: false }));
  }

  _counter() {
    const t = this.theme;
    const b = new Bag();
    const n = 10;
    const w = COUNTER.w;
    for (let i = 0; i < n; i++) b.box(i % 2 ? 0xffffff : t.stripe, -w / 2 + (i + 0.5) * (w / n), 0.5, COUNTER.z, w / n, 1, 1.1);
    b.box(0xc98a4a, 0, 1.06, COUNTER.z, w + 0.25, 0.14, 1.34);
    // the awning on two posts: high enough to keep the plates in view
    for (const s of [-1, 1]) b.cyl(0x8a5a38, s * 2.75, 1.7, COUNTER.z - 0.5, 0.09, 3.4, 1, 8);
    for (let i = 0; i < 12; i++) { const x = -2.75 + i * 0.5; const c = i % 2 ? 0xffffff : t.stripe; b.box(c, x, 3.45, COUNTER.z - 0.45, 0.5, 0.12, 1.1, 0, 0.32); b.ball(c, x, 3.26, COUNTER.z + 0.08, 0.25, 0.8, 0.25); }
    b.box(0x3fa86a, w / 2 - 0.5, 1.34, COUNTER.z, 0.62, 0.42, 0.5); b.box(0xf2f2f2, w / 2 - 0.5, 1.64, COUNTER.z - 0.14, 0.5, 0.2, 0.12); b.box(0x2a2a30, w / 2 - 0.5, 1.64, COUNTER.z - 0.07, 0.34, 0.12, 0.02);
    this._add(b.mesh(LIT, { cast: true, receive: true }));
    // floor marks: where plates go, where the coins wait, the return basket
    const marks = new Bag();
    const ring = (x, z, r, c) => marks.ring(c, x, 0.05, z, r, 0.07);
    if (!this.b.level.service) ring(COUNTER_ZONE.x, COUNTER_ZONE.z, 1.15, 0xffffff);
    ring(CASH_ZONE.x, CASH_ZONE.z, 0.95, 0xffd23a);
    this._add(marks.mesh(GLOW, { cast: false }));
    const bin = new Bag();
    bin.cyl(0xb8824a, BIN.x, 0.25, BIN.z, 0.42, 0.5, 1.25, 14); bin.ring(0x8a5a2a, BIN.x, 0.5, BIN.z, 0.52, 0.13); bin.ring(0x8a5a2a, BIN.x, 0.24, BIN.z, 0.47, 0.07); bin.cyl(0x5a3a1a, BIN.x, 0.49, BIN.z, 0.46, 0.02, 1, 14);
    for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.283; bin.cone(0x58c858, BIN.x + Math.cos(a) * 0.2, 0.75, BIN.z + Math.sin(a) * 0.2, 0.09, 0.2, 5, Math.PI); }
    this._add(bin.mesh());
    // plates waiting on the counter, coins in the pile
    this.counterItems = new Items(this.root, 18, 0.72, (m, i) => m.position.set(-2.2 + (i % 9) * 0.46, 1.13, COUNTER.z + (i < 9 ? 0.3 : -0.18)));
    const coinGeo = new Bag().cyl(0xffc93c, 0, 0.03, 0, 0.17, 0.06, 1, 14).cyl(0xffe58a, 0, 0.062, 0, 0.1, 0.006, 1, 12).geometry();
    this.coins = new THREE.InstancedMesh(coinGeo, LIT, 60);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 60; i++) { const col = i % 6; m4.makeTranslation(CASH_ZONE.x - 0.34 + (col % 3) * 0.34, Math.floor(i / 6) * 0.065, CASH_ZONE.z + (col < 3 ? -0.17 : 0.2)); this.coins.setMatrixAt(i, m4); }
    this.coins.count = 0;
    this.coins.castShadow = true;
    this._add(this.coins);
  }

  _sources() {
    this.plotModels = this.b.plots.map((pl, i) => {
      const spot = SPOTS[pl.item] ?? SPOTS.pumpkin;
      const g = new THREE.Group();
      g.position.set(pl.x, 0, pl.z);
      const base = new Bag();
      spot.base(base);
      g.add(base.mesh(LIT, { cast: true, receive: true }));
      const fb = new Bag();
      spot.fruit(fb);
      const fruit = fb.mesh();
      g.add(fruit);
      if (pl.item !== 'milk' && pl.item !== 'egg' && pl.item !== 'water') g.rotation.y = (rnd(i) - 0.5) * 1.2;
      this._add(g);
      return { g, fruit };
    });
    // a wooden border and a sign per field
    this.fields = this.b.layout.sources.map((s) => {
      const b = new Bag();
      const w = s.cols * 1.45 + 0.4;
      const d = s.rows * 1.45 + 0.4;
      for (const sz of [-1, 1]) b.box(0xb88858, s.x, 0.09, s.z + (sz * d) / 2, w + 0.16, 0.18, 0.16);
      for (const sx of [-1, 1]) b.box(0xb88858, s.x + (sx * w) / 2, 0.09, s.z, 0.16, 0.18, d);
      b.cyl(0x8a5a30, s.x - w / 2, 0.55, s.z - d / 2, 0.07, 1.1, 1, 6); b.box(0xf4e0b8, s.x - w / 2, 1.25, s.z - d / 2, 0.85, 0.75, 0.08);
      b.itemAt(s.item, s.x - w / 2, 1.0, s.z - d / 2 + 0.14, 0.95);
      const m = this._add(b.mesh(LIT, { cast: true, receive: true }));
      if (s.needs) this.parts.push({ obj: m, needs: s.needs });
      return m;
    });
  }

  _machines() {
    this.machineModels = this.b.machines.map((m) => {
      const g = new THREE.Group();
      g.position.set(m.x, 0, m.z);
      const b = new Bag();
      const glow = new Bag();
      const made = (MACHINE[m.look] ?? MACHINE.oven)(b, glow);
      g.add(b.mesh(LIT, { cast: true, receive: true }));
      if (glow.parts.length) g.add(glow.mesh(GLOW, { cast: false }));
      g.add(made.part);
      // the table where the finished plates wait, and the basket where the ingredients go
      const sx = m.shelf.x - m.x;
      const sz = m.shelf.z - m.z;
      const t = new Bag();
      t.box(0xd8a060, sx, 0.62, sz, 1.3, 0.1, 1.2); for (const x of [-0.55, 0.55]) for (const z of [-0.5, 0.5]) t.box(0x9a6a3a, sx + x, 0.31, sz + z, 0.1, 0.62, 0.1);
      t.box(0xfff3d6, sx, 0.69, sz, 1.38, 0.04, 1.28); t.box(this.theme.stripe, sx, 0.712, sz, 1.1, 0.01, 1);
      t.box(0xb07a42, 0, 0.05, 1.55, 1.7, 0.1, 0.8); for (const x of [-0.85, 0.85]) t.box(0xb07a42, x, 0.2, 1.55, 0.09, 0.32, 0.8); t.box(0xb07a42, 0, 0.2, 1.18, 1.7, 0.32, 0.09); t.box(0x8a5a2a, 0, 0.16, 1.93, 1.7, 0.22, 0.09);
      g.add(t.mesh(LIT, { cast: true, receive: true }));
      const marks = new Bag().ring(0xffffff, 0, 0.05, 2.1, 1.05, 0.05);
      marks.ring(0xfff0a0, sx, 0.05, sz, 1.05, 0.05);
      g.add(marks.mesh(GLOW, { cast: false }));
      this._add(g);
      const kinds = Object.keys(m.in);
      const waiting = new Items(g, kinds.length * 8, 0.5, (o, i) => {
        const col = Math.floor(i / 8);
        const k = i % 8;
        const width = 1.5 / kinds.length;
        o.position.set(-0.75 + col * width + width / 2 + ((k % 2) - 0.5) * width * 0.4, 0.14 + Math.floor(k / 4) * 0.24, 1.4 + (Math.floor(k / 2) % 2) * 0.34);
      });
      const ready = new Items(g, 12, 0.62, (o, i) => o.position.set(sx - 0.36 + (i % 3) * 0.36, 0.72 + Math.floor(i / 6) * 0.26, sz - 0.22 + Math.floor((i % 6) / 3) * 0.44));
      return { g, ...made, waiting, ready, kinds, wasNeeds: m.needs, puffT: 0 };
    });
    this.b.machines.forEach((m, i) => { if (m.needs) this.parts.push({ obj: this.machineModels[i].g, needs: m.needs }); });
  }

  _extras() {
    const L = this.b.level;
    const t = this.theme;
    const part = (bag, needs, glow) => {
      const g = new THREE.Group();
      g.add(bag.mesh(LIT, { cast: true, receive: true }));
      if (glow) g.add(glow.mesh(GLOW, { cast: false }));
      this._add(g);
      if (needs) this.parts.push({ obj: g, needs });
      return g;
    };
    // the chute: a funnel and a wooden slide to the first oven
    if (L.chute) {
      const pos = this.b.chutePos;
      const o = this.b.machines.find((m) => m.id === L.chute.to);
      this.chuteFrom = new V(pos.x, 1, pos.z);
      this.chuteTo = new V(o.input.x + 0.4, 0.4, o.input.z + 0.1);
      const b = new Bag();
      b.box(0x8a5a2a, pos.x, 0.9, pos.z, 1.2, 0.12, 1.2); for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) b.box(0xc28a4a, pos.x + x, 0.45, pos.z + z, 0.12, 0.9, 0.12);
      b.cyl(0xe8a25a, pos.x, 1.22, pos.z, 0.5, 0.5, 1.5, 14); b.ring(0x8a5a2a, pos.x, 1.47, pos.z, 0.76, 0.1);
      const dir = this.chuteTo.clone().sub(this.chuteFrom);
      const len = dir.length();
      const yaw = Math.atan2(dir.x, dir.z);
      const pitch = -Math.asin(dir.y / len);
      const mid = this.chuteFrom.clone().lerp(this.chuteTo, 0.5);
      const slide = new THREE.Group();
      slide.add(new Bag().box(0xc28a4a, 0, 0, 0, 0.6, 0.08, len).box(0x8a5a2a, -0.33, 0.1, 0, 0.07, 0.18, len).box(0x8a5a2a, 0.33, 0.1, 0, 0.07, 0.18, len).mesh());
      slide.position.copy(mid);
      slide.rotation.set(pitch, yaw, 0, 'YXZ');
      const g = part(b, L.chute.needs);
      g.add(slide);
      this.chuteItems = new Items(this.root, 12, 0.6, () => {});
    }
    // conveyors
    this.belts = (L.belts ?? []).map((belt) => {
      const from = this.b.machines.find((m) => m.id === belt.from);
      const tos = belt.to === 'counter' ? [{ id: 'counter', x: COUNTER.x + (from.x < 0 ? -1.6 : 1.6), z: COUNTER.z + 0.2, y: 1.2 }] : belt.to.map((id) => { const m = this.b.machines.find((x) => x.id === id); return { id, x: m.input.x, z: m.input.z - 0.5, y: 0.6, m }; });
      return tos.map((to) => {
        const a = new V(from.shelf.x, 0.95, from.shelf.z);
        const z = new V(to.x, to.y, to.z);
        const len = a.distanceTo(z);
        const group = new THREE.Group();
        const rail = new Bag().box(0x404858, 0, -0.12, 0, 0.62, 0.1, len).box(0x8a90a0, -0.33, -0.05, 0, 0.08, 0.16, len).box(0x8a90a0, 0.33, -0.05, 0, 0.08, 0.16, len).mesh();
        group.add(rail);
        const slats = [];
        for (let k = 0; k < Math.floor(len / 0.5); k++) { const s = new Bag().box(0xffc23a, 0, -0.06, 0, 0.5, 0.03, 0.14).mesh(LIT, { cast: false }); group.add(s); slats.push(s); }
        group.position.copy(a.clone().lerp(z, 0.5));
        group.lookAt(z);
        this._add(group);
        const needs = [belt.needs, from.needs, to.m?.needs].filter(Boolean);
        this.parts.push({ obj: group, needs });
        this.spinners.push((time) => slats.forEach((s, k) => { s.position.z = -len / 2 + ((k * 0.5 + time * 0.8) % (slats.length * 0.5)); }));
        return { from: from.id, to: to.id, a, z };
      });
    }).flat();
    this.beltItems = new Items(this.root, 10, 0.55, () => {});
    // the delivery van (a scooter, a balloon or a rocket, by the shop's world)
    if (L.cart) {
      const b = new Bag();
      const glow = new Bag();
      const body = this.theme.stripe;
      if (L.theme === 'sky') { b.ball(0xff8a6a, 0, 3.3, 0, 1.3, 1.15, 1, 18); b.ring(0xffffff, 0, 3.3, 0, 1.3, 0.07); b.box(0x9a6a3a, 0, 0.75, 0, 1.6, 0.9, 1.3); b.box(0xc89858, 0, 1.22, 0, 1.75, 0.1, 1.45); for (const x of [-0.65, 0.65]) b.cyl(0x6a4a2a, x, 1.9, 0, 0.03, 1.5, 1, 5, 0, 0, -x * 0.35); } else if (L.theme === 'space') { b.ball(0xf4f6ff, 0, 1, 0, 0.9, 0.85, 1.6, 18); b.cone(0xe8485a, 0, 1, -1.7, 0.6, 0.9, 14, -Math.PI / 2); for (const x of [-1, 1]) b.box(0xe8485a, x, 0.75, 0.6, 0.8, 0.14, 0.9, x * 0.3); glow.ball(0x68d8ff, 0, 1.45, -0.7, 0.42, 0.8, 1); glow.cone(0xffa040, 0, 1, 1.75, 0.4, 0.8, 10, Math.PI / 2); } else if (L.theme === 'rain') { for (const z of [-0.8, 0.8]) { b.cyl(0x202028, 0, 0.42, z, 0.42, 0.22, 1, 16, 0, 0, Math.PI / 2); b.cyl(0xc8ccd8, 0, 0.42, z, 0.18, 0.25, 1, 10, 0, 0, Math.PI / 2); } b.box(body, 0, 0.7, 0, 0.55, 0.35, 1.5); b.box(body, 0, 1.05, -0.75, 0.5, 0.75, 0.25, 0, -0.25); b.box(0x303038, 0, 0.95, 0.15, 0.42, 0.16, 0.7); b.box(0xffffff, 0, 1.35, 0.85, 0.85, 0.75, 0.7); b.box(body, 0, 1.75, 0.85, 0.9, 0.1, 0.75); glow.ball(0xfff4a0, 0, 1.3, -0.95, 0.13); } else {
        b.box(body, 0, 1.05, 0.35, 1.7, 1.2, 1.9); b.box(0xfffaf0, 0, 1.72, 0.35, 1.8, 0.14, 2); b.box(0xfff4d8, 0, 0.88, -0.95, 1.6, 0.85, 0.75); b.box(0x8ad0ff, 0, 1.4, -0.95, 1.4, 0.4, 0.68); b.box(0xfff4d8, 0, 1.65, -0.95, 1.6, 0.1, 0.75); b.box(0xffffff, 0, 1.05, 1.32, 1.1, 0.7, 0.04);
        for (const x of [-0.88, 0.88]) for (const z of [-0.85, 0.85]) { b.cyl(0x24242c, x, 0.38, z, 0.38, 0.28, 1, 16, 0, 0, Math.PI / 2); b.cyl(0xd8dce8, x * 1.02, 0.38, z, 0.17, 0.29, 1, 10, 0, 0, Math.PI / 2); }
        for (const x of [-0.5, 0.5]) glow.ball(0xfff4a0, x, 0.75, -1.34, 0.12);
      }
      this.cartModel = part(b, L.cart.needs, glow);
      this.cartModel.position.set(CART_ZONE.x + 0.5, 0, CART_ZONE.z - 0.7);
      this.cartX = 9;
    }
    // watered flowers
    if (L.boost) {
      const at = L.boost;
      const b = new Bag();
      b.cyl(0x7a5030, at.x, 0.06, at.z, 0.95, 0.14, 1, 20); b.ring(0xb8824a, at.x, 0.14, at.z, 0.95, 0.12);
      part(b, null);
      const f = new Bag();
      for (let k = 0; k < 14; k++) { const a = k * 2.4; const r = 0.15 + (k % 4) * 0.18; const x = Math.cos(a) * r; const z = Math.sin(a) * r; const c = [0xff5a8a, 0xffd23a, 0xb878ff, 0xffffff][k % 4]; f.cyl(0x3a8a3a, x, 0.28, z, 0.022, 0.4, 1, 5); for (let q = 0; q < 5; q++) f.ball(c, x + Math.cos(q * 1.26) * 0.09, 0.5, z + Math.sin(q * 1.26) * 0.09, 0.07, 0.5, 1, 6); f.ball(0xf29a1e, x, 0.52, z, 0.05); }
      this.flowers = f.mesh();
      this.flowers.position.set(at.x, 0, at.z);
      this.flowers.geometry.translate(0, 0, 0);
      this._add(this.flowers);
    }
    // speed lanes: arrows running along the floor
    for (const s of L.speeds ?? []) {
      const g = new THREE.Group();
      g.position.set(s.x, 0.05, s.z);
      const along = s.d >= s.w;
      g.add(new Bag().box(0x5ac8f0, 0, 0, 0, s.w, 0.02, s.d).mesh(LIT, { cast: false, receive: true }));
      const len = along ? s.d : s.w;
      const arrows = [];
      for (let k = 0; k < Math.floor(len / 1.1); k++) { const a = new Bag(); for (const sx of [-1, 1]) a.box(0xffffff, sx * 0.24, 0.04, 0, 0.62, 0.02, 0.18, sx * 0.65); const m = a.mesh(GLOW, { cast: false }); if (!along) m.rotation.y = -Math.PI / 2; g.add(m); arrows.push(m); }
      this._add(g);
      if (s.needs) this.parts.push({ obj: g, needs: s.needs });
      this.spinners.push((time) => arrows.forEach((m, k) => { const v = len / 2 - ((k * 1.1 + time * 2.2) % (arrows.length * 1.1)); if (along) m.position.z = v; else m.position.x = v; }));
    }
    // wind swirls / teleport doors
    for (const w of L.warps ?? []) {
      for (const at of [w.a, w.b]) {
        const g = new THREE.Group();
        g.position.set(at.x, 0, at.z);
        g.add(new Bag().cyl(0x6a58c8, 0, 0.05, 0, 0.85, 0.1, 1, 24).mesh());
        const rings = [0, 1, 2].map((k) => { const m = new Bag().ring([0x60f0ff, 0xd8a0ff, 0xffffff][k], 0, 0, 0, 0.7 - k * 0.12, 0.08).mesh(GLOW, { cast: false }); g.add(m); return m; });
        this._add(g);
        this.parts.push({ obj: g, needs: w.needs });
        this.spinners.push((time) => rings.forEach((m, k) => { const u = (time * 0.7 + k / 3) % 1; m.position.y = 0.15 + u * 1.7; m.scale.setScalar(1 - u * 0.5); }));
      }
    }
    // tables where guests sit (café)
    for (const tb of this.b.tables) {
      const b = new Bag();
      b.cyl(0xfff4e8, tb.x, 0.76, tb.z, 0.72, 0.09, 1, 22); b.ring(t.stripe, tb.x, 0.8, tb.z, 0.72, 0.07); b.cyl(0x8a5a38, tb.x, 0.38, tb.z, 0.09, 0.76, 1, 8); b.cyl(0x8a5a38, tb.x, 0.04, tb.z, 0.4, 0.08, 1, 14);
      b.cyl(0xc89058, tb.x, 0.32, tb.z - 0.9, 0.34, 0.1, 1, 14); b.cyl(0x8a5a38, tb.x, 0.16, tb.z - 0.9, 0.07, 0.3, 1, 8);
      b.cyl(0x58c8f0, tb.x + 0.4, 0.9, tb.z - 0.25, 0.07, 0.18, 1.3, 8); b.ball(0xff5a8a, tb.x + 0.4, 1.07, tb.z - 0.25, 0.09);
      part(b, tb.needs);
    }
    this.tableItems = this.b.tables.map((tb) => new Items(this.root, 2, 0.75, (m, i) => m.position.set(tb.x - 0.28 + i * 0.5, 0.81, tb.z - 0.1)));
    // what the decorations and comforts look like
    for (const p of this.b.layout.pads) {
      if (p.tip && !L.service) {
        const b = new Bag();
        for (const [x, z, c] of [[-10.6, -4.6, t.stripe], [-10.9, -1.7, 0x5ab0ff]]) { b.cyl(0xc98a4a, x, 0.75, z, 0.62, 0.08, 1, 18); b.cyl(0x8a5a2a, x, 0.37, z, 0.07, 0.75, 1, 8); for (const s of [-1, 1]) { b.box(0xc98a4a, x + s * 0.95, 0.42, z, 0.45, 0.07, 0.45); b.box(0xc98a4a, x + s * 1.15, 0.68, z, 0.07, 0.5, 0.45); } b.cyl(0xeeeeee, x, 1.5, z, 0.028, 1.6, 1, 6); b.cone(c, x, 2.4, z, 1.05, 0.5, 8); b.itemAt(this.b.machines[0].out, x, 0.8, z, 0.8); }
        part(b, p.id);
      }
      if (p.grow) { const b = new Bag(); for (const x of [-3.9, 3.9]) { b.cyl(0x8a90a0, x, 0.35, 6.2, 0.1, 0.7, 1, 8); b.ball(0x48b8ff, x, 0.78, 6.2, 0.2); } part(b, p.id); this.sprinklers = p.id; }
      if (p.deco) this._deco(p);
    }
  }

  /** The last expansion: lights and something to celebrate. */
  _deco(p) {
    const L = this.b.level;
    const b = new Bag();
    const g = new Bag();
    const cols = [0xffd23a, 0xff7a3a, 0xff4f6a, 0x7adf6a, 0x5ab0ff];
    const posts = [[-12, -0.7], [-6, -0.7], [6, -0.7], [12, -0.7]];
    for (const [x, z] of posts) b.cyl(0x8a5a38, x, 1.9, z, 0.08, 3.8, 1, 8);
    for (const [x0, x1] of [[-12, -6], [6, 12]]) for (let k = 1; k < 12; k++) { const u = k / 12; g.ball(cols[k % 5], x0 + (x1 - x0) * u, 3.7 - Math.sin(u * Math.PI) * 0.55, -0.7, 0.12, 1.25); }
    const grp = new THREE.Group();
    const spin = (mesh, fn) => { grp.add(mesh); this.spinners.push(fn); };
    for (const x of [-11.3, 11.3]) {
      const z = 12.4;
      if (L.theme === 'autumn') { b.cyl(0x8a5a38, x, 1, z, 0.07, 2, 1, 6); g.itemAt('pumpkin', x, 1.9, z, 1.7); } else if (L.theme === 'snow') { for (let k = 0; k < 3; k++) b.cone(0x2a6a48, x, 1.2 + k * 0.7, z, 1.1 - k * 0.25, 1.2, 10); for (let k = 0; k < 16; k++) { const a = k * 2.4; const y = 0.8 + (k / 16) * 2.2; g.ball(cols[k % 5], x + Math.cos(a) * (1.05 - y * 0.27), y, z + Math.sin(a) * (1.05 - y * 0.27), 0.11); } g.itemAt('stardust', x, 3.3, z, 1.8); } else if (L.theme === 'cafe' || L.theme === 'candy') {
        if (L.theme === 'candy') { const w = new Bag(); w.ring(0xff5aa0, 0, 0, 0, 1.7, 0.05, 0); for (let k = 0; k < 8; k++) { const a = k * 0.785; w.box(0xffffff, Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0, 1.7, 0.06, 0.06, 0, 0, a); w.ball(cols[k % 5], Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0, 0.28); } const m = w.mesh(); m.position.set(x, 2.5, z - 0.6); spin(m, (t) => { m.rotation.z = t * 0.5; }); b.box(0x8a48e8, x, 1.2, z - 0.8, 0.2, 2.6, 0.2); } else { b.cyl(0xd8d0c0, x, 0.25, z, 1.1, 0.5, 1, 18); b.cyl(0x48b8ff, x, 0.52, z, 0.9, 0.04, 1, 18); b.cyl(0xd8d0c0, x, 0.9, z, 0.16, 0.9, 1, 8); b.cyl(0xd8d0c0, x, 1.35, z, 0.5, 0.12, 0.8, 14); for (let k = 0; k < 3; k++) { g.ball(cols[k + 2], x - 0.5 + k * 0.5, 2.6 + (k % 2) * 0.4, z - 0.9, 0.34, 1.2); b.cyl(0xffffff, x - 0.5 + k * 0.5, 1.9, z - 0.9, 0.012, 1.2, 1, 4); } }
      } else if (L.theme === 'forest') { for (const [dx, s] of [[0, 1.2], [0.8, 0.7], [-0.6, 0.55]]) { b.cyl(0xfff0dc, x + dx, 0.5 * s, z, 0.2 * s, s, 0.8, 8); g.ball(dx ? 0x80f0d0 : 0xff9ad0, x + dx, s, z, 0.62 * s, 0.6); } } else if (L.theme === 'space') { b.cyl(0x8a90b0, x, 1.2, z, 0.06, 2.4, 1, 6); g.ball(x < 0 ? 0xffa040 : 0x58c8ff, x, 2.7, z, 0.7); g.ring(0xffe8a0, x, 2.7, z, 1.15, 0.07, 1.9, 0.4); } else { b.cyl(0x8a5a38, x, 1.3, z, 0.08, 2.6, 1, 6); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; g.ball(cols[k % 5], x + Math.cos(a) * 0.55, 2.8 + Math.sin(a) * 0.55, z, 0.26); } g.ball(0xfff4a0, x, 2.8, z, 0.3); }
    }
    if (L.theme === 'rain') [0xff5a6a, 0xffa040, 0xffe050, 0x60d868, 0x48a8f8, 0x9a70f0].forEach((c, k) => g.add(new THREE.TorusGeometry(13 - k * 0.45, 0.24, 5, 48, Math.PI), c, 0, -0.5, -13));
    if (L.theme === 'sky') for (let i = 0; i < 4; i++) { const m = new Bag().cone(cols[i + 1], 0, 0, 0, 0.7, 1.3, 4).cone(cols[i], 0, -0.9, 0, 0.7, 0.6, 4, Math.PI).cyl(0xffffff, 0, -2, 0, 0.015, 1.8, 1, 4).mesh(); spin(m, (t) => { m.position.set(-10 + i * 6.6 + Math.sin(t * 0.8 + i) * 1.4, 7 + Math.sin(t * 1.4 + i) * 0.6, -12); m.rotation.z = Math.sin(t + i) * 0.25; }); }
    if (L.theme === 'lantern') { this.fireworks = p.id; b.cyl(0x404858, -11.6, 0.9, 10, 0.5, 1.8, 0.8, 12, 0, 0, -0.5); b.cyl(0x8a5a30, -11.3, 0.45, 10.4, 0.5, 0.25, 1, 14, Math.PI / 2); }
    grp.add(b.mesh(LIT, { cast: true }));
    grp.add(g.mesh(GLOW, { cast: false }));
    this._add(grp);
    this.parts.push({ obj: grp, needs: p.id });
  }

  _people(chefKind) {
    this.chefRoot = new THREE.Group();
    this._add(this.chefRoot);
    this.setChef(chefKind);
    const stack = new THREE.Group();
    stack.position.set(0.66, 0.9, 0.3);
    this.chefRoot.add(stack);
    this.chefStack = this._stack(stack, 15, 0.78);
    // a soft ring under the chef so a child always finds themselves
    const halo = new Bag().ring(0xffffff, 0, 0.07, 0, 0.7, 0.09).mesh(GLOW, { cast: false });
    this.chefRoot.add(halo);
    this.helperModels = new Map();
    this.customerModels = new Map();
  }

  setChef(kind) {
    if (this.chef && this.chefKind === kind) return;
    if (this.chef) this.chefRoot.remove(this.chef.g);
    this.chefKind = kind;
    const girl = kind !== 'boy';
    // the shared figures: the one with short tied hair reads as a girl, the other as a boy (see the project's notes)
    this.chef = new Child(this.chefRoot, {
      base: this.base, girl, height: 2.55, figure: girl ? 'boy' : 'girl', coat: girl ? 0xff7aa8 : 0x3a8ae8, tint: girl ? 0xffd8e4 : 0xd8ecff,
      dress: (child, k) => this._chefHat(child, k, girl),
    });
    if (this.chef.stand) this._chefHat(this.chef, null, girl);
  }

  /** A tall white chef's hat (and a bow for Nour) on the figure's head. */
  _chefHat(child, k, girl) {
    const b = new Bag();
    b.cyl(0xffffff, 0, 0.12, 0, 0.36, 0.26, 1.05, 18);
    b.ring(girl ? 0xff5c8a : 0x3a6ae8, 0, 0.03, 0, 0.37, 0.14);
    for (let i = 0; i < 6; i++) b.ball(0xffffff, Math.cos(i * 1.047) * 0.22, 0.36, Math.sin(i * 1.047) * 0.22, 0.24, 0.85);
    b.ball(0xffffff, 0, 0.46, 0, 0.28, 0.85);
    if (girl) { for (const s of [-1, 1]) b.ball(0xff5c8a, 0.34 + s * 0.09, 0.08, 0.2, 0.11, 0.7, 0.6); b.ball(0xe83a70, 0.34, 0.08, 0.24, 0.055); }
    const hat = b.mesh();
    if (k) {
      // on the head bone: measured from the model so the hat sits on top whatever the file's units are
      child.g.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(child.body);
      const top = box.max.y - child.g.getWorldPosition(new V()).y;
      const headAt = child.head.getWorldPosition(new V()).y - child.g.getWorldPosition(new V()).y;
      const scale = child.head.getWorldScale(new V()).y || 1;
      hat.position.y = Math.max(0.1, (top - headAt - 0.12) / scale);
      hat.scale.setScalar(1.05 / scale);
      child.head.add(hat);
    } else {
      hat.position.y = 2;
      child.stand.add(hat);
    }
  }

  _stack(group, n, scale) {
    const items = new Items(group, n, scale, (m, i) => { m.position.set(0, i * 0.3, 0); m.rotation.y = i * 1.1; });
    return { group, items, scale };
  }

  _pads() {
    this.padModels = new Map();
    for (const p of this.b.layout.pads) {
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);
      const fill = new THREE.Mesh(new THREE.CircleGeometry(0.88, 36), new THREE.MeshBasicMaterial({ color: 0x2fae5a, transparent: true, opacity: 0.6, depthWrite: false }));
      fill.rotation.x = -Math.PI / 2;
      fill.position.y = 0.07;
      const ring = new Bag().ring(0xffffff, 0, 0.09, 0, 1, 0.08).mesh(GLOW, { cast: false });
      const prog = new THREE.Mesh(new THREE.CircleGeometry(0.88, 36, 0, 0.001), new THREE.MeshBasicMaterial({ color: 0xffd23a }));
      prog.rotation.x = -Math.PI / 2;
      prog.position.y = 0.08;
      g.add(fill, ring, prog);
      g.visible = false;
      this._add(g);
      this.padModels.set(p.id, { g, ring, prog, f: 0 });
    }
  }

  _weather() {
    const w = this.theme.weather;
    if (!w) return;
    const n = Math.round(w.n * (this.quality.low ? 0.45 : 1));
    const rain = w.kind === 'rain';
    const geo = w.kind === 'leaf' ? new THREE.CircleGeometry(0.11, 5) : rain ? new THREE.BoxGeometry(0.018, 0.55, 0.018) : new THREE.IcosahedronGeometry(w.kind === 'snow' ? 0.07 : 0.045, 0);
    const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: rain, opacity: rain ? 0.6 : 1 });
    const inst = new THREE.InstancedMesh(geo, mat, n);
    this.drops = [];
    for (let i = 0; i < n; i++) {
      const c = new THREE.Color(w.colors[i % w.colors.length]);
      if (w.kind === 'fire' || w.kind === 'spark') c.multiplyScalar(2.5);
      inst.setColorAt(i, c);
      this.drops.push({ x: (Math.random() - 0.5) * 30, y: Math.random() * 11, z: (Math.random() - 0.5) * 26, s: 0.6 + Math.random() * 0.8, r: Math.random() * 6, w: 0.5 + Math.random() });
    }
    inst.frustumCulled = false;
    this.root.add(inst);
    this.weatherMesh = inst;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._e = new THREE.Euler();
    this._v = new V();
    this._sv = new V();
  }

  _weatherStep(dt, time) {
    if (!this.weatherMesh) return;
    const kind = this.theme.weather.kind;
    const cx = this.b.p.x;
    const cz = this.b.p.z;
    for (let i = 0; i < this.drops.length; i++) {
      const l = this.drops[i];
      let s = l.s;
      if (kind === 'fire' || kind === 'spark' || kind === 'seed') {
        l.y += Math.sin(time * l.w + l.r) * dt * 0.5;
        l.x += Math.sin(time * 0.4 * l.w + l.r) * dt * 0.8;
        l.z += Math.cos(time * 0.3 * l.w + l.r) * dt * 0.6;
        s *= 0.5 + 0.5 * Math.abs(Math.sin(time * 2 * l.w + l.r));
        l.y = Math.max(0.4, Math.min(7, l.y));
      } else {
        l.y -= dt * (kind === 'rain' ? 13 : kind === 'snow' ? 1.1 : 0.8) * l.w;
        l.x += kind === 'rain' ? 0 : Math.sin(time * l.w + l.r) * dt * 0.6;
        if (l.y < 0.05) { l.y = 8 + Math.random() * 4; l.x = (Math.random() - 0.5) * 30 + cx; l.z = (Math.random() - 0.5) * 24 + cz; }
      }
      if (kind === 'leaf') this._e.set(Math.sin(time * 2 + l.r) * 1.2, l.r + time * 0.5, Math.cos(time * 1.7 + l.r));
      else this._e.set(0, 0, 0);
      this._q.setFromEuler(this._e);
      this._v.set(l.x, l.y, l.z);
      this._sv.setScalar(s);
      this._m.compose(this._v, this._q, this._sv);
      this.weatherMesh.setMatrixAt(i, this._m);
    }
    this.weatherMesh.instanceMatrix.needsUpdate = true;
  }

  // ---- changes ------------------------------------------------------------------------------------------------------

  _built(needs) { return !needs || (Array.isArray(needs) ? needs.every((n) => this.b.has(n)) : this.b.has(needs)); }

  /** Shows the parts that are built; with `quiet` (at load) nothing pops. */
  syncUnlocked(quiet = false) {
    for (const p of this.parts) {
      const on = this._built(p.needs);
      if (p.obj.visible === on && p.inited) continue;
      p.inited = true;
      p.obj.visible = on;
      if (on && !quiet) this.pop(p.obj);
    }
  }

  pop(obj) { this.pops.push({ obj, t: 0, y: obj.position.y }); obj.position.y += 4; }

  /** A thing flies in an arc from one hand to another. */
  fly(kind, from, to, y0 = 1.2, y1 = 0.8) {
    let f = this.flying.find((x) => !x.on);
    if (!f) {
      if (this.flying.length >= 24) return;
      f = { m: makeItem(kind, 0.75), a: new V(), b: new V(), t: 0, on: false };
      this._add(f.m);
      this.flying.push(f);
    }
    f.m.geometry = itemGeo(kind);
    f.a.set(from.x, y0, from.z);
    f.b.set(to.x, y1, to.z);
    f.t = 0;
    f.on = true;
    f.m.visible = true;
    f.m.position.copy(f.a);
  }

  // ---- every frame --------------------------------------------------------------------------------------------------

  update(dt, time) {
    const b = this.b;
    b.plots.forEach((pl, i) => {
      const m = this.plotModels[i];
      const open = b.isOpen(pl);
      m.g.visible = open;
      if (!open) return;
      const grow = pl.ripe ? 1 : 1 - Math.max(0, pl.t) / pl.regrow;
      m.fruit.visible = grow > 0.25;
      const s = pl.ripe ? 1 : Math.max(0.05, (grow - 0.25) / 0.75) * 0.8;
      m.fruit.scale.set(1, 1, 1).multiplyScalar(s);
      m.fruit.position.y = pl.ripe ? Math.abs(Math.sin(time * 2 + i)) * 0.04 : 0;
    });
    b.machines.forEach((m, i) => {
      const v = this.machineModels[i];
      if (!b.isOpen(m)) return;
      const kinds = [];
      for (const k of v.kinds) for (let n = 0; n < 8; n++) kinds.push(n < m.have[k] ? k : null);
      v.waiting.show(kinds, dt);
      v.ready.show(repeat(m.out, m.ready), dt);
      v.anim(v.part, time, m.cooking, dt);
      const squash = m.cooking ? 1 + Math.sin(time * 12) * 0.018 : 1;
      v.g.scale.set(2 - squash, squash, 2 - squash);
      v.puffT -= dt;
      if (m.cooking && v.smoke && v.puffT <= 0) {
        v.puffT = 0.22;
        this.smoke.emit(m.x + v.smoke[0], v.smoke[1], m.z + v.smoke[2], (Math.random() - 0.5) * 0.3, 0.9, (Math.random() - 0.5) * 0.3, v.puff, 1.6);
      }
    });
    const stock = [];
    for (const [k, n] of Object.entries(b.stock)) for (let i = 0; i < n; i++) stock.push(k);
    this.counterItems.show(stock, dt);
    this.coins.count = Math.min(60, Math.ceil(b.cash / 2));
    if (this.chuteItems) {
      const roll = b.chuteRoll;
      this.chuteItems.show(roll.slice(0, 12).map((c) => c.item), dt);
      roll.slice(0, 12).forEach((c, i) => {
        const o = this.chuteItems.slots[i].m;
        const u = 1 - Math.max(0, c.t) / 1.1;
        o.position.copy(this.chuteFrom).lerp(this.chuteTo, u);
        o.position.y += 0.12;
        o.rotation.x = u * 9;
      });
    }
    this.beltItems.show(b.beltRoll.slice(0, 10).map((r) => r.item), dt);
    b.beltRoll.slice(0, 10).forEach((r, i) => {
      const belt = this.belts.find((x) => x.from === r.from && x.to === r.to);
      if (belt) this.beltItems.slots[i].m.position.copy(belt.a).lerp(belt.z, Math.min(1, r.t / 1.4));
    });
    b.tables.forEach((tb, i) => this.tableItems[i].show(tb.cust ? repeat(tb.cust.item, tb.cust.got) : [], dt));
    if (this.cartModel) {
      const here = b.cart.state === 'wait';
      this.cartX += ((here ? 0 : 11) - this.cartX) * Math.min(1, dt * 2.5);
      this.cartModel.position.x = CART_ZONE.x + 0.5 + this.cartX;
      this.cartModel.position.y = (b.level.theme === 'sky' || b.level.theme === 'space' ? 0.25 + Math.sin(time * 2.4) * 0.15 : Math.abs(Math.sin(time * 22)) * (this.cartX > 0.3 && this.cartX < 10 ? 0.05 : 0));
    }
    if (this.flowers) {
      const on = b.boostT > 0;
      this.flowers.scale.setScalar(on ? 1.15 + Math.sin(time * 5) * 0.05 : 0.8);
      if (on && Math.random() < dt * 8) this.sparkles.emit(b.level.boost.x + (Math.random() - 0.5) * 1.6, 0.6, b.level.boost.z + (Math.random() - 0.5) * 1.6, 0, 3.5, 0, 0xfff480, 0.8);
    }
    if (this.sprinklers && b.has(this.sprinklers) && Math.random() < dt * 30) { const x = Math.random() < 0.5 ? -3.9 : 3.9; this.sparkles.emit(x, 0.9, 6.2, (Math.random() - 0.5) * 3, 2.5, (Math.random() - 0.5) * 3, 0x9ad8ff, 0.7); }
    if (this.fireworks && b.has(this.fireworks)) {
      this.fwT = (this.fwT ?? 1) - dt;
      if (this.fwT <= 0) { this.fwT = 1.4 + Math.random(); this.sparkles.burst((Math.random() - 0.5) * 24, 6 + Math.random() * 3, -11 - Math.random() * 3, 44, [[0xffd23a, 0xfff0a0], [0xff5a8a, 0xffb0d0], [0x60e0ff, 0xffffff]][Math.floor(Math.random() * 3)]); }
    }
    // people
    const p = b.p;
    this.chefRoot.position.set(p.x, 0, p.z);
    this._turn(this.chefRoot, p.heading, dt);
    if (this.chef.play) this.chef.play(p.moving > 0.1 ? 'Running_A' : this.cheerT > 0 ? 'Cheer' : 'Idle');
    this.cheerT = Math.max(0, (this.cheerT ?? 0) - dt);
    this.chef.update(dt, time);
    this._stackShow(this.chefStack, p, dt, time, p.kind);
    for (const h of b.helpers) {
      let v = this.helperModels.get(h.id);
      if (!v) {
        v = makeAnimal(h.kind, this.theme.stripe, h.hat ?? 0xffffff);
        v.stack = this._stack(new THREE.Group(), 5, 0.75);
        v.stack.group.position.set(0, 0.95, 0.42);
        v.root.add(v.stack.group);
        this._add(v.root);
        this.helperModels.set(h.id, v);
        this.pop(v.root);
      }
      this._walker(v, h, dt, time, h.stack > 0);
      this._stackShow(v.stack, h, dt, time, h.carry);
    }
    const seen = new Set();
    for (const c of b.customers) {
      seen.add(c.id);
      let v = this.customerModels.get(c.id);
      if (!v) {
        v = makeAnimal(c.kind, [0xff8fb1, 0x6aa0d8, 0xffd23a, 0x7adf6a, 0xb88aff][c.id % 5]);
        v.held = new Items(v.body, 3, 0.7, (m, i) => m.position.set(0, 0.5 + i * 0.25, 0.42));
        this._add(v.root);
        this.customerModels.set(c.id, v);
      }
      this._walker(v, c, dt, time, c.got > 0);
      v.held.show(b.level.service ? [] : repeat(c.item, c.got), dt);
      const sitting = c.state === 'sit' || c.state === 'eat';
      if (sitting) { v.root.position.y = 0.22; v.legs[0].rotation.x = v.legs[1].rotation.x = -1.4; }
      if (c.state === 'eat') v.body.position.y = Math.abs(Math.sin(time * 7)) * 0.08;
      if (c.happy > 0) { v.body.position.y = Math.abs(Math.sin(time * 10)) * 0.3 * Math.min(1, c.happy); v.arms[0].rotation.z = -2.2; v.arms[1].rotation.z = 2.2; }
    }
    for (const [id, v] of this.customerModels) {
      if (!seen.has(id)) { this.root.remove(v.root); freeTree(v.root, { materials: false }); this.customerModels.delete(id); }
    }
    // pads
    const shown = new Set(b.pads.map((x) => x.id));
    for (const [id, m] of this.padModels) {
      const on = shown.has(id);
      if (on && !m.g.visible) this.pop(m.g);
      m.g.visible = on;
      if (!on) continue;
      const pad = b.layout.pads.find((x) => x.id === id);
      const f = (b.save.paid[id] ?? 0) / pad.cost;
      if (m.f !== f) { m.f = f; m.prog.geometry.dispose(); m.prog.geometry = new THREE.CircleGeometry(0.88, 36, Math.PI / 2, -Math.max(0.001, f * Math.PI * 2)); }
      m.ring.scale.setScalar(1 + Math.sin(time * 4) * 0.05);
    }
    for (const f of this.flying) {
      if (!f.on) continue;
      f.t += dt * 3.6;
      const u = Math.min(1, f.t);
      f.m.position.copy(f.a).lerp(f.b, u);
      f.m.position.y += Math.sin(u * Math.PI) * 1.1;
      f.m.rotation.y = u * 6;
      if (f.t >= 1) { f.on = false; f.m.visible = false; }
    }
    for (const pp of this.pops) {
      pp.t = Math.min(1, pp.t + dt * 2.4);
      // drops from above and bounces on landing
      const u = pp.t;
      const bounce = u < 0.55 ? 1 - (u / 0.55) ** 2 : Math.sin(((u - 0.55) / 0.45) * Math.PI) * 0.1;
      pp.obj.position.y = pp.y + 4 * bounce;
    }
    this.pops = this.pops.filter((pp) => pp.t < 1);
    for (const fn of this.spinners) fn(time);
    this._weatherStep(dt, time);
    this.sparkles.update(dt);
    this.smoke.update(dt);
  }

  follow(camera) {
    this.skyDome.follow(camera);
    this.sun.follow(this.b.p.x * 0.5, this.b.p.z * 0.5 + 1);
  }

  _turn(obj, want, dt) {
    let d = want - obj.rotation.y;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    obj.rotation.y += d * Math.min(1, dt * 12);
  }

  _walker(m, a, dt, time, holding) {
    m.root.position.x = a.x;
    m.root.position.z = a.z;
    if (!this.pops.some((x) => x.obj === m.root)) m.root.position.y = 0;
    this._turn(m.root, a.heading, dt);
    const mv = a.moving ?? 0;
    const sw = Math.sin(time * 12) * 0.7 * mv;
    m.legs[0].rotation.x = sw;
    m.legs[1].rotation.x = -sw;
    m.arms[0].rotation.set(holding ? -1.25 : -sw * 0.8, 0, 0);
    m.arms[1].rotation.set(holding ? -1.25 : sw * 0.8, 0, 0);
    m.body.position.y = mv ? Math.abs(Math.sin(time * 12)) * 0.08 * mv : Math.sin(time * 2.5 + a.x) * 0.015;
    m.body.rotation.z = Math.sin(time * 12) * 0.05 * mv;
  }

  _stackShow(st, a, dt, time, kind) {
    st.items.show(repeat(kind, a.stack), dt);
    // the tower sways a little as its carrier walks
    st.group.rotation.x = -(a.moving ?? 0) * 0.07;
    st.group.rotation.z = Math.sin(time * 6) * 0.05 * (a.moving ?? 0);
  }

  dispose() {
    this.scene.remove(this.root);
    this.root.traverse((o) => {
      if (o.isSkinnedMesh) return; // the shared child models stay for the next shop
      if (o.geometry && !o.userData.shared) o.geometry.dispose?.();
    });
  }
}
