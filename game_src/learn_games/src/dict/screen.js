// «القاموس — مرجع كل الكلمات» (owner 2026-12-24): a search box over every word the app knows. Whatever is typed (Arabic, English, German,
// French, Italian, Chinese or pinyin) finds the word of the section's language with its Arabic; a tap says it (Arabic, the word, the word
// slowly) and shows its example sentences. The app's own words come first; after them the words of the big open dictionary (big.js), marked
// as not reviewed. What is typed is never sent anywhere.
import { h } from '../kit/shell.js';
import { artFileOf } from '../kit/actors.js';
import { colorOf } from '../letters/colors.js';
import { searchHits, mergeHits, normAr, findSentences, fixTaMarbuta, sentenceKey } from './search.js';
import { createTatoeba } from './tatoeba.js';
import { machineBlock, listenRow, clipsOf, warmUp, pronLine } from './machine.js';
import { createBigDict } from './big.js';
import { BANK, bankRows, dictEntries, bigEntries } from './entries.js';
import { detect } from './translate/translator.js';
import { sentenceAr } from './sentence_ar.js';

const T = {
  ar: { title: 'القاموس', hint: 'اكتب كلمة', ph: 'اكتب كلمة…' },
  en: { title: 'Dictionary', hint: 'اكتب بالعربي أو بالإنجليزي', ph: 'اكتب كلمة…' },
  de: { title: 'Wörterbuch', hint: 'اكتب بالعربي أو بالألماني', ph: 'اكتب كلمة…' },
  fr: { title: 'Dictionnaire', hint: 'اكتب بالعربي أو بالفرنساوي', ph: 'اكتب كلمة…' },
  it: { title: 'Dizionario', hint: 'اكتب بالعربي أو بالإيطالي', ph: 'اكتب كلمة…' },
  zh: { title: '词典', hint: 'اكتب بالعربي أو بالصيني', ph: 'اكتب كلمة…' },
};
/** The big list is a script of its own (under 1 MB): loaded when the dictionary opens, so the games never carry it. */
function loadBank(sh) {
  if (window.__learnDict || document.getElementById('learn-dict')) return;
  const sc = document.createElement('script');
  sc.id = 'learn-dict';
  sc.src = `${(sh.voice && sh.voice.dir) || `${sh.base}../learn_voice/`}dict_words.js`;
  sc.onerror = () => sc.remove();
  document.head.append(sc);
}
/** The languages as named in the direction line («من العربي للإنجليزي»). */
const NAMES = { ar: 'العربي', en: 'الإنجليزي', de: 'الألماني', fr: 'الفرنساوي', it: 'الإيطالي', zh: 'الصيني', py: 'البينين' };
const typedArabic = (q) => /[\u0600-\u06FF]/.test(q);
/** The line under the box: from which language the best match was typed, and what is shown. */
export const direction = (lang, via) => {
  const from = via === 'own' ? lang : via;
  if (!NAMES[from]) return '';
  if (lang === 'ar') return from === 'ar' ? '' : `من ${NAMES[from]} ← العربي`;
  if (from === 'ar') return `من العربي ← ${NAMES[lang]}`;
  if (from === lang || from === 'py') return `من ${NAMES[from]} ← العربي`;
  return `من ${NAMES[from]} ← ${NAMES[lang]} والعربي`;
};
/** The examples table is keyed by the English word. */
const exKey = (row) => String(row.eng || row.en || '').toLowerCase();

/** The sentence bank's rows ([ar,en,de,fr,it,zh,other Arabic ways], tools/dictionary/build_sentences.mjs). */
const bankSentences = () => (window.__learnSentences || []).map((r) => ({ ar: r[0], en: r[1], de: r[2], fr: r[3], it: r[4], zh: r[5], also: r[6] ? r[6].split('|') : undefined }));

/** The sentence bank is a data file of its own: fetched the first time a sentence is typed, then [done] draws again. */
function loadSentences(sh, done) {
  if (window.__learnSentences) return;
  let sc = document.getElementById('learn-sentences');
  if (!sc) {
    sc = document.createElement('script');
    sc.id = 'learn-sentences';
    sc.src = `${(sh.voice && sh.voice.dir) || `${sh.base}../learn_voice/`}dict_sentences.js`;
    sc.onerror = () => sc.remove();
    document.head.append(sc);
  }
  sc.addEventListener('load', done, { once: true });
}

