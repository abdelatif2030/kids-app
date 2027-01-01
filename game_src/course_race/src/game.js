// Shared 3D obstacle-course race for «سباق السماء الغريبة» (alien, floating islands, rings, doors, meteors, tubes, jetpack,
// rocket) and «سباق الغيوم» (helmeted rhino, breakaway gates, sweepers, hammers, bounce pads, golden gate). Entry: alien.js /
// rhino.js. Drag to steer, tap/JUMP to jump, JET (alien) to recover. Three rounds: qualify, then win the final. three.js, art and
// sound made in code. No network, no ads, no tracking. Nothing is lost: a hit pushes you back, a fall puts you back on the ledge.
import { polish } from '../../cozy_kit/polish.js';
import { makeWater } from '../../cozy_kit/water.js';
import * as THREE from 'three';
import { Race, ROUNDS, HALF, normalizeSave } from './sim.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';

const THEME = {
  alien: { id: 'alien', glob: 'AlienSky', prefix: 'as', title: ['زومي في الفضا', 'Zoomi in Space'], icon: '👽', sky: 0x2a1060, fog: 0x4a2a90, panel: ['#7a3ad8', '#3a1a88'], accent: '#7affc8', end: ['الصاروخ', 'Rocket'], names: ['جزر الإقلاع', 'حقل النيازك', 'سباق الصاروخ', 'مدار الأقمار', 'عاصفة الشهب', 'قلب المجرة', 'محطة النجوم', 'سباق الكواكب'], namesEn: ['Launch Isles', 'Meteor Field', 'Rocket Race', 'Moon Orbit', 'Comet Storm', 'Galaxy Heart', 'Star Station', 'Planet Race'] },
  rhino: { id: 'rhino', glob: 'RhinoSummit', prefix: 'rs', title: ['كركوز والغيوم', 'Karkoz in the Clouds'], icon: '🦏', sky: 0x7ac8ff, fog: 0xbfe8ff, panel: ['#4a9ad8', '#1a5aa8'], accent: '#ffd23a', end: ['البوابة الدهبية', 'Golden gate'], names: ['سحب الصباح', 'ممر المطارق', 'قمة البوابة الدهبية', 'جسر الغيوم', 'ريح الجبال', 'قمة العمالقة', 'سلالم السحاب', 'قمة العالم'], namesEn: ['Morning Clouds', 'Hammer Pass', 'Golden Gate Peak', 'Cloud Bridge', 'Mountain Wind', 'Giants Summit', 'Sky Ladders', 'Top of the World'] },
};

const S = {
  level: ['الجولة', 'Round'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'], paused: ['استراحة', 'Paused'], resume: ['كمّل', 'Continue'],
  again: ['تاني', 'Again'], next: ['الجولة الجاية', 'Next round'], drag: ['اسحب يمين وشمال — دوس للقفز', 'Drag to steer — tap to jump'],
  jump: ['قفز', 'JUMP'], jet: ['جيت', 'JET'], place: ['المركز', 'Place'], qualified: ['عدّيت للجولة الجاية!', 'You qualified!'],
  notq: ['قرّبت! لازم تبقى في أول ', 'So close! You need the top '], win: ['كسبت السباق! 🏆', 'You won the race! 🏆'], go: ['انطلق!', 'GO!'],
  locked: ['خلّص الجولة اللي قبلها', 'Finish the round before'], sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  shieldHint: ['فقاعة حماية! بتحميك من خبطة', 'Bubble shield! It saves you from one bump'],
  jetHint: ['لو وقعت قريب من الحافة دوس جيت!', 'Missed a jump? Tap JET!'], win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'],
};
const I = makeI18n(S);

class Sound extends SynthBase {
  constructor(kind) { super(); this.kind = kind; }
  play(n) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (n) {
      case 'jump': this.slide('triangle', 300, 700, t, 0.18, 0.1); break;
      case 'land': this.noise(t, 0.08, 0.08, 'lowpass', 400); break;
      case 'ring': [0, 4, 7].forEach((s, i) => this.tone('sine', hz(79 + s), t + i * 0.05, 0.2, 0.1)); break;
      case 'power': [0, 7, 12].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.06, 0.25, 0.12)); break;
      case 'hit': this.noise(t, 0.2, 0.14, 'lowpass', 500); this.tone('sine', 120, t, 0.25, 0.14); break;
      case 'jet': this.noise(t, 0.5, 0.12, 'bandpass', 900, 1, this.sfx, 300); break;
      case 'fall': this.slide('sine', 600, 100, t, 0.7, 0.1); break;
      case 'bounce': this.slide('sine', 200, 900, t, 0.25, 0.12); break;
      case 'tube': this.slide('sawtooth', 200, 1200, t, 0.4, 0.07); break;
      case 'smash': this.noise(t, 0.2, 0.15, 'bandpass', 800, 1); this.tone('square', 180, t, 0.1, 0.06); break;
      case 'beep': this.tone('square', 440, t, 0.15, 0.08); break;
      case 'go': this.tone('square', 880, t, 0.4, 0.1); break;
      case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.1, 0.6, 0.14)); break;
      case 'lose': [0, -3, -7].forEach((s, i) => this.tone('triangle', hz(64 + s), t + i * 0.18, 0.5, 0.12)); break;
      case 'tap': this.tone('sine', 640, t, 0.06, 0.08); break;
      default: break;
    }
  }
  setMode(on) {
    if (!on) { this.setBed(null); this.setTune(null); return; }
    const al = this.kind === 'alien';
    const notes = al
      ? [[0, 64, 1], [1, 67, 1], [2, 71, 1], [3, 67, 1], [4, 62, 1], [5, 66, 1], [6, 69, 1], [7, 66, 1], [8, 64, 1], [9, 67, 1], [10, 72, 2], [12, 71, 1], [13, 67, 1], [14, 64, 2], [0, 40, 2], [4, 38, 2], [8, 40, 2], [12, 43, 2]]
      : [[0, 67, 1], [1, 72, 1], [2, 76, 1], [3, 72, 1], [4, 65, 1], [5, 69, 1], [6, 72, 1], [7, 69, 1], [8, 67, 1], [9, 71, 1], [10, 74, 2], [12, 72, 1], [13, 69, 1], [14, 67, 2], [0, 48, 2], [4, 53, 2], [8, 55, 2], [12, 48, 2]];
    this.setTune({ tempo: al ? 132 : 126, beats: 16, wave: 'square', vol: 0.05, notes });
  }
}

