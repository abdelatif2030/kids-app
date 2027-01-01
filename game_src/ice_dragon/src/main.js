// «تنين الجليد» — Ice Dragon. Entry: window.IceDragon.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A small hero explores an icy maze above turquoise water while a giant segmented dragon winds through the channels around it.
// Drag to walk; the hero fires by itself at nearby targets. Break numbered shrines for allies or the triple shot, push explosive
// barrels into the dragon's path to blast many segments at once, and break every armored segment to win. three.js, art and sound
// made in code. The hero is never hurt. No network, no ads, no tracking.
import { polish } from '../../cozy_kit/polish.js';
import { makeWater } from '../../cozy_kit/water.js';
import { freeTree } from '../../cozy_kit/free3d.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Hunt, LEVELS, AREA, LOOP, normalizeSave } from './sim.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { Child } from '../../cozy_kit/people3d.js';
import { S as ST, dragonHead, dragonSegment, crystalWalls, shrine, barrel, staff, snowfall, snowTexture, reliefTexture, mist } from './scene.js';

const DRAGON_CLIPS = { trick: 3, nitro: 2, charge: 2, win: 2, count: 1 };

// Per-hunt looks (Certification Sweep A): hunts used to share ONE scene — same sky, water, island and wall
// colours on all 6 levels; only the maze/serpent changed every two hunts. Each hunt now has its own
// code-drawn palette (sky/fog, water, island, maze walls, distant peaks), applied in start(). Colours only —
// no new files, no per-frame work (materials are recoloured once when a hunt starts).
const LEVEL_LOOKS = [
  { sky: 0x9ae8f8, water: 0x28c8d0, deep: 0x08484a, island: 0xe8fbff, top: 0xbfeaff, wall: 0xa8e8ff, cone: 0x8ec4e8 }, // 1 Snow Oasis — pale dawn (original look)
  { sky: 0x5fd0f2, water: 0x10a8c8, deep: 0x063a4a, island: 0xd0f4ff, top: 0x8fd8ff, wall: 0x74c4f4, cone: 0x5a9ad8 }, // 2 Turquoise Lake — bright noon blue
  { sky: 0x8fe8c8, water: 0x18b878, deep: 0x064a30, island: 0xe0fff0, top: 0xa2ecc2, wall: 0x84e2ae, cone: 0x5aae8a }, // 3 Oasis Dragon Lair — emerald
  { sky: 0xffc890, water: 0x2a9ab8, deep: 0x0a3a4a, island: 0xfff0d8, top: 0xffd2a0, wall: 0xf4c184, cone: 0xc8905a }, // 4 Oasis Bridge — warm sunset
  { sky: 0xb8a8f0, water: 0x4a6ac8, deep: 0x1a2450, island: 0xe8e0ff, top: 0xbcb0ee, wall: 0xa294e2, cone: 0x7a6ac0 }, // 5 Calm Oasis Lake — violet dusk
  { sky: 0x2a4a8a, water: 0x145a8a, deep: 0x081c38, island: 0xc8dcf8, top: 0x86aede, wall: 0x6490cc, cone: 0x46689e }, // 6 Heart of Mount Catherine — deep night blue
];

