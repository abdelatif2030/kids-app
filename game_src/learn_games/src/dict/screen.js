// «القاموس — مرجع كل الكلمات» (owner 2026-12-24): a search box over every word the app knows. Whatever is typed (Arabic, English, German,
// French, Italian, Chinese or pinyin) finds the word of the section's language with its Arabic; a tap says it (Arabic, the word, the word
// slowly) and shows its example sentences. The app's own words come first; after them the words of the big open dictionary (big.js), marked
// as not reviewed. What is typed is never sent anywhere.
import { h } from '../kit/shell.js';
import { artFileOf } from '../kit/actors.js';
import { colorOf } from '../letters/colors.js';
import { numberWord } from '../letters/numbers.js';
import EN from '../english/words.json' with { type: 'json' };
import DE from '../german/words.json' with { type: 'json' };
import FR from '../french/words.json' with { type: 'json' };
import IT from '../italian/words.json' with { type: 'json' };
import ZH from '../chinese/words.json' with { type: 'json' };
import { indexEntry, search, searchHits, normAr, findSentences } from './search.js';
import { machineBlock } from './machine.js';
import { createBigDict, bigEntry } from './big.js';
import { detect } from './translate/translator.js';
import { sourcesPanel } from './sources.js';

const WORDS = { en: EN, de: DE, fr: FR, it: IT, zh: ZH };
const T = {
  ar: { title: 'القاموس', hint: 'اكتب كلمة', ph: 'اكتب كلمة…' },
  en: { title: 'Dictionary', hint: 'اكتب بالعربي أو بالإنجليزي', ph: 'اكتب كلمة / type a word' },
  de: { title: 'Wörterbuch', hint: 'اكتب بالعربي أو بالألماني', ph: 'اكتب كلمة / ein Wort' },
  fr: { title: 'Dictionnaire', hint: 'اكتب بالعربي أو بالفرنساوي', ph: 'اكتب كلمة / un mot' },
  it: { title: 'Dizionario', hint: 'اكتب بالعربي أو بالإيطالي', ph: 'اكتب كلمة / una parola' },
  zh: { title: '词典', hint: 'اكتب بالعربي أو بالصيني', ph: 'اكتب كلمة / 词' },
};
/** Where each language sits in the rows of the big word bank and phrase book (dict_words.js): [word, example sentence]. */
const BANK = { en: [1, 8], de: [2, 9], fr: [3, 10], it: [4, 11], zh: [5, 12] };
/** The same row in the other languages, so that a word typed in any of them finds it. */
const others = (r, lang) => Object.fromEntries(Object.entries(BANK).filter(([l]) => l !== lang).map(([l, [w]]) => [l, r[w]]));
const bankRows = (lang) => {
  const [w, s] = BANK[lang === 'ar' ? 'en' : lang] || BANK.en;
  return ((window.__learnDict && window.__learnDict.words) || []).filter((r) => r[w]).map((r) => ({ ar: r[0], w: r[w], s: r[s] || '', py: r[6], emoji: r[7], eng: r[1], alt: others(r, lang) }));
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

/** Every word of [lang] as dictionary entries (each once). The Arabic section lists the Arabic words themselves. */
export function dictEntries(lang, extra, bank = []) {
  const base = WORDS[lang === 'ar' ? 'en' : lang] || (lang === 'ar' ? EN : []);
  const rows = [...base, ...((extra && extra[lang === 'ar' ? 'en' : lang]) || []), ...bank];
  const seen = new Map();
  for (const row of rows) {
    const ar = row.ar || (row.n != null ? numberWord(row.n) : '');
    const text = lang === 'ar' ? ar : row.w;
    if (!text) continue;
    const key = lang === 'ar' ? normAr(ar) : `${row.w.toLowerCase()}|${normAr(ar)}`;
    // the other languages of this word: from the bank, or the English the word list carries
    const alt = { ...(row.alt || {}) };
    if (lang === 'ar' && row.w && !alt.en) alt.en = row.w;
    if (lang !== 'en' && lang !== 'ar' && row.eng && !alt.en) alt.en = row.eng;
    const first = seen.get(key);
    if (first) {
      for (const [l, w] of Object.entries(alt)) if (w && !first.alt[l]) first.alt[l] = w;
      if (row.py && !first.py) first.py = row.py;
      continue;
    }
    seen.set(key, { text, ar, py: row.py || '', s: lang === 'ar' ? '' : row.s || '', row, alt, forms: row.n != null ? [String(row.n)] : [] });
  }
  return [...seen.values()].map(indexEntry);
}

/** The big dictionary's rows as entries, without the words the app already has (those are shown first, from [own]). */
export function bigEntries(lang, rows, own) {
  const have = new Set(own.map((e) => `${e._own[0]}|${normAr(e.ar)}`));
  const haveEn = new Set(own.map((e) => String((e.row && e.row.eng) || (lang === 'en' ? e.text : (e.alt && e.alt.en) || '')).toLowerCase().replace(/^(to|the|a) /, '')));
  const out = [];
  for (const r of rows) {
    const x = bigEntry(r, lang);
    if (!x) continue;
    const e = indexEntry(x);
    // the same word with the same Arabic, or the same English word with the same Egyptian word
    if (have.has(`${e._own[0]}|${normAr(e.ar)}`) || (x.big.egyptian && haveEn.has(String(x.row.eng).toLowerCase()) && own.some((o) => normAr(o.ar) === normAr(x.ar)))) continue;
    out.push(e);
  }
  return out;
}

/** Every ready sentence with its Arabic: [text] is the side typed ([from]), [out] the section's language ([lang]). The examples of the words,
 *  and the phrase book when it is there. */
export function sentencePairs(from, lang) {
  const lists = [...Object.values(window.__learnExamples || {}), window.__learnPhrases || []];
  const book = (window.__learnDict && window.__learnDict.phrases) || [];
  lists.push(book.map((r) => ({ ar: r[0], ...Object.fromEntries(Object.entries(BANK).map(([l, [w]]) => [l, r[w]])) })));
  const want = from === 'ar' ? (lang === 'ar' ? 'en' : lang) : from;
  const out = lang === 'ar' ? want : lang;
  const seen = new Set();
  const pairs = [];
  for (const list of lists) for (const x of list) if (x.ar && x[want] && x[out] && !seen.has(x[want])) { seen.add(x[want]); pairs.push({ ar: x.ar, text: x[want], out: x[out] }); }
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
    h('div', { class: 'dc-head' }, h('b', {}, '🔍 القاموس'), lang === 'ar' ? null : h('small', { dir: 'ltr' }, L.title), h('span', {}, 'مرجع كل الكلمات'),
      h('button', { class: 'dc-src', onclick: () => showSources() }, 'المصادر')),
    input, status, list);
  sh.layer.append(h('div', { class: 'lk-top' }, sh.backBtn(), h('span'), sh.soundBtn()), card, detail);
  if (/[?&]debug/.test(location.search)) window.__dict = { get entries() { return entries; }, input }; // test hook (?debug)

  const speak = (parts) => sh.speak(parts);
  const showSources = () => {
    sh.sound.play('tap');
    input.blur();
    detail.replaceChildren(sourcesPanel(() => { detail.style.display = 'none'; detail.replaceChildren(); }));
    detail.style.display = 'flex';
  };
  // a word without a recording is silent (the device voice is not used): say so instead of a button that does nothing
  const recorded = (t, l, slow) => !!(t && sh.voice && sh.voice.has(sh.voice._item({ t, lang: l, slow })));
  const open = (e) => {
    sh.sound.play('tap');
    input.blur();
    const examples = ((window.__learnExamples || {})[exKey(e.row)] || []).filter((x) => x[lang]);
    const sentences = [
      ...(e.s ? [{ main: e.s, sub: '' }] : []),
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
          lang === 'ar' ? null : h('span', { dir: 'rtl' }, e.ar || ''))),
      e.big ? h('div', { class: 'dc-new' }, e.big.gloss ? h('span', { dir: 'ltr' }, e.big.gloss) : null,
        h('small', {}, `من قاموس مفتوح، لسه محدش راجعها. العربي ${e.big.egyptian ? 'مصري' : 'فصحى'}.`)) : null,
      h('div', { class: 'dc-btns' },
        recorded(e.text, lang) ? btn('🔊 اسمع', sayEntry(lang, e)) : h('small', { class: 'dc-wait' }, 'الصوت لسه بيتسجل'),
        lang === 'ar' || !recorded(e.text, lang, true) ? null : btn('🐢 بالراحة', [{ t: e.text, lang, slow: true }]),
        lang === 'ar' || !recorded(e.ar, 'ar') ? null : btn('🗣 بالعربي', [{ t: e.ar, lang: 'ar' }])),
      sentences.length ? h('div', { class: 'dc-ex' }, sentences.map((x) => h('button', { class: 'dc-row', onclick: () => speak([...(x.sub ? [{ t: x.sub, lang: 'ar', optional: true }] : []), { t: x.main, lang }]) },
        h('span', { dir: 'auto' }, x.main), x.sub ? h('small', { dir: 'rtl' }, x.sub) : null, recorded(x.main, lang) ? h('i', {}, '🔊') : null))) : null));
    detail.style.display = 'flex';
    speak(sayEntry(lang, e));
  };

  const tile = (e, via) => h('button', { class: e.big ? 'dc-tile dc-big' : 'dc-tile', onclick: () => open(e) }, picture(sh, e.row),
    h('span', { class: 'dc-t' }, h('strong', { dir: 'auto' }, e.text), lang === 'ar' ? null : h('small', { dir: 'rtl' }, e.ar || ''),
      lang === 'zh' && e.py ? h('em', { dir: 'ltr' }, e.py) : null,
      // found through another language: show the word that matched
      via && e.alt && e.alt[via] ? h('em', { dir: 'auto' }, e.alt[via]) : null,
      e.big ? h('em', {}, `لسه متراجعتش${e.big.egyptian ? '' : ' · فصحى'}`) : null));

  const pairs = new Map(); // source language → ready sentences, built on the first sentence typed
  let typing = 0;
  /** What was typed as a sentence: the ready translation when the app has that very sentence, else the on-device translator (the whole
   *  sentence, never word by word: owner 2026-12-24), then the ready sentences close to it. */
  const sentenceBlocks = (q, found) => {
    const sentence = /\s/.test(q) || /[\u3400-\u9FFF]{4,}/.test(q);
    if (!sentence && (found || q.length < 3)) return [];
    const from = detect(q, lang === 'ar' ? undefined : lang);
    if (lang === 'ar' && from === 'ar') return [];
    if (!pairs.get(from) || !pairs.get(from).length) pairs.set(from, sentencePairs(from, lang));
    const ready = sentence ? findSentences(pairs.get(from), q) : [];
    // the translation (the other side from what was typed) is the big line
    const same = from === lang || lang === 'ar';
    const row = (x) => h('button', { class: 'dc-row', onclick: () => speak([{ t: x.ar, lang: 'ar', optional: lang !== 'ar' }, ...(lang === 'ar' ? [] : [{ t: x.out, lang }])]) },
      h('span', { dir: 'auto' }, from === 'ar' || !same ? x.out : x.ar), h('small', { dir: 'auto' }, from === 'ar' || !same ? x.ar : x.text), recorded(x.out, lang === 'ar' ? from : lang) ? h('i', {}, '🔊') : null);
    const group = (title, list) => h('div', { class: 'dc-group' }, h('b', {}, title), list.map(row));
    if (ready.length && ready[0].exact) return [group('الترجمة', ready.filter((x) => x.exact)), ...(ready.some((x) => !x.exact) ? [group('جمل قريبة', ready.filter((x) => !x.exact))] : [])];
    const mine = typing;
    // any language typed is translated into the section's language; the section's language goes back to Arabic
    const to = from === 'ar' ? lang : same ? 'ar' : lang;
    return [machineBlock(sh, q, from, to, () => mine === typing && input.isConnected), ...(ready.length ? [group('جمل قريبة', ready)] : [])];
  };

  /** Draws the results: the app's own words first, then the big dictionary's when they have arrived. */
  const draw = (q, own, extra) => {
    const hits = q ? [...own, ...extra] : [];
    const blocks = q ? sentenceBlocks(q, hits.length) : [];
    // with nothing typed: some words to start with, so the page is never empty
    const shown = q ? hits.map((x) => tile(x.e, x.via === 'own' || x.via === 'ar' || x.via === 'py' ? '' : x.via)) : entries.filter((e) => e.row.thing && artFileOf(e.row.thing)).slice(0, 24).map((e) => tile(e));
    const best = own[0] || extra[0];
    status.textContent = q ? (hits.length || blocks.length ? (best ? direction(lang, best.via) : '') : 'مفيش كلمة كده… جرّب تكتبها بشكل تاني') : `${L.hint} — ${entries.length} كلمة`;
    list.replaceChildren(...blocks, ...shown);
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
  // the extra words, the examples and the big list arrive by their own scripts: add them as they come
  let tries = 0;
  const wait = () => {
    if (!input.isConnected) return;
    if (loaded() !== have) { entries = build(); pairs.clear(); run(); }
    if (have !== 'truetruetrue' && ++tries < 120) setTimeout(wait, 250);
  };
  wait();
  setTimeout(() => input.focus(), 350);
}

