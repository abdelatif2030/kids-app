// «مغامرة الطين والتلج»: choose a car and a trail, steer with a finger, gather stars and reach the camp.
// Entry: window.MudTrail.start(container, config, post).
import { disposeScene } from '../../cozy_kit/dispose.js';
import * as THREE from 'three';
import { h, makeI18n, css, clamp } from '../../cozy_kit/ui.js';
import { calmMotion } from '../../cozy_kit/motion.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { iosKeepAlive } from '../../cozy_kit/ios_audio.js';
import { AIR, LEVELS, makeTrail, startState, step, grade, normalizeSave, centre, height } from './sim.js';
import { buildWorld } from './world.js';
import { makeTrailCar, CARS, PAINTS } from './cars.js';
import { Sound } from './audio.js';

const S = {
  title: ['مغامرة الطين والتلج', 'Mud & Snow Trail'],
  play: ['▶ يلا سوق', '▶ Drive'],
  car: ['اختار عربيتك', 'Choose your car'],
  hint: ['اسحب صباعك يمين وشمال', 'Drag left and right'],
  boost: ['دفعة', 'Boost'],
  done: ['وصلت المخيم!', 'You reached the camp!'],
  jump: ['نطّة!', 'Jump!'],
  gate: ['نقطة', 'Checkpoint'],
  next: ['المرحلة الجاية', 'Next trail'],
  again: ['العب تاني', 'Again'],
  menu: ['القائمة', 'Menu'],
  resume: ['كمّل', 'Resume'],
  paused: ['استراحة', 'Paused'],
};
const { t, num, setLang, setGirl, getLang } = makeI18n(S);
const name = (o) => (getLang() === 'en' ? o.en : o.ar);
const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;

