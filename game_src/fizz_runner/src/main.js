// «فيزمان» — the runner. Entry: window.FizzRunner.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A 3D endless runner with our own original hero (no real brands).
// Run down 7 different streets: switch lanes, jump, slide, dodge cars and trucks, collect dates, grab magnets, shields and stars, do ramp
// stunts. Menu, level select with stars, high scores, missions and achievements, pause, sound switch, game over and restart.
// Keyboard (arrows/WASD/space) and touch (swipes). three.js, art and sound made in code. No network, no ads, no tracking.
import * as THREE from 'three';
import { Run, ENVS, LANES, MISSIONS, normalizeSave } from './sim.js';
import { makeRealCar } from '../../cozy_kit/real_car.js';
import { makeMarket, makeScooter, makeHelmet, makeMarketThing } from './market.js';
import { makeTemple, makeCart, makeTempleThing } from './temple.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { skinMerge, mergeRigid, bakeStatic } from '../../cozy_kit/merge_static.js';
import { calmShake } from '../../cozy_kit/motion.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { buildStreet } from './street.js';

const S = {
  title: ['فيزو الشاطر', 'Fizzo the Brave'], play: ['العب', 'PLAY'], levels: ['المراحل', 'LEVELS'], high: ['أعلى النقاط', 'HIGH SCORE'], settings: ['الإعدادات', 'SETTINGS'], quit: ['خروج', 'QUIT'], missions: ['المهمات', 'MISSIONS'],
  score: ['النقاط', 'SCORE'], best: ['الأفضل', 'BEST'], restart: ['إعادة', 'RESTART'], home: ['الرئيسية', 'HOME'], paused: ['استراحة', 'PAUSED'], resume: ['كمّل', 'RESUME'], sound: ['الصوت', 'Sound'],
  over: ['انتهت اللعبة', 'GAME OVER'], won: ['وصلت للنهاية! 🏆', 'LEVEL COMPLETE! 🏆'], select: ['اختار المرحلة', 'SELECT LEVEL'], locked: ['خلّص المرحلة اللي قبلها', 'Finish the level before'],
  how: ['اسحب يمين/شمال لتغيير الحارة، فوق للقفز، تحت للانزلاق', 'Swipe left/right to change lane, up to jump, down to slide'], m: ['م', 'm'], tapSound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  done: ['تمت', 'Done'], total: ['التمر كله', 'Total dates'], dist: ['المسافة الكلية', 'Total distance'], back: ['رجوع', 'Back'],
  win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'],
};
const I = makeI18n(S);
const LOOKS = {
  city: { sky: 0x8ad0ff, fog: 0xcdeaff, ground: 0x4a4e58, side: [0xc8d8e8, 0xe8c8a8, 0xa8c0d8], accent: 0x3a8ae8 },
  downtown: { sky: 0x7ac0f0, fog: 0xbfe0f8, ground: 0x3e424c, side: [0x8a98b0, 0xb8a8a0, 0x90a8c0], accent: 0xe8a82a },
  shops: { sky: 0xffd0a0, fog: 0xffe4c8, ground: 0x4a4650, side: [0xff9ab8, 0xffd23a, 0x8ae8c8], accent: 0xff4a8a },
  industry: { sky: 0xb8a898, fog: 0xc8b8a8, ground: 0x3a3a3e, side: [0x7a7a82, 0x9a6a4a, 0x6a7a8a], accent: 0xe86a2a },
  highway: { sky: 0xffa868, fog: 0xffc898, ground: 0x34363c, side: [0x7a8a6a, 0x9aa8b8, 0x8a7a6a], accent: 0xffd23a },
  seaside: { sky: 0x7ad8ff, fog: 0xd8f4ff, ground: 0x8a8478, side: [0xf4e4b8, 0x5ad0e8, 0xffb86a], accent: 0x1ab8d8 },
  market: { sky: 0x3a1a4a, fog: 0x7a3458, ground: 0x2a2036, side: [0x4a2a5a, 0x2a3a6a, 0x5a2a3a], accent: 0xff3a1a },
  temple: { sky: 0x2a4a44, fog: 0x35524a, ground: 0x102424, side: [0x5a6258, 0x4c544c, 0x666c5e], accent: 0xffa030 },
  oldtown: { sky: 0xf0b074, fog: 0xf0b888, ground: 0xc07840, side: [0xc47a48, 0xb0683c, 0xd49058], accent: 0xc8242c },
  bonus: { sky: 0x6a3ad8, fog: 0x9a6af0, ground: 0x2a6ae8, side: [0xff6aa8, 0x5ae8ff, 0xffe04a], accent: 0xffffff },
};

class Sound extends SynthBase {
  play(n) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (n) {
      case 'can': this.tone('square', hz(88), t, 0.05, 0.04); this.tone('square', hz(95), t + 0.05, 0.08, 0.04); break;
      case 'jump': this.slide('triangle', 250, 600, t, 0.18, 0.1); break;
      case 'slide': this.noise(t, 0.25, 0.08, 'bandpass', 900, 1, this.sfx, 400); break;
      case 'land': this.noise(t, 0.08, 0.08, 'lowpass', 400); break;
      case 'stunt': [0, 7, 12, 16].forEach((s, i) => this.tone('triangle', hz(79 + s), t + i * 0.05, 0.2, 0.12)); break;
      case 'power': [0, 4, 7, 12, 16].forEach((s, i) => this.tone('triangle', hz(76 + s), t + i * 0.05, 0.25, 0.12)); break;
      case 'crash': this.noise(t, 0.5, 0.2, 'lowpass', 700); this.slide('sawtooth', 300, 50, t, 0.5, 0.1); break;
      case 'shield': this.noise(t, 0.2, 0.1, 'bandpass', 1500, 2); this.tone('triangle', hz(70), t, 0.2, 0.1); break;
      case 'over': [0, -3, -7, -12].forEach((s, i) => this.tone('triangle', hz(64 + s), t + i * 0.2, 0.5, 0.12)); break;
      case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.1, 0.6, 0.14)); break;
      case 'tap': this.tone('sine', 700, t, 0.06, 0.08); break;
      case 'lane': this.noise(t, 0.06, 0.05, 'highpass', 1500); break;
      default: break;
    }
  }
  setMode(on) { if (!on) { this.setBed(null); this.setTune(null); return; } this.setBed('wind'); this.setTune({ tempo: 140, beats: 16, wave: 'square', vol: 0.045, notes: [[0, 64, 1], [1, 67, 1], [2, 71, 1], [3, 67, 1], [4, 62, 1], [5, 66, 1], [6, 69, 1], [7, 66, 1], [8, 60, 1], [9, 64, 1], [10, 67, 1], [11, 72, 1], [12, 71, 1], [13, 67, 1], [14, 64, 2], [0, 40, 2], [4, 38, 2], [8, 36, 2], [12, 43, 2]] }); }
}

