import test from 'node:test';
import assert from 'node:assert/strict';
import { createTatoeba, bucketOf, BUCKETS } from '../src/dict/tatoeba.js';
import { sentenceKey } from '../src/dict/search.js';

const row = ['هو غيور.', 'He is jealous.', 'Er ist eifersüchtig.', 'Il est jaloux.', 'È geloso.', ''];
const files = (lang, key) => async (url) => (url === `x/${lang}/${bucketOf(key)}.json`
  ? { ok: true, json: async () => ({ [key]: row }) } : { ok: false, status: 404 });

test('a sentence translated by a person is found however it is punctuated, and only the whole sentence', async () => {
  const key = sentenceKey('He is jealous.');
  assert.ok(bucketOf(key) < BUCKETS);
  const t = createTatoeba('x/', files('en', key));
  assert.equal((await t.find('he is jealous', 'en')).ar, 'هو غيور.');
  assert.equal(await t.find('he is', 'en'), null);
});

test('no file, no internet: nothing, and nothing is thrown', async () => {
  const t = createTatoeba('x/', async () => { throw new Error('offline'); });
  assert.equal(await t.find('He is jealous.', 'en'), null);
});

test('words that are not in a file are never taken for a sentence (constructor, __proto__)', async () => {
  const t = createTatoeba('x/', async () => ({ ok: true, json: async () => ({}) }));
  assert.equal(await t.find('constructor', 'en'), null);
  assert.equal(await t.find('__proto__', 'en'), null);
});
