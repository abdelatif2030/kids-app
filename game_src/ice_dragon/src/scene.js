// The look of the oasis: a real-looking dragon, ice crystal walls, little temples, barrels, snow and water.
// Everything is built from shapes; parts that share a material are baked into one mesh.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const mats = new Map();
export function S(color, { rough = 0.6, metal = 0, glow = 0, alpha = 1, flat = false } = {}) {
  const k = `${color}|${rough}|${metal}|${glow}|${alpha}|${flat}`;
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, emissive: color, emissiveIntensity: glow, transparent: alpha < 1, opacity: alpha, flatShading: flat }));
  return mats.get(k);
}
const G = {
  ball: new THREE.SphereGeometry(0.5, 18, 14), cone: new THREE.ConeGeometry(0.5, 1, 10), shard: new THREE.ConeGeometry(0.5, 1, 6),
  box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16), ring: new THREE.TorusGeometry(0.5, 0.06, 8, 24), gem: new THREE.OctahedronGeometry(0.5, 0),
};
const hash = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };

// parts: [geometry name, material, x, y, z, sx, sy, sz, rx, ry, rz] → one group with one mesh per material
export function bake(parts) {
  const by = new Map(); const q = new THREE.Quaternion(); const e = new THREE.Euler(); const m = new THREE.Matrix4();
  for (const [g, mat, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0] of parts) {
    let geo = G[g].clone(); if (geo.index) geo = geo.toNonIndexed();
    q.setFromEuler(e.set(rx, ry, rz)); m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
    geo.applyMatrix4(m);
    if (!by.has(mat)) by.set(mat, []);
    by.get(mat).push(geo);
  }
  const group = new THREE.Group();
  for (const [mat, list] of by) {
    const merged = mergeGeometries(list, false); list.forEach((g) => g.dispose());
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, mat); mesh.castShadow = !mat.transparent; mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}

const shade = (c, f) => new THREE.Color(c).multiplyScalar(f).getHex();

/** The head faces +z: snout, open jaw with teeth, big eyes with brows, curved horns, ear fins and whiskers. */
export function dragonHead(color, sz) {
  const skin = S(color, { rough: 0.4, metal: 0.15 }); const dark = S(shade(color, 0.55), { rough: 0.5 });
  const horn = S(0xffd766, { rough: 0.25, metal: 0.5 }); const white = S(0xffffff, { rough: 0.3 }); const black = S(0x101018); const red = S(0xd8344a); const ice = S(0xc8f4ff, { rough: 0.15, glow: 0.25 });
  const p = [
    ['ball', skin, 0, 1.0, 0, 1.25, 1.1, 1.2], ['ball', skin, 0, 0.9, 0.62, 0.9, 0.6, 0.95], ['ball', dark, 0, 0.55, 0.52, 0.78, 0.26, 0.82],
    ['ball', red, 0, 0.68, 0.7, 0.6, 0.12, 0.6], ['ball', S(shade(color, 1.25), { rough: 0.5 }), 0, 0.5, 0.2, 0.9, 0.5, 0.9],
  ];
  for (const s of [-1, 1]) {
    p.push(['ball', white, s * 0.34, 1.34, 0.4, 0.34], ['ball', black, s * 0.37, 1.35, 0.55, 0.17], ['ball', white, s * 0.34, 1.41, 0.62, 0.06]);
    p.push(['box', dark, s * 0.36, 1.56, 0.42, 0.42, 0.09, 0.2, 0, 0, s * 0.35]);
    p.push(['ball', black, s * 0.17, 1.04, 1.05, 0.11]);
    for (let k = 0; k < 3; k++) p.push(['cone', white, s * (0.34 - k * 0.08), 0.68, 0.78 + k * 0.12, 0.09, 0.18, 0.09, Math.PI]);
    p.push(['cone', horn, s * 0.42, 1.72, -0.2, 0.3, 0.8, 0.3, -0.55, 0, -s * 0.45], ['cone', horn, s * 0.63, 2.05, -0.48, 0.15, 0.45, 0.15, -1.0, 0, -s * 0.2]);
    for (let k = 0; k < 3; k++) p.push(['cone', ice, s * 0.72, 1.12 - k * 0.2, -0.15 - k * 0.06, 0.2, 0.55 - k * 0.1, 0.07, -0.5, 0, -s * (1.25 + k * 0.25)]);
    p.push(['box', horn, s * 0.6, 0.86, 0.98, 0.62, 0.04, 0.04, 0, -s * 0.5, -s * 0.25]);
  }
  for (let k = 0; k < 4; k++) p.push(['shard', ice, 0, 1.68 - k * 0.1, 0.12 - k * 0.24, 0.16, 0.42 - k * 0.04, 0.16, -0.4]);
  const g = bake(p); g.scale.setScalar(sz / 1.45);
  return g;
}

