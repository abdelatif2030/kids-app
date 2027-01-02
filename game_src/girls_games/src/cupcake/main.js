// «محل الكب كيك» — a gentle bakery game for girls aged 2-4 (docs/GIRLS_SECTION_PLAN.md, game 4).
// Five big steps in a ribbon: pick a cup, fill it, frost it, sprinkle, cherry on top. Then she carries it to the tea party: the guests
// (1 to 6 depending on the bakery) each take a cupcake and say thank you. No money, timers, locks or failing; a wrong tap does nothing bad.
// ONE star when the order is served (never for time).
import { music } from '../kit/music.js';
import { h } from '../../../cozy_kit/ui.js';
import { loadAll, liveArt, makeStage, isEasy, NUM_AR, NUM_EN } from '../kit/kit.js';

export const STEPS = [
  { id: 'liner', ar: 'اختاري كوب', en: 'Pick a cup', emoji: '🧁' },
  { id: 'batter', ar: 'املي العجينة', en: 'Fill it', emoji: '🥄' },
  { id: 'frost', ar: 'الكريمة', en: 'Cream', emoji: '🍦' },
  { id: 'sprinkle', ar: 'الرشّ', en: 'Sprinkles', emoji: '✨' },
  { id: 'cherry', ar: 'كرزة', en: 'Cherry', emoji: '🍒' },
];
export const PLACES = [
  { ar: 'مخبز الجنينة', en: 'Garden bakery', emoji: '🌷' }, { ar: 'مخبز قوس قزح', en: 'Rainbow bakery', emoji: '🌈' }, { ar: 'مخبز الثلج', en: 'Snow bakery', emoji: '❄️' },
  { ar: 'مخبز البحر', en: 'Beach bakery', emoji: '🏖️' }, { ar: 'مخبز القلعة', en: 'Castle bakery', emoji: '🏰' }, { ar: 'مخبز النجوم', en: 'Star bakery', emoji: '⭐' },
];
export const GUESTS = [1, 2, 3, 4, 5, 6]; // guests per bakery: it quietly teaches counting
export const LINERS = [1, 2, 5, 6, 9, 10];
export const ORDERS = 3; // a bakery shift: THREE orders (more and more friends) make ONE star // empty cups of the sheet
export const FINISHED = { 1: 3, 2: 4, 5: 7, 6: 8, 9: 11, 10: 12 }; // the finished cupcake that matches each cup
export const COLORS = ['#ff8ac8', '#6ab8ff', '#ffd84a', '#7ae8a0', '#c8a0ff', '#ff6a6a'];
/** Two special creams open after the first finished shift (nothing is ever lost): a rainbow swirl and gold glitter. */
export const COLORS_PLUS = ['linear-gradient(135deg,#ff6a6a,#ffd84a,#7ae8a0,#6ab8ff,#c8a0ff)', 'linear-gradient(135deg,#ffe88a,#e8a820,#fff0b0)'];
export const COLOR_AR = ['وردي', 'أزرق', 'أصفر', 'أخضر', 'بنفسجي', 'أحمر', 'قوس قزح', 'دهبي'];
export const COLOR_EN = ['pink', 'blue', 'yellow', 'green', 'purple', 'red', 'rainbow', 'golden'];
/** Four batter flavours (a choice, never wrong): vanilla, chocolate, strawberry, mint. */
export const BATTERS = [{ css: '#fff0b8', ar: 'فانيليا', en: 'vanilla' }, { css: '#9a6a4a', ar: 'شوكولاتة', en: 'chocolate' }, { css: '#ffb0c8', ar: 'فراولة', en: 'strawberry' }, { css: '#b8f0c8', ar: 'نعناع', en: 'mint' }];
export const EASY_ORDERS = 2; // ages 2-3: TWO orders make the star

/** The rules (no browser): the five steps in order; after the last one she serves [guests]; one star per served order. */
/** A shift of [ORDERS] orders: the guests grow 1, 2, 3... (from the bakery's own number); ONE star after the last one is served. */
export class Shift {
  constructor(base = 1, orders = ORDERS) { this.base = base; this.orders = orders; this.n = 0; this.order = new Order(this.guestsFor(0)); this.stars = 0; }
  guestsFor(n) { return Math.min(6, this.base + n); }
  /** The current order was served: 'next' (a new, bigger order starts) or 'star' (the shift is over). */
  served() {
    this.n += 1;
    if (this.n >= this.orders) { this.stars += 1; this.n = 0; this.order = new Order(this.guestsFor(0)); return 'star'; }
    this.order = new Order(this.guestsFor(this.n)); return 'next';
  }
}

