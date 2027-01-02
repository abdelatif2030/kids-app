// «كرة العلكة العملاقة» — Gum Ball Roll. Entry: window.GumBall.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A small pink ball of sticky gum rolls through a colourful city: drag anywhere to roll. Things small enough stick to
// the ball and it grows: street clutter, then carts and umbrellas, cars, buses and buildings. Things still too big
// bounce the ball. Reach a gigantic size before the time runs out (no losing). No network, no links, no ads.
import * as THREE from 'three';
import { makeCine } from '../../cozy_kit/cine.js';
import { Child } from '../../cozy_kit/people3d.js';
import { Roll, THINGS, PICK, LEVELS, levelById, normalizeSave } from './sim.js';
import { kindGeometry, vcMat, makeGum } from './models.js';
import { buildWorld, dot as dotTexture, seen } from './world.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, h } from './ui.js';
import { calmShake } from '../../cozy_kit/motion.js';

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
const fmtD = (d) => (d < 10 ? d.toFixed(1) : String(Math.round(d)));
const fmtT = (s) => { const m = Math.floor(s / 60); const r = Math.floor(s % 60); return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`; };

const SKINS = { toys: 0xff4a4a, candy: 0xff5aa8, farm: 0xff8a2a, beach: 0x2ac0e8, city: 0xff5aa8, desert: 0x9a5ae8, snow: 0xe8483a, sea: 0xffc82a, fair: 0x4ac06a, space: 0x5ae8ff };
const RIVAL_SKINS = [0x5a7aff, 0x6ad84a, 0xffa01a];
const RIVAL_NAMES = [['فوفو', 'Fofo'], ['زيزو', 'Zizo'], ['لولو', 'Lulu']];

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
    this.quality = { low: lowEnd() };
    if (!document.getElementById('gb-style')) document.head.append(h('style', { id: 'gb-style', text: CSS }));
    this.root = h('div', { class: 'gb-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'gb-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'gb-btn blue', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'gb-loading' }, t('title'), h('i'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.6);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'gb-layer' });
    this.root.append(this.layer);
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.3, 900);
    this.camPos = new THREE.Vector3(0, 6, 20);
    this.camLook = new THREE.Vector3(0, 0, 0);
    this.input = { pointer: null, keys: new Set(), mx: 0, mz: 0 };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.cine = makeCine(this.renderer, { lite: this.quality.low, strength: 0.3, threshold: 1.25, exposure: 1.02, saturation: 1.14, vignette: 0.22, rays: 0.25 });
    this.girl = config.gender === 'girl';
    this._fonts().then(() => {
      this._setWorld(this.save.last || 'toys');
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
    this.land = this.cw > this.ch * 1.15;
    this.root.classList.toggle('gb-land', this.land);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.land ? 50 : 62;
    this.camera.updateProjectionMatrix();
  }

  // ---- the worlds ----------------------------------------------------------------------------------------------------

  _setWorld(id) {
    if (this.world) {
      this.world.scene.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
      this.world.scene.environment?.dispose();
    }
    const level = levelById(id);
    const w = (this.world = buildWorld(level, this.renderer, this.quality.low));
    this.scene = w.scene;
    this.city = w.things;
    this.walls = w.walls;
    this.unit = level.unit;
    this.gum = makeGum(SKINS[level.id]);
    this.scene.add(this.gum.root);
    this.stuck = new THREE.Group();
    this.gum.root.add(this.stuck);
    this.rivals = [];
    for (let i = 0; i < level.rivals; i++) {
      const o = makeGum(RIVAL_SKINS[i]);
      const face = new THREE.Group(); // two friendly eyes that look the way it rolls
      for (const x of [-0.17, 0.17]) {
        const white = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshLambertMaterial({ color: 0xffffff }));
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), new THREE.MeshBasicMaterial({ color: 0x1c2038 }));
        white.position.set(x, 0.14, 0.45); pupil.position.set(x, 0.14, 0.565); face.add(white, pupil);
      }
      face.visible = false; this.scene.add(o.root, face); o.face = face; o.root.visible = false;
      this.rivals.push(o);
    }
    this.kid = new Child(this.scene, { girl: this.girl, height: 2.4, coat: this.girl ? 0xe05a8a : 0xe9902a });
    this.kid.g.visible = false;
    this.trail = [];
    const tg = new THREE.CircleGeometry(0.5, 14);
    tg.rotateX(-Math.PI / 2);
    const trailColor = new THREE.Color(SKINS[level.id]).lerp(new THREE.Color(0xffffff), 0.35);
    for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: trailColor, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; this.scene.add(m); this.trail.push({ m, t: 9 }); }
    this.trailI = 0;
    this.sparks = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xffe27a, size: 0.4, map: dotTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.spark = { pos: new Float32Array(150 * 3).fill(-500), vel: new Float32Array(150 * 3), life: new Float32Array(150), i: 0 };
    this.sparks.geometry.setAttribute('position', new THREE.BufferAttribute(this.spark.pos, 3));
    this.sparks.frustumCulled = false;
    this.scene.add(this.sparks);
    this.picks = new Map();
    this.flying = [];
    this.q = new THREE.Quaternion();
    this.span = 30;
  }

  _hideThing(id) {
    const th = this.city[id];
    const mesh = this.world.inst.get(th.kind);
    mesh.setMatrixAt(th.slot, new THREE.Matrix4().makeScale(0, 0, 0));
    this.world.shade(th, false);
    mesh.instanceMatrix.needsUpdate = true;
    return th;
  }

  _moveThing(id) {
    const th = this.city[id];
    const mesh = this.world.inst.get(th.kind);
    mesh.setMatrixAt(th.slot, new THREE.Matrix4().compose(new THREE.Vector3(th.x, 0, th.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, th.a, 0)), new THREE.Vector3(seen(th), seen(th), seen(th))));
    this.world.shade(th, true);
    mesh.instanceMatrix.needsUpdate = true;
  }

  _pickupModel(type) {
    const g = new THREE.Group();
    const mat = (c) => new THREE.MeshBasicMaterial({ color: c });
    if (type === 'magnet') {
      const u = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.12, 10, 20, Math.PI), mat(0xe8322a)); u.rotation.z = Math.PI; g.add(u);
      for (const x of [-0.34, 0.34]) { const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.26, 12), mat(0xf4f4f8)); tip.position.set(x, 0.12, 0); g.add(tip); }
    } else {
      const r = new THREE.Mesh(kindGeometry('rocket'), vcMat); r.scale.setScalar(0.9); r.position.y = -0.45; g.add(r);
    }
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.05, 8, 32), mat(type === 'magnet' ? 0xff8a8a : 0xffe23a));
    halo.rotation.x = Math.PI / 2; halo.position.y = -0.5; g.add(halo);
    return g;
  }

  _burst(x, y, z, n, p) {
    const S = this.spark;
    for (let i = 0; i < n; i++) {
      const k = S.i++ % 150;
      const a = Math.random() * 6.28;
      S.pos.set([x, y, z], k * 3);
      S.vel.set([Math.cos(a) * p * Math.random(), Math.random() * p, Math.sin(a) * p * Math.random()], k * 3);
      S.life[k] = 0.6;
    }
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('.gb-dim')) return;
      if (this.mode !== 'play' || this.paused) return;
      const r = root.getBoundingClientRect();
      this.input.pointer = e.pointerId;
      this.input.ox = e.clientX - r.left;
      this.input.oy = e.clientY - r.top;
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.input.pointer) return;
      const r = root.getBoundingClientRect();
      const dx = e.clientX - r.left - this.input.ox;
      const dy = e.clientY - r.top - this.input.oy;
      const l = Math.hypot(dx, dy);
      if (l < this.u * 1.2) { this.input.mx = this.input.mz = 0; return; }
      const k = Math.min(1, l / (this.u * 8)) / l;
      this.input.mx = dx * k;
      this.input.mz = dy * k;
      this.moved = true;
    });
    const up = (e) => { if (e.pointerId === this.input.pointer) { this.input.pointer = null; this.input.mx = this.input.mz = 0; } };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') { this.input.keys.add(k); if (this.mode === 'play' && (k === 'escape' || k === 'p')) this.pause(); } else this.input.keys.delete(k);
      if (this.mode === 'play' && k.startsWith('arrow')) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) { if (this.mode === 'play') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'gb-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => { this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none'; }, 700);
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.hud = null; }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute(cls) {
    const b = h('button', { class: `gb-pause ${cls}`, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.unlock();
      this.sound.setMuted(!this.sound.muted);
      this.save.muted = this.sound.muted;
      this._saveNow();
      b.textContent = this.sound.muted ? '🔇' : '🔊';
    });
    return b;
  }
  _toastEl() { this.toastEl = h('div', { class: 'gb-toast' }); return this.toastEl; }
  toast(text, secs = 2.4) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }

  _fmt(d) { return `${num(fmtD(d * this.unit.k))} ${this.unit[getLang() === 'en' ? 'en' : 'ar']}`; }
  _fmtIn(level, d) { return `${num(fmtD(d * level.unit.k))} ${level.unit[getLang() === 'en' ? 'en' : 'ar']}`; }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this.g = null;
    this.sound.setMode('menu');
    this.sound.roll(0, 0, false);
    this._clear();
    const cards = LEVELS.map((l, i) => {
      const rec = this.save.levels[l.id];
      return h('button', { class: `gb-level${l.id === this.world.level.id ? ' on' : ''}`, style: `--c1:#${l.look.sky[0].toString(16).padStart(6, '0')};--c2:${l.look.ground[0]}`, onclick: () => this.start(l.id) },
        h('em', {}, num(i + 1)), h('span', { class: 'ic' }, l.icon), h('b', {}, name(l)),
        h('span', { class: 'st' }, [1, 2, 3].map((k) => h('i', { class: rec && k <= rec.stars ? '' : 'off' }, '⭐'))),
        h('small', {}, rec ? `${t('best')}: ${this._fmtIn(l, rec.best)}${rec.mission ? ' ✅' : ''}` : t('new')));
    });
    this.layer.append(
      h('div', { class: 'gb-pick' },
        h('div', { class: 'gb-pick-top' },
          h('button', { class: 'gb-round', 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
          h('h1', {}, t('title')),
          this._mute('gb-round')),
        h('div', { class: 'gb-levels' }, cards)),
      this._toastEl(),
    );
  }

  start(id = this.world.level.id) {
    this._setWorld(id);
    this.save.last = id;
    this.g = new Roll({ level: id, things: this.city, easy: this.age <= 4, seed: 1 + this.save.plays });
    this.mode = 'play';
    this.paused = false;
    this.moved = false;
    this.sound.setMode('play');
    this._hud();
    this.camPos.set(0, 4, 18);
    this.camLook.set(0, 0.5, 6);
    this.kid.g.visible = true;
    const l = this.g.level;
    this.toast(`${l.icon} ${name(l)}  ·  ${t('mission')}: ${getLang() === 'en' ? l.mission.en : l.mission.ar}`, 4.5);
    this.clock.getDelta();
  }

  _hud() {
    this._clear();
    const pill = (label, b, extra) => h('div', { class: 'gb-pill' }, h('small', {}, label), b, extra);
    this.hud = {
      d: h('b', {}, h('i'), h('span')),
      goal: h('b', {}, h('i'), h('span')),
      goalBar: h('i', { style: 'width:0%' }),
      time: h('b', {}, '⏱ ', h('span')),
      bigger: h('div', { class: 'gb-bigger' }, h('b', {}, t('bigger')), h('span')),
      count: h('div', { class: 'gb-count' }),
      mission: h('div', { class: 'gb-mission' }),
      combo: h('div', { class: 'gb-combo' }),
      power: h('div', { class: 'gb-power' }),
    };
    this.hud.timePill = pill(t('timeLeft'), this.hud.time);
    this.layer.append(
      h('div', { class: 'gb-pills' }, pill(t('diameter'), this.hud.d), pill(t('nextGoal'), this.hud.goal, h('div', { class: 'bar' }, this.hud.goalBar)), this.hud.timePill),
      this.hud.mission,
      this.hud.combo,
      this.hud.power,
      this.hud.bigger,
      this.hud.count,
      h('button', { class: 'gb-pause', 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '❚❚'),
      this._mute('gb-mute'),
      this._toastEl(),
    );
    this._hc = {};
  }

  _count(text) {
    const c = this.hud.count;
    c.textContent = text;
    c.classList.remove('pop');
    void c.offsetWidth;
    c.classList.add('pop');
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.input.pointer = null;
    this.input.mx = this.input.mz = 0;
    this.sound.suspend();
    const dim = h('div', { class: 'gb-dim' }, h('div', { class: 'gb-card' },
      h('h2', {}, t('paused')),
      h('button', { class: 'gb-btn', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); this.clock.getDelta(); } }, '▶ ', t('resume')),
      h('button', { class: 'gb-btn blue', onclick: () => { this.sound.resume(); this.start(); } }, '↻ ', t('restart')),
      h('button', { class: 'gb-btn blue', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _results() {
    const g = this.g;
    const r = g.result;
    const id = g.level.id;
    this.mode = 'results';
    this.sound.roll(0, 0, false);
    this.sound.setMode('menu');
    const old = this.save.levels[id] || { best: 0, stars: 0, mission: false };
    const isBest = r.d > old.best;
    this.save.levels[id] = { best: Math.max(old.best, Math.round(r.d * 10) / 10), stars: Math.max(old.stars, r.stars), mission: old.mission || r.mission };
    this.save.best = Math.max(this.save.best, Math.round(r.d * 10) / 10);
    this.save.stars = Math.max(this.save.stars, r.stars);
    this.save.plays++;
    this._saveNow();
    this.sound.play('win');
    [0, 1, 2].forEach((k) => k < r.stars && setTimeout(() => this.sound.play('star', k), 700 + k * 280));
    const next = LEVELS[LEVELS.findIndex((l) => l.id === id) + 1];
    this.layer.append(h('div', { class: 'gb-dim' }, h('div', { class: 'gb-card' },
      h('h2', {}, t('timeUp')),
      h('div', { class: 'gb-sub' }, t('finalSize')),
      h('div', { class: 'gb-big' }, this._fmt(r.d)),
      h('div', { class: 'gb-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= r.stars ? '' : 'off' }, '⭐'))),
      h('div', { class: 'gb-sub' }, `${t('collected')} ${num(r.collected)} ${t('things')}${r.mission ? '  ·  ' + t('missionDone') : ''}`),
      isBest ? h('div', { class: 'gb-sub', style: 'color:#b81a6a' }, t('newBest')) : h('div', { class: 'gb-sub' }, `${t('best')}: ${this._fmt(this.save.levels[id].best)}`),
      h('div', { class: 'gb-sub', style: 'color:#b81a6a' }, t('win')),
      next ? h('button', { class: 'gb-btn', onclick: () => this.start(next.id) }, `${next.icon} ${t('next')}`) : null,
      h('button', { class: next ? 'gb-btn blue' : 'gb-btn', onclick: () => this.start(id) }, '↻ ', t('again')),
      h('button', { class: 'gb-btn blue', onclick: () => this.showMenu() }, t('menu')))));
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _playFrame(dt, time) {
    const g = this.g;
    const k = this.input.keys;
    let mx = this.input.mx;
    let mz = this.input.mz;
    if (k.has('arrowleft') || k.has('a')) mx -= 1;
    if (k.has('arrowright') || k.has('d')) mx += 1;
    if (k.has('arrowup') || k.has('w')) mz -= 1;
    if (k.has('arrowdown') || k.has('s')) mz += 1;
    g.setMove(mx, mz);
    const before = g.state;
    for (const e of g.step(dt)) this._event(e, g);
    // the backdrop buildings around the plaza are walls until the ball is huge
    for (const w of this.walls) {
      const dx = g.ball.x - w.x;
      const dz = g.ball.z - w.z;
      const d = Math.hypot(dx, dz);
      if (d < g.r + w.r && g.d < w.s * 1.2) { g.ball.x = w.x + (dx / d) * (g.r + w.r); g.ball.z = w.z + (dz / d) * (g.r + w.r); }
    }
    if (before === 'roll' && g.state === 'done') setTimeout(() => this.mode === 'play' && this.g === g && this._results(), 1600);
    this._sync(dt, time);
  }

  _event(e, g) {
    const S = this.sound;
    switch (e.type) {
      case 'count': S.play('count'); this._count(num(e.n)); break;
      case 'go': S.play('go'); this._count(t('go')); setTimeout(() => this.mode === 'play' && !this.moved && this.toast(t('hint'), 3), 1200); break;
      case 'tick': S.play('tick', e.n); break;
      case 'stick': {
        const th = this._hideThing(e.id);
        const grp = THINGS[e.kind].g;
        const rel = Math.min(1, e.s / (e.from * PICK));
        if (grp === 4) { S.play('rumble'); this.shake = 0.6; } else if (e.kind === 'police') S.play('siren'); else if (grp === 3) S.play('horn'); else if (['car', 'taxi', 'truck', 'tractor', 'snowmobile', 'choco'].includes(e.kind)) S.play('honk'); else if (['duck', 'teddy', 'jelly', 'chick', 'penguin', 'alien', 'plush', 'fishy'].includes(e.kind)) S.play('squeak'); else if ((this._pickT ?? 0) <= 0) { S.play('pick', rel); this._pickT = 0.05; }
        this._attach(e.kind, th);
        if (grp > 0 || (this._popT ?? 0) <= 0) {
          this._popT = 0.22;
          const q = this._proj(th.x, Math.max(1, e.s) + g.r, th.z);
          const pop = h('div', { class: 'gb-pop', style: `left:${q.x}px;top:${q.y}px` }, `+${name(THINGS[e.kind])}`);
          this.layer.append(pop);
          setTimeout(() => pop.remove(), 1100);
        }
        this._burst(th.x, g.r, th.z, grp >= 2 ? 20 : 3, 2 + grp * 2);
        break;
      }
      case 'pull': this._moveThing(e.id); break;
      case 'combo': S.play('count'); if (this.hud.combo) { this.hud.combo.textContent = `${t('combo')} ×${num(e.n)}`; this.hud.combo.classList.remove('pop'); void this.hud.combo.offsetWidth; this.hud.combo.classList.add('pop'); } break;
      case 'mission': S.play('bigger'); setTimeout(() => S.play('star', 2), 250); this.toast(`${t('missionDone')} ${t('grewBonus')}`, 3); this._burst(g.ball.x, g.r * 2, g.ball.z, 90, 8); break;
      case 'pickupNew': { const m = this._pickupModel(e.p.type); m.position.set(e.p.x, 1, e.p.z); this.scene.add(m); this.picks.set(e.p.id, m); this.toast(t(e.p.type), 1.8); break; }
      case 'pickup': case 'pickupGone': {
        const m = this.picks.get(e.p.id); if (m) { this.scene.remove(m); this.picks.delete(e.p.id); }
        if (e.type === 'pickup') { S.play('go'); this._burst(e.p.x, g.r, e.p.z, 40, 7); }
        break;
      }
      case 'rivalStick': this._hideThing(e.id); break;
      case 'rivalEaten': S.play('horn'); S.play('squeak'); this.shake = 0.5; this._burst(e.x, e.d, e.z, 80, 7); this.toast(t('ate', { x: RIVAL_NAMES[e.i][getLang() === 'en' ? 1 : 0] }), 2.2); break;
      case 'rivalBack': break;
      case 'rivalBump': S.play('bump'); this.shake = 0.35; if ((this._rivT ?? 0) <= 0) { this.toast(t('rivalBig', { x: RIVAL_NAMES[e.i][getLang() === 'en' ? 1 : 0] }), 1.8); this._rivT = 8; } break;
      case 'bump':
        S.play('bump');
        this.shake = 0.4;
        if ((this._tooBigT ?? 0) <= 0) { this.toast(t('tooBig'), 1.6); this._tooBigT = 6; }
        break;
      case 'nudge': {
        S.play('nudge');
        this._moveThing(e.id);
        break;
      }
      case 'bigger': {
        S.play('bigger');
        const goal = g.goals[e.goal - 1];
        const next = g.goals[e.goal];
        this.hud.bigger.lastChild.textContent = next ? t('nowRoll', { x: getLang() === 'en' ? goal.en.toUpperCase() : goal.ar }) : name(goal);
        this.hud.bigger.classList.add('show');
        clearTimeout(this._bT);
        this._bT = setTimeout(() => this.hud && this.hud.bigger.classList.remove('show'), 2200);
        this._burst(g.ball.x, g.r * 2, g.ball.z, 60, 6);
        break;
      }
      case 'timeUp': S.play('timeUp'); this._count(t('timeUp')); break;
      default:
    }
  }

  /** A copy of the thing on the ball's surface (in the ball's turning frame). Small old ones are absorbed. */
  _attach(kind, th) {
    const g = this.g;
    const mesh = new THREE.Mesh(kindGeometry(kind), vcMat);
    mesh.castShadow = true;
    const s = seen(th) / g.d; // the ball group is scaled by its diameter
    mesh.scale.setScalar(s);
    // where it touched, in the ball's local frame
    const dir = new THREE.Vector3(th.x - g.ball.x, 0.15 + Math.random() * 0.5, th.z - g.ball.z).normalize();
    dir.applyQuaternion(this.gum.root.quaternion.clone().invert());
    mesh.position.copy(dir.multiplyScalar(0.48));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    mesh.userData.s = th.s;
    this.stuck.add(mesh);
    // keep it light: tiny things get swallowed into the gum as the ball grows
    if (this.stuck.children.length > 70) {
      const sorted = [...this.stuck.children].sort((a, b) => a.userData.s - b.userData.s);
      for (let i = 0; i < 12; i++) this.stuck.remove(sorted[i]);
    }
  }

  _proj(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * this.cw, y: (-v.y * 0.5 + 0.5) * this.ch };
  }

  _sync(dt, time) {
    const g = this.g;
    const b = g.ball;
    const r = g.r;
    // the ball rolls: turn around the axis across the direction of travel
    const v = Math.hypot(b.vx, b.vz);
    if (v > 0.01) {
      const axis = new THREE.Vector3(b.vz, 0, -b.vx).normalize();
      this.q.setFromAxisAngle(axis, (v * dt) / r);
      this.gum.root.quaternion.premultiply(this.q);
    }
    this.gum.root.position.set(b.x, r, b.z);
    this.gum.root.scale.setScalar(g.d);
    // a bright ring on the floor, so the child always finds their own ball
    if (!this.ring || this.ring.parent !== this.scene) { this.ring = new THREE.Mesh(new THREE.RingGeometry(0.68, 0.84, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false })); this.ring.renderOrder = 2; this.scene.add(this.ring); }
    this.ring.position.set(b.x, 0.11, b.z);
    this.ring.scale.setScalar(g.d * (1 + Math.sin(time * 4) * 0.04));
    // the child runs behind the ball and pushes it
    if (v > 0.4) this._head = Math.atan2(b.vx, b.vz);
    const head = this._head ?? Math.PI;
    const k2 = Math.max(0.4, g.d * 0.32);
    const back = r * 0.7 + k2 * 0.45;
    const kx = b.x - Math.sin(head) * back + Math.cos(head) * (r + k2 * 0.45);
    const kz = b.z - Math.cos(head) * back - Math.sin(head) * (r + k2 * 0.45);
    this.kid.g.position.set(kx, 0, kz);
    this.kid.g.rotation.y = head;
    this.kid.g.scale.setScalar(k2);
    this.kid.play(g.state === 'done' ? 'Cheer' : v > 0.6 ? 'Running_A' : 'Idle');
    this.kid.update(dt, time);
    // rival balls
    for (let i = 0; i < g.rivals.length; i++) {
      const o = g.rivals[i];
      const m = this.rivals[i];
      const on = o.out <= 0;
      m.root.visible = m.face.visible = on;
      if (!on) continue;
      const ov = Math.hypot(o.vx, o.vz);
      if (ov > 0.05) { m.root.quaternion.premultiply(this.q.setFromAxisAngle(new THREE.Vector3(o.vz, 0, -o.vx).normalize(), (ov * dt) / (o.d / 2))); m.face.rotation.y = Math.atan2(o.vx, o.vz); }
      m.root.position.set(o.x, o.d / 2, o.z);
      m.root.scale.setScalar(o.d);
      m.face.position.set(o.x, o.d / 2, o.z);
      m.face.scale.setScalar(o.d * 1.04);
    }
    for (const p of g.pickups) { const m = this.picks.get(p.id); if (m) { m.position.y = 0.6 + g.d * 0.45 + Math.sin(time * 4) * 0.15 * g.d; m.scale.setScalar(Math.max(1, g.d * 0.75)); m.rotation.y = time * 2.4; } }
    // pink trail spots
    this._trailD = (this._trailD ?? 0) + v * dt;
    if (this._trailD > Math.max(0.6, g.d * 0.5)) {
      this._trailD = 0;
      const tr = this.trail[this.trailI++ % this.trail.length];
      tr.t = 0;
      tr.m.visible = true;
      tr.m.position.set(b.x + (Math.random() - 0.5) * r * 0.6, 0.06, b.z + (Math.random() - 0.5) * r * 0.6);
      tr.m.scale.setScalar(Math.max(0.3, g.d * 0.22) * (0.6 + Math.random() * 0.6));
    }
    for (const tr of this.trail) { if (tr.t > 6) continue; tr.t += dt; tr.m.material.opacity = Math.max(0, 0.75 - tr.t * 0.12); }
    this.sound.roll(v, g.d, g.state === 'roll');
    this._pickT = (this._pickT ?? 0) - dt;
    this._tooBigT = (this._tooBigT ?? 0) - dt;
    this._popT = (this._popT ?? 0) - dt;
    this._rivT = (this._rivT ?? 0) - dt;
    // camera: behind and above, looking up the street; pulls back as the ball grows
    const z = 1 + g.d * 0.9;
    const off = this.land ? new THREE.Vector3(0, 1.1 + z * 1.4, 0.9 + z * 1.9) : new THREE.Vector3(0, 1.4 + z * 1.65, 1.2 + z * 2.1); // behind and above, so the ball and what lies round it are clear
    this.camLook.lerp(new THREE.Vector3(b.x, r * 0.5, b.z - 0.9 - g.d * 1.2), Math.min(1, dt * 5));
    this.camPos.lerp(new THREE.Vector3(b.x + off.x, off.y, b.z + off.z), Math.min(1, dt * 3));
    this.camera.position.copy(this.camPos);
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 1.6);
    if (this.shake > 0) this.camera.position.add(new THREE.Vector3((Math.random() - 0.5) * this.shake * z * 0.3, 0, 0));
    this.camera.lookAt(this.camLook);
    this.camera.far = 2600;
    this.camera.updateProjectionMatrix();
    // the shadow square grows with the ball
    const span = Math.min(110, 18 + g.d * 3.2);
    if (Math.abs(span - this.span) > this.span * 0.15) { this.span = span; const c = this.world.sun.shadow.camera; c.left = c.bottom = -span; c.right = c.top = span; c.updateProjectionMatrix(); }
    this._ambient(dt, b.x, b.z, Math.max(1, g.d * 0.3));
    this._fx(dt);
    this._hudSync(g);
  }

  _ambient(dt, x, z, k) {
    this.world.sky.follow(this.camera);
    this.world.sun.follow(x, z);
    this.world.dust?.update(dt, x, z, k);
  }

  _fx(dt) {
    const S = this.spark;
    for (let k = 0; k < 150; k++) {
      if (S.life[k] <= 0) continue;
      S.life[k] -= dt;
      S.vel[k * 3 + 1] -= 9 * dt;
      for (let a = 0; a < 3; a++) S.pos[k * 3 + a] += S.vel[k * 3 + a] * dt;
      if (S.life[k] <= 0) S.pos[k * 3 + 1] = -500;
    }
    this.sparks.geometry.attributes.position.needsUpdate = true;
  }

  _hudSync(g) {
    if (!this.hud) return;
    const hc = this._hc;
    const d = this._fmt(g.d);
    if (hc.d !== d) { hc.d = d; this.hud.d.lastChild.textContent = d; }
    const gd = g.goalD;
    const goal = this._fmt(gd);
    if (hc.goal !== goal) { hc.goal = goal; this.hud.goal.lastChild.textContent = goal; }
    const prev = g.goal > 0 ? g.goals[g.goal - 1].d : 0.5;
    const ms = g.mission.done ? `✅ ${t('missionDone')}` : `🎯 ${getLang() === 'en' ? g.level.mission.en : g.level.mission.ar} · ${num(g.mission.n)}/${num(g.mission.of)}`;
    if (hc.ms !== ms) { hc.ms = ms; this.hud.mission.textContent = ms; }
    const pw = `${g.magnetT > 0 ? '🧲 ' + num(Math.ceil(g.magnetT)) : ''} ${g.turboT > 0 ? '🚀 ' + num(Math.ceil(g.turboT)) : ''}`.trim();
    if (hc.pw !== pw) { hc.pw = pw; this.hud.power.textContent = pw; }
    const w = Math.round(Math.max(0, Math.min(1, (g.d - prev) / (gd - prev))) * 100);
    if (hc.w !== w) { hc.w = w; this.hud.goalBar.style.width = `${w}%`; }
    const tm = fmtT(Math.ceil(g.left));
    if (hc.tm !== tm) { hc.tm = tm; this.hud.time.lastChild.textContent = getLang() === 'en' ? tm : num(tm); this.hud.timePill.classList.toggle('low', g.left <= 10); }
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (this.mode === 'play' && this.g && !this.paused) this._playFrame(dt, time);
    else if (this.mode === 'results' && this.g) { this._sync(dt, time); } else if (this.mode !== 'play') {
      // menu: the ball rolls slowly round the world behind the level cards
      this.kid.g.visible = false;
      const a = time * 0.4;
      this.gum.root.position.set(Math.sin(a) * 3, 0.5, 6 + Math.cos(a) * 3);
      this.gum.root.scale.setScalar(1);
      this.gum.root.rotation.set(time, time * 0.7, 0);
      const want = new THREE.Vector3(0, 4.5, 16);
      this.camPos.lerp(want, Math.min(1, dt * 2));
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(0, 1, -6);
      this._ambient(dt, 0, 0, 1);
      this._fx(dt);
    }
    this.cine.render(this.scene, this.camera, { sunDir: this.world.sunDir, time });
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
    clearInterval(this._pill);
    clearTimeout(this._tt);
    clearTimeout(this._bT);
    this.sound.dispose();
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      if (this.scene) this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      this.renderer.dispose();
      try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ }
    }
    if (this.ro) this.ro.disconnect();
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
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
window.GumBall = api;
export default api;
