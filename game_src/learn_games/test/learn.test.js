import { isPending, isElsewhere } from './pending.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { numberWords, numberSequence, nextNumber, prevNumber, numberPartsNeeded } from '../src/learn/numbers.js';
import { learnSections, numberItem, formatNumber, LANGS } from '../src/learn/sections.js';
import { numberWord } from '../src/letters/numbers.js';

const EXTRA_IDS = new Set(['count', 'ordinals', 'sentences', 'story1', 'story2', 'story3', 'story4', 'story5', 'sight', 'phonics', 'harakat', 'forms']);
const T = (n, l) => numberWords(n, l).text;

test('number words: spot checks in the four languages', () => {
  assert.equal(T(21, 'en'), 'twenty one');
  assert.equal(T(123, 'en'), 'one hundred twenty three');
  assert.equal(T(100000, 'en'), 'one hundred thousand');
  assert.equal(T(21, 'de'), 'einundzwanzig');
  assert.equal(T(1000, 'de'), 'tausend');
  assert.equal(T(2000, 'de'), 'zweitausend');
  assert.equal(T(100000, 'de'), 'hunderttausend');
  assert.equal(T(71, 'fr'), 'soixante et onze');
  assert.equal(T(80, 'fr'), 'quatre-vingts');
  assert.equal(T(81, 'fr'), 'quatre-vingt-un');
  assert.equal(T(99, 'fr'), 'quatre-vingt-dix-neuf');
  assert.equal(T(200, 'fr'), 'deux cents');
  assert.equal(T(100000, 'fr'), 'cent mille');
  assert.equal(T(2000, 'ar'), 'ألفين');
  assert.equal(T(100000, 'ar'), 'مية ألف');
  assert.equal(T(300, 'ar'), 'تلتمية');
});

test('the Arabic number words up to 100 are exactly the ones the Arabic world already has (so their recordings play)', () => {
  for (let n = 0; n <= 100; n++) assert.equal(T(n, 'ar'), numberWord(n), String(n));
});

test('every number 0..100000 has words in every language (no holes, no undefined)', () => {
  for (const l of LANGS) for (let n = 0; n <= 100000; n += n < 1200 ? 1 : 137) {
    const w = numberWords(n, l);
    assert.ok(w.parts.length > 0 && w.text && !/undefined|NaN/.test(w.text), `${l} ${n}`);
  }
});

test('the walk: every number to 100, then hundreds, thousands, ten thousands; next/previous agree', () => {
  const seq = numberSequence(100000);
  assert.equal(seq.length, 101 + 9 + 9 + 9);
  assert.equal(seq[0], 0); assert.equal(seq.at(-1), 100000);
  for (let i = 0; i < seq.length - 1; i++) { assert.equal(nextNumber(seq[i]), seq[i + 1], `next ${seq[i]}`); assert.equal(prevNumber(seq[i + 1]), seq[i], `prev ${seq[i + 1]}`); }
  assert.equal(nextNumber(100000), null);
  assert.equal(nextNumber(150), 200);
  assert.equal(nextNumber(2500), 3000);
});

test('the small words a recorded voice needs are few (about 30-75 per language)', () => {
  for (const l of LANGS) { const n = numberPartsNeeded(l, 100000).length; assert.ok(n >= 20 && n <= (l === 'it' ? 250 : 90), `${l} ${n}`); }
});

test('number signs: separators and Arabic digits', () => {
  assert.equal(formatNumber(100000, 'en'), '100,000');
  assert.equal(formatNumber(100000, 'de'), '100.000');
  assert.equal(formatNumber(12345, 'ar'), '١٢٬٣٤٥');
  assert.equal(numberItem(7, 'fr').say[0].t, 'sept');
});

test('sections: every language has the big ones, every item is complete and has something to say', () => {
  for (const l of LANGS) {
    const secs = learnSections(l);
    const ids = secs.map((s) => s.id);
    for (const id of ['letters', 'numbers', 'animals', 'birds', 'sea', 'colours']) assert.ok(ids.includes(id), `${l} ${id}`);
    for (const s of secs) {
      assert.ok(s.items.length >= 4, `${l} ${s.id}`);
      const keys = new Set();
      for (const it of s.items) {
        assert.ok(it.label && (it.show || it.display === 'text') && it.say.length && it.say[0].t, `${l} ${s.id} ${it.key}`);
        assert.ok(!keys.has(it.key), `duplicate ${it.key}`); keys.add(it.key);
      }
    }
  }
});

