// «مغامرة الذيل الذهبي» — Golden Tail Chase. Entry: window.GoldenTail.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A plush dinosaur chases the animal wearing the golden tail through a treetop playground (decks, rope bridges,
// slides, bouncy mushrooms), grabs it and keeps it until the clock reaches zero. No network, no links, no ads, no
// tracking. Everything drawn and played from code.
import { polish } from '../../cozy_kit/polish.js';
import { enSub } from '../../cozy_kit/ui.js';
import { grade, levelSet, levelMood } from '../../cozy_kit/scenery.js';
import { prop } from '../../cozy_kit/props.js';
import * as THREE from 'three';
import { Chase } from './sim.js';
import { LEVELS, RIVALS, GROUND_R, normalizeSave, getArena } from './data.js';
import { mat, cone, bakeMerge, makeDino, makeAnimal, makeGoldenTail, makeDeck, makeStrip, makeMushroom, makeTree, makeBush, setLook } from './models.js';
import { levelLook } from './looks.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const TAIL_CLIPS = { go: 2, trick: 3, bump: 3, win: 2, lose: 2, count: 1 };
import { CSS, CSS2, CSS3, h } from './ui.js';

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
const FACE = { dino: '🦖', raccoon: '🦝', bear: '🐻', fox: '🦊', bunny: '🐰', cat: '🐱' };

let _dot;
function dotTexture() {
  if (_dot) return _dot;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.9)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  _dot = new THREE.CanvasTexture(c);
  return _dot;
}

class Sparkles {
  constructor(scene, n) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.pts = new THREE.Points(this.g, new THREE.PointsMaterial({ color: 0xffe066, size: 0.28, map: dotTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.i = 0;
    for (let k = 0; k < n; k++) this.pos[k * 3 + 1] = -50;
  }
  emit(x, y, z, vx, vy, vz, life = 0.8) {
    const k = this.i++ % this.n;
    const o = k * 3;
    this.pos[o] = x; this.pos[o + 1] = y; this.pos[o + 2] = z;
    this.vel[o] = vx; this.vel[o + 1] = vy; this.vel[o + 2] = vz;
    this.life[k] = life;
    this.live = true;
  }
  burst(x, y, z, n = 30, power = 5) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = power * (0.4 + Math.random() * 0.6);
      this.emit(x, y, z, Math.cos(a) * s, 2 + Math.random() * power, Math.sin(a) * s, 0.9);
    }
  }
  update(dt) {
    if (!this.live) return; // perf: nothing alive, no upload
    let alive = false;
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      alive = true;
      this.life[k] -= dt;
      this.vel[k * 3 + 1] -= 7 * dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.life[k] <= 0) this.pos[k * 3 + 1] = -50;
    }
    this.live = alive;
    this.g.attributes.position.needsUpdate = true; // one last upload after the final sparkle dies
  }
}

