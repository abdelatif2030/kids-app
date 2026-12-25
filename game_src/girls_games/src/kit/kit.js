// Shared kit of the girls' games (ages 2-4): one DOM stage with a painted background, big round buttons, six places to pick from,
// a voice helper (the app says the words), a finish panel with ONE star (never for time) and a gentle "again". No timers, no scores,
// no locks, no coins, no failing. Pictures are optional: every picture has a fallback so a missing file never breaks a game.
import { h } from '../../../cozy_kit/ui.js';
import { music } from './music.js';

export const loadImg = (base, name) => new Promise((resolve) => {
  const img = new Image();
  let done = false;
  const fin = (v) => { if (!done) { done = true; resolve(v); } };
  img.onload = () => fin(img.naturalWidth > 0 ? img : null);
  img.onerror = () => fin(null);
  setTimeout(() => fin(null), 7000);
  img.src = `${base.replace(/\/?$/, '/')}art/${name}.webp`;
});

// Priority loading (2026-12-18): the game starts as soon as the pictures it needs for its first screen are here; the guide fairies and the
// backgrounds of places 2-6 keep loading in the background (art.__late resolves when they are in; liveArt() fills them into the stage).
const LATE = /^(bgp_[2-6]|fairy_\d+)$/;
export async function loadAll(base, names) {
  const out = {};
  const now = names.filter((n) => !LATE.test(n)), late = names.filter((n) => LATE.test(n));
  const lateP = Promise.all(late.map(async (n) => { out[n] = await loadImg(base, n); }));
  await Promise.all(now.map(async (n) => { out[n] = await loadImg(base, n); }));
  Object.defineProperty(out, '__late', { value: lateP, enumerable: false });
  return out;
}

/** The place backgrounds and the guide fairies as live containers: what is not loaded yet is null, and is filled in when the late pictures arrive. */
export function liveArt(A) {
  const bgs = [null, null, null, null, null, null];
  const fairy = {};
  const fill = () => { for (let i = 0; i < 6; i++) bgs[i] = A[`bgp_${i + 1}`] || null; for (let n = 1; n <= 12; n++) fairy[n] = A[`fairy_${String(n).padStart(2, '0')}`] || null; };
  fill();
  if (A.__late) A.__late.then(fill);
  return { bgs, fairy };
}