/** Every ready sentence with its Arabic: [text] is the side typed ([from]), [out] the section's language ([lang]). The sentence bank first,
 *  then the examples of the words and the phrase book. */
export function sentencePairs(from, lang) {
  const lists = [bankSentences(), ...Object.values(window.__learnExamples || {}), window.__learnPhrases || []];
  const book = (window.__learnDict && window.__learnDict.phrases) || [];
  lists.push(book.map((r) => ({ ar: r[0], ...Object.fromEntries(Object.entries(BANK).map(([l, [w]]) => [l, r[w]])) })));
  const want = from === 'ar' ? (lang === 'ar' ? 'en' : lang) : from;
  const out = lang === 'ar' ? want : lang;
  const seen = new Set();
  const pairs = [];
  // typed in Arabic, each Arabic way of saying it is kept; typed in another language, each sentence once
  for (const list of lists) for (const x of list) {
    const key = from === 'ar' ? x.ar : x[want];
    if (x.ar && x[want] && x[out] && !seen.has(key)) { seen.add(key); pairs.push({ ar: x.ar, text: x[want], out: x[out], also: x.also }); }
  }
  return pairs;
}

/** The small picture of a word: the app's art, a colour blot, the number or letter itself; a book when there is nothing. */
function picture(sh, row) {
  if (row.n != null) return h('i', { class: 'dc-pic dc-num', dir: 'ltr' }, String(row.n));
  if (row.color) { const c = colorOf(row.color); return h('i', { class: 'dc-pic' }, h('b', { class: 'dc-blot', style: `background:${c ? c.hex : '#ccc'}` })); }
  if (row.ch) return h('i', { class: 'dc-pic dc-num', dir: 'ltr' }, row.ch);
  const file = row.thing ? artFileOf(row.thing) : null;
  if (!file) return h('i', { class: 'dc-pic dc-num' }, row.emoji || '📖');
  const img = new Image();
  img.alt = ''; img.loading = 'lazy'; img.src = `${sh.base}../art/${file}.webp`;
  const box = h('i', { class: 'dc-pic' }, img);
  img.onerror = () => { box.textContent = '📖'; };
  return box;
}

/** A word is never cut in the middle: shrink [el] until its longest word fits on one line. */
function shrinkToFit(el, smallest = 10) {
  el.style.fontSize = '';
  if (el.scrollWidth <= el.clientWidth + 1) return;
  for (let size = parseFloat(getComputedStyle(el).fontSize) - 1; size >= smallest && el.scrollWidth > el.clientWidth + 1; size--) el.style.fontSize = `${size}px`;
}
/** A card with a long word takes two places (or the whole row) before its letters get smaller. */
export function fitTiles(list) {
  const columns = getComputedStyle(list).gridTemplateColumns.split(' ').length;
  for (const tile of list.querySelectorAll('.dc-tile')) {
    tile.classList.remove('dc-wide', 'dc-full');
    const words = [...tile.querySelectorAll('.dc-t > *')];
    for (const w of words) w.style.fontSize = '';
    const over = () => words.some((w) => w.scrollWidth > w.clientWidth + 1);
    if (!over()) continue;
    if (columns > 1) tile.classList.add('dc-wide');
    if (columns > 2 && over()) { tile.classList.remove('dc-wide'); tile.classList.add('dc-full'); }
    for (const w of words) shrinkToFit(w);
  }
}

/** What the voice says for an entry: Arabic, the word, the word slowly. */
const sayEntry = (lang, e) => [
  ...(e.ar ? [{ t: e.ar, lang: 'ar', optional: lang !== 'ar' }] : []),
  ...(lang === 'ar' ? [] : [{ t: e.text, lang }, { t: e.text, lang, slow: true, optional: true }]),
];

