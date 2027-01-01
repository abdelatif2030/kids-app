// «معسكر الشتاء» — Winter Camp. Entry: window.WinterCamp.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A winter trip over ten places on Saint Catherine: build a camp, fish on the frozen lake, roll snowballs, lead goats
// home, light the crystal cave, farm in winter, cross the blizzard pass, run the night market, light the great tree and
// climb to the summit. Drag to walk; the rest happens by itself. No network, no links, nothing is lost for good.
import { Camp, LEVELS, UPGRADES, normalizeSave } from './sim.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num } from './i18n.js';
import { h, css } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { drawArrow, drawAurora } from './scenery.js';
import { CampView, THEMES } from './view.js';

const CAMP_CLIPS = { go: 2, pickup: 2, trick: 2, charge: 2, near: 1, win: 2 };
const SHOP = [['helper', '🧑‍🚒'], ['bag', '🎒'], ['boots', '🥾'], ['axe', '🪓']];
const LOOKS = { morning: '#8ac8f0,#3a7ac0', sunset: '#f8a078,#8a4a98', bright: '#8ad8ff,#2a88d0', evening: '#f0b060,#7a5080', cave: '#6a58b8,#1c1440', golden: '#ffc860,#c87830', blizzard: '#a8bcd0,#4a6488', night: '#4a5ab0,#181c50', aurora: '#30c0a0,#28306a', dawn: '#ffa8b0,#7a60b0' };

