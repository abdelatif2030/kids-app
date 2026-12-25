// Step 2 of the big dictionary (step 1: extract_wiktionary.mjs). Chooses senses and translations, applies the child-safety filter, leaves out
// what the hand-made word bank already says, adds Chinese words from CC-CEDICT, orders by how common the word is and cuts the result into
// small files by first letters (game_src/learn_games/src/dict/shards.js). Sources and licences: docs/DICTIONARY_SOURCES.md.
// Run: node tools/dictionary/build_big_dict.mjs [rawDir] [outDir]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import readline from 'node:readline';
import { normAr, normLatin, latinKeys, latinStems } from '../../game_src/learn_games/src/dict/search.js';
import { shardKey, shardName, zhBucket } from '../../game_src/learn_games/src/dict/shards.js';
import { loadSafety } from './safety.mjs';
import { readCsv } from './csv.mjs';

const RAW = process.argv[2] || 'D:/dev-cache/dict_raw';
const OUT = process.argv[3] || 'D:/dev-work/dict_dist';
const safety = loadSafety(RAW);

// ---- word order ------------------------------------------------------------------------------------------------------------------------
const freqList = (file) => new Map(fs.readFileSync(path.join(RAW, file), 'utf8').split('\n').map((l, i) => [l.split(' ')[0], i + 1]));
const freqEn = freqList('freq_en.txt');
const freqZh = freqList('freq_zh_cn.txt');
const UNRANKED = 60000;
function rankOf(word) {
  const w = word.toLowerCase();
  if (freqEn.has(w)) return freqEn.get(w);
  const parts = w.split(/[ -]/);
  if (parts.length === 1 || parts.length > 3) return UNRANKED;
  return parts.every((p) => freqEn.has(p)) ? 20000 + Math.max(...parts.map((p) => freqEn.get(p))) : UNRANKED;
}

// ---- CC-CEDICT ----------------------------------------------------------------------------------------------------------------------------
const TONE = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
/** «dian4 hua4» → «diàn huà». */
function toneMarks(numbered) {
  return numbered.split(' ').map((syl) => {
    const m = /^([a-zü:]+)([1-5])$/i.exec(syl.replace(/u:/g, 'ü').replace(/v/g, 'ü'));
    if (!m) return syl;
    const [, letters, tone] = m;
    if (tone === '5') return letters;
    const low = letters.toLowerCase();
    let at = low.indexOf('a');
    if (at < 0) at = low.indexOf('e');
    if (at < 0 && low.includes('ou')) at = low.indexOf('o');
    if (at < 0) for (let i = low.length - 1; i >= 0; i--) if (TONE[low[i]]) { at = i; break; }
    if (at < 0) return letters;
    return letters.slice(0, at) + TONE[low[at]][Number(tone) - 1] + letters.slice(at + 1);
  }).join(' ');
}
const cedict = zlib.gunzipSync(fs.readFileSync(path.join(RAW, 'cedict.txt.gz'))).toString('utf8').split('\n')
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => /^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/\s*$/.exec(l)).filter(Boolean)
  .map((m) => ({ trad: m[1], simp: m[2], num: m[3], defs: m[4].split('/') }));
const tradToSimp = new Map(), pinyinOf = new Map();
for (const c of cedict) {
  if (/^[A-Z]/.test(c.num)) continue;
  if (!tradToSimp.has(c.trad)) tradToSimp.set(c.trad, c.simp);
  if (!pinyinOf.has(c.simp) && !/variant of/.test(c.defs[0])) pinyinOf.set(c.simp, toneMarks(c.num));
}

// ---- the hand-made bank (always shown first: what it says is not repeated) -------------------------------------------------------------------
const bank = ['./wordbank.csv', './everyday.csv'].flatMap((f) => readCsv(new URL(f, import.meta.url)));
const bare = (en) => normLatin(en).replace(/^to /, '');
const bankEn = new Map(bank.map((r) => [bare(r.en), r.ar]));
const bankZh = new Set(bank.map((r) => r.zh));

// ---- Egyptian words by English meaning ---------------------------------------------------------------------------------------------------------
const arzByGloss = new Map();
for (const line of fs.readFileSync(path.join(RAW, 'arz.jsonl'), 'utf8').split('\n')) {
  if (!line) continue;
  const e = JSON.parse(line);
  const s = (e.senses || []).find((x) => x.glosses && !x.form_of && !x.alt_of && !(x.tags || []).some((t) => /vulgar|offensive|slur|slang|obsolete|derogatory/.test(t)));
  if (!s) continue;
  for (const g of s.glosses[0].replace(/\([^)]*\)/g, '').split(/[,;]/).slice(0, 2)) {
    const key = `${bare(g.trim())}|${e.pos}`;
    if (g.trim() && !arzByGloss.has(key)) arzByGloss.set(key, e.word);
  }
}

