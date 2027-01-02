// «فرسان البرميل» — Barrel Knights. Entry: window.BarrelKnights.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A 3D (three.js, high 3/4 camera) tournament-arena team game: four knights against four rivals push a giant wooden barrel
// through the other team's gate. Dash to shove the barrel and knock rivals aside (they tumble with stars, nobody is hurt).
// Telegraphed hazards: trapdoors, mud, rolling boulders. Nine tournament rounds, stars, coins for armour colours and helmets.
// Original characters, art and sound made in code. No network, no ads, no tracking; the save stays on the device.
import { mottle, grade, levelSet, levelMood } from '../../cozy_kit/scenery.js';
import { prop } from '../../cozy_kit/props.js';
import { freeTree } from '../../cozy_kit/free3d.js';
import * as THREE from 'three';
import { polish } from '../../cozy_kit/polish.js';
import { Match, ROUNDS, PITCH, BARREL_R, KNIGHT_R, COLORS, HELMETS, RIVAL_COLOR, normalizeSave, applyResult, buy, equip } from './sim.js';
import { Sound } from './audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { calmShake } from '../../cozy_kit/motion.js';

const BARREL_CLIPS = { go: 2, trick: 3, bump: 2, near: 1, win: 2, lose: 2, count: 1 };

const S = {
  title: ['فرسان القلعة', 'CITADEL KNIGHTS'], play: ['العب', 'PLAY'], rounds: ['الجولات', 'ROUNDS'], knights: ['الفرسان', 'KNIGHTS'], settings: ['الإعدادات', 'SETTINGS'], quit: ['خروج', 'QUIT'],
  back: ['رجوع', 'Back'], paused: ['استراحة', 'PAUSED'], resume: ['كمّل', 'RESUME'], restart: ['إعادة', 'RESTART'], home: ['الرئيسية', 'HOME'], next: ['الجولة التالية', 'NEXT ROUND'],
  dash: ['اندفاع', 'DASH'], goal: ['هدف!', 'GOAL!'], go: ['يلا!', 'GO!'], round: ['الجولة', 'Round'], sound: ['الصوت', 'Sound'], diff: ['الصعوبة', 'Difficulty'],
  easy: ['سهل', 'Easy'], normal: ['عادي', 'Normal'], hard: ['صعب', 'Hard'], victory: ['فزتم! 🏆', 'YOU WIN! 🏆'], lose: ['حظ أوفر المرة الجاية', 'Good try!'], draw: ['تعادل', 'DRAW'],
  coins: ['عملات', 'Coins'], earned: ['كسبت', 'Earned'], locked: ['خلّص الجولة اللي قبلها', 'Finish the round before'], firstTo: ['الأول لهدفين ⚽', 'First to 2 ⚽'],
  how: ['اسحب بإصبعك للحركة، واضغط اندفاع لدفع الزير وإبعاد الخصوم', 'Drag to move, press DASH to shove the water jar and bump rivals'],
  how2: ['ادفع الزير العملاق داخل بوابة الخصم! الأبواب المخفية والصخور والطين بتتنبّه قبل ما تشتغل.', 'Push the giant water jar through the rival gate! Trapdoors, boulders and mud always warn you first.'],
  colors: ['ألوان الدرع', 'Armour'], helmets: ['الخوذات', 'Helmets'], equipped: ['لابسه', 'On'], notEnough: ['العملات مش كفاية', 'Not enough coins'], tapSound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  final: ['النهائي', 'FINAL'], match: ['مباراة', 'MATCH'], first: ['الأول لهدفين', 'FIRST TO 2'], ready: ['استعد؟', 'READY?'], tip: ['ادفع الزير داخل بوابتهم!', 'SHOVE IT THROUGH THEIR GATE!'], yourTeam: ['فريقك', 'You'], rivals: ['الخصوم', 'Rivals'],
  win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'],
};
const I = makeI18n(S);
const LOOKS = {
  day: { sky: 0x8ad0ff, fog: 0xcdeaff, sand: [0xe9d09a, 0xdfc488], hemi: 1.5, sun: 1.3, sunC: 0xfff4d8, torch: false },
  dusk: { sky: 0xffa070, fog: 0xffc8a0, sand: [0xe2b87a, 0xd6a86a], hemi: 1.25, sun: 1.1, sunC: 0xffc080, torch: true },
  night: { sky: 0x1c2858, fog: 0x2a3870, sand: [0xb89a74, 0xac8e68], hemi: 0.95, sun: 0.55, sunC: 0x9ab0ff, torch: true },
  royal: { sky: 0x7ac8ff, fog: 0xc8e8ff, sand: [0xf0d890, 0xe6cc80], hemi: 1.6, sun: 1.35, sunC: 0xfff0c0, torch: false },
};

const geo = { sphere: new THREE.SphereGeometry(0.5, 16, 12), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16), box: new THREE.BoxGeometry(1, 1, 1), cone: new THREE.ConeGeometry(0.5, 1, 12), torus: new THREE.TorusGeometry(0.5, 0.08, 8, 24), star: new THREE.OctahedronGeometry(0.5, 0) };
const mats = new Map();
const M = (c, em = 0, extra) => { const k = `${c}|${em}|${extra ? JSON.stringify(extra) : ''}`; if (!mats.has(k)) mats.set(k, new THREE.MeshLambertMaterial({ color: c, emissive: em, ...(extra || {}) })); return mats.get(k); };
function mesh(g, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; }
// Compose a placement matrix (position + euler rotation + scale), same
// convention as mesh() + setting .rotation afterwards.
function M4(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Matrix4();
  m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  return m;
}
// Merge several single-material geometries (each already placed by its own
// matrix) into ONE BufferGeometry, so N static meshes become 1 draw call.
// The merged mesh keeps its parent's transform, so any animation of the
// parent group is unchanged. All parts need position/normal/uv + an index
// (every three.js primitive has them).
function mergeParts(parts) {
  const geos = parts.map(({ geo, matrix }) => { const g = geo.clone(); if (matrix) g.applyMatrix4(matrix); return g; });
  let vCount = 0, iCount = 0;
  for (const g of geos) { vCount += g.attributes.position.count; iCount += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(vCount * 3), nor = new Float32Array(vCount * 3), uv = new Float32Array(vCount * 2);
  const idx = new (vCount > 65535 ? Uint32Array : Uint16Array)(iCount);
  let vo = 0, io = 0;
  for (const g of geos) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    pos.set(p.array, vo * 3);
    if (n) nor.set(n.array, vo * 3);
    if (u) uv.set(u.array, vo * 2);
    if (g.index) { const ia = g.index.array; for (let i = 0; i < ia.length; i++) idx[io + i] = ia[i] + vo; io += ia.length; }
    else { for (let i = 0; i < p.count; i++) idx[io + i] = vo + i; io += p.count; }
    vo += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
// Collect (material -> parts) and flush them as one merged Mesh per material.
function partBucket() {
  const buckets = new Map();
  return {
    add(mat, geo, matrix) { let b = buckets.get(mat); if (!b) { b = []; buckets.set(mat, b); } b.push({ geo, matrix }); },
    flush(parent) { for (const [mat, parts] of buckets) parent.add(new THREE.Mesh(mergeParts(parts), mat)); buckets.clear(); },
  };
}
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function canvasTex(w, hh, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = hh; draw(c.getContext('2d'), w, hh);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
function woodTexture() {
  return canvasTex(256, 256, (g, w, hh) => {
    const cols = ['#b87a3c', '#a86c34', '#c48646', '#9c6230'];
    const n = 12;
    for (let i = 0; i < n; i++) { g.fillStyle = cols[i % 4]; g.fillRect(i * w / n, 0, w / n + 1, hh); g.fillStyle = 'rgba(60,30,10,.85)'; g.fillRect(i * w / n, 0, 3, hh); g.strokeStyle = 'rgba(70,35,10,.25)'; for (let k = 0; k < 6; k++) { g.beginPath(); const x = i * w / n + 6 + k * 3; g.moveTo(x, 0); g.lineTo(x + 2, hh); g.stroke(); } }
  });
}
function sandTexture(a, b) {
  const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
  return canvasTex(256, 256, (g, w, hh) => {
    g.fillStyle = hex(a); g.fillRect(0, 0, w, hh / 2); g.fillStyle = hex(b); g.fillRect(0, hh / 2, w, hh / 2);
    let s = 7; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,245,210' : '120,90,50'},${0.08 + r() * 0.12})`; g.fillRect(r() * w, r() * hh, 1 + r() * 3, 1 + r() * 2); }
  }, [1, 1]);
}
// [ground, second colour, pattern] for each of the nine matches
const PITCHES = [
  ['#e9d09a', '#dfc488', 'halves'], ['#7ab84a', '#68a83c', 'stripes'], ['#c8c4b8', '#a8a498', 'slabs'], ['#d88a5a', '#c47446', 'bricks'],
  ['#a8c8e8', '#88acd4', 'diamonds'], ['#e8b84a', '#d89a2a', 'rays'], ['#7a8a9a', '#647486', 'slabs'], ['#c890b0', '#b0749a', 'diamonds'],
  ['#f0d068', '#c83a4a', 'royal'],
];
function pitchTexture(i) {
  const [a, b, kind] = PITCHES[i % PITCHES.length];
  return canvasTex(512, 1024, (g, w, h) => {
    g.fillStyle = a; g.fillRect(0, 0, w, h);
    g.fillStyle = b; g.strokeStyle = b; g.lineWidth = 6;
    if (kind === 'halves') g.fillRect(0, h / 2, w, h / 2);
    else if (kind === 'stripes') for (let y = 0; y < h; y += 170) g.fillRect(0, y, w, 85);
    else if (kind === 'slabs') for (let y = 0; y < h; y += 86) { g.fillRect(0, y, w, 6); for (let x = (y / 86) % 2 ? 64 : 0; x < w; x += 128) g.fillRect(x, y, 6, 86); }
    else if (kind === 'bricks') for (let y = 0; y < h; y += 34) { g.fillRect(0, y, w, 5); for (let x = (y / 34) % 2 ? 36 : 0; x < w; x += 72) g.fillRect(x, y, 5, 34); }
    else if (kind === 'diamonds') for (let y = 0; y < h / 128 + 1; y++) for (let x = 0; x < 5; x++) { const cx = x * 128 + (y % 2 ? 64 : 0); const cy = y * 128; g.beginPath(); g.moveTo(cx, cy - 52); g.lineTo(cx + 52, cy); g.lineTo(cx, cy + 52); g.lineTo(cx - 52, cy); g.fill(); }
    else if (kind === 'rays') for (let k = 0; k < 24; k += 2) { g.beginPath(); g.moveTo(w / 2, h / 2); for (const t of [k, k + 1]) g.lineTo(w / 2 + Math.cos((t / 24) * 6.283) * 900, h / 2 + Math.sin((t / 24) * 6.283) * 900); g.fill(); }
    else { g.fillRect(w * 0.3, 0, w * 0.4, h); g.fillStyle = a; for (let y = 20; y < h; y += 90) { g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w / 2 + 30, y + 30); g.lineTo(w / 2, y + 60); g.lineTo(w / 2 - 30, y + 30); g.fill(); } }
    for (let k = 0; k < 2200; k++) { g.fillStyle = k % 2 ? 'rgba(255,255,255,.10)' : 'rgba(60,40,20,.10)'; g.fillRect((k * 97.31) % w, (k * 53.77) % h, 3, 2); }
  }, [1, 1]);
}
function dotTex() { return canvasTex(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 1, 16, 16, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); }); }
function chevTex(color) {
  return canvasTex(128, 64, (g, w, hh) => { g.clearRect(0, 0, w, hh); g.fillStyle = color; for (let i = 0; i < 2; i++) { const x = i * 64; g.beginPath(); g.moveTo(x + 8, 8); g.lineTo(x + 36, hh / 2); g.lineTo(x + 8, hh - 8); g.lineTo(x + 24, hh - 8); g.lineTo(x + 52, hh / 2); g.lineTo(x + 24, 8); g.fill(); } }, [8, 1]);
}
function netTex() { return canvasTex(128, 128, (g, w, hh) => { g.clearRect(0, 0, w, hh); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, hh); g.stroke(); g.beginPath(); g.moveTo(0, i * hh / 8); g.lineTo(w, i * hh / 8); g.stroke(); } }, [3, 1]); }

