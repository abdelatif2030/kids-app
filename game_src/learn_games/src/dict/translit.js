// How a foreign word or sentence is said, written in Arabic letters (owner 2026-12-27: «لو مش هعرف أقوله يبقى مكتوب بالعربي»).
// Rules, not recordings: an approximate help for reading, the recording stays the reference. Chinese (from its pinyin), Italian,
// German and French; English from a word-by-word list (translit_en.js) because its spelling does not follow rules. Returns '' when it
// cannot be said safely.
import { EN_WORDS } from './translit_en.js';

const VOWEL_START = { a: 'أ', e: 'إ', i: 'إي', o: 'أو', u: 'أو' };

/** Sounds → Arabic. A token is a consonant string or one of the vowel marks A E I O U / AY AW OY. */
const V = { A: 'ا', E: 'ي', I: 'ي', O: 'و', U: 'و', Y: 'يو', OE: 'و', AY: 'اي', AW: 'او', OY: 'وي', EY: 'يي', AN: 'ان', ON: 'ون', IN: 'ان', EH: 'ه' };
const START = { A: 'أ', E: 'إي', I: 'إي', O: 'أو', U: 'أو', Y: 'يو', OE: 'أو', AY: 'آي', AW: 'أو', OY: 'أوي', EY: 'إي', AN: 'أن', ON: 'أون', IN: 'أن', EH: 'إه' };

function join(tokens) {
  let out = '';
  let prev = '';
  tokens.forEach((tk, i) => {
    if (V[tk]) out += i === 0 ? START[tk] : (tk === 'E' || tk === 'EH') && i === tokens.length - 1 ? 'يه' : V[tk];
    else if (tk === prev && !V[prev]) { if (i < tokens.length - 1) out += 'ّ'; } // «Mann» is مان, not مانّ
    else out += tk;
    prev = tk;
  });
  return out;
}

/** Applies [rules] ([regex anchored at the start, tokens, when?]) left to right over one word. */
function scan(word, rules) {
  const tokens = [];
  let i = 0;
  while (i < word.length) {
    const rest = word.slice(i);
    let hit = null;
    for (const [re, out, when] of rules) {
      const m = re.exec(rest);
      if (m && (!when || when(word, i, m[0]))) { hit = [m[0].length, out]; break; }
    }
    if (!hit) { i += 1; continue; }
    tokens.push(...hit[1]);
    i += hit[0];
  }
  return tokens;
}

const atStart = (w, i) => i === 0;
const atEnd = (w, i, m) => i + m.length === w.length;

const IT = [
  [/^gli(?=[aeou])/, ['ل', 'ي']], [/^gli/, ['ل', 'ي']], [/^gn/, ['ن', 'ي']],
  [/^sci(?=[aou])/, ['ش']], [/^sc(?=[ei])/, ['ش']], [/^ch/, ['ك']], [/^gh/, ['ج']],
  [/^cci?(?=[aou])/, ['تش'], (w, i, m) => m.length === 3], [/^cc(?=[ei])/, ['تش']],
  [/^ci(?=[aou])/, ['تش']], [/^c(?=[ei])/, ['تش']], [/^ggi(?=[aou])/, ['دج']], [/^gg(?=[ei])/, ['دج']],
  [/^gi(?=[aou])/, ['دج']], [/^g(?=[ei])/, ['دج']], [/^qu/, ['ك', 'و']], [/^zz/, ['تس']], [/^z/, ['دز'], atStart], [/^z/, ['تس']],
  [/^h/, []], [/^a/, ['A']], [/^e/, ['E']], [/^i/, ['I']], [/^o/, ['O']], [/^u(?=[aeio])/, ['و']], [/^u/, ['U']],
  [/^b/, ['ب']], [/^c/, ['ك']], [/^k/, ['ك']], [/^d/, ['د']], [/^f/, ['ف']], [/^g/, ['ج']], [/^j/, ['ي']], [/^l/, ['ل']], [/^m/, ['م']], [/^n/, ['ن']],
  [/^p/, ['ب']], [/^r/, ['ر']], [/^s/, ['س']], [/^t/, ['ت']], [/^v/, ['ڤ']], [/^w/, ['و']], [/^x/, ['كس']], [/^y/, ['ي']],
];

