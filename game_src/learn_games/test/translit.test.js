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

test('nothing is written for Arabic, English or empty text', () => {
  for (const lang of ['ar', 'en']) assert.equal(sayInArabic('hello', lang), '');
  assert.equal(sayInArabic('', 'it'), '');
});
