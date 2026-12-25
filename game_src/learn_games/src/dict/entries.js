// The dictionary's entries (pure, no DOM): the app's own words and the big dictionary's rows, in the shape search.js ranks. The screen
// (screen.js) and the everyday-words test (test/dictionary_everyday.test.js) both build them here.
import { numberWord } from '../letters/numbers.js';
import EN from '../english/words.json' with { type: 'json' };
import DE from '../german/words.json' with { type: 'json' };
import FR from '../french/words.json' with { type: 'json' };
import IT from '../italian/words.json' with { type: 'json' };
import ZH from '../chinese/words.json' with { type: 'json' };
import { indexEntry, normAr, normLatin } from './search.js';
import { bigEntry } from './big.js';

const WORDS = { en: EN, de: DE, fr: FR, it: IT, zh: ZH };
/** Where each language sits in the rows of the big word bank and phrase book (dict_words.js): [word, example sentence]. */
export const BANK = { en: [1, 8], de: [2, 9], fr: [3, 10], it: [4, 11], zh: [5, 12] };
/** The same row in the other languages, so that a word typed in any of them finds it. */
const others = (r, lang) => Object.fromEntries(Object.entries(BANK).filter(([l]) => l !== lang).map(([l, [w]]) => [l, r[w]]));
export const bankRows = (lang, words = (window.__learnDict && window.__learnDict.words) || [], core = (window.__learnDict && window.__learnDict.core) || []) => {
  const [w, s] = BANK[lang === 'ar' ? 'en' : lang] || BANK.en;
  const row = (r) => ({ ar: r[0], w: r[w], py: r[6], emoji: r[7], eng: r[1], alt: others(r, lang) });
  // the everyday words come last: they join the entry of the same word when there is one, and mark it
  return [
    ...words.filter((r) => r[w]).map((r) => ({ ...row(r), s: r[s] || '' })),
    ...core.filter((r) => r[w]).map((r) => ({ ...row(r), core: r[9] || 1, also: String(r[8] || '').split('|').filter(Boolean) })),
  ];
};
const enKey = (s) => String(s || '').toLowerCase().replace(/^(to|the|a|an) /, '').trim();
const LINKED = ['en', 'de', 'fr', 'it', 'zh'];

/**
 * The same word in the other languages. Each language has its own word list; rows of the same picture (or the same English meaning) with the
 * same Arabic are one word, so «爸爸» typed in the English section finds «dad».
 */
function linkTable(extra, bank) {
  const table = new Map(); // key → { en, de, fr, it, zh }
  const add = (keys, lang, word) => {
    for (const k of keys) {
      if (!table.has(k)) table.set(k, {});
      table.get(k)[lang] ||= word;
    }
  };
  for (const l of LINKED) {
    for (const row of [...WORDS[l], ...((extra && extra[l]) || [])]) {
      const ar = normAr(row.ar || (row.n != null ? numberWord(row.n) : ''));
      if (!ar || !row.w) continue;
      add(linkKeys(row, l, ar), l, row.w);
    }
  }
  for (const row of bank) {
    const ar = normAr(row.ar);
    for (const [l, w] of Object.entries(row.alt || {})) if (w) add([`${enKey(row.eng)}|${ar}`], l, w);
  }
  return table;
}
function linkKeys(row, lang, ar) {
  const en = enKey(row.eng || (lang === 'en' ? row.w : ''));
  return [...(row.thing ? [`#${row.thing}|${ar}`] : []), ...(en ? [`${en}|${ar}`] : [])];
}

/** Every word of [lang] as dictionary entries (each once). The Arabic section lists the Arabic words themselves. */
export function dictEntries(lang, extra, bank = []) {
  const base = WORDS[lang === 'ar' ? 'en' : lang] || (lang === 'ar' ? EN : []);
  const rows = [...base, ...((extra && extra[lang === 'ar' ? 'en' : lang]) || []), ...bank];
  const seen = new Map();
  for (const row of rows) {
    const ar = row.ar || (row.n != null ? numberWord(row.n) : '');
    const text = lang === 'ar' ? ar : row.w;
    if (!text) continue;
    const keyOf = (a) => (lang === 'ar' ? normAr(a) : `${normLatin(row.w)}|${normAr(a)}`);
    const key = keyOf(ar);
    // the other languages of this word: from the bank, or the English the word list carries
    const alt = { ...(row.alt || {}) };
    if (lang === 'ar' && row.w && !alt.en) alt.en = row.w;
    if (lang !== 'en' && lang !== 'ar' && row.eng && !alt.en) alt.en = row.eng;
    // an everyday word joins the entry it repeats; in the Arabic section only when it means the same («مية» is water and a hundred)
    const meaning = (e) => enKey(e.alt.en || e.row.eng || e.row.w);
    const means = (e) => !row.core || lang !== 'ar' || meaning(e) === enKey(row.eng);
    const first = [ar, ...(row.also || [])].flatMap((a) => [seen.get(keyOf(a)), seen.get(`${keyOf(a)}|${enKey(row.eng)}`)]).find((e) => e && means(e));
    if (first) {
      if (row.core) { first.core = Math.min(first.core || row.core, row.core); first.arAlt = [...(first.arAlt || []), row.ar, ...row.also]; }
      for (const [l, w] of Object.entries(alt)) {
        if (!w) continue;
        if (!first.alt[l]) first.alt[l] = w;
        else if (normLatin(first.alt[l]) !== normLatin(w)) {
          // both words find it; the everyday one is the one shown
          const shows = row.core && row.core === first.core;
          first.altMore.push([l, shows ? first.alt[l] : w]);
          if (shows) first.alt[l] = w;
        }
      }
      if (row.py && !first.py) first.py = row.py;
      continue;
    }
    seen.set(seen.has(key) ? `${key}|${enKey(row.eng)}` : key, { text, ar, py: row.py || '', s: lang === 'ar' ? '' : row.s || '', row, alt, altMore: [], forms: row.n != null ? [String(row.n)] : [], core: row.core || 0, arAlt: row.also || [] });
  }
  const links = linkTable(extra, bank);
  for (const e of seen.values()) {
    const l = lang === 'ar' ? 'en' : lang;
    for (const k of linkKeys(e.row, l, normAr(e.ar))) {
      for (const [other, w] of Object.entries(links.get(k) || {})) if (other !== lang && !e.alt[other]) e.alt[other] = w;
    }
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
