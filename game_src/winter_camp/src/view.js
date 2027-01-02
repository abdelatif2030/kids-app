// The ten places in 3D, seen from above and a little behind: its own light, ground, forest and weather for each level,
// soft shadows, glowing lanterns (bloom), the explorer with everything carried on the back, friends and animals, and what
// is being built. It only draws what the sim says; labels, bubbles and rings are drawn on a flat canvas on top.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash, paintedGround, speckle } from '../../cozy_kit/diorama.js';
import { Child } from '../../cozy_kit/people3d.js';
import { makeSun, makeCine } from '../../cozy_kit/cine.js';
import { winterHat, sprite, Effects, animal } from '../../hot_spring/src/cast.js';
import { ITEMS } from './levels.js';
import * as M from './models.js';
import { mergeRigid, bakeStatic } from '../../cozy_kit/merge_static.js';

const TAU = Math.PI * 2;
const ITEM_COLOR = { wood: 0xc8964f, fish: 0x6ab8e8, grill: 0xe07a28, carrot: 0xff8a1a, soup: 0xffa02a, hay: 0xe8c04a, crystal: 0x50e0ff, lantern: 0xffb030, ball: 0xf4f8ff };

// how each place looks: the air, the light, the snow and the forest round it
export const THEMES = {
  morning: { air: 0xf6d2c0, ground: '#c9dcf6', shade: 'rgba(70,105,200,.34)', lift: 'rgba(255,246,236,.92)', path: '#b9895c', sun: 0xffb56a, power: 3.2, dir: [-0.78, 0.44, 0.36], sky: 0x9fc0ff, earth: 0x7a70a8, hemi: 0.9, lamp: 0.7, flakes: 60, rim: 'forest', expo: 0.96, bloom: 0.75 },
  sunset: { air: 0xf4b8a8, ground: '#eadbea', shade: 'rgba(130,90,180,.25)', lift: 'rgba(255,236,224,.9)', path: '#c8a28e', sun: 0xffa060, power: 3.2, dir: [-0.85, 0.4, 0.2], sky: 0xc8a8f0, earth: 0x7a5a88, hemi: 1.05, lamp: 0.6, flakes: 35, rim: 'forest', expo: 1.02, bloom: 0.6 },
  bright: { air: 0x9fd4ff, ground: '#c4ddf6', shade: 'rgba(40,110,210,.32)', lift: 'rgba(250,253,255,.9)', path: '#8fb2dc', sun: 0xffeccc, power: 2.7, dir: [0.65, 0.52, 0.4], sky: 0x8cc8ff, earth: 0x6080b8, hemi: 0.95, lamp: 0.2, flakes: 40, rim: 'village', expo: 0.9, bloom: 0.3 },
  evening: { air: 0xe8c090, ground: '#e6e0ec', shade: 'rgba(100,90,170,.24)', lift: 'rgba(255,240,214,.9)', path: '#b89870', sun: 0xffb860, power: 3.0, dir: [0.8, 0.45, 0.3], sky: 0xa8b8f0, earth: 0x806858, hemi: 1.0, lamp: 0.55, flakes: 45, rim: 'hills', expo: 1.0, bloom: 0.55 },
  cave: { air: 0x0c0a1c, ground: '#4a4a70', shade: 'rgba(10,6,30,.4)', lift: 'rgba(140,150,220,.28)', path: '#6a6088', sun: 0x8090ff, power: 0.55, dir: [-0.3, 0.9, 0.3], sky: 0x5060a8, earth: 0x201830, hemi: 0.6, lamp: 1, flakes: 0, rim: 'cave', expo: 1.15, bloom: 0.95, dark: true },
  golden: { air: 0xffe0a8, ground: '#eef0ea', shade: 'rgba(110,130,180,.2)', lift: 'rgba(255,248,224,.92)', path: '#c09864', sun: 0xffd080, power: 3.1, dir: [-0.5, 0.55, 0.5], sky: 0xbfe0ff, earth: 0x90805a, hemi: 1.05, lamp: 0.3, flakes: 25, rim: 'farm', expo: 1.0, bloom: 0.5 },
  blizzard: { air: 0xaebccc, ground: '#d3dfec', shade: 'rgba(80,110,160,.28)', lift: 'rgba(245,250,255,.85)', path: '#a8b4c4', sun: 0xd0dcff, power: 1.5, dir: [-0.7, 0.6, 0.1], sky: 0xc0d0e8, earth: 0x68788c, hemi: 1.15, lamp: 0.85, flakes: 160, rim: 'mountains', expo: 0.95, bloom: 0.7, wind: 1 },
  night: { air: 0x182450, ground: '#8c9ccc', shade: 'rgba(20,30,90,.34)', lift: 'rgba(200,214,255,.6)', path: '#8a7a80', sun: 0x9ab8ff, power: 1.35, dir: [0.55, 0.7, 0.2], sky: 0x6078c8, earth: 0x302848, hemi: 0.8, lamp: 1, flakes: 40, rim: 'village', expo: 1.08, bloom: 0.85 },
  aurora: { air: 0x10203c, ground: '#7e96bc', shade: 'rgba(10,30,80,.36)', lift: 'rgba(190,240,230,.5)', path: '#76708c', sun: 0x88d8e8, power: 1.15, dir: [-0.45, 0.75, 0.25], sky: 0x40a890, earth: 0x382858, hemi: 0.85, lamp: 1, flakes: 30, rim: 'forest', expo: 1.1, bloom: 0.95, aurora: true },
  dawn: { air: 0xf8c0c8, ground: '#e6e2f2', shade: 'rgba(120,90,170,.26)', lift: 'rgba(255,232,226,.92)', path: '#b09898', sun: 0xffb878, power: 3.1, dir: [0.75, 0.42, 0.45], sky: 0xb0b8ff, earth: 0x786080, hemi: 1.0, lamp: 0.55, flakes: 60, rim: 'mountains', expo: 1.0, bloom: 0.65 },
};

