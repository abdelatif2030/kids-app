// «جرّافة الكرات» — Marble Dozer. Entry: window.MarbleDozer.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Drag to drive a little yellow bulldozer up a long toy yard in 3D: push coloured marbles into their pits, build marble bridges,
// roll giant balls home, knock pins and sweep salt. Twelve worlds, three parts each, all made in code. No way to lose.
import { Game, ZONES, LEVELS, COLORS, normalizeSave } from './sim.js';
import { Sound } from './audio.js';
import { makeBot } from './bot.js';
import { View, THEMES } from './view3d.js';
import { setLang, setGirl, getLang, t, num } from './i18n.js';

const CSS = `
.md-root.md-land .md-card{max-height:96%;overflow:auto}
.md-bird{position:absolute;left:50%;top:calc(var(--u)*30 + env(safe-area-inset-top));transform:translateX(-50%) translateY(-14px);display:flex;align-items:center;gap:calc(var(--u)*2);background:#fff;border:calc(var(--u)*.6) solid #f09a48;border-radius:calc(var(--u)*5);padding:calc(var(--u)*1.6) calc(var(--u)*3);width:max-content;max-width:90%;font-weight:900;font-size:calc(var(--u)*3.8);line-height:1.35;color:#3a2a5a;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) rgba(0,0,0,.3);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;box-sizing:border-box}
.md-root.md-land .md-bird{top:auto;bottom:calc(var(--u)*3)}
.md-bird.show{opacity:1;transform:translateX(-50%) translateY(0)}
.md-bird span{font-size:calc(var(--u)*7)}
.md-dots{display:flex;gap:calc(var(--u)*1.2);align-items:center}
.md-dots i{width:calc(var(--u)*3);height:calc(var(--u)*3);border-radius:50%;background:rgba(255,255,255,.45);border:calc(var(--u)*.35) solid #fff;box-sizing:border-box}
.md-dots i.on{background:#ffd23a}.md-dots i.ok{background:#4ad84a}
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
.md-timer{display:flex;align-items:center;gap:calc(var(--u)*1.4);background:rgba(58,30,100,.9);border:calc(var(--u)*.4) solid #fff;border-radius:99px;padding:calc(var(--u)*.7) calc(var(--u)*2.4);color:#fff;font-weight:900;font-size:calc(var(--u)*3.5)}
.md-timer .bar{display:none;flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden;position:relative}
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
.md-say{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) scale(.9);font-weight:900;font-size:calc(var(--u)*8);color:#6ae84a;-webkit-text-stroke:calc(var(--u)*.7) #1a5a1a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.8) 0 #1a5a1a;white-space:nowrap;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;text-align:center}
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
.md-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--u)*1.6);width:100%}
.md-lv{min-height:max(64px,calc(var(--u)*15));border-radius:calc(var(--u)*2.6);border:calc(var(--u)*.4) solid rgba(255,255,255,.8);font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;box-shadow:0 calc(var(--u)*.7) 0 rgba(30,10,70,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;padding:calc(var(--u)*.6);text-shadow:0 1px 3px rgba(0,0,0,.7);line-height:1.15}
.md-lv b{font-size:calc(var(--u)*2.8);text-align:center}
.md-lv small{font-size:calc(var(--u)*2.4)}
.md-lv.lock{filter:grayscale(.85) brightness(.8)}
.md-root.md-land .md-card{width:calc(var(--u)*128);max-width:94vw}
.md-root.md-land .md-grid{grid-template-columns:repeat(6,minmax(0,1fr))}
.md-root.md-land .md-btn{min-height:44px}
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
    this.view = new View(this.cv, { girl: config.gender === 'girl' });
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
    this.u = Math.min(this.cw, this.ch * (this.cw > this.ch ? 0.86 : 0.62), 620) / 100; // sideways: bigger words and buttons
    this.root.style.setProperty('--u', `${this.u}px`);
    // A phone held sideways: the tall arena is seen from its side so it fills the screen.
    this.rot = this.cw > this.ch * 1.3;
    this.root.classList.toggle('md-land', this.rot);
    this.view.resize(this.cw, this.ch, Math.min(window.devicePixelRatio || 1, 1.5), this.rot, this.rot ? this.u * 19 : this.u * 28);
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

  _clear() { clearTimeout(this._wt); clearTimeout(this._bt); clearTimeout(this._hintT); this.layer.replaceChildren(); this.hud = null; this.birdEl = null; }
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

  /** A still picture of a world behind the menus. */
  _backdrop(n) {
    this.demo = new Game(n, 7, this.easy);
    this.view.build(this.demo);
  }

  showMenu() {
    this.mode = 'menu';
    this.gm = null;
    this._backdrop(Math.min(this.save.unlocked, LEVELS));
    this.sound.setMode('menu');
    this._clear();
    const done = Object.keys(this.save.stars).length;
    const lang = getLang() === 'en' ? 'en' : 'ar';
    this.layer.append(this._exitBtn(), this._soundBtn(),
      h('div', { class: 'md-dim', style: 'background:rgba(40,20,70,.25)' }, h('div', { class: 'md-card' },
        h('div', { class: 'md-logo' }, t('title')),
        h('div', { class: 'md-grid' }, THEMES.map((th, i) => {
          const n = i + 1;
          const locked = n > this.save.unlocked;
          const st = this.save.stars[n] ?? 0;
          return h('button', { class: `md-lv${locked ? ' lock' : ''}`, 'data-level': n, style: `background:linear-gradient(160deg,${th.wall[1]},${th.ground})`, 'aria-label': `${t('level')} ${num(n)} ${th[lang]}`, onclick: () => { if (locked) { this.sound.play('no'); return; } this.startLevel(n); } },
            h('span', {}, locked ? '🔒' : `${num(n)}`), h('b', {}, th[lang]), h('small', {}, st ? '⭐'.repeat(st) : ' '));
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
    this.rivalFirst = false;
    this._build();
    this.sound.setMode('play');
    this.view.build(this.gm);
    const th = THEMES[n - 1];
    this._say(`${t('level')} ${num(n)}`, th[getLang() === 'en' ? 'en' : 'ar'], 2.2, true);
    this._bird(t(`tip_${this.gm.def.name}`), 7);
    if (n === 1) { this.hintEl.classList.add('show'); this._hintT = setTimeout(() => this.hintEl && this.hintEl.classList.remove('show'), 8000); }
  }

  _bird(text, secs = 5) {
    if (!this.birdEl) return;
    this.birdText.textContent = text;
    this.birdEl.classList.add('show');
    clearTimeout(this._bt);
    this._bt = setTimeout(() => { if (this.birdEl) this.birdEl.classList.remove('show'); }, secs * 1000);
  }

  _build() {
    this._clear();
    this.hud = { time: h('span'), stars: h('span', { class: 'st' }), dots: h('span', { class: 'md-dots' }), counts: h('div', { class: 'md-counts' }), key: '' };
    this.sayEl = h('div', { class: 'md-say' });
    this.hintEl = h('div', { class: 'md-hint' }, '👆 ', t('drag'));
    this.birdText = h('div');
    this.birdEl = h('div', { class: 'md-bird', role: 'status' }, h('span', {}, '🐦'), this.birdText);
    const th = THEMES[this.n - 1];
    this.layer.append(this._exitBtn(), h('button', { class: 'md-round', style: 'left:calc(var(--u)*2 + max(58px, var(--u)*8.6 + 12px))', 'aria-label': t('pause'), onclick: () => this._pause() }, '⏸'), this._soundBtn(),
      h('div', { class: 'md-top' },
        h('div', { class: 'md-ribbon' }, `${num(this.n)} · ${th[getLang() === 'en' ? 'en' : 'ar']}`),
        h('div', { class: 'md-timer' }, this.hud.dots, '⏱ ', this.hud.time, this.hud.stars),
        this.hud.counts),
      this.sayEl, this.hintEl, this.birdEl);
    this._hud();
  }

  /** One chip per job: a colour shape for a pit, a picture for the rest. */
  _chip(job) {
    const label = h('span');
    let icon;
    if (job.kind === 'pit') {
      icon = h('canvas', { width: 44, height: 44, style: 'width:calc(var(--u)*4.4);height:calc(var(--u)*4.4)' });
      const g = icon.getContext('2d'); g.fillStyle = RING[job.c]; shapePath(g, job.c, 22, 22, 18); g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke();
    } else icon = h('span', {}, { bridge: '🌉', ball: '⚪', pin: '🎳', crate: '📦', urn: '🏺', sweep: '🧹' }[job.kind]);
    const el = h('div', { class: 'md-pill', style: `border-color:${job.kind === 'pit' ? RING[job.c] : '#8a6ad8'}` }, icon, label);
    return { el, label };
  }

  _hud() {
    const g = this.gm;
    if (!g || !this.hud) return;
    const s = Math.floor(g.t);
    const time = `${num(Math.floor(s / 60))}:${num(String(s % 60).padStart(2, '0'))}`;
    if (this.hud.time.textContent !== time) this.hud.time.textContent = time;
    const jobs = g.jobs();
    const key = `${g.zi}:${jobs.length}`;
    if (this.hud.key !== key) {
      this.hud.key = key;
      this.hud.chips = jobs.map((j) => this._chip(j));
      this.hud.counts.replaceChildren(...this.hud.chips.map((c) => c.el));
      this.hud.dots.replaceChildren(...Array.from({ length: ZONES }, (_, k) => h('i', { class: k < g.zi ? 'ok' : k === g.zi ? 'on' : '' })));
      this.hud.dots.setAttribute('aria-label', `${t('part')} ${num(g.zi + 1)} ${t('of')} ${num(ZONES)}`);
    }
    jobs.forEach((j, i) => {
      const c = this.hud.chips[i];
      const text = `${num(j.got)}/${num(j.need)}`;
      if (c.label.textContent !== text) { c.label.textContent = text; c.el.classList.toggle('done', j.done); }
    });
    const st = g.stars;
    if (this.hud.st !== st) { this.hud.st = st; this.hud.stars.replaceChildren(...[1, 2, 3].map((k) => h('i', { class: k <= st ? '' : 'off' }, '⭐'))); }
  }

  _pause() {
    if (this.mode !== 'play') return;
    this.mode = 'paused';
    this.stick = null;
    this.layer.append(h('div', { class: 'md-dim', id: 'md-pause' }, h('div', { class: 'md-card' },
      h('div', { class: 'md-title' }, t('pause')),
      h('button', { class: 'md-btn', onclick: () => { document.getElementById('md-pause')?.remove(); this.mode = 'play'; this.last = performance.now(); } }, '▶ ', t('resume')),
      h('button', { class: 'md-btn alt', onclick: () => this.startLevel(this.n) }, '↻ ', t('replay')),
      h('button', { class: 'md-btn dark', onclick: () => this.showMenu() }, t('levels')))));
  }

  _saveWin(stars) {
    this.save.stars[this.n] = Math.max(this.save.stars[this.n] ?? 0, stars);
    if (this.n + 1 > this.save.unlocked && this.n < LEVELS) this.save.unlocked = this.n + 1;
    this._saveNow();
  }

  _winCard(stars) {
    this.mode = 'won';
    if (this.birdEl) this.birdEl.classList.remove('show');
    const last = this.n >= LEVELS;
    const total = this.gm.zones.reduce((a, z) => a + z.gems.length, 0);
    this.layer.append(h('div', { class: 'md-dim', style: 'background:rgba(40,20,70,.3)' }, h('div', { class: 'md-card' },
      h('div', { class: 'md-title' }, t('complete')),
      h('div', { class: 'md-small' }, t('win')),
      h('div', { class: 'md-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= stars ? '' : 'off' }, '⭐'))),
      h('div', { class: 'md-small' }, `💎 ${t('gems')} ${num(this.gm.gemCount)}/${num(total)}`),
      last ? h('div', { class: 'md-small' }, t('allDone')) : h('button', { class: 'md-btn', onclick: () => this.startLevel(this.n + 1) }, t('next'), getLang() === 'en' ? ' ▶' : ' ◀'),
      h('button', { class: 'md-btn alt', onclick: () => this.startLevel(this.n) }, '↻ ', t('replay')),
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
    else if (this.mode === 'won' && this.gm) this._hud();
    this._draw(time, this.mode === 'paused' ? 0 : dt);
  }

  _every(key, ms) {
    const now = performance.now();
    this._at = this._at || {};
    if (now - (this._at[key] || 0) < ms) return false;
    this._at[key] = now;
    return true;
  }

  _tick(dt) {
    const g = this.gm;
    const ev = g.step(dt, this._input());
    let click = 0;
    for (const e of ev) {
      if (e.type === 'score') {
        if (e.rival) continue;
        this.burst.n = this.burst.t > 0 ? this.burst.n + 1 : 1; this.burst.t = 1.4;
        if (this._every('score', 60)) this.sound.play('score', this.burst.n);
        if (this.burst.n % 6 === 0) { const [px, py] = this.view.project(e.x, e.y, 6); this._pop(`×${num(this.burst.n)}`, px, py); }
        if (this.burst.n === 10) { this._say(t('awesome'), '', 1.2); this.sound.play('awesome'); }
      } else if (e.type === 'done') {
        if (e.rival) { if (!g.zone.pits.every((p) => p.done)) this._bird(t('rivalDone'), 4); }
        else { if (g.zone.rival && !g.zone.rival.done && g.zone.pits.every((p) => p.done)) this._bird(t('youFirst'), 4); this._say(`${t(COLORS[e.c])} ${t('done')}`, '', 1.5, true); this.sound.play('done'); }
      } else if (e.type === 'gate') { if (this._every('gate', 140)) { this.sound.play('gate'); const [px, py] = this.view.project(e.x, e.y, 5); this._pop(`+${num(e.mul - 1)}`, px, py); } }
      else if (e.type === 'bump') { if (this._every('bump', 130)) this.sound.play('bump'); }
      else if (e.type === 'push') click++;
      else if (e.type === 'fill') { if (this._every('fill', 90)) this.sound.play('fill'); }
      else if (e.type === 'bridge') { this._say(t('bridge'), '', 1.8, true); this.sound.play('done'); }
      else if (e.type === 'knock') { if (this._every('knock', 60)) this.sound.play('knock'); }
      else if (e.type === 'seat') { this._say(t('seated'), '', 1.6, true); this.sound.play('seat'); }
      else if (e.type === 'grown') { this._say(t('grown'), '', 1.6); this.sound.play('awesome'); }
      else if (e.type === 'gem') this.sound.play('gem');
      else if (e.type === 'sweep') { if (this._every('sweep', 110)) this.sound.play('sweep'); }
      else if (e.type === 'warp' || e.type === 'help') { if (this._every('warp', 120)) this.sound.play('warp'); }
      else if (e.type === 'refill') { this.sound.play('awesome'); this._say(t('refill'), '', 1.4); }
      else if (e.type === 'zone') { this.sound.play('zone'); this._bird(t(e.zone === 1 ? 'zone2' : 'zone3'), 4); this._say(`${t('part')} ${num(e.zone + 1)}`, '', 1.4, true); }
      else if (e.type === 'won') { this.sound.play('win'); this._saveWin(e.stars); this.mode = 'wait'; this._wt = setTimeout(() => this._winCard(e.stars), 1800); }
      this.view.fx(e, g);
    }
    if (this.burst.t > 0) this.burst.t -= dt;
    if (click && this._every('click', 90)) this.sound.play('click');
    if (g.dz.speed > 6 && this._every('rumble', 150)) this.sound.play('rumble');
    if (this._every('amb', 2600)) this.sound.play('amb', THEMES[this.n - 1].props);
    this._hud();
  }

  _pop(text, px, py) {
    const p = h('div', { class: 'md-pop', style: `left:${px}px;top:${py}px` }, text);
    this.layer.append(p);
    setTimeout(() => p.remove(), 900);
  }

  // ---- drawing ------------------------------------------------------------------------------------------------------

  _draw(time, dt) {
    const g = this.gm || this.demo;
    // after a while with nothing happening, an arrow shows where to go (at once on the first level)
    const lost = this.mode === 'play' && g.t - g.progressT > (this.n === 1 && g.zi === 0 ? 3 : this.easy ? 8 : 12);
    this.view.draw(g, time, dt, { playing: !!this.gm, lost });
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
    clearInterval(this._pill); clearTimeout(this._st); clearTimeout(this._hintT); clearTimeout(this._bt); clearTimeout(this._wt);
    this.sound.dispose();
    this.view.dispose();
    if (this.ro) this.ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKey);
    this.root.remove();
  }
}

const api = {
  makeBot, // the test robot, for screenshots and checks
  start(el, config, post) {
    const g = new Game2(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.MarbleDozer = api;
export default api;