class Game {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: TAIL_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.quality = { low: lowEnd() };
    if (!document.getElementById('gt-style')) document.head.append(h('style', { id: 'gt-style', text: CSS + CSS2 + CSS3 }));
    this.root = h('div', { class: 'gt-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'gt-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'gt-btn2', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'gt-loading' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    polish(this.renderer);
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.5);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'gt-layer' });
    this.root.append(this.layer);
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.3, 160);
    this.input = { x: 0, z: 0, pointer: null, ox: 0, oy: 0, keys: new Set() };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this._buildWorld();
    this._fonts().then(() => {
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
    this.root.classList.toggle('gt-land', this.cw > this.ch * 1.15);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.cw < this.ch ? 62 : 50;
    this.camera.updateProjectionMatrix();
  }

  // ---- the playground -----------------------------------------------------------------------------------------------

  /** The owner's painted panorama of the level (art/pano<N>.webp): a mirrored ring around the playground. Level i shows pano i+1. */
  _setPano(n) {
    if (this.panoMesh) { this.scene.remove(this.panoMesh); this.panoMesh.material.map.dispose(); this.panoMesh.material.dispose(); this.panoMesh = null; }
    if (!n) return;
    const tex = new THREE.TextureLoader().load(`${this.base}art/pano${((n - 1) % 6) + 1}.webp`, () => { if (this.panoMesh && this.panoMesh.material.map === tex) this.panoMesh.visible = true; });
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.MirroredRepeatWrapping; tex.repeat.set(2, 0.66); tex.offset.set(0, 0.34);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(58, 58, 42, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false }));
    ring.visible = false; ring.renderOrder = -10; this.panoMesh = ring; this.scene.add(ring);
  }
  _followPano() { if (this.panoMesh) this.panoMesh.position.set(this.camera.position.x, this.camera.position.y + 8, this.camera.position.z); }

  _buildWorld() {
    const s = (this.scene = new THREE.Scene());
    s.background = new THREE.Color(0x9fd8ff);
    s.fog = new THREE.Fog(0xbfe6ff, 30, 70);
    s.add(new THREE.HemisphereLight(0xfffbe8, 0x4a7a3a, 1.9));
    const sun = new THREE.DirectionalLight(0xfff2d0, 1.5);
    sun.position.set(-10, 25, 12);
    s.add(sun);
    this.playground = new THREE.Group();
    s.add(this.playground);
    this._buildPlayground(0);
    this.dino = makeDino();
    s.add(this.dino.root);
    this.tail = makeGoldenTail();
    s.add(this.tail.root);
    // a golden arrow bouncing over whoever wears the tail
    this.marker = cone(0.28, 0.55, mat(0xffd23a, 0xffa000, 0.7), 0, 0, 0, 4);
    this.marker.rotation.x = Math.PI;
    s.add(this.marker);
    // a ring under the dino
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false }));
    this.ring.rotation.x = -Math.PI / 2;
    s.add(this.ring);
    // dizzy stars for whoever just lost the tail
    this.dizzy = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const st = cone(0.09, 0.18, mat(0xffe066, 0xffc000, 0.7), Math.cos((i / 3) * Math.PI * 2) * 0.35, 0, Math.sin((i / 3) * Math.PI * 2) * 0.35, 5);
      this.dizzy.add(st);
    }
    this.dizzy.visible = false;
    bakeMerge(this.dizzy); // G2 perf: the 3 dizzy stars are rigid in the group → 1 mesh
    s.add(this.dizzy);
    this.sparkles = new Sparkles(s, 260);
    this.animals = [];
  }

  /** The ground, paths, patches and the ring of forest of one level, baked into one mesh per material. */
  _buildGround(i) {
    const look = levelLook(i);
    if (this.ground) {
      this.ground.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      this.ground.clear();
    } else {
      this.ground = new THREE.Group();
      this.scene.add(this.ground);
    }
    setLook(i);
    const statics = this.ground;
    const flat = (r, color, x, y, z, seg = 24, squash = 1) => {
      const d = new THREE.Mesh(new THREE.CircleGeometry(r, seg), mat(color));
      d.rotation.x = -Math.PI / 2;
      d.scale.y = squash;
      d.position.set(x, y, z);
      statics.add(d);
    };
    flat(GROUND_R + 30, look.ground, 0, 0, 0, 48);
    // soft paths (sand islands on the water level)
    for (const [x, z, r] of [[0, 6, 3.6], [-6, -9, 3], [8, 1, 3.2], [-12, 1, 2.6], [12, -14, 2.4], [-14, -14, 2.6]]) flat(r, look.path, x, 0.01, z);
    const sp = look.spots;
    if (sp) {
      const rnd = (k) => { const v = Math.sin(k * 127.1 + i * 31.7) * 43758.5453; return v - Math.floor(v); };
      for (let k = 0; k < sp.count; k++) {
        const a = rnd(k) * Math.PI * 2;
        const r = Math.sqrt(rnd(k + 500)) * GROUND_R;
        flat(sp.size * (0.6 + rnd(k + 900) * 0.8), sp.colors[k % sp.colors.length], Math.cos(a) * r, 0.014 + (k % 5) * 0.001, Math.sin(a) * r, 9, sp.flat);
      }
    }
    // forest around the playground
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      const r = GROUND_R + 1.5 + (k % 3) * 2.2;
      const tr = makeTree(1 + (k % 4) * 0.18);
      tr.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      statics.add(tr);
    }
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2 + 0.2;
      const b = makeBush(0.8 + (k % 3) * 0.3);
      b.position.set(Math.cos(a) * (GROUND_R - 1.5), 0, Math.sin(a) * (GROUND_R - 1.5));
      statics.add(b);
    }
    bakeMerge(statics);
  }

  /** Rebuild the decks/strips/mushrooms for one level's own arena (build-time only; the old group's
   *  geometries are disposed, the shared cached materials are kept). */
  _buildPlayground(i) {
    this.arena = getArena(i);
    this._buildGround(i);
    if (this.playground) {
      this.playground.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      this.playground.clear();
    } else this.playground = new THREE.Group();
    for (const p of this.arena.platforms) this.playground.add(makeDeck(p, false));
    for (const st of this.arena.strips) this.playground.add(makeStrip(st));
    this.mushrooms = this.arena.mushrooms.map((m) => {
      const mm = makeMushroom();
      mm.root.position.set(m.x, 0, m.z);
      this.playground.add(mm.root);
      return mm;
    });
    // G2 perf: bake the whole static playground (decks, strips, mushroom stems) into
    // one merged mesh per material. Mushroom caps stay live meshes — _sync squashes
    // them on every bounce — so they are skipped here and re-found after the bake.
    const caps = new Set(this.mushrooms.map((m) => m.cap));
    bakeMerge(this.playground, { skip: (o) => caps.has(o) });
  }

  _setRivals(n) {
    for (const a of this.animals) this.scene.remove(a.root);
    this.animals = [];
    for (let i = 0; i < n; i++) {
      const a = makeAnimal(RIVALS[i].kind);
      this.scene.add(a.root);
      this.animals.push(a);
    }
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    this.joy = h('div', { class: 'gt-joy' }, h('i'));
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
      const max = this.u * 12;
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
      this.input.pointer = null;
      this.input.x = 0;
      this.input.z = 0;
      this._joyHome();
    };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('.gt-btn')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        this.input.keys.add(k);
        if (this.mode === 'play' && (k === 'escape' || k === 'p')) this.pause();
        if (this.mode === 'play' && k === ' ' && !e.repeat) { this.chase && this.chase.jump(); e.preventDefault(); }
        if (this.mode === 'play' && (k === 'e' || k === 'enter' || k === 'shift') && !e.repeat) { this.chase && this.chase.grab(); e.preventDefault(); }
      } else this.input.keys.delete(k);
      if (this.mode === 'play' && k.startsWith('arrow')) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'play') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'gt-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  /** The joystick waits in the bottom corner (as in the video) until a finger moves it. */
  _joyHome() {
    if (!this.joy) return;
    const show = this.mode === 'play';
    this.joy.style.display = show ? 'block' : 'none';
    this.joy.style.left = `${getLang() === 'en' ? this.u * 18 : this.cw - this.u * 18}px`;
    this.joy.style.top = `${this.ch - this.u * 18}px`;
    this.joy.firstChild.style.transform = 'translate(0,0)';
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

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute(style) {
    const b = h('button', { class: 'gt-round', style, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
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
  _toastEl() {
    this.toastEl = h('div', { class: 'gt-toast' });
    return this.toastEl;
  }
  toast(text, secs = 1.6) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }
  _topLeft() { return 'top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)'; }
  _topEnd() { return 'top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-end:calc(var(--u)*3)'; }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this.chase = null;
    this._buildPlayground(0);
    this._setPano(1);
    if (this.joy) this.joy.style.display = 'none';
    this.sound.setMode('menu');
    this._setRivals(5);
    this._clear();
    const nodes = LEVELS.map((lv, i) => {
      const locked = i + 1 > this.save.unlocked;
      const stars = this.save.stars[lv.id] ?? 0;
      return h('button', {
        class: `gt-node${locked ? ' lock' : ''}${i + 1 === this.save.unlocked ? ' next' : ''}`,
        'aria-label': `${t('level')} ${lv.id} ${name(lv)}`,
        title: name(lv),
        onclick: () => {
          if (locked) { this.sound.play('no'); this.toast(t('locked')); return; }
          this.startLevel(i);
        },
      }, locked ? '🔒' : num(lv.id), h('span', { class: 'stars' }, locked ? '' : '⭐'.repeat(stars) + '☆'.repeat(3 - stars)));
    });
    this.layer.append(
      h('button', { class: 'gt-round', style: this._topLeft(), 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
      h('div', { class: 'gt-dim', style: 'background:none' },
        h('div', { class: 'gt-panel' },
          h('div', { class: 'gt-logo' }, '🦖 ', t('title'), ' ✨'),
          h('div', { class: 'gt-map', style: 'margin-bottom:calc(var(--u)*4)' }, nodes),
          h('button', { class: 'gt-btn2 gt-big', onclick: () => this.startLevel(Math.min(this.save.unlocked, LEVELS.length) - 1) }, '▶ ', t('play')))),
      this._mute(`bottom:max(calc(var(--u)*3),env(safe-area-inset-bottom));inset-inline-end:calc(var(--u)*3)`),
      this._toastEl(),
    );
  }

  /** On the forest floor below the decks: camps, ponds and balloons, different for every level. */
  _forestLife(i) {
    if (this.life) this.scene.remove(this.life);
    const g = (this.life = new THREE.Group()); this.scene.add(g);
    const SETS = [
      [['tent', 0xe8483a], ['pool'], ['flags']],
      [['windmill'], ['house', 0xf0b888], ['balloon', 0x3a9ae8]],
      [['columns'], ['statue'], ['pool']],
      [['tent', 0x9a5ae8], ['torch'], ['balloon', 0xffd23a]],
      [['pyramid'], ['obelisk'], ['pool']],
      [['citadel', true], ['flags'], ['balloon', 0xe8483a]],
    ];
    const set = levelSet(SETS, i);
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2 + i; const [name, ...args] = set[k % set.length];
      const r = GROUND_R + 5 + (k % 3) * 4;
      prop(name, g, Math.cos(a) * r, Math.sin(a) * r, { turn: -a - Math.PI / 2, size: name === 'pyramid' || name === 'citadel' ? 0.55 : 0.85, args });
    }
    this.gradeEl?.remove();
    this.gradeEl = grade(this.renderer.domElement, levelMood(i, { edge: 'rgba(15,30,5,.36)', wash: 'linear-gradient(rgba(255,220,130,.08),rgba(40,90,60,.06))' }));
  }

  startLevel(i) {
    this.levelIndex = i;
    this.chase = new Chase({ level: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this._buildPlayground(i);
    this._setPano(i + 1);
    this._forestLife(i);
    this._setRivals(this.chase.rivals.length);
    this.mode = 'play';
    this.paused = false;
    this.sound.setMode('play');
    this.sound.setTension(0);
    this.cam = null;
    this._hud();
    this._lastHolder = this.chase.holder;
    this._joyHome();
  }

  _hud() {
    this._clear();
    const lv = LEVELS[this.levelIndex];
    this.hud = {
      timer: h('div', { class: 'gt-timer' }, ''),
      board: h('div', { style: 'position:absolute;left:50%;transform:translateX(-50%);top:calc(var(--u)*34);white-space:nowrap;background:rgba(30,20,60,.65);color:#fff;border-radius:999px;padding:calc(var(--u)*.8) calc(var(--u)*2.5);font-weight:900;font-size:calc(var(--u)*3.2);pointer-events:none' }, ''),
      holder: h('div', { class: 'gt-holder' }, h('span', { class: 'f' }, ''), h('span', {}, '')),
      you: h('div', { class: 'gt-you' }, t('you'), h('br'), '▼'),
      pointer: h('div', { class: 'gt-pointer' }, '✨', h('small', {}, '')),
      count: h('div', { class: 'gt-count' }, h('div', { class: 'n' }, num(3)), h('div', { class: 'r' }, t('ready')), h('div', { class: 's' }, `${t('level')} ${num(lv.id)} · ${name(lv)}`, enSub(lv, getLang())), h('div', { class: 's' }, t('goal'))),
      banner: h('div', { class: 'gt-banner' }),
      grab: h('button', { class: 'gt-btn gt-grab', 'aria-label': t('grab'), style: 'bottom:max(calc(var(--u)*20),env(safe-area-inset-bottom));inset-inline-end:calc(var(--u)*4)' }, h('b', {}, '✋'), h('span', {}, t('grab'))),
      jump: h('button', { class: 'gt-btn gt-jump', 'aria-label': t('jump'), style: 'bottom:max(calc(var(--u)*3),env(safe-area-inset-bottom));inset-inline-end:calc(var(--u)*6)' }, h('b', {}, '⬆'), h('span', {}, t('jump'))),
    };
    // the buttons act on the press, so a quick tap never misses
    for (const [b, fn] of [[this.hud.grab, () => this.chase && this.chase.grab()], [this.hud.jump, () => this.chase && this.chase.jump()]]) {
      b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); fn(); });
    }
    this.layer.append(
      h('button', { class: 'gt-round', style: this._topLeft(), 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'),
      this._mute(this._topEnd()),
      this.hud.timer,
      this.hud.holder,
      this.hud.board,
      this.hud.you,
      this.hud.pointer,
      this.hud.banner,
      this.hud.grab,
      this.hud.jump,
      this.hud.count,
      this._toastEl(),
    );
    this._hc = {};
  }

  _banner(text, secs = 1.4) {
    this.hud.banner.textContent = text;
    this.hud.banner.classList.add('show');
    clearTimeout(this._bt);
    this._bt = setTimeout(() => this.hud && this.hud.banner.classList.remove('show'), secs * 1000);
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.input.pointer = null;
    this.input.x = this.input.z = 0;
    this.joy.style.display = 'none';
    this.sound.suspend();
    const dim = h('div', { class: 'gt-dim' }, h('div', { class: 'gt-panel' },
      h('div', { class: 'gt-title' }, t('paused')),
      h('button', { class: 'gt-btn2', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); } }, '▶ ', t('resume')),
      h('button', { class: 'gt-btn2 wood', onclick: () => { this.sound.resume(); this.startLevel(this.levelIndex); } }, '↻ ', t('restart')),
      h('button', { class: 'gt-btn2 wood', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _results() {
    const c = this.chase;
    const r = c.result;
    const i = this.levelIndex;
    this.mode = 'results';
    this.sound.setMode('menu');
    this.sound.setTension(0);
    if (r.win) {
      const id = LEVELS[i].id;
      this.save.stars[id] = Math.max(this.save.stars[id] ?? 0, r.stars);
      if (i + 2 > this.save.unlocked && i + 1 < LEVELS.length) this.save.unlocked = i + 2;
      this._saveNow();
      this.sound.play('win');
      this.voice.say('win');
      this.sparkles.burst(c.player.x, c.player.y + 1.5, c.player.z, 80, 7);
    } else { this.sound.play('lose'); this.voice.say('lose'); }
    const hasNext = r.win && i + 1 < LEVELS.length;
    const dim = h('div', { class: r.win ? 'gt-dim gt-win' : 'gt-dim' }, h('div', { class: 'gt-panel' },
      r.win ? h('img', { class: 'gt-winart', src: `${this.base}art/win.webp`, alt: '' }) : null,
      h('div', { class: 'gt-title' }, r.win ? t('win') : t('lose')),
      r.win ? h('div', { class: 'gt-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= r.stars ? '' : 'off' }, h('img', { src: `${this.base}art/icon_star.webp`, alt: '⭐' })))) : null,
      h('div', { class: 'gt-stat' }, h('span', {}, '✨ ', t('held'), ' ', num(Math.round(r.held)), t('sec')), h('span', {}, '✋ ', t('grabs'), ' ', num(r.grabs))),
      h('div', { style: 'display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center' },
        hasNext ? h('button', { class: 'gt-btn2', onclick: () => this.startLevel(i + 1) }, t('next'), ' ▶') : null,
        h('button', { class: r.win ? 'gt-btn2 wood' : 'gt-btn2', onclick: () => this.startLevel(i) }, '↻ ', t('again')),
        h('button', { class: 'gt-btn2 wood', onclick: () => this.showMenu() }, t('menu')))));
    this.hud.grab.remove();
    this.hud.jump.remove();
    this.joy.style.display = 'none';
    this.layer.append(dim);
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _playFrame(dt, time) {
    const c = this.chase;
    const events = c.step(dt, this._readInput());
    for (const e of events) {
      switch (e.type) {
        case 'count': this.sound.play('count'); if (e.n >= 3) this.voice.say('count'); this.hud.count.querySelector('.n').textContent = num(e.n); break;
        case 'go':
          this.sound.play('go');
          this.voice.say('go');
          this.hud.count.remove();
          this._banner(t('go'), 0.8);
          setTimeout(() => this.mode === 'play' && this.toast(t('hint'), 2.6), 900);
          break;
        case 'tick': this.sound.play('tick', e.n); break;
        case 'jump': this.sound.play('jump'); break;
        case 'land': if (e.who === 0) this.sound.play('land', e.hard); break;
        case 'bounce': {
          if (e.who === 0 || Math.hypot(e.x - c.player.x, e.z - c.player.z) < 10) this.sound.play('bounce');
          const m = this.mushrooms[this.arena.mushrooms.findIndex((mm) => mm.x === e.x && mm.z === e.z)];
          if (m) m.squash = 1;
          break;
        }
        case 'whiff': this.sound.play('whiff'); break;
        case 'gust': this.sound.play('whiff'); this.voice.say('charge'); this._banner(t('gust')); break;
        case 'fell':
          this.sound.play('stolen');
          this.voice.say('bump');
          this.toast(t('fell'), 1.8);
          this.sparkles.burst(c.player.x, c.player.y + 1, c.player.z, 30, 4);
          this.cam = null;
          break;
        case 'steal':
          this.sparkles.burst(e.x, e.y + 1, e.z, e.by === 0 ? 40 : 18, e.by === 0 ? 6 : 4);
          if (e.by === 0) { this.sound.play('grab'); this.voice.say('trick'); this._banner(t('got')); } else if (e.from === 0) { this.sound.play('stolen'); this.voice.say('bump'); this.toast(t('lost'), 1.6); } else this.sound.play('rivalGrab');
          break;
        case 'over':
          this.sound.play(e.win ? 'win' : 'lose');
          setTimeout(() => this.mode === 'play' && this._results(), 900);
          break;
        default:
      }
    }
    const p = c.player;
    if (p.sliding && !this._wasSliding) this.sound.play('slide');
    this._wasSliding = p.sliding;
    if (p.grounded && p.moving > 0.3 && c.state === 'play') {
      this._stepT = (this._stepT ?? 0) - dt;
      if (this._stepT <= 0) { this._stepT = 0.26; this.sound.play('step', p.y < 0.1); }
    }
    this.sound.setTension(c.timeLeft <= 10 && c.state === 'play' ? 1 : 0);
    this._sync(dt, time);
  }

  _pose(m, e, dt, time, isDino) {
    m.root.position.set(e.x, e.y, e.z);
    let d = e.face - m.root.rotation.y;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    m.root.rotation.y += d * Math.min(1, dt * 12);
    const run = e.grounded ? e.moving : 0;
    const sw = Math.sin(time * 15 + e.id) * 0.8 * run;
    m.legs[0].rotation.x = e.grounded ? sw : -0.6;
    m.legs[1].rotation.x = e.grounded ? -sw : 0.4;
    if (m.arms[0]) { m.arms[0].rotation.x = e.grounded ? -sw * 0.8 : -2.2; m.arms[1].rotation.x = e.grounded ? sw * 0.8 : -2.2; }
    m.body.position.y = e.grounded ? Math.abs(Math.sin(time * 15 + e.id)) * 0.08 * run : 0;
    // squash and stretch in the air, a lean on slides, a wobble when dizzy
    const air = !e.grounded ? Math.max(-1, Math.min(1, e.vy / 10)) : 0;
    m.body.scale.set(1 - air * 0.08, 1 + air * 0.12, 1 - air * 0.08);
    m.body.rotation.x = e.sliding ? -0.5 : 0;
    m.body.rotation.z = e.stun > 0 ? Math.sin(time * 18) * 0.2 : 0;
    if (isDino && m.tail) m.tail.rotation.y = Math.sin(time * 8) * 0.3 * (0.4 + run);
  }

  _sync(dt, time) {
    const c = this.chase;
    const p = c.player;
    this._pose(this.dino, p, dt, time, true);
    c.rivals.forEach((r, i) => this._pose(this.animals[i], r, dt, time, false));
    const holderModel = c.holder.loose ? null : c.holder === p ? this.dino : this.animals[c.rivals.indexOf(c.holder)];
    // the golden tail hangs from the holder's back and wags
    const h = c.holder;
    if (this._lastHolder !== h) { this._lastHolder = h; this.tailPop = 0; }
    if (!holderModel) {
      // the gust carries the tail in a high arc; its glowing shadow shows where it will land
      const f = Math.max(0, h.immune / 1.8);
      this.tail.root.position.set(h.x + (h.fromX - h.x) * f, h.y + 0.9 + (h.fromY - h.y) * f + Math.sin(f * Math.PI) * 7, h.z + (h.fromZ - h.z) * f);
      this.tail.root.rotation.y = time * 6;
      this.tail.root.scale.setScalar(1.8);
      if (!this.shadow) { this.shadow = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.25, 28), new THREE.MeshBasicMaterial({ color: 0xffe03a, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })); this.shadow.rotation.x = -Math.PI / 2; this.scene.add(this.shadow); }
      this.shadow.visible = true; this.shadow.position.set(h.x, h.y + 0.08, h.z); this.shadow.scale.setScalar(1 + Math.sin(time * 8) * 0.18);
    } else {
      if (this.shadow) this.shadow.visible = false;
      holderModel.back.updateWorldMatrix(true, false);
      const wp = this._wp || (this._wp = new THREE.Vector3());
      holderModel.back.getWorldPosition(wp);
      this.tail.root.position.copy(wp);
      this.tail.root.rotation.y = holderModel.root.rotation.y;
      this.tailPop = Math.min(1, (this.tailPop ?? 1) + dt * 4);
      this.tail.root.scale.setScalar(1.45 * (0.4 + 0.6 * this.tailPop));
      }
    this.tail.parts.forEach((s, i) => { s.position.x = Math.sin(time * 9 - i * 0.6) * 0.06 * i; });
    if (Math.random() < dt * 14) this.sparkles.emit(this.tail.root.position.x + (Math.random() - 0.5) * 0.5, this.tail.root.position.y, this.tail.root.position.z + (Math.random() - 0.5) * 0.5, 0, 0.6, 0, 0.6);
    this.marker.position.set(h.x, h.y + 2.35 + Math.abs(Math.sin(time * 5)) * 0.25, h.z);
    this.marker.rotation.y = time * 3;
    this.marker.visible = h !== p;
    this.ring.position.set(p.x, p.y + 0.04, p.z);
    this.ring.material.color.set(h === p ? 0xffd23a : 0xffffff);
    const dizzyOne = c.all.find((e) => e.stun > 0);
    this.dizzy.visible = !!dizzyOne;
    if (dizzyOne) { this.dizzy.position.set(dizzyOne.x, dizzyOne.y + 1.9, dizzyOne.z); this.dizzy.rotation.y = time * 8; }
    for (const m of this.mushrooms) {
      m.squash = Math.max(0, (m.squash ?? 0) - dt * 3);
      m.cap.scale.set(1 + m.squash * 0.25, 0.5 - m.squash * 0.2 + Math.sin(time * 3) * 0.02, 1 + m.squash * 0.25);
    }
    this.sparkles.update(dt);
    // camera: behind and above the dino
    const portrait = this.cw < this.ch;
    const want = (this._want || (this._want = new THREE.Vector3())).set(p.x, p.y + (portrait ? 7.5 : 5.6), p.z + (portrait ? 8 : 6.6));
    if (!this.cam) this.cam = want.clone();
    this.cam.lerp(want, Math.min(1, dt * 4));
    this.camera.position.copy(this.cam);
    this.camera.lookAt(this.cam.x, this.cam.y - (portrait ? 7.5 : 5.6) + 1.0, this.cam.z - (portrait ? 8 : 6.6) - 1.5);
    this._followPano();
    // HUD
    const hc = this._hc;
    const secs = Math.ceil(c.timeLeft);
    if (hc.secs !== secs) {
      hc.secs = secs;
      this.hud.timer.textContent = `${num(Math.floor(secs / 60))}:${num(String(secs % 60).padStart(2, '0'))}`;
      this.hud.timer.classList.toggle('hot', secs <= 10 && c.state === 'play');
    }
    if (hc.holder !== h) {
      hc.holder = h;
      const me = h === p;
      this.hud.holder.classList.toggle('me', me);
      this.hud.holder.firstChild.textContent = h.loose ? '🌬️' : FACE[h.kind] ?? '🦖';
      this.hud.holder.lastChild.textContent = h.loose ? t('flying') : me ? t('me') : name(h.name);
    }
    const board = [...c.all].sort((a, b) => (b.worn || 0) - (a.worn || 0)).map((e) => `${e.isPlayer ? '⭐' : FACE[e.kind] ?? '🐾'} ${num(Math.floor(e.worn || 0))}`).join('   ');
    if (this._boardTxt !== board) { this._boardTxt = board; this.hud.board.textContent = board; }
    const sp = this._screen(p.x, p.y + 2.1, p.z);
    const yl = `${Math.round(sp[0])}px`, yt = `${Math.round(sp[1])}px`; // perf: skip identical style writes
    if (this._yl !== yl) { this._yl = yl; this.hud.you.style.left = yl; }
    if (this._yt !== yt) { this._yt = yt; this.hud.you.style.top = yt; }
    // a pointer at the screen edge when the tail is off screen
    const hp = this._screen(h.x, h.y + 1, h.z);
    const off = h !== p && (hp[0] < 0 || hp[0] > this.cw || hp[1] < 0 || hp[1] > this.ch || !hp[2]);
    this.hud.pointer.style.display = off ? 'flex' : 'none';
    if (off) {
      const cx = this.cw / 2;
      const cy = this.ch / 2;
      let dx = h.x - p.x;
      let dy = h.z - p.z;
      const l = Math.hypot(dx, dy) || 1;
      dx /= l;
      dy /= l;
      const m = this.u * 10;
      const k = Math.min((cx - m) / Math.abs(dx || 1e-6), (cy - m) / Math.abs(dy || 1e-6));
      this.hud.pointer.style.left = `${cx + dx * k}px`;
      this.hud.pointer.style.top = `${cy + dy * k}px`;
      this.hud.pointer.lastChild.textContent = `${num(Math.round(l))}م`;
    }
    const near = h !== p && h.immune <= 0 && Math.hypot(h.x - p.x, h.z - p.z) < 2.2 && Math.abs(h.y - p.y) < 1.4;
    this.hud.grab.classList.toggle('near', near);
  }

  _screen(x, y, z) {
    const v = (this._sv || (this._sv = new THREE.Vector3())).set(x, y, z).project(this.camera);
    return [(v.x * 0.5 + 0.5) * this.cw, (-v.y * 0.5 + 0.5) * this.ch, v.z < 1];
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (this.mode === 'play' && !this.paused) this._playFrame(dt, time);
    else if (this.mode === 'results') { this.sparkles.update(dt); this._sync(0.0001, time); }
    else if (this.mode === 'menu') {
      // the dino and friends dance on the big deck while the camera circles
      const deck = getArena(0).platforms[0];
      const all = [this.dino, ...this.animals];
      all.forEach((m, i) => {
        const a = (i / all.length) * Math.PI * 2 + time * 0.4;
        const e = { id: i, x: deck.x + Math.cos(a) * 1.9, y: deck.y, z: deck.z + Math.sin(a) * 1.9, face: a + Math.PI, moving: 0.7, grounded: true, vy: 0, stun: 0, sliding: false };
        this._pose(m, e, dt, time, i === 0);
      });
      this.dino.back.updateWorldMatrix(true, false);
      const wp = this._wp || (this._wp = new THREE.Vector3());
      this.dino.back.getWorldPosition(wp);
      this.tail.root.position.copy(wp);
      this.tail.root.rotation.y = this.dino.root.rotation.y;
      this.tail.root.scale.setScalar(1.45);
      this.marker.visible = false;
      this.dizzy.visible = false;
      this.ring.position.set(0, -5, 0);
      const portrait = this.cw < this.ch;
      const a = time * 0.1;
      const r = portrait ? 14 : 10;
      this.camera.position.set(Math.sin(a) * r, deck.y + (portrait ? 9 : 5), Math.cos(a) * r);
      this.camera.lookAt(0, deck.y + 0.8, 0);
      this._followPano();
      this.sparkles.update(dt);
    }
    this.renderer.render(this.scene, this.camera);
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
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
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
window.GoldenTail = api;
export default api;
