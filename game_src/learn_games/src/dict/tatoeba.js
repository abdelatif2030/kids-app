// Sentences translated by people (Tatoeba, tatoeba.org, CC BY 2.0 FR; tools/dictionary/build_tatoeba.mjs), filtered for children and kept as
// small files on the owner's storage. Only the file's number is requested: what was typed is not sent. Exact sentences only, never suggested.
import { sentenceKey } from './search.js';

export const TATOEBA_BASE = 'https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev/dict/tatoeba/v1/';
export const BUCKETS = 512;

/** FNV-1a 32 of the key: which file a sentence is in. */
export function bucketOf(key) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(key)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return h % BUCKETS;
}

/** [find] gives the sentence's row { ar, en, de, fr, it, zh } or null. [base] and [fetcher] are replaced in tests. */
export function createTatoeba(base = (typeof window !== 'undefined' && window.__tatoebaBase) || TATOEBA_BASE, fetcher = (u) => fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer' })) {
  const cache = new Map();
  const file = (path) => {
    if (!cache.has(path)) {
      cache.set(path, Promise.resolve()
        .then(() => fetcher(`${base}${path}`))
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .catch(() => { cache.delete(path); return null; }));
    }
    return cache.get(path);
  };
  return {
    async find(text, lang) {
      const key = sentenceKey(text);
      if (!key) return null;
      const rows = await file(`${lang}/${bucketOf(key)}.json`);
      const r = rows && Object.hasOwn(rows, key) ? rows[key] : null;
      return r ? { ar: r[0], en: r[1], de: r[2], fr: r[3], it: r[4], zh: r[5] } : null;
    },
  };
}
