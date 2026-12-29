// The richer look of the first course (owner request, 2026-12-30): craggy mountains, textured rock, a moving sea,
// a warm low sun with haze, soft clouds to fly through and speed lines. Everything is still made in code.
import * as THREE from 'three';

export const SUN_DIR = new THREE.Vector3(-0.42, 0.2, -0.88).normalize();

// ---- noise ------------------------------------------------------------------------------------------------------------

const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const ix = Math.floor(x); const iy = Math.floor(y); const fx = x - ix; const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx); const v = fy * fy * (3 - 2 * fy);
  return (hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u) * (1 - v) + (hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u) * v;
}
/** Sharp crests, like weathered rock: 0..1. */
export function ridged(x, y) {
  let sum = 0; let amp = 0.55; let f = 1;
  for (let i = 0; i < 4; i++) { sum += amp * (1 - Math.abs(noise(x * f, y * f) * 2 - 1)); amp *= 0.5; f *= 2.1; }
  return Math.min(1, sum);
}

// ---- mountains --------------------------------------------------------------------------------------------------------

/** A mountain of radius about 1 and height about 1, coloured by height: sand, green, warm rock, pale crest. */
export function mountainGeometry(seed, segs = 40, rings = 16, snow = true) {
  const pos = []; const col = []; const uv = []; const idx = [];
  const c = new THREE.Color();
  const sand = new THREE.Color(0xd9c294); const green = new THREE.Color(0x557f3c); const rock = new THREE.Color(0x9a948e); const dark = new THREE.Color(0x5c5a5c); const crest = new THREE.Color(0xffffff);
  for (let j = 0; j <= rings; j++) {
    const t = j / rings; // 0 at the summit, 1 at the foot
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a); const sa = Math.sin(a); // noise on the circle, so the seam closes
      const wide = 0.8 + 0.5 * ridged(ca * 1.7 + seed, sa * 1.7 + t * 1.3);
      const r = t * wide;
      const n = ridged(ca * t * 4 + seed * 3.1, sa * t * 4 + seed);
      const h = j === rings ? -0.02 : Math.max(0, Math.pow(1 - t, 1.25) * (0.55 + 0.75 * n));
      pos.push(ca * r, h, sa * r);
      uv.push((i / segs) * 6, h * 3);
      const tint = noise(ca * 5 + seed, h * 9);
      if (h < 0.05) c.copy(sand);
      else if (h < 0.2 + tint * 0.14) c.copy(green).multiplyScalar(0.85 + tint * 0.3);
      else if (snow && h > 0.6 + noise(ca * 9, sa * 9 + seed) * 0.2) c.copy(crest); // snow, lying unevenly
      else c.copy(rock).lerp(dark, noise(ca * 14 + seed, sa * 14 + h * 3)); // dark gullies running down
      col.push(c.r, c.g, c.b);
    }
  }
  const at = (i, j) => j * (segs + 1) + i;
  for (let j = 0; j < rings; j++) for (let i = 0; i < segs; i++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function canvas(size, draw) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  draw(cv.getContext('2d'), size);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function rockMaterial() {
  const tex = canvas(256, (g, s) => {
    const img = g.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const v = 150 + ridged(x / 22, y / 9) * 105 + (hash(x, y) - 0.5) * 30;
      const k = (y * s + x) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, v)); img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, flatShading: true });
}

/** A few different mountains shared by all their copies (instanced, so phones stay smooth). */
export function mountainSet(low) {
  const geos = [1, 2, 3, 4].map((s) => mountainGeometry(s * 7.3, low ? 24 : 40, low ? 10 : 16));
  const mat = rockMaterial();
  return (I, x, z, r, h, rand) => {
    const k = Math.floor(rand() * geos.length);
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28), new THREE.Vector3(r, h, r));
    I.add(`crag${k}`, geos[k], mat, m);
  };
}

