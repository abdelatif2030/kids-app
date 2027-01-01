// A small 3D world seen from above and behind, for the walk-around games (farms, camps, springs). The game keeps its own flat
// rules (x, y in tiles); this draws them as a diorama: x stays x, y becomes z. Everything is made in code, no files.
import * as THREE from 'three';
import { polish } from './polish.js';

const TAU = Math.PI * 2;
export const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const mats = new Map();
/** One shared material per colour (and finish), so a world full of things stays cheap. */
export function mat(color, { rough = 0.85, metal = 0, glow = 0, alpha = 1, side = false } = {}) {
  const key = `${color}|${rough}|${metal}|${glow}|${alpha}|${side}`;
  let m = mats.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, transparent: alpha < 1, opacity: alpha, depthWrite: alpha >= 1, side: side ? THREE.DoubleSide : THREE.FrontSide });
    if (glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = glow; }
    mats.set(key, m);
  }
  return m;
}

const geos = new Map();
const geo = (key, make) => { let g = geos.get(key); if (!g) { g = make(); geos.set(key, g); } return g; };

function put(parent, mesh, x, y, z, shadow = true) {
  mesh.position.set(x, y, z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  if (parent) parent.add(mesh);
  return mesh;
}
export const box = (p, w, h, d, color, x = 0, y = 0, z = 0, o) => put(p, new THREE.Mesh(geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)), mat(color, o)), x, y, z);
export const cyl = (p, rt, rb, h, color, x = 0, y = 0, z = 0, o, sides = 16) => put(p, new THREE.Mesh(geo(`c${rt},${rb},${h},${sides}`, () => new THREE.CylinderGeometry(rt, rb, h, sides)), mat(color, o)), x, y, z);
export const ball = (p, r, color, x = 0, y = 0, z = 0, o) => put(p, new THREE.Mesh(geo(`s${r}`, () => new THREE.SphereGeometry(r, 16, 12)), mat(color, o)), x, y, z);
export const cone = (p, r, h, color, x = 0, y = 0, z = 0, sides = 16, o) => put(p, new THREE.Mesh(geo(`k${r},${h},${sides}`, () => new THREE.ConeGeometry(r, h, sides)), mat(color, o)), x, y, z);
export const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };

/** Small mounds and ripples for the ground, as a normal map (layered value noise). */
function relief(W, H) {
  const N = 256;
  const at = (x, y, f, o) => { const ix = Math.floor(x), iy = Math.floor(y), tx = x - ix, ty = y - iy, s = (t) => t * t * (3 - 2 * t), v = (a, b) => hash(((a + f) % f) * 57 + ((b + f) % f) * 131 + o); return (v(ix, iy) * (1 - s(tx)) + v(ix + 1, iy) * s(tx)) * (1 - s(ty)) + (v(ix, iy + 1) * (1 - s(tx)) + v(ix + 1, iy + 1) * s(tx)) * s(ty); };
  const z = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) z[y * N + x] = at((x / N) * 8, (y / N) * 8, 8, 3) * 1.5 + at((x / N) * 24, (y / N) * 24, 24, 11) * 0.6 + at((x / N) * 64, (y / N) * 64, 64, 29) * 0.25;
  const c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); const im = g.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (z[y * N + ((x + 1) % N)] - z[y * N + ((x + N - 1) % N)]) * 2, dy = (z[((y + 1) % N) * N + x] - z[((y + N - 1) % N) * N + x]) * 2;
    const l = Math.hypot(dx, dy, 1), i = (y * N + x) * 4;
    im.data[i] = (-dx / l * 0.5 + 0.5) * 255; im.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; im.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(W / 20, H / 20);
  return t;
}

/** Soft shadows of clouds that drift across the land. */
function cloudShadows() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  for (let i = 0; i < 16; i++) {
    const x = hash(i) * 256, y = hash(i + 40) * 256, r = 22 + hash(i + 80) * 34;
    for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 2, x + dx, y + dy, r);
      gr.addColorStop(0, 'rgba(30,40,90,.34)'); gr.addColorStop(1, 'rgba(30,40,90,0)');
      g.fillStyle = gr; g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
    }
  }
  const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2.4, 2.4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity: 0.75 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.09; m.renderOrder = 1;
  return m;
}

/** A flat picture painted once in tile units: `paint(g)` draws with (0,0) at the world's corner. */
export function paintedGround(scene, { w, h, margin = 14, pxPerTile = 34, paint }) {
  const W = w + margin * 2, H = h + margin * 2;
  const k = Math.min(pxPerTile, 2048 / Math.max(W, H));
  const c = document.createElement('canvas');
  c.width = Math.round(W * k); c.height = Math.round(H * k);
  const g = c.getContext('2d');
  g.setTransform(k, 0, 0, k, margin * k, margin * k);
  paint(g, margin);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, normalMap: relief(w + margin * 2, h + margin * 2) }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(w / 2, 0, h / 2);
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

