// Planes, saucers, floating islands and clouds in 3D, between the painted land (under) and the shots and
// effects (over). The camera looks straight down in the game's own world units, so hits stay where they look.
import { polish } from '../../cozy_kit/polish.js';
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;
const col = (c) => new THREE.Color(c).getHex();
const flatOff = (m) => { m.castShadow = false; m.receiveShadow = false; return m; };

/** A rounded propeller plane, nose toward +y, about 18 units long. */
function plane(o) {
  const g = new THREE.Group();
  const roll = group(g);
  const body = col(o.body[0]); const dark = col(o.body[1]); const wing = col(o.wing[0]); const acc = col(o.acc);
  ball(roll, 1, body, 0, 0.6, 0).scale.set(3.3, 8.2, 3.2);
  ball(roll, 1, dark, 0, 0.4, -0.5).scale.set(3.55, 7.2, 2.9);
  const span = o.bigWing ? 28 : 24;
  cyl(roll, 2.7, 2.7, span - 4, wing, 0, 1.2, -0.2, 16).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) {
    ball(roll, 2.7, col(o.wing[1]), s * (span / 2 - 2), 1.2, -0.2).scale.set(0.8, 1, 0.55);
    ball(roll, 1.5, acc, s * (span / 2 - 4), 1.2, 1.7).scale.z = 0.35;
    ball(roll, 1.0, 0xffffff, s * (span / 2 - 4), 1.2, 2.1).scale.z = 0.3;
  }
  for (const c of roll.children) if (c.geometry && c.geometry.type === 'CylinderGeometry') c.scale.set(1, 1, 0.42);
  cyl(roll, 1.5, 1.5, 10, wing, 0, -6, 0, 12).rotation.z = Math.PI / 2;
  const fin = box(roll, 0.7, 3.4, 3.6, acc, 0, -6.4, 2.2); fin.rotation.x = 0.35;
  ball(roll, 1.9, 0x3a2a4a, 0, 0.6, 2.4).scale.set(1.15, 1.4, 0.75);
  ball(roll, 1.55, o.enemy ? 0xc8d0d8 : 0xffd2a8, 0, 0.5, 3.6);
  const cap = ball(roll, 1.6, o.enemy ? 0x2a2a34 : 0x6a3a1a, 0, 0.1, 4.0); cap.scale.set(1, 0.85, 0.75);
  for (const s of [-1, 1]) ball(roll, 0.55, o.enemy ? 0xffcf3a : 0xaee8ff, s * 0.7, 1.55, 4.2);
  if (o.girl && !o.enemy) { ball(roll, 0.7, 0xff6aa8, 1.6, -0.6, 4.4); ball(roll, 0.55, 0xff6aa8, 2.4, -0.2, 4.1); }
  let scarf = null;
  if (!o.enemy) { scarf = box(roll, 1.0, 4.2, 0.3, 0xe8402a, 0.3, -2.6, 3.4); }
  if (o.stripe) for (const y of [-3.4, -5]) cyl(roll, 3.0 - (y < -4 ? 0.6 : 0.1), 3.0 - (y < -4 ? 0.6 : 0.1), 0.9, col(o.stripe), 0, y, 0, 18);
  const props = [];
  for (const px of o.twin ? [-6.5, 6.5] : [0]) {
    const y = o.twin ? 4.6 : 9.2;
    if (o.twin) cyl(roll, 1.5, 1.5, 4.4, dark, px, 2.6, 0.2, 12);
    ball(roll, 1.45, acc, px, y, 0);
    const p = group(roll, px, y + 0.7, 0);
    flatOff(box(p, 12, 0.5, 0.9, 0x3a2e40, 0, 0, 0));
    const blur = new THREE.Mesh(new THREE.CircleGeometry(6.2, 24), mat(0xffffff, { alpha: 0.22, side: true })); blur.rotation.x = Math.PI / 2; p.add(blur);
    props.push(p);
  }
  g.userData = { roll, props, scarf };
  return g;
}

function saucer() {
  const g = new THREE.Group();
  const roll = group(g);
  const disc = ball(roll, 1, 0xc8c8e0, 0, 0, 0); disc.scale.set(9, 7, 2.2); disc.material = mat(0xc8c8e0, { metal: 0.45, rough: 0.35 });
  ball(roll, 1, 0x7a7a9a, 0, 0, -1).scale.set(7, 5.4, 2);
  ball(roll, 4, 0x8ae8ff, 0, 0.4, 1.4).material = mat(0x8ae8ff, { alpha: 0.75, rough: 0.1 });
  ball(roll, 1.7, 0x7ad05a, 0, 0.4, 3.4);
  for (const s of [-1, 1]) ball(roll, 0.55, 0x141414, s * 0.65, 0, 4.9);
  const lamps = [];
  for (let i = 0; i < 8; i++) lamps.push(ball(roll, 0.75, 0xffd23a, Math.cos(i / 8 * TAU) * 7.4, Math.sin(i / 8 * TAU) * 5.6, 1.4));
  g.userData = { roll, lamps };
  return g;
}

