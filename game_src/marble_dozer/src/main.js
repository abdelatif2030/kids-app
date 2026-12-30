// «جرّافة الكرات» — Marble Dozer. Entry: window.MarbleDozer.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A physics puzzle (like the owner's video, drawn from scratch): drag to drive a little yellow bulldozer in a wooden arena on a toy mat,
// pushing coloured marbles into the matching hole before the time runs out, with walls, bumpers, conveyor belts, ramps, moving walls and
// multiplier gates; stars by the time left. 2D canvas with a tilted (perspective) look, all art and sound made in code. Ten levels.
import { Game, AW, AH, MR, COLORS, LEVELS, levelDef, normalizeSave } from './sim.js';
import { Sound } from './audio.js';
import { View, PLACES } from './view3d.js';
import { setLang, setGirl, getLang, t, num } from './i18n.js';

const CSS = `
.md-root.md-land .md-card{max-height:94%;overflow:auto}
.md-root.md-land .md-stars{font-size:calc(var(--u)*7)}
.md-root .md-pill canvas{position:static;inset:auto;flex:none}
.md-stick{position:absolute;display:none;width:calc(var(--u)*24);height:calc(var(--u)*24);margin:calc(var(--u)*-12) 0 0 calc(var(--u)*-12);border-radius:50%;border:3px solid rgba(255,255,255,.85);background:rgba(255,255,255,.16);pointer-events:none;box-sizing:border-box}
.md-stick i{position:absolute;left:50%;top:50%;width:42%;height:42%;margin:-21% 0 0 -21%;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 2px 8px rgba(0,0,0,.35)}
.md-pop{position:absolute;transform:translate(-50%,-50%);font-weight:900;font-size:calc(var(--u)*6);color:#8aff6a;-webkit-text-stroke:calc(var(--u)*.7) #2a3a1a;paint-order:stroke fill;pointer-events:none;animation:mdPop .9s ease-out forwards}
@keyframes mdPop{to{transform:translate(-50%,-220%);opacity:0}}
.md-ribbon{text-align:center;line-height:1.15}
.md-ribbon small{display:block;font-size:.72em;opacity:.92}
.md-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#3a2a5a;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#f6e6ff}
.md-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.md-layer{position:absolute;inset:0;pointer-events:none}
.md-layer button,.md-layer .md-card{pointer-events:auto}
.md-top{position:absolute;top:max(calc(var(--u)*1.5),env(safe-area-inset-top));left:calc(var(--u)*2);right:calc(var(--u)*2);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.2);direction:ltr}
.md-ribbon{background:linear-gradient(180deg,#ffb84a,#f08a1a);border:calc(var(--u)*.5) solid #fff;color:#fff;font-weight:900;font-size:calc(var(--u)*3.4);padding:calc(var(--u)*.5) calc(var(--u)*5);border-radius:calc(var(--u)*1.4);text-shadow:0 2px 0 #a85a0a;box-shadow:0 calc(var(--u)*.5) 0 rgba(90,40,140,.4)}
.md-timer{display:flex;align-items:center;gap:calc(var(--u)*1.4);background:rgba(58,30,100,.9);border:calc(var(--u)*.4) solid #fff;border-radius:99px;padding:calc(var(--u)*.7) calc(var(--u)*2.4);color:#fff;font-weight:900;font-size:calc(var(--u)*4.4);min-width:calc(var(--u)*50)}
.md-timer .bar{flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden;position:relative}
.md-timer .bar b{display:block;height:100%;background:linear-gradient(180deg,#7af05a,#3fb82a);border-radius:99px;transition:width .2s}
.md-timer .bar b.low{background:linear-gradient(180deg,#ff9a6a,#e8503a)}
.md-timer .st{letter-spacing:calc(var(--u)*.2);font-size:calc(var(--u)*3.2)}
.md-timer .st i{font-style:normal}.md-timer .st i.off{filter:grayscale(1);opacity:.35}
.md-counts{display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center}
.md-pill{display:flex;align-items:center;gap:calc(var(--u)*1.2);background:#fff;border:calc(var(--u)*.5) solid #4a8ae8;border-radius:99px;padding:calc(var(--u)*.6) calc(var(--u)*2.6);font-weight:900;font-size:calc(var(--u)*4);box-shadow:0 calc(var(--u)*.5) 0 rgba(90,40,140,.3);min-width:calc(var(--u)*17)}
.md-pill i{width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);display:inline-block}
.md-pill.done{border-color:#3fb82a;background:#eaffea}
.md-round{position:absolute;top:max(calc(var(--u)*1.5),env(safe-area-inset-top));width:calc(var(--u)*8.6);height:calc(var(--u)*8.6);border-radius:50%;font-size:calc(var(--u)*4);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,#b88aff,#7a3ad8);border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.5) 0 rgba(58,30,100,.5);pointer-events:auto;z-index:3}
.md-round:active{transform:translateY(calc(var(--u)*.4))}
.md-say{position:absolute;left:50%;top:34%;transform:translate(-50%,-50%) scale(.9);font-weight:900;font-size:calc(var(--u)*8);color:#6ae84a;-webkit-text-stroke:calc(var(--u)*.7) #1a5a1a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.8) 0 #1a5a1a;white-space:nowrap;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;text-align:center}
.md-say.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.md-say.gold{color:#ffd23a;-webkit-text-stroke-color:#7a4a00;text-shadow:0 calc(var(--u)*.8) 0 #7a4a00}
.md-say small{display:block;font-size:calc(var(--u)*3.6);color:#fff;-webkit-text-stroke:calc(var(--u)*.4) #3a2a5a}
.md-hint{position:absolute;left:50%;bottom:calc(var(--u)*14);transform:translateX(-50%);font-weight:900;font-size:calc(var(--u)*5);color:#fff;-webkit-text-stroke:calc(var(--u)*.5) #3a2a5a;paint-order:stroke fill;opacity:0;transition:opacity .3s;pointer-events:none;width:max-content;max-width:88%;white-space:normal}
.md-hint.show{opacity:1}
.md-dim{position:absolute;inset:0;background:rgba(58,30,100,.5);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*3);box-sizing:border-box;pointer-events:auto}
.md-card{background:linear-gradient(180deg,#a87af0,#6a3ad0);border:calc(var(--u)*.7) solid #fff;border-radius:calc(var(--u)*4.4);padding:calc(var(--u)*3.2) calc(var(--u)*4.4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.8);width:calc(var(--u)*72);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*1.6) calc(var(--u)*5) rgba(30,10,70,.5)}
.md-logo{font-size:calc(var(--u)*10);font-weight:900;color:#ffd23a;-webkit-text-stroke:calc(var(--u)*.8) #7a1a4a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*1) 0 #4a0a2a;text-align:center;line-height:1.1}
.md-title{font-size:calc(var(--u)*6.4);font-weight:900;color:#ff6a9a;-webkit-text-stroke:calc(var(--u)*.6) #fff;paint-order:stroke fill;text-align:center}
.md-small{font-size:calc(var(--u)*3.6);font-weight:700;text-align:center}
.md-stars{font-size:calc(var(--u)*11)}.md-stars .off{filter:grayscale(1);opacity:.3}
.md-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.6) calc(var(--u)*6);min-height:calc(var(--u)*11.5);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.8) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.md-btn.alt{background:linear-gradient(180deg,#ffb84a,#f08a1a);box-shadow:0 calc(var(--u)*.8) 0 #a85a0a}
.md-btn.dark{background:linear-gradient(180deg,#8a6ad8,#5a3aa8);box-shadow:0 calc(var(--u)*.8) 0 #2a1a6a;font-size:calc(var(--u)*4.2)}
.md-btn:active{transform:translateY(calc(var(--u)*.5))}
.md-btn:focus-visible,.md-round:focus-visible,.md-lv:focus-visible{outline:calc(var(--u)*.7) solid #ffd23a;outline-offset:calc(var(--u)*.5)}
.md-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:calc(var(--u)*1.6);width:100%}
.md-lv{aspect-ratio:1;border-radius:calc(var(--u)*2.6);border:none;font-family:inherit;font-weight:900;font-size:calc(var(--u)*6);color:#fff;background:linear-gradient(180deg,#ffb84a,#f08a1a);box-shadow:0 calc(var(--u)*.7) 0 #a85a0a;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}
.md-lv small{font-size:calc(var(--u)*2.4)}
.md-lv.lock{background:linear-gradient(180deg,#c8c8d8,#9a9aaa);box-shadow:0 calc(var(--u)*.7) 0 #6a6a7a}
@media (orientation:landscape){.md-card{width:calc(var(--u)*100);max-width:94vw}.md-lv{aspect-ratio:auto;min-width:44px;min-height:max(44px,calc(var(--u)*8))}.md-btn{min-height:44px}}
.md-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;min-height:44px;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`;

