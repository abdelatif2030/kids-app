// Builds the big sentence files from the unpacked Tatoeba exports (sentences: id, language, text; links: english id, other id).
//   node tools/dictionary/build_tatoeba.mjs <tsvDir> <outDir>     then: python -I tools/r2_put.py --dir <outDir> dict/tatoeba
// Child safety is by rules only, NOT by review: no word of the blocklists or of the topics below.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { sentenceKey, normAr, normLatin } from '../../game_src/learn_games/src/dict/search.js';
import { bucketOf, BUCKETS } from '../../game_src/learn_games/src/dict/tatoeba.js';

const [IN, OUT] = process.argv.slice(2);
const RAW = 'D:/dev-cache/dict_raw';
const list = (f) => fs.readFileSync(path.join(RAW, f), 'utf8').split('\n').map((w) => w.trim().toLowerCase()).filter(Boolean);
// Owner 2026-12-25: a translator for everyone, so ordinary subjects (illness, death, police, money, religion…) stay. What stays out is what a
// children's app must never show: sex, slurs, profanity (the bad_* lists) and self-harm.
const TOPICS = new RegExp(`\\b(${[
  'sex\\w*', 'naked', 'nude', 'porn\\w*', 'rape\\w*', 'rapist\\w*', 'prostitut\\w*', 'whore\\w*', 'condom\\w*', 'orgasm\\w*', 'penis', 'vagina', 'masturbat\\w*', 'erection', 'breasts', 'slept with', 'sleep with', 'in bed with', 'suicid\\w*', 'kill (myself|yourself|himself|herself)', 'hang(ed)? (myself|yourself|himself|herself)',
].join('|')})\\b`, 'i');
const bad = {};
for (const l of ['ar', 'en', 'de', 'fr', 'it', 'zh']) bad[l] = list(`bad_${l}.txt`).map((w) => (l === 'ar' ? normAr(w) : l === 'zh' ? w : normLatin(w))).filter(Boolean);
const badSet = Object.fromEntries(Object.entries(bad).map(([l, w]) => [l, { one: new Set(w.filter((x) => !x.includes(' '))), many: w.filter((x) => x.includes(' ')) }]));
const clean = (l, text) => {
  if (l === 'zh') return text.length <= 60 && !bad.zh.some((w) => text.includes(w));
  const n = l === 'ar' ? normAr(text) : normLatin(text);
  const words = n.split(/\s+/);
  return words.length <= 25 && !words.some((w) => badSet[l].one.has(w)) && !badSet[l].many.some((w) => ` ${n} `.includes(` ${w} `));
};
// every sentence of Tatoeba that passes the safety rules; only an EXACT typed sentence ever shows one, so nothing is surfaced unasked
const englishOk = (t) => t.length <= 120 && /[a-z]/i.test(t) && !TOPICS.test(t) && clean('en', t);
const lines = (f) => readline.createInterface({ input: fs.createReadStream(path.join(IN, f)), crlfDelay: Infinity });
const en = new Map();
for await (const l of lines('eng_sentences.tsv')) {
  const [id, , text] = l.split('\t');
  if (text && englishOk(text)) en.set(id, { en: text });
}
console.log('english kept', en.size);
for (const [code, lang] of [['ara', 'ar'], ['deu', 'de'], ['fra', 'fr'], ['ita', 'it'], ['cmn', 'zh']]) {
  const want = new Map(); // other sentence id → english ids
  for await (const l of lines(`eng-${code}_links.tsv`)) {
    const [a, b] = l.split('\t');
    if (en.has(a)) (want.get(b) || want.set(b, []).get(b)).push(a);
  }
  let n = 0;
  for await (const l of lines(`${code}_sentences.tsv`)) {
    const [id, , text] = l.split('\t');
    const ids = want.get(id);
    if (!ids || !text || !clean(lang, text)) continue;
    for (const e of ids) { const row = en.get(e); if (!row[lang] || text.length < row[lang].length) { if (!row[lang]) n++; row[lang] = text; } }
  }
  console.log(lang, n);
}
const rows = [...en.values()].filter((r) => r.ar || r.de || r.fr || r.it || r.zh).sort((a, b) => a.en.length - b.en.length);
console.log('rows with a translation', rows.length);
for (const lang of ['ar', 'en', 'de', 'fr', 'it', 'zh']) {
  const files = Array.from({ length: BUCKETS }, () => ({}));
  let n = 0;
  for (const r of rows) {
    const key = r[lang] && sentenceKey(r[lang]);
    if (!key) continue;
    const f = files[bucketOf(key)];
    if (Object.hasOwn(f, key)) continue;
    f[key] = [r.ar || '', r.en, r.de || '', r.fr || '', r.it || '', r.zh || ''];
    n++;
  }
  fs.mkdirSync(path.join(OUT, 'v1', lang), { recursive: true });
  files.forEach((f, i) => fs.writeFileSync(path.join(OUT, 'v1', lang, `${i}.json`), JSON.stringify(f)));
  console.log('keys', lang, n);
}
fs.writeFileSync(path.join(OUT, 'v1', 'LICENSE.txt'), 'Sentences from Tatoeba (https://tatoeba.org), licensed CC BY 2.0 FR (https://creativecommons.org/licenses/by/2.0/fr/). Changed: filtered and re-arranged.\n');
// every kept sentence, once per language, shortest first: the recording list is made from this
fs.writeFileSync(path.join(OUT, 'sentences.jsonl'), rows.flatMap((r) => ['ar', 'en', 'de', 'fr', 'it', 'zh'].filter((l) => r[l]).map((l) => JSON.stringify([l, r[l]]))).join('\n') + '\n');
// a sample to read by eye
for (let i = 0; i < 25; i++) console.log(JSON.stringify(rows[Math.floor((i + 0.5) * rows.length / 25)]));
