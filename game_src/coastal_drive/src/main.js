// «سباق الطريق الساحلي» (the road trip). Entry: window.CoastalDrive.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A camper van on a winding coast road: steer by dragging, brake to pick friends up and deliver things, take photos,
// let the animals cross, ride the ferry and keep the luggage on the roof. Twelve different roads, a garage and a
// photo album. Nothing is lost and nothing is online.
import * as THREE from 'three';
import { enSub } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { calmShake } from '../../cozy_kit/motion.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { Trip, LEVELS, WORLDS, CARS, UPGRADES, MAX_UP, upCost, carOf, FRIENDS, SUBJECTS, ZONE_BEFORE, ZONE_AFTER, normalizeSave, robotDrive } from './sim.js';
import { World } from './world.js';
import { THEMES } from './themes.js';
import * as M from './models.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, h } from './ui.js';

const CLIPS = { go: 2, near: 3, bump: 3, pickup: 2, count: 1 };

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

/** small glowing dots: coin sparkles, dust, splashes, hearts of light */
class Dots {
  constructor(scene, n, size, color, { normal = false, opacity = 1 } = {}) {
    this.n = n;
    this.pos = new Float32Array(n * 3).fill(-900);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.pts = new THREE.Points(this.g, new THREE.PointsMaterial({ color, size, transparent: true, depthWrite: false, opacity, blending: normal ? THREE.NormalBlending : THREE.AdditiveBlending }));
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.i = 0;
  }
  emit(x, y, z, vx, vy, vz, life) {
    const k = this.i++ % this.n;
    this.pos.set([x, y, z], k * 3);
    this.vel.set([vx, vy, vz], k * 3);
    this.life[k] = life;
  }
  burst(x, y, z, n = 12, power = 3, life = 0.6) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      this.emit(x, y, z, Math.cos(a) * power * Math.random(), Math.random() * power * 1.3, Math.sin(a) * power * Math.random(), life * (0.6 + Math.random() * 0.6));
    }
  }
  update(dt, gravity = -6) {
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      this.life[k] -= dt;
      this.vel[k * 3 + 1] += gravity * dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.life[k] <= 0) this.pos[k * 3 + 1] = -900;
    }
    this.g.attributes.position.needsUpdate = true;
  }
}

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
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.lite = lowEnd();
    if (!document.getElementById('cd-style')) document.head.append(h('style', { id: 'cd-style', text: CSS }));
    this.root = h('div', { class: 'cd-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'cd-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'cd-btn dark', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'cd-loading' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.lite ? 1.25 : 1.6);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'cd-layer' });
    this.root.append(this.layer);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.5, 2200);
    this.camPos = new THREE.Vector3(6, 4, 10);
    this.look = new THREE.Vector3(0, 1, -10);
    this.input = { pointer: null, keys: new Set() };
    this.mode = 'menu';
    this.paused = false;
    this.van = M.van();
    this.scene.add(this.van.root);
    this.sparks = new Dots(this.scene, 260, 0.3, 0xffe27a);
    this.dust = new Dots(this.scene, 160, 0.9, 0xe8d0a8, { normal: true, opacity: 0.55 });
    this.gullModels = new Map();
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this._fonts().then(() => {
      if (this.disposed) return;
      this.showMenu();
      this.loading.remove();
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
    this.land = this.cw > this.ch * 1.15;
    // one unit = 1% of the short side, but a tall tablet or a wide desktop does not get giant buttons
    this.u = Math.min(this.cw, this.ch, 720) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
    this.root.classList.toggle('cd-land', this.land);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.land ? 52 : 64;
    this.camera.updateProjectionMatrix();
  }

  // ---- the road of a level -------------------------------------------------------------------------------------------

  /** Builds (or keeps) the 3D world of a level with a fresh trip on it. */
  _load(i, fresh = false) {
    const key = `${i}:${this.save.car}`;
    if (!fresh && this.worldKey === key) return;
    this.world?.dispose();
    this.cine?.dispose();
    for (const g of this.gullModels.values()) this.scene.remove(g);
    this.gullModels.clear();
    this.worldKey = key;
    this.trip = new Trip({ level: i, car: this.save.car, up: this.save.up, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    const T = THEMES[this.trip.level.theme];
    this.world = new World(this.renderer, this.scene, this.trip, { lite: this.lite, arrive: t('arrive'), car: this.camera });
    this.cine = makeCine(this.renderer, {
      lite: this.lite, strength: T.night || T.lights ? 0.75 : 0.28, threshold: T.night || T.lights ? 0.95 : 1.35,
      exposure: T.exposure, saturation: 1.16, vignette: 0.22, rays: T.night || T.rain ? 0 : 0.35,
    });
    const car = carOf(this.save.car);
    this.van.paint(car);
    this.van.clearRiders();
    this.van.load(this.trip.level.cargo?.icon ?? null, this.trip.cargoMax);
    this.loaded = this.trip.cargo;
    for (let n = 0; n < 3; n++) this.world.update(0, 0, this.camera); // the first stretch of road, at once
    this._placeVan(0, 0);
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('.cd-dim') || e.target.closest('.cd-map') || e.target.closest('.cd-sheet')) return;
      if (this.mode !== 'drive' || this.paused) return;
      if (this._feedAt(e)) return;
      if (this.input.pointer !== null) return;
      this.input.pointer = e.pointerId;
      this.input.x0 = e.clientX;
      this.input.tx0 = this.trip.p.tx;
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.input.pointer || this.mode !== 'drive') return;
      const dx = e.clientX - this.input.x0;
      const span = Math.max(220, Math.min(this.cw, 700) * 0.62); // a finger crosses the whole road in this many pixels
      this.trip.setTargetX(this.input.tx0 + (dx / span) * 13);
      // at the road's edge the finger does not have to travel all the way back
      if (this.trip.p.tx !== this.input.tx0 + (dx / span) * 13) { this.input.x0 = e.clientX; this.input.tx0 = this.trip.p.tx; }
      if (Math.abs(dx) > this.u * 3) this.steered = true;
    });
    const up = (e) => { if (e.pointerId === this.input.pointer) this.input.pointer = null; };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('.cd-round')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      const down = e.type === 'keydown';
      if (this.mode !== 'drive') return;
      if (k === 'arrowleft' || k === 'a') { this.input.keys[down ? 'add' : 'delete']('l'); this.steered = true; }
      if (k === 'arrowright' || k === 'd') { this.input.keys[down ? 'add' : 'delete']('r'); this.steered = true; }
      if (!this.paused) {
        if (k === ' ' || k === 'arrowdown' || k === 's') this._brake(down);
        if (down && !e.repeat && (k === 'h' || k === 'enter')) this._honk();
        if (down && !e.repeat && (k === 'c' || k === 'arrowup' || k === 'w')) this._snap();
      }
      if (down && (k === 'escape' || k === 'p')) this.pause();
      if (k.startsWith('arrow') || k === ' ') e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'drive') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'cd-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  _brake(on) {
    if (this.mode !== 'drive' || !this.trip) return;
    if (on && !this.trip.brakeHeld && this.trip.p.speed > 4) this.sound.play('brake');
    this.trip.brake(on);
    this.hud?.brake.classList.toggle('held', on);
  }
  _honk() { if (this.mode === 'drive' && !this.paused) this.trip.honk(); }
  _snap() { if (this.mode === 'drive' && !this.paused) this.trip.snap(); }

  /** a finger on a gull (on the ferry) */
  _feedAt(e) {
    if (!this.trip?.ferry) return false;
    const r = this.root.getBoundingClientRect();
    const v = new THREE.Vector3();
    let best = null;
    let bestD = Math.max(60, this.u * 15);
    for (const [id, m] of this.gullModels) {
      v.copy(m.position).project(this.camera);
      const d = Math.hypot((v.x * 0.5 + 0.5) * this.cw - (e.clientX - r.left), (-v.y * 0.5 + 0.5) * this.ch - (e.clientY - r.top));
      const g = this.trip.gulls.find((x) => x.id === id);
      if (g && !g.fed && d < bestD) { bestD = d; best = id; }
    }
    return best !== null && this.trip.feed(best);
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.hud = null; this.toastEl = null; }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _starsTotal() { return Object.values(this.save.stars).reduce((a, b) => a + b, 0); }
  _coinPill() { this.coinEl = h('span', {}, num(this.save.coins)); return h('div', { class: 'cd-pill' }, h('i', { class: 'cd-coin' }), this.coinEl); }
  _starPill() { return h('div', { class: 'cd-pill' }, h('span', { style: 'color:#ffd23a' }, '★'), `${num(this._starsTotal())}/${num(LEVELS.length * 3)}`); }
  _mute(style) {
    const b = h('button', { class: 'cd-sq', style, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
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
  _backBtn(fn) { return h('button', { class: 'cd-sq', 'aria-label': t('back'), onclick: fn }, getLang() === 'en' ? '‹' : '›'); }
  _toastNode() { this.toastEl = h('div', { class: 'cd-toast' }); return this.toastEl; }
  toast(text, secs = 2.2) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }

  _quiet() {
    this.paused = false;
    this.input.pointer = null;
    this.input.keys.clear();
    this.sound.engines(false);
    this.sound.ambient(null);
    this.sound.setMode('menu');
  }

  showMenu() {
    this._quiet();
    this.mode = 'menu';
    this._clear();
    const i = Math.min(this.save.unlocked, LEVELS.length) - 1;
    this._load(i, this.trip?.p.s > 0);
    this.layer.append(
      h('button', { class: 'cd-sq', style: 'top:max(calc(var(--u)*2),env(safe-area-inset-top));left:calc(var(--u)*3)', 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '‹' : '›'),
      h('div', { class: 'cd-topr' }, this._starPill(), this._coinPill()),
      h('div', { class: 'cd-logo' }, h('span', { class: 'a' }, t('title')), h('span', { class: 'tag' }, t('tagline'))),
      h('div', { class: 'cd-menu' },
        h('button', { class: 'cd-btn', onclick: () => this.showLevels() }, '🚐 ', t('play')),
        h('div', { class: 'row' },
          h('button', { class: 'cd-btn dark', onclick: () => this.showGarage() }, '🔧 ', t('garage')),
          h('button', { class: 'cd-btn dark', onclick: () => this.showAlbum() }, '📷 ', t('album')))),
      this._mute('left:calc(var(--u)*3);bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom))'),
      this._toastNode(),
    );
  }

  _goal(lv) {
    const bits = [];
    const stops = (lv.friends?.length || 0) + (lv.deliver?.n || 0);
    if (stops) bits.push(`${lv.deliver ? lv.deliver.icon : '🐾'} ${num(stops)}`);
    if (lv.photos) bits.push(`📷 ${num(lv.photos.length)}`);
    if (lv.greets) bits.push(`👋 ${num(lv.greets)}`);
    if (lv.cargo) bits.push(`${lv.cargo.icon} ${num(lv.cargo.n)}`);
    if (lv.ferry) bits.push(`⛴️ ${num(lv.ferry)}`);
    return bits.join('  ·  ');
  }

  showLevels(sel) {
    this._quiet();
    this.mode = 'levels';
    this._clear();
    this.sound.play('whoosh');
    const pick = sel ?? Math.min(this.save.unlocked, LEVELS.length) - 1;
    const lv = LEVELS[pick];
    const rgb = (c) => `#${c.toString(16).padStart(6, '0')}`;
    const skin = (l) => {
      const T = THEMES[l.theme];
      return `background:linear-gradient(180deg,${rgb(T.sky.top)} 0%,${rgb(T.sky.horizon)} 46%,${T.water ? rgb(T.water[1]) : rgb(T.ground[1])} 47%,${rgb(T.ground[0])} 100%)`;
    };
    const worlds = WORLDS.map((w) => {
      const lvs = LEVELS.map((l, i) => [l, i]).filter(([l]) => l.world === w.id);
      const st = lvs.reduce((a, [l]) => a + (this.save.stars[l.id] ?? 0), 0);
      return h('div', {},
        h('div', { class: 'cd-world' }, h('span', {}, name(w), enSub(w, getLang())), h('span', {}, `★ ${num(st)}/${num(lvs.length * 3)}`)),
        h('div', { class: 'cd-lvrow' }, lvs.map(([l, i]) => {
          const locked = l.id > this.save.unlocked;
          const s = this.save.stars[l.id] ?? 0;
          return h('button', { class: `cd-level${i === pick ? ' on' : ''}${locked ? ' lock' : ''}`, style: skin(l), 'data-level': l.id, onclick: () => { if (locked) { this.sound.play('no'); this.toast(t('locked')); return; } this.showLevels(i); } },
            h('i', {}, locked ? '🔒' : l.icon), h('span', {}, `${num(l.id)}. ${name(l)}`), h('small', {}, '★'.repeat(s) + '☆'.repeat(3 - s)));
        })));
    });
    const list = h('div', { class: 'cd-scroll' }, worlds);
    this.layer.append(
      h('div', { class: 'cd-map' },
        h('div', { class: 'cd-head' }, this._backBtn(() => this.showMenu()), h('h3', {}, t('levels')), this._starPill()),
        list,
        h('div', { class: 'cd-detail' },
          h('div', {}, h('b', {}, `${lv.icon} ${name(lv)}`), h('div', { class: 'g' }, lv.hint[getLang() === 'en' ? 1 : 0]), h('div', { class: 'g' }, this._goal(lv))),
          h('button', { class: 'cd-btn', onclick: () => this.startTrip(pick) }, '🚐 ', t('start')))),
      this._toastNode(),
    );
    list.querySelector('.cd-level.on')?.scrollIntoView({ block: 'nearest' });
  }

  showGarage(index) {
    this._quiet();
    this.mode = 'garage';
    this._clear();
    const i = index ?? CARS.findIndex((c) => c.id === this.save.car);
    const c = CARS[i];
    this.van.paint(c);
    const have = this.save.cars.includes(c.id);
    const sel = this.save.car === c.id;
    let action;
    if (sel) action = h('button', { class: 'cd-btn dark', disabled: true }, t('selected'));
    else if (have) action = h('button', { class: 'cd-btn', onclick: () => { this.save.car = c.id; this._saveNow(); this.showGarage(i); } }, t('select'));
    else if (this.save.coins >= c.price) action = h('button', { class: 'cd-btn', onclick: () => { this.save.coins -= c.price; this.save.cars.push(c.id); this.save.car = c.id; this.sound.play('buy'); this._saveNow(); this.showGarage(i); this.toast(t('bought'), 1.4); } }, `${t('buy')} `, h('i', { class: 'cd-coin' }), ` ${num(c.price)}`);
    else action = h('button', { class: 'cd-btn dark', onclick: () => this.sound.play('no') }, t('needCoins', { n: num(c.price - this.save.coins) }), ' ', h('i', { class: 'cd-coin' }));
    const ups = UPGRADES.map((u) => {
      const lvl = this.save.up[u.id];
      const maxed = lvl >= MAX_UP;
      const cost = upCost(lvl);
      return h('div', { class: 'cd-up' },
        h('span', { class: 'ic' }, u.icon),
        h('div', { class: 'nm' }, h('b', {}, name(u)), h('span', {}, u.sub[getLang() === 'en' ? 1 : 0]), h('div', { class: 'pips' }, Array.from({ length: MAX_UP }, (_, k) => h('i', { class: k < lvl ? 'on' : '' })))),
        h('button', {
          class: 'cd-btn dark', disabled: maxed,
          onclick: () => {
            if (this.save.coins < cost) { this.sound.play('no'); this.toast(t('needCoins', { n: num(cost - this.save.coins) })); return; }
            this.save.coins -= cost;
            this.save.up[u.id]++;
            this.sound.play('buy');
            this._saveNow();
            this.showGarage(i);
          },
        }, maxed ? t('max') : h('span', {}, h('i', { class: 'cd-coin' }), ` ${num(cost)}`)));
    });
    const go = (d) => { this.sound.play('whoosh'); this.showGarage((i + d + CARS.length) % CARS.length); };
    this.layer.append(
      h('div', { class: 'cd-tasks' }, this._backBtn(() => this.showMenu())),
      h('div', { class: 'cd-topr' }, this._coinPill()),
      h('div', { class: 'cd-carname' }, h('b', {}, name(c)), h('div', {}, `${num(i + 1)} / ${num(CARS.length)}`)),
      h('button', { class: 'cd-arrow', style: 'left:calc(var(--u)*3)', onclick: () => go(-1), 'aria-label': 'previous' }, '‹'),
      h('button', { class: 'cd-arrow', style: this.land ? 'right:calc(var(--u)*86)' : 'right:calc(var(--u)*3)', onclick: () => go(1), 'aria-label': 'next' }, '›'),
      h('div', { class: 'cd-sheet' }, action, h('div', { class: 'cd-sub', style: 'color:#ffd23a' }, t('upgrades')), ups),
      this._toastNode(),
    );
    this.layer.querySelector('.cd-tasks .cd-sq').style.position = 'static';
  }

  showAlbum() {
    this._quiet();
    this.mode = 'album';
    this._clear();
    this.sound.play('whoosh');
    this.layer.append(h('div', { class: 'cd-map' },
      h('div', { class: 'cd-head' }, this._backBtn(() => this.showMenu()), h('h3', {}, t('album')), h('div', { class: 'cd-pill' }, `${num(this.save.album.length)}/${num(Object.keys(SUBJECTS).length)}`)),
      h('div', { class: 'cd-sub' }, t('albumHint')),
      h('div', { class: 'cd-scroll' }, h('div', { class: 'cd-album' }, Object.entries(SUBJECTS).map(([k, s]) => {
        const got = this.save.album.includes(k);
        return h('div', { class: `cd-photo${got ? '' : ' no'}` }, h('div', { class: 'pic' }, got ? s.icon : '❔'), got ? name(s) : '...');
      })))));
  }

  startTrip(i) {
    this._quiet();
    this.levelIndex = i;
    this._load(i, true);
    this.mode = 'drive';
    this.steered = false;
    this.shake = 0;
    this.coinsShown = -1;
    this.sound.setMode('race');
    this.sound.engines(true);
    const T = THEMES[this.trip.level.theme];
    this.sound.ambient(T.rain ? 'rain' : this.trip.level.wind ? 'wind' : T.night ? 'night' : T.water ? 'sea' : 'wind');
    this._hud();
    this._camera(1, true);
    this.toast(this.trip.level.hint[getLang() === 'en' ? 1 : 0], 3.6);
  }

  _hud() {
    this._clear();
    const trip = this.trip;
    const lv = trip.level;
    const pill = (icon) => { const b = h('span', {}, ''); return [h('div', { class: 'cd-pill' }, h('span', {}, icon), b), b]; };
    const tasks = [];
    const hud = (this.hud = {});
    if (trip.stops.length) { const [e, b] = pill(lv.deliver ? lv.deliver.icon : '🐾'); tasks.push(e); hud.stops = b; }
    if (trip.photos.length) { const [e, b] = pill('📷'); tasks.push(e); hud.photos = b; }
    if (trip.greets.length) { const [e, b] = pill('👋'); tasks.push(e); hud.greets = b; }
    if (trip.cargoMax) { const [e, b] = pill(lv.cargo.icon); tasks.push(e); hud.cargo = b; }
    if (lv.deliver?.melt) { hud.melt = h('i', {}); tasks.push(h('div', { class: 'cd-pill' }, '❄️', h('div', { class: 'cd-melt' }, hud.melt))); }
    hud.fill = h('i', {});
    hud.van = h('b', { class: 'van' }, '🚐');
    hud.marks = trip.stops.map((st) => h('b', {}, st.kind === 'friend' ? FRIENDS[st.who].icon : st.icon));
    hud.ferries = trip.ferries.map(() => h('b', {}, '⛴️'));
    hud.route = h('div', { class: 'cd-route' }, hud.fill, hud.marks, hud.ferries, h('b', { style: 'left:100%' }, '🏁'), hud.van);
    hud.next = h('div', { class: 'cd-next' });
    const round = (cls, icon, label, attrs) => h('button', { class: `cd-round ${cls}`, 'aria-label': label, ...attrs }, h('i', {}, icon), h('span', {}, label));
    const press = (fn) => ({ onpointerdown: (e) => { e.preventDefault(); e.stopPropagation(); this.sound.unlock(); fn(); } });
    hud.brake = round('cd-brake', '✋', t('brake'), {
      onpointerdown: (e) => { e.preventDefault(); e.stopPropagation(); this.sound.unlock(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } this._brake(true); },
      onpointerup: () => this._brake(false),
      onpointercancel: () => this._brake(false),
      onlostpointercapture: () => this._brake(false),
    });
    hud.horn = round('cd-horn', '📯', t('horn'), press(() => this._honk()));
    hud.cam = trip.photos.length ? round('cd-cam', '📷', t('camera'), press(() => this._snap())) : null;
    hud.count = h('div', { class: 'cd-count' });
    this.layer.append(
      h('div', { class: 'cd-tasks' }, tasks),
      h('div', { class: 'cd-topr' }, this._coinPill(), h('button', { class: 'cd-sq', 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '❚❚')),
      hud.route, hud.next, hud.brake, hud.horn, ...(hud.cam ? [hud.cam] : []), hud.count, this._toastNode(),
    );
    this._hc = {};
  }

  pause() {
    if (this.mode !== 'drive' || this.paused) return;
    this._brake(false);
    this.paused = true;
    this.input.pointer = null;
    this.input.keys.clear();
    this.sound.suspend();
    const back = () => { dim.remove(); this.paused = false; this.sound.resume(); this.clock.getDelta(); };
    const dim = h('div', { class: 'cd-dim' }, h('div', { class: 'cd-panel', style: 'width:calc(var(--u)*66)' },
      h('h2', {}, t('paused')),
      h('button', { class: 'cd-btn', onclick: back }, t('resume')),
      h('button', { class: 'cd-btn dark', onclick: () => { this.sound.resume(); this.startTrip(this.levelIndex); } }, t('restart')),
      h('button', { class: 'cd-btn dark', onclick: () => { this.sound.resume(); this.showLevels(this.levelIndex); } }, t('quit')),
      h('div', { style: 'display:flex;justify-content:center' }, this._mute('position:static'))));
    this.layer.append(dim);
  }

  _results() {
    const res = this.trip.result;
    const i = this.levelIndex;
    const lv = LEVELS[i];
    this.mode = 'results';
    this._clear();
    this.sound.engines(false);
    this.sound.setMode('menu');
    const total = res.coins + res.reward;
    this.save.coins = Math.min(999999, this.save.coins + total);
    this.save.stars[lv.id] = Math.max(this.save.stars[lv.id] ?? 0, res.stars);
    if (lv.id + 1 > this.save.unlocked && i + 1 < LEVELS.length) this.save.unlocked = lv.id + 1;
    [0, 1, 2].forEach((k) => k < res.stars && setTimeout(() => this.sound.play('star', k), 500 + k * 300));
    this._saveNow();
    const star = (on, label) => h('div', {}, h('b', { class: on ? '' : 'off' }, '★'), label);
    const rows = [];
    if (res.stopsTotal) rows.push([lv.deliver ? lv.deliver.icon : '🐾', t('friends'), `${num(res.stops)}/${num(res.stopsTotal)}`]);
    if (res.photosTotal) rows.push(['📷', t('photos'), `${num(res.photos)}/${num(res.photosTotal)}`]);
    if (res.greetsTotal) rows.push(['👋', t('greets'), `${num(res.greets)}/${num(res.greetsTotal)}`]);
    rows.push(['🪙', t('coins'), num(res.coins)]);
    rows.push(['🏁', t('reward'), `+${num(res.reward)}`]);
    const hasNext = i + 1 < LEVELS.length;
    const dim = h('div', { class: 'cd-dim' }, h('div', { class: 'cd-panel' },
      h('h2', { style: 'color:#ffd23a' }, t('finished')),
      h('div', { class: 'cd-sub' }, `${lv.icon} ${name(lv)}`),
      h('div', { class: 'cd-stars3' }, star(res.stars >= 1, t('sArrive')), star(res.careful, t('sCare')), star(res.extras >= (this.age <= 4 ? 0.4 : 0.6), t('sExtra'))),
      h('div', { class: 'cd-rows' }, rows.map(([ic, a, b]) => h('div', {}, h('span', {}, ic, ' ', a), h('b', {}, b))), h('div', { class: 'tot' }, h('span', {}, t('total')), h('b', {}, `+${num(total)}`))),
      h('div', { class: 'cd-sub', style: 'color:#ffd23a' }, t('win')),
      h('button', { class: 'cd-btn', onclick: () => this.startTrip(hasNext ? i + 1 : i) }, hasNext ? t('next') : t('restart')),
      h('button', { class: 'cd-btn dark', onclick: () => this.showLevels(hasNext ? i + 1 : i) }, t('levels'))));
    this.layer.append(dim);
    this._confetti(70);
  }

  // ---- on the road ---------------------------------------------------------------------------------------------------

  _confetti(n) {
    for (let i = 0; i < n; i++) {
      const c = h('i', { class: 'cd-conf', style: `left:${Math.random() * 100}%;background:${['#ff5a6a', '#ffd23a', '#2ad86a', '#4ac2ff', '#c86ad8'][i % 5]};animation-duration:${1.8 + Math.random() * 2}s;animation-delay:${Math.random() * 0.8}s` });
      this.layer.append(c);
      setTimeout(() => c.remove(), 5000);
    }
  }

  _pop(text, x = 0.5, y = 0.5) {
    const e = h('div', { class: 'cd-pop', style: `left:${x * 100}%;top:${y * 100}%` }, text);
    this.layer.append(e);
    setTimeout(() => e.remove(), 1100);
  }

  _count(text) {
    const c = this.hud?.count;
    if (!c) return;
    c.textContent = text;
    c.classList.remove('pop');
    void c.offsetWidth;
    c.classList.add('pop');
  }

  _event(e) {
    const S = this.sound;
    const trip = this.trip;
    const at = this.van.root.position;
    switch (e.type) {
      case 'count': S.play('count'); if (e.n === 3) this.voice.say('count'); this._count(num(e.n)); break;
      case 'go':
        S.play('go');
        this.voice.say('go');
        this._count(t('go'));
        setTimeout(() => this.mode === 'drive' && !this.steered && this.toast(t('steer'), 3.5), 2600);
        break;
      case 'ahead': {
        const st = trip.stops[e.id];
        const side = t(st.side > 0 ? 'right' : 'left');
        this.toast(st.kind === 'friend' ? t('friendAhead', { who: name(FRIENDS[st.who]), side }) : t('deliverAhead', { side }), 2.4);
        S.play('ding');
        break;
      }
      case 'stopped':
        S.play('stop');
        this._pop(e.perfect ? '⭐ +١٠'.replace('١٠', num(10)) : `+${num(10)}`, 0.5, 0.55);
        this.sparks.burst(at.x, at.y + 2.5, at.z, 22, 4, 0.9);
        break;
      case 'boarded':
        if (e.kind === 'friend') {
          this.van.board(e.who);
          this.toast(t('boarded', { who: name(FRIENDS[e.who]) }), 2);
          S.play('friend');
        } else { this.toast(t('delivered'), 2); S.play('buy'); this._confetti(16); }
        this._pop('❤️', 0.38, 0.52); this._pop('❤️', 0.62, 0.48);
        break;
      case 'wrongSide': this.toast(t('wrongSide'), 2.4); S.play('needMore'); break;
      case 'missed': this.toast(t('missed'), 2.4); S.play('no'); break;
      case 'animals': this.toast(t('animals'), 2); S.play(trip.crossings[e.id].kind === 'duck' ? 'quack' : 'bleat'); break;
      case 'waiting': this.toast(t('waiting'), 1.6); this.voice.say('near'); break;
      case 'polite': this.toast(t('polite'), 1.8); S.play('friend'); this._pop(`+${num(5)}`, 0.5, 0.5); break;
      case 'hurry': S.play(trip.crossings[e.id].kind === 'duck' ? 'quack' : 'bleat'); break;
      case 'horn': S.play('horn'); this._pop('🎵', 0.2, 0.75); break;
      case 'greet': {
        const p = this.world.greet(e.id);
        this.toast(t('greet'), 1);
        S.play('friend');
        if (p) this.sparks.burst(p.x, p.y + 2.8, p.z, 18, 2.5, 0.9);
        break;
      }
      case 'photo': {
        const sub = SUBJECTS[e.subject];
        S.play('shutter');
        this.layer.append(h('div', { class: 'cd-flash' }));
        const card = h('div', { class: 'cd-shot' }, h('div', { class: 'pic' }, sub.icon), name(sub));
        this.layer.append(card);
        setTimeout(() => { card.remove(); this.layer.querySelector('.cd-flash')?.remove(); }, 2400);
        this.toast(e.perfect ? t('perfect') : t('nice'), 1.4);
        if (!this.save.album.includes(e.subject)) { this.save.album.push(e.subject); this._saveNow(); }
        break;
      }
      case 'noPhoto': this.toast(t('noPhoto'), 1.2); S.play('no'); break;
      case 'coin':
        S.play('coin');
        this.voice.say('pickup');
        this.sparks.burst(at.x, at.y + 1.4, at.z - 1.5, 7, 3, 0.45);
        break;
      case 'bump':
        S.play('thud');
        this.bounce = e.hard ? 1 : 0.4;
        if (e.hard) this.shake = 0.5; else this.toast(t('bumpSoft'), 1.2);
        break;
      case 'hole': S.play('thud'); this.voice.say('bump'); this.bounce = 1; this.shake = 0.5; this.dust.burst(at.x, at.y + 0.3, at.z, 14, 3, 0.8); break;
      case 'drop': S.play('drop'); this.voice.say('bump'); this.toast(t('drop'), 2.4); break;
      case 'back': S.play('friend'); this.toast(t('gotBack'), 1.4); this.sparks.burst(at.x, at.y + 2.6, at.z, 20, 3, 0.8); break;
      case 'melted': S.play('no'); this.toast(t('melted'), 2.6); break;
      case 'sand': this.toast(t('sand'), 2); break;
      case 'gust': S.play('gust'); this.toast(t('gust'), 1.6); break;
      case 'bridge': S.play('shipHorn'); this.toast(t('bridge'), 2.6); break;
      case 'bridgeDown': S.play('ding'); break;
      case 'ferry': S.play('shipHorn'); S.engines(false); this.toast(t('ferry'), 3.4); this._brake(false); break;
      case 'feed': S.play('gull'); { const m = this.gullModels.get(e.id); if (m) this.sparks.burst(m.position.x, m.position.y, m.position.z, 14, 2, 0.7); } break;
      case 'ferryDone': S.play('shipHorn'); S.engines(true); break;
      case 'tunnel': S.tunnel(e.on); break;
      case 'finish':
        S.play('finish');
        this._count(t('finished'));
        this._confetti(60);
        break;
      default:
    }
  }

  _placeVan(dt, time) {
    const trip = this.trip;
    const w = this.world;
    const p = trip.p;
    const s = p.s;
    const slope = (w.X(s + 3) - w.X(s - 3)) / 6;
    const climb = (w.Y(s + 2.5) - w.Y(s - 2.5)) / 5;
    const car = this.van;
    car.root.position.set(w.X(s) + p.x, w.Y(s), -s);
    car.root.rotation.order = 'YXZ';
    const yaw = -Math.atan(slope) - (p.vx / 30) * (trip.level.rain ? 2 : 1);
    car.root.rotation.set(Math.atan(climb), yaw, 0);
    // the body leans out of a turn, bobs on its springs and jumps over bumps
    this.bounce = Math.max(0, (this.bounce ?? 0) - dt * 2.4);
    car.lean.rotation.z += ((p.vx * 0.012) - car.lean.rotation.z) * Math.min(1, dt * 8);
    car.lean.position.y = Math.sin(time * 11) * 0.012 * Math.min(1, p.speed / 8) + Math.sin(this.bounce * Math.PI * 3) * this.bounce * 0.28;
    car.lean.rotation.x = this.brakeDip = (this.brakeDip ?? 0) + (((trip.brakeHeld && p.speed > 2) ? -0.035 : 0) - (this.brakeDip ?? 0)) * Math.min(1, dt * 7);
    car.spin(p.speed, dt, Math.max(-0.4, Math.min(0.4, -(p.tx - p.x) * 0.25)));
    car.tailMat.emissiveIntensity = trip.brakeHeld || trip.state !== 'drive' ? 2.4 : 0.45;
    for (const r of car.riders.children) r.rotation.z = Math.sin(time * 3 + r.userData.phase) * 0.12;
    w.follow(car.root.position, yaw);
    return yaw;
  }

  _camera(dt, snap = false) {
    const w = this.world;
    const p = this.trip.p;
    const s = p.s;
    const ferry = !!this.trip.ferry;
    const back = this.land ? 8.8 : 10.2;
    const up = this.land ? 4.3 : 6.2;
    const want = new THREE.Vector3(w.X(s - back) * 0.7 + w.X(s) * 0.3 + p.x * 0.78, w.Y(s) * 0.6 + w.Y(s - back) * 0.4 + up + (ferry ? 1.4 : 0), -s + back + (ferry ? 2 : 0));
    const look = new THREE.Vector3(w.X(s + 13) + p.x * 0.55, w.Y(s + 9) + (this.land ? 1.5 : 0.4), -s - (this.land ? 13 : 11));
    const k = snap ? 1 : Math.min(1, dt * 6);
    this.camPos.lerp(want, k);
    this.look.lerp(look, k);
    // the camera must stay near the van however fast it goes
    if (Math.abs(this.camPos.z - want.z) > 3) this.camPos.z = want.z;
    if (Math.abs(this.look.z - look.z) > 3) this.look.z = look.z;
    this.camera.position.copy(this.camPos);
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 1.8);
    if (this.shake > 0) this.camera.position.y += Math.sin(this.clock.elapsedTime * 60) * this.shake * 0.12;
    this.camera.lookAt(this.look);
  }

  _gulls(time) {
    const trip = this.trip;
    const w = this.world;
    const seen = new Set();
    if (trip.ferry) for (const g of trip.gulls) {
      const age = trip.ferry.t - g.born;
      if (age > 7) continue;
      seen.add(g.id);
      let m = this.gullModels.get(g.id);
      if (!m) { m = M.gull(); m.scale.setScalar(1.35); this.scene.add(m); this.gullModels.set(g.id, m); }
      const a = Math.min(1, age / 1.4);
      const away = g.fed ? 0 : Math.max(0, age - 5);
      const x = g.side * (2.2 + (1 - a) * 12 + Math.sin(age * 1.4 + g.id) * 1.1 + away * 5);
      m.position.set(w.X(trip.p.s) + x * (this.land ? 1.35 : 0.8), w.Y(trip.p.s) + 2.9 + g.h * 2.2 + Math.sin(age * 3) * 0.25 + away * 2, -trip.p.s - 3 - (1 - g.h) * 4);
      m.rotation.y = -g.side * 0.9;
      m.userData.wings.forEach((wing, i) => { wing.rotation.z = (i ? 1 : -1) * Math.sin(time * 13 + g.id) * 0.55; });
    }
    for (const [id, m] of this.gullModels) if (!seen.has(id)) { this.scene.remove(m); m.traverse((o) => o.geometry?.dispose()); this.gullModels.delete(id); }
  }

  _hudSync() {
    const hud = this.hud;
    if (!hud) return;
    const trip = this.trip;
    const hc = this._hc;
    const set = (key, el, text) => { if (el && hc[key] !== text) { hc[key] = text; el.textContent = text; } };
    set('stops', hud.stops, `${num(trip.stopsDone)}/${num(trip.stops.length)}`);
    set('photos', hud.photos, `${num(trip.photosDone)}/${num(trip.photos.length)}`);
    set('greets', hud.greets, `${num(trip.greetsDone)}/${num(trip.greets.length)}`);
    set('cargo', hud.cargo, `${num(trip.cargo)}`);
    if (hud.melt) hud.melt.style.width = `${Math.max(0, trip.melt) * 100}%`;
    if (this.loaded !== trip.cargo) { this.loaded = trip.cargo; this.van.setLoad(trip.cargo); }
    set('coins', this.coinEl, num(this.save.coins + trip.coins));
    const at = (s) => `${Math.max(0, Math.min(100, (s / trip.goal) * 100))}%`;
    hud.fill.style.width = at(trip.p.s);
    hud.van.style.left = at(trip.p.s);
    trip.stops.forEach((st, i) => { hud.marks[i].style.left = at(st.s); hud.marks[i].classList.toggle('done', st.done); });
    trip.ferries.forEach((f, i) => { hud.ferries[i].style.left = at(f.s); hud.ferries[i].classList.toggle('done', f.done); });
    const st = trip.nextStop;
    const d = st ? st.s - trip.p.s : 1e9;
    const show = !!st && d < 110 && d > -ZONE_AFTER && trip.hold <= 0;
    hud.next.classList.toggle('show', show);
    if (show) {
      const now = d <= ZONE_BEFORE + 12;
      const icon = st.kind === 'friend' ? FRIENDS[st.who].icon : st.icon;
      const onSide = trip.p.x * st.side > 1.6 || trip.easy;
      set('next', hud.next, now && onSide ? `${icon} ${t('stopHere')}` : `${icon} ${num(Math.max(0, Math.round(d / 5) * 5))} ${t('metres')} · ${t(st.side > 0 ? 'side_r' : 'side_l')}`);
      hud.next.classList.toggle('now', now && onSide);
    }
    hud.cam?.classList.toggle('ready', !!trip.photoReady);
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    const trip = this.trip;
    if (!trip) return;
    let blur = 0;
    if (this.mode === 'drive' || this.mode === 'results') {
      if (!this.paused) {
        const keys = this.input.keys;
        if (keys.has('l')) trip.nudge(-9 * dt);
        if (keys.has('r')) trip.nudge(9 * dt);
        if (this.auto) { const m = robotDrive(trip); trip.setTargetX(m.x); trip.brake(m.brake); if (m.honk) trip.honk(); if (m.snap) trip.snap(); if (m.feed) trip.feed(m.feed); }
        const before = trip.state;
        for (const e of trip.step(dt)) this._event(e);
        if (before === 'drive' && trip.state === 'done') setTimeout(() => this.mode === 'drive' && this.trip === trip && this._results(), 2200);
        this._placeVan(dt, time);
        this._camera(dt);
        this._gulls(time);
        this.world.update(dt, time, this.camera);
        this._hudSync();
        // dust off the road, spray in the rain
        const at = this.van.root.position;
        const wet = !!THEMES[trip.level.theme].rain;
        if (trip.p.speed > 6 && (trip.offRoad || trip.sandOn || wet) && Math.random() < 0.7) {
          for (const x of [-1, 1]) this.dust.emit(at.x + x, at.y + 0.3, at.z + 2.4, x * Math.random(), 1 + Math.random() * 1.6, 2 + Math.random() * 2, 0.6);
        }
        const engine = trip.ferry ? 0 : trip.p.speed;
        this.sound.engineUpdate(900 + engine * 165, trip.brakeHeld ? 0.15 : 0.7, engine, false, trip.brakeHeld && engine > 5 ? 0.4 : 0, null);
        blur = Math.max(0, (trip.p.speed - 13) / 14);
      }
    } else {
      // menu and garage: the van parked at the start, the camera strolls round it
      this._placeVan(dt, time);
      const car = this.van.root.position;
      const garage = this.mode === 'garage';
      const a = garage ? time * 0.4 : 0.55 + Math.sin(time * 0.22) * 0.3;
      const d = garage ? 9.5 : 10.5;
      const want = new THREE.Vector3(car.x + Math.sin(a) * d, car.y + (garage ? 3 : 3.4), car.z + Math.cos(a) * d);
      this.camPos.lerp(want, Math.min(1, dt * 3));
      this.camera.position.copy(this.camPos);
      // the van sits where the buttons are not: above them upright, to one side when sideways
      const side = this.land ? (garage ? 3.2 : 0) : 0;
      const drop = this.land ? 1 : garage ? -1.9 : -0.2;
      this.look.set(car.x + Math.cos(a) * side, car.y + drop, car.z - Math.sin(a) * side);
      this.camera.lookAt(this.look);
      this.world.update(dt, time, this.camera);
    }
    this.sparks.update(dt, -6);
    this.dust.update(dt, -2);
    this.cine.render(this.scene, this.camera, { sunDir: this.world.sunDir, blur: blur * 0.6, time });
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
    this.disposed = true;
    clearInterval(this._pill);
    clearTimeout(this._tt);
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.world?.dispose();
      this.cine?.dispose();
      this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      this.renderer.dispose();
      try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ }
    }
    if (this.ro) this.ro.disconnect();
    if (this._onKey) { window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKey); }
    if (this._onVis) document.removeEventListener('visibilitychange', this._onVis);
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
window.CoastalDrive = api;
export default api;
