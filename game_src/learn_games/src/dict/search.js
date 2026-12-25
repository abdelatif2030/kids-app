// «القاموس» (owner 2026-12-24/25): pure search over the words the app knows, in every direction: type in Arabic, English, German, French,
// Italian, Chinese or pinyin and get the word of the section's language with its Arabic. No DOM here (tested in test/dictionary.test.js).
// The same normalisation builds the big dictionary's file names (tools/dictionary/build_big_dict.mjs), so keep it free of imports.

const AR = /[\u0600-\u06FF]/;
const HAN = /[\u3400-\u9FFF]/;
const PUNCT = /[.!?,;:"«»“”„…¡¿()[\]{}<>*。、！？，；：（）《》·؟؛،]/g;

/** Arabic as a child types it: no tashkeel or tatweel, one alef, ى = ي, ة = ه, Persian keyboard letters, plain digits. */
function foldAr(s) {
  return String(s || '').normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u0640\u200C-\u200F]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/[ىی]/g, 'ي').replace(/ک/g, 'ك').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(PUNCT, ' ').trim().replace(/\s+/g, ' ');
}

/** [foldAr] without a leading «ال». */
export function normAr(s) {
  return foldAr(s).replace(/(^| )ال(?=.{2})/g, '$1');
}

const ARTICLE = /^(?:(?:l|the|a|an|der|die|das|ein|eine|le|la|les|un|une|il|lo|i|gli|uno|una)\s+|(?:l|d|un)'\s*)/;
/** Latin (and pinyin) text: small letters, no accents or tone marks, ß = ss, œ = oe, no punctuation, no article in front. */
export function normLatin(s) {
  return String(s || '').normalize('NFKC').toLowerCase().replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .normalize('NFD').replace(/[\u0300-\u036F]/g, '')
    .replace(/[’‘`´ʼ]/g, "'").replace(PUNCT, ' ').replace(/[-‐‑‒–—_]/g, ' ').trim().replace(/\s+/g, ' ')
    .replace(ARTICLE, '');
}

/** [normAr] that keeps the hamza and ة: «ماما» is not «مأمأ» when both exist. */
const exactAr = (s) => String(s || '').normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640\u200C-\u200F]/g, '').replace(PUNCT, ' ').trim().replace(/\s+/g, ' ')
  .replace(/(^| )ال(?=.{2})/g, '$1');

/** Small letters and no article, accents kept: «salé» is not «sale» when both exist. */
const exactLatin = (s) => String(s || '').normalize('NFC').toLowerCase().replace(/[’‘`´ʼ]/g, "'").replace(PUNCT, ' ').trim().replace(/\s+/g, ' ').replace(ARTICLE, '');

/** Letters only: «ice cream» = «icecream», «aujourd'hui» = «aujourdhui», «arc-en-ciel» = «arc en ciel». */
const squash = (s) => (s.includes(' ') || s.includes("'") || s.includes('/') ? s.replace(/[\s'/]+/g, '') : s);

/** Pinyin as typed: no tones (marks or numbers), no spaces or apostrophes, ü = u = v. */
export function normPinyin(s) {
  return squash(normLatin(String(s || '').replace(/u:/g, 'u'))).replace(/[1-5]/g, '').replace(/v/g, 'u');
}

const uniq = (list) => [...new Set(list.filter(Boolean))];

/** Every way a Latin-script word can be typed. */
export function latinKeys(text) {
  const raw = String(text || '');
  if (!raw) return [];
  const parts = [raw, raw.replace(/\([^)]*\)/g, ' '), ...raw.split(/[/;,]/)];
  const out = [];
  for (const p of parts) {
    const n = normLatin(p);
    if (!n) continue;
    out.push(n);
    if (n.startsWith('to ')) out.push(n.slice(3));
    // German keyboards without umlauts write ae, oe, ue
    if (/[äöü]/i.test(p)) out.push(normLatin(p.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')));
  }
  return uniq(out);
}

/** Every way an Arabic word can be typed: with and without «ال» (a half typed «الو…» must still find «ألوان»). */
export function arabicKeys(text) {
  const raw = String(text || '');
  if (!raw) return [];
  const out = [];
  for (const p of [raw, raw.replace(/\([^)]*\)/g, ' '), ...raw.split(/[/;،]/)]) out.push(normAr(p), foldAr(p));
  return uniq(out);
}

// ---- other forms of what was typed (plurals, verb forms, everyday synonyms): they only ever match a whole word -----------------------------

const EN_IRREGULAR = { mice: 'mouse', feet: 'foot', teeth: 'tooth', children: 'child', men: 'man', women: 'woman', people: 'person', geese: 'goose', leaves: 'leaf', knives: 'knife', wolves: 'wolf', oxen: 'ox', yeux: 'oeil', uova: 'uovo', went: 'go', ran: 'run', ate: 'eat', flew: 'fly', swam: 'swim', saw: 'see', slept: 'sleep', uomini: 'uomo' };

/** Likely dictionary forms of one Latin word (en, de, fr, it together: a wrong guess simply matches nothing). */
export function latinStems(q) {
  if (q.length < 3 || /\s/.test(q)) return [];
  const out = [];
  if (Object.prototype.hasOwnProperty.call(EN_IRREGULAR, q)) out.push(EN_IRREGULAR[q]);
  const cut = (end, add = '') => { if (q.endsWith(end) && q.length - end.length + add.length >= 3) out.push(q.slice(0, -end.length) + add); };
  cut('s'); cut('es'); cut('ies', 'y'); cut('ves', 'f'); cut('ves', 'fe');
  cut('ing'); cut('ing', 'e'); cut('ed'); cut('ed', 'e');
  if (/(.)\1ing$/.test(q)) out.push(q.slice(0, -4)); // running → run
  cut('en'); cut('n'); cut('e'); cut('er'); cut('nen'); // German
  cut('x'); cut('aux', 'al'); cut('aux', 'ail'); // French
  cut('i', 'o'); cut('i', 'e'); cut('i', 'io'); cut('e', 'a'); cut('chi', 'co'); cut('che', 'ca'); cut('ghi', 'go'); cut('ghe', 'ga'); // Italian
  // «Aepfel», «Haeuser» typed without umlauts: the same guesses on the plain spelling
  if (/[aou]e/.test(q)) { const plain = q.replace(/([aou])e/g, '$1'); out.push(plain, ...latinStems(plain)); }
  return uniq(out).filter((s) => s !== q);
}

// plurals that are not made with an ending, and Standard Arabic words for what the bank says in Egyptian (folded spelling)
const AR_SAME = {
  قطط: 'قطه', قط: 'قطه', كلاب: 'كلب', كتب: 'كتاب', اولاد: 'ولد', ولاد: 'ولد', عيال: 'عيل', اطفال: 'طفل', اقلام: 'قلم', بيوت: 'بيت', ابواب: 'باب',
  شبابيك: 'شباك', كراسي: 'كرسي', اطباق: 'طبق', سمك: 'سمكه', اسماك: 'سمكه', طيور: 'طير', اشجار: 'شجره', ورود: 'ورده', جزم: 'جزمه', عيون: 'عين',
  ايدين: 'ايد', رجلين: 'رجل', سنان: 'سنه', اسنان: 'سنه', ودان: 'ودن', قرود: 'قرد', اسود: 'اسد', نمور: 'نمر', افيال: 'فيل', خرفان: 'خروف',
  حمير: 'حمار', فيران: 'فار', ارانب: 'ارنب', تماسيح: 'تمساح', عصافير: 'عصفوره', مراكب: 'مركب', كور: 'كوره', لعب: 'لعبه', صور: 'صوره',
  مدارس: 'مدرسه', نجوم: 'نجمه', زهور: 'زهره', حيوانات: 'حيوان', الوان: 'لون', ارقام: 'رقم', حروف: 'حرف', ايام: 'يوم', اصحاب: 'صاحب',
  ماء: 'ميه', حليب: 'لبن', خبز: 'عيش', دجاج: 'فراخ', سياره: 'عربيه', حقيبه: 'شنطه', غرفه: 'اوضه', طاوله: 'ترابيزه', حذاء: 'جزمه', ملابس: 'هدوم',
  ثلج: 'تلج', حديقه: 'جنينه', زجاجه: 'ازازه', نافذه: 'شباك', دراجه: 'عجله', انف: 'مناخير', فم: 'بق', معلم: 'مدرس', طايره: 'طياره', كره: 'كوره',
};

/** Likely dictionary forms of one Arabic word (already [normAr]). */
export function arabicStems(q) {
  if (q.length < 2 || /\s/.test(q)) return [];
  const out = [];
  const add = (s) => { if (s && s.length >= 2) { out.push(s); if (Object.prototype.hasOwnProperty.call(AR_SAME, s)) out.push(AR_SAME[s]); } };
  if (Object.prototype.hasOwnProperty.call(AR_SAME, q)) out.push(AR_SAME[q]);
  const joined = /^(?:وال|فال|بال|كال|لل|و|ب|ل|ف)(.{3,})$/.exec(q); // «بالكورة», «والبيت»
  if (joined) add(joined[1]);
  const plural = /^(.{2,})(?:ات|ين|ون)$/.exec(q);
  if (plural) { add(plural[1]); add(`${plural[1]}ه`); }
  const future = /^[بهح]([يتنا].{2,})$/.exec(q); // «بيطير», «هنروح»
  const verb = future ? future[1] : q;
  if (future) add(verb);
  if (/^[اتني]/.test(verb) && verb.length >= 3) add(`ي${verb.slice(1)}`); // «أطير», «نروح» → «يطير», «يروح» (the bank lists verbs with ي)
  if (/^ب.{2,}$/.test(q)) add(`ي${q.slice(1)}`); // «بلعب» → «يلعب»
  return uniq(out).filter((s) => s !== q);
}

// ---- the search ------------------------------------------------------------------------------------------------------------------------

/**
 * The keys an entry is found by. [e] = { text, ar, py, alt, forms, trad } : the word in the section's language, its Arabic (one or a list),
 * pinyin for Chinese, the same word in other languages ({ en, de, … }), other written forms of [text], traditional Chinese.
 */
export function indexEntry(e) {
  const parts = (s) => [s, String(s || '').replace(/\([^)]*\)/g, ' '), ...String(s || '').split(/[/;,،]/)];
  const own = latinKeys(e.text);
  for (const f of e.forms || []) own.push(...latinKeys(f));
  const alt = [];
  for (const [lang, word] of [...Object.entries(e.alt || {}), ...(e.altMore || [])]) {
    if (!word) continue;
    alt.push([lang, lang === 'zh' ? [word] : latinKeys(word), lang === 'zh' ? [] : uniq(parts(word).map(exactLatin))]);
  }
  const ar = [e.ar, ...(e.arAlt || [])].flatMap(arabicKeys);
  const arExact = uniq([e.ar, ...(e.arAlt || [])].flatMap(parts).map(exactAr));
  const ownExact = uniq([e.text, ...(e.forms || [])].flatMap(parts).map(exactLatin));
  return { ...e, _ar: uniq(ar), _own: uniq(own), _py: e.py ? normPinyin(e.py) : '', _alt: alt, _arx: arExact, _ownx: ownExact };
}

// scores (lower is better): whole word, another form of it, start of the word, start of a later word, inside it
const EXACT = 0, FORM = 1, START = 2, WORD = 3, INSIDE = 4, NONE = 99;
/** A match through another language ranks just behind the same kind of match in the section's own language. */
const OTHER = 0.5;
/** Arabic: a whole word that only matches once hamza is ignored ranks just behind one spelled the same way. */
const LOOSE = 0.1;
/** Latin: «sucre» typed is not «sucré», «water» is not «to water»: behind a whole word spelled like that in another language. */
const LOOSE_OWN = 0.6, LOOSE_OTHER = 0.15;
/** Outside the Chinese section a word that happens to be pinyin («man», «lang», «si») comes after real words. */
const PINYIN_ELSEWHERE = 0.75;

function rankKeys(keys, q, joined, stems, inside) {
  let best = NONE;
  for (const k of keys) {
    let r = NONE;
    if (k === q) r = EXACT;
    else {
      const s = squash(k);
      if (s === joined) r = EXACT;
      else if (stems.includes(k)) r = FORM;
      else if (k.startsWith(q) || (joined.length >= 2 && s.startsWith(joined))) r = START;
      else if (k.includes(` ${q}`)) r = WORD;
      else if (inside && q.length >= 2 && k.includes(q)) r = INSIDE;
    }
    if (r < best) best = r;
  }
  return best;
}

/**
 * The entries that match [query], best first (ties: the shorter word first), each as { e, score, via }: [via] is 'ar', 'own' (the section's
 * language), 'py' or the other language it was found through. The script typed decides which sides are searched.
 */
export function searchHits(entries, query, limit = 60) {
  const raw = String(query || '').trim();
  if (!raw) return [];
  let score;
  if (HAN.test(raw)) {
    const q = raw.normalize('NFKC').replace(PUNCT, '').replace(/\s+/g, '');
    if (!q) return [];
    const stems = [q.replace(/[的子儿]$/, '')].filter((s) => s && s !== q);
    score = (e) => {
      let r = HAN.test(e.text) ? rankKeys([e.text, ...(e.trad ? [e.trad] : [])], q, q, stems, false) : NONE;
      let via = 'own';
      // a later character: «果» finds 苹果
      if (r >= NONE && HAN.test(e.text) && e.text.includes(q)) r = INSIDE;
      for (const [lang, keys] of e._alt) {
        if (lang !== 'zh') continue;
        let a = rankKeys([...keys, ...(e.trad ? [e.trad] : [])], q, q, stems, false);
        if (a >= NONE && keys[0].includes(q)) a = INSIDE;
        if (a + OTHER < r) { r = a + OTHER; via = lang; }
      }
      return [r, via];
    };
  } else if (AR.test(raw)) {
    const q = normAr(raw), full = foldAr(raw);
    if (!q) return [];
    const stems = arabicStems(q), exact = exactAr(raw), joined = squash(q);
    score = (e) => {
      const r = Math.min(rankKeys(e._ar, q, joined, stems, true), full === q ? NONE : rankKeys(e._ar, full, squash(full), [], false));
      return [r === EXACT && !e._arx.includes(exact) ? LOOSE : r, 'ar'];
    };
  } else {
    const q = normLatin(raw);
    if (!q) return [];
    const joined = squash(q), stems = latinStems(q), py = normPinyin(raw), exact = exactLatin(raw);
    const same = (keys) => keys.includes(exact) || (exact.startsWith('to ') && keys.includes(exact.slice(3)));
    score = (e) => {
      let r = rankKeys(e._own, q, joined, stems, true), via = 'own';
      if (r === EXACT && !same(e._ownx)) r = LOOSE_OWN;
      if (e._py && py) {
        let p = e._py === py ? EXACT : e._py.startsWith(py) ? START : py.length >= 3 && e._py.includes(py) ? INSIDE : NONE;
        if (!HAN.test(e.text)) p += PINYIN_ELSEWHERE;
        if (p < r) { r = p; via = 'py'; }
      }
      for (const [lang, keys, spelled] of e._alt) {
        if (lang === 'zh' || r <= EXACT) continue;
        let a = rankKeys(keys, q, joined, stems, false);
        if (a === START && q.length < 3) a = NONE;
        if (a === EXACT && !same(spelled)) a = LOOSE_OTHER;
        if (a + OTHER < r) { r = a + OTHER; via = lang; }
      }
      return [r, via];
    };
  }
  const hits = [];
  for (const e of entries) { const [r, via] = score(e); if (r < NONE) hits.push({ e, score: r, via }); }
  // equal matches: the everyday word first (tools/dictionary/everyday.csv), then the shorter one
  hits.sort((a, b) => a.score - b.score || (a.e.core || 3) - (b.e.core || 3) || a.e.text.length - b.e.text.length);
  return hits.slice(0, limit);
}

/** An imported word goes behind every whole-word match of the app (also one through another language), ahead of anything weaker. */
const BIG_BEHIND = 0.55;
/** The app's hits and the imported dictionary's in one list: the better match first, the app's own word first when they are as good. */
export function mergeHits(own, big) {
  const at = (h, extra) => h.score + extra;
  return [...own.map((h, i) => [at(h, 0), i, h]), ...big.map((h, i) => [at(h, BIG_BEHIND), own.length + i, h])]
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
}

/** The matching entries only. */
export function search(entries, query, limit = 60) {
  return searchHits(entries, query, limit).map((h) => h.e);
}

// ---- translating what was typed (owner 2026-12-24: «أنا عاوز أطير» shows its translation) --------------------------------------------------
// A sentence the app already has is shown with its translation; any other sentence goes to the on-device translator (machine.js).

/** The words of a normalised side, without punctuation. */
const tokens = (s) => s.split(/\s+/).filter(Boolean);

/**
 * Egyptian ways of typing the same sentence, applied to both sides before they are compared ([s] is already [normAr]): «عايز» = «عاوز» =
 * «عاوزة», «متزعلش» = «ماتزعلش», «مية» = «مياه», «قوي» at the end = «أوي», «دلوقت» = «دلوقتي», «دا» = «ده», a stretched letter
 * («أوييي») once, and a leading «أنا» before two words or more.
 */
export const spoken = (s) => s.replace(/([\u0621-\u064A])\1{2,}/g, '$1')
  .replace(/(^| )عا[يو]ز(ه)?(?= |$)/g, '$1عاوز').replace(/(^| )عايز/g, '$1عاوز')
  .replace(/(^| )ما(?=ت\S+ش(?: |$))/g, '$1م')
  .replace(/(^| )مياه(?= |$)/g, '$1ميه').replace(/(^| )تقوللي(?= |$)/g, '$1تقولي').replace(/ قوي$/, ' اوي')
  .replace(/(^| )دلوقت(?= |$)/g, '$1دلوقتي').replace(/(^| )دا(?= |$)/g, '$1ده')
  .replace(/^انا (?=\S+ \S)/, '');

/** The normalised words of a ready sentence, kept: the bank is a few thousand sentences and every key press searches it. */
const hayCache = new WeakMap();

/** Ready sentences ({ ar, text, also? }) that match what was typed: the same sentence first, then ones holding every word typed. [also] are
 *  other Arabic ways to type the same sentence. With [one] a single word may match a whole sentence («بحبك»), and only exactly. */
export function findSentences(pairs, query, limit = 6, one = false) {
  const raw = String(query || '').trim();
  const arabic = AR.test(raw);
  const chinese = HAN.test(raw);
  // Chinese has no spaces: each character is a word
  const norm = (s) => (chinese ? [...String(s || '').replace(PUNCT, '').replace(/\s+/g, '')] : tokens(arabic ? spoken(normAr(s)) : normLatin(s)));
  const q = norm(raw);
  if (q.length < 2 && !(one && q.length === 1)) return [];
  const sep = chinese ? '' : ' ';
  const want = q.join(sep);
  const hits = [];
  const kind = arabic ? 'ar' : chinese ? 'zh' : 'latin';
  for (const p of pairs) {
    let cached = hayCache.get(p);
    if (!cached || cached.kind !== kind) {
      const ways = arabic ? [p.ar, ...(p.also || [])] : [p.text];
      cached = { kind, hays: ways.map(norm) };
      hayCache.set(p, cached);
    }
    let best = null;
    for (const hay of cached.hays) {
      const line = hay.join(sep);
      const score = line === want ? 0 : q.length < 2 ? -1 : `${sep}${line}${sep}`.includes(`${sep}${want}${sep}`) ? 1 : !chinese && q.every((w) => hay.includes(w)) ? 2 : -1;
      if (score >= 0 && (!best || score < best[0])) best = [score, hay.length];
    }
    if (best) hits.push([best[0], best[1], p]);
  }
  hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return hits.slice(0, limit).map((h) => ({ ...h[2], exact: h[0] === 0 }));
}

/**
 * Egyptians often type ه where the word ends in ة («مكرونه»), and the translator then makes up a word («pastar»). Put the ة back only when
 * it is certain: the ة word is one the app knows ([known]) and neither the typed word nor its stem is («كتابه» stays «his book»).
 */
export function fixTaMarbuta(text, known) {
  return String(text).replace(/[\u0621-\u064A]{3,}/g, (w) => {
    if (!w.endsWith('ه')) return w;
    // the article and «and / with» in front do not count («فين المعلقه»)
    const bare = w.replace(/^(وال|بال|ال)/, '');
    const core = bare.slice(0, -1);
    const sure = bare.length >= 3 && (known.has(`${core}ة`) || known.has(`${w.slice(0, -1)}ة`));
    return sure && ![w, bare, core].some((x) => known.has(x)) ? `${w.slice(0, -1)}ة` : w;
  });
}

/** The key a whole sentence is filed and looked up under in the big sentence files: the same words however they were typed. */
export function sentenceKey(text) {
  const raw = String(text || '').trim();
  if (HAN.test(raw)) return [...raw.replace(PUNCT, '').replace(/\s+/g, '')].join('');
  const words = AR.test(raw) ? spoken(normAr(raw)) : normLatin(raw);
  return words.split(/\s+/).filter(Boolean).join(' ');
}
