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
export function mountainGeometry(seed, segs = 40, rings = 16) {
  const pos = []; const col = []; const uv = []; const idx = [];
  const c = new THREE.Color();
  const sand = new THREE.Color(0xe8c98a); const green = new THREE.Color(0x5f8f3a); const rock = new THREE.Color(0xa86a48); const dark = new THREE.Color(0x7a4a38); const crest = new THREE.Color(0xe9b98c);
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
      else if (h < 0.24 + tint * 0.14) c.copy(green).multiplyScalar(0.85 + tint * 0.3);
      else if (h > 0.72) c.copy(crest);
      else c.copy(rock).lerp(dark, noise(h * 22, a * 2 + seed) * 0.9); // bands of rock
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

/** Gives the code-built pillars and arches the same rock. */
export function rockPillar(group) {
  const rock = rockMaterial();
  rock.vertexColors = false; rock.color.set(0xb5785a);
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
  vec2 p = vW.xz + 9.0 * vec2(vn(vW.xz * 0.045 + time * 0.08), vn(vW.xz * 0.045 + 7.3 - time * 0.06));
  float dist = length(cameraPosition - vW);
  vec2 s = wave(p, vec2(0.8, 0.6), 0.11, 1.3, 0.55) + wave(p, vec2(-0.5, 0.87), 0.23, 1.9, 0.28)
         + wave(p, vec2(0.98, -0.2), 0.47, 2.6, 0.13) + wave(p, vec2(-0.87, -0.5), 0.93, 3.4, 0.06);
  s *= 1.0 / (1.0 + dist * 0.004); // calmer far away, so it does not sparkle into noise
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
    uniforms: { time: { value: 0 }, fogNear: { value: fog.near }, fogFar: { value: fog.far }, fogColor: { value: fog.color.clone() }, deep: c(0x0d5b78), skyLow: c(0xffb987), skyHigh: c(0x6a78c8), sunColor: c(0xffd9a0), sunDir: { value: SUN_DIR.clone() } },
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
  s.scale.setScalar(360);
  return s;
}

/** Soft puffs: some beside the course to fly past and through, the rest far off. */
export function addClouds(scene, track, length, rand, low) {
  const maps = [0, 1, 2].map((k) => canvas(256, (g) => {
    for (let i = 0; i < 26; i++) {
      const x = 50 + hash(i, k) * 156; const y = 108 + hash(k + 3, i) * 52 - (1 - Math.abs(x - 128) / 90) * 26;
      const r = 24 + hash(i, k + 9) * 30;
      soft(g, x, y + 10, r, '214,150,140', 0.35); soft(g, x, y, r, '255,232,214', 0.5);
    }
  }));
  const mats = maps.map((map) => new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0.8 }));
  const n = low ? 22 : 46;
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