/** A body ring: round scales, a pale belly, a row of back fins and little side plates. */
export function dragonSegment(color, sz, i, tail) {
  const skin = S(color, { rough: 0.4, metal: 0.15 }); const light = S(shade(color, 1.3), { rough: 0.55 }); const ice = S(0xc8f4ff, { rough: 0.15, glow: 0.25 });
  const scale = S(shade(color, 0.72), { rough: 0.35, metal: 0.25 });
  const p = [['ball', skin, 0, 0.85, 0, 1.15, 1.0, 1.25], ['ball', light, 0, 0.55, 0, 0.95, 0.55, 1.05]];
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) p.push(['ball', scale, s * 0.42, 1.16 - (k === 1 ? 0.06 : 0), -0.38 + k * 0.38, 0.34, 0.2, 0.4]);
  p.push(['shard', ice, 0, 1.52, 0.1, 0.2, 0.62, 0.42, -0.35], ['shard', ice, 0, 1.4, -0.35, 0.16, 0.42, 0.3, -0.5]);
  for (const s of [-1, 1]) p.push(['cone', ice, s * 0.66, 0.78, 0, 0.3, 0.42, 0.08, 0, 0, -s * 1.9]);
  if (tail) p.push(['shard', skin, 0, 0.85, -0.95, 0.62, 1.1, 0.5, -Math.PI / 2], ['shard', ice, 0, 0.95, -1.55, 0.8, 0.7, 0.1, -Math.PI / 2]);
  const g = bake(p); g.scale.setScalar(sz / 1.4);
  return g;
}

/** A maze wall: a low snow bank with a run of ice crystals of different heights. */
export function crystalWalls(walls, color) {
  const bank = S(0xf4fbff, { rough: 0.9 }); const ice = S(shade(color, 0.5), { rough: 0.08, metal: 0.4, glow: 0.22, flat: true }); const tip = S(0xf2fdff, { rough: 0.1, glow: 0.3, flat: true });
  const p = []; let n = 0;
  for (const w of walls) {
    p.push(['box', bank, w.x, 0.5, w.z, w.hw * 2 + 0.1, 0.3, w.hd * 2 + 0.1]);
    const along = w.hw >= w.hd; const len = (along ? w.hw : w.hd) * 2; const thick = (along ? w.hd : w.hw) * 2;
    const count = Math.max(2, Math.round(len / 0.62));
    for (let i = 0; i < count; i++) {
      const t = -len / 2 + (i + 0.5) * (len / count); const h = 1.25 + hash(++n) * 1.0; const r = Math.min(thick, 0.95) * (0.75 + hash(n + 9) * 0.35);
      const x = w.x + (along ? t : (hash(n + 3) - 0.5) * 0.15); const z = w.z + (along ? (hash(n + 3) - 0.5) * 0.15 : t);
      p.push(['shard', ice, x, 0.55 + h / 2, z, r, h, r, 0, hash(n + 5) * TAU, (hash(n + 7) - 0.5) * 0.24]);
      if (i % 2) p.push(['gem', tip, x + 0.22, 0.75, z + 0.22, 0.3, 0.5, 0.3, 0, hash(n) * 3, 0.3]);
    }
  }
  return bake(p);
}

