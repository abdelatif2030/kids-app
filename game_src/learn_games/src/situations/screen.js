// «مواقف» / Situations: the screens (DOM over the learning world). Logic is in logic.js. No points and no loss: a wrong tap only fades that
// button; the star comes when the dialogue is finished (sh.finishCard). Voice: a line is spoken only when its recording exists
// (`optional: true`), so before the clips arrive the dialogue is text and pictures only. Every line is also WRITTEN and SAID in Arabic first
// (owner 2026-12-03: the Arabic under the line, then the language being learned), when the Arabic text/clip exists.
import { h } from '../kit/shell.js';
import { sayLine } from '../dict/sayline.js';
import { situationsFor, buildRun, priceOf, loadSituations } from './logic.js';
import { META } from './meta.js';
import { titleAr } from './titles_ar.js';

const T = {
  title: { ar: 'مواقف', en: 'Situations', de: 'Situationen', fr: 'Situations', it: 'Situazioni' },
  next: { ar: 'كمّل ▶', en: 'Next ▶', de: 'Weiter ▶', fr: 'Suite ▶', it: 'Avanti ▶' },
  pick: { ar: 'اختار الرد الصح', en: 'Pick the right reply', de: 'Wähle die richtige Antwort', fr: 'Choisis la bonne réponse', it: 'Scegli la risposta giusta' },
  tag: { ar: 'اختار السعر اللي سمعته', en: 'Pick the price you heard', de: 'Wähle den Preis', fr: 'Choisis le prix', it: 'Scegli il prezzo' },
};
const t = (k, lang) => (T[k][lang] || T[k].en);
// the Arabic meaning under a foreign title
const mean = (text) => (text ? h('span', { class: 'sit-ar' }, text) : null);

const STYLE = `
.sit{position:absolute;inset:0;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;background-size:cover;background-position:center;pointer-events:auto}
.sit::before{content:"";position:absolute;inset:0;background:rgba(255,250,240,.55)}
.sit>*{position:relative}
.sit-stage{flex:1;display:flex;align-items:flex-end;justify-content:space-between;padding:0 calc(var(--u)*4);min-height:0}
.sit-fig{height:min(62%,60vh);max-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:calc(var(--u)*1)}
.sit-fig{position:relative}
.sit-fig img{flex:1;min-height:0;max-width:34vw;object-fit:contain;filter:drop-shadow(0 calc(var(--u)*.8) calc(var(--u)*1.2) rgba(30,20,70,.35))}
.sit-fig.dim{opacity:.6}
.sit-name{background:#ffd45a;color:#3a2a6a;font-weight:900;font-size:calc(var(--u)*4.4);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*3.6);box-shadow:0 calc(var(--u)*.5) 0 #c99a1a}
.sit-bubble{background:#fff;border:calc(var(--u)*.7) solid #ffd45a;border-radius:calc(var(--u)*4);padding:calc(var(--u)*2) calc(var(--u)*3.5);font-weight:900;font-size:calc(var(--u)*5.4);color:#3a2a6a;text-align:center;max-width:44vw;box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(30,20,70,.3);animation:lk-in .35s cubic-bezier(.2,1.4,.4,1)}
.sit-think{position:absolute;top:calc(var(--u)*-3);right:calc(var(--u)*-8);z-index:2;width:calc(var(--u)*17);height:calc(var(--u)*17);background:#fff;border-radius:50%;border:calc(var(--u)*.6) solid #bbb;display:flex;align-items:center;justify-content:center}
.sit-think img{width:78%;height:78%;object-fit:contain}
.sit-ctl{padding:calc(var(--u)*2) calc(var(--u)*4) calc(var(--u)*4);display:flex;gap:calc(var(--u)*3);justify-content:center;flex-wrap:wrap}
.sit-opt{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:calc(var(--u)*4);padding:calc(var(--u)*2.4) calc(var(--u)*4.5);min-height:max(56px,calc(var(--u)*13));cursor:pointer;background:linear-gradient(180deg,#9a6af0,#6a3ad0);box-shadow:0 calc(var(--u)*.9) 0 #4a2a9a;max-width:46vw}
.sit-opt.tag{background:linear-gradient(180deg,#ffb84a,#f08a1a);box-shadow:0 calc(var(--u)*.9) 0 #a85a0a;min-width:calc(var(--u)*22);font-size:calc(var(--u)*8)}
.sit-opt.fade{opacity:.35;transform:scale(.94)}
.sit-choice{display:flex;align-items:center;gap:calc(var(--u)*1)}
.sit-ear{flex:none;width:max(44px,calc(var(--u)*9));height:max(44px,calc(var(--u)*9));border-radius:50%;border:calc(var(--u)*.6) solid #fff;background:linear-gradient(180deg,#ffd45a,#f5a01a);box-shadow:0 calc(var(--u)*.6) 0 #b8700a;font-size:calc(var(--u)*4);cursor:pointer;padding:0}
.sit-opt.ok{background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.9) 0 #1a6a3a}
.sit-ar{display:block;direction:rtl;font-weight:900;font-size:max(17px,.9em);color:#6a3ad0;margin-top:calc(var(--u)*.8);line-height:1.3}
.sit-opt .sit-ar{color:#ffe9a8;font-size:max(15px,.8em)}
.lk-btn .sit-ar{color:#ffe9a8}
.sit-hint{width:100%;text-align:center;font-weight:800;color:#6a3ad0;font-size:calc(var(--u)*4)}
.sit-grid{background:rgba(40,30,90,.18);display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*34),1fr));gap:calc(var(--u)*3);grid-auto-rows:max-content;align-content:start;overflow-y:auto;padding:calc(var(--u)*14) calc(var(--u)*4) calc(var(--u)*4)}
.sit-tile{font-family:inherit;border:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*1);padding:calc(var(--u)*2.5);min-height:calc(var(--u)*28);border-radius:calc(var(--u)*4);background:#fff;box-shadow:0 calc(var(--u)*.9) 0 #c9b8ff;color:#3a2a6a;font-weight:900}
.sit-tile-e{font-size:calc(var(--u)*12)}
.sit-tile-n{font-size:calc(var(--u)*4.2);text-align:center}
.sit-list{display:flex;flex-direction:column;gap:calc(var(--u)*2.2);width:100%}
`;

