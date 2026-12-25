// Mechanical translation mistakes found by proofreading (2026-12-25): they must not come back when the word data is rebuilt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const json = (p) => JSON.parse(read(p));
const assetGlobal = (file, name) => { const w = {}; new Function('window', read(`../../../assets/games/learn_voice/${file}`))(w); return w[name]; };

const fixes = json('../../../tools/learn_words/sentence_fixes.json');
const extra = assetGlobal('extra_words.js', '__learnExtraWords');
const examples = Object.values(assetGlobal('examples.js', '__learnExamples')).flat();
const more = json('../src/english/more_rows.json');

// every sentence a child can get, per language
const sentences = {};
for (const [lang, dir] of [['en', 'english'], ['de', 'german'], ['fr', 'french'], ['it', 'italian']]) {
  sentences[lang] = [...json(`../src/${dir}/words.json`), ...more[lang], ...extra[lang]].map((r) => r.s).concat(examples.map((e) => e[lang])).filter(Boolean);
}

test('no corrected sentence is back', () => {
  const back = [];
  for (const [lang, list] of Object.entries(sentences)) for (const s of list) if (fixes[lang]?.[s]) back.push(`${lang}: ${s}`);
  assert.deepEqual(back, []);
});

test('German, French and English grammar slips', () => {
  const rules = {
    de: [/\bist ein (?!orange |beige )[a-zäöü]+e [A-ZÄÖÜ]/, /^Das sind das /, /^Das ist die \S+schmerzen/], // «ein blaue», «das sind das»
    // no elision: «le orange», «de argent» (words with a silent-less h such as «le hibou» are right and are not matched)
    fr: [/(^|\s)(le|la|de|je|ne) [aàâeéèêiîoôuû]/i, /^C'est les /, /^Ce sont l[ea] /],
    en: [/^This is an? (north|south|east|west|leaves|seeds|headphones|scissors|crayons)\b/i],
  };
  const bad = [];
  for (const [lang, list] of Object.entries(rules)) for (const s of sentences[lang]) if (list.some((r) => r.test(s))) bad.push(`${lang}: ${s}`);
  assert.deepEqual([...new Set(bad)], []);
});

test('Arabic idafa names take «ال» once, and no word a child could mistake', () => {
  const odd = new Set(['سحلية الكبيرة', 'ديناصور المفترس', 'ديناصور الطويل']); // adjective phrases written without the first «ال»
  for (const w of json('../src/letters/words_1225.json')) {
    const second = w.word.split(' ')[1];
    // «حديقة الحيوان» is already definite: adding «ال» to the first word gives «الحديقة الحيوان»
    if (second && second.startsWith('ال') && !odd.has(w.word)) assert.notEqual(w.the, `ال${w.word}`, `«${w.the}» for «${w.word}»`);
  }
  assert.ok(!read('../src/animals/sim.js').includes('حشيش'));
  assert.ok(!examples.some((e) => e.ar.includes('حشيش')));
});

test('Chinese has no doubled 很', () => {
  assert.ok(!read('../../../tools/dictionary/sentences.json').includes('很很'));
  assert.ok(!read('../src/chinese/words.json').includes('很很'));
});
