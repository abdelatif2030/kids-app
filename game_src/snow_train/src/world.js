// The line in the mountains: a tall timber trestle, snowy forest far below, peaks, stations with waiting people,
// goats, drifts that burst, falling snow. Six routes, each its own hour and weather.
import * as THREE from 'three';
import { makeSkyDome, envFromSky, makeSun } from '../../cozy_kit/cine.js';
import { fbm, mesaGeometry } from '../../cozy_kit/surfaces.js';
import { rnd, scatter, cullCells, merge } from '../../cozy_kit/scatter.js';

export const LOOKS = [
  { top: 0x3a3a70, mid: 0x9a6a90, horizon: 0xe8a898, sun: 0xffb880, sunDir: [-0.5, 0.14, 0.85], lightDir: [-0.7, 0.35, 0.4], sunLight: 0xffb088, sunPower: 2.6, hemi: [0xa89ad8, 0x5a4458, 1.0], clouds: 0.55, cloudColor: 0xf0a8a0, snow: 0xe8e0f4, pine: 0x2a2c48, falling: 700, fog: [50, 300], grade: { tint: 0xfff0f0, saturation: 1.08, strength: 0.8, exposure: 0.95, rays: 0.8, threshold: 1.15 } },
  { top: 0x2a70c8, mid: 0x8ac0ee, horizon: 0xdcecf8, sun: 0xfff4dc, sunDir: [0.4, 0.45, 0.8], lightDir: [0.6, 0.6, 0.3], sunLight: 0xfff0dc, sunPower: 2.5, hemi: [0xc8dcff, 0x7a90a8, 0.9], clouds: 0.45, cloudColor: 0xffffff, snow: 0xf0f6ff, pine: 0x1e4a40, falling: 150, fog: [80, 380], grade: { tint: 0xf6faff, saturation: 1.1, strength: 0.35, exposure: 0.84, rays: 0.35, threshold: 1.45 } },
  { top: 0x050a22, mid: 0x0e2a48, horizon: 0x2a5a70, sun: 0xc8e4ff, sunDir: [0.3, 0.45, 0.84], lightDir: [0.4, 0.7, -0.4], sunLight: 0x90b8f0, sunPower: 1.5, hemi: [0x6ad8b8, 0x1a2038, 1.0], clouds: 0.5, cloudColor: 0x2ac890, stars: 1, snow: 0xc8d8f0, pine: 0x10242c, falling: 300, fog: [45, 280], grade: { tint: 0xeef4ff, saturation: 1.15, strength: 1.0, exposure: 1.08, rays: 0, threshold: 0.95 } },
  { top: 0x6a7686, mid: 0x9aa6b4, horizon: 0xc0cad4, sun: 0xe8ecf4, sunDir: [-0.3, 0.4, 0.87], lightDir: [-0.4, 0.7, 0.5], sunLight: 0xd8e0ec, sunPower: 1.3, hemi: [0xd0dcea, 0x5a6478, 1.2], clouds: 0.9, cloudColor: 0xd8dee8, snow: 0xe0e8f4, pine: 0x24343e, falling: 2200, wind: 1, fog: [20, 150], grade: { tint: 0xf0f6ff, saturation: 0.92, strength: 0.4, exposure: 0.96, rays: 0, threshold: 1.3 } },
  { top: 0x3a8ad8, mid: 0x9ad0f0, horizon: 0xe4f4e8, sun: 0xfff0c8, sunDir: [0.3, 0.35, 0.89], lightDir: [0.55, 0.6, 0.4], sunLight: 0xffeccc, sunPower: 2.8, hemi: [0xd0e8ff, 0x5a7a38, 1.0], clouds: 0.4, cloudColor: 0xffffff, snow: 0x6e9450, pine: 0x2a6a34, caps: 0xf4f8ff, falling: 0, fog: [80, 360], grade: { tint: 0xfffaf0, saturation: 1.15, strength: 0.4, exposure: 0.92, rays: 0.5, threshold: 1.35 } },
  { top: 0x34488c, mid: 0xd89060, horizon: 0xffc070, sun: 0xffb050, sunDir: [-0.35, 0.12, 0.93], lightDir: [-0.65, 0.34, 0.4], sunLight: 0xffb868, sunPower: 3.0, hemi: [0xc0a8d8, 0x6a4a38, 0.95], clouds: 0.45, cloudColor: 0xffc090, snow: 0xf4e4d8, pine: 0x3a2c30, falling: 400, fog: [55, 340], grade: { tint: 0xfff0e0, saturation: 1.14, strength: 0.75, exposure: 0.93, rays: 0.9, threshold: 1.2 } },
  // autumn: orange forest, dry ground
  { top: 0x4a7ab8, mid: 0xc8b0a0, horizon: 0xf4d0a0, sun: 0xffd090, sunDir: [0.35, 0.25, 0.9], lightDir: [0.55, 0.5, 0.4], sunLight: 0xffd0a0, sunPower: 2.8, hemi: [0xd8c8e0, 0x7a5030, 1.0], clouds: 0.45, cloudColor: 0xffe0c0, snow: 0xb89468, pine: 0xa85428, caps: 0xf8f0e8, falling: 0, fog: [70, 340], grade: { tint: 0xfff2e4, saturation: 1.14, strength: 0.45, exposure: 0.92, rays: 0.6, threshold: 1.3 } },
  // a pink dawn
  { top: 0x7a8ae0, mid: 0xf4a8c0, horizon: 0xffd8c8, sun: 0xffd0c0, sunDir: [-0.25, 0.1, 0.96], lightDir: [-0.55, 0.4, 0.6], sunLight: 0xffc0b0, sunPower: 2.4, hemi: [0xd8c0f0, 0x8a6a80, 1.1], clouds: 0.6, cloudColor: 0xffc0d0, snow: 0xfff0f4, pine: 0x5a4a78, falling: 200, fog: [60, 320], grade: { tint: 0xfff2f6, saturation: 1.1, strength: 0.75, exposure: 0.9, rays: 0.8, threshold: 1.25 } },
  // full moon, silver and navy
  { top: 0x020618, mid: 0x0c1838, horizon: 0x243460, sun: 0xf0f4ff, sunDir: [-0.15, 0.32, 0.93], lightDir: [-0.3, 0.75, 0.5], sunLight: 0xb8ccff, sunPower: 1.9, hemi: [0x5a78c0, 0x101830, 1.0], clouds: 0.2, cloudColor: 0x4a5a90, stars: 1, snow: 0xb8c8ea, pine: 0x0c1430, falling: 120, fog: [55, 300], grade: { tint: 0xe8eeff, saturation: 1.08, strength: 1.1, exposure: 1.06, rays: 0.3, threshold: 1.0 } },
  // thick morning fog
  { top: 0xa8b8c0, mid: 0xc8d4d4, horizon: 0xe0e8e4, sun: 0xfff4e0, sunDir: [0.2, 0.3, 0.93], lightDir: [0.4, 0.65, 0.5], sunLight: 0xfff0e0, sunPower: 1.5, hemi: [0xe0ece8, 0x6a7a74, 1.2], clouds: 0.85, cloudColor: 0xf0f4f0, snow: 0xe4ece8, pine: 0x2e4a44, falling: 120, fog: [14, 120], grade: { tint: 0xf6fff8, saturation: 0.95, strength: 0.6, exposure: 0.9, rays: 0.5, threshold: 1.4 } },
  // green summer
  { top: 0x1a6ad8, mid: 0x6ab8f4, horizon: 0xc8ecff, sun: 0xffffe8, sunDir: [-0.4, 0.6, 0.7], lightDir: [-0.55, 0.75, 0.3], sunLight: 0xfff8e8, sunPower: 3.0, hemi: [0xc8e4ff, 0x4a6a28, 1.0], clouds: 0.55, cloudColor: 0xffffff, snow: 0x74944c, pine: 0x1c5c34, caps: 0x8a9a88, falling: 0, fog: [100, 420], grade: { tint: 0xfcfff6, saturation: 1.18, strength: 0.35, exposure: 0.9, rays: 0.25, threshold: 1.4 } },
  // the festival night: lanterns in the snow
  { top: 0x14082c, mid: 0x3a1a58, horizon: 0x8a3a78, sun: 0xffb8e0, sunDir: [0.3, 0.2, 0.93], lightDir: [0.45, 0.6, 0.3], sunLight: 0xd890ff, sunPower: 1.7, hemi: [0xa870d8, 0x301840, 1.1], clouds: 0.4, cloudColor: 0xc060a0, stars: 1, snow: 0xb8b0d0, pine: 0x241440, falling: 600, fog: [45, 290], grade: { tint: 0xfff0ff, saturation: 1.18, strength: 0.8, exposure: 0.92, rays: 0.4, threshold: 1.05 } },
];