const geo = { sphere: new THREE.SphereGeometry(0.5, 14, 10), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 14), box: new THREE.BoxGeometry(1, 1, 1), cone: new THREE.ConeGeometry(0.5, 1, 10), torus: new THREE.TorusGeometry(0.5, 0.08, 8, 20) };
const ROCK = new THREE.IcosahedronGeometry(1.2, 0);
const mats = new Map();
const M = (c, em = 0) => { const k = `${c}|${em}`; if (!mats.has(k)) mats.set(k, new THREE.MeshLambertMaterial({ color: c, emissive: em })); return mats.get(k); };
const B = (c) => new THREE.MeshBasicMaterial({ color: c });
function mesh(g, m, x, y, z, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; }

// The camera is behind (-z): the back carries the character. Legs and arms are pivots so they swing while running.
function makeRunner(kind, color) {
  const g = new THREE.Group();
  const al = kind === 'alien';
  const body = new THREE.Group();
  const main = M(color); const dark = M(new THREE.Color(color).multiplyScalar(0.7).getHex()); const white = M(0xffffff); const black = M(0x14141c);
  const add = (geom, mat, x, y, z, sx, sy, sz, rx = 0, rz = 0) => { const o = mesh(geom, mat, x, y, z, sx, sy, sz); o.rotation.set(rx, 0, rz); body.add(o); return o; };
  const limb = (x, y, z, len, w, mat, foot, rz = 0) => {
    const pivot = new THREE.Group(); pivot.position.set(x, y, z); pivot.rotation.z = rz;
    pivot.add(mesh(geo.cyl, mat, 0, -len / 2, 0, w, len, w), mesh(geo.sphere, foot, 0, -len, 0.05, w * 1.55, w * 1.15, w * 1.9));
    body.add(pivot); return pivot;
  };
  const swing = [];
  if (al) {
    add(geo.sphere, main, 0, 0.82, 0, 0.82, 0.86, 0.72); // tummy
    add(geo.sphere, main, 0, 1.52, 0.02, 1.02, 0.9, 0.94); // big head
    for (const x of [-0.24, 0.24]) { add(geo.sphere, white, x, 1.56, 0.4, 0.34, 0.4, 0.2); add(geo.sphere, black, x, 1.56, 0.5, 0.17, 0.21, 0.1); add(geo.sphere, white, x + 0.04, 1.62, 0.555, 0.06, 0.06, 0.04); }
    for (const x of [-0.53, 0.53]) add(geo.sphere, dark, x, 1.52, 0, 0.16, 0.3, 0.16);
    for (const x of [-1, 1]) { add(geo.cyl, dark, x * 0.27, 2.03, 0, 0.07, 0.42, 0.07, 0, -x * 0.35); add(geo.sphere, M(0xffe04a, 0xffe04a), x * 0.36, 2.25, 0, 0.19, 0.19, 0.19); }
    add(geo.box, M(0xd8dce8), 0, 0.92, -0.42, 0.5, 0.62, 0.22); // jetpack: a plate, two bright tanks and nozzles
    for (const x of [-0.2, 0.2]) { add(geo.cyl, M(0xff6a3a), x, 0.94, -0.56, 0.24, 0.6, 0.24); add(geo.sphere, M(0xffe04a), x, 1.24, -0.56, 0.24, 0.2, 0.24); add(geo.cone, M(0x4a4e60), x, 0.58, -0.56, 0.2, 0.2, 0.2); }
    swing.push(limb(-0.2, 0.55, 0, 0.42, 0.2, dark, M(0x5a3ab8)), limb(0.2, 0.55, 0, 0.42, 0.2, dark, M(0x5a3ab8)));
    swing.push(limb(0.46, 1.02, 0, 0.42, 0.15, main, main, 0.55), limb(-0.46, 1.02, 0, 0.42, 0.15, main, main, -0.55));
    const flame = mesh(geo.cone, B(0xffa02a), 0, 0.2, -0.56, 0.5, 0.75, 0.3);
    flame.rotation.x = Math.PI;
    flame.visible = false;
    g.userData.flame = flame;
    body.add(flame);
  } else {
    add(geo.sphere, main, 0, 0.84, -0.1, 1.08, 0.98, 1.36); // round rhino body
    add(geo.sphere, main, 0, 1.3, 0.62, 0.86, 0.8, 0.78); // head
    add(geo.sphere, main, 0, 1.14, 0.98, 0.56, 0.44, 0.5); // snout
    add(geo.cone, M(0xf4efe0), 0, 1.42, 1.16, 0.2, 0.46, 0.2, Math.PI / 5);
    for (const x of [-0.34, 0.34]) { add(geo.cone, main, x, 1.76, 0.48, 0.22, 0.4, 0.16, 0, -x * 0.9); add(geo.cone, M(0xf4a0b0), x, 1.74, 0.52, 0.11, 0.24, 0.08, 0, -x * 0.9); }
    for (const x of [-0.25, 0.25]) { add(geo.sphere, white, x, 1.4, 0.96, 0.2, 0.24, 0.12); add(geo.sphere, black, x, 1.4, 1.02, 0.1, 0.13, 0.08); }
    add(geo.cyl, M(0x2a7ae8), 0, 1.02, 0.46, 0.92, 0.18, 0.82, 0.25); // blue scarf with a flying end
    add(geo.box, M(0x2a7ae8), 0.3, 1.0, -0.12, 0.18, 0.08, 0.62, -0.18);
    for (const x of [-0.14, 0.14]) add(geo.cone, M(0xe8362a), x, 1.79, 0.62, 0.2, 0.28, 0.14, 0, x > 0 ? Math.PI / 2 : -Math.PI / 2); // red bow
    add(geo.sphere, M(0xe8362a), 0, 1.79, 0.62, 0.13, 0.13, 0.13);
    add(geo.cyl, dark, 0, 1.02, -0.82, 0.08, 0.36, 0.08, -0.9); add(geo.sphere, black, 0, 0.91, -0.97, 0.15, 0.15, 0.15); // tail
    for (const [x, z] of [[-0.3, 0.3], [0.3, 0.3], [0.3, -0.52], [-0.3, -0.52]]) swing.push(limb(x, 0.55, z, 0.42, 0.3, dark, M(0x55556a)));
  }
  g.add(body);
  g.userData.body = body;
  g.userData.swing = swing;
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.7, 16), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.3 })).rotateX(-Math.PI / 2);
  shadow.position.y = 0.03;
  g.add(shadow);
  g.userData.shadow = shadow;
  return g;
}

