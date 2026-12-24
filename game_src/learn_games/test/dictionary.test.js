// «القاموس» (owner 2026-12-24): the search works in both directions (Arabic ↔ the language), with the ways a child writes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normAr, normLatin, indexEntry, search, findSentences, wordByWord } from '../src/dict/search.js';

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

test('a typed sentence: the ready translation when there is one, else the words one by one', () => {
  const pairs = [{ ar: 'أنا عاوز أطير.', text: 'I want to fly.' }, { ar: 'القطة نايمة.', text: 'The cat is sleeping.' }];
  assert.deepEqual(findSentences(pairs, 'انا عاوز اطير').map((p) => [p.text, p.exact]), [['I want to fly.', true]]);
  assert.equal(findSentences(pairs, 'I want to fly')[0].ar, 'أنا عاوز أطير.');
  assert.deepEqual(findSentences(pairs, 'قطة'), []);
  const parts = wordByWord(E, 'والقطة في شارع');
  assert.deepEqual(parts.map((p) => [p.typed, p.entry && p.entry.text]), [['والقطة', 'cat'], ['في', null], ['شارع', 'Straße']]);
  assert.equal(wordByWord(E, 'ice cream cat')[0].entry.text, 'ice cream');
});