const std = (o) => new THREE.MeshStandardMaterial(o);

/** Three skirts and a trunk; the upper side of each skirt carries the snow. */
function pine(color, snow) {
  const parts = [], cols = [];
  const c = new THREE.Color(color), w = new THREE.Color(snow);
  [[1.15, 2.0, 1.5], [0.95, 1.8, 2.5], [0.74, 1.7, 3.5], [0.5, 1.6, 4.6]].forEach(([r, h, y]) => {
    const g = new THREE.ConeGeometry(r, h, 7, 3, true).translate(0, y, 0);
    const p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = p.getY(i) > y - 0.1 ? w : c; col.set([k.r, k.g, k.b], i * 3); }
    parts.push(g.toNonIndexed()); cols.push(col);
    const flat = parts[parts.length - 1], src = new Float32Array(flat.attributes.position.count * 3);
    for (let i = 0; i < flat.attributes.position.count; i++) { const q = flat.attributes.position; const k = q.getY(i) > y + h * 0.12 || Math.sin(q.getX(i) * 23 + q.getZ(i) * 31 + y * 7) > 0.72 ? w : c; src.set([k.r, k.g, k.b], i * 3); }
    cols[cols.length - 1] = src;
    g.dispose();
  });
  let n = 0; for (const g of parts) n += g.attributes.position.count;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3);
  let v = 0;
  parts.forEach((g, i) => { P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3); C.set(cols[i], v * 3); v += g.attributes.position.count; g.dispose(); });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  out.setAttribute('color', new THREE.BufferAttribute(C, 3));
  return out;
}