export function openDictionary(game, lang) {
  const sh = game.sh;
  const L = T[lang] || T.ar;
  if (!document.getElementById('dict-css')) document.head.append(h('style', { id: 'dict-css' }, CSS));
  sh.clear();
  sh.sound.setMode('menu');
  loadBank(sh);
  // ready before the first sentence is typed: the sentence bank, and a translation model that is already on the device
  setTimeout(() => { loadSentences(sh, () => {}); warmUp(sh, lang); }, 200);
  let have = '';
  const loaded = () => `${!!window.__learnExtraWords}${!!window.__learnDict}${!!window.__learnExamples}`;
  const build = () => { have = loaded(); return dictEntries(lang, window.__learnExtraWords, bankRows(lang)); };
  let entries = build();
  const big = createBigDict();

  const input = h('input', { class: 'dc-input', type: 'search', dir: 'auto', placeholder: L.ph, 'aria-label': L.ph, autocomplete: 'off', enterkeyhint: 'search' });
  const list = h('div', { class: 'dc-list', lang: lang === 'ar' ? 'ar' : lang });
  const detail = h('div', { class: 'dc-detail', style: 'display:none' });
  const status = h('div', { class: 'dc-status' });
  const card = h('div', { class: 'dc-card' },
    h('div', { class: 'dc-head' }, h('b', {}, '🔍 القاموس'), lang === 'ar' ? null : h('small', { dir: 'ltr' }, L.title), h('span', {}, 'مرجع كل الكلمات')),
    input, status, list);
  sh.layer.append(h('div', { class: 'lk-top' }, sh.backBtn(), h('span'), sh.soundBtn()), card, detail);
  if (/[?&]debug/.test(location.search)) window.__dict = { get entries() { return entries; }, input }; // test hook (?debug)

  const speak = (parts) => sh.speak(parts);
  // a word without a recording is silent (the device voice is not used): say so instead of a button that does nothing
  const recorded = (t, l, slow) => !!(t && sh.voice && sh.voice.has(sh.voice._item({ t, lang: l, slow })));
  const open = (e) => {
    sh.sound.play('tap');
    input.blur();
    const examples = ((window.__learnExamples || {})[exKey(e.row)] || []).filter((x) => x[lang]);
    const sentences = [
      ...(e.s ? [{ main: e.s, sub: sentenceAr(lang, e.s, exKey(e.row), e.text, e.ar) }] : []),
      ...examples.map((x) => ({ main: x[lang], sub: lang === 'ar' ? '' : x.ar || '' })),
    ];
    const close = () => { detail.style.display = 'none'; detail.replaceChildren(); };
    const btn = (label, parts) => h('button', { class: 'dc-say', onclick: () => speak(parts) }, label);
    detail.replaceChildren(h('div', { class: 'dc-one' },
      h('button', { class: 'dc-close', 'aria-label': 'رجوع', onclick: close }, '✕'),
      h('div', { class: 'dc-top' }, picture(sh, e.row),
        h('div', { class: 'dc-words' },
          h('strong', { dir: 'auto' }, e.text),
          lang === 'zh' && e.py ? h('em', { dir: 'ltr' }, e.py) : null,
          lang === 'ar' ? null : pronLine(e.text, lang, e.py),
          lang === 'ar' ? null : h('span', { dir: 'rtl' }, e.ar || ''))),
      e.big ? h('div', { class: 'dc-new' }, e.big.gloss ? h('span', { dir: 'ltr' }, e.big.gloss) : null,
        e.big.egyptian ? null : h('small', {}, 'فصحى')) : null,
      h('div', { class: 'dc-btns' },
        recorded(e.text, lang) ? btn('🔊 اسمع', sayEntry(lang, e)) : h('small', { class: 'dc-wait' }, 'الصوت لسه بيتسجل'),
        lang === 'ar' || !recorded(e.text, lang, true) ? null : btn('🐢 بالراحة', [{ t: e.text, lang, slow: true }]),
        lang === 'ar' || !recorded(e.ar, 'ar') ? null : btn('🗣 بالعربي', [{ t: e.ar, lang: 'ar' }])),
      sentences.length ? h('div', { class: 'dc-ex' }, sentences.map((x) => h('button', { class: 'dc-row', onclick: () => speak([...(x.sub ? [{ t: x.sub, lang: 'ar', optional: true }] : []), { t: x.main, lang }]) },
        h('span', { dir: 'auto' }, x.main), lang === 'ar' ? null : pronLine(x.main, lang), x.sub ? h('small', { dir: 'rtl' }, x.sub) : null, recorded(x.main, lang) ? h('i', {}, '🔊') : null))) : null));
    detail.style.display = 'flex';
    for (const w of detail.querySelectorAll('.dc-words > *')) shrinkToFit(w, 14);
    speak(sayEntry(lang, e));
  };

  const tile = (e, via) => h('button', { class: e.big ? 'dc-tile dc-big' : 'dc-tile', onclick: () => open(e) }, picture(sh, e.row),
    h('span', { class: 'dc-t' }, h('strong', { dir: 'auto' }, e.text), lang === 'ar' ? null : h('small', { dir: 'rtl' }, e.ar || ''),
      lang === 'zh' && e.py ? h('em', { dir: 'ltr' }, e.py) : null,
      // found through another language: show the word that matched
      via && e.alt && e.alt[via] ? h('em', { dir: 'auto' }, e.alt[via]) : null,
      e.big && !e.big.egyptian ? h('em', {}, 'فصحى') : null));

  const pairs = new Map(); // source language → ready sentences, built on the first sentence typed
  let words = null; // every Arabic word the app knows, for the ه/ة fix before translating
  const known = () => words || (words = new Set(entries.flatMap((e) => String(e.ar || '').replace(/[\u064B-\u0652]/g, '').split(/\s+/))));
  let typing = 0;
  const tatoeba = createTatoeba();
  const human = new Map(); // «from|sentence» → the row translated by a person (null: not there); asked after a pause in typing
  let wait1 = 0;
  /** What was typed as a sentence: the ready translation when the app has that very sentence, else the on-device translator (the whole
   *  sentence, never word by word: owner 2026-12-24), then the ready sentences close to it. */
  const sentenceBlocks = (q, found) => {
    const sentence = /\s/.test(q) || /[\u3400-\u9FFF]{4,}/.test(q);
    if (q.length < 3 && !/[\u3400-\u9FFF]/.test(q)) return [];
    loadSentences(sh, () => { pairs.clear(); if (input.isConnected) run(); });
    const from = detect(q, lang === 'ar' ? undefined : lang);
    if (lang === 'ar' && from === 'ar') return [];
    if (!pairs.get(from) || !pairs.get(from).length) pairs.set(from, sentencePairs(from, lang));
    let ready = findSentences(pairs.get(from), q, 6, !sentence).filter((x) => sentence || x.exact);
    // no ready sentence of ours: the same sentence translated by a person, when the big files have it
    if (sentence && !(ready.length && ready[0].exact)) {
      const want = from === 'ar' ? (lang === 'ar' ? 'en' : lang) : from;
      const key = `${from}|${sentenceKey(q)}`;
      if (!human.has(key)) {
        clearTimeout(wait1);
        wait1 = setTimeout(async () => {
          const row = await tatoeba.find(q, from);
          human.set(key, row);
          if (row && input.isConnected && input.value.trim() === q) run();
        }, 350);
      }
      const r = human.get(key);
      const out = r && r[lang === 'ar' ? want : lang];
      // the big line is the translation: the Arabic when the section's language (or Arabic) was asked back, else [out]
      const shown = r && (from === 'ar' || !(from === lang || lang === 'ar') ? out : r.ar);
      if (shown && out) ready = [{ ar: r.ar, text: r[want], out, exact: true }, ...ready];
    }
    // a single word the app knows gets its word card; only a whole ready sentence («بحبك») or an unknown word goes further
    if (!sentence && found && !ready.length) return [];
    // the translation (the other side from what was typed) is the big line
    const same = from === lang || lang === 'ar';
    // every side of a ready sentence that has a recording: the Arabic, the other language, and what was typed when it is a third one
    const sides = (x) => {
      const other = lang === 'ar' ? from : lang;
      return [{ t: x.ar, lang: 'ar' }, { t: x.out, lang: other }, ...(from !== 'ar' && from !== other ? [{ t: x.text, lang: from }] : [])]
        .filter((p) => p.t && clipsOf(sh, p.t, p.lang));
    };
    const row = (x) => h('button', { class: 'dc-row', onclick: () => speak(sides(x).flatMap((p) => clipsOf(sh, p.t, p.lang).parts.map((t) => ({ t, lang: p.lang })))) },
      h('span', { dir: 'auto' }, from === 'ar' || !same ? x.out : x.ar), pronLine(x.out, lang === 'ar' ? from : lang), h('small', { dir: 'auto' }, from === 'ar' || !same ? x.ar : x.text), sides(x).length ? h('i', {}, '🔊') : null);
    const group = (title, list, extra) => h('div', { class: 'dc-group' }, h('b', {}, title), list.map(row), extra || null);
    if (ready.length && ready[0].exact) {
      const exact = ready.filter((x) => x.exact);
      return [group('الترجمة', exact.slice(0, 2), listenRow(sh, sides(exact[0]))), ...(ready.some((x) => !x.exact) ? [group('جمل قريبة', ready.filter((x) => !x.exact))] : [])];
    }
    if (!sentence && q.length < 3 && !/[\u3400-\u9FFF]/.test(q)) return [];
    const mine = typing;
    // any language typed is translated into the section's language; the section's language goes back to Arabic
    const to = from === 'ar' ? lang : same ? 'ar' : lang;
    return [machineBlock(sh, from === 'ar' ? fixTaMarbuta(q, known()) : q, from, to, () => mine === typing && input.isConnected, q), ...(ready.length ? [group('جمل قريبة', ready)] : [])];
  };

  /** Draws the results: the app's own words first, then the big dictionary's when they have arrived. */
  const draw = (q, own, extra) => {
    const hits = q ? mergeHits(own, extra) : [];
    const blocks = q ? sentenceBlocks(q, hits.length) : [];
    // with nothing typed: some words to start with, so the page is never empty
    const shown = q ? hits.map((x) => tile(x.e, x.via === 'own' || x.via === 'ar' || x.via === 'py' ? '' : x.via)) : entries.filter((e) => e.row.thing && artFileOf(e.row.thing)).slice(0, 24).map((e) => tile(e));
    const best = hits[0];
    status.textContent = q ? (hits.length || blocks.length ? (best ? direction(lang, best.via) : '') : 'مفيش كلمة كده… جرّب تكتبها بشكل تاني') : `${L.hint} — ${entries.length} كلمة`;
    list.replaceChildren(...blocks, ...shown);
    fitTiles(list);
    list.scrollTop = 0;
  };

  let wait0 = 0; // the big dictionary is asked after a short pause in typing
  const run = () => {
    const q = input.value.trim();
    typing++;
    const mine = typing;
    const own = q ? searchHits(entries, q) : [];
    draw(q, own, []);
    clearTimeout(wait0);
    if (q.length < 2 && !/[\u3400-\u9FFF]/.test(q)) return;
    wait0 = setTimeout(async () => {
      const rows = await big.rows(q);
      if (mine !== typing || !input.isConnected || !rows.length) return;
      const extra = searchHits(bigEntries(lang, rows, own.map((x) => x.e)), q, 60);
      if (extra.length) draw(q, own, extra);
    }, 350);
  };
  input.addEventListener('input', run);
  run();
  // the app's font arrives after the first draw, and a turned or resized window changes how much fits
  const refit = () => { if (input.isConnected) fitTiles(list); else window.removeEventListener('resize', refit); };
  window.addEventListener('resize', refit);
  if (document.fonts) document.fonts.ready.then(refit);
  // the extra words, the examples and the big list arrive by their own scripts: add them as they come
  let tries = 0;
  const wait = () => {
    if (!input.isConnected) return;
    if (loaded() !== have) { entries = build(); words = null; pairs.clear(); run(); }
    if (have !== 'truetruetrue' && ++tries < 120) setTimeout(wait, 250);
  };
  wait();
  setTimeout(() => input.focus(), 350);
}

