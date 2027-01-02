// «كورة على النيل» in 3D: a high stone road with kerbs, copper rails, ramps over gaps, palms, temples, pyramids and the river below.
// Drawing only; the rules live in sim.js. The road spine is built from the level: heading follows each piece's curve, height its slope.
import { disposeScene } from '../../cozy_kit/dispose.js';
import { polish } from '../../cozy_kit/polish.js';
import { makeSkyDome } from '../../cozy_kit/cine.js';
import * as THREE from 'three';
import { R } from './sim.js';

/** Twelve places of Egypt: names, sky, ground, road stone, kerb, what stands below. */
export const PLACES = [
  { ar: 'نيل أسوان', en: 'Aswan Nile', sky: 0x8ed0ff, ground: 0x9ccf5a, road: '#f2c24e', kerb: 0xa8662a, props: ['palm', 'felucca'], river: true },
  { ar: 'معبد الكرنك', en: 'Karnak Temple', sky: 0x9fd8ff, ground: 0xe2bd7a, road: '#e9b766', kerb: 0x8a5a2a, props: ['column', 'palm'], river: true },
  { ar: 'وادي الملوك', en: 'Valley of the Kings', sky: 0xffd9a8, ground: 0xd59a58, road: '#d8a060', kerb: 0x7a4a2a, props: ['rock', 'column'] },
  { ar: 'البحر الأحمر', en: 'Red Sea', sky: 0x7ad8ff, ground: 0x2aa8c8, road: '#f6e0b0', kerb: 0xe0603a, props: ['island', 'felucca'] },
  { ar: 'واحة سيوة', en: 'Siwa Oasis', sky: 0xffe0b0, ground: 0xe8c078, road: '#c98a58', kerb: 0x7a5030, props: ['palm', 'house', 'pool'] },
  { ar: 'القاهرة بالليل', en: 'Cairo at Night', sky: 0x1a2456, ground: 0x2a3050, road: '#8a90b8', kerb: 0xffc23a, props: ['tower', 'house'], river: true, night: true },
  { ar: 'أهرامات الجيزة', en: 'Giza Pyramids', sky: 0xffc890, ground: 0xe6bc72, road: '#e8b860', kerb: 0x9a6a2a, props: ['pyramid', 'rock'] },
  { ar: 'الصحرا البيضا', en: 'White Desert', sky: 0x86c4ff, ground: 0xede6d6, road: '#a8c4d8', kerb: 0x3a6a9a, props: ['chalk', 'rock'] },
  { ar: 'كورنيش إسكندرية', en: 'Alexandria Corniche', sky: 0xa8e0ff, ground: 0x2a80c0, road: '#e8e0d0', kerb: 0x2a8ae8, props: ['tower', 'felucca', 'house'] },
  { ar: 'جبال سيناء', en: 'Sinai Mountains', sky: 0xbcd8f8, ground: 0xb8785a, road: '#e0a870', kerb: 0x6a3a2a, props: ['mountain', 'rock'] },
  { ar: 'شلالات الفيوم', en: 'Fayoum Falls', sky: 0x9ee0f0, ground: 0x7ac060, road: '#d8b070', kerb: 0x2a7a5a, props: ['palm', 'pool', 'rock'], river: true },
  { ar: 'أبو سمبل', en: 'Abu Simbel', sky: 0xffb890, ground: 0xd8a060, road: '#f0c060', kerb: 0x8a4a1a, props: ['column', 'pyramid', 'mountain'], river: true },
];

export const SKINS = [
  { id: 'amber', cost: 0, ar: 'كهرمان', en: 'Amber', base: '#e8941a', deco: 'cracks', ink: '#3a1a08' },
  { id: 'melon', cost: 40, ar: 'بطيخة', en: 'Melon', base: '#2f9a42', deco: 'stripes', ink: '#14582a' },
  { id: 'football', cost: 90, ar: 'كورة قدم', en: 'Football', base: '#f6f6f6', deco: 'spots', ink: '#1c1c24' },
  { id: 'pharaoh', cost: 160, ar: 'الفرعون', en: 'Pharaoh', base: '#e8b820', deco: 'bands', ink: '#1a3a9a' },
  { id: 'earth', cost: 250, ar: 'الأرض', en: 'Earth', base: '#2a7ae8', deco: 'lands', ink: '#4ab84a' },
  { id: 'galaxy', cost: 400, ar: 'المجرة', en: 'Galaxy', base: '#3a1a7a', deco: 'stars', ink: '#ffffff' },
];

const rnd = (k) => ((Math.sin(k * 127.1) * 43758.5453) % 1 + 1) % 1;
const mats = new Map();
function mat(color, shininess = 14) {
  const k = `${color}|${shininess}`;
  if (!mats.has(k)) mats.set(k, new THREE.MeshPhongMaterial({ color, shininess, specular: shininess > 30 ? 0x999999 : 0x222222 }));
  return mats.get(k);
}
function mesh(geo, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  if (parent) parent.add(o);
  return o;
}
const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cyl = (rt, rb, h, m, x, y, z, p, seg = 12) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);

