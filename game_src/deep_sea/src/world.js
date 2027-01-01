// What the new mechanics of «أسماك الأعماق» look like: the things to reach (rings, lanterns, treasures, little lost
// fish and their anemone home), the dangers (hooks, nets, drifting logs, stinging jellyfish, volcano vents), the
// bosses and the golden sea dragon. Everything is built from shapes and canvas drawings in code.
import * as THREE from 'three';
import { emojiTexture } from './feast.js';
import { makeFish, mat, basic, ball, cyl } from './models.js';
import { canvasTexture } from '../../cozy_kit/scenery.js';

const sprite = (tex, size, opts = {}) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, ...opts }));
  s.scale.setScalar(size);
  return s;
};

const plains = new Map();
function plain(icon) {
  if (!plains.has(icon)) plains.set(icon, canvasTexture(96, 96, (c) => { c.font = '72px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, 48, 54); }));
  return plains.get(icon);
}

let halo;
function haloTex() {
  halo ??= canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.35, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  });
  return halo;
}
export const glow = (color, size, opacity = 0.8) => sprite(haloTex(), size, { color, opacity, blending: THREE.AdditiveBlending });

const TREASURE = { shell: ['🐚', '#ff9ac8'], coin: ['💰', '#ffd23a'], crown: ['👑', '#ffd23a'], crystal: ['💎', '#6ae8ff'], lotus: ['🌸', '#ff8ad0'], spark: ['✨', '#fff27a'], rainbow: ['🔮', '#c88aff'] };
export const TREASURE_ICON = (k) => (TREASURE[k] ? TREASURE[k][0] : '⭐');

/** A thing to reach. userData.anim(t, goal) moves it. */
export function makeGoal(kind) {
  const g = new THREE.Group();
  if (kind === 'ring') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.26, 10, 40), basic(0xffd23a, { fog: false }));
    const inner = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.09, 8, 40), basic(0xffffff, { fog: false }));
    const h = glow(0xffd860, 6.5, 0.45);
    g.add(h, ring, inner);
    g.userData.anim = (t) => { ring.rotation.y = Math.sin(t * 2) * 0.5; inner.rotation.y = ring.rotation.y; h.scale.setScalar(6.5 + Math.sin(t * 5) * 0.6); };
    return g;
  }
  if (kind === 'lantern') {
    const frame = mat(0x8a5a2a);
    const glass = new THREE.MeshBasicMaterial({ color: 0x556a7a, transparent: true, opacity: 0.85, fog: false });
    const body = ball(0.8, glass, 0, 0, 0, 1, 1.15, 1);
    const top = cyl(0.18, 0.55, 0.45, frame, 0, 1.05, 0);
    const bottom = cyl(0.5, 0.3, 0.3, frame, 0, -1, 0);
    const chain = cyl(0.04, 0.04, 2.4, frame, 0, 2.4, 0, 5);
    const h = glow(0xffc040, 2, 0.4);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 8, 40, 0.01), basic(0xfff27a, { fog: false }));
    g.add(h, chain, body, top, bottom, ring);
    let last = -1;
    g.userData.anim = (t, goal) => {
      const k = Math.min(1, (goal.charge ?? 0) / 1.4);
      glass.color.setHex(0x556a7a).lerp(new THREE.Color(0xffe070), k);
      h.scale.setScalar(2.4 + k * 6 + Math.sin(t * 4) * 0.2);
      const step = Math.round(k * 40);
      if (step !== last) { last = step; ring.geometry.dispose(); ring.geometry = new THREE.TorusGeometry(1.7, 0.1, 8, 40, Math.max(0.01, k * Math.PI * 2)); }
    };
    return g;
  }
  if (kind === 'baby') {
    const f = makeFish('baby');
    f.root.scale.setScalar(1.25);
    const h = glow(0x9affe8, 3, 0.45);
    const help = sprite(emojiTexture('❗', '#ffd23a'), 1.1);
    help.position.y = 1.5;
    g.add(h, f.root, help);
    let px = 0;
    g.userData.anim = (t, goal) => {
      help.visible = !goal.follow;
      help.position.y = 1.5 + Math.sin(t * 5) * 0.15;
      const dir = goal.x >= px ? 1 : -1; px = goal.x;
      f.root.rotation.y = dir * Math.PI / 2;
      if (f.tail) f.tail.rotation.y = Math.sin(t * 14) * 0.5;
    };
    return g;
  }
  const [icon, ring] = TREASURE[kind] ?? ['⭐', '#ffd23a'];
  const h = glow(0xfff0a0, 4.5, 0.55);
  const s = sprite(emojiTexture(icon, ring), 2.3);
  g.add(h, s);
  g.userData.anim = (t) => { s.position.y = Math.sin(t * 3) * 0.25; h.scale.setScalar(4.5 + Math.sin(t * 5) * 0.7); if (kind === 'rainbow') h.material.color.setHSL((t * 0.25) % 1, 0.9, 0.65); };
  return g;
}