const DE = [
  [/^y$/, ['I']], [/^tsch/, ['تش']], [/^sch/, ['ش']], [/^s(?=[pt])/, ['ش'], atStart], [/^chs/, ['كس']],
  [/^ch/, ['خ'], (w, i) => /(a|o|u|au)$/.test(w.slice(0, i))], [/^ch/, ['ش']], [/^ck/, ['ك']], [/^ph/, ['ف']], [/^th/, ['ت']], [/^qu/, ['ك', 'ڤ']],
  [/^ie/, ['I']], [/^(ei|ai|ey|ay)/, ['AY']], [/^(eu|äu)/, ['OY']], [/^au/, ['AW']],
  [/^(ah|aa)/, ['A']], [/^(eh|ee)/, ['E']], [/^(ih)/, ['I']], [/^(oh|oo)/, ['O']], [/^uh/, ['U']], [/^äh/, ['E']], [/^öh/, ['OE']], [/^üh/, ['Y']],
  [/^er/, ['A'], atEnd], [/^e/, ['EH'], atEnd], [/^ig/, ['I', 'ش'], atEnd],
  [/^a/, ['A']], [/^ä/, ['E']], [/^e/, ['E']], [/^i/, ['I']], [/^o/, ['O']], [/^ö/, ['OE']], [/^u/, ['U']], [/^[üy]/, ['Y']],
  [/^ss|^ß/, ['س']], [/^s(?=[aeiouäöü])/, ['ز'], (w, i) => i === 0 || /[aeiouäöü]$/.test(w.slice(0, i))], [/^z|^tz/, ['تس']], [/^ng/, ['نج']], [/^w/, ['ڤ']], [/^v/, ['ف']], [/^j/, ['ي']],
  [/^dt/, ['ت']], [/^d/, ['ت'], atEnd], [/^b/, ['ب']], [/^c/, ['ك']], [/^d/, ['د']], [/^f/, ['ف']], [/^g/, ['ج']], [/^h/, ['ه']], [/^k/, ['ك']], [/^l/, ['ل']],
  [/^m/, ['م']], [/^n/, ['ن']], [/^p/, ['ب']], [/^r/, ['ر']], [/^s/, ['س']], [/^t/, ['ت']], [/^x/, ['كس']],
];

// Words the rules cannot get: loan words and doubled vowels.
const IT_WORDS = { miei: 'مييه', jeans: 'چينز', baby: 'بيبي' };
const DE_WORDS = { baby: 'بيبي', jeans: 'چينز' };

// French words whose spelling the rules get wrong, mostly the small words of every sentence.
const FR_WORDS = {
  est: 'إيه', et: 'إيه', es: 'إيه', les: 'ليه', des: 'ديه', mes: 'ميه', tes: 'تيه', ses: 'سيه', ces: 'سيه', je: 'چو', le: 'لو', de: 'دو', me: 'مو', te: 'تو',
  se: 'سو', ne: 'نو', ce: 'سو', que: 'كو', un: 'أن', une: 'أون', tu: 'تيو', très: 'تريه', monsieur: 'مسيو', femme: 'فام', suis: 'سوي', oui: 'وي',
  au: 'أو', aux: 'أو', eau: 'أو', yeux: 'يو', e: 'أو', é: 'إيه', fils: 'فيس', ville: 'ڤيل', villes: 'ڤيل', mille: 'ميل', village: 'ڤيلاچ', bus: 'بيس', huit: 'ويت', ananas: 'أناناس', plus: 'بليو', tout: 'تو', nous: 'نو', vous: 'ڤو', ils: 'إيل', elles: 'إيل', j: 'چ',
};

const nasalEnd = (w, i, m) => !/^[aeiouyéèêâîôûnm]/.test(w.slice(i + m.length));
const FR = [
  [/^(eaux|eau|aux|au)/, ['O']], [/^(oi|oî)/, ['و', 'A']], [/^(ou|où|oû)/, ['U']], [/^(oeu|œu|eux|eu)/, ['OE']], [/^œ/, ['OE']],
  [/^ien/, ['ي', 'IN'], nasalEnd], [/^ain|^aim|^ein/, ['IN'], nasalEnd], [/^(an|am|en|em)/, ['AN'], nasalEnd], [/^(on|om)/, ['ON'], nasalEnd], [/^(in|im|un|yn)/, ['IN'], nasalEnd],
  [/^ille/, ['I', 'ي']], [/^ail(le)?/, ['A', 'ي']], [/^eil(le)?/, ['E', 'ي']], [/^ouil(le)?/, ['U', 'ي']], [/^tion/, ['س', 'ي', 'ON']],
  [/^(ai|aî|ei)(s|t|ent)?$/, ['E']], [/^(ai|aî|ei)/, ['E']], [/^(er|ez)$/, ['E']], [/^et$/, ['E']],
  [/^es$/, []], [/^e$/, []], [/^[sxtdzp]$/, []], [/^(ts|ds|ps)$/, []],
  [/^ch/, ['ش']], [/^gn/, ['ن', 'ي']], [/^ph/, ['ف']], [/^th/, ['ت']], [/^qu/, ['ك']], [/^gu(?=[eiéèy])/, ['ج']], [/^ge(?=[aoâ])/, ['چ']],
  [/^g(?=[eiéèêy])/, ['چ']], [/^j/, ['چ']], [/^ç/, ['س']], [/^cc(?=[eiéèy])/, ['كس']], [/^c(?=[eiéèêy])/, ['س']], [/^c$/, ['ك']],
  [/^(é|è|ê|ë)/, ['E']], [/^e(?=[^aeiouy]{2}|[^aeiouy]$)/, ['E']], [/^e/, []], [/^[aàâ]/, ['A']], [/^[iîïy]/, ['I']], [/^[oô]/, ['O']], [/^[uûù]/, ['Y']],
  [/^h/, []], [/^ss/, ['س']], [/^s/, ['ز'], (w, i) => /[aeiouéèêy]$/.test(w.slice(0, i)) && /^s[aeiouéèêy]/.test(w.slice(i))],
  [/^b/, ['ب']], [/^c/, ['ك']], [/^d/, ['د']], [/^f/, ['ف']], [/^g/, ['ج']], [/^k/, ['ك']], [/^ll/, ['ل']], [/^l/, ['ل']], [/^mm/, ['م']], [/^m/, ['م']],
  [/^nn/, ['ن']], [/^n/, ['ن']], [/^pp/, ['ب']], [/^p/, ['ب']], [/^rr/, ['ر']], [/^r/, ['ر']], [/^s/, ['س']], [/^tt/, ['ت']], [/^t/, ['ت']], [/^v/, ['ڤ']],
  [/^w/, ['و']], [/^x/, ['كس']], [/^z/, ['ز']],
];

