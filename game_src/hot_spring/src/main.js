// «ينابيع القرية» — Hot Spring Village. Entry: window.HotSpring.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A cozy management game: restore the hot spring of a snowy mountain village. Walk (drag) to the slicing mill, pick up ginger
// slices from its tray into a stack on your back, carry them to the spring to keep the water hot, and help frozen visitors thaw.
// Grateful guests leave coins; coins buy a tea house, a bigger pack, a faster mill, a second mill, more seats and a helper fox.
// Every few warmed guests light a lantern; all ten lanterns lit = the valley is warm. 3D valley seen from above (view.js), art and sound made in code.
// No network, no links, nothing is lost for good.
import { Village, SPRING, LANTERNS, UPGRADES, TRAY_MAX, normalizeSave, siteCfg, SITES, ROAD, isOpen, timesWarmed } from './sim.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num } from './i18n.js';
import { h, css } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';
import { View, THEMES } from './view.js';

const SPRING_CLIPS = { go: 2, trick: 2, pickup: 2, charge: 2, win: 2 };

const CSS = css('hs', '#e0803a', '#a8431f', '#ffe08a') + `
.hs-road{display:grid;grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*24),1fr));gap:calc(var(--u)*1.6);width:100%;max-height:44vh;overflow-y:auto;padding:calc(var(--u)*1);touch-action:pan-y}
.hs-lv{border:0;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*.8);font:900 calc(var(--u)*3.6)/1.25 Tajawal,system-ui,sans-serif;color:#fff;cursor:pointer;min-height:calc(var(--u)*17);box-shadow:0 calc(var(--u)*.7) 0 rgba(0,0,0,.28);text-shadow:0 1px 2px rgba(0,0,0,.5)}
.hs-lv i{display:block;font-style:normal;font-size:calc(var(--u)*4.4)}
.hs-lv.on{outline:calc(var(--u)*.9) solid #fff}
.hs-lv.off{filter:grayscale(.85) brightness(.8)}
.hs-slice{display:inline-block;width:calc(var(--u)*3.6);height:calc(var(--u)*3.6);border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff3b8,#f2c250 65%,#c98a2a);border:calc(var(--u)*.35) solid #fff}
.hs-heat{justify-content:center!important;display:flex;gap:calc(var(--u)*1.2);align-items:center;font-size:calc(var(--u)*4.6);direction:ltr}
.hs-heat .hs-bar{max-width:calc(var(--u)*34);flex:0 1 calc(var(--u)*34)}
.hs-heat .hs-bar b{background:linear-gradient(90deg,#6ad8ff,#ffd070,#ff7a3a)}
.hs-root{background:#9fc6e8}
`;

const UP_KEY = { teahouse: 'teahouse', stack: 'stack1', stack2: 'stack2', speed: 'speed', mill2: 'mill2', seats: 'seats', seats2: 'seats2', helper: 'helper' };

/** A colour part way between two '#rrggbb' colours. */
function mix(a, b, k) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), f = Math.max(0, Math.min(1, k));
  const at = (s) => Math.round(((A >> s) & 255) + (((B >> s) & 255) - ((A >> s) & 255)) * f);
  return `rgb(${at(16)},${at(8)},${at(0)})`;
}
const fmtTime = (s) => `${'‎'}${num(Math.floor(s / 60))}:${num(String(Math.floor(s % 60)).padStart(2, '0'))}`;