export function softTexture(noisy) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), img = g.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const d = Math.hypot(x - 64, y - 64) / 64, n = noisy ? fbm(x / 128, y / 128, 5, 4) : 0.75;
    const k = (y * 128 + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 200 + n * 55;
    img.data[k + 3] = Math.max(0, Math.min(255, (1 - d) * (n * 2.1 - 0.45) * 330));
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Bursting snow, smoke and steam: a pool of soft puffs that grow and fade. */
export function makePuffs(scene, n, tex) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    s.visible = false; s.userData.keep = true; scene.add(s); list.push({ s, v: new THREE.Vector3(), t: 0, life: 1 });
  }
  let k = 0;
  return {
    spawn(x, y, z, vx, vy, vz, life, from, to, color, alpha = 0.8, gravity = 0) {
      const p = list[k++ % n];
      p.s.visible = true; p.s.position.set(x, y, z); p.v.set(vx, vy, vz); p.t = 0; p.life = life; p.from = from; p.to = to; p.a = alpha; p.g = gravity;
      p.s.material.color.set(color); p.s.material.rotation = Math.random() * 6.3; p.s.scale.setScalar(from);
    },
    update(dt) {
      for (const p of list) {
        if (!p.s.visible) continue;
        p.t += dt; const u = p.t / p.life;
        if (u >= 1) { p.s.visible = false; continue; }
        p.v.y -= p.g * dt; p.v.x *= 1 - dt * 0.4; p.v.z *= 1 - dt * 0.4;
        p.s.position.addScaledVector(p.v, dt);
        p.s.scale.setScalar(p.from + (p.to - p.from) * Math.sqrt(u));
        p.s.material.opacity = p.a * Math.min(1, u * 8) * (1 - u);
      }
    },
  };
}

