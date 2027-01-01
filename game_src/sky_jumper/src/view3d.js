// The climb in 3D, over the 2D sky. The camera is orthographic in screen pixels, so every thing is placed exactly
// where the flat game had it (x * sx, Y(y)) and keeps round shapes on any screen.
import { polish } from '../../cozy_kit/polish.js';
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';
import { makeBackdrop } from './backdrop.js';
import { Child } from '../../cozy_kit/people3d.js';

const TAU = Math.PI * 2;

// every platform is built once in a unit size (width 1) and scaled to the platform's width in pixels
function island(kind, id) {
  const g = new THREE.Group();
  if (kind === 'lift') {
    // a striped floating lift that goes up and down
    for (let i = 0; i < 5; i++) box(g, 0.2, 0.12, 0.34, i % 2 ? 0xff7ab0 : 0xffd23a, -0.4 + i * 0.2, -0.06, 0);
    for (const x of [-0.34, 0.34]) { const f = cone(g, 0.07, 0.16, 0x7a5ad8, x, -0.2, 0, 10); f.rotation.x = Math.PI; }
    return g;
  }
  if (kind === 'move') {
    // a puffy cloud: tall round puffs, so it stays a cloud even when a wide screen flattens the platform
    for (const [x, y, r] of [[-0.36, -0.1, 0.15], [-0.18, -0.07, 0.2], [0.02, -0.09, 0.19], [0.21, -0.08, 0.21], [0.39, -0.11, 0.14]]) ball(g, r, 0xffffff, x, y, 0).scale.set(1, 1.15, 0.8);
    for (let i = 0; i < 4; i++) ball(g, 0.13, 0xdcecff, -0.28 + i * 0.19, -0.2, 0.03).scale.set(1.2, 0.8, 0.8);
    return g;
  }
  if (kind === 'finish') {
    // the goal: a golden landing right across the sky, with flags
    const deck = box(g, 1, 0.022, 0.05, 0xffc93a, 0, -0.012, 0);
    deck.castShadow = false;
    for (let i = 0; i < 24; i++) box(g, 1 / 24, 0.012, 0.052, i % 2 ? 0x2a2a3a : 0xffffff, -0.5 + (i + 0.5) / 24, -0.03, 0);
    for (const x of [-0.4, 0.4]) { cyl(g, 0.005, 0.005, 0.16, 0xe8e8f0, x, 0.08, -0.03, 8); box(g, 0.07, 0.05, 0.008, 0xe8564a, x + 0.035, 0.135, -0.03); ball(g, 0.012, 0xffd23a, x, 0.165, -0.03); }
    return g;
  }
  if (kind === 'crumble') {
    for (let i = 0; i < 4; i++) {
      const b = box(g, 0.235, 0.11, 0.34, i % 2 ? 0xc8904e : 0xb47c3e, -0.375 + i * 0.25, -0.055, 0);
      b.rotation.z = (hash(id + i) - 0.5) * 0.09;
      ball(g, 0.018, 0xe8e0d0, -0.375 + i * 0.25, 0.005, 0.1);
    }
    return g;
  }
  const top = cyl(g, 0.52, 0.5, 0.11, 0x55c43e, 0, -0.04, 0, 22); top.scale.z = 0.5;
  cyl(g, 0.49, 0.44, 0.07, 0x3f9a2e, 0, -0.12, 0, 22).scale.z = 0.5;
  const soil = cone(g, 0.45, 0.34 + hash(id) * 0.14, 0x9a6234, 0, -0.34, 0, 9); soil.rotation.x = Math.PI; soil.scale.z = 0.52;
  for (let i = 0; i < 5; i++) {
    const s = 0.05 + hash(id * 3 + i) * 0.045;
    ball(g, s, i % 2 ? 0xb8a488 : 0x82502c, -0.3 + i * 0.15, -0.18 - hash(id + i * 7) * 0.08, 0.17);
    ball(g, 0.045, 0x6ad24e, -0.42 + i * 0.21, 0.015, 0.16 - (i % 2) * 0.28).scale.y = 0.7;
  }
  if (id % 3 === 0) {
    const fx = id % 2 ? 0.3 : -0.3; const col = [0xff6a9a, 0xffd23a, 0xffffff][id % 3 === 0 ? (id / 3) % 3 : 0];
    cyl(g, 0.008, 0.008, 0.12, 0x2a7a24, fx, 0.07, 0);
    for (let k = 0; k < 5; k++) ball(g, 0.028, col, fx + Math.cos(k / 5 * TAU) * 0.035, 0.14 + Math.sin(k / 5 * TAU) * 0.035, 0.01);
    ball(g, 0.022, 0xffb02a, fx, 0.14, 0.035);
  }
  if (kind === 'spring') {
    for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.016, 8, 18), mat(0xc8ccd8, { metal: 0.6, rough: 0.3 })); r.rotation.x = Math.PI / 2; r.position.set(0, 0.04 + i * 0.038, 0); g.add(r); }
    cyl(g, 0.13, 0.13, 0.035, 0xe8403a, 0, 0.19, 0, 18);
  }
  return g;
}