const VERGE = 24; // metres after which the verge repeats
const geo = { sphere: new THREE.SphereGeometry(0.5, 14, 10), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 14), box: new THREE.BoxGeometry(1, 1, 1), cone: new THREE.ConeGeometry(0.5, 1, 10) };
const mats = new Map();
const M = (c, em = 0) => { const k = `${c}|${em}`; if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, emissive: em, roughness: 0.55, metalness: 0.15 })); return mats.get(k); };
function mesh(g, m, x, y, z, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; }

/** A rounded limb going down from its joint. */
function limb(r, len, mat, y = 0) { const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 10), mat); o.position.y = y - len / 2; return o; }

function scarfMesh() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#f4efe6'; g.fillRect(0, 0, 64, 128);
  g.fillStyle = '#c8202a';
  for (let y = 0; y < 128; y += 8) for (let x = (y / 8) % 2 ? 0 : 8; x < 64; x += 16) g.fillRect(x, y, 8, 8);
  g.fillRect(0, 112, 64, 6); g.fillRect(0, 122, 64, 3);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(0.42, 1.25, 4, 14);
  geo.translate(0, -0.625, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.9, emissive: 0x3a1410 }));
  m.userData.rest = Float32Array.from(geo.attributes.position.array);
  return m;
}

/** Streams the scarf out behind the runner and lets it flutter. */
function flutter(m, time, speed) {
  const p = m.geometry.attributes.position, rest = m.userData.rest;
  const out = Math.min(1.35, 0.55 + speed * 0.04);
  for (let i = 0; i < p.count; i++) {
    const d = -rest[i * 3 + 1], u = d / 1.25;
    const wave = Math.sin(time * 13 - d * 5) * 0.16 * u;
    p.setXYZ(i, rest[i * 3] * (1 + u * 0.25) + Math.sin(time * 9 - d * 3) * 0.12 * u, -Math.cos(out) * d + wave * 0.6, -Math.sin(out) * d + wave);
  }
  p.needsUpdate = true;
  m.geometry.computeVertexNormals();
}

/** One smooth arm or leg: a tapered tube with rounded ends, its skin shared between the two bones so the joint bends
 *  like cloth over an elbow or knee instead of two sticks meeting. `profile` is [distance down, radius]. */
function smoothLimb(x, top, upper, profile, mat) {
  const len = profile[profile.length - 1][0], rings = 30, seg = 16;
  const radius = (d) => { let i = 0; while (i < profile.length - 2 && d > profile[i + 1][0]) i++; const [d0, r0] = profile[i], [d1, r1] = profile[i + 1]; const t = Math.min(1, Math.max(0, (d - d0) / (d1 - d0))); return r0 + (r1 - r0) * t * t * (3 - 2 * t); };
  const rows = [];
  const cap = (d0, r, dir) => { const out = []; for (let k = 4; k >= 1; k--) { const q = (k / 4) * Math.PI / 2; out.push([d0 + dir * Math.sin(q) * r * 0.9, Math.max(0.002, Math.cos(q) * r)]); } return out; };
  rows.push(...cap(0, radius(0), -1));
  for (let i = 0; i <= rings; i++) { const d = (i / rings) * len; rows.push([d, radius(d)]); }
  rows.push(...cap(len, radius(len), 1).reverse());
  const pos = [], idx = [], si = [], sw = [];
  for (const [d, r] of rows) {
    const t = Math.min(1, Math.max(0, (d - upper + 0.13) / 0.26)), w = t * t * (3 - 2 * t);
    for (let k = 0; k < seg; k++) { const a = (k / seg) * Math.PI * 2; pos.push(x + Math.cos(a) * r, top - d, Math.sin(a) * r); si.push(0, 1, 0, 0); sw.push(1 - w, w, 0, 0); }
  }
  for (let j = 0; j < rows.length - 1; j++) for (let k = 0; k < seg; k++) { const a = j * seg + k, b = j * seg + ((k + 1) % seg), c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  g.setIndex(idx); g.computeVertexNormals();
  return new THREE.SkinnedMesh(g, mat);
}

/** A trainer: a rounded side shape for the upper, a sole that turns up at the toe, a heel tab and laces. */
function sneaker(upperMat, soleMat, trim) {
  const g = new THREE.Group();
  const side = (points, width, bevel, mat) => {
    const sh = new THREE.Shape(); sh.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) sh.quadraticCurveTo(points[i][2], points[i][3], points[i][0], points[i][1]);
    const e = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: 10 });
    e.rotateY(-Math.PI / 2); e.translate(width / 2 - bevel, 0, 0);
    g.add(new THREE.Mesh(e, mat));
  };
  side([[-0.13, -0.07], [0.27, -0.07, 0.07, -0.08], [0.3, -0.01, 0.33, -0.06], [0.1, 0.05, 0.24, 0.05], [0.03, 0.12, 0.06, 0.07], [-0.1, 0.11, -0.04, 0.15], [-0.13, -0.07, -0.17, 0.03]], 0.19, 0.05, upperMat);
  side([[-0.15, -0.12], [0.26, -0.12, 0.05, -0.12], [0.32, -0.04, 0.33, -0.11], [0.25, -0.07, 0.29, -0.06], [-0.14, -0.06, 0.05, -0.07], [-0.15, -0.12, -0.17, -0.09]], 0.215, 0.035, soleMat);
  g.add(mesh(geo.box, trim, 0, 0.09, -0.125, 0.09, 0.09, 0.04));
  for (let i = 0; i < 3; i++) g.add(mesh(geo.box, trim, 0, 0.072 - i * 0.012, 0.06 + i * 0.055, 0.11, 0.018, 0.022));
  return g;
}

/** A hand in a loose fist, palm turned in. */
function hand(skin, x) {
  const g = new THREE.Group();
  g.add(mesh(geo.sphere, skin, 0, -0.055, 0.005, 0.085, 0.13, 0.11));
  for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.045, 3, 6), skin); f.position.set(-x * 0.012, -0.12, -0.035 + i * 0.026); f.rotation.z = x * 0.5; g.add(f); }
  const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.05, 3, 6), skin); t.position.set(-x * 0.035, -0.065, 0.055); t.rotation.x = -0.6; g.add(t);
  return g;
}