/** A woolly sheep: a cloud of curls on four dark legs, with a dark face. */
function sheepMesh() {
  const g = new THREE.Group(); const wool = std({ color: 0xf6f2e8, roughness: 1 }), dark = std({ color: 0x3a2e2a, roughness: 0.9 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const curl = new THREE.IcosahedronGeometry(0.27, 1);
  add(new THREE.SphereGeometry(0.46, 14, 10), wool, 0, 0.85, 0).scale.set(1, 0.95, 1.35);
  for (let i = 0; i < 22; i++) { const a = i * 2.39996, v = 1 - (2 * (i + 0.5)) / 22, r = Math.sqrt(1 - v * v); add(curl, wool, Math.cos(a) * r * 0.42, 0.85 + v * 0.36, Math.sin(a) * r * 0.6); }
  add(new THREE.SphereGeometry(0.22, 12, 10), dark, 0, 1.12, 0.74).scale.set(0.9, 1, 1.15);
  add(curl, wool, 0, 1.33, 0.66);
  const legs = [];
  for (const s of [-1, 1]) {
    add(new THREE.SphereGeometry(0.1, 8, 6), dark, s * 0.25, 1.15, 0.68).scale.set(1.6, 0.6, 0.8);
    add(new THREE.SphereGeometry(0.045, 8, 6), std({ color: 0xffffff }), s * 0.1, 1.19, 0.95);
    add(new THREE.SphereGeometry(0.024, 6, 5), dark, s * 0.1, 1.19, 0.99);
    for (const z of [-0.32, 0.32]) legs.push(add(new THREE.CylinderGeometry(0.075, 0.065, 0.55, 8), dark, s * 0.22, 0.28, z));
  }
  g.userData.legs = legs;
  return g;
}

function goatMesh() {
  const g = new THREE.Group(); const fur = std({ color: 0xd8c8b0, roughness: 0.95 }), dark = std({ color: 0x3a2a20, roughness: 0.9 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  add(new THREE.CapsuleGeometry(0.34, 0.6, 4, 10), fur, 0, 0.75, 0).rotation.x = Math.PI / 2;
  add(new THREE.SphereGeometry(0.24, 12, 10), fur, 0, 1.2, 0.62);
  add(new THREE.SphereGeometry(0.09, 8, 6), dark, 0, 1.14, 0.84);
  const legs = [];
  for (const s of [-1, 1]) { add(new THREE.ConeGeometry(0.05, 0.32, 6), dark, s * 0.12, 1.47, 0.55).rotation.x = -0.5; for (const z of [-0.3, 0.32]) legs.push(add(new THREE.CylinderGeometry(0.07, 0.05, 0.55, 6), dark, s * 0.2, 0.28, z)); }
  g.userData.legs = legs;
  return g;
}

export function buildWorld(renderer, scene, journey, { lite, en }) {
  const look = LOOKS[journey.index], line = journey.line, end = journey.length + 200;
  scene.fog = new THREE.Fog(look.horizon, look.fog[0], look.fog[1]);
  scene.background = new THREE.Color(look.horizon);
  const sky = makeSkyDome(look); scene.add(sky);
  const env = envFromSky(renderer, look, look.snow);
  scene.environment = env.texture; scene.environmentIntensity = 0.6;
  scene.add(new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]));
  const sun = makeSun(scene, look, { lite, span: 24 });
  const cells = [];
  const side = (s, off) => { const p = line.at(s); return { x: p.x + Math.cos(p.a) * off, z: p.z - Math.sin(p.a) * off, a: p.a }; };

  // the valley floor, far below the deck, climbing into hills away from the line
  // Height follows the real distance to the line, not the offset it was built from: where the line bends, the far edge of
  // one stretch lands on top of another and must not rise over the rails.
  const near = []; for (let s = -80; s <= journey.length + 220; s += 6) near.push(line.at(s));
  const clearOf = (x, z) => { let d = 1e9; for (const p of near) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); return Math.sqrt(d); };
  const groundY = (off, s) => { const q = side(s, off); return -13 + fbm(off / 60 + 7, s / 70, 9, 4) * 9 + Math.max(0, clearOf(q.x, q.z) - 45) * 0.14; };
  {
    const offs = [-170, -110, -70, -44, -26, -12, 0, 12, 26, 44, 70, 110, 170];
    const pos = [], idx = [], col = [];
    const low = new THREE.Color(look.snow).multiplyScalar(0.78), high = new THREE.Color(look.snow);
    let rows = 0;
    for (let s = -80; s <= end; s += 6, rows++) for (const off of offs) {
      const p = side(s, off), y = groundY(off, s);
      pos.push(p.x, y, p.z);
      const c = low.clone().lerp(high, Math.min(1, fbm(off / 17, s / 19, 2, 3) * 1.4)); col.push(c.r, c.g, c.b);
    }
    const n = offs.length;
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, std({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide })); m.receiveShadow = true; m.userData.keep = true; scene.add(m);
  }
  // the trestle, the sleepers and the rails
  const box = new THREE.BoxGeometry(1, 1, 1);
  const wood = std({ color: 0x5a3822, roughness: 0.9 }), tie = std({ color: 0x3e2a1c, roughness: 0.85 }), steel = std({ color: 0xc0c8d8, roughness: 0.25, metalness: 0.9 });
  const posts = [], braces = [], ties = [], rails = [], caps = [];
  for (let s = -70; s < end; s += 1) {
    const p = line.at(s);
    for (const off of [-0.78, 0.78]) { const q = side(s + 0.5, off); rails.push([q.x, 0.08, q.z, 0.11, 0.16, 1.08, q.a, 1]); }
    ties.push([p.x, -0.07, p.z, 2.5, 0.14, 0.42, p.a, 0.8 + rnd(s, 3) * 0.4]);
    if (s % 2 === 0) ties.push([side(s, 0).x, -0.3, p.z, 2.9, 0.22, 0.3, p.a, 0.9]);
    if (((s % 5) + 5) % 5 === 0) {
      const depth = -groundY(0, s) - 0.4;
      for (const off of [-1.3, -0.45, 0.45, 1.3]) { const q = side(s, off + Math.sign(off) * depth * 0.04); posts.push([q.x, -0.4 - depth / 2, q.z, 0.3, depth, 0.3, q.a, 0.8 + rnd(s, off) * 0.4]); }
      for (let y = -2; y > -depth; y -= 3.2) braces.push([p.x, y, p.z, 3.6 - y * 0.07, 0.18, 0.18, p.a, 1]);
      if (look.falling) caps.push([p.x, -0.17, p.z, 2.95, 0.07, 0.34, p.a, 1]);
    }
    // snow lying on the sleeper ends and between the rails, uneven like the film
    if (look.falling) {
      for (const off of [-1.08, 1.08]) { const q = side(s, off); caps.push([q.x, 0.02, q.z, 0.3 + rnd(s, off + 7) * 0.18, 0.07, 0.46, q.a, 1]); }
      if (rnd(s, 11) < 0.7) caps.push([p.x, 0.01, p.z, 0.5 + rnd(s, 12) * 0.8, 0.04, 0.3, p.a, 1]);
    }
  }
  scatter(scene, box, wood, posts, cells, false);
  scatter(scene, box, wood, braces, cells, false);
  scatter(scene, box, tie, ties, cells, false);
  scatter(scene, box, steel, rails, cells, false);
  if (caps.length) scatter(scene, box, std({ color: look.snow, roughness: 0.8 }), caps, cells, false);
  // the forest below
  const trees = [];
  const many = lite ? 2800 : 5200;
  for (let i = 0; i < many; i++) {
    const s = -70 + rnd(i, 11) * (end + 70), off = (rnd(i, 12) < 0.5 ? -1 : 1) * (4 + rnd(i, 13) ** 1.3 * 90), q = side(s, off), k = 0.8 + rnd(i, 14) * 0.9;
    if (clearOf(q.x, q.z) < 4) continue; // a bend carried this one onto the line
    trees.push([q.x, groundY(off, s) - 0.4, q.z, k, k * (0.9 + rnd(i, 15) * 0.5), k, rnd(i, 16) * 6, 0.85 + rnd(i, 17) * 0.3]);
  }
  scatter(scene, pine(look.pine, look.caps ? look.pine : look.snow), std({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), trees, cells, false);
  // peaks all round
  const peaks = new THREE.Group(); peaks.userData.keep = true; scene.add(peaks);
  const rock = new THREE.Color(look.pine).lerp(new THREE.Color(look.horizon), 0.35), white = new THREE.Color(look.caps || look.snow);
  for (let i = 0; i < 14; i++) {
    const g = mesaGeometry(i + 3, { segs: 22, rings: 12, taper: 0.94, rough: 0.38 });
    g.computeBoundingBox();
    const { min, max } = g.boundingBox, p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let k = 0; k < p.count; k++) { const u = (p.getY(k) - min.y) / (max.y - min.y); const c = u + Math.sin(p.getX(k) * 17 + p.getZ(k) * 11) * 0.09 > 0.45 ? white : rock; col.set([c.r, c.g, c.b], k * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, std({ vertexColors: true, roughness: 0.95, fog: false, flatShading: true }));
    const a = (i / 14) * Math.PI * 2, h = 55 + rnd(i, 61) * 65;
    m.scale.set(80 + rnd(i, 62) * 60, h, 90); m.position.set(Math.sin(a) * 520, -36, Math.cos(a) * 520); peaks.add(m);
  }

  // stations: a platform beside the line, a lit hut, a sign and people waiting
  const sign = (text) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#14304a'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#ffd23a'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 116);
    g.fillStyle = '#fff'; g.font = '900 62px Tajawal, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68, 476);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const stations = journey.stations.map((st) => {
    const g = new THREE.Group(); g.userData.keep = true;
    const q = line.at(st.s); g.position.set(q.x, 0, q.z); g.rotation.y = q.a; scene.add(g);
    const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const plank = std({ color: 0x8a5a34, roughness: 0.85 });
    add(new THREE.BoxGeometry(3.4, 0.3, 17), plank, 3.4, 0.45, -5);
    add(new THREE.BoxGeometry(3.4, 0.06, 17), std({ color: look.snow, roughness: 0.8 }), 3.4, 0.62, -5).scale.x = 0.4;
    for (let z = -12; z <= 2; z += 4.6) add(new THREE.BoxGeometry(0.3, 13, 0.3), wood, 4.6, -6, z);
    add(new THREE.BoxGeometry(1.9, 2.4, 3.4), std({ color: 0x7a3a2a, roughness: 0.8 }), 4.6, 1.8, -9);
    add(new THREE.BoxGeometry(2.6, 0.3, 4.2), std({ color: look.snow, roughness: 0.7 }), 4.6, 3.15, -9);
    for (const z of [-9.9, -8.1]) add(new THREE.BoxGeometry(0.06, 0.9, 0.8), std({ color: 0xffd890, emissive: 0xffa030, emissiveIntensity: 2.5 }), 3.63, 1.9, z);
    for (const z of [-1, 2.6]) { add(new THREE.CylinderGeometry(0.07, 0.07, 3, 8), std({ color: 0x20242c }), 4.7, 2.1, z); add(new THREE.SphereGeometry(0.22, 10, 8), std({ color: 0xffe0a0, emissive: 0xffb040, emissiveIntensity: 5 }), 4.7, 3.7, z); }
    const board = add(new THREE.PlaneGeometry(3.4, 0.86), new THREE.MeshBasicMaterial({ map: sign(en ? `${st.name[1]} station` : `محطة ${st.name[0]}`), }), 4.4, 3.6, 0.8); board.rotation.y = -Math.PI / 2;
    // a second face on the back: one two-sided board would show the name mirrored from behind
    const back = add(board.geometry, board.material, 4.44, 3.6, 0.8); back.rotation.y = Math.PI / 2;
    const people = [0, 1, 2, 3, 4].map((i) => {
      const h = new THREE.Group(); const coat = std({ color: [0xd8342a, 0x2a78c8, 0xf0b020, 0x3a9a5a, 0x8a4ab0][i], roughness: 0.9 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.55, 4, 10), coat); body.position.y = 0.75; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), std({ color: 0xd8a078, roughness: 0.8 })); head.position.y = 1.45;
      const hat = new THREE.Mesh(new THREE.SphereGeometry(0.23, 12, 6, 0, 6.3, 0, 1.4), coat); hat.position.y = 1.52;
      h.add(body, head, hat); h.position.set(2.5 + (i % 2) * 0.8, 0.6, -i * 2.1); g.add(h);
      return h;
    });
    return { people, home: people.map((p) => p.position.clone()) };
  });
  // a wooden crossing over the rails where each animal walks, with a yellow lamp post on both sides
  for (const gt of journey.goats) {
    const q = line.at(gt.s); const g = new THREE.Group(); g.position.set(q.x, 0, q.z); g.rotation.y = q.a; g.userData.keep = true; scene.add(g);
    const piece = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const board = std({ color: 0xb07a44, roughness: 0.85 });
    for (let k = -2; k <= 2; k++) piece(9.4, 0.1, 0.44, board, 0, 0.14, k * 0.48);
    for (const sx of [-4.6, 4.6]) {
      piece(0.16, 2.2, 0.16, wood, sx, 1.1, 1.5);
      piece(0.62, 0.62, 0.08, std({ color: 0xffd21a, emissive: 0xaa7a00, emissiveIntensity: 0.9 }), sx, 2.35, 1.5).rotation.z = Math.PI / 4;
      piece(0.1, 1.8, 0.1, wood, sx, -0.8, 0);
    }
  }
  const goats = journey.goats.map((gt, i) => { const m = i % 2 ? sheepMesh() : goatMesh(); m.scale.setScalar(1.75);
    // the little one that follows its mother across
    const lamb = i % 2 ? sheepMesh() : goatMesh(); lamb.scale.setScalar(0.55); lamb.position.set(0.15, 0, -1.35); m.add(lamb); m.userData.legs.push(...lamb.userData.legs); const q = line.at(gt.s); m.position.set(q.x, 0, q.z); m.rotation.y = q.a + Math.PI + 0.7; m.userData.keep = true; scene.add(m); return m; });
  const white2 = std({ color: 0xf4f8ff, roughness: 0.75, emissive: 0x1a2238 });
  const drifts = journey.drifts.map((d) => {
    const g = new THREE.Group(); const q = line.at(d.s); g.position.set(q.x, 0, q.z); g.rotation.y = q.a; g.userData.keep = true; scene.add(g);
    for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + rnd(i, d.s) * 0.45, 1), white2); m.position.set((rnd(i, 1) - 0.5) * 2.4, 0.3 + rnd(i, 2) * 0.7, (rnd(i, 3) - 0.5) * 1.6); m.castShadow = true; g.add(m); }
    return g;
  });
  // the finish arch
  {
    const q = line.at(journey.length + 4); const g = new THREE.Group(); g.position.set(q.x, 0, q.z); g.rotation.y = q.a; g.userData.keep = true; scene.add(g);
    for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.35, 6, 0.35), wood); m.position.set(s * 2.4, 3, 0); g.add(m); }
    const b = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.2), new THREE.MeshBasicMaterial({ map: sign(en ? 'Finish' : 'خط النهاية') })); b.position.y = 5.6; b.rotation.y = Math.PI; g.add(b);
    const behind = new THREE.Mesh(b.geometry, b.material); behind.position.set(0, 5.6, 0.04); g.add(behind);
  }
  // falling snow
  const count = Math.round(look.falling * (lite ? 0.6 : 1.8)); // a driving storm, lighter on phones
  let flakes = null;
  if (count) {
    const P = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) P.set([(rnd(i, 1) - 0.5) * 60, rnd(i, 2) * 26 - 4, (rnd(i, 3) - 0.5) * 60], i * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    flakes = new THREE.Points(g, new THREE.PointsMaterial({ map: softTexture(false), size: look.wind ? 0.3 : 0.22, transparent: true, depthWrite: false, color: 0xffffff }));
    flakes.frustumCulled = false; flakes.userData.keep = true; scene.add(flakes);
  }
  let last = 0;
  return {
    look, sky, stations, goats, drifts,
    update(camera, pos, time) {
      const dt = Math.min(0.05, time - last); last = time;
      sky.follow(camera); sun.follow(pos.x, pos.z);
      peaks.position.set(camera.position.x, 0, camera.position.z);
      cullCells(cells, camera, look.fog[1] + 40);
      if (flakes) {
        const P = flakes.geometry.attributes.position;
        for (let i = 0; i < P.count; i++) {
          const gust = 1 + 0.45 * Math.sin(time * 0.7 + (i % 7));
          let y = P.getY(i) - dt * (look.wind ? 4 : 2.2), x = P.getX(i) + dt * (look.wind ? 14 : 2.4) * gust;
          if (y < -4) y += 26; if (x > 30) x -= 60;
          P.setY(i, y); P.setX(i, x);
        }
        P.needsUpdate = true; flakes.position.set(pos.x, 0, pos.z);
      }
    },
    dispose() { env.dispose(); },
  };
}