/** A little stone temple with four columns, a dome and a glowing crystal of its gift. */
export function shrine(kind) {
  const stone = S(0xd9c39a, { rough: 0.85 }); const trim = S(0x9a7b52, { rough: 0.8 }); const gold = S(0xffd766, { rough: 0.25, metal: 0.5 });
  const gift = kind === 'ally' ? 0x4af08a : kind === 'frost' ? 0x6ad8ff : 0xffc62a;
  const p = [['box', trim, 0, 0.2, 0, 1.9, 0.4, 1.9], ['box', stone, 0, 0.45, 0, 1.6, 0.14, 1.6], ['box', stone, 0, 1.72, 0, 1.6, 0.2, 1.6], ['ball', S(0x3a9ad0, { rough: 0.3, metal: 0.3 }), 0, 1.82, 0, 1.3, 0.8, 1.3], ['cone', gold, 0, 2.4, 0, 0.2, 0.45, 0.2]];
  for (const x of [-1, 1]) for (const z of [-1, 1]) p.push(['cyl', stone, x * 0.62, 1.06, z * 0.62, 0.24, 1.1, 0.24], ['cyl', gold, x * 0.62, 1.58, z * 0.62, 0.36, 0.1, 0.36]);
  const g = bake(p);
  const gem = new THREE.Mesh(G.gem, S(gift, { rough: 0.1, glow: 0.75 })); gem.position.y = 1.08; gem.scale.set(0.6, 0.85, 0.6); g.add(gem); g.userData.gem = gem;
  return g;
}

export function barrel() {
  const wood = S(0xc8402a, { rough: 0.55 }); const hoop = S(0x4a4a58, { rough: 0.35, metal: 0.6 }); const sign = S(0xffd23a, { rough: 0.5, glow: 0.2 });
  const p = [['cyl', wood, 0, 0.66, 0, 0.9, 1.1, 0.9], ['ball', wood, 0, 0.66, 0, 1.0, 0.9, 1.0]];
  for (const y of [0.22, 0.66, 1.1]) p.push(['ring', hoop, 0, y, 0, y === 0.66 ? 0.98 : 0.89, y === 0.66 ? 0.98 : 0.89, 0.9, Math.PI / 2]);
  p.push(['gem', sign, 0, 0.88, 0.48, 0.36, 0.46, 0.1], ['cyl', hoop, 0, 1.3, 0, 0.08, 0.2, 0.08], ['ball', S(0xff8a2a, { glow: 0.9 }), 0.03, 1.46, 0, 0.16]);
  return bake(p);
}

/** The hero's staff, carried beside the child. */
export function staff(color) {
  const g = bake([['cyl', S(0x8a5a2a), 0, 0.9, 0, 0.1, 1.8, 0.1], ['ring', S(0xffd766, { metal: 0.5, rough: 0.25 }), 0, 1.9, 0, 0.42, 0.42, 0.42], ['gem', S(color, { glow: 0.9, rough: 0.1 }), 0, 1.9, 0, 0.3, 0.42, 0.3]]);
  return g;
}

/** Falling snow: one cloud of points that wraps from the ground back to the sky. */
export function snowfall(n = 260, span = 34) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = (hash(i) - 0.5) * span; pos[i * 3 + 1] = hash(i + 1) * 14; pos[i * 3 + 2] = (hash(i + 2) - 0.5) * span; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  const gr = x.createRadialGradient(16, 16, 1, 16, 16, 15); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const points = new THREE.Points(geo, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 0.34, transparent: true, depthWrite: false }));
  points.frustumCulled = false;
  return { points, update(dt, t) { for (let i = 0; i < n; i++) { let y = pos[i * 3 + 1] - dt * (0.9 + (i % 5) * 0.2); if (y < 0.2) y += 14; pos[i * 3 + 1] = y; pos[i * 3] += Math.sin(t + i) * dt * 0.25; } geo.attributes.position.needsUpdate = true; } };
}