/** Small green islets for the sea: the same rock, no snow. */
export function isletSet() {
  const geos = [5, 6].map((s) => mountainGeometry(s * 7.3, 20, 8, false));
  const mat = rockMaterial();
  return (I, x, z, r, h, rand) => {
    const k = Math.floor(rand() * geos.length);
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28), new THREE.Vector3(r, h, r));
    I.add(`islet${k}`, geos[k], mat, m);
  };
}

/** Gives the code-built pillars and arches the same rock. */
export function rockPillar(group) {
  const rock = rockMaterial();
  rock.vertexColors = false; rock.color.set(0x9a948e);
  group.traverse((o) => { if (o.isMesh && o.material.color?.getHex() !== 0x3aa84a) o.material = rock; });
}

const HOUSE = { wall: new THREE.BoxGeometry(1, 1, 1), roof: new THREE.ConeGeometry(0.85, 0.6, 4).rotateY(Math.PI / 4), mat: new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }) };
/** A few little houses with red roofs on the shore. */
export function houses(I, x, z, rand) {
  for (let k = 0; k < 3; k++) {
    const s = 2.2 + rand() * 1.4; const px = x + (rand() - 0.5) * 14; const pz = z + (rand() - 0.5) * 14; const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28);
    const at = (y, sy) => new THREE.Matrix4().compose(new THREE.Vector3(px, y, pz), turn, new THREE.Vector3(s, sy, s));
    I.add('house', HOUSE.wall, HOUSE.mat, at(s * 0.4, s * 0.8), rand() < 0.5 ? 0xf2e6d0 : 0xe0b890);
    I.add('roof', HOUSE.roof, HOUSE.mat, at(s * 1.1, s), rand() < 0.6 ? 0xb8402e : 0x7a3a30);
  }
}

// ---- a glossy toy jet --------------------------------------------------------------------------------------------------

/** What the metal mirrors: a small painted sky (blue above, warm horizon, dark sea). */
export function skyEnvironment(renderer) {
  const tex = canvas(256, (g, s) => {
    const gr = g.createLinearGradient(0, 0, 0, s);
    gr.addColorStop(0, '#4f7ec4'); gr.addColorStop(0.45, '#ffe6c8'); gr.addColorStop(0.52, '#c98d6a'); gr.addColorStop(1, '#14384a');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    soft(g, s * 0.7, s * 0.32, 30, '255,255,255', 1);
  });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(renderer);
  const out = pm.fromEquirectangular(tex).texture;
  pm.dispose(); tex.dispose();
  return out;
}

const metal = (color, env, extra) => new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.3, envMap: env, envMapIntensity: 1.1, ...extra });

/** Gives an existing code-built plane the same shine. */
export function shine(model, env) {
  const made = new Map();
  model.root.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || !m?.isMeshLambertMaterial || m.transparent) return;
    if (!made.has(m)) made.set(m, metal(m.color.getHex(), env, { emissive: m.emissive.getHex(), emissiveIntensity: m.emissiveIntensity }));
    o.material = made.get(m);
  });
  return model;
}