/** The little fishes' home: a swaying anemone on the floor. */
export function makeHome() {
  const g = new THREE.Group();
  const arms = [];
  const cols = [0xff5a8a, 0xff8ab0, 0xffb040];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const arm = new THREE.Group();
    const len = 2 + (i % 3) * 0.7;
    arm.add(cyl(0.14, 0.3, len, mat(cols[i % 3], cols[i % 3], 0.25), 0, len / 2, 0, 6), ball(0.24, basic(0xfff0d0), 0, len, 0));
    arm.position.set(Math.cos(a) * (0.5 + (i % 4) * 0.45), 0, Math.sin(a) * 0.6);
    arm.userData.base = -Math.cos(a) * 0.5;
    g.add(arm); arms.push(arm);
  }
  const h = glow(0xff9ac0, 9, 0.35);
  h.position.y = 1.5;
  g.add(h);
  g.userData.anim = (t) => arms.forEach((a, i) => { a.rotation.z = a.userData.base + Math.sin(t * 1.6 + i) * 0.16; });
  return g;
}

function warnSprite() { return sprite(emojiTexture('⚠️', '#ff4a4a'), 2.2); }

/** A danger. userData.anim(t, hazard, halfY) places and moves it. */
export function makeHazard(h, halfY) {
  const g = new THREE.Group();
  if (h.kind === 'hook') {
    const line = cyl(0.045, 0.045, 1, basic(0xf4f8ff), 0, 0, 0, 5);
    const metal = new THREE.MeshPhongMaterial({ color: 0xd8e4f0, shininess: 120, specular: 0xffffff });
    const hook = new THREE.Group();
    const bend = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.11, 8, 20, Math.PI * 1.35), metal);
    bend.rotation.z = Math.PI * 0.95;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.45, 8), metal);
    tip.position.set(0.42, 0.22, 0);
    const shank = cyl(0.11, 0.11, 0.9, metal, -0.45, 0.5, 0, 8);
    const worm = ball(0.17, basic(0xff7a8a), 0, -0.5, 0, 2, 0.8, 0.8);
    hook.add(bend, tip, shank, worm);
    const w = warnSprite();
    g.add(line, hook, w);
    g.userData.anim = (t, z) => {
      w.visible = z.warn > 0;
      line.visible = hook.visible = !w.visible;
      w.position.set(z.x, halfY - 1.4, 0.5);
      const y = -z.z;
      hook.position.set(z.x, y, 0);
      hook.rotation.z = Math.sin(t * 3) * 0.12;
      const top = halfY + 6;
      line.position.set(z.x - 0.45, (top + y + 0.9) / 2, 0);
      line.scale.y = Math.max(0.1, top - y - 0.9);
    };
    return g;
  }
  if (h.kind === 'net') {
    const tex = canvasTexture(128, 128, (c) => {
      c.strokeStyle = '#e8d8a8'; c.lineWidth = 7;
      for (let i = -128; i <= 256; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 128, 128); c.moveTo(i, 128); c.lineTo(i + 128, 0); c.stroke(); }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const part = (top, bottom) => {
      const hh = Math.max(0.1, top - bottom);
      const m = tex.clone(); m.needsUpdate = true; m.repeat.set(1, hh / 2.4);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(2.2, hh), new THREE.MeshBasicMaterial({ map: m, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      p.position.y = (top + bottom) / 2;
      const rope = cyl(0.14, 0.14, hh, mat(0x8a6a3a), 1.1, p.position.y, 0, 6);
      g.add(p, rope, cyl(0.14, 0.14, hh, mat(0x8a6a3a), -1.1, p.position.y, 0, 6));
    };
    const y = -h.z, gap = h.gap / 2;
    part(halfY + 2, y + gap);
    part(y - gap, -halfY - 1);
    for (const e of [gap, -gap]) { const f = ball(0.4, basic(0xffd23a), 0, y + e, 0); const gl = glow(0x9aff8a, 2.4, 0.6); gl.position.set(0, y + e, 0); g.add(f, gl); }
    const w = warnSprite();
    g.add(w);
    g.userData.anim = (t, z) => { g.position.x = z.x; w.visible = z.warn > 0; w.position.set(0, y, 1); };
    return g;
  }
  if (h.kind === 'log') {
    const len = h.r * 3.4;
    const body = cyl(h.r * 0.55, h.r * 0.55, len, mat(0x8a5a30), 0, 0, 0, 12);
    body.rotation.z = Math.PI / 2;
    const spin = new THREE.Group();
    spin.add(body);
    for (const s of [-1, 1]) { const e = cyl(h.r * 0.42, h.r * 0.42, 0.06, mat(0xd8b078), s * (len / 2 + 0.02), 0, 0, 12); e.rotation.z = Math.PI / 2; spin.add(e); }
    spin.add(ball(h.r * 0.25, mat(0x6a4020), len * 0.15, h.r * 0.5, 0.1), ball(h.r * 0.3, mat(0x4a8a3a), -len * 0.22, h.r * 0.45, 0.2, 1.5, 0.5, 1));
    const w = warnSprite();
    g.add(spin, w);
    g.userData.anim = (t, z) => {
      g.position.y = -z.z;
      w.visible = z.warn > 0; spin.visible = !w.visible;
      g.position.x = z.x + (z.warn > 0 ? 7 : 0);
      spin.rotation.x = t * 2.4;
    };
    return g;
  }
  // a stinging jellyfish rising from the dark
  const f = makeFish('sting');
  const hl = glow(0xff4ad8, h.r * 5, 0.55);
  g.add(hl, f.root);
  f.root.scale.setScalar(h.r * 1.7);
  g.userData.anim = (t, z) => { g.position.set(z.x, -z.z, 0); if (f.bell) f.bell.scale.y = 1 + Math.sin(t * 4 + z.id) * 0.18; };
  return g;
}

/** A volcano vent on the floor with its column of heat. */
export function makeVent(v, floorY, halfY) {
  const g = new THREE.Group();
  const cone = cyl(0.7, 2.2, 2.2, mat(0x3a2220), 0, 0.9, 0, 10);
  const mouth = ball(0.65, basic(0xff7a20, { fog: false }), 0, 2.0, 0, 1, 0.3, 1);
  const h = glow(0xff6a20, 4, 0.7);
  h.position.y = 2.2;
  const colH = Math.max(3, -floorY - halfY + v.h);
  const grd = canvasTexture(32, 128, (c) => {
    const a = c.createLinearGradient(0, 0, 32, 0);
    a.addColorStop(0, 'rgba(255,90,20,0)'); a.addColorStop(0.5, 'rgba(255,240,160,1)'); a.addColorStop(1, 'rgba(255,90,20,0)');
    c.fillStyle = a; c.fillRect(0, 0, 32, 128);
  });
  const column = new THREE.Mesh(new THREE.PlaneGeometry(3.6, colH), new THREE.MeshBasicMaterial({ map: grd, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  column.position.y = colH / 2 + 1.4;
  g.add(cone, mouth, h, column);
  g.position.set(v.x, floorY, 0);
  g.userData.anim = (t, vent) => {
    column.visible = vent.phase !== 'quiet';
    column.material.opacity = vent.phase === 'fire' ? 0.85 + Math.sin(t * 30) * 0.15 : 0.18;
    column.scale.x = vent.phase === 'fire' ? 1 : 0.5;
    h.scale.setScalar(vent.phase === 'quiet' ? 3 : 7 + Math.sin(t * 20));
  };
  return g;
}

// ---- bosses ------------------------------------------------------------------------------------------------------------

function eye(g, x, y, z, r, angry) {
  g.add(ball(r, basic(0xffffff), x, y, z), ball(r * 0.55, basic(0x10182a), x, y - r * 0.05, z + r * 0.62), ball(r * 0.18, basic(0xffffff), x + r * 0.2, y + r * 0.2, z + r * 1.05));
  if (angry) { const b = cyl(r * 0.18, r * 0.18, r * 2, mat(0x20101a), x, y + r * 1.05, z + r * 0.5, 6); b.rotation.z = Math.PI / 2 + (x < 0 ? -0.45 : 0.45); g.add(b); }
}

function octopus() {
  const g = new THREE.Group();
  const skin = new THREE.MeshPhongMaterial({ color: 0xc8488a, shininess: 60, emissive: 0x3a0a2a });
  g.add(ball(0.5, skin, 0, 0.14, 0, 1, 1.15, 0.9, 24));
  for (let i = 0; i < 9; i++) g.add(ball(0.05, mat(0xe87ab0), Math.sin(i * 2.3) * 0.34, 0.3 + (i % 3) * 0.12, 0.28 + Math.cos(i) * 0.08));
  eye(g, -0.17, 0.08, 0.38, 0.13, true); eye(g, 0.17, 0.08, 0.38, 0.13, true);
  const m = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 12, Math.PI), basic(0x3a0a1a));
  m.position.set(0, -0.2, 0.43); g.add(m);
  const arms = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const arm = new THREE.Group(); arm.position.set(Math.cos(a) * 0.3, -0.24, Math.sin(a) * 0.25);
    let parent = arm;
    const joints = [];
    for (let k = 0; k < 6; k++) {
      const j = new THREE.Group(); j.position.set(Math.cos(a) * 0.08, k ? -0.13 : 0, Math.sin(a) * 0.05);
      j.add(ball(0.11 - k * 0.014, skin, 0, -0.06, 0, 1, 1.3, 1, 10), ball(0.03 - k * 0.003, mat(0xffc8e0), 0, -0.06, 0.09 - k * 0.012));
      parent.add(j); parent = j; joints.push(j);
    }
    g.add(arm); arms.push(joints);
  }
  g.userData.anim = (t) => arms.forEach((js, i) => js.forEach((j, k) => { j.rotation.z = Math.cos((i / 8) * Math.PI * 2) * 0.16 + Math.sin(t * 3 + i + k * 0.7) * 0.18; }));
  return g;
}

function croc() {
  const g = new THREE.Group();
  const skin = new THREE.MeshPhongMaterial({ color: 0x4a9a3a, shininess: 30 });
  const belly = mat(0xd8e088);
  g.add(ball(0.3, skin, 0, 0, -0.1, 0.9, 0.9, 1.5, 18), ball(0.26, belly, 0, -0.08, -0.1, 0.85, 0.7, 1.5, 14));
  const jaw = (up) => {
    const j = new THREE.Group(); j.position.set(0, up ? 0.04 : -0.09, 0.25);
    j.add(ball(0.17, up ? skin : belly, 0, 0, 0.22, 0.75, 0.42, 1.8, 14));
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 5), basic(0xffffff)); tooth.position.set(s * 0.1, up ? -0.07 : 0.07, 0.08 + i * 0.075); if (up) tooth.rotation.x = Math.PI; j.add(tooth); }
    if (up) j.add(ball(0.035, skin, 0.05, 0.08, 0.48), ball(0.035, skin, -0.05, 0.08, 0.48));
    g.add(j); return j;
  };
  const top = jaw(true), low = jaw(false);
  eye(g, -0.13, 0.25, 0.2, 0.085, true); eye(g, 0.13, 0.25, 0.2, 0.085, true);
  for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.13, 4), mat(0x2a6a28)); s.position.set(0, 0.29 - i * 0.012, 0.05 - i * 0.12); g.add(s); }
  const tail = new THREE.Group(); tail.position.z = -0.5; g.add(tail);
  for (let i = 0; i < 6; i++) tail.add(ball(0.18 - i * 0.026, skin, 0, 0, -i * 0.14, 0.55, 1, 1.5, 10));
  for (const [x, z] of [[0.24, 0.12], [-0.24, 0.12], [0.24, -0.35], [-0.24, -0.35]]) g.add(ball(0.09, skin, x, -0.22, z, 0.8, 1.2, 1.3));
  g.userData.anim = (t, open) => { const o = open ? 0.45 : 0.12 + Math.abs(Math.sin(t * 2)) * 0.12; top.rotation.x = -o * 0.7; low.rotation.x = o * 0.7; tail.rotation.y = Math.sin(t * 4) * 0.4; };
  return g;
}

