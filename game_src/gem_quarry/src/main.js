// «محاجر أسوان» — Aswan Quarries. Entry: window.GemQuarry.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Noutta the jerboa digs down through the quarry: the child taps a place and she digs there. Fifteen quarries, five halls
// each, every quarry with its own job to solve and its own sky, stone, light and animals. Rules live in sim.js.
import { makeQuarryView } from './view3d.js';
import { makeFlatView } from './view2d.js';
import { Quarry, LEVELS, HALLS, W, T, normalizeSave, recordWin, museumEntries, chapterOf } from './sim.js';
import { THEMES } from './themes.js';
import { Sound } from './audio.js';
import { h, css, makeI18n } from '../../cozy_kit/ui.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const CLIPS = { go: 2, near: 1, win: 2 };

const S = {
  title: ['محاجر أسوان', 'Aswan Quarries'], sub: ['مغامرة نُطّة تحت الأرض', "Noutta's underground adventure"],
  play: ['يلا نحفر', 'Let’s dig'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'],
  how: ['دوس على أي مكان ونُطّة تحفر لحد هناك. اجمع الجواهر وافتح باب كل صالة!', 'Tap any place and Noutta digs her way there. Collect gems and open every hall door!'],
  levels: ['اختار محجر', 'Choose a quarry'], level: ['محجر', 'Quarry'], resume: ['كمّل', 'Resume'], restart: ['من الأول', 'Restart'], map: ['المراحل', 'Levels'],
  paused: ['استراحة', 'Paused'], won: ['شطوووووور!', 'Well done!'], won_f: ['شطووووورة!', 'Well done!'], next: ['المحجر اللي بعده', 'Next quarry'], again: ['العب تاني', 'Play again'],
  gems: ['جواهر', 'Gems'], friends: ['خنافس دهب', 'Golden beetles'], sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
  museum: ['كتاب المتحف', 'Museum book'], museumSub: ['كل محجر تخلّصه بيبقى معرض في المتحف!', 'Every quarry you finish becomes a museum exhibit!'],
  museumLocked: ['خلّص المحجر ده عشان تفتح المعرض', 'Finish this quarry to open its exhibit'],
  hall: ['صالة', 'Hall'], doorOpen: ['الباب اتفتح! انزل', 'The door is open! Go down'], chest: ['افتح صندوق الكنز!', 'Open the treasure chest!'],
  pickPerk: ['اختار هدية لنُطّة', 'Choose a present for Noutta'],
  speed: ['فاس أسرع', 'Faster pick'], legs: ['رجلين أسرع', 'Quicker feet'], magnet: ['مغناطيس جواهر', 'Gem magnet'], power: ['فاس دهب', 'Golden pick'],
  wrong_empty: ['هات حجر الأول', 'Bring a stone first'], wrong_full: ['المكان ده مليان', 'This slot is full'], wrong_order: ['الدور على رقم', 'Next comes number'], wrong_locked: ['لسه في حاجة ناقصة', 'Something is still missing'],
  blocked: ['مش هينفع من هنا', 'No way through there'],
  j_gems: ['اجمع الجواهر عشان الباب يفتح', 'Collect gems to open the door'],
  j_vein: ['كسّر الكريستال الكبير: دوس عليه كذا مرة', 'Break the giant crystals: tap again and again'],
  j_keys: ['شيل الحجر الملوّن وحطّه في مكانه تحت', 'Carry each coloured stone to a slot below'],
  j_water: ['احفر طريق للمية لحد الساقية', 'Dig a path so the water reaches the wheel'],
  j_friends: ['افتح الأقفاص وحرّر الخنافس', 'Open the cages and free the beetles'],
  j_mirrors: ['لفّ المرايات لحد ما النور يوصل للعين', 'Turn the mirrors until the light reaches the orb'],
  j_blast: ['دوس على البرميل يفرقع الصخر الأسود', 'Tap a barrel to blast the black rock'],
  j_crush: ['احفر تحت الصخرة تقع على الحجر المنوّر', 'Dig under a boulder so it drops on the geode'],
  j_rain: ['الجواهر بتنزل من فوق! الحقها', 'Gems are falling from above! Catch them'],
  j_lanterns: ['نوّر كل الفوانيس', 'Light every lantern'],
  j_lava: ['وصّل المية للحمم عشان تبرد', 'Lead the water to the lava to cool it'],
  j_numbers: ['حط الحجارة بالترتيب: ١ وبعدين ٢ وبعدين ٣', 'Place the stones in order: 1, then 2, then 3'],
  j_pipes: ['ادخل الحلقة الزرقا توصل للأوضة المستخبية', 'Step into the blue ring to reach the hidden room'],
};
const I = makeI18n(S);
const JOB_ICON = { gems: '💎', vein: '⛏️', keys: '🟦', water: '💧', friends: '🪲', mirrors: '🪞', blast: '🧨', crush: '🪨', rain: '🌠', lanterns: '🏮', lava: '🌋', numbers: '🔢', pipes: '🌀' };
const PERK_ICON = { speed: '⚡', legs: '👟', magnet: '🧲', power: '⛏️' };
const CHIP = { [T.SOIL]: 'soil', [T.SAND]: 'soil', [T.HARD]: 'hard', [T.BOULDER]: 'hard', [T.BLACK]: 'rock' };

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl'); this.girl = config.gender === 'girl';
    this.save = normalizeSave(config.save);
    this.easy = Number(config.age) > 0 && Number(config.age) <= 4;
    this.base = config.base || './';
    this.sound = new Sound(); this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: I.getLang(), girl: this.girl, clips: CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('gq-style')) document.head.append(h('style', { id: 'gq-style' }, css('gq', '#9a4be0', '#5a1fa8', '#ffe27a') + STYLE));
    this.root = h('div', { class: 'gq-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.cv = h('canvas', { class: 'gq-fx' }); this.root.append(this.cv);
    // the quarry in 3D under the effects layer; a phone without WebGL gets a flat drawing of the same grid
    try { this.view = makeQuarryView(this.root, this.cv); } catch (e) { this.view = makeFlatView(this.root, this.cv); }
    this.g = this.cv.getContext('2d');
    this.layer = h('div', { class: 'gq-layer' }); this.root.append(this.layer);
    this.mode = 'menu'; this.clock = 0; this.fx = []; this.shake = 0; this.flash = 0;
    this._resize();
    this.ro = new ResizeObserver(() => this._resize()); this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this._fonts().then(() => { if (this.dead) return; this.showMenu(); this._loop(); });
  }

  async _fonts() { try { const ff = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([ff.load().then((x) => document.fonts.add(x)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }

  _resize() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.cv.width = Math.round(this.cw * this.dpr); this.cv.height = Math.round(this.ch * this.dpr);
    this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${Math.min(this.u, 6.2)}px`);
    this.root.classList.toggle('land', this.cw > this.ch * 1.15);
    this.view.resize(this.cw, this.ch, this.dpr);
  }

  _bind() {
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    const at = (e) => { const r = this.cv.getBoundingClientRect(); return this.view.pick(e.clientX - r.left, e.clientY - r.top); };
    this.cv.addEventListener('pointerdown', (e) => { this.down = true; const c = at(e); this.lastCell = c && c.join(); if (c) this._tap(c[0], c[1], true); });
    this.cv.addEventListener('pointermove', (e) => { if (!this.down) return; const c = at(e); if (c && c.join() !== this.lastCell) { this.lastCell = c.join(); this._tap(c[0], c[1], false); } });
    this._up = () => { this.down = false; };
    window.addEventListener('pointerup', this._up); window.addEventListener('pointercancel', this._up);
    this._onKey = (e) => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code];
      if (d && this.mode === 'play') { e.preventDefault(); this._tap(this.q.hero.x + d[0], this.q.hero.y + d[1], true); }
    };
    window.addEventListener('keydown', this._onKey);
    this._onVis = () => { if (document.hidden) { this.sound.suspend(); if (this.mode === 'play') this.pauseGame(); } else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _tap(x, y, fresh) {
    if (this.mode !== 'play' || this.q.choices) return;
    if (this.q.tap(x, y)) {
      if (fresh) { this.sound.play('tap'); this.fx.push({ kind: 'ring', cx: x, cy: y, t: 0, life: 0.5 }); }
    } else if (fresh && this.q.inside(x, y)) { this.sound.play('no'); this._puff(x, y, '#b8b0a8', 6); }
  }

  _hint(text, time = 2600) { const e = this.hintEl; if (!e) return; e.textContent = text; e.classList.add('show'); clearTimeout(this._ht); this._ht = setTimeout(() => e.classList.remove('show'), time); }

  _soundPill() {
    const pill = h('button', { class: 'gq-soundpill', onclick: () => this.sound.unlock() }, I.t('sound')); this.layer.append(pill);
    const tick = () => { if (!pill.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); };
    tick();
  }

  // ---- screens --------------------------------------------------------------------------------------------------
  _clear() { this.layer.replaceChildren(); this.hud = null; this.hintEl = null; this.overlay = null; this.fx = []; clearTimeout(this._ht); clearTimeout(this._bt); }

  /** The quarry shown behind the menus: the furthest one the child has opened. */
  _backdrop() {
    const id = this.save.unlocked;
    this.q = new Quarry({ level: id, easy: true }); this.level = id; this.view.setLevel(this.q, THEMES[id - 1]);
  }

  showMenu() {
    this.mode = 'menu'; this._clear(); this.sound.setMode(false); this._backdrop();
    this.layer.append(h('div', { class: 'gq-dim soft' }, h('div', { class: 'gq-card menu' },
      h('div', { class: 'gq-logo' }, '💎 ', I.t('title')),
      h('div', { class: 'gq-ribbon' }, I.t('sub')),
      h('div', { class: 'gq-small' }, I.t('how')),
      h('button', { class: 'gq-btn', onclick: () => { this.sound.play('tap'); this.showMap(); } }, I.t('play')),
      h('button', { class: 'gq-btn dark', onclick: () => { this.sound.play('tap'); this.showMuseum(); } }, '🏛️ ', I.t('museum')),
      h('button', { class: 'gq-btn dark', onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this._soundPill();
  }

  showMap() {
    this.mode = 'map'; this._clear(); this.sound.setMode(false);
    if (!this.q || this.q.state !== 'play') this._backdrop();
    const grid = h('div', { class: 'gq-lvs' });
    for (const L of LEVELS) {
      const open = L.id <= this.save.unlocked; const st = this.save.stars[L.id] || 0; const th = THEMES[L.id - 1];
      grid.append(h('button', { class: `gq-lv${open ? '' : ' lock'}${chapterOf(L) === 'tura' ? ' tura' : ''}`, disabled: !open, 'aria-label': `${I.t('level')} ${L.id}`, style: open ? `background:linear-gradient(180deg,${th.sky[0]} 0%,${th.sky[1]} 48%,${th.soil} 50%,${th.back} 100%)` : '', onclick: () => { this.sound.play('tap'); this.startLevel(L.id); } },
        h('i', {}, open ? `${JOB_ICON[L.jobs[0]]} ${I.num(L.id)}` : '🔒'), h('span', { class: 'gq-ln' }, I.getLang() === 'en' ? L.en : L.ar), h('span', { class: 'gq-st' }, open ? '★'.repeat(st) + '☆'.repeat(3 - st) : '')));
    }
    this.layer.append(h('div', { class: 'gq-dim' }, h('div', { class: 'gq-card wide' },
      h('div', { class: 'gq-title' }, I.t('levels')), grid, h('button', { class: 'gq-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
    this._soundPill();
  }

  /** Museum book: one exhibit per quarry, derived from the save. Read-only. */
  showMuseum() {
    this.mode = 'museum'; this._clear(); this.sound.setMode(false);
    const en = I.getLang() === 'en';
    const cards = museumEntries(this.save).map((e) => {
      const nm = en ? e.en : e.ar; const alt = en ? e.ar : e.en;
      if (!e.complete) return h('div', { class: 'gq-exhibit lock' }, h('div', { class: 'ic' }, '🔒'), h('div', { class: 'nm' }, nm), h('div', { class: 'alt' }, alt), h('div', { class: 'fact' }, I.t('museumLocked')));
      return h('div', { class: `gq-exhibit${e.chapter === 'tura' ? ' tura' : ''}` }, h('div', { class: 'ic' }, e.icon), h('div', { class: 'nm' }, nm), h('div', { class: 'alt' }, alt), h('div', { class: 'fact' }, en ? e.fact[1] : e.fact[0]), h('div', { class: 'meta' }, '⭐'.repeat(e.stars)));
    });
    this.layer.append(h('div', { class: 'gq-dim' }, h('div', { class: 'gq-card wide' },
      h('div', { class: 'gq-title' }, '🏛️ ', I.t('museum')), h('div', { class: 'gq-small' }, I.t('museumSub')),
      h('div', { class: 'gq-museum' }, cards),
      h('button', { class: 'gq-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
    this._soundPill();
  }

  startLevel(id) {
    this._clear();
    this.level = id; this.q = new Quarry({ level: id, easy: this.easy });
    this.view.setLevel(this.q, THEMES[id - 1]);
    this.voice.say('go'); this.mode = 'play'; this.endT = 0; this.hall = 0; this.combo = 0; this.comboT = 0; this.perkWait = 0; this.idle = 0;
    this.sound.setMode(true);
    const menu = h('button', { class: 'gq-round', 'aria-label': I.t('menu'), onclick: () => this.pauseGame() }, '☰');
    this.gemEl = h('span', {}, ''); this.gemBar = h('b', {}); this.jobEl = h('span', {}, ''); this.scarEl = h('span', {}, ''); this.dots = h('div', { class: 'gq-dots' }, ...Array.from({ length: HALLS }, () => h('u', {})));
    this.gemPill = h('div', { class: 'gq-pill gems' }, '💎 ', this.gemEl, h('em', {}, this.gemBar));
    this.jobPill = h('button', { class: 'gq-pill job', onclick: () => this._tellJob() }, this.jobEl);
    this.hud = h('div', { class: 'gq-hud' },
      h('div', { class: 'gq-top2' }, menu, this.gemPill, this.jobPill, h('div', { class: 'gq-pill' }, '🪲 ', this.scarEl)),
      this.dots);
    this.hintEl = h('div', { class: 'gq-hint' }, '');
    const L = this.q.cfg;
    const banner = h('div', { class: 'gq-intro' }, h('div', { class: 'gq-ribbon' }, `${I.t('level')} ${I.num(id)} · ${I.getLang() === 'en' ? L.en : L.ar}`));
    this.layer.append(this.hud, this.hintEl, banner);
    this._bt = setTimeout(() => { banner.remove(); this._tellJob(); }, 2400);
    this._soundPill();
    this._hud();
  }

  _tellJob() {
    if (!this.q || this.mode !== 'play') return;
    const q = this.q;
    if (q.hall < q.hallDone) this._hint(I.t('doorOpen'));
    else if (q.hall === HALLS - 1 && q.ready(q.hall)) this._hint(`🎁 ${I.t('chest')}`, 3600);
    else this._hint(`${JOB_ICON[q.halls[q.hall].job]} ${I.t(`j_${q.halls[q.hall].job}`)}`, 4200);
  }

  _hud() {
    const q = this.q; const o = q.objective(); const here = q.hall;
    const got = here < q.hallDone ? q.quota : q.got;
    this.gemEl.textContent = `${I.num(got)}/${I.num(q.quota)}`;
    this.gemBar.style.width = `${Math.min(100, (got / q.quota) * 100)}%`;
    this.gemPill.classList.toggle('full', got >= q.quota);
    const txt = o.total ? `${JOB_ICON[o.job]} ${I.num(o.done)}/${I.num(o.total)}` : JOB_ICON[o.job];
    if (this.jobEl.textContent !== txt) this.jobEl.textContent = txt;
    this.jobPill.classList.toggle('full', o.total > 0 && o.done >= o.total);
    this.jobPill.setAttribute('aria-label', I.t(`j_${o.job}`));
    this.scarEl.textContent = `${I.num(q.scarabs)}/${I.num(3)}`;
    [...this.dots.children].forEach((d, i) => { d.className = i < q.hallDone ? 'done' : i === here ? 'now' : ''; });
  }

  pauseGame() {
    if (this.mode !== 'play') return;
    this.mode = 'pause'; this.sound.suspend();
    this.overlay = h('div', { class: 'gq-dim' }, h('div', { class: 'gq-card' }, h('div', { class: 'gq-title' }, I.t('paused')),
      h('button', { class: 'gq-btn', onclick: () => { this.overlay.remove(); this.overlay = null; this.mode = 'play'; this.sound.resume(); } }, I.t('resume')),
      h('button', { class: 'gq-btn alt', onclick: () => { this.sound.resume(); this.startLevel(this.level); } }, I.t('restart')),
      h('button', { class: 'gq-btn dark', onclick: () => { this.sound.resume(); this.q.state = 'left'; this.showMap(); } }, I.t('map')),
      h('button', { class: 'gq-btn dark', onclick: () => this.post({ type: 'exit' }) }, I.t('exit'))));
    this.layer.append(this.overlay);
  }

  _perks() {
    const q = this.q;
    this.overlay = h('div', { class: 'gq-dim soft' }, h('div', { class: 'gq-card' }, h('div', { class: 'gq-title' }, I.t('pickPerk')),
      h('div', { class: 'gq-perks' }, ...q.choices.map((k) => h('button', { class: 'gq-perk', 'aria-label': I.t(k), onclick: () => { if (!q.choosePerk(k)) return; this.sound.play('buy'); this.overlay.remove(); this.overlay = null; this._burst(q.hero.x, q.hero.y, '#ffe27a', 22); this._hud(); } }, h('i', {}, PERK_ICON[k]), h('span', {}, I.t(k)))))));
    this.layer.append(this.overlay);
  }

  _won() {
    const stars = this.q.stars();
    this.save = recordWin(this.save, this.level, stars); this.post({ type: 'save', save: this.save });
    this.sound.play('win'); this.voice.say('win'); this.endT = 0.0001; this.confetti();
    this.result = stars;
  }

  _showResult(stars) {
    this.mode = 'result'; const q = this.q; const en = I.getLang() === 'en';
    const e = museumEntries(this.save)[this.level - 1];
    const starEl = h('div', { class: 'gq-stars' }, ...[0, 1, 2].map((i) => h('span', { class: i < stars ? '' : 'off' }, '⭐')));
    this.layer.append(h('div', { class: 'gq-dim' }, h('div', { class: 'gq-card' },
      h('div', { class: 'gq-title' }, I.t(this.girl ? 'won_f' : 'won')), starEl,
      h('div', { class: 'gq-pill' }, `💎 ${I.t('gems')}: ${I.num(q.total)}`),
      h('div', { class: 'gq-pill' }, `🪲 ${I.t('friends')}: ${I.num(q.scarabs)}/${I.num(3)}`),
      h('div', { class: 'gq-small' }, `${e.icon} ${en ? e.fact[1] : e.fact[0]}`),
      this.level < LEVELS.length ? h('button', { class: 'gq-btn', onclick: () => this.startLevel(this.level + 1) }, I.t('next')) : null,
      h('button', { class: 'gq-btn alt', onclick: () => this.startLevel(this.level) }, I.t('again')),
      h('button', { class: 'gq-btn dark', onclick: () => this.showMap() }, I.t('map')))));
  }

  // ---- effects --------------------------------------------------------------------------------------------------
  _push(f) { if (this.fx.length < 320) this.fx.push(f); }
  _puff(cx, cy, color, n) { for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; this._push({ kind: 'dust', cx: cx + Math.cos(a) * 0.15, cy: cy + Math.sin(a) * 0.15, vx: Math.cos(a) * (0.5 + Math.random()), vy: Math.sin(a) * (0.5 + Math.random()) - 0.2, col: color, t: 0, life: 0.55, r: 0.14 + Math.random() * 0.12 }); } }
  _chunks(cx, cy, color, n, force = 1) { for (let i = 0; i < n; i++) this._push({ kind: 'chunk', cx, cy, vx: (Math.random() - 0.5) * 4 * force, vy: (-1.5 - Math.random() * 3) * force, col: color, t: 0, life: 0.7, r: 0.07 + Math.random() * 0.1, spin: Math.random() * 12 - 6 }); }
  _burst(cx, cy, color, n) { for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + Math.random(); const v = 1.5 + Math.random() * 3; this._push({ kind: 'star', cx, cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, col: color, t: 0, life: 0.65, r: 0.1 + Math.random() * 0.12 }); } }
  _text(cx, cy, text, color = '#fff') { this._push({ kind: 'text', cx, cy, text, col: color, t: 0, life: 1.1 }); }
  confetti() { for (let i = 0; i < 110; i++) this._push({ kind: 'conf', x: this.cw * (0.15 + Math.random() * 0.7), y: this.ch * 0.3, vx: (Math.random() - 0.5) * 380, vy: -160 - Math.random() * 260, col: ['#ffe27a', '#d6a8ff', '#9dffb0', '#ff8a6a', '#7ad0ff'][i % 5], r: 3 + (i % 3) * 1.4, t: 0, life: 2.8, spin: Math.random() * 9 }); }

  _event(e) {
    const q = this.q; const th = THEMES[this.level - 1];
    const colorOf = (t) => (CHIP[t] === 'hard' ? th.hard : CHIP[t] === 'rock' ? '#3a2a58' : t === T.GEM || t === T.VEIN || t === T.GEODE ? th.gem : th.soil);
    switch (e.type) {
      case 'hit': this.sound.play('dig'); this._chunks(e.x, e.y, colorOf(e.cell), 5, 0.6); this.shake = Math.max(this.shake, 0.12); break;
      case 'break': this.sound.play(e.cell === T.SOIL || e.cell === T.SAND ? 'dig' : 'drop'); this._chunks(e.x, e.y, colorOf(e.cell), 8); this._puff(e.x, e.y, th.soil, 7); break;
      case 'gem': {
        this.combo = this.comboT > 0 ? Math.min(12, this.combo + 1) : 0; this.comboT = 2.2;
        this.sound.play('gem', this.combo); this._burst(e.x, e.y, th.gem, 8 + e.n * 2); this._text(e.x, e.y, `+${I.num(e.n)}`, '#ffe27a');
        this._push({ kind: 'fly', cx: e.x, cy: e.y, col: th.gem, t: 0, life: 0.65 });
        break;
      }
      case 'job': this.sound.play('buy'); this._text(e.x, e.y - 0.6, '✔', '#9dffb0'); this._burst(e.x, e.y, '#9dffb0', 14); this._hud(); break;
      case 'scarab': this.sound.play('coin'); this._burst(e.x, e.y, '#ffd020', 22); this._text(e.x, e.y, '🪲', '#ffe27a'); break;
      case 'free': this.sound.play('coin'); this._burst(e.x, e.y, '#ffffff', 16); this._text(e.x, e.y, '💚'); break;
      case 'light': this.sound.play('light'); this._burst(e.x, e.y, '#ffb040', 20); break;
      case 'beam': this.sound.play('win'); this._burst(e.x, e.y, '#ffe070', 30); this.flash = 0.35; break;
      case 'rotate': this.sound.play('tap'); break;
      case 'pick': this.sound.play('drop'); this._puff(e.x, e.y, th.soil, 6); break;
      case 'place': this.sound.play('drop'); this.shake = 0.25; this._burst(e.x, e.y, '#ffd23a', 16); break;
      case 'push': this.sound.play('drop'); this._puff(e.x, e.y, th.soil, 8); break;
      case 'land': if (e.cell === T.BOULDER) { this.sound.play('drop'); this.shake = Math.max(this.shake, 0.4); this._puff(e.x, e.y + 0.4, th.soil, 12); } break;
      case 'geode': this.sound.play('boom'); this.shake = 0.5; this._burst(e.x, e.y, '#6af0ff', 34); break;
      case 'fuse': this.sound.play('warn'); break;
      case 'boom': this.sound.play('boom'); this.shake = 1; this.flash = 0.6; this._chunks(e.x, e.y, '#ffb040', 20, 1.6); this._burst(e.x, e.y, '#ff8a20', 30); this._puff(e.x, e.y, '#c8b8a8', 22); this.voice.say('near'); break;
      case 'barrel': this._puff(e.x, e.y, '#fff0c0', 10); break;
      case 'water': if (Math.random() < 0.4) this.sound.play('splash'); this._puff(e.x, e.y, '#8ae0ff', 3); break;
      case 'wheel': this.sound.play('win'); this._burst(e.x, e.y, '#6affd0', 30); break;
      case 'cool': this.sound.play('splash'); this._puff(e.x, e.y, '#ffffff', 26); break;
      case 'portal': this.sound.play('light'); this._burst(q.hero.x, q.hero.y, '#3ac8ff', 20); break;
      case 'open': this.sound.play('horn'); this.shake = 0.6; this._burst(e.x, e.y, '#ffe27a', 36); this._hint(I.t('doorOpen')); break;
      case 'unlock': this.sound.play('horn'); this._burst(e.x, e.y, '#ffe27a', 30); this._hint(`🎁 ${I.t('chest')}`, 3600); break;
      case 'wrong': this.sound.play('no'); this._hint(e.why === 'order' ? `${I.t('wrong_order')} ${I.num(e.next)}` : I.t(`wrong_${e.why}`)); break;
      case 'blocked': this.sound.play('no'); this._hint(I.t('blocked')); break;
      case 'perk': this.perkWait = 0.9; break;
      case 'won': this._won(); break;
      default: break;
    }
  }

  // ---- loop -----------------------------------------------------------------------------------------------------
  _loop() {
    const frame = (now) => {
      if (this.dead || !this.root.isConnected) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now; this.clock += dt;
      if (this.mode === 'play') this._update(dt);
      else if (this.endT > 0) { this.endT += dt; if (this.endT > 2 && this.result !== undefined) { const r = this.result; this.result = undefined; this.endT = 0; this._showResult(r); } }
      this._draw(dt);
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  _update(dt) {
    const q = this.q;
    if (this.perkWait > 0) { this.perkWait -= dt; if (this.perkWait <= 0 && q.choices && !this.overlay) this._perks(); }
    for (const e of q.step(dt)) { this._event(e); if (this.q !== q) return; }
    // the gift cards appear after the door has had its moment
    if (q.choices && this.perkWait <= 0 && !this.overlay && this.mode === 'play') this._perks();
    this.comboT -= dt;
    if (q.hall !== this.hall) { this.hall = q.hall; this._hint(`${I.t('hall')} ${I.num(this.hall + 1)} · ${JOB_ICON[q.halls[this.hall].job]} ${I.t(`j_${q.halls[this.hall].job}`)}`, 4200); }
    this.idle = q.goal === null ? this.idle + dt : 0;
    if (this.idle > 11) { this.idle = 0; this._tellJob(); }
    if (this.mode === 'play') this._hud();
  }

  // ---- the effects layer ----------------------------------------------------------------------------------------
  _draw(dt) {
    const g = this.g; const q = this.q; if (!q) return;
    this.shake = Math.max(0, this.shake - dt * 2.4); this.flash = Math.max(0, this.flash - dt * 2.2);
    const playing = this.mode === 'play' || this.mode === 'pause' || this.mode === 'result' || this.endT > 0;
    const inset = this.hud ? this.hud.offsetHeight : 0;
    this.view.draw(q, this.clock, this.mode === 'pause' ? 0 : dt, this.shake, inset);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, this.cw, this.ch);
    const P = (x, y) => this.view.project(x, y);
    const [ax] = P(0, q.hero.y); const [bx] = P(1, q.hero.y); const s = Math.abs(bx - ax) || 30;
    this.cell = s;
    this._air(g, s);
    if (playing) {
      // twinkles on the gems
      const glints = this.view.glints();
      for (let i = 0; i < glints.length; i++) {
        const c = glints[i]; const ph = (this.clock * 0.55 + ((c * 0.618) % 1)) % 1;
        if (ph > 0.22) continue;
        const [x, y] = P(q.X(c) + (((c * 37) % 7) - 3) * 0.07, q.Y(c) - 0.1); this._spark(g, x, y, s * 0.2 * Math.sin((ph / 0.22) * Math.PI), '#ffffff');
      }
      // the way she is going
      if (q.goal !== null && this.mode === 'play') {
        if (this._pathKey !== `${q.goal}|${q.v}|${q.hero.x}|${q.hero.y}`) { this._pathKey = `${q.goal}|${q.v}|${q.hero.x}|${q.hero.y}`; this._path = q.path(q.goal) || []; }
        g.fillStyle = 'rgba(255,255,255,.7)';
        for (const c of this._path.slice(0, -1)) { const [x, y] = P(q.X(c), q.Y(c)); g.beginPath(); g.arc(x, y, s * 0.07, 0, 6.3); g.fill(); }
        const [x, y] = P(q.X(q.goal), q.Y(q.goal)); const r = s * (0.48 + Math.sin(this.clock * 8) * 0.04);
        g.strokeStyle = '#fff6a0'; g.lineWidth = Math.max(2, s * 0.08); g.setLineDash([s * 0.22, s * 0.16]); g.lineDashOffset = -this.clock * s; g.strokeRect(x - r, y - r, r * 2, r * 2); g.setLineDash([]);
      }
      // the stone she carries
      if (q.carry) {
        const [x, y] = P(q.hero.x, q.hero.y - 0.95); const r = s * 0.3;
        g.fillStyle = ['#e0603a', '#2f90c0', '#d89400', '#5a9a3a'][q.carry % 4]; g.strokeStyle = '#fff'; g.lineWidth = s * 0.07;
        g.beginPath(); g.roundRect(x - r, y - r, r * 2, r * 2, r * 0.35); g.fill(); g.stroke();
        g.fillStyle = '#fff'; g.font = `900 ${s * 0.4}px Tajawal, system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.halls[q.hall].job === 'numbers' ? I.num(q.carry) : '◆', x, y + s * 0.03);
      }
      // a finger shows what to do at the very start
      if (this.mode === 'play' && this.level === 1 && q.hallDone === 0 && q.total === 0 && this.view.glints().length) {
        const c = this.view.glints().find((i) => q.Y(i) > q.hero.y) ?? this.view.glints()[0];
        const [x, y] = P(q.X(c), q.Y(c)); g.font = `${s * 0.9}px system-ui`; g.textAlign = 'center'; g.fillText('👆', x, y + s * 1.1 + Math.sin(this.clock * 5) * s * 0.15);
      }
    }
    this._fxDraw(g, s, P, dt);
    this._vignette(g, q, P, s);
    if (this.flash > 0) { g.fillStyle = `rgba(255,238,200,${this.flash * 0.6})`; g.fillRect(0, 0, this.cw, this.ch); }
  }

  _vignette(g, q, P, s) {
    const th = THEMES[this.level - 1]; const dark = th.sunI < 1;
    if (dark && this.mode !== 'menu') {
      const [x, y] = P(q.hero.x, q.hero.y);
      const gr = g.createRadialGradient(x, y, s * 2.4, x, y, s * 9);
      gr.addColorStop(0, 'rgba(4,4,20,0)'); gr.addColorStop(1, 'rgba(4,4,20,.5)');
      g.fillStyle = gr; g.fillRect(0, 0, this.cw, this.ch);
      return;
    }
    const key = `${this.cw}x${this.ch}`;
    if (this._vgKey !== key) { this._vgKey = key; const R = Math.hypot(this.cw, this.ch) / 2; this._vg = g.createRadialGradient(this.cw / 2, this.ch / 2, R * 0.55, this.cw / 2, this.ch / 2, R); this._vg.addColorStop(0, 'rgba(30,10,0,0)'); this._vg.addColorStop(1, 'rgba(30,10,0,.32)'); }
    g.fillStyle = this._vg; g.fillRect(0, 0, this.cw, this.ch);
  }

  /** What floats in the air of this quarry. */
  _air(g, s) {
    const kind = THEMES[this.level - 1].air; const n = 26; const t = this.clock;
    const colors = { dust: '255,236,190', petal: '255,170,190', leaf: '150,210,90', bubble: '210,245,255', firefly: '255,240,120', spark: '220,190,255', ember: '255,150,60', flake: '255,255,250' };
    const rise = kind === 'bubble' || kind === 'ember' ? -1 : kind === 'firefly' || kind === 'spark' ? 0 : 1;
    for (let i = 0; i < n; i++) {
      const a = (i * 0.6180339) % 1; const b = (i * 0.4142135) % 1;
      const x = ((a + t * 0.012 * (1 + (i % 3)) * (rise ? 1 : Math.sin(i))) % 1 + 1) % 1 * this.cw + Math.sin(t * 0.8 + i) * s * 0.4;
      const y = ((b + rise * t * 0.022 * (1 + (i % 4) * 0.4) + (rise ? 0 : Math.sin(t * 0.5 + i) * 0.02)) % 1 + 1) % 1 * this.ch;
      const al = kind === 'firefly' || kind === 'spark' ? 0.25 + 0.65 * Math.max(0, Math.sin(t * 2 + i * 1.7)) : 0.4;
      const r = s * (0.04 + (i % 3) * 0.018);
      g.fillStyle = `rgba(${colors[kind]},${al})`;
      if (kind === 'petal' || kind === 'leaf') { g.save(); g.translate(x, y); g.rotate(t + i); g.beginPath(); g.ellipse(0, 0, r * 2, r, 0, 0, 6.3); g.fill(); g.restore(); } else if (kind === 'bubble') { g.strokeStyle = `rgba(${colors[kind]},.55)`; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, r * 1.6, 0, 6.3); g.stroke(); } else {
        g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
        if (kind === 'firefly' || kind === 'ember') { g.fillStyle = `rgba(${colors[kind]},${al * 0.2})`; g.beginPath(); g.arc(x, y, r * 3.2, 0, 6.3); g.fill(); }
      }
    }
  }

  _spark(g, x, y, r, color) {
    if (r <= 0.3) return;
    g.fillStyle = color; g.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; const rr = i % 2 ? r * 0.28 : r; if (i) g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else g.moveTo(x + rr, y); }
    g.closePath(); g.fill();
  }

  _fxDraw(g, s, P, dt) {
    const keep = [];
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const f of this.fx) {
      if (this.mode !== 'pause') f.t += dt;
      if (f.t >= f.life) continue;
      keep.push(f);
      const p = f.t / f.life;
      if (f.kind === 'conf') { g.globalAlpha = 1 - p; g.fillStyle = f.col; const x = f.x + f.vx * f.t; const y = f.y + f.vy * f.t + 240 * f.t * f.t; g.save(); g.translate(x, y); g.rotate(f.spin * f.t); g.fillRect(-f.r, -f.r / 2, f.r * 2, f.r); g.restore(); continue; }
      const [x0, y0] = P(f.cx, f.cy);
      if (f.kind === 'dust') { g.globalAlpha = 0.5 * (1 - p); g.fillStyle = f.col; g.beginPath(); g.arc(x0 + f.vx * f.t * s, y0 + f.vy * f.t * s, s * f.r * (1 + p * 1.8), 0, 6.3); g.fill(); } else if (f.kind === 'chunk') {
        g.globalAlpha = 1 - p * p; const x = x0 + f.vx * f.t * s; const y = y0 + (f.vy * f.t + 7 * f.t * f.t) * s; g.save(); g.translate(x, y); g.rotate(f.spin * f.t); g.fillStyle = f.col; g.strokeStyle = 'rgba(40,20,5,.55)'; g.lineWidth = 1; const r = s * f.r; g.beginPath(); g.moveTo(-r, -r * 0.4); g.lineTo(r * 0.2, -r); g.lineTo(r, r * 0.2); g.lineTo(-r * 0.3, r); g.closePath(); g.fill(); g.stroke(); g.restore();
      } else if (f.kind === 'star') { g.globalAlpha = 1 - p; const k = f.t * (1 - p * 0.5); this._spark(g, x0 + f.vx * k * s, y0 + f.vy * k * s, s * f.r * (1.4 - p), f.col); } else if (f.kind === 'ring') { g.globalAlpha = 1 - p; g.strokeStyle = '#ffffff'; g.lineWidth = s * 0.09 * (1 - p); g.beginPath(); g.arc(x0, y0, s * (0.2 + p * 0.7), 0, 6.3); g.stroke(); } else if (f.kind === 'text') {
        g.globalAlpha = p < 0.7 ? 1 : (1 - p) / 0.3; g.font = `900 ${s * (0.55 + Math.max(0, 0.25 - f.t) * 1.6)}px Tajawal, system-ui`; g.lineWidth = s * 0.13; g.strokeStyle = 'rgba(50,20,80,.9)'; g.fillStyle = f.col;
        const y = y0 - s * (0.5 + p * 1.1); g.strokeText(f.text, x0, y); g.fillText(f.text, x0, y);
      } else if (f.kind === 'fly') {
        // the gem flies up to the counter
        const r = this.gemPill ? this.gemPill.getBoundingClientRect() : null; const rr = this.cv.getBoundingClientRect();
        if (!r) continue;
        const e = p * p; const x = x0 + (r.left + r.width / 2 - rr.left - x0) * e; const y = y0 + (r.top + r.height / 2 - rr.top - y0) * e - Math.sin(p * Math.PI) * s;
        g.globalAlpha = 1; const k = s * 0.24 * (1 - p * 0.4); g.fillStyle = f.col; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - k * 1.3); g.lineTo(x + k, y); g.lineTo(x, y + k * 1.3); g.lineTo(x - k, y); g.closePath(); g.fill(); g.stroke();
      }
    }
    this.fx = keep; g.globalAlpha = 1; g.textBaseline = 'alphabetic';
  }

  pause() { this.sound.suspend(); if (this.mode === 'play') this.pauseGame(); }
  dispose() {
    this.dead = true; cancelAnimationFrame(this.raf); clearTimeout(this._ht); clearTimeout(this._bt); this.ro.disconnect();
    this.sound.dispose(); this.voice.dispose(); this.view.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true); document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey); window.removeEventListener('pointerup', this._up); window.removeEventListener('pointercancel', this._up);
    this.root.remove();
  }
}