function paintLevel(L, T) {
  return (g, m) => {
    const W = L.w, H = L.h;
    g.fillStyle = T.ground; g.fillRect(-m, -m, W + 2 * m, H + 2 * m);
    const ell = (x, y, rx, ry, fill) => { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };
    const seed = L.id.length * 17;
    // soft drifts: a blurred shadow with a blurred crest just above it
    const soft = (x, y, rx, ry, col) => { g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, col); q.addColorStop(0.45, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
    for (let i = 0; i < 330; i++) { const x = hash(i + seed) * (W + m) - m / 2, y = hash(i + 300 + seed) * (H + m) - m / 2, r = 0.9 + hash(i + 7) * 2.6; soft(x, y + r * 0.2, r * 1.15, r * 0.52, T.shade); soft(x, y - r * 0.1, r, r * 0.4, T.lift); }
    speckle(g, 2600, -m, -m, W + 2 * m, H + 2 * m, [T.lift, T.shade], 0.09, seed);
    // trodden paths from the start to every building site
    g.lineCap = 'round';
    const from = L.start;
    for (const p of L.pads) {
      const via = (L.bands || []).find((b) => (from.y - b.y) * (p.y - b.y) < 0);
      for (const [w, a] of [[2.2, 0.2], [1.1, 0.34]]) {
        g.globalAlpha = a; g.strokeStyle = T.path; g.lineWidth = w; g.beginPath(); g.moveTo(from.x, from.y);
        if (via) { g.lineTo(via.x, via.y + 2); g.lineTo(via.x, via.y - 2); g.lineTo(p.x, p.y); }
        else g.quadraticCurveTo((from.x + p.x) / 2 + (hash(p.x + p.y) - 0.5) * 4, (from.y + p.y) / 2, p.x, p.y);
        g.stroke();
      }
    }
    // trampled clearings: soft at the edge, with boot prints, so they read as walked snow and not as flat discs
    for (const p of [...L.pads, from]) {
      g.save(); g.translate(p.x, p.y); g.scale(2.7, 2.35); g.globalAlpha = 0.55;
      const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, T.path); q.addColorStop(0.55, T.path); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
      g.globalAlpha = 0.28; for (let k = 0; k < 14; k++) { const a = hash(p.x * 7 + k) * 6.283, r = 1.1 + hash(p.y * 5 + k) * 1.6; ell(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r * 0.85, 0.14, 0.2, T.path); }
    }
    g.globalAlpha = 1;
    if (L.ice) {
      const i = L.ice;
      ell(i.x, i.y, i.rx + 0.7, i.ry + 0.7, T.lift);
      const grad = g.createRadialGradient(i.x - 3, i.y - 2, 1, i.x, i.y, i.rx);
      grad.addColorStop(0, '#a8e0ff'); grad.addColorStop(1, '#3f8fd0');
      ell(i.x, i.y, i.rx, i.ry, grad);
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 0.09;
      for (let k = 0; k < 26; k++) { const x = i.x + (hash(k) - 0.5) * i.rx * 1.5, y = i.y + (hash(k + 5) - 0.5) * i.ry * 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + hash(k + 2) * 2.4 - 1.2, y + hash(k + 3) - 0.5); g.lineTo(x + hash(k + 4) * 3 - 1.5, y + hash(k + 6) * 1.6 - 0.8); g.stroke(); }
      for (let k = 0; k < 9; k++) ell(i.x + (hash(k + 30) - 0.5) * i.rx * 1.3, i.y + (hash(k + 40) - 0.5) * i.ry * 1.2, 1.4, 0.22, 'rgba(255,255,255,.4)');
    }
  };
}

export class CampView {
  constructor(root) {
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.canvas = document.createElement('canvas');
    this.over = document.createElement('canvas');
    for (const c of [this.canvas, this.over]) c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none';
    this.over.style.pointerEvents = 'none';
    root.append(this.canvas, this.over);
    this.g = this.over.getContext('2d');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.cine = makeCine(this.renderer, { lite: this.lite, rays: 0, threshold: 1.05, vignette: 0.24, saturation: 1.14 });
    this.camera = new THREE.PerspectiveCamera(34, 1, 1, 220);
    this.at = { x: 0, y: 0 };
    this.v = new THREE.Vector3();
    this.w = 1; this.h = 1; this.dist = 30;
    this.scene = null;
  }

  // ---- building a place ---------------------------------------------------------------------------------------------