function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}

const TAU = Math.PI * 2;
const RING = ['#2a8ae8', '#e8323a', '#f0b010', '#2fa85a', '#8a4ad8'];

/** The shape of each colour's hole (the picture's circle, triangle, star ...), as a small path drawer. */
function shapePath(g, k, x, y, r) {
  g.beginPath();
  if (k === 0) g.arc(x, y, r, 0, TAU);
  else if (k === 1) { g.moveTo(x, y - r); g.lineTo(x + r * 0.95, y + r * 0.7); g.lineTo(x - r * 0.95, y + r * 0.7); g.closePath(); }
  else if (k === 2) { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); }
  else if (k === 3) { g.rect(x - r * 0.8, y - r * 0.8, r * 1.6, r * 1.6); }
  else { g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); }
}

class Game2 {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.easy = this.age <= 4;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    if (!document.getElementById('md-style')) document.head.append(h('style', { id: 'md-style' }, CSS));
    this.root = h('div', { class: 'md-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this.cv = h('canvas');
    this.root.append(this.cv);
    this.view = new View(this.cv);
    this.knob = h('i');
    this.stickEl = h('div', { class: 'md-stick' }, this.knob);
    this.layer = h('div', { class: 'md-layer' });
    this.root.append(this.stickEl, this.layer);
    this.mode = 'menu';
    this.gm = null;
    this.stick = null;
    this.keys = new Set();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._bind();
    this.t0 = performance.now();
    this.last = this.t0;
    this.view.build(levelDef(1), 1);
    this._fonts().then(() => { this.showMenu(); this._loop(); });
  }

  async _fonts() {
    try {
      const faces = [new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' })];
      await Promise.race([Promise.all(faces.map((f) => f.load().then((ff) => document.fonts.add(ff)))), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _resize() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch * (this.cw > this.ch ? 0.86 : 0.62)) / 100; // sideways: bigger words and buttons
    this.root.style.setProperty('--u', `${this.u}px`);
    // A phone held sideways: the tall arena is seen from its side so it fills the screen.
    this.rot = this.cw > this.ch * 1.3;
    this.root.classList.toggle('md-land', this.rot);
    this.view.resize(this.cw, this.ch, Math.min(window.devicePixelRatio || 1, 1.5), this.rot, this.rot ? Math.max(this.ch * 0.25, this.u * 19) : Math.max(this.ch * 0.14, this.u * 30));
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || this.mode !== 'play') return; const r = root.getBoundingClientRect(); this.stick = { x0: e.clientX - r.left, y0: e.clientY - r.top, x: e.clientX - r.left, y: e.clientY - r.top, id: e.pointerId }; this._hideHint(); });
    root.addEventListener('pointermove', (e) => { if (!this.stick || e.pointerId !== this.stick.id) return; const r = root.getBoundingClientRect(); this.stick.x = e.clientX - r.left; this.stick.y = e.clientY - r.top; });
    const up = (e) => { if (this.stick && e.pointerId === this.stick.id) this.stick = null; };
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's'].includes(k)) { e.preventDefault(); if (e.type === 'keydown') this.keys.add(k); else this.keys.delete(k); }
    };
    window.addEventListener('keydown', this._onKey); window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) { this.sound.suspend(); if (this.mode === 'play') this._pause(); } else this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'md-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => { this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden ? 'block' : 'none'; }, 700);
  }

  _input() {
    if (this.stick) {
      const R = this.u * 12;
      let dx = this.stick.x - this.stick.x0, dy = this.stick.y - this.stick.y0;
      const l = Math.hypot(dx, dy);
      if (l > R) { dx *= R / l; dy *= R / l; this.stick.x0 = this.stick.x - dx; this.stick.y0 = this.stick.y - dy; } // the base follows the finger
      return this._turn(dx / R, dy / R);
    }
    const k = this.keys;
    if (k.size) return this._turn((k.has('arrowright') || k.has('d') ? 1 : 0) - (k.has('arrowleft') || k.has('a') ? 1 : 0), (k.has('arrowdown') || k.has('s') ? 1 : 0) - (k.has('arrowup') || k.has('w') ? 1 : 0));
    return { sx: 0, sy: 0 };
  }

  /** Screen direction -> arena direction. */
  _turn(x, y) { return this.rot ? { sx: y, sy: -x } : { sx: x, sy: y }; }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.hud = null; }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _say(text, sub = '', secs = 1.6, gold = false) {
    if (!this.sayEl) return;
    this.sayEl.replaceChildren(text, sub ? h('small', {}, sub) : '');
    this.sayEl.className = `md-say show${gold ? ' gold' : ''}`;
    clearTimeout(this._st);
    this._st = setTimeout(() => this.sayEl && this.sayEl.classList.remove('show'), secs * 1000);
  }
  _hideHint() { if (this.hintEl) this.hintEl.classList.remove('show'); }
  _soundBtn() {
    const b = h('button', { class: 'md-round', style: 'right:calc(var(--u)*2)', 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', (e) => { e.stopPropagation(); this.sound.unlock(); this.sound.setMuted(!this.sound.muted); this.save.muted = this.sound.muted; this._saveNow(); b.textContent = this.sound.muted ? '🔇' : '🔊'; });
    return b;
  }
  _exitBtn() { return h('button', { class: 'md-round', style: 'left:calc(var(--u)*2)', 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'); }

  showMenu() {
    this.mode = 'menu';
    this.gm = null;
    this.view.build(levelDef(1), 1);
    this.sound.setMode('menu');
    this._clear();
    const done = Object.keys(this.save.stars).length;
    this.layer.append(this._exitBtn(), this._soundBtn(),
      h('div', { class: 'md-dim', style: 'background:none' }, h('div', { class: 'md-card' },
        h('div', { class: 'md-logo' }, t('title')),
        h('div', { class: 'md-small' }, '🚜 🔵 🔴 🟡'),
        h('div', { class: 'md-grid' }, Array.from({ length: LEVELS }, (_, i) => {
          const n = i + 1;
          const locked = n > this.save.unlocked;
          const st = this.save.stars[n] ?? 0;
          return h('button', { class: `md-lv${locked ? ' lock' : ''}`, title: PLACES[i].ar, 'aria-label': `${t('level')} ${n} ${PLACES[i][getLang() === 'en' ? 'en' : 'ar']}`, onclick: () => { if (locked) { this.sound.play('no'); return; } this.startLevel(n); } }, locked ? '🔒' : num(n), h('small', {}, locked ? '' : '⭐'.repeat(st) || '·'));
        })),
        h('button', { class: 'md-btn', onclick: () => this.startLevel(Math.min(this.save.unlocked, LEVELS)) }, '▶ ', t('play')),
        done >= LEVELS ? h('div', { class: 'md-small' }, t('allDone')) : null)));
  }

  startLevel(n) {
    this.n = n;
    this.gm = new Game(n, Math.floor(Math.random() * 1e9), this.easy);
    this.mode = 'play';
    this.stick = null;
    this.burst = { n: 0, t: 0 };
    this.lastTick = 99;
    this._build();
    this.sound.setMode('play');
    const d = this.gm.def;
    this.view.build(d, n);
    this._say(`${t('level').toUpperCase()} ${num(n)}`, t(d.name), 2.2, true);
    if (n === 1) { this.hintEl.classList.add('show'); this._hintT = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), 9000); }
  }

  _build() {
    this._clear();
    const d = this.gm.def;
    this.hud = { time: h('span'), bar: h('b'), stars: h('span', { class: 'st' }), counts: d.holes.map((hl, i) => ({ el: h('span'), pill: null, i })) };
    this.sayEl = h('div', { class: 'md-say' });
    this.hintEl = h('div', { class: 'md-hint' }, '👆 ', t('drag'));
    const pills = d.holes.map((hl, i) => {
      const cv = h('canvas', { width: 44, height: 44, style: 'width:calc(var(--u)*4.4);height:calc(var(--u)*4.4)' });
      const g = cv.getContext('2d'); g.fillStyle = RING[hl.c]; shapePath(g, hl.c, 22, 22, 18); g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke();
      const pill = h('div', { class: 'md-pill', style: `border-color:${RING[hl.c]}` }, cv, this.hud.counts[i].el);
      this.hud.counts[i].pill = pill;
      return pill;
    });
    this.layer.append(this._exitBtn(), h('button', { class: 'md-round', style: 'left:calc(var(--u)*2 + max(58px, var(--u)*8.6 + 12px))', 'aria-label': t('pause'), onclick: () => this._pause() }, '⏸'), this._soundBtn(),
      h('div', { class: 'md-top' },
        h('div', { class: 'md-ribbon' }, `${num(this.n)} · ${PLACES[(this.n - 1) % PLACES.length][getLang() === 'en' ? 'en' : 'ar']}`, getLang() === 'en' ? null : h('small', {}, PLACES[(this.n - 1) % PLACES.length].en)),
        h('div', { class: 'md-timer' }, '⏱ ', this.hud.time, h('div', { class: 'bar' }, this.hud.bar), this.hud.stars),
        h('div', { class: 'md-counts' }, pills)),
      this.sayEl, this.hintEl);
    this._hud();
  }

  _hud() {
    const g = this.gm;
    if (!g || !this.hud) return;
    const s = Math.max(0, Math.ceil(g.timeLeft));
    this.hud.time.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const f = g.timeLeft / g.def.time;
    this.hud.bar.style.width = `${f * 100}%`;
    this.hud.bar.classList.toggle('low', f < 0.25);
    const st = g.starsLive;
    this.hud.stars.replaceChildren(...[1, 2, 3].map((k) => h('i', { class: k <= st ? '' : 'off' }, '⭐')));
    this.hud.counts.forEach((c) => { const hl = g.holes[c.i]; c.el.textContent = `${num(Math.min(g.counts[c.i], hl.target))}/${num(hl.target)}`; c.pill.classList.toggle('done', g.done[c.i]); });
  }

  _pause() {
    if (this.mode !== 'play') return;
    this.mode = 'paused';
    this.layer.append(h('div', { class: 'md-dim', id: 'md-pause' }, h('div', { class: 'md-card' },
      h('div', { class: 'md-title' }, t('pause')),
      h('button', { class: 'md-btn', onclick: () => { document.getElementById('md-pause')?.remove(); this.mode = 'play'; this.last = performance.now(); } }, '▶ ', t('resume')),
      h('button', { class: 'md-btn alt', onclick: () => this.startLevel(this.n) }, '↻ ', t('replay')),
      h('button', { class: 'md-btn dark', onclick: () => this.showMenu() }, t('levels')))));
  }

  _winCard(stars) {
    this.save.stars[this.n] = Math.max(this.save.stars[this.n] ?? 0, stars);
    if (this.n + 1 > this.save.unlocked && this.n < LEVELS) this.save.unlocked = this.n + 1;
    this._saveNow();
    this.sound.play('win');
    this.mode = 'won';
    const last = this.n >= LEVELS;
    this.layer.append(h('div', { class: 'md-dim' }, h('div', { class: 'md-card' },
      h('div', { class: 'md-title' }, t('complete')),
      h('div', { class: 'md-small' }, `${t('level')} ${num(this.n)} · ${t('win')}`),
      h('div', { class: 'md-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= stars ? '' : 'off' }, '⭐'))),
      last ? h('div', { class: 'md-small' }, t('allDone')) : h('button', { class: 'md-btn', onclick: () => this.startLevel(this.n + 1) }, t('next'), ' ▶'),
      h('button', { class: 'md-btn alt', onclick: () => this.startLevel(this.n) }, '↻ ', t('replay')),
      h('button', { class: 'md-btn dark', onclick: () => this.showMenu() }, t('levels')))));
  }

  _loseCard() {
    this.sound.play('lose');
    this.mode = 'lost';
    this.layer.append(h('div', { class: 'md-dim' }, h('div', { class: 'md-card' },
      h('div', { class: 'md-title' }, t('timeup')), h('div', { class: 'md-small' }, t('timeupText')),
      h('button', { class: 'md-btn', onclick: () => this.startLevel(this.n) }, '↻ ', t('tryAgain')),
      h('button', { class: 'md-btn dark', onclick: () => this.showMenu() }, t('levels')))));
  }

  // ---- the loop -----------------------------------------------------------------------------------------------------

  _loop() {
    this._raf = requestAnimationFrame(() => this._loop());
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const time = (now - this.t0) / 1000;
    if (this.mode === 'play' && this.gm) this._tick(dt);
    this._draw(time, dt);
  }

  _tick(dt) {
    const g = this.gm;
    const inp = this._input();
    const ev = g.step(dt, inp);
    let click = 0;
    for (const e of ev) {
      if (e.type === 'score') { this.sound.play('score', (this.burst.n = this.burst.t > 0 ? this.burst.n + 1 : 1)); this.burst.t = 1.2; this.view.drop(e.x, e.y, e.c); if (this.burst.n === 8) { this._say(t('awesome'), '', 1.2); this.sound.play('awesome'); } }
      else if (e.type === 'refill') { this.sound.play('awesome'); this._say(t('refill'), '', 1.6); }
      else if (e.type === 'done') { this._say(`${t(COLORS[e.c])} ${t('done')}`, '', 1.5, true); this.sound.play('done'); }
      else if (e.type === 'gate') { this.sound.play('gate'); this._pop(`+${e.mul - 1}`, e.x, e.y); }
      else if (e.type === 'bump') { if (!this._bumpGate || performance.now() - this._bumpGate > 120) { this._bumpGate = performance.now(); this.sound.play('bump'); this.view.bump(e.x, e.y); } }
      else if (e.type === 'push') click++;
      else if (e.type === 'won') { this.mode = 'wait'; setTimeout(() => this._winCard(e.stars), 900); }
      else if (e.type === 'lost') { this.mode = 'wait'; setTimeout(() => this._loseCard(), 600); }
    }
    if (this.burst.t > 0) this.burst.t -= dt;
    if (click && Math.random() < 0.3) this.sound.play('click');
    if (g.dz.speed > 6 && (!this._rumble || performance.now() - this._rumble > 160)) { this._rumble = performance.now(); this.sound.play('rumble'); }
    if (g.timeLeft < 6 && g.state === 'play' && Math.ceil(g.timeLeft) !== this.lastTick) { this.lastTick = Math.ceil(g.timeLeft); this.sound.play('tick'); }
    this._hud();
  }

  _pop(text, x, y) {
    const [px, py] = this.view.project(x, y, 4);
    const p = h('div', { class: 'md-pop', style: `left:${px}px;top:${py}px` }, text);
    this.layer.append(p);
    setTimeout(() => p.remove(), 900);
  }

  // ---- drawing ------------------------------------------------------------------------------------------------------

  _draw(time, dt) {
    this.view.draw(this.gm, time, this.mode === 'paused' ? 0 : dt, this.gm ? this.gm.counts : []);
    const s = this.stick;
    this.stickEl.style.display = s ? 'block' : 'none';
    if (s) {
      this.stickEl.style.left = `${s.x0}px`; this.stickEl.style.top = `${s.y0}px`;
      this.knob.style.transform = `translate(${s.x - s.x0}px, ${s.y - s.y0}px)`;
    }
  }

  pause() { this.sound.suspend(); if (this.mode === 'play') this._pause(); }

  dispose() {
    cancelAnimationFrame(this._raf);
    clearInterval(this._pill); clearTimeout(this._st); clearTimeout(this._hintT);
    this.sound.dispose();
    this.view.dispose();
    if (this.ro) this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKey);
    this.root.remove();
  }
}

void levelDef;

const api = {
  start(el, config, post) {
    const g = new Game2(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.MarbleDozer = api;
export default api;