class Game {
  constructor(el, config, post, th) {
    this.th = th; this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound(th.id);
    this.sound.muted = !!this.save.muted;
    const p = th.prefix;
    this.p = p;
    if (!document.getElementById(`${p}-style`)) document.head.append(h('style', { id: `${p}-style` }, css(p, th.panel[0], th.panel[1], th.accent) + `.${p}-big{position:absolute;bottom:calc(var(--u)*5);width:calc(var(--u)*22);height:calc(var(--u)*22);border-radius:50%;border:calc(var(--u)*.8) solid #fff;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.4);color:#fff;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*1) calc(var(--u)*2) rgba(0,0,0,.4);cursor:pointer;display:flex;align-items:center;justify-content:center;flex-direction:column;pointer-events:auto}.${p}-count{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);font-size:calc(var(--u)*30);font-weight:900;color:#fff;-webkit-text-stroke:calc(var(--u)*1) rgba(0,0,0,.6);paint-order:stroke fill;pointer-events:none}`));
    this.root = h('div', { class: `${p}-root`, dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.layer = h('div', { class: `${p}-layer` });
    this.mode = 'menu'; this.clock = 0; this.fx = [];
    this._three();
    this.root.append(this.layer);
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { this.showMenu(); this.renderer.setAnimationLoop(() => this._frame()); });
  }

  async _fonts() {
    try { const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ }
  }

  _three() {
    const th = this.th;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    polish(this.renderer, { exposure: 0.95, saturation: 1.2, glow: 0.35, span: 22 });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.root.prepend(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(th.sky);
    this.scene.fog = new THREE.Fog(th.fog, 40, 150);
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.3, 500);
    this.scene.add(new THREE.HemisphereLight(0xffffff, th.id === 'alien' ? 0x4a2a8a : 0x7aa8d8, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.1);
    sun.position.set(-10, 30, -20);
    this.scene.add(sun);
    this.world = new THREE.Group();
    this.scene.add(this.world);
    this.actors = new THREE.Group();
    this.scene.add(this.actors);
  }

  _resize() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.cw < this.ch ? 74 : 58;
    this.camera.updateProjectionMatrix();
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    const move = (e) => { if (this.mode === 'play' && this.race && this.drag) this.race.steer(((e.clientX - this.root.getBoundingClientRect().left) / this.cw) * 2 - 1); };
    this.root.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; this.drag = { t: performance.now(), x: e.clientX, y: e.clientY }; move(e); });
    this.root.addEventListener('pointermove', move);
    const up = (e) => { if (this.drag && performance.now() - this.drag.t < 220 && Math.hypot(e.clientX - this.drag.x, e.clientY - this.drag.y) < 14 && this.race) this._jump(); this.drag = null; };
    this.root.addEventListener('pointerup', up);
    this.root.addEventListener('pointercancel', () => { this.drag = null; });
    this._onKey = (e) => {
      if (!this.race || this.mode !== 'play' || e.type !== 'keydown') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') this.race.targetX = -(HALF - 0.5);
      if (k === 'arrowright' || k === 'd') this.race.targetX = HALF - 0.5;
      if (k === ' ' || k === 'arrowup' || k === 'w') this._jump();
      if (k === 'j' || k === 'shift') this.race.jetpack() && this.sound.play('jet');
    };
    window.addEventListener('keydown', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _jump() { if (this.race) this.race.jump(); }

  // ---- world --------------------------------------------------------------------------------------------------------

  /** The owner's painted backdrop of the level (art/pano<N>.webp): a mirrored ring around the camera. n = 0 removes it. */
  _setPano(n) {
    if (this.panoMesh) { this.scene.remove(this.panoMesh); this.panoMesh.material.map.dispose(); this.panoMesh.material.dispose(); this.panoMesh = null; }
    if (!n) return;
    const tex = new THREE.TextureLoader().load(`${this.base}art/pano${n}.webp`, () => { if (this.panoMesh && this.panoMesh.material.map === tex) this.panoMesh.visible = true; });
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.MirroredRepeatWrapping; tex.repeat.set(2, 0.66); tex.offset.set(0, 0.34);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(300, 300, 240, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false }));
    ring.visible = false; ring.renderOrder = -10; this.panoMesh = ring; this.scene.add(ring);
  }
  _followPano() { if (this.panoMesh) this.panoMesh.position.set(this.camera.position.x, this.camera.position.y + 60, this.camera.position.z); }

  _buildWorld(race) {
    // the owner's backdrops: rhino 5, alien 6 (the alien final is the star arch); a round with two or three picks one at random each run
    const pool = race.theme === 'rhino' ? [[1, 4], [2, 5], [3]][race.round % 3] : [[1, 2], [3, 4, 5], [6]][race.round % 3];
    this._setPano(pool[Math.floor(Math.random() * pool.length)]);
    for (const c of [...this.world.children]) this.world.remove(c);
    for (const c of [...this.actors.children]) this.actors.remove(c);
    this.objs = new Map();
    const th = this.th;
    const al = th.id === 'alien';
    const L = race.L;
    // floor slabs between the gaps
    const gaps = race.els.filter((e) => e.kind === 'gap').sort((a, b) => a.z - b.z);
    let z0 = -20;
    const cols = al ? [0x8a5ae8, 0x5ab8e8, 0xe85ab8] : [0xffffff, 0xf4f8ff, 0xe8f0ff];
    let ci = 0;
    // a tiled deck (bevelled squares that catch the sun), glowing edge strips, and moving water far below
    this.tiles ??= cols.map((c, k) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128;
      const g = cv.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
      for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
        g.fillStyle = (x + y) % 2 ? 'rgba(0,0,0,.13)' : 'rgba(255,255,255,.2)'; g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58);
        g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x * 64 + 3, y * 64 + 3, 58, 5);
        g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x * 64 + 3, y * 64 + 56, 58, 5);
      }
      const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      return { t, c };
    });
    const deck = (len) => {
      const { t, c } = this.tiles[ci++ % cols.length];
      const map = t.clone(); map.needsUpdate = true; map.repeat.set(2, Math.max(1, Math.round(len / 4)));
      return new THREE.MeshStandardMaterial({ color: c, map, roughness: 0.55 });
    };
    if (this.water) { this.scene.remove(this.water); this.water.geometry.dispose(); this.water.material.dispose(); }
    this.water = makeWater(260, L + 220, al
      ? { color: 0x5a2ac8, low: '#8a4ad8', high: '#241060', sun: '#ff9ae8', sunDir: [0.3, 0.2, 1] }
      : { color: 0x2a9ad8, low: '#cfeeff', high: '#3a8ae0', sun: '#fff0c0', sunDir: [-0.3, 0.22, 1] }, { segX: 110, segZ: 200, amp: 2.2, far: 140 });
    this.water.position.set(0, -11, L / 2);
    this.scene.add(this.water);
    const slab = (a, b) => {
      const len = b - a;
      const side = deck(len);
      this.world.add(mesh(geo.box, side, 0, -0.6, (a + b) / 2, HALF * 2 + 1.2, 1.2, len));
      for (const e of [-1, 1]) this.world.add(mesh(geo.box, new THREE.MeshBasicMaterial({ color: al ? 0x7affe0 : 0xffd23a }), e * (HALF + 0.62), 0.02, (a + b) / 2, 0.14, 0.1, len));
      for (let z = a + 3; z < b; z += 6) this.world.add(mesh(geo.box, M(al ? 0xffffff : 0xd8e8ff), 0, 0.02, z, 0.15, 0.02, 2.4));
      this.world.add(mesh(geo.box, M(al ? 0x3a2a78 : 0xb8d0f0), -HALF - 0.9, 0.1, (a + b) / 2, 0.4, 0.5, len));
      this.world.add(mesh(geo.box, M(al ? 0x3a2a78 : 0xb8d0f0), HALF + 0.9, 0.1, (a + b) / 2, 0.4, 0.5, len));
    };
    for (const g of gaps) { slab(z0, g.z); z0 = g.z + g.len; }
    slab(z0, L + 40);
    // far scenery: kept well to the sides so it frames the track instead of filling the screen
    const n = 40;
    for (let i = 0; i < n; i++) {
      const z = (i / n) * (L + 120) - 30;
      const side = i % 2 ? 1 : -1;
      const x = side * (20 + ((i * 7) % 16));
      const y = -2 + ((i * 5) % 9);
      const c = [0xe85a5a, 0x5ae8a8, 0xe8c85a, 0x5a8ae8][i % 4];
      if (al && i % 3 !== 2) {
        const r = 3 + (i % 4) * 1.4;
        this.world.add(mesh(geo.sphere, M(c, new THREE.Color(c).multiplyScalar(0.2).getHex()), x, y, z, r, r, r));
        for (const [dx, dy, k] of [[-0.22, 0.2, 0.22], [0.16, -0.08, 0.16], [0.02, 0.3, 0.12]]) this.world.add(mesh(geo.sphere, M(new THREE.Color(c).multiplyScalar(0.72).getHex()), x + dx * r, y + dy * r, z - r * 0.44, k * r, k * r, k * r * 0.5));
        if (i % 4 === 1) this.world.add(mesh(geo.torus, M(0xfff0c0, 0x605020), x, y, z, r * 1.7, r * 1.7, r * 0.6).rotateX(1.25));
      } else if (al) {
        this.world.add(mesh(geo.cone, M(0x6a4ab8), x * 0.8, -5, z, 6, 6, 6).rotateX(Math.PI), mesh(geo.cyl, M(0x8affc8, 0x1a4030), x * 0.8, -1.8, z, 6.2, 0.5, 6.2));
        for (const [dx, h2, col] of [[-1.3, 3.2, 0x7ae8ff], [0.2, 4.4, 0xff8ae8], [1.4, 2.4, 0xffe36a]]) this.world.add(mesh(geo.cone, M(col, new THREE.Color(col).multiplyScalar(0.35).getHex()), x * 0.8 + dx, -1.6 + h2 / 2, z, 1, h2, 1));
      } else {
        for (const [dx, dy, k] of [[0, 0, 1], [-4.2, -0.8, 0.7], [4.4, -0.6, 0.75], [1.4, 1.5, 0.62]]) this.world.add(mesh(geo.sphere, M(0xffffff, 0x303848), x + dx, -5 + ((i * 3) % 5) + dy, z, 8 * k, 4.6 * k, 6 * k));
        if (i % 5 === 0) {
          const px = x * 0.75;
          this.world.add(mesh(geo.cone, M(0x9a7a5a), px, -3.6, z, 7, 6, 7).rotateX(Math.PI), mesh(geo.cyl, M(0xffffff), px, -0.4, z, 7.2, 0.6, 7.2), mesh(geo.cyl, M(0x7a4a2a), px, 0.6, z, 0.7, 1.6, 0.7));
          for (let k = 0; k < 3; k++) this.world.add(mesh(geo.cone, M(0x2a8a5a), px, 2 + k * 1.3, z, 4 - k, 2.2, 4 - k), mesh(geo.cone, M(0xffffff), px, 2.95 + k * 1.3, z, 1.4 - k * 0.3, 0.75, 1.4 - k * 0.3));
        }
      }
    }
    // end: rocket or golden gate
    if (al) {
      const rk = new THREE.Group();
      rk.add(mesh(geo.cyl, M(0xf4f4f8), 0, 5, 0, 3, 9, 3));
      rk.add(mesh(geo.cone, M(0xe83a3a), 0, 11.5, 0, 3, 4, 3));
      for (const s of [-1, 1]) rk.add(mesh(geo.box, M(0xe83a3a), s * 2.2, 1.6, 0, 0.5, 3.2, 2));
      rk.add(mesh(geo.sphere, M(0x5ab8ff), 0, 7, 1.5, 1.2, 1.2, 0.4));
      rk.position.set(0, 0, L + 10);
      this.world.add(rk);
    } else {
      const gg = new THREE.Group();
      gg.add(mesh(geo.box, M(0xffd23a, 0x6a4a00), -HALF - 0.6, 3, 0, 1, 6, 1));
      gg.add(mesh(geo.box, M(0xffd23a, 0x6a4a00), HALF + 0.6, 3, 0, 1, 6, 1));
      gg.add(mesh(geo.box, M(0xffd23a, 0x6a4a00), 0, 6.4, 0, HALF * 2 + 2.2, 1.2, 1));
      gg.add(mesh(geo.box, new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.55 }), 0, 3, 0, HALF * 2, 5.6, 0.3));
      gg.position.set(0, 0, L + 2);
      this.world.add(gg);
      this.goldGate = gg;
    }
    // elements
    for (const e of race.els) this._make(e, al);
    // runners
    this.rivalMeshes = race.rivals.map((rv, i) => { const m = makeRunner(th.id, [0xff7a3a, 0x3ac8e8, 0xe8e83a, 0xe83ae8, 0x7ae83a][i % 5]); this.actors.add(m); return m; });
    this.me = makeRunner(th.id, al ? 0x5af0a0 : 0x9aa0b0);
    this.actors.add(this.me);
    this.bubble = mesh(geo.sphere, new THREE.MeshBasicMaterial({ color: 0x6ad8ff, transparent: true, opacity: 0.3 }), 0, 1.1, 0, 2.4, 2.4, 2.4);
    this.bubble.visible = false; this.me.add(this.bubble);
  }

  _make(e, al) {
    const g = new THREE.Group();
    if (e.kind === 'door') {
      g.userData.l = mesh(geo.box, M(0xe8564a, 0x401010), -HALF / 2, 1.8, 0, HALF, 3.6, 0.5);
      g.userData.r = mesh(geo.box, M(0xe8564a, 0x401010), HALF / 2, 1.8, 0, HALF, 3.6, 0.5);
      g.add(g.userData.l, g.userData.r);
    } else if (e.kind === 'gate') {
      g.add(mesh(geo.box, M(0xff4a3a), -HALF, 1.5, 0, 0.6, 3, 0.6), mesh(geo.box, M(0xff4a3a), HALF, 1.5, 0, 0.6, 3, 0.6));
      g.userData.panel = mesh(geo.box, M(0xffd23a, 0x604000), 0, 1.3, 0, HALF * 2, 2.6, 0.35);
      g.add(g.userData.panel);
    } else if (e.kind === 'meteor') {
      g.userData.shadow = mesh(geo.cyl, new THREE.MeshBasicMaterial({ color: 0xff3a3a, transparent: true, opacity: 0.5 }), e.x, 0.05, 0, e.rad * 2, 0.02, e.rad * 2);
      const rock = new THREE.Group(); rock.position.set(e.x, 20, 0);
      rock.add(new THREE.Mesh(ROCK, M(0x8a5a48, 0x3a1400)));
      for (const [x, y, z, k] of [[-0.5, 0.45, -0.75, 0.55], [0.55, -0.2, -0.85, 0.4], [0.2, 0.8, -0.35, 0.35]]) rock.add(mesh(geo.sphere, M(0x5a3428), x, y, z, k, k, k));
      rock.add(mesh(geo.cone, new THREE.MeshBasicMaterial({ color: 0xffa02a, transparent: true, opacity: 0.6 }), 0, 1.9, 0, 1.7, 2.6, 1.7), mesh(geo.cone, B(0xffe36a), 0, 1.6, 0, 0.9, 1.8, 0.9));
      g.userData.rock = rock;
      g.add(g.userData.shadow, g.userData.rock);
    } else if (e.kind === 'sweeper') {
      g.add(mesh(geo.cyl, M(0x6a6a7a), 0, 0.8, 0, 0.8, 1.6, 0.8));
      g.userData.bar = new THREE.Group();
      g.userData.bar.add(mesh(geo.box, M(0xff5a3a), 0, 0.6, 0, e.radius * 2, 0.5, 0.5));
      g.userData.bar.position.y = 0.2;
      g.add(g.userData.bar);
    } else if (e.kind === 'hammer') {
      g.add(mesh(geo.box, M(0x6a6a7a), e.x - 3.4, 3.2, 0, 0.5, 6.4, 0.5), mesh(geo.box, M(0x6a6a7a), e.x + 3.4, 3.2, 0, 0.5, 6.4, 0.5), mesh(geo.box, M(0x6a6a7a), e.x, 6.2, 0, 7.2, 0.5, 0.5));
      g.userData.arm = new THREE.Group();
      g.userData.arm.add(mesh(geo.box, M(0x8a5a2a), 0, -1.6, 0, 0.25, 3.2, 0.25), mesh(geo.box, M(0xc8c8d4), 0, -3.4, 0, 1.6, 1.2, 1.2));
      g.userData.arm.position.set(e.x, 6.2, 0);
      g.add(g.userData.arm);
    } else if (e.kind === 'ring') {
      const t = mesh(geo.torus, B(0x7affc8), e.x, 2.2, 0, e.rad * 2.6, e.rad * 2.6, e.rad * 2.6);
      g.add(t);
    } else if (e.kind === 'boost') {
      g.add(mesh(geo.sphere, B(0xffe04a), e.x, 1.3, 0, 0.9, 0.9, 0.9), mesh(geo.torus, B(0xffffff), e.x, 1.3, 0, 1.5, 1.5, 1.5));
    } else if (e.kind === 'shield') {
      g.add(mesh(geo.sphere, new THREE.MeshBasicMaterial({ color: 0x6ad8ff, transparent: true, opacity: 0.55 }), e.x, 1.4, 0, 1.7, 1.7, 1.7), mesh(geo.torus, B(0xffffff), e.x, 1.4, 0, 1.9, 1.9, 1.9));
    } else if (e.kind === 'pad') {
      g.add(mesh(geo.cyl, M(0x3ac8ff, 0x1a88c0), e.x, 0.1, 0, e.rad * 2.2, 0.2, e.rad * 2.2), mesh(geo.cyl, M(0xffffff), e.x, 0.22, 0, e.rad * 1.2, 0.1, e.rad * 1.2));
    } else if (e.kind === 'tube') {
      g.add(mesh(geo.cyl, M(0x3ae85a), e.x, 0.9, 0, e.rad * 2.1, 1.8, e.rad * 2.1), mesh(geo.cyl, M(0x0a2a10), e.x, 1.82, 0, e.rad * 1.5, 0.05, e.rad * 1.5));
      g.add(mesh(geo.torus, M(0x2ac84a), e.x, 1.8, 0, e.rad * 2.1, e.rad * 2.1, e.rad * 2.1).rotateX(Math.PI / 2));
    } else if (e.kind === 'gap') {
      return;
    }
    g.position.z = e.z;
    this.world.add(g);
    this.objs.set(e.id, g);
    void al;
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); }

  _soundPill() {
    const pill = h('button', { class: `${this.p}-soundpill`, onclick: () => this.sound.unlock() }, I.t('sound'));
    this.layer.append(pill);
    const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); };
    tick();
  }

  hint(text, ms = 3000) { if (!this.hintEl) return; this.hintEl.textContent = text; this.hintEl.classList.add('show'); clearTimeout(this._ht); this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms); }

  showMenu() {
    const p = this.p; const th = this.th; const ar = I.getLang() !== 'en';
    this.mode = 'menu'; this.race = null;
    this._clear(); this.sound.setMode(false);
    const demo = new Race({ theme: th.id, round: 0, seed: 1 });
    this._buildWorld(demo);
    this.demo = demo;
    // eight rounds in one column do not fit a phone held sideways: four to a row there
    const wide = this.cw > this.ch;
    const cards = h('div', { style: `display:grid;grid-template-columns:repeat(${wide ? 4 : 1},1fr);gap:calc(var(--u)*1.6);width:100%` }, ROUNDS.map((r, i) => {
      const lock = i + 1 > this.save.unlocked;
      const st = this.save.stars[i + 1] || 0;
      return h('button', { class: `${p}-btn${lock ? ' dark' : ''}`, style: wide ? 'min-width:0;padding:calc(var(--u)*.8) calc(var(--u)*1);font-size:calc(var(--u)*3.1);line-height:1.25' : '', onclick: () => { if (lock) { this.hint(I.t('locked')); return; } this.sound.play('tap'); this.start(i); } },
        `${lock ? '🔒' : th.icon} ${I.t('level')} ${I.num(i + 1)} · ${(I.getLang() === 'en' ? th.namesEn : th.names)[i]} ${'⭐'.repeat(st)}`);
    }));
    this.layer.append(h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` },
      h('div', { class: `${p}-logo` }, th.icon + ' ', th.title[ar ? 0 : 1]),
      h('div', { class: `${p}-small` }, I.t('drag')),
      cards,
      h('button', { class: `${p}-btn dark`, onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this.hintEl = h('div', { class: `${p}-hint` });
    this.layer.append(this.hintEl);
    this._soundPill();
  }

  start(i) {
    const p = this.p; const th = this.th;
    this.round = i;
    this.race = new Race({ theme: th.id, round: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this._buildWorld(this.race);
    this.mode = 'play'; this.paused = false; this.fx = [];
    this._clear();
    this.sound.setMode(true);
    this.placeEl = h('span', {}, '');
    const back = h('button', { class: `${p}-round`, 'aria-label': I.t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: `${p}-round`, 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.barEl = h('b', { style: 'width:0%' });
    this.layer.append(h('div', { class: `${p}-top` }, back, h('div', { class: `${p}-pill` }, `${I.t('level')} ${I.num(i + 1)}`), h('div', { class: `${p}-pill` }, this.placeEl), pause),
      h('div', { class: `${p}-top`, style: 'top:calc(var(--u)*15)' }, h('span', {}, th.icon), h('div', { class: `${p}-bar` }, this.barEl), h('span', {}, th.id === 'alien' ? '🚀' : '🏁')));
    this.countEl = h('div', { class: `${p}-count` }, '3');
    this.hintEl = h('div', { class: `${p}-hint`, style: 'top:calc(var(--u)*24)' });
    const jumpBtn = h('button', { class: `${p}-big`, style: 'right:calc(var(--u)*4)', 'aria-label': I.t('jump'), onclick: () => this._jump() }, h('span', { style: 'font-size:calc(var(--u)*8)' }, '⤴'), I.t('jump'));
    this.layer.append(this.countEl, this.hintEl, jumpBtn);
    if (th.id === 'alien') {
      this.jetEl = h('span', {}, '3');
      this.layer.append(h('button', { class: `${p}-big`, style: 'left:calc(var(--u)*4);background:linear-gradient(180deg,#ffb84a,#f08a1a)', 'aria-label': I.t('jet'), onclick: () => { if (this.race && this.race.jetpack()) this.sound.play('jet'); } }, h('span', { style: 'font-size:calc(var(--u)*7)' }, '🚀'), h('span', {}, I.t('jet'), ' ', this.jetEl)));
    }
    this._soundPill();
    this.lastCount = 4;
  }

  togglePause() {
    if (this.mode !== 'play') return;
    const p = this.p;
    this.paused = !this.paused;
    if (this.paused) {
      this.pauseEl = h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` }, h('div', { class: `${p}-title` }, I.t('paused')),
        h('button', { class: `${p}-btn`, onclick: () => this.togglePause() }, I.t('resume')),
        h('button', { class: `${p}-btn dark`, onclick: () => this.start(this.round) }, I.t('again')),
        h('button', { class: `${p}-btn dark`, onclick: () => this.showMenu() }, I.t('menu'))));
      this.layer.append(this.pauseEl);
    } else if (this.pauseEl) this.pauseEl.remove();
  }

  _finish() {
    const p = this.p; const r = this.race; const ar = I.getLang() !== 'en';
    const q = r.qualified;
    const final = this.round === ROUNDS.length - 1;
    if (q) {
      const st = r.p.place === 1 ? 3 : r.p.place <= 2 ? 2 : 1;
      this.save.stars[this.round + 1] = Math.max(this.save.stars[this.round + 1] || 0, st);
      this.save.unlocked = Math.max(this.save.unlocked, Math.min(ROUNDS.length, this.round + 2));
      if (final && r.won) this.save.wins += 1;
    }
    this.post({ type: 'save', save: this.save });
    this.sound.play(q ? 'win' : 'lose');
    this.layer.append(h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` },
      h('div', { class: `${p}-title` }, final && r.won ? I.t('win') : q ? I.t('qualified') : `${I.t('notq')}${I.num(r.cfg.qualify)}`),
      h('div', { class: `${p}-pill` }, `${I.t('place')}: ${I.num(r.p.place)}/${I.num(r.cfg.rivals + 1)}`),
      q && !final ? h('button', { class: `${p}-btn`, onclick: () => this.start(this.round + 1) }, I.t('next')) : null,
      h('button', { class: `${p}-btn alt`, onclick: () => this.start(this.round) }, I.t('again')),
      h('button', { class: `${p}-btn dark`, onclick: () => this.showMenu() }, I.t('menu')))));
    void ar;
  }

  // ---- frame --------------------------------------------------------------------------------------------------------

  _frame() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.clock += dt;
    if (this.mode === 'play' && !this.paused && this.race) this._update(dt);
    this._render(dt);
    this._followPano();
  }

  _update(dt) {
    const r = this.race;
    const was = r.state;
    for (const e of r.step(dt)) {
      switch (e.type) {
        case 'go': this.sound.play('go'); this.countEl.textContent = I.t('go'); setTimeout(() => this.countEl && (this.countEl.style.display = 'none'), 700); if (this.th.id === 'alien') this.hint(I.t('jetHint'), 3500); else this.hint(I.t('drag'), 3000); break;
        case 'jump': this.sound.play('jump'); break;
        case 'land': this.sound.play('land'); break;
        case 'ring': this.sound.play('ring'); this.fx.push({ t: 0, life: 0.8, text: '⚡' }); break;
        case 'shield': this.sound.play('power'); this.fx.push({ t: 0, life: 0.8, text: '🛡️' }); this.hint(I.t('shieldHint'), 2500); break;
        case 'block': this.sound.play('bounce'); this.fx.push({ t: 0, life: 0.9, text: '🛡️' }); break;
        case 'power': this.sound.play('power'); this.fx.push({ t: 0, life: 0.8, text: '⭐' }); break;
        case 'hit': this.sound.play('hit'); this.fx.push({ t: 0, life: 0.9, text: '💥' }); break;
        case 'jet': this.sound.play('jet'); break;
        case 'fall': this.sound.play('fall'); break;
        case 'bounce': this.sound.play('bounce'); break;
        case 'tube': this.sound.play('tube'); this.fx.push({ t: 0, life: 0.8, text: '🌀' }); break;
        case 'smash': this.sound.play('smash'); { const o = this.objs.get(r.els.find((x) => x.kind === 'gate' && x.hit && !x.gone)?.id); const el = r.els.find((x) => x.kind === 'gate' && x.hit && !x.gone); if (el) el.gone = true; if (o && o.userData.panel) o.userData.panel.visible = false; } break;
        case 'finish': this._finish(); break;
        default: break;
      }
    }
    if (was === 'count') {
      const c = Math.ceil(r.go);
      if (c !== this.lastCount && c > 0) { this.lastCount = c; this.countEl.textContent = I.num(c); this.sound.play('beep'); }
    }
    this.placeEl.textContent = `${I.t('place')} ${I.num(r.place)}/${I.num(r.cfg.rivals + 1)}`;
    this.barEl.style.width = `${Math.round(Math.max(0, Math.min(1, r.p.z / r.L)) * 100)}%`;
    if (this.jetEl) this.jetEl.textContent = I.num(r.p.jets);
    for (const f of this.fx) f.t += dt;
    this.fx = this.fx.filter((f) => f.t < f.life);
  }

  _render(dt) {
    const r = this.race || this.demo;
    const play = !!this.race;
    const zr = play ? r.p.z : 0;
    if (play) {
      // elements
      for (const e of r.els) {
        const o = this.objs.get(e.id);
        if (!o) continue;
        o.visible = e.z > zr - 12 && e.z < zr + 110;
        if (!o.visible) continue;
        o.position.x = 0;
        if (e.kind === 'door') { const k = e.open ? 0.12 : 1; o.userData.l.position.x += ((-HALF / 2 - (1 - k) * HALF * 0.52) - o.userData.l.position.x) * Math.min(1, dt * 8); o.userData.r.position.x += ((HALF / 2 + (1 - k) * HALF * 0.52) - o.userData.r.position.x) * Math.min(1, dt * 8); }
        if (e.kind === 'meteor' && e.fall !== undefined) { const k = e.fall; o.userData.rock.position.set(-e.x, 1.2 + (1 - Math.min(1, k / 0.85)) * 22, 0); o.userData.shadow.position.x = -e.x; o.userData.shadow.scale.set(e.rad * 2 * (0.3 + k), 0.02, e.rad * 2 * (0.3 + k)); }
        else if (e.kind === 'meteor') { o.userData.rock.position.x = -e.x; o.userData.shadow.position.x = -e.x; }
        if (e.kind === 'sweeper') o.userData.bar.rotation.y = -(e.phase + r.time * e.speed);
        if (e.kind === 'hammer') { o.userData.arm.position.x = -(e.hx ?? e.x); o.userData.arm.rotation.z = Math.cos(r.time * e.speed + e.phase) * 0.6; }
        if (e.kind === 'ring' || e.kind === 'boost' || e.kind === 'shield' || e.kind === 'pad' || e.kind === 'tube') { for (const c of o.children) c.position.x = -e.x; if (e.hit && e.kind !== 'pad') o.visible = false; if (e.kind === 'ring') o.children[0].rotation.y = this.clock * 2; }
        if (e.kind === 'door' || e.kind === 'gate') o.children.forEach((c) => { void c; });
      }
      const p = r.p;
      this.bubble.visible = p.shield > 0;
      this._pose(this.me, -p.x, p.y, p.z, p.grounded, true, p);
      r.rivals.forEach((rv, i) => this._pose(this.rivalMeshes[i], -rv.x, 0, rv.z, true, false, null));
    }
    // camera
    const px = play ? -r.p.x : 0;
    const pz = play ? Math.min(r.p.z, r.L + 4) : -4 + Math.sin(this.clock * 0.4) * 2;
    this.camera.position.x += (px * 0.7 - this.camera.position.x) * Math.min(1, dt * 5);
    this.camera.position.set(this.camera.position.x, this.cw < this.ch ? 6.4 : 5.2, pz - (this.cw < this.ch ? 9.5 : 8));
    this.camera.lookAt(this.camera.position.x * 0.5, 1.4, pz + 14);
    if (this.goldGate && play && r.p.finished) this.goldGate.rotation.z = Math.sin(this.clock * 10) * 0.05;
    this.water?.update(this.clock);
    this.renderer.render(this.scene, this.camera);
  }

  _pose(m, x, y, z, grounded, me, p) {
    if (!m) return;
    m.position.set(x, Math.max(y, -6), z);
    const b = m.userData.body;
    const run = Math.abs(Math.sin(this.clock * 12 + (me ? 0 : x))) * (grounded ? 0.12 : 0);
    b.position.y = run;
    b.rotation.x = grounded ? 0 : -0.25;
    const phase = this.clock * 13 + (me ? 0 : x * 2);
    m.userData.swing.forEach((limb, i) => { limb.rotation.x = grounded ? Math.sin(phase + (i % 2) * Math.PI) * 0.75 : -0.7; });
    if (me && p) {
      m.visible = p.fall <= 0;
      if (m.userData.flame) m.userData.flame.visible = p.jet > 0;
      m.userData.shadow.visible = p.y > -1;
      m.userData.shadow.position.y = 0.03 - Math.max(0, p.y);
      m.rotation.y = 0;
    }
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }

  dispose() {
    this.renderer.setAnimationLoop(null);
    this.sound.dispose();
    if (this.ro) this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey);
    this.renderer.dispose();
    try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ }
    this.root.remove();
  }
}

export function makeApi(key) {
  const th = THEME[key];
  const api = { start(el, config, post) { const g = new Game(el, config || {}, post, th); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
  window[th.glob] = api;
  return api;
}
