// Writes lib/studio/word_bank.g.dart: every word of the learning games that has BOTH a picture and a recording, for the
// studio's word builder. Run again after new words or clips arrive: node tools/gen_word_bank.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const json = (f) => JSON.parse(read(f));
const m = read('assets/games/learn_voice/manifest.js');
const voices = JSON.parse(m.slice(m.indexOf('{'), m.indexOf('};') + 1));
const has = { ar: new Set(voices.ar), en: new Set(voices.en) };
const clip = (t, l) => {
  let h = 0x811c9dc5;
  for (const b of Buffer.from(`${l}|${t.trim().replace(/\s+/g, ' ')}`)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
};
const art = new Set(fs.readdirSync(path.join(R, 'assets/games/art')).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)));
const letters = (w) => [...w].filter((c) => !/[\u064B-\u065F\u0670\u0300-\u036F ]/.test(c)).length;

const ar = new Map();
for (const f of ['game_src/learn_games/src/letters/more_words.json', 'game_src/learn_games/src/letters/words_1225.json']) {
  for (const x of json(f)) {
    const w = x.word.trim();
    if (!art.has(x.thing) || w.includes(' ') || letters(w) < 2 || letters(w) > 6 || !has.ar.has(clip(w, 'ar'))) continue;
    if (!ar.has(w)) ar.set(w, [x.thing, x.age || 3]);
  }
}
const en = new Map();
for (const x of json('game_src/learn_games/src/english/words.json')) {
  const w = String(x.w).trim().toLowerCase();
  if (!x.thing || !art.has(x.thing) || !/^[a-z]{2,8}$/.test(w) || !has.en.has(clip(w, 'en'))) continue;
  if (!en.has(w)) en.set(w, [x.thing, w.length <= 4 ? 3 : 5]);
}
const list = (name, map) => `const ${name} = <(String, String, int)>[\n${[...map].map(([w, [t, a]]) => `  ('${w}', '${t}', ${a}),`).join('\n')}\n];\n`;
fs.writeFileSync(path.join(R, 'lib/studio/word_bank.g.dart'),
  `// Made by tools/gen_word_bank.mjs: do not edit by hand. (word, picture in assets/games/art, youngest age)\n${list('kBankAr', ar)}\n${list('kBankEn', en)}`);
console.log('ar', ar.size, 'en', en.size);
