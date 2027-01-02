// «قطار التلج»: drive a steam train over high timber bridges: hold to go, brake at the stations, whistle the goats off.
// Entry: window.SnowTrain.start(container, config, post).
import * as THREE from 'three';
import { h, makeI18n, css, clamp } from '../../cozy_kit/ui.js';
import { calmMotion } from '../../cozy_kit/motion.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { iosKeepAlive } from '../../cozy_kit/ios_audio.js';
import { LEVELS, makeJourney, startState, step, grade, normalizeSave, nextStation, ZONE } from './sim.js';
import { buildWorld, makePuffs, softTexture, LOOKS } from './world.js';
import { makeTrain } from './train.js';
import { Sound } from './audio.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

// recorded Arabic cheer lines; other languages stay silent
const CLIPS = { st_go: 1, st_hint: 1, st_slow: 1, st_stopped: 1, st_riders: 1, st_goat: 1, st_drift: 1, st_done: 1, st_again: 1 };

const S = {
  title: ['قطار التلج', 'Snow Train'],
  play: ['▶ يلا سوق القطر', '▶ Drive the train'],
  go: ['امشي', 'GO'],
  stop: ['فرامل', 'BRAKE'],
  whistle: ['صفّارة', 'Whistle'],
  hint: ['دوس «امشي» وهدّي عند المحطة', 'Hold GO, then brake at the station'],
  station: ['المحطة بعد', 'Station in'],
  here: ['اقف هنا! 🚏', 'Stop here! 🚏'],
  goat: ['معزة على القضبان! صفّر 📣', 'A goat! Whistle 📣'],
  sheep: ['خروف بيعدي! صفّر 📣', 'A sheep is crossing! Whistle 📣'],
  boarding: ['الركاب بيركبوا…', 'Passengers boarding…'],
  missed: ['فاتتنا المحطة، مش مشكلة', 'Missed it, never mind'],
  riders: ['محطات', 'Stations'],
  m: ['م', 'm'],
  done: ['وصلت بالسلامة!', 'You arrived safely!'],
  next: ['الخط الجاي', 'Next line'],
  again: ['العب تاني', 'Again'],
  menu: ['القائمة', 'Menu'],
  resume: ['كمّل', 'Resume'],
  paused: ['استراحة', 'Paused'],
};
const { t, num, setLang, setGirl, getLang } = makeI18n(S);
const name = (o) => (getLang() === 'en' ? o.en : o.ar);
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
/** A level's card wears its own sky and ground, so the list already looks like the rides. */
const card = (k, chosen) => `background:linear-gradient(180deg,${hex(k.top)},${hex(k.mid)} 48%,${hex(k.pine)});color:#fff;text-shadow:0 1px 3px #000,0 0 2px #000;border:2px solid ${hex(k.sun)}${chosen ? ';outline:3px solid #ffd23a' : ''}`;