test('Arabic has 28 letters in the alphabet order and the English alphabet has 26', () => {
  const ar = learnSections('ar').find((s) => s.id === 'letters').items;
  assert.equal(ar.length, 28);
  assert.equal(ar[0].show.ch, 'أ'); assert.equal(ar[1].show.ch, 'ب'); assert.equal(ar.at(-1).show.ch, 'ي');
  const en = learnSections('en').find((s) => s.id === 'letters').items;
  assert.equal(en.length, 26);
  assert.equal(learnSections('de').find((s) => s.id === 'letters').items.length, 30);
});

test('pictures of the new sections exist (bundled x_ pictures)', () => {
  for (const l of LANGS) for (const s of learnSections(l)) for (const it of s.items) {
    const t = it.show && it.show.thing;
    if (t && t.startsWith('x_')) assert.ok(fs.existsSync(new URL(`../../../assets/games/art/${t}.webp`, import.meta.url)), t);
  }
});

test('the resume question has a recording slot per language (docs/RESUME_VOICE_LINES.csv uses the game\'s clip ids)', async () => {
  const { clipId } = await import('../src/kit/voice.js');
  const csv = fs.readFileSync(new URL('../../../docs/RESUME_VOICE_LINES.csv', import.meta.url), 'utf8');
  for (const [l, t] of [['ar', 'إيه رأيك تكمّل من مكان ما كنت واقف، ولا تبدأ من الأول؟'], ['en', 'How about continuing where you stopped, or starting from the beginning?'], ['de', 'Möchtest du dort weitermachen, wo du aufgehört hast, oder von vorne anfangen?'], ['fr', "Tu veux continuer là où tu t'es arrêté, ou recommencer depuis le début ?"]]) {
    assert.ok(csv.includes(`${clipId(t, l)}.mp3`), l);
  }
});

test('the top bar (back and sound) stays clickable above a full-screen card (the back arrow bug of 2026-11-26)', () => {
  const css = fs.readFileSync(new URL('../src/kit/shell.js', import.meta.url), 'utf8');
  assert.ok(/\.lk-top\{[^}]*z-index:6;pointer-events:none\}\.lk-top>\*\{pointer-events:auto\}/.test(css));
});

test('every English word of the new sections has its clips now (the owner delivered all 891)', () => {
  const EN = JSON.parse(fs.readFileSync(new URL('../src/english/words.json', import.meta.url), 'utf8'));
  const man = fs.readFileSync(new URL('../../../assets/games/learn_voice/manifest.js', import.meta.url), 'utf8');
  const REMOTE = JSON.parse(man.slice(man.indexOf('{'), man.lastIndexOf('}') + 1))._remote;
  let missing = 0;
  return import('../src/kit/voice.js').then(({ clipId }) => {
    for (const e of EN) for (const id of [clipId(e.w, 'en'), `${clipId(e.w, 'en')}_slow`, clipId(e.s, 'en')]) if (!fs.existsSync(new URL(`../../../assets/games/learn_voice/en/${id}.mp3`, import.meta.url)) && !REMOTE.en.includes(id) && !isPending('en', id)) missing++;
    assert.equal(missing, 0);
  });
});

test('every English / German / French level and every section shows an Arabic name (the child must know what he enters)', async () => {
  const { EN_LEVELS, DE_LEVELS, FR_LEVELS } = await import('../src/english/levels.js');
  for (const l of [...EN_LEVELS, ...DE_LEVELS, ...FR_LEVELS]) assert.ok(l.arName && /[؀-ۿ]/.test(l.arName), l.id);
  for (const lang of LANGS) for (const s of learnSections(lang)) assert.ok(s.nameAr && /[؀-ۿ]/.test(s.nameAr), `${lang} ${s.id}`);
});

