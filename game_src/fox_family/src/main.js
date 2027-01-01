// «أم الثعلب ومغامرات العيور» — Fox Family Rescue. Entry: window.FoxFamily.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Guide a fox mother one hop at a time across roads, rivers and railway tracks to a tree-stump den; lost cubs join a
// parade that follows her exact path. Three short levels (summer meadow, autumn woods, winter hills). No network,
// no links, no ads, no tracking. Everything drawn and played from code.
import { grade, sky } from '../../cozy_kit/scenery.js';
import { placeOf, makeLandmark, makeSide, makeGarland, makeAir, makeSparks } from './places.js';
import { bakeStatic, mergeRigid } from '../../cozy_kit/merge_static.js';
import * as THREE from 'three';
import { Trip, LEVELS, COLS, normalizeSave, HEROES } from './sim.js';
import { makeCine, makeSun, envFromSky } from '../../cozy_kit/cine.js';
import { mat, makeFox, animateFox, makeVehicle, makeTrain, makeLog, makeBerry, makeDen, laneTexture } from './models.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, CSS2, CSS3, h } from './ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { calmShake } from '../../cozy_kit/motion.js';

// only the recorded lines that fit this game (the shared bank was written for racing): the rest stays silent
const FOX_CLIPS = { go: 1, bump: 2, near: 1, win: 1 };

const C = 1.2; // one square
let beam = null;
/** At night every vehicle throws a warm pool of light ahead of it (the model drives along +x). */
function headlights(night, car) {
  if (!night) return car;
  if (!beam) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 64;
    const g = c.getContext('2d'), grad = g.createRadialGradient(14, 32, 4, 40, 32, 88);
    grad.addColorStop(0, 'rgba(255,240,180,.95)'); grad.addColorStop(1, 'rgba(255,220,130,0)');
    g.fillStyle = grad;
    g.beginPath(); g.moveTo(0, 24); g.lineTo(128, 2); g.lineTo(128, 62); g.lineTo(0, 40); g.fill();
    beam = { geo: new THREE.PlaneGeometry(2.6, 1.2), mat: new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }) };
  }
  const m = new THREE.Mesh(beam.geo, beam.mat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(2.1, 0.06, 0);
  car.add(m);
  return car;
}

/** Soft ripples for the rivers, as a normal map drawn in code. */
function wavesNormal() {
  const n = 128, c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d'), img = g.createImageData(n, n), k = (Math.PI * 2) / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = Math.cos(k * (3 * x + y)) * 0.55 + Math.cos(k * (7 * x - 4 * y)) * 0.35;
    const dy = Math.cos(k * (2 * y - x)) * 0.5 + Math.cos(k * (5 * y + 6 * x)) * 0.35;
    const i = (y * n + x) * 4;
    img.data[i] = 128 + dx * 90; img.data[i + 1] = 128 + dy * 90; img.data[i + 2] = 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(10, 1);
  return t;
}
const lowEnd = () => (navigator.deviceMemory ?? 4) <= 3 || (navigator.hardwareConcurrency ?? 4) <= 4;
const webglOk = () => {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); // this probe must not stay alive: phones allow only a few
    return !!gl;
  } catch (_) {
    return false;
  }
};
const CAR_COLORS = [0xe8342a, 0x2a8ae8, 0xffc21a, 0x7ad0f0, 0xff7ab8, 0x3ab85a];
const INTRO = 3.2; // seconds: look at the landmark, then fly down to the fox
const ease = (k) => k * k * (3 - 2 * k);

