// Adds the vowel-marked reading of every sentence of the words_1225 pictures to tools/game_voice/tashkeel.json
// (only sentences that have none yet). Run after lines.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = path.join(ROOT, 'game_src/learn_games/src');
const lv = await import(pathToFileURL(path.join(SRC, 'letters/levels.js')).href);
const { letterById } = await import(pathToFileURL(path.join(SRC, 'letters/sim.js')).href);
const WORDS = JSON.parse(fs.readFileSync(path.join(SRC, 'letters/words_1225.json'), 'utf8'));
const FILE = path.join(ROOT, 'tools/game_voice/tashkeel.json');
const raw = fs.readFileSync(FILE, 'utf8');
const T = JSON.parse(raw);
// how «الباء» is read, taken from a sentence already vowelled
const letterThe = (id) => { const l = letterById(id); return T[`${l.the} زي ${l.word}`].split(' ')[0]; };
let added = 0;
const add = (text, reading) => { if (!T[text]) { T[text] = reading; added++; } };
for (const w of WORDS) {
  const item = { id: `w_n_${w.thing}`, letter: w.letter, word: w.word, the: w.the };
  const bare = w.say === w.word ? w.wd : w.thed;
  add(w.say, bare);
  add(lv.wordQ(item), `فِين ${w.thed}؟`);
  add(lv.firstQ(item), `إِيه الحَرْف الأَوَّل فِي كَلِمَة ${w.wd}؟`);
  add(lv.wordReward(item), `${letterThe(w.letter)} زَي ${w.wd}`);
}
add('حشرة', 'حَشَرَة'); // an Arabic word of the English rows that had no reading
// the file keeps one entry per line without indentation
fs.writeFileSync(FILE, `{\n${Object.entries(T).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
console.log('added', added);