function makeHero() {
  const g = new THREE.Group();
  const body = new THREE.Bone(); // joints are Bones so the hero merges into a few SkinnedMeshes (draw-call saver)
  const soft = (c, em = 0, rough = 0.78) => new THREE.MeshStandardMaterial({ color: c, emissive: em, roughness: rough, metalness: 0.04 });
  const blue = soft(0x2456c8, 0x06123a), dark = soft(0x14327c), jeans = soft(0x34506e, 0x060c16, 0.9), white = soft(0xf4f4f0, 0, 0.5), red = soft(0xc8202a, 0x2a0606), skin = soft(0xd99a6c, 0x2a1408, 0.6), hair = soft(0x2a1a10, 0, 0.85), black = soft(0x17181e, 0, 0.5);
  // the trunk: hips, waist, chest and shoulders in one turned shape, flattened front to back
  const lathe = (pts, mat) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 28), mat);
  const jacket = lathe([[0.001, 1.28], [0.235, 1.29], [0.245, 1.36], [0.225, 1.5], [0.26, 1.7], [0.31, 1.86], [0.33, 1.95], [0.27, 2.05], [0.12, 2.1], [0.001, 2.11]], blue);
  jacket.scale.z = 0.68; body.add(jacket);
  const hips = lathe([[0.001, 1.06], [0.15, 1.08], [0.235, 1.16], [0.24, 1.26], [0.22, 1.33], [0.001, 1.33]], jeans);
  hips.scale.z = 0.72; body.add(hips);
  const band = (r, y, h, mat) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), mat); o.position.y = y; o.scale.z = 0.7; return o; };
  body.add(band(0.252, 1.32, 0.075, dark)); // the ribbed hem of the hoodie
  const hood = mesh(geo.sphere, dark, 0, 1.9, -0.19, 0.42, 0.34, 0.2); hood.rotation.x = 0.25; body.add(hood);
  body.add(mesh(geo.box, white, 0, 1.68, 0.21, 0.016, 0.62, 0.02), mesh(geo.box, dark, 0, 1.55, 0.163, 0.25, 0.012, 0.012), mesh(geo.box, dark, -0.14, 1.48, 0.157, 0.012, 0.13, 0.012), mesh(geo.box, dark, 0.14, 1.48, 0.157, 0.012, 0.13, 0.012)); // zip and pocket stitching
  // neck and head, with a face for the times the camera comes round
  body.add(mesh(geo.cyl, skin, 0, 2.13, 0.01, 0.13, 0.14, 0.13));
  body.add(mesh(geo.sphere, skin, 0, 2.37, 0.02, 0.4, 0.46, 0.41), mesh(geo.sphere, skin, 0, 2.27, 0.07, 0.28, 0.22, 0.28));
  for (const x of [-1, 1]) {
    body.add(mesh(geo.sphere, skin, x * 0.2, 2.35, 0.0, 0.07, 0.11, 0.07));
    body.add(mesh(geo.sphere, white, x * 0.072, 2.38, 0.205, 0.075, 0.06, 0.035), mesh(geo.sphere, black, x * 0.07, 2.378, 0.222, 0.038, 0.042, 0.022));
    const brow = mesh(geo.box, hair, x * 0.078, 2.438, 0.208, 0.085, 0.02, 0.025); brow.rotation.z = x * -0.12; body.add(brow);
  }
  body.add(mesh(geo.sphere, skin, 0, 2.32, 0.235, 0.06, 0.08, 0.07));
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.011, 6, 14, Math.PI), soft(0x8a2a22)); smile.position.set(0, 2.265, 0.205); smile.rotation.z = Math.PI; body.add(smile);
  body.add(mesh(geo.sphere, hair, 0, 2.45, -0.035, 0.45, 0.36, 0.46), mesh(geo.sphere, hair, 0, 2.35, -0.09, 0.4, 0.34, 0.3));
  for (let i = 0; i < 26; i++) { // short curls
    const a = i * 2.4, up = 0.25 + (i % 6) * 0.13;
    body.add(mesh(geo.sphere, hair, Math.cos(a) * 0.19 * Math.cos(up), 2.45 + Math.sin(up) * 0.17, -0.04 + Math.sin(a) * 0.19 * Math.cos(up) * (Math.sin(a) > 0 ? 0.6 : 1), 0.11, 0.1, 0.11));
  }
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.022, 8, 28), black); strap.position.set(0, 2.48, -0.01); strap.rotation.x = Math.PI / 2 - 0.12; body.add(strap);
  for (const x of [-0.075, 0.075]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.018, 8, 18), soft(0xf0b020, 0x3a2400, 0.35)); rim.position.set(x, 2.49, 0.205); body.add(rim, mesh(geo.sphere, soft(0x8adcff, 0x1a4a60, 0.15), x, 2.49, 0.202, 0.09, 0.09, 0.03)); }
  const u = g.userData;
  u.armL = new THREE.Bone(); u.armR = new THREE.Bone(); u.legL = new THREE.Bone(); u.legR = new THREE.Bone();
  u.elbows = []; u.knees = [];
  const limbs = [];
  for (const [grp, x] of [[u.armL, -1], [u.armR, 1]]) {
    grp.position.set(x * 0.36, 1.94, 0);
    grp.rotation.z = x * 0.17;
    const elbow = new THREE.Bone(); elbow.position.y = -0.4;
    const wrist = hand(skin, x); wrist.position.y = -0.4;
    elbow.add(wrist);
    const cuff = band(0.068, -0.37, 0.07, dark); cuff.scale.z = 1; elbow.add(cuff);
    grp.add(elbow);
    u.elbows.push(elbow);
    body.add(grp);
    limbs.push([x * 0.36, 1.94, 0.4, [[0, 0.115], [0.18, 0.093], [0.4, 0.076], [0.52, 0.083], [0.76, 0.058]], blue, grp, elbow]);
  }
  for (const [grp, x] of [[u.legL, -1], [u.legR, 1]]) {
    grp.position.set(x * 0.125, 1.22, 0);
    const knee = new THREE.Bone(); knee.position.y = -0.55;
    const shoe = sneaker(white, red, red); shoe.position.set(0, -0.55, 0);
    knee.add(shoe);
    const turnUp = band(0.082, -0.47, 0.06, jeans); turnUp.scale.z = 1; knee.add(turnUp);
    grp.add(knee);
    u.knees.push(knee);
    body.add(grp);
    limbs.push([x * 0.125, 1.22, 0.55, [[0, 0.145], [0.24, 0.128], [0.55, 0.098], [0.7, 0.11], [1.05, 0.072]], jeans, grp, knee]);
  }
  g.add(body); u.body = body;
  u.shadow = mesh(new THREE.CircleGeometry(0.62, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.28 }), 0, 0.03, 0); u.shadow.rotation.x = -Math.PI / 2; g.add(u.shadow);
  u.shield = mesh(geo.sphere, new THREE.MeshBasicMaterial({ color: 0x6ad8ff, transparent: true, opacity: 0.07, depthWrite: false }), 0, 1.45, 0, 3, 3, 3); u.shield.visible = false; g.add(u.shield);
  u.scarf = scarfMesh(); u.scarf.position.set(0, 2.05, -0.23); u.scarf.scale.set(0.85, 0.85, 1); body.add(u.scarf);
  const knot = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.055, 10, 24), red); knot.position.set(0, 2.1, 0.01); knot.rotation.x = Math.PI / 2; knot.scale.set(1.1, 1, 1); body.add(knot);
  skinMerge(g, [body, u.armL, u.armR, u.legL, u.legR, ...u.elbows, ...u.knees], [u.shadow, u.shield, u.scarf]);
  g.updateMatrixWorld(true);
  for (const [x, top, upper, profile, mat, a, b] of limbs) {
    const m = smoothLimb(x, top, upper, profile, mat);
    body.add(m); m.updateMatrixWorld(true);
    m.bind(new THREE.Skeleton([a, b]));
  }
  g.traverse((o) => { if (o.isMesh && o !== u.shield && o !== u.shadow) { o.castShadow = true; o.frustumCulled = false; } });
  return g;
}