export class Order {
  constructor(guests) { this.guests = guests; this.step = 0; this.served = 0; this.stars = 0; this.color = 0; this.sprinkle = 0; this.wish = 0; }
  /** The friends hope for a cream colour (1..6); picking it is a happy bonus, any other colour is just as good. */
  setWish(w) { this.wish = w; }
  get perfect() { return this.wish > 0 && this.color === this.wish; }
  get cupcakeDone() { return this.step >= STEPS.length; }
  get current() { return STEPS[this.step] || null; }
  do(id, v = 0) { if (this.cupcakeDone || STEPS[this.step].id !== id) return false; if (id === 'frost') this.color = v; this.step += 1; return true; }
  serve() { if (!this.cupcakeDone || this.served >= this.guests) return false; this.served += 1; return true; }
  get complete() { return this.cupcakeDone && this.served >= this.guests; }
  finish() { if (!this.complete) return false; this.stars += 1; this.step = 0; this.served = 0; return true; }
}

const CSS = `
.cu-baker{position:absolute;left:14%;bottom:calc(var(--u)*2);height:calc(var(--u)*50);width:calc(var(--u)*50*var(--ar,.6));transform:translateX(-50%);z-index:2}
.cu-baker img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.cu-table{position:absolute;left:36%;bottom:calc(var(--u)*6);width:calc(var(--u)*34);height:calc(var(--u)*34);z-index:3;display:flex;align-items:center;justify-content:center}
.cu-table img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none}
.cu-table .em{font-size:calc(var(--u)*20)}
.cu-guests{position:absolute;left:54%;right:calc(var(--u)*2);top:calc(var(--u)*15);display:flex;flex-wrap:wrap;gap:calc(var(--u)*1.6);justify-content:center;z-index:4}
.cu-guest{width:calc(var(--u)*13);height:calc(var(--u)*15);cursor:pointer;border:0;background:none;padding:0}
.cu-guest img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.cu-ribbon{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:calc(var(--u)*1.6);display:flex;gap:calc(var(--u)*2);justify-content:center;z-index:6;direction:ltr;padding:calc(var(--u)*1.4)}
.cu-step{min-width:64px;min-height:56px;height:calc(var(--u)*13);padding:0 calc(var(--u)*3);border-radius:calc(var(--u)*4);border:calc(var(--u)*.7) solid #fff;background:linear-gradient(180deg,#fff0fa,#ffc8e8);font-size:calc(var(--u)*4);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*.8) 0 rgba(160,40,120,.5);font-family:inherit;color:#a82a78;font-weight:900;opacity:.7}
.cu-step i{font-style:normal;font-size:calc(var(--u)*6.4)}
.cu-step.now{opacity:1;animation:gkb 1.2s infinite;background:linear-gradient(180deg,#ffe88a,#ffb030)}
.cu-step.done{background:linear-gradient(180deg,#bff5c8,#7ad88a);opacity:.9}
.cu-opts{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:calc(var(--u)*19);display:flex;gap:calc(var(--u)*2);justify-content:center;flex-wrap:wrap;z-index:6;direction:ltr;padding:calc(var(--u)*1.4);left:calc(var(--u)*12);right:calc(var(--u)*12)}
.cu-opt{width:calc(var(--u)*15);height:calc(var(--u)*15);min-width:60px;min-height:60px;border-radius:calc(var(--u)*3);border:calc(var(--u)*.6) solid #fff;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:calc(var(--u)*.8);box-shadow:0 calc(var(--u)*.7) 0 rgba(160,40,120,.45);font-size:calc(var(--u)*7)}
.cu-opt img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none}
.cu-dot{width:70%;height:70%;border-radius:50%;border:2px solid #fff;pointer-events:none}
@media (max-aspect-ratio:1/1){.cu-baker{left:20%;height:calc(var(--u)*38);bottom:calc(var(--u)*48)}.cu-table{left:62%;bottom:calc(var(--u)*50);width:calc(var(--u)*36);height:calc(var(--u)*36)}.cu-guests{left:calc(var(--u)*2);right:calc(var(--u)*2);top:calc(var(--u)*14)}.cu-ribbon{flex-wrap:wrap;gap:calc(var(--u)*1.4)}.cu-step{height:calc(var(--u)*11);font-size:calc(var(--u)*3.6);padding:0 calc(var(--u)*2.4)}.cu-opts{bottom:calc(var(--u)*27)}.cu-opt{width:calc(var(--u)*19);height:calc(var(--u)*19)}}
@media (max-height:500px){.cu-guests{top:calc(var(--u)*11)}.cu-guest{width:calc(var(--u)*10);height:calc(var(--u)*12)}}

.cu-recipe{position:absolute;left:50%;bottom:calc(var(--u)*-2);transform:translateX(-50%);display:flex;gap:calc(var(--u)*1);z-index:5;pointer-events:none;direction:ltr}
.cu-chip{min-width:calc(var(--u)*5);height:calc(var(--u)*5);border-radius:50%;border:calc(var(--u)*.5) solid #fff;box-shadow:0 2px 0 rgba(120,30,100,.4);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*3.4);animation:gkpop .4s ease-out}
.cu-wish{position:absolute;right:calc(var(--u)*2);bottom:calc(var(--u)*29);z-index:5;pointer-events:none;background:rgba(255,255,255,.94);border:calc(var(--u)*.6) solid #fff;border-radius:calc(var(--u)*4);padding:calc(var(--u)*.8) calc(var(--u)*2.6);font-weight:900;font-size:calc(var(--u)*3.4);color:#a82a78;display:flex;align-items:center;gap:calc(var(--u)*1.2);white-space:nowrap}
.cu-wish .cu-dot{width:calc(var(--u)*4);height:calc(var(--u)*4)}
.cu-opt.bat{padding:calc(var(--u)*.4)}
@media (min-aspect-ratio:1/1){.cu-step .tx{display:none}.cu-step{height:calc(var(--u)*10);min-width:max(50px,calc(var(--u)*9.6));padding:0 calc(var(--u)*1.4)}.cu-baker{height:calc(var(--u)*40);bottom:calc(var(--u)*32)}.cu-table{bottom:calc(var(--u)*28);left:38%;width:calc(var(--u)*24);height:calc(var(--u)*22)}.cu-guests{top:calc(var(--u)*14)}.cu-opts{bottom:calc(var(--u)*16.5);left:auto;right:calc(var(--u)*2);max-width:calc(var(--u)*66);gap:calc(var(--u)*1.2);padding:calc(var(--u)*1)}.cu-opt{width:calc(var(--u)*9.2);height:calc(var(--u)*9.2);min-width:54px;min-height:54px}.cu-ribbon{left:auto;right:calc(var(--u)*2);width:calc(var(--u)*66);gap:calc(var(--u)*1.2);padding:calc(var(--u)*1)}}
@media (max-height:500px) and (min-aspect-ratio:1/1){.cu-baker{bottom:calc(var(--u)*2);height:calc(var(--u)*42);width:calc(var(--u)*42*var(--ar,.6))}.cu-ribbon{gap:calc(var(--u)*.8)}.cu-step{min-width:50px;padding:0 2px}.cu-step i{font-size:calc(var(--u)*5)}}
`;