class Game {
  constructor(el, config, post) {
    this.post = post || (() => {});
    setLang(config.lang);
    this.lang = config.lang;
    setGirl(config.gender === 'girl');
    this.easy = Number(config.age || 5) <= 4;
    this.save = normalizeSave(config.save);
    this.sound = new Sound();
    this.sound.muted = this.save.muted;
    this.voice = new VoiceCoach({ base: config.base || './', lang: 'ar', clips: config.lang === 'en' ? {} : CLIPS, cooldown: 7, gap: 1.6 });
    this.voice.setMuted(this.save.muted);
    this.calm = calmMotion();
    this.lite = !!globalThis.matchMedia?.('(pointer: coarse)').matches;
    this.root = h('div', { class: 'st-root', dir: getLang() === 'ar' ? 'rtl' : 'ltr' });
    this.canvas = h('canvas');
    this.layer = h('div', { class: 'st-layer' });
    this.root.append(h('style', {}, css('st', '#8a2a3a', '#2a1a3a') + `
.st-root{--u:min(1vmin,6px)}
.st-stats{position:absolute;top:max(calc(var(--u)*15),env(safe-area-inset-top));left:0;right:0;display:flex;justify-content:center;gap:calc(var(--u)*2)}
.st-say{position:absolute;top:calc(var(--u)*27);left:50%;transform:translateX(-50%);white-space:nowrap;font:900 calc(var(--u)*5) Tajawal,sans-serif;color:#fff;text-shadow:0 2px 6px #000,0 0 3px #000;pointer-events:none}
.st-ctl{position:absolute;bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;justify-content:space-between;align-items:flex-end;direction:ltr}
.st-ctl button{border-radius:50%;border:calc(var(--u)*.7) solid #fff;color:#fff;font:900 calc(var(--u)*4.8) Tajawal,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}
.st-go{width:calc(var(--u)*26);height:calc(var(--u)*26);background:#2a9a4a}
.st-brake{width:calc(var(--u)*22);height:calc(var(--u)*22);background:#c8342a}
.st-horn{width:calc(var(--u)*18);height:calc(var(--u)*18);background:#d89020}
.st-ctl button.on{filter:brightness(1.3);transform:scale(.94)}
.st-root .st-dim.see{background:linear-gradient(180deg,rgba(10,5,20,0) 30%,rgba(10,5,20,.55));align-items:flex-end}
/* a phone held sideways: the whole menu, start button included, fits without scrolling */
@media (orientation:landscape) and (max-height:520px){.st-root{--u:min(.82vmin,6px)}.st-root .st-card{width:min(94%,780px);max-width:94%;gap:4px;padding-block:8px}.st-root .st-lvs{grid-template-columns:repeat(auto-fit,minmax(56px,1fr));width:100%}.st-root .st-car{min-height:34px;padding:2px 0}.st-root .st-dot{width:28px;height:28px;min-width:28px;min-height:28px}.st-root .st-lv{min-height:0;height:64px}.st-root .st-btn{min-height:40px;padding-block:4px}}
/* the start button never hides below the fold */
.st-root .st-card>.st-btn{position:sticky;bottom:0;flex:none;z-index:2}
`), this.canvas, this.layer);
    el.append(this.root);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: !this.lite, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.3, 2000);
    this.view = 0;
    this.input = { gas: false, brake: false, whistle: false };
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
    this.root.addEventListener('pointerdown', () => { this.sound.unlock(); iosKeepAlive(); });
    this._onKey = (e) => { const down = e.type === 'keydown'; this.keys[e.key] = down; if (down && e.key === 'h') this.input.whistle = true; };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    // a finger or key that is let go while the screen is elsewhere must not keep the train going
    this._onBlur = () => { this.keys = {}; this.input.gas = false; this.input.brake = false; };
    window.addEventListener('blur', this._onBlur);
    this._onVis = () => { if (document.hidden) this.pause(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _resize() {
    const w = this.root.clientWidth || window.innerWidth, hh = this.root.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.lite ? 1.4 : 1.75));
    this.renderer.setSize(w, hh, false);
    this.camera.aspect = w / hh;
    this.camera.fov = w < hh ? 64 : 48;
    this.camera.updateProjectionMatrix();
  }