function tex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Stone paving in rows, offset like bricks. */
/** The land below seen from the high road: a patchwork of fields with furrows and speckles, drawn once per place. */
function fields(color) {
  const c0 = new THREE.Color(color);
  const t = tex(512, 512, (g) => {
    let n = 7;
    const rnd = () => ((n = (n * 16807) % 2147483647) / 2147483647);
    const shade = (d, h = 0) => `#${c0.clone().offsetHSL(h, 0, d).getHexString()}`;
    g.fillStyle = shade(0); g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 40; i++) {
      const x = Math.floor(rnd() * 8) * 64, y = Math.floor(rnd() * 8) * 64, w = 64 * (1 + Math.floor(rnd() * 2)), h = 64 * (1 + Math.floor(rnd() * 2));
      g.fillStyle = shade((rnd() - 0.5) * 0.13, (rnd() - 0.5) * 0.04); g.fillRect(x + 2, y + 2, w - 4, h - 4);
      g.fillStyle = shade(-0.07); for (let k = 10; k < h - 6; k += 12) g.fillRect(x + 6, y + k, w - 12, 2);
    }
    for (let i = 0; i < 2600; i++) { g.fillStyle = shade((rnd() - 0.5) * 0.2); g.fillRect(rnd() * 510, rnd() * 510, 3, 3); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(16, 16);
  t.anisotropy = 4;
  return t;
}

function paving(base) {
  return tex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let row = 0; row < 8; row++) {
      for (let col = -1; col < 5; col++) {
        const x = col * 64 + (row % 2) * 32, y = row * 32;
        const v = rnd(row * 17 + col * 5 + 3);
        g.fillStyle = v > 0.5 ? `rgba(255,255,255,${(v - 0.5) * 0.3})` : `rgba(90,45,10,${(0.5 - v) * 0.3})`;
        g.fillRect(x + 2, y + 2, 60, 28);
        g.strokeStyle = 'rgba(90,45,10,.45)'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, 62, 30);
        g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 3, y + 3, 58, 3);
      }
    }
  });
}

export function skinTexture(id) {
  const s = SKINS.find((k) => k.id === id) || SKINS[0];
  return tex(512, 256, (g, w, h) => {
    g.fillStyle = s.base; g.fillRect(0, 0, w, h);
    g.lineCap = 'round';
    if (s.deco === 'cracks') {
      for (let i = 0; i < 30; i++) {
        let x = rnd(i) * w, y = rnd(i + 50) * h;
        g.strokeStyle = s.ink; g.lineWidth = 5 + rnd(i + 2) * 6; g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 4; k++) { x += (rnd(i * 7 + k) - 0.5) * 80; y += (rnd(i * 11 + k) - 0.5) * 60; g.lineTo(x, y); }
        g.stroke();
        g.strokeStyle = '#ffe27a'; g.lineWidth = 1.6; g.stroke();
      }
    } else if (s.deco === 'stripes') {
      g.strokeStyle = s.ink; g.lineWidth = 20;
      for (let x = 0; x <= w; x += 64) { g.beginPath(); for (let y = 0; y <= h; y += 16) g.lineTo(x + Math.sin(y * 0.09 + x) * 10, y); g.stroke(); }
    } else if (s.deco === 'spots') {
      g.fillStyle = s.ink;
      for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) {
        const x = col * 86 + (row % 2) * 43, y = 40 + row * 88;
        g.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k / 5) * Math.PI * 2; g.lineTo(x + Math.cos(a) * 24, y + Math.sin(a) * 24); } g.fill();
      }
    } else if (s.deco === 'bands') {
      g.fillStyle = s.ink; for (let y = 16; y < h; y += 48) g.fillRect(0, y, w, 22);
      g.fillStyle = '#fff'; for (let x = 0; x < w; x += 64) { g.beginPath(); g.arc(x + 32, h / 2, 12, 0, 7); g.fill(); }
    } else if (s.deco === 'lands') {
      g.fillStyle = s.ink; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(rnd(i) * w, 30 + rnd(i + 9) * (h - 60), 14 + rnd(i + 4) * 40, 10 + rnd(i + 7) * 24, rnd(i) * 3, 0, 7); g.fill(); }
    } else {
      for (let i = 0; i < 90; i++) { g.fillStyle = i % 7 ? s.ink : '#ff8af0'; g.beginPath(); g.arc(rnd(i) * w, rnd(i + 31) * h, 1 + rnd(i + 3) * (i % 9 ? 3 : 9), 0, 7); g.fill(); }
    }
  });
}

