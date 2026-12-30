// Surfaces made in code: noise, then a colour map and a matching normal map drawn on canvases (sand, packed track
// with tyre ruts, layered rock, asphalt). No picture files.
import * as THREE from 'three';

const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };

/** Tiling value noise: x, y in [0, 1), `f` cells across. */
function tnoise(x, y, f) {
  const px = x * f, py = y * f, ix = Math.floor(px), iy = Math.floor(py);
  let fx = px - ix, fy = py - iy;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  const h = (i, j) => hash(((i % f) + f) % f, ((j % f) + f) % f);
  const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), d = h(ix + 1, iy + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
export const fbm = (x, y, f = 4, oct = 4) => {
  let s = 0, a = 0.5, fr = f;
  for (let i = 0; i < oct; i++) { s += a * tnoise(x, y, fr); a *= 0.5; fr *= 2; }
  return s / (1 - a * 2);
};

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

function texture(c, srgb) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** paint(u, v) -> [height 0..1, shade multiplier, mixB 0..1]; colours `a` and `b` are mixed by mixB. */
function surface(w, h, a, b, paint, bump) {
  const col = canvas(w, h), nrm = canvas(w, h);
  const g = col.getContext('2d'), gn = nrm.getContext('2d');
  const ci = g.createImageData(w, h), ni = gn.createImageData(w, h);
  const H = new Float32Array(w * h);
  const A = [(a >> 16) & 255, (a >> 8) & 255, a & 255], B = [(b >> 16) & 255, (b >> 8) & 255, b & 255];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [ht, shade, m] = paint(x / w, y / h);
      H[y * w + x] = ht;
      const k = (y * w + x) * 4;
      for (let n = 0; n < 3; n++) ci.data[k + n] = Math.max(0, Math.min(255, (A[n] + (B[n] - A[n]) * m) * shade));
      ci.data[k + 3] = 255;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H[y * w + ((x + 1) % w)] - H[y * w + ((x + w - 1) % w)]) * bump;
      const dy = (H[((y + 1) % h) * w + x] - H[((y + h - 1) % h) * w + x]) * bump;
      const l = Math.hypot(dx, dy, 1);
      const k = (y * w + x) * 4;
      ni.data[k] = (-dx / l) * 127 + 128; ni.data[k + 1] = (dy / l) * 127 + 128; ni.data[k + 2] = (1 / l) * 127 + 128; ni.data[k + 3] = 255;
    }
  }
  g.putImageData(ci, 0, 0); gn.putImageData(ni, 0, 0);
  return { map: texture(col, true), normalMap: texture(nrm, false) };
}

/** Open sand with wind ripples. */
export function sand(light, dark, size = 256) {
  return surface(size, size, dark, light, (u, v) => {
    const warp = fbm(u, v, 3, 3) * 2.2;
    const rip = Math.sin((v * 14 + u * 4 + warp * 2) * Math.PI * 2) * 0.5 + 0.5;
    const n = fbm(u, v, 8, 4), grain = hash(u * 913, v * 877);
    return [rip * 0.5 + n * 0.8 + grain * 0.06, 0.93 + grain * 0.12, Math.min(1, n * 0.9 + rip * 0.3)];
  }, 2.2);
}

/** The packed track (u across, v along): two pairs of tyre ruts, small stones, cracks. */
export function trackSand(light, dark, size = 256) {
  return surface(size, size * 2, dark, light, (u, v) => {
    const wob = (fbm(u * 0.5, v, 3, 2) - 0.5) * 0.05;
    let rut = 0;
    for (const c of [0.2, 0.34, 0.66, 0.8]) rut = Math.max(rut, Math.max(0, 1 - Math.abs(u + wob - c) / 0.035));
    const tread = rut * (Math.sin(v * 90 * Math.PI) > 0 ? 1 : 0.6);
    const n = fbm(u, v, 9, 4), grain = hash(u * 733, v * 1471);
    const stone = hash(Math.floor(u * 70), Math.floor(v * 140)) > 0.985 ? 1 : 0;
    const edge = Math.max(0, 1 - Math.min(u, 1 - u) / 0.1); // soft loose sand at the sides
    return [n * 0.5 - tread * 0.55 + stone * 0.6 + grain * 0.05, 0.95 + grain * 0.1 - tread * 0.2 - stone * 0.22, Math.min(1, n * 0.85 + edge * 0.5)];
  }, 3);
}

/** Layered rock (u around, v up). */
export function strata(light, dark, size = 256) {
  return surface(size, size, dark, light, (u, v) => {
    const warp = (fbm(u, v, 4, 3) - 0.5) * 0.16;
    const band = fbm(0.3, v + warp, 14, 2);
    const crack = Math.abs(fbm(u, v * 0.3, 12, 3) - 0.5) < 0.03 ? 1 : 0;
    const n = fbm(u, v, 16, 4);
    return [band * 1.2 + n * 0.5 - crack * 0.6, 0.86 + n * 0.28 - crack * 0.3, Math.max(0, Math.min(1, band * 2.2 - 0.6))];
  }, 3.5);
}

/** A rock lump, or (tall) a mesa: a noisy cylinder with ledges. Unit size: radius 1, height 1, base at y = 0. */
export function mesaGeometry(seed, { segs = 40, rings = 16, taper = 0.3, rough = 0.34 } = {}) {
  const g = new THREE.CylinderGeometry(1 - taper, 1, 1, segs, rings, false);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), z = p.getZ(i);
    const y = p.getY(i) + 0.5;
    const a = Math.atan2(z, x) / (Math.PI * 2) + 0.5;
    const ledge = (hash(Math.floor(y * 6), seed) - 0.5) * 0.16;
    const k = 1 + (fbm(a, y * 0.5 + seed * 0.13, 7, 4) - 0.5) * rough * 2 + ledge;
    const top = y > 0.98 ? (fbm(x * 0.5 + 0.5, z * 0.5 + seed, 5, 3) - 0.5) * 0.12 : 0;
    p.setXYZ(i, x * k, y + top, z * k);
  }
  g.computeVertexNormals();
  return g;
}

export function rockGeometry(seed, detail = 1) {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 0.72 + hash(Math.round(x * 9) + seed, Math.round(y * 9) + Math.round(z * 9) * 3) * 0.55;
    p.setXYZ(i, x * k, y * k * 0.72, z * k);
  }
  g.computeVertexNormals();
  return g;
}