// ---- translations -------------------------------------------------------------------------------------------------------------------------------
const BAD_TAG = /obsolete|archaic|dated|rare|vulgar|offensive|derogatory|slang|dialectal|regional|historical|nonstandard|uncommon|poetic|pejorative|proscribed|childish/i;
const OTHER_ARABIC = /(Gulf|Hijazi|Moroccan|Levantine|South-Levantine|North-Levantine|Iraqi|Tunisian|Algerian|Libyan|Sudanese|Yemeni|Najdi|Lebanese|Syrian|Palestinian|Jordanian|Kuwaiti|Andalusian|Maghrebi|Hassaniya|Chadian|Omani|Qatari|Bahraini)/i;
const arabicWord = /^[\u0621-\u063A\u0641-\u065F\u0670\u0671 ]+$/; // no tatweel: «ـهم» is an ending, not a word
const latinWord = /^[\p{Script=Latin} '’\-.]+$/u;
const hanWord = /^[\u3400-\u9FFF]+$/;

const vowel = /^[aeiouàâäéèêëîïìôöòûüùœæ]/i;
/** The article a learner needs with a noun, only when Wiktionary gives exactly one gender. */
function withArticle(lang, word, tags, pos) {
  if (pos !== 'noun' || /[ '’-]/.test(word) || /plural/.test(tags)) return word;
  const g = ['masculine', 'feminine', 'neuter'].filter((x) => tags.split(',').includes(x));
  if (g.length !== 1) return word;
  if (lang === 'de') return /^[A-ZÄÖÜ]/.test(word) ? `${{ masculine: 'der', feminine: 'die', neuter: 'das' }[g[0]]} ${word}` : word;
  if (g[0] === 'neuter' || word !== word.toLowerCase() || (lang === 'fr' && /^h/i.test(word))) return word;
  if (lang === 'fr') return vowel.test(word) ? `l'${word}` : `${g[0] === 'masculine' ? 'le' : 'la'} ${word}`;
  if (vowel.test(word)) return `l'${word}`;
  if (g[0] === 'feminine') return `la ${word}`;
  return /^(z|s[^aeiouàèéìòù]|gn|ps|x|y)/i.test(word) ? `lo ${word}` : `il ${word}`;
}

/** A translation table sometimes holds a note instead of a word. */
const NOT_A_WORD = /\bno (native |direct |exact )?(term|equivalent|translation|word)\b|\bnot (used|translatable)\b|translation needed/i;

/** A note or a description rather than a word: brackets, dots, alternatives, digits, or a long phrase. */
const NOTE = /[()[\]{}<>:;,.!?=+*"«»“”…/|\\0-9]|\b(see|etc|use|used)\b/i;
/**
 * Does the translation fit the English word's part of speech? A table that says a noun is an uncapitalised German word, or a verb is not an
 * infinitive, is about another sense.
 */
function fits(lang, word, pos) {
  const tokens = word.split(/[ '’-]+/);
  if (lang === 'de') {
    const head = word.replace(/^(der|die|das|ein|eine) /i, '');
    if (pos === 'noun') return /\p{Lu}/u.test(head);
    if (pos === 'verb') return /n$/.test(word);
    if (pos === 'adj') return head.includes(' ') || !/^\p{Lu}/u.test(head);
  }
  if (lang === 'fr' && pos === 'verb') return tokens.some((t) => /(er|ir|ïr|re)$/i.test(t));
  if (lang === 'it' && pos === 'verb') return tokens.some((t) => /(are|ere|ire|rre|rsi)$/i.test(t));
  return true;
}

/** The translations of one sense, one word per language (null when none fits). */
function pick(list, pos) {
  const t = {};
  for (const [code, word0, , roman, tags] of list) {
    const word = word0.replace(/\u200f|\u200e/g, '').trim();
    if (!word || word.length > 40 || BAD_TAG.test(tags) || NOT_A_WORD.test(word)) continue;
    if (code === 'ar' || code === 'arz') {
      if (!arabicWord.test(word) || word.split(' ').length > 3) continue;
      if (code === 'arz' || /Egyptian/i.test(tags)) t.arz ||= word;
      else if (!OTHER_ARABIC.test(tags)) {
        // the first word is shown; the others are only other ways to find it («برلمان» beside «مجلس»)
        if (!t.ar) t.ar = word;
        else if ((t.more ||= []).length < 2 && ![t.ar, ...t.more].some((x) => normAr(x) === normAr(word))) t.more.push(word);
      }
    } else if (code === 'cmn') {
      const zh = word.split(/[\/／、,]/).map((x) => x.trim()).filter((x) => hanWord.test(x))[0];
      if (!zh) continue;
      const simp = tradToSimp.get(zh) || zh;
      if (!t.zh) { t.zh = simp; t.trad = simp === zh ? '' : zh; t.py = pinyinOf.get(simp) || roman.split(/[,;\/]/)[0].trim(); }
    } else if (!t[code] && latinWord.test(word) && !NOTE.test(word.replace(/\.$/, '')) && word.split(' ').length <= 4 && fits(code, word, pos)) {
      t[code] = withArticle(code, word, tags, pos);
    }
  }
  return t;
}
const others = (t) => [t.de, t.fr, t.it, t.zh].filter(Boolean).length;

const SLANGY = /\b(slang|woman|girl|attractive|contemptible|promiscuous|money|police)\b/i;
const SKIP_POS = /^(name|prefix|suffix|infix|affix|symbol|character|punct|abbrev|proverb|prep_phrase|combining_form|circumfix|interfix|article)$/;
const rows = [];
const seen = new Set();
const meanings = new Map(); // English word → every Arabic word any of its senses has (more than one = ambiguous)
const stats = { entries: 0, unsafe: 0, bankCovered: 0 };
const seenWords = new Set(); // «word|part of speech»: a later one is a different word spelled the same

const rl = readline.createInterface({ input: fs.createReadStream(path.join(RAW, 'en_extract.jsonl')), crlfDelay: Infinity });
for await (const line of rl) {
  const e = JSON.parse(line);
  const en = e.w;
  if (SKIP_POS.test(e.pos) || en.length > 30 || /\d|^-|-$|[^\p{Script=Latin} '\-]/u.test(en) || /^[A-Z]{2,}/.test(en) || en.split(' ').length > 3) continue;
  stats.entries++;
  const sameSpelling = `${bare(en)}|${e.pos}`;
  const mainWord = !seenWords.has(sameSpelling);
  seenWords.add(sameSpelling);
  const rank = rankOf(en);
  // a blocked headword, a meaning about a blocked topic, or labels that say so: the whole word goes
  if (safety.blocked(en, 'en') || safety.gloss(e.gloss) || safety.topics(e.tags)) { stats.unsafe++; continue; }
  const groups = new Map();
  for (const x of e.tr) { if (!groups.has(x[2])) groups.set(x[2], []); groups.get(x[2]).push(x); }
  const senses = [];
  let index = 0;
  for (const [sense, list] of groups) {
    const t = pick(list, e.pos);
    const first = index++ === 0;
    if (t.ar || t.arz) {
      if (!meanings.has(bare(en))) meanings.set(bare(en), new Set());
      meanings.get(bare(en)).add(normAr(t.ar || t.arz));
    }
    // a common word is worth a card even with the Arabic alone; a rare one needs a second language to agree it is a real word
    if (!(t.ar || t.arz) || others(t) < (rank < 20000 ? 0 : 1)) continue;
    senses.push({ sense, t, first });
  }
  if (!senses.length) continue;
  // the first well-covered sense is usually the everyday one; common words get one more
  const best = Math.max(...senses.map((s) => others(s.t)));
  const primary = senses.find((s) => others(s.t) >= Math.max(Math.min(1, best), best - 1));
  const chosen = [primary];
  if (rank <= 5000) {
    // a second meaning that is slang for a person or money («bird» = woman) is not for children
    const second = senses.find((s) => s !== primary && others(s.t) >= 3 && !SLANGY.test(s.sense) && normAr(s.t.arz || s.t.ar) !== normAr(primary.t.arz || primary.t.ar));
    if (second) chosen.push(second);
  }
  for (const s of chosen) {
    const t = s.t;
    // the Egyptian word found by its English meaning belongs to the main word's first sense only («diet» the food, not the parliament)
    if (!t.arz && s === primary && s.first && mainWord) t.arz = arzByGloss.get(`${bare(en)}|${e.pos}`) || '';
    const bankAr = bankEn.get(bare(en));
    if (bankAr !== undefined && (s === primary || normAr(bankAr) === normAr(t.ar || t.arz) || normAr(bankAr) === normAr(t.arz))) { stats.bankCovered++; continue; }
    const forms = { en, ar: t.ar, arz: t.arz, de: t.de, fr: t.fr, it: t.it, zh: t.zh };
    if (safety.gloss(s.sense) || Object.entries(forms).some(([k, v]) => safety.blocked(v, k === 'arz' ? 'ar' : k))) { stats.unsafe++; continue; }
    // the other Arabic words pass the same filter
    const more = (t.more || []).filter((w) => !safety.blocked(w, 'ar'));
    // the short English meaning is shown to the child as written, so it passes the word filter too (the word itself stays)
    const shownSense = safety.blocked(s.sense, 'en') ? '' : (s.sense || '').replace(/\s+/g, ' ').slice(0, 48);
    const key = `${en}|${normAr(t.ar || t.arz)}|${t.zh || ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    // only the English forms the search cannot work out by itself (mouse → mice)
    const irregular = e.forms.filter((f) => /^[a-z]+$/i.test(f) && normLatin(f) !== normLatin(en) && !latinStems(normLatin(f)).includes(normLatin(en))).slice(0, 3);
    rows.push({ rank: rank + (s === primary ? 0 : 0.5), row: [en, t.ar || '', t.arz || '', t.de || '', t.fr || '', t.it || '', t.zh || '', t.zh ? t.py || '' : '', shownSense, irregular.join('|'), t.trad || '', more.join('|')] });
  }
}
const fromWiktionary = rows.length;

// ---- more Chinese: CC-CEDICT words for English words that have one meaning only -------------------------------------------------------------------
// Going through English is only safe when the English word cannot mean two things: one Arabic word across all its senses, no Chinese word from
// Wiktionary already, and one CC-CEDICT word (the most common) per English word.
const arabicOf = new Map();
for (const { row } of rows) {
  const k = bare(row[0]);
  if (!arabicOf.has(k)) arabicOf.set(k, { ar: row[1], arz: row[2], zh: false });
  if (row[6]) arabicOf.get(k).zh = true;
}
const haveZh = new Set([...bankZh, ...rows.map((r) => r.row[6])]);
const byEnglish = new Map();
for (const c of cedict) {
  if (/^[A-Z]/.test(c.num) || haveZh.has(c.simp) || !hanWord.test(c.simp) || c.simp.length < 2 || c.simp.length > 4 || !freqZh.has(c.simp)) continue;
  // every meaning must be clean, not only the one shown
  if (c.defs.some((d) => safety.gloss(d) || safety.blocked(d, 'en') || /\b(vulgar|slang|derog|taboo|surname|old variant|dialect|literary|archaic)\b/i.test(d))) continue;
  if (safety.blocked(c.simp, 'zh')) continue;
  const def = c.defs[0].replace(/\([^)]*\)/g, '').trim();
  if (!/^(to )?[a-z][a-z\- ]*$/.test(def) || def.split(' ').length > 3) continue;
  const k = bare(def);
  const hit = arabicOf.get(k);
  if (!hit || hit.zh || bankEn.has(k) || (meanings.get(k)?.size || 0) !== 1 || safety.blocked(hit.ar, 'ar') || safety.blocked(hit.arz, 'ar')) continue;
  const prev = byEnglish.get(k);
  if (!prev || freqZh.get(c.simp) < freqZh.get(prev.c.simp)) byEnglish.set(k, { c, def, hit });
}
for (const { c, def, hit } of byEnglish.values()) {
  haveZh.add(c.simp);
  rows.push({ rank: 30000 + freqZh.get(c.simp), row: [def.replace(/^to /, ''), hit.ar, hit.arz, '', '', '', c.simp, toneMarks(c.num), '', '', c.trad === c.simp ? '' : c.trad] });
}
const fromCedict = byEnglish.size;

// ---- cut into files ------------------------------------------------------------------------------------------------------------------------------
rows.sort((a, b) => a.rank - b.rank || a.row[0].localeCompare(b.row[0]));
const trim = (row) => { let n = row.length; while (n && !row[n - 1]) n--; return row.slice(0, n); };
const LIMIT = 150 * 1024; // a two-letter file bigger than this is cut into three-letter files
const TOP = 200;
const buckets = { lat: new Map(), ar: new Map(), zh: new Map() }; // two letters (or Chinese block) → [{ row, keys }]
for (const { row } of rows) {
  const [en, ar, arz, de, fr, it, zh, py, , forms, trad, more] = row;
  const written = [...[en, de, fr, it, ...(forms ? forms.split('|') : [])].flatMap((w) => latinKeys(w)), py, ar, arz, zh, trad, ...(more ? more.split('|') : [])];
  const mine = new Map(); // bucket → keys of this row that file there
  for (const w of written) {
    const k = shardKey(w);
    if (!k) continue;
    const bucket = k.dir === 'zh' ? zhBucket(k.key) : [...k.key].slice(0, 2).join('');
    const id = `${k.dir}\u0001${bucket}`;
    if (!mine.has(id)) mine.set(id, []);
    mine.get(id).push(k.key);
  }
  for (const [id, keys] of mine) {
    const [dir, bucket] = id.split('\u0001');
    if (!buckets[dir].has(bucket)) buckets[dir].set(bucket, []);
    buckets[dir].get(bucket).push({ row: trim(row), keys });
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
const files = { lat: [], ar: [], zh: [] };
const hash = crypto.createHash('sha256');
let bytes = 0, biggest = 0, count = 0;
function write(dir, name, list) {
  const json = JSON.stringify(list);
  fs.writeFileSync(path.join(OUT, dir, `${name}.json`), json);
  files[dir].push(name);
  hash.update(json);
  const n = Buffer.byteLength(json);
  bytes += n; count++; biggest = Math.max(biggest, n);
}
for (const [dir, map] of Object.entries(buckets)) {
  fs.mkdirSync(path.join(OUT, dir), { recursive: true });
  for (const [bucket, list] of [...map].sort()) {
    if (dir === 'zh') { write(dir, bucket, list.map((x) => x.row)); continue; }
    if (Buffer.byteLength(JSON.stringify(list.map((x) => x.row))) <= LIMIT) { write(dir, shardName(bucket), list.map((x) => x.row)); continue; }
    const three = new Map();
    const short = [];
    for (const x of list) {
      for (const p of new Set(x.keys.map((k) => [...k].slice(0, 3).join('')))) {
        if ([...p].length < 3) { short.push(x.row); continue; }
        if (!three.has(p)) three.set(p, []);
        three.get(p).push(x.row);
      }
    }
    // two letters typed: the two-letter words themselves, then the most common of the rest
    write(dir, shardName(bucket, true), [...new Set([...short, ...list.map((x) => x.row)])].slice(0, Math.max(TOP, short.length)));
    for (const [p, l] of [...three].sort()) write(dir, shardName(p), l);
  }
}

const LANGS = { en: 0, ar: 1, arz: 2, de: 3, fr: 4, it: 5, zh: 6, pinyin: 7 };
const entriesPerLang = Object.fromEntries(Object.entries(LANGS).map(([l, i]) => [l, rows.filter((r) => r.row[i]).length]));
const uniquePerLang = Object.fromEntries(Object.entries(LANGS).map(([l, i]) => [l, new Set(rows.filter((r) => r.row[i]).map((r) => (l === 'ar' || l === 'arz' ? normAr(r.row[i]) : r.row[i].toLowerCase()))).size]));
const summary = {
  version: hash.digest('hex').slice(0, 12),
  built: new Date().toISOString().slice(0, 10),
  license: 'CC BY-SA 4.0',
  attribution: 'Wiktionary contributors (via Wiktextract / kaikki.org); CC-CEDICT (MDBG). Filtered, shortened and re-arranged by Rehlaty. See LICENSE.txt.',
  reviewed: false,
  entries: rows.length, fromWiktionary, fromCedict, entriesPerLang, uniquePerLang,
  fileCount: count, bytes, biggestFile: biggest,
};
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify({ ...summary, files }));
fs.writeFileSync(path.join(OUT, 'LICENSE.txt'), 'These dictionary files are licensed under Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0): https://creativecommons.org/licenses/by-sa/4.0/\n\nSources:\n- Wiktionary (https://en.wiktionary.org), contributors, extracted by Wiktextract (https://kaikki.org). CC BY-SA 4.0 / GFDL.\n- CC-CEDICT (https://www.mdbg.net/chinese/dictionary?page=cc-cedict). CC BY-SA 4.0.\n- Order of words: FrequencyWords by Hermit Dave (OpenSubtitles 2018). CC BY-SA 4.0.\n\nChanges: filtered for children, one or two senses per word, re-arranged by first letters. Not reviewed by a person.\n');
// the figures, kept in the repository for docs/CONTENT_INVENTORY.md
fs.writeFileSync(new URL('./big_dict_summary.json', import.meta.url), `${JSON.stringify(summary, null, 2)}\n`);
console.log(summary, stats);
