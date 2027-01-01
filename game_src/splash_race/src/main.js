// «سباق السباحة العجيب» — Splash Race. Entry: window.SplashRace.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// An otter races her animal friends across twelve Egyptian waters. Every level is a cup of four parts: swimming on the
// coach's whistle, wild rapids, giant sky slides and coral dives. No network, no links, no ads, no tracking.
import * as THREE from 'three';
import { Race, Cup, ROUNDS, SWIMMERS, POINTS, HALF, FLOOR, normalizeSave, stampEntries, stampClipName, RECORDED_STAMPS, botInput } from './sim.js';
import { World, RIDE_R } from './world.js';
import { THEMES } from './themes.js';
import { makeSwimmer } from './models.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { Sound } from './audio.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { calmShake } from '../../cozy_kit/motion.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, h } from './ui.js';

const SPLASH_CLIPS = { go: 2, nitro: 2, trick: 3, bump: 3, win: 2, lose: 2, count: 1 };
const ICON = { swim: '🏊', rapids: '🌊', slide: '🛝', dive: '🤿' };
const FACE = { otter: '🦦', seal: '🦭', duck: '🦆', frog: '🐸', penguin: '🐧', beaver: '🦫' };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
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

let _dot;
function dotTexture() {
  if (_dot) return _dot;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.55, 'rgba(255,255,255,0.85)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  _dot = new THREE.CanvasTexture(c);
  _dot.userData.shared = true;
  return _dot;
}

/** A pool of little particles: splashes, bubbles, sparkles and confetti. */
class Drops {
  constructor(scene, n, size, color, colors) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    if (colors) {
      const col = new Float32Array(n * 3);
      const c = new THREE.Color();
      for (let i = 0; i < n; i++) { c.set(colors[i % colors.length]); col.set([c.r, c.g, c.b], i * 3); }
      this.g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    this.pts = new THREE.Points(this.g, new THREE.PointsMaterial({ color, size, map: dotTexture(), transparent: true, depthWrite: false, vertexColors: !!colors }));
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.i = 0;
    for (let k = 0; k < n; k++) this.pos[k * 3 + 1] = -999;
  }
  emit(x, y, z, vx, vy, vz, life = 0.6) {
    const k = this.i++ % this.n;
    this.pos.set([x, y, z], k * 3);
    this.vel.set([vx, vy, vz], k * 3);
    this.life[k] = life;
  }
  burst(x, y, z, n = 14, power = 3, up = 2, life = 0.7) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = power * (0.3 + Math.random() * 0.7);
      this.emit(x, y, z, Math.cos(a) * r, up + Math.random() * power, Math.sin(a) * r, life * (0.6 + Math.random() * 0.6));
    }
  }
  update(dt, g = 9) {
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      this.life[k] -= dt;
      this.vel[k * 3 + 1] -= g * dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.life[k] <= 0) this.pos[k * 3 + 1] = -999;
    }
    this.g.attributes.position.needsUpdate = true;
  }
}

/** A painted card for the places that have no picture file: sky, sun, water and their landmark. */
function paintThumb(i) {
  const th = THEMES[i];
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 250;
  const g = c.getContext('2d');
  const hex = (v) => `#${v.toString(16).padStart(6, '0')}`;
  const sk = g.createLinearGradient(0, 0, 0, 150);
  sk.addColorStop(0, hex(th.sky.top));
  sk.addColorStop(0.6, hex(th.sky.mid));
  sk.addColorStop(1, hex(th.sky.horizon));
  g.fillStyle = sk;
  g.fillRect(0, 0, 320, 150);
  if (th.sky.stars) { g.fillStyle = '#fff'; for (let k = 0; k < 60; k++) g.fillRect((k * 97) % 320, (k * 53) % 110, 2, 2); }
  g.fillStyle = th.night ? '#f0f4ff' : '#fff2b0';
  g.beginPath(); g.arc(245, 62, 26, 0, 7); g.fill();
  const wg = g.createLinearGradient(0, 145, 0, 250);
  wg.addColorStop(0, hex(th.shallow));
  wg.addColorStop(1, hex(th.deep));
  g.fillStyle = wg;
  g.fillRect(0, 145, 320, 105);
  g.strokeStyle = 'rgba(255,255,255,.55)';
  g.lineWidth = 3;
  for (let k = 0; k < 16; k++) { const x = (k * 83) % 300, y = 160 + ((k * 37) % 80); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 6, x + 26, y); g.stroke(); }
  const icon = ['', '', '', '', '', '', '🏰', '🌴', '🏛️', '🐢', '🗿', '🎆'][i];
  g.font = '92px system-ui';
  g.textAlign = 'center';
  g.fillText(icon, 118, 158);
  return c.toDataURL('image/jpeg', 0.85);
}