function makeCan() { const g = new THREE.Group(); const brown = M(0x8a4a1a, 0x2a1204); for (const [x, y, z] of [[-0.2, -0.18, 0], [0.2, -0.18, 0], [0, -0.3, 0.14], [0, 0.04, 0.05]]) g.add(mesh(geo.sph || (geo.sph = new THREE.SphereGeometry(0.5, 14, 10)), brown, x, y, z, 0.32, 0.5, 0.32)); g.add(mesh(geo.cyl, M(0x3a9a3a), 0, 0.34, 0, 0.07, 0.34, 0.07)); mergeRigid(g); return g; }
const COLORS = [0xe8d83a, 0xe8452a, 0xf4f4f4, 0x3ae8a8, 0x8a5ae8, 0x3a8ae8];
// Traffic uses the kit's true-to-life cars (arches, glass, mirrors, spoked wheels). One of each kind and colour is built,
// the rest are copies that share its shapes.
const fleet = new Map();
function traffic(kind, id) {
  const truck = kind === 'truck';
  const type = truck ? 'truck' : ['sedan', 'hatch', 'suv', 'sedan', 'van', 'sports'][id % 6];
  const color = truck ? [0x2a6ac8, 0xd8702a, 0x2a9a6a][id % 3] : COLORS[id % COLORS.length];
  const taxi = !truck && type === 'sedan' && id % 4 === 0;
  const key = `${type}|${taxi ? 'taxi' : color}`;
  if (!fleet.has(key)) {
    const car = makeRealCar(THREE, { kind: type, color: taxi ? 0xf4c020 : color, taxi, simple: true });
    if (truck) { // ribs, doors and reflectors on the back of the box
      const trim = M(0x2a2e36), bright = M(0xd8dce4);
      for (const x of [-0.72, 0, 0.72]) car.lean.add(mesh(geo.box, trim, x, 1.62, -3.42, 0.04, 2.3, 0.04));
      for (const x of [-0.12, 0.12]) car.lean.add(mesh(geo.box, bright, x, 1.5, -3.45, 0.05, 0.3, 0.05));
      for (const x of [-0.8, 0.8]) car.lean.add(mesh(geo.box, M(0xff2a2a, 0xaa0000), x, 0.5, -3.44, 0.36, 0.16, 0.05), mesh(geo.box, M(0x15161a), x, 0.3, -3.3, 0.5, 0.6, 0.06));
    }
    car.lean.add(mesh(geo.box, M(0xf4f4f0), 0, truck ? 0.72 : 0.5, truck ? -3.46 : -2.34, 0.52, 0.14, 0.03)); // the number plate
    fleet.set(key, car.root);
  }
  return fleet.get(key).clone(true);
}

function makeObstacle(kind, id, env) {
  if (env === 'temple' && (kind === 'rock' || kind === 'hole' || kind === 'crates')) return makeTempleThing(kind, id);
  if (kind === 'hole' || kind === 'cat' || kind === 'crates') return makeMarketThing(kind, id);
  if (kind === 'car' || kind === 'movecar' || kind === 'truck') { const c = traffic(kind, id); c.traverse((o) => { if (o.isMesh && !o.material.transparent) o.castShadow = true; }); return c; }
  const g = new THREE.Group();
  if (kind === 'barrier') { g.add(mesh(geo.box, M(0xf4f4f4), 0, 0.7, 0, 2.2, 0.6, 0.3)); for (let i = 0; i < 4; i++) g.add(mesh(geo.box, M(0xe8242a), -0.8 + i * 0.55, 0.7, 0.16, 0.28, 0.62, 0.05)); g.add(mesh(geo.box, M(0x555a66), -1, 0.35, 0, 0.14, 0.7, 0.14), mesh(geo.box, M(0x555a66), 1, 0.35, 0, 0.14, 0.7, 0.14)); }
  else if (kind === 'cone') { g.add(mesh(geo.cone, M(0xff7a1a), 0, 0.55, 0, 0.8, 1.1, 0.8), mesh(geo.box, M(0x3a3a3e), 0, 0.05, 0, 1, 0.1, 1), mesh(geo.cyl, M(0xffffff), 0, 0.55, 0, 0.5, 0.18, 0.5)); }
  else if (kind === 'overhead') { g.add(mesh(geo.box, M(0x555a66), -4.2, 2, 0, 0.3, 4, 0.3), mesh(geo.box, M(0x555a66), 4.2, 2, 0, 0.3, 4, 0.3), mesh(geo.box, M(0xffd23a), 0, 2.3, 0, 8.6, 0.9, 0.4)); for (let i = 0; i < 8; i++) g.add(mesh(geo.box, M(0x222222), -3.6 + i, 2.3, 0.22, 0.45, 0.9, 0.05)); }
  else if (kind === 'ramp') { const r = mesh(geo.box, M(0xffb82a), 0, 0.35, 0, 2.2, 0.15, 3.2); r.rotation.x = -0.28; g.add(r, mesh(geo.box, M(0x555a66), 0, 0.15, -1.2, 2.2, 0.3, 0.2)); }
  else if (kind === 'magnet') { const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.18, 8, 16, Math.PI), M(0xe8242a, 0x601010)); m.rotation.z = Math.PI; m.position.y = 0.6; g.add(m, mesh(geo.box, M(0xd8dce8), -0.5, 0.2, 0, 0.36, 0.3, 0.36), mesh(geo.box, M(0xd8dce8), 0.5, 0.2, 0, 0.36, 0.3, 0.36)); }
  else if (kind === 'shield') { g.add(mesh(geo.sphere, new THREE.MeshBasicMaterial({ color: 0x6ad8ff, transparent: true, opacity: 0.7 }), 0, 0.7, 0, 1.2, 1.4, 0.5), mesh(geo.sphere, M(0xffffff, 0x888888), 0, 0.7, 0, 0.5, 0.5, 0.5)); }
  else if (kind === 'star') { const s = mesh(geo.cone, M(0xffd23a, 0xaa8800), 0, 0.7, 0, 1, 1, 0.3); g.add(s, mesh(geo.sphere, M(0xffe86a, 0xaa8800), 0, 0.7, 0, 0.9, 0.9, 0.5)); }
  mergeRigid(g); // one draw call per material instead of one per part
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

