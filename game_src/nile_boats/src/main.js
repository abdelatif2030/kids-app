// «سباق مراكب النيل»: choose a boat and a river, steer with a finger, pass the three rivals and reach the line.
// Entry: window.NileBoats.start(container, config, post).
import { disposeScene } from '../../cozy_kit/dispose.js';
import * as THREE from 'three';
import { h, makeI18n, css, clamp } from '../../cozy_kit/ui.js';
import { calmMotion } from '../../cozy_kit/motion.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { iosKeepAlive } from '../../cozy_kit/ios_audio.js';
import { LEVELS, makeRiver, startState, step, grade, normalizeSave, centre } from './sim.js';
import { buildWorld, LOOKS } from './world.js';
import { makeBoat, BOATS, PAINTS } from './boats.js';
import { makeWake } from './water.js';
import { Sound } from './audio.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

// recorded Arabic cheer lines; other languages stay silent
const CLIPS = { nb_go: 1, nb_bravo: 1, nb_pass: 1, nb_rock: 1, nb_bump: 1, nb_boost: 1, nb_star: 1, nb_win: 1, nb_lose: 1 };

const S = {
  title: ['سباق مراكب النيل', 'Nile Boat Race'],
  play: ['▶ يلا سباق', '▶ Race'],
  car: ['اختار مركبك', 'Choose your boat'],
  place: ['المركز', 'Place'],
  hint: ['اسحب صباعك يمين وشمال', 'Drag left and right'],
  boost: ['دفعة', 'Boost'],
  done: ['وصلت خط النهاية!', 'You crossed the line!'],
  won: ['كسبت السباق! 🏆', 'You won the race! 🏆'],
  next: ['النهر الجاي', 'Next river'],
  again: ['العب تاني', 'Again'],
  menu: ['القائمة', 'Menu'],
  resume: ['كمّل', 'Resume'],
  paused: ['استراحة', 'Paused'],
};
const { t, num, setLang, setGirl, getLang } = makeI18n(S);
const name = (o) => (getLang() === 'en' ? o.en : o.ar);
/** A level's card wears its own sky and water, so the list already looks like the rivers. */
const card = (k, chosen) => `background:linear-gradient(180deg,${hex(k.top)},${hex(k.horizon)} 46%,${hex(k.water)} 72%);color:#fff;text-shadow:0 1px 3px #000,0 0 2px #000;border:2px solid ${hex(k.sun)}${chosen ? ';outline:3px solid #ffd23a' : ''}`;
const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;