/** The road's centre line, sampled every unit. */
export function spine(level) {
  const pts = [];
  let h = 0, x = 0, y = 0, z = 0;
  let i = 0;
  for (let s = 0; s <= level.length + 40; s++) {
    while (i < level.segs.length - 1 && s >= level.segs[i].s + level.segs[i].len) i++;
    const seg = level.segs[i];
    pts.push({ x, y, z, h });
    const past = s >= level.length;
    h += past ? 0 : seg.curve;
    y += past ? 0 : seg.slope;
    x += Math.sin(h); z -= Math.cos(h);
  }
  return pts;
}

export class View {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.cam = new THREE.PerspectiveCamera(60, 1, 0.5, 900);
    this.scene = new THREE.Scene();
    polish(this.r, { exposure: 0.9, saturation: 1.18, glow: 0.4, span: 20 });
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6a50, 1.7));
    const sun = new THREE.DirectionalLight(0xfff0d0, 1.6);
    sun.position.set(-30, 60, 20);
    this.scene.add(sun);
    this.world = new THREE.Group(); this.scene.add(this.world);
    this.ball = mesh(new THREE.SphereGeometry(R, 32, 24), new THREE.MeshPhongMaterial({ shininess: 80, specular: 0x777777 }), 0, 0, 0, this.scene);
    const soft = tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 4, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    this.shadow = mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false }), 0, 0, 0, this.scene);
    this.sparks = Array.from({ length: 40 }, () => { const m = mesh(new THREE.SphereGeometry(0.11, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe04a }), 0, -99, 0, this.scene); m.visible = false; return { m, k: 1, v: new THREE.Vector3() }; });
    this.spin = new THREE.Quaternion();
    this.look = new THREE.Vector3(); this.at = new THREE.Vector3();
    this.camH = 0; this.last = 0; this.pts = [];
    this.skin = '';
  }

  resize(w, h, dpr) {
    this.w = w; this.h = h;
    this.r.setPixelRatio(dpr);
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.fov = w > h ? 52 : 66;
    this.cam.updateProjectionMatrix();
  }

  setSkin(id) {
    if (id === this.skin) return;
    this.skin = id;
    this.ball.material.map?.dispose();
    this.ball.material.map = skinTexture(id);
    this.ball.material.needsUpdate = true;
  }

  /** The painted skin as a picture, for the ball cards. */
  skinImage(id) { const t = skinTexture(id); const im = t.image; t.dispose(); return im; }

  /** World position of road coordinates. */
  place(s, x, y, out = new THREE.Vector3()) {
    const i = Math.max(0, Math.min(this.pts.length - 2, Math.floor(s)));
    const f = Math.max(0, Math.min(1, s - i));
    const a = this.pts[i], b = this.pts[i + 1];
    const h = a.h + (b.h - a.h) * f;
    return out.set(a.x + (b.x - a.x) * f + Math.cos(h) * x, a.y + (b.y - a.y) * f + y, a.z + (b.z - a.z) * f + Math.sin(h) * x);
  }

  heading(s) {
    const i = Math.max(0, Math.min(this.pts.length - 2, Math.floor(s)));
    return this.pts[i].h + (this.pts[i + 1].h - this.pts[i].h) * (s - i);
  }

  /** A strip between two offset lines along [s0, s1]: (xa, ya) to (xb, yb). */
  _strip(s0, s1, xa, ya, xb, yb, material, vScale = 6) {
    const pos = [], uv = [], idx = [];
    const n = Math.max(1, Math.ceil(s1 - s0));
    const v = new THREE.Vector3();
    for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n;
      this.place(s, xa, ya, v); pos.push(v.x, v.y, v.z); uv.push(0, s / vScale);
      this.place(s, xb, yb, v); pos.push(v.x, v.y, v.z); uv.push(1, s / vScale);
      if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return mesh(g, material, 0, 0, 0, this.world);
  }

  _rail(s0, s1, x, y, rad, material) {
    const pts = [];
    for (let s = s0; s <= s1 + 0.01; s += 1.5) pts.push(this.place(Math.min(s, s1), x, y));
    if (pts.length < 2) return;
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, rad, 7), material, 0, 0, 0, this.world);
  }

  build(level) {
    disposeScene(this.world);
    this.world.clear();
    const P = PLACES[(level.n - 1) % PLACES.length];
    this.place_ = P;
    this.pts = spine(level);
    const sky = new THREE.Color(P.sky);
    this.scene.background = sky;
    this.scene.fog = new THREE.Fog(sky, 70, 260);
    // a real sky with clouds and a low sun (owner's «six prompts apart» films); the horizon melts into the fog colour
    if (this.dome) { this.scene.remove(this.dome); this.dome.geometry.dispose(); this.dome.material.dispose(); }
    this.dome = makeSkyDome({ top: sky.clone().multiply(new THREE.Color(0x6890e0)).getHex(), mid: P.sky, horizon: sky.clone().lerp(new THREE.Color(P.night ? 0x4a4a8a : 0xfff0d8), 0.55).getHex(), sun: P.night ? 0xbfd0ff : 0xffdca0, sunDir: [-0.35, 0.22, -1], clouds: P.night ? 0.25 : 0.6, cloudColor: P.night ? 0x5a6090 : 0xffffff, stars: P.night ? 1 : 0 });
    this.dome.scale.setScalar(0.5); // the camera sees 900 units
    this.scene.add(this.dome);
    const both = { side: THREE.DoubleSide };
    this.pave?.dispose();
    this.pave = paving(P.road);
    const roadM = new THREE.MeshPhongMaterial({ map: this.pave, shininess: 12, ...both });
    const sideM = new THREE.MeshPhongMaterial({ color: P.kerb, shininess: 8, ...both });
    const kerbM = new THREE.MeshPhongMaterial({ color: new THREE.Color(P.kerb).offsetHSL(0, 0.05, 0.14), shininess: 40, ...both });
    const copper = mat(0xd87a3a, 100);
    const iceM = new THREE.MeshPhongMaterial({ color: 0xbfeaff, shininess: 140, specular: 0xffffff, ...both });
    const boostM = new THREE.MeshBasicMaterial({ map: tex(128, 128, (g) => { g.fillStyle = '#1a86e8'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#d8f6ff'; for (let y = 6; y < 128; y += 42) { g.beginPath(); g.moveTo(64, y + 30); g.lineTo(108, y); g.lineTo(108, y + 12); g.lineTo(64, y + 42); g.lineTo(20, y + 12); g.lineTo(20, y); g.fill(); } }), ...both });

    this.water = tex(128, 128, (g) => {
      g.fillStyle = '#2aa8ee'; g.fillRect(0, 0, 128, 128);
      g.lineCap = 'round';
      for (let i = 0; i < 22; i++) { g.strokeStyle = i % 3 ? 'rgba(255,255,255,.55)' : 'rgba(10,90,190,.5)'; g.lineWidth = 2 + rnd(i) * 4; const x = rnd(i + 4) * 128, y = rnd(i + 9) * 128; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 8 + rnd(i + 2) * 22); g.stroke(); }
    });
    const waterM = new THREE.MeshPhongMaterial({ map: this.water, shininess: 120, specular: 0xaaddff, ...both });
    const stripeM = new THREE.MeshPhongMaterial({ map: tex(16, 64, (g) => { g.fillStyle = '#ffd21e'; g.fillRect(0, 0, 16, 64); g.fillStyle = '#20202a'; g.fillRect(0, 0, 16, 32); }), shininess: 50, ...both });
    for (const seg of level.segs) {
      const s0 = seg.s, s1 = seg.s + seg.len, h = seg.w / 2;
      if (seg.kind === 'gap') continue;
      if (seg.kind === 'rail') {
        for (const x of [-0.55, 0.55]) this._rail(s0 - 0.3, s1 + 0.3, x, -0.05, 0.14, copper);
        for (let s = s0 + 1; s < s1; s += 3) { const v = this.place(s, 0, -0.42); const t = box(1.6, 0.14, 0.3, sideM, v.x, v.y, v.z, this.world); t.rotation.y = -this.heading(s); }
        continue;
      }
      const slide = seg.kind === 'slide';
      const top = slide ? waterM : seg.kind === 'ice' ? iceM : seg.kind === 'boost' ? boostM : roadM;
      this._strip(s0, s1, -h, 0, h, 0, top, seg.kind === 'boost' ? 4 : 6);
      for (const k of [-1, 1]) {
        this._strip(s0, s1, k * h, 0, k * (h - 0.35), -1.1, sideM);
        if (slide) {
          this._strip(s0, s1, k * (h - 0.55), 0.02, k * (h + 0.1), 0.95, waterM, 4);
          this._strip(s0, s1, k * (h + 0.1), 0.95, k * (h + 0.45), 0.95, stripeM, 2.4);
          this._strip(s0, s1, k * (h + 0.45), 0.95, k * h, 0, sideM);
        } else if (seg.walls) {
          this._strip(s0, s1, k * (h - 0.3), 0, k * (h - 0.24), 0.5, kerbM);
          this._strip(s0, s1, k * (h - 0.24), 0.5, k * (h + 0.12), 0.5, kerbM);
          this._strip(s0, s1, k * (h + 0.12), 0.5, k * h, 0, sideM);
        } else {
          // an open edge is painted so the child sees it
          this._strip(s0, s1, k * (h - 0.45), 0.02, k * h, 0.02, mat(0xffffff, 10));
        }
      }
      this._strip(s0, s1, -(h - 0.35), -1.1, h - 0.35, -1.1, sideM);
      if (seg.kind === 'ramp') { this._strip(s1 - 4, s1, -h + 0.4, 0.03, h - 0.4, 0.03, boostM, 4); }
    }
    // pillars down to the ground
    const groundY = Math.min(...this.pts.map((p) => p.y)) - 16;
    this.groundY = groundY;
    for (let s = 6; s < level.length; s += 16) {
      const seg = level.segs.find((g) => s >= g.s && s < g.s + g.len);
      if (!seg || seg.kind === 'gap') continue;
      const v = this.place(s, 0, -1.1);
      const h = v.y - groundY;
      cyl(0.7, 1.0, h, mat(P.kerb, 6), v.x, groundY + h / 2, v.z, this.world, 8);
      box(2.6, 0.5, 1.8, mat(P.kerb, 6), v.x, v.y - 0.25, v.z, this.world).rotation.y = -this.heading(s);
    }
    this._ground(level, P, groundY);
    // obstacles
    this.obs = level.obstacles.map((o) => {
      const g = new THREE.Group(); this.world.add(g);
      if (o.type === 'barrel') {
        const roll = new THREE.Group(); roll.position.y = o.r; g.add(roll);
        const lay = new THREE.Group(); lay.rotation.z = Math.PI / 2; roll.add(lay);
        cyl(o.r, o.r, 1.9, mat(0xa05a2a, 30), 0, 0, 0, lay, 14);
        for (const y of [-0.7, 0, 0.7]) cyl(o.r + 0.05, o.r + 0.05, 0.16, mat(0x4a4a58, 90), 0, y, 0, lay, 14);
        for (const y of [-0.97, 0.97]) { cyl(o.r * 0.7, o.r * 0.7, 0.04, mat(0xc88a4a, 20), 0, y, 0, lay, 14); box(o.r * 1.1, 0.04, 0.16, mat(0x6a3a1a), 0, y * 1.03, 0, lay); }
        g.userData.roll = roll;
      } else if (o.type === 'post') {
        cyl(o.r, o.r, 2.2, mat(0x9a5ad8, 60), 0, 1.1, 0, g, 16);
        for (const y of [0.5, 1.5]) cyl(o.r + 0.05, o.r + 0.05, 0.3, mat(0xffd23a, 60), 0, y, 0, g, 16);
        mesh(new THREE.SphereGeometry(o.r * 0.8, 14, 10), mat(0xffd23a, 90), 0, 2.4, 0, g);
      } else if (o.type === 'block') {
        box(1.9, 1.7, 1.9, mat(0xc8a070, 20), 0, 0.9, 0, g);
        for (const y of [0.25, 1.55]) box(2.02, 0.18, 2.02, mat(0x7a5030, 30), 0, y, 0, g);
        for (const x of [-0.42, 0.42]) { mesh(new THREE.SphereGeometry(0.2, 10, 8), mat(0xffffff, 60), x, 1.1, 0.96, g); mesh(new THREE.SphereGeometry(0.09, 8, 6), mat(0x141414, 60), x, 1.1, 1.13, g); }
      } else {
        const swing = new THREE.Group(); swing.position.y = 6.2; g.add(swing);
        cyl(0.14, 0.14, 5, mat(0x8a6a4a, 20), 0, -2.6, 0, swing, 8);
        const head = cyl(o.r, o.r, 1.9, mat(0xe0503a, 60), 0, -5.3, 0, swing, 18); head.rotation.x = Math.PI / 2;
        for (const z of [-0.98, 0.98]) { const cap = cyl(o.r + 0.06, o.r + 0.06, 0.16, mat(0xffd23a, 90), 0, -5.3, z, swing, 18); cap.rotation.x = Math.PI / 2; }
        g.userData.swing = swing;
        for (const x of [-3.6, 3.6]) cyl(0.2, 0.2, 7, mat(P.kerb, 10), x, 3, 0, g, 8);
        box(7.6, 0.4, 0.5, mat(P.kerb, 10), 0, 6.5, 0, g);
      }
      return { g, o };
    });
    // number gates: two coloured arches side by side, each with its number on top
    this.gates = (level.gates || []).map((gt) => {
      const g = new THREE.Group(); this.world.add(g);
      for (const [side, n, col] of [[-1.55, gt.left, 0x2fc4f0], [1.55, gt.right, 0xff8ac0]]) {
        for (const px of [-1.35, 1.35]) mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.4, 8), mat(col, 90), side + px, 1.2, 0, g);
        const label = tex(256, 96, (c) => { c.fillStyle = n === 1 ? '#1a9ad8' : n === 2 ? '#22a860' : '#e0508a'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#fff'; c.font = '900 70px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`+${String.fromCharCode(0x660 + n)}`, 128, 52); });
        mesh(new THREE.PlaneGeometry(2.8, 1.05), new THREE.MeshBasicMaterial({ map: label, side: THREE.DoubleSide }), side, 2.9, 0, g);
      }
      this.place(gt.s, 0, 0, g.position); g.rotation.y = -this.heading(gt.s);
      return g;
    });
    // the little marbles that follow (made once per level, shown as they join)
    this.trail = [];
    const small = new THREE.SphereGeometry(0.27, 12, 10);
    this.pals = Array.from({ length: 12 }, (_, i) => { const m = mesh(small, mat([0xffd23a, 0x5ad0ff, 0xff7ab0, 0x7ae06a][i % 4], 130), 0, -50, 0, this.world); m.visible = false; return m; });
    // coins: gold discs with a raised centre
    const disc = new THREE.CylinderGeometry(0.42, 0.42, 0.1, 18); disc.rotateX(Math.PI / 2);
    const inner = new THREE.CylinderGeometry(0.2, 0.2, 0.14, 6); inner.rotateX(Math.PI / 2);
    this.coins = level.coins.map((c) => {
      const g = new THREE.Group(); this.world.add(g);
      mesh(disc, mat(0xffc81e, 120), 0, 0, 0, g); mesh(inner, mat(0xfff0a0, 120), 0, 0, 0, g);
      this.place(c.s, c.x, c.y + 0.75, g.position);
      return g;
    });
    // checkpoint arches and the finish gate
    this.flags = level.checkpoints.slice(1).map((s) => this._gate(level, s, 0x9aa4b4, false));
    this._gate(level, level.finish, 0xe8323a, true);
    this.camH = this.heading(2);
    this.look.set(0, 0, 0);
    this.snap = true;
    for (const p of this.sparks) { p.k = 1; p.m.visible = false; }
  }

  _gate(level, s, color, finish) {
    const seg = level.segs.find((g) => s >= g.s && s < g.s + g.len) || level.segs[0];
    const g = new THREE.Group(); this.world.add(g);
    this.place(s, 0, 0, g.position);
    g.rotation.y = -this.heading(s);
    const half = seg.w / 2 + 0.3;
    for (const k of [-1, 1]) { cyl(0.26, 0.3, 4.4, mat(0xffd23a, 80), k * half, 2.2, 0, g); mesh(new THREE.SphereGeometry(0.4, 12, 9), mat(color, 90), k * half, 4.6, 0, g); }
    const m = finish
      ? new THREE.MeshBasicMaterial({ map: tex(256, 64, (c) => { for (let x = 0; x < 16; x++) for (let y = 0; y < 4; y++) { c.fillStyle = (x + y) % 2 ? '#1c1c24' : '#fff'; c.fillRect(x * 16, y * 16, 16, 16); } }), side: THREE.DoubleSide })
      : new THREE.MeshPhongMaterial({ color, side: THREE.DoubleSide });
    const banner = mesh(new THREE.PlaneGeometry(half * 2, 1), m, 0, 4, 0, g);
    return { g, banner };
  }

  check(i) { const f = this.flags[i - 1]; if (f) f.banner.material = new THREE.MeshPhongMaterial({ color: 0x2fc45a, emissive: 0x0a5a20, side: THREE.DoubleSide }); }

  _ground(level, P, gy) {
    const w = this.world;
    const mid = this.place(level.length / 2, 0, 0);
    const g = mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshPhongMaterial({ map: fields(P.ground), shininess: 4 }), mid.x, gy, mid.z, w);
    g.rotation.x = -Math.PI / 2;
    if (P.river) {
      const water = mat(0x2a9ad8, 100);
      for (const [dx, width] of [[-18, 13], [30, 7]]) {
        const strip = this._strip(0, this.pts.length - 2, dx, 0, dx + width, 0, water, 12);
        const a = strip.geometry.attributes.position;
        for (let i = 0; i < a.count; i++) a.setY(i, gy + 0.15);
        a.needsUpdate = true; strip.geometry.computeVertexNormals();
      }
    }
    const makers = {
      palm: (o) => { for (let i = 0; i < 5; i++) cyl(0.35, 0.45, 1.7, mat(i % 2 ? 0x9a6a3a : 0x8a5a30), Math.sin(i * 0.4) * 0.4, 0.85 + i * 1.6, 0, o, 7); for (let k = 0; k < 6; k++) { const l = new THREE.Group(); l.position.set(0.4, 8.3, 0); l.rotation.y = (k / 6) * Math.PI * 2; o.add(l); const b = mesh(new THREE.SphereGeometry(1, 8, 5), mat(0x2f9a48, 20), 2, -0.3, 0, l); b.scale.set(2.3, 0.15, 0.7); b.rotation.z = -0.3; } },
      felucca: (o) => { box(5, 1, 1.8, mat(0x8a5a2a), 0, 0.5, 0, o); cyl(0.12, 0.12, 7, mat(0x6a4520), 0, 4, 0, o, 6); const sail = mesh(new THREE.ConeGeometry(2.6, 6, 3), mat(0xfff6e0), 0.6, 4.6, 0, o); sail.scale.z = 0.08; },
      column: (o) => { for (let i = 0; i < 3; i++) { const h = 8 - i * 1.6; cyl(0.9, 1.1, h, mat(0xe8c488, 10), i * 3.2, h / 2, 0, o, 12); cyl(1.35, 0.95, 0.9, mat(0xc88a48, 10), i * 3.2, h + 0.4, 0, o, 12); box(2.6, 0.5, 2.6, mat(0xd8a860), i * 3.2, h + 1.05, 0, o); } },
      rock: (o, k) => { for (let i = 0; i < 4; i++) { const s = 1 + rnd(k + i) * 2; const rk = mesh(new THREE.DodecahedronGeometry(s, 0), mat(new THREE.Color(P.ground).offsetHSL(0, 0, -0.14).getHex()), (rnd(k + i + 5) - 0.5) * 6, s * 0.6, (rnd(k + i + 9) - 0.5) * 6, o); rk.rotation.set(rnd(i) * 3, rnd(k) * 3, 0); } },
      island: (o) => { cyl(4, 5, 1.2, mat(0xf0d890), 0, 0.3, 0, o, 16); const p = new THREE.Group(); p.position.y = 0.8; p.scale.setScalar(0.7); o.add(p); makers.palm(p); },
      house: (o, k) => { const h = 3 + rnd(k) * 3; box(4, h, 4, mat(P.night ? 0x4a5080 : 0xe8c8a0), 0, h / 2, 0, o); box(4.4, 0.4, 4.4, mat(0xa86a40), 0, h + 0.2, 0, o); for (const x of [-1, 1]) for (let y = 1.2; y < h - 0.4; y += 1.6) box(0.8, 0.8, 0.1, mat(P.night ? 0xffd86a : 0x3a5a7a, 80), x, y, 2.02, o); },
      pool: (o) => { cyl(5, 5, 0.3, mat(0x2ab0d8, 100), 0, 0.1, 0, o, 20); const p = new THREE.Group(); p.position.set(5.2, 0, 0); p.scale.setScalar(0.6); o.add(p); makers.palm(p); },
      pyramid: (o, k) => { const s = 7 + rnd(k) * 8; const p = mesh(new THREE.ConeGeometry(s, s * 1.1, 4), mat(0xe8bc68, 6), 0, s * 0.55, 0, o); p.rotation.y = Math.PI / 4; },
      tower: (o, k) => { const h = 9 + rnd(k) * 6; cyl(1.1, 1.6, h, mat(P.night ? 0x6a72b0 : 0xf0e8d8, 20), 0, h / 2, 0, o, 10); cyl(1.6, 1.6, 0.6, mat(0xc88a48), 0, h + 0.3, 0, o, 10); mesh(new THREE.SphereGeometry(1, 12, 9), mat(0xffc81e, 80), 0, h + 1.2, 0, o); },
      chalk: (o, k) => { const h = 2 + rnd(k) * 3; cyl(0.6, 1.4, h, mat(0xfbf8f0, 10), 0, h / 2, 0, o, 8); const top = mesh(new THREE.DodecahedronGeometry(1.7, 0), mat(0xffffff, 10), 0, h + 1, 0, o); top.scale.y = 0.6; },
      mountain: (o, k) => { const s = 10 + rnd(k) * 9; mesh(new THREE.ConeGeometry(s, s * 1.3, 6), mat(new THREE.Color(P.ground).offsetHSL(0, 0, -0.1).getHex(), 4), 0, s * 0.65, 0, o); },
    };
    let k = level.n * 31;
    for (let s = 0; s < level.length + 30; s += 7) {
      k++;
      const side = k % 2 ? 1 : -1;
      const kind = P.props[Math.floor(rnd(k * 3) * P.props.length)];
      const big = kind === 'pyramid' || kind === 'mountain';
      const v = this.place(s, side * ((big ? 34 : 11) + rnd(k * 7) * (big ? 40 : 18)), 0);
      const o = new THREE.Group(); o.position.set(v.x, gy, v.z); o.rotation.y = rnd(k * 11) * 6.28; o.scale.setScalar(big ? 1 : 1.15);
      w.add(o);
      makers[kind](o, k);
    }
    // soft clouds, or stars at night
    if (P.night) {
      for (let i = 0; i < 90; i++) { const v = this.place(rnd(i) * level.length, (rnd(i + 3) - 0.5) * 200, 0); mesh(new THREE.SphereGeometry(0.22, 5, 4), new THREE.MeshBasicMaterial({ color: 0xfff6c0, fog: false }), v.x, 24 + rnd(i + 9) * 40, v.z, w); }
    } else {
      const white = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 });
      for (let i = 0; i < 16; i++) {
        const v = this.place((i / 16) * level.length, (i % 2 ? 1 : -1) * (30 + rnd(i) * 40), 0);
        const c = new THREE.Group(); c.position.set(v.x, v.y + 8 + rnd(i + 4) * 14, v.z); w.add(c);
        for (let j = 0; j < 3; j++) mesh(new THREE.SphereGeometry(2.4 - j * 0.3, 10, 7), white, (j - 1) * 2.6, (j === 1 ? 0.8 : 0), 0, c);
      }
    }
  }

  /** Where the ball is on the screen, in CSS pixels. */
  ballScreen() { const v = this.ball.position.clone().project(this.cam); return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h }; }

  burst(s, x, y, color = 0xffe04a, n = 7) {
    let left = n;
    for (const p of this.sparks) {
      if (p.m.visible) continue;
      this.place(s, x, y + 0.8, p.m.position);
      p.m.material.color.setHex(color);
      p.v.set((Math.random() - 0.5) * 8, 2 + Math.random() * 6, (Math.random() - 0.5) * 8);
      p.k = 0; p.m.visible = true;
      if (--left <= 0) break;
    }
  }

  draw(g, time, dt) {
    if (!g) return;
    const b = this.ball;
    this.place(g.s, g.x, g.y + R, b.position);
    // roll: turn about the road's side axis by the distance covered, and about its forward axis by the sideways distance
    const h = this.heading(g.s);
    const ds = g.s - (this.lastS ?? g.s), dx = g.x - (this.lastX ?? g.x);
    this.lastS = g.s; this.lastX = g.x;
    if (Math.abs(ds) < 3) {
      this.spin.setFromAxisAngle(new THREE.Vector3(Math.cos(h), 0, Math.sin(h)), -ds / R);
      b.quaternion.premultiply(this.spin);
      this.spin.setFromAxisAngle(new THREE.Vector3(Math.sin(h), 0, -Math.cos(h)), dx / R);
      b.quaternion.premultiply(this.spin);
    }
    this.shadow.visible = !g.falling && g.segAt(g.s).kind !== 'gap' && g.segAt(g.s).kind !== 'rail';
    this.place(g.s, g.x, 0.04, this.shadow.position);
    this.shadow.rotation.set(-Math.PI / 2, 0, -h);
    this.shadow.scale.setScalar(Math.max(0.3, 1 - g.y * 0.2));
    // the camera trails behind and above, turning with the road
    const wide = this.w > this.h;
    const k = this.snap ? 1 : Math.min(1, dt * 4);
    this.camH += (h - this.camH) * k;
    const back = wide ? 8.5 : 9.5, up = wide ? 4.6 : 6.2;
    if (!g.falling || this.snap) {
      const base = this.place(g.s, g.x * 0.65, 0, this.at);
      const want = new THREE.Vector3(base.x - Math.sin(this.camH) * back, base.y + up + g.y * 0.4, base.z + Math.cos(this.camH) * back);
      if (this.snap) this.cam.position.copy(want); else this.cam.position.lerp(want, Math.min(1, dt * 7));
      const ahead = this.place(g.s + 7, g.x * 0.35, 0.6);
      if (this.snap) this.look.copy(ahead); else this.look.lerp(ahead, Math.min(1, dt * 8));
    } else this.look.lerp(b.position, Math.min(1, dt * 4));
    this.snap = false;
    this.cam.lookAt(this.look);
    for (const { g: og, o } of this.obs ?? []) {
      const ox = g.obX(o), os = g.obS(o);
      if (og.userData.roll) {
        this.place(os, ox, 0, og.position);
        og.userData.roll.rotation.x = os / o.r;
      } else if (og.userData.swing) {
        this.place(o.s, 0, 0, og.position);
        og.userData.swing.rotation.z = Math.asin(Math.max(-1, Math.min(1, (ox) / 5.3)));
      } else this.place(o.s, ox, 0, og.position);
      og.rotation.y = -this.heading(os);
    }
    // the followers roll along the very path the ball took, one behind the other
    if (this.pals) {
      if (!this.trail.length || Math.abs(g.s - this.trail[0].s) > 6) this.trail = [{ s: g.s, x: g.x, y: g.y }];
      else if (g.s - this.trail[0].s > 0.15) { this.trail.unshift({ s: g.s, x: g.x, y: g.y }); if (this.trail.length > 90) this.trail.pop(); }
      this.pals.forEach((m, i) => {
        m.visible = i < g.friends && !g.falling;
        if (!m.visible) return;
        const p = this.trail[Math.min(this.trail.length - 1, (i + 1) * 5)];
        this.place(p.s - (this.trail.length <= (i + 1) * 5 ? (i + 1) * 0.6 : 0), p.x + Math.sin(i * 2.4) * 0.22, p.y + 0.27, m.position);
        m.rotation.x = -p.s / 0.27;
      });
    }
    this.coins?.forEach((c, i) => { c.visible = !g.got.has(i); if (c.visible) c.rotation.y = time * 3 + i; });
    for (const p of this.sparks) {
      if (!p.m.visible) continue;
      p.k += dt * 1.8; p.v.y -= 14 * dt;
      p.m.position.addScaledVector(p.v, dt);
      if (p.k >= 1) p.m.visible = false;
    }
    if (this.water) this.water.offset.y = (time * 1.6) % 1;
    this.dome?.follow(this.cam);
    this.r.render(this.scene, this.cam);
  }

  dispose() {
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.r.dispose();
    try { this.r.forceContextLoss(); } catch (_) { /* fine */ }
  }
}