/** Speckles that make a painted ground read as sand or grass. */
export function speckle(g, n, x0, y0, w, h, colors, r = 0.12, seed = 0) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[i % colors.length];
    g.beginPath();
    g.ellipse(x0 + hash(i + seed) * w, y0 + hash(i + seed + 991) * h, r * (0.5 + hash(i + 7)), r * 0.6 * (0.5 + hash(i + 3)), 0, 0, TAU);
    g.fill();
  }
}

/** One palm frond: a long arched leaf cut into leaflets along both edges, pointing along +x. */
function frond() {
  const n = 16, pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    const x = k * 2.5, y = Math.sin(k * 2.6) * 0.62 - k * k * 0.55;
    const half = Math.sin(Math.min(1, k * 0.94 + 0.06) * Math.PI) * 0.46 * (i % 2 ? 0.45 : 1);
    pos.push(x, y - half * 0.35, -half, x, y, 0, x, y - half * 0.35, half);
    if (i < n) { const a = i * 3, b = a + 3; idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A date palm: ringed leaning trunk, a crown of drooping fronds and bunches of dates. */
export function palm(p, x, z, size = 1, seed = 0) {
  const g = group(p, x, 0, z);
  const lean = (hash(seed + 5) - 0.5) * 0.5;
  let px = 0;
  const n = 7;
  for (let i = 0; i < n; i++) {
    px += lean * 0.12 * (i / n);
    cyl(g, 0.2 - i * 0.012, 0.25 - i * 0.012, 0.62, i % 2 ? 0x8a5a30 : 0x9c6a3a, px, 0.3 + i * 0.6, 0, undefined, 8);
  }
  const top = group(g, px, n * 0.6 + 0.1, 0);
  for (let i = 0; i < 11; i++) {
    const a = group(top); a.rotation.y = (i / 11) * TAU + hash(seed + i) * 0.4;
    const leaf = new THREE.Mesh(geo('frond', frond), mat(i % 3 === 0 ? 0x2f8a3a : i % 3 === 1 ? 0x46a43e : 0x62b84a, { side: true }));
    leaf.rotation.z = (i % 2 ? 0.32 : 0.02) + hash(seed + i + 3) * 0.2;
    put(a, leaf, 0, 0, 0);
  }
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + seed; for (let k = 0; k < 5; k++) ball(top, 0.09, 0xd8701a, Math.cos(a) * 0.3 + (hash(k + i) - 0.5) * 0.2, -0.16 - k * 0.07, Math.sin(a) * 0.3); }
  g.scale.setScalar(size);
  g.rotation.y = hash(seed) * TAU;
  return g;
}

/** A desert-oasis house of salt-mud bricks with a wooden door and windows. */
export function mudHouse(p, x, z, { w = 3, h = 2, d = 2.2, color = 0xd9a368, trim = 0xb77c45, seed = 0 } = {}) {
  const g = group(p, x, 0, z);
  box(g, w, h, d, color, 0, h / 2, 0);
  box(g, w + 0.18, 0.18, d + 0.18, trim, 0, h + 0.06, 0);
  for (let i = 0; i <= Math.round(w / 0.55); i++) box(g, 0.24, 0.26, 0.24, color, -w / 2 + i * (w / Math.round(w / 0.55)), h + 0.26, d / 2 - 0.08);
  box(g, 0.62, 1.05, 0.08, 0x6a3f1e, 0, 0.53, d / 2 + 0.02);
  for (const s of [-1, 1]) { box(g, 0.5, 0.5, 0.06, 0x2a6f8a, s * w * 0.3, h * 0.66, d / 2 + 0.02); box(g, 0.56, 0.07, 0.1, 0x6a3f1e, s * w * 0.3, h * 0.66, d / 2 + 0.04); }
  for (let i = 0; i < 14; i++) box(g, 0.3, 0.1, 0.03, trim, (hash(seed + i) - 0.5) * (w - 0.4), 0.2 + hash(seed + i + 40) * (h - 0.4), d / 2 + 0.005);
  return g;
}

/** A friendly little person, about 2 tiles tall. Call `walk(person, t, moving, dt)` each frame. */
export function person(p, { robe = 0x2f7fd0, skin = 0xf0c090, hair = 0x2a1a10, hat = 'cap', hatColor = 0xd83a3a, girl = false } = {}) {
  const g = group(p);
  const body = group(g);
  const legs = [-1, 1].map((s) => { const l = group(body, s * 0.17, 0.5, 0); cyl(l, 0.12, 0.11, 0.5, 0x3a4a6a, 0, -0.25, 0); box(l, 0.24, 0.13, 0.36, 0x4a2a18, 0, -0.47, 0.06); return l; });
  cyl(body, 0.32, girl ? 0.56 : 0.46, 0.92, robe, 0, 0.94, 0);
  cyl(body, 0.335, 0.335, 0.1, 0xffffff, 0, 1.34, 0);
  const arms = [-1, 1].map((s) => { const a = group(body, s * 0.4, 1.3, 0); cyl(a, 0.11, 0.1, 0.55, robe, 0, -0.24, 0); ball(a, 0.11, skin, 0, -0.55, 0); a.rotation.z = s * 0.16; return a; });
  const head = group(body, 0, 1.78, 0);
  ball(head, 0.38, skin);
  for (const s of [-1, 1]) { ball(head, 0.055, 0x1a1008, s * 0.13, 0.02, 0.35); ball(head, 0.02, 0xffffff, s * 0.12, 0.045, 0.4); ball(head, 0.065, 0xf08a80, s * 0.24, -0.1, 0.28); }
  const mouth = box(head, 0.14, 0.035, 0.03, 0x9a3a30, 0, -0.14, 0.355); mouth.castShadow = false;
  const top = ball(head, 0.4, hair, 0, 0.07, -0.07); top.scale.set(1, 0.95, 0.98);
  if (girl) for (const s of [-1, 1]) { ball(head, 0.17, hair, s * 0.36, -0.14, -0.08); ball(head, 0.07, 0xff6a9a, s * 0.34, 0.08, -0.02); }
  if (hat === 'straw') { cyl(head, 0.66, 0.66, 0.06, 0xe8c470, 0, 0.28, 0); cyl(head, 0.3, 0.38, 0.3, 0xd9b058, 0, 0.45, 0); cyl(head, 0.385, 0.39, 0.08, hatColor, 0, 0.35, 0); }
  else if (hat === 'cap') { const c = ball(head, 0.39, hatColor, 0, 0.14, -0.02); c.scale.set(1, 0.72, 1); }
  else if (hat === 'scarf') { const c = ball(head, 0.43, hatColor, 0, 0.06, -0.09); c.scale.set(1.02, 1.02, 0.96); cyl(head, 0.3, 0.46, 0.4, hatColor, 0, -0.3, -0.12); }
  g.userData = { body, legs, arms, head };
  return g;
}

export function walk(g, t, moving) {
  const { body, legs, arms } = g.userData;
  const s = moving ? Math.sin(t * 11) : 0;
  legs[0].rotation.x = s * 0.6; legs[1].rotation.x = -s * 0.6;
  arms[0].rotation.x = -s * 0.5; arms[1].rotation.x = s * 0.5;
  body.position.y = moving ? Math.abs(Math.cos(t * 11)) * 0.08 : Math.sin(t * 2.2) * 0.015;
}

/** A round animal friend: 'bear', 'monkey' or 'fox'. Faces +z. */
export function critter(p, kind) {
  const g = group(p);
  const body = group(g);
  const fur = kind === 'bear' ? 0xc8935a : kind === 'monkey' ? 0x8a5a3a : 0xe8863a;
  const pale = kind === 'fox' ? 0xffffff : 0xf0d8b0;
  ball(body, 0.46, fur, 0, 0.62, 0).scale.set(1, 1.05, 0.95);
  ball(body, 0.3, pale, 0, 0.54, 0.22).scale.set(1, 1.1, 0.7);
  for (const s of [-1, 1]) { ball(body, 0.17, fur, s * 0.24, 0.14, 0.12).scale.set(1, 0.8, 1.4); ball(body, 0.13, fur, s * 0.45, 0.66, 0.1); }
  const head = group(body, 0, 1.3, 0.05);
  ball(head, 0.4, fur);
  ball(head, 0.2, pale, 0, -0.1, 0.29).scale.set(1.15, 0.8, 0.9);
  ball(head, 0.065, 0x2a1608, 0, -0.03, 0.48);
  for (const s of [-1, 1]) {
    ball(head, 0.055, 0x1a1008, s * 0.15, 0.09, 0.36);
    if (kind === 'fox') { cone(head, 0.15, 0.4, fur, s * 0.23, 0.44, 0, 8); cone(head, 0.08, 0.2, 0x3a1c0c, s * 0.23, 0.56, 0.03, 8); }
    else { const x = kind === 'monkey' ? 0.42 : 0.29; const y = kind === 'monkey' ? 0.02 : 0.33; ball(head, 0.15, fur, s * x, y, 0); ball(head, 0.085, 0xe8908a, s * x, y, 0.09); }
  }
  if (kind !== 'bear') {
    const tail = group(body, 0, 0.45, -0.4);
    for (let i = 0; i < 6; i++) ball(tail, kind === 'fox' ? 0.2 - Math.abs(i - 3) * 0.028 : 0.085, kind === 'fox' && i > 3 ? 0xffffff : fur, 0, i * (kind === 'fox' ? 0.07 : 0.13), -i * 0.17 + (kind === 'monkey' && i > 3 ? (i - 3) * 0.2 : 0));
  }
  g.userData = { body };
  return g;
}

/** Renderer, sun, sky colour and a camera that follows a point of the flat world. */
export class Diorama {
  constructor(root, { across = 18, deep = 17.5, sky = 0x9ad8f0, sun = 0xfff0d0, fill = 0xbfdcff, earth = 0xb08858, fogNear = 45, fogFar = 90 } = {}) {
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.canvas = document.createElement('canvas');
    this.over = document.createElement('canvas');
    for (const c of [this.canvas, this.over]) c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none';
    this.over.style.pointerEvents = 'none';
    root.append(this.canvas, this.over);
    this.g = this.over.getContext('2d');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    polish(this.renderer, { exposure: 0.9, saturation: 1.22, glow: 0.24, shadows: false, env: 0.22 });
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(sky);
    this.scene.fog = new THREE.Fog(sky, fogNear, fogFar);
    this.scene.add(new THREE.HemisphereLight(new THREE.Color(fill).lerp(new THREE.Color(0x7a8ae0), 0.3), earth, 1.05));
    this.sun = new THREE.DirectionalLight(new THREE.Color(sun).lerp(new THREE.Color(0xffa050), 0.55), 2.9);
    this.sun.castShadow = true;
    const n = this.lite ? 1024 : 2048;
    this.sun.shadow.mapSize.set(n, n);
    const c = this.sun.shadow.camera;
    c.left = c.bottom = -20; c.right = c.top = 20; c.near = 1; c.far = 90;
    this.sun.shadow.bias = -0.0008; this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target);
    this.camera = new THREE.PerspectiveCamera(36, 1, 1, 200);
    this.at = { x: 0, y: 0 };
    this.across = across; this.deep = deep;
    this.v = new THREE.Vector3();
    this.w = 1; this.h = 1;
    this.clouds = cloudShadows(); this.scene.add(this.clouds);
  }

  resize(w, h) {
    this.w = w; this.h = h;
    const dpr = Math.min(window.devicePixelRatio || 1, this.lite ? 1.5 : 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.over.width = Math.round(w * dpr); this.over.height = Math.round(h * dpr);
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    // how far back: about 17 tiles across when upright, about 15 tiles of depth when sideways
    const half = Math.tan((this.camera.fov * Math.PI) / 360);
    this.dist = Math.max(this.across / (2 * half * this.camera.aspect), this.deep / (2 * half));
    this.dist = Math.min(this.dist, 46);
    this._aim();
  }

  _aim() {
    const tilt = 0.9; // radians above the ground
    const { x, y } = this.at;
    this.camera.position.set(x, this.dist * Math.sin(tilt), y + this.dist * Math.cos(tilt));
    this.camera.lookAt(x, 0.6, y);
    this.camera.updateMatrixWorld();
    this.sun.target.position.set(x, 0, y);
    this.sun.position.set(x - 20, 18, y + 9);
  }

  /** Follow (x, y) of the flat world; `k` 1 jumps there. */
  follow(x, y, k = 1) { this.at.x += (x - this.at.x) * k; this.at.y += (y - this.at.y) * k; this._aim(); }

  /** Where a point of the flat world (at `up` tiles high) lands on the screen. */
  screen(x, y, up = 0) {
    this.v.set(x, up, y).project(this.camera);
    return [(this.v.x + 1) * 0.5 * this.w, (1 - this.v.y) * 0.5 * this.h];
  }

  render() {
    const t = performance.now() / 1000;
    const map = this.clouds.material.map;
    map.offset.set((t * 0.006) % 1, (t * 0.0025) % 1);
    this.clouds.position.set(this.at.x, 0.09, this.at.y);
    // the shadows stay with the land while the view walks over it
    map.offset.x += (this.at.x / 110) * 2.4; map.offset.y -= (this.at.y / 110) * 2.4;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.scene.traverse((o) => { if (o.material?.map) o.material.map.dispose(); });
    this.renderer.dispose();
    this.canvas.remove(); this.over.remove();
  }
}
