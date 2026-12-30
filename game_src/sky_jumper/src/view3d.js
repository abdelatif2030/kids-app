// The climb in 3D, over the 2D sky. The camera is orthographic in screen pixels, so every thing is placed exactly
// where the flat game had it (x * sx, Y(y)) and keeps round shapes on any screen.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, palm, hash } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;

// every platform is built once in a unit size (width 1) and scaled to the platform's width in pixels
function island(kind, id) {
  const g = new THREE.Group();
  if (kind === 'move') {
    for (let i = 0; i < 6; i++) {
      const x = -0.4 + i * 0.16; const r = 0.13 + (i % 2) * 0.035;
      ball(g, r, 0xffffff, x, -0.07 + (i % 3) * 0.012, 0).scale.set(1.15, 0.8, 1);
    }
    for (let i = 0; i < 4; i++) ball(g, 0.11, 0xcfe4ff, -0.3 + i * 0.2, -0.13, 0.02).scale.set(1.2, 0.6, 1);
    for (const x of [-0.18, 0.18]) ball(g, 0.035, 0x2a4a7a, x, -0.04, 0.17);
    box(g, 0.14, 0.02, 0.02, 0x2a4a7a, 0, -0.1, 0.19);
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

// a jumper friend and a silly monster, both about 1 unit tall, standing on y = 0 and looking to +x
function hero() {
  const g = new THREE.Group();
  const spin = group(g);
  ball(spin, 0.4, 0x9ee24a, 0, 0.46, 0).scale.set(1, 1.08, 0.95);
  ball(spin, 0.27, 0xe8ffb8, 0.14, 0.36, 0.18).scale.set(0.9, 1, 0.8);
  for (const s of [-1, 1]) {
    ball(spin, 0.14, 0xffffff, 0.2 + s * 0.04, 0.68, s * 0.14 + 0.2);
    ball(spin, 0.065, 0x141414, 0.27 + s * 0.04, 0.69, s * 0.14 + 0.31);
    ball(spin, 0.14, 0x6ab82a, s * 0.2, 0.08, 0.1).scale.set(1.35, 0.6, 1);
    cyl(spin, 0.02, 0.02, 0.24, 0x3a6a1a, s * 0.13 - 0.06, 0.94, 0).rotation.z = -s * 0.35;
    ball(spin, 0.065, s > 0 ? 0xff6a9a : 0xffd23a, s * 0.19 - 0.06, 1.07, 0);
    ball(spin, 0.06, 0xf08a80, 0.24 + s * 0.14, 0.5, 0.34);
  }
  cyl(spin, 0.11, 0.15, 0.32, 0x7ac82a, 0.43, 0.5, 0.06, 12).rotation.z = -Math.PI / 2;
  ball(spin, 0.11, 0x6ab82a, 0.59, 0.5, 0.06);
  g.userData = { spin };
  return g;
}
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
function item(kind) {
  const g = new THREE.Group();
  if (kind === 'jetpack') {
    for (const s of [-1, 1]) {
      cyl(g, 0.16, 0.16, 0.62, 0xc8d4e4, s * 0.19, 0, 0, 14); ball(g, 0.16, 0xe8564a, s * 0.19, 0.31, 0);
      const f = cone(g, 0.12, 0.34, 0xff9a2a, s * 0.19, -0.5, 0, 10); f.rotation.x = Math.PI; f.name = 'flame'; f.castShadow = false;
    }
    box(g, 0.66, 0.12, 0.2, 0x5a6a86, 0, -0.02, 0.1);
  } else if (kind === 'bubble') {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), new THREE.MeshStandardMaterial({ color: 0x9adcff, roughness: 0.05, transparent: true, opacity: 0.55 })); g.add(m);
    ball(g, 0.07, 0xffffff, -0.16, 0.16, 0.36);
  } else {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 8, 0, TAU, 0, Math.PI / 2), mat(0x2ab8a8)); g.add(d);
    cyl(g, 0.38, 0.38, 0.06, 0x1f8a7c, 0, 0, 0, 18); cyl(g, 0.025, 0.025, 0.24, 0x2a2a3a, 0, 0.36, 0);
    const blade = group(g, 0, 0.5, 0); box(blade, 0.9, 0.035, 0.12, 0xe8564a, 0, 0, 0); ball(blade, 0.07, 0xffb03a, 0, 0, 0); blade.name = 'blade';
  }
  return g;
}