const STYLE = `
.gq-root{background:#3a2414}
.gq-fx{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.gq-hud{position:absolute;left:0;right:0;top:0;pointer-events:none;display:flex;flex-direction:column;align-items:center;padding-bottom:calc(var(--u)*1)}
.gq-top2{align-self:stretch;display:flex;gap:calc(var(--u)*1.4);direction:ltr;align-items:center;justify-content:space-between;padding:max(calc(var(--u)*2.2),env(safe-area-inset-top)) max(calc(var(--u)*2.4),env(safe-area-inset-right)) 0 max(calc(var(--u)*2.4),env(safe-area-inset-left))}
.gq-top2 .gq-round{pointer-events:auto;flex:none}
.gq-top2 .gq-pill{font-size:calc(var(--u)*4.4);white-space:nowrap}
.gq-pill.gems{position:relative;overflow:hidden}
.gq-pill.gems em{position:absolute;left:0;right:0;bottom:0;height:18%;background:rgba(0,0,0,.25)}
.gq-pill.gems em b{display:block;height:100%;background:#ffe27a;transition:width .25s}
.gq-pill.full{background:linear-gradient(180deg,#6ae08a,#2fa85a);color:#fff}
.gq-pill.job{pointer-events:auto;font-family:inherit;border:0;min-height:calc(var(--u)*9)}
.gq-dots{display:flex;gap:calc(var(--u)*1.2);direction:ltr;margin-top:calc(var(--u)*1.2)}
.gq-dots u{width:calc(var(--u)*3);height:calc(var(--u)*3);border-radius:50%;background:rgba(0,0,0,.35);border:calc(var(--u)*.4) solid #fff}
.gq-dots u.done{background:#6ae08a}.gq-dots u.now{background:#ffd23a;transform:scale(1.25)}
.gq-hint{top:auto;bottom:calc(var(--u)*5);max-width:88%;width:max-content;pointer-events:none;line-height:1.5}
.gq-intro{position:absolute;left:0;right:0;top:32%;display:flex;flex-direction:column;align-items:center;animation:gqfade 2.4s forwards;pointer-events:none}
@keyframes gqfade{0%{opacity:0;transform:scale(.6)}12%{opacity:1;transform:scale(1.06)}20%{transform:none}85%{opacity:1}100%{opacity:0}}
.gq-ribbon{background:linear-gradient(180deg,#ff8a3a,#c0400e);border:calc(var(--u)*.5) solid #fff;border-radius:calc(var(--u)*2.4);color:#fff;font-weight:900;font-size:calc(var(--u)*4.6);padding:calc(var(--u)*1) calc(var(--u)*3.4);text-align:center}
.gq-card{background:linear-gradient(180deg,#9a4be0,#5a1fa8)}
.gq-dim.soft{background:rgba(20,8,30,.28)}
.gq-card.menu{background:linear-gradient(180deg,rgba(154,75,224,.92),rgba(90,31,168,.94))}
.gq-btn{width:100%}.gq-title{font-size:calc(var(--u)*7)}
.gq-perks{display:flex;gap:calc(var(--u)*3);justify-content:center}
.gq-perk{font-family:inherit;font-weight:900;color:#5a2a00;background:linear-gradient(180deg,#fff2b0,#ffc83a);border:calc(var(--u)*.6) solid #fff;border-radius:calc(var(--u)*4);width:calc(var(--u)*32);padding:calc(var(--u)*3) calc(var(--u)*1);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.4);font-size:calc(var(--u)*4);cursor:pointer;animation:gqpop .5s both}
.gq-perk:nth-child(2){animation-delay:.12s}
.gq-perk i{font-style:normal;font-size:calc(var(--u)*11)}
@keyframes gqpop{from{transform:scale(.3);opacity:0}70%{transform:scale(1.08)}to{transform:none;opacity:1}}
.gq-card.wide{max-width:calc(var(--u)*160)}
.gq-lvs{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*1.8);max-height:60vh;overflow-y:auto;padding:calc(var(--u)*.6)}
.gq-root.land .gq-lvs{grid-template-columns:repeat(5,1fr);max-height:56vh}
.gq-lv{min-height:calc(var(--u)*19);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(var(--u)*1.2);border:calc(var(--u)*.45) solid #fff;box-shadow:0 calc(var(--u)*.6) 0 rgba(0,0,0,.35);text-shadow:0 1px 3px rgba(0,0,0,.85);color:#fff}
.gq-lv i{font-style:normal;font-size:calc(var(--u)*4.6)}
.gq-lv.lock{background:linear-gradient(180deg,#b8b0c4,#8a8498)}
.gq-ln{font-size:calc(var(--u)*2.9);line-height:1.3}.gq-st{color:#ffe27a;font-size:calc(var(--u)*3.6);letter-spacing:.05em;min-height:1em}
.gq-museum{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*34),1fr));gap:calc(var(--u)*1.6);max-height:52vh;overflow-y:auto;padding:calc(var(--u)*.6)}
.gq-exhibit{background:rgba(255,255,255,.14);border:calc(var(--u)*.35) solid rgba(255,255,255,.5);border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*1.6);text-align:center;color:#fff}
.gq-exhibit.tura{background:rgba(255,240,200,.22)}
.gq-exhibit.lock{opacity:.55;filter:grayscale(.8)}
.gq-exhibit .ic{font-size:calc(var(--u)*6)}
.gq-exhibit .nm{font-weight:900;font-size:calc(var(--u)*3.4)}
.gq-exhibit .alt{font-size:calc(var(--u)*2.6);opacity:.85}
.gq-exhibit .fact{font-size:calc(var(--u)*2.8);line-height:1.5;margin-top:calc(var(--u)*.8)}
.gq-exhibit .meta{color:#ffe27a;font-weight:900;margin-top:calc(var(--u)*.6)}
@media (orientation:landscape){.gq-hint{bottom:calc(var(--u)*3);font-size:calc(var(--u)*3.6)}.gq-intro{top:38%}}
`;

const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.GemQuarry = api;
export default api;
