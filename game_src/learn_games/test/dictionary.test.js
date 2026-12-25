// «القاموس» (owner 2026-12-24): the search works in both directions (Arabic ↔ the language), with the ways a child writes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normAr, normLatin, indexEntry, search, searchHits, findSentences } from '../src/dict/search.js';

const E = [
  { text: 'cat', ar: 'القطة' }, { text: 'catfish', ar: 'سمكة القرموط' }, { text: 'die Katze', ar: 'القطة' },
  { text: 'Straße', ar: 'شارع' }, { text: "l'éléphant", ar: 'الفيل' }, { text: '猫', ar: 'القطة', py: 'māo' }, { text: 'ice cream', ar: 'آيس كريم' },
].map(indexEntry);
const texts = (q) => search(E, q).map((e) => e.text);

test('Arabic is matched without tashkeel, «ال» or hamza shapes', () => {
  assert.equal(normAr('الأَرْنَب'), 'ارنب');
  assert.equal(normAr('قِطَّة'), 'قطه');
  assert.ok(texts('قطه').includes('cat'));
  assert.ok(texts('القطة').includes('die Katze'));
  assert.ok(texts('ايس').includes('ice cream'));
});

test('the language side: no article, no accents, ß = ss, pinyin without tones', () => {
  assert.equal(normLatin('die Katze'), 'katze');
  assert.equal(normLatin("l'éléphant"), 'elephant');
  assert.deepEqual(texts('katze'), ['die Katze']);
  assert.deepEqual(texts('strasse'), ['Straße']);
  assert.deepEqual(texts('elephant'), ["l'éléphant"]);
  assert.deepEqual(texts('mao'), ['猫']);
  assert.deepEqual(texts('猫'), ['猫']);
  assert.equal(texts('cream')[0], 'ice cream');
});

test('the best match comes first and nothing typed finds nothing', () => {
  assert.deepEqual(texts('cat').slice(0, 2), ['cat', 'catfish']);
  assert.deepEqual(texts('  '), []);
  assert.deepEqual(texts('zzz'), []);
});

// ---- audit 2026-12-25: every direction ----

const L = [
  { text: 'cat', ar: 'القطة', alt: { de: 'die Katze', fr: 'le chat', it: 'il gatto', zh: '猫' }, py: 'māo' },
  { text: 'mouse', ar: 'الفار', alt: { de: 'die Maus' } }, { text: 'foot', ar: 'رجل' }, { text: 'ice cream', ar: 'آيس كريم' },
  { text: 'ball', ar: 'كورة' }, { text: 'to fly', ar: 'يطير' }, { text: 'colours', ar: 'ألوان' }, { text: 'green', ar: 'أخضر', alt: { zh: '绿色' }, py: 'lǜ sè' },
  { text: "aujourd'hui", ar: 'النهارده' }, { text: "l'œuf", ar: 'بيضة' }, { text: 'arc-en-ciel', ar: 'قوس قزح' }, { text: 'cheval', ar: 'الحصان' },
  { text: 'gatto', ar: 'قط' }, { text: 'der Apfel', ar: 'تفاحة', alt: { zh: '苹果', en: 'apple', fr: 'la pomme' } }, { text: 'you (to a girl)', ar: 'إنتي' },
].map(indexEntry);
const found = (q) => search(L, q).map((e) => e.text);
const first = (q) => found(q)[0];

test('plurals, verb forms and Standard Arabic words find the word', () => {
  for (const [q, want] of [['cats', 'cat'], ['mice', 'mouse'], ['feet', 'foot'], ['flying', 'to fly'], ['chevaux', 'cheval'], ['gatti', 'gatto'], ['Aepfel', 'der Apfel'],
    ['قطط', 'cat'], ['القطط', 'cat'], ['بالكورة', 'ball'], ['أطير', 'to fly'], ['بيطير', 'to fly'], ['حصان', 'cheval']]) assert.equal(first(q), want, q);
});

test('punctuation, spaces, hyphens, apostrophes and ligatures do not matter', () => {
  for (const [q, want] of [['Cat?', 'cat'], ['icecream', 'ice cream'], ['ice-cream', 'ice cream'], ['aujourdhui', "aujourd'hui"], ['oeuf', "l'œuf"],
    ['arc en ciel', 'arc-en-ciel'], ['you', 'you (to a girl)'], ['苹果。', 'der Apfel']]) assert.equal(first(q), want, q);
  assert.ok(found('الو').includes('colours'), 'a half typed «ألوان»');
});

test('a word typed in any language finds the word of the section', () => {
  for (const [q, want] of [['Katze', 'cat'], ['le chat', 'cat'], ['gatto', 'gatto'], ['猫', 'cat'], ['mao', 'cat'], ['mao1', 'cat'], ['lv se', 'green'],
    ['lvse', 'green'], ['apple', 'der Apfel'], ['pomme', 'der Apfel']]) assert.equal(first(q), want, q);
  assert.equal(searchHits(L, 'Katze')[0].via, 'de');
  assert.equal(searchHits(L, 'cat')[0].via, 'own');
  assert.ok(found('gatto').includes('cat'), 'the section word first, the other language after it');
});

test('Chinese ready sentences are matched without spaces', () => {
  const pairs = [{ ar: 'أنا عايز مية.', text: '我要水。' }];
  assert.equal(findSentences(pairs, '我要水')[0].exact, true);
});

test('the language of a typed sentence is told apart', async () => {
  const { detect, route } = await import('../src/dict/translate/translator.js');
  for (const [text, hint, want] of [['Ich habe eine Katze', 'en', 'de'], ['Where is the cat', 'de', 'en'], ["J'ai un petit chat", 'en', 'fr'], ['Ho un gatto', 'fr', 'it'],
    ['Il gatto dorme', 'en', 'it'], ['Vorrei un gelato', 'en', 'it'], ['buongiorno a tutti', 'en', 'it'], ['guten morgen', 'en', 'de'], ['أنا عاوز أطير', 'de', 'ar'], ['我有一只小猫', 'en', 'zh']]) {
    assert.equal(detect(text, hint), want, text);
  }
  const all = ['ar', 'en', 'de', 'fr', 'it', 'zh'];
  for (const a of all) for (const b of all) if (a !== b) assert.ok(route(a, b).length >= 1 && route(a, b).length <= 2, `${a}-${b}`);
});
