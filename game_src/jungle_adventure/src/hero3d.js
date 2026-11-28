// Real 3D explorer: a lit chibi built from the shop outfit, with run, jump and wall-slide poses, rendered offscreen and blitted into the world.
import * as THREE from 'three';
import { ITEM } from './shop.js';

const S = 256;
let R = null;
const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.02, ...o });
const sph = new THREE.SphereGeometry(1, 24, 16);
const cap = (r, len, c, o) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12), M(c, o)); return m; };
const ball = (x, y, z, sx, sy, sz, mat) => { const m = new THREE.Mesh(sph, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };

function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x8a9a70, 1.25));
  const key = new THREE.DirectionalLight(0xfff0d0, 2.0); key.position.set(-2, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fe0ff, 0.9); rim.position.set(3, 2, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-1.1, 1.1, 1.95, -0.25, 0.1, 20); cam.position.set(0, 0, 8);
  R = { cv, r, scene, cam };
  return R;
}

function build(kind, look) {
  const top = ITEM[look.top] || { color: '#ff7ab8' }; const bot = ITEM[look.bottom] || { color: '#b89860' }; const shoe = ITEM[look.shoes] || { color: '#7a4a2a' };
  const girl = kind !== 'boy'; const skin = '#f7cba9';
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const skinM = M(skin, { roughness: 0.6, emissive: skin, emissiveIntensity: 0.1 }); const topM = M(top.color); const botM = M(bot.color); const shoeM = M(shoe.color, { roughness: 0.4 });
  const hair = M(girl ? '#6a3a1e' : '#3a2416', { roughness: 0.4 });
  // torso and hips
  const torso = cap(0.27, 0.62, top.color); torso.position.set(0, 0.86, 0); body.add(torso);
  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.24, 18), botM); hips.position.set(0, 0.56, 0); body.add(hips);
  if (girl) { const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 0.22, 20), botM); sk.position.set(0, 0.5, 0); body.add(sk); }
  // backpack
  const pk = ball(0, 0.88, -0.3, 0.2, 0.27, 0.14, M('#c8803a')); body.add(pk);
  // legs
  const legs = [];
  for (const sd of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(sd * 0.12, 0.5, 0);
    const l = cap(0.075, 0.42, skin); l.position.y = -0.2; l.material = skinM; g.add(l);
    const b = ball(0, -0.44, 0.06, 0.11, 0.09, 0.17, shoeM); g.add(b);
    if (!girl || bot.style === 'shorts') { const sh = cap(0.09, 0.2, bot.color); sh.position.y = -0.06; g.add(sh); }
    body.add(g); legs.push(g);
  }
  // arms
  const arms = [];
  for (const sd of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(sd * 0.33, 1.1, 0);
    const a = cap(0.065, 0.4, skin); a.material = skinM; a.position.y = -0.18; g.add(a);
    const sl = cap(0.085, 0.2, top.color); sl.position.y = -0.06; g.add(sl);
    g.add(ball(0, -0.4, 0, 0.075, 0.075, 0.075, skinM));
    body.add(g); arms.push(g);
  }
  // head
  const head = new THREE.Group(); head.position.set(0, 1.3, 0); body.add(head);
  head.add(ball(0, 0, 0, 0.34, 0.33, 0.32, skinM));
  const eyeM = M('#2a1a10', { roughness: 0.2 }); const eyes = [];
  for (const sd of [-1, 1]) { const e = new THREE.Group(); e.position.set(sd * 0.125, 0.02, 0.29); e.add(ball(0, 0, 0, 0.075, 0.09, 0.03, M('#fff', { roughness: 0.2 }))); e.add(ball(0, -0.005, 0.02, 0.05, 0.062, 0.02, eyeM)); e.add(ball(0.015, 0.02, 0.035, 0.016, 0.016, 0.01, M('#fff', { emissive: 0xffffff }))); head.add(e); eyes.push(e); }
  for (const sd of [-1, 1]) head.add(ball(sd * 0.2, -0.09, 0.24, 0.07, 0.045, 0.03, M('#ff8a8a', { transparent: true, opacity: 0.55 })));
  const sm = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 14, Math.PI * 0.8), M('#c04050')); sm.position.set(0, -0.1, 0.3); sm.rotation.z = Math.PI * 1.1; head.add(sm);
  // hair
  const hat = look.hat || 'hat_none';
  const capH = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, 1.45), hair); capH.scale.set(0.355, 0.36, 0.345); capH.position.set(0, 0.03, -0.01); head.add(capH);
  if (girl) { const pony = cap(0.07, 0.34, girl ? '#6a3a1e' : '#3a2416', { roughness: 0.4 }); pony.position.set(-0.05, -0.02, -0.34); pony.rotation.z = 0.2; head.add(pony); }
  const hm = ITEM[hat];
  if (hat === 'hat_helmet') { const hl = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, 1.4), M(hm.color)); hl.scale.set(0.4, 0.34, 0.39); hl.position.set(0, 0.08, 0); head.add(hl); const br = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 24), M(hm.color)); br.position.set(0, 0.09, 0); head.add(br); const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 24), M(hm.band)); bd.position.set(0, 0.12, 0); head.add(bd); }
  else if (hat === 'hat_cap') { const hl = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, 1.4), M(hm.color)); hl.scale.set(0.37, 0.3, 0.36); hl.position.set(0, 0.1, 0); head.add(hl); head.add(ball(0, 0.1, 0.36, 0.2, 0.02, 0.17, M(hm.shade))); }
  else if (hat === 'hat_crown') { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const c = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 6), M(hm.color, { metalness: 0.5, roughness: 0.25 })); c.position.set(Math.cos(a) * 0.25, 0.37, Math.sin(a) * 0.25); head.add(c); } const rg = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.08, 20), M(hm.color, { metalness: 0.5, roughness: 0.25 })); rg.position.y = 0.3; head.add(rg); }
  else if (hat === 'hat_flower') { ['#ff8ac8', '#ffd23a', '#ff5a7a', '#fff', '#8ac8ff', '#ff8ac8'].forEach((c, k) => { const a = k / 6 * Math.PI * 2; head.add(ball(Math.cos(a) * 0.3, 0.2, Math.sin(a) * 0.3, 0.07, 0.07, 0.07, M(c))); }); }
  root.userData = { body, legs, arms, head, eyes };
  return root;
}