class Game {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.girl = config.gender === 'girl';
    this.save = normalizeSave(config.save);
    this.selSite = this.save.site; // 'cleopatra', or 'bir' when Bir Sigam is unlocked (Phase 2G)
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: SPRING_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('hs-style')) document.head.append(h('style', { id: 'hs-style' }, CSS));
    this.root = h('div', { class: 'hs-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.stage = h('div', { style: 'position:absolute;inset:0' });
    this.root.append(this.stage);
    this.layer = h('div', { class: 'hs-layer' });
    this.root.append(this.layer);
    this.mode = 'menu';
    this.clock = 0;
    this.keys = new Set();
    this.joy = null;
    this.flakes = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() }));
    this.sparks = [];
    this.fx = [];
    this.c = null;
    this._demo();
    this.cw = 800; this.ch = 600;
    this._site('cleopatra');
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { if (!this.root.isConnected) return; this.showMenu(); this._loop(); });
  }

  async _fonts() {
    try {
      const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' });
      await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _demo() {
    this.demo = new Village({ seed: 21 });
    this.demo.lit = 5;
    this.demo.thawed = 0;
    this.demo.teahouse = true;
    this.demo.up = UPGRADES.length;
    this.demo.me.x = 8; this.demo.me.y = 36;
  }

  _resize() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${Math.min(this.u, 6.2)}px`);
    this.view.resize(this.cw, this.ch);
  }

  /** Build the 3D valley of a site (once per visit to it). */
  _site(id) {
    if (this.view && this.view.cfg.id === id) return;
    if (this.view) this.view.dispose();
    this.view = new View(this.stage, siteCfg(id), { girl: this.girl });
    this.cv = this.view.canvas;
    this._bindCanvas();
    this.view.resize(this.cw, this.ch);
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this._onKey = (e) => { if (e.type === 'keydown') this.keys.add(e.key.toLowerCase()); else this.keys.delete(e.key.toLowerCase()); };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _bindCanvas() {
    this.cv.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'play') return;
      this.cv.setPointerCapture(e.pointerId);
      this.joy = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY };
    });
    this.cv.addEventListener('pointermove', (e) => { if (this.joy && this.joy.id === e.pointerId) { this.joy.x = e.clientX; this.joy.y = e.clientY; } });
    const up = (e) => { if (this.joy && this.joy.id === e.pointerId) this.joy = null; };
    this.cv.addEventListener('pointerup', up);
    this.cv.addEventListener('pointercancel', up);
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
    const pill = h('button', { class: 'hs-soundpill', onclick: () => this.sound.unlock() }, t('sound'));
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
    this.paused = false;
    this.c = null;
    this._clear();
    this._demo();
    this._site(this.selSite);
    this.view.d.follow(SPRING.x + 2, SPRING.y + 3);
    this.sound.setMode('menu');
    const bt = this.selSite === 'bir' ? this.save.bestTimeBir : this.selSite === 'cleopatra' ? this.save.bestTime : 0;
    const best = bt ? `🏆 ${t('best')}: ${fmtTime(bt)}` : '';
    const locked = h('div', { class: 'hs-small' });
    const road = h('div', { class: 'hs-road' }, ...ROAD.map((id, i) => {
      const site = SITES[id];
      const open = isOpen(this.save, id);
      const done = timesWarmed(this.save, id) > 0;
      return h('button', { class: `hs-lv${id === this.selSite ? ' on' : ''}${open ? '' : ' off'}`, style: `background:linear-gradient(${THEMES[site.theme].card.join(',')})`, onclick: () => {
        this.sound.play('tap');
        if (!open) { locked.textContent = getLang() === 'en' ? `Warm ${SITES[ROAD[i - 1]].en} first` : `دفّي ${SITES[ROAD[i - 1]].ar} الأول`; return; }
        this.selSite = id; this.showMenu();
      } }, h('i', {}, `${open ? (done ? '⭐' : THEMES[site.theme].ico) : '🔒'} ${num(i + 1)}`), h('span', {}, getLang() === 'en' ? site.en : site.ar));
    }));
    this.layer.append(h('div', { class: 'hs-dim' }, h('div', { class: 'hs-card' },
      h('div', { class: 'hs-logo' }, '♨️ ', t('title')),
      h('div', { class: 'hs-small' }, t('goal')),
      h('div', { class: 'hs-small' }, t('how')),
      best ? h('div', { class: 'hs-small' }, best) : null,
      road,
      locked,
      h('button', { class: 'hs-btn', onclick: () => { this.sound.play('tap'); this.start(); } }, t('play')),
      h('button', { class: 'hs-btn dark', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
    this._soundPill();
  }

  start(site = this.selSite) {
    if (!isOpen(this.save, site)) site = 'cleopatra';
    this.selSite = site;
    this.voice.say('go');
    this.c = new Village({ easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1, site });
    this.mode = 'play';
    this.paused = false;
    this.fx = [];
    this.sparks = [];
    this._site(site);
    this.view.d.follow(this.c.me.x, this.c.me.y);
    this._clear();
    this.sound.setMode('play');
    this.coinEl = h('span', {}, '🪙 0');
    this.stackEl = h('span', {}, '');
    this.lampEl = h('span', {}, `🏮 0/${num(this.c.cfg.lanternAt.length)}`);
    this.heatBar = h('b', { style: 'width:60%' });
    const back = h('button', { class: 'hs-round', 'aria-label': t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: 'hs-round', 'aria-label': t('paused'), onclick: () => this.togglePause() }, '⏸');
    const sl = h('span', { class: 'hs-slice' });
    const top = h('div', { class: 'hs-top' }, back, h('div', { class: 'hs-pill' }, this.coinEl), h('div', { class: 'hs-pill' }, sl, this.stackEl), h('div', { class: 'hs-pill' }, this.lampEl), pause);
    const top2 = h('div', { class: 'hs-top hs-heat', style: 'top:calc(var(--u)*15.5)' }, h('span', {}, '❄️'), h('div', { class: 'hs-bar' }, this.heatBar), h('span', {}, '♨️'));
    this.hintEl = h('div', { class: 'hs-hint', style: 'top:calc(var(--u)*23)' });
    this.layer.append(top, top2, this.hintEl);
    this._soundPill();
    this.hint(this.c.site === 'cleopatra' ? t('mill') : `${getLang() === 'en' ? 'Welcome to' : 'أهلًا بيك في'} ${getLang() === 'en' ? this.c.cfg.en : this.c.cfg.ar}`, 5000);
    this.said = {};
  }

  togglePause() {
    if (this.mode !== 'play') return;
    this.paused = !this.paused;
    if (this.paused) {
      this.pauseEl = h('div', { class: 'hs-dim' }, h('div', { class: 'hs-card' },
        h('div', { class: 'hs-title' }, t('paused')),
        h('button', { class: 'hs-btn', onclick: () => this.togglePause() }, t('resume')),
        h('button', { class: 'hs-btn dark', onclick: () => this.showMenu() }, t('menu'))));
      this.layer.append(this.pauseEl);
    } else if (this.pauseEl) this.pauseEl.remove();
  }

  _result() {
    const c = this.c;
    const secs = Math.round(c.time);
    if (c.site === 'bir') {
      this.save.bestTimeBir = this.save.bestTimeBir ? Math.min(this.save.bestTimeBir, secs) : secs;
      this.save.finishedBir += 1;
    } else if (c.site === 'cleopatra') {
      this.save.bestTime = this.save.bestTime ? Math.min(this.save.bestTime, secs) : secs;
      this.save.finishedCleopatra += 1;
    } else this.save.won[c.site] = (this.save.won[c.site] || 0) + 1;
    this.save.site = c.site;
    this.save.guests += c.thawed;
    this.save = normalizeSave(this.save);
    this.post({ type: 'save', save: this.save });
    this.sound.play('win');
    this.voice.say('win');
    const next = ROAD[ROAD.indexOf(c.site) + 1];
    const name = getLang() === 'en' ? c.cfg.en : c.cfg.ar;
    this.layer.append(h('div', { class: 'hs-dim' }, h('div', { class: 'hs-card' },
      h('div', { class: 'hs-title' }, '🏮 ', name),
      h('div', { class: 'hs-small' }, c.site === 'bir' ? t('doneTextBir') : t('doneText')),
      h('div', { class: 'hs-pill' }, `😊 ${t('guests')}: ${num(c.thawed)}`),
      h('div', { class: 'hs-pill' }, `⏱️ ${t('time')}: ${fmtTime(secs)}`),
      h('div', { class: 'hs-small' }, t('win')),
      next ? h('button', { class: 'hs-btn', onclick: () => { this._clear(); this.start(next); } }, `${getLang() === 'en' ? 'Next:' : 'اللي بعده:'} ${getLang() === 'en' ? SITES[next].en : SITES[next].ar}`) : null,
      h('button', { class: 'hs-btn', onclick: () => { this._clear(); this.start(c.site); } }, t('again')),
      h('button', { class: 'hs-btn dark', onclick: () => this.showMenu() }, t('menu')))));
  }

  // ---- loop ---------------------------------------------------------------------------------------------------------

  _loop() {
    const frame = (now) => {
      if (!this.root.isConnected) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.clock += dt;
      if (this.mode === 'play' && !this.paused) this._update(dt);
      else if (this.mode === 'menu') { this.demo.heat = 0.85; this.demo.step(dt); this._particles(this.demo, dt); }
      this._draw();
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  _target(c) {
    const u = c.nextUpgrade;
    if (u && c.coins >= u.cost) return { x: u.x, y: u.y };
    const me = c.me;
    if (me.stack >= Math.min(c.stackMax, 4) || (me.stack > 0 && c.heat < 0.5)) return { x: SPRING.x, y: SPRING.y + SPRING.r + 1 };
    if (c.piles.length) {
      let best = null; let bd = 1e9;
      for (const p of c.piles) { const d = Math.hypot(p.x - me.x, p.y - me.y); if (d < bd) { bd = d; best = p; } }
      if (bd < 14 && (me.stack >= 1 || c.heat > 0.5)) return best;
    }
    if (me.stack < c.stackMax) {
      let best = c.mills[0]; let bt = -9;
      for (const m of c.mills) { const sc = m.tray - Math.hypot(m.pad.x - me.x, m.pad.y - me.y) * 0.12; if (sc > bt) { bt = sc; best = m; } }
      return best.pad;
    }
    return { x: SPRING.x, y: SPRING.y + SPRING.r + 1 };
  }

  _update(dt) {
    const c = this.c;
    for (const e of c.step(dt, this._input())) {
      switch (e.type) {
        case 'cut': if (Math.hypot(e.x - c.me.x, e.y - c.me.y) < 14) this.sound.play('cut'); break;
        case 'pick': this.sound.play('pick'); break;
        case 'drop': this.sound.play('drop'); this.fx.push({ x: e.x, y: e.y - 1.2, text: '♨️', t: 0, life: 0.8 }); this._burst(SPRING.x, SPRING.y, 2); break;
        case 'splash': this.sound.play('splash'); break;
        case 'arrive': this.sound.play('arrive'); if (!this.said.guest) { this.said.guest = 1; this.hint(t('guestIn'), 3000); } break;
        case 'thaw': this.sound.play('thaw'); this.voice.say('trick'); this.fx.push({ x: e.x, y: e.y - 1.8, text: '😊', t: 0, life: 1.2 }); this._burst(e.x, e.y, 6); break;
        case 'coin': this.sound.play('coin'); this.voice.say('pickup'); this.fx.push({ x: e.x, y: e.y - 1, text: `+${num(e.n)}`, t: 0, life: 1 }); break;
        case 'tea': this.sound.play('tea'); this.voice.say('charge'); this.fx.push({ x: e.x, y: e.y - 1.6, text: '🍵', t: 0, life: 1 }); break;
        case 'buy': this.sound.play('buy'); this.voice.say('charge'); this.hint(`${t('bought')}: ${t(UP_KEY[e.id])}`, 3200); this.fx.push({ x: e.x, y: e.y - 1.5, text: '✨', t: 0, life: 1.2 }); this._burst(e.x, e.y, 10); break;
        case 'lantern': this.sound.play('lantern'); this.voice.say('charge'); this.hint(t('lantern'), 3200); this._burst(LANTERNS[e.i].x, LANTERNS[e.i].y, 8); break;
        case 'glow': this.sound.play('glow'); this.hint(t('glow'), 4000); break;
        case 'done': this._result(); break;
        default: break;
      }
    }
    this._particles(c, dt);
    const u = c.nextUpgrade;
    this.coinEl.textContent = `🪙 ${num(c.coins)}`;
    this.stackEl.textContent = `${num(c.me.stack)}/${num(c.stackMax)}`;
    this.lampEl.textContent = `🏮 ${num(c.lit)}/${num(c.cfg.lanternAt.length)}`;
    this.heatBar.style.width = `${Math.round(c.heat * 100)}%`;
    if (c.heat < 0.28 && c.me.stack === 0 && !this.said.cool) { this.said.cool = 1; this.hint(t('cooling'), 3500); setTimeout(() => { this.said.cool = 0; }, 30000); }
    if (c.me.stack >= Math.min(c.stackMax, 4) && !this.said.spring && c.heat < 0.9) { this.said.spring = 1; this.hint(t('toSpring'), 3500); setTimeout(() => { this.said.spring = 0; }, 20000); }
    if (c.piles.length && c.piles[0].t > 4 && !this.said.coins && c.coinsTotal === 0) { this.said.coins = 1; this.hint(t('coins'), 3500); }
    if (u && c.coins >= u.cost && !this.said['pad' + c.up]) { this.said['pad' + c.up] = 1; this.hint(`${u.ico} ${t('pad')}`, 3500); }
    this.view.d.follow(c.me.x, c.me.y + 1, Math.min(1, dt * 5));
  }

  _burst(x, y, n) {
    for (let i = 0; i < n; i++) this.sparks.push({ x: x + (Math.random() - 0.5) * 1.5, y: y - 0.6, vx: (Math.random() - 0.5) * 3, vy: -1.5 - Math.random() * 2, t: 0, life: 0.7 + Math.random() * 0.5, c: ['#ffe08a', '#fff', '#ffb36a'][i % 3] });
  }

  _particles(c, dt) {
    for (const p of this.sparks) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 4 * dt; }
    this.sparks = this.sparks.filter((p) => p.t < p.life);
    if (c.state !== 'play' && Math.random() < dt * 14) this.sparks.push({ x: 4 + Math.random() * 48, y: 36, vx: (Math.random() - 0.5) * 0.6, vy: -2.2 - Math.random() * 1.5, t: 0, life: 3.4, c: '#ffcf70', lift: 1 });
    for (const p of this.sparks) if (p.lift) p.vy -= 3.9 * dt;
    for (const f of this.fx) f.t += dt;
    this.fx = this.fx.filter((f) => f.t < f.life);
  }

  // ---- drawing ------------------------------------------------------------------------------------------------------

  /** Words and signs on the flat layer above the 3D view, pinned to a place in the valley. */
  _txt(text, x, y, up, size, fill = '#fff', stroke = 'rgba(60,30,10,.9)') {
    const g = this.view.d.g;
    const [sx, sy] = this.view.d.screen(x, y, up);
    g.font = `900 ${size}px Tajawal, system-ui, sans-serif`;
    g.textAlign = 'center';
    g.lineWidth = size * 0.22; g.strokeStyle = stroke; g.lineJoin = 'round';
    g.strokeText(text, sx, sy); g.fillStyle = fill; g.fillText(text, sx, sy);
  }

  _draw() {
    const menu = this.mode === 'menu' || !this.c;
    const c = menu ? this.demo : this.c;
    this._site(c.site);
    const d = this.view.d;
    const g = d.g;
    const look = THEMES[c.cfg.theme];
    const bir = !look.snow;
    const W = this.cw;
    const H = this.ch;
    const u = this.u;
    const dt = Math.min(0.05, this.clock - (this.drawn ?? this.clock));
    this.drawn = this.clock;
    this.view.update(c, this.clock, this.paused ? 0 : dt, menu);
    d.render();
    g.clearRect(0, 0, W, H);
    // the site is dusky and cold until the lanterns are lit
    const lit = c.lit / c.cfg.lanternAt.length;
    const dusk = 0.2 * (1 - lit);
    g.fillStyle = bir ? `rgba(120,62,18,${dusk * 0.6})` : `rgba(38,58,130,${dusk * 0.6})`;
    g.fillRect(0, 0, W, H);
    if (look.night) { g.fillStyle = `rgba(20,28,90,${0.3 - lit * 0.14})`; g.fillRect(0, 0, W, H); }
    LANTERNS.forEach((l, i) => {
      if (i >= c.lit) return;
      const [x, y] = d.screen(l.x + 0.66, l.y, 1.9);
      const r = u * (13 + Math.sin(this.clock * 3 + i));
      if (x < -r || x > W + r || y < -r || y > H + r) return;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,160,60,.34)'); gr.addColorStop(1, 'rgba(255,170,70,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
    });
    if (c.state !== 'play') { g.fillStyle = `rgba(255,214,120,${Math.min(0.28, (c.glowT || 0) * 0.1)})`; g.fillRect(0, 0, W, H); }

    const up = c.nextUpgrade;
    if (!menu && up && c.state === 'play') {
      this._txt(up.ico, up.x, up.y, 1, u * 8, '#fff', 'rgba(40,20,0,.6)');
      this._txt(t(UP_KEY[up.id]), up.x, up.y - 1.6, 2.2, u * 3.8);
      this._txt(`🪙 ${num(up.cost)}`, up.x, up.y + 2.6, 0.2, u * 4.4, c.coins >= up.cost ? '#c8ffd8' : '#ffe9a0');
    }
    for (const m of c.mills) if (m.tray >= TRAY_MAX) this._txt('✓', m.pad.x, m.pad.y, 1.8, u * 5, '#fff', 'rgba(20,90,40,.9)');
    for (const q of c.guests) if (q.state === 'wait' && q.frost > 0.5) this._txt('❄️', q.x, q.y, 3.2 + Math.sin(this.clock * 3 + q.id) * 0.1, u * 3.6, '#fff', 'rgba(40,90,150,.8)');
    // how warm the water is: a ring of colour round the pool
    const ring = (from, to, col, width) => {
      g.strokeStyle = col; g.lineWidth = width; g.lineCap = 'round'; g.beginPath();
      for (let a = from, first = true; a <= to + 0.001; a += 0.1, first = false) { const [x, y] = d.screen(SPRING.x + Math.cos(a) * (SPRING.r + 1.35), SPRING.y + Math.sin(a) * (SPRING.r + 1.35), 0.2); if (first) g.moveTo(x, y); else g.lineTo(x, y); }
      g.stroke();
    };
    if (!menu) {
      ring(0, 6.3, 'rgba(255,255,255,.45)', u * 1.3);
      if (c.heat > 0.02) ring(-Math.PI / 2, -Math.PI / 2 + c.heat * 6.283, mix('#4ab8ff', '#ff7a2a', c.heat), u * 1.1);
      this._txt('♨️', SPRING.x, SPRING.y + SPRING.r + 1.4, 0.3, u * 5, '#fff', 'rgba(30,60,90,.7)');
    }
    // arrow toward what to do next
    if (this.mode === 'play' && !this.paused && c.state === 'play') this._arrow(g, c);
    for (const f of this.fx) {
      const k = f.t / f.life;
      g.globalAlpha = 1 - k * k;
      this._txt(f.text, f.x, f.y, 2 + k * 2, u * 4.4);
    }
    g.globalAlpha = 1;
    for (const p of this.sparks) {
      const [x, y] = d.screen(p.x, p.y + 0.6, p.lift ? 1 : 1.4);
      g.globalAlpha = Math.max(0, 1 - p.t / p.life);
      g.fillStyle = p.c;
      g.beginPath(); g.arc(x, y, u * (p.lift ? 0.9 : 0.6), 0, 6.3); g.fill();
    }
    g.globalAlpha = 1;
    // falling snow at Cleopatra's Spring; golden dust motes drifting up at Bir Sigam
    g.fillStyle = bir ? 'rgba(216,164,80,.55)' : 'rgba(255,255,255,.85)';
    for (const f of this.flakes) {
      f.y = bir ? (f.y - (0.02 + f.s * 0.02) * 0.016 + 1) % 1 : (f.y + (0.045 + f.s * 0.04) * 0.016) % 1;
      f.x = (f.x + 0.0003 * f.s + 1) % 1;
      g.beginPath(); g.arc(f.x * W, f.y * H, u * (0.25 + f.s * 0.25), 0, 6.3); g.fill();
    }
    if (this.joy && this.mode === 'play') {
      const r = this.cv.getBoundingClientRect();
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = u * 0.6;
      g.beginPath(); g.arc(this.joy.x0 - r.left, this.joy.y0 - r.top, u * 9, 0, 6.3); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)';
      g.beginPath(); g.arc(this.joy.x - r.left, this.joy.y - r.top, u * 3.2, 0, 6.3); g.fill();
    }
  }

  _arrow(g, c) {
    const tg = this._target(c);
    const me = c.me;
    if (Math.hypot(tg.x - me.x, tg.y - me.y) < 4) return;
    const u = this.u;
    const [x, y] = this.view.d.screen(tg.x, tg.y, 3.2);
    const px = Math.max(u * 7, Math.min(this.cw - u * 7, x));
    const py = Math.max(u * 30, Math.min(this.ch - u * 10, y)) - Math.abs(Math.sin(this.clock * 4.5)) * u * 2.4;
    g.save(); g.translate(px, py);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-u * 3.6, -u * 4); g.lineTo(-u * 1.4, -u * 4); g.lineTo(-u * 1.4, -u * 7.6); g.lineTo(u * 1.4, -u * 7.6); g.lineTo(u * 1.4, -u * 4); g.lineTo(u * 3.6, -u * 4); g.closePath();
    g.fillStyle = '#ffd23a'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = u * 0.7; g.lineJoin = 'round'; g.stroke(); g.restore();
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }

  dispose() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this._ht);
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.ro) this.ro.disconnect();
    this.view.dispose();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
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
window.HotSpring = api;
export default api;
