// Which dictionary words, phrases and example sentences have no recorded clip yet, one CSV per language.
// Usage: node tools/dictionary/missing_clips.mjs <output folder> [sentences.csv with s_en, s_de, ... columns]
// File names follow the app: FNV-1a 32 of "<lang>|<text with single spaces, trimmed>".
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const here = (p) => new URL(p, import.meta.url);
const w = {};
for (const f of ['dict_words.js', 'manifest.js']) {
  vm.runInNewContext(fs.readFileSync(here(`../../assets/games/learn_voice/${f}`), 'utf8'), { window: w });
}
const LANGS = ['ar', 'en', 'de', 'fr', 'it', 'zh']; // the column order of dict_words.js
const have = Object.fromEntries(LANGS.map((l) => [l, new Set(w.__learnVoice[l] || [])]));
const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const hash = (lang, text) => {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(`${lang}|${clean(text)}`)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
};

function parseCsv(text) {
  const rows = [[]];
  let cell = '';
  let quoted = false;
  for (let i = text.charCodeAt(0) === 0xfeff ? 1 : 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); }
    else cell += c;
  }
  if (cell) rows.at(-1).push(cell);
  const [head, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] || ''])));
}

const items = []; // [type, lang, text], most important first: words, then phrases, then sentences
[...(w.__learnDict.core || []), ...w.__learnDict.words].forEach((r) => LANGS.forEach((l, i) => items.push(['word', l, r[i]])));
w.__learnDict.phrases.forEach((r) => LANGS.forEach((l, i) => items.push(['phrase', l, r[i]])));
const [, , out, sentences] = process.argv;
if (sentences) {
  for (const r of parseCsv(fs.readFileSync(sentences, 'utf8'))) {
    for (const l of LANGS) items.push(['sentence', l, r[`s_${l}`]]);
  }
}

fs.mkdirSync(out, { recursive: true });
const seen = new Set();
const summary = {};
const missing = Object.fromEntries(LANGS.map((l) => [l, []]));
for (const [type, lang, raw] of items) {
  const text = clean(raw);
  if (!text) continue;
  const id = hash(lang, text);
  if (seen.has(`${lang}/${id}`)) continue;
  seen.add(`${lang}/${id}`);
  const s = ((summary[lang] ||= {})[type] ||= { total: 0, missing: 0 });
  s.total++;
  if (!have[lang].has(id)) {
    s.missing++;
    missing[lang].push([`${id}.mp3`, lang, type, text]);
  }
}
const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
for (const lang of LANGS) {
  if (!missing[lang].length) continue;
  const rows = [['file_name', 'lang', 'type', 'text'], ...missing[lang]].map((r) => r.map(q).join(',')).join('\n');
  fs.writeFileSync(path.join(out, `missing_${lang}.csv`), `\ufeff${rows}\n`);
}
console.log(JSON.stringify(summary, null, 1));
