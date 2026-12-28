// «مزرعة العسل» — Honey Farm. Entry: window.HoneyFarm.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Casual farm management: drag the farmer to collect honey jars from the beehives into a stack, drop them at the packing machine,
// carry the finished crates to the roadside counter before customers lose patience, pick up the cash and buy upgrades (more hives,
// bigger stack, a conveyor belt, a second machine). Grow the business to the goal. Top-down 2D canvas, art and sound in code.
import { Farm, SPOTS, SIZE, GOAL, HIVE_COST, BAG_COST, CONVEYOR_COST, MACHINE2_COST, normalizeSave } from './sim.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { nextGoal } from './guide.js';
import { makeGround, drawHive, drawJar, drawCrate, drawMachine, drawConveyor, drawCounter, drawCashSpot, drawCustomer, drawFarmer, drawArrow } from './art.js';

const HONEY_CLIPS = { go: 2, pickup: 2, trick: 2, charge: 2, bump: 2, win: 2 };

/** Money is Egyptian pounds, never dollars. */
const CUR = () => (I.getLang() === 'en' ? 'EGP' : 'ج.م');

const S = {
  title: ['عسل سيوة', 'Siwa Honey'], play: ['يلا نبدأ', 'Start'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'], again: ['من الأول', 'Play again'],
  how: ['اسحب المزارع: خد البرطمانات من الخلايا للماكينة، وصّل الصناديق للزبون، وخد الفلوس', 'Drag the farmer: jars from hives to the machine, crates to customers, then pick up the cash'],
  hive: ['خلية جديدة', 'New hive'], bag: ['شنطة أكبر', 'Bigger stack'], conveyor: ['سير ناقل', 'Conveyor belt'], machine2: ['ماكينة ثانية', 'Second machine'],
  have: ['عندك', 'Owned'], won: ['كبّرت المشروع! 🍯', 'Business grown! 🍯'], wonText: ['بقيت أشهر مربّي نحل في واحة سيوة.', 'You run the best honey stand in Siwa Oasis.'],
  goal: ['الهدف', 'Goal'], hintDrag: ['اقرب من الخلية تاخد العسل', 'Walk up to a hive to collect honey'], sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'], served: ['زباين', 'Served'],
};
const I = makeI18n(S);

class Sound extends SynthBase {
  play(n) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (n) {
      case 'pick': this.tone('triangle', hz(79), t, 0.1, 0.08); break;
      case 'drop': this.noise(t, 0.12, 0.08, 'lowpass', 500); break;
      case 'crate': this.tone('square', hz(72), t, 0.08, 0.05); this.tone('square', hz(79), t + 0.08, 0.12, 0.05); break;
      case 'sale': [0, 7, 12].forEach((s, i) => this.tone('triangle', hz(79 + s), t + i * 0.06, 0.18, 0.1)); break;
      case 'cash': this.tone('square', hz(88), t, 0.07, 0.05); this.tone('square', hz(95), t + 0.07, 0.12, 0.05); break;
      case 'buy': [0, 4, 7, 12].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.06, 0.25, 0.12)); break;
      case 'left': this.slide('sine', 400, 200, t, 0.3, 0.06); break;
      case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.1, 0.6, 0.14)); break;
      case 'tap': this.tone('sine', 640, t, 0.05, 0.07); break;
      default: break;
    }
  }
  setMode(on) { if (!on) { this.setBed(null); this.setTune(null); return; } this.setTune({ tempo: 104, beats: 16, wave: 'triangle', vol: 0.08, notes: [[0, 67, 1], [1, 71, 1], [2, 74, 2], [4, 72, 1], [5, 69, 1], [6, 67, 2], [8, 65, 1], [9, 69, 1], [10, 72, 2], [12, 71, 1], [13, 67, 1], [14, 62, 2], [0, 43, 2], [4, 48, 2], [8, 41, 2], [12, 43, 2]] }); }
}

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.girl = config.gender === 'girl';
    this.fly = []; this.bits = []; this.arrive = new Map(); this.dust = 0;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: I.getLang(), girl: config.gender === 'girl', clips: HONEY_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('hf-style')) document.head.append(h('style', { id: 'hf-style' }, css('hf', '#f0b030', '#a85a10', '#fff0a0') + `
.hf-root{background:#8ad860}.hf-shop{position:absolute;left:0;right:0;bottom:0;display:flex;gap:calc(var(--u)*1.2);padding:calc(var(--u)*1.6);box-sizing:border-box;justify-content:center;pointer-events:none}
.hf-item{pointer-events:auto;font-family:inherit;border:calc(var(--u)*.4) solid #fff;border-radius:calc(var(--u)*3);background:linear-gradient(180deg,#e8a830,#a85a10);padding:calc(var(--u)*1.2) calc(var(--u)*1.4);cursor:pointer;font-weight:900;font-size:calc(var(--u)*2.8);color:#fff;display:flex;flex-direction:column;align-items:center;flex:1;max-width:calc(var(--u)*26);gap:calc(var(--u)*.2)}
.hf-item i{font-style:normal;font-size:calc(var(--u)*4.2);line-height:1.1}.hf-item small{font-size:calc(var(--u)*2.5);opacity:.95}.hf-item.can{background:linear-gradient(180deg,#6ae08a,#2fa85a);animation:hfpulse 1s infinite}.hf-item.done{opacity:.5}
@keyframes hfpulse{50%{transform:scale(1.06)}}
` ));
    this.root = h('div', { class: 'hf-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.cv = h('canvas');
    this.root.append(this.cv);
    this.g = this.cv.getContext('2d');
    this.layer = h('div', { class: 'hf-layer' });
    this.root.append(this.layer);
    this.mode = 'menu'; this.clock = 0; this.fx = []; this.keys = new Set(); this.joy = null;
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { this.showMenu(); this._loop(); });
  }

  async _fonts() { try { const ff = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([ff.load().then((x) => document.fonts.add(x)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }

  _resize() { const r = this.el.getBoundingClientRect(); this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight; this.dpr = Math.min(window.devicePixelRatio || 1, 1.5); this.cv.width = Math.round(this.cw * this.dpr); this.cv.height = Math.round(this.ch * this.dpr); this.u = Math.min(this.cw, this.ch) / 100; this.pm = Math.max(this.cw / 40, Math.min(this.cw / 30, this.ch / 20.5)); this.ground = makeGround(this.pm, this.dpr); this.root.style.setProperty('--u', `${Math.min(this.u, 6.2)}px`); }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this.cv.addEventListener('pointerdown', (e) => { if (this.mode !== 'play') return; this.cv.setPointerCapture(e.pointerId); this.joy = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }; });
    this.cv.addEventListener('pointermove', (e) => { if (this.joy && this.joy.id === e.pointerId) { this.joy.x = e.clientX; this.joy.y = e.clientY; } });
    const up = (e) => { if (this.joy && this.joy.id === e.pointerId) this.joy = null; };
    this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
    this._onKey = (e) => { if (e.type === 'keydown') this.keys.add(e.key.toLowerCase()); else this.keys.delete(e.key.toLowerCase()); };
    window.addEventListener('keydown', this._onKey); window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _input() {
    let dx = 0; let dy = 0;
    if (this.joy) { const R = this.u * 9; dx = (this.joy.x - this.joy.x0) / R; dy = (this.joy.y - this.joy.y0) / R; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } }
    const k = this.keys;
    if (k.has('arrowleft') || k.has('a')) dx -= 1; if (k.has('arrowright') || k.has('d')) dx += 1; if (k.has('arrowup') || k.has('w')) dy -= 1; if (k.has('arrowdown') || k.has('s')) dy += 1;
    return { dx, dy };
  }

  _soundPill() { const pill = h('button', { class: 'hf-soundpill', onclick: () => this.sound.unlock() }, I.t('sound')); this.layer.append(pill); const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); }; tick(); }

  /** Persist the farm as it stands (money, goal progress, purchases). Only a live
   *  session farm is ever snapshotted — the menu's demo farm must not overwrite it. */
  _persistFarm() {
    if (this.mode === 'play' && this.f) this.save.farm = this.f.snapshot();
    this.post({ type: 'save', save: this.save });
  }

  showMenu() {
    this._persistFarm(); // bank the session farm before the menu replaces it with a demo
    this.mode = 'menu'; this.layer.replaceChildren(); this.sound.setMode(false);
    this.f = new Farm({ seed: 1 }); this.fly = []; this.bits = []; this.cam = this._camFor({ x: this.f.me.x, y: this.f.me.y - 3 });
    this.layer.append(h('div', { class: 'hf-dim' }, h('div', { class: 'hf-card' },
      h('div', { class: 'hf-logo' }, '🍯 ', I.t('title')), h('div', { class: 'hf-small' }, I.t('how')),
      h('button', { class: 'hf-btn', onclick: () => { this.sound.play('tap'); this.start(); } }, I.t('play')),
      h('button', { class: 'hf-btn dark', onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this._soundPill();
  }

  start() {
    this.voice.say('go');
    this.f = new Farm({ seed: (Date.now() & 0xffff) + 1, easy: this.age <= 3 });
    if (this.save.farm) this.f.applySnapshot(this.save.farm); // the farm you built is still there
    this.mode = 'play'; this.fx = []; this.fly = []; this.bits = []; this.arrive.clear(); this.cam = this._camFor({ x: this.f.me.x, y: this.f.me.y - 3 });
    this.layer.replaceChildren(); this.sound.setMode(true);
    this.cashEl = h('span', {}, ''); this.goalEl = h('span', {}, '');
    this.barEl = h('b', { style: 'width:0%' });
    const back = h('button', { class: 'hf-round', 'aria-label': I.t('menu'), onclick: () => this.showMenu() }, '☰');
    this.items = {};
    const mk = (kind, icon, name) => { const cost = h('small', {}, ''); const b = h('button', { class: 'hf-item', onclick: () => { if (this.f.buy(kind)) { this.sound.play('buy'); this._spark(this.f.me.x, this.f.me.y - 1, 24, ['#ffd23a', '#fff', '#7ae08a']); this._persistFarm(); } } }, h('i', {}, icon), h('span', {}, name), cost); this.items[kind] = { b, cost }; return b; };
    this.layer.append(h('div', { class: 'hf-top' }, back, h('div', { class: 'hf-pill' }, this.cashEl), h('div', { class: 'hf-pill' }, this.goalEl)),
      h('div', { class: 'hf-top', style: 'top:calc(var(--u)*15)' }, h('div', { class: 'hf-bar' }, this.barEl)),
      h('div', { class: 'hf-shop' }, mk('hive', '🐝', I.t('hive')), mk('bag', '🎒', I.t('bag')), mk('conveyor', '➡️', I.t('conveyor')), mk('machine2', '⚙️', I.t('machine2'))));
    this._soundPill();
  }

  _loop() {
    const frame = (now) => {
      if (!this.root.isConnected) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now; this.clock += dt;
      if (this.mode === 'play') this._update(dt);
      this._draw();
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  _camFor(t) {
    const hw = this.cw / 2 / this.pm; const hh = this.ch / 2 / this.pm;
    const shop = (this.u * 14) / this.pm; // the shop buttons cover the bottom strip: let the farm scroll above them
    const fit = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)));
    return { x: fit(t.x, hw, SIZE.w + 0.5 - hw), y: fit(t.y + shop / 2, hh, SIZE.h - hh + shop) };
  }

  /** Small things arcing from one place to another (jars, crates, coins), in world units. */
  _throw(kind, from, to, n) { for (let i = 0; i < Math.min(n, 6); i++) this.fly.push({ kind, from: { x: from.x, y: from.y }, to, t: -i * 0.07 }); }
  _spark(x, y, n, cols) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283; const v = 2 + Math.random() * 4; this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, t: 0, col: cols[i % cols.length] }); } }
  _nearestHive() { const me = this.f.me; return this.f.hives.filter((h) => h.open).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0]; }

  _update(dt) {
    const f = this.f; const me = f.me;
    for (const e of f.step(dt, this._input())) {
      switch (e.type) {
        case 'pick': this.sound.play('pick'); this.voice.say('pickup'); this._throw('jar', this._nearestHive(), me, e.n); break;
        case 'drop': this.sound.play('drop'); this._throw('jar', me, me.y < 13 ? SPOTS.machine : SPOTS.machine2, e.n); break;
        case 'crate': this.sound.play('crate'); this.voice.say('trick'); { const m = f.machine2.crates > 0 && f.machine.crates === 0 ? SPOTS.machine2 : SPOTS.machine; this._spark(m.x, m.y - 1.5, 10, ['#ffd23a', '#fff']); } break;
        case 'takeCrate': this._throw('crate', Math.hypot(me.x - SPOTS.machine.x, me.y - SPOTS.machine.y) < Math.hypot(me.x - SPOTS.machine2.x, me.y - SPOTS.machine2.y) ? SPOTS.machine : SPOTS.machine2, me, e.n); break;
        case 'sale': this.sound.play('sale'); this.voice.say('charge'); this.fx.push({ x: SPOTS.counter.x, y: SPOTS.counter.y - 2, t: 0, text: `${e.festival ? '🎉 ' : ''}+${e.pay} ${CUR()}` }); this._throw('crate', me, SPOTS.counter, 1); this._spark(SPOTS.counter.x + 2, SPOTS.counter.y - 2, e.festival ? 30 : 12, ['#ff6a8a', '#ffd23a', '#6ae0ff', '#7ae08a']); this._persistFarm(); break;
        case 'cash': this.sound.play('cash'); this.voice.say('pickup'); this._throw('coin', SPOTS.cash, me, 6); break;
        case 'left': this.sound.play('left'); this.voice.say('bump'); break;
        case 'won': this._won(); break;
        default: break;
      }
    }
    if (me.vx || me.vy) { this.dust -= dt; if (this.dust <= 0) { this.dust = 0.12; this.bits.push({ x: me.x - me.face * 0.4, y: me.y + 1, vx: -me.vx * 0.08, vy: -0.6, t: 0.25, col: 'rgba(255,245,215,.85)', big: true }); } }
    for (const b of this.bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (!b.big) b.vy += 9 * dt; }
    this.bits = this.bits.filter((b) => b.t < 0.7);
    for (const o of this.fly) o.t += dt;
    this.fly = this.fly.filter((o) => o.t < 0.35);
    this.cashEl.textContent = `💵 ${I.num(f.cash)}`;
    this.goalEl.textContent = `🍯 ${I.num(f.earned)}/${I.num(f.goal)}`;
    this.barEl.style.width = `${Math.min(100, (f.earned / f.goal) * 100)}%`;
    const info = { hive: [f.hiveCost()], bag: [f.bagCost()], conveyor: [f.conveyor ? null : CONVEYOR_COST], machine2: [f.machine2.open ? null : MACHINE2_COST] };
    for (const k of Object.keys(this.items)) { const c = info[k][0]; const it = this.items[k]; it.cost.textContent = c === null ? '✓' : `💵 ${I.num(c)}`; it.b.classList.toggle('can', c !== null && f.cash >= c); it.b.classList.toggle('done', c === null); }
    // lean the view a third of the way toward where the arrow points, so the target is on screen
    const goal = nextGoal(f) || me; const c = this._camFor({ x: me.x + (goal.x - me.x) * 0.35, y: me.y + (goal.y - me.y) * 0.35 }); this.cam.x += (c.x - this.cam.x) * Math.min(1, dt * 5); this.cam.y += (c.y - this.cam.y) * Math.min(1, dt * 5);
    for (const x of this.fx) x.t += dt;
    this.fx = this.fx.filter((x) => x.t < 1);
  }

  _won() {
    this.mode = 'won'; // terminal: a won session must never re-save its farm (see _persistFarm)
    this.save.wins += 1; this.save.farm = null; // goal reached: the next game starts a fresh farm
    this.post({ type: 'save', save: this.save }); this.sound.play('win'); this.voice.say('win');
    this.layer.append(h('div', { class: 'hf-dim' }, h('div', { class: 'hf-card' },
      h('div', { class: 'hf-title' }, I.t('won')), h('div', { class: 'hf-small' }, I.t('wonText')),
      h('div', { class: 'hf-pill' }, `${I.t('served')}: ${I.num(this.f.served)}`),
      h('button', { class: 'hf-btn', onclick: () => this.start() }, I.t('again')),
      h('button', { class: 'hf-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
  }

  _sx(x) { return this.cw / 2 + (x - this.cam.x) * this.pm; }
  _sy(y) { return this.ch / 2 + (y - this.cam.y) * this.pm; }

  _draw() {
    const g = this.g; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const W = this.cw; const H = this.ch; const pm = this.pm; const f = this.f; const t = this.clock;
    g.fillStyle = '#7cc94e'; g.fillRect(0, 0, W, H);
    if (!f) return;
    g.drawImage(this.ground, this._sx(0), this._sy(0), SIZE.w * pm, SIZE.h * pm);
    const at = (p) => [this._sx(p.x), this._sy(p.y)];
    if (f.conveyor) drawConveyor(g, this._sx(15.5), this._sy(8.6), pm, t);
    f.hives.forEach((hv) => {
      if (hv.open) { drawHive(g, ...at(hv), pm, t, hv.jars, hv.x + hv.y); return; }
      this._locked(g, ...at(hv), pm);
    });
    drawMachine(g, ...at(SPOTS.machine), pm, t, f.machine);
    if (f.machine2.open) drawMachine(g, ...at(SPOTS.machine2), pm, t, f.machine2); else this._locked(g, ...at(SPOTS.machine2), pm);
    drawCounter(g, ...at(SPOTS.counter), pm);
    drawCashSpot(g, ...at(SPOTS.cash), pm, t, f.cashPile);
    if (f.cashPile > 0) { g.font = `900 ${pm * 0.9}px Tajawal, system-ui`; g.textAlign = 'center'; g.fillStyle = '#5a2a00'; g.strokeStyle = '#fff'; g.lineWidth = pm * 0.22; const txt = `${I.num(f.cashPile)} ${CUR()}`; g.strokeText(txt, this._sx(SPOTS.cash.x), this._sy(SPOTS.cash.y + 2.2)); g.fillText(txt, this._sx(SPOTS.cash.x), this._sy(SPOTS.cash.y + 2.2)); }
    // customers walk up from the road into their place in the queue
    f.customers.forEach((c, i) => {
      if (!this.arrive.has(c.id)) this.arrive.set(c.id, { x: SPOTS.counter.x + 5, y: SPOTS.counter.y + 6 });
      const a = this.arrive.get(c.id);
      a.x += (SPOTS.counter.x + 3.3 - a.x) * 0.06; a.y += (SPOTS.counter.y - 3.6 + i * 2.6 - a.y) * 0.06;
      drawCustomer(g, ...at(a), pm, t, c, i);
    });
    drawFarmer(g, ...at(f.me), pm, t, f.me, this.girl);
    for (const o of this.fly) {
      if (o.t < 0) continue;
      const k = Math.min(1, o.t / 0.35);
      const x = this._sx(o.from.x + (o.to.x - o.from.x) * k); const y = this._sy(o.from.y + (o.to.y - o.from.y) * k) - Math.sin(k * Math.PI) * pm * 2;
      if (o.kind === 'jar') drawJar(g, x, y, pm); else if (o.kind === 'crate') drawCrate(g, x, y, pm); else { g.fillStyle = '#ffcf1a'; g.strokeStyle = '#a87808'; g.lineWidth = pm * 0.08; g.beginPath(); g.arc(x, y, pm * 0.32, 0, 6.3); g.fill(); g.stroke(); }
    }
    for (const b of this.bits) { g.globalAlpha = Math.max(0, 1 - b.t / 0.7); g.fillStyle = b.col; g.beginPath(); g.arc(this._sx(b.x), this._sy(b.y), pm * (b.big ? 0.15 + b.t * 0.4 : 0.14), 0, 6.3); g.fill(); }
    g.globalAlpha = 1;
    if (this.mode === 'play') {
      const goal = nextGoal(f);
      if (goal && Math.hypot(goal.x - f.me.x, goal.y - f.me.y) > 2.4) {
        const gx = this._sx(goal.x); const gy = this._sy(goal.y - (goal.kind === 'counter' ? 3.3 : 2));
        // off screen: hold the arrow at the edge nearest the target
        drawArrow(g, Math.max(pm * 1.2, Math.min(W - pm * 1.2, gx)), Math.max(pm * 2.4, Math.min(H - this.u * 20, gy)), pm, t);
      }
    }
    g.textAlign = 'center'; g.font = `900 ${this.u * 4.6}px Tajawal, system-ui`;
    for (const x of this.fx) { g.globalAlpha = 1 - x.t; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(80,40,0,.9)'; g.lineWidth = this.u * 0.9; const tx = this._sx(x.x); const ty = this._sy(x.y) - x.t * pm * 2; g.strokeText(x.text, tx, ty); g.fillText(x.text, tx, ty); }
    g.globalAlpha = 1;
    if (this.joy) { const r = this.cv.getBoundingClientRect(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = this.u * 0.6; g.beginPath(); g.arc(this.joy.x0 - r.left, this.joy.y0 - r.top, this.u * 9, 0, 6.3); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(this.joy.x - r.left, this.joy.y - r.top, this.u * 3.2, 0, 6.3); g.fill(); }
  }

  _locked(g, x, y, pm) {
    g.fillStyle = 'rgba(70,45,10,.28)'; g.beginPath(); g.ellipse(x, y + pm * 0.4, pm * 1.5, pm, 0, 0, 6.3); g.fill();
    g.setLineDash([pm * 0.3, pm * 0.25]); g.strokeStyle = '#fff'; g.lineWidth = pm * 0.1; g.stroke(); g.setLineDash([]);
    g.font = `900 ${pm}px system-ui`; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('🔒', x, y + pm * 0.75);
  }

  pause() { this.sound.suspend(); }
  dispose() { cancelAnimationFrame(this.raf); this.sound.dispose(); this.voice.dispose(); document.removeEventListener('pointerdown', this._voiceArm, true); if (this.ro) this.ro.disconnect(); document.removeEventListener('visibilitychange', this._onVis); window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKey); this.root.remove(); }
}

void HIVE_COST; void BAG_COST;
const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.HoneyFarm = api;
export default api;
