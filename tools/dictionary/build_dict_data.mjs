// Builds the data the «القاموس» screen loads on demand (assets/games/learn_voice/dict_words.js) from the big word bank and phrase book
// (tools/dictionary/wordbank.csv and phrases.csv, written 2026-12-24; machine-written, only the first 868 words had a second review).
// Compact arrays so the file stays small: words [ar,en,de,fr,it,zh,pinyin,emoji, sentenceEn,De,Fr,It,Zh], phrases [ar,en,de,fr,it,zh,pinyin].
// Run: node tools/dictionary/build_dict_data.mjs
import fs from 'node:fs';

const here = (p) => new URL(p, import.meta.url);

function csv(file) {
  const t = fs.readFileSync(here(file), 'utf8').replace(/^﻿/, '');
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (t[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift();
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((k, i) => [k, r[i] ?? ''])));
}

// the example sentence of each word, per language (keyed by the order of words_new.json, which is the order of wordbank.csv)
const bank = csv('./wordbank.csv');
const sentences = JSON.parse(fs.readFileSync(here('./sentences.json'), 'utf8'));
if (sentences.en.length !== bank.length) throw new Error(`sentences ${sentences.en.length} != words ${bank.length}`);
const LANGS = ['en', 'de', 'fr', 'it', 'zh'];
const words = bank.map((r, i) => [r.ar, r.en, r.de, r.fr, r.it, r.zh, r.pinyin, r.emoji, ...LANGS.map((l) => sentences[l][i])]);
// the everyday words (family, body, food…): checked by test/dictionary_everyday.test.js and ranked first; «also» = other Arabic ways to type it.
// «tier» 2 = a later batch: ahead of the other words, but behind the first batch when both match as well («Kind» is a child, not «kind»)
const core = csv('./everyday.csv').map((r) => [r.ar, r.en, r.de, r.fr, r.it, r.zh, r.pinyin, r.emoji, r.also, ...(r.tier ? [Number(r.tier)] : [])]);
const phrases = csv('./phrases.csv').map((r) => [r.ar, r.en, r.de, r.fr, r.it, r.zh, r.pinyin]);

const out = '// made by tools/dictionary/build_dict_data.mjs\n'
  + `window.__learnDict=${JSON.stringify({ words, core, phrases })};\n`;
fs.writeFileSync(here('../../assets/games/learn_voice/dict_words.js'), out);
console.log('words', words.length, 'everyday', core.length, 'phrases', phrases.length, 'KB', Math.round(Buffer.byteLength(out) / 1024));
