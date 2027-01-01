// «النطاط» — Sky Jumper. Entry: window.SkyJumper.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// An endless climber with an ORIGINAL doodle creature on notebook paper: it bounces up by itself; drag left/right to steer (the
// screen wraps around), tap to shoot. Normal, moving and crumbling platforms, springs, propeller hat and jetpack, silly monsters.
// 2D canvas, art and sound made in code. No network, no ads, no tracking. Falling just starts a new climb.
import { makeSkyView } from './view3d.js';
import { Climb, W, ZONES, LEVELS, PER_WORLD, zoneAt, zoneIndexAt, passportEntries, normalizeSave, unlockedLevel } from './sim.js';
import { SynthBase, hz } from '../../cozy_kit/audio.js';
import { h, css, makeI18n, enSub } from '../../cozy_kit/ui.js';
import { loadArt } from '../../cozy_kit/art.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const JUMPER_CLIPS = { go: 2, nitro: 2, charge: 2, trick: 2, bump: 2, win: 2, lose: 2 };
// Optional generated pictures; a missing one stays null and the code-drawn version is used.
const ART = {};
const pic = (g, im, x, y, w) => { const hh = w * im.naturalHeight / im.naturalWidth; g.drawImage(im, x - w / 2, y - hh / 2, w, hh); };