// the neighbourhood under the climb: the Nile, palms and domed houses, in screen pixels (bottom of the screen at 0)
function town(Wd, R) {
  const g = new THREE.Group();
  const river = box(g, Wd * 1.3, R * 0.1, R * 0.06, 0x3a9ad0, Wd / 2, R * 0.15, -R * 0.7);
  river.castShadow = false;
  for (let i = 0; i < 26; i++) { const w = box(g, R * 0.05, R * 0.006, R * 0.01, 0xd8f4ff, hash(i) * Wd, R * (0.12 + hash(i + 9) * 0.07), -R * 0.66); w.castShadow = false; }
  for (let i = 0; i < 9; i++) { const p = palm(g, 0, 0, R * (0.022 + hash(i + 4) * 0.012), i); p.position.set((i + hash(i)) * Wd / 8.5, R * 0.18, -R * 0.55); }
  const walls = [0xffd9a0, 0xffc0a8, 0xbfe0c8, 0xf6e3b4, 0xc9d4f4];
  let x = -R * 0.04; let i = 0;
  while (x < Wd) {
    const w = R * (0.13 + ((i * 7) % 5) * 0.02); const h = R * (0.1 + ((i * 11) % 4) * 0.034);
    const house = group(g, x + w / 2, 0, -R * 0.25 - (i % 2) * R * 0.05);
    box(house, w, h, w * 0.7, walls[i % 5], 0, h / 2, 0);
    box(house, w * 1.06, h * 0.07, w * 0.76, 0xfff4e0, 0, h, 0);
    for (let c = -1; c <= 1; c += 2) for (let r = 0; r < 2; r++) if (h * (0.66 - r * 0.38) > R * 0.02) box(house, w * 0.17, R * 0.028, R * 0.01, 0x5a94c8, c * w * 0.22, h * (0.68 - r * 0.38), w * 0.355);
    if (i % 3 === 0) { const d = new THREE.Mesh(new THREE.SphereGeometry(w * 0.3, 14, 8, 0, TAU, 0, Math.PI / 2), mat(i % 2 ? 0x3a9ad8 : 0xe8a860)); d.position.y = h; house.add(d); }
    else if (i % 3 === 1) { cyl(house, w * 0.16, w * 0.14, h * 0.24, 0xb86a3a, w * 0.22, h * 1.14, 0, 10); cyl(house, w * 0.18, w * 0.18, h * 0.04, 0x8a4a2a, w * 0.22, h * 1.27, 0, 10); }
    else for (let k = 0; k < 6; k++) box(house, w * 0.13, h * 0.16, R * 0.008, [0xe8564a, 0xffd23a, 0x3a8ae8][k % 3], -w * 0.38 + k * w * 0.15, h * 1.13, 0).rotation.z = 0.1;
    x += w + R * 0.012; i++;
  }
  return g;
}

function cloud() {
  const g = new THREE.Group();
  for (const [x, y, r] of [[0, 0, 0.5], [0.45, -0.08, 0.36], [-0.45, -0.1, 0.34], [0.14, 0.22, 0.34]]) { const b = ball(g, r, 0xffffff, x, y, 0); b.scale.z = 0.6; b.castShadow = false; }
  return g;
}