// ---------------- models ----------------
function makeBarrel() {
  const g = new THREE.Group(); const yaw = new THREE.Group(); const roll = new THREE.Group(); g.add(yaw); yaw.add(roll);
  const tex = woodTexture(); const body = new THREE.Group(); body.rotation.z = Math.PI / 2; roll.add(body);
  const pts = []; const hh = 0.95 * BARREL_R / 1.15;
  for (let i = 0; i <= 10; i++) { const y = -hh + (2 * hh * i) / 10; const t = y / hh; pts.push(new THREE.Vector2(BARREL_R * (1 - 0.16 * t * t), y)); }
  const wood = new THREE.MeshLambertMaterial({ map: tex });
  body.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), wood));
  const cap = new THREE.MeshLambertMaterial({ color: 0xa66a32 });
  // Caps, hoops and painted stars are static inside the body: merge each
  // same-material pair into one mesh (9 meshes -> 5, roll animation kept).
  body.add(new THREE.Mesh(mergeParts([-1, 1].map((s) => ({ geo: new THREE.CircleGeometry(BARREL_R * 0.84, 24), matrix: M4(0, s * hh, 0, s * -Math.PI / 2, 0, 0) }))), cap));
  body.add(new THREE.Mesh(mergeParts([-1, 1].map((s) => ({ geo: geo.torus, matrix: M4(0, s * (hh - 0.02), 0, Math.PI / 2, 0, 0, BARREL_R * 1.72, BARREL_R * 1.72, 1.4) }))), M(0x555a64)));
  body.add(new THREE.Mesh(mergeParts([-0.5, 0.5].map((y) => { const r = BARREL_R * (1 - 0.16 * (y / hh) ** 2) * 2.02; return { geo: geo.torus, matrix: M4(0, y, 0, Math.PI / 2, 0, 0, r, r, 1.8) }; })), M(0x4a4e58)));
  // a painted star so the roll is easy to follow
  body.add(new THREE.Mesh(mergeParts([
    { geo: geo.star, matrix: M4(BARREL_R * 0.98, 0, 0, 0, 0, 0.7, 0.5, 0.5, 0.2) },
    { geo: geo.star, matrix: M4(-BARREL_R * 0.98, 0, 0, 0, 0, 0, 0.5, 0.5, 0.2) },
  ]), M(0xffd23a, 0x886600)));
  g.userData = { yaw, roll, y: BARREL_R };
  return g;
}

function addHelmet(head, type, color) {
  const gold = M(0xffcf3a, 0x664400); const w = M(0xf6f2e8);
  if (type === 'plume') { const p = mesh(geo.sphere, M(color, 0x222222), 0, 0.5, -0.18, 0.2, 0.55, 0.5); p.rotation.x = -0.5; head.add(p); }
  else if (type === 'crest') { head.add(new THREE.Mesh(mergeParts(Array.from({ length: 5 }, (_, i) => ({ geo: geo.box, matrix: M4(0, 0.44 + Math.sin(i / 4 * Math.PI) * 0.1, -0.3 + i * 0.15, 0, 0, 0, 0.1, 0.22 + Math.sin(i / 4 * Math.PI) * 0.15, 0.14) }))), M(color, 0x222222))); }
  else if (type === 'horns') { head.add(new THREE.Mesh(mergeParts([-1, 1].map((s) => ({ geo: geo.cone, matrix: M4(s * 0.5, 0.4, 0, 0, 0, -s * 0.7, 0.2, 0.6, 0.2) }))), w)); }
  else if (type === 'jester') { for (const s of [-1, 1]) { const c1 = mesh(geo.cone, M(s > 0 ? 0xe83a8a : 0x6a3ae8), s * 0.34, 0.5, 0, 0.3, 0.75, 0.3); c1.rotation.z = -s * 0.9; head.add(c1); } head.add(new THREE.Mesh(mergeParts([-1, 1].map((s) => ({ geo: geo.sphere, matrix: M4(s * 0.72, 0.62, 0, 0, 0, 0, 0.14, 0.14, 0.14) }))), gold)); }
  else if (type === 'crown') {
    head.add(new THREE.Mesh(mergeParts([
      { geo: geo.cyl, matrix: M4(0, 0.47, 0, 0, 0, 0, 0.62, 0.16, 0.62) },
      ...Array.from({ length: 5 }, (_, i) => { const a = i / 5 * Math.PI * 2; return { geo: geo.cone, matrix: M4(Math.cos(a) * 0.28, 0.65, Math.sin(a) * 0.28, 0, 0, 0, 0.14, 0.28, 0.14) }; }),
    ]), gold));
    head.add(mesh(geo.sphere, M(0xe83a3a, 0x440000), 0, 0.5, 0.31, 0.1, 0.1, 0.1));
  }
}

function makeKnight(color, helmet, isPlayer) {
  const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(1.25); g.add(inner);
  const tunic = M(color, 0x000000); const steel = M(0xc4ccd8, 0x1a1e28); const dark = M(0x2a2e3a);
  inner.add(mesh(geo.sphere, tunic, 0, 1.0, 0, 0.95, 1.05, 0.75)); // chunky body
  inner.add(mesh(geo.cyl, M(0x6a4420), 0, 0.82, 0, 0.98, 0.13, 0.8)); // belt
  inner.add(mesh(geo.box, M(0xffcf3a, 0x664400), 0, 0.82, 0.4, 0.2, 0.18, 0.06));
  const legL = new THREE.Group(), legR = new THREE.Group();
  for (const [lg, x] of [[legL, -0.26], [legR, 0.26]]) { lg.position.set(x, 0.55, 0); lg.add(mesh(geo.cyl, steel, 0, -0.2, 0, 0.3, 0.45, 0.3), mesh(geo.box, dark, 0, -0.45, 0.1, 0.34, 0.18, 0.5)); inner.add(lg); }
  const armL = new THREE.Group(), armR = new THREE.Group();
  for (const [ar, x] of [[armL, -0.58], [armR, 0.58]]) { ar.position.set(x, 1.35, 0); ar.add(new THREE.Mesh(mergeParts([ // arm tube + fist, same steel, static inside the arm
    { geo: geo.cyl, matrix: M4(0, -0.3, 0, 0, 0, 0, 0.26, 0.6, 0.26) },
    { geo: geo.sphere, matrix: M4(0, -0.62, 0, 0, 0, 0, 0.3, 0.3, 0.3) },
  ]), steel)); inner.add(ar); }
  const shield = new THREE.Group(); shield.position.set(-0.24, -0.32, 0.12); shield.add(mesh(geo.cyl, tunic, 0, 0, 0, 0.62, 0.08, 0.62)); shield.children[0].rotation.z = Math.PI / 2;
  // rim + boss were two near-white materials; unified to one white and merged.
  shield.add(new THREE.Mesh(mergeParts([
    { geo: geo.torus, matrix: M4(0, 0, 0, 0, Math.PI / 2, 0, 0.94, 0.94, 1.4) },
    { geo: geo.cyl, matrix: M4(-0.05, 0, 0, 0, 0, Math.PI / 2, 0.22, 0.04, 0.22) },
  ]), M(0xffffff)));
  armL.add(shield);
  const head = new THREE.Group(); head.position.set(0, 1.95, 0); inner.add(head);
  head.add(mesh(geo.sphere, steel, 0, 0, 0, 0.82, 0.78, 0.8));
  head.add(new THREE.Mesh(mergeParts([ // the two visor slits, same dark material
    { geo: geo.box, matrix: M4(0, 0.02, 0.36, 0, 0, 0, 0.5, 0.12, 0.1) },
    { geo: geo.box, matrix: M4(0, -0.1, 0.38, 0, 0, 0, 0.06, 0.22, 0.08) },
  ]), M(0x14181f)));
  addHelmet(head, helmet, color);
  const shadow = mesh(new THREE.CircleGeometry(0.85, 18), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.28, depthWrite: false }), 0, 0.03, 0); shadow.rotation.x = -Math.PI / 2; g.add(shadow);
  const stars = new THREE.Group(); stars.position.y = 2.75;
  // one merged mesh at the three orbit offsets; the orbit is now the group
  // rotating (see _syncKnight) instead of three meshes repositioned per frame.
  stars.add(new THREE.Mesh(mergeParts([0, 1, 2].map((i) => { const a = i * 2.1; return { geo: geo.star, matrix: M4(Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7, 0, 0, 0, 0.36, 0.36, 0.16) }; })), M(0xffe04a, 0xaa8800)));
  stars.visible = false; g.add(stars);
  let marker = null;
  if (isPlayer) {
    marker = new THREE.Group(); const ring = mesh(new THREE.RingGeometry(1.0, 1.25, 28), new THREE.MeshBasicMaterial({ color: 0xffe04a, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }), 0, 0.05, 0); ring.rotation.x = -Math.PI / 2; marker.add(ring);
    const arrow = mesh(geo.cone, M(0xffe04a, 0xaa8800), 0, 3.5, 0, 0.7, 0.8, 0.7); arrow.rotation.x = Math.PI; marker.add(arrow); marker.userData.arrow = arrow; g.add(marker);
  }
  g.userData = { inner, legL, legR, armL, armR, head, stars, shadow, marker, phase: Math.random() * 6, sink: 0 };
  return g;
}

// ---------------- the game ----------------
class Game {
  constructor(el, config, post) {
    calmShake(this, 'shakeT');
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound(); this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: I.getLang(), girl: config.gender === 'girl', clips: BARREL_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('bk-style')) document.head.append(h('style', { id: 'bk-style' }, css('bk', '#8a5a2a', '#4a2a10', '#ffd23a') + EXTRA_CSS));
    this.root = h('div', { class: 'bk-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.layer = h('div', { class: 'bk-layer' });
    this.mode = 'menu'; this.clock = 0; this.paused = false; this.keys = new Set(); this.shakeT = 0; this.cheer = 0; this.puffs = [];
    this._three();
    this.root.append(this.layer);
    this._resize();
    this.ro = new ResizeObserver(() => this._resize()); this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { this.showMenu(); this.renderer.setAnimationLoop(() => this._frame()); });
  }

