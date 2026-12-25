// Builds game_src/learn_games/src/letters/words_1225.json from words_1225.txt (hand-written: which picture, age, topic, vowel
// marks) and the recorded word clips. The word shown and said is exactly the text of its existing recording; a line whose picture
// has no recorded word, or whose vowel-marked form is another word, stops the build.
// Usage: node tools/learn_words/make_words.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = path.join(ROOT, 'game_src/learn_games/src');
const imp = (p) => import(pathToFileURL(path.join(SRC, p)).href);
const { clipId } = await imp('kit/voice.js');
const { LETTERS } = await imp('letters/sim.js');

const w = {};
for (const f of ['extra_words.js', 'manifest.js']) vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/games/learn_voice', f), 'utf8'), { window: w });
const HAVE = new Set(w.__learnVoice.ar);
const recorded = (t) => HAVE.has(clipId(t, 'ar'));

// every Arabic name a picture already has in the data
const names = new Map();
const addName = (thing, ar) => { if (thing && ar) { if (!names.has(thing)) names.set(thing, []); names.get(thing).push(ar); } };
for (const rows of Object.values(w.__learnExtraWords)) for (const e of rows) addName(e.thing, e.ar);
const sort = await imp('sort/sim.js');
for (const [thing, v] of Object.entries(sort.WORDS)) addName(thing, v[0]);
for (const l of ['english', 'german', 'french']) for (const e of JSON.parse(fs.readFileSync(path.join(SRC, l, 'words.json'), 'utf8'))) addName(e.thing, e.ar);

const bare = (t) => (t.startsWith('ال') && t.length > 4 ? t.slice(2) : t);
const strip = (t) => t.replace(/[ً-ْٰ]/g, '').replace(/[أإآ]/g, 'ا');
const SUN = 'تثدذرزسشصضطظلن';
/** «ال» in front of a vowel-marked word (a sun letter doubles). */
export const withAl = (wd) => (SUN.includes(wd[0]) && wd[1] !== 'ْ' ? `ال${wd[0]}ّ${wd.slice(1).replace(/^ّ/, '')}` : `ال${wd}`);

const CODE = { ا: 'alef', أ: 'alef', إ: 'alef', آ: 'alef' };
for (const l of LETTERS) CODE[l.ch] = l.id;

const out = [];
const errors = [];
const MORE = JSON.parse(fs.readFileSync(path.join(SRC, 'letters/more_words.json'), 'utf8'));
const seenWord = new Set([...MORE.map((x) => x.word), ...LETTERS.map((x) => x.word)]);
const seenThing = new Set([...MORE.map((x) => x.thing), ...LETTERS.map((x) => x.thing)]);
const skipped = [];
for (const line of fs.readFileSync(path.join(ROOT, 'tools/learn_words/words_1225.txt'), 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  const [thing, age, topic, wd, theGiven, thedGiven] = line.trim().split('|');
  const all = [...new Set(names.get(thing) || [])];
  // a noun and its adjective («ديناصور مفترس») may be recorded only in the definite form («الديناصور المفترس»): that clip is said,
  // and the indefinite form is written («إيه الحرف الأول في كلمة ديناصور مفترس؟», never «ديناصور المفترس»)
  const own = all.find((t) => recorded(t) && strip(bare(t)) === strip(wd)) || all.find((t) => recorded(t) && strip(t) === strip(wd));
  const definite = !own && theGiven && recorded(theGiven) && strip(theGiven.split(' ').map(bare).join(' ')) === strip(wd);
  const say = own || (definite ? theGiven : undefined);
  if (!say) { errors.push(`${thing}: no recorded word «${strip(wd)}» (has: ${all.join(' / ')})`); continue; }
  const word = definite ? wd.replace(/[ً-ْٰ]/g, '') : strip(say) === strip(wd) ? say : bare(say);
  const the = theGiven || `ال${word}`;
  const thed = thedGiven || withAl(wd);
  if (!fs.existsSync(path.join(ROOT, 'assets/games/art', `${thing}.webp`))) errors.push(`${thing}: no picture`);
  const letter = CODE[word[0]];
  if (!letter) errors.push(`${thing}: no letter for ${word}`);
  if (seenWord.has(word) || seenThing.has(thing)) { skipped.push(`${thing} ${word}`); continue; }
  // the vowel-marked forms must read the same as the written ones, and «the» must be a form of the word (a test checks it too)
  const norm = (x) => x.replace(/[ً-ْٰ]/g, '').replace(/ة/g, 'ه').replace(/[أإآ]/g, 'ا').replace(/ذ/g, 'د').replace(/ث/g, 'ت');
  if (norm(wd) !== norm(word)) errors.push(`${thing}: ${wd} is not «${word}»`);
  if (norm(thed) !== norm(the)) errors.push(`${thing}: ${thed} is not «${the}»`);
  if (!(word.startsWith(the.replace(/^ال/, '').split(' ')[0]) || the.includes(word.split(' ')[0]))) errors.push(`${thing}: «${the}» / «${word}»`);
  seenWord.add(word);
  seenThing.add(thing);
  out.push({ id: thing, thing, letter, word, wd, the, thed, say, age: Number(age), topic });
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(SRC, 'letters/words_1225.json'), `[\n${out.map((x) => JSON.stringify(x)).join(',\n')}\n]\n`);
console.log(`${out.length} words; already there: ${skipped.join(', ')}`);
const per = {};
for (const x of out) per[x.letter] = (per[x.letter] || 0) + 1;
console.log(Object.entries(per).map(([k, v]) => `${k}${v}`).join(' '));