export function makeSkyView(host, after) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  host.insertBefore(canvas, after.nextSibling);
  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xdcefff, 0x8a6a4a, 1.5); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.0); sun.position.set(-0.6, 0.9, 0.8); scene.add(sun);
  const cam = new THREE.OrthographicCamera(0, 1, 1, 0, -4000, 4000);

  const things = new Map(); let size = ''; let base = null; let town3 = null; const clouds = []; const me = hero(); scene.add(me); let climb = null;
  const get = (key, make) => { let m = things.get(key); if (!m) { m = make(); things.set(key, m); scene.add(m); } m.userData.live = true; return m; };
  const drop = (m) => { scene.remove(m); m.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); };

  return {
    canvas,
    /** S: {w,h,dpr,cam,t,night,c} — c is the Climb (or null on the menu). */
    draw(S) {
      const { w: Wd, h: H, c } = S; const R = Math.min(Wd, H);
      const sz = `${Wd}x${H}x${S.dpr}`;
      if (sz !== size) {
        size = sz; renderer.setPixelRatio(S.dpr); renderer.setSize(Wd, H, false);
        cam.left = 0; cam.right = Wd; cam.top = H; cam.bottom = 0; cam.updateProjectionMatrix();
        if (town3) drop(town3);
        base = town(Wd, R); town3 = new THREE.Group(); town3.add(base); town3.rotation.x = 0.16; scene.add(town3);
        for (const k of clouds) drop(k);
        clouds.length = 0;
        for (let i = 0; i < 5; i++) { const k = cloud(); k.scale.setScalar(R * 0.085 * (1 + (i % 3) * 0.4)); scene.add(k); clouds.push(k); }
      }
      if (c !== climb) { climb = c; for (const m of things.values()) drop(m); things.clear(); }
      const sx = Wd / 10; const sy = H / 16;
      const Y = (y) => (y - S.cam) * sy + H * 0.1;                 // height above the bottom of the screen
      town3.position.set(0, -S.cam * sy * 0.14, -800);
      town3.visible = S.cam * sy * 0.14 < R * 0.5;
      hemi.intensity = S.night ? 0.75 : 1.5; sun.intensity = S.night ? 0.9 : 2.0;
      clouds.forEach((k, i) => {
        const cx = ((i * 211 + 60) % 1000) / 1000 * Wd + Math.sin(S.t * 0.2 + i) * R * 0.03; const cy = (((i * 137) % 600 + S.cam * sy * 0.25) % (H + 160)) - 80;
        k.position.set(cx, H - cy, -1500); k.visible = !S.night;
      });
      for (const m of things.values()) m.userData.live = false;
      me.visible = !!c;
      if (c) {
        for (const pl of c.plats) {
          if (pl.dead) continue;
          const y = Y(pl.y); if (y < -80 || y > H + 80) continue;
          const m = get(`p${pl.id}`, () => island(pl.kind, pl.id));
          const pw = pl.w * sx; const k = Math.min(pw, sy * 3.2);    // height and depth stay sensible on a wide screen
          m.position.set(pl.x * sx, y, 0); m.scale.set(pw, k, k); m.rotation.x = 0.22;
        }
        for (const it of c.items) {
          if (it.taken) continue;
          const m = get(it, () => item(it.kind)); const k = Math.min(sx, sy * 1.4) * 0.95;
          m.position.set(it.x * sx, Y(it.y) + Math.sin(S.t * 3 + it.x) * k * 0.08, 60); m.scale.setScalar(k); m.rotation.y = Math.sin(S.t * 2) * 0.5;
          const blade = m.getObjectByName('blade'); if (blade) blade.rotation.y = S.t * 14;
        }
        for (const mo of c.mons) {
          if (mo.dead) continue;
          const m = get(mo, monster); const k = Math.min(sx, sy * 1.5) * 1.05;
          m.position.set(mo.x * sx, Y(mo.y) - k * 0.5 + Math.sin(S.t * 4 + mo.x) * k * 0.05, 80); m.scale.setScalar(k); m.rotation.y = mo.dx * 0.4;
        }
        for (const s of c.shots) { const m = get(s, () => { const g = new THREE.Group(); ball(g, 1, 0xff9a2a, 0, 0, 0); return g; }); m.position.set(s.x * sx, Y(s.y), 90); m.scale.setScalar(Math.max(6, sx * 0.12)); }
        const p = c.p; const k = Math.min(sx, sy * 1.4) * 1.1; const squash = p.vy > 6 ? 1.1 : p.vy < -6 ? 0.93 : 1;
        const wrap = ((p.x % 10) + 10) % 10;
        me.position.set(wrap * sx, Y(p.y), 140); me.scale.set((p.face >= 0 ? 1 : -1) * k / Math.sqrt(squash), k * squash, k);
        me.userData.spin.rotation.y = -0.5;
        if (p.fly > 0) {
          const f = get(`fly${p.flyKind}`, () => item(p.flyKind === 'jetpack' ? 'jetpack' : 'propeller'));
          const jet = p.flyKind === 'jetpack';
          f.position.set(wrap * sx - (jet ? (p.face >= 0 ? 1 : -1) * k * 0.45 : 0), Y(p.y) + k * (jet ? 0.5 : 1.05), jet ? 60 : 170); f.scale.setScalar(k * (jet ? 0.8 : 0.75));
          const blade = f.getObjectByName('blade'); if (blade) blade.rotation.y = S.t * 30;
          f.traverse((o) => { if (o.name === 'flame') o.scale.y = 0.75 + 0.35 * Math.abs(Math.sin(S.t * 17)); });
        }
        if (p.shield > 0 && (p.shield > 1.5 || Math.floor(S.t * 10) % 2)) { const b = get('shield', () => item('bubble')); b.position.set(wrap * sx, Y(p.y) + k * 0.5, 150); b.scale.setScalar(k * 1.7); }
      }
      for (const [key, m] of things) if (!m.userData.live) { drop(m); things.delete(key); }
      renderer.render(scene, cam);
    },
    dispose() { renderer.dispose(); canvas.remove(); },
  };
}