/** A boss model one unit long, with a crown so the child knows who the big one is. */
export function makeBoss(kind) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  let anim;
  if (kind === 'octopus' || kind === 'croc') {
    const m = kind === 'octopus' ? octopus() : croc();
    body.add(m);
    anim = m.userData.anim;
  } else {
    const f = makeFish(kind === 'angler' ? 'angler' : kind);
    body.add(f.root);
    anim = (t) => { if (f.tail) f.tail.rotation.y = Math.sin(t * 7) * 0.45; };
  }
  const crown = sprite(plain('👑'), 0.4);
  crown.position.y = 0.62;
  root.add(crown);
  const stars = [0, 1, 2].map(() => sprite(plain('⭐'), 0.24));
  stars.forEach((s) => root.add(s));
  return {
    root, body,
    anim(t, state) {
      anim(t, state === 'warn' || state === 'charge');
      stars.forEach((s, i) => { s.visible = state === 'dizzy'; const a = t * 5 + (i * Math.PI * 2) / 3; s.position.set(Math.cos(a) * 0.42, 0.5 + Math.sin(a) * 0.08, 0.35 + Math.sin(a) * 0.2); });
      crown.visible = state !== 'dizzy';
      body.rotation.z = state === 'dizzy' ? Math.sin(t * 6) * 0.22 : 0;
      body.position.x = state === 'warn' ? Math.sin(t * 60) * 0.03 : 0;
    },
  };
}