const S = {
  title: ['النطاط', 'Sky Jumper'], play: ['يلا نطّ', 'Jump!'], exit: ['خروج', 'Exit'], menu: ['القائمة', 'Menu'], again: ['تاني', 'Again'], paused: ['استراحة', 'Paused'], resume: ['كمّل', 'Continue'],
  how: ['اسحب يمين وشمال عشان تتحرك — دوس عشان تضرب الوحوش', 'Drag left and right to steer, tap to shoot monsters'], over: ['وقعت! جرّب تاني', 'You fell! Try again'], score: ['الارتفاع', 'Height'], best: ['أعلى ارتفاع', 'Best'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'], win_m: ['شطوووووور!', 'Well done!'], win_f: ['شطووووورة!', 'Well done!'], newBest: ['رقم قياسي جديد! 🏆', 'New record! 🏆'],
  stages: ['المراحل', 'Levels'], free: ['نطّ على طول', 'Endless jump'], boy: ['ولد', 'Boy'], girlHero: ['بنت', 'Girl'], who: ['مين هينطّ؟', 'Who is jumping?'],
  stage: ['مرحلة', 'Level'], next: ['اللي بعدها', 'Next'], done_m: ['وصلت! برافو', 'You made it!'], done_f: ['وصلتي! برافو', 'You made it!'], starsGot: ['نجوم', 'stars'],
  goal: ['اطلع لحد العلم الدهبي ولمّ النجوم', 'Climb to the golden flag and collect the stars'],
  passport: ['جواز سفر السما', 'Sky Passport'], passportSub: ['كل منطقة ليها ختم — اوصل لها عشان تختمه!', 'Every zone has a stamp — reach it to earn it!'],
  stampGot: ['اتختم! ✓', 'Stamped! ✓'], stampNeed: ['اوصل لارتفاع', 'Reach height'], zoneNew: ['منطقة جديدة!', 'New zone!'], stamps: ['أختام', 'stamps'],
};
const I = makeI18n(S);

class Sound extends SynthBase {
  play(n) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.muted) return;
    const t = c.currentTime;
    switch (n) {
      case 'bounce': this.slide('sine', 300, 520, t, 0.12, 0.08); break;
      case 'spring': this.slide('triangle', 250, 900, t, 0.25, 0.1); break;
      case 'crumble': this.noise(t, 0.15, 0.08, 'bandpass', 600, 2); break;
      case 'power': [0, 4, 7, 12].forEach((s, i) => this.tone('triangle', hz(79 + s), t + i * 0.05, 0.2, 0.1)); break;
      case 'squash': this.tone('square', hz(60), t, 0.08, 0.06); this.noise(t, 0.1, 0.08, 'lowpass', 800); break;
      case 'shoot': this.tone('square', 900, t, 0.04, 0.04); break;
      case 'bonk': this.noise(t, 0.2, 0.1, 'lowpass', 400); break;
      case 'over': this.slide('sawtooth', 500, 70, t, 0.8, 0.09); break;
      case 'tap': this.tone('sine', 640, t, 0.06, 0.08); break;
      default: break;
    }
  }
  setMode(on) { if (!on) { this.setTune(null); return; } this.setTune({ tempo: 116, beats: 16, wave: 'triangle', vol: 0.07, notes: [[0, 72, 1], [1, 76, 1], [2, 79, 1], [3, 76, 1], [4, 74, 1], [5, 77, 1], [6, 81, 1], [7, 77, 1], [8, 72, 1], [9, 76, 1], [10, 79, 2], [12, 77, 1], [13, 74, 1], [14, 72, 2], [0, 48, 2], [4, 50, 2], [8, 48, 2], [12, 53, 2]] }); }
}

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {});
    I.setLang(config.lang); I.setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.hero = this.save.hero || (config.gender === 'girl' ? 'girl' : 'boy');
    this.base = config.base || './';
    this.sound = new Sound(); this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: I.getLang(), girl: config.gender === 'girl', clips: JUMPER_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    if (!document.getElementById('sj-style')) document.head.append(h('style', { id: 'sj-style' }, css('sj', '#3aa8e8', '#1a5aa8', '#ffe04a')));
    if (!document.getElementById('sj-pass-style')) document.head.append(h('style', { id: 'sj-pass-style' }, `
.sj-stamp{width:calc(var(--u)*8.5);height:calc(var(--u)*8.5);border-radius:50%;border:calc(var(--u)*.55) dashed rgba(255,255,255,.95);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*4.6);background:rgba(255,255,255,.16)}
.sj-lv.lock .sj-stamp{border-style:solid;border-color:rgba(255,255,255,.45);background:transparent;filter:grayscale(1);opacity:.45}
.sj-lv .sj-zoneheight{font-size:calc(var(--u)*2.4);opacity:.9;font-weight:700}
.sj-passgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--u)*1.6);width:100%}
.sj-passgrid .sj-lv{min-height:calc(var(--u)*19)}
.sj-heroes{display:flex;gap:calc(var(--u)*3);justify-content:center}
.sj-hero{font-family:inherit;font-weight:900;color:#fff;font-size:calc(var(--u)*4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.6);cursor:pointer;width:calc(var(--u)*24);padding:calc(var(--u)*1.2);border-radius:calc(var(--u)*4);border:calc(var(--u)*.6) solid rgba(255,255,255,.45);background:rgba(255,255,255,.14)}
.sj-hero.on{border-color:#ffe04a;background:rgba(255,255,255,.34);transform:scale(1.05)}
.sj-hero img{width:calc(var(--u)*18);height:calc(var(--u)*18);object-fit:contain}
.sj-root .sj-card.sj-map{width:calc(var(--u)*94);max-width:96vw}
.sj-worlds{display:grid;grid-template-columns:1fr;gap:calc(var(--u)*2);width:100%}
.sj-world{border-radius:calc(var(--u)*3.4);padding:calc(var(--u)*1.6);border:calc(var(--u)*.4) solid rgba(255,255,255,.8);text-align:center;font-weight:900;font-size:calc(var(--u)*3.8);text-shadow:0 1px 3px rgba(0,20,50,.8)}
.sj-row{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);margin-top:calc(var(--u)*1.2);direction:ltr}
.sj-root .sj-row .sj-lv{min-height:max(48px,calc(var(--u)*13));font-size:calc(var(--u)*4.4);justify-content:center}
.sj-row .sj-lv small{font-size:calc(var(--u)*2.8);letter-spacing:.05em}
.sj-row .sj-lv.now{background:linear-gradient(180deg,#ffb03a,#e86a1a);animation:sjpulse 1s infinite}
.sj-bigstars{font-size:calc(var(--u)*13);line-height:1.1;direction:ltr;text-align:center}.sj-bigstars span{display:inline-block;animation:sjpop .5s backwards}.sj-bigstars span:nth-child(2){animation-delay:.25s}.sj-bigstars span:nth-child(3){animation-delay:.5s}.sj-bigstars .off{filter:grayscale(1);opacity:.3}
@keyframes sjpop{from{transform:scale(0) rotate(-90deg)}}
.sj-goalbar{position:absolute;left:18%;right:18%;top:calc(var(--u)*16);height:calc(var(--u)*2.6);border-radius:99px;background:rgba(0,20,50,.45);border:calc(var(--u)*.35) solid #fff;direction:ltr}
.sj-goalbar b{display:block;height:100%;border-radius:99px;background:linear-gradient(180deg,#ffe97a,#ffb02a)}
.sj-goalbar i{position:absolute;right:calc(var(--u)*-4);top:calc(var(--u)*-2);font-style:normal;font-size:calc(var(--u)*4.4)}
@media (orientation:landscape){.sj-root .sj-card.sj-map{width:calc(var(--u)*150)}.sj-worlds{grid-template-columns:repeat(3,1fr)}.sj-goalbar{left:30%;right:30%}}`));
    this.root = h('div', { class: 'sj-root', dir: I.getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.cv = h('canvas'); this.root.append(this.cv); this.g = this.cv.getContext('2d');
    // platforms, hero and the town in 3D over the 2D sky; without WebGL the flat drawing stays
    try { this.view = makeSkyView(this.root, this.cv, { assets: this.base, girl: this.hero === 'girl' }); } catch (e) { this.view = null; }
    this.layer = h('div', { class: 'sj-layer' }); this.root.append(this.layer);
    this.mode = 'menu'; this.clock = 0;
    this._resize();
    this.ro = new ResizeObserver(() => this._resize()); this.ro.observe(el);
    const unlock = () => this.sound.unlock();
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) this.root.addEventListener(ev, unlock, { capture: true, passive: true });
    const move = (e) => { if (this.mode === 'play' && this.c && this.drag) this.c.steer((e.clientX - this.root.getBoundingClientRect().left) / this.cw); };
    this.cv.addEventListener('pointerdown', (e) => { this.drag = { t: performance.now(), x: e.clientX, y: e.clientY }; move(e); });
    this.cv.addEventListener('pointermove', move);
    this.cv.addEventListener('pointerup', (e) => { if (this.drag && performance.now() - this.drag.t < 200 && Math.hypot(e.clientX - this.drag.x, e.clientY - this.drag.y) < 12 && this.c && this.mode === 'play' && this.c.shoot()) this.sound.play('shoot'); this.drag = null; });
    this._onKey = (e) => { if (this.mode !== 'play' || !this.c) return; const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') this.c.targetX = this.c.p.x - 3; if (k === 'arrowright' || k === 'd') this.c.targetX = this.c.p.x + 3; if (k === ' ' && this.c.shoot()) this.sound.play('shoot'); };
    window.addEventListener('keydown', this._onKey);
    this._onVis = () => { if (document.hidden) this.sound.suspend(); else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
    this.last = performance.now();
    Promise.all([this._fonts(), loadArt(this.base, ['hero', 'monster']).then((a) => Object.assign(ART, a))]).then(() => { this.showMenu(); this._loop(); });
  }

  async _fonts() { try { const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }); await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]); } catch (_) { /* system font */ } }
  _resize() { const r = this.el.getBoundingClientRect(); this.cw = r.width || window.innerWidth; this.ch = r.height || window.innerHeight; this.dpr = Math.min(window.devicePixelRatio || 1, 1.5); this.cv.width = Math.round(this.cw * this.dpr); this.cv.height = Math.round(this.ch * this.dpr); this.u = Math.min(this.cw, this.ch) / 100; this.root.style.setProperty('--u', `${this.u}px`); }
  _soundPill() { const pill = h('button', { class: 'sj-soundpill', onclick: () => this.sound.unlock() }, I.t('sound')); this.layer.append(pill); const tick = () => { if (!this.root.isConnected) return; pill.style.display = !this.sound.ctx || this.sound.on || this.sound.muted ? 'none' : 'block'; setTimeout(tick, 600); }; tick(); }

  showMenu() {
    this.mode = 'menu'; this.world = zoneIndexAt((ZONES[Math.floor((unlockedLevel(this.save) - 1) / PER_WORLD)] || ZONES[0]).at);
    this.c = new Climb({ seed: 1, easy: true }); this.camY = 0; this.layer.replaceChildren(); this.sound.setMode(false);
    const pick = (id, label) => h('button', { class: `sj-hero${this.hero === id ? ' on' : ''}`, onclick: () => { this.sound.play('tap'); this.hero = id; this.save.hero = id; this.post({ type: 'save', save: this.save }); if (this.view) this.view.setHero(id === 'girl'); this.showMenu(); } },
      h('img', { src: `${this.base}hero_${id}.webp`, alt: '' }), h('span', {}, I.t(label)));
    this.layer.append(h('div', { class: 'sj-dim' }, h('div', { class: 'sj-card' },
      h('div', { class: 'sj-logo' }, '🦘 ', I.t('title')),
      h('div', { class: 'sj-small' }, I.t('who')),
      h('div', { class: 'sj-heroes' }, pick('boy', 'boy'), pick('girl', 'girlHero')),
      h('button', { class: 'sj-btn', onclick: () => { this.sound.play('tap'); this.showMap(); } }, `🗺️ ${I.t('stages')}`),
      h('button', { class: 'sj-btn alt', onclick: () => { this.sound.play('tap'); this.start(); } }, `♾️ ${I.t('free')}`),
      h('button', { class: 'sj-btn dark', onclick: () => this.showPassport() }, `🛂 ${I.t('passport')}`),
      h('button', { class: 'sj-btn dark', onclick: () => this.post({ type: 'exit' }) }, I.t('exit')))));
    this._soundPill();
  }

  /** The map of the stages: nine skies, four steps in each. The next one to play glows. */
  showMap() {
    this.mode = 'map'; this.layer.replaceChildren(); this.sound.setMode(false);
    const lang = I.getLang(); const open = unlockedLevel(this.save); const got = this.save.stars || {};
    const total = Object.values(got).reduce((a, b) => a + b, 0);
    let current = null;
    const worlds = ZONES.map((z, w) => {
      const sky = `linear-gradient(180deg, rgb(${z.top}), rgb(${z.bot}))`;
      const row = LEVELS.slice(w * PER_WORLD, (w + 1) * PER_WORLD).map((L) => {
        const lock = L.n > open; const n = got[L.n] || 0;
        return h('button', { class: `sj-lv${lock ? ' lock' : ''}${L.n === open && !n ? ' now' : ''}`, 'aria-label': `${I.t('stage')} ${L.n}`, onclick: () => { if (lock) return; this.sound.play('tap'); this.startLevel(L.n); } },
          h('span', {}, lock ? '🔒' : I.num(L.n)), h('small', {}, lock ? '' : '★'.repeat(n) + '☆'.repeat(3 - n)));
      });
      const box = h('div', { class: 'sj-world', style: `background:${sky}` }, `${z.icon} ${z.name[lang]}`, enSub(z.name, lang), h('div', { class: 'sj-row' }, row));
      if (w === Math.floor((open - 1) / PER_WORLD)) current = box;
      return box;
    });
    this.layer.append(h('div', { class: 'sj-dim' }, h('div', { class: 'sj-card sj-map' },
      h('div', { class: 'sj-title' }, I.t('stages')),
      h('div', { class: 'sj-small' }, `⭐ ${I.num(total)}/${I.num(LEVELS.length * 3)}`),
      h('div', { class: 'sj-worlds' }, worlds),
      h('button', { class: 'sj-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
    if (current) setTimeout(() => current.scrollIntoView({ block: 'center' }), 0);
    this._soundPill();
  }

  /** The sky passport (ocean_defense album pattern): one stamp per height zone, earned by reaching
   *  that zone. Derived purely from the save's best height via passportEntries — nothing new is
   *  persisted, so old saves show the stamps they already earned. Locked zones are unstamped
   *  outlines (grey, dashed→faded circle, height still to reach). */
  showPassport() {
    this.mode = 'passport'; this.layer.replaceChildren(); this.sound.setMode(false);
    const lang = I.getLang();
    const cards = passportEntries(this.save).map(({ zone, unlocked }) => h('div', { class: `sj-lv${unlocked ? '' : ' lock'}` },
      h('div', { class: 'sj-stamp' }, unlocked ? zone.icon : '🔒'),
      h('span', {}, zone.name[lang]),
      h('span', { class: 'sj-zoneheight' }, unlocked ? I.t('stampGot') : `${I.t('stampNeed')} ${I.num(zone.at * 10)}`)));
    this.layer.append(h('div', { class: 'sj-dim' }, h('div', { class: 'sj-card' },
      h('div', { class: 'sj-title' }, '🛂 ', I.t('passport')),
      h('div', { class: 'sj-small' }, I.t('passportSub')),
      h('div', { class: 'sj-passgrid' }, cards),
      h('button', { class: 'sj-btn', onclick: () => { this.sound.play('tap'); this.start(); } }, I.t('play')),
      h('button', { class: 'sj-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
    this._soundPill();
  }

  startLevel(n) {
    this.stage = n; this.start(n);
  }

  start(stage) {
    this.voice.say('go');
    this.stage = typeof stage === 'number' ? stage : 0;
    this.c = new Climb(this.stage ? { seed: 100 + this.stage, level: this.stage } : { seed: (Date.now() & 0xffff) + 1, easy: this.age <= 5 });
    this.world = this.stage ? this.c.level.world : 0;
    this.mode = 'play'; this.paused = false; this.camY = 0; this.wonT = 0;
    this.layer.replaceChildren(); this.sound.setMode(true);
    this.scoreEl = h('span', {}, '');
    this.zoneEl = h('span', {}, ''); this._shownZone = -1;
    this.hintEl = h('div', { class: 'sj-hint' }, '');
    const back = h('button', { class: 'sj-round', 'aria-label': I.t('menu'), onclick: () => this.showMenu() }, '☰');
    const pause = h('button', { class: 'sj-round', 'aria-label': I.t('paused'), onclick: () => this.togglePause() }, '⏸');
    this.layer.append(h('div', { class: 'sj-top' }, back, h('div', { class: 'sj-pill' }, this.scoreEl), h('div', { class: 'sj-pill' }, this.zoneEl), pause), this.hintEl);
    this.goalEl = null;
    if (this.stage) {
      const z = ZONES[this.world];
      this.zoneEl.textContent = ''; this.zoneEl.style.textAlign = 'center';
      this.zoneEl.append(`${z.icon} ${I.t('stage')} ${I.num(this.stage)}`); const en = enSub({ en: `Level ${this.stage}` }, I.getLang()); if (en) this.zoneEl.append(en);
      this._shownZone = this.c.zoneIdx;
      this.goalEl = h('b', { style: 'width:0%' }); this.layer.append(h('div', { class: 'sj-goalbar' }, this.goalEl, h('i', {}, '🏁')));
      this.hintEl.style.top = 'calc(var(--u)*21)';
      this.hintEl.textContent = I.t('goal'); this.hintEl.classList.add('show'); clearTimeout(this._hintTimer);
      this._hintTimer = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), 2600);
    }
    this._soundPill();
  }

  _showZoneBanner(zone) {
    if (!this.hintEl) return;
    this.hintEl.textContent = `${I.t('zoneNew')} ${zone.icon} ${zone.name[I.getLang()]}`;
    this.hintEl.classList.add('show');
    clearTimeout(this._hintTimer);
    this._hintTimer = setTimeout(() => { if (this.hintEl) this.hintEl.classList.remove('show'); }, 2600);
  }

  togglePause() { if (this.mode !== 'play') return; this.paused = !this.paused; if (this.paused) { this.pauseEl = h('div', { class: 'sj-dim' }, h('div', { class: 'sj-card' }, h('div', { class: 'sj-title' }, I.t('paused')), h('button', { class: 'sj-btn', onclick: () => this.togglePause() }, I.t('resume')), h('button', { class: 'sj-btn dark', onclick: () => this.start(this.stage) }, I.t('again')), this.stage ? h('button', { class: 'sj-btn dark', onclick: () => this.showMap() }, `🗺️ ${I.t('stages')}`) : null, h('button', { class: 'sj-btn dark', onclick: () => this.showMenu() }, I.t('menu')))); this.layer.append(this.pauseEl); } else if (this.pauseEl) this.pauseEl.remove(); }

  _win(stars) {
    const n = this.stage; this.save.stars = { ...(this.save.stars || {}) };
    this.save.stars[n] = Math.max(stars, this.save.stars[n] || 0);
    this.save.best = Math.max(this.save.best, this.c.score);
    this.post({ type: 'save', save: this.save }); this.voice.say('win'); this.sound.play('power');
    this.layer.append(h('div', { class: 'sj-dim' }, h('div', { class: 'sj-card' },
      h('div', { class: 'sj-title' }, I.t('done')),
      h('div', { class: 'sj-bigstars' }, [1, 2, 3].map((i) => h('span', { class: i <= stars ? '' : 'off' }, '⭐'))),
      n < LEVELS.length ? h('button', { class: 'sj-btn', onclick: () => this.startLevel(n + 1) }, I.t('next')) : null,
      h('button', { class: 'sj-btn dark', onclick: () => this.startLevel(n) }, I.t('again')),
      h('button', { class: 'sj-btn dark', onclick: () => this.showMap() }, `🗺️ ${I.t('stages')}`))));
  }

  _over() {
    const sc = this.c.score; const rec = sc > this.save.best;
    if (rec) this.save.best = sc;
    this.post({ type: 'save', save: this.save }); this.sound.play('over'); this.voice.say(rec ? 'win' : 'lose');
    const stamps = passportEntries(this.save).filter((e) => e.unlocked).length;
    this.layer.append(h('div', { class: 'sj-dim' }, h('div', { class: 'sj-card' }, h('div', { class: 'sj-title' }, I.t('over')), h('div', { class: 'sj-pill' }, `${I.t('score')} ${I.num(sc)}`), rec ? h('div', { class: 'sj-small' }, I.t('newBest')) : null, h('div', { class: 'sj-small' }, `🛂 ${I.t('passport')}: ${I.num(stamps)}/${I.num(ZONES.length)} ${I.t('stamps')}`), h('button', { class: 'sj-btn', onclick: () => this.start() }, I.t('again')), h('button', { class: 'sj-btn dark', onclick: () => { this.showPassport(); } }, `🛂 ${I.t('passport')}`), h('button', { class: 'sj-btn dark', onclick: () => this.showMenu() }, I.t('menu')))));
  }

  _loop() { const frame = (now) => { if (!this.root.isConnected) return; const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt; if (this.mode === 'play' && !this.paused) this._update(dt); this._draw(); this.raf = requestAnimationFrame(frame); }; this.raf = requestAnimationFrame(frame); }

  _effects(e) {
    if (!this.view) return; const p = this.c.p;
    if (e.type === 'bounce') this.view.burst(p.x, p.y, [0xffffff, 0xd8f4c0], 6, 0.45);
    else if (e.type === 'spring') this.view.burst(p.x, p.y, [0xffd23a, 0xffffff], 14, 0.9);
    else if (e.type === 'star') this.view.burst(e.x, e.y, [0xffd23a, 0xfff2a8], 18, 1);
    else if (e.type === 'bosshit') this.view.burst(e.x, e.y, [0x9a5ad8, 0xffd23a], 14, 1);
    else if (e.type === 'bossdown') this.view.burst(e.x, e.y, [0x9a5ad8, 0xffd23a, 0xff5a8a, 0xffffff], 50, 1.8);
    else if (e.type === 'coin') this.view.burst(e.x, e.y, [0xffd23a, 0xffffff], 6, 0.5);
    else if (e.type === 'power' || e.type === 'rescue') this.view.burst(p.x, p.y + 0.6, [0x9adcff, 0xffffff, 0xff8ac0], 16, 0.9);
    else if (e.type === 'squash') this.view.burst(p.x, p.y, [0x9a5ad8, 0xffffff], 14, 0.8);
    else if (e.type === 'crumble') this.view.burst(p.x, p.y, [0xc8904e, 0x8a5a30], 10, 0.6);
    else if (e.type === 'win') this.view.burst(p.x, p.y + 1, [0xffd23a, 0xff5a8a, 0x5ad8ff, 0x7ae05a], 40, 1.6);
  }

  _update(dt) {
    const c = this.c;
    // the stages move a little more gently
    for (const e of c.step(this.stage && this.age <= 5 ? dt * 0.85 : dt)) {
      this._effects(e);
      switch (e.type) { case 'star': this.sound.play('power'); break; case 'coin': this.sound.play('bounce'); break; case 'bosshit': this.sound.play('spring'); break; case 'bossdown': this.sound.play('power'); break; case 'win': this.wonT = 1.4; this.wonStars = e.stars; this.voice.say('trick'); break; case 'bounce': this.sound.play('bounce'); break; case 'spring': this.sound.play('spring'); this.voice.say('nitro'); break; case 'crumble': this.sound.play('crumble'); break; case 'power': this.sound.play('power'); this.voice.say('charge'); break; case 'squash': this.sound.play('squash'); this.voice.say('trick'); break; case 'bonk': this.sound.play('bonk'); this.voice.say('bump'); break; case 'rescue': this.sound.play('power'); this.voice.say('charge'); break; case 'zone': this.sound.play('power'); this.voice.say('win'); this._showZoneBanner(e.zone); break; case 'over': this._over(); break; default: break; }
    }
    this.scoreEl.textContent = this.stage ? `⭐ ${I.num(c.starsGot)}/${I.num(3)}  🪙 ${I.num(c.coins)}/${I.num(c.mission)}${c.coins >= c.mission ? ' ✅' : ''}${c.boss && c.boss.hp > 0 && c.height > c.level.goal - 10 ? ` 👾${I.num(c.boss.hp)}` : ''}` : `⬆ ${I.num(c.score)}`;
    if (this.goalEl) this.goalEl.style.width = `${Math.min(100, (c.height / c.level.goal) * 100)}%`;
    if (c.state === 'won') {
      // a moment of fireworks before the card
      if (this.wonT > 0) {
        this.wonT -= dt; c.step(dt);
        if (this.view && Math.random() < dt * 9) this.view.burst(1 + Math.random() * 8, c.level.goal + 1 + Math.random() * 5, [0xffd23a, 0xff5a8a, 0x5ad8ff, 0x7ae05a], 14, 1.2);
        if (this.wonT <= 0) this._win(this.wonStars);
      }
    }
    if (!this.stage && this.zoneEl && c.zoneIdx !== this._shownZone) { this._shownZone = c.zoneIdx; const z = ZONES[c.zoneIdx]; this.zoneEl.textContent = `${z.icon} ${z.name[I.getLang()]}`; }
    this.camY = Math.max(this.camY, c.height);
  }

  _draw() {
    const g = this.g; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const Wd = this.cw; const H = this.ch; const c = this.c;
    // Zone sky (Phase 2G): each height zone has its own sky colours, blended into the next
    // zone near its top edge. Zones 1–4 reproduce the old bright-blue deepening climb;
    // the new zones above 240 turn rainbow-pink, Nile-sunset orange, then night and space.
    const cam = this.mode === 'play' ? Math.max(this.camY - 4, 0) : 0;
    const midH = this.stage && this.mode === 'play' ? ZONES[this.world].at + 6 : this.mode === 'play' ? cam + 8 : ZONES[this.world || 0].at + 6;
    const [topC, botC] = this._skyColors(midH);
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, topC); sky.addColorStop(1, botC);
    g.fillStyle = sky; g.fillRect(0, 0, Wd, H);
    const sx = Wd / W; const sy = H / 16;
    const Y = (y) => H - (y - cam) * sy - H * 0.1;
    const zi = zoneIndexAt(midH);
    // with the 3D view each sky has its own scenery; the flat extras that remain are birds and stars
    const dress = ZONES[zi].dress;
    this._dress(g, !this.view || dress === 'birds' || dress === 'stars' ? dress : zi >= 6 ? 'stars' : 'birds', Wd, H, cam, sy);
    if (!this.view) this._land(g, Wd, H, cam, sy, zi);
    // soft clouds drifting down slowly (parallax) — faint in the night/space zones
    g.fillStyle = zi >= 6 ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.85)';
    for (let i = 0; i < (this.view ? 0 : 7); i++) {
      const cx = ((i * 211 + 60) % 1000) / 1000 * Wd, cyBase = (i * 137) % 600;
      const cy = ((cyBase + cam * sy * 0.25) % (H + 160)) - 80;
      const r = Math.min(Wd, H) * 0.045 * (1 + (i % 3) * 0.4);
      g.beginPath(); g.arc(cx, cy, r, 0, 6.3); g.arc(cx + r * 0.9, cy + r * 0.2, r * 0.75, 0, 6.3); g.arc(cx - r * 0.9, cy + r * 0.25, r * 0.7, 0, 6.3); g.arc(cx + r * 0.2, cy - r * 0.45, r * 0.7, 0, 6.3); g.fill();
    }
    if (c && c.wind) {
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; g.lineCap = 'round';
      for (let i = 0; i < 14; i++) {
        const k = (i * 0.618 + this.clock * 0.35) % 1; const x = (c.wind > 0 ? k : 1 - k) * (Wd + 120) - 60; const y = ((i * 0.381) % 1) * H;
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - Math.sign(c.wind) * 25, y - 7, x - Math.sign(c.wind) * 55, y); g.stroke();
      }
    }
    if (this.view) { this.view.draw({ w: Wd, h: H, dpr: this.dpr, cam, t: this.clock, night: zi >= 6, world: zi, c }); return; }
    if (!c) return;
    // platforms
    for (const pl of c.plats) {
      if (pl.dead) continue;
      const x = pl.x * sx; const y = Y(pl.y); const w = pl.w * sx;
      if (y < -30 || y > H + 30) continue;
      const col = { normal: '#5ac850', move: '#4a9ae8', lift: '#ff7ab0', crumble: '#b8844a', spring: '#5ac850' }[pl.kind];
      if (ART.platform_grass && (pl.kind === 'normal' || pl.kind === 'spring')) { g.drawImage(ART.platform_grass, x - w / 2 - 3, y - 11, w + 6, 26); }
      else this._slab(g, pl, x, y, w);
      if (pl.kind === 'spring') { g.strokeStyle = '#888'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 5; k++) { g.lineTo(x + (k % 2 ? 6 : -6), y - 6 - k * 3); } g.stroke(); g.fillStyle = '#e8564a'; g.fillRect(x - 9, y - 24, 18, 5); }
    }
    for (const it of c.items) { const x = it.x * sx; const y = Y(it.y); const im = it.kind === 'jetpack' ? ART.jetpack : it.kind === 'propeller' ? ART.propeller : null; if (im) { pic(g, im, x, y - sx * 0.35, sx * 1.0); continue; } this._item(g, it.kind, x, y - sx * 0.35, sx * 1.0); }
    for (const m of c.mons) { if (m.dead) continue; const x = m.x * sx; const y = Y(m.y); if (ART.monster) { pic(g, ART.monster, x, y, sx * 1.35); continue; } g.fillStyle = '#9a5ad8'; g.strokeStyle = '#3a1a5a'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, sx * 0.55, sx * 0.5, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - sx * 0.2, y - sx * 0.1, sx * 0.17, 0, 6.3); g.arc(x + sx * 0.2, y - sx * 0.1, sx * 0.17, 0, 6.3); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x - sx * 0.2, y - sx * 0.1, sx * 0.07, 0, 6.3); g.arc(x + sx * 0.2, y - sx * 0.1, sx * 0.07, 0, 6.3); g.fill(); g.beginPath(); g.moveTo(x - sx * 0.3, y + sx * 0.18); g.lineTo(x + sx * 0.3, y + sx * 0.18); g.stroke(); }
    for (const s of c.shots) { g.fillStyle = '#ff8a2a'; g.beginPath(); g.arc(s.x * sx, Y(s.y), 6, 0, 6.3); g.fill(); }
    // the creature (drawn wrapped at both edges)
    for (const dx of [0, -W, W]) this._creature(g, (c.p.x + dx) * sx, Y(c.p.y), sx, c.p);
  }

  /** A platform with depth: a floating grassy rock, a small cloud that slides, or a cracked plank. */
  _slab(g, pl, x, y, w) {
    const th = Math.max(16, Math.min(30, w * 0.16)); const half = w / 2; const id = pl.id;
    if (pl.kind === 'move') {
      g.fillStyle = 'rgba(40,70,140,.22)'; g.beginPath(); g.ellipse(x, y + th * 0.55, half * 0.9, th * 0.34, 0, 0, 6.3); g.fill();
      g.fillStyle = '#cfe4ff'; g.beginPath();
      for (let k = 0; k < 5; k++) { const cx = x - half * 0.7 + k * half * 0.35; g.moveTo(cx + th * 0.62, y + th * 0.18); g.arc(cx, y + th * 0.18, th * (k % 2 ? 0.62 : 0.5), 0, 6.3); }
      g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x - half, y - 8, w, th * 0.72, th * 0.36); g.fill();
      g.strokeStyle = '#5a8ad8'; g.lineWidth = 2; g.stroke();
      return;
    }
    if (pl.kind === 'crumble') {
      g.fillStyle = '#b07a42'; g.strokeStyle = '#4a2a10'; g.lineWidth = 2; g.beginPath(); g.roundRect(x - half, y - 8, w, th * 0.8, 5); g.fill(); g.stroke();
      g.fillStyle = '#d29a5c'; g.fillRect(x - half + 4, y - 6, w - 8, 3);
      g.strokeStyle = 'rgba(70,40,15,.55)'; g.lineWidth = 1.4; g.beginPath();
      for (const k of [-0.55, 0.45]) { g.moveTo(x + half * k - 14, y + 1); g.lineTo(x + half * k + 14, y + 1); }
      g.stroke();
      g.fillStyle = '#e8e0d0'; for (const k of [-0.86, 0.86]) { g.beginPath(); g.arc(x + half * k, y - 8 + th * 0.4, 2.4, 0, 6.3); g.fill(); }
      return;
    }
    // floating rock: rounded earth underside, a few stones, thick grass with tufts and a flower
    const soil = g.createLinearGradient(0, y - 4, 0, y + th); soil.addColorStop(0, '#a86c3a'); soil.addColorStop(1, '#6a3c1e');
    g.fillStyle = soil; g.strokeStyle = '#3a2412'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - half + 3, y - 2); g.lineTo(x + half - 3, y - 2); g.quadraticCurveTo(x + half * 0.8, y + th * 0.75, x + half * 0.3, y + th * 0.8); g.quadraticCurveTo(x, y + th * 1.25, x - half * 0.35, y + th * 0.82); g.quadraticCurveTo(x - half * 0.82, y + th * 0.7, x - half + 3, y - 2); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,225,180,.35)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x - half * 0.45 + k * half * 0.45, y + th * (0.32 + ((id + k) % 3) * 0.1), 4, 2.6, 0, 0, 6.3); g.fill(); }
    g.fillStyle = '#4fbe3e'; g.beginPath(); g.roundRect(x - half, y - 9, w, 10, 5); g.fill(); g.stroke();
    g.fillStyle = '#4fbe3e'; const n = Math.max(3, Math.round(w / 20));
    for (let k = 0; k < n; k++) { const cx = x - half + 8 + (k * (w - 16)) / (n - 1); g.beginPath(); g.arc(cx, y, 4.4 + ((id + k) % 2) * 1.4, 0, Math.PI); g.fill(); }
    g.fillStyle = '#8fe070'; g.fillRect(x - half + 6, y - 7, w - 12, 2.4);
    if (id % 3 === 0) { const fx = x + half * (id % 2 ? 0.55 : -0.55); g.strokeStyle = '#2a7a24'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx, y - 9); g.lineTo(fx, y - 17); g.stroke(); g.fillStyle = id % 2 ? '#ff7ab8' : '#ffd23a'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(fx + Math.cos(k * 1.256) * 3.6, y - 19 + Math.sin(k * 1.256) * 3.6, 2.8, 0, 6.3); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(fx, y - 19, 2, 0, 6.3); g.fill(); }
  }

  /** Blended sky colours at a height: the zone's own colours, lerping into the next zone's
   *  over the last 12 units of the band so the sky changes gently, never in a hard cut. */
  _skyColors(hgt) {
    const i = zoneIndexAt(hgt); const z = ZONES[i]; const n = ZONES[Math.min(i + 1, ZONES.length - 1)];
    const local = hgt - z.at; const f = local > 48 ? Math.min(1, (local - 48) / 12) : 0;
    const mix = (a, b) => Math.round(a + (b - a) * f);
    return [`rgb(${mix(z.top[0], n.top[0])},${mix(z.top[1], n.top[1])},${mix(z.top[2], n.top[2])})`, `rgb(${mix(z.bot[0], n.bot[0])},${mix(z.bot[1], n.bot[1])},${mix(z.bot[2], n.bot[2])})`];
  }

  /** Code-drawn dressing per height zone — fixed-count loops, deterministic positions from
   *  the camera (parallax like the clouds), no allocations and no per-frame rebuilds. */
  /** The neighbourhood below the climb: a far Nile with palms, then houses with lit windows. It sinks away as the
   *  hero goes up (two parallax layers) and dims in the night zones. Pure drawing, no gameplay. */
  _land(g, Wd, H, cam, sy, zi) {
    const R = Math.min(Wd, H); const night = zi >= 6;
    const far = H * 0.86 + cam * sy * 0.05; const near = H * 0.95 + cam * sy * 0.14;
    if (far - R * 0.3 < H) {
      g.fillStyle = night ? 'rgba(70,80,140,.55)' : 'rgba(120,165,215,.45)';
      g.beginPath(); g.moveTo(0, H); g.lineTo(0, far);
      for (let x = 0; x <= Wd; x += Wd / 24) g.lineTo(x, far - R * 0.05 - Math.sin(x * 0.013) * R * 0.04);
      g.lineTo(Wd, H); g.fill();
      for (let i = 0; i < 9; i++) { // palms on the far bank
        const x = ((i * 137 + 40) % 1000) / 1000 * Wd; const y = far - R * 0.05; const s = R * (0.05 + (i % 3) * 0.012);
        g.strokeStyle = night ? '#2a3060' : '#5a86b4'; g.lineWidth = s * 0.14; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * 0.2, y - s * 0.7, x + s * 0.1, y - s * 1.3); g.stroke();
        for (let k = 0; k < 5; k++) { const a = Math.PI * (1.05 + k * 0.22); g.beginPath(); g.moveTo(x + s * 0.1, y - s * 1.3); g.quadraticCurveTo(x + s * 0.1 + Math.cos(a) * s * 0.5, y - s * 1.6 + Math.sin(a) * s * 0.2, x + s * 0.1 + Math.cos(a) * s * 0.85, y - s * 1.2 + Math.sin(a) * s * 0.25); g.stroke(); }
      }
    }
    if (near - R * 0.34 > H) return;
    const walls = night ? ['#4a4478', '#57427a', '#3e4a7e'] : ['#ffd9a0', '#ffc0a8', '#bfe0c8', '#f6e3b4', '#c9d4f4'];
    let x = -R * 0.04; let i = 0;
    while (x < Wd) {
      const w = R * (0.14 + ((i * 7) % 5) * 0.022); const hh = R * (0.09 + ((i * 11) % 4) * 0.034); const top = near - hh;
      g.fillStyle = walls[i % walls.length]; g.fillRect(x, top, w, H - top + 2);
      g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x, top, w, R * 0.012); g.fillRect(x + w - R * 0.012, top, R * 0.012, H - top);
      for (let wx = x + w * 0.16; wx < x + w * 0.8; wx += w * 0.3) for (let wy = top + R * 0.028; wy < Math.min(H, top + hh + R * 0.05); wy += R * 0.045) {
        g.fillStyle = night ? ((Math.floor(wx + wy) % 3) ? '#ffd86a' : '#2a2a50') : '#6fa6d8'; g.fillRect(wx, wy, w * 0.14, R * 0.026);
      }
      if (i % 3 === 0) { g.strokeStyle = night ? '#8a86c0' : '#7a5a40'; g.lineWidth = R * 0.006; g.beginPath(); g.moveTo(x + w * 0.5, top); g.lineTo(x + w * 0.5, top - R * 0.05); g.moveTo(x + w * 0.35, top - R * 0.04); g.lineTo(x + w * 0.65, top - R * 0.04); g.stroke(); }
      else if (i % 3 === 1) { g.fillStyle = night ? '#6a66a0' : '#e8a860'; g.beginPath(); g.arc(x + w * 0.5, top, w * 0.2, Math.PI, 0); g.fill(); }
      x += w + R * 0.008; i++;
    }
  }

  _dress(g, dress, Wd, H, cam, sy) {
    const t = this.clock; const R = Math.min(Wd, H);
    const star = (n, seed) => { g.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const x = ((i * 173 + seed * 97) % 997) / 997 * Wd; const y = ((i * 149 + seed * 61) % 613) / 613 * H; const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.7 + i * 1.3)); g.globalAlpha = tw; g.beginPath(); g.arc(x, y, 1.6 + (i % 3), 0, 6.3); g.fill(); } g.globalAlpha = 1; };
    const bird = (x, y, s, col) => { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.arc(x - s, y, s, 3.5, 5.9); g.arc(x + s, y, s, 3.9, 6.6); g.stroke(); };
    switch (dress) {
      case 'birds': for (let i = 0; i < 3; i++) bird(((i * 331 + 90 + t * 14) % (Wd + 80)) - 40, H * (0.16 + i * 0.1), R * 0.02, 'rgba(40,70,110,.65)'); break;
      case 'kites': for (let i = 0; i < 2; i++) { const x = Wd * (0.25 + i * 0.45) + Math.sin(t * 0.9 + i * 2.4) * R * 0.05, y = H * (0.2 + i * 0.14) + Math.cos(t * 1.1 + i) * R * 0.03, s = R * 0.055; g.save(); g.translate(x, y); g.rotate(Math.sin(t + i) * 0.25); g.fillStyle = i ? '#ff8a5a' : '#ffd24a'; g.strokeStyle = '#7a3a10'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.7, 0); g.lineTo(0, s); g.lineTo(-s * 0.7, 0); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, s); g.quadraticCurveTo(s * 0.4, s * 1.7, 0, s * 2.4); g.stroke(); g.restore(); } break;
      case 'cloudsea': g.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 3; i++) { const x = Wd * (0.18 + i * 0.32), y = H * (0.72 + (i % 2) * 0.1), r = R * 0.1; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.arc(x + r, y + r * 0.2, r * 0.8, 0, 6.3); g.arc(x - r, y + r * 0.25, r * 0.75, 0, 6.3); g.fill(); } break;
      case 'balloons': for (let i = 0; i < 2; i++) { const x = Wd * (0.22 + i * 0.5) + Math.sin(t * 0.5 + i * 2) * R * 0.04, y = H * (0.24 + i * 0.16) - ((cam * sy * 0.12 + i * 40) % (H * 0.2)), s = R * 0.07; g.fillStyle = i ? '#e8564a' : '#2ab8a8'; g.beginPath(); g.ellipse(x, y, s * 0.8, s, 0, 0, 6.3); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - s * 0.8, y - s * 0.25, s * 1.6, s * 0.22); g.strokeStyle = '#5a3a1a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - s * 0.4, y + s * 0.85); g.lineTo(x - s * 0.22, y + s * 1.35); g.moveTo(x + s * 0.4, y + s * 0.85); g.lineTo(x + s * 0.22, y + s * 1.35); g.stroke(); g.fillStyle = '#a0682a'; g.fillRect(x - s * 0.26, y + s * 1.35, s * 0.52, s * 0.34); } break;
      case 'rainbow': { const cx = Wd * 0.82, cy = H * 0.34; const cols = ['#ff5a4a', '#ff9a3a', '#ffd24a', '#5ac850', '#4a9ae8', '#9a5ad8']; g.lineWidth = R * 0.022; for (let i = 0; i < cols.length; i++) { g.strokeStyle = cols[i]; g.globalAlpha = 0.75; g.beginPath(); g.arc(cx, cy, R * (0.1 + i * 0.024), Math.PI, 6.3); g.stroke(); } g.globalAlpha = 1; break; }
      case 'sunset': { const x = Wd * 0.78, y = H * 0.3, r = R * 0.11; const grad = g.createRadialGradient(x, y, r * 0.2, x, y, r * 1.7); grad.addColorStop(0, 'rgba(255,230,150,.95)'); grad.addColorStop(0.45, 'rgba(255,170,80,.55)'); grad.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = grad; g.beginPath(); g.arc(x, y, r * 1.7, 0, 6.3); g.fill(); g.fillStyle = '#ffdf7a'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); for (let i = 0; i < 3; i++) bird(Wd * (0.14 + i * 0.1), H * (0.2 + i * 0.07), R * 0.018, 'rgba(90,40,20,.7)'); break; }
      case 'stars': star(36, 3); break;
      case 'moon': star(24, 7); { const x = Wd * 0.8, y = H * 0.22, r = R * 0.085; g.fillStyle = '#f5efc8'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.fillStyle = 'rgba(190,180,130,.5)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.2, r * 0.2, 0, 6.3); g.arc(x + r * 0.25, y + r * 0.35, r * 0.15, 0, 6.3); g.fill(); const sc = this._skyColors(cam + 8); g.fillStyle = sc[0]; g.beginPath(); g.arc(x + r * 0.42, y - r * 0.3, r * 0.86, 0, 6.3); g.fill(); break; }
      case 'galaxy': star(48, 11); { const x = Wd * 0.2, y = H * 0.24, r = R * 0.07; g.fillStyle = '#c86ad8'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.3, r * 0.4, r * 0.25, -0.6, 0, 6.3); g.fill(); g.strokeStyle = '#ffd24a'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + r * 0.25, r * 1.5, r * 0.36, -0.25, 0, 6.3); g.stroke(); const sx2 = ((t * 90) % (Wd + 200)) - 100, sy2 = H * 0.14 + ((t * 36) % (H * 0.25)); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(sx2, sy2); g.lineTo(sx2 - 44, sy2 + 20); g.stroke(); break; }
      default: break;
    }
  }

  /** A power-up drawn in code, in the game's own cartoon style — the fallback used to be
   *  🚀/🚁 emoji text (the art hooks for jetpack/propeller were never even requested, so
   *  the emoji always showed). If art/jetpack.webp or art/propeller.webp ever ships, the
   *  picture wins and this painter is skipped. (x, y) is the centre, w the full width. */
  _item(g, kind, x, y, w) {
    g.save(); g.translate(x, y);
    g.lineWidth = Math.max(1.5, w * 0.045); g.strokeStyle = '#2a2a3a'; g.lineJoin = 'round';
    if (kind === 'jetpack') {
      const flick = 0.75 + 0.25 * Math.sin(this.clock * 13 + x * 0.7);
      for (const sgn of [-1, 1]) { // twin exhaust flames, always lit so the pickup reads as "fast!"
        g.fillStyle = '#ff8a2a'; g.beginPath(); g.moveTo(sgn * w * 0.16 - w * 0.07, w * 0.34); g.lineTo(sgn * w * 0.16 + w * 0.07, w * 0.34); g.lineTo(sgn * w * 0.16, w * (0.34 + 0.3 * flick)); g.closePath(); g.fill();
        g.fillStyle = '#ffd24a'; g.beginPath(); g.moveTo(sgn * w * 0.16 - w * 0.035, w * 0.34); g.lineTo(sgn * w * 0.16 + w * 0.035, w * 0.34); g.lineTo(sgn * w * 0.16, w * (0.34 + 0.17 * flick)); g.closePath(); g.fill();
      }
      for (const sgn of [-1, 1]) { // two silver tanks with red caps
        const tx = sgn * w * 0.16;
        const grad = g.createLinearGradient(tx - w * 0.13, 0, tx + w * 0.13, 0);
        grad.addColorStop(0, '#e8eef5'); grad.addColorStop(0.5, '#aebfd2'); grad.addColorStop(1, '#7e93ab');
        g.fillStyle = grad; g.beginPath(); g.roundRect(tx - w * 0.13, -w * 0.3, w * 0.26, w * 0.64, w * 0.1); g.fill(); g.stroke();
        g.fillStyle = '#e8564a'; g.beginPath(); g.roundRect(tx - w * 0.09, -w * 0.42, w * 0.18, w * 0.14, w * 0.05); g.fill(); g.stroke();
      }
      g.fillStyle = '#5a6a86'; g.beginPath(); g.roundRect(-w * 0.3, -w * 0.05, w * 0.6, w * 0.13, w * 0.05); g.fill(); g.stroke(); // strap band
    } else if (kind === 'bubble') { // safety bubble: monsters bounce off for a few seconds
      g.fillStyle = 'rgba(150,220,255,.45)'; g.beginPath(); g.arc(0, 0, w * 0.4, 0, 6.3); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-w * 0.14, -w * 0.15, w * 0.09, w * 0.05, -0.6, 0, 6.3); g.fill();
    } else { // propeller hat
      const spin = Math.abs(Math.cos(this.clock * 35 + x * 0.5));
      g.strokeStyle = '#2a2a3a'; g.beginPath(); g.moveTo(0, w * 0.08); g.lineTo(0, -w * 0.3); g.stroke(); // mast
      g.fillStyle = '#e8564a'; g.beginPath(); g.ellipse(0, -w * 0.36, w * (0.08 + 0.42 * spin), w * 0.075, 0, 0, 6.3); g.fill(); g.stroke(); // blade (width pulses = spinning)
      g.fillStyle = '#ffb03a'; g.beginPath(); g.arc(0, -w * 0.36, w * 0.07, 0, 6.3); g.fill(); g.stroke(); // hub
      g.fillStyle = '#2ab8a8'; g.beginPath(); g.arc(0, w * 0.12, w * 0.3, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); // cap dome
      g.fillStyle = '#1f8a7c'; g.beginPath(); g.roundRect(-w * 0.34, w * 0.08, w * 0.68, w * 0.09, w * 0.04); g.fill(); g.stroke(); // brim
    }
    g.restore();
  }

  _creature(g, x, y, sx, p) {
    if (x < -sx || x > this.cw + sx) return;
    const s = sx * 0.55; const squash = p.vy > 6 ? 1.12 : p.vy < -6 ? 0.92 : 1;
    g.save(); g.translate(x, y); g.scale(p.face >= 0 ? 1 : -1, 1);
    if (ART.hero) { const a = s * 0.6; /* the picture is drawn 40% smaller (owner 2026-11-26); the jump rules are unchanged */ pic(g, ART.hero, a * 0.15, -a * 1.1 * (p.vy > 6 ? 0.98 : 1), a * 3.0 * (squash > 1 ? 0.97 : 1)); }
    else {
    g.fillStyle = '#b8e84a'; g.strokeStyle = '#3a5a1a'; g.lineWidth = 2.5;
    g.beginPath(); g.ellipse(0, -s * 1.1, s * 0.95, s * 1.05 * squash, 0, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(s * 0.15, -s * 1.45, s * 0.3, 0, 6.3); g.arc(s * 0.6, -s * 1.4, s * 0.26, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = '#111'; g.beginPath(); g.arc(s * 0.22, -s * 1.43, s * 0.12, 0, 6.3); g.arc(s * 0.66, -s * 1.38, s * 0.1, 0, 6.3); g.fill();
    g.fillStyle = '#7ac82a'; g.beginPath(); g.ellipse(s * 1.05, -s * 1.15, s * 0.55, s * 0.28, 0, 0, 6.3); g.fill(); g.stroke(); // long snout
    g.fillStyle = '#5a9a1a'; for (const fx of [-0.55, 0.45]) { g.beginPath(); g.ellipse(fx * s, -s * 0.1 + (p.vy > 0 ? -s * 0.2 : 0), s * 0.32, s * 0.22, 0, 0, 6.3); g.fill(); g.stroke(); }
    g.strokeStyle = '#3a5a1a'; g.lineWidth = 3; g.beginPath(); g.moveTo(-s * 0.9, -s * 1.5); g.lineTo(-s * 1.3, -s * 1.9); g.stroke();
    }
    if (p.fly > 0) { if (p.flyKind === 'jetpack') this._item(g, 'jetpack', -s * 0.95, -s * 1.0, s * 1.15); else this._item(g, 'propeller', 0, -s * 2.35, s * 1.2); }
    if (p.shield > 0 && (p.shield > 1.5 || Math.floor(this.clock * 10) % 2)) { g.globalAlpha = 0.4; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -s, s * 1.6, 0, 6.3); g.fill(); g.globalAlpha = 1; }
    g.restore();
  }

  pause() { this.sound.suspend(); if (this.mode === 'play' && !this.paused) this.togglePause(); }
  dispose() { cancelAnimationFrame(this.raf); this.sound.dispose(); this.voice.dispose(); if (this.view) this.view.dispose(); document.removeEventListener('pointerdown', this._voiceArm, true); if (this.ro) this.ro.disconnect(); document.removeEventListener('visibilitychange', this._onVis); window.removeEventListener('keydown', this._onKey); this.root.remove(); }
}

const api = { start(el, config, post) { const g = new Game(el, config || {}, post); api.last = g; return { dispose: () => g.dispose(), pause: () => g.pause() }; } };
window.SkyJumper = api;
export default api;

