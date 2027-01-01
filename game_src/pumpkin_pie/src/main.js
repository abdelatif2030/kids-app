// «مخبز اليقطين» — Entry: window.PumpkinPie.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Twelve cozy shops, each in its own place with its own products, guests and one new idea: pick, bake, serve, collect
// coins and build the shop bigger. No timer, nothing to lose. No network, no links, no ads, no tracking.
import * as THREE from 'three';
import { makeCine } from '../../cozy_kit/cine.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { LEVELS, ITEMS, COUNTER, CASH_ZONE, CART_ZONE, normalizeSave, enterShop, isOpen } from './data.js';
import { Bakery } from './sim.js';
import { BakeryWorld } from './world.js';
import { THEMES } from './themes.js';
import { ITEM_KINDS, makeItem } from './models.js';
import { Sound } from './audio.js';
import { setLang, setChef, getLang, t, num, name } from './i18n.js';
import { CSS, h } from './ui.js';

// only the recorded lines that fit this game (the shared bank was written for racing): the rest stays silent
const PIE_CLIPS = { go: 1, pickup: 2, win: 1 };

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
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

class Game {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    if (!this.save.chef) this.save.chef = config.gender === 'boy' ? 'boy' : 'girl';
    setChef(this.save.chef);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: this.save.chef === 'girl', clips: PIE_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.quality = { low: lowEnd() };
    if (!document.getElementById('pp-style')) document.head.append(h('style', { id: 'pp-style', text: CSS }));
    this.root = h('div', { class: 'pp-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'pp-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'pp-btn', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'pp-loading' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.6);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.icons = this._makeIcons();
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'pp-layer' });
    this.root.append(this.layer);
    this.cine = makeCine(this.renderer, { lite: this.quality.low, strength: 0.42, exposure: 1, saturation: 1.08, vignette: 0.2, rays: 0.25, threshold: 1.25 });
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.5, 400);
    this.input = { x: 0, z: 0, pointer: null, ox: 0, oy: 0, keys: new Set() };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this.scene = new THREE.Scene();
    this._load();
    this._resize();
    this._fonts().then(() => {
      if (this.dead) return;
      this.loading.remove();
      this.showMap();
      this.renderer.setAnimationLoop(() => this._frame());
    });
  }

  /** Small pictures of everything that can be carried, drawn from the same models as in the shop. */
  _makeIcons() {
    const r = this.renderer;
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9a7a6a, 2.1));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(-2, 3, 4);
    scene.add(sun);
    const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
    r.setPixelRatio(1);
    r.setSize(112, 112, false);
    const out = {};
    for (const kind of ITEM_KINDS) {
      const m = makeItem(kind);
      scene.add(m);
      const s = m.geometry.boundingSphere;
      cam.position.set(s.center.x, s.center.y + s.radius * 2.1, s.center.z + s.radius * 3.8);
      cam.lookAt(s.center);
      r.setClearColor(0x000000, 0);
      r.render(scene, cam);
      out[kind] = r.domElement.toDataURL();
      scene.remove(m);
    }
    r.setPixelRatio(this.pr);
    return out;
  }

  _icon(kind, cls = '') { return h('img', { class: `pp-ico ${cls}`, src: this.icons[kind], alt: ITEMS[kind] ? name(ITEMS[kind]) : '' }); }

  async _fonts() {
    try {
      const faces = [
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }),
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-Bold.ttf)`, { weight: '700' }),
      ];
      await Promise.race([Promise.all(faces.map((f) => f.load().then((ff) => document.fonts.add(ff)))), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  /** Builds (or rebuilds) the shop the save points at. */
  _load() {
    if (this.world) {
      this.world.sun.shadow.map?.dispose();
      this.world.dispose();
    }
    if (this.arrow) this.scene.remove(this.arrow);
    this.bakery = new Bakery(this.save, (Date.now() & 0xffff) + 1);
    // a shop that was already finished does not celebrate again just because it was opened
    if (this.save.done[this.save.level] && this.bakery.complete) this.bakery.finished = true;
    this.world = new BakeryWorld(this.scene, this.bakery, this.quality, this.save.chef, this.base);
    this.arrow = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.85, 4), new THREE.MeshBasicMaterial({ color: 0xffd23a }));
    this.arrow.rotation.x = Math.PI;
    this.arrow.visible = false;
    this.scene.add(this.arrow);
    this.cam = null;
    this.idle = 0;
  }

  _unit() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.root.style.setProperty('--u', `${Math.min(this.cw, this.ch) / 100}px`);
    this.root.classList.toggle('pp-land', this.cw > this.ch * 1.15);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.cw < this.ch ? 55 : 42;
    this.camera.updateProjectionMatrix();
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    this.joy = h('div', { class: 'pp-joy' }, h('i'));
    root.append(this.joy);
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      if (this.mode !== 'play' || this.paused || this.input.pointer !== null) return;
      this.input.pointer = e.pointerId;
      this.input.ox = e.clientX;
      this.input.oy = e.clientY;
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
    const up = (e) => {
      if (e.pointerId !== this.input.pointer) return;
      this._dropStick();
    };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        this.input.keys.add(k);
        if (this.mode === 'play' && (k === 'escape' || k === 'p')) this.pause();
      } else this.input.keys.delete(k);
      if (this.mode === 'play' && k.startsWith('arrow')) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'play') this.pause(); this._saveNow(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'pp-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  _dropStick() {
    this.input.pointer = null;
    this.input.x = 0;
    this.input.z = 0;
    this.joy.style.display = 'none';
  }

  _readInput() {
    const k = this.input.keys;
    let x = this.input.x;
    let z = this.input.z;
    if (k.has('arrowleft') || k.has('a')) x = -1;
    if (k.has('arrowright') || k.has('d')) x = 1;
    if (k.has('arrowup') || k.has('w')) z = -1;
    if (k.has('arrowdown') || k.has('s')) z = 1;
    return { x, z };
  }

  // ---- shared bits ----------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.padLbls = null; this.tags = null; clearTimeout(this._tc); }
  _saveNow() { this._dirty = false; this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute(style) {
    const b = h('button', { class: 'pp-round', style, 'aria-label': t('soundName') }, this.sound.muted ? '🔇' : '🔊');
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
  toast(text, secs = 1.8) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }
  _topLeft() { return 'top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)'; }
  _topRight() { return 'top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-end:calc(var(--u)*3)'; }

  // ---- the twelve shops --------------------------------------------------------------------------------------------

  showMap() {
    this.mode = 'menu';
    this.paused = false;
    this._dropStick();
    this.sound.setMode('menu');
    this._clear();
    const chefBtn = (kind, face) => h('button', {
      class: `pp-chef${this.save.chef === kind ? ' on' : ''}`,
      onclick: () => { this.save.chef = kind; setChef(kind); this.world.setChef(kind); this._saveNow(); this.showMap(); },
    }, h('span', { class: 'f' }, face), h('span', {}, t(kind)));
    const cards = LEVELS.map((L, i) => {
      const open = isOpen(this.save, i);
      const stars = this.save.done[i];
      const sky = THEMES[L.theme].sky;
      const product = L.machines[L.machines.length - 1].out;
      return h('button', {
        class: `pp-shop${open ? '' : ' lock'}${open && !stars ? ' next' : ''}`,
        style: `background:linear-gradient(180deg,${sky.top},${sky.horizon} 62%,#${THEMES[L.theme].ground.toString(16).padStart(6, '0')} 63%)`,
        'aria-label': `${num(i + 1)} ${name(L)}`,
        onclick: () => { if (open) this.showBrief(i); else this.toast(t('locked'), 2); },
      },
      h('span', { class: 'no' }, num(i + 1)),
      h('span', { class: 'art' }, h('span', { class: 'e' }, L.icon), open ? this._icon(product) : h('span', { class: 'lk' }, '🔒')),
      h('span', { class: 'nm' }, h('span', {}, name(L))),
      h('span', { class: 'st' }, [1, 2, 3].map((k) => h('i', { class: k <= stars ? 'on' : '' }, '★'))));
    });
    this.toastEl = h('div', { class: 'pp-toast' });
    this.layer.append(
      h('div', { class: 'pp-map' },
        h('div', { class: 'pp-logo' }, t('title')),
        h('div', { class: 'pp-chefs' }, chefBtn('girl', '👩‍🍳'), chefBtn('boy', '👨‍🍳')),
        h('div', { class: 'pp-shops' }, cards)),
      h('button', { class: 'pp-round', style: this._topLeft(), 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
      this._mute(this._topRight()),
      this.toastEl,
    );
  }

  /** The door of one shop: what is made there and how. */
  showBrief(i) {
    if (!enterShop(this.save, i)) return;
    this._load();
    this._saveNow();
    this.mode = 'brief';
    this._clear();
    const L = LEVELS[i];
    const started = this.save.unlocked.length > 0 || this.save.served > 0;
    const inputs = [...new Set(L.machines.flatMap((m) => Object.keys(m.in)))];
    const outputs = [...new Set(L.machines.map((m) => m.out))].filter((k) => !inputs.includes(k));
    this.layer.append(
      h('div', { class: 'pp-dim clear' }, h('div', { class: 'pp-panel pp-plain' },
        h('div', { class: 'pp-no' }, `${t('shop')} ${num(i + 1)} / ${num(LEVELS.length)}`),
        h('div', { class: 'pp-title' }, h('span', {}, name(L))),
        h('div', { class: 'pp-recipe' }, inputs.map((k) => this._icon(k)), h('b', {}, getLang() === 'en' ? '→' : '←'), outputs.map((k) => this._icon(k, 'big'))),
        h('div', { class: 'pp-how' }, L.how[getLang()]),
        h('div', { class: 'pp-goal' }, `😊 ${num(L.goal)} ${t('guests')} · 🔨 ${num(L.pads.length)} ${t('builds')}`),
        h('div', { class: 'pp-row' },
          h('button', { class: 'pp-btn pp-big', onclick: () => this.play() }, '▶ ', started ? t('resume') : t('play')),
          started ? h('button', { class: 'pp-btn wood', onclick: () => { enterShop(this.save, i, true); this._load(); this._saveNow(); this.play(); } }, t('again')) : null),
        h('button', { class: 'pp-btn wood', onclick: () => this.showMap() }, t('menu')))),
    );
  }

  play() {
    this.mode = 'play';
    this.paused = false;
    this._dropStick();
    this.sound.setMode('play');
    this.voice.say('go');
    this._clear();
    const b = this.bakery;
    this.hud = {
      coins: h('b', {}, ''), served: h('b', {}, ''), bar: h('i'), built: h('b', {}, ''),
      hint: h('div', { class: 'pp-hint', style: 'opacity:0' }),
    };
    this.padLbls = new Map();
    for (const p of b.layout.pads) {
      const lbl = h('div', { class: 'pp-padlbl', style: 'display:none' },
        h('span', { class: 'ic' }, p.icon),
        h('span', { class: 'c' }, h('span', { class: 'pp-coin' }), h('b', {}, '')),
        h('span', { class: 'n' }, h('span', {}, name(p))));
      this.padLbls.set(p.id, lbl);
      this.layer.append(lbl);
    }
    this.tags = new Map();
    this.toastEl = h('div', { class: 'pp-toast' });
    this.layer.append(
      h('button', { class: 'pp-round', style: this._topLeft(), 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'),
      h('div', { class: 'pp-top' },
        h('div', { class: 'pp-pills' },
          h('div', { class: 'pp-pill' }, h('span', { class: 'pp-coin' }), this.hud.coins),
          h('div', { class: 'pp-pill' }, '🔨 ', this.hud.built)),
        h('div', { class: 'pp-bar' }, this.hud.bar, h('span', {}, '😊 ', this.hud.served))),
      this.hud.hint,
      this._mute(this._topRight()),
      this.toastEl,
    );
    this._hc = {};
    this.playT = 0;
    this.idle = 0;
    // the very first time only: how to walk (what each shop is about is on its door)
    if (!b.save.total) this._tc = setTimeout(() => this.mode === 'play' && this.toast(`👆 ${t('drag')}`, 3), 300);
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.toastEl?.classList.remove('show');
    this._dropStick();
    this._saveNow();
    this.sound.suspend();
    const dim = h('div', { class: 'pp-dim' }, h('div', { class: 'pp-panel pp-plain' },
      h('div', { class: 'pp-title' }, t('paused')),
      h('button', { class: 'pp-btn', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); } }, '▶ ', t('resume')),
      h('button', { class: 'pp-btn wood', onclick: () => { this.sound.resume(); this.showMap(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _complete() {
    if (this.mode !== 'play') return;
    const i = this.save.level;
    this.save.done[i] = 3;
    this.save.complete = this.save.done.every((v) => v > 0);
    this._saveNow();
    this.paused = true;
    this.toastEl?.classList.remove('show');
    this._dropStick();
    this.sound.play('complete');
    this.voice.say('win');
    const L = LEVELS[i];
    const next = i + 1 < LEVELS.length ? i + 1 : null;
    const confetti = h('div', { class: 'pp-confetti' }, Array.from({ length: 36 }, (_, k) => h('i', { style: `left:${(k * 29) % 100}%;background:${['#ffd23a', '#ff7a3a', '#ff4f6a', '#7adf6a', '#5ab0ff', '#b88aff'][k % 6]};animation-delay:${(k % 9) * 0.17}s;animation-duration:${2.2 + (k % 5) * 0.35}s` })));
    const dim = h('div', { class: 'pp-dim pp-win' }, confetti, h('div', { class: 'pp-panel pp-plain' },
      h('div', { class: 'pp-no' }, h('span', {}, name(L))),
      h('div', { class: 'pp-title' }, next === null ? t('allDone') : t('done')),
      h('div', { class: 'pp-stars' }, [0, 1, 2].map((k) => h('span', { style: `animation-delay:${0.25 + k * 0.3}s` }, '★'))),
      h('div', { class: 'pp-goal' }, `😊 ${num(this.save.served)} ${t('served')} · 🍰 ${num(this.save.pies)} ${t('pies')}`),
      h('div', { class: 'pp-row' },
        next !== null ? h('button', { class: 'pp-btn pp-big', onclick: () => this.showBrief(next) }, '▶ ', t('next')) : null,
        h('button', { class: 'pp-btn wood', onclick: () => { dim.remove(); this.paused = false; } }, t('keep'))),
      h('button', { class: 'pp-btn wood', onclick: () => this.showMap() }, t('menu'))));
    this.layer.append(dim);
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _events(events, time) {
    const b = this.bakery;
    const w = this.world;
    const chefPos = { x: b.p.x, z: b.p.z };
    let collected = false;
    for (const e of events) {
      const chef = e.who === 'chef';
      const carrier = e.who !== undefined ? { x: e.x, z: e.z } : chefPos;
      switch (e.type) {
        case 'pick': w.fly(e.item, e.from, carrier, 0.5, 1.5); if (chef) this.sound.play('pick', e.n); break;
        case 'take': w.fly(e.item, e.from, carrier, 0.9, 1.5); if (chef) this.sound.play('takePie', e.n); break;
        case 'drop': w.fly(e.item, carrier, e.to, 1.4, 0.4); if (chef) this.sound.play('drop'); break;
        case 'serve': w.fly(e.item, carrier, { x: COUNTER.x, z: COUNTER.z }, 1.4, 1.2); if (chef) this.sound.play('serve'); break;
        case 'toTable': w.fly(e.item, carrier, e.to, 1.4, 0.9); if (chef) this.sound.play('toTable'); break;
        case 'toCart': w.fly(e.item, carrier, CART_ZONE, 1.4, 1.2); if (chef) this.sound.play('serve'); break;
        case 'water': w.fly(e.item, carrier, e.to, 1.4, 0.3); this.sound.play('water'); w.sparkles.burst(e.to.x, 0.8, e.to.z, 16, [0x9ad8ff, 0xffffff]); break;
        case 'bin': w.fly(e.item, carrier, e.to, 1.4, 0.4); if (chef) this.sound.play('drop'); break;
        case 'chute': w.fly(e.item, carrier, e.to, 1.4, 1.4); if (chef) this.sound.play('chute'); break;
        case 'baked':
          if (!this._bakedT || time - this._bakedT > 1.4) { this.sound.play('baked'); this._bakedT = time; }
          break;
        case 'buy': this.sound.play('buy'); break;
        case 'sold':
          this.sound.play('sold');
          if (time - (this._saidT ?? -99) > 25) { this._saidT = time; this.voice.say('pickup'); }
          this._float(`${e.vip ? '⭐ ' : ''}+${num(e.coins)}`, CASH_ZONE.x, 1.4, CASH_ZONE.z);
          if (e.vip) w.sparkles.burst(CASH_ZONE.x, 1.5, CASH_ZONE.z, 30, [0xff8fb0, 0xffd23a, 0xffffff]);
          w.sparkles.burst(CASH_ZONE.x, 1, CASH_ZONE.z, 10, [0xffd23a, 0xffe58a]);
          break;
        case 'collect':
          collected = true;
          this.sound.play('coin', (this._coinRun = (this._coinRun ?? 0) + 1));
          this._dirty = true;
          break;
        case 'pay': this.sound.play('pay', e.paid / e.cost); this._dirty = true; break;
        case 'unlock': {
          const pad = b.layout.pads.find((p) => p.id === e.pad);
          this.sound.play('unlock');
          w.syncUnlocked();
          w.sparkles.burst(pad.x, 1, pad.z, 60);
          w.cheerT = 1.2;
          this.toast(`✨ ${t('opened')}: ${name(pad)} ${pad.icon}`, 2.4);
          this._saveNow();
          break;
        }
        case 'cartCome': this.sound.play('cartCome'); this.toast(`${t('cart')} 🚚`, 2); break;
        case 'cartGo':
          this.sound.play('cartGo');
          this._float(`+${num(e.coins)}`, CART_ZONE.x, 2, CART_ZONE.z);
          w.sparkles.burst(CART_ZONE.x, 1.5, CART_ZONE.z, 30);
          break;
        case 'warp': this.sound.play('warp'); w.sparkles.burst(e.to.x, 1, e.to.z, 30, [0x60f0ff, 0xd8a0ff, 0xffffff]); this.cam = null; break;
        case 'complete': this._tc = setTimeout(() => this._complete(), 1200); w.cheerT = 3; w.sparkles.burst(b.p.x, 2, b.p.z, 90); break;
        case 'arrive': if (Math.random() < 0.5) this.sound.play('arrive'); break;
        case 'full': this.sound.play('full'); break;
        default:
      }
    }
    if (!collected) this._coinRun = 0;
  }

  _aim(x, z, dt) {
    const portrait = this.cw < this.ch;
    const px = Math.max(-7.4, Math.min(7.4, x));
    const pz = Math.max(-2.8, Math.min(9, z));
    const up = portrait ? 15 : 13.5;
    const back = portrait ? 10.4 : 10.4;
    const want = new THREE.Vector3(px, up, pz + back);
    if (!this.cam) this.cam = want.clone();
    this.cam.lerp(want, Math.min(1, dt * 3.5));
    this.camera.position.copy(this.cam);
    this.camera.lookAt(this.cam.x, 0, this.cam.z - back - (portrait ? 1.3 : 1.1));
  }

  _playFrame(dt, time) {
    const b = this.bakery;
    const input = this._readInput();
    this._events(b.step(dt, input), time);
    this.playT += dt;
    this.idle = Math.hypot(input.x, input.z) > 0.1 ? 0 : this.idle + dt;
    if (this._dirty && (!this._lastSave || time - this._lastSave > 8)) { this._lastSave = time; this._saveNow(); }
    this.world.update(dt, time);
    this._aim(b.p.x, b.p.z, dt);
    this._guide(time);
    this._labels();
  }

  /** The bouncing arrow and the hint: where to go next (while learning, and whenever the child stops to think). */
  _guide(time) {
    const b = this.bakery;
    const learning = this.age <= 4 || b.save.unlocked.length < 3;
    const s = b.suggest();
    const show = s && (learning || this.idle > 3.5) && dist(s, b.p) > 1.2;
    this.arrow.visible = !!show;
    if (show) {
      this.arrow.position.set(s.x, 2.6 + Math.abs(Math.sin(time * 4)) * 0.5, s.z);
      this.arrow.rotation.y = time * 2;
    }
    const want = s && (learning || this.idle > 3.5) ? `${s.hint}|${s.item ?? ''}` : '';
    const hc = this._hc;
    // a hint stays a moment, so it never flickers
    if (hc.hint !== want && time - (hc.hintT ?? -9) > 0.6) {
      hc.hint = want;
      hc.hintT = time;
      this.hud.hint.style.opacity = want ? '1' : '0';
      if (want) {
        const [key, item] = want.split('|');
        this.hud.hint.replaceChildren(h('span', {}, t(key)), ...(item && this.icons[item] ? [this._icon(item)] : []));
      }
    }
  }

  _screen(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return [(v.x * 0.5 + 0.5) * this.cw, (-v.y * 0.5 + 0.5) * this.ch, v.z < 1];
  }

  /** A small card floating over something in the shop; `parts` is a list of [item, text]. */
  _tag(seen, key, x, y, z, parts, cls = 'pp-bubble') {
    seen.add(key);
    let tag = this.tags.get(key);
    if (!tag) {
      tag = { el: h('div', { class: cls }), sig: '' };
      this.tags.set(key, tag);
      this.layer.prepend(tag.el);
    }
    const sig = parts.map((p) => p.join(':')).join('|');
    if (tag.sig !== sig) {
      tag.sig = sig;
      tag.el.replaceChildren(...parts.map(([item, text]) => h('span', {}, item ? this._icon(item) : null, text)));
    }
    const [sx, sy, ok] = this._screen(x, y, z);
    const off = !ok || sx < -40 || sx > this.cw + 40 || sy < 0 || sy > this.ch;
    tag.el.style.display = off ? 'none' : 'flex';
    if (!off) { tag.el.style.left = `${sx}px`; tag.el.style.top = `${sy}px`; }
  }

  _labels() {
    const b = this.bakery;
    const hc = this._hc;
    const built = b.layout.pads.filter((p) => b.has(p.id)).length;
    const key = `${this.save.coins}|${this.save.served}|${built}`;
    if (hc.top !== key) {
      hc.top = key;
      this.hud.coins.textContent = num(this.save.coins);
      this.hud.served.textContent = `${num(Math.min(this.save.served, b.goal))}/${num(b.goal)}`;
      this.hud.bar.style.width = `${Math.min(100, (this.save.served / b.goal) * 100)}%`;
      this.hud.built.textContent = `${num(built)}/${num(b.layout.pads.length)}`;
    }
    const shown = new Set(b.pads.map((p) => p.id));
    for (const [id, lbl] of this.padLbls) {
      if (!shown.has(id)) { lbl.style.display = 'none'; continue; }
      const pad = b.layout.pads.find((p) => p.id === id);
      const [sx, sy, ok] = this._screen(pad.x, 0.2, pad.z);
      lbl.style.display = ok ? 'flex' : 'none';
      lbl.style.left = `${sx}px`;
      lbl.style.top = `${sy}px`;
      const left = pad.cost - (this.save.paid[id] ?? 0);
      if (lbl.dataset.left !== String(left)) { lbl.dataset.left = String(left); lbl.querySelector('.c b').textContent = num(left); }
    }
    const seen = new Set();
    // what the guests want
    if (b.level.service) {
      for (const c of b.customers) if (c.state === 'sit') this._tag(seen, `g${c.id}`, c.x, 2.1, c.z, [[c.item, `${num(c.got)}/${num(c.want)}`]]);
    } else {
      const front = b.customers.find((c) => c.state === 'front');
      if (front) this._tag(seen, `g${front.id}`, front.x, 2.2, front.z, [[front.item, `${num(front.got)}/${num(front.want)}`]]);
    }
    if (b.cart?.state === 'wait') this._tag(seen, 'cart', CART_ZONE.x, 2.9, CART_ZONE.z - 0.6, Object.entries(b.cart.want).map(([k, n]) => [k, `${num(b.cart.have[k] ?? 0)}/${num(n)}`]), 'pp-bubble van');
    // what a machine with a recipe still needs
    for (const m of b.machines) {
      const needs = Object.entries(m.in);
      if (!b.isOpen(m) || (needs.length < 2 && needs[0][1] < 2) || m.cooking || m.ready > 0) continue;
      this._tag(seen, `m${m.id}`, m.x, 4, m.z, needs.map(([k, q]) => [k, `${num(Math.min(m.have[k], q))}/${num(q)}`]), 'pp-need');
    }
    if (b.p.stack >= b.capacity) this._tag(seen, 'max', b.p.x, 2.6 + b.capacity * 0.24, b.p.z, [[null, t('max')]], 'pp-bubble full');
    for (const [k, tag] of this.tags) if (!seen.has(k)) { tag.el.remove(); this.tags.delete(k); }
  }

  _float(text, x, y, z) {
    const [sx, sy] = this._screen(x, y, z);
    const tag = h('div', { class: 'pp-float', style: `left:${sx - 20}px;top:${sy}px` }, text);
    this.layer.append(tag);
    setTimeout(() => tag.remove(), 1000);
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (this.mode === 'play' && !this.paused) this._playFrame(dt, time);
    else {
      this.world.update(dt, time);
      if (this.mode !== 'play') {
        // a slow look round the shop behind the menus
        this.arrow.visible = false;
        const portrait = this.cw < this.ch;
        const a = Math.sin(time * 0.12) * 0.5;
        const r = portrait ? 25 : 21;
        this.camera.position.set(Math.sin(a) * r, portrait ? 17 : 11.5, 2 + Math.cos(a) * r * 0.85);
        this.camera.lookAt(0, 0.5, -0.5);
        this.cam = null;
      }
    }
    this.world.follow(this.camera);
    this.cine.render(this.scene, this.camera, { sunDir: this.world.sun.position.clone().sub(this.world.sun.target.position).normalize(), time });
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
    this.dead = true;
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    clearInterval(this._pill);
    clearTimeout(this._tc);
    if (this.save) this._saveNow();
    this.sound.dispose();
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.world.dispose();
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
window.PumpkinPie = api;
export default api;