const CSS = css('wc', '#5aa8e0', '#2a5a98', '#ffd23a') + `
.wc-goals{position:absolute;left:calc(var(--u)*3);right:calc(var(--u)*3);top:calc(max(calc(var(--u)*2.5),env(safe-area-inset-top)) + max(48px,calc(var(--u)*12)));display:flex;gap:calc(var(--u)*1.6);justify-content:center;direction:ltr;pointer-events:none}
.wc-goals span{background:rgba(12,36,70,.72);border:calc(var(--u)*.4) solid #fff;border-radius:999px;font-weight:900;font-size:calc(var(--u)*3.6);padding:calc(var(--u)*.6) calc(var(--u)*2.4);white-space:nowrap}
.wc-goals span.ok{background:rgba(30,130,70,.9)}
.wc-top .wc-bar{max-width:calc(var(--u)*34)}
.wc-hint{top:calc(var(--u)*26 + 40px)}
.wc-map{display:grid;grid-template-columns:repeat(2,1fr);gap:calc(var(--u)*1.8);width:100%}
.wc-place{border:calc(var(--u)*.5) solid #fff;font-family:inherit;color:#fff;font-weight:900;border-radius:calc(var(--u)*3.4);padding:calc(var(--u)*1.2) calc(var(--u)*1.4);min-height:max(64px,calc(var(--u)*17));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.3);font-size:calc(var(--u)*3.4);cursor:pointer;position:relative;text-shadow:0 1px 3px rgba(0,0,0,.6);box-shadow:0 calc(var(--u)*.8) calc(var(--u)*1.6) rgba(0,10,40,.4);text-align:center;line-height:1.15}
.wc-place i{font-style:normal;font-size:calc(var(--u)*7)}
.wc-place small{font-size:calc(var(--u)*3);letter-spacing:2px}
.wc-place.lock{filter:grayscale(.9) brightness(.75);cursor:default}
.wc-place.now{border-color:#ffd23a;animation:wcpulse 1.2s infinite}
.wc-mapcard{width:calc(var(--u)*92);max-width:96vw}
.wc-banner{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);background:rgba(14,34,70,.9);border:calc(var(--u)*.7) solid #ffd23a;border-radius:calc(var(--u)*5);padding:calc(var(--u)*3) calc(var(--u)*5);text-align:center;width:max-content;max-width:86%;pointer-events:none;animation:wcin .5s ease-out, wcout .6s ease-in 3.6s forwards}
.wc-banner b{display:block;font-size:calc(var(--u)*6.4);color:#ffd23a;font-weight:900}
.wc-banner span{display:block;font-size:calc(var(--u)*3.8);font-weight:700;margin-top:calc(var(--u)*1)}
@keyframes wcin{from{transform:translate(-50%,-50%) scale(.4);opacity:0}70%{transform:translate(-50%,-50%) scale(1.06)}}
@keyframes wcout{to{opacity:0;transform:translate(-50%,-90%)}}
.wc-whys{display:flex;flex-direction:column;gap:calc(var(--u)*.8);font-size:calc(var(--u)*3.6);font-weight:800}
.wc-whys .off{opacity:.45}
.wc-bld{min-width:calc(var(--u)*20);min-height:48px}
@media (orientation:landscape){.wc-map{grid-template-columns:repeat(5,1fr)}.wc-mapcard{width:calc(var(--u)*150)}.wc-place{min-height:max(62px,calc(var(--u)*18))}.wc-hint{top:calc(var(--u)*26 + 40px)}
.wc-bot{left:auto;right:max(calc(var(--u)*2),env(safe-area-inset-right));flex-direction:column;align-items:stretch;top:calc(var(--u)*18);bottom:calc(var(--u)*2);justify-content:flex-end}
.wc-bld{flex-direction:row;justify-content:center;gap:calc(var(--u)*1);min-width:calc(var(--u)*24)}.wc-bld span{display:none}}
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
    this.girl = config.gender === 'girl';
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: this.girl, clips: CAMP_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('wc-style')) document.head.append(h('style', { id: 'wc-style' }, CSS));
    this.root = h('div', { class: 'wc-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.view = new CampView(this.root);
    this.cv = this.view.canvas;
    this.g = this.view.g;
    this.layer = h('div', { class: 'wc-layer' });
    this.root.append(this.layer);
    this.mode = 'menu';
    this.clock = 0;
    this.keys = new Set();
    this.joy = null;
    this.flakes = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() }));
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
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
    this.cv.addEventListener('pointermove', (e) => {
      const j = this.joy;
      if (!j || j.id !== e.pointerId) return;
      j.x = e.clientX; j.y = e.clientY;
      // the ring follows a finger that goes far, so turning back is quick
      const R = this.u * 11, dx = j.x - j.x0, dy = j.y - j.y0, d = Math.hypot(dx, dy);
      if (d > R) { j.x0 = j.x - (dx / d) * R; j.y0 = j.y - (dy / d) * R; }
    });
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

  _clear() { this.layer.replaceChildren(); this.joy = null; this.paused = false; }

  _soundPill() {
    const pill = h('button', { class: 'wc-soundpill', onclick: () => this.sound.unlock() }, t('sound'));
    this.layer.append(pill);
    const tick = () => { if (!pill.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); };
    tick();
  }

  hint(text, ms = 3200) {
    if (!this.hintEl) return;
    this.hintEl.textContent = text;
    this.hintEl.classList.add('show');
    clearTimeout(this._ht);
    this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms);
  }

  _name(x) { return getLang() === 'en' ? x.en : x.ar; }

  /** A quiet picture of a level behind the menus. */
  _backdrop(level) {
    if (this.demo && this.demo.index === level && this.view.c === this.demo) return;
    this.demo = new Camp({ level, seed: 9 });
    this.view.load(this.demo, this.girl);
  }

  showMenu() {
    this.mode = 'menu';
    this._clear();
    this.sound.setMode('menu');
    const now = Math.min(LEVELS.length, this.save.unlocked) - 1;
    this._backdrop(now);
    const total = Object.values(this.save.stars).reduce((a, b) => a + b, 0);
    this.layer.append(h('div', { class: 'wc-dim', style: 'background:rgba(5,20,50,.25);align-items:flex-end;padding-bottom:max(calc(var(--u)*4),58px)' }, h('div', { class: 'wc-card' },
      h('div', { class: 'wc-logo' }, '🏕️ ', t('title')),
      h('div', { class: 'wc-small' }, t('how')),
      h('div', { class: 'wc-pill' }, `⭐ ${num(total)} / ${num(LEVELS.length * 3)}`),
      h('button', { class: 'wc-btn', onclick: () => { this.sound.play('tap'); this.showMap(); } }, t('play')),
      h('button', { class: 'wc-btn dark', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
    this._soundPill();
  }

  showMap() {
    this.mode = 'menu';
    this._clear();
    this.sound.setMode('menu');
    const open = this.save.unlocked;
    const tiles = LEVELS.map((L, i) => {
      const locked = i + 1 > open;
      const stars = this.save.stars[i + 1] || 0;
      const [a, b] = LOOKS[L.theme].split(',');
      return h('button', {
        class: `wc-place${locked ? ' lock' : ''}${i + 1 === open && !stars ? ' now' : ''}`,
        style: `background:linear-gradient(170deg,${a},${b})`,
        disabled: locked,
        'aria-label': `${t('level')} ${num(i + 1)}: ${this._name(L)}`,
        onclick: () => { this.sound.play('tap'); this.start(i); },
      }, h('i', {}, locked ? '🔒' : L.icon), h('span', {}, `${num(i + 1)}. ${this._name(L)}`), h('small', {}, '★'.repeat(stars) + '☆'.repeat(3 - stars)));
    });
    this.layer.append(h('div', { class: 'wc-dim' }, h('div', { class: 'wc-card wc-mapcard' },
      h('div', { class: 'wc-title' }, t('levels')),
      h('div', { class: 'wc-map' }, tiles),
      h('button', { class: 'wc-btn dark', onclick: () => this.showMenu() }, t('menu')))));
  }

  start(level = Math.min(LEVELS.length, this.save.unlocked) - 1) {
    this.voice.say('go');
    this.c = new Camp({ level, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.mode = 'play';
    this.prevBag = 0;
    this._clear();
    this.demo = null;
    this.view.load(this.c, this.girl);
    this.sound.setMode('play');
    const L = this.c.level;
    this.coinEl = h('span', {}, '🪙 0');
    this.bagEl = h('span', {}, '🎒');
    this.barEl = h('b', { style: 'width:0%' });
    const pause = h('button', { class: 'wc-round', 'aria-label': t('paused'), onclick: () => this.togglePause() }, '⏸');
    const map = h('button', { class: 'wc-round', 'aria-label': t('menu'), onclick: () => this.togglePause() }, '☰');
    this.goalsEl = h('div', { class: 'wc-goals' });
    const top = h('div', { class: 'wc-top' }, map, h('div', { class: 'wc-pill' }, this.coinEl), h('div', { class: 'wc-pill' }, this.bagEl), h('div', { class: 'wc-bar' }, this.barEl), pause);
    this.hintEl = h('div', { class: 'wc-hint' });
    this.shop = SHOP.map(([k, icon]) => {
      const price = h('small', {}, '');
      const btn = h('button', { class: 'wc-bld', 'aria-label': t(k), onclick: () => { if (this.c.buy(k)) this.sound.play('hire'); else if (this.c.cost(k) !== null) this.hint(t('need'), 1500); } }, h('i', {}, icon), h('span', {}, t(k)), price);
      return { k, btn, price };
    });
    this.layer.append(top, this.goalsEl, this.hintEl, h('div', { class: 'wc-bot' }, this.shop.map((s) => s.btn)),
      h('div', { class: 'wc-banner' }, h('b', {}, `${L.icon} ${this._name(L)}`), h('span', {}, this._name(L.tip))));
    this._soundPill();
    this.said = {};
  }

  togglePause() {
    if (this.mode !== 'play' || this.c.state === 'done') return;
    this.paused = !this.paused;
    this.joy = null;
    if (this.paused) {
      this.pauseEl = h('div', { class: 'wc-dim' }, h('div', { class: 'wc-card' },
        h('div', { class: 'wc-title' }, t('paused')),
        h('div', { class: 'wc-small' }, this._name(this.c.level.tip)),
        h('button', { class: 'wc-btn', onclick: () => this.togglePause() }, t('resume')),
        h('button', { class: 'wc-btn alt', onclick: () => this.start(this.c.index) }, t('restart')),
        h('button', { class: 'wc-btn dark', onclick: () => this.showMap() }, t('levels'))));
      this.layer.append(this.pauseEl);
    } else if (this.pauseEl) this.pauseEl.remove();
  }

  _result() {
    const c = this.c;
    const n = c.index + 1;
    this.save.best = Math.max(this.save.best, c.delivered);
    this.save.stars[n] = Math.max(this.save.stars[n] || 0, c.stars);
    this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVELS.length, n + 1));
    const last = n === LEVELS.length;
    if (last) { this.save.finished += 1; this.save.summits += 1; }
    this.post({ type: 'save', save: this.save });
    this.sound.play('win');
    const got = [true, c.flakes.every((f) => f.got), c.pads.every((p) => !p.optional || p.done)];
    this.layer.append(h('div', { class: 'wc-dim' }, h('div', { class: 'wc-card' },
      h('div', { class: 'wc-title' }, t('done')),
      h('div', { class: 'wc-stars' }, [0, 1, 2].map((i) => h('span', { class: i < c.stars ? '' : 'off' }, '⭐'))),
      h('div', { class: 'wc-small' }, last ? t('trip') : t('win')),
      h('div', { class: 'wc-whys' }, got.map((ok, i) => h('div', { class: ok ? '' : 'off' }, `${ok ? '✅' : '▫️'} ${t(`star${i + 1}`)}`))),
      !last && h('button', { class: 'wc-btn', onclick: () => this.start(c.index + 1) }, t('next')),
      h('button', { class: 'wc-btn dark', onclick: () => this.start(c.index) }, t('again')),
      h('button', { class: 'wc-btn dark', onclick: () => this.showMap() }, t('levels')))));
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
    const view = this.view;
    for (const e of c.step(dt, this._input())) {
      switch (e.type) {
        case 'chop': if (e.me) this.sound.play(e.kind === 'crystal' ? 'ting' : e.kind === 'hole' ? 'splash' : 'chop'); view.sparks(e.x, e.y, e.kind === 'crystal' ? 'crystal' : e.kind === 'tree' ? 'wood' : 'ball'); view.fx.chips(e.x, e.y); break;
        case 'item':
          if (e.me) this.sound.play('log');
          for (let i = 0; i < Math.min(e.n, 3); i++) view.toss(e.item, { x: e.x, y: e.y }, e.actor, 1.4, 2.2);
          if (e.me && !this.said.pick) { this.said.pick = 1; this.voice.say('pickup'); }
          break;
        case 'give': if (e.from.isMe) this.sound.play('drop'); view.toss(e.item, e.from, { x: e.x, y: e.y - (e.item === 'ball' ? 3 : 0) }, 2.6, 0.9); break;
        case 'plant': this.sound.play('drop'); view.sparks(e.x, e.y, 'hay'); break;
        case 'ripe': this.sound.play('ting'); view.sparks(e.x, e.y, 'carrot'); break;
        case 'cooked': this.sound.play('ting'); view.sparks(e.x, e.y - 1.9, e.item); break;
        case 'built': { const p = c.pads.find((q) => q.id === e.id); view.cheer(e.x, e.y - 2); this.sound.play('built'); this.voice.say('charge'); this.hint(`${t('built')}: ${this._name(p)} ✨`, 3000); break; }
        case 'open': this.sound.play('ting'); break;
        case 'customer': this.sound.play('bell'); break;
        case 'served': this.sound.play('hire'); view.hearts(c.counter.x + (e.seat - 1) * 2.6, c.counter.y - 3.8); this.hint(t('served'), 1400); if (c.served % 5 === 1) this.voice.say('trick'); break;
        case 'follow': this.sound.play('bell'); view.hearts(e.x, e.y); break;
        case 'penned': this.sound.play('hire'); view.cheer(e.x, e.y); this.hint(`${t('penned')} ${num(e.n)}/${num(c.herd.list.length)}`, 1800); if (e.n % 3 === 1) this.voice.say('trick'); break;
        case 'grab': this.sound.play('drop'); break;
        case 'flake': this.sound.play('built'); view.fx.stars(e.x, e.y, 14); this.hint(`${t('flake')} ${num(e.n)}/${num(3)}`, 2600); break;
        case 'storm': this.sound.play('storm'); this.voice.say('near'); this.hint(t('storm'), 3800); break;
        case 'stormEnd': this.sound.play('stormEnd'); this.hint(t('stormEnd'), 2200); break;
        case 'gust': this.sound.play('storm'); this.hint(t('gust'), 1800); break;
        case 'hire': this.voice.say('charge'); break;
        case 'win': this.sound.play('gate'); this.voice.say('win'); view.cheer(c.me.x, c.me.y); this.joy = null; break;
        case 'done': this._result(); break;
        default: break;
      }
    }
    if (c.state === 'win' && Math.random() < dt * 5) view.cheer(c.me.x + (Math.random() - 0.5) * 12, c.me.y + (Math.random() - 0.5) * 8);
    this._set(this.coinEl, `🪙 ${num(c.coins)}`);
    this._set(this.bagEl, `🎒 ${num(c.me.bag.length)}/${num(c.bagMax)}`);
    this.barEl.style.width = `${Math.round(c.progress * 100)}%`;
    const goals = c.goals().map((q) => `${q.icon} ${num(q.have)}/${num(q.total)}`);
    goals.push(`❄️ ${num(c.flakes.filter((f) => f.got).length)}/${num(3)}`);
    const key = goals.join('|');
    if (key !== this.goalKey || !this.goalsEl.childElementCount) { this.goalKey = key; this.goalsEl.replaceChildren(...goals.map((x) => { const [a, b] = x.split(' ')[1].split('/'); return h('span', { class: a === b ? 'ok' : '' }, x); })); }
    for (const s of this.shop) {
      const cost = c.cost(s.k);
      this._set(s.price, cost === null ? '✓' : `🪙 ${num(cost)}`);
      s.btn.classList.toggle('can', cost !== null && c.coins >= cost);
      s.btn.classList.toggle('done', cost === null);
    }
    if (c.me.bag.length >= c.bagMax && !this.said.bring && c.time > 6) { this.said.bring = 1; this.hint(t('bring'), 3500); }
    if (c.me.cold < 0.35 && c.time - (this.said.warm || -99) > 30) { this.said.warm = c.time; this.hint(t('warm'), 3200); }
  }

  _set(el, text) { if (el.textContent !== text) el.textContent = text; }

  puff() {}

  // ---- drawing ------------------------------------------------------------------------------------------------------

  _draw(dt) {
    const g = this.g;
    const W = this.cw;
    const H = this.ch;
    const menu = this.mode === 'menu';
    const c = menu ? this.demo : this.c;
    if (!c) return;
    const still = this.paused ? 0 : dt;
    this.view.update(c, still);
    this.view.render();
    g.clearRect(0, 0, W, H);
    const theme = THEMES[c.level.theme];
    if (theme.aurora) drawAurora(g, W, H, this.clock);
    this._snow(g, W, H, theme, c.storm.on, c.gust, still);
    if (menu) return;
    if (c.me.cold < 0.45) { g.fillStyle = `rgba(60,110,200,${(0.45 - c.me.cold) * 0.45})`; g.fillRect(0, 0, W, H); }
    this.view.labels(c, this.u, num, (p) => this._name(p));
    const goal = c.state === 'play' ? c.plan(c.me) : null;
    if (goal && Math.hypot(goal.x - c.me.x, goal.y - c.me.y) > 3.2) {
      const to = c.route(c.me, goal);
      const [gx, gy] = this.view.screen(to.x, to.y, goal.kind === 'node' && goal.node.kind === 'tree' ? 4.6 : 2.6);
      const x = Math.max(this.u * 8, Math.min(W - this.u * 8, gx));
      const y = Math.max(this.u * 34, Math.min(H - this.u * 22, gy));
      drawArrow(g, x, y, this.u * 5.5, this.clock);
    }
    // joystick ring
    if (this.joy) {
      const r = this.cv.getBoundingClientRect();
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = this.u * 0.6;
      g.beginPath(); g.arc(this.joy.x0 - r.left, this.joy.y0 - r.top, this.u * 10, 0, 6.3); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.6)';
      g.beginPath(); g.arc(this.joy.x - r.left, this.joy.y - r.top, this.u * 3.6, 0, 6.3); g.fill();
    }
  }

  _snow(g, W, H, theme, storm, gust, dt) {
    const n = storm ? this.flakes.length : Math.min(this.flakes.length, theme.flakes);
    const side = (theme.wind ? 0.22 : 0.015) + (storm ? 0.25 : 0) + (gust.on ? gust.dir * 0.4 : 0);
    const fall = 0.05 + (storm ? 0.18 : 0) + (theme.wind ? 0.06 : 0);
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.strokeStyle = 'rgba(255,255,255,.55)';
    for (let i = 0; i < n; i++) {
      const f = this.flakes[i];
      f.y = (f.y + fall * f.s * dt) % 1;
      f.x = (f.x + side * f.s * dt + 1) % 1;
      const r = this.u * (0.18 + f.s * 0.28);
      if (Math.abs(side) > 0.2) { g.lineWidth = r; g.beginPath(); g.moveTo(f.x * W, f.y * H); g.lineTo(f.x * W - side * this.u * 7, f.y * H - fall * this.u * 9); g.stroke(); }
      else { g.beginPath(); g.arc(f.x * W, f.y * H, r, 0, 6.3); g.fill(); }
    }
    if (gust.on) { g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = this.u * 0.5; for (let i = 0; i < 8; i++) { const x = ((i * 0.37 + this.clock * gust.dir * 1.3) % 1 + 1) % 1 * W, y = ((i * 0.61) % 1) * H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + gust.dir * this.u * 10, y - this.u * 3, x + gust.dir * this.u * 20, y); g.stroke(); } }
    if (storm) { g.fillStyle = 'rgba(225,238,255,.16)'; g.fillRect(0, 0, W, H); }
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }

  /** Back button of the app: from a level to the level list, from the list to the menu. */
  back() {
    if (this.mode === 'play') { this.showMap(); return true; }
    if (this.layer.querySelector('.wc-mapcard')) { this.showMenu(); return true; }
    return false;
  }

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
    if (window.__gameBack === this._back) window.__gameBack = null;
  }
}

void UPGRADES;

const api = {
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    g._back = () => g.back();
    window.__gameBack = g._back;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.WinterCamp = api;
export default api;