function ensureStyle() {
  if (document.getElementById('sit-style')) return;
  const s = document.createElement('style'); s.id = 'sit-style'; s.textContent = STYLE; document.head.append(s);
}

/** The tile of the «اتعلّم» home: null when the language has no situation yet. */
export function situationsTile(lang) {
  const m = META[lang];
  return m && m.count ? { id: 'situations', emoji: m.emoji, name: t('title', lang), count: m.count } : null;
}

/** The list of the language's situations: one big tile each (emoji + name); a tile opens the dialogues of that situation. */
export function openSituations(game, lang) {
  ensureStyle();
  const sh = game.sh;
  if (!situationsFor(lang).length) { loadSituations(sh.base, lang).then((ok) => { if (ok) openSituations(game, lang); else game._learnHome(); }); return; }
  sh.clear();
  sh.layer.append(h('div', { class: 'lk-top' }, h('button', { class: 'lk-rbtn', 'aria-label': 'back', onclick: (e) => { e.stopPropagation(); game._learnHome(); } }, '→'), h('span'), sh.soundBtn()));
  const tiles = situationsFor(lang).map((s) => h('button', { class: 'sit-tile', dir: 'ltr', onclick: () => { sh.sound.play('tap'); openSituation(game, lang, s); } },
    h('span', { class: 'sit-tile-e' }, s.emoji || '🛒'), h('span', { class: 'sit-tile-n' }, s.title, sayLine(s.title, lang), mean(titleAr(s.id)))));
  sh.layer.append(h('div', { class: 'lk-dim sit-grid' }, ...tiles));
}

/** The dialogues of one situation (four short talks). */
export function openSituation(game, lang, s) {
  ensureStyle();
  const sh = game.sh;
  sh.clear();
  sh.layer.append(h('div', { class: 'lk-top' }, h('button', { class: 'lk-rbtn', 'aria-label': 'back', onclick: (e) => { e.stopPropagation(); openSituations(game, lang); } }, '→'), h('span'), sh.soundBtn()));
  const btns = s.dialogues.map((d) => h('button', { class: 'lk-btn', dir: 'ltr', onclick: () => { sh.sound.play('tap'); playDialogue(game, lang, s, d.id); } }, d.title, sayLine(d.title, lang), mean(titleAr(s.id, d.id))));
  sh.layer.append(h('div', { class: 'lk-dim', style: 'background:rgba(40,30,90,.18)' },
    h('div', { class: 'lk-card', style: 'width:min(92vw,calc(var(--u)*90))' }, h('div', { class: 'lk-title', dir: 'ltr' }, `${s.emoji || '🛒'} ${s.title}`, mean(titleAr(s.id))), h('div', { class: 'sit-list' }, btns))));
}