// a silly monster, about 1 unit tall, standing on y = 0
function monster() {
  const g = new THREE.Group();
  ball(g, 0.46, 0x9a5ad8, 0, 0.5, 0).scale.set(1.12, 1, 0.95);
  for (const s of [-1, 1]) {
    cone(g, 0.1, 0.3, 0xffe8b0, s * 0.3, 1.0, 0, 8).rotation.z = -s * 0.4;
    ball(g, 0.14, 0xffffff, s * 0.18, 0.64, 0.36); ball(g, 0.065, 0x141414, s * 0.18, 0.63, 0.49);
    ball(g, 0.13, 0x7a3ab8, s * 0.3, 0.08, 0.1).scale.set(1.3, 0.7, 1);
    ball(g, 0.13, 0x7a3ab8, s * 0.55, 0.42, 0).scale.set(0.8, 1.3, 1);
    cone(g, 0.04, 0.09, 0xffffff, s * 0.09, 0.3, 0.45, 6).rotation.x = Math.PI;
  }
  box(g, 0.34, 0.09, 0.05, 0x3a1050, 0, 0.36, 0.43);
  return g;
}
function thorn() {
  const g = new THREE.Group();
  ball(g, 0.34, 0x4a3a6a, 0, 0.5, 0);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; cone(g, 0.09, 0.26, 0xe8564a, Math.cos(a) * 0.42, 0.5 + Math.sin(a) * 0.42, 0, 8).rotation.z = a - Math.PI / 2; }
  for (const s of [-1, 1]) { ball(g, 0.09, 0xffffff, s * 0.12, 0.56, 0.3); ball(g, 0.045, 0x141414, s * 0.12, 0.55, 0.38); }
  return g;
}
function item(kind) {
  const g = new THREE.Group();
  if (kind === 'coin') {
    const c = cyl(g, 0.28, 0.28, 0.08, 0xffc21a, 0, 0, 0, 20); c.rotation.x = Math.PI / 2;
    ball(g, 0.1, 0xfff0a0, 0, 0, 0.05).scale.z = 0.4;
    return g;
  }
  if (kind === 'jetpack') { // a paper kite
    const sh = new THREE.Shape(); sh.moveTo(0, 0.52); sh.lineTo(0.36, 0.08); sh.lineTo(0, -0.42); sh.lineTo(-0.36, 0.08); sh.closePath();
    g.add(new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: 0xff6a8a, roughness: 0.6, side: THREE.DoubleSide })));
    box(g, 0.04, 0.9, 0.03, 0x7a4a2a, 0, 0.05, 0.02); box(g, 0.7, 0.04, 0.03, 0x7a4a2a, 0, 0.08, 0.02);
    for (let i = 0; i < 3; i++) ball(g, 0.07, [0xffd24a, 0x4ac8e8, 0x8ad84a][i], (i % 2 ? 0.1 : -0.1), -0.52 - i * 0.16, 0);
  } else if (kind === 'bubble') {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), new THREE.MeshStandardMaterial({ color: 0x9adcff, roughness: 0.05, transparent: true, opacity: 0.55 })); g.add(m);
    ball(g, 0.07, 0xffffff, -0.16, 0.16, 0.36);
  } else { // a bunch of balloons
    for (const [x, y, c] of [[-0.24, 0.34, 0xe8564a], [0.22, 0.42, 0x4ac8e8], [0.02, 0.68, 0xffd24a]]) {
      ball(g, 0.22, c, x, y, 0).scale.y = 1.2;
      const line = box(g, 0.018, Math.hypot(x, y), 0.018, 0x5a5a6a, x / 2, y / 2 - 0.08, 0); line.rotation.z = -Math.atan2(x, y);
    }
  }
  return g;
}

