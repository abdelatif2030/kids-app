// The Arabic-letter pronunciation written under translations (owner 2026-12-27).
import test from 'node:test';
import assert from 'node:assert/strict';
import { sayInArabic, pinyinToArabic } from '../src/dict/translit.js';

test('Italian, French and German words are written the way they are said', () => {
  assert.equal(sayInArabic('grazie', 'it'), 'جراتسييه');
  assert.equal(sayInArabic('bonjour', 'fr'), 'بونچور');
  assert.equal(sayInArabic('merci beaucoup', 'fr'), 'ميرسي بوكو');
  assert.equal(sayInArabic('Buch', 'de'), 'بوخ');
});

test('Chinese uses the pinyin of the entry, or of the characters the dictionary teaches', () => {
  assert.equal(pinyinToArabic('nǐ hǎo'), 'ني هاو');
  const dict = { words: [['', '', '', '', '', '我', 'wǒ'], ['', '', '', '', '', '饿了', 'è le']] };
  assert.equal(sayInArabic('我饿了。', 'zh', '', dict), 'وو إه له');
  assert.equal(sayInArabic('我龘', 'zh', '', dict), '', 'an unknown character: no half sentence');
});

test('nothing is written for Arabic, an unknown English word or empty text', () => {
  assert.equal(sayInArabic('hello', 'ar'), '');
  assert.equal(sayInArabic('hello qwxz', 'en'), '');
  assert.equal(sayInArabic('', 'it'), '');
});

test('English comes from the word list, which covers every word of the dictionary and the ready sentences', async () => {
  assert.equal(sayInArabic('I am hungry.', 'en'), 'آي آم هَنجري');
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  global.window = {};
  for (const f of ['dict_words', 'dict_sentences']) require(`../../../assets/games/learn_voice/${f}.js`);
  const d = window.__learnDict;
  const texts = [...d.words, ...d.core, ...d.phrases].flatMap((r) => [r[1], r[8]]).concat(window.__learnSentences.map((r) => r[1]));
  const missing = texts.filter((t) => t && /[a-z]/i.test(t) && !sayInArabic(t, 'en'));
  assert.deepEqual(missing.slice(0, 10), [], `${missing.length} without a line`);
});

test('every word, sentence and situation line of the learning worlds has a pronunciation', async () => {
  const fs = await import('node:fs');
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const rowsOf = (dir) => { const d = require(`../src/${dir}/words.json`); return Array.isArray(d) ? d : Object.values(d).find(Array.isArray); };
  const texts = [];
  for (const [dir, lang] of [['english', 'en'], ['german', 'de'], ['french', 'fr'], ['italian', 'it'], ['chinese', 'zh']]) for (const e of rowsOf(dir)) texts.push([lang, e.w, e.py], [lang, e.s]);
  for (const f of fs.readdirSync(new URL('../src/situations/', import.meta.url)).filter((x) => x.endsWith('.json'))) {
    const lang = f.slice(-7, -5);
    const d = require(`../src/situations/${f}`);
    for (const x of [d, ...(d.dialogues || [])]) texts.push([lang, x.title]);
    for (const x of d.phrases || []) texts.push([lang, x.text]);
    for (const x of (d.dialogues || []).flatMap((y) => y.lines || [])) texts.push([lang, x.text]);
  }
  const missing = texts.filter(([lang, t, py]) => t && /[a-zà-ÿ\u3400-\u9fff]/i.test(t) && !sayInArabic(t, lang, py));
  assert.deepEqual(missing.slice(0, 10).map(([l, t]) => `${l}: ${t}`), [], `${missing.length} without a line`);
});