export const CSS = `
.gk-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#5a2a5a;user-select:none;-webkit-user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:linear-gradient(180deg,#ffd8ec,#e8d8ff)}
.gk-bg{position:absolute;inset:0;background-size:cover;background-position:center}
.gk-top{position:absolute;top:calc(var(--u)*2);left:calc(var(--u)*2);right:calc(var(--u)*2);display:flex;justify-content:space-between;align-items:center;gap:calc(var(--u)*2);z-index:5;direction:ltr;pointer-events:none}
.gk-top>*{pointer-events:auto}
.gk-rb{width:calc(var(--u)*11);height:calc(var(--u)*11);min-width:56px;min-height:56px;border-radius:50%;border:calc(var(--u)*.6) solid #fff;background:linear-gradient(180deg,#ff8ac8,#d84aa0);color:#fff;font-size:calc(var(--u)*5.6);display:flex;align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*.8) 0 #a82a78;cursor:pointer;padding:0;font-family:inherit}
.gk-rb.p{background:linear-gradient(180deg,#c8a0ff,#8a5ae0);box-shadow:0 calc(var(--u)*.8) 0 #5a3aa8}
.gk-rb:active{transform:translateY(2px) scale(.96)}
.gk-title{font-weight:900;font-size:calc(var(--u)*5);color:#fff;text-shadow:0 2px 0 #b83a90,0 0 12px rgba(255,255,255,.6);text-align:center}
.gk-top .gk-title{background:linear-gradient(180deg,#ff9ad0,#e0509e);border:calc(var(--u)*.6) solid #fff;border-radius:calc(var(--u)*4);padding:calc(var(--u)*.8) calc(var(--u)*6);box-shadow:0 calc(var(--u)*.8) 0 #a82a78,0 calc(var(--u)*1.4) calc(var(--u)*3) rgba(120,20,100,.35);letter-spacing:.02em}
/* the panel every level puts its choices in: glossy, rounded, a gold rim, a soft glow */
.gk-panel{background:linear-gradient(180deg,rgba(255,246,252,.94),rgba(255,224,242,.92));border:calc(var(--u)*.8) solid #fff;border-radius:calc(var(--u)*5);box-shadow:0 0 0 calc(var(--u)*.5) #ffd86a,0 calc(var(--u)*1.4) calc(var(--u)*4) rgba(140,30,110,.4),inset 0 0 calc(var(--u)*3) rgba(255,160,210,.35)}
.gk-shadow{position:absolute;left:50%;bottom:calc(var(--u)*-.8);width:80%;height:calc(var(--u)*4);transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(120,30,100,.38),rgba(120,30,100,0) 70%);pointer-events:none}
@keyframes gkidle{0%,100%{translate:0 0}50%{translate:0 calc(var(--u)*-.7)}}
.gk-idle{animation:gkidle 3.2s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.gk-idle{animation:none}}
.gk-btn{min-height:max(56px,calc(var(--u)*10.5));padding:0 calc(var(--u)*6);border-radius:999px;border:calc(var(--u)*.7) solid #fff;background:linear-gradient(180deg,#ff8ac8,#d84aa0);color:#fff;font-weight:900;font-size:calc(var(--u)*5.4);box-shadow:0 calc(var(--u)*.9) 0 #a82a78;cursor:pointer;font-family:inherit}
.gk-btn.go{background:linear-gradient(180deg,#7ae88a,#2ab85a);box-shadow:0 calc(var(--u)*.9) 0 #1a8a3a}
.gk-btn:active{transform:translateY(2px) scale(.97)}
.gk-dim{position:absolute;inset:0;background:rgba(80,20,80,.45);display:flex;align-items:center;justify-content:center;z-index:20}
.gk-card{background:linear-gradient(180deg,#fff0fa,#ffd8f0);border:calc(var(--u)*.8) solid #fff;border-radius:calc(var(--u)*5);padding:calc(var(--u)*2.6);box-shadow:0 calc(var(--u)*1.2) calc(var(--u)*4) rgba(120,20,100,.4);text-align:center;max-width:92%;max-height:96%;max-height:96dvh;min-height:0;overflow-y:auto}
.gk-places{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*1.8);margin-top:calc(var(--u)*1.2)}
.gk-place{min-width:calc(var(--u)*24);min-height:calc(var(--u)*13);border-radius:calc(var(--u)*3);border:calc(var(--u)*.6) solid #fff;color:#fff;font-weight:900;font-size:calc(var(--u)*3.9);line-height:1.15;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.6);cursor:pointer;padding:calc(var(--u)*.7);background-size:cover;background-position:center;text-shadow:0 2px 3px rgba(0,0,0,.6);box-shadow:0 calc(var(--u)*.7) 0 rgba(120,30,100,.5);font-family:inherit}
.gk-card .gk-title{font-size:calc(var(--u)*4.4)}
.gk-place.on{outline:calc(var(--u)*.8) solid #ffe06a}
.gk-place i{font-style:normal;font-size:calc(var(--u)*7)}
.gk-stars{font-size:calc(var(--u)*11);filter:drop-shadow(0 3px 0 rgba(180,100,0,.4));animation:gkpop .6s ease-out}
@keyframes gkpop{0%{transform:scale(.2) rotate(-30deg);opacity:0}70%{transform:scale(1.25) rotate(8deg)}100%{transform:scale(1) rotate(0);opacity:1}}
.gk-spark{position:absolute;pointer-events:none;font-size:calc(var(--u)*5);animation:gkspark 1s ease-out forwards;z-index:9}
@keyframes gkspark{0%{transform:translate(0,0) scale(.4);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1.3) rotate(120deg);opacity:0}}
.gk-dots{position:absolute;top:calc(var(--u)*12.5);left:50%;transform:translateX(-50%);display:flex;gap:calc(var(--u)*1.2);z-index:5;pointer-events:none}
.gk-dot{width:calc(var(--u)*5);height:calc(var(--u)*5);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);line-height:1;color:rgba(255,255,255,.75);text-shadow:0 2px 0 rgba(150,40,120,.55),0 0 6px rgba(255,255,255,.5)}
.gk-dot:before{content:'★'}
.gk-dot.on{color:#ffd23a;text-shadow:0 2px 0 #c07a10,0 0 10px rgba(255,220,100,.9);animation:gkpop .5s ease-out}
.gk-bounce{animation:gkb .5s ease-out}
.gk-conf{position:absolute;top:-8%;pointer-events:none;z-index:30;font-size:calc(var(--u)*5);animation:gkconf var(--d,3s) linear forwards}
@keyframes gkconf{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(calc(var(--u)*80)) rotate(var(--r,200deg));opacity:.9}}
.gk-count{position:absolute;pointer-events:none;z-index:31;font-weight:900;font-size:calc(var(--u)*9);color:#fff;-webkit-text-stroke:calc(var(--u)*.5) #d84aa0;text-shadow:0 3px 0 #a82a78;animation:gkcount 1.1s ease-out forwards}
@keyframes gkcount{0%{transform:translate(-50%,0) scale(.3);opacity:0}25%{transform:translate(-50%,calc(var(--u)*-3)) scale(1.2);opacity:1}100%{transform:translate(-50%,calc(var(--u)*-12)) scale(1);opacity:0}}
.gk-hint{position:absolute;z-index:4;left:50%;transform:translateX(-50%);top:calc(var(--u)*24);background:rgba(255,255,255,.92);border:calc(var(--u)*.6) solid #fff;border-radius:calc(var(--u)*4);padding:calc(var(--u)*1.2) calc(var(--u)*3);font-weight:900;font-size:calc(var(--u)*3.8);color:#a82a78;pointer-events:none;max-width:60%;text-align:center}
@media (prefers-reduced-motion:reduce){.gk-conf,.gk-count{animation:none;display:none}}
.gk-fairy{position:absolute;left:calc(var(--u)*1.5);top:calc(var(--u)*14);height:calc(var(--u)*24);z-index:4;pointer-events:none;animation:gkfairy 2.4s ease-in-out forwards;filter:drop-shadow(0 3px 4px rgba(120,20,100,.35))}
@keyframes gkfairy{0%{opacity:0;transform:translateY(8px) scale(.7)}15%{opacity:1;transform:translateY(0) scale(1)}80%{opacity:1;transform:translateY(-6px)}100%{opacity:0;transform:translateY(-14px)}}
@keyframes gkb{0%{transform:scale(1)}35%{transform:scale(1.14)}70%{transform:scale(.96)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.gk-stars,.gk-spark,.gk-bounce{animation:none}}
/* short landscape screens (phones at 844x390 and below): the places card must fit whole — title, all six places and the OK button (G6 cert, baby_and_pet cycle 1: the card overflowed the viewport at every size, worst at 844x390 where the title and OK were cut) */
@media (max-height:500px){.gk-card{padding:calc(var(--u)*2.2)}.gk-places{gap:calc(var(--u)*1.6);margin-top:calc(var(--u)*1.2)}.gk-place{min-height:calc(var(--u)*11.5);font-size:calc(var(--u)*3.8)}.gk-place i{font-size:calc(var(--u)*5.4)}.gk-btn{min-height:52px}}
`;