const S = {
  title: ['تنين الواحة', 'Oasis Dragon'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'], paused: ['استراحة', 'Paused'], resume: ['كمّل', 'Continue'],
  again: ['تاني', 'Again'], next: ['المرحلة الجاية', 'Next level'], level: ['المرحلة', 'Level'], how: ['اسحب عشان تمشي — النار أوتوماتيك. درع التنين الجليدي حابس مية الواحة: كسّر الدرع عشان تحرّر العين وتصاحب التنين! ادفع البراميل ناحية التنين!', 'Drag to walk: it fires by itself. The dragon\'s ice armour traps the oasis spring — crack the armour to free the water and befriend the dragon! Push barrels toward the dragon!'], how_f: ['اسحبي عشان تمشي — النار أوتوماتيك. درع التنين الجليدي حابس مية الواحة: كسّري الدرع عشان تحرّري العين وتصاحبي التنين! ادفعي البراميل ناحية التنين!', 'Drag to walk: it fires by itself. The dragon\'s ice armour traps the oasis spring — crack the armour to free the water and befriend the dragon! Push barrels toward the dragon!'],
  won: ['حرّرت الواحة! 🐉', 'You freed the oasis! 🐉'], left: ['أجزاء باقية', 'Segments left'], allies: ['حلفاء', 'Allies'], locked: ['خلّص المرحلة اللي قبلها', 'Finish the level before'],
  shrine: ['اكسر المعبد المرقّم عشان حليف أو ثلاثية!', 'Break a numbered shrine for an ally or triple shot!'], barrel: ['ادفع البرميل في طريق التنين!', 'Push the barrel into the dragon\'s path!'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'], win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'], time: ['الوقت', 'Time'],
};
const I = makeI18n(S);

class Sound extends SynthBase {
  play(n) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (n) {
      case 'shoot': this.tone('triangle', 700, t, 0.04, 0.03); break;
      case 'hit': this.tone('square', 220, t, 0.05, 0.04); break;
      case 'break': this.noise(t, 0.2, 0.12, 'bandpass', 900, 2); this.slide('triangle', 500, 150, t, 0.2, 0.08); break;
      case 'blast': this.noise(t, 0.6, 0.2, 'lowpass', 700); this.slide('sawtooth', 160, 40, t, 0.5, 0.12); break;
      case 'ally': [0, 4, 7, 12].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.07, 0.3, 0.12)); break;
      case 'triple': this.slide('sawtooth', 200, 900, t, 0.3, 0.07); [0, 7, 12].forEach((s, i) => this.tone('triangle', hz(79 + s), t + 0.3 + i * 0.06, 0.2, 0.1)); break;
      case 'roar': this.slide('sawtooth', 110, 70, t, 0.6, 0.08); break;
      case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.1, 0.6, 0.14)); break;
      case 'tap': this.tone('sine', 640, t, 0.06, 0.08); break;
      default: break;
    }
  }
  setMode(on) { if (!on) { this.setBed(null); this.setTune(null); return; } this.setBed('wind'); this.setTune({ tempo: 92, beats: 16, wave: 'triangle', vol: 0.09, notes: [[0, 62, 2], [2, 65, 1], [3, 69, 1], [4, 67, 2], [6, 65, 1], [7, 62, 1], [8, 60, 2], [10, 64, 1], [11, 67, 1], [12, 65, 2], [14, 62, 2], [0, 38, 4], [8, 36, 4]] }); }
}

const geo = { sphere: new THREE.SphereGeometry(0.5, 12, 8), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 12), box: new THREE.BoxGeometry(1, 1, 1), cone: new THREE.ConeGeometry(0.5, 1, 8) };
// shared scratch objects for the render loop — no per-frame allocations (Certification Sweep A tidy-up)
const _tmpMat = new THREE.Matrix4();
const _tmpVec = new THREE.Vector3();
const mats = new Map();
const M = (c, em = 0) => { const k = `${c}|${em}`; if (!mats.has(k)) mats.set(k, new THREE.MeshLambertMaterial({ color: c, emissive: em })); return mats.get(k); };
function mesh(g, m, x, y, z, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; }
// G4 perf: bake a list of transformed unit-geometry parts that share ONE material into a
// single mesh (the material instance is kept, so per-hunt recolouring still works).
function mergedMesh(unitGeo, material, parts) {
  if (!parts.length) return null;
  const geos = parts.map((p) => {
    let g = unitGeo.clone();
    if (g.index) g = g.toNonIndexed();
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), new THREE.Quaternion(), new THREE.Vector3(p.sx, p.sy, p.sz)));
    return g;
  });
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return merged ? new THREE.Mesh(merged, material) : null;
}
const texCache = new Map();
function labelTex(text, bg) {
  const k = `${text}|${bg}`;
  if (texCache.has(k)) return texCache.get(k);
  const c = document.createElement('canvas'); c.width = 192; c.height = 96;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.beginPath(); g.roundRect(4, 4, 184, 88, 22); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#fff'; g.font = '900 58px Tajawal, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 96, 52);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; texCache.set(k, t); return t;
}
function sprite(text, bg, s) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex(text, bg), transparent: true, depthTest: false })); sp.scale.set(2 * s, s, 1); sp.renderOrder = 10; return sp; }