const CSS = `
.dc-card{position:absolute;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);width:min(940px,calc(100% - 150px));height:calc(100% - 16px);
  display:flex;flex-direction:column;gap:8px;padding:12px 14px;background:#fffdf6;border-radius:26px;box-shadow:0 12px 34px rgba(30,20,80,.28);box-sizing:border-box;pointer-events:auto;direction:rtl}
.dc-head{display:flex;align-items:baseline;gap:10px;justify-content:center;flex-wrap:wrap;color:#3b2a7a}
.dc-src{min-height:36px;padding:4px 14px;border:0;border-radius:999px;background:#f1ecff;color:#3b2a7a;font:700 14px Tajawal,system-ui,sans-serif;cursor:pointer;align-self:center}
.dc-tile.dc-big{background:#fff;box-shadow:inset 0 0 0 2px #e4ddff}
.dc-new{display:flex;flex-direction:column;align-items:center;gap:2px;color:#5b4d94;text-align:center}.dc-new small{color:#8a7ac0}
.dc-srcbox{align-items:stretch;color:#241a52;direction:ltr;text-align:left}.dc-srcbox strong,.dc-srcbox>p{text-align:center;direction:rtl}.dc-srcbox li{margin:4px 0;font-size:14px;overflow-wrap:anywhere}
.dc-head b{font-size:clamp(20px,3.4vmin,30px)}.dc-head small{font-size:clamp(13px,2.2vmin,18px);opacity:.8}.dc-head span{font-size:clamp(12px,2vmin,16px);color:#8a7ac0}
.dc-input{font:700 clamp(18px,3vmin,26px) Tajawal,system-ui,sans-serif;padding:10px 18px;border-radius:999px;border:3px solid #7c5cff;background:#fff;color:#241a52;outline:none;width:100%;box-sizing:border-box;
  -webkit-user-select:text;user-select:text;touch-action:auto}
.dc-status{min-height:1.2em;text-align:center;color:#7a6aa8;font-size:clamp(12px,2vmin,16px)}
.dc-list{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:grid;grid-template-columns:repeat(auto-fill,minmax(182px,1fr));gap:8px;align-content:start;padding:2px}
.dc-group{grid-column:1/-1;display:flex;flex-direction:column;gap:6px;background:#fff4d9;border-radius:18px;padding:8px}.dc-group>b{text-align:center;color:#3b2a7a}
.dc-mtbody{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;color:#241a52}.dc-mtbody strong{font-size:clamp(18px,3.4vmin,28px);user-select:text;-webkit-user-select:text}
.dc-mtbody small{color:#5b4d94}.dc-mtbody em,.dc-note{color:#8a7ac0;font-size:13px;font-style:normal}
.dc-ask{align-items:center;text-align:center;color:#241a52}.dc-ask strong{font-size:22px}.dc-sum{font-size:30px;font-weight:900;margin:0}.dc-later{min-height:48px;border:0;background:none;color:#7a6aa8;font:700 16px Tajawal,system-ui,sans-serif;cursor:pointer}
.dc-tile{display:flex;align-items:center;gap:8px;min-height:64px;padding:6px 8px;border:0;border-radius:16px;background:#f1ecff;cursor:pointer;font-family:inherit;text-align:right;color:#241a52}
.dc-tile:active{transform:scale(.97)}
.dc-pic{flex:none;width:52px;height:52px;display:flex;align-items:center;justify-content:center;font-style:normal;background:#fff;border-radius:12px;overflow:hidden;font-size:24px}
.dc-pic img{max-width:100%;max-height:100%;object-fit:contain}.dc-num{font-weight:900;color:#e8612c}.dc-blot{width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(0,0,0,.14)}
.dc-t{display:flex;flex-direction:column;min-width:0;flex:1}.dc-t strong{font-size:clamp(15px,2.5vmin,19px);overflow-wrap:break-word;hyphens:auto}.dc-t small{color:#5b4d94;font-size:14px}.dc-t em{color:#8a7ac0;font-size:12px}
.dc-detail{position:absolute;inset:0;z-index:30;background:rgba(40,30,90,.5);align-items:center;justify-content:center;pointer-events:auto;direction:rtl}
.dc-one{position:relative;box-sizing:border-box;width:min(620px,92%);max-height:92%;overflow-y:auto;touch-action:pan-y;background:#fffdf6;border-radius:26px;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 12px 34px rgba(0,0,0,.35)}
.dc-close{position:absolute;top:8px;left:8px;width:48px;height:48px;border:0;border-radius:50%;background:#e8612c;color:#fff;font-size:22px;cursor:pointer}
.dc-top{display:flex;align-items:center;gap:14px;justify-content:center}.dc-top .dc-pic{width:clamp(70px,18vmin,130px);height:clamp(70px,18vmin,130px);font-size:44px}
.dc-words{display:flex;flex-direction:column;text-align:center;color:#241a52}.dc-words strong{font-size:clamp(28px,6vmin,46px)}.dc-words em{color:#8a7ac0;font-size:18px}.dc-words span{font-size:clamp(20px,4vmin,30px);color:#5b4d94}
.dc-btns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.dc-wait{color:#8a7ac0;font-size:15px;align-self:center}.dc-say{min-height:52px;padding:8px 20px;border:0;border-radius:999px;background:#2fa85a;color:#fff;font:800 clamp(15px,2.6vmin,20px) Tajawal,system-ui,sans-serif;cursor:pointer}
.dc-ex{display:flex;flex-direction:column;gap:6px}.dc-row{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:14px;background:#f1ecff;padding:8px 40px;position:relative;cursor:pointer;font-family:inherit;color:#241a52}
.dc-row span{font-size:clamp(15px,2.6vmin,20px);font-weight:700}.dc-row small{color:#5b4d94}.dc-row i{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-style:normal}
`;