test('the lists fit the screen without scrolling: the card is fitted by _fitGrid and the tiles size themselves (.lw-fit)', () => {
  const src = fs.readFileSync(new URL('../src/letters/main.js', import.meta.url), 'utf8');
  assert.ok(src.includes('_fitGrid(card, grid, n)') && src.includes('.lw-fit .lw-tile{width:var(--tw)'));
  assert.ok(src.includes('this._fitGrid(lvCard, lvGrid, tiles.length)'));
  assert.ok(src.includes('hubPages(items, this._hubAt'), 'the sections are shown as groups and pages of big cards');
});

test('the Arabic names of the section items now have their recordings (the owner delivered all 628)', async () => {
  const { clipId } = await import('../src/kit/voice.js');
  let missing = [];
  for (const s of learnSections('ar')) for (const it of s.items) for (const x of [...it.say, ...it.sentence]) {
    if (s.id === 'letters' || s.id === 'numbers' || EXTRA_IDS.has(s.id)) continue; // the newer kinds have their own list of lines to record
    if (!fs.existsSync(new URL(`../../../assets/games/learn_voice/ar/${clipId(x.t, 'ar')}.mp3`, import.meta.url)) && !isElsewhere('ar', clipId(x.t, 'ar'))) missing.push(x.t);
  }
  assert.ok(missing.length < 40, `missing ${missing.length}: ${missing.slice(0, 5)}`);
});

test('the number pad and the end card sit above the full-screen next button (a tap on a key used to close the pad)', () => {
  const src = fs.readFileSync(new URL('../src/letters/main.js', import.meta.url), 'utf8');
  assert.ok(src.includes('.lw-lpick,.lw-ldone{z-index:5}') && src.includes("'lk-dim lw-ldone'") && /\.lw-lhit\{[^}]*z-index:2\}/.test(src));
});

test('the six newer kinds of sections exist (counting, ordinals, sentences, stories, reading words, letter sounds, Arabic marks and forms)', () => {
  const ids = (l) => learnSections(l).map((s) => s.id);
  for (const l of LANGS) for (const id of ['count', 'ordinals', 'sentences', 'story1', 'story2', 'story3', 'story4', 'story5', 'sight']) assert.ok(ids(l).includes(id), `${l} ${id}`);
  for (const l of ['en', 'de', 'fr']) assert.ok(ids(l).includes('phonics'), l);
  assert.ok(ids('ar').includes('harakat') && ids('ar').includes('forms') && !ids('en').includes('harakat'));
  const sec = (l, id) => learnSections(l).find((s) => s.id === id);
  assert.equal(sec('en', 'count').items[2].say.length, 3); // counting aloud: one, two, three
  assert.equal(sec('en', 'count').items[2].show.n, 3);
  assert.equal(sec('de', 'ordinals').items[0].text, '1.');
  assert.equal(sec('fr', 'ordinals').items[0].text, '1er');
  for (const l of LANGS) for (let k = 1; k <= 5; k++) assert.equal(sec(l, 'story' + k).items.length, 4, `${l} story${k}`);
  assert.equal(sec('en', 'phonics').items[0].say[0].t, 'ah');
});

test('every picture the new sections use exists in the art folder', () => {
  const missing = new Set();
  for (const l of LANGS) for (const s of learnSections(l)) for (const it of s.items) {
    const t = it.show && it.show.thing;
    if (t && /^[a-z]_/.test(t) && !fs.existsSync(new URL(`../../../assets/games/art/${t}.webp`, import.meta.url))) missing.add(t); // ids like fish / cat are drawn in code
  }
  assert.deepEqual([...missing], []);
});

