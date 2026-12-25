// «القاموس» (2026-12-25): 300+ everyday words, typed in Egyptian Arabic and in every language, in every section: the right word comes FIRST.
// The words and accepted answers are in dict_everyday.txt; the hand-made rows that carry them are tools/dictionary/everyday.csv.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { concepts, run, ownLook } from './dict_harness.mjs';
import { indexEntry, searchHits, mergeHits } from '../src/dict/search.js';

const look = ownLook();

test('every everyday word comes first in every direction', () => {
  assert.ok(concepts.length >= 300, `${concepts.length} words`);
  const { total, fails } = run(look);
  assert.ok(total > 9000, `${total} queries`);
  assert.deepEqual(fails.slice(0, 20).map((f) => `${f.from}:${f.query} → ${f.section} = ${f.got}`), [], `${fails.length} of ${total} wrong`);
});

test('the reported case: «البرلمان» is das Parlament, before anything imported', () => {
  for (const q of ['البرلمان', 'برلمان', 'parliament']) assert.equal(look('de', q)[0].e.text, 'das Parlament', q);
});

test('the app\'s own word comes before an imported one that matches as well, and a better imported match before a worse own one', () => {
  const own = [indexEntry({ text: 'cat', ar: 'القطة' }), indexEntry({ text: 'parliamentarian', ar: 'برلماني' })];
  const big = [indexEntry({ text: 'cat', ar: 'هِرّ', big: {} }), indexEntry({ text: 'parliament', ar: 'برلمان', big: {} })];
  const first = (q) => mergeHits(searchHits(own, q), searchHits(big, q))[0].e;
  assert.equal(first('cat').ar, 'القطة');
  assert.equal(first('برلمان').text, 'parliament');
});

test('accents, hamza and pinyin only decide between equal words', () => {
  const list = ['sucré', 'sucre'].map((text) => indexEntry({ text, ar: 'x' }));
  assert.equal(searchHits(list, 'sucre')[0].e.text, 'sucre');
  assert.equal(searchHits(list, 'sucré')[0].e.text, 'sucré');
  const ar = [indexEntry({ text: 'baa', ar: 'مأمأ' }), indexEntry({ text: 'mum', ar: 'ماما' })];
  assert.equal(searchHits(ar, 'ماما')[0].e.text, 'mum');
  const py = [indexEntry({ text: 'slow', ar: 'بطيء', py: 'màn' }), indexEntry({ text: 'der Mann', ar: 'راجل', alt: { en: 'man' } })];
  assert.equal(searchHits(py, 'man')[0].e.text, 'der Mann');
});

test('ه typed for ة is put back before translating, only when certain', async () => {
  const { fixTaMarbuta } = await import('../src/dict/search.js');
  const known = new Set(['مكرونة', 'كتاب', 'كتابة', 'معلقة', 'مياه']);
  assert.equal(fixTaMarbuta('عاوز آكل مكرونه', known), 'عاوز آكل مكرونة');
  assert.equal(fixTaMarbuta('فين المعلقه', known), 'فين المعلقة');
  assert.equal(fixTaMarbuta('ده كتابه', known), 'ده كتابه');
  assert.equal(fixTaMarbuta('مياه', known), 'مياه');
});
