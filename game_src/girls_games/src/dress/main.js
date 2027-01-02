// «ألبسي الأميرة الصغيرة» — a gentle dress-up game for girls aged 2-4 (docs/GIRLS_SECTION_PLAN.md, game 1).
// One doll, three big categories (dress, shoes, crown), four big items at a time, tap to put on. Six places with their own dresses.
// No locks, coins, timers or failing. When she has a dress, shoes and a crown a big "Party!" button appears: she twirls, confetti,
// and ONE star for finishing the outfit (never for time). Pictures from the owner's sheets with a code-drawn fallback.
import { music } from '../kit/music.js';
import { h } from '../../../cozy_kit/ui.js';
import { loadAll, liveArt, makeStage, isEasy } from '../kit/kit.js';

export const PLACES = [
  { ar: 'غرفة القلعة', en: 'Castle room', emoji: '🏰' },
  { ar: 'حفلة حديقة النيل', en: 'Nile garden party', emoji: '🫖' },
  { ar: 'قلعة الثلج', en: 'Ice castle', emoji: '❄️' },
  { ar: 'حفلة شاطئ إسكندرية', en: 'Alexandria beach party', emoji: '🏖️' },
  { ar: 'الغابة السحرية', en: 'Magic forest', emoji: '🍄' },
  { ar: 'قاعة قوس قزح', en: 'Rainbow ballroom', emoji: '🌈' },
];
export const CATS = [
  { id: 'dress', ar: 'الفستان', en: 'Dress', emoji: '👗', pre: 'dress_', count: 24 },
  { id: 'shoes', ar: 'الحذاء', en: 'Shoes', emoji: '👠', pre: 'shoes_', count: 12 },
  { id: 'crown', ar: 'التاج', en: 'Crown', emoji: '👑', pre: 'crown_', count: 12 },
  { id: 'bow', ar: 'فيونكة', en: 'Bow', emoji: '🎀', pre: 'bow_', count: 12 },
  // «سحر»: 12 sparkly extras drawn in code (no pictures). The tab opens after the FIRST finished look (nothing is ever lost or locked again).
  { id: 'magic', ar: 'سحر', en: 'Magic', emoji: '✨', pre: 'magic_', count: 20, code: true },
];
/** The magic extras: emoji + where they sit on the doll (back = behind her, hand, neck, face, head, aura = around her). */
export const MAGIC = [
  { e: '🦋', at: 'back' }, { e: '🪽', at: 'back' }, { e: '🪄', at: 'hand' }, { e: '🌟', at: 'hand' }, { e: '🎈', at: 'hand' }, { e: '🧸', at: 'hand' },
  { e: '👜', at: 'hand' }, { e: '📿', at: 'neck' }, { e: '🕶️', at: 'face' }, { e: '🌸', at: 'head' }, { e: '💫', at: 'aura' }, { e: '🌈', at: 'aura' },
  { e: '🦄', at: 'back' }, { e: '🧚', at: 'back' }, { e: '🔮', at: 'hand' }, { e: '🌷', at: 'hand' }, { e: '💎', at: 'neck' }, { e: '👓', at: 'face' }, { e: '🎀', at: 'head' }, { e: '✨', at: 'aura' },
];
export const SHOW = 3; // a fashion show: THREE finished looks make ONE star (ages 2-3: EASY_SHOW)
export const EASY_SHOW = 2;
export const ITEMS_PER_PAGE = 4;
const DOLLS = ['doll_light', 'doll_dark', 'doll_straight', 'doll_red'];
/** Where each doll's two feet are (centre of each, as a share of the picture's width), measured on the pictures. */
const FEET = { doll_light: [0.43, 0.68], doll_dark: [0.41, 0.645], doll_straight: [0.42, 0.71], doll_red: [0.43, 0.76], pose_stand: [0.42, 0.6] };
const POSES = ['pose_stand', 'pose_wave', 'pose_twirl', 'pose_clap', 'pose_jump', 'pose_kiss', 'pose_dance'];
const PRAISE_AR = ['جميل أوي!', 'حلو حلو!', 'برافو!', 'شكلك زي الأميرات!', 'يا سلام!'];
const PRAISE_EN = ['So pretty!', 'Lovely!', 'Bravo!', 'Like a princess!', 'Wow!'];
const FALL = { dress: ['#ff9ac8', '#b86ae0', '#7ad8a8', '#ffd84a'], shoes: ['#ff8ac0', '#c8c8d8', '#e84a4a', '#6ab8f0'], crown: ['#ffd23a', '#c8c8f0', '#ff8ac8', '#e84a6a'] };

