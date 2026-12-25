// Shared by the everyday-words test and its report: the dictionary's entries as the screen builds them, the word list and the checks.
import fs from 'node:fs';
import vm from 'node:vm';
import { bankRows, dictEntries } from '../src/dict/entries.js';
import { searchHits, normAr, normLatin, latinKeys, arabicKeys } from '../src/dict/search.js';

const here = (p) => new URL(p, import.meta.url);
const window = {};
for (const f of ['dict_words.js', 'extra_words.js']) vm.runInNewContext(fs.readFileSync(here(`../../../assets/games/learn_voice/${f}`), 'utf8'), { window });

export const LANGS = ['en', 'de', 'fr', 'it', 'zh'];
export const SECTIONS = ['ar', ...LANGS];

/** The app's own entries of a section (copied out of the vm's objects). */
export const ownEntries = (lang) => dictEntries(lang, JSON.parse(JSON.stringify(window.__learnExtraWords || {})), bankRows(lang, window.__learnDict.words, window.__learnDict.core || []));

/** [{ ar: [{ t, typed }], en: […], … }] */
export const concepts = fs.readFileSync(here('./dict_everyday.txt'), 'utf8').split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#')).map((line) => {
  const cells = line.split(' ; ');
  if (cells.length !== 6) throw new Error(`dict_everyday.txt: ${line}`);
  return Object.fromEntries(['ar', ...LANGS].map((l, i) => [l, cells[i].split('|').map((raw) => {
    const t = raw.trim();
    return { t: t.replace(/\s*~\s*/g, ''), typed: !t.includes('~') };
  }).filter((x) => x.t)]));
});

const keysOf = (lang, text) => {
  if (lang === 'ar') return arabicKeys(text);
  if (lang === 'zh') return [String(text).replace(/[。？！?!.\s]/g, '')];
  return latinKeys(text);
};
/** lang → key → the concepts that have it. A word with two meanings («سنة»: a tooth or a year) accepts either. */
const index = Object.fromEntries(SECTIONS.map((l) => {
  const map = new Map();
  for (const c of concepts) for (const { t } of c[l]) for (const k of keysOf(l, t)) { if (!map.has(k)) map.set(k, new Set()); map.get(k).add(c); }
  return [l, map];
}));

/** The concepts [query] may mean in section [section], typed in language [from]: the section's own language wins over the others. */
function meanings(section, from, query) {
  const out = new Set();
  const add = (l) => { for (const k of keysOf(l, query)) for (const c of index[l].get(k) || []) out.add(c); };
  if (from === 'ar') add('ar');
  else {
    if (section !== 'ar' && section !== 'zh' && from !== 'zh') add(section);
    if (!out.size) for (const l of LANGS) add(l);
  }
  return [...out];
}

const hasKey = (lang, text, accepted) => keysOf(lang, text).some((k) => accepted.has(k));
const acceptedKeys = (list, lang) => new Set(list.flatMap((c) => c[lang].flatMap(({ t }) => keysOf(lang, t))));

/** Is [hit] (the first result) a right answer? */
export function right(section, from, query, hit) {
  if (!hit) return false;
  // the word typed is itself a word of the section's own language («son» in the French section): showing it is right
  if (from !== section && section !== 'ar' && hit.via === 'own' && hit.score === 0) return true;
  // in the Chinese section Latin letters may be pinyin («man» is 慢)
  if (section === 'zh' && from !== 'zh' && hit.via === 'py' && hit.score === 0) return true;
  const list = meanings(section, from, query);
  if (section === 'ar') return hasKey('ar', hit.e.text, acceptedKeys(list, 'ar'));
  return hasKey(section, hit.e.text, acceptedKeys(list, section)) && hasKey('ar', hit.e.ar, acceptedKeys(list, 'ar'));
}

/** Every query of the list: every Arabic way and the first word of each language, in every section. */
export function* queries() {
  for (const c of concepts) {
    for (const from of ['ar', ...LANGS]) {
      const typed = c[from].filter((x) => x.typed);
      for (const { t } of from === 'ar' ? typed : typed.slice(0, 1)) {
        for (const section of SECTIONS) {
          if (section === 'ar' && from === 'ar') continue;
          yield { concept: c, from, query: t, section };
        }
      }
    }
  }
}

/** Runs every query; [look(section, query)] gives the hits. Returns { total, fails: [{ …, got }] }. */
export function run(look) {
  let total = 0;
  const fails = [];
  const memo = new Map();
  for (const q of queries()) {
    total++;
    const k = `${q.section}\u0001${q.query}`;
    if (!memo.has(k)) memo.set(k, look(q.section, q.query)[0] || null);
    const hit = memo.get(k);
    if (!right(q.section, q.from, q.query, hit)) fails.push({ ...q, got: hit ? `${hit.e.text} (${hit.e.ar})` : '—' });
  }
  return { total, fails };
}

export function ownLook() {
  const cache = new Map();
  return (section, query) => {
    if (!cache.has(section)) cache.set(section, ownEntries(section));
    return searchHits(cache.get(section), query, 3);
  };
}