class Game {
  constructor(el, config, post) {
    this.el = el; this.post = post || (() => {}); this.en = config.lang === 'en'; this.base = config.base || './'; this.disposed = false;
    music.setBase(this.base);
    if (!document.getElementById('cu-style')) document.head.append(h('style', { id: 'cu-style' }, CSS));
    this.easy = isEasy(config); this.orders = this.easy ? EASY_ORDERS : ORDERS; this.order = new Order(1); this.busy = false; this.starsDone = 0; this.batter = 0;
    const names = ['baker_01', 'baker_08', 'baker_12', ...Array.from({ length: 12 }, (_, i) => `cup_${String(i + 1).padStart(2, '0')}`), ...Array.from({ length: 12 }, (_, i) => `top_${String(i + 1).padStart(2, '0')}`), ...Array.from({ length: 12 }, (_, i) => `guest_${String(i + 1).padStart(2, '0')}`), 'bg_bakery1', 'bg_bakery2', 'bg_bakery3'];
    loadAll(this.base, ['bgp_1', 'bgp_2', 'bgp_3', 'bgp_4', 'bgp_5', 'bgp_6', ...names, ...Array.from({ length: 12 }, (_, i) => `fairy_${String(i + 1).padStart(2, '0')}`)]).then((art) => { this.art = art; if (!this.disposed) this._build(); });
  }

