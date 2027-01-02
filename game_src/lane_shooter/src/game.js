// One lane engine, two different games. Entry through squad.js / archers.js.
//   squad   → «فرقة الإنقاذ» Rescue Squad: a lifeboat crew on the Nile — throw life rings to swimmers, free the
//             ducklings from the nets, grow at the numbered buoys, clear the sunken wreck. The current pushes
//             the boat; there are no guns and nobody is an enemy.
//   archers → «رماة جسر قصر النيل» Qasr El Nil Archers: target shooting on a great bridge over the Nile — arrows
//             arc, the wind bends them, the targets are wooden dummies on the far bank.
// three.js, everything drawn from shapes in code, sound made live. No network, no ads, no tracking.
import * as THREE from 'three';
import { polish } from '../../cozy_kit/polish.js';
import { makeSkyDome } from '../../cozy_kit/cine.js';
import { makeWater } from '../../cozy_kit/water.js';
import { Run, ROAD, LANES, normalizeSave, BOW_COST, RANK_COST, crewAlbum, crewClipName, levelScene, windHint } from './sim.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { bakeStatic, mergeRigid } from '../../cozy_kit/merge_static.js';

const LANE_CLIPS = { trick: 3, charge: 3, bump: 2, win: 2, lose: 2, count: 1 };
// The fact narration is not recorded yet, so its «listen» button is left out (no device voice). Set to true when the clips are in voice/<lang>/.
const HAS_FACT_CLIPS = true;

const THEME = {
  squad: {
    id: 'squad', glob: 'SquadShooter', prefix: 'sq', title: ['فرقة الإنقاذ', 'Rescue Squad'], icon: '🛟', unit: ['منقذ', 'rescuer'],
    sky: 0x8fd0ff, fog: 0xbfe4ff, road: 0x2a7ab8, ground: 0x4a8a44, panel: ['#2a8ac8', '#1a4a78'], accent: '#ffd23a',
    names: ['أسوان', 'إسنا', 'الأقصر', 'قنا', 'نجع حمادي', 'سوهاج', 'أسيوط', 'المنيا', 'بني سويف', 'الجيزة', 'القاهرة', 'بنها', 'طنطا', 'المنصورة', 'دمياط', 'رشيد'],
    enemy: 'swimmer', weapon: ['🛟', '🛟', '🛟', '🛟'], bow: ['طوق نجاة', 'Life Ring'], rank: ['رتبة', 'Rank'], tune: 'squad',
    gateHint: ['اضرب أرقام العوّامات عشان تكبّر الفرقة قبل ما تعدّي!', 'Hit the buoy numbers to grow the crew before you pass!'],
    cageHint: ['حرّر البطّات الصغيرة من الشبكة!', 'Free the little ducklings from the net!'],
  },
  archers: {
    id: 'archers', glob: 'ArcherBridge', prefix: 'ab', title: ['رماة جسر قصر النيل', 'Qasr El Nil Archers'], icon: '🏹', unit: ['رامي', 'archer'],
    sky: 0xffd8a0, fog: 0xf2c894, road: 0x9a8a72, ground: 0x2a6a9a, panel: ['#d8742a', '#7a2a0a'], accent: '#ffd23a',
    names: ['جسر قصر النيل', 'جسر الجلاء', 'جسر ستانلي', 'جسر المنيا', 'جسر سوهاج', 'جسر الأقصر', 'جسر أسوان', 'سد أسوان', 'جسر إمبابة', 'جسر ٦ أكتوبر', 'جسر تحيا مصر'],
    enemy: 'target', weapon: ['🏹', '🏹', '🏹', '🏹'], bow: ['قوس', 'Bow'], rank: ['رتبة', 'Rank'], tune: 'archers',
    gateHint: ['اضرب الأرقام عشان تكبر قبل ما تعدّي!', 'Shoot the numbers to grow before you pass!'],
    cageHint: ['اكسر القفص عشان تحرّر رماة!', 'Break the cage to free more archers!'],
  },
};

const S = {
  play: ['يلا نلعب', 'Play'], level: ['المرحلة', 'Level'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'], paused: ['استراحة', 'Paused'],
  resume: ['كمّل', 'Continue'], again: ['تاني', 'Again'], next: ['المرحلة الجاية', 'Next level'], drag: ['اسحب يمين وشمال عشان تحرّك الفرقة', 'Drag left and right to steer the squad'],
  win: ['كسبنا المرحلة!', 'Level cleared!'], lost: ['الفرقة اتهدّت.. جرّب تاني!', 'The squad fell.. try again!'], shop: ['المتجر', 'Shop'],
  coins: ['عملات', 'coins'], buy: ['اشتري', 'Buy'], max: ['أقصى مستوى', 'Max'], locked: ['خلّص المرحلة اللي قبلها', 'Finish the level before'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'], squad: ['الفرقة', 'Squad'], gateHint: ['اضرب الأرقام عشان تكبر قبل ما تعدّي!', 'Shoot the numbers to grow before you pass!'],
  cageHint: ['اكسر القفص عشان تحرّر أبطال', 'Break the cage to free more heroes'], boss: ['الزعيم!', 'Boss!'],
  win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'],
  album: ['ألبوم الفرقة', 'Crew Album'], albumSub: ['كل مرحلة على النيل ليها صاحب — أنقذه وكمّل المرحلة عشان تتعرّف عليه!', 'Every Nile reach has a friend — rescue them and finish the reach to meet them!'],
  lockedFact: ['لسه سرّ — كمّل المرحلة عشان تعرفه!', 'Still a secret — finish the reach to learn it!'],
  listen: ['اسمع', 'Listen'],
};
const I = makeI18n(S);

class Sound extends SynthBase {
  constructor(tune) { super(); this.kind = tune; }
  play(name, a) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (name) {
      case 'shoot': if (this.kind === 'squad') { this.noise(t, 0.08, 0.05, 'lowpass', 900); this.tone('sine', 540, t, 0.06, 0.03); } else { this.noise(t, 0.05, 0.05, 'highpass', 2500); this.tone('square', 520, t, 0.05, 0.03); } break;
      case 'hit': this.tone('triangle', 300, t, 0.05, 0.05); break;
      case 'kill': this.noise(t, 0.18, 0.1, 'bandpass', 700, 2); this.slide('triangle', 400, 120, t, 0.18, 0.08); break;
      case 'gate': (a > 0 ? [0, 4, 7] : [0, -3, -6]).forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.06, 0.2, 0.12)); break;
      case 'free': [0, 4, 7, 12].forEach((s, i) => this.tone('triangle', hz(67 + s), t + i * 0.07, 0.3, 0.12)); break;
      case 'weapon': this.slide('sawtooth', 200, 900, t, 0.3, 0.07); this.tone('triangle', hz(88), t + 0.3, 0.2, 0.1); break;
      case 'hurt': this.noise(t, 0.2, 0.12, 'lowpass', 500); this.tone('sine', 110, t, 0.25, 0.14); break;
      case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.1, 0.6, 0.14)); break;
      case 'lose': [0, -3, -7].forEach((s, i) => this.tone('triangle', hz(64 + s), t + i * 0.18, 0.5, 0.12)); break;
      case 'tap': this.tone('sine', 640, t, 0.06, 0.08); break;
      default: break;
    }
  }

  setMode(on) {
    if (!on) { this.setBed(null); this.setTune(null); return; }
    this.setBed('wind');
    const sq = this.kind === 'squad';
    const notes = sq
      ? [[0, 45, 1], [1, 45, 1], [2, 48, 1], [3, 45, 1], [4, 43, 1], [5, 43, 1], [6, 47, 1], [7, 43, 1], [8, 45, 1], [9, 45, 1], [10, 52, 1], [11, 50, 1], [12, 48, 1], [13, 47, 1], [14, 45, 2], [0, 69, 2], [8, 72, 2], [12, 69, 2]]
      : [[0, 57, 2], [2, 60, 1], [3, 64, 1], [4, 62, 2], [6, 60, 1], [7, 57, 1], [8, 55, 2], [10, 59, 1], [11, 62, 1], [12, 60, 2], [14, 57, 2], [0, 40, 4], [8, 43, 4]];
    this.setTune({ tempo: sq ? 112 : 96, beats: 16, wave: 'triangle', vol: sq ? 0.09 : 0.11, notes });
  }
}

