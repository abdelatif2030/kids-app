// Lists every sentence the rebuilt learning games can say, with its clip id (the same id the games compute).
//   node tools/game_voice/lines.mjs
// Writes assets/games/learn_voice/lines.json and docs/GAME_VOICE_LINES.csv (id, language, file, text).
// Sentences come from each game's TEXT table (read from the source) and from the game rules (things to sort, treasure
// clues, steps of the day, counting, where the ball is).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(ROOT, 'game_src', 'learn_games', 'src');
const imp = (p) => import(pathToFileURL(join(SRC, p)).href);
const { clipId, spoken } = await imp('kit/voice.js');

const lines = new Map();
function add(text, lang) {
  const t = spoken(text);
  if (!t) return;
  const id = clipId(t, lang);
  lines.set(`${lang}/${id}`, { id, lang, text: t });
}
const both = (ar, en) => { add(ar, 'ar'); add(en, 'en'); };

// 1. every TEXT table: key: ['arabic', 'english']
const PAIR = /\w+:\s*\[\s*(['"])((?:\\.|(?!\1).)*)\1\s*,\s*(['"])((?:\\.|(?!\3).)*)\3\s*\]/g;
const un = (s) => s.replace(/\\(['"\\])/g, '$1');
const skipGames = new Set(['maze']); // music only
for (const dir of readdirSync(SRC)) {
  if (dir === 'kit' || skipGames.has(dir)) continue;
  const f = join(SRC, dir, 'main.js');
  if (!existsSync(f)) continue;
  const src = readFileSync(f, 'utf8');
  const a = src.indexOf('const TEXT = {');
  if (a < 0) continue;
  const block = src.slice(a, src.indexOf('\n};', a));
  for (const m of block.matchAll(PAIR)) both(un(m[2]), un(m[4]));
}
// the end card of every game (kit)
{
  const src = readFileSync(join(SRC, 'kit', 'shell.js'), 'utf8');
  const a = src.indexOf('const KIT = {');
  const kit = {};
  for (const m of src.slice(a, src.indexOf('\n};', a)).matchAll(/(\w+):\s*\[\s*(['"])((?:\\.|(?!\2).)*)\2\s*,\s*(['"])((?:\\.|(?!\4).)*)\4\s*\]/g)) kit[m[1]] = [un(m[3]), un(m[5])];
  for (const g of ['m', 'f']) {
    both(`${kit[`greatSay_${g}`][0]} ${kit[`newStarSay_${g}`][0]}`, `${kit[`greatSay_${g}`][1]} ${kit[`newStarSay_${g}`][1]}`);
    both(kit[`doneAgain_${g}`][0], kit[`doneAgain_${g}`][1]);
  }
}

// 2. sentences built by the rules
const sort = await imp('sort/sim.js');
for (const g of sort.GROUP_IDS) {
  // the game says the thing, then the group (sort/main.js); the English game says both in one sentence
  add(sort.GROUPS[g].say, 'ar');
  for (const it of sort.GROUPS[g].items) {
    const w = sort.WORDS[it];
    both(w[0], w[1]);
    add(`${w[1]}: ${sort.GROUPS[g].en}!`, 'en');
  }
}
const tr = await imp('treasure/sim.js');
for (const kind of tr.KINDS) for (const id of tr.MARKS) { const c = { kind, mark: { id, cell: 0 } }; both(tr.clueText(c, false), tr.clueText(c, true)); }
const day = await imp('day/sim.js');
for (const s of day.STEPS) both(s.ar, s.en);
const COUNT = { ar: ['واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة'], en: ['one', 'two', 'three', 'four', 'five', 'six'] };
for (let n = 1; n <= 6; n++) both(COUNT.ar.slice(0, n).join('، '), COUNT.en.slice(0, n).join(', '));
const { NUMBERS } = await imp('kit/words.js');
for (const [ar, en] of NUMBERS) both(ar, en);
const pat = await imp('pattern/sim.js');
for (const b of pat.BEADS) both(b.ar, b.en);
const ball = await imp('ball/sim.js');
for (const s of ball.SPOTS) both(ball.sentence(s.id, false), ball.sentence(s.id, true));

// the four games built last (Arabic only: the owner asked for the games in Arabic)
const letters = await imp('letters/sim.js');
for (const l of letters.LETTERS) { add(letters.question(l), 'ar'); add(letters.reward(l), 'ar'); }
const counting = await imp('counting/sim.js');
for (let n = 1; n <= 10; n++) add(counting.askText(n), 'ar');
add(counting.COUNT_Q, 'ar');
const shapes = await imp('shapes/sim.js');
for (const sh of shapes.SHAPES) {
  add(shapes.question(sh, null), 'ar');
  add(shapes.reward(sh, null), 'ar');
  for (const c of shapes.COLORS) { add(shapes.question(sh, c), 'ar'); add(shapes.reward(sh, c), 'ar'); }
}
const animals = await imp('animals/sim.js');
for (const a of animals.ANIMALS) { add(animals.question(a), 'ar'); add(animals.reward(a), 'ar'); }

// the learning world's levels: words, first letter, numbers, order of the alphabet, habits (Mama and Baba), encouragements
const lv = await imp('letters/levels.js');
for (const l of letters.LETTERS) { add(lv.wordQuestion(l), 'ar'); add(lv.firstQuestion(l), 'ar'); }
for (const id of lv.ALPHABET.slice(0, -1)) add(lv.nextQuestion(letters.letterById(id)), 'ar');
const numbersMod = await imp('letters/numbers.js');
for (const q of numbersMod.allNumberSentences()) add(q, 'ar'); // finds 0-100, after, before, bigger, smaller
for (const w of lv.WORD_ITEMS) { add(lv.wordQ(w), 'ar'); add(lv.firstQ(w), 'ar'); add(lv.wordReward(w), 'ar'); }
for (const w of lv.WORD_ITEMS) if (w.say) add(w.say, 'ar'); // the word alone: said while the sentence has no clip
for (const tab of Object.values(lv.PICKS)) for (const it of tab.items) if (it.word) add(it.word, 'ar');
for (const hb of lv.HABITS) add(hb.text, 'ar');
for (const tab of Object.values(lv.PICKS)) for (const it of tab.items) add(tab.prompt(it), 'ar');
const colorsMod = await imp('letters/colors.js');
for (const q of colorsMod.allColorSentences()) add(q, 'ar'); // 25 colours + the things of a colour
for (const q of lv.allHarakaSentences()) add(q, 'ar'); // letters with a vowel mark (28 x 3)
for (const q of animals.allAnimalExtraSentences()) add(q, 'ar'); // who says it, where it lives
for (const q of lv.allFormSentences()) add(q, 'ar'); // the forms of a letter
for (const q of ['كام موزة؟', 'كام برتقالة؟', 'كام فراولة؟', 'كام كمثرى؟']) add(q, 'ar'); // counting with other fruits
const timeMod = await imp('letters/time_level.js');
for (const q of timeMod.allTimeSentences()) add(q, 'ar'); // days and seasons level
const clockMod = await imp('letters/clock_level.js');
for (let h = 1; h <= 12; h++) add(clockMod.clockQ(h), 'ar'); // the clock level
for (let h = 1; h <= 12; h++) add(clockMod.halfQ(h), 'ar'); // half past
for (let h = 1; h <= 12; h++) { add(clockMod.quarterQ(h), 'ar'); add(clockMod.toQuarterQ(h), 'ar'); } // quarter past and quarter to
const sylMod = await imp('letters/syllable_level.js');
for (const s of sylMod.allSyllables()) add(s, 'ar'); // long vowels and tanween (Instinct's phonics recordings)
const moneyMod = await imp('letters/money_level.js');
for (const n of moneyMod.NOTES) add(n.q, 'ar'); // money
for (let k = 1; k <= 10; k++) add(moneyMod.doubleQ(k), 'ar'); // twice a number
await imp('letters/topic_use_more.js');
const topicUseMod = await imp('letters/topic_use.js');
for (const q of topicUseMod.allTopicUseSentences()) add(q, 'ar'); // topic levels: what a thing is for
for (const q of topicUseMod.allTopicExtraWords()) add(q, 'ar'); // topic levels: «فين ...؟» of the extra pictures (their facts need them)
for (const q of [lv.MISSING_Q, lv.MEMORY_Q]) add(q, 'ar'); // the missing letter and the memory pairs (2026-12-25)
for (const q of lv.allBankSentences()) add(q, 'ar'); // extra questions of every level (counting, colours, letters with marks, the rainbow...)
const habitsMore = await imp('letters/habits_more.js');
for (const h of habitsMore.HABITS_MORE) add(h.text, 'ar'); // more habits
const extrasMod = await imp('letters/extras.js');
for (const q of extrasMod.allExtraSentences(colorsMod.colorOf)) add(q, 'ar'); // total fruit, the letter before, mixing colours, fruit or vegetable, where a vehicle goes
const shapesAll = await imp('letters/shapes_all.js');
for (const q of shapesAll.allShapeSentences()) add(q, 'ar'); // 20 shapes: names, colours, sides
for (const c of [...lv.CHEERS_M, ...lv.CHEERS_F]) add(c, 'ar');
// English with Rehlaty: after the praise the child hears the Arabic word of what he answered (src/english/words.json `ar`; numbers by their Egyptian word)
{
  const words = JSON.parse(readFileSync(join(SRC, 'english', 'words.json'), 'utf8'));
  const numMod = await imp('letters/numbers.js');
  for (const w of words) { if (w.ar) add(w.ar, 'ar'); else if (w.n != null) add(numMod.numberWord(w.n), 'ar'); }
}

// Never drop a saved sentence: it may have a recording, and other builders add to this list too (the English, German,
// French and Italian worlds, the new word sections).
const SAVED = join(ROOT, 'assets', 'games', 'learn_voice', 'lines.json');
if (existsSync(SAVED)) for (const l of JSON.parse(readFileSync(SAVED, 'utf8'))) if (!lines.has(`${l.lang}/${l.id}`)) lines.set(`${l.lang}/${l.id}`, l);
const all0 = [...lines.values()];
const all = all0.sort((a, b) => a.lang.localeCompare(b.lang) || a.text.localeCompare(b.text));
const out = join(ROOT, 'assets', 'games', 'learn_voice');
if (process.argv.includes('--check')) {
  // is the saved list current? (used by the tests: a new word in a game must be added to the list, then given a voice)
  const saved = existsSync(join(out, 'lines.json')) ? readFileSync(join(out, 'lines.json'), 'utf8') : '';
  if (saved !== JSON.stringify(all, null, 1) + String.fromCharCode(10)) { console.error('lines.json is out of date: run node tools/game_voice/lines.mjs'); process.exit(1); }
  console.log(`lines.json is current (${all.length} sentences)`);
  process.exit(0);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'lines.json'), JSON.stringify(all, null, 1) + '\n');
writeFileSync(join(ROOT, 'docs', 'GAME_VOICE_LINES.csv'), '\ufeffid,language,file,text\n' + all.map((l) => `${l.id},${l.lang},${l.lang}/${l.id}.mp3,"${l.text.replace(/"/g, '""')}"`).join('\n') + '\n');
const chars = (lang) => all.filter((l) => l.lang === lang).reduce((s, l) => s + l.text.length, 0);
console.log(`${all.filter((l) => l.lang === 'ar').length} Arabic lines (${chars('ar')} characters), ${all.filter((l) => l.lang === 'en').length} English lines (${chars('en')} characters)`);