/** The items of a category shown in a place: four, always the same four for that place (so a child finds them again). */
export function itemsFor(cat, place) {
  const c = CATS.find((x) => x.id === cat);
  const out = [];
  for (let k = 0; k < ITEMS_PER_PAGE; k++) out.push(((place * ITEMS_PER_PAGE + k) % c.count) + 1);
  return out;
}
export const nameOf = (cat, n) => `${CATS.find((x) => x.id === cat).pre}${String(n).padStart(2, '0')}`;

/** The pure rules (tested without a browser): she can party once she has all three things; one star per finished outfit. */
export class Outfit {
  constructor(show = SHOW) { this.show = show; this.worn = { dress: 0, shoes: 0, crown: 0, bow: 0, magic: 0 }; this.stars = 0; this.looks = 0; this.seen = new Set(); }
  wear(cat, n) { this.worn[cat] = this.worn[cat] === n ? 0 : n; }
  get complete() { return !!(this.worn.dress && this.worn.shoes && this.worn.crown); }
  /** A finished look walks the runway. Returns 'no' (not finished), 'look' (a look counted, the show goes on) or 'star' (the third look: the show is over). */
  party() {
    if (!this.complete) return 'no';
    this.looks += 1; this.seen.add(`${this.worn.dress}-${this.worn.shoes}-${this.worn.crown}`);
    if (this.looks >= this.show) { this.stars += 1; this.looks = 0; return 'star'; }
    return 'look';
  }
  reset() { this.worn = { dress: 0, shoes: 0, crown: 0, bow: 0, magic: 0 }; }
  /** A surprise outfit from the given random numbers (0..1): a dress, shoes and a crown, never anything locked. */
  surprise(r = Math.random) { const pick = (c) => 1 + Math.floor(r() * CATS.find((x) => x.id === c).count) % CATS.find((x) => x.id === c).count; this.worn.dress = pick('dress'); this.worn.shoes = pick('shoes'); this.worn.crown = pick('crown'); }
}