  _t(p) { return this.en ? p[1] : p[0]; }
  _img(n) { const i = this.art[n]; return i ? i.src : null; }

  _build() {
    const A = this.art;
    const { bgs, fairy: fairyArt } = liveArt(A);
    this.stage = makeStage(this.el, { post: this.post, lang: this.en ? 'en' : 'ar', base: this.base, fairy: fairyArt, title: this.en ? 'Cupcake shop' : 'محل الكب كيك', places: PLACES, bgs, onPlace: (i) => { this._newOrder(i); } });
    this.bakerEl = h('div', { class: 'cu-baker' });
    const b = A.baker_01; if (b) { this.bakerEl.style.setProperty('--ar', String(b.naturalWidth / b.naturalHeight)); this.bakerEl.append(h('img', { src: b.src, alt: '', draggable: 'false' })); } else this.bakerEl.append(h('div', { style: 'font-size:calc(var(--u)*24)' }, '👩‍🍳'));
    this.tableEl = h('div', { class: 'cu-table' });
    this.guestsEl = h('div', { class: 'cu-guests' });
    this.optsEl = h('div', { class: 'cu-opts gk-panel' });
    this.ribbon = h('div', { class: 'cu-ribbon gk-panel' }, STEPS.map((s) => h('div', { class: 'cu-step', 'data-step': s.id }, h('i', {}, s.emoji), h('span', { class: 'tx' }, this._t([s.ar, s.en])))));
    this.wishEl = h('div', { class: 'cu-wish' }); this.wishEl.style.display = 'none';
    this.stage.layer.append(this.bakerEl, this.tableEl, this.guestsEl, this.wishEl, this.optsEl, this.ribbon);
    this._newOrder(0);
  }

  _newOrder(place) {
    this.shift = new Shift(1 + (place % 3), this.orders);
    this.order = this.shift.order;
    this.cup = 0; this.top = 0; this.busy = false; this.stage.progress(0, this.orders);
    this._guests();
  }

  _guests() {
    this.guestsEl.replaceChildren();
    for (let i = 0; i < this.order.guests; i++) this.guestsEl.append(h('button', { class: 'cu-guest', 'data-g': String(i), 'aria-label': `guest ${i + 1}`, onclick: () => this._serve(i) }, this._guestImg(i, 'wait')));
    this.cup = 0; this.top = 0; this.batter = 0;
    // ages 4+: the friends hope for a cream colour (a bonus, never required); ages 2-3 just bake
    if (!this.easy) this.order.setWish(1 + Math.floor(Math.random() * (this.starsDone > 0 ? 8 : 6)));
    this._refresh();
    this.stage.say(this.en ? `${this.order.guests} friends are waiting for cupcakes!` : this.order.guests === 1 ? 'صاحبتك مستنية كب كيك!' : `${['', '', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة'][this.order.guests]} أصحاب مستنيين كب كيك!`);
  }

  _guestImg(i, mood) {
    const n = (i % 6) * 2 + (mood === 'wait' ? 1 : 2);
    const src = this._img(`guest_${String(n).padStart(2, '0')}`);
    return src ? h('img', { src, alt: '', draggable: 'false' }) : h('span', { style: 'font-size:calc(var(--u)*9)' }, ['🐻', '🐰', '🐱', '🐶', '🐼', '🐵'][i % 6]);
  }

