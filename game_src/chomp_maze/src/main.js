// «الأكول» — Chomp Maze. Entry: window.ChompMaze.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Our own look: Sunny, a round furry creature with ears and feet, collects cookies in a maze while four bouncy one-eyed balls
// chase; a cupcake makes them dizzy so Sunny can bump them home. Swipe (or arrows/WASD) to turn. 12 levels, easy mode for the
// youngest. 2D canvas, art and sound made in code. No network, no ads, no tracking.
import { Game as Maze, LEVELS, ITEMS, normalizeSave } from './sim.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { makeMazeView } from './view3d.js';

const S = {
  title: ['الأكول', 'Chomp Maze'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'], paused: ['استراحة', 'Paused'], resume: ['كمّل', 'Continue'], again: ['تاني', 'Again'],
  next: ['المرحلة الجاية', 'Next level'], level: ['المرحلة', 'Level'], portals: ['ادخل من الدوّامة تطلع من التانية!', 'Step into one swirl and pop out of the other!'], tray: ['صينية', 'Tray'],
  how: ['اسحب إصبعك عشان تغيّر الاتجاه — لِمّ كل البسكوت! الكب كيك بيدوّخ أبو عين', 'Swipe to turn: collect every cookie! A cupcake makes the one-eyed balls dizzy'],
  won: ['لمّيت كل البسكوت! 🎉', 'All cookies collected! 🎉'], lost: ['خلصت المحاولات.. جرّب تاني!', 'Out of tries.. try again!'], locked: ['خلّص المرحلة اللي قبلها', 'Finish the level before'],
  win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'], sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'], score: ['النقاط', 'Score'], ready: ['استعد!', 'Ready!'],
};
const I = makeI18n(S);

class Sound extends SynthBase {
  constructor() { super(); this.w = 0; }
  play(n, a) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (n) {
      case 'dot': this.w ^= 1; this.tone('square', this.w ? 420 : 330, t, 0.05, 0.035); break;
      case 'power': this.slide('sawtooth', 200, 800, t, 0.4, 0.08); break;
      case 'eatGhost': this.slide('square', 300, 1200, t, 0.25, 0.08); this.tone('triangle', hz(84 + (a || 1) * 2), t + 0.2, 0.2, 0.08); break;
      case 'caught': [0, -3, -6, -9, -12].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.12, 0.2, 0.1)); break;
      case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone('triangle', hz(72 + s), t + i * 0.1, 0.6, 0.14)); break;
      case 'lose': [0, -3, -7, -12].forEach((s, i) => this.tone('triangle', hz(64 + s), t + i * 0.2, 0.5, 0.12)); break;
      case 'tap': this.tone('sine', 640, t, 0.06, 0.08); break;
      default: break;
    }
  }
  setMode(on) { if (!on) { this.setBed(null); this.setTune(null); return; } this.setTune({ tempo: 132, beats: 16, wave: 'square', vol: 0.03, notes: [[0, 57, 1], [1, 60, 1], [2, 64, 1], [3, 60, 1], [4, 55, 1], [5, 59, 1], [6, 62, 1], [7, 59, 1], [8, 57, 1], [9, 60, 1], [10, 64, 1], [11, 69, 1], [12, 67, 1], [13, 64, 1], [14, 60, 2], [0, 33, 2], [4, 31, 2], [8, 33, 2], [12, 36, 2]] }); }
}