class Game {
  constructor(el, config, post) {
    calmShake(this);
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound(); this.sound.muted = !!this.save.muted;
    if (!document.getElementById('fz-style')) document.head.append(h('style', { id: 'fz-style' }, css('fz', '#2a6ae8', '#0a2a98', '#ffe04a') + '.fz-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*1.6);width:100%}.fz-env{border:calc(var(--u)*.5) solid #fff;border-radius:calc(var(--u)*3);font-family:inherit;color:#fff;font-weight:900;padding:calc(var(--u)*1.2);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);font-size:calc(var(--u)*2.6);min-height:calc(var(--u)*22);cursor:pointer;justify-content:flex-end}.fz-env.lock{filter:grayscale(1) brightness(.6)}.fz-menu{display:flex;flex-direction:column;gap:calc(var(--u)*1.6);width:100%}@media (orientation:landscape){.fz-menu{display:grid;grid-template-columns:1fr 1fr}.fz-menu>:first-child{grid-column:1/-1}.fz-menu .fz-btn{min-width:0;padding-left:calc(var(--u)*1.5);padding-right:calc(var(--u)*1.5)}}.fz-row{display:flex;justify-content:space-between;width:100%;font-weight:900;font-size:calc(var(--u)*3.2)}'));
    this.root = h('div', { class: 'fz-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.layer = h('div', { class: 'fz-layer' });
    this.mode = 'menu'; this.clock = 0; this.fx = [];
    this._three();
    this.root.append(this.layer);
    this._resize();
    this.ro = new ResizeObserver(() => this._resize()); this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { this.showMenu(); this.renderer.setAnimationLoop(() => this._frame()); });
  }

  async _fonts() { try { const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }

  _three() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.root.prepend(this.renderer.domElement);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.3, 900);
    this.world = new THREE.Group(); this.scene.add(this.world);
    this.hero = makeHero(); this.scene.add(this.hero);
    // sand or water thrown up by the feet
    const pos = new Float32Array(90 * 3).fill(-99);
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xe8c49a, size: 0.14, transparent: true, opacity: 0.7, depthWrite: false }));
    this.dust.frustumCulled = false; this.dustLife = new Float32Array(90); this.dustI = 0; this.scene.add(this.dust);
  }

  /** Every level its own street (street.js), with its own hour and film look. */
  _look(envId) {
    if (this.streetId === envId) return;
    this.street?.dispose(); this.cine?.dispose();
    this.streetId = envId;
    this.market?.dispose(); this.market = null;
    this.street = buildStreet(this.renderer, this.scene, envId, { lite: this.lite });
    if (envId === 'market') this.market = makeMarket(this.scene);
    if (envId === 'temple') this.market = makeTemple(this.scene);
    this._ride(envId === 'market' ? 'scooter' : envId === 'temple' ? 'cart' : null);
    this.cine = makeCine(this.renderer, { lite: this.lite, ...this.street.look.grade });
    this.dust.material.color.set(this.street.look.road[0]);
  }

  /** On the ride levels the runner sits on the scooter (with a helmet) or stands in the mine cart. */
  _ride(kind) {
    const u = this.hero.userData, on = kind === 'scooter';
    if (kind === 'cart' && !u.cart) { u.cart = makeCart(); this.hero.add(u.cart); }
    if (u.cart) u.cart.visible = kind === 'cart';
    if (on && !u.scooter) {
      u.scooter = makeScooter(); this.hero.add(u.scooter);
      u.helmet = makeHelmet(); u.helmet.position.set(0, 2.44, 0); u.body.add(u.helmet);
    }
    if (u.scooter) { u.scooter.visible = on; u.helmet.visible = on; }
    u.scarf.visible = !on;
    u.riding = kind;
  }

  _resize() { const r = this.el.getBoundingClientRect(); this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight; this.u = Math.min(this.cw, this.ch) / 100; this.root.style.setProperty('--u', `${this.u}px`); this.renderer.setSize(this.cw, this.ch, false); this.camera.aspect = this.cw / this.ch; this.camera.fov = this.cw < this.ch ? 74 : 58; this.camera.updateProjectionMatrix(); }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this.root.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || this.mode !== 'play') return; this.sw = { x: e.clientX, y: e.clientY, done: false }; });
    this.root.addEventListener('pointermove', (e) => {
      if (!this.sw || this.sw.done || this.mode !== 'play' || this.paused) return;
      const dx = e.clientX - this.sw.x; const dy = e.clientY - this.sw.y; const T = this.u * 5;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < T) return;
      this.sw.done = true;
      if (Math.abs(dx) > Math.abs(dy)) { if (dx > 0) this._right(); else this._left(); } else if (dy < 0) this._jump(); else this._slide();
    });
    this.root.addEventListener('pointerup', (e) => { if (this.sw && !this.sw.done && this.mode === 'play' && !this.paused && Math.hypot(e.clientX - this.sw.x, e.clientY - this.sw.y) < this.u * 2) this._jump(); this.sw = null; });
    this._onKey = (e) => {
      if (this.mode !== 'play') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') this._left(); else if (k === 'arrowright' || k === 'd') this._right(); else if (k === 'arrowup' || k === 'w' || k === ' ') { e.preventDefault(); this._jump(); } else if (k === 'arrowdown' || k === 's') this._slide(); else if (k === 'p' || k === 'escape') this.togglePause();
    };
    window.addEventListener('keydown', this._onKey);
    this._onVis = () => { if (document.hidden) { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); } else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _left() { if (this.run && !this.paused) { const l = this.run.lane; this.run.left(); if (l !== this.run.lane) this.sound.play('lane'); } }
  _right() { if (this.run && !this.paused) { const l = this.run.lane; this.run.right(); if (l !== this.run.lane) this.sound.play('lane'); } }
  _jump() { if (this.run && !this.paused) this.run.jump(); }
  _slide() { if (this.run && !this.paused) this.run.doSlide(); }

  _clear() { this.layer.replaceChildren(); }
  _soundPill() { const pill = h('button', { class: 'fz-soundpill', onclick: () => this.sound.unlock() }, I.t('tapSound')); this.layer.append(pill); const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); }; tick(); }
  hint(text, ms = 2600) { if (!this.hintEl) return; this.hintEl.textContent = text; this.hintEl.classList.add('show'); clearTimeout(this._ht); this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms); }

  showMenu() {
    this.mode = 'menu'; this.run = null; this._clear(); this.sound.setMode(false);
    this._look('city'); this._clearThings(); this.demoZ = 0;
    this.layer.append(h('div', { class: 'fz-dim' }, h('div', { class: 'fz-card' }, h('div', { class: 'fz-logo' }, '🌴 ', I.t('title')),
      h('div', { class: 'fz-menu' },
        h('button', { class: 'fz-btn', onclick: () => { this.sound.play('tap'); this.start(Math.min(this.save.unlocked - 1, ENVS.length - 1)); } }, '▶ ', I.t('play')),
        h('button', { class: 'fz-btn dark', onclick: () => { this.sound.play('tap'); this.showLevels(); } }, '👑 ', I.t('levels')),
        h('button', { class: 'fz-btn dark', onclick: () => { this.sound.play('tap'); this.showScores(); } }, '🏆 ', I.t('high')),
        h('button', { class: 'fz-btn dark', onclick: () => { this.sound.play('tap'); this.showSettings(); } }, '⚙️ ', I.t('settings')),
        h('button', { class: 'fz-btn alt', onclick: () => this.post({ type: 'exit' }) }, I.t('quit'))))));
    this._soundPill();
  }

  showLevels() {
    this._clear(); const ar = I.getLang() !== 'en';
    const cards = ENVS.map((e, i) => { const lock = i + 1 > this.save.unlocked; const st = this.save.stars[i] || 0; const L = LOOKS[e.id]; return h('button', { class: `fz-env${lock ? ' lock' : ''}`, style: `background:linear-gradient(180deg,rgba(0,0,0,0) 20%,rgba(0,0,0,.85)),${e.id === 'seaside' ? '' : `url(${this.base}art/env_${e.id}.webp) center/cover,`}linear-gradient(180deg,#${L.sky.toString(16).padStart(6, '0')},#${L.side[0].toString(16).padStart(6, '0')});text-shadow:0 2px 4px #000a`, onclick: () => { if (lock) { this.hint(I.t('locked')); return; } this.sound.play('tap'); this.start(i); } }, h('span', {}, `${i + 1}`), h('span', {}, ar ? e.ar : e.en, h('small', { dir: 'ltr', style: 'display:block;font-size:94%;line-height:1.25;font-weight:900;letter-spacing:.01em;text-transform:none;font-style:normal;font-family:Tajawal,sans-serif' }, ar ? e.en : e.ar)), h('span', {}, lock ? '🔒' : '⭐'.repeat(st) || '☆')); });
    this.layer.append(h('div', { class: 'fz-dim' }, h('div', { class: 'fz-card fz-levels' }, h('div', { class: 'fz-title' }, I.t('select')), h('div', { class: 'fz-grid' }, cards), h('button', { class: 'fz-btn dark', onclick: () => this.showMenu() }, I.t('back')))));
    this.hintEl = h('div', { class: 'fz-hint' }); this.layer.append(this.hintEl); this._soundPill();
  }

  showScores() {
    this._clear(); const ar = I.getLang() !== 'en';
    const rows = ENVS.map((e, i) => h('div', { class: 'fz-row' }, h('span', {}, ar ? e.ar : e.en), h('span', {}, this.save.best[i] ? I.num(this.save.best[i]) : '—')));
    const ms = MISSIONS.map((m) => h('div', { class: 'fz-row' }, h('span', {}, ar ? m.ar : m.en), h('span', {}, this.save.done[m.id] ? '✅' : '▫️')));
    this.layer.append(h('div', { class: 'fz-dim' }, h('div', { class: 'fz-card' }, h('div', { class: 'fz-title' }, '🏆 ', I.t('high')), ...rows, h('div', { class: 'fz-title', style: 'font-size:calc(var(--u)*5)' }, I.t('missions')), ...ms, h('div', { class: 'fz-row' }, h('span', {}, I.t('total')), h('span', {}, I.num(this.save.totalCans))), h('div', { class: 'fz-row' }, h('span', {}, I.t('dist')), h('span', {}, `${I.num(this.save.totalDist)} ${I.t('m')}`)), h('button', { class: 'fz-btn dark', onclick: () => this.showMenu() }, I.t('back')))));
  }

  showSettings() {
    this._clear();
    const b = h('button', { class: 'fz-btn', onclick: () => { this.save.muted = !this.save.muted; this.sound.setMuted(this.save.muted); this.post({ type: 'save', save: this.save }); b.textContent = `${this.save.muted ? '🔇' : '🔊'} ${I.t('sound')}`; this.sound.play('tap'); } }, `${this.save.muted ? '🔇' : '🔊'} ${I.t('sound')}`);
    this.layer.append(h('div', { class: 'fz-dim' }, h('div', { class: 'fz-card' }, h('div', { class: 'fz-title' }, '⚙️ ', I.t('settings')), b, h('div', { class: 'fz-small' }, I.t('how')), h('button', { class: 'fz-btn dark', onclick: () => this.showMenu() }, I.t('back')))));
  }

  _clearThings() { for (const m of this.meshes ? this.meshes.values() : []) this.world.remove(m); this.meshes = new Map(); }

  start(i) {
    this.envIdx = i;
    this.run = new Run({ env: i, seed: (Date.now() & 0xffff) + 1, easy: this.age <= 4 });
    this._look(this.run.env.id); this._clearThings();
    this.mode = 'play'; this.paused = false; this.shake = 0; this.fx = [];
    this._clear(); this.sound.setMode(true);
    this.scoreEl = h('span', {}, ''); this.canEl = h('span', {}, ''); this.distEl = h('span', {}, ''); this.pwrEl = h('span', {}, '');
    const pause = h('button', { class: 'fz-round', 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.layer.append(h('div', { class: 'fz-top' }, pause, h('div', { class: 'fz-pill' }, this.scoreEl), h('div', { style: 'display:flex;flex-direction:column;gap:calc(var(--u)*.8);align-items:flex-end' }, h('div', { class: 'fz-pill' }, this.canEl), h('div', { class: 'fz-pill' }, this.distEl))), h('div', { class: 'fz-pill', style: 'position:absolute;left:50%;transform:translateX(-50%);top:calc(var(--u)*16)' }, this.pwrEl));
    this.hintEl = h('div', { class: 'fz-hint', style: 'top:calc(var(--u)*26);white-space:normal;text-align:center;width:max-content;max-width:90%;line-height:1.5' }); this.layer.append(this.hintEl); this._soundPill(); this.hint(I.t('how'), 3500);
  }

  togglePause() {
    if (this.mode !== 'play') return;
    this.paused = !this.paused;
    if (this.paused) { this.pauseEl = h('div', { class: 'fz-dim' }, h('div', { class: 'fz-card' }, h('div', { class: 'fz-title' }, I.t('paused')), h('button', { class: 'fz-btn', onclick: () => this.togglePause() }, '▶ ', I.t('resume')), h('button', { class: 'fz-btn dark', onclick: () => this.start(this.envIdx) }, '🔄 ', I.t('restart')), h('button', { class: 'fz-btn dark', onclick: () => this.showMenu() }, '🏠 ', I.t('home')))); this.layer.append(this.pauseEl); } else if (this.pauseEl) this.pauseEl.remove();
  }

  _finish(won) {
    const r = this.run; const sc = r.finalScore ?? Math.round(r.score);
    const best = this.save.best[this.envIdx] || 0; if (sc > best) this.save.best[this.envIdx] = sc;
    this.save.totalCans += r.cans; this.save.totalDist += Math.round(r.z);
    if (won) { this.save.stars[this.envIdx] = Math.max(this.save.stars[this.envIdx] || 0, r.cans > 80 ? 3 : r.cans > 40 ? 2 : 1); this.save.unlocked = Math.max(this.save.unlocked, Math.min(ENVS.length, this.envIdx + 2)); }
    const have = { cans: r.cans, dist: r.z, stunts: r.stuntsDone, dodged: r.dodged, magnets: r.magnets };
    for (const m of MISSIONS) if (!this.save.done[m.id] && have[m.kind] >= m.goal) this.save.done[m.id] = true;
    if (!this.save.done.cans50 && this.save.totalCans >= 50) this.save.done.cans50 = true;
    this.post({ type: 'save', save: this.save });
    this.sound.play(won ? 'win' : 'over');
    this.layer.append(h('div', { class: 'fz-dim' }, h('div', { class: 'fz-card' }, h('div', { class: 'fz-logo', style: 'color:#ff4a4a' }, won ? I.t('won') : I.t('over')), h('div', { class: 'fz-row' }, h('span', {}, I.t('score')), h('span', {}, I.num(sc))), h('div', { class: 'fz-row' }, h('span', {}, I.t('best')), h('span', {}, I.num(this.save.best[this.envIdx] || sc))), h('div', { class: 'fz-row' }, h('span', {}, '🌴'), h('span', {}, I.num(r.cans))),
      h('button', { class: 'fz-btn alt', onclick: () => this.start(this.envIdx) }, '🔄 ', I.t('restart')), won && this.envIdx < ENVS.length - 1 ? h('button', { class: 'fz-btn', onclick: () => this.start(this.envIdx + 1) }, '▶ ', I.t('play')) : null, h('button', { class: 'fz-btn dark', onclick: () => this.showMenu() }, '🏠 ', I.t('home')))));
  }

  _frame() { const now = performance.now(); const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt; if (this.mode === 'play' && !this.paused && this.run) this._update(dt); this._render(dt); }

  _update(dt) {
    const r = this.run;
    for (const e of r.step(dt)) {
      switch (e.type) {
        case 'can': this.sound.play('can'); if (this.market) this.fx.push({ t: 0, life: 0.7, text: `+${I.num(10)}` }); break; case 'jump': this.sound.play('jump'); break; case 'slide': this.sound.play('slide'); break; case 'land': this.sound.play('land'); break;
        case 'stunt': this.sound.play('stunt'); this.fx.push({ t: 0, life: 1.1, text: '⭐ STUNT +300' }); break; case 'ramp': this.sound.play('jump'); break;
        case 'power': this.sound.play('power'); this.fx.push({ t: 0, life: 1, text: { magnet: '🧲', shield: '🛡️', star: '⭐' }[e.kind] }); break;
        case 'shieldHit': this.sound.play('shield'); this.shake = 0.4; break; case 'stumble': this.sound.play('crash'); this.shake = 0.5; break; case 'smash': this.sound.play('crash'); break;
        case 'over': this.sound.play('crash'); this.shake = 0.8; this._finish(false); break; case 'won': this._finish(true); break;
        default: break;
      }
    }
    this.scoreEl.textContent = `${I.t('score')} ${I.num(Math.round(r.score))}`; this.canEl.textContent = `🌴 ${I.num(r.cans)}`; this.distEl.textContent = `🏃 ${I.num(Math.round(r.z))} / ${I.num(r.env.len)} ${I.t('m')}`;
    if (!r.easy) this.canEl.textContent += `  ${'❤️'.repeat(r.hearts)}${'🤍'.repeat(3 - r.hearts)}`;
    this.pwrEl.textContent = [r.magnet > 0 ? '🧲' : '', r.shield > 0 ? '🛡️' : '', r.starT > 0 ? '⭐' : ''].join(' ');
    this.pwrEl.parentElement.style.display = this.pwrEl.textContent.trim() ? 'flex' : 'none';
    for (const f of this.fx) f.t += dt; this.fx = this.fx.filter((f) => f.t < f.life);
  }

  _mesh(t) {
    let m = this.meshes.get(t.id);
    if (!m) { const env = this.streetId; m = t.kind === 'can' ? (env === 'market' ? makeMarketThing('bag', t.id) : env === 'temple' ? makeTempleThing('coin', t.id) : makeCan()) : makeObstacle(t.kind, t.id, env); this.world.add(m); this.meshes.set(t.id, m); }
    return m;
  }

  _render(dt) {
    const r = this.run; const play = !!r; const zr = play ? r.z : (this.demoZ += dt * 18);
    if (play) {
      const live = new Set();
      for (const t of r.things) {
        if (t.done && t.kind !== 'ramp') continue;
        if (t.z - zr > 140) continue;
        const m = this._mesh(t); live.add(t.id);
        const x = t.lane === -1 ? 0 : LANES[t.lane];
        m.position.set(-x, t.kind === 'can' ? t.y - 0.4 : t.kind === 'magnet' || t.kind === 'shield' || t.kind === 'star' ? 0.5 + Math.sin(this.clock * 3) * 0.2 : 0, t.z);
        if (t.kind === 'can' || t.kind === 'magnet' || t.kind === 'star') m.rotation.y = this.clock * 3;
        if (t.kind === 'movecar') m.rotation.y = 0;
        m.visible = true;
      }
      for (const [id, m] of this.meshes) if (!live.has(id)) { this.world.remove(m); m.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.meshes.delete(id); }
      // the hero
      const hr = this.hero; const k = this.clock * 14 * (r.speed / 18);
      hr.position.set(-r.x, r.y, zr);
      const b = hr.userData.body; const run = r.y < 0.05;
      hr.userData.legL.rotation.x = run ? Math.sin(k) * 0.85 - 0.12 : -0.9; hr.userData.legR.rotation.x = run ? -Math.sin(k) * 0.85 - 0.12 : 0.45;
      hr.userData.armL.rotation.x = run ? -Math.sin(k) * 0.9 : -2.6 + (r.stunt ? Math.sin(this.clock * 20) * 0.3 : 0); hr.userData.armR.rotation.x = run ? Math.sin(k) * 0.9 : -2.6;
      hr.userData.elbows[0].rotation.x = run ? -1.35 - Math.max(0, Math.sin(k)) * 0.35 : -0.45; hr.userData.elbows[1].rotation.x = run ? -1.35 - Math.max(0, -Math.sin(k)) * 0.35 : -0.45;
      hr.userData.knees[0].rotation.x = run ? Math.max(0, -Math.cos(k)) * 1.7 + 0.18 : 1.5; hr.userData.knees[1].rotation.x = run ? Math.max(0, Math.cos(k)) * 1.7 + 0.18 : 0.55;
      flutter(hr.userData.scarf, this.clock, r.speed);
      if (hr.userData.riding !== 'cart' && run && r.slide <= 0 && Math.random() < 0.8) this._dust(-r.x, zr - 0.3, 1); else if (r.slide > 0) this._dust(-r.x, zr, 3);
      b.rotation.x = r.slide > 0 ? -1.1 : 0.12; b.position.y = r.slide > 0 ? -0.5 : run ? Math.abs(Math.sin(k)) * 0.12 : 0;
      b.rotation.z = (LANES[r.lane] - r.x) * -0.06 * -1; b.rotation.y = r.stunt && !run ? this.clock * 14 : run && r.slide <= 0 ? Math.sin(k) * 0.13 : 0;
      if (hr.userData.riding === 'cart') { // standing in the cart, holding the rim, knees soft over the joints
        const u = hr.userData, lean = (LANES[r.lane] - r.x) * 0.06, duck = r.slide > 0;
        u.legL.rotation.x = u.legR.rotation.x = -0.25; u.knees[0].rotation.x = u.knees[1].rotation.x = 0.4;
        u.armL.rotation.x = u.armR.rotation.x = r.y > 0.05 ? -2.6 : -0.7; u.elbows[0].rotation.x = u.elbows[1].rotation.x = -0.6;
        b.position.set(0, (duck ? -0.55 : 0.12) + Math.abs(Math.sin(this.clock * 17)) * 0.03, 0); b.rotation.set(duck ? 0.75 : 0.06, 0, 0);
        for (const w of u.cart.userData.wheels) w.rotation.x += r.speed * dt / 0.31;
        hr.rotation.set(r.y > 0.05 ? -Math.min(0.25, r.vy * 0.025) : 0, 0, lean);
        if (r.y < 0.05 && Math.random() < 0.5) this._dust(-r.x + (Math.random() < 0.5 ? -0.7 : 0.7), zr - 0.6, 1);
      } else if (hr.userData.riding) { // seated: feet on the board, hands on the bars, leaning into the lane change
        const u = hr.userData, lean = (LANES[r.lane] - r.x) * 0.07;
        u.legL.rotation.x = u.legR.rotation.x = -1.3; u.knees[0].rotation.x = u.knees[1].rotation.x = 1.35;
        u.armL.rotation.x = u.armR.rotation.x = -0.75; u.elbows[0].rotation.x = u.elbows[1].rotation.x = -0.75;
        b.position.set(0, -0.05 + Math.sin(this.clock * 23) * 0.008, -0.38); b.rotation.set(0.16, 0, 0);
        for (const w of u.scooter.userData.wheels) w.rotation.x += r.speed * dt / 0.34;
        hr.rotation.set(r.y > 0.05 ? -Math.min(0.3, r.vy * 0.03) : 0, 0, lean);
      } else { b.position.z = 0; hr.rotation.set(0, 0, 0); }
      hr.userData.shield.visible = r.shield > 0 || r.starT > 0;
      hr.userData.shadow.position.y = 0.03 - r.y; hr.userData.shadow.scale.setScalar(Math.max(0.4, 1 - r.y * 0.1));
    } else { flutter(this.hero.userData.scarf, this.clock, 14); this.hero.position.set(0, 0, zr + 4); this.hero.userData.legL.rotation.x = Math.sin(this.clock * 12) * 0.9; this.hero.userData.legR.rotation.x = -Math.sin(this.clock * 12) * 0.9; this.hero.userData.armL.rotation.x = Math.sin(this.clock * 12) * 0.9; this.hero.userData.armR.rotation.x = -Math.sin(this.clock * 12) * 0.9; }
    // camera follows, with a little shake on crashes and a wider view at speed
    this.shake = Math.max(0, (this.shake || 0) - dt * 2);
    const sh = this.shake * 0.4;
    const cx = play ? -r.x * 0.5 : 0;
    this.camera.position.set(cx + (Math.random() - 0.5) * sh, (this.cw < this.ch ? 4.9 : 4.4) + (play ? r.y * 0.3 : 0), zr - (this.cw < this.ch ? 6.7 : 6.8));
    this.camera.lookAt(cx * 0.6, this.cw < this.ch ? 1.2 : 0.8, zr + (this.cw < this.ch ? 12 : 8)); // sideways: look lower so the hero is whole on screen
    this._stepDust(dt);
    this.street.update(this.camera, zr);
    this.market?.update(zr, play && this.paused ? 0 : dt);
    this.cine.render(this.scene, this.camera, { sunDir: this.street.sky.material.uniforms.sunDir.value, blur: play && !this.paused ? Math.max(0, r.speed - 16) * 0.05 : 0, time: this.clock });
    this._floaters();
  }

  _dust(x, z, n) {
    const p = this.dust.geometry.attributes.position;
    for (let i = 0; i < n; i++) { const k = this.dustI = (this.dustI + 1) % 90; p.setXYZ(k, x + (Math.random() - 0.5) * 0.7, 0.1, z + (Math.random() - 0.5) * 0.5); this.dustLife[k] = 0.45; }
  }
  _stepDust(dt) {
    const p = this.dust.geometry.attributes.position;
    for (let k = 0; k < 90; k++) if (this.dustLife[k] > 0) { this.dustLife[k] -= dt; p.setY(k, this.dustLife[k] > 0 ? p.getY(k) + dt * 1.4 : -99); }
    p.needsUpdate = true;
  }

  _floaters() {
    if (!this.fxEls) this.fxEls = [];
    this.fx.forEach((f, i) => { let el = this.fxEls[i]; if (!el) { el = h('div', { style: 'position:absolute;left:50%;top:38%;font-weight:900;color:#ffe04a;text-shadow:0 0 8px #000,0 0 3px #000;pointer-events:none;font-size:calc(var(--u)*6)' }); this.layer.append(el); this.fxEls[i] = el; } el.style.display = 'block'; el.style.opacity = String(1 - f.t / f.life); el.style.transform = `translate(-50%,${-f.t * 60}px)`; el.textContent = f.text; });
    for (let i = this.fx.length; i < this.fxEls.length; i++) this.fxEls[i].style.display = 'none';
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }
  dispose() { this.renderer.setAnimationLoop(null); this.sound.dispose(); if (this.ro) this.ro.disconnect(); document.removeEventListener('visibilitychange', this._onVis); window.removeEventListener('keydown', this._onKey); this.street?.dispose(); this.market?.dispose(); this.cine?.dispose(); this.renderer.dispose(); try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ } this.root.remove(); }
}

const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.FizzRunner = api;
export default api;