  _refresh() {
    const o = this.order;
    this.ribbon.querySelectorAll('.cu-step').forEach((b) => { const idx = STEPS.findIndex((s) => s.id === b.dataset.step); b.classList.toggle('done', idx < o.step); b.classList.toggle('now', idx === o.step); });
    // the cupcake on the table
    this.tableEl.replaceChildren();
    const cakeN = this.cakeImage();
    // her own batter, cream colour and sprinkles, drawn on the empty cup until the cherry goes on
    if (o.step >= 2 && o.step < 5) {
      const u = (n) => `calc(var(--u)*${n})`;
      this.tableEl.append(h('div', { style: `position:absolute;left:22%;right:22%;bottom:52%;height:${u(o.step >= 3 ? 9 : 3.4)};z-index:2;pointer-events:none;border:${u(0.5)} solid #fff;border-radius:${o.step >= 3 ? '50% 50% 30% 30%' : '50%'};background:${o.step >= 3 ? this.creamCss(this.top) : BATTERS[this.batter].css}` }, o.step >= 4 ? '✨✨' : ''));
    }
    if (cakeN) this.tableEl.append(h('img', { src: cakeN, alt: '', draggable: 'false' }));
    else if (o.step > 0) this.tableEl.append(h('div', { class: 'em' }, o.step >= 3 ? '🧁' : '🥣'));
    // a little recipe row under the cupcake: what the child chose so far
    if (o.step > 0) {
      const chips = h('div', { class: 'cu-recipe' });
      if (o.step > 1) chips.append(h('div', { class: 'cu-chip', style: `background:${BATTERS[this.batter].css}` }));
      if (o.step > 2) chips.append(h('div', { class: 'cu-chip', style: `background:${this.creamCss(this.top)}` }));
      if (o.step > 3) chips.append(h('div', { class: 'cu-chip', style: 'background:#fff' }, '✨'));
      if (o.step > 4) chips.append(h('div', { class: 'cu-chip', style: 'background:#fff' }, '🍒'));
      this.tableEl.append(chips);
    }
    // the friends' wish (ages 4+): shown while the cream step is next
    if (this.order.wish && o.current && o.current.id === 'frost') {
      this.wishEl.replaceChildren(h('span', {}, this.en ? 'They hope for' : 'نفسهم في كريمة'), h('div', { class: 'cu-dot', style: `background:${this.creamCss(this.order.wish)}` }));
      this.wishEl.style.display = 'flex';
    } else this.wishEl.style.display = 'none';
    // the options for the current step
    this.optsEl.replaceChildren();
    const mk = (content, fn, label) => h('button', { class: 'cu-opt', 'aria-label': label, onclick: (e) => fn(e) }, content);
    const cur = o.current;
    if (!cur) { this.optsEl.append(h('div', { class: 'gk-title', style: 'color:#b83a90;text-shadow:none' }, this.en ? 'Serve your friends!' : 'قدّمي لأصحابك!')); return; }
    if (cur.id === 'liner') LINERS.forEach((n) => this.optsEl.append(mk(this._pic(`cup_${String(n).padStart(2, '0')}`, '🧁'), (e) => this._act('liner', n, e), `cup ${n}`)));
    if (cur.id === 'batter') BATTERS.forEach((b, i) => this.optsEl.append(mk(h('div', { class: 'cu-dot', style: `background:${b.css}` }), (e) => { this.batter = i; this._act('batter', i, e); }, `batter ${b.en}`)));
    if (cur.id === 'frost') { const n = this.starsDone > 0 ? 8 : 6; for (let i = 0; i < n; i++) this.optsEl.append(mk(h('div', { class: 'cu-dot', style: `background:${this.creamCss(i + 1)}` }), (e) => this._act('frost', i + 1, e), `cream ${i}`)); }
    if (cur.id === 'sprinkle') [6, 7, 8, 9].forEach((n) => this.optsEl.append(mk(this._pic(`top_${String(n).padStart(2, '0')}`, '✨'), (e) => this._act('sprinkle', n, e), `sprinkle ${n}`)));
    if (cur.id === 'cherry') [9, 10, 11, 12].forEach((n) => this.optsEl.append(mk(this._pic(`top_${String(n).padStart(2, '0')}`, '🍒'), (e) => this._act('cherry', n, e), `cherry ${n}`)));
  }

