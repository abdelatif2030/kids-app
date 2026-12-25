// The big open dictionary (Wiktionary, CC-CEDICT: docs/DICTIONARY_SOURCES.md): small JSON files on the owner's storage, fetched only for the
// letters that were typed and then kept by the browser. Only the letters' file name is requested: what was typed is not sent. When the files
// cannot be read (no internet, not uploaded yet) the dictionary simply shows the app's own words. Its words are NOT reviewed.
import { filesFor } from './shards.js';

export const BIG_BASE = 'https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev/dict/v1/';

/**
 * One stored row: [en, standard Arabic, Egyptian Arabic, de, fr, it, zh, pinyin, short English sense, other English forms, traditional zh,
 * other standard Arabic words].
 */
export function bigEntry(row, lang) {
  const [en = '', ar = '', arz = '', de = '', fr = '', it = '', zh = '', py = '', gloss = '', forms = '', trad = '', more = ''] = row;
  const all = { en, de, fr, it, zh };
  const arabic = arz || ar;
  const text = lang === 'ar' ? arabic : all[lang];
  if (!text) return null;
  const alt = { ...all };
  if (lang !== 'ar') delete alt[lang];
  const formList = forms ? forms.split('|') : [];
  return {
    text, ar: arabic, arAlt: [...(arz && ar ? [ar] : []), ...(more ? more.split('|') : [])], py, alt, trad,
    forms: lang === 'en' ? formList : [],
    big: { egyptian: !!arz, gloss },
    row: { emoji: '', eng: en },
  };
}

/** [base] ends with «/»; [fetcher] is replaced in tests. */
export function createBigDict(base = (typeof window !== 'undefined' && window.__dictBase) || BIG_BASE, fetcher = (u) => fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer' })) {
  const cache = new Map();
  const json = (path) => {
    if (!cache.has(path)) {
      cache.set(path, Promise.resolve()
        .then(() => fetcher(`${base}${path}`))
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .catch(() => { cache.delete(path); return null; })); // try again at the next search
    }
    return cache.get(path);
  };
  return {
    /** The rows that may match [query] (the caller ranks them). Empty when offline or too short. */
    async rows(query) {
      const manifest = await json('manifest.json');
      if (!manifest || !manifest.files) return [];
      const lists = await Promise.all(filesFor(query, manifest).map((f) => json(`${f}.json?v=${manifest.version}`)));
      const seen = new Set();
      const out = [];
      for (const list of lists) {
        for (const r of list || []) {
          const k = `${r[0]}\u0001${r[1]}\u0001${r[6]}`;
          if (!seen.has(k)) { seen.add(k); out.push(r); }
        }
      }
      return out;
    },
  };
}