// a gold star for the stages
function starMesh() {
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * TAU) / 10; const r = i % 2 ? 0.24 : 0.55; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }), mat(0xffd23a, { metal: 0.35, rough: 0.3, glow: 0.35 }));
  m.position.z = -0.07; g.add(m);
  return g;
}

function cloud() {
  const g = new THREE.Group();
  for (const [x, y, r] of [[0, 0, 0.5], [0.45, -0.08, 0.36], [-0.45, -0.1, 0.34], [0.14, 0.22, 0.34]]) { const b = ball(g, r, 0xffffff, x, y, 0); b.scale.z = 0.6; b.castShadow = false; }
  return g;
}

export function makeSkyView(host, after, { assets = './', girl = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  polish(renderer);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  host.insertBefore(canvas, after.nextSibling);
  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xdcefff, 0x8a6a4a, 1.5); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.0); sun.position.set(-0.6, 0.9, 0.8); scene.add(sun);
  const cam = new THREE.OrthographicCamera(0, 1, 1, 0, -4000, 4000);

  const things = new Map(); let size = ''; let back = null; const clouds = []; let climb = null; let last = 0;
  // sparks: little bright pieces for bounces, stars and the finish
  const spark = new THREE.OctahedronGeometry(1, 0); const sparks = [];
  // the jumper is one of the app's animated cartoon children (a girl for a girl's profile)
  const me = new THREE.Group(); scene.add(me); let kid = null; let isGirl = null;
  // the girl wears the long-haired figure with a pink bow; the boy the short-haired one with a cap
  const wear = (g) => (child) => {
    const head = child.head; const top = group(head, 0, 0, 0);
    if (g) {
      for (const s of [-1, 1]) { const w = cone(top, 0.17, 0.32, 0xff4f9a, s * 0.17, 1.02, 0.2, 10); w.rotation.z = s * Math.PI / 2; }
      ball(top, 0.09, 0xffd23a, 0, 1.02, 0.2);
    } else {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 10, 0, TAU, 0, Math.PI / 2), mat(0xe8403a)); c.position.set(0, 0.68, -0.03); c.scale.set(1.04, 0.95, 1.06); top.add(c);
      const brim = cyl(top, 0.34, 0.34, 0.05, 0xc82a2a, 0, 0.7, 0.45, 18); brim.scale.z = 0.9;
      ball(top, 0.08, 0xffd23a, 0, 1.22, -0.03);
    }
  };
  const setHero = (g) => { if (g === isGirl) return; isGirl = g; me.clear(); kid = new Child(me, { base: assets, girl: g, figure: g ? 'boy' : 'girl', tint: g ? 0xffc4dc : 0xbfe0ff, height: g ? 1 : 1.22, coat: g ? 0xe85a8a : 0x2f7fd0, dress: wear(g) }); };
  setHero(girl);
  const unit = () => Math.min(back.w / 10, (back.h / 16) * 1.4);
  const get = (key, make) => { let m = things.get(key); if (!m) { m = make(); things.set(key, m); scene.add(m); } m.userData.live = true; return m; };
  const drop = (m) => { scene.remove(m); m.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); };

  return {
    canvas,
    setHero,
    /** A burst of sparks at a place in the climb (world x, y). */
    burst(x, y, colors, n = 10, power = 1) {
      for (let i = 0; i < n && sparks.length < 140; i++) {
        const m = new THREE.Mesh(spark, mat(colors[i % colors.length], { glow: 0.5 })); scene.add(m);
        const a = (i / n) * TAU + Math.random(); const v = (1.5 + Math.random() * 3) * power;
        sparks.push({ m, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 1.5 * power, t: 0, life: 0.55 + Math.random() * 0.5 });
      }
    },
    /** S: {w,h,dpr,cam,t,night,c} — c is the Climb (or null on the menu). */
    draw(S) {
      const { w: Wd, h: H, c } = S; const R = Math.min(Wd, H);
      const dt = Math.min(0.05, Math.max(0, S.t - last)); last = S.t;
      const sz = `${Wd}x${H}x${S.dpr}`;
      if (sz !== size) {
        size = sz; renderer.setPixelRatio(S.dpr); renderer.setSize(Wd, H, false);
        cam.left = 0; cam.right = Wd; cam.top = H; cam.bottom = 0; cam.updateProjectionMatrix();
        if (back) { drop(back.root); back = null; }
        for (const k of clouds) drop(k);
        clouds.length = 0;
        for (let i = 0; i < 5; i++) { const k = cloud(); k.scale.setScalar(R * 0.085 * (1 + (i % 3) * 0.4)); scene.add(k); clouds.push(k); }
      }
      const world = S.world || 0;
      if (!back || back.world !== world) {
        if (back) drop(back.root);
        back = makeBackdrop(world, Wd, H, R); back.world = world; scene.add(back.root);
      }
      back.w = Wd; back.h = H;
      if (c !== climb) { climb = c; for (const m of things.values()) drop(m); things.clear(); }
      const sx = Wd / 10; const sy = H / 16;
      const Y = (y) => (y - S.cam) * sy + H * 0.1;                 // height above the bottom of the screen
      // the place under the climb sinks only a little, so every sky keeps its own scenery
      back.root.position.set(0, -Math.min(R * 0.07, S.cam * sy * 0.05), -800);
      back.anim(S.t);
      hemi.intensity = S.night ? 0.75 : 1.5; sun.intensity = S.night ? 0.9 : 2.0;
      clouds.forEach((k, i) => {
        const cx = ((i * 211 + 60) % 1000) / 1000 * Wd + Math.sin(S.t * 0.2 + i) * R * 0.03; const cy = (((i * 137) % 600 + S.cam * sy * 0.25) % (H + 160)) - 80;
        k.position.set(cx, H - cy, -1800); k.visible = !S.night && world !== 2;
      });
      for (const m of things.values()) m.userData.live = false;
      me.visible = !!c;
      if (c) {
        for (const pl of c.plats) {
          if (pl.dead) continue;
          const y = Y(pl.y); if (y < -80 || y > H + 80) continue;
          const m = get(`p${pl.id}`, () => island(pl.kind, pl.id));
          const pw = pl.w * sx; const k = pl.kind === 'finish' ? Math.min(Wd, sy * 7) : Math.min(pw, sy * 3.2);    // height and depth stay sensible on a wide screen
          m.position.set(pl.x * sx, y, 0); m.scale.set(pw, k, k); m.rotation.x = 0.22;
        }
        for (const st of c.stars || []) {
          if (st.taken) continue;
          const y = Y(st.y); if (y < -80 || y > H + 80) continue;
          const m = get(st, starMesh); const k = Math.min(sx, sy * 1.4) * 0.95;
          m.position.set(st.x * sx, y + Math.sin(S.t * 3 + st.x) * k * 0.1, 100); m.scale.setScalar(k); m.rotation.y = S.t * 2.2;
        }
        for (const it of c.items) {
          if (it.taken) continue;
          const m = get(it, () => item(it.kind)); const k = Math.min(sx, sy * 1.4) * 0.95;
          m.position.set(it.x * sx, Y(it.y) + Math.sin(S.t * 3 + it.x) * k * 0.08, 60); m.scale.setScalar(k); m.rotation.y = Math.sin(S.t * 2) * 0.5;
          const blade = m.getObjectByName('blade'); if (blade) blade.rotation.y = S.t * 14;
          if (it.kind === 'coin') m.rotation.y = S.t * 3;
        }
        for (const mo of c.mons) {
          if (mo.dead) continue;
          const m = get(mo, mo.thorn ? thorn : monster); const k = Math.min(sx, sy * 1.5) * 1.05;
          m.position.set(mo.x * sx, Y(mo.y) - k * 0.5 + Math.sin(S.t * 4 + mo.x) * k * 0.05, 80); m.scale.setScalar(k); m.rotation.y = mo.dx * 0.4;
        }
        if (c.boss && c.boss.hp > 0) {
          const m = get('boss', monster); const k = Math.min(sx * 3.2, sy * 3.6);
          m.position.set(c.boss.x * sx, Y(c.boss.y) - k * 0.5 + Math.sin(S.t * 2) * k * 0.08, 70); m.scale.setScalar(k); m.rotation.y = c.boss.dx * 0.4;
        }
        for (const s of c.shots) { const m = get(s, () => { const g = new THREE.Group(); ball(g, 1, 0xff9a2a, 0, 0, 0); return g; }); m.position.set(s.x * sx, Y(s.y), 90); m.scale.setScalar(Math.max(6, sx * 0.12)); }
        const p = c.p; const k = Math.max(Math.min(sx, sy * 1.4) * 1.55, H * 0.13); const squash = p.vy > 9 ? 1.06 : p.vy < -9 ? 0.96 : 1;
        const wrap = ((p.x % 10) + 10) % 10;
        me.position.set(wrap * sx, Y(p.y), 140); me.scale.set(k / squash, k * squash, k);
        me.rotation.y += ((p.face >= 0 ? 0.55 : -0.55) - me.rotation.y) * Math.min(1, dt * 10);
        kid.play(c.state === 'won' ? 'Cheer' : p.fly > 0 || p.vy > 2 || p.vy < -5 ? 'Jump_Idle' : 'Idle');
        kid.update(dt, S.t);
        if (p.fly > 0) {
          const f = get(`fly${p.flyKind}`, () => item(p.flyKind === 'jetpack' ? 'jetpack' : 'propeller'));
          const jet = p.flyKind === 'jetpack';
          f.position.set(wrap * sx - (jet ? (p.face >= 0 ? 1 : -1) * k * 0.45 : 0), Y(p.y) + k * (jet ? 0.45 : 1.02), jet ? 60 : 170); f.scale.setScalar(k * (jet ? 0.55 : 0.5));
          const blade = f.getObjectByName('blade'); if (blade) blade.rotation.y = S.t * 30;
          f.traverse((o) => { if (o.name === 'flame') o.scale.y = 0.75 + 0.35 * Math.abs(Math.sin(S.t * 17)); });
        }
        if (p.shield > 0 && (p.shield > 1.5 || Math.floor(S.t * 10) % 2)) { const b = get('shield', () => item('bubble')); b.position.set(wrap * sx, Y(p.y) + k * 0.5, 150); b.scale.setScalar(k * 1.35); }
      }
      for (const [key, m] of things) if (!m.userData.live) { drop(m); things.delete(key); }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const q = sparks[i]; q.t += dt; q.vy -= 9 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.t >= q.life) { scene.remove(q.m); sparks.splice(i, 1); continue; }
        q.m.position.set(q.x * sx, Y(q.y), 200); q.m.scale.setScalar(unit() * 0.2 * (1 - q.t / q.life)); q.m.rotation.set(q.t * 6, q.t * 8, 0);
      }
      renderer.render(scene, cam);
    },
    dispose() { renderer.dispose(); canvas.remove(); },
  };
}
