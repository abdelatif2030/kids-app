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