class Game {
  constructor(el, config, post) {
    calmShake(this);
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.girl = config.gender === 'girl';
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: this.girl, clips: SPLASH_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.lite = lowEnd();
    if (!document.getElementById('sp-style')) document.head.append(h('style', { id: 'sp-style', text: CSS }));
    this.root = h('div', { class: 'sp-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'sp-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'sp-btn', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.lite, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.lite ? 1.25 : 1.6);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = !this.lite;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // glow, rays and a soft grade on devices that can take it
    this.cine = this.lite ? null : makeCine(this.renderer, { strength: 0.42, rays: 0.4, vignette: 0.24, threshold: 1.12 });
    this.root.prepend(this.renderer.domElement);
    this.speed = h('div', { class: 'sp-speed' });
    this.wet = h('div', { class: 'sp-wet' });
    this.layer = h('div', { class: 'sp-layer' });
    this.root.append(this.speed, this.wet, this.layer);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.3, 900);
    this.input = { x: 0, y: 0, pointer: null, ox: 0, oy: 0, dive: false, keys: new Set() };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this.time = 0;
    this._fonts().then(() => {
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
    this.camera.aspect = this.cw / this.ch;
    this.camera.updateProjectionMatrix();
    for (const g of this.root.querySelectorAll('.sp-grid,.sp-album')) g.classList.toggle('wide', this.cw > this.ch);
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    this.joy = h('div', { class: 'sp-joy' }, h('b', {}, h('span', {}, '◀'), h('span', {}, '▶')), h('i'));
    root.append(this.joy);
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || this.mode !== 'race' || this.paused || this.input.pointer !== null) return;
      this.input.pointer = e.pointerId;
      this.input.ox = e.clientX;
      this.input.oy = e.clientY;
      const r = root.getBoundingClientRect();
      this.joy.style.left = `${e.clientX - r.left}px`;
      this.joy.style.top = `${e.clientY - r.top}px`;
      this.joy.style.display = 'block';
      this.joy.lastChild.style.transform = 'translate(0,0)';
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.input.pointer) return;
      const max = this.u * 11;
      const dx = clamp(e.clientX - this.input.ox, -max, max);
      const dy = clamp(e.clientY - this.input.oy, -max, max);
      this.input.x = dx / max;
      this.input.y = -dy / max;
      this.joy.lastChild.style.transform = `translate(${dx}px,${this.race?.kind === 'dive' ? dy : dy * 0.25}px)`;
    });
    const up = (e) => {
      if (e.pointerId !== this.input.pointer) return;
      this._release();
    };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('.sp-cbtn')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        this.input.keys.add(k);
        if (this.mode === 'race' && (k === 'escape' || k === 'p')) this.pause();
        if (this.mode === 'race' && k === ' ' && !e.repeat) this._act();
      } else this.input.keys.delete(k);
      if (this.mode === 'race' && (k.startsWith('arrow') || k === ' ')) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'race') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'sp-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  _release() {
    this.input.pointer = null;
    this.input.x = 0;
    this.input.y = 0;
    this.joy.style.display = 'none';
  }

  _readInput() {
    const k = this.input.keys;
    let { x, y } = this.input;
    if (k.has('arrowleft') || k.has('a')) x = -1;
    if (k.has('arrowright') || k.has('d')) x = 1;
    if (k.has('arrowup') || k.has('w')) y = 1;
    if (k.has('arrowdown') || k.has('s')) y = -1;
    const dive = this.input.dive || k.has('shift') || (this.race.kind !== 'dive' && (k.has('arrowdown') || k.has('s')));
    return { x, y, dive };
  }

  _act() {
    if (!this.race || this.mode !== 'race' || this.paused) return;
    const g = this.race.act();
    if (g === 'perfect' || g === 'good' || g === 'off') {
      const combo = g === 'perfect' && this.race.combo > 2 ? ` ${t('combo')}${num(this.race.combo)}` : '';
      this._pop(t(g) + combo, g === 'perfect' ? '#ffd23a' : g === 'good' ? '#8ae86a' : '#ffffff');
    }
  }

  _pop(text, color = '#ffd23a') {
    const el = this.hud?.grade;
    if (!el) return;
    el.textContent = text;
    el.style.color = color;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.speed.style.opacity = 0; this.wet.style.opacity = 0; }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute(style) {
    const b = h('button', { class: 'sp-round', style, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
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
  toast(text, secs = 1.6) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }
  _corner(side, row = 0) { return `top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*${row});inset-inline-${side}:calc(var(--u)*2.4)`; }

  _dropWorld() {
    if (this.world) this.world.dispose();
    this.world = null;
    this.race = null;
    this.models = null;
  }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this._release();
    this._dropWorld();
    this.sound.setUnder(false);
    this.sound.setTempo(96);
    this.sound.setMode('menu');
    this._clear();
    this.thumbs = this.thumbs || ROUNDS.map((r, i) => (i < 6 ? `${this.base}art/pano${i + 1}.webp` : paintThumb(i)));
    const cards = ROUNDS.map((rd, i) => {
      const locked = i + 1 > this.save.unlocked;
      const stars = this.save.stars[rd.id] ?? 0;
      const half = this.save.at?.level === rd.id ? this.save.at.leg : 0;
      return h('button', {
        class: `sp-lv${locked ? ' lock' : ''}${rd.id === this.save.unlocked && !stars ? ' next' : ''}`,
        style: `background-image:url(${this.thumbs[i]})`,
        'aria-label': name(rd),
        onclick: () => { if (locked) { this.sound.play('no'); this.toast(t('locked')); return; } this.startLevel(i); },
      }, h('b', {}, num(rd.id)), locked ? h('i', {}, '🔒') : half ? h('i', {}, `▶ ${num(half + 1)}/${num(4)}`) : stars ? h('i', {}, '⭐'.repeat(stars)) : null,
      h('em', {}, name(rd), h('span', {}, rd.legs.map((l) => ICON[l.kind]).join(''))));
    });
    const scroll = h('div', { class: 'sp-scroll' }, h('div', { class: `sp-grid${this.cw > this.ch ? ' wide' : ''}` }, cards));
    this.toastEl = h('div', { class: 'sp-toast' });
    this.layer.append(
      h('div', { class: 'sp-panel' },
        h('div', { class: 'sp-logo' }, '🦦 ', t('title')),
        scroll,
        h('div', { class: 'sp-row' },
          h('button', { class: 'sp-btn go', onclick: () => this.startLevel((this.save.at?.level ?? this.save.unlocked) - 1) }, '▶ ', name({ ar: 'يلا نعوم!', en: 'Swim!' })),
          h('button', { class: 'sp-btn', onclick: () => this.showAlbum() }, '🏅 ', num(stampEntries(this.save).filter((e) => e.unlocked).length), '/', num(ROUNDS.length)))),
      h('button', { class: 'sp-round', style: this._corner('start'), 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
      this._mute(this._corner('end')),
      this.toastEl,
    );
    const cur = cards[(this.save.at?.level ?? this.save.unlocked) - 1];
    requestAnimationFrame(() => { if (cur && cur.offsetTop > scroll.clientHeight * 0.6) scroll.scrollTop = cur.offsetTop - scroll.clientHeight * 0.3; });
  }

  /** The stamp album: one stamp per level, earned by FINISHING it. */
  showAlbum() {
    this.mode = 'album';
    this.paused = false;
    this._release();
    this._dropWorld();
    this.sound.setUnder(false);
    this.sound.setMode('menu');
    this._clear();
    const en = getLang() === 'en';
    const cards = stampEntries(this.save).map((e) => e.unlocked
      ? h('div', { class: 'sp-card' },
        h('div', { class: 'ic' }, e.icon),
        h('div', { class: 'nm' }, name(e.round)),
        h('div', { class: 'fact' }, en ? e.fact.en : e.fact.ar),
        e.roundId <= RECORDED_STAMPS && h('button', { class: 'sp-listen', 'aria-label': t('listen'), onclick: () => { this.voice.unlock(); this.voice.playClip(stampClipName(e), en ? e.fact.en : e.fact.ar); } }, '🔊 ', t('listen')),
        h('div', { class: 'got' }, '🏅 ', t('stampGot')))
      : h('div', { class: 'sp-card lock' },
        h('div', { class: 'ic' }, '🔒'),
        h('div', { class: 'nm' }, '؟؟؟'),
        h('div', { class: 'fact' }, en ? e.hint.en : e.hint.ar)));
    this.layer.append(
      h('div', { class: 'sp-panel' },
        h('div', { class: 'sp-logo', style: 'font-size:calc(var(--u)*6)' }, '🏅 ', t('album')),
        h('div', { class: 'sp-scroll' }, h('div', { class: `sp-album${this.cw > this.ch ? ' wide' : ''}` }, cards)),
        h('button', { class: 'sp-btn', onclick: () => this.showMenu() }, t('menu'))),
      h('button', { class: 'sp-round', style: this._corner('start'), 'aria-label': t('back'), onclick: () => this.showMenu() }, getLang() === 'en' ? '←' : '→'),
      this._mute(this._corner('end')),
    );
  }

  /** A level from its first part, or from where it was left. */
  startLevel(i, fresh) {
    const at = !fresh && this.save.at?.level === i + 1 ? this.save.at : null;
    this.cup = new Cup(i, at);
    this.startLeg();
  }

  startLeg() {
    this._release();
    this._clear();
    this.mode = 'loading';
    this.paused = false;
    this.layer.append(h('div', { class: 'sp-loading' }, t('loading')));
    const load = (this._load = (this._load ?? 0) + 1);
    // two frames so the loading card is on screen before the world is built
    requestAnimationFrame(() => requestAnimationFrame(() => { if (load === this._load && this.mode === 'loading') this._begin(); }));
  }

  _begin() {
    this._dropWorld();
    const level = this.cup.level;
    this.race = new Race({ level, leg: this.cup.leg, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.world = new World(this.race, { lite: this.lite, renderer: this.renderer });
    const s = this.world.scene;
    const me = { flower: this.girl, goggles: this.girl ? 0xff4aa0 : 0x2a8ae8, floatColor: 0xffc81e, duckRing: true };
    const cap = this.girl ? 0xff5aa0 : 0x2a8ae8;
    this.models = this.race.swimmers.map((w) => {
      const m = makeSwimmer(w.kind, w.isPlayer ? cap : w.cap, w.isPlayer ? me : { floatColor: w.cap });
      m.root.scale.setScalar(this.race.kind === 'slide' ? 1.15 : 1.25);
      m.root.rotation.order = 'YXZ';
      m.phase = w.id * 1.3;
      s.add(m.root);
      return m;
    });
    // a golden marker over the child
    this.mark = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.5, 4), new THREE.MeshBasicMaterial({ color: 0xffd23a }));
    this.mark.rotation.x = Math.PI;
    s.add(this.mark);
    this.drops = new Drops(s, this.lite ? 260 : 520, 0.22, 0xffffff);
    this.bubbles = new Drops(s, 160, 0.22, 0xd8f6ff);
    this.sparks = new Drops(s, 200, 0.3, 0xffe27a);
    this.confetti = new Drops(s, 260, 0.34, 0xffffff, [0xff4a6a, 0xffd23a, 0x2ab8e8, 0x8ad83a, 0xb46aff]);
    this.cam = null;
    this.shake = 0;
    this.over = false;
    this.hinted = {};
    this.mode = 'race';
    this.sound.setTempo(this.race.level.bpm);
    this.sound.setMode('race');
    this.sound.setUnder(this.race.kind === 'dive');
    this._hud();
    this._camera(1);
  }

  _hud() {
    this._clear();
    const r = this.race;
    const kind = r.kind;
    const hud = (this.hud = {
      place: h('span', {}, num(1)),
      coins: h('span', {}, num(this.cup.coins)),
      prog: h('div', { class: 'sp-prog' }, r.swimmers.map((w) => h('i', { class: w.isPlayer ? 'me' : '' }, FACE[w.kind]))),
      air: h('div', { class: 'sp-air' }, [0, 1, 2, 3, 4].map(() => h('i'))),
      grade: h('div', { class: 'sp-grade' }),
      hint: h('div', { class: 'sp-hint' }),
      count: h('div', { class: 'sp-count' }),
      actIcon: h('span', {}, { swim: '💪', rapids: '💪', slide: '⚡', dive: '🐸' }[kind]),
      actText: h('em', {}, t(kind === 'slide' ? 'b_slide' : kind === 'dive' ? 'b_dive' : 'b_swim')),
      pulse: h('i', { class: 'sp-pulse' }),
    });
    hud.act = h('button', { class: 'sp-cbtn sp-act', 'aria-label': t(kind === 'slide' ? 'b_slide' : kind === 'dive' ? 'b_dive' : 'b_swim') }, h('i', { class: 'ring' }), hud.pulse, hud.actIcon, hud.actText);
    hud.act.style.setProperty('--b', `${r.beat}s`);
    hud.act.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._act(); });
    if (kind === 'swim' || kind === 'rapids') {
      const dv = (hud.dive = h('button', { class: 'sp-cbtn sp-dive', 'aria-label': t('b_under') }, h('span', {}, '🫧'), h('em', {}, t('b_under'))));
      dv.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.input.dive = true; dv.classList.add('on'); try { dv.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } });
      const off = () => { this.input.dive = false; dv.classList.remove('on'); };
      dv.addEventListener('pointerup', off);
      dv.addEventListener('pointercancel', off);
    }
    hud.legcard = h('div', { class: 'sp-legcard' },
      h('small', {}, `${name(r.level)} · ${t('part')} ${num(this.cup.leg + 1)}/${num(4)}`),
      h('strong', {}, `${ICON[kind]} ${t(kind)}`),
      h('span', {}, t(`how_${kind}`)));
    this.toastEl = h('div', { class: 'sp-toast' });
    this.layer.append(
      h('div', { class: 'sp-hudtop' },
        h('div', { class: 'sp-place' }, '#', hud.place),
        h('div', { class: 'sp-mid' }, h('div', { class: 'sp-legs' }, r.level.legs.map((l, i) => h('i', { class: i === this.cup.leg ? 'now' : i < this.cup.leg ? 'past' : '' }, ICON[l.kind]))), hud.prog),
        h('div', { class: 'sp-coins' }, kind === 'dive' ? '🦪' : '🐚', ' ', hud.coins)),
      h('button', { class: 'sp-round', style: this._corner('start', 17), 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'),
      this._mute(this._corner('end', 17)),
      hud.air, hud.grade, hud.hint, hud.count, hud.legcard, hud.act, ...(hud.dive ? [hud.dive] : []), this.toastEl,
    );
    this._hc = {};
  }

  _hint(key, secs = 2.8) {
    if (this.hinted[key]) return;
    this.hinted[key] = true;
    const el = this.hud.hint;
    el.textContent = t(key);
    el.classList.add('show');
    clearTimeout(this._ht);
    this._ht = setTimeout(() => el.classList.remove('show'), secs * 1000);
  }

  pause() {
    if (this.mode !== 'race' || this.paused || this.over) return;
    this.paused = true;
    this._release();
    this.input.dive = false;
    this.sound.suspend();
    const back = () => { dim.remove(); this.paused = false; this.sound.resume(); };
    const dim = h('div', { class: 'sp-dim' }, h('div', { class: 'sp-sheet' },
      h('div', { class: 'sp-h' }, t('paused')),
      h('button', { class: 'sp-btn go', onclick: back }, '▶ ', t('resume')),
      h('button', { class: 'sp-btn', onclick: () => { this.sound.resume(); this.startLeg(); } }, '↻ ', t('restart')),
      h('button', { class: 'sp-btn', onclick: () => { this.sound.resume(); this.save.at = undefined; this._saveNow(); this.startLevel(this.cup.level, true); } }, '⏮ ', t('fromStart')),
      h('button', { class: 'sp-btn', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _row(w, rank, right) {
    return h('div', { class: `sp-tr${w.isPlayer || w.id === 0 ? ' me' : ''}` }, h('span', {}, num(rank)), h('span', {}, FACE[w.kind]), h('span', {}, name(w)), ...right);
  }

  _legDone() {
    const r = this.race;
    this.cup.add(r);
    if (this.cup.over) { this._levelDone(); return; }
    this.mode = 'results';
    this._release();
    this.save.at = this.cup.snapshot;
    this._saveNow();
    this.sound.play('cheer');
    this.voice.say(r.player.place <= 3 ? 'win' : 'lose');
    const gained = (id) => POINTS[r.swimmers[id].place - 1] ?? 2;
    const rows = this.cup.standings.map((x, k) => this._row(SWIMMERS[x.id], k + 1, [h('span', { class: 'plus' }, `+${num(gained(x.id))}`), h('span', {}, `${num(x.p)} ${t('points')}`)]));
    rows.forEach((row, k) => row.classList.toggle('me', this.cup.standings[k].id === 0));
    this.hud.act.remove();
    this.hud.dive?.remove();
    this.layer.append(h('div', { class: 'sp-dim low' }, h('div', { class: 'sp-sheet' },
      h('div', { class: 'sp-h' }, `${t('legDone')} #${num(r.player.place)}`),
      h('div', { style: 'font-weight:900' }, t('standings')),
      h('div', { class: 'sp-table' }, rows),
      h('button', { class: 'sp-btn go', onclick: () => this.startLeg() }, t('nextPart'), ' ', ICON[r.level.legs[this.cup.leg].kind]))));
  }

  _levelDone() {
    const i = this.cup.level;
    const id = ROUNDS[i].id;
    this.mode = 'final';
    this._release();
    const newStamp = !this.save.stamps[id];
    this.save.stamps[id] = true;
    this.save.stars[id] = Math.max(this.save.stars[id] ?? 0, this.cup.stars);
    if (i + 2 > this.save.unlocked && i + 1 < ROUNDS.length) this.save.unlocked = i + 2;
    this.save.at = undefined;
    this._saveNow();
    const place = this.cup.place;
    this.sound.play('win');
    this.voice.say(place <= 3 ? 'win' : 'lose');
    this.sound.setUnder(false);
    // the podium, just past the finish line
    const st = this.cup.standings;
    const L = this.race.len;
    this.podium = st.map((x, k) => ({ id: x.id, x: [0, -2.4, 2.4, -4.6, 4.6, 6.4][k], h: [1.5, 1, 0.7, 0, 0, 0][k], s: L + (k > 2 ? 2 : 4) }));
    const colors = [0xffd23a, 0xd8e0ec, 0xe8a060];
    const base = this.race.kind === 'dive' ? -5 : 0;
    this.podiumY = base;
    for (let k = 0; k < 3; k++) {
      const p = this.podium[k];
      const box = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, p.h + 0.8, 24), new THREE.MeshStandardMaterial({ color: colors[k], roughness: 0.35, metalness: 0.3 }));
      this.world.pos(p.s, p.x, base + (p.h + 0.8) / 2 - 0.6, box.position);
      this.world.scene.add(box);
    }
    this.mark.visible = false;
    this.finalT = 0;
    this._clear();
    const rows = st.map((x, k) => this._row(SWIMMERS[x.id], k + 1, [h('span', {}, `${num(x.p)} ${t('points')}`)]));
    rows.forEach((row, k) => row.classList.toggle('me', st[k].id === 0));
    const hasNext = i + 1 < ROUNDS.length;
    this.layer.append(h('div', { class: 'sp-dim low' }, h('div', { class: 'sp-sheet' },
      h('div', { class: 'sp-h' }, place === 1 ? t('win') : place <= 3 ? t('podium') : t('done')),
      h('div', { class: 'sp-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= this.cup.stars ? '' : 'off' }, '⭐'))),
      newStamp ? h('div', { style: 'font-weight:900;font-size:calc(var(--u)*4.4)' }, `${t('stamp')} ${stampEntries(this.save)[i].icon}`) : null,
      h('div', { class: 'sp-table' }, rows.slice(0, 3), place > 3 ? rows[place - 1] : null),
      h('div', { class: 'sp-row' },
        hasNext ? h('button', { class: 'sp-btn go', onclick: () => this.startLevel(i + 1) }, t('next'), ' ▶') : null,
        h('button', { class: 'sp-btn', onclick: () => this.startLevel(i, true) }, '↻ ', t('again')),
        h('button', { class: 'sp-btn', onclick: () => this.showAlbum() }, '🏅'),
        h('button', { class: 'sp-btn', onclick: () => this.showMenu() }, t('menu'))))),
    this._mute(this._corner('end')));
  }

  // ---- racing -------------------------------------------------------------------------------------------------------

  _raceFrame(dt, time) {
    const r = this.race;
    const input = this.autopilot ? botInput(r) : this._readInput();
    const events = r.step(dt, input);
    const p = r.player;
    const w = this.world;
    const at = (sv, x, y) => w.pos(sv, x, y);
    for (const e of events) {
      switch (e.type) {
        case 'count': this.sound.play('count'); if (e.n >= 3) this.voice.say('count'); this.hud.count.textContent = num(e.n); break;
        case 'go': {
          this.sound.play('go');
          this.voice.say('go');
          this.hud.count.textContent = '';
          this.hud.legcard.remove();
          if (r.kind !== 'dive') for (const sw of r.swimmers) { const q = at(sw.s, sw.x, sw.y); this.drops.burst(q.x, q.y + 0.2, q.z, 10, 3); }
          break;
        }
        case 'beat': {
          if (r.kind !== 'swim' && r.kind !== 'rapids') break;
          const el = this.hud.pulse;
          el.classList.remove('go');
          void el.offsetWidth;
          el.classList.add('go');
          break;
        }
        case 'stroke': {
          this.sound.play('stroke', e.grade);
          if (e.grade === 'perfect' && r.combo > 0 && r.combo % 5 === 0) this.voice.say('trick');
          const q = at(p.s, p.x, p.y);
          this.drops.burst(q.x, q.y + 0.2, q.z + 0.4, e.grade === 'perfect' ? 18 : 8, e.grade === 'perfect' ? 3.4 : 2);
          if (e.grade === 'perfect') this.sparks.burst(q.x, q.y + 0.8, q.z, 8, 2.2, 1.5, 0.5);
          break;
        }
        case 'kick': { this.sound.play('kick'); const q = at(p.s, p.x, p.y); this.bubbles.burst(q.x, q.y, q.z + 1, 8, 1.2, 0.3, 0.9); break; }
        case 'leap': this.sound.play('leap'); this.voice.say('trick'); break;
        case 'hop': this.sound.play('leap'); this._splashAt(p, 12); break;
        case 'falls': this.sound.play('leap'); this._splashAt(p, 20); break;
        case 'geyser': this.sound.play('geyser'); this.toast(t('geyser'), 1.3); this._splashAt(p, 30, 5); break;
        case 'jump': this.sound.play('slide'); this._hint('hintJump', 2); break;
        case 'flip': this.sound.play('flip'); break;
        case 'land': {
          this.sound.play('splash');
          this._splashAt(p, e.flips ? 26 : 14);
          if (e.flips) { this._pop(t(e.flips > 1 ? 'flip2' : 'flip1')); this.voice.say('trick'); }
          this.shake = 0.25;
          break;
        }
        case 'splash': this.sound.play('splash'); this._splashAt(p, 24, 4); break;
        case 'turbo': this.sound.play('boost'); this.voice.say('nitro'); break;
        case 'super': this.sound.play('boost'); this.voice.say('nitro'); this.toast(t('super'), 1.6); break;
        case 'boost': this.sound.play('boost'); { const q = at(p.s, p.x, p.y); this.sparks.burst(q.x, q.y + 0.4, q.z, 16, 3, 1, 0.6); } break;
        case 'shell': {
          this.sound.play('shell');
          const q = at(e.s, e.x, r.kind === 'dive' ? e.y : 0.7);
          this.sparks.burst(q.x, q.y, q.z, 6, 1.8, 0.8, 0.4);
          break;
        }
        case 'airring': this.sound.play('ring'); this._pop(t('bullseye'), '#8af0ff'); { const q = at(p.s, p.x, p.y); this.sparks.burst(q.x, q.y, q.z, 40, 6, 1, 0.8); } break;
        case 'hoop': this.sound.play('ring'); { const q = at(p.s, p.x, p.y); this.sparks.burst(q.x, q.y, q.z, 20, 3, 0.5, 0.6); } break;
        case 'bubble': this.sound.play('bubble'); { const q = at(p.s, p.x, p.y); this.bubbles.burst(q.x, q.y, q.z, 26, 2, 0.5, 1.1); } break;
        case 'turtle': this.sound.play('boost'); this.toast(t('turtle'), 1.4); break;
        case 'current': this.sound.play('wave'); this.toast(t('current'), 1.1); break;
        case 'whirl': this.sound.play('wave'); this.toast(t('whirl'), 1.1); break;
        case 'splashpad': this.sound.play('bonk'); this.toast(t('pad'), 1.1); break;
        case 'under': this.sound.play('dive'); this.sound.setUnder(true); this._splashAt(p, 8); break;
        case 'surface': this.sound.play('surface'); this.sound.setUnder(false); this._splashAt(p, 8); break;
        case 'breath': this.sound.play('breath'); this.toast(t('breath'), 1.2); if (r.kind !== 'dive') this.sound.setUnder(false); break;
        case 'gasp': this.sound.play('bubble'); this.toast(t('gasp'), 1); break;
        case 'bonk': this.sound.play('bonk'); this.voice.say('bump'); this.shake = 0.4; { const q = at(p.s, p.x, p.y); (r.kind === 'dive' ? this.bubbles : this.drops).burst(q.x, q.y + 0.3, q.z, 18, 3); } break;
        case 'ring': this.sound.play('ring'); this.toast(t('ringGot'), 1.4); break;
        case 'ringSave': this.sound.play('splash'); this.toast(t('ringSave'), 1.4); break;
        case 'rivalbump': { const sw = r.swimmers[e.id]; const q = at(sw.s, sw.x, sw.y); this.drops.burst(q.x, q.y + 0.3, q.z, 10, 2.4); break; }
        case 'finish': if (e.id === 0) { this.sound.play('finish'); const q = at(p.s, p.x, 2); for (let k = 0; k < 5; k++) this.confetti.burst(q.x + (k - 2) * 2.5, q.y + 2, q.z - 3, 40, 4, 3, 2.2); } break;
        case 'over': {
          this.over = true;
          this.overT = 1.7;
          this._pop(`${t('legDone')} #${num(e.place)}`);
          this._release();
          break;
        }
        default:
      }
    }
    const c = r.course;
    if (r.state === 'race') {
      if ([...c.noodles, ...c.wheels].some((n) => n.s - p.s > 0 && n.s - p.s < 18)) this._hint('hintDive');
      if ([...c.walls, ...c.logs].some((o) => o.s - p.s > 0 && o.s - p.s < 18 && p.x > o.x0 - 0.5 && p.x < o.x1 + 0.5)) this._hint('hintLeap');
      if (r.kind === 'dive' && p.breath < 0.6) this._hint('hintAir');
      if (r.kind === 'slide' && p.meter >= 0.34 && p.air <= 0) this._hint('hintFull', 2);
    }
    const inWave = c.waves.some((o) => p.s > o.s && p.s < o.s + 2);
    if (inWave && !this._waved) { this.sound.play('wave'); this.toast(t('wave'), 1); }
    this._waved = inWave;
    if (this.over && (this.overT -= dt) <= 0) this._legDone();
    else this._hudFrame();
  }

  _splashAt(p, n, power = 3) {
    const q = this.world.pos(p.s, p.x, Math.max(0, p.y));
    this.drops.burst(q.x, q.y + 0.2, q.z, n, power);
  }

  _hudFrame() {
    if (this.mode !== 'race' || !this.hud) return;
    const r = this.race;
    const p = r.player;
    const hc = this._hc;
    const hud = this.hud;
    if (hc.rank !== p.rank) { hc.rank = p.rank; hud.place.textContent = num(p.rank); }
    const coins = this.cup.coins + r.coins;
    if (hc.coins !== coins) {
      hc.coins = coins;
      hud.coins.textContent = num(coins);
      const box = hud.coins.parentElement;
      box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
    }
    const rtl = getLang() !== 'en';
    r.swimmers.forEach((w, k) => { const f = clamp(w.s / r.len, 0, 1) * 92 + 4; hud.prog.children[k].style.left = `${rtl ? 100 - f : f}%`; });
    const b = Math.ceil(p.breath * 5);
    if (hc.b !== b) {
      hc.b = b;
      [...hud.air.children].forEach((x, i) => x.classList.toggle('off', i >= b));
      hud.air.classList.toggle('low', r.kind === 'dive' && b <= 2);
    }
    hud.air.style.opacity = r.kind === 'dive' || p.breath < 0.98 ? (r.kind === 'slide' ? 0 : 1) : 0;
    const m = Math.round((p.turbo > 0 ? Math.min(1, p.turbo / 3) : p.meter) * 100);
    if (hc.m !== m) { hc.m = m; hud.act.style.setProperty('--m', `${m}%`); }
    if (r.kind === 'slide') {
      const flip = p.air > 0;
      if (hc.flip !== flip) { hc.flip = flip; hud.actText.textContent = t(flip ? 'b_flip' : 'b_slide'); hud.actIcon.textContent = flip ? '🤸' : '⚡'; }
      hud.act.classList.toggle('ready', flip || p.meter >= 0.34);
    }
    const fast = clamp((p.v - r.k.pace * 1.12) / (r.k.vmax - r.k.pace * 1.12), 0, 1);
    this.speed.style.opacity = (fast * 0.8).toFixed(2);
    this.wet.style.opacity = r.kind !== 'dive' && p.y < -0.5 ? 1 : 0;
  }

  /** Puts every swimmer where the rules say, and moves arms, legs and tail. */
  _poses(dt, time) {
    const r = this.race;
    const w = this.world;
    const kind = r.kind;
    const wakes = w.water?.uniforms.wakes.value;
    r.swimmers.forEach((sw, k) => {
      const m = this.models[k];
      const { root, body, head, arms, legs, tail } = m;
      const fin = this.mode === 'final';
      const pd = fin ? this.podium.find((o) => o.id === sw.id) : null;
      const yaw = -Math.atan((w.cx(sw.s + 1) - w.cx(sw.s - 1)) / 2);
      head.rotation.set(0, 0, 0);
      arms.forEach((a) => a.rotation.set(0, 0, 0));
      legs.forEach((a) => a.rotation.set(0, 0, 0));
      tail.rotation.set(0, Math.sin(time * 6 + k) * 0.35, 0);
      m.float.visible = kind === 'slide' && !fin;
      if (pd) {
        // standing and cheering on the podium, faces to the camera
        w.pos(pd.s, pd.x, this.podiumY + pd.h + 0.55, root.position);
        const jump = pd.id === this.cup.standings[0].id ? Math.abs(Math.sin(time * 5)) * 0.5 : Math.abs(Math.sin(time * 3 + k)) * 0.12;
        root.position.y += jump;
        root.rotation.set(0, Math.PI, 0);
        body.rotation.set(1.42, 0, 0);
        head.rotation.x = -1.35;
        arms.forEach((a, i) => { a.rotation.x = -0.1 + Math.sin(time * 9 + k + i) * 0.35; a.rotation.y = (i ? -1 : 1) * 0.9; });
        legs.forEach((a) => { a.rotation.x = 0.15; });
        tail.rotation.x = 1.2;
        return;
      }
      const moving = r.state !== 'start';
      const speed = moving ? clamp(sw.v / r.k.pace, 0.4, 1.8) : 0.25;
      m.phase += dt * (kind === 'dive' ? 3.4 : 5.2) * speed * (sw.strokeT > 0 ? 1.9 : 1);
      const a = m.phase;
      w.pos(sw.s, sw.x, sw.y, root.position);
      const steer = sw.isPlayer ? (this.autopilot ? 0 : this.input.x) : 0;
      const wobble = sw.stun > 0 ? Math.sin(time * 24) * 0.45 : 0;
      if (kind === 'slide') {
        const th = Math.asin(clamp(sw.x / RIDE_R, -0.99, 0.99));
        const slope = Math.atan((w.cy(sw.s + 1) - w.cy(sw.s - 1)) / 2);
        const flipT = sw.isPlayer ? sw.trick / 0.55 : sw.trick / 0.7;
        root.position.y += 0.42;
        root.rotation.set(sw.air > 0 ? (flipT > 0 ? (1 - flipT) * Math.PI * 2 : 0.15) : slope, yaw - steer * 0.25, (sw.air > 0 ? 0 : th * 0.9) + wobble);
        body.rotation.set(1.12, 0, 0);
        head.rotation.x = -1.05;
        head.rotation.y = Math.sin(time * 2.3 + k) * 0.25;
        const cheer = sw.air > 0 || sw.turbo > 0;
        arms.forEach((arm, i) => { arm.rotation.x = cheer ? 0.35 + Math.sin(time * 12 + i * 3) * 0.2 : -0.95; arm.rotation.y = (i ? -1 : 1) * (cheer ? 0.7 : 0.35); });
        legs.forEach((l, i) => { l.rotation.x = 1.55 + Math.sin(time * 9 + i * 3) * 0.18; });
        if (moving && sw.air <= 0 && sw.s < r.len && Math.random() < 0.18) this.drops.emit(root.position.x + (Math.random() - 0.5), root.position.y - 0.4, root.position.z + 0.8, (Math.random() - 0.5) * 3, 1.5 + Math.random() * 2, sw.v * -0.4, 0.4);
      } else if (kind === 'dive') {
        const vy = (sw.y - (m.lastY ?? sw.y)) / Math.max(dt, 0.001);
        m.lastY = sw.y;
        m.pitch = (m.pitch ?? 0) + (clamp(vy * 0.14, -0.7, 0.7) - (m.pitch ?? 0)) * Math.min(1, dt * 6);
        root.position.y += Math.sin(time * 2 + k) * 0.08;
        root.rotation.set(m.pitch, yaw - steer * 0.35, Math.sin(a) * 0.08 + wobble - steer * 0.25);
        body.rotation.set(0, 0, 0);
        head.rotation.x = 0.12;
        const sweep = (Math.sin(a * 1.6) + 1) / 2;
        arms.forEach((arm, i) => { const s = i ? -1 : 1; arm.rotation.y = s * (0.15 + sweep * 1.5); arm.rotation.x = -0.2 * sweep; });
        legs.forEach((l, i) => { l.rotation.x = Math.sin(a * 3 + i * Math.PI) * 0.55; });
        if (Math.random() < dt * 2.5) this.bubbles.emit(root.position.x, root.position.y + 0.3, root.position.z - 0.8, (Math.random() - 0.5) * 0.4, 1.4, 0, 1.4);
      } else {
        const under = sw.y < -0.4;
        root.position.y += -0.04 + w.bob(root.position.x, root.position.z, time);
        const airF = sw.air > 0 ? 1 - sw.air / sw.airDur : 0;
        root.rotation.set(sw.air > 0 ? Math.cos(airF * Math.PI) * 0.55 : 0, yaw - steer * 0.3, Math.sin(a) * 0.13 * (under ? 0 : 1) + wobble);
        body.rotation.set(under ? -0.15 : 0.16, 0, 0);
        head.rotation.set(-0.1, moving ? Math.sin(a * 0.5) * 0.7 : Math.sin(time * 1.5 + k) * 0.5, 0);
        arms.forEach((arm, i) => {
          if (sw.air > 0) { arm.rotation.x = 0.7; arm.rotation.y = (i ? -1 : 1) * 0.6; return; }
          if (under) { arm.rotation.y = (i ? -1 : 1) * 0.2; return; }
          const ph = a + i * Math.PI;
          arm.rotation.x = -(ph % (Math.PI * 2));
          arm.rotation.z = (i ? -1 : 1) * 0.15;
        });
        legs.forEach((l, i) => { l.rotation.x = Math.sin(time * 15 + i * Math.PI) * 0.55; });
        if (moving && !under && sw.air <= 0 && sw.s < r.len) {
          if (Math.random() < 0.14 * speed) this.drops.emit(root.position.x + (Math.random() - 0.5) * 0.4, 0.15, root.position.z + 1.1, (Math.random() - 0.5), 1.2 + Math.random() * 1.6, 1.2, 0.4);
          const hand = Math.sin(a);
          if (Math.abs(hand) > 0.9 && Math.random() < 0.2) this.drops.emit(root.position.x + Math.sign(hand) * 0.6, 0.15, root.position.z - 0.5, Math.sign(hand) * 0.8, 1.6, 0, 0.35);
        }
        if (under && Math.random() < 0.4) this.bubbles.emit(root.position.x + (Math.random() - 0.5) * 0.4, root.position.y + 0.2, root.position.z, 0, 1.2, 0, 0.6);
      }
      if (wakes && k < 6) {
        const on = moving && sw.y > -0.4 && sw.y < 0.35 && sw.s < r.len + 3 && kind !== 'slide';
        wakes[k].set(root.position.x, root.position.z, on ? clamp(sw.v / r.k.pace, 0.35, 1) : 0);
      }
      if (sw.isPlayer && sw.turbo > 0 && Math.random() < 0.8) this.sparks.emit(root.position.x + (Math.random() - 0.5), root.position.y + 0.3 + Math.random() * 0.5, root.position.z + 1, 0, 0.6, sw.v * 0.2, 0.5);
    });
    const p = r.player;
    const me = this.models[0].root.position;
    this.mark.position.set(me.x, me.y + (kind === 'slide' ? 2.3 : 1.7) + Math.sin(time * 5) * 0.12, me.z);
    this.mark.rotation.y = time * 2;
    this.mark.visible = this.mode === 'race' && p.air <= 0;
    this.drops.update(dt);
    this.bubbles.update(dt, -2.5);
    this.sparks.update(dt, 3);
    this.confetti.update(dt, 3);
  }

  _camera(dt) {
    const r = this.race;
    const w = this.world;
    const p = r.player;
    const portrait = this.cw < this.ch;
    const cam = this.camera;
    const want = (this._want ??= new THREE.Vector3());
    const look = (this._look ??= new THREE.Vector3());
    let fov = portrait ? 66 : 54;
    if (this.mode === 'final') {
      this.finalT += dt;
      const s = r.len + 4;
      const a = Math.sin(this.finalT * 0.25) * 0.35;
      const d = portrait ? 11.5 : 9;
      w.pos(s, Math.sin(a) * d, (this.podiumY ?? 0) + (portrait ? 3.6 : 3), want);
      want.z = -(s - Math.cos(a) * d);
      w.pos(s, 0, (this.podiumY ?? 0) + (portrait ? -0.6 : -0.2), look);
    } else if (r.kind === 'slide') {
      const back = portrait ? 8.5 : 7.8;
      want.set(w.cx(p.s - back) + p.x * 0.75, w.cy(p.s - back) + (portrait ? 6.4 : 5) + p.y * 0.6, -(p.s - back));
      look.set(w.cx(p.s + 9) + p.x * 0.45, w.cy(p.s + 9) + 1 + p.y * 0.5, -(p.s + 9));
      fov += clamp((p.v - 16) * 1.3, 0, 12);
    } else if (r.kind === 'dive') {
      const back = portrait ? 8.4 : 7;
      want.set(w.cx(p.s - back) + p.x * 0.8, clamp(p.y + 1.9, FLOOR + 1.8, -0.15), -(p.s - back));
      look.set(w.cx(p.s + 9) + p.x * 0.5, clamp(p.y * 0.92 - 0.3, FLOOR + 1, -0.8), -(p.s + 9));
    } else {
      const back = portrait ? 8 : 7;
      want.set(w.cx(p.s - back) + p.x * 0.62, (portrait ? 5.6 : 3.8) + Math.max(0, p.y) * 0.5, -(p.s - back));
      look.set(w.cx(p.s + 9) + p.x * 0.35, portrait ? 0 : 0.5, -(p.s + 9));
      fov += clamp((p.v - 9) * 1.4, 0, 9);
    }
    if (!this.cam) { this.cam = want.clone(); this.aim = look.clone(); }
    const k = Math.min(1, dt * (this.mode === 'final' ? 2 : 6));
    this.cam.x += (want.x - this.cam.x) * k;
    this.cam.y += (want.y - this.cam.y) * k;
    this.cam.z = this.mode === 'final' ? this.cam.z + (want.z - this.cam.z) * k : want.z;
    this.aim.x += (look.x - this.aim.x) * k;
    this.aim.y += (look.y - this.aim.y) * k;
    this.aim.z = this.mode === 'final' ? this.aim.z + (look.z - this.aim.z) * k : look.z;
    this.shake = Math.max(0, this.shake - dt * 2);
    cam.position.set(this.cam.x + (Math.random() - 0.5) * this.shake * 0.35, this.cam.y + (Math.random() - 0.5) * this.shake * 0.25, this.cam.z);
    cam.lookAt(this.aim);
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 5); cam.updateProjectionMatrix(); }
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _tick(dt) {
    const time = (this.time += dt);
    if (this.mode === 'race' && !this.paused) this._raceFrame(dt, time);
    else if (this.mode === 'results') this.race.coast(dt);
    if (!this.world || this.paused) return;
    this._poses(dt, time);
    this._camera(dt);
    this.world.update(dt, time, this.camera, this.race.player.s);
    if (this.mode === 'final') {
      this.confT = (this.confT ?? 0) - dt;
      if (this.confT <= 0) {
        this.confT = 0.35;
        const q = this.world.pos(this.race.len + 4, (Math.random() - 0.5) * 12, (this.podiumY ?? 0) + 7);
        this.confetti.burst(q.x, q.y, q.z, 30, 3, 0.5, 2.4);
        if (this.world.theme.night) { const f = this.world.pos(this.race.len + 40, (Math.random() - 0.5) * 40, 12 + Math.random() * 10); this.sparks.burst(f.x, f.y, f.z, 60, 9, -2, 1.4); }
      }
    }
  }

  _draw() {
    if (!this.world) return;
    if (this.cine) {
      const th = this.world.theme;
      const u = this.cine.uniforms;
      u.exposure.value = th.exposure;
      u.saturation.value = th.saturation;
      this.cine.render(this.world.scene, this.camera, { sunDir: this.world.sunDir, time: this.time });
    } else this.renderer.render(this.world.scene, this.camera);
  }

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    this._adapt(dt);
    if (this.manual) return;
    this._tick(dt);
    this._draw();
  }

  _adapt(dt) {
    this.frames.push(dt);
    if (this.frames.length < 90) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames.length = 0;
    if (avg > 1 / 36) {
      if (this.pr > 0.8) { this.pr = Math.max(0.8, this.pr - 0.25); this.renderer.setPixelRatio(this.pr); this._resize(); } else if (this.cine && ++this.slow >= 3) { this.cine.dispose(); this.cine = null; }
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
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this._dropWorld();
      this.cine?.dispose();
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
    g.slow = 0;
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.SplashRace = api;
export default api;
