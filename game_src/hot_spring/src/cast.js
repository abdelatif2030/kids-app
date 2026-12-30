// Who lives in the valley and what glitters in it: soft fur animals with faces, winter hats and towels for the children, and
// the small effects (steam, drops, hearts, sparkles, footprints). Everything is drawn in code.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;

/** Little tufts round a ball make it read as fur. */
function fluff(p, r, color, x, y, z, n, size, seed = 0) {
  for (let i = 0; i < n; i++) {
    const v = 1 - (2 * (i + 0.5)) / n, ring = Math.sqrt(1 - v * v), a = i * 2.39996 + seed;
    const dx = Math.cos(a) * ring, dz = Math.sin(a) * ring;
    if (dz > 0.45 && v < 0.55 && v > -0.6) continue; // leave the face and tummy smooth
    const c = cone(p, size, size * 2.2, color, x + dx * r, y + v * r, z + dz * r, 5);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, v - 0.5, dz).normalize());
  }
}

/** A round animal friend that looks alive: 'monkey' (a snow monkey), 'bear' or 'fox'. Faces +z. */
export function animal(p, kind) {
  const g = group(p);
  const body = group(g);
  const fur = kind === 'bear' ? 0xb9773f : kind === 'monkey' ? 0xa89078 : 0xee7a28;
  const dark = kind === 'bear' ? 0x8a5228 : kind === 'monkey' ? 0x7a6450 : 0xc85a18;
  const pale = kind === 'fox' ? 0xffffff : kind === 'monkey' ? 0xf2b8a4 : 0xf2d9ae;
  ball(body, 0.52, fur, 0, 0.64, 0).scale.set(1.02, 1.08, 0.95);
  fluff(body, 0.51, fur, 0, 0.64, 0, 70, 0.08, 1);
  ball(body, 0.33, kind === 'monkey' ? 0xd8c6ae : pale, 0, 0.56, 0.25).scale.set(1, 1.15, 0.72);
  const arms = [-1, 1].map((s) => {
    const a = group(body, s * 0.43, 0.9, 0.06);
    cyl(a, 0.13, 0.11, 0.42, fur, 0, -0.18, 0, undefined, 10);
    ball(a, 0.125, kind === 'monkey' ? pale : dark, 0, -0.42, 0.02);
    a.rotation.z = s * 0.35;
    return a;
  });
  for (const s of [-1, 1]) { ball(body, 0.19, dark, s * 0.26, 0.15, 0.2).scale.set(1, 0.75, 1.45); for (let k = -1; k <= 1; k++) ball(body, 0.045, pale, s * 0.26 + k * 0.08, 0.14, 0.46); }
  const head = group(body, 0, 1.4, 0.06);
  ball(head, 0.46, fur);
  fluff(head, 0.45, fur, 0, 0, 0, 60, 0.075, 3);
  if (kind === 'monkey') { // the warm pink heart-shaped face
    for (const s of [-1, 1]) ball(head, 0.19, pale, s * 0.12, 0.05, 0.3).scale.set(1, 1.05, 0.8);
    ball(head, 0.24, pale, 0, -0.1, 0.29).scale.set(1.1, 0.9, 0.85);
  } else ball(head, 0.23, pale, 0, -0.13, 0.33).scale.set(kind === 'fox' ? 1 : 1.15, 0.78, kind === 'fox' ? 1.25 : 0.95);
  const nose = ball(head, kind === 'monkey' ? 0.045 : 0.085, 0x2a1608, 0, -0.06, kind === 'fox' ? 0.63 : 0.56); nose.scale.set(1.3, 0.85, 0.8);
  box(head, 0.14, 0.03, 0.03, 0x7a2a20, 0, -0.22, 0.52).castShadow = false;
  const open = group(head), shut = group(head);
  for (const s of [-1, 1]) {
    ball(open, 0.085, 0xffffff, s * 0.17, 0.1, 0.4).scale.set(1, 1.1, 0.6);
    ball(open, 0.058, 0x2a1608, s * 0.165, 0.095, 0.45);
    ball(open, 0.02, 0xffffff, s * 0.145, 0.125, 0.5, { glow: 0.5 });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 6, 12, Math.PI), mat(0x2a1608)); arc.position.set(s * 0.17, 0.08, 0.46); shut.add(arc);
    ball(head, 0.07, 0xff8a80, s * 0.29, -0.08, 0.34, { alpha: 0.75 }).scale.set(1.2, 0.7, 0.4);
    if (kind === 'fox') { cone(head, 0.18, 0.46, fur, s * 0.27, 0.48, 0, 10).rotation.z = -s * 0.2; cone(head, 0.1, 0.26, 0x4a1c0c, s * 0.29, 0.54, 0.07, 10).rotation.z = -s * 0.2; }
    else { const x = kind === 'monkey' ? 0.47 : 0.33; const y = kind === 'monkey' ? 0.03 : 0.37; ball(head, 0.17, fur, s * x, y, 0).scale.set(1, 1, 0.7); ball(head, 0.1, 0xf0a098, s * x, y, 0.09).scale.set(1, 1, 0.5); }
  }
  shut.visible = false;
  if (kind !== 'bear') {
    const tail = group(body, 0, 0.45, -0.45);
    for (let i = 0; i < 7; i++) { const r = kind === 'fox' ? 0.24 - Math.abs(i - 3.5) * 0.035 : 0.09; ball(tail, r, kind === 'fox' && i > 4 ? 0xffffff : fur, 0, i * (kind === 'fox' ? 0.08 : 0.13), -i * 0.16 + (kind === 'monkey' && i > 3 ? (i - 3) * 0.2 : 0)); }
  }
  g.userData = { body, head, arms, eyes: { open, shut } };
  return g;
}

