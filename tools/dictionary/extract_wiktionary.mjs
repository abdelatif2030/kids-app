// Step 1 of the big dictionary: streams the English Wiktionary extract (kaikki.org, CC BY-SA 4.0) and keeps only what the builder needs:
// for every English word that has translations, its senses' translations into Arabic, German, French, Italian and Mandarin.
// The dump is read line by line (never loaded whole).  Run: node tools/dictionary/extract_wiktionary.mjs [rawDir]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import readline from 'node:readline';

const raw = process.argv[2] || 'D:/dev-cache/dict_raw';
const rl = readline.createInterface({ input: fs.createReadStream(path.join(raw, 'kaikki-en.jsonl.gz')).pipe(zlib.createGunzip()), crlfDelay: Infinity });
const out = fs.createWriteStream(path.join(raw, 'en_extract.jsonl'));
const KEEP = new Set(['ar', 'arz', 'cmn', 'de', 'fr', 'it']);
let lines = 0, kept = 0;
for await (const line of rl) {
  lines++;
  if (!line.includes('"translations"')) continue;
  const e = JSON.parse(line);
  const tr = [...(e.translations || []), ...(e.senses || []).flatMap((s) => (s.translations || []).map((t) => ({ sense: (s.glosses || []).at(-1), ...t })))]
    .filter((t) => KEEP.has(t.lang_code || t.code) && t.word)
    .map((t) => [t.lang_code || t.code, t.word, t.sense || '', t.roman || '', (t.tags || []).join(',')]);
  if (!tr.length) continue;
  const forms = (e.forms || []).filter((f) => f.form && (f.tags || []).some((x) => x === 'plural' || x === 'past' || x === 'participle' || x === 'comparative')
    && !(f.tags || []).some((x) => x === 'obsolete' || x === 'archaic' || x === 'dialectal' || x === 'alternative' || x === 'rare' || x === 'nonstandard')).map((f) => f.form);
  // the first gloss and its labels tell what the word mostly means (for the safety filter)
  const s0 = (e.senses || [])[0] || {};
  const tags = [...new Set((e.senses || []).slice(0, 3).flatMap((s) => [...(s.tags || []), ...(s.topics || [])]))];
  out.write(`${JSON.stringify({ w: e.word, pos: e.pos, gloss: (s0.glosses || []).join(' | ').slice(0, 300), tags, forms: [...new Set(forms)].slice(0, 6), tr })}\n`);
  kept++;
}
out.end();
console.log('lines', lines, 'entries with translations', kept);