/** Plays one dialogue: line by line, with the choice steps. */
export function playDialogue(game, lang, data, dialogueId) {
  ensureStyle();
  const sh = game.sh;
  const art = (n) => `${sh.base}../art/${n}.webp`;
  const run = buildRun(data, dialogueId);
  const kidPic = run.character.id === 'girl' ? 'girl_idle' : 'boy_idle';
  sh.clear();
  const bubble = h('div', { class: 'sit-bubble', dir: 'ltr' });
  const shop = h('div', { class: 'sit-fig' }, h('img', { src: art(data.partner || 'x_shopkeeper'), alt: '' }));
  const kid = h('div', { class: 'sit-fig' }, h('img', { src: art(kidPic), alt: '' }), h('div', { class: 'sit-name', dir: 'ltr' }, run.character.name)); // the name tag tells the child who this is
  const stage = h('div', { class: 'sit-stage' }, shop, kid);
  const ctl = h('div', { class: 'sit-ctl' });
  const root = h('div', { class: 'sit', style: `background-image:url(${art(data.bg || 'x_market')})` }, h('div', { class: 'lk-top', style: 'position:absolute;top:0;left:0;right:0' }, h('button', { class: 'lk-rbtn', 'aria-label': 'back', onclick: (e) => { e.stopPropagation(); openSituation(game, lang, data); } }, '→'), h('span'), sh.soundBtn()), stage, ctl);
  sh.layer.append(root);

  // Arabic first (the child's own language), then the language being learned; each is skipped when its recording does not exist yet
  const say = (line) => sh.speak([...(line.ar && lang !== 'ar' ? [{ t: line.ar, lang: 'ar', optional: true }] : []), { t: line.text, lang, optional: true }]);
  const fill = (el, text, ar) => { el.replaceChildren(...[document.createTextNode(text), sayLine(text, lang)].filter(Boolean)); if (ar && lang !== 'ar') el.append(h('span', { class: 'sit-ar' }, ar)); };
  const place = (line, thought) => { // the bubble sits over whoever speaks; the other one is dimmed
    const who = line.who === 'shop' ? shop : kid, other = who === shop ? kid : shop;
    who.classList.remove('dim'); other.classList.add('dim');
    for (const f of [shop, kid]) for (const e of [...f.querySelectorAll('.sit-bubble,.sit-think')]) e.remove();
    if (thought) who.insertBefore(thought, who.firstChild);
    if (line.text) who.insertBefore(bubble, who.firstChild);
  };
  const thoughtOf = (pic) => pic && pic.kind === 'thing' ? h('div', { class: 'sit-think' }, h('img', { src: art(pic.thing), alt: '' })) : null;

  let i = 0;
  const finish = () => {
    for (const f of [shop, kid]) f.classList.remove('dim');
    sh.finishCard(data.title, data.emoji || '🛒', () => playDialogue(game, lang, data, dialogueId), null, () => openSituation(game, lang, data));
  };
  const nextBtn = (ok) => h('button', { class: 'lk-btn', style: 'width:auto;min-width:calc(var(--u)*34)', onclick: () => { sh.sound.play('tap'); i++; ok(); } }, t('next', lang));

  function step() {
    ctl.replaceChildren();
    if (i >= run.lines.length) { finish(); return; }
    const line = run.lines[i];
    const ch = line.choice;
    if (!ch) { fill(bubble, line.text, line.ar); place(line); say(line); ctl.append(nextBtn(step)); return; }
    // choice step: the child picks the right reply (or price) between two; a wrong tap only fades that button
    let wrongBefore = false;
    const P = Object.fromEntries(data.phrases.map((p) => [p.id, p]));
    const isPrice = ch.kind === 'price';
    if (isPrice) { fill(bubble, line.text, line.ar); place(line); say(line); } // the shop says the price; the child picks the tag
    else { bubble.textContent = ''; place({ who: 'kid', text: '' }, thoughtOf(ch.picture)); }
    ctl.append(h('div', { class: 'sit-hint' }, t(isPrice ? 'tag' : 'pick', lang)));
    const btns_ = []; // the reply buttons themselves (without their listen buttons)
    const btns = ch.options.map((id) => {
      const ph = P[id], tag = isPrice ? priceOf(ph.text) : null;
      const b = h('button', { class: `sit-opt${isPrice ? ' tag' : ''}`, dir: 'ltr', onclick: () => {
        if (id !== ch.answer) { wrongBefore = true; b.classList.add('fade'); b.disabled = true; sh.round('vocab', false, `${data.id}:${line.id}`); const asked = isPrice ? line : run.lines[i - 1]; if (asked && asked.text) say(asked); return; } // hear the question again
        if (!isPrice) { fill(bubble, line.text, line.ar); place(line); say(line); }
        sh.round('vocab', !wrongBefore, `${data.id}:${line.id}`);
        sh.sound.play('tap');
        (isPrice ? btns : btns_).forEach((x) => { x.disabled = true; }); b.classList.add('ok');
        ctl.replaceChildren(nextBtn(step));
      } }, ...(isPrice ? [`${tag}`] : [ph.text, sayLine(ph.text, lang), ...(ph.ar && lang !== 'ar' ? [h('span', { class: 'sit-ar' }, ph.ar)] : [])]));
      if (isPrice) return b;
      btns_.push(b);
      // a child who cannot read yet listens to a reply before choosing it
      return h('span', { class: 'sit-choice' }, h('button', { class: 'sit-ear', 'aria-label': 'listen', onclick: (e) => { e.stopPropagation(); sh.sound.play('tap'); say(ph); } }, '🔊'), b);
    });
    ctl.append(...btns);
  }
  step();
}