const geo = {
  sphere: new THREE.SphereGeometry(0.5, 12, 8),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 10),
  box: new THREE.BoxGeometry(1, 1, 1),
  cone: new THREE.ConeGeometry(0.5, 1, 8),
};
const mats = new Map();
// cut stone paving for a bridge deck: courses of blocks in slightly different shades, drawn once, tinted per bridge
let paveCanvas = null;
function paving(color, len) {
  if (!paveCanvas) {
    paveCanvas = document.createElement('canvas'); paveCanvas.width = paveCanvas.height = 256;
    const g = paveCanvas.getContext('2d');
    g.fillStyle = '#8c8c8c'; g.fillRect(0, 0, 256, 256);
    let n = 11; const rnd = () => ((n = (n * 16807) % 2147483647) / 2147483647);
    for (let row = 0; row < 8; row++) for (let i = -1; i < 4; i++) {
      const x = i * 64 + (row % 2) * 32, y = row * 32, v = 208 + Math.floor(rnd() * 47);
      g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x + 2, y + 2, 60, 28);
      g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 2, y + 2, 60, 3);
      g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 2, y + 27, 60, 3);
    }
  }
  const map = new THREE.CanvasTexture(paveCanvas);
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
  map.repeat.set(2, Math.max(1, Math.round(len / 5)));
  return new THREE.MeshLambertMaterial({ color, map });
}
const M = (c, em = 0) => { const k = `${c}|${em}`; if (!mats.has(k)) mats.set(k, new THREE.MeshLambertMaterial({ color: c, emissive: em })); return mats.get(k); };
const skyCache = new Map();
/** The sky: deeper blue on top fading into the haze on the horizon (one flat colour looked unfinished). */
function skyTex(top, low) {
  const k = `${top}|${low}`;
  if (!skyCache.has(k)) {
    const c = document.createElement('canvas'); c.width = 4; c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256);
    const hex = (col) => `#${col.getHexString()}`;
    gr.addColorStop(0, hex(new THREE.Color(top).lerp(new THREE.Color(0x1a5ac8), 0.45)));
    gr.addColorStop(0.3, hex(new THREE.Color(top)));
    gr.addColorStop(0.46, hex(new THREE.Color(low).lerp(new THREE.Color(0xffffff), 0.35)));
    gr.addColorStop(1, hex(new THREE.Color(low)));
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    skyCache.set(k, t);
  }
  return skyCache.get(k);
}
const CLOUD = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
function mesh(g, m, x, y, z, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; }