function makeHero(color, base, girl, figure) {
  const g = new THREE.Group();
  const kid = new Child(g, { base, girl, figure, height: 2.8, coat: color, tint: color === 0x2a8ae8 ? 0xffffff : 0xc8ffd8 });
  const st = staff(color === 0x2a8ae8 ? 0x6af0ff : 0x7aff9a); st.position.set(0.75, 0, 0.1); g.add(st);
  g.userData.kid = kid;
  // a bright ring on the snow, so a small child always finds themself
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.02, 32), new THREE.MeshBasicMaterial({ color: color === 0x2a8ae8 ? 0xffd23a : 0x6aff9a, transparent: true, opacity: 0.9, depthWrite: false }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = 0.09; g.add(halo);
  return g;
}

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5; this.girl = config.gender === 'girl';
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: I.getLang(), girl: config.gender === 'girl', clips: DRAGON_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('id-style')) document.head.append(h('style', { id: 'id-style' }, css('id', '#4ab8e8', '#1a4a98', '#bfffff')));
    this.root = h('div', { class: 'id-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.layer = h('div', { class: 'id-layer' });
    this.mode = 'menu'; this.clock = 0; this.keys = new Set(); this.joy = null; this.fx = [];
    this._three();
    this.root.append(this.layer);
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { this.showMenu(); this.renderer.setAnimationLoop(() => this._frame()); });
  }

  async _fonts() { try { const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }

  _three() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.root.prepend(this.renderer.domElement);
    polish(this.renderer, { exposure: 0.78, saturation: 1.3, glow: 0.2, shadows: false, env: 0.25 });
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x9ae8f8);
    this.scene.fog = new THREE.Fog(0xbff4ff, 40, 120);
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.3, 300);
    this.scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x2a5a88, 1.15));
    const sun = new THREE.DirectionalLight(0xffd9a8, 2.3); sun.position.set(-20, 17, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 4, far: 70 }); sun.shadow.bias = -0.001; this.scene.add(sun);
    this.snow = snowfall(); this.scene.add(this.snow.points);
    // turquoise water and the ice island — dedicated materials so start() can recolour them per hunt
    this.matIsland = new THREE.MeshLambertMaterial({ color: 0xe8fbff });
    this.matTop = new THREE.MeshStandardMaterial({ color: 0xbfeaff, map: snowTexture(), roughness: 0.6, normalMap: reliefTexture(), normalScale: new THREE.Vector2(0.9, 0.9) });
    this.matCone = new THREE.MeshLambertMaterial({ color: 0xd8f4ff });
    this.mist = mist(); this.scene.add(this.mist.group);
    this.scene.add(mesh(geo.box, this.matIsland, 0, -0.1, 0, AREA * 2 + 1, 0.8, AREA * 2 + 1));
    const floor = mesh(geo.box, this.matTop, 0, 0.31, 0, AREA * 2, 0.04, AREA * 2); floor.receiveShadow = true; this.scene.add(floor);
    // a lumpy snow rim so the island's edge is not a sharp box
    const rim = []; for (let k = 0; k < 4; k++) for (let i = 0; i <= 22; i++) { const t = -AREA + (i / 22) * AREA * 2; const [x, z] = k === 0 ? [t, -AREA] : k === 1 ? [t, AREA] : k === 2 ? [-AREA, t] : [AREA, t]; const r = 0.8 + ((i * 7 + k * 3) % 5) * 0.14; rim.push({ x, y: 0.02, z, sx: r * 1.3, sy: r * 0.7, sz: r * 1.3 }); }
    const rimMesh = mergedMesh(geo.sphere, ST(0xffffff, { rough: 0.9 }), rim); if (rimMesh) this.scene.add(rimMesh);
    // maze walls are per-level (3 layouts) — built in start() into the dynamic group
    // G4: the 18 distant peaks share one material — bake them into ONE mesh (matCone recolours it per hunt)
    // snow mountains standing on their own ice floes, pines, drifting ice and ripples (every set is one merged mesh)
    const ring = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283 + 0.2; const r = 21 + (i % 3) * 3; return { x: Math.cos(a) * r, z: Math.sin(a) * r, h: 4.5 + (i % 4) * 1.3, w: 5 + (i % 3), i }; });
    const disc = new THREE.CylinderGeometry(0.5, 0.56, 1, 9);
    const floes = ring.map((m) => ({ x: m.x, y: -0.3, z: m.z, sx: m.w * 1.5, sy: 0.55, sz: m.w * 1.35 }));
    for (let i = 0; i < 34; i++) { const a = i * 2.399; const r = 10.5 + ((i * 7) % 17) * 0.8; const k = 0.5 + (i % 4) * 0.45; floes.push({ x: Math.cos(a) * r, y: -0.45, z: Math.sin(a) * r, sx: k * 1.6, sy: 0.25, sz: k }); }
    const pines = []; const trunks = [];
    for (const m of ring) for (let k = 0; k < 3; k++) { const x = m.x + (k - 1) * m.w * 0.42; const z = m.z + m.w * (0.44 - Math.abs(k - 1) * 0.08); const h = 1.3 + ((m.i + k) % 3) * 0.35; trunks.push({ x, y: 0.15, z, sx: 0.22, sy: 0.5, sz: 0.22 }); pines.push({ x, y: 0.3 + h * 0.5, z, sx: 0.95, sy: h, sz: 0.95 }, { x, y: 0.3 + h * 0.95, z, sx: 0.66, sy: h * 0.75, sz: 0.66 }); }
    for (const [g, mat, parts] of [
      [disc, this.matIsland, floes],
      [geo.cone, this.matCone, ring.map((m) => ({ x: m.x, y: m.h / 2, z: m.z, sx: m.w, sy: m.h, sz: m.w }))],
      [geo.cone, M(0xffffff, 0x303840), ring.map((m) => ({ x: m.x, y: m.h * 0.8, z: m.z, sx: m.w * 0.43, sy: m.h * 0.42, sz: m.w * 0.43 }))],
      [geo.cone, M(0x2f8a6a), pines],
      [geo.cyl, M(0x6a4a2a), trunks],
    ]) { const mm = mergedMesh(g, mat, parts); if (mm) this.scene.add(mm); }
    this.dynamic = new THREE.Group(); this.scene.add(this.dynamic);
    this.bulletMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 6, 4), new THREE.MeshBasicMaterial({ color: 0x7affff }), 200);
    this.bulletMesh.frustumCulled = false;
    this.scene.add(this.bulletMesh);
  }

  _resize() {
    const r = this.el.getBoundingClientRect(); this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight; this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
    this.renderer.setSize(this.cw, this.ch, false); this.camera.aspect = this.cw / this.ch; this.camera.fov = this.cw < this.ch ? 62 : 52; // sideways: shift the picture down so the dragon is not hidden behind the top bar
    if (this.cw > this.ch) this.camera.setViewOffset(this.cw, this.ch, 0, -this.ch * 0.1, this.cw, this.ch); else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this.root.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || this.mode !== 'play') return; this.root.setPointerCapture(e.pointerId); this.joy = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }; });
    this.root.addEventListener('pointermove', (e) => { if (this.joy && this.joy.id === e.pointerId) { this.joy.x = e.clientX; this.joy.y = e.clientY; } });
    const up = (e) => { if (this.joy && this.joy.id === e.pointerId) this.joy = null; };
    this.root.addEventListener('pointerup', up); this.root.addEventListener('pointercancel', up);
    this._onKey = (e) => { if (e.type === 'keydown') this.keys.add(e.key.toLowerCase()); else this.keys.delete(e.key.toLowerCase()); };
    window.addEventListener('keydown', this._onKey); window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _input() {
    let dx = 0; let dz = 0;
    if (this.joy) { const R = this.u * 9; dx = (this.joy.x - this.joy.x0) / R; dz = (this.joy.y - this.joy.y0) / R; const l = Math.hypot(dx, dz); if (l > 1) { dx /= l; dz /= l; } }
    const k = this.keys;
    if (k.has('arrowleft') || k.has('a')) dx -= 1; if (k.has('arrowright') || k.has('d')) dx += 1; if (k.has('arrowup') || k.has('w')) dz -= 1; if (k.has('arrowdown') || k.has('s')) dz += 1;
    return { dx, dz };
  }

  _soundPill() { const pill = h('button', { class: 'id-soundpill', onclick: () => this.sound.unlock() }, I.t('sound')); this.layer.append(pill); const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); }; tick(); }
  hint(text, ms = 3200) { if (!this.hintEl) return; this.hintEl.textContent = text; this.hintEl.classList.add('show'); clearTimeout(this._ht); this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms); }

  showMenu() {
    this.mode = 'menu'; this.run = null;
    this.layer.replaceChildren(); this.fxEls = []; this.sound.setMode(false);
    this._clearDyn();
    const ar = I.getLang() !== 'en';
    // held sideways, the levels sit two to a row so the list needs far less scrolling
    const wide = this.root.clientWidth > this.root.clientHeight;
    const cards = h('div', { style: `display:grid;grid-template-columns:repeat(${wide ? 2 : 1},1fr);gap:calc(var(--u)*1.6);width:100%` }, LEVELS.map((l, i) => {
      const lock = i + 1 > this.save.unlocked; const st = this.save.stars[i + 1] || 0;
      return h('button', { class: `id-btn${lock ? ' dark' : ''}`, style: wide ? 'min-width:0;border-radius:calc(var(--u)*4);padding-left:calc(var(--u)*1.5);padding-right:calc(var(--u)*1.5);font-size:calc(var(--u)*3.8);line-height:1.2' : '', onclick: () => { if (lock) { this.hint(I.t('locked')); return; } this.sound.play('tap'); this.start(i); } }, `${lock ? '🔒' : '🐉'} ${I.t('level')} ${I.num(i + 1)} · ${ar ? l.ar : l.en} ${'⭐'.repeat(st)}`);
    }));
    this.layer.append(h('div', { class: 'id-dim' }, h('div', { class: 'id-card' }, h('div', { class: 'id-logo' }, '🐉 ', I.t('title')), h('div', { class: 'id-small' }, I.t('how')), cards, h('button', { class: 'id-btn dark', onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this.hintEl = h('div', { class: 'id-hint' }); this.layer.append(this.hintEl);
    this._soundPill();
  }

  _clearDyn() { for (const c of [...this.dynamic.children]) { this.dynamic.remove(c); freeTree(c, { materials: false }); } this.segM = []; this.shrineM = new Map(); this.barrelM = new Map(); this.blastM = []; this.heroM = null; this.allyM = []; }

  start(i) {
    this.levelIdx = i;
    this.voice.say('count');
    this.run = new Hunt({ level: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.mode = 'play'; this.paused = false;
    this.layer.replaceChildren(); this.fxEls = []; this.sound.setMode(true);
    this._clearDyn(); this.cam = null;
    const r = this.run;
    // per-hunt look (Certification Sweep A): recolour sky/fog/water/island/peaks/walls for THIS hunt
    const look = LEVEL_LOOKS[i % LEVEL_LOOKS.length];
    this.scene.background.set(look.sky); this.scene.fog.color.set(look.sky);
    this._sea(look);
    this.matIsland.color.set(look.island); this.matTop.color.set(look.top); this.matCone.color.set(look.cone);
    this.dynamic.add(crystalWalls(r.walls, look.wall));
    this.heroM = makeHero(0x2a8ae8, this.base, this.girl); this.dynamic.add(this.heroM);
    this.segM = r.segs.map((sg, k) => {
      const g = new THREE.Group();
      const sz = (k === 0 ? 3.4 : 2.9) * r.layout.scale;
      g.add(k === 0 ? dragonHead(r.layout.head, sz) : dragonSegment(r.layout.tint, sz, k, k === r.segs.length - 1));
      g.userData.label = sprite(String(Math.ceil(sg.hp)), '#1a5a88', 0.62); g.userData.label.position.y = 3.2; g.add(g.userData.label); g.userData.hp = Math.ceil(sg.hp);
      this.dynamic.add(g); return g;
    });
    for (const sh of r.shrines) {
      const g = shrine(sh.kind);
      g.userData.label = sprite(String(Math.ceil(sh.hp)), '#3a3a98', 0.9); g.userData.label.position.y = 3.6; g.add(g.userData.label); g.userData.hp = Math.ceil(sh.hp);
      g.position.set(sh.x, 0.3, sh.z); this.dynamic.add(g); this.shrineM.set(sh.id, g);
    }
    for (const b of r.barrels) { const g = barrel(); this.dynamic.add(g); this.barrelM.set(b.id, g); }
    this.timeEl = h('span', {}, ''); this.leftEl = h('span', {}, ''); this.allyEl = h('span', {}, '');
    this.barEl = h('b', { style: 'width:100%' });
    const back = h('button', { class: 'id-round', 'aria-label': I.t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: 'id-round', 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.layer.append(h('div', { class: 'id-top' }, back, h('div', { class: 'id-pill' }, this.leftEl), h('div', { class: 'id-pill' }, this.allyEl), pause), h('div', { class: 'id-top', style: 'top:calc(var(--u)*15)' }, h('span', {}, '🐉'), h('div', { class: 'id-bar' }, this.barEl)));
    this.hintEl = h('div', { class: 'id-hint', style: 'top:calc(var(--u)*24)' }); this.layer.append(this.hintEl);
    this._soundPill();
    this.hint(I.t('shrine'), 3500); this.said = {};
  }

  togglePause() {
    if (this.mode !== 'play') return;
    this.paused = !this.paused;
    if (this.paused) { this.pauseEl = h('div', { class: 'id-dim' }, h('div', { class: 'id-card' }, h('div', { class: 'id-title' }, I.t('paused')), h('button', { class: 'id-btn', onclick: () => this.togglePause() }, I.t('resume')), h('button', { class: 'id-btn dark', onclick: () => this.start(this.levelIdx) }, I.t('again')), h('button', { class: 'id-btn dark', onclick: () => this.showMenu() }, I.t('menu')))); this.layer.append(this.pauseEl); } else if (this.pauseEl) this.pauseEl.remove();
  }

  _won() {
    this.mode = 'result';
    const r = this.run; const lv = this.levelIdx + 1;
    this.save.stars[lv] = Math.max(this.save.stars[lv] || 0, r.stars);
    this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVELS.length, lv + 1));
    this.post({ type: 'save', save: this.save });
    this.sound.play('win');
    this.voice.say('win');
    const last = this.levelIdx >= LEVELS.length - 1;
    this.layer.append(h('div', { class: 'id-dim' }, h('div', { class: 'id-card' }, h('div', { class: 'id-title' }, I.t('won')),
      h('div', { class: 'id-stars' }, [1, 2, 3].map((s) => h('span', { class: s <= r.stars ? '' : 'off' }, '⭐'))),
      h('div', { class: 'id-pill' }, `${I.t('time')} ${I.num(Math.round(r.time))}s`),
      last ? null : h('button', { class: 'id-btn', onclick: () => this.start(this.levelIdx + 1) }, I.t('next')),
      h('button', { class: 'id-btn alt', onclick: () => this.start(this.levelIdx) }, I.t('again')), h('button', { class: 'id-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
  }

  _frame() {
    const now = performance.now(); const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt;
    if (this.mode === 'play' && !this.paused && this.run) this._update(dt);
    this._render(dt);
  }

  _update(dt) {
    const r = this.run;
    for (const e of r.step(dt, this._input())) {
      switch (e.type) {
        case 'volley': if (Math.random() < 0.4) this.sound.play('shoot'); break;
        case 'hit': break;
        case 'break': this.sound.play('break'); this.voice.say('trick'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 0.6, text: '💥' }); break;
        case 'blast': this.sound.play('blast'); if (e.n > 0) this.voice.say('nitro'); this.blastM.push({ x: e.x, z: e.z, t: 0 }); if (e.n > 0) this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: `×${e.n}` }); break;
        case 'ally': this.sound.play('ally'); this.voice.say('charge'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: '+2 🧙' }); break;
        case 'frost': this.sound.play('triple'); this.voice.say('trick'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: '❄️' }); break;
        case 'triple': this.sound.play('triple'); this.voice.say('trick'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: '🔱' }); break;
        case 'won': this._won(); break;
        default: break;
      }
    }
    this.leftEl.textContent = `🐉 ${I.num(r.alive)}`;
    this.allyEl.textContent = `🧙 ${I.num(1 + r.allies)}${r.weapon > 1 ? ' 🔱' : ''}`;
    this.barEl.style.width = `${Math.round((r.alive / r.cfg.seg) * 100)}%`;
    if (!this.said.barrel && r.barrels.some((b) => !b.dead) && r.time > 12) { this.said.barrel = 1; this.hint(I.t('barrel'), 3500); }
    for (const f of this.fx) f.t += dt;
    this.fx = this.fx.filter((f) => f.t < f.life);
  }

  /** Moving water round the ice island, in this hunt's colours, with a low sun glittering on it. */
  _sea(look) {
    if (this.sea) { this.scene.remove(this.sea); this.sea.geometry.dispose(); this.sea.material.dispose(); }
    const hex = (c, f, to = 0xffffff) => `#${new THREE.Color(c).lerp(new THREE.Color(to), f).getHexString()}`;
    this.sea = makeWater(150, 150, { color: hex(look.water, 0.5, 0x0a2a6a), low: hex(look.sky, 0.35, 0x3a5aa8), high: hex(look.water, 0.6, 0x14245a), sun: '#ffb870', sunDir: [-0.35, 0.55, -0.75] }, { segX: 120, segZ: 120, amp: 2.4, far: 110 });
    this.sea.position.y = -0.55;
    this.scene.add(this.sea);
  }

  _render(dt) {
    const r = this.run;
    if (r) {
      this.segM.forEach((g, k) => {
        const sg = r.segs[k];
        g.visible = sg.alive;
        if (!sg.alive) return;
        g.position.set(sg.x, 0, sg.z); g.rotation.y = -sg.a + Math.PI / 2;
        const hp = Math.ceil(sg.hp);
        if (g.userData.hp !== hp) { g.userData.hp = hp; g.userData.label.material.map = labelTex(String(hp), '#1a5a88'); g.userData.label.material.needsUpdate = true; }
        g.position.y = Math.sin(this.clock * 3 + k * 0.7) * 0.15;
        // numbers only on the head and the pieces near the child, so the dragon itself is seen
        g.userData.label.visible = k === 0 || Math.hypot(sg.x - r.hero.x, sg.z - r.hero.z) < 7.5;
      });
      for (const sh of r.shrines) { const g = this.shrineM.get(sh.id); g.visible = !sh.dead; if (!sh.dead) { const hp = Math.ceil(sh.hp); if (g.userData.hp !== hp) { g.userData.hp = hp; g.userData.label.material.map = labelTex(String(hp), '#3a3a98'); g.userData.label.material.needsUpdate = true; } } }
      for (const b of r.barrels) { const g = this.barrelM.get(b.id); g.visible = !b.dead; g.position.set(b.x, 0.3, b.z); }
      this.heroM.position.set(r.hero.x, 0.3, r.hero.z); this.heroM.rotation.y = -r.hero.face + Math.PI / 2;
      const walking = Math.hypot(r.hero.x - (this.hx ?? r.hero.x), r.hero.z - (this.hz ?? r.hero.z)) > 0.004; this.hx = r.hero.x; this.hz = r.hero.z;
      for (const a of [this.heroM, ...this.allyM]) { const kid = a.userData.kid; kid.play(this.mode === 'result' ? 'Cheer' : walking ? 'Running_A' : 'Idle'); kid.update(dt, this.clock); }
      for (const g of this.shrineM.values()) g.userData.gem.rotation.y = this.clock * 1.6;
      while (this.allyM.length < r.allies) { const a = makeHero(0x5af08a, this.base, !this.girl, this.allyM.length % 2 ? 'boy' : undefined); a.scale.setScalar(0.85); this.dynamic.add(a); this.allyM.push(a); }
      this.allyM.forEach((a, k) => { const t = r.trail[Math.min(r.trail.length - 1, (k + 1) * 14)]; if (t) a.position.set(t.x, 0.3, t.z); });
      const m = _tmpMat; let n = 0;
      for (const b of r.bullets) { if (n >= 200) break; m.makeTranslation(b.x, 1.2, b.z); this.bulletMesh.setMatrixAt(n++, m); }
      m.makeScale(0, 0, 0); for (let j = n; j < Math.max(n, this.lastB || 0); j++) this.bulletMesh.setMatrixAt(j, m);
      this.lastB = n; this.bulletMesh.instanceMatrix.needsUpdate = true; this.bulletMesh.count = Math.max(1, n);
      // blasts as growing orange spheres
      for (const bl of this.blastM) { if (!bl.m) { bl.m = mesh(geo.sphere, new THREE.MeshBasicMaterial({ color: 0xffa02a, transparent: true, opacity: 0.8 }), bl.x, 1, bl.z, 1, 1, 1); this.dynamic.add(bl.m); } bl.t += dt; const k = bl.t / 0.5; bl.m.scale.setScalar(1 + k * 9); bl.m.material.opacity = Math.max(0, 0.8 - k); }
      this.blastM = this.blastM.filter((bl) => { if (bl.t > 0.5) { this.dynamic.remove(bl.m); bl.m.material.dispose(); return false; } return true; });
    }
    this.snow.update(dt, this.clock); this.sea?.update(this.clock); this.mist.update(this.clock);
    // camera looks down at the island at a slant
    const k = this.cw < this.ch ? 1.1 : 0.8;
    // close behind the child, sliding with them, so the child and the dragon are big enough to see
    const tx = r ? r.hero.x * 0.72 : 0; const tz = r ? r.hero.z * 0.62 : 0; const e = this.cam ? Math.min(1, dt * 3.5) : 1;
    this.cam = this.cam || { x: tx, z: tz }; this.cam.x += (tx - this.cam.x) * e; this.cam.z += (tz - this.cam.z) * e;
    this.camera.position.set(this.cam.x, 19.5 * k, 17 * k + this.cam.z); this.camera.lookAt(this.cam.x, 0, this.cam.z + 0.5);
    this.renderer.render(this.scene, this.camera);
    this._floaters();
  }

  _floaters() {
    if (!this.fxEls) this.fxEls = [];
    const v = _tmpVec;
    this.fx.forEach((f, i) => {
      let el = this.fxEls[i];
      if (!el) { el = h('div', { style: 'position:absolute;font-weight:900;color:#fff;text-shadow:0 0 6px #000;pointer-events:none;font-size:calc(var(--u)*5)' }); this.layer.append(el); this.fxEls[i] = el; }
      v.set(f.x, 2 + f.t * 2, f.z).project(this.camera);
      el.style.display = 'block'; el.style.left = `${(v.x * 0.5 + 0.5) * this.cw}px`; el.style.top = `${(-v.y * 0.5 + 0.5) * this.ch}px`; el.style.opacity = String(1 - f.t / f.life); el.style.transform = 'translate(-50%,-50%)'; el.textContent = f.text;
    });
    for (let i = this.fx.length; i < this.fxEls.length; i++) this.fxEls[i].style.display = 'none';
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }
  dispose() { this.renderer.setAnimationLoop(null); this.sound.dispose(); this.voice.dispose(); document.removeEventListener('pointerdown', this._voiceArm, true); if (this.ro) this.ro.disconnect(); document.removeEventListener('visibilitychange', this._onVis); window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKey); this.renderer.dispose(); try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ } this.root.remove(); }
}

void LOOP;
const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.IceDragon = api;
export default api;