/** A knitted hat with a pompom and a scarf, sized for a child of `height`, to put on its head. */
export function winterHat(p, color) {
  const g = group(p);
  const cap = ball(g, 0.52, color, 0, 0.12, 0); cap.scale.set(1.04, 0.72, 1.04);
  cyl(g, 0.55, 0.55, 0.17, 0xffffff, 0, 0.1, 0, undefined, 20);
  ball(g, 0.19, 0xffffff, 0, 0.58, 0);
  fluff(g, 0.17, 0xffffff, 0, 0.58, 0, 22, 0.05, 2);
  return g;
}

/** The folded towel bathers put on their heads. */
export function towel(p, y) {
  const g = group(p, 0, y, 0);
  box(g, 0.56, 0.13, 0.34, 0xffffff, 0, 0, 0).rotation.z = 0.08;
  box(g, 0.58, 0.035, 0.36, 0x3aa0d8, 0, 0.02, 0).rotation.z = 0.08;
  g.visible = false;
  return g;
}

function dot(draw) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  draw(c.getContext('2d'));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const glowPic = () => dot((g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.55, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const heartPic = () => dot((g) => { g.fillStyle = '#ff5a7a'; g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(32, 54); g.bezierCurveTo(2, 34, 8, 8, 22, 10); g.bezierCurveTo(28, 10, 32, 16, 32, 20); g.bezierCurveTo(32, 16, 36, 10, 42, 10); g.bezierCurveTo(56, 8, 62, 34, 32, 54); g.stroke(); g.fill(); });
const starPic = () => dot((g) => { g.fillStyle = '#ffe45a'; g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU - Math.PI / 2, r = i % 2 ? 9 : 29; g.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } g.closePath(); g.stroke(); g.fill(); });

/** A soft picture that always faces the camera (steam, a glow, a heart). */
export function sprite(tex, color = 0xffffff, size = 1, add = false) {
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
  m.scale.setScalar(size);
  return m;
}

/** Drops, hearts, stars and footprints that come and go. */
export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.glow = glowPic(); this.heart = heartPic(); this.star = starPic();
    this.live = [];
    this.prints = Array.from({ length: 36 }, () => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.2, 10), new THREE.MeshBasicMaterial({ color: 0x5a6e92, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.05; m.userData.t = 99; scene.add(m); return m; });
    this.next = 0;
  }

  _add(tex, color, size, x, y, z, vx, vy, vz, life, fall = 0, add = false) {
    if (this.live.length > 140) return;
    const s = sprite(tex, color, size, add);
    s.position.set(x, y, z);
    this.scene.add(s);
    this.live.push({ s, vx, vy, vz, t: 0, life, fall, size });
  }

  splash(x, z) { for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; this._add(this.glow, 0xbdf2ff, 0.3 + hash(i) * 0.25, x + Math.cos(a) * 0.4, 0.5, z + Math.sin(a) * 0.4, Math.cos(a) * 1.8, 2.5 + hash(i + 2) * 2, Math.sin(a) * 1.8, 0.8, 9); } }
  hearts(x, z) { for (let i = 0; i < 5; i++) this._add(this.heart, 0xffffff, 0.7, x + (hash(i + x) - 0.5) * 1.4, 2 + i * 0.25, z, (hash(i) - 0.5) * 0.6, 1.3, 0, 1.3 + i * 0.1); }
  stars(x, z, n = 10) { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; this._add(this.star, 0xffffff, 0.6, x, 1.4, z, Math.cos(a) * 3, 2 + hash(i) * 2, Math.sin(a) * 3, 1.1, 5); } }
  chips(x, z) { for (let i = 0; i < 4; i++) this._add(this.glow, 0xffd060, 0.22, x, 1.5, z + 0.3, (Math.random() - 0.5) * 3, 1 + Math.random() * 2, 1 + Math.random(), 0.5, 9); }
  mote(x, z, color) { this._add(this.glow, color, 0.22, x, 0.4 + Math.random() * 2, z, (Math.random() - 0.5) * 0.5, 0.25 + Math.random() * 0.3, (Math.random() - 0.5) * 0.5, 3, 0, true); }

  step(x, z, a) {
    const m = this.prints[this.next = (this.next + 1) % this.prints.length];
    const side = this.next % 2 ? 0.22 : -0.22;
    m.position.set(x + Math.cos(a) * side, 0.05, z - Math.sin(a) * side);
    m.userData.t = 0;
  }

  update(dt) {
    for (const p of this.live) { p.t += dt; p.vy -= p.fall * dt; p.s.position.x += p.vx * dt; p.s.position.y += p.vy * dt; p.s.position.z += p.vz * dt; p.s.material.opacity = Math.min(1, (1 - p.t / p.life) * 1.8); }
    for (const p of this.live) if (p.t >= p.life) { this.scene.remove(p.s); p.s.material.dispose(); }
    this.live = this.live.filter((p) => p.t < p.life);
    for (const m of this.prints) { m.userData.t += dt; m.material.opacity = Math.max(0, 0.3 * (1 - m.userData.t / 6)); }
  }

  dispose() { this.glow.dispose(); this.heart.dispose(); this.star.dispose(); }
}

/** A picture of moving light on water, tiled and scrolled over the pool. */
export function ripplePattern() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#d4d4d4'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineCap = 'round';
  for (let i = 0; i < 60; i++) {
    const x = hash(i) * 256, y = hash(i + 61) * 256, r = 10 + hash(i + 7) * 26;
    g.lineWidth = 1.5 + hash(i + 3) * 3;
    for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) { g.beginPath(); g.arc(x + dx, y + dy, r, hash(i + 9) * TAU, hash(i + 9) * TAU + 1.4 + hash(i + 11)); g.stroke(); }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1.6, 1.6);
  return tex;
}