/** Water thrown up by the motors. */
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
    this.voice = new VoiceCoach({ base: config.base || './', lang: 'ar', clips: config.lang === 'en' ? {} : CLIPS, cooldown: 7, gap: 1.6 });
    this.voice.setMuted(this.save.muted);
    this.calm = calmMotion();
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.root = h('div', { class: 'nb-root', dir: getLang() === 'ar' ? 'rtl' : 'ltr' });
    this.canvas = h('canvas');
    this.layer = h('div', { class: 'nb-layer' });
    this.root.append(h('style', {}, css('nb', '#1f7a9a', '#0e3448') + `
.nb-root{--u:min(1vmin,6px)}
.nb-stats{position:absolute;top:max(calc(var(--u)*25),env(safe-area-inset-top));left:0;right:0;display:flex;justify-content:center;gap:calc(var(--u)*2)}
.nb-film{position:absolute;top:max(calc(var(--u)*15.5),env(safe-area-inset-top));left:calc(var(--u)*4);right:calc(var(--u)*4);display:flex;align-items:center;gap:calc(var(--u)*3);direction:ltr;color:#fff;font:900 calc(var(--u)*5.6) Tajawal,sans-serif;text-shadow:0 2px 5px #000a;pointer-events:none}
.nb-segs{flex:1;display:flex;gap:calc(var(--u)*.9)}
.nb-segs i{flex:1;height:calc(var(--u)*1.7);border-radius:9px;background:#ffffff45;box-shadow:0 1px 3px #0006}
.nb-segs i.on{background:#fff}.nb-segs i.y.on{background:#ffc830}.nb-segs i.r.on{background:#ff5a30}
.nb-kmh small{font-size:60%;margin-left:.25em;opacity:.85}
.nb-boost{position:absolute;bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));right:calc(var(--u)*4);width:calc(var(--u)*24);height:calc(var(--u)*24);border-radius:50%;border:calc(var(--u)*.7) solid #fff;color:#fff;font:900 calc(var(--u)*6) Tajawal,sans-serif;background:conic-gradient(#ffb020 calc(var(--f,1)*360deg),#5a4a3a 0);touch-action:none}
.nb-cars{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);width:100%}
.nb-car{font:900 calc(var(--u)*3.3) Tajawal,sans-serif;color:#fff;border:calc(var(--u)*.45) solid transparent;border-radius:calc(var(--u)*3);background:rgba(0,0,0,.3);padding:calc(var(--u)*1.6) 0;min-height:44px;cursor:pointer}
.nb-car.on{border-color:#ffd23a;background:rgba(255,210,58,.25)}
.nb-dots{display:flex;gap:calc(var(--u)*1.6)}
.nb-dot{width:calc(var(--u)*8);height:calc(var(--u)*8);min-width:34px;min-height:34px;border-radius:50%;border:calc(var(--u)*.5) solid rgba(255,255,255,.4);padding:0;cursor:pointer}
.nb-dot.on{border-color:#fff;transform:scale(1.18)}
.nb-root .nb-dim.see{background:linear-gradient(180deg,rgba(5,20,15,0) 30%,rgba(5,20,15,.55));align-items:flex-end}
/* a phone held sideways: the whole menu, start button included, fits without scrolling */
@media (orientation:landscape) and (max-height:520px){.nb-root{--u:min(.82vmin,6px)}.nb-root .nb-card{width:min(94%,780px);max-width:94%;gap:4px;padding-block:8px}.nb-root .nb-lvs{grid-template-columns:repeat(auto-fit,minmax(56px,1fr));width:100%}.nb-root .nb-car{min-height:28px;padding:0}.nb-root .nb-cars{gap:3px}.nb-root .nb-dot{width:28px;height:28px;min-width:28px;min-height:28px}.nb-root .nb-lv{min-height:0;height:64px}.nb-root .nb-btn{min-height:40px;padding-block:4px}}

.nb-next{display:flex;flex-direction:column;align-items:center;line-height:1.25;color:#fff;font:900 calc(var(--u)*5) Tajawal,sans-serif}
.nb-next small{font:900 .94em Tajawal,sans-serif}
@media (orientation:landscape) and (max-height:520px){.nb-root .nb-next{flex-direction:row;gap:10px;align-items:baseline}}
/* the start button never hides below the fold */
.nb-root .nb-card>.nb-btn{position:sticky;bottom:0;flex:none;z-index:2}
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
    this.trail = makeRiver(index);
    this.state = startState(this.trail);
    this.scene = new THREE.Scene();
    this.world = buildWorld(this.renderer, this.scene, this.trail, { lite: this.lite });
    this.cine = makeCine(this.renderer, { lite: this.lite, ...this.world.look.grade });
    const lantern = !!this.world.look.lanterns;
    this.car = makeBoat({ kind: this.save.car, paint: this.save.paint, number: 142, lantern });
    this.scene.add(this.car.root);
    this.rivals = this.state.rivals.map((q, i) => { const b = makeBoat({ kind: this.save.car - (this.save.car % 4) + ((this.save.car + i + 1) % 4), paint: (this.save.paint + i + 1) % 6, number: [27, 58, 93][i], lantern }); this.scene.add(b.root); return b; });
    this.wakes = [this.car, ...this.rivals].map(() => makeWake(this.scene, this.world.look.stars === 1 ? 0x9ab4e8 : 0xffffff));
    this.spray = new Spray(this.scene, this.lite ? 220 : 420);
    this.spray.mat.color.set(this.world.look.stars === 1 ? 0xa8c0f0 : 0xf4faff);
    this.sound.setBed('waves');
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
    const b = h('button', { class: 'nb-round', 'aria-label': 'sound', onclick: () => { this.sound.unlock(); this.save.muted = !this.save.muted; this.sound.setMuted(this.save.muted); this.voice.setMuted(this.save.muted); b.textContent = this.save.muted ? '🔇' : '🔊'; this._store(); } }, this.save.muted ? '🔇' : '🔊');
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
      h('div', { class: 'nb-top' }, this._soundButton()),
      h('div', { class: 'nb-dim see' }, h('div', { class: 'nb-card' },
        h('div', { class: 'nb-title' }, t('title')),
        h('div', { class: 'nb-small' }, t('car')),
        h('div', { class: 'nb-cars' }, BOATS.map((c, i) => h('button', { class: `nb-car${this.save.car === i ? ' on' : ''}`, onclick: () => pick({ car: i }) }, name(c)))),
        h('div', { class: 'nb-dots' }, PAINTS.map((c, i) => h('button', { class: `nb-dot${this.save.paint === i ? ' on' : ''}`, style: `background:${hex(c)}`, 'aria-label': `colour ${i + 1}`, onclick: () => pick({ paint: i }) }))),
        h('div', { class: 'nb-next' }, h('b', {}, name(LEVELS[this.level])), h('small', { dir: 'ltr' }, getLang() === 'en' ? LEVELS[this.level].ar : LEVELS[this.level].en)),
        h('div', { class: 'nb-lvs' }, LEVELS.map((l, i) => {
          const locked = i >= this.save.unlocked;
          return h('button', { class: `nb-lv${locked ? ' lock' : ''}`, style: card(LOOKS[i], i === this.level), disabled: locked, onclick: () => { this.level = i; this.showMenu(); } },
            h('i', {}, locked ? '🔒' : num(i + 1)), name(l), h('span', {}, '★'.repeat(this.save.stars[l.id]) || '·'));
        })),
        h('button', { class: 'nb-btn', onclick: () => this.start(this.level) }, t('play')))),
    );
  }

  start(index) {
    this.sound.unlock();
    this.voice.unlock();
    this.voice.say('nb_go');
    this._prevRank = 0;
    this._starCount = 0;
    if (index !== this.level || !this.scene || this.state.z > 0) this._build(index);
    this.mode = 'play';
    const stars = h('span', {}), place = h('span', {}), speed = h('b', {}, '٠');
    const segs = Array.from({ length: 13 }, (_, i) => h('i', { class: i >= 11 ? 'r' : i >= 8 ? 'y' : '' }));
    const bar = h('div', { class: 'nb-bar' }, h('b', {}));
    const boost = h('button', { class: 'nb-boost' }, t('boost'));
    const hold = (v) => (e) => { e.preventDefault(); this.input.boost = v; };
    boost.addEventListener('pointerdown', hold(true));
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) boost.addEventListener(ev, hold(false));
    this.hud = { stars, place, speed, segs, bar: bar.firstChild, boost, shown: -1, at: 0 };
    const hint = h('div', { class: 'nb-hint show' }, t('hint'));
    setTimeout(() => hint.classList.remove('show'), 3500);
    this._screen(
      h('div', { class: 'nb-top' }, h('button', { class: 'nb-round', 'aria-label': 'pause', onclick: () => this.pause() }, '⏸'), bar, this._soundButton()),
      h('div', { class: 'nb-film' }, h('div', { class: 'nb-p' }, 'P', place), h('div', { class: 'nb-segs' }, segs), h('div', { class: 'nb-kmh' }, speed, h('small', {}, getLang() === 'en' ? 'km/h' : 'كم/س'))),
      h('div', { class: 'nb-stats' }, h('div', { class: 'nb-pill' }, '★ ', stars)),
      hint, boost,
    );
  }

  pause() {
    this.sound.quiet();
    if (this.mode !== 'play') return;
    this.mode = 'paused';
    this.input.boost = false;
    const veil = h('div', { class: 'nb-dim' }, h('div', { class: 'nb-card' },
      h('div', { class: 'nb-title' }, t('paused')),
      h('button', { class: 'nb-btn', onclick: () => { veil.remove(); this.mode = 'play'; } }, t('resume')),
      h('button', { class: 'nb-btn dark', onclick: () => this.showMenu() }, t('menu'))));
    this.layer.append(veil);
  }

  _finish() {
    this.mode = 'done';
    this.sound.win();
    const n = grade(this.state), place = this.state.place;
    this.voice.lastSay = -Infinity;
    this.voice.say(place === 1 ? 'nb_win' : 'nb_lose');
    const id = LEVELS[this.level].id;
    this.save.stars[id] = Math.max(this.save.stars[id], n);
    this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVELS.length, this.level + 2));
    this._store();
    setTimeout(() => {
      if (this.mode !== 'done') return;
      const more = this.level + 1 < LEVELS.length;
      this._screen(h('div', { class: 'nb-dim see' }, h('div', { class: 'nb-card' },
        h('div', { class: 'nb-title' }, t(place === 1 ? 'won' : 'done')),
        h('div', { class: 'nb-small' }, `${t('place')} ${num(place)}`),
        h('div', { class: 'nb-stars' }, [0, 1, 2].map((i) => h('span', { class: i < n ? '' : 'off' }, '⭐'))),
        h('div', { class: 'nb-small' }, `★ ${num(this.state.stars)} / ${num(this.trail.stars.length)}`),
        more ? h('button', { class: 'nb-btn', onclick: () => this.start(this.level + 1) }, t('next')) : null,
        h('button', { class: 'nb-btn alt', onclick: () => { this.state.z = 1; this.start(this.level); } }, t('again')),
        h('button', { class: 'nb-btn dark', onclick: () => this.showMenu() }, t('menu')))));
    }, 1400);
  }

  _ride(boat, q, time, dt, phase) {
    const level = this.trail.level;
    const ahead = Math.atan2(centre(level, q.z + 3) - centre(level, q.z), 3);
    const x = centre(level, q.z) + q.off;
    const lift = this.calm ? 0.3 : 1;
    boat.root.position.set(x, Math.sin(time * 3 + phase) * 0.06 * lift, q.z);
    boat.lean = (boat.lean || 0) + (((q.slide ?? (x - (boat.lastX ?? x)) / Math.max(dt, 0.001)) * -0.02) - (boat.lean || 0)) * Math.min(1, dt * 5);
    boat.lastX = x;
    boat.root.rotation.set(0, ahead * 0.8 + (q.slide ?? 0) * 0.035, 0);
    boat.body.rotation.z = boat.lean + Math.sin(time * 4.3 + phase) * 0.025 * lift;
    boat.body.rotation.x = -Math.min(0.09, q.v * 0.004) + Math.sin(time * 6.1 + phase) * 0.012 * lift; // the bow lifts with speed
  }

  _place(dt, time, snap) {
    const { car, state: s, trail } = this;
    const level = trail.level;
    this._ride(car, s, time, dt, 0);
    this.rivals.forEach((b, i) => this._ride(b, s.rivals[i], time, dt, (i + 1) * 2.1));
    car.motor.rotation.y = -clamp(this.input.steer, -1, 1) * 0.4;
    const x = centre(level, s.z) + s.off, y = 0;

    const portrait = this.camera.aspect < 1;
    let cam, look;
    if (this.mode === 'menu') { // a slow walk around the car
      const a = Math.PI * 0.82 + Math.sin(time * 0.35) * 0.45;
      cam = new THREE.Vector3(x + Math.sin(a) * 9, y + 3.6, s.z + Math.cos(a) * 9);
      look = new THREE.Vector3(x, y + (portrait ? -0.4 : 0.6), s.z);
    } else {
      const back = portrait ? 9.4 : 8.6, up = portrait ? 4.6 : 3.8;
      const cx = centre(level, s.z - back) + s.off * 0.8;
      cam = new THREE.Vector3(cx, up, s.z - back);
      look = new THREE.Vector3(x * 0.6 + (centre(level, s.z + 12) + s.off) * 0.4, y + 1.4, s.z + 9);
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
        else this.sound[e]?.();
        if (e === 'bump') { this._burst(60, 5); this.shake = 0.5; this.voice.say('nb_bump'); }
        else if (e === 'boost') this.voice.say('nb_boost');
        else if (e === 'star') this.voice.say(++this._starCount % 6 === 3 ? 'nb_bravo' : 'nb_star');
      }
      if (this.mode === 'play') {
        if (this._prevRank && s.place < this._prevRank) this.voice.say('nb_pass');
        this._prevRank = s.place;
        if (this.trail.rocks.some((k) => !k.hit && k.z - s.z > 6 && k.z - s.z < 22 && Math.abs(k.off - s.off) < k.r + 1)) this.voice.say('nb_rock');
      }
      this.sound.engine(this.mode === 'play' ? s.v : -1, s.boost > 0);
      if (this.mode === 'play') {
        if (this.hud.shown !== s.stars) { this.hud.shown = s.stars; this.hud.stars.textContent = num(s.stars); }
        if (this.hud.at !== s.place) { this.hud.at = s.place; this.hud.place.textContent = num(s.place); }
        this.hud.speed.textContent = num(Math.round(s.v * 5.3));
        const lit = Math.round(s.fuel * 13); this.hud.segs.forEach((e, i) => e.classList.toggle('on', i < lit));
        this.hud.bar.style.width = `${clamp((s.z / this.trail.length) * 100, 0, 100)}%`;
        this.hud.boost.style.setProperty('--f', s.fuel.toFixed(2));
      }
    }
    this._place(dt, time);
    const c = this.car.root.position;
    const boats = [this.car, ...this.rivals], riders = [s, ...s.rivals];
    boats.forEach((b, i) => {
      const p = b.root.position, v = riders[i].v;
      this.wakes[i].update(p.x, p.z - b.len / 2, v, time);
      if (v < 3 || Math.abs(p.z - this.car.root.position.z) > 40) return;
      const k = Math.min(1, v / 16);
      for (const side of [-1, 1]) for (let n = 0; n < (i ? 2 : 6); n++) this.spray.emit(p.x + side * b.width * 0.36 + (Math.random() - 0.5) * 0.3, 0.15, p.z - b.len / 2 - Math.random() * 0.8, side * (0.5 + Math.random() * 2), (1.4 + Math.random() * 3.4) * k, -Math.random() * 3 * k, 0.45);
    });
    this.spray.update(dt);
    this.world.update(this.camera, c, time);
    if (this.shake > 0 && !this.calm) { this.shake -= dt; this.camera.position.y += Math.sin(time * 24) * this.shake * 0.25; }
    this.cine.render(this.scene, this.camera, { sunDir: this.world.sky.material.uniforms.sunDir.value, blur: this.mode === 'play' && !this.calm ? (s.boost > 0 ? 0.9 : Math.max(0, s.v - 12) * 0.05) : 0, time });
  }

  _burst(n, up) {
    const c = this.car.root.position;
    for (let i = 0; i < n; i++) this.spray.emit(c.x + (Math.random() - 0.5) * 2.4, c.y + 0.2, c.z + (Math.random() - 0.3) * 2, (Math.random() - 0.5) * 7, Math.random() * up, (Math.random() - 0.5) * 5, 0.7);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this.sound.dispose(); this.voice.dispose();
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
window.NileBoats = api;
export default api;