const CSS = `
/* the doll stands in the free space left of the dress panel (57.6u wide plus its margin) and never slides under it */
.dr-doll{position:absolute;left:0;right:calc(var(--u)*59.6);margin:0 auto;bottom:calc(var(--u)*2);width:min(calc(var(--u)*50*var(--ar,.55)),calc(100% - var(--u)*61));aspect-ratio:var(--ar,.55);cursor:pointer;z-index:2}
.dr-doll img.base{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.dr-doll .ov{position:absolute;left:50%;transform:translateX(-50%);object-fit:contain;pointer-events:none}
.dr-dress{top:40%;width:72%;height:45%}
.dr-doll img.dr-shoe{bottom:-1%;width:17%;height:11.5%;object-fit:fill}
.dr-doll img.dr-shoe.tall{height:15%}
.dr-crown{top:-1%;width:50%;height:14%}
.dr-bow{top:3%;left:30%!important;width:26%;height:11%}
.dr-panel{position:absolute;right:calc(var(--u)*2);top:calc(var(--u)*17);bottom:calc(var(--u)*2);width:calc(var(--u)*52);z-index:6;display:flex;flex-direction:column;gap:calc(var(--u)*1.8);align-items:center;padding:calc(var(--u)*2);direction:ltr}
.dr-cats{display:flex;flex-wrap:wrap;gap:calc(var(--u)*1.2);justify-content:center}
.dr-cat{width:calc(var(--u)*8.4);min-width:50px;height:calc(var(--u)*8.4);min-height:50px;border-radius:calc(var(--u)*3);border:calc(var(--u)*.6) solid #fff;background:linear-gradient(180deg,#fff0fa,#ffc8e8);font-size:calc(var(--u)*6.4);cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*.7) 0 rgba(160,40,120,.5);font-family:inherit;padding:0}
.dr-cat.on{background:linear-gradient(180deg,#ffe88a,#ffb030);outline:calc(var(--u)*.7) solid #fff}
.dr-tray{display:grid;align-content:start;align-items:start;grid-template-columns:1fr 1fr 1fr;gap:calc(var(--u)*1.6);flex:1;min-height:0;width:100%;overflow-y:auto;padding:calc(var(--u)*.6);scrollbar-width:thin;touch-action:pan-y}
.dr-item{width:100%;height:calc(var(--u)*14);min-height:60px;border-radius:calc(var(--u)*3);border:calc(var(--u)*.6) solid #fff;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:calc(var(--u)*.8);box-shadow:0 calc(var(--u)*.7) 0 rgba(160,40,120,.45)}
.dr-item img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none}
.dr-item.on{background:#fff6c0;outline:calc(var(--u)*.7) solid #ffd23a}
.dr-item .fb{width:70%;height:70%;border-radius:30%;pointer-events:none}
.dr-m{position:absolute;pointer-events:none;line-height:1;filter:drop-shadow(0 2px 3px rgba(120,20,100,.35))}
.dr-m.back{left:50%;top:18%;transform:translateX(-50%);font-size:calc(var(--u)*30);z-index:-1;opacity:.95}
.dr-m.hand{right:-6%;top:52%;font-size:calc(var(--u)*10)}
.dr-m.neck{left:50%;top:30%;transform:translateX(-50%);font-size:calc(var(--u)*7)}
.dr-m.face{left:50%;top:13%;transform:translateX(-50%);font-size:calc(var(--u)*8)}
.dr-m.head{left:6%;top:0;font-size:calc(var(--u)*8)}
.dr-m.aura{left:50%;top:6%;transform:translateX(-50%);font-size:calc(var(--u)*14);z-index:-1;opacity:.55;animation:gkidle 2.4s ease-in-out infinite}
.dr-m.big{font-size:calc(var(--u)*13)}
.dr-lucky{position:absolute;left:calc(var(--u)*3);bottom:calc(var(--u)*3);z-index:7;width:calc(var(--u)*11);min-width:56px;height:calc(var(--u)*11);min-height:56px;border-radius:calc(var(--u)*3);border:calc(var(--u)*.6) solid #fff;background:linear-gradient(180deg,#c8f0ff,#7ac8f0);font-size:calc(var(--u)*6.2);cursor:pointer;box-shadow:0 calc(var(--u)*.7) 0 rgba(40,100,160,.5);padding:0}
.dr-item .em{font-size:calc(var(--u)*7);pointer-events:none}
.gk-btn.dr-party{position:absolute;padding:0 calc(var(--u)*1.4);font-size:calc(var(--u)*4.2);white-space:nowrap;left:calc(var(--u)*15.6);bottom:calc(var(--u)*3);z-index:7;animation:gkb 1.2s infinite}
.dr-twirl{animation:drtw 1.1s ease-in-out 2}
@keyframes drtw{0%{transform:rotate(0)}50%{transform:rotate(8deg) scale(1.06)}100%{transform:rotate(0)}}
@media (max-aspect-ratio:1/1){.dr-lucky,.gk-btn.dr-party{bottom:calc(var(--u)*47)}.dr-doll{right:0;width:min(calc(var(--u)*55*var(--ar,.55)),calc(var(--u)*94));bottom:calc(var(--u)*55)}.dr-panel{left:50%;right:auto;transform:translateX(-50%);top:auto;bottom:calc(var(--u)*2);width:calc(var(--u)*94);height:calc(var(--u)*44)}.dr-tray{grid-template-columns:repeat(4,1fr)}}
`;

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {}); this.en = config.lang === 'en'; this.base = config.base || './';
    music.setBase(this.base);
    if (!document.getElementById('dr-style')) document.head.append(h('style', { id: 'dr-style' }, CSS));
    this.easy = isEasy(config); this.show = this.easy ? EASY_SHOW : SHOW; this.outfit = new Outfit(this.show); this.magicOpen = false; this.cat = 'dress'; this.doll = 0; this.party = false; this.disposed = false;
    const names = [...DOLLS, ...POSES, ...CATS.filter((c) => !c.code).flatMap((c) => Array.from({ length: c.count }, (_, i) => nameOf(c.id, i + 1))), ...Array.from({ length: 12 }, (_, i) => [`${nameOf('shoes', i + 1)}_l`, `${nameOf('shoes', i + 1)}_r`]).flat()];
    loadAll(this.base, ['bgp_1', 'bgp_2', 'bgp_3', 'bgp_4', 'bgp_5', 'bgp_6', ...names, ...Array.from({ length: 12 }, (_, i) => `fairy_${String(i + 1).padStart(2, '0')}`)]).then((art) => { this.art = art; if (!this.disposed) this._build(); });
  }

  _build() {
    const A = this.art;
    const { bgs, fairy: fairyArt } = liveArt(A);
    this.stage = makeStage(this.el, { post: this.post, lang: this.en ? 'en' : 'ar', base: this.base, fairy: fairyArt, title: this.en ? 'Dress up Nour' : 'ألبسي نور', places: PLACES, bgs, onPlace: () => { this._tray(); } });
    this.layer = this.stage.layer;
    this.dollEl = h('div', { class: 'dr-doll gk-idle', onclick: () => { this.doll = (this.doll + 1) % DOLLS.length; this._doll(); this.stage.say(this.en ? 'A new princess!' : 'أميرة جديدة!'); } });
    this.layer.append(this.dollEl);
    this.cats = h('div', { class: 'dr-cats' }, CATS.map((c) => h('button', { class: 'dr-cat', 'data-cat': c.id, style: c.code ? 'display:none' : '', 'aria-label': this.en ? c.en : c.ar, onclick: () => { this.cat = c.id; this.stage.say(this.en ? c.en : c.ar); this._tray(); } }, c.emoji)));
    this.layer.append(h('button', { class: 'dr-lucky', 'aria-label': this.en ? 'Surprise me' : 'فاجئيني', onclick: (e) => this._surprise(e) }, '🎲'));
    this.trayEl = h('div', { class: 'dr-tray' });
    this.layer.append(h('div', { class: 'dr-panel gk-panel' }, this.cats, this.trayEl));
    this._doll(); this._tray(); this.stage.progress(0, this.show);
    this.stage.say(this.en ? 'Pick a dress for the princess!' : 'اختاري فستان للأميرة!');
  }

  _img(n) { const i = this.art[n]; return i ? i.src : null; }

  _doll(pose) {
    const key = pose || DOLLS[this.doll];
    const im = this.art[key] || this.art[DOLLS[this.doll]];
    this.dollEl.replaceChildren(h('div', { class: 'gk-shadow' }));
    if (im) { this.dollEl.style.setProperty('--ar', String(im.naturalWidth / im.naturalHeight)); this.dollEl.append(h('img', { class: 'base', src: im.src, draggable: 'false', alt: '' })); }
    else this.dollEl.append(h('div', { style: 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*30)' }, '👸'));
    // the clothes are only drawn on the standing doll (the other poses are short reactions)
    if (!pose || pose === 'pose_stand') {
      const w = this.outfit.worn;
      const put = (cat, n, cls) => { if (!n) return; const src = this._img(nameOf(cat, n)); if (src) this.dollEl.append(h('img', { class: `ov ${cls}`, src, draggable: 'false', alt: '' })); else this.dollEl.append(h('div', { class: `ov ${cls}`, style: `background:${FALL[cat][n % 4]};border-radius:30%;opacity:.9` })); };
      if (w.magic) { const m = MAGIC[w.magic - 1]; const el = h('div', { class: `dr-m ${m.at}` }, m.e); if (m.at === 'back') this.dollEl.prepend(el); else this.dollEl.append(el); }
      put('dress', w.dress, 'dr-dress'); this._shoes(w.shoes, key); put('crown', w.crown, 'dr-crown'); put('bow', w.bow, 'dr-bow');
    }
  }

  /** One shoe on each foot (each pair is cut into its left and right picture); boots stand taller. */
  _shoes(n, key) {
    if (!n) return;
    const name = nameOf('shoes', n); const feet = FEET[key] || FEET[DOLLS[this.doll]];
    ['l', 'r'].forEach((side, i) => {
      const src = this._img(`${name}_${side}`);
      const style = `left:${(feet[i] * 100).toFixed(1)}%` + (src ? '' : `;width:15%;height:8%;border-radius:40%;background:${FALL.shoes[n % 4]}`);
      const cls = `ov dr-shoe${n === 4 || n === 9 ? ' tall' : ''}`;
      this.dollEl.append(src ? h('img', { class: cls, style, src, draggable: 'false', alt: '' }) : h('div', { class: cls, style }));
    });
  }

  _tray() {
    this.cats.querySelectorAll('.dr-cat').forEach((b) => b.classList.toggle('on', b.dataset.cat === this.cat));
    this.trayEl.replaceChildren();
    const all = CATS.find((x) => x.id === this.cat).count;
    for (let n = 1; n <= all; n++) {
      const code = this.cat === 'magic';
      const src = code ? null : this._img(nameOf(this.cat, n));
      const on = this.outfit.worn[this.cat] === n;
      this.trayEl.append(h('button', { class: `dr-item${on ? ' on' : ''}`, 'aria-label': `${this.cat} ${n}`, onclick: (e) => this._wear(n, e) },
        code ? h('div', { class: 'em' }, MAGIC[n - 1].e) : src ? h('img', { src, alt: '', draggable: 'false' }) : h('div', { class: 'fb', style: `background:${FALL[this.cat][n % 4]}` })));
    }
    this._partyBtn();
  }

  _wear(n, e) {
    this.outfit.wear(this.cat, n);
    this._doll(); this._tray();
    this.stage.sparkle(e.clientX, e.clientY, 6);
    this.stage.say((this.en ? PRAISE_EN : PRAISE_AR)[Math.floor(Math.random() * 5)]);
    this.dollEl.classList.remove('gk-bounce'); void this.dollEl.offsetWidth; this.dollEl.classList.add('gk-bounce');
  }

  _surprise(e) {
    if (this.party) return;
    this.outfit.surprise();
    music.sfx('dice_roll_short');
    this.cat = 'dress'; this._doll(); this._tray();
    this.stage.sparkle(e.clientX, e.clientY, 10);
    this.stage.say(this.en ? 'A surprise outfit!' : 'لبس مفاجأة!');
    this.dollEl.classList.remove('gk-bounce'); void this.dollEl.offsetWidth; this.dollEl.classList.add('gk-bounce');
  }

  _openMagic() {
    if (this.magicOpen) return; this.magicOpen = true;
    music.sfx('magic_sparkle');
    const b = this.cats.querySelector('[data-cat="magic"]'); if (b) { b.style.display = ''; b.classList.add('gk-bounce'); }
    this.stage.say(this.en ? 'A new magic tab opened!' : 'اتفتحت حاجات سحرية جديدة!');
  }

  _partyBtn() {
    if (this.partyBtn) { this.partyBtn.remove(); this.partyBtn = null; }
    if (!this.outfit.complete || this.party) return;
    this.partyBtn = h('button', { class: 'gk-btn go dr-party', onclick: () => this._startParty() }, this.en ? '🎉 Party!' : '🎉 حفلة!');
    this.layer.append(this.partyBtn);
    this.stage.say(this.en ? 'Press Party!' : 'دوسي على حفلة!');
  }

  _startParty() {
    const res = this.outfit.party();
    if (res === 'no') return;
    this.post({ type: 'item', kind: 'look', dress: this.outfit.worn.dress, shoes: this.outfit.worn.shoes, crown: this.outfit.worn.crown });
    this.party = true;
    if (this.partyBtn) { this.partyBtn.remove(); this.partyBtn = null; }
    this._doll('pose_twirl');
    this.dollEl.classList.add('dr-twirl');
    music.sfx('spin_whoosh');
    const r = this.dollEl.getBoundingClientRect();
    for (let i = 0; i < 6; i++) setTimeout(() => this.stage.sparkle(r.left + Math.random() * r.width, r.top + Math.random() * r.height * 0.6, 8), i * 350);
    this.stage.say(this.en ? 'The princess is dancing!' : 'الأميرة بترقص!');
    setTimeout(() => {
      if (this.disposed) return;
      this.dollEl.classList.remove('dr-twirl');
      this._doll();
      this.stage.progress(res === 'star' ? this.show : this.outfit.looks, this.show);
      this._openMagic();
      const again = () => { this.outfit.reset(); this.party = false; this._doll(); this._tray(); this.cat = 'dress'; this.stage.progress(this.outfit.looks, this.show); this.stage.say(this.en ? 'Pick a new dress!' : 'اختاري فستان جديد!'); };
      if (res === 'star') this.stage.finish(again); else { this.stage.sparkle(innerWidth / 2, innerHeight / 3, 10); again(); }
    }, 2600);
  }

  pause() { /* nothing runs on its own */ }
  dispose() { this.disposed = true; if (this.stage) this.stage.dispose(); }
}

export function start(el, config, post) {
  const g = new Game(el, config || {}, post);
  return { dispose: () => { g.dispose(); if (!config?.inWorld) music.release(); }, pause: () => g.pause() };
}