class Game {
  constructor(el, config, post) {
    calmShake(this);
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: FOX_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.quality = { low: lowEnd() };
    if (!document.getElementById('fx-style')) document.head.append(h('style', { id: 'fx-style', text: CSS + CSS2 + CSS3 }));
    this.root = h('div', { class: 'fx-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'fx-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'fx-cbtn', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'fx-loading', style: 'color:#f07a2a' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.5);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.root.prepend(this.renderer.domElement);
    // the shared «film» pass: soft glow, filmic colours, a gentle vignette
    this.cine = makeCine(this.renderer, { lite: this.quality.low, strength: 0.32, threshold: 1.2, exposure: 1.08, saturation: 1.2, vignette: 0.24, rays: 0 });
    this.layer = h('div', { class: 'fx-layer' });
    this.root.append(this.layer);
    this.camera = new THREE.PerspectiveCamera(48, 1, 0.5, 200);
    this.input = { pointer: null, ox: 0, oy: 0 };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    Promise.all([this._fonts()]).then(() => {
      this.loading.remove();
      this.showMenu();
      this.renderer.setAnimationLoop(() => this._frame());
    });
  }

  async _fonts() {
    try {
      const faces = [
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }),
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-Bold.ttf)`, { weight: '700' }),
      ];
      await Promise.race([Promise.all(faces.map((f) => f.load().then((ff) => document.fonts.add(ff)))), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _unit() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.cine?.setSize?.(this.cw * this.pr, this.ch * this.pr);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.cw < this.ch ? 62 : 46;
    this.camera.updateProjectionMatrix();
  }

  // ---- a level -------------------------------------------------------------------------------------------------------

  // behind the start: the same ground as the lanes, with the place's own things, so the bottom of the screen is alive
  _meadow(s, place, tex) {
    if (!tex.grass) { tex.grass = laneTexture('grass', this.season, place); tex.grass.wrapS = THREE.RepeatWrapping; tex.grass.repeat.set(5, 1); }
    const strip = new THREE.BoxGeometry(34, 0.3, C), skin = new THREE.MeshLambertMaterial({ map: tex.grass });
    for (let k = 1; k <= 6; k++) { const m = new THREE.Mesh(strip, skin); m.position.set(0, -0.15, k * C); s.add(m); }
    const rnd = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    for (let n = 0; n < 12; n++) {
      const thing = makeSide(place, n);
      thing.position.set((n % 2 ? 1 : -1) * (2.6 + rnd(n + 40) * 5) * C, 0, (1.2 + rnd(n + 80) * 3.6) * C);
      thing.scale.setScalar(0.55 + rnd(n) * 0.2);
      thing.rotation.y = (rnd(n + 9) - 0.5) * 0.8;
      s.add(thing);
    }
    if (place.desert || place.key === 'sinai') return;
    const bloom = new THREE.SphereGeometry(0.1, 8, 6), eye = new THREE.SphereGeometry(0.05, 6, 5);
    const petals = [0xffffff, 0xff8fb8, 0xb48cff, 0xff8a3a].map((col) => mat(col)), yellow = mat(0xffd23a);
    for (let n = 0; n < 40; n++) {
      // flowers grow in small patches of three
      const x = (rnd(n + 200) - 0.5) * 14 * C, z = (0.7 + rnd(n + 300) * 3.4) * C;
      for (let k = 0; k < 3; k++) {
        const f = new THREE.Mesh(bloom, petals[n % petals.length]);
        f.position.set(x + (k - 1) * 0.24, 0.07, z + (k % 2) * 0.22);
        f.scale.y = 0.6;
        const e = new THREE.Mesh(eye, yellow); e.position.y = 0.11; f.add(e);
        s.add(f);
      }
    }
  }

  /** Depth on the flat board: grass tufts and pebbles on the meadows, bright kerbs beside the roads, glints on water. */
  _dress(s, place) {
    const rnd = (n) => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v); };
    const green = !(place.desert || place.key === 'sinai');
    const grassRows = this.trip.rows.filter((w) => w.type === 'grass' || w.type === 'den').map((w) => w.r).concat([-1, -2, -3]);
    const many = (geo, material, per, y, sy, seed) => {
      const m = new THREE.InstancedMesh(geo, material, grassRows.length * per);
      const o = new THREE.Object3D();
      let n = 0;
      for (const r of grassRows) for (let k = 0; k < per; k++, n++) {
        o.position.set((rnd(n + seed) - 0.5) * 13 * C, y, -r * C + (rnd(n + seed + 7) - 0.5) * C * 0.86);
        o.rotation.set((rnd(n + 3) - 0.5) * 0.4, rnd(n + 5) * 6.3, (rnd(n + 9) - 0.5) * 0.4);
        o.scale.set(1, sy * (0.6 + rnd(n + seed + 11) * 0.8), 1);
        o.updateMatrix();
        m.setMatrixAt(n, o.matrix);
      }
      s.add(m);
    };
    const blade = new THREE.ConeGeometry(0.045, 0.24, 4);
    const tint = new THREE.Color(place.ground[0]).multiplyScalar(green ? 0.8 : 0.72);
    many(blade, new THREE.MeshLambertMaterial({ color: tint }), green ? 44 : 14, 0.1, 1, 1);
    many(blade, new THREE.MeshLambertMaterial({ color: new THREE.Color(place.ground[0]).lerp(new THREE.Color(0xfff2a0), 0.3) }), green ? 22 : 8, 0.09, 0.8, 400);
    many(new THREE.DodecahedronGeometry(0.085), new THREE.MeshLambertMaterial({ color: 0xcfc6b4 }), 5, 0.04, 0.7, 900);
    const kerb = new THREE.BoxGeometry(34, 0.09, 0.11), white = new THREE.MeshLambertMaterial({ color: 0xf2efe6 });
    const glint = new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: 0.75 });
    const dash = new THREE.BoxGeometry(0.55, 0.012, 0.05);
    this.glints = [];
    for (const w of this.trip.rows) {
      if (w.type === 'road') for (const side of [-1, 1]) { const m = new THREE.Mesh(kerb, white); m.position.set(0, 0.03, -w.r * C + side * (C / 2 - 0.05)); s.add(m); }
      if (w.type === 'river' || w.type === 'lily') for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(dash, glint); m.position.set((rnd(w.r * 13 + k) - 0.5) * 13 * C, -0.13, -w.r * C + (rnd(w.r * 7 + k) - 0.5) * C * 0.8); s.add(m); this.glints.push({ m, k: w.r + k, dir: w.dir || 1 }); }
    }
    // everything that stands up throws and takes the soft shadow
    s.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && o.material && !o.material.isShaderMaterial && !o.material.transparent) { o.receiveShadow = true; o.castShadow = !(o.geometry.parameters?.width >= 20) && o.geometry.type !== 'PlaneGeometry'; } });
  }

  _build(i) {
    if (this.scene) this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.levelIndex = i;
    const lv = LEVELS[i];
    this.trip = new Trip({ level: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.sound.setSeason(lv.season);
    this.season = lv.season;
    const place = (this.place = placeOf(i));
    const s = (this.scene = new THREE.Scene());
    s.background = new THREE.Color(place.sky[1]);
    s.fog = new THREE.Fog(new THREE.Color(place.sky[1]), 32, 78);
    s.add(sky({ top: place.sky[0], horizon: place.sky[1], clouds: place.night ? 0.12 : 0.55, stars: place.night ? 260 : 0, radius: 150 }));
    s.add(new THREE.HemisphereLight(place.night ? 0xa8bcff : 0xdcefff, place.night ? 0x3a2a4a : 0x8a7a4a, place.night ? 1.15 : 1.15));
    const sun = (this.sun = makeSun(s, { sun: place.night ? 0xb8c4ff : 0xffe6b8, sunPower: place.night ? 1.1 : 2.3, sunDir: [-0.55, 0.75, 0.38] }, { lite: this.quality.low, span: 16 }));
    this.gradeEl?.remove();
    this.gradeEl = grade(this.renderer.domElement, { edge: place.night ? 'rgba(6,6,30,.35)' : 'rgba(40,30,5,.14)' });
    const tex = {};
    this.vehicleModels = [];
    this.platformModels = [];
    this.trains = [];
    this.lastGarland = -9;
    this.trip.rows.forEach((row) => {
      const key = row.type === 'den' ? 'grass' : row.type;
      if (!tex[key]) { tex[key] = laneTexture(key, lv.season, place); tex[key].wrapS = THREE.RepeatWrapping; tex[key].repeat.set(5, 1); }
      const wet = row.type === 'river' || row.type === 'lily';
      const skin = wet ? new THREE.MeshStandardMaterial({ map: tex[key], roughness: 0.12, metalness: 0.3, normalMap: (this.waves = this.waves || wavesNormal()), normalScale: new THREE.Vector2(0.7, 0.7) })
        : row.type === 'road' ? new THREE.MeshStandardMaterial({ map: tex[key], roughness: 0.62, metalness: 0.05 }) : new THREE.MeshLambertMaterial({ map: tex[key] });
      const strip = new THREE.Mesh(new THREE.BoxGeometry(34, wet ? 0.1 : 0.3, C), skin);
      strip.position.set(0, row.type === 'river' || row.type === 'lily' ? -0.2 : -0.15, -row.r * C);
      s.add(strip);
      // the things of this place stand beside the grass rows (never on a road or in the water)
      if (row.type === 'grass' || row.type === 'den') {
        for (const side of [-1, 1]) {
          const n = row.r * 2 + (side > 0 ? 1 : 0);
          const near = makeSide(place, n);
          near.position.set(side * (COLS + 1.15 + (n % 3) * 0.25) * C, 0, -row.r * C);
          near.scale.setScalar(0.72);
          near.rotation.y = -side * 0.45;
          s.add(near);
          const back = makeSide(place, n + 1);
          back.position.set(side * (COLS + 3.6 + (n % 2)) * C, 0, -row.r * C - 0.3);
          back.rotation.y = -side * 0.7;
          s.add(back);
        }
        if (row.r > 2 && row.r < this.trip.den - 2 && row.r - (this.lastGarland ?? -9) >= 6) {
          const garland = makeGarland(place, (COLS + 0.75) * C);
          if (garland) { this.lastGarland = row.r; garland.position.z = -row.r * C - C * 0.42; s.add(garland); }
        }
      }
      if (row.type === 'road') row.items.forEach((it, k) => { const m = headlights(place.night, makeVehicle(it.kind, it.kind === 'tractor' ? 0x2f9a3a : it.kind === 'truck' ? [0xd83a3a, 0x8ac0e8, 0x3a6ad8][(row.r + k) % 3] : CAR_COLORS[(row.r + k) % CAR_COLORS.length])); m.rotation.y = row.dir > 0 ? 0 : Math.PI; s.add(m); this.vehicleModels.push({ m, it, row }); });
      if (row.type === 'river' || row.type === 'lily') row.items.forEach((it) => { const m = makeLog(it.len * C, it.kind); s.add(m); this.platformModels.push({ m, it, row }); });
      if (row.type === 'rail') {
        const tr = makeTrain();
        tr.visible = false;
        if (row.train.dir < 0) tr.rotation.y = Math.PI;
        s.add(tr);
        const lights = [];
        for (const side of [-1, 1]) {
          const post = new THREE.Group();
          post.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 6), mat(0xeaeaea)).translateY(0.8));
          const l = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshLambertMaterial({ color: 0x5a1010, emissive: 0xff2020, emissiveIntensity: 0 }));
          l.position.y = 1.6;
          post.add(l);
          post.position.set(side * (COLS + 0.9) * C, 0, -row.r * C + 0.5);
          s.add(post);
          lights.push(l);
        }
        this.trains.push({ m: tr, row, lights });
      }
    });
    this._meadow(s, place, tex);
    this._dress(s, place);
    // glossy paint, water and eyes mirror this place's own sky
    this.envRT?.dispose();
    this.envRT = envFromSky(this.renderer, { top: place.sky[0], horizon: place.sky[1], sunDir: [-0.55, 0.75, 0.38], sun: 0xfff0c0 }, place.ground[0]);
    s.environment = this.envRT.texture;
    s.environmentIntensity = place.night ? 0.45 : 0.6;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.MeshLambertMaterial({ color: place.ground[1] }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.31, 20 - C / 2);
    s.add(ground);
    const far = ground.clone();
    far.position.z = -this.trip.den * C - 20 - C / 2;
    s.add(far);
    const landmark = makeLandmark(place);
    landmark.position.z = -this.trip.den * C - 6.5;
    s.add(landmark);
    const den = makeDen(lv.season);
    den.position.set(0, 0, -this.trip.den * C - 0.4);
    s.add(den);
    this.berryModels = this.trip.berries.map((b) => { const m = makeBerry(); m.position.set(b.x * C, 0, -b.r * C); s.add(m); return m; });
    this.cubModels = this.trip.cubs.map((c) => { const m = makeFox(true, this.save.hero); m.root.position.set(c.x * C, 0, -c.r * C); s.add(m.root); m.call = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat(0xffd23a, 0xffaa00, 0.6)); m.call.position.y = 1.2; m.root.add(m.call); return m; });
    this.fox = makeFox(false, this.save.hero); this.restT = 1;
    s.add(this.fox.root);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    s.add(this.shadow);
    this.splash = this._drops(s);
    this.sparks = makeSparks(s);
    this.air = makeAir(place, s, this.quality.low);
    this.spinners = [];
    s.traverse((o) => { if (o.userData.spin) this.spinners.push(o); });
    // draw-call savers: moving things merge inside themselves (one call per material), the static scenery merges per z chunk
    const live = (o) => { o.userData.dynamic = true; };
    this.vehicleModels.forEach((v) => { live(v.m); mergeRigid(v.m); });
    this.platformModels.forEach((p) => { live(p.m); mergeRigid(p.m); });
    this.trains.forEach((t2) => { live(t2.m); mergeRigid(t2.m); t2.lights.forEach((l) => { l.userData.keepMesh = true; }); });
    this.berryModels.forEach((b) => { live(b); mergeRigid(b); });
    this.cubModels.forEach((c) => live(c.root));
    live(this.fox.root); live(this.shadow);
    bakeStatic(s, { chunk: 30 });
    this.cam = null;
    this.intro = 0;
    this.homeWalk = 0;
    this.wasHop = false;
  }

  _drops(scene) {
    const n = 80;
    const pos = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.22 }));
    pts.frustumCulled = false;
    scene.add(pts);
    for (let k = 0; k < n; k++) pos[k * 3 + 1] = -50;
    return { pos, vel: new Float32Array(n * 3), life: new Float32Array(n), g, i: 0, n };
  }

  _burst(x, z, n = 20, color) {
    const s = this.splash;
    if (color) s.g.userData.color = color;
    for (let k = 0; k < n; k++) {
      const i = s.i++ % s.n;
      const a = Math.random() * Math.PI * 2;
      s.pos.set([x, 0.3, z], i * 3);
      s.vel.set([Math.cos(a) * 2 * Math.random(), 2 + Math.random() * 3, Math.sin(a) * 2 * Math.random()], i * 3);
      s.life[i] = 0.7;
    }
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      if (this.mode !== 'play' || this.paused) return;
      this.input.pointer = e.pointerId;
      this.input.ox = e.clientX;
      this.input.oy = e.clientY;
    });
    root.addEventListener('pointerup', (e) => {
      if (e.pointerId !== this.input.pointer) return;
      this.input.pointer = null;
      const dx = e.clientX - this.input.ox;
      const dy = e.clientY - this.input.oy;
      // a swipe hops that way, a tap hops forward
      if (Math.hypot(dx, dy) < this.u * 4) this._hop('up');
      else if (Math.abs(dx) > Math.abs(dy)) this._hop(dx > 0 ? 'right' : 'left');
      else this._hop(dy < 0 ? 'up' : 'down');
    });
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('.fx-arrow')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      if (e.type !== 'keydown' || this.mode !== 'play') return;
      const k = e.key.toLowerCase();
      const map = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', ' ': 'up' };
      if (map[k]) { this._hop(map[k]); e.preventDefault(); }
      if (k === 'escape' || k === 'p') this.pause();
    };
    window.addEventListener('keydown', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'play') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'fx-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  _hop(dir) {
    if (this.mode !== 'play' || this.paused || !this.trip) return;
    if (this.intro > 0) { this._endIntro(); return; } // the first tap only skips the fly-over
    this.trip.hop(dir);
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.root.classList.remove('intro'); }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute() {
    const b = h('button', { class: 'fx-chip', style: 'pointer-events:auto;border:none;cursor:pointer;font-family:inherit', 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.unlock();
      this.sound.setMuted(!this.sound.muted);
      this.voice.setMuted(this.sound.muted);
      this.save.muted = this.sound.muted;
      this._saveNow();
      b.textContent = this.sound.muted ? '🔇' : '🔊';
    });
    return b;
  }
  _toastEl() { this.toastEl = h('div', { class: 'fx-toast' }); return this.toastEl; }
  toast(text, secs = 1.6) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }
  _topLeft() { return 'top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)'; }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this.sound.setMode('menu');
    this._build(Math.min(this.save.unlocked, LEVELS.length) - 1);
    this._clear();
    const nodes = LEVELS.map((lv, i) => {
      const locked = i + 1 > this.save.unlocked;
      const stars = this.save.stars[lv.id] ?? 0;
      const place = placeOf(i);
      return h('button', {
        class: `fx-place${locked ? ' lock' : ''}${i + 1 === this.save.unlocked ? ' next' : ''}`, 'aria-label': name(lv),
        style: `background:linear-gradient(160deg,${place.card[0]},${place.card[1]})`,
        onclick: () => { if (locked) { this.sound.play('no'); this.toast(t('locked')); return; } this.startLevel(i); },
      }, h('span', { class: 'ic' }, place.icon), locked ? h('span', { class: 'pad' }, '🔒') : null,
      this._names(lv), h('span', { class: 'stars' }, locked ? num(i + 1) : '⭐'.repeat(stars) + '☆'.repeat(3 - stars)));
    });
    this.layer.append(
      h('button', { class: 'fx-round', style: this._topLeft(), 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
      h('div', { class: 'fx-dim', style: 'background:rgba(30,40,50,.3)' },
        h('div', { class: 'fx-card fx-menu' },
          h('h2', { style: 'margin-top:calc(var(--u)*11)' }, '🦊 ', t('title')),
          h('div', { style: 'display:flex;gap:calc(var(--u)*1.6);justify-content:center;flex-wrap:wrap' }, HEROES.map((x) => {
            const open = this.save.berries >= x.need;
            return h('button', {
              class: 'fx-cbtn alt', 'aria-label': name(x), style: `padding:calc(var(--u)*1) calc(var(--u)*2.4);font-size:calc(var(--u)*5);${this.save.hero === x.id ? 'background:#ffd23a' : ''}${open ? '' : 'opacity:.65'}`,
              onclick: () => { if (!open) { this.sound.play('no'); this.toast(`🍓 ${num(x.need)}  ${name(x)}`); return; } this.save.hero = x.id; this._saveNow(); this.showMenu(); },
            }, x.icon, open ? '' : h('small', { style: 'font-size:calc(var(--u)*3)' }, ` 🍓${num(x.need)}`));
          })),
          h('div', { class: 'fx-places' }, nodes),
          h('button', { class: 'fx-cbtn', onclick: () => this.startLevel(Math.min(this.save.unlocked, LEVELS.length) - 1) }, '▶ ', t('play')))),
      this._toastEl(),
      h('div', { style: 'position:absolute;top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-end:calc(var(--u)*3);z-index:5' }, this._mute()),
    );
    this.powerTags = [];
    this.layer.querySelector('.fx-place.next')?.scrollIntoView({ block: 'nearest' });
  }

  /** A level's name: Arabic with English under it (the same size), or English alone. */
  _names(lv) {
    return h('span', { class: 'fx-names' }, getLang() === 'en' ? h('span', {}, lv.en) : [h('span', {}, lv.ar), h('span', { dir: 'ltr' }, lv.en)]);
  }

  startLevel(i) {
    this._build(i);
    this.mode = 'play';
    this.paused = false;
    this.sound.setMode('play');
    this.voice.say('go');
    this._hud();
    this.intro = INTRO;
    this.root.classList.add('intro');
    this.banner = h('div', { class: 'fx-banner' }, h('b', {}, this.place.icon), this._names(LEVELS[i]));
    this.layer.append(this.banner);
  }

  _endIntro() {
    this.intro = 0;
    this.root.classList.remove('intro');
    this.banner?.remove();
    if (this.levelIndex === 0) this.toast(t('how'), 3);
  }

  _hud() {
    this._clear();
    const tr = this.trip;
    this.hud = {
      cubs: h('div', { class: 'fx-chip' }, `🦊 ${num(0)}/${num(tr.cubs.length)}`),
      level: h('div', { class: 'fx-chip' }, `${t('level')} ${num(tr.level.id)}`),
      berries: h('div', { class: 'fx-chip' }, `🍓 ${num(0)}/${num(tr.berries.length)}`),
      goal: h('div', { class: 'fx-goal' }, t('goal')),
    };
    const arrow = (dir, glyph) => {
      const b = h('button', { class: `fx-arrow${dir === 'up' ? ' up' : ''}`, 'aria-label': dir }, glyph);
      b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._hop(dir); });
      return b;
    };
    this.layer.append(
      h('button', { class: 'fx-round', style: this._topLeft(), 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'),
      h('div', { class: 'fx-bar' }, this.hud.level, this.hud.berries, this.hud.cubs, this._mute()),
      this.hud.goal,
      h('div', { class: 'fx-arrows' }, arrow('left', '←'), arrow('down', '↓'), arrow('up', '↑'), arrow('right', '→')),
      this._toastEl(),
    );
    this._hc = {};
    this.powerTags = tr.powers.map((p) => {
      const g = h('div', { style: 'position:absolute;transform:translate(-50%,-50%);font-size:calc(var(--u)*8);pointer-events:none;filter:drop-shadow(0 0 6px #fff)' }, p.kind === 'shield' ? '🛡️' : '🚦');
      this.layer.append(g);
      return g;
    });
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.sound.suspend();
    const dim = h('div', { class: 'fx-dim' }, h('div', { class: 'fx-card' },
      h('h2', {}, t('paused')),
      h('button', { class: 'fx-cbtn', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); } }, '▶ ', t('resume')),
      h('button', { class: 'fx-cbtn alt', onclick: () => { this.sound.resume(); this.startLevel(this.levelIndex); } }, '↻ ', t('restart')),
      h('button', { class: 'fx-cbtn alt', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _complete() {
    const tr = this.trip;
    const r = tr.result;
    const i = this.levelIndex;
    this.mode = 'results';
    const id = LEVELS[i].id;
    this.save.stars[id] = Math.max(this.save.stars[id] ?? 0, r.stars);
    this.save.berries += r.berries;
    if (i + 2 > this.save.unlocked && i + 1 < LEVELS.length) this.save.unlocked = i + 2;
    this._saveNow();
    const got = [true, r.berries >= tr.berries.length, r.bumps === 0];
    got.forEach((g, k) => { if (g) setTimeout(() => this.sound.play('star', k), 300 + k * 250); });
    const last = i + 1 >= LEVELS.length;
    this.voice.say('win');
    const dim = h('div', { class: 'fx-dim' }, h('div', { class: 'fx-card' },
      h('h2', {}, last ? t('allHome') : t('complete')),
      h('div', { class: 'fx-where' }, this.place.icon, this._names(LEVELS[i])),
      h('div', { class: 'fx-row3' }, ['s1', 's2', 's3'].map((k, n) => h('div', { class: got[n] ? '' : 'off' }, h('b', {}, '⭐'), t(k)))),
      h('div', { style: 'font-weight:900' }, `🍓 ${t('berries')}: ${num(r.berries)}/${num(tr.berries.length)}   🦊 ${num(r.cubs)}/${num(r.of)}`),
      last ? h('div', { style: 'font-size:calc(var(--u)*10)' }, '🏡🦊🦊🦊') : null,
      h('div', { style: 'display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center' },
        !last ? h('button', { class: 'fx-cbtn', onclick: () => this.startLevel(i + 1) }, t('next'), ' ▶') : h('button', { class: 'fx-cbtn', onclick: () => this.startLevel(0) }, '▶ ', t('playAgain')),
        h('button', { class: 'fx-cbtn alt', onclick: () => this.startLevel(i) }, '↻ ', t('again')),
        h('button', { class: 'fx-cbtn alt', onclick: () => this.showMenu() }, t('menu')))));
    this.layer.append(dim);
  }

  _pop(text, x, r) {
    const v = new THREE.Vector3(x * C, 1.4, -r * C).project(this.camera);
    const tag = h('div', { class: 'fx-pop', style: `left:${(v.x * 0.5 + 0.5) * this.cw}px;top:${(-v.y * 0.5 + 0.5) * this.ch}px` }, text);
    this.layer.append(tag);
    setTimeout(() => tag.remove(), 1000);
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _playFrame(dt, time) {
    const tr = this.trip;
    if (this.intro > 0) {
      this.intro -= dt;
      tr._traffic(dt);
      tr.events = [];
      if (this.intro <= 0) this._endIntro();
      this._sync(dt, time);
      return;
    }
    const events = tr.step(dt);
    for (const e of events) {
      switch (e.type) {
        case 'hop': this.sound.play('hop'); break;
        case 'plop': this.sound.play('plop'); break;
        case 'power': this.sound.play('cub'); this.toast(t(e.kind === 'shield' ? 'shield' : 'red'), 2.4); break;
        case 'saved': this.sound.play('star', 1); this.toast(t('saved'), 1.6); break;
        case 'berry': this._pop(`+${num(1)} 🍓`, tr.fox.x, tr.fox.r); this.sound.play('berry', e.n); this.sparks.burst('star', tr.fox.x * C, 0.8, -tr.fox.r * C, 9, [0xffe04a, 0xffffff, 0xff8a3a]); break;
        case 'cub': this.sound.play('cub'); this.toast(t('cub'), 1.6); this.sparks.burst('heart', tr.fox.x * C, 1.0, -tr.fox.r * C, 12, [0xff4a7a, 0xff9ac0, 0xffd23a]); break;
        case 'stop': if (Math.abs(e.r - tr.fox.r) < 4) this.sound.play('stop'); break;
        case 'bump':
          this.sound.play(e.why === 'splash' ? 'splash' : 'bump');
          this._pop(e.why === 'splash' ? t('splash') : t('bump'), e.x, e.r);
          this._burst(e.x * C, -e.r * C, e.why === 'splash' ? 24 : 12);
          this.shake = 0.35;
          this.voice.say('bump');
          break;
        case 'trainWarn': if (Math.abs(e.r - tr.fox.r) < 5) { this.sound.play('trainWarn'); this.voice.say('near'); } break;
        case 'train': if (Math.abs(e.r - tr.fox.r) < 6) this.sound.play('train'); break;
        case 'den':
          this.sound.play('den');
          for (let k = 0; k < 4; k++) setTimeout(() => this.sparks.burst(k % 2 ? 'heart' : 'star', (k - 1.5) * 1.1, 2.2, -tr.den * C, 12, [0xff4a7a, 0xffd23a, 0x4ae0a0, 0x4ab0ff], 4), k * 180);
          this.hud.goal.textContent = t('welcome');
          for (let k = 0; k < tr.parade.length; k++) setTimeout(() => this.sound.play('march'), 300 + k * 300);
          break;
        case 'done': setTimeout(() => this.mode === 'play' && this._complete(), 300); break;
        default:
      }
    }
    // a friendly honk now and then near the fox
    if (Math.random() < dt * 0.08 && tr.row(tr.fox.r + 1).type === 'road') this.sound.play('honk');
    this._sync(dt, time);
    const hc = this._hc;
    if (hc.c !== tr.parade.length) { hc.c = tr.parade.length; this.hud.cubs.textContent = `🦊 ${num(tr.parade.length)}/${num(tr.cubs.length)}`; }
    if (hc.b !== tr.picked) { hc.b = tr.picked; this.hud.berries.textContent = `🍓 ${num(tr.picked)}/${num(tr.berries.length)}`; }
  }

  _sync(dt, time) {
    const tr = this.trip;
    for (const v of this.vehicleModels) { v.m.position.set(v.it.x * C, 0, -v.row.r * C); v.m.position.y = v.it.v > 0.5 ? Math.abs(Math.sin(time * 14 + v.it.x)) * 0.03 : 0; }
    for (const p of this.platformModels) { p.m.position.set(p.it.x * C, p.row.type === 'lily' ? -0.1 : -0.12 + Math.sin(time * 2 + p.it.x) * 0.03, -p.row.r * C); }
    for (const t2 of this.trains) {
      const st = t2.row.train;
      t2.m.visible = st.state === 'pass';
      t2.m.position.set(st.x * C, 0, -t2.row.r * C);
      t2.lights.forEach((l, k) => { l.material.emissiveIntensity = st.state !== 'wait' && Math.floor(time * 4 + k) % 2 ? 1 : 0; });
    }
    tr.berries.forEach((b, k) => { const m = this.berryModels[k]; if (b.taken) { m.scale.multiplyScalar(0.85); if (m.scale.x < 0.05) m.visible = false; m.position.y += dt * 2; } else { m.rotation.y = time * 1.5; m.position.y = Math.abs(Math.sin(time * 3 + k)) * 0.1; } });
    (this.powerTags || []).forEach((g, k) => {
      const p = tr.powers[k];
      const v = new THREE.Vector3(p.x * C, 0.9, -p.r * C).project(this.camera);
      g.style.display = p.taken || v.z > 1 || Math.abs(v.y) > 1.05 ? 'none' : 'block';
      g.style.left = `${(v.x * 0.5 + 0.5) * this.cw}px`;
      g.style.top = `${(-v.y * 0.5 + 0.5) * this.ch}px`;
    });
    if (this.waves) { this.waves.offset.x = time * 0.035; this.waves.offset.y = Math.sin(time * 0.7) * 0.06; }
    for (const g of this.glints || []) { g.m.position.x += g.dir * dt * 0.5; if (Math.abs(g.m.position.x) > 7 * C) g.m.position.x *= -0.98; g.m.scale.x = 0.5 + 0.5 * Math.abs(Math.sin(time * 2 + g.k)); }
    this.fox.root.traverse((o) => { o.visible = tr.safeT > 0 ? Math.floor(time * 12) % 2 === 0 || !o.isMesh : true; });
    tr.cubs.forEach((c, k) => {
      const m = this.cubModels[k];
      const px = c.x * C; const pz = -c.r * C;
      const dx = px - (m.px ?? px); const dz = pz - (m.pz ?? pz); m.px = px; m.pz = pz;
      const moving = c.found && Math.hypot(dx, dz) > 0.004;
      m.root.position.set(px, 0, pz);
      m.call.visible = !c.found;
      // a lost cub bounces and calls; a found one trots behind its mother on its own little legs
      const air = c.found ? 0 : Math.max(0, Math.sin(time * 4 + k * 2));
      if (!c.found) m.root.position.y = air * 0.18;
      animateFox(m, dt, time, { moving, air: air * 0.5, yaw: moving ? Math.atan2(-dx, -dz) : Math.PI + (k % 2 ? 0.7 : -0.7), seed: k + 1 });
    });
    // the fox: a leap for each hop with her legs stretched, then she turns to look at the child
    const f = tr.fox;
    const k = f.hop > 0 ? 1 - f.hop / 0.16 : 1;
    const x = (f.fx + (f.x - f.fx) * k) * C;
    const z = -(f.fr + (f.r - f.fr) * k) * C;
    const y = f.hop > 0 ? Math.sin(k * Math.PI) * 0.6 : 0;
    this.fox.root.position.set(x, y, z);
    const face = { up: 0, down: Math.PI, left: Math.PI / 2, right: -Math.PI / 2 }[f.face] ?? 0;
    this.restT = f.hop > 0 ? 0 : (this.restT ?? 1) + dt;
    if (this.wasHop && f.hop <= 0 && this.trip.row(f.r).type !== 'river') this.sparks.burst('dust', x, 0.1, z, 6, [this.place.key === 'sinai' ? 0xffffff : 0xe8d8b0], 1.2);
    this.wasHop = f.hop > 0;
    animateFox(this.fox, dt, time, { moving: this.restT < 0.12, air: f.hop > 0 ? k : 0, yaw: this.restT > 0.55 ? 2.6 : face });
    this.fox.root.rotation.z = f.bump > 0 ? Math.sin(time * 30) * 0.4 : 0;
    this.shadow.position.set(x, 0.02, z);
    this.shadow.scale.setScalar(1 - y * 0.6);
    // when home, the cubs march into the den
    if (tr.state !== 'play') { this.homeWalk = (this.homeWalk ?? 0) + dt; tr.cubs.forEach((c, i2) => { if (c.found) { const m = this.cubModels[i2]; m.root.position.z -= this.homeWalk * 0.8 * (i2 + 1); animateFox(m, dt, time, { moving: true, yaw: 0, seed: i2 + 1 }); } }); } else this.homeWalk = 0;
    this.sparks.step(dt);
    this.air(dt, time, z);
    for (const o of this.spinners) o.rotation.z += o.userData.spin * dt;
    const s = this.splash;
    for (let k2 = 0; k2 < s.n; k2++) {
      if (s.life[k2] <= 0) continue;
      s.life[k2] -= dt;
      s.vel[k2 * 3 + 1] -= 9 * dt;
      for (let a = 0; a < 3; a++) s.pos[k2 * 3 + a] += s.vel[k2 * 3 + a] * dt;
      if (s.life[k2] <= 0) s.pos[k2 * 3 + 1] = -50;
    }
    s.g.attributes.position.needsUpdate = true;
    // camera follows the fox's row, looking up the board
    const portrait = this.cw < this.ch;
    // closer and tilted (like the video): big tractors and trucks near the fox, the lanes ahead shrinking away
    const want = new THREE.Vector3(x * 0.45, portrait ? 12.6 : 8.5, z + (portrait ? 7.6 : 6.5));
    if (!this.cam) this.cam = want.clone();
    this.cam.lerp(want, Math.min(1, dt * 4));
    const look = new THREE.Vector3(this.cam.x, 0, this.cam.z - (portrait ? 7.6 : 6.5) - (portrait ? 4.2 : 2.2));
    let eye = this.cam;
    if (this.intro > 0) {
      const lz = -tr.den * C - 8;
      const k3 = ease(Math.min(1, Math.max(0, (INTRO - this.intro - 1.3) / (INTRO - 1.3))));
      eye = new THREE.Vector3(0, portrait ? 14 : 8.5, lz + (portrait ? 34 : 20)).lerp(this.cam, k3);
      look.lerpVectors(new THREE.Vector3(0, portrait ? 2.4 : 3.4, lz), look.clone(), k3);
    }
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 2);
    this.camera.position.set(eye.x + (Math.random() - 0.5) * this.shake * 0.3, eye.y, eye.z);
    this.camera.lookAt(look);
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (!this.trip) return;
    if (this.mode === 'play' && !this.paused) this._playFrame(dt, time);
    else if (this.mode !== 'play') { this.trip._traffic(dt); this.trip.events = []; this._sync(dt, time); }
    this.sun?.follow(this.camera.position.x, this.camera.position.z - 9);
    this.cine.render(this.scene, this.camera, { time: performance.now() / 1000 });
  }

  _adapt(dt) {
    this.frames.push(dt);
    if (this.frames.length < 90) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames.length = 0;
    if (avg > 1 / 40 && this.pr > 0.75) {
      this.pr = Math.max(0.75, this.pr - 0.25);
      this.renderer.setPixelRatio(this.pr);
      this._resize();
      this.goodWin = 0;
    } else if (avg < 1 / 57 && this.pr < this.maxPR && ++this.goodWin >= 4) {
      this.pr = Math.min(this.maxPR, this.pr + 0.25);
      this.renderer.setPixelRatio(this.pr);
      this._resize();
      this.goodWin = 0;
    }
  }

  dispose() {
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    clearInterval(this._pill);
    this.sound.dispose();
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      if (this.scene) this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      this.renderer.dispose();
      try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ }
    }
    if (this.ro) this.ro.disconnect();
    window.removeEventListener('keydown', this._onKey);
    document.removeEventListener('visibilitychange', this._onVis);
    this.root.remove();
  }
}

const api = {
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.FoxFamily = api;
export default api;