export function drawHero3D(ctx, x, y, pose, kind, look) {
  const { cv, r, scene, cam } = ensure();
  const key = kind + JSON.stringify(look);
  let m = cache.get(key);
  if (!m) { if (cache.size > 6) { const k0 = cache.keys().next().value; scene.remove(cache.get(k0)); cache.delete(k0); } m = build(kind, look); cache.set(key, m); scene.add(m); }
  for (const o of cache.values()) o.visible = o === m;
  const u = m.userData; const ph = (pose.phase || 0) * Math.PI * 2; const dir = pose.dir || 1;
  m.rotation.y = 1.0 * dir;
  let bob = 0;
  if (pose.wall) { u.arms[0].rotation.set(0, 0, 2.6); u.arms[1].rotation.set(0, 0, -2.6); u.legs[0].rotation.x = -0.3; u.legs[1].rotation.x = 0.4; u.body.rotation.z = -0.15 * dir; }
  else if (pose.air) { const up = (pose.vy || 0) < 0; u.arms[0].rotation.set(0, 0, up ? 2.4 : 1.2); u.arms[1].rotation.set(0, 0, up ? -2.4 : -1.2); u.legs[0].rotation.x = -0.9; u.legs[1].rotation.x = 0.5; u.body.rotation.z = 0; }
  else { const sw = Math.sin(ph); u.legs[0].rotation.x = sw * 0.9; u.legs[1].rotation.x = -sw * 0.9; u.arms[0].rotation.set(-sw * 0.8, 0, 0.12); u.arms[1].rotation.set(sw * 0.8, 0, -0.12); bob = Math.abs(Math.cos(ph)) * 0.05; u.body.rotation.z = 0; }
  u.body.position.y = bob; u.body.rotation.x = pose.air ? 0 : 0.08;
  const bl = pose.blink ? 0.12 : 1; for (const e of u.eyes) e.scale.y = bl;
  r.render(scene, cam);
  ctx.drawImage(cv, x - 1.1, y - 1.95, 2.2, 2.2);
}
