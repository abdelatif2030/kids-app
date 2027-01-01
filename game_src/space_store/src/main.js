// «متجر الفضاء الذكي» — Space Store Manager. Entry: window.SpaceStore.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A kid astronaut builds up twelve grocery stations in space. No network, no links, no ads, no tracking.
import { polish } from '../../cozy_kit/polish.js';
import * as THREE from 'three';
import { Store, LEVELS, ITEMS, POWER_MAX, UPGRADES, SUITS, normalizeSave, levelOpen, finishLevel } from './sim.js';
import { buildWorld, THEMES } from './world.js';
import { ItemBatch } from './items.js';
import {
  makeSource, makeMaker, makeShelf, makeTill, makePad, makeDrone, makeGenerator, makeCellRack, makeWarp, makeRocket, makeShuttlePad, iconSprite, setIcons,
} from './stations.js';
import { makeKid, makeShopper, makeCow, makeCashier, animate } from './people.js';
import { makeSkyDome } from '../../cozy_kit/cine.js';
import { disposeSkinned } from '../../cozy_kit/merge_static.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, CSS2, CSS3, h } from './ui.js';

setIcons((id) => ITEMS[id].icon);
const lowEnd = () => (navigator.deviceMemory ?? 4) <= 3 || (navigator.hardwareConcurrency ?? 4) <= 4;
const webglOk = () => {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch (_) {
    return false;
  }
};
const easeBack = (x) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const turn = (o, heading, k) => {
  let d = heading - o.rotation.y;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  o.rotation.y += d * k;
};
const ASK = { grab: 'oGrab', stock: 'oStock', feed: 'oFeed', serve: 'oServe', coins: 'oCoins', build: 'oBuild', wipe: 'oWipe', shoo: 'oShoo', charge: 'oCharge', cell: 'oCell', stone: 'oStone', load: 'oLoad' };
const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;