  load(c, girl) {
    this.unload();
    const L = c.level;
    const T = THEMES[L.theme];
    this.c = c; this.L = L; this.T = T; this.girl = girl;
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(T.air);
    s.fog = new THREE.Fog(T.air, 48, 100);
    this.hemi = new THREE.HemisphereLight(T.sky, T.earth, T.hemi);
    s.add(this.hemi);
    this.sun = makeSun(s, { sunLight: T.sun, sunPower: T.power, sunDir: T.dir }, { lite: this.lite, span: 24 });
    this.cine.uniforms.exposure.value = T.expo;
    this.cine.uniforms.strength.value = T.bloom;
    this.fx = new Effects(s);
    this.anim = { flames: [], lights: [], halos: [], smoke: [], spin: [], swing: [], bob: [], wag: [], bulbs: [], men: [] };
    paintedGround(s, { w: L.w, h: L.h, margin: 20, paint: paintLevel(L, T), pxPerTile: this.lite ? 22 : 30 });
    const still = group(s);
    this._relief(still, L, T);
    this._bands(still, L);
    this._dress(still, L, T, c);
    bakeStatic(still, { chunk: 14 });
    this._rim(s, L, T);
    this._start(s, L);
    // trees, crystals, holes...
    this.nodes = c.nodes.map((n, i) => {
      let v;
      if (n.kind === 'tree') v = M.pine(s, n.size, T.rim === 'mountains' ? [0x1c4a4a, 0x2a605c, 0x38786e] : undefined);
      else if (n.kind === 'crystal') v = M.crystalNode(s, n.size, i);
      else if (n.kind === 'crate') v = M.crateNode(s);
      else if (n.kind === 'hole') v = M.holeNode(s);
      else if (n.kind === 'sack') v = M.sackNode(s);
      else if (n.kind === 'hay') v = M.hayNode(s);
      else v = M.bedNode(s);
      mergeRigid(v.g);
      v.g.position.set(n.x, 0, n.y);
      if (n.kind === 'tree') v.g.rotation.y = hash(n.x * 7 + n.y) * TAU;
      v.fall = 0; v.grow = 1; v.was = true;
      return v;
    });
    // building sites: a ring on the ground and what rises behind it
    this.sites = new Map();
    for (const p of c.pads) {
      const ring = group(s, p.x, 0, p.y);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(p.r, 40), new THREE.MeshBasicMaterial({ color: p.optional ? 0x80d8ff : 0xffd860, transparent: true, opacity: 0.35, depthWrite: false }));
      disc.rotation.x = -Math.PI / 2; disc.position.y = 0.07; ring.add(disc);
      const dashes = group(ring);
      for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; box(dashes, 0.52, 0.12, 0.2, p.optional ? 0x40b8ff : 0xffb010, Math.cos(a) * p.r, 0.1, Math.sin(a) * p.r, { glow: 0.9 }).rotation.y = -a - Math.PI / 2; }
      // a plot waiting to be built: laid planks, roped stakes with little flags, and timber ready at the side
      const plot = group(ring); const w = p.r * 1.24;
      for (let i = 0; i < 6; i++) { const len = w * (i === 0 || i === 5 ? 0.82 : 1); box(plot, len, 0.09, w / 6 - 0.07, i % 2 ? 0xb9854e : 0xcd9a5e, (i % 2 ? 0.07 : -0.07), 0.07, -w / 2 + (i + 0.5) * (w / 6)); }
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const x = sx * p.r * 0.74, z = sz * p.r * 0.74;
        box(plot, 0.14, 1.0, 0.14, 0x7a5230, x, 0.5, z);
        box(plot, 0.46, 0.26, 0.05, (sx + sz) ? 0xe8503a : 0x2aa8e0, x + 0.28, 0.86, z);
        box(plot, 0.2, 0.06, 0.2, 0xffffff, x, 1.03, z);
      }
      for (const sz of [-1, 1]) box(plot, p.r * 1.48, 0.05, 0.05, 0xe8d0a0, 0, 0.72, sz * p.r * 0.74);
      for (const sx of [-1, 1]) box(plot, 0.05, 0.05, p.r * 1.48, 0xe8d0a0, sx * p.r * 0.74, 0.72, 0);
      for (let i = 0; i < 5; i++) { const row = i < 3 ? 0 : 1; box(plot, 0.28, 0.28, p.r * 0.75, i % 2 ? 0x9a6638 : 0x86562e, -p.r * 0.98 + (row ? (i - 3) * 0.3 + 0.15 : i * 0.3), 0.16 + row * 0.27, 0); }
      ring.visible = false;
      this.sites.set(p.id, { p, ring, disc, dashes, body: null, pop: 1, done: false });
    }
    this.procs = c.procs.map((p) => ({ p, body: null, pile: [] }));
    this.counterBody = null;
    this.guests = [null, null, null];
    // the great tree of the lantern night
    this.greatTree = null;
    if (L.tree) {
      const t = M.pine(s, 2.5, [0x2a7a58, 0x359068, 0x44a878]); t.g.position.set(L.tree.x, 0, L.tree.y); t.stump.visible = false;
      mergeRigid(t.g);
      for (let i = 0; i < 60; i++) { const h = hash(i + 3), a = i * 2.4, r = (1 - h) * 1.25 + 0.15; const m = ball(t.top, 0.055, [0xffd23a, 0xff5a6a, 0x4ac0ff, 0xffffff][i % 4], Math.cos(a) * r, 0.9 + h * 2.9, Math.sin(a) * r, { glow: 0.9 }); m.castShadow = false; }
      // its own see-through materials, so the explorer is never lost behind it
      const own = new Map();
      t.g.traverse((o) => { if (!o.isMesh) return; let m = own.get(o.material); if (!m) { m = o.material.clone(); m.transparent = true; own.set(o.material, m); } o.material = m; });
      this.greatTree = [...own.values()];
    }
    this.flakeMeshes = c.flakes.map((f) => { const m = group(s, f.x, 1, f.y); for (let i = 0; i < 3; i++) { const b = box(m, 1.1, 0.14, 0.1, 0xffd830, 0, 0, 0, { glow: 1.3 }); b.rotation.z = (i / 3) * Math.PI; } M.gem(m, 0.22, 0xfff0a0, 0, 0, 0, 1, { glow: 1.6, rough: 0.2 }); return m; });
    this.balls = c.balls.map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), mat(0xf6faff)); m.castShadow = true; m.receiveShadow = true; s.add(m); return m; });
    this.beasts = c.herd ? c.herd.list.map((_, i) => { const b = M.beast(s, c.herd.look, i); mergeRigid(b); return b; }) : [];
    this.me = this._person(girl, girl ? 0xe05a8a : 0xd83a3a, 3.2);
    this.helpers = new Map();
    this.puppy = M.beast(s, 'husky'); mergeRigid(this.puppy); this.puppy.scale.setScalar(0.72); this.puppy.position.set(L.start.x - 2, 0, L.start.y + 1);
    // a fixed handful of real lamps, moved to whatever shines nearest
    this.lamps = Array.from({ length: this.lite ? 5 : 8 }, () => { const l = new THREE.PointLight(0xffb050, 0, 12, 1.6); s.add(l); return l; });
    this.torch = new THREE.PointLight(0xffd8a0, T.dark ? 15 : T.lamp >= 1 ? 6 : 0, 14, 1.3);
    s.add(this.torch);
    this.halos = [];
    this.puffs = Array.from({ length: 30 }, () => { const m = sprite(this.fx.glow, 0xffffff, 1); s.add(m); return m; });
    this.fly = [];
    this.stride = 0;
    this.t = 0;
    this.at = { x: c.me.x, y: c.me.y };
    this._aim();
  }

  // the camp is lived in: lamp posts with strings of coloured bulbs, snowy rocks, berry bushes, parcels and a sled,
  // all kept well away from the plots, the trees and the start so nothing gets in the way
  _dress(s, L, T, c) {
    if (T.dark) return;
    const W = L.w, H = L.h, seed = L.id.length * 31 + W;
    const free = (x, y, d) => x > 1 && x < W - 1 && y > 2 && y < H - 1
      && c.pads.every((p) => Math.hypot(p.x - x, p.y - y) > p.r + d)
      && c.nodes.every((n) => Math.hypot(n.x - x, n.y - y) > d * 0.8)
      && Math.hypot(L.start.x - x, L.start.y - y) > d + 1
      && (!L.ice || Math.hypot((x - L.ice.x) / (L.ice.rx + d), (y - L.ice.y) / (L.ice.ry + d)) > 1);
    const posts = [];
    for (const [fx, fy] of [[-7, -3], [7, -3], [-7, 6], [7, 6], [0, 9], [-12, 1], [12, 1]]) {
      const x = L.start.x + fx, y = L.start.y + fy;
      if (!free(x, y, 0.9)) continue;
      cyl(s, 0.09, 0.12, 2.3, 0x4a3428, x, 1.15, y);
      box(s, 0.34, 0.4, 0.34, 0xffc860, x, 2.48, y, { glow: 1.5 });
      cone(s, 0.34, 0.22, 0xb8423a, x, 2.8, y);
      ball(s, 0.16, 0xffffff, x, 2.93, y);
      posts.push([x, y]);
    }
    const lights = [0xff5a6a, 0xffd23a, 0x4ac0ff, 0x6ae07a];
    for (let i = 0; i + 1 < posts.length; i++) {
      const [ax, ay] = posts[i], [bx, by] = posts[i + 1], len = Math.hypot(bx - ax, by - ay);
      if (len > 15) continue;
      const n = Math.round(len * 1.6);
      for (let k = 1; k < n; k++) { const q = k / n; ball(s, 0.09, lights[k % 4], ax + (bx - ax) * q, 2.25 - Math.sin(q * Math.PI) * 0.55, ay + (by - ay) * q, { glow: 1.2 }); }
    }
    let placed = 0;
    for (let i = 0; i < 400 && placed < 46; i++) {
      const x = 1.5 + hash(i + seed) * (W - 3), y = 2.5 + hash(i + seed + 911) * (H - 4);
      if (!free(x, y, 1.6)) continue;
      const kind = placed % 6, k = 0.7 + hash(i + 5) * 0.6; placed++;
      if (kind === 0 || kind === 3) { // a rock wearing snow
        ball(s, 0.55 * k, 0x8a90a8, x, 0.2 * k, y).scale.y = 0.62; ball(s, 0.44 * k, 0xffffff, x - 0.05, 0.42 * k, y).scale.y = 0.42;
      } else if (kind === 1 || kind === 4) { // a berry bush
        ball(s, 0.42 * k, 0x2f6a54, x, 0.3 * k, y); ball(s, 0.3 * k, 0x3d8266, x + 0.3 * k, 0.24 * k, y + 0.1);
        for (let b = 0; b < 6; b++) ball(s, 0.075, 0xe8384a, x + Math.cos(b * 1.9) * 0.36 * k, 0.4 * k + (b % 3) * 0.1, y + Math.sin(b * 1.9) * 0.36 * k, { glow: 0.35 });
        ball(s, 0.24 * k, 0xffffff, x, 0.66 * k, y).scale.y = 0.4;
      } else if (kind === 2) { // dry grass poking through
        for (let b = 0; b < 7; b++) { const t = box(s, 0.05, 0.6 * k, 0.05, 0xc89a58, x + Math.cos(b) * 0.2, 0.28 * k, y + Math.sin(b * 2.3) * 0.2); t.rotation.z = (b - 3) * 0.12; }
      } else { // parcels left by the path
        box(s, 0.6, 0.5, 0.6, 0xe8503a, x, 0.25, y); box(s, 0.12, 0.52, 0.62, 0xffd23a, x, 0.26, y);
        box(s, 0.42, 0.36, 0.42, 0x2aa8e0, x + 0.55, 0.18, y + 0.2); box(s, 0.1, 0.38, 0.44, 0xffffff, x + 0.55, 0.19, y + 0.2);
      }
    }
  }

  _relief(s, L, T) {
    // low snow mounds that catch the light, kept out of the way
    const spots = [];
    for (let i = 0; i < 260 && spots.length < 60; i++) {
      const x = hash(i + 5) * L.w, z = hash(i + 905) * L.h;
      if (L.pads.some((p) => Math.hypot(p.x - x, p.y - z) < 4) || Math.hypot(L.start.x - x, L.start.y - z) < 4) continue;
      if (L.ice && ((x - L.ice.x) / (L.ice.rx + 2)) ** 2 + ((z - L.ice.y) / (L.ice.ry + 2)) ** 2 < 1) continue;
      spots.push([x, z, (0.35 + hash(i + 3) * 0.8) * (T.dark ? 0.55 : 1)]);
    }
    const o = new THREE.Object3D();
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), mat(new THREE.Color(T.ground).getHex()), spots.length);
    spots.forEach(([x, z, k], i) => { o.position.set(x, -0.04, z); o.scale.set(k * 1.1, k * 0.34, k * 0.8); o.rotation.y = hash(i) * TAU; o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.receiveShadow = true; s.add(m);
    // red granite stones and berry bushes
    for (let i = 0; i < 46; i++) {
      const x = hash(i + 11 + L.h) * L.w, z = hash(i + 71 + L.w) * L.h;
      if (L.pads.some((p) => Math.hypot(p.x - x, p.y - z) < 6) || Math.hypot(L.start.x - x, L.start.y - z) < 5) continue;
      if (L.ice && ((x - L.ice.x) / (L.ice.rx + 2)) ** 2 + ((z - L.ice.y) / (L.ice.ry + 2)) ** 2 < 1) continue;
      if ((L.bands || []).some((b) => Math.abs(b.y - z) < 3)) continue;
      const g = group(s, x, 0, z); g.rotation.y = hash(i) * TAU;
      if (T.dark) { for (let k = 0; k < 3; k++) cone(g, 0.24 - k * 0.05, 1.1 - k * 0.25, 0x5a5478, (k - 1) * 0.35, 0.45 - k * 0.1, 0, 6); }
      else if (i % 3 === 0) { ball(g, 0.5, 0xa8827a, 0, 0.22, 0).scale.set(1.35, 0.75, 1); ball(g, 0.42, 0xffffff, -0.05, 0.52, 0).scale.set(1.25, 0.35, 0.95); }
      else if (i % 3 === 1) for (let k = -2; k <= 2; k++) { const b = cone(g, 0.05, 0.6 - Math.abs(k) * 0.1, 0xa89a6a, k * 0.12, 0.26, 0, 4); b.rotation.z = -k * 0.25; }
      else { for (let k = 0; k < 3; k++) { ball(g, 0.3, 0x2f6a4a, (k - 1) * 0.32, 0.26, 0); ball(g, 0.2, 0xffffff, (k - 1) * 0.32, 0.47, 0).scale.set(1.1, 0.5, 1); } for (let k = 0; k < 5; k++) ball(g, 0.08, 0xe0302a, (hash(k + i) - 0.5), 0.3 + hash(k) * 0.16, 0.3, { glow: 0.3 }); }
    }
  }

  _rim(s, L, T) {
    const o = new THREE.Object3D();
    const batch = (geo, color, list, place, opts) => {
      if (!list.length) return;
      const m = new THREE.InstancedMesh(geo, mat(color, opts), list.length);
      list.forEach((q, i) => { place(o, q, i); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
      m.castShadow = !this.lite; m.receiveShadow = true; s.add(m);
    };
    const reset = () => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); };
    const ringSpots = (step, depth, jitter) => {
      const out = [];
      for (let z = -depth; z < L.h + depth; z += step) for (let x = -depth; x < L.w + depth; x += step) {
        const px = x + hash(z * 31 + x) * jitter, pz = z + hash(x * 17 + z) * jitter;
        if (px > -0.8 && px < L.w + 0.8 && pz > -0.8 && pz < L.h + 0.8) continue;
        out.push([px, pz, 0.75 + hash(px + pz) * 0.65]);
      }
      return out;
    };
    const forest = (spots, greens) => {
      batch(new THREE.CylinderGeometry(0.2, 0.3, 1.2, 6), 0x6a4a2a, spots, (q, [x, z, k]) => { reset(); q.position.set(x, 0.6 * k, z); q.scale.setScalar(k); });
      for (let i = 0; i < 3; i++) {
        const r = 1.45 - i * 0.35, y = 1.6 + i * 0.95;
        batch(new THREE.ConeGeometry(r, 1.6, 9), greens[i], spots, (q, [x, z, k]) => { reset(); q.position.set(x, y * k, z); q.scale.setScalar(k); });
        batch(new THREE.ConeGeometry(r * 0.58, 0.9, 9), 0xf4f8ff, spots, (q, [x, z, k]) => { reset(); q.position.set(x, (y + 0.4) * k, z); q.scale.setScalar(k); });
      }
    };
    const greens = [0x1d5440, 0x27684c, 0x338058];
    if (T.rim === 'cave') {
      const rocks = ringSpots(2.6, 14, 1.4);
      batch(new THREE.DodecahedronGeometry(1.7, 0), 0x2e2848, rocks, (q, [x, z, k], i) => { reset(); q.position.set(x, 0.8, z); q.rotation.set(i, i * 2, 0); q.scale.set(k, k * 1.4, k); });
      const shine = ringSpots(6.5, 4, 3);
      batch(new THREE.OctahedronGeometry(0.5, 0), 0x50d8ff, shine, (q, [x, z, k], i) => { reset(); q.position.set(x, 1.6, z); q.rotation.z = (i % 3) - 1; q.scale.set(k, k * 2.2, k); }, { glow: 0.7, rough: 0.1 });
      return;
    }
    if (T.rim === 'mountains' || T.rim === 'hills') {
      const h = T.rim === 'hills' ? 0.5 : 1;
      for (let i = 0; i < 60; i++) {
        const side = i % 3;
        const x = side === 0 ? (i / 60) * (L.w + 30) - 15 : side === 1 ? -9 - hash(i) * 6 : L.w + 9 + hash(i) * 6;
        const z = side === 0 ? -9 - hash(i + 5) * 8 : (i / 60) * (L.h + 10) - 5;
        const tall = (6 + hash(i + 9) * 9) * h, r = 4.5 + hash(i + 2) * 3;
        const a = cone(s, r, tall, T.rim === 'hills' ? 0xd8e4f4 : i % 2 ? 0x96646a : 0xae7c7a, x, tall / 2 - 0.2, z, 7); a.rotation.y = i;
        cone(s, r * 0.46, tall * 0.46, 0xffffff, x, tall * 0.775, z, 7).rotation.y = i;
      }
      forest(ringSpots(3.6, 7, 2), greens);
      return;
    }
    if (T.rim === 'village') {
      const houses = [];
      for (let i = 0; i < 44; i++) {
        const side = i % 3;
        const x = side === 0 ? (i / 44) * (L.w + 16) - 8 : side === 1 ? -4 - hash(i) * 3 : L.w + 4 + hash(i) * 3;
        const z = side === 0 ? -3.5 - hash(i + 5) * 4 : (i / 44) * (L.h + 6) - 3;
        houses.push([x, z, 0.85 + hash(i + 1) * 0.4, i]);
      }
      const walls = [0xe8a868, 0xc86a5a, 0x78a0c8, 0xe8d090, 0x88b088];
      walls.forEach((col, w) => batch(new THREE.BoxGeometry(3, 2.4, 2.6), col, houses.filter((q) => q[3] % walls.length === w), (q, [x, z, k]) => { reset(); q.position.set(x, 1.2 * k, z); q.scale.setScalar(k); }));
      batch(new THREE.ConeGeometry(2.5, 1.7, 4), 0x5a3a4a, houses, (q, [x, z, k]) => { reset(); q.position.set(x, 3.25 * k, z); q.rotation.y = Math.PI / 4; q.scale.setScalar(k); });
      batch(new THREE.ConeGeometry(1.5, 1.02, 4), 0xf4f8ff, houses, (q, [x, z, k]) => { reset(); q.position.set(x, 3.6 * k, z); q.rotation.y = Math.PI / 4; q.scale.setScalar(k); });
      const lit = T.lamp >= 1 ? 1.5 : 0.3;
      for (const dx of [-0.7, 0.7]) batch(new THREE.BoxGeometry(0.6, 0.7, 0.1), 0xffc860, houses, (q, [x, z, k]) => { reset(); q.position.set(x + dx * k, 1.3 * k, z + 1.33 * k); q.scale.setScalar(k); }, { glow: lit });
      forest(ringSpots(3.4, 16, 1.8).filter(([x, z]) => x < -8 || x > L.w + 8 || z < -9 || z > L.h + 2), greens);
      return;
    }
    if (T.rim === 'farm') {
      const posts = [];
      for (let x = -0.5; x <= L.w + 0.5; x += 2) posts.push([x, -0.8], [x, L.h + 0.8]);
      for (let z = 1.5; z <= L.h; z += 2) posts.push([-0.8, z], [L.w + 0.8, z]);
      batch(new THREE.CylinderGeometry(0.14, 0.16, 1.2, 7), 0x8a5a30, posts, (q, [x, z]) => { reset(); q.position.set(x, 0.6, z); });
      for (const y of [0.5, 0.95]) {
        for (const z of [-0.8, L.h + 0.8]) box(s, L.w + 1.6, 0.14, 0.1, 0xb88448, L.w / 2, y, z);
        for (const x of [-0.8, L.w + 0.8]) box(s, 0.1, 0.14, L.h + 1.6, 0xb88448, x, y, L.h / 2);
      }
      forest(ringSpots(3.2, 15, 1.8).filter(([x, z]) => x < -3 || x > L.w + 3 || z < -3 || z > L.h + 3), greens);
      return;
    }
    forest(ringSpots(2.5, 15, 1.5), greens);
  }

  _bands(s, L) {
    for (const b of L.bands || []) {
      const w = L.w + 30;
      if (b.look === 'stream') {
        const water = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.8), mat(0x1a78b8, { rough: 0.06, metal: 0.35, glow: 0.25 }));
        water.rotation.x = -Math.PI / 2; water.position.set(L.w / 2, 0.08, b.y); s.add(water);
      } else {
        const gap = new THREE.Mesh(new THREE.PlaneGeometry(w, 3), new THREE.MeshBasicMaterial({ color: 0x241c3c }));
        gap.rotation.x = -Math.PI / 2; gap.position.set(L.w / 2, 0.07, b.y); s.add(gap);
      }
      for (let i = 0; i < w / 1.1; i++) {
        const x = -15 + i * 1.1;
        if (Math.abs(x - b.x) < 2.1) continue;
        for (const side of [-1, 1]) { const r = 0.34 + hash(i + side) * 0.3; ball(s, r, b.look === 'stream' ? 0x5a5478 : 0x9a6a6a, x, r * 0.3, b.y + side * 1.55).scale.y = 0.7; if (b.look !== 'stream') ball(s, r * 0.8, 0xffffff, x, r * 0.75, b.y + side * 1.55).scale.y = 0.35; }
      }
    }
  }

  _start(s, L) {
    // the little fire of the start, so there is always somewhere warm
    const f = group(s, L.start.x - 3.2, 0, L.start.y + 0.6);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ball(f, 0.22, 0x8d99a8, Math.cos(a) * 0.7, 0.12, Math.sin(a) * 0.7); }
    for (let i = 0; i < 3; i++) M.log(f, 0.1, 1.1, 0, 0.2, 0).rotation.y = i * 1.05;
    const fl = group(f, 0, 0.2, 0);
    cone(fl, 0.34, 0.9, 0xff5a10, 0, 0.42, 0, 9, { glow: 1.4 }); cone(fl, 0.2, 0.6, 0xffb820, 0, 0.3, 0.08, 9, { glow: 1.7 });
    this.anim.flames.push(fl);
    this.anim.lights.push({ at: fl, y: 1, color: 0xff8a2a, power: 16, range: 9 });
    M.structure(group(s, L.start.x + 3.6, 0, L.start.y + 1.4), 'sign', this.anim);
  }

  _person(girl, coat, height) {
    const g = group(this.scene);
    const kid = new Child(g, { girl, height, coat, dress: (k, unit) => { const hat = winterHat(null, coat); k.head.add(hat); hat.scale.setScalar(unit * 0.74); hat.position.set(0, 0.7 * unit, -0.02 * unit); } });
    const pack = group(g, 0, 0, -0.75);
    box(pack, 0.8, 0.14, 0.5, 0x8a5a2a, 0, 1.02, 0);
    const tool = group(g, 0.8, 1.45, 0.15);
    cyl(tool, 0.07, 0.08, 1.15, 0x8a5a2a, 0, 0.5, 0, undefined, 8);
    box(tool, 0.1, 0.36, 0.5, 0xd8dee8, 0, 0.98, 0.18, { metal: 0.6, rough: 0.25 });
    return { g, kid, pack, stack: [], tool, face: 0, x: 0, z: 0 };
  }

  // ---- every frame ----------------------------------------------------------------------------------------------------

  _stack(v, bag) {
    for (let i = 0; i < Math.max(bag.length, v.stack.length); i++) {
      let s = v.stack[i];
      if (s && (i >= bag.length || s.kind !== bag[i])) { v.pack.remove(s.m); v.stack[i] = s = null; }
      if (!s && i < bag.length) { const m = M.item(v.pack, bag[i]); m.position.set(0, 1.25 + i * 0.3, 0); v.stack[i] = { kind: bag[i], m }; }
    }
    v.stack.length = bag.length;
    v.pack.visible = bag.length > 0;
  }

  _walk(v, p, dt, cheer) {
    const dx = p.x - v.x, dz = p.y - v.z;
    const moving = Math.hypot(dx, dz) > 0.004 && Math.hypot(dx, dz) < 2;
    v.x = p.x; v.z = p.y;
    let want = v.face;
    if (p.work) want = Math.atan2(p.work.x - p.x, p.work.y - p.y);
    else if (moving) want = Math.atan2(dx, dz);
    else if (cheer) want = 0;
    v.face += Math.atan2(Math.sin(want - v.face), Math.cos(want - v.face)) * Math.min(1, dt * 14);
    v.g.position.set(p.x, 0, p.y);
    v.g.rotation.y = v.face;
    v.tool.visible = !!p.work && p.work.kind !== 'hole' && p.work.kind !== 'bed';
    if (v.tool.visible) v.tool.rotation.x = -1.1 + (1 - Math.max(0, p.workT / p.workDur)) * 2.5;
    v.kid.play(moving ? 'Running_A' : cheer ? 'Cheer' : 'Idle');
    v.kid.update(dt, this.t);
    v.pack.rotation.z = moving ? Math.sin(this.t * 11) * 0.04 : 0;
    this._stack(v, p.bag);
    return moving;
  }

  /** An item that hops from one place to another. */
  toss(kind, from, to, fromY = 2.2, toY = 0.8) {
    if (this.fly.length > 24) return;
    const m = M.item(this.scene, kind);
    this.fly.push({ m, from: { x: from.x, y: from.y }, to, fromY, toY, t: 0 });
  }

  sparks(x, z, kind) { for (let i = 0; i < 7; i++) this.fx._add(this.fx.glow, ITEM_COLOR[kind] || 0xffffff, 0.28, x, 1.4, z, (Math.random() - 0.5) * 4, 1.5 + Math.random() * 3, (Math.random() - 0.5) * 4, 0.55, 9); }

  cheer(x, y) { this.fx.stars(x, y, 16); this.fx.stars(x - 2, y - 2, 10); this.fx.stars(x + 2, y - 2, 10); this.fx.hearts(x, y - 1); }

  hearts(x, y) { this.fx.hearts(x, y); }

  _site(site, c, dt) {
    const p = site.p;
    const s = this.scene;
    site.ring.visible = p.open && !p.done;
    if (site.ring.visible) { site.disc.material.opacity = 0.18 + Math.sin(this.t * 4 + p.x) * 0.1; site.dashes.rotation.y += dt * 0.7; }
    const have = Object.values(p.have).reduce((a, b) => a + b, 0);
    const total = Object.values(p.need).reduce((a, b) => a + b, 0);
    if (p.look === 'face') {
      if (p.done && !site.done) { site.done = true; const man = this.sites.get(p.id.replace('face', 'man')); if (man && man.man) M.dressSnowman(man.man, p.id === 'face2'); }
      return;
    }
    if (!site.body && (p.open || p.done)) {
      const ringLike = p.look === 'ring1' || p.look === 'ring2' || p.look === 'startop';
      let x = p.x, z = p.y - 3.4, extra = null;
      if (ringLike) { z = p.y; extra = { x: c.level.tree.x, y: c.level.tree.y, dx: c.level.tree.x - p.x, dy: c.level.tree.y - p.y }; }
      else if (p.look === 'bridge') { const b = c.bands.find((d) => d.pad === p.id); x = b.x; z = b.y; }
      else if (p.look === 'pen') { x = c.herd.pen.x; z = c.herd.pen.y; extra = c.herd.pen; }
      else if (p.look === 'lights') z = p.y - 4.4;
      else if (p.look === 'stage' && c.level.theme === 'night') z = p.y + 3.6;
      else if (p.look === 'stall') z = p.id === 'stall2' ? p.y - 4 : p.y - 1.9;
      else if (p.look === 'kitchen') z = p.y - 4;
      else if (p.look === 'grillbase' || p.look === 'benchbase') z = p.y - 1.9;
      site.body = group(s, x, 0, z);
      const before = this.anim.lights.length, halos = this.anim.halos.length, bulbs = this.anim.bulbs.length, men = this.anim.men.length, smoke = this.anim.smoke.length, flames = this.anim.flames.length;
      M.structure(site.body, p.look, this.anim, p, extra);
      mergeRigid(site.body);
      site.lights = this.anim.lights.slice(before); site.haloDefs = this.anim.halos.slice(halos); site.bulbs = this.anim.bulbs.slice(bulbs); site.smoke = this.anim.smoke.slice(smoke); site.flames = this.anim.flames.slice(flames);
      site.man = this.anim.men[men] || null;
      for (const l of site.lights) l.off = true;
      for (const q of site.smoke) q.off = true;
      for (const b of site.bulbs) b.visible = false;
      if (p.look !== 'bridge') {
        site.frame = group(s, x, 0, z);
        if (!['ring1', 'ring2', 'startop', 'pen', 'snowman', 'giant'].includes(p.look)) {
          for (const fx of [-2.4, 2.4]) for (const fz of [-1.5, 1.5]) cyl(site.frame, 0.09, 0.09, 2.8, 0xc89a5a, fx, 1.4, fz, undefined, 6);
          for (const fz of [-1.5, 1.5]) box(site.frame, 4.9, 0.1, 0.1, 0xc89a5a, 0, 2.5, fz);
        }
      }
    }
    if (!site.body) return;
    if (!p.done) {
      // it rises as the things arrive
      const k = have / total;
      site.body.visible = have > 0;
      site.body.scale.set(1, Math.max(0.04, k * 0.92), 1);
    } else {
      if (!site.done) {
        site.done = true; site.pop = 0;
        for (const l of site.lights) l.off = false;
        for (const q of site.smoke) q.off = false;
        for (const b of site.bulbs) b.visible = true;
        for (const h of site.haloDefs) { const sp = sprite(this.fx.glow, h.color, h.size, true); sp.position.set(h.x, h.y, h.z); sp.material.opacity = 0.35; h.at.add(sp); this.halos.push(sp); }
        if (site.frame) { s.remove(site.frame); site.frame = null; }
        if (p.look === 'grillbase' || p.look === 'benchbase') s.remove(site.body);
      }
      site.body.visible = true;
      if (site.pop < 1) { site.pop = Math.min(1, site.pop + dt * 1.7); const e = 1 - Math.pow(1 - site.pop, 3) + Math.sin(site.pop * Math.PI * 2.6) * (1 - site.pop) * 0.3; site.body.scale.set(2 - e, e, 2 - e); }
      else site.body.scale.set(1, 1, 1);
    }
  }

  _extras(c, dt) {
    const s = this.scene;
    for (const v of this.procs) {
      const p = v.p;
      if (p.open && !v.body) { v.body = group(s, p.x, 0, p.y - 1.9); M.structure(v.body, p.look, this.anim); mergeRigid(v.body); this.fx.stars(p.x, p.y - 1.9, 12); }
      if (!v.body) continue;
      const n = Math.min(6, p.ready);
      while (v.pile.length < n) { const m = M.item(v.body, p.out); m.position.set(1.7 + (v.pile.length % 2) * 0.5, 0.35 + Math.floor(v.pile.length / 2) * 0.34, 1.1); v.pile.push(m); }
      while (v.pile.length > n) v.body.remove(v.pile.pop());
      if (p.queue > 0 && Math.random() < dt * 8) this.fx.mote(p.x + (Math.random() - 0.5), p.y - 1.9, 0xfff0d0);
    }
    const k = c.counter;
    if (!k || !k.open) return;
    const market = c.level.theme === 'night';
    if (!this.counterBody) {
      this.counterBody = group(s, k.x, 0, k.y - 1.9);
      if (!market) { M.structure(this.counterBody, 'stall', this.anim); mergeRigid(this.counterBody); }
    }
    k.seats.forEach((seat, i) => {
      let v = this.guests[i];
      if (seat && (!v || v.seat !== seat)) {
        if (v) s.remove(v.m);
        const kind = ['bear', 'fox', 'monkey'][seat.face];
        const m = animal(s, kind); mergeRigid(m); m.scale.setScalar(1.2);
        m.position.set(k.x + (i - 1) * 2.6, 0, k.y - 3.8);
        v = this.guests[i] = { m, seat, t: 0, leave: 0 };
      }
      if (!v) return;
      v.t += dt;
      if (!seat) { v.leave += dt; v.m.position.y = Math.abs(Math.sin(v.leave * 9)) * 0.5; v.m.position.x += dt * (i - 1 || 1) * 4; if (v.leave > 1) { s.remove(v.m); this.guests[i] = null; } return; }
      v.m.position.y = Math.max(0, 1 - v.t * 2) * 1.5 + Math.abs(Math.sin(v.t * 2.5 + i)) * 0.08;
      v.m.rotation.y = Math.sin(v.t * 1.4 + i) * 0.18;
    });
  }

  update(c, dt) {
    this.t += dt;
    const t = this.t;
    const s = this.scene;
    const T = this.T;
    const me = c.me;
    const k = Math.min(1, dt * 5);
    this.at.x += (me.x - this.at.x) * k;
    this.at.y += (me.y - this.at.y) * k;
    this._aim();
    // weather: a blizzard greys the air
    const storm = c.storm.on ? 1 : 0;
    this.storm = (this.storm || 0) + (storm - (this.storm || 0)) * Math.min(1, dt);
    s.fog.near = this.dist + 16 - this.storm * 18;
    s.fog.far = this.dist + 62 - this.storm * 40;
    this.sun.intensity = T.power * (1 - this.storm * 0.55);
    if (T.aurora) this.hemi.color.setHSL(0.47 + Math.sin(t * 0.22) * 0.18, 0.55, 0.55);

    c.nodes.forEach((n, i) => {
      const v = this.nodes[i];
      if (n.kind === 'bed') {
        v.plants.visible = n.state !== 'soil';
        v.plants.scale.setScalar(n.state === 'ripe' ? 1 + Math.sin(t * 5 + i) * 0.06 : 0.2 + n.grow * 0.7);
        return;
      }
      v.g.visible = n.open;
      if (v.was && !n.alive) { v.fall = 0; }
      if (!v.was && n.alive) v.grow = 0.15;
      v.was = n.alive;
      v.stump.visible = !n.alive;
      if (n.alive) {
        v.grow = Math.min(1, v.grow + dt * 1.6);
        v.top.visible = true;
        const hit = n.hit > 0 ? Math.sin(t * 55) * 0.09 : 0;
        // a tree standing right in front of the explorer steps aside
        const front = n.kind === 'tree' && n.y - me.y > 0.6 && n.y - me.y < 5 && Math.abs(n.x - me.x) < 2.2;
        v.duck = (v.duck ?? 1) + ((front ? 0.36 : 1) - (v.duck ?? 1)) * Math.min(1, dt * 7);
        v.top.scale.setScalar(v.size * v.grow * v.duck);
        v.top.rotation.z = hit;
        if (v.fish) { v.fish.position.set(Math.cos(t * 1.7 + i) * 0.3, 0.09, Math.sin(t * 1.7 + i) * 0.3); v.fish.rotation.y = -t * 1.7 - i - Math.PI / 2; }
      } else {
        v.fall = Math.min(1, v.fall + dt * 1.7);
        v.top.visible = v.fall < 1 && n.kind === 'tree';
        v.top.rotation.z = v.fall * v.fall * 1.5;
        if (v.fall >= 1 && !v.down) this.fx.splash(n.x - (n.kind === 'tree' ? 2 : 0), n.y);
      }
      v.down = !n.alive && v.fall >= 1;
    });

    if (this.greatTree) {
      const hidden = me.y < c.level.tree.y + 1 && me.y > c.level.tree.y - 12 && Math.abs(me.x - c.level.tree.x) < 5;
      for (const m of this.greatTree) { m.opacity += ((hidden ? 0.28 : 1) - m.opacity) * Math.min(1, dt * 6); m.depthWrite = m.opacity > 0.9; }
    }

    for (const site of this.sites.values()) this._site(site, c, dt);
    this._extras(c, dt);

    // the explorer, the helpers, the puppy
    const cheer = c.state !== 'play';
    const moving = this._walk(this.me, me, dt, cheer);
    if (moving) { this.stride += Math.hypot(me.vx, me.vy) * dt; if (this.stride > 0.8) { this.stride = 0; this.fx.step(me.x, me.y, this.me.face); } }
    c.helpers.forEach((h, i) => {
      let v = this.helpers.get(h);
      if (!v) { v = this._person(i % 2 === 0, [0x3a8ae0, 0x3ab87a][i % 2], 2.6); v.x = h.x; v.z = h.y; this.helpers.set(h, v); this.fx.stars(h.x, h.y, 10); }
      this._walk(v, h, dt, cheer);
    });
    const pup = this.puppy;
    const pd = Math.hypot(me.x - pup.position.x, me.y - pup.position.z);
    if (pd > 2.6) {
      const go = Math.min(pd - 2.6, dt * (pd > 8 ? 12 : 6));
      pup.position.x += ((me.x - pup.position.x) / pd) * go; pup.position.z += ((me.y - pup.position.z) / pd) * go;
      pup.rotation.y = Math.atan2(me.x - pup.position.x, me.y - pup.position.z);
    }
    this._legs(pup, pd > 2.65, t);

    (c.herd?.list || []).forEach((q, i) => {
      const b = this.beasts[i];
      b.position.set(q.x, q.follow && q.moving ? Math.abs(Math.sin(t * 9 + i)) * 0.25 : 0, q.y);
      if (q.moving) b.rotation.y += Math.atan2(Math.sin(q.dir - b.rotation.y), Math.cos(q.dir - b.rotation.y)) * Math.min(1, dt * 10);
      this._legs(b, q.moving, t + i);
    });

    c.balls.forEach((q, i) => {
      const m = this.balls[i];
      const r = 0.5 + q.size * 0.8;
      m.visible = !q.used;
      if (q.held) { const dx = q.x - m.position.x, dz = q.y - m.position.z; m.rotation.x += dz / r; m.rotation.z -= dx / r; if (Math.random() < Math.hypot(dx, dz) * 2) this.fx.mote(q.x, q.y, 0xffffff); }
      m.position.set(q.x, r * 0.92, q.y);
      m.scale.setScalar(r);
    });

    c.flakes.forEach((f, i) => { const m = this.flakeMeshes[i]; m.visible = !f.got; m.rotation.y = t * 2; m.position.y = 1.2 + Math.sin(t * 2.4 + i) * 0.25; });

    // fires, smoke, wheels, bells, bulbs
    const A = this.anim;
    A.flames.forEach((f, i) => { f.scale.set(1 + Math.sin(t * 7 + i) * 0.08, 0.82 + Math.abs(Math.sin(t * 9 + i * 2)) * 0.36, 1); f.rotation.y = Math.sin(t * 3 + i) * 0.4; });
    for (const m of A.spin) m.rotation.z = t * 1.6;
    A.swing.forEach((m, i) => { m.rotation.x = Math.sin(t * 2.2 + i) * 0.28; });
    for (const m of A.bob) m.rotation.z = Math.sin(t * 1.3) * 0.03;
    for (const d of A.wag) this._legs(d, false, t);
    A.bulbs.forEach((b, i) => b.scale.setScalar(1 + Math.sin(t * 4 + i * 1.7) * 0.22));
    for (const h of this.halos) h.material.opacity = 0.3 + Math.sin(t * 3) * 0.07;
    const smoke = A.smoke.filter((q) => !q.off);
    this.puffs.forEach((m, i) => {
      const src = smoke[i % Math.max(1, smoke.length)];
      m.visible = !!src && i < smoke.length * 6;
      if (!m.visible) return;
      src.at.getWorldPosition(this.v);
      const q = (t * 0.32 + i / this.puffs.length * 5) % 1;
      m.position.set(this.v.x + src.x + q * 1.3, src.y + q * 2.6, this.v.z + src.z);
      m.scale.setScalar(0.45 + q * 1.5); m.material.opacity = (1 - q) * 0.5;
    });

    // lamps go to the nearest things that shine
    const shining = [];
    for (const l of A.lights) {
      if (l.off) continue;
      l.at.getWorldPosition(this.v);
      const x = this.v.x + (l.x || 0), y = l.y + this.v.y, z = this.v.z + (l.z || 0);
      shining.push({ l, x, y, z, d: Math.hypot(x - this.at.x, z - this.at.y) });
    }
    shining.sort((a, b) => a.d - b.d);
    this.lamps.forEach((p, i) => {
      const q = shining[i];
      if (!q) { p.intensity = 0; return; }
      p.position.set(q.x, q.y + 0.6, q.z + 0.5); p.color.setHex(q.l.color); p.distance = q.l.range * 1.4;
      p.intensity = q.l.power * T.lamp * (0.94 + Math.sin(t * 13 + i * 3) * 0.06);
    });
    this.torch.position.set(me.x, 5.6, me.y + 2.2);

    // sparkle in the air
    if (T.dark && Math.random() < dt * 14) this.fx.mote(this.at.x + (Math.random() - 0.5) * 16, this.at.y + (Math.random() - 0.5) * 16, [0x50e0ff, 0xc080ff, 0x60ffb0][Math.random() * 3 | 0]);
    else if (T.lamp >= 1 && Math.random() < dt * 5) this.fx.mote(this.at.x + (Math.random() - 0.5) * 14, this.at.y + (Math.random() - 0.5) * 14, 0xffd070);
    for (const site of this.sites.values()) if (site.flames) for (const f of site.flames) if (site.done && Math.random() < dt * 4) { f.getWorldPosition(this.v); this.fx.mote(this.v.x + (Math.random() - 0.5), this.v.z, 0xffb040); }

    for (const f of this.fly) {
      f.t += dt;
      const q = Math.min(1, f.t / 0.36);
      f.m.position.set(f.from.x + (f.to.x - f.from.x) * q, f.fromY + (f.toY - f.fromY) * q + Math.sin(q * Math.PI) * 2.2, f.from.y + (f.to.y - f.from.y) * q);
      f.m.rotation.set(q * 6, q * 3, 0);
      if (q >= 1) { s.remove(f.m); f.done = true; }
    }
    this.fly = this.fly.filter((f) => !f.done);
    this.fx.update(dt);
  }

  _legs(b, moving, t) {
    const u = b.userData;
    u.legs.forEach((l, i) => { l.rotation.x = moving ? Math.sin(t * 13 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6 : 0; });
    u.head.rotation.x = moving ? 0 : Math.max(0, Math.sin(t * 0.9)) * 0.3;
    u.head.rotation.z = moving ? 0 : Math.sin(t * 1.7) * 0.1;
  }

  // ---- camera ----------------------------------------------------------------------------------------------------------

  resize(w, h) {
    this.w = w; this.h = h;
    const dpr = Math.min(window.devicePixelRatio || 1, this.lite ? 1.5 : 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.over.width = Math.round(w * dpr); this.over.height = Math.round(h * dpr);
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    // about 14 tiles across when upright, about 13 tiles of depth when sideways: big readable friends
    const half = Math.tan((this.camera.fov * Math.PI) / 360);
    this.dist = Math.min(44, Math.max(13.5 / (2 * half * this.camera.aspect), 13.5 / (2 * half)));
    this._aim();
  }

  _aim() {
    const tilt = 0.92;
    const L = this.L;
    let x = this.at.x, y = this.at.y;
    if (L) { x = Math.max(4, Math.min(L.w - 4, x)); y = Math.max(3, Math.min(L.h - 2, y)); }
    this.camera.position.set(x, this.dist * Math.sin(tilt), y + this.dist * Math.cos(tilt));
    this.camera.lookAt(x, 0.9, y);
    this.camera.updateMatrixWorld();
    this.sun?.follow(x, y);
  }

  screen(x, y, up = 0) {
    this.v.set(x, up, y).project(this.camera);
    return [(this.v.x + 1) * 0.5 * this.w, (1 - this.v.y) * 0.5 * this.h];
  }

  render() { if (this.scene) this.cine.render(this.scene, this.camera, { time: this.t }); }

  /** The labels over the world: what each site still needs, what customers want, how far a catch is. */
  labels(c, u, num, name) {
    const g = this.g;
    const inside = (x, y) => x > -40 && x < this.w + 40 && y > -20 && y < this.h + 40;
    const pill = (x, y, text, fill, size = 3.9) => {
      g.font = `900 ${u * size}px Tajawal, system-ui, sans-serif`;
      const w = g.measureText(text).width + u * 4, hh = u * size * 1.7;
      g.fillStyle = fill; g.strokeStyle = '#fff'; g.lineWidth = u * 0.5;
      g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - hh / 2, w, hh, hh / 2); else g.rect(x - w / 2, y - hh / 2, w, hh); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y + u * 0.2);
    };
    for (const p of c.openPads()) {
      const [x, y] = this.screen(p.x, p.y, 0.4);
      if (!inside(x, y)) continue;
      const rest = Object.keys(p.need).filter((k) => p.have[k] < p.need[k]).map((k) => `${ITEMS[k].icon} ${num(p.need[k] - p.have[k])}`).join('  ');
      const near = Math.hypot(c.me.x - p.x, c.me.y - p.y) < 6.5;
      pill(x, y + u * 4, rest, p.optional ? 'rgba(20,120,180,.92)' : 'rgba(200,110,10,.94)', 4.2);
      if (near) pill(x, y + u * 11, name(p), 'rgba(20,40,80,.86)', 3.4);
    }
    const k = c.counter;
    if (k && k.open) k.seats.forEach((seat, i) => {
      if (!seat) return;
      const [x, y] = this.screen(k.x + (i - 1) * 2.6, k.y - 3.8, 3.9);
      g.fillStyle = '#fff'; g.strokeStyle = '#2a4a80'; g.lineWidth = u * 0.5;
      g.beginPath(); g.arc(x, y + Math.sin(this.t * 3 + i) * u * 0.6, u * 4.6, 0, TAU); g.fill(); g.stroke();
      g.font = `${u * 5.4}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#000'; g.fillText(ITEMS[seat.want].icon, x, y + Math.sin(this.t * 3 + i) * u * 0.6 + u * 0.3);
    });
    for (const p of c.procs) if (p.open && (p.ready || p.queue)) { const [x, y] = this.screen(p.x, p.y - 1.9, 3); if (inside(x, y)) pill(x, y, `${p.ready ? `${ITEMS[p.out].icon} ${num(p.ready)}` : '⏳'}`, p.ready ? 'rgba(40,150,80,.94)' : 'rgba(90,90,120,.9)', 3.8); }
    for (const a of [c.me, ...c.helpers]) {
      const n = a.work;
      if (!n) continue;
      const total = n.kind === 'bed' || n.kind === 'hole' ? 1 : n.kind === 'crystal' ? 4 : n.kind === 'tree' ? 3 : 2;
      const done = total === 1 ? 1 - a.workT / a.workDur : (total - n.hp + (1 - a.workT / a.workDur)) / total;
      const [x, y] = this.screen(n.x, n.y, n.kind === 'tree' ? 4.4 : 2.4);
      g.lineCap = 'round'; g.lineWidth = u * 1.5; g.strokeStyle = 'rgba(10,30,60,.65)'; g.beginPath(); g.arc(x, y, u * 3.4, 0, TAU); g.stroke();
      g.strokeStyle = '#7af0a0'; g.beginPath(); g.arc(x, y, u * 3.4, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.02, Math.min(1, done))); g.stroke();
    }
    for (const n of c.nodes) if (n.kind === 'bed' && n.open && n.state === 'ripe') { const [x, y] = this.screen(n.x, n.y, 1.8); if (inside(x, y)) { g.font = `${u * 4}px system-ui`; g.textAlign = 'center'; g.fillText('🥕', x, y - Math.abs(Math.sin(this.t * 4 + n.x)) * u * 2); } }
    g.textBaseline = 'alphabetic';
  }

  unload() {
    if (!this.scene) return;
    this.scene.traverse((o) => { if (o.material?.map) o.material.map.dispose(); if (o.isMesh) o.geometry.dispose(); });
    this.sun.shadow.map?.dispose();
    this.fx.dispose();
    this.scene = null;
    this.L = null;
    this.storm = 0;
  }

  dispose() { this.unload(); this.cine.dispose(); this.renderer.dispose(); this.canvas.remove(); this.over.remove(); }
}