/** Grey paint with panel lines, a few rivets and light wear. */
function panelTexture() {
  const t = canvas(256, (g, s) => {
    g.fillStyle = '#8d9aad'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${hash(i, 2) < 0.5 ? '40,48,64' : '220,228,240'},0.08)`; g.fillRect(hash(i, 3) * s, hash(i, 4) * s, 6 + hash(i, 5) * 34, 4 + hash(i, 6) * 18); }
    g.strokeStyle = 'rgba(30,38,54,0.55)'; g.lineWidth = 1.5;
    for (let k = 24; k < s; k += 46) { g.beginPath(); g.moveTo(0, k); g.lineTo(s, k + 6); g.stroke(); g.beginPath(); g.moveTo(k, 0); g.lineTo(k - 10, s); g.stroke(); }
    g.fillStyle = 'rgba(30,38,54,0.6)';
    for (let i = 0; i < 130; i++) g.fillRect((i * 19) % s, 26 + 46 * (i % 5), 1.6, 1.6);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** The player's plane on the rich course: a sleek grey jet with red tips and twin engines. No weapons. */
export function toyJet(env) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const paint = panelTexture();
  const grey = metal(0xffffff, env, { map: paint, metalness: 0.2, roughness: 0.38, emissive: 0x2a3040 }); const wingPaint = metal(0xf4f7ff, env, { map: paint.clone(), metalness: 0.2, roughness: 0.38, emissive: 0x2a3040 });
  wingPaint.map.repeat.set(0.45, 0.45); wingPaint.map.needsUpdate = true;
  const dark = metal(0x4a5468, env, { roughness: 0.45 }); const red = metal(0xd8262a, env); const black = metal(0x14161c, env, { roughness: 0.6 });
  const glass = metal(0xffc46a, env, { metalness: 0.95, roughness: 0.05 });
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); body.add(o); return o; };
  const lathe = (pts, n = 24) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n).rotateX(Math.PI / 2);
  // fuselage (nose towards -z), a spine and the canopy
  add(lathe([[0.001, -3.5], [0.14, -3.0], [0.3, -2.3], [0.46, -1.3], [0.52, 0], [0.5, 1.0], [0.4, 1.9], [0.001, 2.0]]), grey).scale.set(1.05, 0.78, 1);
  add(new THREE.SphereGeometry(0.36, 18, 14), glass, 0, 0.36, -1.45).scale.set(0.82, 0.8, 2.5);
  add(new THREE.SphereGeometry(0.34, 14, 10), dark, 0, 0.27, -0.2).scale.set(0.8, 0.55, 3.4);
  const flat = (points, depth, mat) => {
    const sh = new THREE.Shape(); points.forEach(([x, z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z)));
    const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 1 }).rotateX(Math.PI / 2), mat);
    body.add(o); return o;
  };
  for (const s of [-1, 1]) {
    // strake, wing, wing-tip rail and the red tip
    flat([[0.35 * s, -2.1], [0.95 * s, -0.55], [0.4 * s, -0.4]], 0.06, dark).position.y = 0.04;
    flat([[0.35 * s, -0.7], [2.85 * s, 0.85], [2.85 * s, 1.35], [0.9 * s, 1.3], [0.35 * s, 1.45]], 0.07, wingPaint).position.y = 0.02;
    flat([[2.3 * s, 0.53], [2.83 * s, 0.87], [2.83 * s, 1.32], [2.3 * s, 1.32]], 0.02, red).position.y = 0.075;
    add(new THREE.CylinderGeometry(0.07, 0.07, 1.25, 10).rotateX(Math.PI / 2), dark, 2.9 * s, 0, 0.95);
    add(new THREE.ConeGeometry(0.07, 0.28, 10).rotateX(-Math.PI / 2), red, 2.9 * s, 0, 0.2);
    // air intake under the strake
    add(new THREE.BoxGeometry(0.34, 0.34, 1.5), dark, 0.55 * s, -0.16, -0.35);
    add(new THREE.BoxGeometry(0.28, 0.27, 0.06), black, 0.55 * s, -0.16, -1.11);
    // tailplane
    flat([[0.55 * s, 1.55], [1.65 * s, 2.45], [1.65 * s, 2.75], [0.55 * s, 2.6]], 0.05, wingPaint).position.y = -0.02;
    // tall canted fin with a red top
    const fin = new THREE.Group(); fin.position.set(0.42 * s, 0.22, 1.0); fin.rotation.z = -0.32 * s; body.add(fin);
    const blade = (pts, mat) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }).rotateY(-Math.PI / 2), mat); o.position.x = 0.03; fin.add(o); return o; };
    blade([[0, 0], [1.2, 0], [1.34, 1.0], [0.9, 1.0]], wingPaint);
    blade([[0.9, 1.0], [1.34, 1.0], [1.4, 1.38], [1.18, 1.38]], red);
    // engine: housing, ringed nozzle and the hot core
    add(lathe([[0.3, -0.9], [0.33, 0.2], [0.3, 0.7]], 18), grey, 0.33 * s, -0.03, 1.5);
    add(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 18, 1, true).rotateX(Math.PI / 2), black, 0.33 * s, -0.03, 2.45);
    add(new THREE.TorusGeometry(0.29, 0.035, 8, 20), dark, 0.33 * s, -0.03, 2.22);
    add(new THREE.CircleGeometry(0.21, 18), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), 0.33 * s, -0.03, 2.55);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvas(64, (g) => { soft(g, 32, 32, 32, '255,140,50', 0.9); soft(g, 32, 32, 11, '255,240,200', 1); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(0.85); halo.position.set(0.33 * s, -0.03, 2.75); body.add(halo);
    add(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: s < 0 ? 0xff3a3a : 0x3aff7a }), 2.9 * s, 0, 1.6);
  }
  // the boost flame behind both engines
  const flame = new THREE.Group();
  const fire = new THREE.MeshBasicMaterial({ color: 0xffa23a, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending });
  const blue = fire.clone(); blue.color.set(0x8ac8ff);
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2.4, 14).rotateX(Math.PI / 2), fire); c.position.set(0.33 * s, -0.03, 1.2); flame.add(c);
    const d = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.1, 12).rotateX(Math.PI / 2), blue); d.position.set(0.33 * s, -0.03, 0.55); flame.add(d);
  }
  flame.position.z = 2.55; flame.visible = false; body.add(flame);
  return { root, body, prop: null, flame, kind: 'jet' };
}

/** Thin white streams from the wing tips, drawn where the plane has just been. */
export function wingTrails() {
  const n = 7; // short: a long one looks like a string tied to the wing
  const make = () => {
    const pos = new Float32Array(n * 3); const col = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const line = new THREE.Line(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    line.frustumCulled = false;
    return { line, pos, col, pts: [] };
  };
  const tips = [make(), make()];
  const group = new THREE.Group(); tips.forEach((t) => group.add(t.line));
  const v = new THREE.Vector3();
  group.userData.step = (model, strength) => {
    model.root.updateMatrixWorld(true);
    tips.forEach((t, k) => {
      v.set((k ? 1 : -1) * 2.9, 0, 1.6).applyMatrix4(model.body.matrixWorld);
      if (t.pts.length && t.pts[0].distanceTo(v) > 40) t.pts.length = 0; // a restart jumps: no line across the map
      t.pts.unshift(v.clone()); if (t.pts.length > n) t.pts.pop();
      for (let i = 0; i < n; i++) {
        const p = t.pts[Math.min(i, t.pts.length - 1)];
        t.pos.set([p.x, p.y, p.z], i * 3);
        const a = strength * (1 - i / (n - 1));
        t.col.set([a, a * 0.95, a * 0.88], i * 3);
      }
      t.line.geometry.attributes.position.needsUpdate = true; t.line.geometry.attributes.color.needsUpdate = true;
    });
  };
  return group;
}

// ---- golden evening ----------------------------------------------------------------------------------------------------

/** A golden sky: deep violet-blue above, molten gold at the horizon, around the sun. */
export function goldenSky() {
  const g = new THREE.SphereGeometry(900, 32, 20);
  const top = new THREE.Color(0x4a4f9a); const mid = new THREE.Color(0xf08a5a); const low = new THREE.Color(0xffd08a); const glow = new THREE.Color(0xfff0c0);
  const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color(); const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    if (v.y > 0.2) c.copy(mid).lerp(top, Math.min(1, (v.y - 0.2) / 0.5)); else c.copy(low).lerp(mid, Math.max(0, v.y / 0.2));
    c.lerp(glow, Math.pow(Math.max(0, v.dot(SUN_DIR)), 8));
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
}

// ---- obstacles and islands ---------------------------------------------------------------------------------------------

/** A rough rock spire in place of the smooth pillar; the same height and about the same width (it is what the plane bumps). */
export function rockSpire(height) {
  const g = new THREE.CylinderGeometry(1.5, 2.9, height, 14, 18);
  const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); const y = pos.getY(i); const z = pos.getZ(i); const a = Math.atan2(z, x);
    const k = 0.78 + 0.42 * ridged(Math.cos(a) * 2.2 + y * 0.16, Math.sin(a) * 2.2 - y * 0.11);
    pos.setXYZ(i, x * k, y, z * k);
    const h = y / height + 0.5;
    c.set(h > 0.9 ? 0xf6f8ff : h < 0.12 ? 0x557f3c : 0x9a948e).multiplyScalar(0.8 + 0.3 * noise(a * 3, y * 0.5));
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const o = new THREE.Mesh(g, rockMaterial()); o.position.y = height / 2;
  const group = new THREE.Group(); group.add(o);
  return group;
}

/** A red suspension bridge (deck of the given width at the group's height, legs reaching down \`drop\`). */
export function suspensionBridge(width, drop, env) {
  const g = new THREE.Group();
  const red = metal(0xc0452f, env, { metalness: 0.35, roughness: 0.45 }); const deck = metal(0x4a4a55, env, { roughness: 0.7 });
  const box = (w, h, d, mat, x, y, z = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z); g.add(o); return o; };
  box(width, 1.0, 4.6, deck, 0, 0.6);
  for (const z of [-2.35, 2.35]) box(width, 0.5, 0.25, red, 0, 1.25, z);
  const half = width / 2 - 1.2; const top = 11;
  for (const s of [-1, 1]) {
    for (const z of [-2.2, 2.2]) box(0.9, drop + top + 4, 0.9, red, s * half, top / 2 - drop / 2 - 2, z);
    for (const y of [top, top * 0.62]) box(1.0, 0.7, 5.0, red, s * half, y);
  }
  for (const z of [-2.2, 2.2]) {
    const sag = (x) => 2.2 + (top - 2.2) * (x / half) ** 2;
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const x = -half + (i / 12) * half * 2; return new THREE.Vector3(x, sag(x), z); }));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.16, 6), red));
    for (let x = -half + 3; x < half - 1; x += 3) box(0.1, sag(x) - 1, 0.1, deck, x, (sag(x) + 1) / 2, z);
  }
  return g;
}

// ---- the sea ----------------------------------------------------------------------------------------------------------

const WATER_VERT = `
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const WATER_FRAG = `
uniform float time, fogNear, fogFar;
uniform vec3 deep, skyLow, skyHigh, sunColor, sunDir, fogColor;
varying vec3 vW;
float hsh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hsh(i), hsh(i + vec2(1, 0)), f.x), mix(hsh(i + vec2(0, 1)), hsh(i + vec2(1, 1)), f.x), f.y); }
vec2 wave(vec2 p, vec2 d, float k, float speed, float a) { return d * cos(dot(p, d) * k + time * speed) * a * k; }
void main() {
  // bend the waves with slow noise, so they do not run in straight stripes
  vec2 p = vW.xz + 22.0 * vec2(vn(vW.xz * 0.045 + time * 0.08), vn(vW.xz * 0.045 + 7.3 - time * 0.06));
  float dist = length(cameraPosition - vW);
  vec2 s = wave(p, vec2(0.8, 0.6), 0.11, 1.3, 0.55) + wave(p, vec2(-0.5, 0.87), 0.23, 1.9, 0.28)
         + wave(p, vec2(0.98, -0.2), 0.47, 2.6, 0.13) + wave(p, vec2(-0.87, -0.5), 0.93, 3.4, 0.06);
  s *= 1.0 / (1.0 + dist * 0.007); // calmer far away, so it does not sparkle into noise
  vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
  vec3 v = normalize(cameraPosition - vW);
  vec3 r = reflect(-v, n);
  float fresnel = 0.08 + 0.92 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
  vec3 sky = mix(skyLow, skyHigh, clamp(r.y * 2.2, 0.0, 1.0));
  vec3 col = mix(deep, sky, fresnel);
  col += sunColor * pow(max(dot(r, sunDir), 0.0), 120.0) * 2.4;
  col = mix(col, fogColor, smoothstep(fogNear, fogFar, dist));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function makeWater(fog) {
  const c = (v) => ({ value: new THREE.Color(v) });
  const mat = new THREE.ShaderMaterial({
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    uniforms: { time: { value: 0 }, fogNear: { value: fog.near }, fogFar: { value: fog.far }, fogColor: { value: fog.color.clone() }, deep: c(0x0b4a66), skyLow: c(0xffbe78), skyHigh: c(0x6a6ab0), sunColor: c(0xffc870), sunDir: { value: SUN_DIR.clone() } },
  });
  return new THREE.Mesh(new THREE.CircleGeometry(1400, 48).rotateX(-Math.PI / 2), mat);
}

// ---- sun glow, clouds -------------------------------------------------------------------------------------------------

const soft = (g, x, y, r, rgb, a) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fill();
};

export function sunGlow() {
  const map = canvas(256, (g) => { soft(g, 128, 128, 128, '255,190,120', 0.85); soft(g, 128, 128, 46, '255,244,214', 1); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  s.scale.setScalar(520);
  return s;
}

/** Soft puffs: some beside the course to fly past and through, the rest far off. */
export function addClouds(scene, track, length, rand, low) {
  const maps = [0, 1, 2].map((k) => canvas(256, (g) => {
    for (let i = 0; i < 26; i++) {
      const x = 50 + hash(i, k) * 156; const y = 108 + hash(k + 3, i) * 52 - (1 - Math.abs(x - 128) / 90) * 26;
      const r = 24 + hash(i, k + 9) * 30;
      soft(g, x, y + 10, r, '190,110,110', 0.45); soft(g, x, y, r, '255,214,170', 0.55);
    }
  }));
  const mats = maps.map((map) => new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0.9 }));
  const n = low ? 30 : 70;
  for (let k = 0; k < n; k++) {
    const f = track.frame(rand() * length);
    const near = k % 3 === 0;
    const off = (near ? 8 + rand() * 24 : 60 + rand() * 170) * (rand() < 0.5 ? -1 : 1);
    const sp = new THREE.Sprite(mats[k % 3]);
    const size = near ? 22 + rand() * 18 : 60 + rand() * 80;
    sp.scale.set(size, size * 0.6, 1);
    sp.position.set(f.p[0] + f.r[0] * off, f.p[1] + (near ? rand() * 14 - 4 : 20 + rand() * 70), f.p[2] + f.r[2] * off);
    scene.add(sp);
  }
}

// ---- speed ------------------------------------------------------------------------------------------------------------

/** Streaks rushing past, hung on the camera; stronger with boost. */
export function speedLines(low) {
  const n = low ? 30 : 56;
  const pos = new Float32Array(n * 6);
  const items = Array.from({ length: n }, (_, i) => ({ a: hash(i, 1) * 6.28, r: 3.2 + hash(i, 2) * 6, z: -hash(i, 3) * 40 }));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.LineBasicMaterial({ color: 0xfff2dc, transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending });
  const lines = new THREE.LineSegments(g, mat); lines.frustumCulled = false;
  lines.userData.step = (dt, boost, moving) => {
    mat.opacity += ((!moving ? 0 : boost ? 0.55 : 0.14) - mat.opacity) * Math.min(1, dt * 5);
    items.forEach((s, i) => {
      s.z += dt * (boost ? 110 : 60);
      if (s.z > -4) s.z -= 40;
      const x = Math.cos(s.a) * s.r; const y = Math.sin(s.a) * s.r * 0.7;
      pos.set([x, y, s.z, x, y, s.z - (boost ? 6 : 2.5)], i * 6);
    });
    g.attributes.position.needsUpdate = true;
  };
  return lines;
}