  async _fonts() { try { const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }

  // ---- scene
  _three() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    polish(this.renderer, { exposure: 0.9, saturation: 1.12, glow: 0.28, span: 22, env: 0.18 }); // soft shadows, sky reflections, film colours
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.root.prepend(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, 1, 0.5, 400);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x9a8a78, 1.5); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff4d8, 1.3); this.sun.position.set(-14, 30, 18); this.scene.add(this.sun);
    this.arena = new THREE.Group(); this.scene.add(this.arena);
    this.dyn = new THREE.Group(); this.scene.add(this.dyn);
    this.dotTex = dotTex();
    this._buildArena();
    this._buildParticles();
    this.camPos = new THREE.Vector3(0, 30, 30); this.camT = new THREE.Vector3(0, 0, 0);
    this._look('day');
    this.preview = null;
  }

  _look(id) {
    const L = LOOKS[id] || LOOKS.day; this.lookId = id;
    this.scene.background = new THREE.Color(L.sky); this.scene.fog = new THREE.Fog(L.fog, 70, 190);
    this.hemi.intensity = L.hemi; this.sun.intensity = L.sun; this.sun.color.set(L.sunC);
    const tex = this.real ? pitchTexture(this.round) : sandTexture(L.sand[0], L.sand[1]); tex.repeat.set(1, 1);
    this.pitchMat.map?.dispose();
    this.pitchMat.map = tex; this.pitchMat.needsUpdate = true;
    for (const t of this.torches) t.visible = L.torch;
    if (this.torchPoles) this.torchPoles.visible = L.torch;
    this.groundMat.color.set(id === 'night' ? 0x35402a : 0x6aa84a);
  }

  /** Outside the walls: tents, flags and towers, with something of its own for every round. */
  _fair(round) {
    if (this.fair) this.scene.remove(this.fair);
    const g = (this.fair = new THREE.Group()); this.scene.add(g);
    const SETS = [
      [['tent', 0xe8483a], ['tent', 0x3a9ae8], ['flags'], ['palm']],
      [['windmill'], ['tent', 0xffd23a], ['house', 0xf0b888], ['flags']],
      [['obelisk'], ['palm'], ['pyramid'], ['tent', 0xd8883a]],
      [['tower', 0xd8c8a8, true], ['torch'], ['citadel', true], ['flags']],
      [['balloon', 0xe8483a], ['tent', 0x9a5ae8], ['flags'], ['palace']],
    ];
    const set = levelSet(SETS, round);
    const spots = [];
    for (let z = -PITCH.hl - 6; z <= PITCH.hl + 4; z += 8.5) { spots.push([-PITCH.hw - 14, z, Math.PI / 2]); spots.push([PITCH.hw + 14, z, -Math.PI / 2]); }
    for (let x = -18; x <= 18; x += 9) spots.push([x, -PITCH.hl - 15, 0]);
    spots.forEach(([x, z, turn], k) => {
      const [name, ...args] = set[(k + round) % set.length];
      const big = name === 'citadel' || name === 'palace' || name === 'pyramid';
      prop(name, g, x + (big ? Math.sign(x) * 8 : 0), z, { turn, size: big ? 0.6 : 0.85, args });
    });
    this.gradeEl?.remove();
    this.gradeEl = grade(this.renderer.domElement, levelMood(round, { edge: 'rgba(30,10,0,.34)', wash: 'linear-gradient(rgba(255,200,120,.08),rgba(90,60,150,.06))' }));
  }

  _buildArena() {
    const A = this.arena; const { hw, hl, gate, pocket } = PITCH;
    // Static arena dressing is merged per material (was ~330 meshes, now
    // one mesh per material) — same shapes, colours and positions; only the
    // ground/pitch planes stay separate (their materials change per look).
    const P = partBucket();
    this.groundMat = new THREE.MeshLambertMaterial({ color: 0x6aa84a, map: mottle(44, 44, { base: 220, vary: 110, stripes: 4 }) });
    const ground = mesh(new THREE.PlaneGeometry(300, 300), this.groundMat); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; A.add(ground);
    this.pitchMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const pitch = mesh(new THREE.PlaneGeometry(hw * 2 + 0.6, hl * 2 + 0.6), this.pitchMat); pitch.rotation.x = -Math.PI / 2; A.add(pitch);
    // stripes and lines on the sand
    const lineM = new THREE.MeshBasicMaterial({ color: 0xfff6dc, transparent: true, opacity: 0.55 });
    const stripeM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, depthWrite: false });
    for (let i = -4; i < 4; i += 2) P.add(stripeM, geo.box, M4(0, 0.012, (i + 0.5) * 6.5, 0, 0, 0, hw * 2, 0.01, 6.5));
    P.add(lineM, geo.box, M4(0, 0.02, 0, 0, 0, 0, hw * 2, 0.01, 0.22));
    P.add(lineM, new THREE.RingGeometry(4.6, 4.85, 40), M4(0, 0.02, 0, -Math.PI / 2, 0, 0));
    for (const s of [-1, 1]) { P.add(lineM, geo.box, M4(0, 0.02, s * (hl - 6), 0, 0, 0, gate * 2 + 6, 0.01, 0.2)); for (const x of [-1, 1]) P.add(lineM, geo.box, M4(x * (gate + 3), 0.02, s * (hl - 3), 0, 0, 0, 0.2, 0.01, 6)); }
    // wooden fences
    const wood = M(0x8a5a2e), woodD = M(0x5a3a1a);
    const fenceRun = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0); const n = Math.max(1, Math.round(len / 3)); const ang = Math.atan2(x1 - x0, z1 - z0);
      const gm = new THREE.Matrix4().makeRotationY(ang).setPosition(x0, 0, z0);
      for (let i = 0; i <= n; i++) {
        const t = (i / n) * len;
        P.add(woodD, geo.cyl, gm.clone().multiply(M4(0, 0.8, t, 0, 0, 0, 0.34, 1.7, 0.34)));
        P.add(wood, geo.sphere, gm.clone().multiply(M4(0, 1.7, t, 0, 0, 0, 0.42, 0.42, 0.42)));
      }
      P.add(wood, geo.box, gm.clone().multiply(M4(0, 1.3, len / 2, 0, 0, 0, 0.16, 0.22, len)));
      P.add(wood, geo.box, gm.clone().multiply(M4(0, 0.7, len / 2, 0, 0, 0, 0.16, 0.22, len)));
    };
    fenceRun(-hw - 0.4, -hl - 0.4, -hw - 0.4, hl + 0.4); fenceRun(hw + 0.4, -hl - 0.4, hw + 0.4, hl + 0.4);
    for (const s of [-1, 1]) { fenceRun(-hw - 0.4, s * (hl + 0.4), -gate, s * (hl + 0.4)); fenceRun(gate, s * (hl + 0.4), hw + 0.4, s * (hl + 0.4)); }
    // gates (pockets with nets); the +z gate is the player's own, the -z gate the rivals'
    const nt = netTex();
    const netM = new THREE.MeshBasicMaterial({ map: nt, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    const dark = new THREE.MeshBasicMaterial({ color: 0x120c0a });
    for (const s of [-1, 1]) {
      const col = s > 0 ? 0x2a6ae8 : RIVAL_COLOR;
      const gz = s * hl;
      const brick = M(0xb27a52), brickD = M(0x8a5a3a);
      for (const x of [-gate, gate]) { P.add(brick, geo.box, M4(x, 2.6, gz, 0, 0, 0, 1.5, 5.2, 1.5)); P.add(brickD, geo.box, M4(x, 5.35, gz, 0, 0, 0, 1.9, 0.35, 1.9)); }
      P.add(brick, geo.box, M4(0, 5.4, gz, 0, 0, 0, gate * 2 + 1.5, 1.3, 1.5));
      for (let i = -3; i <= 3; i++) P.add(brickD, geo.box, M4(i * (gate * 2 / 6), 6.2, gz, 0, 0, 0, 1.1, 0.5, 1.7));
      P.add(M(col, 0x111111), geo.box, M4(0, 4.55, gz + s * 0.9, 0, 0, 0, gate * 2 - 0.4, 0.7, 0.12));
      // the stone end wall with the dark opening behind the gate (the video's arena has a castle wall at each end)
      P.add(brick, geo.box, M4(0, 4, gz + s * (pocket + 0.9), 0, 0, 0, hw * 2 + 8, 8, 1.6));
      P.add(dark, geo.box, M4(0, 2.2, gz + s * (pocket + 0.05), 0, 0, 0, gate * 2 - 0.5, 4.4, 0.1));
      for (const x of [-hw - 3, hw + 3]) P.add(brickD, geo.cyl, M4(x, 5, gz + s * (pocket + 0.9), 0, 0, 0, 3.2, 10, 3.2));
      P.add(netM, new THREE.PlaneGeometry(gate * 2, 3.4), M4(0, 1.7, gz + s * pocket, 0, 0, 0));
      for (const x of [-gate, gate]) P.add(netM, new THREE.PlaneGeometry(pocket, 3.4), M4(x, 1.7, gz + s * pocket / 2, 0, Math.PI / 2, 0));
      P.add(new THREE.MeshLambertMaterial({ color: col, transparent: true, opacity: 0.4 }), geo.box, M4(0, 0.02, gz + s * pocket / 2, 0, 0, 0, gate * 2, 0.02, pocket));
    }
    // stands with a crowd, banners, castle
    this._buildStands(P);
    this._buildCastle(P);
    P.flush(A);
    this.torches = [];
    const flameM = new THREE.MeshBasicMaterial({ color: 0xffa83a });
    const poleParts = [];
    for (const x of [-hw - 3, hw + 3]) for (const z of [-hl + 4, 0, hl - 4]) {
      const t = new THREE.Group(); t.position.set(x, 0, z); const fl = mesh(geo.cone, flameM, 0, 3.5, 0, 0.55, 1.1, 0.55); t.add(fl); t.userData.fl = fl; t.visible = false; A.add(t); this.torches.push(t);
      poleParts.push({ geo: geo.cyl, matrix: M4(x, 1.6, z, 0, 0, 0, 0.22, 3.2, 0.22) });
    }
    // torch poles are one merged mesh (they never move); flames stay
    // per-torch meshes because each flickers on its own phase.
    this.torchPoles = new THREE.Mesh(mergeParts(poleParts), M(0x4a3018));
    this.torchPoles.visible = false; A.add(this.torchPoles);
  }

  _buildStands(P) {
    const A = this.arena; const { hw, hl } = PITCH; const wood = M(0x7a4e28);
    const crowdN = [];
    const place = (x, z, rowsAlong, rows, along, face) => crowdN.push({ x, z, rowsAlong, rows, along, face });
    // side stands (x), far end (-z), near end (+z)
    place(-hw - 3.5, 0, 'z', 4, hl * 2, 1); place(hw + 3.5, 0, 'z', 4, hl * 2, -1);

    const heads = []; const cols = [0xe84a4a, 0x4a8ae8, 0xf0c030, 0x4ac870, 0xe86ab8, 0xf2f2f2, 0x9a5ae8, 0xff8a2a];
    for (const st of crowdN) {
      for (let r = 0; r < st.rows; r++) {
        const off = 1.4 + r * 1.7; const hgt = 0.9 + r * 1.1;
        const horiz = st.rowsAlong === 'z'; const len = st.along;
        // (rowsAlong is always 'z' here; the tier sits on the stand's side)
        P.add(wood, geo.box, M4(st.x + (st.x < 0 ? -1 : 1) * (off - 1.4), hgt / 2, 0, 0, 0, 0, 1.7, hgt, len + 3));
        const n = Math.floor(len / 1.6);
        for (let i = 0; i < n; i++) {
          const a = -len / 2 + (i + (r % 2) * 0.5) * (len / n);
          const px = horiz ? st.x + (st.x < 0 ? -1 : 1) * (off - 1.4) : a; const pz = horiz ? a : st.z + (st.z < 0 ? -1 : 1) * (off - 1.4);
          heads.push({ x: px, y: hgt + 0.95, z: pz, c: cols[(i * 5 + r * 3 + (px > 0 ? 1 : 0)) % cols.length], ph: i * 1.7 + r });
        }
      }
    }
    const bodyG = geo.cone; const headG = geo.sphere;
    this.crowd = heads;
    this.crowdBody = new THREE.InstancedMesh(bodyG, new THREE.MeshLambertMaterial({ color: 0xffffff }), heads.length);
    this.crowdHead = new THREE.InstancedMesh(headG, new THREE.MeshLambertMaterial({ color: 0xf0c8a0 }), heads.length);
    const col = new THREE.Color(); heads.forEach((c, i) => { col.set(c.c); this.crowdBody.setColorAt(i, col); });
    A.add(this.crowdBody, this.crowdHead);
    this._crowdTick = 0; this._updateCrowd(0, 0);
    // banners on poles around the pitch
    const bcols = [0x2a6ae8, 0xd83a3a, 0xf0c030];
    for (const x of [-hw - 1, hw + 1]) for (let i = -2; i <= 2; i++) {
      const z = i * 10;
      P.add(M(0x4a3018), geo.cyl, M4(x, 3.2, z, 0, 0, 0, 0.18, 6.4, 0.18));
      P.add(M(bcols[(i + 2) % 3]), geo.box, M4(x + (x < 0 ? 0.7 : -0.7), 5.4, z, 0, 0, 0, 1.3, 1.9, 0.08));
    }
  }

  _updateCrowd(t, cheer) {
    const m = new THREE.Matrix4(); const p = new THREE.Vector3(); const q = new THREE.Quaternion(); const sc = new THREE.Vector3(); const sc2 = new THREE.Vector3();
    this.crowd.forEach((c, i) => {
      const jump = Math.max(0, Math.sin(t * (cheer > 0 ? 9 : 2.2) + c.ph)) * (cheer > 0 ? 0.55 : 0.08);
      p.set(c.x, c.y - 0.45 + jump, c.z); sc.set(0.7, 1.0, 0.7); m.compose(p, q, sc); this.crowdBody.setMatrixAt(i, m);
      p.set(c.x, c.y + 0.28 + jump, c.z); sc2.set(0.5, 0.5, 0.5); m.compose(p, q, sc2); this.crowdHead.setMatrixAt(i, m);
    });
    this.crowdBody.instanceMatrix.needsUpdate = true; this.crowdHead.instanceMatrix.needsUpdate = true; if (this.crowdBody.instanceColor) this.crowdBody.instanceColor.needsUpdate = true;
  }

  _buildCastle(P) {
    const stone = M(0xb8b0a0), stoneD = M(0x9a9282), roof = M(0xc84a3a);
    for (const zs of [-1, 1]) {
      const z = zs * 62;
      P.add(stone, geo.box, M4(0, 6, z, 0, 0, 0, 70, 12, 4));
      for (let i = -17; i <= 17; i++) P.add(stoneD, geo.box, M4(i * 2, 12.7, z, 0, 0, 0, 1.2, 1.4, 4.2));
      for (const x of [-34, -14, 14, 34]) {
        P.add(stone, geo.cyl, M4(x, 10, z, 0, 0, 0, 6, 20, 6));
        P.add(roof, geo.cone, M4(x, 22.5, z, 0, 0, 0, 7.4, 6, 7.4));
        P.add(M(0x4a3018), geo.cyl, M4(x, 28, z, 0, 0, 0, 0.14, 4, 0.14));
        P.add(M(x < 0 ? 0x2a6ae8 : 0xd83a3a), geo.box, M4(x + 1.1, 28.6, z, 0, 0, 0, 2, 1.1, 0.06));
      }
      P.add(M(0x3a2a1a), geo.box, M4(0, 3.5, z + zs * -2.05, 0, 0, 0, 7, 7, 0.3));
      P.add(M(0x3a2a1a), geo.cyl, M4(0, 7, z + zs * -2.05, 0, 0, 0, 7, 0.3, 0.3));
      P.add(stone, geo.cyl, M4(0, 14, z, 0, 0, 0, 9, 28, 9));
      P.add(roof, geo.cone, M4(0, 31, z, 0, 0, 0, 11, 8, 11));
    }
    // distant hills
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; P.add(M(0x4a8a4a), geo.sphere, M4(Math.cos(a) * 110, 0, Math.sin(a) * 110, 0, 0, 0, 60, 22, 60)); }
  }

  _buildParticles() {
    const N = 220; this.pN = N;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    this.pGeo = new THREE.BufferGeometry(); this.pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); this.pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.pMat = new THREE.PointsMaterial({ size: 0.9, map: this.dotTex, vertexColors: true, transparent: true, depthWrite: false, sizeAttenuation: true });
    this.points = new THREE.Points(this.pGeo, this.pMat); this.points.frustumCulled = false; this.scene.add(this.points);
    this.parts = Array.from({ length: N }, () => ({ life: 0, x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, r: 1, g: 1, b: 1, grav: 0 })); this.pI = 0;
  }
  puff(x, y, z, n, color, spd = 3, grav = -2, up = 1.5) {
    const c = new THREE.Color(color);
    for (let i = 0; i < n; i++) { const p = this.parts[this.pI]; this.pI = (this.pI + 1) % this.pN; const a = Math.random() * Math.PI * 2; const s = (0.3 + Math.random()) * spd; Object.assign(p, { life: 0.5 + Math.random() * 0.7, x, y, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: Math.random() * up * 2, r: c.r, g: c.g, b: c.b, grav }); }
  }
  _tickParticles(dt) {
    const pos = this.pGeo.attributes.position.array; const col = this.pGeo.attributes.color.array;
    this.parts.forEach((p, i) => {
      if (p.life > 0) { p.life -= dt; p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.05 && p.grav) { p.y = 0.05; p.vy *= -0.3; p.vx *= 0.8; p.vz *= 0.8; } }
      const a = p.life > 0 ? Math.min(1, p.life * 2) : 0;
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.life > 0 ? p.y : -50; pos[i * 3 + 2] = p.z; col[i * 3] = p.r * a; col[i * 3 + 1] = p.g * a; col[i * 3 + 2] = p.b * a;
    });
    this.pGeo.attributes.position.needsUpdate = true; this.pGeo.attributes.color.needsUpdate = true;
  }

  // ---- entities for a match
  _clearDyn() { for (const c of [...this.dyn.children]) { this.dyn.remove(c); freeTree(c, { materials: false }); } this.kMesh = []; this.barrelMesh = null; this.doorMesh = []; this.mudMesh = []; this.bouldMesh = new Map(); this.lastEvt = null; }

  _setupEntities() {
    this._clearDyn(); const m = this.m; const pc = (COLORS.find((c) => c.id === this.save.color) || COLORS[0]).hex;
    this.playerColor = pc;
    for (const k of m.knights) {
      const g = makeKnight(k.team === 0 ? pc : RIVAL_COLOR, k.human ? this.save.helmet : k.team === 0 ? 'bucket' : (k.slot === 0 ? 'horns' : k.slot === 1 ? 'crest' : 'bucket'), k.human && this.real);
      g.userData.inner.scale.setScalar(1.1); this.dyn.add(g); this.kMesh.push(g);
    }
    this.barrelMesh = makeBarrel(); this.dyn.add(this.barrelMesh);
    const shadow = mesh(new THREE.CircleGeometry(1.5, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.3, depthWrite: false }), 0, 0.03, 0); shadow.rotation.x = -Math.PI / 2; this.dyn.add(shadow); this.barrelShadow = shadow;
    const wood = M(0x6a4422);
    for (const d of m.doors) {
      const g = new THREE.Group(); g.position.set(d.x, 0, d.z); const hf = d.half;
      g.add(mesh(geo.box, M(0x14100c), 0, 0.03, 0, hf * 2, 0.04, hf * 2)); // the pit
      // frame: four static boards, one merged mesh
      g.add(new THREE.Mesh(mergeParts([
        { geo: geo.box, matrix: M4(0, 0.06, -hf - 0.12, 0, 0, 0, hf * 2 + 0.5, 0.14, 0.26) },
        { geo: geo.box, matrix: M4(0, 0.06, hf + 0.12, 0, 0, 0, hf * 2 + 0.5, 0.14, 0.26) },
        { geo: geo.box, matrix: M4(-hf - 0.12, 0.06, 0, 0, 0, 0, 0.26, 0.14, hf * 2) },
        { geo: geo.box, matrix: M4(hf + 0.12, 0.06, 0, 0, 0, 0, 0.26, 0.14, hf * 2) },
      ]), M(0x4a3018)));
      const panels = [];
      for (const s of [-1, 1]) {
        const pv = new THREE.Group(); pv.position.set(s * hf, 0.1, 0); const pm = new THREE.Group(); pm.position.x = -s * hf / 2; pv.add(pm);
        // panel board + planks + knob were 6 meshes; the planks and the knob
        // now share the panel wood (same brown — the planks were a shade
        // lighter, the knob grey) and merge into one mesh. The pivot still
        // swings the whole panel, animation unchanged.
        pm.add(new THREE.Mesh(mergeParts([
          { geo: geo.box, matrix: M4(0, 0, 0, 0, 0, 0, hf, 0.12, hf * 2) },
          ...[0, 1, 2, 3].map((i) => ({ geo: geo.box, matrix: M4(0, 0.07, (i - 1.5) * hf * 0.5, 0, 0, 0, hf - 0.1, 0.02, 0.06) })),
          { geo: geo.cyl, matrix: M4(0, 0.09, 0, 0, 0, 0, 0.14, 0.04, 0.14) },
        ]), wood));
        g.add(pv); panels.push(pv);
      }
      const tape = mesh(geo.box, new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: 0 }), 0, 0.2, 0, hf * 2 + 0.7, 0.05, hf * 2 + 0.7); tape.visible = false; g.add(tape);
      this.dyn.add(g); this.doorMesh.push({ g, panels, tape, d });
    }
    // mud patches: all patches share 3 InstancedMeshes (discs, rims, blobs)
    // instead of 9 meshes per patch. All patches have the same radius (3.2).
    if (m.muds.length) {
      const mudDisc = new THREE.InstancedMesh(new THREE.CircleGeometry(3.2, 28), new THREE.MeshLambertMaterial({ color: 0x5a3a20 }), m.muds.length);
      const mudRing = new THREE.InstancedMesh(new THREE.RingGeometry(3.2 - 0.4, 3.2, 28), new THREE.MeshLambertMaterial({ color: 0x3e2812 }), m.muds.length);
      const mudBlob = new THREE.InstancedMesh(geo.sphere, M(0x7a5230), m.muds.length * 7);
      const dummy = new THREE.Object3D();
      m.muds.forEach((mu, j) => {
        dummy.position.set(mu.x, 0.03, mu.z); dummy.rotation.set(-Math.PI / 2, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); mudDisc.setMatrixAt(j, dummy.matrix);
        dummy.position.set(mu.x, 0.035, mu.z); dummy.updateMatrix(); mudRing.setMatrixAt(j, dummy.matrix);
        for (let i = 0; i < 7; i++) {
          const a = i * 2.4; const f = (i % 3) / 3 + 0.4;
          dummy.position.set(mu.x + Math.cos(a) * mu.r * 0.6 * f, 0.05, mu.z + Math.sin(a) * mu.r * 0.6 * f);
          dummy.rotation.set(0, 0, 0); dummy.scale.set(0.7, 0.18, 0.7); dummy.updateMatrix(); mudBlob.setMatrixAt(j * 7 + i, dummy.matrix);
        }
      });
      mudDisc.instanceMatrix.needsUpdate = true; mudRing.instanceMatrix.needsUpdate = true; mudBlob.instanceMatrix.needsUpdate = true;
      this.dyn.add(mudDisc, mudRing, mudBlob);
      this.mudMesh = [mudDisc, mudRing, mudBlob];
    }
    this.chev = chevTex('#ffffff');
  }

  _boulderMesh(bo) {
    let o = this.bouldMesh.get(bo.id);
    if (!o) {
      const g = new THREE.Group(); const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 1), new THREE.MeshLambertMaterial({ color: 0x8a8478, flatShading: true })); g.add(rock);
      const lane = mesh(geo.box, new THREE.MeshBasicMaterial({ map: null, color: 0xff3a2a, transparent: true, opacity: 0.3, depthWrite: false }), 0, 0.05, 0, PITCH.hw * 2 + 2, 0.02, 2.6);
      const ch = this.chev.clone(); ch.needsUpdate = true; ch.repeat.set(10, 1);
      const arrows = mesh(new THREE.PlaneGeometry(PITCH.hw * 2 + 2, 2.2), new THREE.MeshBasicMaterial({ map: ch, transparent: true, opacity: 0.8, color: 0xffe04a, depthWrite: false }), 0, 0.08, 0); arrows.rotation.x = -Math.PI / 2; if (bo.dir < 0) arrows.rotation.z = Math.PI;
      const wrap = new THREE.Group(); wrap.add(lane, arrows, g); this.dyn.add(wrap);
      o = { wrap, rock: g, lane, arrows, ch }; this.bouldMesh.set(bo.id, o);
    }
    return o;
  }

  // ---- layout, input
  _resize() {
    const r = this.el.getBoundingClientRect(); this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100; this.root.style.setProperty('--u', `${this.u}px`);
    this.renderer.setSize(this.cw, this.ch, false); this.camera.aspect = this.cw / this.ch; this.camera.fov = this.cw < this.ch ? 50 : 42; this.camera.updateProjectionMatrix();
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this.root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || this.mode !== 'play' || this.paused || this.stick) return;
      this.stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, z: 0, fixed: false };
      // the video has a fixed joystick at the bottom-left: a touch that starts on it uses its centre; anywhere else floats
      if (this.baseEl) { const r = this.baseEl.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (Math.hypot(e.clientX - cx, e.clientY - cy) < r.width * 0.75) { this.stick.ox = cx; this.stick.oy = cy; this.stick.fixed = true; } }
      this._stickUi(true, e);
    });
    this.root.addEventListener('pointermove', (e) => {
      const s = this.stick; if (!s || s.id !== e.pointerId) return;
      const R = this.u * 9; let dx = e.clientX - s.ox, dy = e.clientY - s.oy; const l = Math.hypot(dx, dy);
      if (l > R * 1.6) { s.ox += dx / l * (l - R * 1.6); s.oy += dy / l * (l - R * 1.6); dx = e.clientX - s.ox; dy = e.clientY - s.oy; }
      const m = Math.min(1, Math.hypot(dx, dy) / R); const dead = Math.hypot(dx, dy) < this.u * 1.2;
      const ll = Math.hypot(dx, dy) || 1; s.x = dead ? 0 : dx / ll * m; s.z = dead ? 0 : dy / ll * m; this._stickUi(true, e);
    });
    const end = (e) => { if (this.stick && this.stick.id === e.pointerId) { this.stick = null; this._stickUi(false); } };
    this.root.addEventListener('pointerup', end); this.root.addEventListener('pointercancel', end);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (this.mode !== 'play') return;
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ', 'w', 'a', 's', 'd'].includes(k)) e.preventDefault();
      if (k === ' ' || k === 'shift') { if (!this.paused && this.m) this.m.pressDash(); return; }
      if (k === 'p' || k === 'escape') { this.togglePause(); return; }
      this.keys.add(k);
    };
    this._onKeyUp = (e) => this.keys.delete(e.key.toLowerCase());
    window.addEventListener('keydown', this._onKey); window.addEventListener('keyup', this._onKeyUp);
    this._onVis = () => { if (document.hidden) { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); } else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _stickUi(on, e) {
    if (!this.stickEl) return;
    if (!on) { this.stickEl.style.display = 'none'; if (this.baseKnob) this.baseKnob.style.transform = ''; return; }
    const r = this.root.getBoundingClientRect(); const s = this.stick;
    if (s.fixed && this.baseKnob) { this.stickEl.style.display = 'none'; const R = this.u * 9; this.baseKnob.style.transform = `translate(${s.x * R}px,${s.z * R}px)`; return; }
    this.stickEl.style.display = 'block'; this.stickEl.style.left = `${s.ox - r.left}px`; this.stickEl.style.top = `${s.oy - r.top}px`;
    const R = this.u * 9; this.knobEl.style.transform = `translate(${s.x * R}px,${s.z * R}px)`;
    void e;
  }

  _readInput() {
    const m = this.m; let x = 0, z = 0;
    const K = this.keys;
    if (K.has('arrowleft') || K.has('a')) x -= 1; if (K.has('arrowright') || K.has('d')) x += 1; if (K.has('arrowup') || K.has('w')) z -= 1; if (K.has('arrowdown') || K.has('s')) z += 1;
    if (x || z) { const l = Math.hypot(x, z); x /= l; z /= l; } else if (this.stick) { x = this.stick.x; z = this.stick.z; }
    m.input.x = x; m.input.z = z;
  }

  // ---- screens
  _clear() { this.layer.replaceChildren(); this.hudEls = null; this.stickEl = null; }
  _soundPill() { const pill = h('button', { class: 'bk-soundpill', onclick: () => this.sound.unlock() }, I.t('tapSound')); this.layer.append(pill); const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); }; tick(); }
  hint(text, ms = 2200) { if (!this.hintEl) return; this.hintEl.textContent = text; this.hintEl.classList.add('show'); clearTimeout(this._ht); this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms); }
  _persist() { this.post({ type: 'save', save: this.save }); }
  _tap(fn) { return () => { this.sound.play('tap'); fn(); }; }

  _demo() {
    this.real = false; this.m = new Match({ round: Math.floor(Math.random() * ROUNDS.length), diff: 'normal', seed: (Date.now() & 0xffff) + 1, autoPlayer: true, age: this.age });
    this.m.knights.forEach((k) => { k.human = false; });
    this._look(this.m.cfg.look); this._setupEntities();
  }

  showMenu() {
    this.mode = 'menu'; this.paused = false; this._clear(); this.sound.setMode('menu'); this.dyn.visible = true; if (this.preview) this.preview.visible = false;
    this._demo();
    const next = Math.min(this.save.unlocked - 1, ROUNDS.length - 1);
    this.layer.append(h('div', { class: 'bk-dim bk-clear' }, h('div', { class: 'bk-card' }, h('div', { class: 'bk-logo' }, '🛢️ ', I.t('title'), ' ⚔️'),
      h('div', { class: 'bk-coins' }, `🪙 ${I.num(this.save.coins)}`),
      h('div', { class: 'bk-menu' },
        h('button', { class: 'bk-btn', onclick: this._tap(() => this.start(next)) }, '▶ ', I.t('play')),
        h('button', { class: 'bk-btn dark', onclick: this._tap(() => this.showRounds()) }, '🏆 ', I.t('rounds')),
        h('button', { class: 'bk-btn dark', onclick: this._tap(() => this.showShop()) }, '🛡️ ', I.t('knights')),
        h('button', { class: 'bk-btn dark', onclick: this._tap(() => this.showSettings()) }, '⚙️ ', I.t('settings')),
        h('button', { class: 'bk-btn alt', onclick: () => this.post({ type: 'exit' }) }, I.t('quit'))))));
    this._soundPill();
  }

  showRounds() {
    this._clear(); const ar = I.getLang() !== 'en';
    const cards = ROUNDS.map((r, i) => {
      const lock = i + 1 > this.save.unlocked; const st = this.save.stars[i] || 0;
      return h('button', { class: `bk-lv${lock ? ' lock' : ''}${r.final ? ' fin' : ''}`, onclick: () => { if (lock) { this.hint(I.t('locked')); return; } this.sound.play('tap'); this.start(i); } },
        h('i', {}, lock ? '🔒' : r.final ? '👑' : I.num(i + 1)), h('span', { class: 'bk-lvn' }, ar ? r.ar : r.en), h('span', {}, '★'.repeat(st) + '☆'.repeat(3 - st)));
    });
    this.layer.append(h('div', { class: 'bk-dim' }, h('div', { class: 'bk-card' }, h('div', { class: 'bk-title' }, '🏆 ', I.t('rounds')), h('div', { class: 'bk-lvs' }, cards), h('button', { class: 'bk-btn dark', onclick: this._tap(() => this.showMenu()) }, I.t('back')))));
    this.hintEl = h('div', { class: 'bk-hint' }); this.layer.append(this.hintEl); this._soundPill();
  }

  showSettings() {
    this._clear();
    const snd = h('button', { class: 'bk-btn', onclick: () => { this.save.muted = !this.save.muted; this.sound.setMuted(this.save.muted); this.voice.setMuted(this.save.muted); this._persist(); snd.textContent = `${this.save.muted ? '🔇' : '🔊'} ${I.t('sound')}`; this.sound.play('tap'); } }, `${this.save.muted ? '🔇' : '🔊'} ${I.t('sound')}`);
    const dbtn = (id) => h('button', { class: `bk-seg${this.save.diff === id ? ' on' : ''}`, onclick: () => { this.save.diff = id; this._persist(); this.showSettings(); } }, I.t(id));
    this.layer.append(h('div', { class: 'bk-dim' }, h('div', { class: 'bk-card' }, h('div', { class: 'bk-title' }, '⚙️ ', I.t('settings')), snd,
      h('div', { class: 'bk-small' }, I.t('diff')), h('div', { class: 'bk-segs' }, dbtn('easy'), dbtn('normal'), dbtn('hard')),
      h('div', { class: 'bk-small' }, I.t('how')), h('div', { class: 'bk-small' }, I.t('how2')), h('button', { class: 'bk-btn dark', onclick: this._tap(() => this.showMenu()) }, I.t('back')))));
  }

  showShop(tab = 'color') {
    this.mode = 'shop'; this._clear(); this.dyn.visible = false; this._ensurePreview();
    const ar = I.getLang() !== 'en';
    const coins = h('div', { class: 'bk-coins' }, `🪙 ${I.num(this.save.coins)}`);
    const list = tab === 'color' ? COLORS : HELMETS; const owned = tab === 'color' ? this.save.owned.colors : this.save.owned.helmets; const cur = tab === 'color' ? this.save.color : this.save.helmet;
    const items = list.map((it) => {
      const own = owned.includes(it.id); const on = cur === it.id;
      const sw = tab === 'color' ? h('span', { class: 'bk-sw', style: `background:#${it.hex.toString(16).padStart(6, '0')}` }) : h('span', { class: 'bk-sw hm' }, { bucket: '🪖', plume: '🪶', crest: '🏛️', horns: '🐂', jester: '🤡', crown: '👑' }[it.id]);
      return h('button', { class: `bk-item${on ? ' on' : ''}${own ? '' : ' buy'}`, onclick: () => {
        if (own) { equip(this.save, tab, it.id); this.sound.play('tap'); } else { const r = buy(this.save, tab, it.id); if (!r.ok) { this.hint(I.t('notEnough')); this.sound.play('warn'); return; } equip(this.save, tab, it.id); this.sound.play('coin'); }
        this._persist(); this._previewRebuild(); this.showShop(tab);
      } }, sw, h('span', {}, tab === 'color' ? (ar ? it.ar : it.en) : (ar ? it.ar : it.en)), h('small', {}, on ? `✓ ${I.t('equipped')}` : own ? '' : `🪙 ${I.num(it.price)}`));
    });
    this.layer.append(h('div', { class: 'bk-dim bk-bottom' }, h('div', { class: 'bk-card wide' }, coins,
      h('div', { class: 'bk-segs' }, h('button', { class: `bk-seg${tab === 'color' ? ' on' : ''}`, onclick: () => this.showShop('color') }, I.t('colors')), h('button', { class: `bk-seg${tab === 'helmet' ? ' on' : ''}`, onclick: () => this.showShop('helmet') }, I.t('helmets'))),
      h('div', { class: 'bk-items' }, items), h('button', { class: 'bk-btn dark', onclick: this._tap(() => this.showMenu()) }, I.t('back')))));
    this.hintEl = h('div', { class: 'bk-hint', style: 'top:calc(var(--u)*12)' }); this.layer.append(this.hintEl); this._soundPill();
  }
  _ensurePreview() {
    if (!this.preview) { this.preview = new THREE.Group(); this.scene.add(this.preview); }
    this._previewRebuild(); this.preview.visible = true;
  }
  _previewRebuild() {
    for (const c of [...this.preview.children]) this.preview.remove(c);
    const pc = (COLORS.find((c) => c.id === this.save.color) || COLORS[0]).hex; const k = makeKnight(pc, this.save.helmet, false); k.scale.setScalar(1.1); this.preview.add(k); this.previewKnight = k;
    const pod = mesh(geo.cyl, M(0x8a5a2e), 0, -0.1, 0, 5, 0.3, 5); this.preview.add(pod);
  }

  start(i) {
    this.round = i; this.real = true;
    this._fair(i);
    this.m = new Match({ round: i, diff: this.save.diff, seed: (Date.now() & 0xffff) + 1, age: this.age });
    this._look(this.m.cfg.look); this.dyn.visible = true; if (this.preview) this.preview.visible = false;
    this._setupEntities(); this.mode = 'play'; this.paused = false; this.over = false; this.overT = 0; this.stick = null; this.keys.clear(); this.cheer = 0; this.lastScore = [0, 0];
    this._clear(); this.sound.setMode('play');
    this._hud();
    this.camSnap = true;
    const ar = I.getLang() !== 'en'; const r = this.m.cfg;
    // the video opens with a plaque: MATCH n, the match name, FIRST TO 2; the clock starts after it
    this.introT = 1.9;
    this.introEl = h('div', { class: 'bk-intro' }, h('div', { class: 'bk-plaque' },
      h('div', { class: 'bk-ribbon' }, `${I.t('match')} ${I.num(i + 1)}`), h('div', { class: 'bk-mname' }, ar ? r.ar : r.en), h('div', { class: 'bk-first' }, I.t('first'))));
    this.layer.append(this.introEl);
  }

  _hud() {
    const pause = h('button', { class: 'bk-round', 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.scoreA = h('b', {}, '0'); this.scoreB = h('b', {}, '0'); this.timeEl = h('span', { class: 'bk-time' }, I.t('firstTo'));
    const shield = (c, ico) => h('i', { class: 'bk-shield', style: `--c:#${c.toString(16).padStart(6, '0')}` }, ico);
    const board = h('div', { class: 'bk-board' }, h('div', { class: 'bk-score' }, shield(this.playerColor, '🏰'), this.scoreA, h('em', {}, '-'), this.scoreB, shield(RIVAL_COLOR, '☀')), this.timeEl);
    this.matchBadge = h('div', { class: 'bk-mbadge' }, h('small', {}, I.t('match')), h('b', {}, I.num(this.round + 1)));
    this.baseKnob = h('div', { class: 'bk-bknob' }); this.baseEl = h('div', { class: 'bk-base' }, this.baseKnob);
    this.dashFill = h('div', { class: 'bk-dashfill' });
    this.dashBtn = h('button', { class: 'bk-dash', 'aria-label': I.t('dash'), onpointerdown: (e) => { e.preventDefault(); if (this.m && !this.paused) this.m.pressDash(); } }, this.dashFill, h('span', {}, '🛡️'), h('small', {}, I.t('dash')));
    this.knobEl = h('div', { class: 'bk-knob' }); this.stickEl = h('div', { class: 'bk-stick' }, this.knobEl);
    this.bannerEl = h('div', { class: 'bk-banner' }); this.hintEl = h('div', { class: 'bk-hint', style: 'top:calc(var(--u)*22)' });
    this.layer.append(h('div', { class: 'bk-top', style: 'direction:ltr' }, this.matchBadge, board, pause), this.baseEl, this.stickEl, this.dashBtn, this.bannerEl, this.hintEl);
    this._soundPill();
  }

  _banner(big, small, ms = 1800, color = '#ffd23a', ribbon = false) {
    const b = this.bannerEl; if (!b) return; b.replaceChildren(...[h('div', { class: ribbon ? 'bk-goalrib' : 'bk-bigtxt', style: ribbon ? '' : `color:${color}` }, big), small ? h('div', { class: 'bk-subtxt' }, small) : null].filter(Boolean));
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show'); clearTimeout(this._bt); this._bt = setTimeout(() => b.classList.remove('show'), ms);
  }

  togglePause() {
    if (this.mode !== 'play' || this.over) return;
    this.paused = !this.paused;
    if (this.paused) {
      this.pauseEl = h('div', { class: 'bk-dim' }, h('div', { class: 'bk-card' }, h('div', { class: 'bk-title' }, I.t('paused')),
        h('button', { class: 'bk-btn', onclick: () => this.togglePause() }, '▶ ', I.t('resume')), h('button', { class: 'bk-btn dark', onclick: () => { this.sound.play('tap'); this.start(this.round); } }, '🔄 ', I.t('restart')), h('button', { class: 'bk-btn dark', onclick: () => { this.sound.play('tap'); this.showMenu(); } }, '🏠 ', I.t('home'))));
      this.layer.append(this.pauseEl);
    } else if (this.pauseEl) { this.pauseEl.remove(); this.pauseEl = null; }
  }

  _results(res) {
    const ar = I.getLang() !== 'en'; this.over = true;
    const before = this.save.stars[this.round] || 0;
    applyResult(this.save, this.round, res); this._persist();
    this.sound.play(res.win ? 'win' : 'lose'); if (!res.draw) this.voice.say(res.win ? 'win' : 'lose'); this.sound.setMode(null);
    const stars = h('div', { class: 'bk-stars' }, [1, 2, 3].map((n) => h('span', { class: n <= res.stars ? '' : 'off', style: `animation-delay:${n * 0.25}s` }, '⭐')));
    const final = this.round === ROUNDS.length - 1;
    void before; void ar;
    this.layer.append(h('div', { class: 'bk-dim' }, h('div', { class: 'bk-card res' },
      h('div', { class: 'bk-logo', style: `color:${res.win ? '#ffd23a' : res.draw ? '#bcd' : '#ff8a6a'}` }, res.win ? I.t('victory') : res.draw ? I.t('draw') : I.t('lose')),
      h('div', { class: 'bk-bigscore' }, `${I.num(res.goals[0])} - ${I.num(res.goals[1])}`), stars,
      h('div', { class: 'bk-small' }, `${I.t('earned')} 🪙 ${I.num(res.coins)}`, res.win ? ` · ${I.t(this.age && this.gender === 'girl' ? 'win_f' : 'win_m')}` : ''),
      res.win && !final ? h('button', { class: 'bk-btn', onclick: () => { this.sound.play('tap'); this.start(this.round + 1); } }, '▶ ', I.t('next')) : null,
      h('button', { class: res.win ? 'bk-btn alt' : 'bk-btn', onclick: () => { this.sound.play('tap'); this.start(this.round); } }, '🔄 ', I.t('restart')),
      h('button', { class: 'bk-btn dark', onclick: () => { this.sound.play('tap'); this.showRounds(); } }, '🏆 ', I.t('rounds')),
      h('button', { class: 'bk-btn dark', onclick: () => { this.sound.play('tap'); this.showMenu(); } }, '🏠 ', I.t('home')))));
    if (res.win) for (let i = 0; i < 40; i++) this.puff(this.camT.x + (Math.random() - 0.5) * 14, 8 + Math.random() * 5, this.camT.z - 6 + Math.random() * 6, 1, [0xffd23a, 0xff5a8a, 0x5ae8ff, 0x7af07a][i % 4], 2, -3, 0.5);
  }

  // ---- events, frame
  _events(evs) {
    const m = this.m; const live = this.real;
    for (const e of evs) {
      const k = e.id !== undefined && m.knights[e.id];
      switch (e.type) {
        case 'count': if (live) { this.sound.play('count'); if (e.n >= 3) this.voice.say('count'); this._banner(I.num(e.n), I.t('ready'), 900, '#fff'); } break;
        case 'go': if (live) { this.sound.play('go'); this.voice.say('go'); this.sound.play('whistle'); this._banner(I.t('go'), '', 900, '#7af07a'); if (m.kickoffs === 1) this.hint(I.t('tip'), 3600); } break;
        case 'dash': if (k) { this.puff(k.x, 0.3, k.z, 8, 0xe8d8b0, 2.5); if (live) this.sound.play('dash'); } break;
        case 'barrelHit': { const b = m.barrel; this.puff(b.x, 0.8, b.z, 5 + Math.round(e.power * 10), e.dash ? 0xffe9a0 : 0xe8d8b0, 3 + e.power * 4); if (live) { this.sound.play('thud', e.power); if (e.dash) this.sound.play('clang'); if (e.dash && e.power > 0.5) this.voice.say('trick'); } if (e.power > 0.5) this.shakeT = Math.max(this.shakeT, 0.25 + e.power * 0.2); break; }
        case 'fence': if (live) this.sound.play('fence', e.power); break;
        case 'stun': if (k) { this.puff(k.x, 1.8, k.z, 14, 0xffe04a, 4, -4, 2); if (live) this.sound.play('stun'); } break;
        case 'clash': if (live) this.sound.play('clang'); break;
        case 'clang': if (live) this.sound.play('clang'); break;
        case 'doorWarn': if (live) this.sound.play('creak'); break;
        case 'doorOpen': if (live) this.sound.play('dooropen'); break;
        case 'fall': if (k) { this.puff(k.x, 0.4, k.z, 12, 0x6a4a2a, 3); if (live) this.sound.play('doorfall'); } break;
        case 'boulderWarn': if (live) { this.sound.play('warn'); this.voice.say('near'); } break;
        case 'boulderGo': if (live) this.sound.play('rumble'); break;
        case 'goal': {
          this.cheer = 3; this.goalTeam = e.team; this.shakeT = 0.5;
          if (live) { this.sound.play(e.team === 0 ? 'goal' : 'conceded'); this.voice.say(e.team === 0 ? 'win' : 'bump'); if (e.team !== 0) this.sound.swell(0.07, 1.6); this._banner(I.t('goal'), '', 2300, e.team === 0 ? '#ffd23a' : '#ff8a8a', true); }
          const gz = e.team === 0 ? -PITCH.hl : PITCH.hl; for (let i = 0; i < 70; i++) this.puff((Math.random() - 0.5) * 10, 1 + Math.random() * 3, gz + (e.team === 0 ? 1 : -1) * Math.random() * 3, 1, [0xffd23a, 0xff5a8a, 0x5ae8ff, 0x7af07a, 0xffffff][i % 5], 5, -4, 3);
          break;
        }
        case 'over': if (live) { this.over = true; this.overT = 1.2; this.resEv = e.result; this.sound.play('whistle'); } break;
        default: break;
      }
    }
  }

  _frame() {
    const now = performance.now(); const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt;
    const m = this.m;
    if (m && this.dyn.visible) {
      if (this.mode === 'play' && !this.paused && this.introT > 0) { this.introT -= dt; if (this.introT <= 0 && this.introEl) { this.introEl.remove(); this.introEl = null; } }
      else if (this.mode === 'play' && !this.paused) { if (!this.over || this.overT > 0) { this._readInput(); this._events(m.step(dt)); } }
      else if (this.mode === 'menu') { this._events(m.step(dt)); if (m.phase === 'over') this._demo(); }
      if (this.mode === 'play' && this.over && this.resEv && !this.resShown) { this.overT -= dt; if (this.overT <= 0) { this.resShown = true; this._results(this.resEv); } }
      if (this.mode === 'play' && !this.over) this.resShown = false;
      if (this.mode === 'play') this._hudUpdate();
    }
    this.cheer = Math.max(0, this.cheer - dt); this.shakeT = Math.max(0, this.shakeT - dt);
    this._crowdTick -= dt; if (this._crowdTick <= 0) { this._crowdTick = 1 / 20; this._updateCrowd(this.clock, this.cheer); }
    for (const t of this.torches) if (t.visible) t.userData.fl.scale.set(0.55 + Math.sin(this.clock * 12 + t.position.z) * 0.08, 1.1 + Math.sin(this.clock * 9 + t.position.x) * 0.2, 0.55);
    this._render(dt);
  }

  _hudUpdate() {
    const m = this.m;
    if (this.scoreA.textContent !== String(m.score[0])) this.scoreA.textContent = I.num(m.score[0]);
    if (this.scoreB.textContent !== String(m.score[1])) this.scoreB.textContent = I.num(m.score[1]);
    const p = m.knights[0]; const f = clamp(1 - p.cd / (this.age <= 4 ? 1.1 : 1.5), 0, 1);
    this.dashFill.style.setProperty('--f', `${Math.round(f * 100)}%`); this.dashBtn.classList.toggle('ready', f >= 1);
  }

  _syncKnight(k, g, dt) {
    const u = g.userData; const sp = Math.hypot(k.vx, k.vz);
    g.position.set(k.x, 0, k.z);
    const faceA = Math.atan2(k.fx, k.fz); let d = faceA - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, dt * 14);
    u.phase += sp * dt * 1.7; const sw = Math.sin(u.phase) * Math.min(1, sp / 6);
    const stunned = k.stun > 0; const fell = !!k.fall && stunned;
    const celebrate = this.cheer > 0 && this.m.phase === 'goal'; const won = celebrate && k.team === this.goalTeam;
    let lean = k.dash > 0 ? 0.55 : Math.min(0.25, sp * 0.03);
    u.legL.rotation.x = sw * 0.9; u.legR.rotation.x = -sw * 0.9;
    u.armL.rotation.x = k.dash > 0 ? 0.9 : -sw * 0.8; u.armR.rotation.x = k.dash > 0 ? 0.9 : sw * 0.8;
    u.armL.rotation.z = 0; u.armR.rotation.z = 0;
    let by = Math.abs(sw) * 0.1 * Math.min(1, sp / 6); let rx = lean, rz = 0, sc = 1;
    if (won) { by = Math.abs(Math.sin(this.clock * 8 + k.id)) * 0.9; u.armL.rotation.x = u.armR.rotation.x = -2.8; u.armL.rotation.z = -0.3; u.armR.rotation.z = 0.3; rx = 0; }
    else if (celebrate) { rx = 0.35; u.armL.rotation.x = u.armR.rotation.x = 0.2; by = 0; }
    if (stunned && !fell) { const prog = 1 - k.stun / (k.stunDur || 1); const spin = Math.min(1, prog * 5); rx = -spin * 1.45 + Math.sin(this.clock * 20) * 0.04 * (1 - spin); rz = Math.sin(this.clock * 7) * 0.12 * spin; by = -0.15 * spin; u.legL.rotation.x = u.legR.rotation.x = 0.3; u.armL.rotation.x = u.armR.rotation.x = -1.6; if (prog < 0.2) rz = prog * 18; }
    if (fell) { const prog = 1 - k.stun / (k.stunDur || 1); sc = prog < 0.2 ? 1 - prog * 5 : prog > 0.85 ? (prog - 0.85) / 0.15 : 0.001; if (k.fall) g.position.set(k.fall.x + (k.x - k.fall.x), 0, k.z); }
    u.inner.rotation.x = rx; u.inner.rotation.z = rz; u.inner.position.y = by;
    g.scale.set(1, Math.max(0.001, sc), 1); u.shadow.scale.setScalar(Math.max(0.5, 1 - by * 0.4));
    u.stars.visible = stunned && !fell; if (u.stars.visible) u.stars.rotation.y = this.clock * 5;
    u.inner.visible = !(fell && sc < 0.01);
    if (u.marker) { u.marker.userData.arrow.position.y = 3.5 + Math.sin(this.clock * 6) * 0.2; u.marker.visible = !stunned; }
    if (k.mud && sp > 1 && Math.random() < dt * 8) this.puff(k.x, 0.2, k.z, 1, 0x6a4a2a, 1.2, -3);
  }

  _render(dt) {
    const m = this.m; const play = this.mode === 'play' || this.mode === 'menu';
    if (m && this.dyn.visible) {
      m.knights.forEach((k, i) => this._syncKnight(k, this.kMesh[i], dt));
      const b = m.barrel; const bm = this.barrelMesh; const u = bm.userData;
      bm.position.set(b.x, u.y, b.z); const sp = Math.hypot(b.vx, b.vz);
      if (sp > 0.8) { const ya = Math.atan2(b.vx, b.vz); let d = ya - u.yaw.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); u.yaw.rotation.y += d * Math.min(1, dt * 10); }
      u.roll.rotation.x += sp * dt / BARREL_R;
      this.barrelShadow.position.set(b.x, 0.03, b.z);
      if (sp > 7 && Math.random() < dt * 14) this.puff(b.x, 0.2, b.z, 1, 0xe8d8b0, 1.2, -1);
      for (const dm of this.doorMesh) {
        const d = dm.d; let open = d.state === 'open' ? 1 : 0; let shake = 0;
        if (d.state === 'open') open = Math.min(1, (2.4 - d.t) * 5) * Math.min(1, d.t * 3); // swing open, then close
        if (d.state === 'warn') { shake = Math.sin(this.clock * 40) * 0.04; open = 0; }
        dm.panels[0].rotation.z = open * 1.45 + shake; dm.panels[1].rotation.z = -open * 1.45 - shake;
        dm.tape.visible = d.state === 'warn'; dm.tape.material.opacity = d.state === 'warn' ? 0.35 + Math.sin(this.clock * 16) * 0.3 : 0; dm.tape.scale.y = 1;
      }
      const seen = new Set();
      for (const bo of m.boulders) {
        const o = this._boulderMesh(bo); seen.add(bo.id);
        o.wrap.position.set(0, 0, bo.z);
        if (bo.state === 'warn') { o.lane.material.opacity = 0.18 + (Math.sin(this.clock * 14) * 0.5 + 0.5) * 0.3; o.arrows.visible = true; o.ch.offset.x = -this.clock * 0.8 * bo.dir; o.rock.position.set(-bo.dir * (PITCH.hw + 1.4), 1.1, 0); o.rock.rotation.z += dt; }
        else { o.lane.material.opacity = 0.1; o.arrows.visible = false; o.rock.position.set(bo.x, 1.1, 0); o.rock.rotation.z -= bo.dir * dt * 10; o.rock.rotation.x += dt * 2; if (Math.random() < dt * 20) this.puff(bo.x, 0.3, bo.z, 1, 0xb8a888, 1.5, -2); }
      }
      for (const [id, o] of this.bouldMesh) if (!seen.has(id)) { this.dyn.remove(o.wrap); freeTree(o.wrap, { materials: false }); o.ch.dispose(); this.bouldMesh.delete(id); }
    }
    this._tickParticles(dt);
    this._camera(dt, play);
    this.renderer.render(this.scene, this.camera);
  }

  _camera(dt, play) {
    const cam = this.camera; const asp = this.cw / this.ch; const portrait = asp < 1;
    if (this.mode === 'shop' && this.preview) {
      this.preview.rotation.y += dt * 0.8; cam.position.set(0, 3, 13); cam.lookAt(0, portrait ? -1.2 : -1.8, 0); return;
    }
    const m = this.m; if (!m) return;
    const vf = (cam.fov * Math.PI) / 180; const hf = 2 * Math.atan(Math.tan(vf / 2) * asp);
    const needW = portrait ? 17 : 30; const needD = portrait ? 21 : 28;
    const L = Math.max(needW / 2 / Math.tan(hf / 2), needD / 2 / Math.tan(vf / 2) * 0.95);
    const pitch = 0.95; // radians above the horizon
    const b = m.barrel; const p = m.knights[0];
    let tx = lerp(b.x, p.x, this.real ? 0.35 : 0), tz = lerp(b.z, p.z, this.real ? 0.35 : 0);
    const lim = Math.max(0, PITCH.hl - 8); tz = clamp(tz, -lim, lim);
    const lx = Math.max(0, PITCH.hw - (portrait ? 3 : 5)); const slack = portrait ? 1 : 0.4; tx = clamp(tx * slack, -lx, lx);
    if (this.mode === 'menu') { tx = Math.sin(this.clock * 0.1) * 3; tz = Math.sin(this.clock * 0.15) * 8; }
    const k = this.camSnap ? 1 : Math.min(1, dt * 3.5); this.camSnap = false;
    this.camT.x = lerp(this.camT.x, tx, k); this.camT.z = lerp(this.camT.z, tz, k);
    const sh = this.shakeT > 0 ? this.shakeT * 0.35 : 0;
    cam.position.set(this.camT.x + (Math.random() - 0.5) * sh, Math.sin(pitch) * L, this.camT.z + Math.cos(pitch) * L + (Math.random() - 0.5) * sh);
    cam.lookAt(this.camT.x, 0, this.camT.z - 1);
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }
  dispose() {
    this.renderer.setAnimationLoop(null); this.sound.dispose(); this.voice.dispose(); document.removeEventListener('pointerdown', this._voiceArm, true); if (this.ro) this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis); window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKeyUp);
    this.renderer.dispose(); try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ } this.root.remove();
  }
}