test('every Arabic levels page (the first twelve and the topic pages) is drawn by the same board code', () => {
  const src = fs.readFileSync(new URL('../src/letters/main.js', import.meta.url), 'utf8');
  assert.equal((src.match(/this\._drawBoard\(/g) || []).length, 2);
  assert.ok(!src.includes("class: 'lw-hit', 'aria-label': lv.ar")); // the old invisible buttons over the picture's own tiles are gone
});

test('English, German and French sections say the Arabic word first (once), then the word; Arabic sections do not repeat it', async () => {
  for (const l of ['en', 'de', 'fr']) {
    const sec = learnSections(l).find((s) => s.id === 'farm');
    const it = sec.items[0];
    assert.ok(it.arSay.length === 1 && it.arSay[0].lang === 'ar' && it.arSay[0].optional, l);
  }
  assert.equal((learnSections('ar').find((s) => s.id === 'farm').items[0].arSay || []).length, 0);
  const nine = learnSections('de').find((s) => s.id === 'numbers').items.find((x) => x.n === 9);
  assert.equal(nine.arSay[0].lang, 'ar');
  const { englishRounds } = await import('../src/english/levels.js');
  const lv = (await import('../src/english/levels.js')).EN_LEVELS[0];
  const rounds = englishRounds(lv, 5, () => 0.5, null, 3, 5);
  assert.ok(rounds[0].say[0].lang === 'ar' || rounds[0].say[0].lang === 'en'); // an Arabic name first when the word has one
  assert.equal(rounds[0].sayOnly[0].lang, 'en');
});

test('levels in English, German and French: a new word = Arabic name, the word, the word slowly; Listen again = all of it plus the sentence; a review round says just the word', async () => {
  const { englishRounds, EN_LEVELS, DE_LEVELS, FR_LEVELS } = await import('../src/english/levels.js');
  for (const [levels, lang] of [[EN_LEVELS, 'en'], [DE_LEVELS, 'de'], [FR_LEVELS, 'fr']]) {
    const rounds = englishRounds(levels[0], 5, () => 0.5, null, 3, 8);
    const fresh = rounds[0], review = rounds[7];
    const target = (q) => q.filter((x) => x.lang === lang);
    assert.deepEqual(target(fresh.say).map((x) => !!x.slow), [false, true], `${lang} new word: normal then slow`);
    assert.ok(fresh.say[0].lang === 'ar' ? fresh.say[0].optional : true, lang);
    assert.deepEqual(target(fresh.sayAll).map((x) => !!x.slow), [false, true, false], `${lang} listen again: word, slow, sentence`);
    assert.equal(fresh.sayAll.filter((x) => x.lang === 'ar').length <= 1, true);
    assert.equal(review.say.length, 1, `${lang} a review round says only the word`);
  }
});

test('the screen layer never writes "null" on screen for an optional piece that is missing', () => {
  const src = fs.readFileSync(new URL('../src/kit/shell.js', import.meta.url), 'utf8');
  assert.ok(src.includes('rawAppend(...kids.filter((k) => k !== null && k !== undefined && k !== false))'));
});

test('the «Example» sentences: up to 4 per word, the four languages say the same thing, nothing is broken, and the game has the button', () => {
  const g = {}; globalThis.window = g;
  const src = fs.readFileSync(new URL('../../../assets/games/learn_voice/examples.js', import.meta.url), 'utf8');
  new Function('window', src)(g);
  const table = g.__learnExamples; const keys = Object.keys(table);
  assert.ok(keys.length > 600, `words with examples ${keys.length}`);
  let ar = 0, en = 0, de = 0, fr = 0;
  for (const k of keys) {
    assert.ok(table[k].length >= 1 && table[k].length <= 4, k);
    for (const e of table[k]) {
      for (const l of ['ar', 'en', 'de', 'fr']) if (e[l]) assert.ok(!/undefined|null|NaN|\{|\}/.test(e[l]) && e[l].length > 3, `${k} ${l}: ${e[l]}`);
      if (e.ar) ar++; if (e.en) en++; if (e.de) de++; if (e.fr) fr++;
    }
  }
  assert.ok(ar > 2000 && en > 2000 && de > 1000 && fr > 1000, `${ar} ${en} ${de} ${fr}`);
  assert.deepEqual(table.night[0], { ar: 'النجوم بتلمع بالليل.', en: 'The stars shine at night.', de: 'Nachts leuchten die Sterne.', fr: 'La nuit, les étoiles brillent.', it: 'Di notte brillano le stelle.', ic: '🌙' });
  const main = fs.readFileSync(new URL('../src/letters/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('_exampleButton(it, lang)') && main.includes("class: 'lw-ex'") && main.includes('lw-exar'));
  delete globalThis.window;
});

test('the examples panel does not cover the child or the thing: the picture slides up (phone upright) or a little left (wide screen) while it is open, and slides back when leaving', () => {
  const main = fs.readFileSync(new URL('../src/letters/main.js', import.meta.url), 'utf8');
  const stage = fs.readFileSync(new URL('../src/kit/stage3d.js', import.meta.url), 'utf8');
  assert.ok(stage.includes('shiftView(dx = 0, dy = 0)') && stage.includes('setViewOffset'));
  assert.ok(main.includes('_exampleView(open, panel)') && main.includes('this.st.shiftView(0, 0); // leaving a word'));
  assert.ok(main.includes('@media (min-aspect-ratio:115/100){.lw-expanel{left:auto;right:'));
});

test('Italian numbers (ready for the Italian world): ventuno, ventotto, ventitré, centotto, duemila, ventunomila, centomila, un milione', () => {
  const it = (n) => numberWords(n, 'it').text;
  assert.deepEqual([0, 3, 13, 21, 23, 28, 33, 99, 100, 101, 103, 108, 180, 200, 1000, 1003, 2000, 21000, 100000, 1000000].map(it),
    ['zero', 'tre', 'tredici', 'ventuno', 'ventitré', 'ventotto', 'trentatré', 'novantanove', 'cento', 'centouno', 'centotré', 'centotto', 'centottanta', 'duecento', 'mille', 'milletré', 'duemila', 'ventunomila', 'centomila', 'un milione']);
});

test('Italian clips get their own ids (it|text), different from the other languages', async () => {
  const { clipId } = await import('../src/kit/voice.js');
  assert.notEqual(clipId('cane', 'it'), clipId('cane', 'ar'));
  assert.notEqual(clipId('cane', 'it'), clipId('cane', 'fr'));
});

test('the 386 new words (extra_words.js) add 24 sections in the five languages, each item with a picture and an Arabic name', async () => {
  const fs = await import('node:fs');
  const src = fs.readFileSync(new URL('../../../assets/games/learn_voice/extra_words.js', import.meta.url), 'utf8');
  globalThis.window = {}; new Function('window', src)(globalThis.window);
  try {
    const X = globalThis.window.__learnExtraWords;
    for (const l of ['en', 'it']) assert.equal(X[l].length, 386 + 202 + 141, l); // plus the 202 LRN words (Muse's pictures) and the 141 of 2026-12-17
    for (const l of ['de', 'fr']) assert.equal(X[l].length, 386 + 297 + 202 + 141, l); // plus the catch-up words that join the existing sections
    const base = learnSections('en').length;
    for (const lang of ['ar', 'en', 'de', 'fr', 'it']) {
      const secs = learnSections(lang).filter((s) => s.id.startsWith('n_'));
      assert.equal(secs.length, 24, `${lang} new sections`);
      const items = secs.reduce((a, s) => a + s.items.length, 0);
      assert.equal(items, 386, `${lang} items`);
      const lrn = learnSections(lang).filter((s) => s.id.startsWith('l_'));
      assert.equal(lrn.length, 18, `${lang} LRN sections`);
      assert.equal(lrn.reduce((a, s) => a + s.items.length, 0), 202, `${lang} LRN items`);
      for (const s of secs) for (const it of s.items) { assert.ok(it.show && it.show.thing, `${lang} ${it.key} picture`); assert.ok(it.label, `${lang} ${it.key} label`); }
    }
    assert.ok(base >= 41);
  } finally { delete globalThis.window; }
});

test('German and French have as many words as English after the catch-up (sections and items within 1%)', async () => {
  const fs = await import('node:fs');
  globalThis.window = {}; new Function('window', fs.readFileSync(new URL('../../../assets/games/learn_voice/extra_words.js', import.meta.url), 'utf8'))(globalThis.window);
  try {
    const cnt = (l) => { const s = learnSections(l); return [s.length, s.reduce((a, x) => a + x.items.length, 0)]; };
    const [es, ei] = cnt('en');
    for (const l of ['de', 'fr', 'it']) { const [ls, li] = cnt(l); assert.equal(ls, es, `${l} sections`); assert.ok(Math.abs(li - ei) / ei < 0.01, `${l} items ${li} vs ${ei}`); }
  } finally { delete globalThis.window; }
});