/** Mud, water or snow thrown up by the wheels. */
class Spray {
  constructor(scene, n) {
    this.n = n; this.i = 0;
    this.pos = new Float32Array(n * 3).fill(-999);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(16, 16, 2, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    this.mat = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 0.32, transparent: true, opacity: 0.85, depthWrite: false });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.userData.keep = true;
    scene.add(this.points);
  }

  emit(x, y, z, vx, vy, vz, life) {
    const i = this.i = (this.i + 1) % this.n;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.life[i] = life;
  }

  update(dt) {
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      const k = i * 3;
      this.vel[k + 1] -= 11 * dt;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      if (this.life[i] <= 0) this.pos[k + 1] = -999;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

class Game {
  constructor(el, config, post) {
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.save = normalizeSave(config.save);
    this.sound = new Sound();
    this.sound.muted = this.save.muted;
    this.calm = calmMotion();
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.root = h('div', { class: 'mt-root', dir: getLang() === 'ar' ? 'rtl' : 'ltr' });
    this.canvas = h('canvas');
    this.layer = h('div', { class: 'mt-layer' });
    this.root.append(h('style', {}, css('mt', '#3f7a4a', '#1f4030') + `
.mt-root{--u:min(1vmin,6px)}
.mt-stats{position:absolute;top:max(calc(var(--u)*15),env(safe-area-inset-top));left:0;right:0;display:flex;justify-content:center;gap:calc(var(--u)*2)}
.mt-boost{position:absolute;bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));right:calc(var(--u)*4);width:calc(var(--u)*24);height:calc(var(--u)*24);border-radius:50%;border:calc(var(--u)*.7) solid #fff;color:#fff;font:900 calc(var(--u)*6) Tajawal,sans-serif;background:conic-gradient(#ffb020 calc(var(--f,1)*360deg),#5a4a3a 0);touch-action:none}
.mt-cars{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);width:100%}
.mt-car{font:900 calc(var(--u)*3.3) Tajawal,sans-serif;color:#fff;border:calc(var(--u)*.45) solid transparent;border-radius:calc(var(--u)*3);background:rgba(0,0,0,.3);padding:calc(var(--u)*1.6) 0;min-height:44px;cursor:pointer}
.mt-car.on{border-color:#ffd23a;background:rgba(255,210,58,.25)}
.mt-dots{display:flex;gap:calc(var(--u)*1.6)}
.mt-dot{width:calc(var(--u)*8);height:calc(var(--u)*8);min-width:34px;min-height:34px;border-radius:50%;border:calc(var(--u)*.5) solid rgba(255,255,255,.4);padding:0;cursor:pointer}
.mt-dot.on{border-color:#fff;transform:scale(1.18)}
.mt-root .mt-dim.see{background:linear-gradient(180deg,rgba(5,20,15,0) 30%,rgba(5,20,15,.55));align-items:flex-end}
/* the how-to line sits under the star counter, not on it */
.mt-root .mt-hint{top:calc(var(--u)*28)}
.mt-root .mt-lvs{grid-template-columns:repeat(auto-fit,minmax(calc(var(--u)*17),1fr))}.mt-root .mt-lv{height:auto}
/* a phone held sideways: the whole menu, start button included, fits without scrolling */
@media (orientation:landscape) and (max-height:520px){.mt-root{--u:min(.82vmin,6px)}.mt-root .mt-card{width:min(94%,780px);max-width:94%;gap:4px;padding-block:8px}.mt-root .mt-lvs{grid-template-columns:repeat(auto-fit,minmax(56px,1fr));width:100%}.mt-root .mt-car{min-height:34px;padding:2px 0}.mt-root .mt-dot{width:28px;height:28px;min-width:28px;min-height:28px}.mt-root .mt-lv{min-height:0;height:auto;padding-block:2px}.mt-root .mt-card{max-height:100%;overflow-y:auto}.mt-root .mt-btn{min-height:40px;padding-block:4px}}
/* the start button never hides below the fold */
.mt-root .mt-card>.mt-btn{position:sticky;bottom:0;flex:none;z-index:2}
`), this.canvas, this.layer);
    el.append(this.root);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: !this.lite, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.3, 900);
    this.input = { steer: 0, boost: false };
    this.keys = {};
    this._bind();
    this.level = this.save.unlocked - 1;
    this.showMenu();
    this._last = performance.now();
    this._raf = requestAnimationFrame((n) => this._frame(n));
  }

  _bind() {
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(this.root);
    const down = (e) => { this.sound.unlock(); iosKeepAlive(); if (e.target === this.canvas && !this.drag) this.drag = { id: e.pointerId, x: e.clientX, off: this.state?.off ?? 0 }; };
    const move = (e) => { if (this.drag?.id === e.pointerId) this.dragTo = this.drag.off - ((e.clientX - this.drag.x) / Math.max(200, this.root.clientWidth)) * 14; };
    const up = (e) => { if (this.drag && e.pointerId !== this.drag.id) return; this.drag = null; this.dragTo = null; };
    this.root.addEventListener('pointerdown', down);
    this.root.addEventListener('pointermove', move);
    this.root.addEventListener('pointerup', up);
    this.root.addEventListener('pointercancel', up);
    this._onKey = (e) => { this.keys[e.key] = e.type === 'keydown'; };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) this.pause(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _resize() {
    const w = this.root.clientWidth || window.innerWidth, hh = this.root.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.lite ? 1.4 : 1.75));
    this.renderer.setSize(w, hh, false);
    this.camera.aspect = w / hh;
    this.camera.fov = w < hh ? 62 : 50;
    this.camera.updateProjectionMatrix();
  }

  _build(index) {
    this._clear();
    this.level = index;
    this.trail = makeTrail(index);
    this.state = startState();
    this.scene = new THREE.Scene();
    this.world = buildWorld(this.renderer, this.scene, this.trail, { lite: this.lite });
    this.cine = makeCine(this.renderer, { lite: this.lite, ...this.world.look.grade });
    this.car = makeTrailCar({ kind: this.save.car, paint: this.save.paint, lite: this.lite, snow: !!this.world.look.snowCap });
    this.scene.add(this.car.root);
    // a little flag on a whip aerial, flapping behind the car
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 2, 6), new THREE.MeshStandardMaterial({ color: 0x20242c }));
    pole.position.set(this.car.width / 2 - 0.18, 2.3, this.car.rear - 0.35);
    const cloth = new THREE.PlaneGeometry(0.8, 0.46, 8, 1).translate(-0.4, 0, 0);
    this.flag = new THREE.Mesh(cloth, new THREE.MeshStandardMaterial({ color: 0xffc21a, emissive: 0x7a5000, side: THREE.DoubleSide }));
    this.flag.position.set(0, 0.78, 0);
    this.flag.rotation.y = -Math.PI / 2; // trails behind
    pole.add(this.flag);
    this.car.body.add(pole);
    this.spray = new Spray(this.scene, this.lite ? 220 : 420);
    this.spray.mat.color.set(this.world.look.snow ? 0xf4f8ff : 0x6a4426);
    this.sound.setBed(this.world.look.rain ? 'waves' : 'wind');
    this.lean = 0;
    this._resize();
    this._place(0.016, 0, true);
  }

  _clear() {
    if (!this.scene) return;
    this.world.dispose();
    this.cine.dispose();
    disposeScene(this.scene);
    this.scene = null;
  }

  _screen(...kids) {
    this.layer.replaceChildren(...kids);
  }

  _soundButton() {
    const b = h('button', { class: 'mt-round', 'aria-label': 'sound', onclick: () => { this.sound.unlock(); this.save.muted = !this.save.muted; this.sound.setMuted(this.save.muted); b.textContent = this.save.muted ? '🔇' : '🔊'; this._store(); } }, this.save.muted ? '🔇' : '🔊');
    return b;
  }

  _store() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }

  showMenu() {
    this.mode = 'menu';
    this.sound.quiet();
    this._build(this.level);
    this._menuCard();
  }

  _menuCard() {
    const pick = (patch) => { Object.assign(this.save, patch); this._store(); this.showMenu(); };
    this._screen(
      h('div', { class: 'mt-top' }, this._soundButton()),
      h('div', { class: 'mt-dim see' }, h('div', { class: 'mt-card' },
        h('div', { class: 'mt-title' }, t('title')),
        h('div', { class: 'mt-small' }, t('car')),
        h('div', { class: 'mt-cars' }, CARS.map((c, i) => h('button', { class: `mt-car${this.save.car === i ? ' on' : ''}`, onclick: () => pick({ car: i }) }, name(c)))),
        h('div', { class: 'mt-dots' }, PAINTS.map((c, i) => h('button', { class: `mt-dot${this.save.paint === i ? ' on' : ''}`, style: `background:${hex(c)}`, 'aria-label': `colour ${i + 1}`, onclick: () => pick({ paint: i }) }))),
        h('div', { class: 'mt-lvs' }, LEVELS.map((l, i) => {
          const locked = i >= this.save.unlocked;
          return h('button', { class: `mt-lv${locked ? ' lock' : ''}`, style: i === this.level ? 'outline:3px solid #ffd23a' : '', disabled: locked, onclick: () => { this.level = i; this.showMenu(); } },
            h('i', {}, locked ? '🔒' : num(i + 1)), name(l), h('small', { dir: 'ltr', style: 'display:block;font-size:94%;line-height:1.25;font-weight:900;letter-spacing:.01em;text-transform:none;font-style:normal;font-family:Tajawal,sans-serif' }, name(l) === l.en ? l.ar : l.en), h('span', {}, '★'.repeat(this.save.stars[l.id]) || '·'));
        })),
        h('button', { class: 'mt-btn', onclick: () => this.start(this.level) }, t('play')))),
    );
  }

  start(index) {
    this.sound.unlock();
    if (index !== this.level || !this.scene || this.state.z > 0) this._build(index);
    this.mode = 'play';
    const stars = h('span', {});
    const bar = h('div', { class: 'mt-bar' }, h('b', {}));
    const boost = h('button', { class: 'mt-boost' }, t('boost'));
    const hold = (v) => (e) => { e.preventDefault(); this.input.boost = v; };
    boost.addEventListener('pointerdown', hold(true));
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) boost.addEventListener(ev, hold(false));
    const hint = h('div', { class: 'mt-hint show' }, t('hint'));
    this.hud = { stars, bar: bar.firstChild, boost, hint, shown: -1 };
    this._hintTimer = setTimeout(() => hint.classList.remove('show'), 3500);
    this._screen(
      h('div', { class: 'mt-top' }, h('button', { class: 'mt-round', 'aria-label': 'pause', onclick: () => this.pause() }, '⏸'), bar, this._soundButton()),
      h('div', { class: 'mt-stats' }, h('div', { class: 'mt-pill' }, '★ ', stars)),
      hint, boost,
    );
  }

  pause() {
    this.sound.quiet();
    if (this.mode !== 'play') return;
    this.mode = 'paused';
    this.input.boost = false;
    const veil = h('div', { class: 'mt-dim' }, h('div', { class: 'mt-card' },
      h('div', { class: 'mt-title' }, t('paused')),
      h('button', { class: 'mt-btn', onclick: () => { veil.remove(); this.mode = 'play'; } }, t('resume')),
      h('button', { class: 'mt-btn dark', onclick: () => this.showMenu() }, t('menu'))));
    this.layer.append(veil);
  }

  _finish() {
    this.mode = 'done';
    this.sound.win();
    const n = grade(this.trail, this.state);
    const id = LEVELS[this.level].id;
    this.save.stars[id] = Math.max(this.save.stars[id], n);
    this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVELS.length, this.level + 2));
    this._store();
    setTimeout(() => {
      if (this.mode !== 'done') return;
      const more = this.level + 1 < LEVELS.length;
      this._screen(h('div', { class: 'mt-dim see' }, h('div', { class: 'mt-card' },
        h('div', { class: 'mt-title' }, t('done')),
        h('div', { class: 'mt-stars' }, [0, 1, 2].map((i) => h('span', { class: i < n ? '' : 'off' }, '⭐'))),
        h('div', { class: 'mt-small' }, `★ ${num(this.state.stars)} / ${num(this.trail.stars.length)}`),
        more ? h('button', { class: 'mt-btn', onclick: () => this.start(this.level + 1) }, t('next')) : null,
        h('button', { class: 'mt-btn alt', onclick: () => { this.state.z = 1; this.start(this.level); } }, t('again')),
        h('button', { class: 'mt-btn dark', onclick: () => this.showMenu() }, t('menu')))));
    }, 1400);
  }

  _place(dt, time, snap) {
    const { car, state: s, trail } = this;
    const level = trail.level;
    const x = centre(level, s.z) + s.off, y = height(level, s.z);
    const ahead = Math.atan2(centre(level, s.z + 3) - centre(level, s.z), 3);
    const yaw = ahead * 0.8 + s.slide * 0.035;
    const hop = s.air > 0 ? Math.sin(Math.PI * (1 - s.air / AIR)) * 2.6 : 0;
    car.root.position.set(x, y + hop, s.z);
    car.root.rotation.set(-Math.atan2(height(level, s.z + 2) - height(level, s.z - 2), 4) - (s.air > 0 ? Math.cos(Math.PI * (1 - s.air / AIR)) * 0.22 : 0), yaw, 0);
    const shaking = this.mode === 'play' && !this.calm ? Math.min(1, s.v / 18) : 0.15;
    this.lean += (s.slide * 0.016 - this.lean) * Math.min(1, dt * 6);
    car.body.rotation.z = this.lean + Math.sin(time * 13) * 0.012 * shaking;
    car.body.rotation.x = Math.sin(time * 9.3) * 0.008 * shaking;
    car.body.position.y = Math.abs(Math.sin(time * 11)) * 0.035 * shaking;
    const fp = this.flag.geometry.attributes.position;
    for (let i = 0; i < fp.count; i++) fp.setZ(i, Math.sin(time * 12 + fp.getX(i) * 7) * 0.12 * -fp.getX(i));
    fp.needsUpdate = true;
    for (const w of car.wheels) w.rotation.x += (s.v * dt) / car.radius;
    for (const hub of car.steer) hub.rotation.y = clamp(this.input.steer, -1, 1) * 0.32;

    const portrait = this.camera.aspect < 1;
    let cam, look;
    if (this.mode === 'menu') { // a slow walk around the car
      const a = Math.PI * 0.82 + Math.sin(time * 0.35) * 0.45;
      cam = new THREE.Vector3(x + Math.sin(a) * 9, y + 3.6, s.z + Math.cos(a) * 9);
      look = new THREE.Vector3(x, y + (portrait ? -0.6 : 0.6), s.z);
    } else {
      const back = portrait ? 8.6 : 8, up = portrait ? 4.6 : 3.8;
      const cx = centre(level, s.z - back) + s.off * 0.8;
      cam = new THREE.Vector3(cx, Math.max(y, height(level, s.z - back)) + up + hop * 0.55, s.z - back);
      look = new THREE.Vector3(x * 0.6 + (centre(level, s.z + 12) + s.off) * 0.4, y + 1.4 + hop * 0.6, s.z + 9);
    }
    if (snap) this.camera.position.copy(cam); else this.camera.position.lerp(cam, Math.min(1, dt * 8));
    this.camera.lookAt(look);
  }

  _frame(now) {
    this._raf = requestAnimationFrame((n) => this._frame(n));
    const dt = Math.min(0.05, (now - this._last) / 1000);
    this._last = now;
    if (!this.scene || this.mode === 'paused' || document.hidden) return;
    const time = now / 1000;
    const s = this.state;
    if (this.mode === 'play' || this.mode === 'done') {
      let steer = 0;
      if (this.keys.ArrowLeft) steer += 1; // +x is to the left as the camera sees it
      if (this.keys.ArrowRight) steer -= 1;
      if (this.dragTo != null) steer = clamp((this.dragTo - s.off) * 0.8, -1, 1);
      this.input.steer = steer;
      const events = step(this.trail, s, { steer, boost: this.input.boost || this.keys[' '] || this.keys.ArrowUp }, dt);
      for (const e of events) {
        if (e === 'finish') this._finish();
        else this.sound[{ jump: 'boost', land: 'bump', gate: 'win' }[e] || e]?.();
        if (e === 'jump') this._say(t('jump'));
        if (e === 'gate') this._say(`${t('gate')} ${num(s.gate)} 🏁`);
        if (e === 'land') { this._burst(70, 4); this.shake = 0.25; }
        if (e === 'splash') this._burst(60, 5);
        if (e === 'bump') { this._burst(30, 4); this.shake = 0.5; }
      }
      this.sound.engine(this.mode === 'play' ? s.v : -1, s.boost > 0);
      if (this.mode === 'play') {
        if (this.hud.shown !== s.stars) { this.hud.shown = s.stars; this.hud.stars.textContent = num(s.stars); }
        this.hud.bar.style.width = `${clamp((s.z / this.trail.length) * 100, 0, 100)}%`;
        this.hud.boost.style.setProperty('--f', s.fuel.toFixed(2));
      }
    }
    this._place(dt, time);
    const c = this.car.root.position;
    if (s.v > 2 && s.air <= 0) for (const side of [-1, 1]) { // thrown back from the rear wheels
      const k = Math.min(1, s.v / 16);
      for (let i = 0; i < 2; i++) this.spray.emit(c.x + side * (this.car.width / 2) + (Math.random() - 0.5) * 0.3, c.y + 0.2, c.z + this.car.rear - 0.4, side * Math.random() * 1.6, (1.2 + Math.random() * 2.6) * k, -Math.random() * 3 * k, 0.45);
    }
    this.spray.update(dt);
    this.world.update(this.camera, c, time);
    if (this.shake > 0 && !this.calm) { this.shake -= dt; this.camera.position.y += Math.sin(time * 24) * this.shake * 0.25; }
    this.cine.render(this.scene, this.camera, { sunDir: this.world.sky.material.uniforms.sunDir.value, blur: this.mode === 'play' && !this.calm ? (s.boost > 0 ? 0.9 : Math.max(0, s.v - 12) * 0.05) : 0, time });
  }

  _say(text) {
    const { hint } = this.hud;
    clearTimeout(this._hintTimer);
    hint.textContent = text; hint.classList.add('show');
    this._hintTimer = setTimeout(() => hint.classList.remove('show'), 1600);
  }

  _burst(n, up) {
    const c = this.car.root.position;
    for (let i = 0; i < n; i++) this.spray.emit(c.x + (Math.random() - 0.5) * 2.4, c.y + 0.2, c.z + (Math.random() - 0.3) * 2, (Math.random() - 0.5) * 7, Math.random() * up, (Math.random() - 0.5) * 5, 0.7);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this.sound.dispose();
    this.ro?.disconnect();
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
    document.removeEventListener('visibilitychange', this._onVis);
    this._clear();
    this.renderer.dispose();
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
window.MudTrail = api;
export default api;
