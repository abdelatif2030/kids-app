// Every model of «أسماك الأعماق», built from shapes in code: the player's fish (a blue fusilier with a yellow stripe,
// like the video), shrimp, plankton, sardines, damselfish, striped butterflyfish, a round spotted pufferfish, the big
// grouper, mackerel, squid with tentacles, barracuda, glowing lanternfish, the anglerfish with its light, tuna and the
// shark; and the sea: sand with light ripples, rock arches, corals, sea fans, kelp, and the dark trench. Faces +z.
import * as THREE from 'three';
import { skinMerge } from '../../cozy_kit/merge_static.js';
import { fishOf, pufferOf, squidOf } from './creatures.js';

const cache = new Map();
export function mat(color, emissive = 0, ei = 1) {
  const k = `${color}|${emissive}|${ei}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: ei }));
  return cache.get(k);
}
export function shiny(color) {
  const k = `p${color}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshPhongMaterial({ color, shininess: 70, specular: 0x88aacc }));
  return cache.get(k);
}
export const basic = (color, opts = {}) => new THREE.MeshBasicMaterial({ color, ...opts });
export function ball(r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 14) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4)), m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  return o;
}
export function cyl(rt, rb, h, m, x = 0, y = 0, z = 0, seg = 10) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  return o;
}
/** A fish of length 1 (z), with a wagging tail. Its many little parts are merged into a few SkinnedMeshes (one per
 *  material, the tail is a bone) so a creature costs ~5 draw calls instead of ~25. Same look. */
export function makeFish(kind) {
  const f = buildFish(kind);
  const bones = f.tail && f.tail.isBone ? [f.tail] : [];
  skinMerge(f.root, bones, f.bell ? [f.bell] : [], { rootBone: true, cull: true });
  return f;
}

function buildFish(kind) {
  if (kind === 'puffer') return pufferOf();
  if (kind === 'squid') return squidOf();
  if (kind === 'shrimp') return makeShrimp();
  if (kind === 'plankton') return makePlankton();
  if (kind === 'jelly') return makeJelly();
  if (kind === 'sting') return makeJelly(0xe84ad8, 0x7a1070, 0.85);
  return fishOf(kind);
}

/** A pink see-through jellyfish with a pulsing bell and trailing tentacles (like the video). */
function makeJelly(color = 0xff9ac8, emissive = 0x6a1a3a, opacity = 0.6) {
  const root = new THREE.Group();
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhongMaterial({ color, emissive, transparent: true, opacity, shininess: 80, side: THREE.DoubleSide, depthWrite: false }));
  root.add(bell);
  for (const s of [-1, 1]) root.add(ball(0.07, basic(0xffffff), s * 0.14, 0.14, 0.46), ball(0.04, basic(0x10182a), s * 0.14, 0.135, 0.52));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const tt = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.008, 0.9 + (i % 3) * 0.3, 4), new THREE.MeshBasicMaterial({ color: 0xffc8e0, transparent: true, opacity: 0.55, depthWrite: false }));
    tt.position.set(Math.cos(a) * 0.3, -0.5, Math.sin(a) * 0.3);
    root.add(tt);
  }
  return { root, bell, tail: null };
}

function makeShrimp() {
  const root = new THREE.Group();
  for (let i = 0; i < 5; i++) root.add(ball(0.13 - i * 0.015, shiny(0xff9a7a), 0, Math.sin(i * 0.5) * 0.08, 0.25 - i * 0.12, 1, 0.9, 0.9, 10));
  for (const s of [-1, 1]) { const a = cyl(0.008, 0.008, 0.6, mat(0xff8a6a), s * 0.06, 0.08, 0.5, 4); a.rotation.x = 1.2; root.add(a); }
  for (const s of [-1, 1]) { root.add(ball(0.045, mat(0xffffff), s * 0.11, 0.07, 0.3)); root.add(ball(0.028, mat(0x111111), s * 0.14, 0.072, 0.32)); }
  const tail = new THREE.Bone();
  tail.position.z = -0.38;
  tail.add(ball(0.1, mat(0xff8a6a), 0, 0, 0, 1, 0.3, 0.8));
  root.add(tail);
  return { root, tail };
}

function makePlankton() {
  const root = new THREE.Group();
  root.add(ball(0.5, basic(0x6aff8a, { transparent: true, opacity: 0.9 }), 0, 0, 0, 1, 1, 1, 10));
  root.add(ball(0.75, basic(0x6aff8a, { transparent: true, opacity: 0.25, depthWrite: false }), 0, 0, 0, 1, 1, 1, 10));
  return { root, tail: new THREE.Group() };
}

// ---- the sea floor and around ------------------------------------------------------------------------------------

export function sandTexture(c1, c2) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = c1;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) { g.fillStyle = Math.random() < 0.5 ? c2 : 'rgba(255,255,255,0.12)'; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 3; g.beginPath(); const y = i * 14 + Math.random() * 6; g.moveTo(0, y); for (let x = 0; x <= 256; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 4); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function causticTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(200,240,255,0.55)';
  g.lineWidth = 3;
  for (let i = 0; i < 40; i++) { g.beginPath(); const x = Math.random() * 256; const y = Math.random() * 256; g.ellipse(x, y, 12 + Math.random() * 24, 8 + Math.random() * 16, Math.random() * 3, 0, Math.PI * 2); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function makeRock(r, color) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), mat(color));
  m.scale.set(1.3, 0.7, 1);
  m.position.y = r * 0.3;
  g.add(m);
  return g;
}

export function makeArch(color) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.TorusGeometry(4, 1.4, 8, 14, Math.PI), mat(color));
  m.scale.set(1, 1, 0.8);
  g.add(m);
  return g;
}

export function makeCoral(kind, color) {
  const g = new THREE.Group();
  const m = mat(color);
  if (kind === 0) for (let i = 0; i < 6; i++) { const b = cyl(0.12, 0.2, 1.2 + (i % 3) * 0.5, m, Math.cos(i) * 0.5, 0.6, Math.sin(i) * 0.5, 6); b.rotation.set(Math.sin(i) * 0.4, 0, Math.cos(i) * 0.4); g.add(b); }
  else if (kind === 1) { g.add(ball(1, m, 0, 0.6, 0, 1, 0.65, 1, 12)); }
  else { const fan = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16, 0, Math.PI), new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide })); fan.position.y = 0.1; g.add(fan); }
  return g;
}

export function makeKelp(h) {
  const g = new THREE.Group();
  const segs = [];
  const n = Math.max(4, Math.round(h / 1.4));
  let parent = g;
  for (let i = 0; i < n; i++) {
    const s = new THREE.Bone();
    s.position.y = i === 0 ? 0 : 1.4;
    s.add(cyl(0.06, 0.08, 1.4, mat(0x3a8a3a), 0, 0.7, 0, 5));
    const leaf = ball(0.5, mat(0x5aa83a), 0.3, 0.8, 0, 0.9, 0.2, 0.35);
    leaf.rotation.z = -0.5;
    s.add(leaf);
    parent.add(s);
    segs.push(s);
    parent = s;
  }
  return { root: g, segs };
}