function canvasTexture(size, draw, repeat) {
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 4;
  return t;
}
/** Frozen ground: soft snow patches, sparkles and a few cracks, tinted by the level's colour. */
export const snowTexture = () => canvasTexture(512, (g, s) => {
  g.fillStyle = '#eef8ff'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 90; i++) { const x = hash(i) * s; const y = hash(i + 50) * s; const r = 14 + hash(i + 9) * 50; const gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, i % 2 ? 'rgba(255,255,255,.95)' : 'rgba(170,214,245,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  g.strokeStyle = 'rgba(110,170,215,.55)'; g.lineWidth = 2;
  for (let i = 0; i < 14; i++) { let x = hash(i + 200) * s; let y = hash(i + 300) * s; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (hash(i * 7 + k) - 0.5) * 60; y += (hash(i * 11 + k) - 0.5) * 60; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(hash(i + 400) * s, hash(i + 700) * s, 2, 2); }
}, 2);
/** Water: bright ripple lines over a clear base, moved a little every frame. */
export const waterTexture = () => canvasTexture(256, (g, s) => {
  g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, s, s); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const x = hash(i) * s; const y = hash(i + 90) * s; const w = 10 + hash(i + 40) * 26; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 7, x + w, y); g.stroke(); }
}, 14);

/** Bumps for the frozen ground: wind ripples and drift mounds turned into a normal map. */
export function reliefTexture() {
  const N = 256;
  const h = new Float32Array(N * N);
  const value = (x, y, f, o) => { const fx = (x / N) * f, fy = (y / N) * f; const ix = Math.floor(fx), iy = Math.floor(fy); const tx = fx - ix, ty = fy - iy; const at = (a, b) => hash(((a + f) % f) * 57 + ((b + f) % f) * 131 + o); const s = (t) => t * t * (3 - 2 * t); return (at(ix, iy) * (1 - s(tx)) + at(ix + 1, iy) * s(tx)) * (1 - s(ty)) + (at(ix, iy + 1) * (1 - s(tx)) + at(ix + 1, iy + 1) * s(tx)) * s(ty); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = value(x, y, 6, 1) * 1.6 + value(x, y, 14, 9) * 0.7 + value(x, y, 40, 23) * 0.25 + Math.sin(((x + value(x, y, 8, 5) * 50) / N) * Math.PI * 24) * 0.08;
  const c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); const im = g.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)]) * 2.2;
    const dy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * 2.2;
    const l = Math.hypot(dx, dy, 1); const i = (y * N + x) * 4;
    im.data[i] = (-dx / l * 0.5 + 0.5) * 255; im.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; im.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); t.anisotropy = 4;
  return t;
}

/** Soft low clouds drifting over the water round the island. */
export function mist(n = 26) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 22; i++) { const x = 30 + hash(i) * 68; const y = 45 + hash(i + 31) * 38; const r = 14 + hash(i + 77) * 22; const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0.22 + hash(i + 5) * 0.2, color: i % 3 ? 0xffffff : 0xffe4c4 }));
    const a = i * 2.399; const r = 17 + hash(i + 9) * 18; const size = 6 + hash(i + 13) * 8;
    s.position.set(Math.cos(a) * r, 0.2 + hash(i + 3) * 0.6, Math.sin(a) * r); s.scale.set(size, size * 0.55, 1); s.userData.a = a; s.userData.r = r;
    group.add(s);
  }
  return { group, update(t) { for (const s of group.children) { const a = s.userData.a + t * 0.012; s.position.x = Math.cos(a) * s.userData.r; s.position.z = Math.sin(a) * s.userData.r; } } };
}
