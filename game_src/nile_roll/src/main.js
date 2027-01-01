// «كورة على النيل» (Nile Roll). Entry: window.NileRoll.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Roll a ball along a high winding road over twelve places of Egypt: drag sideways to steer, up to hurry, down to creep.
// Three.js, all art and sound made in code.
import { h, makeI18n, css, clamp } from '../../cozy_kit/ui.js';
import { Game, LEVELS, buildLevel, normalizeSave } from './sim.js';
import { View, PLACES, SKINS } from './view.js';
import { Sound } from './audio.js';

const I = makeI18n({
  title: ['كورة على النيل', 'Nile Roll'],
  play: ['يلا ندحرج', 'Play'],
  balls: ['الكور', 'Balls'],
  levels: ['المراحل', 'Levels'],
  level: ['المرحلة', 'Level'],
  pause: ['استراحة', 'Paused'],
  resume: ['كمّل', 'Resume'],
  replay: ['العب تاني', 'Play again'],
  next: ['المرحلة الجاية', 'Next level'],
  back: ['رجوع', 'Back'],
  exit: ['خروج', 'Exit'],
  hint: ['اسحب يمين وشمال عشان توجّه، ولفوق عشان تسرّع', 'Drag sideways to steer, up to go faster'],
  check: ['نقطة حفظ!', 'Checkpoint!'],
  again: ['ولا يهمك، تاني!', 'No worries, again!'],
  done_m: ['شاطر! وصلت للآخر', 'Well done, you made it!'],
  done_f: ['شاطرة! وصلتي للآخر', 'Well done, you made it!'],
  coins: ['عملات', 'Coins'],
  pals: ['كرات صغيرة معاك', 'marbles with you'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
});
const t = I.t, num = I.num;

const CSS = `
.nr-top{align-items:center;direction:ltr}
.nr-root.nr-rtl .nr-card{direction:rtl}
.nr-name{position:absolute;left:50%;transform:translateX(-50%);top:max(calc(var(--u)*15),calc(env(safe-area-inset-top) + var(--u)*13));text-align:center;white-space:nowrap;line-height:1.2}
.nr-name small{display:block;font-size:.72em;opacity:.95}
.nr-land .nr-name{top:max(calc(var(--u)*2.5),env(safe-area-inset-top))}
.nr-way{position:absolute;left:18%;right:18%;top:max(calc(var(--u)*27),calc(env(safe-area-inset-top) + var(--u)*25));height:calc(var(--u)*2.4)}
.nr-land .nr-way{top:auto;bottom:calc(var(--u)*3)}
.nr-say{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(.7);font-weight:900;font-size:calc(var(--u)*7);color:#fff;-webkit-text-stroke:calc(var(--u)*.8) #1d3a5a;paint-order:stroke fill;white-space:nowrap;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}
.nr-say.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.nr-root div.nr-hint{white-space:normal;text-align:center;width:max-content;max-width:88%;top:auto;bottom:calc(var(--u)*14);line-height:1.4}
.nr-pop{position:absolute;pointer-events:none;font-weight:900;direction:ltr;font-size:calc(var(--u)*9);color:#ffe04a;-webkit-text-stroke:calc(var(--u)*.9) #5a3a08;paint-order:stroke fill;animation:nrpop .7s ease-out forwards}
@keyframes nrpop{from{transform:translate(-50%,-140%) scale(.6);opacity:1}to{transform:translate(-50%,-320%) scale(1.1);opacity:0}}
.nr-balls{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2);width:100%}
.nr-ball{border:calc(var(--u)*.5) solid rgba(255,255,255,.5);border-radius:calc(var(--u)*4);background:rgba(0,0,0,.18);color:#fff;font-family:inherit;font-weight:900;font-size:calc(var(--u)*3.2);padding:calc(var(--u)*1.4);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.8)}
.nr-ball canvas{position:static;width:calc(var(--u)*13);height:calc(var(--u)*13);border-radius:50%;box-shadow:inset 0 0 0 1px #0004}
.nr-ball.on{border-color:#ffe04a;background:rgba(255,224,74,.25)}
.nr-root.nr-land .nr-lvs{grid-template-columns:repeat(6,1fr)}
`;

class NileRoll {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    I.setLang(config.lang);
    I.setGirl(config.gender === 'girl');
    this.easy = (Number(config.age) || 5) <= 4;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    if (!document.getElementById('nr-style')) document.head.append(h('style', { id: 'nr-style' }, css('nr', '#2aa0c8', '#1a5a8a') + CSS));
    this.cv = h('canvas');
    this.layer = h('div', { class: 'nr-layer' });
    this.root = h('div', { class: `nr-root${I.getLang() === 'en' ? '' : ' nr-rtl'}` }, this.cv, this.layer);
    el.append(this.root);
    this.view = new View(this.cv);
    this.view.setSkin(this.save.skin);
    this.mode = 'menu';
    this.keys = new Set();
    this.drag = null;
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.last = performance.now();
    this.t0 = this.last;
    this._fonts().then(() => { if (!this.dead) { this.showMenu(); this._loop(); } });
  }

  async _fonts() {
    try {
      const f = new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' });
      await Promise.race([f.load().then((ff) => document.fonts.add(ff)), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _resize() {
    const r = this.el.getBoundingClientRect();
    const w = r.width || window.innerWidth, hh = r.height || window.innerHeight;
    this.u = Math.min(w, hh * (w > hh ? 0.86 : 0.62)) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
    this.root.classList.toggle('nr-land', w > hh);
    this.view.resize(w, hh, Math.min(window.devicePixelRatio || 1, 1.5));
  }

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || this.mode !== 'play') return;
      this.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY };
    });
    root.addEventListener('pointermove', (e) => { if (this.drag && e.pointerId === this.drag.id) { this.drag.x = e.clientX; this.drag.y = e.clientY; } });
    const up = (e) => { if (this.drag && e.pointerId === this.drag.id) this.drag = null; };
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (!['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's'].includes(k)) return;
      e.preventDefault();
      if (e.type === 'keydown') this.keys.add(k); else this.keys.delete(k);
    };
    window.addEventListener('keydown', this._onKey); window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) { this.sound.suspend(); this._pause(); } else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
  }

  _input() {
    const has = (a, b) => this.keys.has(a) || this.keys.has(b);
    let steer = (has('arrowright', 'd') ? 1 : 0) - (has('arrowleft', 'a') ? 1 : 0);
    let drive = (has('arrowup', 'w') ? 1 : 0) - (has('arrowdown', 's') ? 1 : 0);
    const d = this.drag;
    if (d) {
      const Rx = this.u * 14, Ry = this.u * 18;
      // the finger's resting place follows it, so turning back answers at once
      if (d.x - d.x0 > Rx) d.x0 = d.x - Rx; else if (d.x0 - d.x > Rx) d.x0 = d.x + Rx;
      steer = (d.x - d.x0) / Rx;
      drive = clamp((d.y0 - d.y) / Ry, -1, 1);
    }
    return { steer, drive };
  }

  _clear() { this.layer.replaceChildren(); this.hud = null; this.sayEl = null; }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }

  _soundBtn() {
    const b = h('button', { class: 'nr-round', 'aria-label': 'sound', style: 'margin-left:auto' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', () => { this.sound.unlock(); this.sound.setMuted(!this.sound.muted); this.save.muted = this.sound.muted; this._saveNow(); b.textContent = this.sound.muted ? '🔇' : '🔊'; });
    return b;
  }

  _say(text, secs = 1.3) {
    if (!this.sayEl) return;
    this.sayEl.textContent = text;
    this.sayEl.classList.add('show');
    clearTimeout(this._st);
    this._st = setTimeout(() => this.sayEl?.classList.remove('show'), secs * 1000);
  }

  _pop(text) {
    const p = this.view.ballScreen();
    const d = h('div', { class: 'nr-pop', style: `left:${p.x}px;top:${p.y}px` }, text);
    this.layer.append(d);
    setTimeout(() => d.remove(), 700);
  }

  _name(n) {
    const P = PLACES[n - 1];
    return I.getLang() === 'en' ? [P.en] : [P.ar, h('small', {}, P.en)];
  }

  showMenu() {
    this.mode = 'menu';
    this.drag = null;
    this.n = this.save.unlocked;
    this._show(this.n);
    this.sound.setBed(null);
    this._clear();
    const grid = h('div', { class: 'nr-lvs' }, PLACES.map((P, i) => {
      const n = i + 1, locked = n > this.save.unlocked, st = this.save.stars[n] || 0;
      return h('button', { class: `nr-lv${locked ? ' lock' : ''}`, 'aria-label': `${t('level')} ${n}`, title: I.getLang() === 'en' ? P.en : P.ar, onclick: () => (locked ? this.sound.play('bump') : this.start(n)) },
        h('i', {}, locked ? '🔒' : num(n)), h('div', {}, locked ? '' : '⭐'.repeat(st)));
    }));
    this.layer.append(
      h('div', { class: 'nr-top' }, h('button', { class: 'nr-round', 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, '←'), this._soundBtn()),
      h('div', { class: 'nr-dim', style: 'background:none;pointer-events:none' }, h('div', { class: 'nr-card' },
        h('div', { class: 'nr-logo' }, t('title')),
        grid,
        h('button', { class: 'nr-btn', onclick: () => this.start(this.save.unlocked) }, '▶ ', t('play')),
        h('button', { class: 'nr-btn dark', onclick: () => this.showBalls() }, '⚽ ', t('balls'), ` · 🪙 ${num(this.save.coins)}`))));
  }

  showBalls() {
    this._clear();
    const cards = SKINS.map((s) => {
      const owned = this.save.skins.includes(s.id);
      const cv = h('canvas', { width: 96, height: 96 });
      const g = cv.getContext('2d');
      const map = this.view.skinImage(s.id);
      g.beginPath(); g.arc(48, 48, 46, 0, 7); g.clip();
      g.drawImage(map, 120, 30, 200, 200, 0, 0, 96, 96);
      const gr = g.createRadialGradient(32, 28, 6, 48, 48, 50); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.45, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)');
      g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
      return h('button', { class: `nr-ball${this.save.skin === s.id ? ' on' : ''}`, onclick: () => {
        if (!owned) {
          if (this.save.coins < s.cost) { this.sound.play('bump'); return; }
          this.save.coins -= s.cost; this.save.skins.push(s.id); this.sound.play('win');
        } else this.sound.play('coin');
        this.save.skin = s.id; this.view.setSkin(s.id); this._saveNow(); this.showBalls();
      } }, cv, h('span', {}, I.getLang() === 'en' ? s.en : s.ar), h('span', {}, owned ? (this.save.skin === s.id ? '✓' : '') : `🪙 ${num(s.cost)}`));
    });
    this.layer.append(h('div', { class: 'nr-dim' }, h('div', { class: 'nr-card' },
      h('div', { class: 'nr-title' }, t('balls'), ` · 🪙 ${num(this.save.coins)}`),
      h('div', { class: 'nr-balls' }, cards),
      h('button', { class: 'nr-btn', onclick: () => this.showMenu() }, t('back')))));
  }

  _show(n) {
    this.gm = new Game(n, this.easy);
    this.view.build(this.gm.level);
    this.view.lastS = undefined; this.view.lastX = undefined;
  }

  start(n) {
    this.n = n;
    this._show(n);
    this.mode = 'play';
    this.drag = null;
    this._clear();
    this.sound.play('check');
    const coins = h('div', { class: 'nr-pill' });
    const bar = h('b');
    this.sayEl = h('div', { class: 'nr-say' });
    this.hintEl = h('div', { class: `nr-hint${n <= 2 ? ' show' : ''}` }, '👆 ', t('hint'));
    this.hud = { coins, bar, got: -1 };
    this.layer.append(
      h('div', { class: 'nr-top' }, h('button', { class: 'nr-round', 'aria-label': t('pause'), onclick: () => this._pause() }, '⏸'), coins, this._soundBtn()),
      h('div', { class: 'nr-pill nr-name' }, this._name(n)),
      h('div', { class: 'nr-bar nr-way' }, bar), this.sayEl, this.hintEl);
    clearTimeout(this._ht);
    this._ht = setTimeout(() => this.hintEl?.classList.remove('show'), 6000);
  }

  _pause() {
    if (this.mode !== 'play') return;
    this.mode = 'paused';
    this.drag = null; this.keys.clear();
    const box = h('div', { class: 'nr-dim' }, h('div', { class: 'nr-card' },
      h('div', { class: 'nr-title' }, t('pause')),
      h('button', { class: 'nr-btn', onclick: () => { box.remove(); this.mode = 'play'; this.last = performance.now(); } }, '▶ ', t('resume')),
      h('button', { class: 'nr-btn alt', onclick: () => this.start(this.n) }, '↻ ', t('replay')),
      h('button', { class: 'nr-btn dark', onclick: () => this.showMenu() }, t('levels'))));
    this.layer.append(box);
  }

  _win(stars) {
    this.mode = 'won';
    const got = this.gm.coins;
    this.save.coins += got;
    this.save.stars[this.n] = Math.max(this.save.stars[this.n] || 0, stars);
    if (this.n < LEVELS) this.save.unlocked = Math.max(this.save.unlocked, this.n + 1);
    this._saveNow();
    this.sound.play('win');
    this.sound.setBed(null);
    this.layer.append(h('div', { class: 'nr-dim' }, h('div', { class: 'nr-card' },
      h('div', { class: 'nr-title' }, t('done')),
      h('div', { class: 'nr-small' }, `${t('level')} ${num(this.n)} · 🪙 ${num(got)}/${num(this.gm.level.coins.length)}`),
      this.gm.friends ? h('div', { class: 'nr-small' }, `🔵 ${num(this.gm.friends)} ${t('pals')}`) : null,
      h('div', { class: 'nr-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= stars ? '' : 'off' }, '⭐'))),
      this.n < LEVELS ? h('button', { class: 'nr-btn', onclick: () => this.start(this.n + 1) }, t('next'), ' ▶') : null,
      h('button', { class: 'nr-btn alt', onclick: () => this.start(this.n) }, '↻ ', t('replay')),
      h('button', { class: 'nr-btn dark', onclick: () => this.showMenu() }, t('levels')))));
  }

  _tick(dt) {
    const g = this.gm;
    for (const e of g.step(dt, this._input())) {
      if (e.type === 'coin') { const c = g.level.coins[e.i]; this.sound.play('coin'); this.view.burst(c.s, c.x, c.y, 0xffe04a, 6); this._pop(`+${num(1)}`); }
      else if (e.type === 'friends') { this.sound.play('check'); this._pop(`+${num(e.add)}`); this._say(`${num(e.total - e.add)} + ${num(e.add)} = ${num(e.total)}`, 1.6); }
      else if (e.type === 'jump') this.sound.play('jump');
      else if (e.type === 'land') { this.sound.play('land'); this.view.burst(g.s, g.x, -0.5, 0xffffff, 8); }
      else if (e.type === 'boost') this.sound.play('boost');
      else if (e.type === 'tap') this.sound.play('land');
      else if (e.type === 'bump') { this.sound.play('bump'); this.view.burst(g.s, g.x, 0, 0xff7a3a, 10); }
      else if (e.type === 'fall') this.sound.play('fall');
      else if (e.type === 'respawn') { this.view.snap = true; this._say(t('again')); }
      else if (e.type === 'check') { this.sound.play('check'); this.view.check(e.i); this._say(t('check')); }
      else if (e.type === 'won') { this.mode = 'wait'; for (const [x, c] of [[-2, 0xff5a8a], [0, 0xffe04a], [2, 0x5ad0ff]]) this.view.burst(g.s + 3, x, 2, c, 13); this._say(t('done'), 1.2); this._wt = setTimeout(() => this._win(e.stars), 1100); }
    }
    this.sound.roll(g.air || g.falling ? 0 : Math.abs(g.vs));
    if (this.hud) {
      if (this.hud.got !== g.coins) { this.hud.got = g.coins; this.hud.coins.textContent = `🪙 ${num(g.coins)}`; }
      this.hud.bar.style.width = `${g.progress * 100}%`;
    }
  }

  _loop() {
    this._raf = requestAnimationFrame(() => this._loop());
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (this.mode === 'play') this._tick(dt);
    else if (this.mode === 'wait') this.gm.s = Math.min(this.gm.s + 4 * dt, this.gm.level.length + 8);
    else this.sound.roll(0);
    this.view.draw(this.gm, (now - this.t0) / 1000, this.mode === 'paused' ? 0 : dt);
  }

  pause() { this._pause(); this.sound.suspend(); }

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this._raf);
    clearTimeout(this._st); clearTimeout(this._ht); clearTimeout(this._wt);
    this.sound.dispose();
    this.view.dispose();
    this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKey);
    this.root.remove();
  }
}

void buildLevel;

const api = {
  start(el, config, post) {
    const g = new NileRoll(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.NileRoll = api;
export default api;