  creamCss(v) { return v >= 1 && v <= 6 ? COLORS[v - 1] : v >= 7 ? COLORS_PLUS[v - 7] : '#fff'; }

  _pic(n, fb) { const s = this._img(n); return s ? h('img', { src: s, alt: '', draggable: 'false' }) : fb; }

  cakeImage() {
    // the finished cupcakes of the sheet (cup_07..cup_12 are six finished cupcakes in different colours); earlier steps show the empty cup
    const o = this.order;
    if (o.step === 0) return null;
    // a finished cupcake is shown only once she has added the sprinkles and the cherry herself
    if (o.step >= 5) return this._img(`cup_${String(FINISHED[this.cup] || 3).padStart(2, '0')}`);
    return this._img(`cup_${String(this.cup || 1).padStart(2, '0')}`);
  }

  _act(id, v, e) {
    if (this.busy || !this.order.do(id, v)) return;
    if (id === 'liner') this.cup = v; else if (id === 'frost') this.top = v; else if (id === 'sprinkle') this.order.sprinkle = v;
    this.stage.sparkle(e.clientX, e.clientY, 7);
    const snd = { batter: 'whisk', frost: 'cream_squirt', cherry: 'oven_ding' }[id];
    if (snd) music.sfx(snd);
    const say = { liner: ['كوب جميل!', 'A pretty cup!'], batter: ['املينا الكوب!', 'Filled!'], frost: ['كريمة لذيذة!', 'Yummy cream!'], sprinkle: ['رشّ حلو!', 'Sprinkles!'], cherry: ['كرزة فوقها! الكب كيك جاهز!', 'A cherry on top! Ready!'] }[id];
    this.stage.say(this._t(say));
    if (id === 'batter') this.stage.say(this.en ? BATTERS[v].en : BATTERS[v].ar);
    if (id === 'frost' && this.order.perfect) {
      this.stage.say(this.en ? 'Just what they hoped for!' : 'زي ما كانوا عاوزين!');
      const rr = this.guestsEl.getBoundingClientRect(); for (let k = 0; k < 3; k++) setTimeout(() => this.stage.sparkle(rr.left + rr.width * (0.2 + 0.3 * k), rr.top + rr.height / 2, 8), k * 250);
    }
    this._refresh();
    if (this.order.cupcakeDone) this.stage.say(this.en ? 'Now serve your friends!' : 'دلوقتي قدّمي لأصحابك!');
  }

  _serve(i) {
    const btn = this.guestsEl.querySelector(`[data-g="${i}"]`);
    if (!this.order.cupcakeDone || !btn || btn.dataset.done) return;
    if (!this.order.serve()) return;
    music.sfx(`yum_${1 + (i % 6)}`);
    this.post({ type: 'item', kind: 'cupcake', cup: this.cup || 1 });
    btn.dataset.done = '1'; { const bb = btn.getBoundingClientRect(); this.stage.count(bb.left + bb.width / 2, bb.top, this.order.served); } btn.replaceChildren(this._guestImg(i, 'eat'));
    const r = btn.getBoundingClientRect(); this.stage.sparkle(r.left + r.width / 2, r.top + r.height / 3, 8);
    this.stage.say(this.en ? ['Thank you!', 'Yummy!', 'Delicious!'][i % 3] : ['شكراً!', 'ممممم حلو!', 'لذيذ أوي!'][i % 3]);
    if (this.order.complete) {
      this.busy = true;
      const res = this.shift.served();
      this.stage.progress(res === 'star' ? this.orders : this.shift.n, this.orders);
      setTimeout(() => {
        if (this.disposed) return;
        if (res === 'star') { this.starsDone += 1; this.stage.finish(() => this._newOrder((this.stage.place + 1) % 6)); return; }
        this.order = this.shift.order; this.busy = false; this._guests();
        this.stage.say(this.en ? 'A bigger order is here!' : 'طلب أكبر جه!');
      }, 1800);
    }
  }

  pause() { /* nothing runs by itself */ }
  dispose() { this.disposed = true; if (this.stage) this.stage.dispose(); }
}

export function start(el, config, post) {
  const g = new Game(el, config || {}, post);
  return { dispose: () => { g.dispose(); if (!config?.inWorld) music.release(); }, pause: () => g.pause() };
}
