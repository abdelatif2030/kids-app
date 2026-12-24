// «القاموس» (owner 2026-12-24): pure search over the words the app knows, in both directions: type in Arabic and get the word of the language
// being learned, or type in that language and get the Arabic. No DOM here (tested in test/dictionary.test.js).

const AR = /[؀-ۿ]/;
const HAN = /[㐀-鿿]/;

/** Arabic as a child types it: no tashkeel or tatweel, one alef, ى = ي, ة = ه, no leading «ال». */
export function normAr(s) {
  return String(s || '')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .trim().replace(/\s+/g, ' ')
    .replace(/(^| )ال(?=.{2})/g, '$1');
}

const ARTICLE = /^(the|a|an|der|die|das|ein|eine|le|la|les|l'|un|une|il|lo|i|gli)(?:\s+|(?<=')\s*)/;
/** Latin (and pinyin) text: small letters, no accents or tone marks, ß = ss, no article in front. */
export function normLatin(s) {
  return String(s || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’`´]/g, "'").trim().replace(/\s+/g, ' ').replace(ARTICLE, '');
}

/** 0 = the same word, 1 = starts with it, 2 = a later word starts with it, 3 = holds it somewhere (only for 2+ letters), -1 = no. */
function rank(hay, q) {
  if (!hay) return -1;
  if (hay === q) return 0;
  if (hay.startsWith(q)) return 1;
  if (hay.includes(` ${q}`)) return 2;
  return q.length >= 2 && hay.includes(q) ? 3 : -1;
}

/** The keys an entry is found by. [e] = { text, ar, py } : the word in the language learned, its Arabic, and pinyin for Chinese. */
export function indexEntry(e) {
  const lat = normLatin(e.text);
  return { ...e, _ar: normAr(e.ar), _lat: lat, _py: e.py ? normLatin(e.py).replace(/\s+/g, '') : '' };
}

/** The entries that match [query], best first (ties: the shorter word first). The script typed decides which side is searched. */
export function search(entries, query, limit = 60) {
  const raw = String(query || '').trim();
  if (!raw) return [];
  let score;
  if (HAN.test(raw)) score = (e) => rank(e.text, raw);
  else if (AR.test(raw)) { const q = normAr(raw); if (!q) return []; score = (e) => rank(e._ar, q); }
  else {
    const q = normLatin(raw); if (!q) return [];
    const joined = q.replace(/\s+/g, '');
    score = (e) => { const a = rank(e._lat, q); const b = e._py ? rank(e._py, joined) : -1; return a < 0 ? b : b < 0 ? a : Math.min(a, b); };
  }
  const hits = [];
  for (const e of entries) { const r = score(e); if (r >= 0) hits.push([r, e]); }
  hits.sort((a, b) => a[0] - b[0] || a[1].text.length - b[1].text.length);
  return hits.slice(0, limit).map((h) => h[1]);
}

// ---- translating what was typed (owner 2026-12-24: «أنا عاوز أطير» shows its translation) --------------------------------------------------
// Offline and honest: a whole sentence is shown only when the app has it (ready, human-shaped sentences); otherwise the words it knows are
// shown one by one, labelled as word by word, never passed off as a translation.

/** The words of a normalised side, without punctuation. */
const tokens = (s) => s.replace(/[.,!?؟،؛:"«»()…¡¿。！？，]/g, ' ').split(/\s+/).filter(Boolean);

/** Ready sentences ({ ar, text }) that match what was typed: the same sentence first, then ones holding every word typed. */
export function findSentences(pairs, query, limit = 6) {
  const raw = String(query || '').trim();
  const arabic = AR.test(raw);
  const norm = (s) => tokens(arabic ? normAr(s) : normLatin(s));
  const q = norm(raw);
  if (q.length < 2) return [];
  const want = q.join(' ');
  const hits = [];
  for (const p of pairs) {
    const hay = norm(arabic ? p.ar : p.text);
    const line = hay.join(' ');
    const score = line === want ? 0 : ` ${line} `.includes(` ${want} `) ? 1 : q.every((w) => hay.includes(w)) ? 2 : -1;
    if (score >= 0) hits.push([score, hay.length, p]);
  }
  hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return hits.slice(0, limit).map((h) => ({ ...h[2], exact: h[0] === 0 }));
}

/** The words of a typed sentence one by one: [{ typed, entry|null }] (longest phrase first; Arabic may carry و / ب / ل in front). */
export function wordByWord(entries, query) {
  const raw = String(query || '').trim();
  const arabic = AR.test(raw);
  const typed = tokens(raw);
  if (typed.length < 2) return [];
  const key = (e) => (arabic ? e._ar : e._lat);
  const map = new Map();
  for (const e of entries) if (key(e) && !map.has(key(e))) map.set(key(e), e);
  const look = (words) => {
    const s = (arabic ? normAr : normLatin)(words.join(' '));
    if (map.has(s)) return map.get(s);
    // «تفاح» finds «التفاحة»
    if (arabic && words.length === 1 && map.has(`${s}ه`)) return map.get(`${s}ه`);
    if (arabic && words.length === 1) for (const cut of [s.replace(/^[وفبل](?=.{2})/, ''), s.replace(/^(?:وال|بال|فال|لل)(?=.{2})/, '')]) if (map.has(cut)) return map.get(cut);
    return null;
  };
  const out = [];
  for (let i = 0; i < typed.length;) {
    let n = Math.min(3, typed.length - i);
    let hit = null;
    for (; n > 0; n--) { hit = look(typed.slice(i, i + n)); if (hit) break; }
    if (!hit) n = 1;
    out.push({ typed: typed.slice(i, i + n).join(' '), entry: hit });
    i += n;
  }
  return out;
}