/** The golden sea dragon: a long shining body that follows the head, with fins and horns. */
export class DragonTail {
  constructor(scene) {
    this.group = new THREE.Group();
    this.trail = [];
    this.segs = [];
    const gold = new THREE.MeshPhongMaterial({ color: 0xffc830, emissive: 0x6a4000, shininess: 110, specular: 0xffffff });
    const red = new THREE.MeshPhongMaterial({ color: 0xff5a4a, emissive: 0x501008, side: THREE.DoubleSide });
    for (let i = 0; i < 22; i++) {
      const s = new THREE.Group();
      s.add(ball(0.5, gold, 0, 0, 0, 1, 1, 0.8, 14));
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 4), red);
      fin.position.y = 0.52; fin.rotation.z = 0.5; s.add(fin);
      this.segs.push(s); this.group.add(s);
    }
    this.light = glow(0xffd860, 6, 0.4);
    this.group.add(this.light);
    this.group.visible = false;
    scene.add(this.group);
  }
  update(x, y, len, t) {
    const head = this.trail[0];
    if (!head || Math.hypot(head.x - x, head.y - y) > len * 0.08) this.trail.unshift({ x, y });
    else { head.x = x; head.y = y; }
    if (this.trail.length > 60) this.trail.pop();
    this.light.position.set(x, y, -0.2);
    this.light.scale.setScalar(len * 4);
    const gap = len * 0.11;
    let i = 0, walked = 0, prev = { x, y };
    for (let k = 0; k < this.segs.length; k++) {
      const want = len * 0.4 + k * gap;
      while (i < this.trail.length && walked + Math.hypot(this.trail[i].x - prev.x, this.trail[i].y - prev.y) < want) { walked += Math.hypot(this.trail[i].x - prev.x, this.trail[i].y - prev.y); prev = this.trail[i]; i++; }
      let px = prev.x, py = prev.y;
      if (i < this.trail.length) { const q = this.trail[i]; const d = Math.hypot(q.x - prev.x, q.y - prev.y) || 1; const f = (want - walked) / d; px += (q.x - prev.x) * f; py += (q.y - prev.y) * f; } else px -= (want - walked) * Math.sign(x - px || 1);
      const s = this.segs[k];
      s.position.set(px, py + Math.sin(t * 6 - k * 0.6) * len * 0.06, -0.15 - k * 0.01);
      s.scale.setScalar(len * 0.34 * (1 - k / (this.segs.length + 2)));
    }
  }
}