function island(T, f, i) {
  const g = new THREE.Group();
  const rock = col(T.rock);
  const soil = cone(g, 13, 22, rock, 0, -11, -5, 9); soil.rotation.x = Math.PI; soil.scale.z = 0.45;
  cyl(g, 14, 13, 3, col(T.isle), 0, 0, 0, 24).scale.z = 0.4;
  for (let k = 0; k < 6; k++) ball(g, 1.6 + hash(i * 7 + k) * 1.4, k % 2 ? rock : 0xd8cbb0, -9 + k * 3.6, -3 - hash(i + k * 3) * 5, 2);
  for (let k = 0; k < 5; k++) ball(g, 1.6, 0x6fd04e, -10 + k * 5, 1.6, (k % 2) * 3 - 1).scale.y = 0.6;
  if (f.tree) { cyl(g, 0.8, 1, 6, 0x7a4a2a, 4, 4, 0); ball(g, 3.6, 0x3aa850, 4.4, 9, 0); ball(g, 2.6, 0x4ac060, 1.8, 7.6, 1.4); }
  else { box(g, 6, 4.4, 4, 0xf6e3b4, -3, 3.6, 0); cone(g, 4.6, 3.4, 0xd8603a, -3, 7.4, 0, 4).rotation.y = Math.PI / 4; box(g, 1.4, 2.4, 0.4, 0x6a4a2a, -3, 2.8, 2.1); }
  if (f.fall) flatOff(box(g, 2.6, 30, 1, 0xbfe8ff, -1, -16, 3.5));
  return g;
}

function puff(color, alpha) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: col(color), emissive: col(color), emissiveIntensity: 0.55, roughness: 1, transparent: true, opacity: alpha, depthWrite: false });
  for (const [x, y, r] of [[0, 0, 1.25], [-1.15, 0.15, 0.85], [1.1, 0.1, 0.95], [0.4, 0.75, 0.9], [-0.45, 0.6, 0.75]]) { const b = flatOff(ball(g, r, col(color), x, y, 0)); b.material = m; b.scale.z = 0.5; }
  return g;
}

export function makeFlightView(host, before) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  polish(renderer, { exposure: 1.02, saturation: 1.18, glow: 0.26, shadows: false, env: 0.4 });
  host.insertBefore(canvas, before);
  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x9a7a5a, 1.5); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd29a, 2.7); sun.position.set(-1, 0.45, 0.7); scene.add(sun);
  const cam = new THREE.OrthographicCamera(0, 1, 0, -1, -500, 500);
  const things = new Map(); let size = ''; let themeKey = '';
  const get = (key, make) => { let m = things.get(key); if (!m) { m = make(); things.set(key, m); scene.add(m); } m.userData.live = true; return m; };
  const drop = (m) => { scene.remove(m); m.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); };

  return {
    canvas,
    /** S: {w,h,dpr,s,ox,t,theme,night,T,scroll,sc,W,H,planes:[{key,o,x,y,s,rot,tilt,alpha}],saucers:[{key,x,y,charge}]} */
    draw(S) {
      const sz = `${S.w}x${S.h}x${S.dpr}`;
      if (sz !== size) { size = sz; renderer.setPixelRatio(S.dpr); renderer.setSize(S.w, S.h, false); }
      cam.left = -S.ox / S.s; cam.right = S.W + S.ox / S.s; cam.top = 0; cam.bottom = -S.H; cam.updateProjectionMatrix();
      if (themeKey !== `${S.theme}`) { themeKey = `${S.theme}`; for (const m of things.values()) drop(m); things.clear(); hemi.intensity = S.night ? 0.9 : 1.5; sun.intensity = S.night ? 1.3 : 2.2; }
      for (const m of things.values()) m.userData.live = false;
      const span = S.H + 60;
      S.sc.isles.forEach((f, i) => {
        const y = ((f.y + S.scroll * 0.45) % (span + 40)) - 40;
        const m = get(`i${i}`, () => island(S.T, f, i));
        m.position.set(f.x, -y, -120); m.scale.setScalar(f.sc); m.rotation.y = Math.sin(S.t * 0.3 + i) * 0.25;
      });
      S.sc.clouds.forEach((c, i) => {
        const sp = [0.25, 0.7, 1.3][c.l]; const y = ((c.y + S.scroll * sp) % (span + 40)) - 40;
        const m = get(`c${i}`, () => puff(S.T.cloud, [0.55, 0.72, 0.85][c.l]));
        m.position.set(c.x, -y, [-180, -90, -40][c.l]); m.scale.setScalar(c.sc * 3.4);
      });
      for (const p of S.planes) {
        const m = get(p.key, () => plane(p.o));
        m.position.set(p.x, -p.y, p.o.enemy ? 20 : 40); m.scale.setScalar(p.s);
        m.rotation.z = p.rot ? Math.PI : 0;
        m.userData.roll.rotation.set(-0.22, p.tilt * 2.2, -p.tilt * 0.35);
        m.userData.props.forEach((q, i) => { q.rotation.y = S.t * 30 + i; });
        if (m.userData.scarf) m.userData.scarf.rotation.z = Math.sin(S.t * 9) * 0.25;
        m.visible = p.alpha > 0.5;
      }
      for (const u of S.saucers) {
        const m = get(u.key, saucer);
        m.position.set(u.x, -u.y, 20); m.userData.roll.rotation.set(-0.55, Math.sin(S.t * 2 + u.x) * 0.15, 0);
        m.userData.lamps.forEach((l, i) => { l.visible = Math.floor(S.t * (u.charge ? 14 : 4) + i) % 3 !== 0; });
      }
      for (const [key, m] of things) if (!m.userData.live) { drop(m); things.delete(key); }
      renderer.render(scene, cam);
    },
    dispose() { renderer.dispose(); canvas.remove(); },
  };
}