const RULES = { it: IT, de: DE, fr: FR };
const WORDS = { it: IT_WORDS, de: DE_WORDS, fr: FR_WORDS };
const PLAIN = { it: { à: 'a', è: 'e', é: 'e', ì: 'i', ò: 'o', ù: 'u' } };

function latin(text, lang) {
  let s = String(text).toLowerCase().normalize('NFC');
  if (PLAIN[lang]) s = s.replace(/[àèéìòù]/g, (c) => PLAIN[lang][c]);
  if (lang === 'fr' || lang === 'it') s = s.replace(/(\p{L})['’](?=\p{L})/gu, '$1'); // l'eau is said as one word
  const words = s.split(/[^a-zà-öø-ÿœß]+/).filter(Boolean);
  const said = words.map((w) => (Object.hasOwn(WORDS[lang], w) && WORDS[lang][w]) || join(scan(w, RULES[lang])));
  return said.filter(Boolean).join(' ');
}

// ── Chinese: pinyin syllable → Arabic ──
const INITIALS = { zh: 'دج', ch: 'تش', sh: 'ش', b: 'ب', p: 'پ', m: 'م', f: 'ف', d: 'د', t: 'ت', n: 'ن', l: 'ل', g: 'ج', k: 'ك', h: 'ه', j: 'دج', q: 'تش', x: 'ش', r: 'ر', z: 'دز', c: 'تس', s: 'س', y: 'ي', w: 'و' };
const FINALS = {
  iang: 'يانج', iong: 'يونج', uang: 'وانج', ueng: 'وينج', iao: 'ياو', ian: 'يين', uai: 'واي', uan: 'وان', ang: 'انج', eng: 'ينج', ing: 'ينج', ong: 'ونج',
  ai: 'اي', ei: 'ي', ao: 'او', ou: 'و', an: 'ان', en: 'ين', er: 'ار', ia: 'يا', ie: 'ييه', iu: 'يو', in: 'ين', ua: 'وا', uo: 'وو', ue: 'يويه', ui: 'وي',
  un: 'ون', üe: 'يويه', a: 'ا', o: 'و', e: 'ه', i: 'ي', u: 'و', ü: 'يو',
};
const SYLLABLE = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|iao|ian|uai|uan|ang|eng|ing|ong|ai|ei|ao|ou|an|en|er|ia|ie|iu|in|ua|uo|ue|ui|un|üe|a|o|e|i|u|ü)/g;
const toneless = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');

function syllable(s) {
  const ini = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/.exec(s);
  const i = ini ? ini[0] : '';
  let f = s.slice(i.length);
  if ((i === 'j' || i === 'q' || i === 'x' || i === 'y') && f[0] === 'u') f = f === 'u' ? 'ü' : f === 'ue' ? 'üe' : f === 'un' ? 'un' : `ü${f.slice(1)}`;
  if (f === 'i' && /^(zh|ch|sh|r|z|c|s)$/.test(i)) return `${INITIALS[i]}ِ`;
  const tail = FINALS[f] || (f.startsWith('ü') ? `يو${FINALS[f.slice(1)] || ''}` : '');
  if (!i) return tail ? (/^[اويه]/.test(tail) ? { ا: 'أ', و: 'أو', ي: 'إي', ه: 'إه' }[tail[0]] + tail.slice(1) : tail) : '';
  if (i === 'y' && f.startsWith('i')) return tail.startsWith('ي') ? tail : `ي${tail}`;
  if (i === 'y' && (f === 'ü' || f === 'üe' || f.startsWith('ü'))) return tail;
  if (i === 'w' && f === 'u') return 'وو';
  return INITIALS[i] + tail;
}

/** «wǒ de» → «وو ده». A pinyin word of several syllables stays one Arabic word. */
export function pinyinToArabic(pinyin) {
  const words = toneless(String(pinyin || '')).split(/[^a-zü]+/).filter(Boolean);
  return words.map((w) => (w.match(SYLLABLE) || []).map(syllable).join('')).filter(Boolean).join(' ');
}

// the names of the English letters («letter a» must not be read as the article «a»)
const EN_LETTERS = 'إيه بي سي دي إي إف چي إيتش آي چيه كيه إل إم إن أو بي كيو آر إس تي يو ڤي دَبليو إكس واي زد'.split(' ');

function english(text) {
  const letter = /^letter ([a-z])[.!]?$/i.exec(String(text).trim());
  if (letter) return `ليتر ${EN_LETTERS[letter[1].toLowerCase().charCodeAt(0) - 97]}`;
  const out = [];
  for (const w of String(text).toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []) {
    const said = EN_WORDS.get(w);
    if (!said) return ''; // half a sentence would mislead
    out.push(said);
  }
  return out.join(' ');
}

const HAN = /[\u3400-\u9fff]/;
// characters of the app's sentences and learning worlds that no dictionary word teaches
const EXTRA = { 恤: 'xù', 性: 'xìng', 超: 'chāo', 烦: 'fán', 肩: 'jiān', 就: 'jiù', 功: 'gōng', 断: 'duàn', 胜: 'shèng', 匹: 'pǐ', 靛: 'diàn', 菱: 'líng', 猩: 'xīng', 鬣: 'liè', 蜥: 'xī', 霸: 'bà', 腕: 'wàn', 蜻: 'qīng', 蜓: 'tíng', 烈: 'liè', 舌: 'shé', 铛: 'dāng', 棵: 'kē', 蝎: 'xiē', 蜴: 'yì', 鸲: 'qú', 橇: 'qiāo', 郁: 'yù', 栽: 'zāi', 锚: 'máo', 蛤: 'gé', 蜊: 'lí', 彗: 'huì', 盾: 'dùn', 腾: 'téng', 盏: 'zhǎn', 浣: 'huàn', 鹈: 'tí', 鹕: 'hú', 鹳: 'guàn', 蚱: 'zhà', 蜢: 'měng', 鱿: 'yóu', 眉: 'méi', 靴: 'xuē', 务: 'wù', 莎: 'shā', 锦: 'jǐn', 汉: 'hàn', 卧: 'wò', 瀑: 'pù' };
let charMap = null;
let charMapFor = null;

/** Character → syllable, learned from every dictionary entry that has as many syllables as characters. */
export function chineseChars(dict) {
  if (!dict) return new Map();
  if (charMap && charMapFor === dict) return charMap;
  charMap = new Map(Object.entries(EXTRA));
  charMapFor = dict;
  for (const r of [...(dict.words || []), ...(dict.core || []), ...(dict.phrases || [])]) {
    const chars = String(r[5] || '').match(/[\u3400-\u9fff]/g) || [];
    const syllables = [];
    for (const w of String(r[6] || '').toLowerCase().split(/[^a-zü\u00c0-\u01dc]+/).filter(Boolean)) {
      let i = 0;
      for (const got of toneless(w).match(SYLLABLE) || []) { syllables.push(w.slice(i, i + got.length)); i += got.length; }
    }
    if (chars.length && chars.length === syllables.length) chars.forEach((c, i) => { if (!charMap.has(c)) charMap.set(c, syllables[i]); });
  }
  return charMap;
}

/** The line written under [text] in [lang]; '' when there is nothing honest to write. [pinyin] is used when the entry has it. */
export function sayInArabic(text, lang, pinyin, dict = typeof window !== 'undefined' ? window.__learnDict : null) {
  if (!text) return '';
  if (lang === 'zh') {
    if (pinyin) return pinyinToArabic(pinyin);
    const map = chineseChars(dict);
    const out = [];
    for (const c of String(text)) {
      if (!HAN.test(c)) continue;
      if (!map.has(c)) return ''; // half a sentence would mislead
      out.push(syllable(toneless(map.get(c))));
    }
    return out.join(' ');
  }
  if (lang === 'en') return english(text);
  return RULES[lang] ? latin(text, lang) : '';
}