const CSS = `
.dc-card{position:absolute;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);width:min(940px,calc(100% - 150px));height:calc(100% - 16px);
  display:flex;flex-direction:column;gap:8px;padding:12px 14px;background:#fffdf6;border-radius:26px;box-shadow:0 12px 34px rgba(30,20,80,.28);box-sizing:border-box;pointer-events:auto;direction:rtl}
.dc-head{display:flex;align-items:baseline;gap:10px;justify-content:center;flex-wrap:wrap;color:#3b2a7a}
.dc-tile.dc-big{background:#fff;box-shadow:inset 0 0 0 2px #e4ddff}
.dc-new{display:flex;flex-direction:column;align-items:center;gap:2px;color:#5b4d94;text-align:center}.dc-new small{color:#8a7ac0}
.dc-head b{font-size:clamp(20px,3.4vmin,30px)}.dc-head small{font-size:clamp(13px,2.2vmin,18px);opacity:.8}.dc-head span{font-size:clamp(12px,2vmin,16px);color:#8a7ac0}
.dc-input{font:700 clamp(18px,3vmin,26px) Tajawal,system-ui,sans-serif;padding:10px 18px;border-radius:999px;border:3px solid #7c5cff;background:#fff;color:#241a52;outline:none;width:100%;box-sizing:border-box;
  -webkit-user-select:text;user-select:text;touch-action:auto}
.dc-status{min-height:1.2em;text-align:center;color:#7a6aa8;font-size:clamp(12px,2vmin,16px)}
.dc-list{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:grid;grid-template-columns:repeat(auto-fill,minmax(182px,1fr));gap:8px;align-content:start;padding:2px}
.dc-group{grid-column:1/-1;display:flex;flex-direction:column;gap:6px;background:#fff4d9;border-radius:18px;padding:8px}.dc-group>b{text-align:center;color:#3b2a7a}
.dc-mtbody{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;color:#241a52}.dc-mtbody strong{font-size:clamp(18px,3.4vmin,28px);user-select:text;-webkit-user-select:text}
.dc-mtbody small{color:#5b4d94}.dc-mtbody em,.dc-note{color:#8a7ac0;font-size:13px;font-style:normal}
.dc-tile{display:flex;align-items:center;gap:8px;min-height:64px;padding:6px 8px;border:0;border-radius:16px;background:#f1ecff;cursor:pointer;font-family:inherit;text-align:right;color:#241a52}
.dc-tile:active{transform:scale(.97)}
.dc-pic{flex:none;width:52px;height:52px;display:flex;align-items:center;justify-content:center;font-style:normal;background:#fff;border-radius:12px;overflow:hidden;font-size:24px}
.dc-pic img{max-width:100%;max-height:100%;object-fit:contain}.dc-num{font-weight:900;color:#e8612c}.dc-blot{width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(0,0,0,.14)}
.dc-t{display:flex;flex-direction:column;min-width:0;flex:1}.dc-t strong{font-size:clamp(15px,2.5vmin,19px)}.dc-t>*{overflow-wrap:normal;word-break:keep-all;hyphens:manual}.dc-tile.dc-wide{grid-column:span 2}.dc-tile.dc-full{grid-column:1/-1}.dc-t small{color:#5b4d94;font-size:14px}.dc-t em{color:#8a7ac0;font-size:12px}
.dc-detail{position:absolute;inset:0;z-index:30;background:rgba(40,30,90,.5);align-items:center;justify-content:center;pointer-events:auto;direction:rtl}
.dc-one{position:relative;box-sizing:border-box;width:min(620px,92%);max-height:92%;overflow-y:auto;touch-action:pan-y;background:#fffdf6;border-radius:26px;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 12px 34px rgba(0,0,0,.35)}
.dc-close{position:absolute;top:8px;left:8px;width:48px;height:48px;border:0;border-radius:50%;background:#e8612c;color:#fff;font-size:22px;cursor:pointer}
.dc-top{display:flex;align-items:center;gap:14px;justify-content:center}.dc-top .dc-pic{width:clamp(70px,18vmin,130px);height:clamp(70px,18vmin,130px);font-size:44px}
.dc-words{display:flex;flex-direction:column;text-align:center;color:#241a52;min-width:0;overflow-wrap:normal;word-break:keep-all}.dc-words strong{font-size:clamp(28px,6vmin,46px)}.dc-words em{color:#8a7ac0;font-size:18px}.dc-words span{font-size:clamp(20px,4vmin,30px);color:#5b4d94}
.dc-btns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.dc-wait{color:#8a7ac0;font-size:15px;align-self:center}.dc-say{min-height:52px;padding:8px 20px;border:0;border-radius:999px;background:#2fa85a;color:#fff;font:800 clamp(15px,2.6vmin,20px) Tajawal,system-ui,sans-serif;cursor:pointer}
.dc-listen{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.dc-ex{display:flex;flex-direction:column;gap:6px}.dc-row{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:14px;background:#f1ecff;padding:8px 40px;position:relative;cursor:pointer;font-family:inherit;color:#241a52}
.dc-pron{display:block;color:#b0421f;font-size:clamp(14px,2.4vmin,19px);font-weight:800;font-style:normal;unicode-bidi:plaintext}
.dc-row span{font-size:clamp(15px,2.6vmin,20px);font-weight:700}.dc-row small{color:#5b4d94}.dc-row i{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-style:normal}
`;