const texCache = new Map();
function labelTex(text, bg, fg = '#fff', w = 256, hh = 128) {
  const k = `${text}|${bg}|${fg}`;
  if (texCache.has(k)) return texCache.get(k);
  const c = document.createElement('canvas');
  c.width = w; c.height = hh;
  const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(4, 4, w - 8, hh - 8, 24); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); }
  g.fillStyle = fg; g.font = `900 ${hh * 0.62}px Tajawal, system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 8; g.strokeText(text, w / 2, hh / 2 + 4); g.fillText(text, w / 2, hh / 2 + 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(k, t);
  return t;
}
function sprite(text, bg, sx, sy, fg) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex(text, bg, fg), transparent: true, depthTest: false })); s.scale.set(sx, sy, 1); s.renderOrder = 10; return s; }

// A little rescuer / archer. The camera is behind (-z), so the back carries the character: helmet or hood, pack or
// quiver, arms, boots. Few materials, because every figure of one material is drawn in a single instanced call.
function makeUnit(th) {
  const g = new THREE.Group();
  const sq = th.id === 'squad';
  const coat = M(sq ? 0xff7a1a : 0x2a8a8a); const trim = M(sq ? 0xfff2c0 : 0xffc23a); const skin = M(0xf2c9a0); const dark = M(0x2a2f3a);
  const hat = M(sq ? 0xe8362a : 0x1f6a6a); const gear = M(sq ? 0x3a78d8 : 0x8a5a2a);
  const add = (geom, mat, x, y, z, sx, sy, sz, rz = 0) => { const o = mesh(geom, mat, x, y, z, sx, sy, sz); o.rotation.z = rz; g.add(o); return o; };
  // boots and legs
  for (const x of [-0.14, 0.14]) { add(geo.cyl, dark, x, 0.3, 0, 0.19, 0.34, 0.19); add(geo.sphere, dark, x, 0.11, 0.06, 0.26, 0.2, 0.36); }
  // body, belt, shoulders and swinging arms with hands
  add(geo.cyl, coat, 0, 0.76, 0, 0.52, 0.66, 0.42); add(geo.sphere, coat, 0, 1.08, 0, 0.62, 0.34, 0.44); add(geo.cyl, trim, 0, 0.55, 0, 0.55, 0.09, 0.45);
  for (const x of [-1, 1]) { add(geo.cyl, coat, x * 0.36, 0.83, 0, 0.16, 0.48, 0.16, x * 0.35); add(geo.sphere, skin, x * 0.45, 0.56, 0, 0.17, 0.17, 0.17); }
  // a big friendly head with ears
  add(geo.sphere, skin, 0, 1.45, 0, 0.56, 0.54, 0.54);
  for (const x of [-0.28, 0.28]) add(geo.sphere, skin, x, 1.42, 0, 0.11, 0.14, 0.09);
  if (sq) {
    add(geo.sphere, hat, 0, 1.61, -0.01, 0.66, 0.46, 0.66); add(geo.cyl, hat, 0, 1.54, 0, 0.72, 0.06, 0.72); add(geo.cyl, trim, 0, 1.6, -0.01, 0.665, 0.07, 0.665);
    add(geo.box, gear, 0, 0.84, -0.3, 0.38, 0.42, 0.2); add(geo.box, trim, 0, 0.9, -0.41, 0.3, 0.07, 0.03); // rescue pack with a bright stripe
  } else {
    add(geo.sphere, hat, 0, 1.53, -0.07, 0.64, 0.56, 0.6); add(geo.cone, hat, 0, 1.74, -0.18, 0.4, 0.36, 0.4);
    add(geo.cyl, gear, 0.08, 0.92, -0.3, 0.2, 0.62, 0.2, -0.45); // quiver across the back
    for (const [x, y] of [[0.22, 1.28], [0.3, 1.24], [0.26, 1.34]]) add(geo.cone, trim, x, y, -0.3, 0.09, 0.16, 0.09, -0.45);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 6, 14, Math.PI), gear);
    bow.position.set(0.5, 0.78, 0.12); bow.rotation.set(0, Math.PI / 2, -Math.PI / 2); g.add(bow);
  }
  return g;
}

function makeEnemy(th, boss, trait) {
  const g = new THREE.Group();
  if (trait === 'swim') {
    // a swimmer in the water: head and shoulders above the surface, arms on a float
    g.add(mesh(geo.sphere, M(0xf2c9a0), 0, 0.55, 0, 0.55, 0.55, 0.55));
    g.add(mesh(geo.sphere, M(0x3a2a1a), 0, 0.72, -0.05, 0.57, 0.4, 0.57));
    g.add(mesh(geo.cyl, M(0x2a8ac8), 0, 0.18, 0, 0.75, 0.35, 0.6));
    return g;
  }
  if (trait === 'log' || trait === 'wreck') {
    // floating logs (the wreck is a bigger pile of them)
    const n = trait === 'wreck' ? 4 : 1;
    for (let i = 0; i < n; i++) {
      const log = mesh(geo.cyl, M(0x8a5a2a), (i % 2) * 0.9 - 0.45, 0.25 + Math.floor(i / 2) * 0.45, (i % 3) * 0.3 - 0.3, 0.55, 2.6, 0.55);
      log.rotation.z = Math.PI / 2;
      log.rotation.y = (i * 37 % 40 - 20) * 0.02;
      g.add(log);
    }
    if (trait === 'wreck') g.add(mesh(geo.box, M(0x6a4a22), 0, 1.1, 0, 2.6, 0.5, 1.6));
    return g;
  }
  if (trait === 'target' || trait === 'grand') {
    // a wooden target dummy on the far bank: post, board, rings, gold centre — nobody is hurt
    g.add(mesh(geo.cyl, M(0x8a5a2a), 0, 0.8, 0, 0.22, 1.6, 0.22));
    const board = mesh(geo.cyl, M(0xf4f0e0), 0, 1.9, 0, 1.5, 0.18, 1.5);
    board.rotation.x = Math.PI / 2;
    g.add(board);
    const ringM = mesh(geo.cyl, M(0xe83a2a), 0, 1.9, 0.1, 0.95, 0.18, 0.95);
    ringM.rotation.x = Math.PI / 2;
    g.add(ringM);
    const bull = mesh(geo.cyl, M(0xffd23a), 0, 1.9, 0.2, 0.42, 0.18, 0.42);
    bull.rotation.x = Math.PI / 2;
    g.add(bull);
    if (trait === 'grand') g.scale.setScalar(2.2);
    return g;
  }
  // legacy look (unused by the current themes)
  g.add(mesh(geo.cyl, M(0x8a3a8a), 0, 0.8, 0, 0.6, 1.0, 0.45));
  g.add(mesh(geo.sphere, M(0xb86ab8), 0, 1.55, 0, 0.62, 0.62, 0.6));
  g.add(mesh(geo.cyl, M(0x3a3a44), -0.15, 0.22, 0, 0.2, 0.45, 0.2));
  g.add(mesh(geo.cyl, M(0x3a3a44), 0.15, 0.22, 0, 0.2, 0.45, 0.2));
  g.scale.setScalar(boss ? 2.6 : 1);
  return g;
}

class Game {
  constructor(el, config, post, th) {
    this.th = th;
    this.el = el;
    this.post = post || (() => {});
    I.setLang(config.lang);
    I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound(th.id);
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: I.getLang(), girl: config.gender === 'girl', clips: LANE_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    const p = th.prefix;
    this.p = p;
    if (!document.getElementById(`${p}-style`)) document.head.append(h('style', { id: `${p}-style` }, css(p, th.panel[0], th.panel[1], th.accent)));
    this.root = h('div', { class: `${p}-root`, dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.layer = h('div', { class: `${p}-layer` });
    this.mode = 'menu';
    this.clock = 0;
    this.objs = new Map();
    this.units = [];
    this.fx = [];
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
    try {
      const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' });
      await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _three() {
    const th = this.th;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    polish(this.renderer, { exposure: 0.96, saturation: 1.2, glow: 0.28, span: 26 });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.root.prepend(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(th.sky);
    this.scene.fog = new THREE.Fog(th.fog, 30, 120);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.3, 900);
    this.scene.add(new THREE.HemisphereLight(0xeaf6ff, th.id === 'squad' ? 0x3a7a3a : 0x2a5a8a, 1.5));
    const sun = new THREE.DirectionalLight(th.id === 'squad' ? 0xfff4dc : 0xffb070, 1.2);
    sun.position.set(-20, 40, -10);
    this.scene.add(sun);
    this.world = new THREE.Group();
    this.scene.add(this.world);
    this.squadG = new THREE.Group();
    this.scene.add(this.squadG);
    // The squad: every rescuer/archer is the same figure, so one merged template per material drawn as an InstancedMesh (5 calls for up to 80 figures).
    const tpl = makeUnit(th);
    mergeRigid(tpl);
    this.unitInst = [];
    for (const part of tpl.children) {
      if (!part.isMesh) continue;
      part.updateMatrix(); // single pieces were not merged and still carry their own placement: bake it
      const im = new THREE.InstancedMesh(part.geometry.clone().applyMatrix4(part.matrix), part.material, 80);
      im.frustumCulled = false;
      im.count = 0;
      this.unitInst.push(im);
      this.squadG.add(im);
    }
    this.unitN = 0;
    this.cntSprite = null;
    const bg = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 6, 4), new THREE.MeshBasicMaterial({ color: th.id === 'squad' ? 0xffe27a : 0xfff2c0 }), 240);
    bg.frustumCulled = false;
    this.bulletMesh = bg;
    this.scene.add(bg);
  }

  _resize() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.cw < this.ch ? 70 : 56;
    this.camera.updateProjectionMatrix();
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    const move = (e) => { if (this.mode === 'play' && this.run && this.dragging) this.run.steer(((e.clientX - this.root.getBoundingClientRect().left) / this.cw) * 2 - 1); };
    this.root.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; this.dragging = true; move(e); });
    this.root.addEventListener('pointermove', move);
    const up = () => { this.dragging = false; };
    this.root.addEventListener('pointerup', up);
    this.root.addEventListener('pointercancel', up);
    this._onKey = (e) => {
      if (!this.run || this.mode !== 'play') return;
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') { if (k === 'arrowleft' || k === 'a') this.run.targetX = -(ROAD - 0.8); if (k === 'arrowright' || k === 'd') this.run.targetX = ROAD - 0.8; } else if (['arrowleft', 'arrowright', 'a', 'd'].includes(k)) this.run.targetX = 0;
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  // ---- world --------------------------------------------------------------------------------------------------------

  _buildWorld(L, level = 0) {
    for (const c of [...this.world.children]) { this.world.remove(c); c.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    this.objs.clear();
    const th = this.th;
    const sq = th.id === 'squad';
    const sc = levelScene(th.id, level);
    this.scene.background = skyTex(sc.sky, sc.fog);
    // a real sky with a low sun (it changes from stop to stop) and moving water
    const HOUR = [['#1f5fb8', '#ffb46a', 0.14], ['#1458b0', '#fff0b0', 0.3], ['#3a3a80', '#ff9a4a', 0.09]][level % 3];
    const low = new THREE.Color(sc.fog).lerp(new THREE.Color(HOUR[1]), 0.35);
    const dir = [level % 2 ? 0.28 : -0.28, HOUR[2], 1];
    for (const o of [this.sky, this.water]) if (o) { this.scene.remove(o); o.geometry.dispose(); o.material.dispose(); }
    this.sky = makeSkyDome({ top: HOUR[0], mid: sc.sky, horizon: `#${low.getHexString()}`, sun: HOUR[1], sunDir: dir, clouds: 0.85, cloudColor: '#fff4e8' });
    this.sky.scale.setScalar(0.4);
    this.scene.add(this.sky);
    this.water = makeWater(sq ? ROAD * 2 + 0.6 : 300, L + (sq ? 80 : 200), { color: sc.water, low: `#${low.getHexString()}`, high: HOUR[0], sun: HOUR[1], sunDir: dir },
      { segX: sq ? 24 : 120, segZ: 260, amp: sq ? 0.55 : 1.4, far: 150 });
    this.water.position.set(0, sq ? 0.01 : -3.85, L / 2);
    this.scene.add(this.water);
    if (this.scene.fog) this.scene.fog.color.set(sc.fog);
    if (sq) this.world.add(mesh(geo.box, M(sc.ground), 0, -0.6, L / 2, 120, 0.2, L + 160)); // a bridge has the river below it, not land
    this.deckMat?.map.dispose(); this.deckMat?.dispose(); this.deckMat = sq ? null : paving(th.road, L + 80);
    this.world.add(mesh(geo.box, this.deckMat ?? M(sc.water), 0, sq ? -0.45 : -0.1, L / 2, ROAD * 2 + 0.6, 0.2, L + 80));
    for (let z = 4; z < L + 60; z += 6) {
      for (const x of [-1.6, 1.6]) {
        if (!sq) this.world.add(mesh(geo.box, M(0x6a6458), x, 0.02, z, 0.15, 0.02, 2.6));
        else this.world.add(mesh(geo.sphere, M((z - 4) % 12 ? 0xffffff : 0xe8523a), x, 0.05, z, 0.32, 0.26, 0.32)); // a river has floating lane buoys, not painted road lines
      }
    }
    if (sq) {
      // the Nile valley: a strip of green fields with white village houses, then the hills of the desert on the horizon
      const greens = [0x5aa83a, 0x7cc044, 0x3f9438, 0xc8c050];
      for (const side of [-1, 1]) {
        for (let z = 0, i = side > 0 ? 1 : 0; z < L + 120; z += 9, i++) {
          this.world.add(mesh(geo.box, M(greens[i % 4]), side * (ROAD + 6.5), -0.46, z, 10, 0.12, 8.4));
          this.world.add(mesh(geo.box, M(greens[(i + 2) % 4]), side * (ROAD + 17.5), -0.46, z + 4, 10.5, 0.12, 8.4));
          if (i % 4 === 1) {
            const x = side * (ROAD + 15 + (i % 3) * 2);
            this.world.add(mesh(geo.box, M(0xfff0d8), x, 0.8, z, 2.6, 2.4, 2.6), mesh(geo.cone, M(i % 8 === 1 ? 0xd8603a : 0x3a9ac0), x, 2.6, z, 3.2, 1.3, 3.2));
            this.world.add(mesh(geo.box, M(0x6a4428), x - side * 1.33, 0.4, z, 0.08, 1.3, 0.7));
          }
        }
        for (let z = 20, i = 0; z < L + 200; z += 26, i++) this.world.add(mesh(geo.sphere, M(i % 2 ? 0xd8b878 : 0xc8a466), side * (ROAD + 38 + (i % 3) * 7), -1.5, z, 30, 8 + (i % 3) * 3, 34));
      }
    }
    for (const side of [-1, 1]) {
      this.world.add(mesh(geo.box, M(sc.bank), side * (ROAD + 0.5), 0.45, L / 2, 0.7, 0.9, L + 80));
      for (let z = 10; z < L + 60; z += 14) {
        const k = (z / 14) | 0;
        if (sq) {
          // a palm on the bank; between the palms, this reach's own dressing
          const px = side * (ROAD + 1.8);
          const trunk = mesh(geo.cyl, M(0x8a6a2a), px, 2.2, z, 0.35, 4.4, 0.35);
          trunk.rotation.z = -side * 0.08;
          this.world.add(trunk);
          const top = px + side * 0.18;
          for (let f = 0; f < 7; f++) { // drooping fronds around the crown
            const a = (f / 7) * Math.PI * 2 + k; const droop = 0.38 + (f % 2) * 0.22;
            const leaf = mesh(geo.cone, M(f % 2 ? 0x2f8f34 : 0x4ab03c), top + Math.sin(a) * Math.cos(droop) * 1.15, 4.6 - Math.sin(droop) * 1.15, z + Math.cos(a) * Math.cos(droop) * 1.15, 0.75, 2.4, 0.16);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.set(Math.PI / 2 + droop, a, 0);
            this.world.add(leaf);
          }
          for (let f = 0; f < 3; f++) this.world.add(mesh(geo.sphere, M(0xc8641e), top + (f - 1) * 0.22, 4.25, z + (f % 2) * 0.22, 0.32, 0.42, 0.32)); // dates
          if (k % 2) this._dress(side, z + 3, sc.dress);
        } else {
          // stone blocks and the bridge lamps; between them, this bridge's own dressing
          this.world.add(mesh(geo.box, M(0x6a6458), side * (ROAD + 0.5), 1.1, z, 0.9, 0.7, 1.2));
          this.world.add(mesh(geo.cyl, M(0x3a3a44), side * (ROAD + 1.6), 2.5, z + 4, 0.16, 5, 0.16));
          this.world.add(mesh(geo.sphere, M(0xfff0b0, 0xfff0b0), side * (ROAD + 1.6), 5.2, z + 4, 0.7, 0.7, 0.7));
          if (k % 2) this._dress(side, z + 3, sc.dress);
          if (sc.dress === 'truss') { // Imbaba: a steel truss beam over the deck at every bay
            this.world.add(mesh(geo.box, M(0x4c4c50), 0, 7.6, z, (ROAD + 1) * 2, 0.5, 0.5));
            this.world.add(mesh(geo.box, M(0x5c5c62), side * (ROAD + 0.9), 3.8, z, 0.45, 7.6, 0.45));
          }
        }
      }
    }
    if (!sq) {
      this.world.add(mesh(geo.box, new THREE.MeshBasicMaterial({ color: sc.water }), 0, -4.5, L / 2, 300, 0.2, L + 200));
      const foam = new THREE.MeshBasicMaterial({ color: new THREE.Color(sc.water).lerp(new THREE.Color(0xffffff), 0.45) });
      for (let i = 0; i < 260; i++) { const side = i % 2 ? 1 : -1; this.world.add(mesh(geo.box, foam, side * (ROAD + 3 + ((i * 37) % 41)), -3.85, (i * 17) % (L + 60), 1.6 + (i % 3), 0.04, 0.22)); }
      // the deck's stone faces and its piers standing in the water, and a few feluccas sailing by
      for (const side of [-1, 1]) this.world.add(mesh(geo.box, M(0x7a6a52), side * (ROAD + 0.7), -0.7, L / 2, 0.5, 1.4, L + 80));
      for (let z = 8; z < L + 60; z += 16) for (const side of [-1, 1]) this.world.add(mesh(geo.cyl, M(0x8a7a60), side * (ROAD - 0.2), -2.4, z, 1.5, 3.4, 1.5));
      // the city on both banks: a green corniche, then buildings with lit windows and a tower here and there
      const walls = [0xd8b48a, 0xc89a7a, 0xe8cca0, 0xb0968a, 0xd0c0b0];
      for (const side of [-1, 1]) {
        this.world.add(mesh(geo.box, M(0x5a7a48), side * (ROAD + 44), -3.2, L / 2, 30, 1.2, L + 200));
        for (let z = 6, i = side > 0 ? 2 : 0; z < L + 190; z += 8, i++) {
          const x = side * (ROAD + 34 + ((i * 13) % 11)); const hh = 4 + ((i * 7) % 9);
          this.world.add(mesh(geo.box, M(walls[i % 5]), x, -2.6 + hh / 2, z, 4.4, hh, 5.6));
          for (let f = 0; f < Math.floor(hh / 2); f++) this.world.add(mesh(geo.box, M(0xffe49a, 0x8a6a20), x - side * 2.22, -1.4 + f * 1.9, z, 0.06, 0.7, 4));
          if (i % 2) this.world.add(mesh(geo.sphere, M(0x3a8a3a), side * (ROAD + 30), -1.8, z + 3, 2.6, 2.6, 2.6));
          if (i % 13 === 5) { this.world.add(mesh(geo.cyl, M(0xe8d8b8), x + side * 4, 6, z, 1.6, 18, 1.6), mesh(geo.sphere, M(0x3aa0a0), x + side * 4, 15.4, z, 2.6, 2.2, 2.6)); }
        }
      }
      for (let z = 20, k = 0; z < L + 40; z += 34, k++) {
        const x = (k % 2 ? 1 : -1) * (ROAD + 9 + (k % 3) * 4);
        this.world.add(mesh(geo.box, M(0x8a4a2a), x, -3.5, z, 1.4, 0.7, 4), mesh(geo.cyl, M(0x6a4a2a), x, -1.2, z, 0.14, 4.6, 0.14));
        const sail = mesh(geo.cone, M(0xfff4dc), x, -0.7, z - 0.7, 1.8, 3.8, 0.12); this.world.add(sail);
      }
    } else {
      const ripple = new THREE.MeshBasicMaterial({ color: new THREE.Color(sc.water).lerp(new THREE.Color(0xffffff), 0.4) });
      for (let i = 0; i < 150; i++) this.world.add(mesh(geo.box, ripple, (((i * 23) % 19) / 19 - 0.5) * ROAD * 1.8, 0.015, (i * 13) % (L + 60), 0.9, 0.01, 0.12));
      for (let i = 0; i < 220; i++) { const side = i % 2 ? 1 : -1; const k = 0.7 + (i % 4) * 0.3; this.world.add(mesh(geo.sphere, M([0x2f8a3a, 0x5aa84a, 0x8ab84a][i % 3]), side * (ROAD + 3.4 + ((i * 29) % 17)), -0.35, (i * 11) % (L + 60), k * 1.5, k, k * 1.5)); }
    }
    this._landmark(L * 0.5, sc.dress, 1);
    this._landmark(L * 0.86, sc.dress, -1);
    // finish line
    this.world.add(mesh(geo.box, M(0xffffff, 0x8888ff), 0, 0.05, L + 6, ROAD * 2, 0.06, 1.2));
    // Draw-call saver: everything above is static, so merge it into a few meshes per material (chunks along the road keep culling).
    // The ground/road/river slabs are huge and always visible, so they stay out of the chunking via minGroup (single pieces are left alone).
    bakeStatic(this.world, { chunk: 36, axis: 'z' });
  }

  /** One code-drawn dressing set-piece for a level's own place (bank/bridge
   * side at distance z). All shapes, no files — the demo file budget holds. */
  _dress(side, z, kind) {
    const W = this.world;
    const bx = side * (ROAD + 4.6);
    switch (kind) {
      case 'granite': // Aswan / Aswan bridge: big pink-grey boulders
        W.add(mesh(geo.sphere, M(0xb08a7a), bx, 0.7, z, 3.2, 2.0, 2.6));
        W.add(mesh(geo.sphere, M(0x9a7a6e), bx + side * 1.6, 0.4, z + 1.6, 1.8, 1.2, 1.6));
        break;
      case 'lock': // Esna: lock bollards + a gate frame over the water
        W.add(mesh(geo.cyl, M(0x3a3a44), side * (ROAD + 1.6), 0.8, z, 0.5, 1.6, 0.5));
        W.add(mesh(geo.box, M(0x7c8474), bx, 1.6, z, 2.2, 3.2, 0.5));
        break;
      case 'temple': case 'pillars': { // Luxor / Sohag: a row of tall columns with capitals
        const stone = kind === 'temple' ? 0xd8bc8e : 0xefe6d0;
        for (let i = 0; i < 3; i++) {
          W.add(mesh(geo.cyl, M(stone), bx, 2.6, z - 2.4 + i * 2.4, 0.8, 5.2, 0.8));
          W.add(mesh(geo.box, M(stone), bx, 5.5, z - 2.4 + i * 2.4, 1.3, 0.7, 1.3));
        }
        break;
      }
      case 'pottery': // Qena: clay pots + a small kiln
        for (let i = 0; i < 3; i++) W.add(mesh(geo.sphere, M(0xb06a34), bx + (i - 1) * 1.1, 0.55, z + (i % 2) * 0.5, 0.95, 1.1, 0.95));
        W.add(mesh(geo.cyl, M(0x8a4a26), bx + side * 1.8, 1.1, z, 1.3, 2.2, 1.6));
        break;
      case 'cane': // Nag Hammadi: tall sugar-cane stalks
        for (let i = 0; i < 5; i++) {
          const cx = bx + (i - 2) * 0.8;
          W.add(mesh(geo.cyl, M(0x4aa244), cx, 2.4, z + (i % 3) * 0.5, 0.16, 4.8, 0.16));
          W.add(mesh(geo.cone, M(0x6abe52), cx, 5.1, z + (i % 3) * 0.5, 0.5, 0.9, 0.5));
        }
        break;
      case 'barrage': // Assiut: an arched barrage block on the bank
        W.add(mesh(geo.box, M(0xcfc4a8), bx, 1.7, z, 3.0, 3.4, 4.2));
        W.add(mesh(geo.cyl, M(0x2a7ab8), bx - side * 1.6, 1.0, z, 0.9, 2.0, 2.6));
        break;
      case 'cliff': // Minya: rock cliff chunks with dark tomb openings
        W.add(mesh(geo.box, M(0xbfa06c), bx + side * 1.2, 2.6, z, 3.6, 5.2, 4.6));
        W.add(mesh(geo.box, M(0x2e2418), bx - side * 0.75, 2.2, z - 1, 0.25, 1.8, 1.4));
        W.add(mesh(geo.box, M(0x2e2418), bx - side * 0.75, 2.2, z + 1.2, 0.25, 1.8, 1.4));
        break;
      case 'delta': // Benha: green field rows + orange trees
        W.add(mesh(geo.sphere, M(0x2e8a34), bx, 1.7, z, 2.6, 2.2, 2.6));
        for (let i = 0; i < 4; i++) W.add(mesh(geo.sphere, M(0xff8a1e), bx + (i - 1.5) * 0.8, 1.9 + (i % 2) * 0.5, z + (i % 3 - 1) * 0.7, 0.42, 0.42, 0.42));
        W.add(mesh(geo.cyl, M(0x7a5a2e), bx, 0.7, z, 0.3, 1.4, 0.3));
        break;
      case 'festival': // Tanta: a moulid tent + banner poles
        W.add(mesh(geo.cone, M(0xe84a6a), bx, 2.6, z, 3.4, 2.4, 3.4));
        W.add(mesh(geo.box, M(0xf4f0e0), bx, 1.0, z, 2.8, 2.0, 2.8));
        for (const dx of [-2.2, 2.2]) {
          W.add(mesh(geo.cyl, M(0x8a5a2a), bx + dx, 2.2, z + 2.4, 0.12, 4.4, 0.12));
          W.add(mesh(geo.cone, M(dx < 0 ? 0xffd23a : 0x2a9ae8), bx + dx, 4.2, z + 2.4, 0.55, 0.8, 0.55));
        }
        break;
      case 'domes': // Mansoura: colourful houses with domes
        W.add(mesh(geo.box, M(0xf2d8a8), bx, 1.3, z, 2.8, 2.6, 3.0));
        W.add(mesh(geo.sphere, M(0x3aa88a), bx, 3.1, z, 1.7, 1.2, 1.7));
        W.add(mesh(geo.box, M(0xe88a5a), bx + side * 2.6, 1.0, z + 0.6, 2.0, 2.0, 2.2));
        break;
      case 'boats': { // Damietta: a little fishing boat riding at the bank
        const fx = side * (ROAD + 2.6);
        W.add(mesh(geo.box, M(0xe84a3a), fx, 0.25, z, 1.6, 0.5, 4.2));
        W.add(mesh(geo.cyl, M(0x8a5a2a), fx, 1.6, z, 0.1, 3.2, 0.1));
        const sail = mesh(geo.cone, M(0xffffff), fx + 0.4, 2.0, z + 0.4, 1.6, 2.6, 0.15);
        W.add(sail);
        break;
      }
      case 'lions': // Qasr El Nil: a lion statue on a pedestal (body + head + mane)
        W.add(mesh(geo.box, M(0x6a6458), bx, 0.8, z, 1.8, 1.6, 2.6));
        W.add(mesh(geo.box, M(0x8a6a34), bx, 2.1, z, 1.1, 0.9, 1.9));
        W.add(mesh(geo.sphere, M(0x6e5226), bx, 2.6, z + 1.15, 0.85, 0.85, 0.85));
        W.add(mesh(geo.sphere, M(0x8a6a34), bx, 2.55, z + 1.35, 0.6, 0.6, 0.6));
        break;
      case 'city': { // El Galaa: street-level city buildings of varied heights
        const cols = [0xd8c8a8, 0xb8c4cc, 0xe0b090, 0xc4ccd8];
        for (let i = 0; i < 3; i++) {
          const hh = 3.5 + ((z * 7 + i * 3) % 4);
          W.add(mesh(geo.box, M(cols[(i + ((z / 14) | 0)) % 4]), bx + side * i * 1.4, hh / 2, z - 2.6 + i * 2.6, 2.4, hh, 2.4));
        }
        break;
      }
      case 'highway': { // 6th of October: an ELEVATED flyover runs beside the deck — pillars, a raised roadway, little cars on top; low buildings behind it. (Split from 'city' in the CERT D audit: the two bridges shared one dressing case and read as the same place.)
        const fx = bx + side * 1.2;
        W.add(mesh(geo.box, M(0x8a8478), fx, 5.2, z, 3.2, 0.5, 26));
        for (const dz of [-9, 0, 9]) W.add(mesh(geo.box, M(0x6e6a62), fx, 2.6, z + dz, 0.7, 5.2, 0.7));
        const carCols = [0xe84a3a, 0x2a9ae8, 0xffd23a, 0x3aa88a];
        for (let i = 0; i < 3; i++) W.add(mesh(geo.box, M(carCols[(i + ((z / 14) | 0)) % 4]), fx + (i - 1) * 0.7, 5.85, z - 8 + i * 7, 1.1, 0.8, 2.2));
        W.add(mesh(geo.box, M(0xd8c8a8), bx + side * 4.6, 2.2, z - 3, 2.6, 4.4, 2.6));
        W.add(mesh(geo.box, M(0xb8c4cc), bx + side * 4.6, 1.6, z + 3.4, 2.4, 3.2, 2.4));
        break;
      }
      case 'sea': // Stanley: corniche wall + white wave caps on the water side
        W.add(mesh(geo.box, M(0xd8d2c2), side * (ROAD + 1.7), 0.9, z, 0.8, 1.8, 5.5));
        for (let i = 0; i < 3; i++) W.add(mesh(geo.sphere, M(0xffffff), side * (ROAD + 3.4), 0.12, z - 2 + i * 2, 1.1, 0.25, 0.7));
        break;
      case 'palms': // Minya bridge: extra palms + a hut on the far bank
        W.add(mesh(geo.box, M(0xe8dcc0), bx, 1.1, z, 2.8, 2.2, 3.4));
        W.add(mesh(geo.cone, M(0xc86a2a), bx, 2.9, z, 3.4, 1.6, 3.4));
        break;
      case 'steppyr': // Beni Suef: small stepped sandstone stacks along the bank
        W.add(mesh(geo.box, M(0xd8bc84), bx, 0.8, z, 3.2, 1.6, 3.2));
        W.add(mesh(geo.box, M(0xcdb078), bx, 2.1, z, 2.2, 1.0, 2.2));
        break;
      case 'pyramids': // Giza: a small pyramid silhouette far on the desert edge
        W.add(mesh(geo.cone, M(0xd8bc84), side * (ROAD + 13), 2.2, z, 6.5, 4.4, 6.5));
        W.add(mesh(geo.sphere, M(0xbfa06c), bx, 0.4, z + 1.5, 1.6, 0.9, 1.4));
        break;
      case 'skyline': { // Cairo: nearer buildings between the palms (see also 'city')
        const cols = [0xd8c8a8, 0xb8c4cc, 0xe0b090];
        for (let i = 0; i < 2; i++) {
          const hh = 4 + ((z * 5 + i * 3) % 4);
          W.add(mesh(geo.box, M(cols[(i + ((z / 14) | 0)) % 3]), bx + side * i * 1.6, hh / 2, z - 1.4 + i * 2.8, 2.6, hh, 2.6));
        }
        break;
      }
      case 'lighthouse': // Rosetta: a striped pole on the bank + white wave caps
        W.add(mesh(geo.cyl, M(0xe83a2a), side * (ROAD + 1.8), 1.5, z, 0.35, 3.0, 0.35));
        W.add(mesh(geo.cyl, M(0xffffff), side * (ROAD + 1.8), 2.2, z, 0.37, 1.4, 0.37));
        for (let i = 0; i < 3; i++) W.add(mesh(geo.sphere, M(0xffffff), side * (ROAD + 3.2), 0.1, z - 2 + i * 2, 1.2, 0.25, 0.8));
        break;
      case 'dam': // Aswan Dam bridge: heavy concrete blocks along the deck
        W.add(mesh(geo.box, M(0x9a9a94), bx, 1.8, z, 3.4, 3.6, 4.4));
        W.add(mesh(geo.box, M(0xffffff), side * (ROAD + 2.6), 0.25, z, 1.0, 0.4, 3.6));
        break;
      case 'cablestay': // Tahya Misr: white pylon stubs + a red deck marker
        W.add(mesh(geo.cyl, M(0xe8e8e4), side * (ROAD + 1.7), 2.6, z, 0.4, 5.2, 0.4));
        W.add(mesh(geo.box, M(0xe83a2a), side * (ROAD + 1.7), 5.4, z, 0.9, 0.5, 0.9));
        break;
      default: // any future kind: a hut, never a bare bank
        W.add(mesh(geo.box, M(0xe8dcc0), bx, 1.1, z, 2.8, 2.2, 3.4));
        W.add(mesh(geo.cone, M(0xc86a2a), bx, 2.9, z, 3.4, 1.6, 3.4));
        break;
    }
  }

  /** The big set-piece of a level's place, placed mid-level and again near
   * the end on the other side — the postcard view of that reach/bridge. */
  _landmark(z, kind, side) {
    const W = this.world;
    const fx = side * (ROAD + 17);
    switch (kind) {
      case 'pyramids':
        W.add(mesh(geo.cone, M(0xd8bc84), fx, 5, z, 15, 10, 15));
        W.add(mesh(geo.cone, M(0xcdb078), side * (ROAD + 26), 3.6, z + 9, 11, 7.2, 11));
        W.add(mesh(geo.cone, M(0xe2c88e), side * (ROAD + 10), 2.4, z + 12, 7, 4.8, 7));
        break;
      case 'steppyr':
        for (let i = 0; i < 4; i++) W.add(mesh(geo.box, M(0xd8bc84), fx, 1 + i * 1.6, z, 13 - i * 2.8, 2, 13 - i * 2.8));
        break;
      case 'skyline': // Cairo: tower + a cluster of tall buildings
        W.add(mesh(geo.cyl, M(0xc8ccd4), fx, 9, z, 1.6, 18, 1.6));
        W.add(mesh(geo.sphere, M(0x9aa2ae), fx, 19, z, 3.4, 2.6, 3.4));
        for (let i = 0; i < 4; i++) W.add(mesh(geo.box, M(i % 2 ? 0xb8c4cc : 0xd8c8a8), side * (ROAD + 10 + i * 4), 4 + i, z - 10 + i * 6, 3.4, 8 + i * 2, 3.4));
        break;
      case 'lighthouse': // Rosetta: a red-white striped lighthouse at the sea mouth
        for (let i = 0; i < 4; i++) W.add(mesh(geo.cyl, M(i % 2 ? 0xe83a2a : 0xffffff), side * (ROAD + 6), 1.5 + i * 2.6, z, 2.2 - i * 0.25, 2.6, 2.2 - i * 0.25));
        W.add(mesh(geo.sphere, M(0xffe27a, 0xffe27a), side * (ROAD + 6), 12.6, z, 1.1, 1.1, 1.1));
        break;
      case 'dam': // Aswan Dam: two massive concrete blocks + white spillway foam
        for (const s of [-1, 1]) {
          W.add(mesh(geo.box, M(0x9a9a94), s * (ROAD + 6.5), 3.4, z, 7, 6.8, 16));
          W.add(mesh(geo.box, M(0xffffff), s * (ROAD + 2.8), 0.3, z, 1.2, 0.5, 12));
        }
        break;
      case 'cablestay': { // Tahya Misr: twin pylons with fan cables to the deck
        for (const s of [-1, 1]) {
          W.add(mesh(geo.cyl, M(0xe8e8e4), s * (ROAD + 1.2), 8, z, 0.7, 16, 0.7));
          for (let i = 0; i < 4; i++) {
            const dz = -14 + i * 9; // deck anchor offset from the pylon base
            const len = Math.hypot(14.5, dz);
            const cable = mesh(geo.cyl, M(0xd8d8d8), s * (ROAD + 0.6), 7.5, z + dz / 2, 0.06, len, 0.06);
            cable.rotation.x = Math.atan2(-dz, 14.5); // tilt the Y axis from deck anchor up to the pylon top
            W.add(cable);
          }
        }
        break;
      }
      case 'temple': // Luxor: an obelisk beside the columns
        W.add(mesh(geo.cone, M(0xd8a86a), fx * 0.55, 5.5, z, 1.8, 11, 1.8));
        break;
      case 'lock': // Esna: the lock gate frame spanning the river behind the boat's path
        W.add(mesh(geo.box, M(0x7c8474), -(ROAD + 3), 3, z, 4, 6, 1));
        W.add(mesh(geo.box, M(0x7c8474), ROAD + 3, 3, z, 4, 6, 1));
        break;
      default: break;
    }
  }

  _thing(t) {
    let o = this.objs.get(t.id);
    if (o) return o;
    const th = this.th;
    const g = new THREE.Group();
    if (t.kind === 'enemy') {
      g.add(makeEnemy(th, t.boss, t.trait));
      g.userData.label = sprite(String(Math.ceil(t.hp)), t.trait === 'swim' ? '#1a6a9a' : '#8a5a1a', t.boss ? 3.4 : 1.7, t.boss ? 1.7 : 0.85);
      g.userData.label.position.y = t.boss ? 5.6 : 2.6;
      g.add(g.userData.label);
    } else if (t.kind === 'gate') {
      const pos = t.val >= 0;
      const panel = mesh(geo.box, new THREE.MeshBasicMaterial({ color: pos ? 0x3a8aff : 0xff3a4a, transparent: true, opacity: 0.45 }), 0, 1.8, 0, t.w, 3.4, 0.2);
      panel.userData.keepMesh = true;
      g.add(panel);
      g.add(mesh(geo.box, M(pos ? 0x2a5ac8 : 0xc82a3a), -t.w / 2, 1.8, 0, 0.3, 3.6, 0.3));
      g.add(mesh(geo.box, M(pos ? 0x2a5ac8 : 0xc82a3a), t.w / 2, 1.8, 0, 0.3, 3.6, 0.3));
      g.userData.panel = panel;
      g.userData.last = null;
    } else if (t.kind === 'cage') {
      g.add(mesh(geo.box, M(0x9a9aa4), 0, 1.3, 0, t.w, 0.2, 2));
      for (let i = -3; i <= 3; i++) g.add(mesh(geo.cyl, M(0x6a6a78), (i * t.w) / 7, 1.3, 1, 0.1, 2.6, 0.1));
      g.add(mesh(geo.box, M(0x9a9aa4), 0, 2.6, 0, t.w, 0.2, 2));
      if (th.id === 'squad') {
        // a fishing net with two little ducklings inside
        for (let i = 0; i < 2; i++) {
          const duck = new THREE.Group();
          duck.add(mesh(geo.sphere, M(0xffd23a), 0, 0.55, 0, 0.55, 0.5, 0.6));
          duck.add(mesh(geo.sphere, M(0xffd23a), 0, 0.95, 0.25, 0.38, 0.38, 0.38));
          duck.add(mesh(geo.cone, M(0xff8a2a), 0, 0.9, 0.55, 0.22, 0.3, 0.22));
          duck.position.set(-0.6 + i * 1.2, 0, 0);
          g.add(duck);
        }
      } else {
        for (let i = 0; i < 2; i++) { const u = makeUnit(th); u.position.set(-0.6 + i * 1.2, 0, 0); g.add(u); }
      }
      g.userData.label = sprite(String(Math.ceil(t.hp)), '#3a3a58', 1.5, 0.75);
      g.userData.label.position.y = 3.5;
      g.add(g.userData.label);
    } else if (t.kind === 'crate') {
      g.add(mesh(geo.box, M(0x8a6a3a), 0, 0.8, 0, 1.6, 1.6, 1.6));
      g.add(mesh(geo.box, M(0xc8a05a), 0, 1.65, 0, 1.7, 0.12, 1.7));
      const s = sprite(th.weapon[0], null, 1.6, 1.6);
      s.position.y = 3.1;
      g.add(s);
      g.userData.label = sprite(String(Math.ceil(t.hp)), '#3a3a58', 1.2, 0.6);
      g.userData.label.position.y = 2.2;
      g.add(g.userData.label);
    }
    for (const c of g.children) if (c.userData && c.userData.panel) c.userData.keepMesh = true;
    mergeRigid(g);
    this.world.add(g);
    this.objs.set(t.id, g);
    return g;
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); }

  _soundPill() {
    const pill = h('button', { class: `${this.p}-soundpill`, onclick: () => this.sound.unlock() }, I.t('sound'));
    this.layer.append(pill);
    const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); };
    tick();
  }

  hint(text, ms = 3000) {
    if (!this.hintEl) return;
    this.hintEl.textContent = text;
    this.hintEl.classList.add('show');
    clearTimeout(this._ht);
    this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms);
  }

  showMenu() {
    const p = this.p;
    const th = this.th;
    this.mode = 'menu';
    this.run = null;
    this._clear();
    this.sound.setMode(false);
    this._buildWorld(300, this.levelIndex ?? 0);
    this._clearUnits();
    const ar = I.getLang() !== 'en';
    const lvs = h('div', { class: `${p}-lvs` }, th.names.map((nm, i) => {
      const lock = i + 1 > this.save.unlocked;
      const st = this.save.stars[i + 1] || 0;
      return h('button', { class: `${p}-lv${lock ? ' lock' : ''}`, 'aria-label': `${I.t('level')} ${i + 1}`, onclick: () => { if (lock) { this.hint(I.t('locked')); return; } this.sound.play('tap'); this.start(i); } },
        h('i', {}, lock ? '🔒' : th.icon), h('span', {}, I.num(i + 1)), h('span', {}, '⭐'.repeat(st) || '·'));
    }));
    const shop = h('div', { style: 'display:flex;gap:calc(var(--u)*2);width:100%' },
      this._shopBtn('bow', th.bow, BOW_COST, 3), this._shopBtn('rank', th.rank, RANK_COST, 4));
    const albumBtn = th.id === 'squad'
      ? h('button', { class: `${p}-btn alt`, onclick: () => { this.sound.play('tap'); this.showAlbum(); } }, '📖 ', I.t('album'))
      : null;
    this.layer.append(h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` },
      h('div', { class: `${p}-logo` }, th.icon + ' ', th.title[ar ? 0 : 1]),
      h('div', { class: `${p}-small` }, I.t('drag')),
      h('div', { class: `${p}-pill` }, `🪙 ${I.num(this.save.coins)}`),
      shop, lvs, albumBtn,
      h('button', { class: `${p}-btn dark`, onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this.hintEl = h('div', { class: `${p}-hint` });
    this.layer.append(this.hintEl);
    this._soundPill();
  }

  /** Crew album (squad only): save-derived — a friend is earned by completing
   * their reach. Earned cards show icon + name + fact; locked cards are
   * silhouettes and the derivation never hands their fact to this screen. */
  showAlbum() {
    const p = this.p;
    this.mode = 'album';
    this.run = null;
    this._clear();
    this.sound.setMode(false);
    this._buildWorld(300, 0);
    this._clearUnits();
    const en = I.getLang() === 'en';
    const entries = crewAlbum(this.save);
    const earned = entries.filter((e) => e.unlocked).length;
    const card = (e) => e.unlocked
      ? h('div', { style: 'background:rgba(255,255,255,.16);border-radius:calc(var(--u)*3);padding:calc(var(--u)*2);text-align:center' },
        h('div', { style: 'font-size:calc(var(--u)*8)' }, e.icon),
        h('div', { style: 'font-weight:900' }, en ? e.name.en : e.name.ar),
        h('div', { style: 'opacity:.75;font-size:calc(var(--u)*3)' }, en ? e.name.ar : e.name.en),
        h('div', { style: 'font-size:calc(var(--u)*3.4);line-height:1.5' }, en ? e.fact.en : e.fact.ar),
        HAS_FACT_CLIPS && h('button', { style: 'font-family:inherit;font-weight:900;font-size:calc(var(--u)*3.2);color:#fff;background:rgba(255,255,255,.25);border:calc(var(--u)*.4) solid rgba(255,255,255,.7);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*2.4);cursor:pointer', 'aria-label': I.t('listen'), onclick: () => { this.voice.unlock(); this.voice.playClip(crewClipName(e), en ? e.fact.en : e.fact.ar); } }, '🔊 ', I.t('listen')),
        h('div', {}, '⭐'.repeat(this.save.stars[e.id] || 0)))
      : h('div', { style: 'background:rgba(0,0,0,.25);border-radius:calc(var(--u)*3);padding:calc(var(--u)*2);text-align:center' },
        h('div', { style: 'font-size:calc(var(--u)*8);filter:brightness(0);opacity:.55' }, '🦆'),
        h('div', { style: 'font-weight:900' }, '🔒 ؟؟؟'),
        h('div', { style: 'font-size:calc(var(--u)*3.4)' }, I.t('lockedFact')));
    this.layer.append(h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` },
      h('div', { class: `${p}-logo` }, '📖 ', I.t('album')),
      h('div', { class: `${p}-small` }, I.t('albumSub')),
      h('div', { class: `${p}-pill` }, `🛟 ${I.num(earned)}/${I.num(entries.length)}`),
      h('div', { style: 'display:grid;grid-template-columns:repeat(2,1fr);gap:calc(var(--u)*2);width:100%' }, entries.map(card)),
      h('button', { class: `${p}-btn dark`, onclick: () => this.showMenu() }, I.t('menu')))));
    this.hintEl = h('div', { class: `${p}-hint` });
    this.layer.append(this.hintEl);
    this._soundPill();
  }

  _shopBtn(key, names, costs, max) {
    const ar = I.getLang() !== 'en';
    const lv = this.save[key];
    const cost = lv >= max ? null : costs[lv];
    return h('button', { class: `${this.p}-bld${cost !== null && this.save.coins >= cost ? ' can' : ''}`, style: 'flex:1', onclick: () => {
      if (cost === null || this.save.coins < cost) return;
      this.save.coins -= cost; this.save[key] += 1; this.post({ type: 'save', save: this.save }); this.sound.play('weapon'); this.showMenu();
    } }, h('i', {}, key === 'bow' ? this.th.weapon[0] : '🎖️'), h('span', {}, `${names[ar ? 0 : 1]} ${I.num(lv)}/${I.num(max)}`), h('small', {}, cost === null ? I.t('max') : `🪙 ${I.num(cost)}`));
  }

  start(i) {
    const p = this.p;
    this.voice.say('count');
    this.levelIndex = i;
    this.run = new Run({ level: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1, bow: this.save.bow, rank: this.save.rank, theme: this.th.id });
    this._buildWorld(this.run.L, i);
    this._clearUnits();
    this.mode = 'play';
    this.paused = false;
    this._clear();
    this.sound.setMode(true);
    this.coinEl = h('span', {}, '🪙 0');
    this.cntEl = h('span', {}, '');
    const back = h('button', { class: `${p}-round`, 'aria-label': I.t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: `${p}-round`, 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.barEl = h('b', { style: 'width:0%' });
    this.layer.append(h('div', { class: `${p}-top` }, back, h('div', { class: `${p}-pill` }, this.cntEl), h('div', { class: `${p}-pill` }, this.coinEl), pause),
      h('div', { class: `${p}-top`, style: 'top:calc(var(--u)*15)' }, h('span', {}, this.th.icon), h('div', { class: `${p}-bar` }, this.barEl), h('span', {}, '🏁'),
        this.th.id === 'archers' ? h('div', { class: `${p}-pill` }, `💨 ${windHint(this.run.wind)}`) : null));
    this.hintEl = h('div', { class: `${p}-hint`, style: 'top:calc(var(--u)*24)' });
    this.layer.append(this.hintEl);
    this._soundPill();
    this.hint(I.t('drag'), 3500);
    this.said = {};
  }

  togglePause() {
    if (this.mode !== 'play') return;
    const p = this.p;
    this.paused = !this.paused;
    if (this.paused) {
      this.pauseEl = h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` }, h('div', { class: `${p}-title` }, I.t('paused')),
        h('button', { class: `${p}-btn`, onclick: () => this.togglePause() }, I.t('resume')),
        h('button', { class: `${p}-btn dark`, onclick: () => this.start(this.levelIndex) }, I.t('again')),
        h('button', { class: `${p}-btn dark`, onclick: () => this.showMenu() }, I.t('menu'))));
      this.layer.append(this.pauseEl);
    } else if (this.pauseEl) this.pauseEl.remove();
  }

  _end(won) {
    const p = this.p;
    const r = this.run;
    this.save.coins += r.coins;
    if (won) {
      const lv = this.levelIndex + 1;
      this.save.stars[lv] = Math.max(this.save.stars[lv] || 0, r.stars);
      this.save.unlocked = Math.max(this.save.unlocked, Math.min(this.th.names.length, lv + 1));
    }
    this.post({ type: 'save', save: this.save });
    this.sound.play(won ? 'win' : 'lose');
    this.voice.say(won ? 'win' : 'lose');
    const last = this.levelIndex >= this.th.names.length - 1;
    this.layer.append(h('div', { class: `${p}-dim` }, h('div', { class: `${p}-card` },
      h('div', { class: `${p}-title` }, won ? I.t('win') : I.t('lost')),
      won ? h('div', { class: `${p}-stars` }, [1, 2, 3].map((s) => h('span', { class: s <= r.stars ? '' : 'off' }, '⭐'))) : null,
      h('div', { class: `${p}-pill` }, `${I.t('squad')}: ${I.num(r.n)}  ·  🪙 +${I.num(r.coins)}`),
      won && !last ? h('button', { class: `${p}-btn`, onclick: () => this.start(this.levelIndex + 1) }, I.t('next')) : null,
      h('button', { class: `${p}-btn alt`, onclick: () => this.start(this.levelIndex) }, I.t('again')),
      h('button', { class: `${p}-btn dark`, onclick: () => this.showMenu() }, I.t('menu')))));
  }

  // ---- frame --------------------------------------------------------------------------------------------------------

  _clearUnits() { this.unitN = 0; for (const im of this.unitInst) im.count = 0; if (this.cntSprite) { this.squadG.remove(this.cntSprite); this.cntSprite = null; } }

  _frame() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.clock += dt;
    if (this.mode === 'play' && !this.paused && this.run) this._update(dt);
    this._render(dt);
  }

  _update(dt) {
    const r = this.run;
    for (const e of r.step(dt)) {
      switch (e.type) {
        case 'volley': if (Math.random() < 0.5) this.sound.play('shoot'); break;
        case 'hit': break;
        case 'kill': this.sound.play('kill'); this.voice.say('trick'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 0.7, text: `+${e.coins}🪙` }); break;
        case 'gate': this.sound.play('gate', e.val); if (e.val > 0) this.voice.say('charge'); this.fx.push({ x: r.x, z: r.zs + 3, t: 0, life: 1, text: e.val >= 0 ? `+${e.val}` : `${e.val}` }); break;
        case 'free': this.sound.play('free'); this.voice.say('charge'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: `+${e.n}` }); break;
        case 'rescue': this.sound.play('free'); this.voice.say('pickup'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: `+${e.n} 🛟` }); break;
        case 'weapon': this.sound.play('weapon'); this.voice.say('charge'); this.fx.push({ x: e.x, z: e.z, t: 0, life: 1, text: `${this.th.weapon[0]}↑` }); break;
        case 'hurt': this.sound.play('hurt'); this.voice.say('bump'); this.fx.push({ x: r.x, z: r.zs + 2, t: 0, life: 1, text: `-${e.n}` }); break;
        case 'done': this._end(true); break;
        case 'lost': this._end(false); break;
        default: break;
      }
    }
    this.cntEl.textContent = `${this.th.icon} ${I.num(r.n)}`;
    this.coinEl.textContent = `🪙 ${I.num(r.coins)}`;
    this.barEl.style.width = `${Math.round(Math.min(1, r.zs / r.L) * 100)}%`;
    if (!this.said.gate && r.things.some((t) => t.kind === 'gate' && !t.dead && t.z - r.zs < 12 && t.z > r.zs)) { this.said.gate = 1; this.hint(this.th.gateHint ? this.th.gateHint[I.getLang() === 'en' ? 1 : 0] : I.t('gateHint'), 3500); }
    if (!this.said.cage && r.things.some((t) => t.kind === 'cage' && !t.dead && t.z - r.zs < 16 && t.z > r.zs)) { this.said.cage = 1; this.hint(this.th.cageHint ? this.th.cageHint[I.getLang() === 'en' ? 1 : 0] : I.t('cageHint'), 3500); }
    for (const f of this.fx) f.t += dt;
    this.fx = this.fx.filter((f) => f.t < f.life);
  }

  _render(dt) {
    const r = this.run;
    const camX = r ? -r.x * 0.5 : 0;
    const zs = r ? r.zs : 0;
    if (r) {
      // things
      for (const t of r.things) {
        const o = this.objs.get(t.id);
        if (t.dead || t.z < zs - 6 || t.z - zs > 90) { if (o) o.visible = false; continue; }
        const g = this._thing(t);
        g.visible = true;
        g.position.set(-t.x, 0, t.z);
        if (t.kind === 'gate') {
          const key = `${t.val}`;
          if (g.userData.last !== key) {
            g.userData.last = key;
            if (g.userData.num) g.remove(g.userData.num);
            const s = sprite(t.val >= 0 ? `+${t.val}` : `${t.val}`, t.val >= 0 ? '#2a6ae0' : '#e02a3a', 2.8, 1.4);
            s.position.y = 4.2;
            g.add(s);
            g.userData.num = s;
          }
        } else if (g.userData.label && t.hp !== undefined) {
          const key = `${Math.ceil(t.hp)}`;
          if (g.userData.last !== key) { g.userData.last = key; g.userData.label.material.map = labelTex(key, t.kind === 'enemy' ? (t.trait === 'swim' ? '#1a6a9a' : '#8a5a1a') : '#3a3a58'); g.userData.label.material.needsUpdate = true; }
        }
        if (t.kind === 'enemy' && t.trait === 'swim') g.position.y = Math.sin(this.clock * 3 + t.id * 1.7) * 0.12 - 0.05;
        else if (t.kind === 'enemy') g.rotation.y = Math.PI + Math.sin(this.clock * 6 + t.id) * 0.1;
        if (t.kind === 'crate') g.rotation.y = this.clock;
      }
      // squad formation
      const nU = Math.min(80, r.n);
      const cols = Math.min(6, Math.max(2, Math.ceil(Math.sqrt(r.n * 1.6))));
      const um = this._um || (this._um = new THREE.Matrix4());
      for (let i = 0; i < nU; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const rowN = Math.min(cols, r.n - row * cols);
        const px = (col - (rowN - 1) / 2) * 0.95;
        um.makeRotationZ(Math.sin(this.clock * 9 + i) * 0.09); // a running waddle
        um.setPosition(-r.x - px, Math.abs(Math.sin(this.clock * 9 + i)) * 0.14, zs - row * 1.0);
        for (const im of this.unitInst) im.setMatrixAt(i, um);
      }
      for (const im of this.unitInst) { im.count = nU; im.instanceMatrix.needsUpdate = true; }
      if (!this.cntSprite || this.cntKey !== r.n) {
        if (this.cntSprite) this.squadG.remove(this.cntSprite);
        this.cntKey = r.n;
        this.cntSprite = sprite(String(r.n), '#1a4a8a', 2.6, 1.3);
        this.squadG.add(this.cntSprite);
      }
      this.cntSprite.position.set(-r.x, 3.4, zs);
      // bullets
      const m = new THREE.Matrix4();
      let k = 0;
      for (const b of r.bullets) { if (k >= 240) break; m.makeTranslation(-b.x, b.y ?? 1.1, b.z); this.bulletMesh.setMatrixAt(k++, m); }
      m.makeScale(0, 0, 0);
      for (let j = k; j < Math.max(k, this.lastBullets || 0); j++) this.bulletMesh.setMatrixAt(j, m);
      this.lastBullets = k;
      this.bulletMesh.instanceMatrix.needsUpdate = true;
      this.bulletMesh.count = Math.max(k, 1);
    }
    // camera
    const tx = camX;
    this.camera.position.x += (tx - this.camera.position.x) * Math.min(1, dt * 4);
    this.camera.position.set(this.camera.position.x, this.cw < this.ch ? 8.2 : 6.6, zs - (this.cw < this.ch ? 12 : 10));
    this.camera.lookAt(this.camera.position.x * 0.6, 1.2, zs + 18);
    // floating text
    this._floaters();
    this.sky?.follow(this.camera);
    this.water?.update(performance.now() / 1000);
    this.renderer.render(this.scene, this.camera);
  }

  _floaters() {
    if (!this.fxEls) this.fxEls = [];
    const v = new THREE.Vector3();
    this.fx.forEach((f, i) => {
      let el = this.fxEls[i];
      if (!el) { el = h('div', { style: 'position:absolute;font-weight:900;color:#fff;text-shadow:0 0 6px #000,0 0 3px #000;pointer-events:none;font-size:calc(var(--u)*5)' }); this.layer.append(el); this.fxEls[i] = el; }
      v.set(-f.x, 2.2 + f.t * 2, f.z).project(this.camera);
      el.style.display = 'block';
      el.style.left = `${(v.x * 0.5 + 0.5) * this.cw}px`;
      el.style.top = `${(-v.y * 0.5 + 0.5) * this.ch}px`;
      el.style.opacity = String(1 - f.t / f.life);
      el.style.transform = 'translate(-50%,-50%)';
      el.textContent = f.text;
    });
    for (let i = this.fx.length; i < this.fxEls.length; i++) this.fxEls[i].style.display = 'none';
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }

  dispose() {
    this.renderer.setAnimationLoop(null);
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.ro) this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
    this.renderer.dispose();
    try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ }
    this.root.remove();
  }
}

export function makeApi(key) {
  const th = THEME[key];
  const api = {
    start(el, config, post) {
      const g = new Game(el, config || {}, post, th);
      api.last = g;
      return { dispose: () => g.dispose(), pause: () => g.pause() };
    },
  };
  window[th.glob] = api;
  return api;
}