// one place for each level: name, wall (top, side), floor, sky and the little pictures that drift round the tray
const PLACES = [
  ['مخبز الحارة', 'The bakery', '#e8a04a', '#9a5a1e', '#3a2018', '#7a3a4a', '🥖🥐🍞'],
  ['غيطان الدلتا', 'Delta fields', '#5ac24a', '#2a7a24', '#14301a', '#2a6a5a', '🌽🌾🦆'],
  ['كورنيش النيل', 'Nile corniche', '#3ab8e8', '#1a6a9a', '#0c2440', '#2a5aa8', '⛵🐟🌊'],
  ['خان الخليلي', 'Khan El Khalili', '#d85ac8', '#8a2a7a', '#2a1030', '#5a2a6a', '🏮🌙⭐'],
  ['أهرامات الجيزة', 'Giza pyramids', '#f0c04a', '#a87a1a', '#3a2a10', '#e8905a', '🐪☀️🌴'],
  ['بحر إسكندرية', 'Alexandria sea', '#2ad0c0', '#127a72', '#08303a', '#1a7aa8', '🦀🐚🐬'],
  ['معابد الأقصر', 'Luxor temples', '#e87a4a', '#a0421e', '#30140c', '#8a4a3a', '🏺🦅🌞'],
  ['بيوت النوبة', 'Nubian village', '#4a8af0', '#1e4aa8', '#101a38', '#e87a5a', '🏠🌴🐊'],
  ['سواقي الفيوم', 'Fayoum wheels', '#8ac83a', '#4a7a14', '#1a2810', '#5a9ac8', '🦩💧🌿'],
  ['جبال سيناء', 'Sinai peaks', '#c89a7a', '#7a5238', '#1c1420', '#4a3a7a', '⛰️🌠🐐'],
  ['واحة سيوة', 'Siwa oasis', '#e8d06a', '#9a8220', '#2a220c', '#2a8a7a', '🌴🫒🐫'],
  ['ليلة المولد', 'Moulid night', '#ff6a8a', '#b0244a', '#1a0828', '#3a1a6a', '🎡🎈🍭'],
];
const placeName = (i) => PLACES[i][I.getLang() === 'en' ? 1 : 0];

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound(); this.sound.muted = !!this.save.muted;
    if (!document.getElementById('cm-style')) document.head.append(h('style', { id: 'cm-style' }, css('cm', '#3a6ae8', '#101840', '#ffe04a')));
    this.root = h('div', { class: 'cm-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.cv = h('canvas'); this.root.append(this.cv); this.g = this.cv.getContext('2d');
    // the 3D tray sits over the flat canvas (which keeps the touches); words and rings are drawn over it
    this.view = null;
    this.fx = h('canvas'); this.fx.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    this.root.append(this.fx);
    try { this.view = makeMazeView(this.root, this.fx); } catch (e) { this.view = null; this.fx.remove(); }
    this.layer = h('div', { class: 'cm-layer' }); this.root.append(this.layer);
    this.mode = 'menu'; this.clock = 0; this.drag = null;
    this._resize();
    this.ro = new ResizeObserver(() => this._resize()); this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { this.showMenu(); this._loop(); });
  }

  async _fonts() { try { const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }
  _resize() { const r = this.el.getBoundingClientRect(); this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight; this.dpr = Math.min(window.devicePixelRatio || 1, 1.5); this.cv.width = Math.round(this.cw * this.dpr); this.cv.height = Math.round(this.ch * this.dpr); this.u = Math.min(this.cw, this.ch) / 100; this.root.style.setProperty('--u', `${this.u}px`); }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    this.cv.addEventListener('pointerdown', (e) => { this.drag = { x: e.clientX, y: e.clientY }; this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener('pointermove', (e) => {
      if (!this.drag || this.mode !== 'play') return;
      const dx = e.clientX - this.drag.x; const dy = e.clientY - this.drag.y;
      if (Math.hypot(dx, dy) > this.u * 4) { this.game.setDir(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u')); this.drag = { x: e.clientX, y: e.clientY }; }
    });
    this.cv.addEventListener('pointerup', () => { this.drag = null; });
    this._onKey = (e) => { if (this.mode !== 'play') return; const m = { arrowleft: 'l', a: 'l', arrowright: 'r', d: 'r', arrowup: 'u', w: 'u', arrowdown: 'd', s: 'd' }[e.key.toLowerCase()]; if (m) { e.preventDefault(); this.game.setDir(m); } };
    window.addEventListener('keydown', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _clear() { this.layer.replaceChildren(); }
  _soundPill() { const pill = h('button', { class: 'cm-soundpill', onclick: () => this.sound.unlock() }, I.t('sound')); this.layer.append(pill); const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); }; tick(); }
  hint(text, ms = 3000) { if (!this.hintEl) return; this.hintEl.textContent = text; this.hintEl.classList.add('show'); clearTimeout(this._ht); this._ht = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), ms); }

  showMenu() {
    this.mode = 'menu'; this.game = new Maze({ level: 0 }); this._clear(); this.sound.setMode(false);
    const lvs = h('div', { class: 'cm-lvs' }, Array.from({ length: LEVELS }, (_, i) => { const lock = i + 1 > this.save.unlocked; const st = this.save.stars[i + 1] || 0; return h('button', { class: `cm-lv${lock ? ' lock' : ''}`, onclick: () => { if (lock) { this.hint(I.t('locked')); return; } this.sound.play('tap'); this.start(i); } }, h('i', {}, lock ? '🔒' : [...PLACES[i][6]][0]), h('span', {}, I.num(i + 1)), h('span', {}, '⭐'.repeat(st) || '·')); }));
    this.layer.append(h('div', { class: 'cm-dim' }, h('div', { class: 'cm-card' }, h('div', { class: 'cm-logo' }, '🍪 ', I.t('title')), h('div', { class: 'cm-small' }, I.t('how')), h('div', { class: 'cm-small' }, `🏆 ${I.t('score')}: ${I.num(this.save.best)}`), lvs, h('button', { class: 'cm-btn dark', onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this.hintEl = h('div', { class: 'cm-hint' }); this.layer.append(this.hintEl); this._soundPill();
  }

  start(i) {
    this.levelIdx = i;
    this.game = new Maze({ level: i, easy: this.age <= 5, seed: (Date.now() & 0xffff) + 1 });
    this.mode = 'play'; this.paused = false; this.ready = 1.4;
    this._clear(); this.sound.setMode(true);
    this.scoreEl = h('span', {}, ''); this.livesEl = h('span', {}, '');
    const back = h('button', { class: 'cm-round', 'aria-label': I.t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: 'cm-round', 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.layer.append(h('div', { class: 'cm-top' }, back, (this.levelEl = h('div', { class: 'cm-pill' }, `${I.t('level')} ${I.num(i + 1)}`)), h('div', { class: 'cm-pill' }, this.scoreEl), h('div', { class: 'cm-pill' }, this.livesEl), pause));
    this.hintEl = h('div', { class: 'cm-hint', style: 'top:calc(var(--u)*15)' }); this.layer.append(this.hintEl); this._soundPill(); this.hint(`${placeName(i)}: ${this.game.portals ? I.t('portals') : I.t('how')}`, 3500);
  }

  togglePause() { if (this.mode !== 'play') return; this.paused = !this.paused; if (this.paused) { this.pauseEl = h('div', { class: 'cm-dim' }, h('div', { class: 'cm-card' }, h('div', { class: 'cm-title' }, I.t('paused')), h('button', { class: 'cm-btn', onclick: () => this.togglePause() }, I.t('resume')), h('button', { class: 'cm-btn dark', onclick: () => this.start(this.levelIdx) }, I.t('again')), h('button', { class: 'cm-btn dark', onclick: () => this.showMenu() }, I.t('menu')))); this.layer.append(this.pauseEl); } else if (this.pauseEl) this.pauseEl.remove(); }

  _end(won) {
    const g = this.game; const lv = this.levelIdx + 1;
    if (won) { this.save.stars[lv] = Math.max(this.save.stars[lv] || 0, g.stars); this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVELS, lv + 1)); }
    this.save.best = Math.max(this.save.best, g.score);
    this.post({ type: 'save', save: this.save }); this.sound.play(won ? 'win' : 'lose');
    this.layer.append(h('div', { class: 'cm-dim' }, h('div', { class: 'cm-card' }, h('div', { class: 'cm-title' }, won ? I.t('won') : I.t('lost')), won ? h('div', { class: 'cm-stars' }, [1, 2, 3].map((s) => h('span', { class: s <= g.stars ? '' : 'off' }, '⭐'))) : null, h('div', { class: 'cm-pill' }, `${I.t('score')} ${I.num(g.score)}`),
      won && this.levelIdx < LEVELS - 1 ? h('button', { class: 'cm-btn', onclick: () => this.start(this.levelIdx + 1) }, I.t('next')) : null, h('button', { class: 'cm-btn alt', onclick: () => this.start(this.levelIdx) }, I.t('again')), h('button', { class: 'cm-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
  }

  _loop() { const frame = (now) => { if (!this.root.isConnected) return; const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt; if (this.mode === 'play' && !this.paused) this._update(dt); this._draw(); this.raf = requestAnimationFrame(frame); }; this.raf = requestAnimationFrame(frame); }

  _update(dt) {
    const g = this.game;
    if (this.ready > 0) { this.ready -= dt; return; }
    for (const e of g.step(dt)) {
      switch (e.type) {
        case 'dot': this.sound.play('dot'); break;
        case 'power': this.sound.play('power'); break;
        case 'eatGhost': this.sound.play('eatGhost', e.n); break;
        case 'round': this.sound.play('win'); this.ready = 2; this.hint(`${I.t('tray')} ${I.num(e.round)}/${I.num(g.rounds)} 🍪`, 2200); break;
        case 'item': { const it = ITEMS.find((x) => x.id === e.id); this.sound.play(e.id === 'freeze' ? 'power' : 'eatGhost', 2); this.hint(`${it.icon} ${I.getLang() === 'en' ? it.en : it.ar}`, 1400); break; }
        case 'itemOut': this.sound.play('tap'); break;
        case 'portal': this.sound.play('power'); break;
        case 'popped': this.sound.play('caught'); this.hint('🫧', 900); break;
        case 'caught': this.sound.play('caught'); this.ready = 1.2; break;
        case 'won': this._end(true); break;
        case 'lost': this._end(false); break;
        default: break;
      }
    }
    const buffs = ITEMS.filter((x) => g.buff[x.id] > 0).map((x) => x.icon).join('');
    const score = `⭐ ${I.num(g.score)} 🍪${I.num(g.round)}/${I.num(g.rounds)}${buffs ? ` ${buffs}` : ''}`; const lives = `🧡 ${I.num(Math.max(0, g.lives))}`;
    if (this.scoreEl.textContent !== score) this.scoreEl.textContent = score;
    if (this.livesEl.textContent !== lives) this.livesEl.textContent = lives;
  }

  _draw() {
    const c = this.g; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const W = this.cw; const H = this.ch;
    const place = PLACES[this.game ? this.game.level : 0];
    if (this.view && this.game) { this._draw3d(place); return; }
    if (this.view) this.fx.getContext('2d').clearRect(0, 0, this.fx.width, this.fx.height);
    const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, place[5]); bg.addColorStop(1, place[4]); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // pictures of the place drifting round the tray
    c.globalAlpha = 0.34; c.textAlign = 'center'; c.textBaseline = 'middle';
    const pics = [...place[6]].filter((x) => x.codePointAt(0) > 0x2000 && x !== '\ufe0f');
    for (let i = 0; i < 22; i++) {
      c.font = `${this.u * (6 + (i % 4) * 2)}px system-ui`;
      c.fillText(pics[i % pics.length], ((i * 0.618 + 0.04) % 1) * W + Math.sin(this.clock * 0.5 + i) * this.u * 3, ((i * 0.381 + this.clock * 0.008 * (1 + (i % 3))) % 1) * H);
    }
    c.globalAlpha = 1;
    const g = this.game; if (!g) return;
    const top = this.u * 18;
    const cell = Math.min(W / (g.w + 0.6), (H - top - this.u * 4) / g.h);
    const ox = (W - cell * g.w) / 2; const oy = top + ((H - top - this.u * 4) - cell * g.h) / 2;
    // the walls never change: painted once into their own picture (their glow is far too costly to repeat every frame)
    c.drawImage(this._walls(g, cell, ox, oy), 0, 0, W, H);
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      const ch = g.map[y][x];
      if (ch === '.') {
        const x0 = ox + (x + 0.5) * cell; const y0 = oy + (y + 0.5) * cell;
        c.fillStyle = '#e8b064'; c.beginPath(); c.arc(x0, y0, cell * 0.14, 0, 6.3); c.fill();
        c.fillStyle = '#6a3a1a'; c.beginPath(); c.arc(x0 - cell * 0.04, y0 - cell * 0.03, cell * 0.03, 0, 6.3); c.arc(x0 + cell * 0.05, y0 + cell * 0.04, cell * 0.03, 0, 6.3); c.fill();
      } else if (ch === 'o') { c.font = `${cell * 0.9}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🧁', ox + (x + 0.5) * cell, oy + (y + 0.55) * cell); }
    }
    // the treat on the floor, and the two portal rings
    if (g.portals && g.dots > 20) for (const q of g.portals) {
      const x = ox + (q.x + 0.5) * cell; const y = oy + (q.y + 0.5) * cell;
      for (let i = 0; i < 3; i++) { c.strokeStyle = ['#6af0ff', '#ff7ae0', '#ffe04a'][i]; c.lineWidth = cell * 0.1; c.beginPath(); c.arc(x, y, cell * (0.18 + i * 0.16), this.clock * (3 - i) + i, this.clock * (3 - i) + i + 4.4); c.stroke(); }
    }
    if (g.item && (g.item.t > 3 || Math.floor(this.clock * 6) % 2)) {
      const x = ox + (g.item.x + 0.5) * cell; const y = oy + (g.item.y + 0.5) * cell - Math.abs(Math.sin(this.clock * 4)) * cell * 0.25;
      c.fillStyle = 'rgba(255,240,160,.5)'; c.beginPath(); c.arc(x, y, cell * (0.7 + Math.sin(this.clock * 8) * 0.08), 0, 6.3); c.fill();
      c.font = `${cell * 1.05}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(ITEMS.find((x2) => x2.id === g.item.id).icon, x, y + cell * 0.05);
    }
    // ghosts
    for (const gh of g.ghosts) this._ghost(c, gh, ox, oy, cell, g);
    // Sunny: a round furry creature with ears, feet and two big eyes, looking where it walks
    const p = g.pm; const px = ox + (p.x + 0.5) * cell; const py = oy + (p.y + 0.5) * cell;
    if (g.buff.shield > 0 || g.buff.magnet > 0) { c.strokeStyle = g.buff.shield > 0 ? 'rgba(140,220,255,.9)' : 'rgba(255,110,140,.8)'; c.lineWidth = cell * 0.12; c.beginPath(); c.arc(px, py, cell * (0.78 + Math.sin(this.clock * 6) * 0.05), 0, 6.3); c.stroke(); }
    if (!(g.invuln > 0 && Math.floor(this.clock * 10) % 2)) this._sunny(c, px, py, cell * 0.5, p);
    if (this.ready > 0) { c.fillStyle = '#ffe04a'; c.font = `900 ${cell * 1.2}px Tajawal, system-ui`; c.textAlign = 'center'; c.fillText(I.t('ready'), W / 2, oy + g.h * cell * 0.55); }
  }

  _draw3d(place) {
    const g = this.game; const W = this.cw; const H = this.ch;
    const top = this.u * 18;
    const cell = Math.min(W / (g.w + 0.6), (H - top - this.u * 4) / g.h);
    const ox = (W - cell * g.w) / 2; const oy = top + ((H - top - this.u * 4) - cell * g.h) / 2;
    const size = `${W}x${H}x${this.dpr}`;
    if (size !== this._size3d) { this._size3d = size; this.view.resize(W, H, this.dpr); this.fx.width = Math.round(W * this.dpr); this.fx.height = Math.round(H * this.dpr); }
    this.view.draw(g, { W, H, ox, oy, cell, clock: this.clock, place });
    const c = this.fx.getContext('2d'); c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (g.item && (g.item.t > 3 || Math.floor(this.clock * 6) % 2)) {
      const x = ox + (g.item.x + 0.5) * cell; const y = oy + (g.item.y + 0.2) * cell - Math.abs(Math.sin(this.clock * 4)) * cell * 0.25;
      c.fillStyle = 'rgba(255,240,160,.55)'; c.beginPath(); c.arc(x, y, cell * (0.75 + Math.sin(this.clock * 8) * 0.08), 0, 6.3); c.fill();
      c.font = `${cell * 1.1}px system-ui`; c.fillStyle = '#000'; c.fillText(ITEMS.find((x2) => x2.id === g.item.id).icon, x, y + cell * 0.05);
    }
    const p = g.pm; const px = ox + (p.x + 0.5) * cell; const py = oy + (p.y + 0.5) * cell;
    // a soft light under Sunny so the child never loses them
    c.strokeStyle = 'rgba(255,236,120,.85)'; c.lineWidth = cell * 0.08; c.beginPath(); c.ellipse(px, py + cell * 0.08, cell * 0.62, cell * 0.4, 0, 0, 6.3); c.stroke();
    if (g.buff.shield > 0 || g.buff.magnet > 0) { c.strokeStyle = g.buff.shield > 0 ? 'rgba(140,220,255,.9)' : 'rgba(255,110,140,.8)'; c.lineWidth = cell * 0.12; c.beginPath(); c.arc(px, py - cell * 0.25, cell * (0.82 + Math.sin(this.clock * 6) * 0.05), 0, 6.3); c.stroke(); }
    if (this.ready > 0) { c.font = `900 ${cell * 1.6}px Tajawal, system-ui`; c.lineWidth = cell * 0.3; c.strokeStyle = '#5a2408'; c.strokeText(I.t('ready'), W / 2, oy + g.h * cell * 0.55); c.fillStyle = '#ffe04a'; c.fillText(I.t('ready'), W / 2, oy + g.h * cell * 0.55); }
  }

  _walls(g, cell, ox, oy) {
    const key = `${g.level}|${this.cv.width}x${this.cv.height}|${cell}`;
    if (key === this._wallKey) return this._wallCv;
    const cv = this._wallCv || (this._wallCv = document.createElement('canvas'));
    cv.width = this.cv.width; cv.height = this.cv.height; this._wallKey = key;
    const c = cv.getContext('2d'); c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const [, , top, side, floor] = PLACES[g.level];
    // the tray the maze is baked in
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(ox - cell * 0.35, oy - cell * 0.05, g.w * cell + cell * 0.7, g.h * cell + cell * 0.7, cell * 0.6); c.fill();
    c.fillStyle = floor; c.beginPath(); c.roundRect(ox - cell * 0.35, oy - cell * 0.35, g.w * cell + cell * 0.7, g.h * cell + cell * 0.7, cell * 0.6); c.fill();
    c.strokeStyle = top; c.lineWidth = Math.max(2, cell * 0.14); c.stroke();
    // walls that stand up from the floor: a soft shadow, the side face, then the lit top; neighbours join into one run
    const wall = (x, y) => y >= 0 && y < g.h && x >= 0 && x < g.w && g.map[y][x] === '#';
    const layer = (fill, dy, pad) => {
      c.fillStyle = fill;
      for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
        if (!wall(x, y)) continue;
        const x0 = ox + x * cell + cell * pad; const y0 = oy + y * cell + cell * (pad + dy); const w = cell * (1 - 2 * pad);
        c.beginPath(); c.roundRect(x0, y0, w, w, cell * 0.26); c.fill();
        if (wall(x + 1, y)) c.fillRect(x0 + w / 2, y0, cell, w);
        if (wall(x, y + 1)) c.fillRect(x0, y0 + w / 2, w, cell);
      }
    };
    layer('rgba(0,0,0,.35)', 0.22, 0.14);
    layer(side, 0.06, 0.14);
    layer(top, -0.12, 0.14);
    c.fillStyle = 'rgba(255,255,255,.28)';
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      if (wall(x, y) && !wall(x, y - 1)) { c.beginPath(); c.roundRect(ox + x * cell + cell * 0.24, oy + y * cell + cell * 0.1, cell * 0.52, cell * 0.1, cell * 0.05); c.fill(); }
      if (g.map[y][x] === '-') { c.fillStyle = '#ff9ad0'; c.fillRect(ox + x * cell, oy + y * cell + cell * 0.4, cell, cell * 0.2); c.fillStyle = 'rgba(255,255,255,.28)'; }
    }
    return cv;
  }

  _sunny(c, x, y, r, p) {
    const dot = (dx, dy, rad, col) => { c.fillStyle = col; c.beginPath(); c.arc(x + dx * r, y + dy * r, rad * r, 0, 6.3); c.fill(); };
    const d = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[p.dir] || [0, 0];
    const step = p.moving ? Math.sin(this.clock * 14) * 0.16 : 0;
    dot(-0.45, 0.82 + step, 0.28, '#c8561a'); dot(0.45, 0.82 - step, 0.28, '#c8561a');
    dot(-0.68, -0.72, 0.36, '#ff8a2a'); dot(0.68, -0.72, 0.36, '#ff8a2a'); dot(-0.68, -0.72, 0.17, '#ffd0a0'); dot(0.68, -0.72, 0.17, '#ffd0a0');
    dot(0, 0, 1, '#ff8a2a'); dot(d[0] * 0.15, 0.35 + d[1] * 0.1, 0.55, '#ffd9a8');
    for (const side of [-0.36, 0.36]) { dot(side + d[0] * 0.14, -0.22 + d[1] * 0.14, 0.26, '#ffffff'); dot(side + d[0] * 0.24, -0.22 + d[1] * 0.24, 0.13, '#241408'); }
    const open = p.moving ? Math.abs(Math.sin(this.clock * 12)) : 0.25;
    c.fillStyle = '#7a2410'; c.beginPath(); c.ellipse(x + d[0] * r * 0.2, y + r * (0.34 + d[1] * 0.1), r * 0.2, r * (0.06 + open * 0.16), 0, 0, 6.3); c.fill();
  }

  _ghost(c, gh, ox, oy, cell, g) {
    // the chasers: bouncy one-eyed balls with a little antenna; a ball that was bumped floats home as its eye only
    const x = ox + (gh.x + 0.5) * cell; const r = cell * 0.4;
    const y = oy + (gh.y + 0.5) * cell - Math.abs(Math.sin(this.clock * 7 + gh.scatter[0] + gh.scatter[1])) * cell * 0.08;
    const scared = g.scared > 0 && !gh.eaten && gh.mode !== 'house';
    const flash = scared && g.scared < 2 && Math.floor(this.clock * 8) % 2;
    const d = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[gh.dir] || [0, 0];
    if (gh.mode !== 'eyes') {
      const col = scared ? (flash ? '#ffffff' : '#9aa0b8') : gh.color;
      c.strokeStyle = col; c.lineWidth = r * 0.14; c.beginPath(); c.moveTo(x, y - r * 0.8); c.lineTo(x + r * 0.2, y - r * 1.3); c.stroke();
      c.fillStyle = col; c.beginPath(); c.arc(x + r * 0.2, y - r * 1.3, r * 0.18, 0, 6.3); c.arc(x, y, r, 0, 6.3); c.fill();
    }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - r * 0.1, r * 0.52, 0, 6.3); c.fill();
    if (scared) { c.strokeStyle = '#4a3a8a'; c.lineWidth = r * 0.12; c.beginPath(); for (let a = 0; a < 12; a += 0.4) c.lineTo(x + Math.cos(a) * a * r * 0.032, y - r * 0.1 + Math.sin(a) * a * r * 0.032); c.stroke(); return; }
    c.fillStyle = '#1a1a3a'; c.beginPath(); c.arc(x + d[0] * r * 0.2, y - r * 0.1 + d[1] * r * 0.2, r * 0.24, 0, 6.3); c.fill();
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }
  dispose() { cancelAnimationFrame(this.raf); this.sound.dispose(); if (this.ro) this.ro.disconnect(); document.removeEventListener('visibilitychange', this._onVis); window.removeEventListener('keydown', this._onKey); this.root.remove(); }
}

const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.ChompMaze = api;
export default api;
