// «معسكر الشتاء» — Winter Camp. Entry: window.WinterCamp.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A cozy idle-tycoon: a lone survivor walks a snowy pine forest from above, chops trees by walking up to them, carries logs
// on the back and drops them on the glowing building site. Camp builds in order: log cabin, workshop, sawmill and a supply
// sled that opens the frozen gate to new lands. Helpers (bought with coins) chop for you, the campfire keeps you warm and a
// blizzard comes now and then. 3D (view.js), art and sound made in code. No network, no links, nothing is lost for good.
import { Camp, BUILDS, SITE, FIRE, SIZE, HELPER_COST, SUMMIT_START, normalizeSave } from './sim.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num } from './i18n.js';
import { h, css } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { nextGoal, makeHares, stepHares, drawArrow } from './scenery.js';
import { CampView } from './view.js';

const CAMP_CLIPS = { go: 2, pickup: 2, trick: 2, charge: 2, near: 1, win: 2 };

const CSS = css('wc', '#5aa8e0', '#2a5a98', '#bfe8ff') + `
.wc-hp{position:absolute;left:50%;transform:translateX(-50%);top:calc(var(--u)*24);background:rgba(20,50,90,.7);border:calc(var(--u)*.4) solid #bfe8ff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.6);padding:calc(var(--u)*1) calc(var(--u)*3);display:flex;gap:calc(var(--u)*2);align-items:center;white-space:nowrap}
`;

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
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: CAMP_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('wc-style')) document.head.append(h('style', { id: 'wc-style' }, CSS));
    this.root = h('div', { class: 'wc-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.view = new CampView(this.root);
    this.cv = this.view.canvas;
    this.g = this.view.g;
    this.girl = config.gender === 'girl';
    this.demo = new Camp({ seed: 9 });
    this.layer = h('div', { class: 'wc-layer' });
    this.root.append(this.layer);
    this.mode = 'menu';
    this.clock = 0;
    this.keys = new Set();
    this.joy = null;
    this.flakes = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() }));
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this.cam = { x: FIRE.x, y: FIRE.y };
    this._fonts().then(() => { this.showMenu(); this._loop(); });
  }

  async _fonts() {
    try {
      const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' });
      await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _resize() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100;
    this.view.resize(this.cw, this.ch);
    this.root.style.setProperty('--u', `${this.u}px`);
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this.cv.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'play') return;
      this.cv.setPointerCapture(e.pointerId);
      this.joy = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY };
    });
    this.cv.addEventListener('pointermove', (e) => { if (this.joy && this.joy.id === e.pointerId) { this.joy.x = e.clientX; this.joy.y = e.clientY; } });
    const up = (e) => { if (this.joy && this.joy.id === e.pointerId) this.joy = null; };
    this.cv.addEventListener('pointerup', up);
    this.cv.addEventListener('pointercancel', up);
    this._onKey = (e) => { if (e.type === 'keydown') this.keys.add(e.key.toLowerCase()); else this.keys.delete(e.key.toLowerCase()); };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _input() {
    let dx = 0;
    let dy = 0;
    if (this.joy) {
      const R = this.u * 9;
      dx = (this.joy.x - this.joy.x0) / R;
      dy = (this.joy.y - this.joy.y0) / R;
      const l = Math.hypot(dx, dy);
      if (l > 1) { dx /= l; dy /= l; }
    }
    const k = this.keys;
    if (k.has('arrowleft') || k.has('a')) dx -= 1;
    if (k.has('arrowright') || k.has('d')) dx += 1;
    if (k.has('arrowup') || k.has('w')) dy -= 1;
    if (k.has('arrowdown') || k.has('s')) dy += 1;
    return { dx, dy };
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); }

  _soundPill() {
    const pill = h('button', { class: 'wc-soundpill', onclick: () => this.sound.unlock() }, t('sound'));
    this.layer.append(pill);
    const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); };
    tick();
  }

  hint(text, ms = 3200) {
    if (!this.hintEl) return;
    this.hintEl.textContent = text;
    this.hintEl.classList.add('show');
    clearTimeout(this._ht);
    this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms);
  }

  showMenu() {
    this.mode = 'menu';
    this._clear();
    this.sound.setMode('menu');
    this.layer.append(h('div', { class: 'wc-dim' }, h('div', { class: 'wc-card' },
      h('div', { class: 'wc-logo' }, '🏕️ ', t('title')),
      h('div', { class: 'wc-small' }, t('how')),
      h('div', { class: 'wc-small' }, `🏆 ${t('logs')}: ${num(this.save.best)}`),
      h('button', { class: 'wc-btn', onclick: () => { this.sound.play('tap'); this.start(); } }, t('play')),
      h('button', { class: 'wc-btn dark', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
    this._soundPill();
  }

  start() {
    this.voice.say('go');
    this.c = new Camp({ easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.mode = 'play';
    this.paused = false;
    this.fx = [];
    this.hares = makeHares(); this.prints = []; this.fly = []; this.stride = 0;
    this.cam = { x: this.c.me.x, y: this.c.me.y };
    this._clear();
    this.sound.setMode('play');
    this.coinEl = h('span', {}, '🪙 0');
    this.bagEl = h('span', {}, '🪵 0/4');
    this.buildEl = h('span', {}, '');
    this.buildBar = h('b', { style: 'width:0%' });
    this.coldBar = h('b', { style: 'width:100%;background:linear-gradient(180deg,#ff9a5a,#e0502a)' });
    const back = h('button', { class: 'wc-round', 'aria-label': t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: 'wc-round', 'aria-label': t('paused'), onclick: () => this.togglePause() }, '⏸');
    const top = h('div', { class: 'wc-top' }, back, h('div', { class: 'wc-pill' }, this.coinEl), h('div', { class: 'wc-pill' }, this.bagEl), pause);
    const top2 = h('div', { class: 'wc-top', style: 'top:calc(var(--u)*15)' }, h('div', { class: 'wc-pill', style: 'flex:1;gap:0' }, this.buildEl), h('div', { class: 'wc-bar', style: 'max-width:calc(var(--u)*26)' }, this.buildBar));
    const top3 = h('div', { class: 'wc-top', style: 'top:calc(var(--u)*23)' }, h('span', {}, '🔥'), h('div', { class: 'wc-bar' }, this.coldBar), h('span', {}, '❄️'));
    this.hintEl = h('div', { class: 'wc-hint', style: 'top:calc(var(--u)*31)' });
    this.hireBtn = h('button', { class: 'wc-bld', onclick: () => { if (this.c.hireHelper()) this.sound.play('hire'); else this.hint(t('need'), 1500); } }, h('i', {}, '🧑‍🚒'), h('span', {}, t('hire')), h('small', {}, ''));
    this.bagBtn = h('button', { class: 'wc-bld', onclick: () => { if (this.c.upgradeBag()) this.sound.play('hire'); else this.hint(t('need'), 1500); } }, h('i', {}, '🎒'), h('span', {}, t('bag')), h('small', {}, ''));
    this.bootsBtn = h('button', { class: 'wc-bld', onclick: () => { if (this.c.upgradeBoots()) this.sound.play('hire'); else this.hint(t('need'), 1500); } }, h('i', {}, '🥾'), h('span', {}, t('boots')), h('small', {}, ''));
    this.layer.append(top, top2, top3, this.hintEl, h('div', { class: 'wc-bot' }, this.hireBtn, this.bagBtn, this.bootsBtn));
    this._soundPill();
    this.hint(t('chopHint'), 4000);
    this.said = {};
  }

  togglePause() {
    if (this.mode !== 'play') return;
    this.paused = !this.paused;
    if (this.paused) {
      this.pauseEl = h('div', { class: 'wc-dim' }, h('div', { class: 'wc-card' },
        h('div', { class: 'wc-title' }, t('paused')),
        h('button', { class: 'wc-btn', onclick: () => this.togglePause() }, t('resume')),
        h('button', { class: 'wc-btn dark', onclick: () => this.showMenu() }, t('menu'))));
      this.layer.append(this.pauseEl);
    } else if (this.pauseEl) this.pauseEl.remove();
  }

  _result() {
    const c = this.c;
    this.save.best = Math.max(this.save.best, c.logsTotal);
    this.save.finished += 1;
    this.save.summits += 1;
    this.post({ type: 'save', save: this.save });
    this.sound.play('win');
    this.voice.say('win');
    this.layer.append(h('div', { class: 'wc-dim' }, h('div', { class: 'wc-card' },
      h('div', { class: 'wc-title' }, '🚪 ', t('done')),
      h('div', { class: 'wc-small' }, t('doneText')),
      h('div', { class: 'wc-pill' }, `🪵 ${t('logs')}: ${num(c.logsTotal)}`),
      h('div', { class: 'wc-pill' }, `🧑‍🚒 ${t('helpers')}: ${num(c.helpers.length)}`),
      h('div', { class: 'wc-pill' }, `⛰️ ${t('summits')}: ${num(this.save.summits)}`),
      h('button', { class: 'wc-btn', onclick: () => { this._clear(); this.start(); } }, t('again')),
      h('button', { class: 'wc-btn dark', onclick: () => this.showMenu() }, t('menu')))));
  }

  // ---- loop ---------------------------------------------------------------------------------------------------------

  _loop() {
    const frame = (now) => {
      if (!this.root.isConnected) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.clock += dt;
      if (this.mode === 'play' && !this.paused) this._update(dt);
      this._draw(dt);
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  _update(dt) {
    const c = this.c;
    for (const e of c.step(dt, this._input())) {
      switch (e.type) {
        case 'chop': this.sound.play('chop'); this.view.chips(e.x, e.y); break;
        case 'log': this.sound.play('log'); this.puff(e.x, e.y, 8); if (e.me) { for (let i = 0; i < 2; i++) this.fly.push({ from: { x: e.x, y: e.y }, to: c.me, t: -i * 0.08 }); this.voice.say('pickup'); this.fx.push({ x: e.x, y: e.y - 1, text: '+🪵', t: 0, life: 1 }); } break;
        case 'drop': this.sound.play('drop'); if (e.me) for (let i = 0; i < Math.min(e.n, 6); i++) this.fly.push({ from: { x: c.me.x, y: c.me.y - 1 }, to: { x: SITE.x, y: SITE.y - 0.5 }, t: -i * 0.07 }); this.voice.say('trick'); this.fx.push({ x: SITE.x, y: SITE.y - 1.5, text: `+${num(e.n)}`, t: 0, life: 1 }); break;
        case 'built': this.view.cheer(SITE.x, SITE.y); this.sound.play('built'); this.voice.say('charge'); this.hint(`${t('built')}: ${t(e.id)}`, 3000); for (let i = 0; i < 36; i++) this.fx.push({ x: SITE.x + (Math.random() - 0.5) * 6, y: SITE.y + (Math.random() - 0.7) * 4, text: ['🎉', '✨', '⭐'][i % 3], t: -Math.random() * 0.4, life: 1.4 }); break;
        case 'summit': this.sound.play('built'); this.voice.say('charge'); this.hint(t('summit'), 5000); break;
        case 'storm': this.sound.play('storm'); this.voice.say('near'); this.hint(t('storm'), 4500); break;
        case 'stormEnd': this.sound.play('stormEnd'); this.voice.say('charge'); this.hint(t('stormEnd'), 2500); break;
        case 'gate': this.sound.play('gate'); this.voice.say('charge'); this.hint(t('gate'), 3500); break;
        case 'hire': this.voice.say('charge'); break;
        case 'done': this._result(); break;
        default: break;
      }
    }
    const b = c.build;
    this.coinEl.textContent = `🪙 ${num(c.coins)}`;
    this.bagEl.textContent = `🪵 ${num(c.me.bag)}/${num(c.bagMax)}`;
    this.buildEl.textContent = b ? `${t(b.id)}  ${num(c.progress)}/${num(b.logs)}` : t('gate');
    this.buildBar.style.width = b ? `${Math.round((c.progress / b.logs) * 100)}%` : '100%';
    this.coldBar.style.width = `${Math.round(c.cold * 100)}%`;
    const hc = c.nextHelperCost;
    const bc = c.nextBagCost;
    this.hireBtn.querySelector('small').textContent = hc === null ? '✓' : `🪙 ${num(hc)}`;
    this.bagBtn.querySelector('small').textContent = bc === null ? '✓' : `🪙 ${num(bc)}`;
    const kc = c.nextBootsCost;
    this.bootsBtn.querySelector('small').textContent = kc === null ? '✓' : `🪙 ${num(kc)}`;
    this.bootsBtn.classList.toggle('can', kc !== null && c.coins >= kc);
    this.bootsBtn.classList.toggle('done', kc === null);
    this.hireBtn.classList.toggle('can', hc !== null && c.coins >= hc);
    this.bagBtn.classList.toggle('can', bc !== null && c.coins >= bc);
    this.hireBtn.classList.toggle('done', hc === null);
    this.bagBtn.classList.toggle('done', bc === null);
    if (c.me.bag >= c.bagMax && !this.said.bring) { this.said.bring = 1; this.hint(t('bring'), 4000); }
    if (c.cold < 0.4 && !this.said.warm) { this.said.warm = 1; this.hint(t('warm'), 3500); setTimeout(() => { this.said.warm = 0; }, 25000); }
    for (const f of this.fx) f.t += dt;
    for (const o of this.fly) o.t += dt;
    this.fly = this.fly.filter((o) => o.t < 0.35);
    stepHares(this.hares, dt, c.me);
    if (c.me.vx || c.me.vy) { this.stride += Math.hypot(c.me.vx, c.me.vy) * dt; if (this.stride > 0.75) { this.stride = 0; this.side = -(this.side || 1); const a = Math.atan2(c.me.vy, c.me.vx) + Math.PI / 2; this.prints.push({ x: c.me.x + Math.cos(a) * 0.22 * this.side, y: c.me.y + Math.sin(a) * 0.22 * this.side, t: 0 }); } }
    for (const q of this.prints) q.t += dt;
    this.prints = this.prints.filter((q) => q.t < 7);
    this.fx = this.fx.filter((f) => f.t < f.life);
    this.cam.x += (c.me.x - this.cam.x) * Math.min(1, dt * 5);
    this.cam.y += (c.me.y - this.cam.y) * Math.min(1, dt * 5);
  }

  puff(x, y, n) { for (let i = 0; i < n; i++) this.fx.push({ x: x + (Math.random() - 0.5), y: y - 0.5, text: '•', t: 0, life: 0.5 }); }

  // ---- drawing ------------------------------------------------------------------------------------------------------

  _draw(dt) {
    const g = this.g;
    const W = this.cw;
    const H = this.ch;
    const menu = this.mode === 'menu' || !this.c;
    const c = menu ? this.demo : this.c;
    const still = this.paused ? 0 : dt;
    this.view.update(c, { cam: menu ? { x: FIRE.x + Math.sin(this.clock * 0.25) * 4, y: FIRE.y - 3 } : this.cam, hares: menu ? [] : this.hares, fly: menu ? [] : this.fly, girl: this.girl, menu }, this.clock, still);
    this.view.render();
    g.clearRect(0, 0, W, H);
    if (menu) { this._flakes(g, W, H, false); return; }
    const goal = nextGoal(c);
    if (goal && c.state === 'play' && Math.hypot(goal.x - c.me.x, goal.y - c.me.y) > 3.5) {
      const [gx, gy] = this.view.screen(goal.x, goal.y, goal.kind === 'site' ? 2 : 4.6);
      drawArrow(g, Math.max(this.u * 8, Math.min(W - this.u * 8, gx)), Math.max(this.u * 37, Math.min(H - this.u * 22, gy)), this.u * 5.5, this.clock);
    }
    // floating text
    g.textAlign = 'center';
    g.font = `900 ${this.u * 4}px Tajawal, system-ui, sans-serif`;
    for (const f of this.fx) {
      if (f.t < 0) continue;
      const k = f.t / f.life;
      g.globalAlpha = 1 - k * k;
      g.fillStyle = '#fff'; g.strokeStyle = 'rgba(20,50,90,.9)'; g.lineWidth = this.u * 0.8;
      const [x, y] = this.view.screen(f.x, f.y, 2.5 + k * 2);
      g.strokeText(f.text, x, y); g.fillText(f.text, x, y);
    }
    g.globalAlpha = 1;
    this._flakes(g, W, H, c.storm.on);
    if (c.cold < 0.5) { g.fillStyle = `rgba(60,110,200,${(0.5 - c.cold) * 0.5})`; g.fillRect(0, 0, W, H); }
    // joystick ring
    if (this.joy) {
      const r = this.cv.getBoundingClientRect();
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = this.u * 0.6;
      g.beginPath(); g.arc(this.joy.x0 - r.left, this.joy.y0 - r.top, this.u * 9, 0, 6.3); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)';
      g.beginPath(); g.arc(this.joy.x - r.left, this.joy.y - r.top, this.u * 3.2, 0, 6.3); g.fill();
    }
  }

  _flakes(g, W, H, storm) {
    g.fillStyle = 'rgba(255,255,255,.85)';
    this.flakes.forEach((f, i) => {
      f.y = (f.y + (0.0006 + f.s * 0.0006 + (storm ? 0.004 : 0))) % 1;
      f.x = (f.x + (storm ? 0.004 : 0.0003) * f.s) % 1;
      if (!storm && i % 3) return;
      g.beginPath(); g.arc(f.x * W, f.y * H, this.u * (0.25 + f.s * 0.3), 0, 6.3); g.fill();
    });
    if (storm) { g.fillStyle = 'rgba(235,245,255,.28)'; g.fillRect(0, 0, W, H); }
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.sound.dispose();
    this.voice.dispose();
    this.view.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.ro) this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
    this.root.remove();
  }
}

void HELPER_COST;

const api = {
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.WinterCamp = api;
export default api;