class Game {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    this.girl = config.gender === 'girl';
    setGirl(this.girl);
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.low = lowEnd();
    if (!document.getElementById('ss-style')) document.head.append(h('style', { id: 'ss-style', text: CSS + CSS2 + CSS3 }));
    this.root = h('div', { class: 'ss-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'ss-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'ss-btn', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.low, powerPreference: 'high-performance' });
    polish(this.renderer);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.low ? 1.25 : 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'ss-layer' });
    this.root.append(this.layer);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.5, 900);
    this.input = { x: 0, z: 0, pointer: null, ox: 0, oy: 0, keys: new Set() };
    this.mode = 'menu';
    this.paused = false;
    this.time = 0;
    this._bind();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._fonts();
    const open = LEVELS.filter((L) => levelOpen(this.save, L.n));
    this.load(this.save.run ? this.save.run.level : open[open.length - 1].n);
    this._resize();
    this.showMenu();
    this.clock = new THREE.Clock();
    this.renderer.setAnimationLoop(() => this._frame());
  }

  async _fonts() {
    try {
      await Promise.all([['ExtraBold', '900'], ['Bold', '700']].map(([f, weight]) => new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-${f}.ttf)`, { weight }).load().then((ff) => document.fonts.add(ff))));
    } catch (_) { /* system font */ }
  }

  _unit() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.root.style.setProperty('--u', `${Math.min(this.cw, this.ch) / 100}px`);
    this.root.classList.toggle('ss-land', this.cw > this.ch * 1.15);
  }

  _resize() {
    this._unit();
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.cw < this.ch ? 52 : 40;
    this.camera.updateProjectionMatrix();
  }

  // ---- building a station -------------------------------------------------------------------------------------------

  load(n) {
    if (this.scene) this.scene.traverse((o) => { if (o.isSkinnedMesh) o.skeleton.dispose(); });
    const L = LEVELS[n - 1];
    const T = THEMES[L.key];
    this.store = new Store(n, (Date.now() & 0xffff) + 1, { easy: this.age <= 3, up: this.save.up, run: this.save.run });
    const st = this.store;
    const s = (this.scene = new THREE.Scene());
    this.theme = T;
    s.background = new THREE.Color(T.sky.mid);
    const dome = makeSkyDome(T.sky);
    dome.scale.setScalar(0.4);
    this.dome = dome;
    s.add(dome);
    s.add(new THREE.HemisphereLight(T.hemi[0], T.hemi[1], T.hemi[2]));
    const sun = (this.sun = new THREE.DirectionalLight(T.sky.sun, T.sunPower));
    sun.position.set(T.sky.sunDir[0] * 20 - 4, 22, 10);
    if (!this.low) {
      this.renderer.shadowMap.enabled = true;
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, far: 60 });
    }
    s.add(sun);
    this.world = buildWorld(s, L, this.low);
    this.batch = new ItemBatch(s);
    const put = (o, x, z) => { o.position.set(x, 0, z); s.add(o); return o; };
    // a soft round mat under every station, so each corner of the deck reads as a place
    const rugGeo = new THREE.CircleGeometry(1, 36);
    const rug = (o, color, r) => {
      const m = new THREE.Mesh(rugGeo, new THREE.MeshStandardMaterial({ color, roughness: 0.9, transparent: true, opacity: 0.55, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(0, 0.015, 0.55);
      m.scale.set(r, r * 0.86, 1);
      m.receiveShadow = true;
      o.add(m);
    };
    this.srcs = st.sources.map((src) => {
      if (src.plant === 'cow') { const m = makeCow(L.key === 'ice'); put(m.root, src.x, src.z); return { src, g: m.root, cow: m }; }
      const m = makeSource(src);
      put(m.g, src.x, src.z);
      rug(m.g, T.rail, 1.45);
      return { src, ...m };
    });
    this.mks = st.makers.map((m) => { const v = makeMaker(m); put(v.g, m.x, m.z); rug(v.g, T.edge, 1.55); return { m, ...v }; });
    this.shl = st.shelves.map((sh) => { const v = makeShelf(sh.item, T.awning); put(v.g, sh.x, sh.z); rug(v.g, T.awning, 1.35); return { sh, ...v }; });
    const coinGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.06, 14);
    const coinMat = new THREE.MeshStandardMaterial({ color: 0xffd23a, metalness: 0.5, roughness: 0.3, emissive: 0x8a5a00 });
    this.tls = st.tills.map((c) => {
      const v = makeTill(T.trim);
      put(v.g, c.x, c.z);
      rug(v.g, T.trim, 1.75);
      let robot = null;
      if (c.robot) { const r = makeCashier(); robot = put(r.g || r.root || r, c.x, c.z - 0.85); }
      const pile = new THREE.InstancedMesh(coinGeo, coinMat, 24);
      pile.count = 0;
      pile.frustumCulled = false;
      s.add(pile);
      return { c, ...v, robot, pile };
    });
    this.pads = [0, 1].map(() => { const v = makePad(); s.add(v.g); return v; });
    this.shuttles = L.shuttles.map(([x, z]) => { const v = makeShuttlePad(); put(v.g, x, z); return { ...v, x, z, land: 0 }; });
    this.drone = makeDrone();
    this.drone.g.visible = false;
    s.add(this.drone.g);
    this.gen = null;
    if (st.gen) { this.gen = makeGenerator(); put(this.gen.g, st.gen.x, st.gen.z); this.cellRack = makeCellRack(); put(this.cellRack.g, st.cells.x, st.cells.z - 0.9); }
    this.warps = [];
    (L.warps || []).forEach(([a, b], i) => { for (const p of [a, b]) { const w = makeWarp([0x5af0ff, 0xff6ad8, 0xffd23a][i % 3]); put(w.g, p[0], p[1]); this.warps.push(w); } });
    this.rocket = null;
    if (st.rocket) { this.rocket = makeRocket(); put(this.rocket.g, st.rocket.x, st.rocket.z); this.rocketUp = 0; }
    this.shoppers = new Map();
    this.thief = null;
    this.stars = new Map();
    const suit = SUITS.find((x) => x.id === this.save.suit) || SUITS[0];
    this.hero = makeKid({ trim: suit.color, girl: this.girl, hair: this.girl ? 0x2a1608 : 0x3a2416 });
    this.hero.root.scale.setScalar(1.08);
    s.add(this.hero.root);
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.66, 32), new THREE.MeshBasicMaterial({ color: suit.color, transparent: true, opacity: 0.85, depthWrite: false }));
    this.ring.rotation.x = -Math.PI / 2;
    s.add(this.ring);
    this.beacon = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 4), new THREE.MeshBasicMaterial({ color: 0xffd23a }));
    this.beacon.rotation.x = Math.PI;
    s.add(this.beacon);
    const n2 = 160;
    const pos = new Float32Array(n2 * 3).fill(-50);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffe080, size: 0.24, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.frustumCulled = false;
    s.add(pts);
    this.sparks = { pos, vel: new Float32Array(n2 * 3), life: new Float32Array(n2), g, i: 0, n: n2 };
    this.cam = null;
    this._sync(0.016);
  }

  burst(x, y, z, n = 24) {
    const s = this.sparks;
    for (let k = 0; k < n; k++) {
      const i = s.i++ % s.n;
      const a = Math.random() * 6.28;
      s.pos.set([x, y, z], i * 3);
      s.vel.set([Math.cos(a) * 3 * Math.random(), 2 + Math.random() * 4, Math.sin(a) * 3 * Math.random()], i * 3);
      s.life[i] = 0.9;
    }
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    this.joy = h('div', { class: 'ss-joy' }, h('i'));
    root.append(this.joy);
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || this.mode !== 'play' || this.paused || this.input.pointer !== null) return;
      Object.assign(this.input, { pointer: e.pointerId, ox: e.clientX, oy: e.clientY });
      const r = root.getBoundingClientRect();
      this.joy.style.left = `${e.clientX - r.left}px`;
      this.joy.style.top = `${e.clientY - r.top}px`;
      this.joy.style.display = 'block';
      this.joy.firstChild.style.transform = 'translate(0,0)';
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.input.pointer) return;
      const max = (Math.min(this.cw, this.ch) / 100) * 12;
      let dx = e.clientX - this.input.ox;
      let dy = e.clientY - this.input.oy;
      const l = Math.hypot(dx, dy);
      if (l > max) { dx = (dx / l) * max; dy = (dy / l) * max; }
      this.input.x = dx / max;
      this.input.z = dy / max;
      this.joy.firstChild.style.transform = `translate(${dx}px,${dy}px)`;
    });
    const up = (e) => { if (e.pointerId === this.input.pointer) this._letGo(); };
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
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'play') this.pause(); this._saveNow(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'ss-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => { this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none'; }, 700);
  }

  _letGo() {
    Object.assign(this.input, { pointer: null, x: 0, z: 0 });
    this.joy.style.display = 'none';
  }

  _readInput() {
    const k = this.input.keys;
    let { x, z } = this.input;
    if (k.has('arrowleft') || k.has('a')) x = -1;
    if (k.has('arrowright') || k.has('d')) x = 1;
    if (k.has('arrowup') || k.has('w')) z = -1;
    if (k.has('arrowdown') || k.has('s')) z = 1;
    return { x, z };
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.tags = new Map(); this._tags = []; }

  _saveNow() {
    const st = this.store;
    if (this.mode === 'play' && !st.done) this.save.run = st.snapshot();
    this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) });
  }

  _corner(side = 'start', row = 0) { return `top:max(calc(var(--u)*${2.4 + row * 13}),env(safe-area-inset-top));inset-inline-${side}:calc(var(--u)*3)`; }

  _mute(style) {
    const b = h('button', { class: 'ss-round', style, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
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

  toast(text, secs = 1.8) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }

  _panel(...kids) { return h('div', { class: 'ss-dim', style: 'background:rgba(16,8,58,.55)' }, h('div', { class: 'ss-panel ss-mapp' }, ...kids)); }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this._letGo();
    this.sound.setMode('menu');
    this._clear();
    const cards = LEVELS.map((L) => {
      const T = THEMES[L.key];
      const done = this.save.levels[L.n];
      const open = levelOpen(this.save, L.n);
      return h('button', { class: 'ss-st', disabled: !open, style: `background:linear-gradient(180deg,${hex(T.sky.mid)},${hex(T.sky.horizon)});text-shadow:0 2px 3px #000`, onclick: () => this.play(L.n) },
        h('span', {}, `${num(L.n)}. ${name(L)}`),
        h('span', { class: 'st' }, done ? '⭐'.repeat(done.stars) : open ? '▶' : '🔒'));
    });
    this.layer.append(
      this._panel(
        h('div', { class: 'ss-logo' }, t('title')),
        h('div', { style: 'font-weight:700;font-size:calc(var(--u)*3.6);color:#ffe9a8' }, t('sub')),
        h('div', { class: 'ss-row' },
          h('div', { class: 'ss-pill' }, '💎 ', num(this.save.gems)),
          h('button', { class: 'ss-btn', onclick: () => this.showShed() }, '🧰 ', t('shed'))),
        h('div', { class: 'ss-list' }, cards),
        h('div', { class: 'ss-row' },
          h('button', { class: 'ss-btn wood', onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, t('exit')))),
      this._mute(this._corner('end')));
  }

  showShed() {
    this.mode = 'shed';
    this._clear();
    const S = this.save;
    const buy = (cost, take) => { if (S.gems < cost) return; S.gems -= cost; take(); this.sound.play('unlock'); this._saveNow(); this.load(this.store.L.n); this.showShed(); };
    const ups = UPGRADES.map((u) => {
      const lv = S.up[u.id];
      const cost = u.cost[lv];
      return h('div', { class: 'ss-card', style: 'color:#2a1e6a' }, h('div', { class: 'ic' }, u.icon), h('div', { class: 'nm' }, name(u)),
        h('div', { class: 'pips' }, Array.from({ length: u.max }, (_, i) => h('div', { class: `pip${i < lv ? ' on' : ''}` }))),
        h('button', { class: 'ss-btn', disabled: lv >= u.max || S.gems < cost, onclick: () => buy(cost, () => { S.up[u.id]++; }) }, lv >= u.max ? t('max') : `💎 ${num(cost)}`));
    });
    const suits = SUITS.map((s) => {
      const own = S.suits.includes(s.id);
      return h('div', { class: 'ss-card', style: 'color:#2a1e6a' }, h('div', { style: `width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;background:${hex(s.color)}` }), h('div', { class: 'sb' }, name(s)),
        h('button', { class: 'ss-btn wood', disabled: S.suit === s.id || (!own && S.gems < s.cost), onclick: () => {
          if (own) { S.suit = s.id; this._saveNow(); this.load(this.store.L.n); this.showShed(); } else buy(s.cost, () => { S.suits.push(s.id); S.suit = s.id; });
        } }, S.suit === s.id ? '✓' : own ? '👕' : `💎 ${num(s.cost)}`));
    });
    this.layer.append(this._panel(
      h('div', { class: 'ss-title' }, t('shed')),
      h('div', { class: 'ss-pill' }, '💎 ', num(S.gems)),
      h('div', { class: 'ss-row' }, ups),
      h('div', { class: 'ss-title', style: 'font-size:calc(var(--u)*5)' }, t('suits')),
      h('div', { class: 'ss-row' }, suits),
      h('button', { class: 'ss-btn', onclick: () => this.showMenu() }, t('back'))));
  }

  play(n, fresh = false) {
    if (fresh || (this.save.run && this.save.run.level !== n)) this.save.run = null;
    this.load(n);
    this.mode = 'play';
    this.paused = false;
    this.sound.setMode('play');
    this._clear();
    this.coinEl = h('span', {}, '');
    this.bar = h('i');
    this.goals = h('div', { class: 'ss-goals' });
    this.askEl = h('div', { class: 'ss-ask' });
    this.toastEl = h('div', { class: 'ss-toast' });
    this.layer.append(
      h('button', { class: 'ss-round', style: this._corner('start'), 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'),
      h('div', { class: 'ss-top' }, h('div', { class: 'ss-pill' }, '⭐ ', this.coinEl), h('div', { class: 'ss-bar', style: 'max-width:calc(var(--u)*56);height:calc(var(--u)*3.4)' }, this.bar), this.goals),
      this._mute(this._corner('end')), this.askEl, this.toastEl);
    this._hud = '';
    const L = this.store.L;
    this.toast(`${name(L)}: ${name(L.hint)}`, 4.5);
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this._letGo();
    this._saveNow();
    this.sound.suspend();
    const go = (f) => () => { dim.remove(); this.paused = false; this.sound.resume(); f(); };
    const dim = this._panel(
      h('div', { class: 'ss-title' }, t('paused')),
      h('div', { style: 'font-weight:700;font-size:calc(var(--u)*3.8);text-align:center;max-width:calc(var(--u)*70)' }, name(this.store.L.hint)),
      h('button', { class: 'ss-btn', onclick: go(() => {}) }, '▶ ', t('resume')),
      h('button', { class: 'ss-btn wood', onclick: go(() => this.play(this.store.L.n, true)) }, '↺ ', t('again')),
      h('button', { class: 'ss-btn wood', onclick: go(() => this.showMenu()) }, t('menu')));
    this.layer.append(dim);
  }

  _complete() {
    const st = this.store;
    this.mode = 'done';
    this._letGo();
    const gems = finishLevel(this.save, st);
    this._saveNow();
    this.sound.play('complete');
    this.burst(st.p.x, 2, st.p.z, 120);
    this._clear();
    const n = st.L.n;
    this.layer.append(this._panel(
      h('div', { class: 'ss-title' }, t('done')),
      h('div', { class: 'ss-stars' }, Array.from({ length: 3 }, (_, i) => h('span', { class: i < st.starCount ? '' : 'off' }, '⭐'))),
      h('div', { style: 'font-weight:900;font-size:calc(var(--u)*4.4);color:#fff' }, `😊 ${num(st.served)} ${t('served')} · 💎 +${num(gems)}`),
      n < LEVELS.length ? h('button', { class: 'ss-btn', onclick: () => this.play(n + 1) }, '▶ ', t('nextSt')) : null,
      h('button', { class: 'ss-btn wood', onclick: () => this.play(n, true) }, '↺ ', t('again')),
      h('button', { class: 'ss-btn wood', onclick: () => this.showMenu() }, t('menu'))));
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _events(events) {
    const st = this.store;
    for (const e of events) {
      switch (e.type) {
        case 'pick': this.sound.play('pick', e.n); if (e.golden) this.toast(t('golden'), 1.2); break;
        case 'golden': this.sound.play('gold'); this.burst(e.x, 1.5, e.z, 40); break;
        case 'full': this.sound.play('full'); this.toast(t('full'), 1); break;
        case 'shelf': case 'feed': case 'load': this.sound.play('rack'); break;
        case 'made': this.sound.play('make'); this.burst(e.x, 1.4, e.z, 8); break;
        case 'arrive': { this.sound.play(e.vip ? 'vip' : 'arrive'); const sh = this.shuttles.find((x) => Math.abs(x.x - e.x) < 0.1); if (sh) sh.land = 1; break; }
        case 'sold': this.sound.play(e.by === 'robot' ? 'beep' : e.combo > 1 ? 'combo' : 'sold', e.combo); this.burst(e.x, 1.4, e.z, 12); break;
        case 'collect': this.sound.play('coin', (this._run = (this._run || 0) + 1)); break;
        case 'pay': this.sound.play('pay', e.paid / e.cost); break;
        case 'unlock': {
          const pad = st.L.pads.find((p) => p.id === e.pad);
          this.sound.play('unlock');
          this.burst(e.x, 1, e.z, 60);
          this.toast(`✨ ${t('opened')}: ${name(pad)} ${pad.icon}`, 2.4);
          this._saveNow();
          break;
        }
        case 'sad': this.sound.play('no'); break;
        case 'dusty': this.sound.play('wipe'); break;
        case 'wiped': this.sound.play('wipe'); this.burst(st.p.x, 1, st.p.z, 14); break;
        case 'shoo': this.sound.play('shoo'); this.burst(e.x, 1, e.z, 20); break;
        case 'starstone': this.sound.play('gold'); this.burst(e.x, 0.6, e.z, 30); break;
        case 'charge': this.sound.play('charge'); this.burst(st.gen.x, 2, st.gen.z, 30); break;
        case 'warp': this.sound.play('warp'); this.burst(e.from.x, 1, e.from.z, 20); this.burst(e.to.x, 1, e.to.z, 20); this.cam = null; break;
        case 'thief': case 'storm': case 'rush': case 'meteor': case 'rocket': case 'launch': case 'lowpower':
          this.sound.play(e.type === 'lowpower' ? 'low' : e.type);
          this.toast(t(e.type), 1.8);
          if (e.type === 'launch') { this.rocketUp = 2.2; this.burst(e.x, 1, e.z, 80); }
          break;
        case 'complete': setTimeout(() => this.mode === 'play' && this._complete(), 1200); break;
        default:
      }
    }
    if (!events.some((e) => e.type === 'collect')) this._run = 0;
  }

  _sync(dt) {
    const st = this.store;
    const p = st.p;
    const time = this.time;
    const batch = this.batch;
    const grow = (o, on) => {
      if (on && !o.visible && o.userData.inited) o.userData.grow = 0;
      o.userData.inited = true;
      o.visible = on;
      if (o.userData.grow !== undefined) {
        o.userData.grow = Math.min(1, o.userData.grow + dt * 2);
        o.scale.setScalar(Math.max(0.01, easeBack(o.userData.grow)));
        if (o.userData.grow >= 1) delete o.userData.grow;
      }
    };
    batch.begin();
    for (const v of this.srcs) {
      const s = v.src;
      grow(v.g, st.open(s));
      if (!v.g.visible) continue;
      if (v.cow) {
        v.g.position.set(s.x, 0, s.z);
        const moving = Math.hypot(s.tx - s.x, s.tz - s.z) > 0.2 ? 0.6 : 0;
        if (moving) turn(v.g, Math.atan2(s.tx - s.x, s.tz - s.z), Math.min(1, dt * 4));
        animate(v.cow, time + s.x, moving);
        for (let i = 0; i < Math.min(4, s.n); i++) batch.put(s.item, s.x - 0.45 + i * 0.3, 1.9, s.z, 0.7, time);
      } else {
        const shown = Math.min(s.n, v.slots.length);
        for (let i = 0; i < shown; i++) { const [x, y, z] = v.slots[i]; batch.put(s.item, s.x + x, y, s.z + z, s.golden && i === shown - 1 ? 1.6 : 1.15, s.golden && i === shown - 1 ? time * 3 : i); }
      }
    }
    for (const v of this.mks) {
      const m = v.m;
      grow(v.g, st.open(m));
      if (!v.g.visible) continue;
      if (m.working) v.spin.rotation.y += dt * 6;
      v.light.material.emissiveIntensity = m.working ? 1.4 : 0.2;
      for (let i = 0; i < Math.min(m.n, v.tray.length); i++) { const [x, y, z] = v.tray[i]; batch.put(m.out, m.x + x, y, m.z + z, 1); }
    }
    for (const v of this.shl) {
      const s = v.sh;
      grow(v.g, st.open(s));
      if (!v.g.visible) continue;
      v.dust.visible = s.dusty;
      for (let i = 0; i < Math.min(s.n, v.slots.length); i++) { const [x, y, z] = v.slots[i]; batch.put(s.item, s.x + x, y, s.z + z, 1); }
    }
    const coin = (this._dummy ||= new THREE.Object3D());
    for (const v of this.tls) {
      const c = v.c;
      grow(v.g, st.open(c));
      if (v.robot) { grow(v.robot, st.open(c)); v.robot.position.y = Math.abs(Math.sin(time * (c.busy ? 10 : 2))) * 0.08; }
      v.pile.count = Math.min(24, Math.ceil(c.cash / 2));
      for (let i = 0; i < v.pile.count; i++) {
        coin.position.set(c.coins.x + ((i % 4) % 2) * 0.32 - 0.16, 0.06 + Math.floor(i / 4) * 0.07, c.coins.z + (i % 4 > 1 ? 0.32 : 0));
        coin.updateMatrix();
        v.pile.setMatrixAt(i, coin.matrix);
      }
      v.pile.instanceMatrix.needsUpdate = true;
    }
    const shownPads = st.pads;
    this.pads.forEach((pm, i) => {
      const pad = shownPads[i];
      pm.g.visible = !!pad;
      if (!pad) return;
      pm.g.position.set(pad.x, 0, pad.z);
      pm.ring.rotation.y = time * 0.8;
      const f = (st.paid[pad.id] || 0) / pad.cost;
      if (f !== pm.f) { pm.f = f; pm.prog.geometry.dispose(); pm.prog.geometry = new THREE.RingGeometry(0.62, 0.84, 40, 1, Math.PI / 2, Math.max(0.001, f * Math.PI * 2)); }
    });
    for (const v of this.shuttles) {
      v.land = Math.max(0, v.land - dt * 0.8);
      v.ship.position.y = 3.2 + v.land * v.land * 7 + Math.sin(time * 2 + v.x) * 0.15;
      v.ship.rotation.y = time * 0.5;
    }
    const d = st.drone;
    this.drone.g.visible = st.has('drone');
    if (this.drone.g.visible) {
      this.drone.g.position.set(d.x, 1.9 + Math.sin(time * 3) * 0.12, d.z);
      for (const r of this.drone.rotors) r.rotation.y += dt * 30;
      d.load.forEach((item, i) => batch.put(item, d.x, 1.3 - i * 0.22, d.z, 0.9));
    }
    if (this.gen) {
      const k = Math.max(0.05, st.power / POWER_MAX);
      this.gen.core.scale.y = k;
      this.gen.core.position.y = 0.63 + 0.6 * k;
      this.gen.core.material.color.setHex(st.power < 30 ? 0xff5a5a : 0x7aff6a);
      this.gen.core.material.emissive.setHex(st.power < 30 ? 0xff2a2a : 0x3aff4a);
      for (let i = 0; i < 6; i++) { const [x, y, z] = this.cellRack.slots[i]; batch.put('cell', st.cells.x + x, y, st.cells.z - 0.9 + z, 1); }
    }
    for (const w of this.warps) w.rings.forEach((r, i) => { r.position.y = 0.2 + ((time * 0.8 + i / 3) % 1) * 1.2; r.material.opacity = 1 - r.position.y / 1.5; });
    if (this.rocket) {
      const R = st.rocket;
      this.rocketUp = Math.max(0, (this.rocketUp || 0) - dt);
      const ship = this.rocket.ship;
      ship.visible = this.rocketUp > 0 || R.away <= 3;
      ship.position.y = this.rocketUp > 0 ? (2.2 - this.rocketUp) ** 2 * 6 : Math.max(0, R.away) ** 2 * 2;
      this.rocket.flame.visible = this.rocketUp > 0 || (R.away > 0 && R.away <= 3);
    }
    // shoppers
    const seen = new Set();
    for (const s of st.shoppers) {
      seen.add(s.id);
      let m = this.shoppers.get(s.id);
      if (!m) { m = makeShopper(s.kind); this.scene.add(m.root); this.shoppers.set(s.id, m); }
      m.root.position.set(s.x, 0, s.z);
      turn(m.root, s.heading, Math.min(1, dt * 10));
      animate(m, time + s.id, s.moving, s.happy, false);
      let i = 0;
      for (const line of s.lines) for (let k = 0; k < line.got; k++) batch.put(line.item, s.x, 0.95 + i++ * 0.24, s.z + 0.34, 0.9);
    }
    for (const [id, m] of this.shoppers) if (!seen.has(id)) { this.scene.remove(m.root); disposeSkinned(m.root); this.shoppers.delete(id); }
    // the snatcher
    if (st.thief) {
      if (!this.thief) { this.thief = makeShopper('puff'); this.thief.root.scale.setScalar(0.75); this.scene.add(this.thief.root); const s = iconSprite('😈', 0xff5a5a, 0.7); s.position.y = 2.3; this.thief.root.add(s); }
      this.thief.root.position.set(st.thief.x, 0, st.thief.z);
      turn(this.thief.root, st.thief.heading || 0, Math.min(1, dt * 10));
      animate(this.thief, time * 1.5, st.thief.moving);
    } else if (this.thief) { this.scene.remove(this.thief.root); disposeSkinned(this.thief.root); this.thief = null; }
    // fallen stars
    const live = new Set();
    for (const s of st.stars) {
      live.add(s.id);
      let m = this.stars.get(s.id);
      if (!m) { m = iconSprite('⭐', 0xffd23a, 1); m = new THREE.Sprite(m.material); m.scale.setScalar(1); this.scene.add(m); this.stars.set(s.id, m); }
      m.position.set(s.x, 0.7 + s.fall * 8 + Math.sin(time * 5) * 0.1, s.z);
    }
    for (const [id, m] of this.stars) if (!live.has(id)) { this.scene.remove(m); this.stars.delete(id); }
    // the child
    const hm = this.hero;
    hm.root.position.set(p.x, 0, p.z);
    turn(hm.root, p.heading, Math.min(1, dt * 12));
    animate(hm, time, p.moving, st.done ? 1 : 0, p.stack.length > 0);
    const fx = Math.sin(hm.root.rotation.y) * 0.48;
    const fz = Math.cos(hm.root.rotation.y) * 0.48;
    p.stack.forEach((item, i) => batch.put(item, p.x + fx + Math.sin(time * 9 + i) * 0.012 * i * p.moving, 0.86 + i * 0.25, p.z + fz, 1.05, hm.root.rotation.y));
    batch.end();
    this.ring.position.set(p.x, 0.04, p.z);
    const sp = this.sparks;
    for (let i = 0; i < sp.n; i++) {
      if (sp.life[i] <= 0) continue;
      sp.life[i] -= dt;
      sp.vel[i * 3 + 1] -= 9 * dt;
      for (let k = 0; k < 3; k++) sp.pos[i * 3 + k] += sp.vel[i * 3 + k] * dt;
      if (sp.life[i] <= 0) sp.pos[i * 3 + 1] = -50;
    }
    sp.g.attributes.position.needsUpdate = true;
  }

  /** A DOM label that follows a point of the station. */
  _tag(key, x, y, z, text, cls = '') {
    let tag = this.tags.get(key);
    if (!tag) { tag = { el: h('div', {}) }; this.tags.set(key, tag); this.layer.prepend(tag.el); }
    if (tag.text !== text) { tag.text = text; tag.el.replaceChildren(...[].concat(text).map((x2) => h('span', {}, x2))); }
    tag.el.className = `ss-tag ${cls}`;
    const v = (this._v ||= new THREE.Vector3()).set(x, y, z).project(this.camera);
    tag.el.style.left = `${((v.x + 1) / 2) * this.cw}px`;
    tag.el.style.top = `${((1 - v.y) / 2) * this.ch}px`;
    tag.live = true;
  }

  _hudFrame() {
    const st = this.store;
    const L = st.L;
    const goals = [`😊 ${num(Math.min(st.served, L.goal))}/${num(L.goal)}`, `🔨 ${num(st.built.length)}/${num(L.pads.length)}`];
    if (L.deliveries) goals.push(`🚀 ${num(st.delivered)}/${num(L.deliveries)}`);
    if (st.gen) goals.push(`🔋 ${num(Math.round(st.power))}%`);
    if (st.combo > 1) goals.push(`🔥 ${num(st.combo)}`);
    const text = goals.join('|');
    if (text !== this._hud) { this._hud = text; this.goals.replaceChildren(...goals.map((g) => h('span', {}, g))); }
    this.coinEl.textContent = num(st.coins);
    this.bar.style.width = `${st.progress * 100}%`;
    const next = st.done ? null : st.next();
    const ask = next ? `${t(ASK[next.key] || next.key)}${next.key === 'build' ? `: ${name(next.pad)} ${next.pad.icon}` : next.item ? ` ${ITEMS[next.item].icon}` : ''}` : '';
    if (this.askEl.textContent !== ask) this.askEl.textContent = ask;
    this.askEl.style.display = ask ? '' : 'none';
    this.beacon.visible = !!next;
    if (next) { this.beacon.position.set(next.x, 2.9 + Math.sin(this.time * 5) * 0.2, next.z); this.beacon.rotation.y = this.time * 2; }
    for (const tg of this.tags.values()) tg.live = false;
    for (const s of st.shoppers) {
      if (s.state === 'shop') { const l = s.lines[s.line]; this._tag(s.id, s.x, 2.25, s.z, `${ITEMS[l.item].icon} ${num(l.need - l.got)}`, s.waiting ? 'wait' : ''); }
      else if (s.state === 'queue' && s.front) this._tag(s.id, s.x, 2.25, s.z, '🛒');
    }
    for (const pad of st.pads) this._tag(`p${pad.id}`, pad.x, 1.7, pad.z, [`${pad.icon} ${name(pad)}`, `⭐ ${num(pad.cost - (st.paid[pad.id] || 0))}`], 'pad');
    for (const m of st.makers) if (st.open(m)) this._tag(`m${m.id}`, m.x, 3.15, m.z, Object.entries(m.in).map(([k, v]) => `${ITEMS[k].icon}${num(m.have[k])}/${num(v)}`).join(' '));
    const R = st.rocket;
    if (R && R.away <= 0) this._tag('rocket', R.x, 4, R.z, Object.entries(R.want).map(([k, n]) => `${ITEMS[k].icon}${num(R.got[k] || 0)}/${num(n)}`).join(' '));
    for (const [k, tg] of this.tags) if (!tg.live) { tg.el.remove(); this.tags.delete(k); }
  }

  _camera(dt) {
    const st = this.store;
    const B = st.L.bounds;
    const portrait = this.cw < this.ch;
    const mx = portrait ? 5 : 3;
    const px = Math.max(B.x0 + mx, Math.min(B.x1 - mx, st.p.x));
    const pz = Math.max(B.z0 + 4.5, Math.min(B.z1 - 3.5, st.p.z));
    const off = portrait ? [0, 16.5, 11] : [0, 11.5, 9.5];
    const want = (this._want ||= new THREE.Vector3()).set(px + off[0], off[1], pz + off[2]);
    if (!this.cam) this.cam = want.clone();
    this.cam.lerp(want, Math.min(1, dt * 3));
    this.camera.position.copy(this.cam);
    this.camera.lookAt(this.cam.x - off[0], 0, this.cam.z - off[2]);
    this.dome.position.copy(this.camera.position);
  }

  _frame() {
    const dt = Math.min(0.05, this.clock.getDelta());
    const live = this.mode === 'play' && !this.paused;
    if (!this.paused) {
      this.time += dt;
      if (live) {
        this._events(this.store.step(dt, this._readInput()));
        if ((this._autosave = (this._autosave || 0) + dt) > 8) { this._autosave = 0; this._saveNow(); }
      }
      this._sync(dt);
      this.world.tick(dt, this.time, this.store.storm > 0);
    }
    this._camera(dt);
    this.camera.updateMatrixWorld();
    if (this.mode === 'play') this._hudFrame();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this._saveNow();
    this.renderer?.setAnimationLoop(null);
    this.ro?.disconnect();
    clearInterval(this._pill);
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
    document.removeEventListener('visibilitychange', this._onVis);
    this.sound.dispose();
    this.renderer?.dispose();
    this.root.remove();
  }
}

const api = {
  start(el, config = {}, post) {
    const g = new Game(el, config, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.SpaceStore = api;
export default api;