const EXTRA_CSS = `
.bk-logo{font-size:calc(var(--u)*7.4)!important}
.bk-dim.bk-clear{background:rgba(30,15,5,.28)}
.bk-dim.bk-bottom{align-items:flex-end;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(20,10,0,.45))}
.bk-card.wide{width:calc(var(--u)*115);max-width:100%}
.bk-menu{display:flex;flex-direction:column;gap:calc(var(--u)*1.6);width:100%}
.bk-coins{font-weight:900;font-size:calc(var(--u)*4.4);background:rgba(0,0,0,.3);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*3.5)}
.bk-lv{border:calc(var(--u)*.45) solid #fff;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.2) calc(var(--u)*.6);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.3);background:linear-gradient(180deg,#e8a84a,#b8742a);box-shadow:0 calc(var(--u)*.6) 0 #6a3a10;min-height:calc(var(--u)*19);justify-content:center}
.bk-lv i{font-style:normal;font-size:calc(var(--u)*6)}.bk-lv .bk-lvn{font-size:calc(var(--u)*2.5);line-height:1.1;text-align:center}.bk-lv span:last-child{color:#ffe04a;font-size:calc(var(--u)*3)}
.bk-lv.fin{background:linear-gradient(180deg,#ffe04a,#d89a1a);color:#4a2a00}.bk-lv.fin span:last-child{color:#8a3a00}
.bk-lv.lock{filter:grayscale(1) brightness(.75)}
.bk-lvs{grid-template-columns:repeat(3,1fr)}
@media (orientation:landscape){.bk-lvs{grid-template-columns:repeat(5,1fr)}}
.bk-board{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);direction:ltr}
.bk-score{display:flex;align-items:center;gap:calc(var(--u)*1.6);background:linear-gradient(180deg,#5a3a1a,#2a1608);border:calc(var(--u)*.55) solid #ffd23a;border-radius:calc(var(--u)*4);padding:calc(var(--u)*.7) calc(var(--u)*3);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,0,0,.45)}
.bk-score b{font-size:calc(var(--u)*7.5);font-weight:900;color:#fff;min-width:calc(var(--u)*5);text-align:center;line-height:1}.bk-score em{font-style:normal;color:#ffd23a;font-size:calc(var(--u)*6);font-weight:900}
.bk-dot{display:block;width:calc(var(--u)*3.4);height:calc(var(--u)*3.4);border-radius:50%;border:calc(var(--u)*.4) solid #fff}
.bk-time{background:rgba(20,10,0,.72);color:#fff;font-weight:900;font-size:calc(var(--u)*4.4);border-radius:999px;padding:calc(var(--u)*.2) calc(var(--u)*3);border:calc(var(--u)*.3) solid #ffd23a}.bk-time.low{color:#ff8a6a;animation:bkpulse .6s infinite}
.bk-dash{position:absolute;right:max(calc(var(--u)*4),env(safe-area-inset-right));bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));width:calc(var(--u)*21);height:calc(var(--u)*21);border-radius:50%;border:calc(var(--u)*.9) solid #fff;font-family:inherit;color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#6a3a1a;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) rgba(0,0,0,.5);overflow:hidden;padding:0;pointer-events:auto;touch-action:none}
.bk-dashfill{position:absolute;inset:0;--f:100%;background:conic-gradient(#ffb02a var(--f),rgba(40,20,5,.85) 0)}
.bk-dash span,.bk-dash small{position:relative}.bk-dash span{font-size:calc(var(--u)*8)}.bk-dash small{font-size:calc(var(--u)*3.2)}
.bk-dash.ready{animation:bkpulse 1s infinite;box-shadow:0 0 calc(var(--u)*3) #ffd23a}
.bk-stick{position:absolute;display:none;width:0;height:0;pointer-events:none}.bk-stick:before{content:'';position:absolute;left:calc(var(--u)*-14.4);top:calc(var(--u)*-14.4);width:calc(var(--u)*28.8);height:calc(var(--u)*28.8);border-radius:50%;border:calc(var(--u)*.6) solid rgba(255,255,255,.55);background:rgba(255,255,255,.12)}
.bk-knob{position:absolute;left:calc(var(--u)*-5);top:calc(var(--u)*-5);width:calc(var(--u)*10);height:calc(var(--u)*10);border-radius:50%;background:rgba(255,255,255,.7);box-shadow:0 0 calc(var(--u)*1.5) rgba(0,0,0,.4)}
.bk-banner{position:absolute;left:0;right:0;top:34%;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1);opacity:0;pointer-events:none;transform:scale(.6)}
.bk-banner.show{animation:bkpop 2s ease-out forwards}
.bk-bigtxt{font-size:calc(var(--u)*17);font-weight:900;-webkit-text-stroke:calc(var(--u)*1) rgba(40,15,0,.95);paint-order:stroke fill;text-shadow:0 calc(var(--u)*1) calc(var(--u)*2) rgba(0,0,0,.4);line-height:1}
.bk-subtxt{font-size:calc(var(--u)*6);font-weight:900;color:#fff;background:rgba(30,15,0,.6);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*4)}
@keyframes bkpop{0%{opacity:0;transform:scale(.5)}12%{opacity:1;transform:scale(1.12)}22%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1)}}
@keyframes bkpulse{50%{transform:scale(1.07)}}
.bk-card.res{gap:calc(var(--u)*1.2)}.bk-stars{direction:ltr}
@media (orientation:landscape){.bk-card.res{display:grid;grid-template-columns:1fr 1fr;width:calc(var(--u)*130);align-items:center}.bk-card.res>.bk-logo,.bk-card.res>.bk-bigscore,.bk-card.res>.bk-stars,.bk-card.res>.bk-small{grid-column:1/3}.bk-card.res .bk-btn{min-height:calc(var(--u)*9);font-size:calc(var(--u)*4)}.bk-card.res .bk-bigscore{font-size:calc(var(--u)*8)}.bk-card.res .bk-stars{font-size:calc(var(--u)*7)}.bk-card.res .bk-logo{font-size:calc(var(--u)*6)!important}}
.bk-top{align-items:flex-start}
.bk-mbadge{width:calc(var(--u)*10);height:calc(var(--u)*11);background:linear-gradient(180deg,#6a6a70,#34343a);border:calc(var(--u)*.5) solid #d8b45a;border-radius:calc(var(--u)*1.6) calc(var(--u)*1.6) calc(var(--u)*5) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900;line-height:1}.bk-mbadge small{font-size:calc(var(--u)*2.1)}.bk-mbadge b{font-size:calc(var(--u)*5)}
.bk-shield{width:calc(var(--u)*7);height:calc(var(--u)*8);margin:calc(var(--u)*-1.6) 0;background:linear-gradient(180deg,var(--c),#0006);border:calc(var(--u)*.5) solid #e8c860;border-radius:calc(var(--u)*1.2) calc(var(--u)*1.2) calc(var(--u)*4) calc(var(--u)*4);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:calc(var(--u)*4.2);color:#fff}
.bk-score{border-color:#2a8a6a;background:linear-gradient(180deg,#1f6a52,#0f3a2c);padding:calc(var(--u)*.5) calc(var(--u)*2)}
.bk-score b{font-size:calc(var(--u)*6.4)}
.bk-time{font-size:calc(var(--u)*3.4);padding:0 calc(var(--u)*2.6);background:linear-gradient(180deg,#5a5a60,#2e2e34);border-color:#d8b45a}
.bk-intro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;background:rgba(10,6,4,.35);animation:bkfade 1.9s linear forwards}
@keyframes bkfade{0%{opacity:0}8%{opacity:1}86%{opacity:1}100%{opacity:0}}
.bk-plaque{background:linear-gradient(180deg,#3a3a40,#1c1c22);border:calc(var(--u)*.9) solid #d8a840;border-radius:calc(var(--u)*3);padding:calc(var(--u)*5) calc(var(--u)*8);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2.6);min-width:calc(var(--u)*60);box-shadow:0 0 calc(var(--u)*3) #000a}
.bk-ribbon{background:linear-gradient(180deg,#2aa86a,#127a48);color:#fff;font-weight:900;font-size:calc(var(--u)*5.6);padding:calc(var(--u)*.8) calc(var(--u)*6);border-radius:calc(var(--u)*1);border:calc(var(--u)*.4) solid #e8c860;margin-top:calc(var(--u)*-9)}
.bk-mname{color:#fff;font-weight:900;font-size:calc(var(--u)*7.4);text-align:center;line-height:1.15;text-shadow:0 calc(var(--u)*.6) 0 #000}
.bk-first{background:linear-gradient(180deg,#fff,#d9d3c4);color:#2a2a2a;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*.7) calc(var(--u)*6);border-radius:999px;border:calc(var(--u)*.4) solid #b89040}
.bk-goalrib{background:linear-gradient(180deg,#2aa86a,#127a48);color:#fff;font-weight:900;font-size:calc(var(--u)*13);padding:calc(var(--u)*1) calc(var(--u)*10);border:calc(var(--u)*.8) solid #e8c860;border-radius:calc(var(--u)*1.6);text-shadow:0 calc(var(--u)*.8) 0 #0a4a2a;box-shadow:0 calc(var(--u)*1) calc(var(--u)*2) #0008;line-height:1.1}
.bk-hint{background:linear-gradient(180deg,#f2eee0,#d8d2bc)!important;color:#2a2418!important;border:calc(var(--u)*.4) solid #7a6a40;font-weight:900;border-radius:calc(var(--u)*3)!important}
.bk-base{position:absolute;left:max(calc(var(--u)*4),env(safe-area-inset-left));bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));width:calc(var(--u)*24);height:calc(var(--u)*24);border-radius:50%;border:calc(var(--u)*1.1) solid #d8b45a;background:radial-gradient(circle,#5a7a62,#2f4a3a);opacity:.9;pointer-events:none;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) #0007}
.bk-bknob{position:absolute;left:50%;top:50%;width:calc(var(--u)*10);height:calc(var(--u)*10);margin:calc(var(--u)*-5) 0 0 calc(var(--u)*-5);border-radius:50%;background:radial-gradient(circle at 35% 30%,#8af0b0,#1f9a64);border:calc(var(--u)*.6) solid #e8c860}
.bk-dash{background:radial-gradient(circle,#ff8a2a,#d03a08)!important;border-color:#e8c060!important}
.bk-dash:not(.ready){background:radial-gradient(circle,#6a7078,#383c42)!important}
.bk-dash .bk-dashfill{background:conic-gradient(#35e0b0 var(--f),rgba(0,0,0,.25) 0);-webkit-mask:radial-gradient(circle,transparent 66%,#000 68%);mask:radial-gradient(circle,transparent 66%,#000 68%)}
.bk-dash span{display:none}.bk-dash small{font-size:calc(var(--u)*5.4)!important;text-shadow:0 calc(var(--u)*.4) 0 #0007}
.bk-bigscore{font-size:calc(var(--u)*12);font-weight:900;color:#fff;direction:ltr}
.bk-stars{font-size:calc(var(--u)*11)}.bk-stars span{display:inline-block;animation:bkpop2 .5s both}.bk-stars .off{filter:grayscale(1);opacity:.3}
@keyframes bkpop2{from{transform:scale(0) rotate(-90deg)}to{transform:scale(1)}}
.bk-segs{display:flex;gap:calc(var(--u)*1.4);width:100%}.bk-seg{flex:1;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4);color:#fff;border:calc(var(--u)*.4) solid #fff;border-radius:999px;padding:calc(var(--u)*1.2);cursor:pointer;background:rgba(0,0,0,.3);min-height:calc(var(--u)*10)}.bk-seg.on{background:linear-gradient(180deg,#ffd23a,#e0951a);color:#4a2a00}
.bk-items{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);width:100%}
.bk-item{font-family:inherit;font-weight:900;color:#fff;border:calc(var(--u)*.4) solid rgba(255,255,255,.6);border-radius:calc(var(--u)*3);padding:calc(var(--u)*1) calc(var(--u)*.4);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.3);background:rgba(0,0,0,.28);font-size:calc(var(--u)*2.7);min-height:calc(var(--u)*17)}
.bk-item.on{border-color:#ffd23a;background:rgba(255,210,58,.25)}.bk-item small{font-size:calc(var(--u)*2.6);color:#ffe04a}
.bk-sw{width:calc(var(--u)*7.5);height:calc(var(--u)*7.5);border-radius:50%;border:calc(var(--u)*.5) solid #fff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5)}.bk-sw.hm{background:rgba(255,255,255,.15)}
@media (orientation:landscape){.bk-items{grid-template-columns:repeat(8,1fr)}.bk-card.wide{width:calc(var(--u)*150)}}
`;

const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.BarrelKnights = api;
export default api;
void KNIGHT_R; void HELMETS;