  _build(index) {
    this._clear();
    this.level = index;
    this.journey = makeJourney(index);
    this.state = startState();
    this.scene = new THREE.Scene();
    this.world = buildWorld(this.renderer, this.scene, this.journey, { lite: this.lite, en: this.lang === 'en' });
    this.cine = makeCine(this.renderer, { lite: this.lite, ...this.world.look.grade });
    this.train = makeTrain({ cars: 4 });
    for (const c of this.train.cars) this.scene.add(c);
    const soft = softTexture(true);
    this.smoke = makePuffs(this.scene, this.lite ? 140 : 280, soft);
    this.burst = makePuffs(this.scene, this.lite ? 60 : 120, soft);
    this.lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTexture(false), color: 0xffd080, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.75 }));
    this.lampGlow.scale.setScalar(1.3); this.lampGlow.position.set(0, 2.42, 2.8); this.train.cars[0].add(this.lampGlow);
    this._resize();
    this._place(0.016, 0, true);
  }

  _clear() {
    if (!this.scene) return;
    this.world.dispose();
    this.cine.dispose();
    this.scene.traverse((o) => { if (o.geometry && !o.isSprite) o.geometry.dispose(); });
    this.scene = null;
  }

  _soundButton() {
    const b = h('button', { class: 'st-round', 'aria-label': 'sound', onclick: () => { this.sound.unlock(); this.save.muted = !this.save.muted; this.sound.setMuted(this.save.muted); this.voice.setMuted(this.save.muted); b.textContent = this.save.muted ? '🔇' : '🔊'; this._store(); } }, this.save.muted ? '🔇' : '🔊');
    return b;
  }

  _store() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }

  showMenu() {
    this.mode = 'menu';
    this._build(this.level);
    this.layer.replaceChildren(
      h('div', { class: 'st-top' }, this._soundButton()),
      h('div', { class: 'st-dim see' }, h('div', { class: 'st-card' },
        h('div', { class: 'st-title' }, t('title')),
        h('div', { class: 'st-lvs' }, LEVELS.map((l, i) => {
          const locked = i >= this.save.unlocked;
          return h('button', { class: `st-lv${locked ? ' lock' : ''}`, style: card(LOOKS[i], i === this.level), disabled: locked, onclick: () => { this.level = i; this.showMenu(); } },
            h('i', {}, locked ? '🔒' : num(i + 1)), name(l), h('span', {}, '★'.repeat(this.save.stars[l.id]) || '·'));
        })),
        h('button', { class: 'st-btn', onclick: () => this.start(this.level) }, t('play')))),
    );
  }

  start(index) {
    this.voice.unlock();
    this.voice.say('st_go');
    this._hintAt = 3.5;
    this.sound.unlock();
    if (index !== this.level || !this.scene || this.state.s > 0) this._build(index);
    this.mode = 'play';
    this.input = { gas: false, brake: false, whistle: false };
    const got = h('span', {}), say = h('div', { class: 'st-say' });
    const bar = h('div', { class: 'st-bar' }, h('b', {}));
    const hold = (label, cls, key) => {
      const b = h('button', { class: cls }, label);
      const set = (v) => (e) => { e.preventDefault(); this.input[key] = v; b.classList.toggle('on', v); if (v && key === 'brake' && this.state.v > 3) this.sound.brake(); };
      b.addEventListener('pointerdown', set(true));
      for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, set(false));
      return b;
    };
    const horn = h('button', { class: 'st-horn', 'aria-label': t('whistle'), onclick: () => { this.input.whistle = true; } }, '📣');
    this.hud = { got, say, bar: bar.firstChild, text: '', flash: 0 };
    this.layer.replaceChildren(
      h('div', { class: 'st-top' }, h('button', { class: 'st-round', 'aria-label': 'pause', onclick: () => this.pause() }, '⏸'), bar, this._soundButton()),
      h('div', { class: 'st-stats' }, h('div', { class: 'st-pill' }, t('riders'), ' ', got), h('button', { class: 'st-round', 'aria-label': 'camera', onclick: () => { this.view = 1 - this.view; } }, '🎥')),
      say,
      h('div', { class: 'st-ctl' }, hold(t('stop'), 'st-brake', 'brake'), horn, hold(t('go'), 'st-go', 'gas')),
    );
    this._flash(t('hint'), 4);
  }

  _flash(text, seconds) { this.hud.note = text; this.hud.flash = seconds; }

  pause() {
    this.sound.suspend?.();
    if (this.mode !== 'play') return;
    this.mode = 'paused';
    this.input = { gas: false, brake: false, whistle: false };
    const veil = h('div', { class: 'st-dim' }, h('div', { class: 'st-card' },
      h('div', { class: 'st-title' }, t('paused')),
      h('button', { class: 'st-btn', onclick: () => { veil.remove(); this.mode = 'play'; this.sound.resume(); } }, t('resume')),
      h('button', { class: 'st-btn dark', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(veil);
  }

  _finish() {
    this.mode = 'done';
    this.sound.win(); this.sound.whistle();
    this.voice.lastSay = -Infinity;
    this.voice.say(this.level + 1 >= LEVELS.length ? 'st_done' : 'st_again');
    this._smash(); this._planks(this.train.cars[0].localToWorld(new THREE.Vector3(0, 1.2, 4)), 24); // the closing burst
    const n = grade(this.journey, this.state), id = LEVELS[this.level].id;
    this.save.stars[id] = Math.max(this.save.stars[id], n);
    this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVELS.length, this.level + 2));
    this._store();
    setTimeout(() => {
      if (this.mode !== 'done') return;
      const more = this.level + 1 < LEVELS.length;
      this.layer.replaceChildren(h('div', { class: 'st-dim see' }, h('div', { class: 'st-card' },
        h('div', { class: 'st-title' }, t('done')),
        h('div', { class: 'st-stars' }, [0, 1, 2].map((i) => h('span', { class: i < n ? '' : 'off' }, '⭐'))),
        h('div', { class: 'st-small' }, `${t('riders')} ${num(this.state.boarded)} / ${num(this.journey.stations.length)}`),
        more ? h('button', { class: 'st-btn', onclick: () => this.start(this.level + 1) }, t('next')) : null,
        h('button', { class: 'st-btn alt', onclick: () => { this.state.s = 1; this.start(this.level); } }, t('again')),
        h('button', { class: 'st-btn dark', onclick: () => this.showMenu() }, t('menu')))));
    }, 1600);
  }

  _place(dt, time, snap) {
    const { train, state: s, journey } = this;
    const line = journey.line;
    const head = this.mode === 'menu' ? 20 : s.s + 2;
    train.cars.forEach((car, i) => {
      const q = line.at(head - train.offsets[i]);
      car.position.set(q.x, 0.1 + (s.v > 0.5 && !this.calm ? Math.abs(Math.sin(time * 9 + i)) * 0.015 : 0), q.z);
      car.rotation.y = q.a;
    });
    const portrait = this.camera.aspect < 1;
    const p = line.at(head);
    const rel = (ahead, off, y) => { const q = line.at(head + ahead); return new THREE.Vector3(q.x + Math.cos(q.a) * off, y, q.z - Math.sin(q.a) * off); };
    let cam, look;
    // an animal crossing: the camera swings far out to the left so the engine, the animal and the whole crossing are seen
    const near = this.mode === 'play' ? journey.goats.find((g) => g.s - s.s > -3 && g.s - s.s < 40 && (!g.gone || g.t < 2.4)) : null;
    if (near) this.crossAt = near.s;
    this.cross = clamp((this.cross || 0) + (near ? dt * 0.9 : -dt * 0.7), 0, 1);
    if (this.mode === 'menu') { const a = Math.sin(time * 0.25) * 3; cam = rel(12 + a, 10, 6); look = rel(-5, 0, portrait ? -1 : 1.5); }
    else if (this.view === 0) { cam = rel(portrait ? 10.5 : 9, portrait ? 7.5 : 9, portrait ? 6.6 : 5.2); look = rel(-3, -0.3, 1.4); } // the film view: the engine coming towards us
    else { cam = rel(-13, 6.5, 8.5); look = rel(12, 0, 0.5); } // the driver's view: the line ahead
    if (snap) this.cross = 0;
    else if (this.cross > 0 && this.crossAt !== undefined && this.mode === 'play') {
      const k = this.cross * this.cross * (3 - 2 * this.cross);
      const mid = clamp((this.crossAt - head) / 2 - 2, -5, 16);
      cam.lerp(rel(mid + 3, portrait ? 23 : 16, portrait ? 13 : 8.5), k);
      look.lerp(rel(mid, 0, 0.6), k);
    }
    if (snap) this.camera.position.copy(cam); else this.camera.position.lerp(cam, Math.min(1, dt * (this.cross > 0 ? 3.5 : 6)));
    this.camera.lookAt(look);
    return p;
  }

  _frame(now) {
    this._raf = requestAnimationFrame((n) => this._frame(n));
    // the first frame's stamp can be a hair older than the start: never a negative step (it once sent the camera to nowhere)
    const dt = Math.max(0, Math.min(0.05, (now - this._last) / 1000));
    this._last = now;
    if (!this.scene || this.mode === 'paused' || document.hidden) return;
    const time = now / 1000, s = this.state, j = this.journey;
    const before = s.s;
    if (this.mode === 'play' || this.mode === 'done') {
      const input = { gas: this.input.gas || this.keys.ArrowUp, brake: this.input.brake || this.keys.ArrowDown, whistle: this.input.whistle, easy: this.easy };
      this.input.whistle = false;
      if (this._hintAt > 0 && (this._hintAt -= dt) <= 0 && s.v < 1) this.voice.say('st_hint');
      for (const e of step(j, s, input, dt)) {
        if (e === 'finish') this._finish();
        if (e === 'arrive') this.voice.say('st_stopped');
        else if (e === 'leave') this.voice.say('st_riders');
        else if (e === 'smash' || e === 'push') this.voice.say('st_drift');
        else if (e === 'whistle') { this.sound.whistle(); this._steam(14); }
        else if (e === 'shoo') this.sound.shoo();
        else if (e === 'arrive') this.sound.bell();
        else if (e === 'leave') { this.sound.star(); this.sound.whistle(); }
        else if (e === 'missed') this._flash(t('missed'), 2.5);
        else if (e === 'smash' || e === 'push') { this.sound.smash(); this._smash(); }
      }
    }
    this.train.roll(s.s - before);
    this._place(dt, time);
    const engine = this.train.cars[0];
    // smoke from the stack, steam by the wheels
    const puffing = this.sound.chuff(s.v, dt);
    this.puffT = (this.puffT || 0) - dt;
    if (puffing || this.puffT <= 0) {
      this.puffT = s.v > 0.5 ? 0.055 : 0.25;
      const top = engine.localToWorld(new THREE.Vector3(0, 3.55, 1.9));
      this.smoke.spawn(top.x, top.y, top.z, (Math.random() - 0.5) * 1.1 + (this.world.look.wind ? 4 : 0.4), 2.8 + Math.random() * 1.4, (Math.random() - 0.5) * 1.1, 3.4, puffing ? 1.3 : 0.7, puffing ? 6.2 : 3.2, this.world.look.stars ? 0x8a94b0 : 0xe8dcd8, 0.85);
    }
    if (s.v > 1 && Math.random() < 0.4) for (const side of [-1, 1]) { const w = engine.localToWorld(new THREE.Vector3(side * 1.1, 0.6, 1.7)); this.smoke.spawn(w.x, w.y, w.z, side * 1.4, 0.3, 0, 0.8, 0.3, 1.5, 0xffffff, 0.5); }
    this.smoke.update(dt); this.burst.update(dt); this._flyPlanks(dt);
    // goats hop away, drifts vanish, passengers walk to the coaches
    // goats and sheep walk in from one side, stand on the rails, and after the whistle trot across to the other side
    this.world.goats.forEach((m, i) => {
      const g = j.goats[i];
      const q = j.line.at(g.s);
      const come = clamp((48 - (g.s - s.s)) / 24, 0, 1); // 0 beside the line, 1 in the middle of it
      const off = g.gone ? (g.from ?? 0) + g.t * 2.6 : -4.2 * (1 - come);
      if (!g.gone) g.from = off;
      const walking = g.gone ? off < 4.2 : come > 0 && come < 1;
      m.position.set(q.x + Math.cos(q.a) * off, walking ? Math.abs(Math.sin(time * 9 + i)) * 0.14 : 0, q.z - Math.sin(q.a) * off);
      m.rotation.y = q.a + Math.PI / 2 + (walking ? Math.sin(time * 9 + i) * 0.06 : g.gone ? -0.5 : Math.sin(time * 1.4 + i) * 0.5);
      m.visible = g.s - s.s > -40;
      m.userData.legs.forEach((leg, k) => { leg.rotation.x = walking ? Math.sin(time * 11 + (k % 4 < 2 ? 0 : Math.PI) + (k % 2) * Math.PI) * 0.55 : 0; });
    });
    this.world.drifts.forEach((g, i) => { g.visible = !j.drifts[i].broken; });
    this.world.stations.forEach((v, i) => {
      const st = j.stations[i];
      v.people.forEach((p, k) => {
        if (st.state === 'served') { p.visible = false; return; }
        const u = s.at === st ? clamp((s.stop - k * 0.25) / 1.4, 0, 1) : 0;
        p.visible = u < 1; p.position.set(v.home[k].x - u * 1.6, v.home[k].y + Math.abs(Math.sin(u * 14)) * 0.12, v.home[k].z);
      });
    });
    if (this.mode === 'play') this._hud(dt);
    this.world.update(this.camera, engine.position, time);
    this.cine.render(this.scene, this.camera, { sunDir: this.world.sky.material.uniforms.sunDir.value, blur: !this.calm && this.mode === 'play' ? Math.max(0, s.v - 11) * 0.06 : 0, time });
  }

  _hud(dt) {
    const s = this.state, j = this.journey, hud = this.hud;
    hud.flash -= dt;
    const st = nextStation(j, s.s), gap = st ? st.s - s.s : null;
    let text = '';
    if (s.at) text = t('boarding');
    else if (s.waiting || j.goats.some((g) => !g.gone && g.s > s.s && g.s - s.s < 45)) {
      const i = j.goats.findIndex((g) => !g.gone && g.s > s.s - 1);
      text = t(i % 2 ? 'sheep' : 'goat');
      if (!(i % 2)) this.voice.say('st_goat');
    }
    else if (hud.flash > 0) text = hud.note;
    else if (st && Math.abs(gap) < ZONE) text = `${st.name[t('m') === 'm' ? 1 : 0]} · ${t('here')}`;
    else if (st && gap < 90) { this.voice.say('st_slow'); text = `${st.name[t('m') === 'm' ? 1 : 0]} · ${t('station')} ${num(Math.max(0, Math.round(gap / 5) * 5))} ${t('m')}`; }
    if (text !== hud.text) { hud.text = text; hud.say.textContent = text; }
    hud.got.textContent = `${num(s.boarded)}/${num(j.stations.length)}`;
    hud.bar.style.width = `${clamp((s.s / j.length) * 100, 0, 100)}%`;
  }

  _steam(n) {
    const top = this.train.cars[0].localToWorld(new THREE.Vector3(0, 2.9, 0));
    for (let i = 0; i < n; i++) this.smoke.spawn(top.x, top.y, top.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 3, (Math.random() - 0.5) * 3, 0.9, 0.4, 2.2, 0xffffff, 0.8);
  }

  /** Broken bridge timbers bursting past the engine (the reference film's closing beat). */
  _planks(at, n) {
    if (!this.planks || this.planks[0].parent !== this.scene) {
      const geo = new THREE.BoxGeometry(0.22, 0.22, 1.5), m = new THREE.MeshLambertMaterial({ color: 0x8a5a30 });
      this.planks = Array.from({ length: this.lite ? 18 : 36 }, () => { const b = new THREE.Mesh(geo, m); b.visible = false; b.userData = { keep: true, v: new THREE.Vector3(), t: 0 }; this.scene.add(b); return b; });
      this.plankNext = 0;
    }
    for (let i = 0; i < n; i++) {
      const b = this.planks[this.plankNext++ % this.planks.length];
      b.visible = true; b.position.copy(at); b.userData.t = 1.8;
      b.userData.v.set((Math.random() - 0.5) * 14, 4 + Math.random() * 8, (Math.random() - 0.5) * 12);
      b.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    }
  }

  _flyPlanks(dt) {
    for (const b of this.planks || []) {
      if (!b.visible) continue;
      const u = b.userData;
      u.v.y -= 16 * dt; u.t -= dt;
      b.position.addScaledVector(u.v, dt);
      b.rotation.x += dt * 7; b.rotation.z += dt * 5;
      if (u.t <= 0) b.visible = false;
    }
  }

  _smash() {
    const p = this.train.cars[0].localToWorld(new THREE.Vector3(0, 0.8, 3.2));
    this._planks(p, 12);
    for (let i = 0; i < 46; i++) this.burst.spawn(p.x, p.y, p.z, (Math.random() - 0.5) * 12, 2 + Math.random() * 7, (Math.random() - 0.5) * 10, 1.2, 0.5 + Math.random() * 0.6, 1.4 + Math.random() * 1.6, 0xf4f8ff, 0.95, 9);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this.sound.dispose(); this.voice.dispose();
    this.ro?.disconnect();
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
    window.removeEventListener('blur', this._onBlur);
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
window.SnowTrain = api;
export default api;