/** Easy mode: ages 2-3 get shorter rounds (fewer things to finish) and bigger helpers; age 4 and unknown ages get the normal game. */
export const isEasy = (config) => { const a = Number(config && config.age); return a > 0 && a <= 3; };
export const NUM_AR = ['', 'واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية'];
export const NUM_EN = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

export const STAGE_FALLBACK = [
  ['#ffd8ec', '#e8d8ff'], ['#d8f8e0', '#fff8d8'], ['#d8ecff', '#f4faff'], ['#ffecc8', '#c8f0ff'], ['#d8d8ff', '#a8e0c8'], ['#ffd8e8', '#ffe8a8'],
];

/**
 * Builds the stage shell: a background, a top bar (back, title, places), the finish card and sparkles.
 * opts: { post, lang, title, places:[{ar,en,emoji}], bgs:[img|null x6], onPlace(i) }
 * returns { root, layer, setBg(i), say(text), sparkle(x,y), finish(onAgain,line), openPlaces(), place, dispose() }
 */
import { VoiceCoach } from '../../../cozy_kit/voice.js';

const TODDLER_CLIPS = { trick: 3, win: 2 };

export function makeStage(el, opts) {
  const { post, lang, title, places, bgs, onPlace } = opts;
  // Spoken praise for the youngest players (owner instruction 2026-11-27 supersedes the
  // 2026-11-22 melody-only note): the fairy's lines are now also spoken aloud by VoiceCoach,
  // with pre-generated clips in each game's own voice/ folder; the melody and fairy stay.
  const voice = new VoiceCoach({ base: opts.base || './', lang, girl: true, clips: TODDLER_CLIPS });
  // Every tap also wakes the sound: a touch counts as a tap for the browser when the finger LIFTS, and the first
  // praise line is said while the game is still loading (before any tap), which leaves the audio context asleep.
  const voiceArm = () => { voice.unlock(); music.unlock(); };
  const ARM = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
  for (const ev of ARM) document.addEventListener(ev, voiceArm, true);
  if (!document.getElementById('gk-style')) document.head.append(h('style', { id: 'gk-style' }, CSS));
  const en = lang === 'en';
  const root = h('div', { class: 'gk-root', dir: en ? 'ltr' : 'rtl' });
  el.append(root);
  const bg = h('div', { class: 'gk-bg' });
  const layer = h('div', { class: 'gk-layer', style: 'position:absolute;inset:0' });
  root.append(bg, layer);
  const fit = () => {
    const w = el.clientWidth || innerWidth;
    const hh = el.clientHeight || innerHeight;
    root.style.setProperty('--u', `${Math.min(w, hh * 1.6) / 100}px`);
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(el);
  let place = 0;
  const setBg = (i) => {
    place = i;
    const img = bgs && bgs[i];
    if (img) bg.style.background = `url(${img.src}) center/cover no-repeat`;
    else { const [a, b] = STAGE_FALLBACK[i % STAGE_FALLBACK.length]; bg.style.background = `linear-gradient(180deg,${a},${b})`; }
  };
  setBg(0);
  let fairyN = 0;
  const fairy = () => { // the guide fairy pops up for a moment each time something is said (small, never in the way)
    const names = [2, 4, 5, 6, 8, 12, 1, 3];
    const im = opts.fairy ? opts.fairy[names[fairyN++ % names.length]] : null;
    if (!im) return;
    const e = h('img', { class: 'gk-fairy', src: im.src, alt: '', draggable: 'false' });
    root.append(e);
    setTimeout(() => e.remove(), 2500);
  };
  // every reward is a note of an interactive melody, the little fairy, and a spoken praise line
  const say = (t) => { if (t) { music.tap(); fairy(); voice.setMuted(music.muted); voice.say('trick'); } };
  const sparkle = (x, y, n = 8) => {
    music.pop();
    const r = root.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const s = h('div', { class: 'gk-spark', style: `left:${x - r.left}px;top:${y - r.top}px;--dx:${(Math.random() - 0.5) * 160}px;--dy:${-30 - Math.random() * 120}px` }, ['✨', '💖', '⭐', '🌸', '🦋'][i % 5]);
      root.append(s);
      setTimeout(() => s.remove(), 1000);
    }
  };
  const openPlaces = () => {
    const dim = h('div', { class: 'gk-dim' });
    const card = h('div', { class: 'gk-card' },
      h('div', { class: 'gk-title', style: 'color:#b83a90;text-shadow:none' }, en ? 'Pick a place!' : 'اختاري مكان!'),
      h('div', { class: 'gk-places' }, places.map((p, i) => h('button', {
        class: `gk-place${i === place ? ' on' : ''}`,
        style: bgs && bgs[i]
          ? `background-image:linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.35)),url(${bgs[i].src})`
          : `background:linear-gradient(180deg,${STAGE_FALLBACK[i % 6][0]},${STAGE_FALLBACK[i % 6][1]});color:#7a2a6a;text-shadow:none`,
        onclick: () => { dim.remove(); setBg(i); if (onPlace) onPlace(i); say(en ? p.en : p.ar); },
      }, h('i', {}, p.emoji), en ? p.en : p.ar))),
      h('button', { class: 'gk-btn', style: 'margin-top:calc(var(--u)*3)', onclick: () => dim.remove() }, en ? 'OK' : 'تمام'));
    dim.append(card);
    root.append(dim);
  };
  // a gentle shower of hearts and stars over the whole screen when something is finished (decoration only, removes itself)
  const confetti = (n = 26) => {
    const sym = ['💖', '⭐', '🌸', '🎀', '✨', '🦋'];
    for (let i = 0; i < n; i++) {
      const e = h('div', { class: 'gk-conf', style: `left:${(i * 37 + Math.random() * 20) % 100}%;--d:${2.4 + Math.random() * 1.6}s;--r:${(Math.random() - 0.5) * 500}deg;animation-delay:${Math.random() * 0.8}s` }, sym[i % sym.length]);
      root.append(e);
      setTimeout(() => e.remove(), 4800);
    }
  };
  // a big number that floats up from a tap: counting made visible (1, 2, 3...), spoken by the same praise sound
  const count = (x, y, n) => {
    const r = root.getBoundingClientRect();
    const e = h('div', { class: 'gk-count', style: `left:${x - r.left}px;top:${y - r.top}px` }, String(n));
    root.append(e); setTimeout(() => e.remove(), 1200);
  };
  const finish = (onAgain, line) => {
    const dim = h('div', { class: 'gk-dim' }, h('div', { class: 'gk-card' },
      h('div', { class: 'gk-stars' }, '⭐'),
      h('div', { class: 'gk-title', style: 'color:#b83a90;text-shadow:none;margin:calc(var(--u)*2) 0' }, line || (en ? 'Well done!' : 'برافو!')),
      h('button', { class: 'gk-btn go', onclick: () => { dim.remove(); onAgain(); } }, en ? 'Again!' : 'تاني!')));
    root.append(dim);
    music.success(); fairy(); confetti();
    voice.setMuted(music.muted); voice.say('win');
    post({ type: 'star' });
  };
  // progress dots under the title: how many looks / girls / friends / orders of this level are done (a level now takes several rounds)
  const dotsEl = h('div', { class: 'gk-dots' });
  root.append(dotsEl);
  const progress = (done, total) => { dotsEl.replaceChildren(...Array.from({ length: total }, (_, i) => h('div', { class: `gk-dot${i < done ? ' on' : ''}` }))); };
  root.append(h('div', { class: 'gk-top' },
    h('button', { class: 'gk-rb', 'aria-label': en ? 'Back' : 'رجوع', onclick: () => post({ type: 'exit' }) }, en ? '←' : '→'),
    h('div', { class: 'gk-title' }, title),
    h('button', { class: 'gk-rb p', 'aria-label': en ? 'Places' : 'الأماكن', onclick: openPlaces }, '🗺️')));
  return { root, layer, setBg, say, sparkle, confetti, count, progress, finish, openPlaces, get place() { return place; }, dispose() { for (const ev of ARM) document.removeEventListener(ev, voiceArm, true); ro.disconnect(); voice.dispose(); root.remove(); } };
}
