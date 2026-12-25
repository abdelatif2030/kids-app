// The big open dictionary (2026-12-25): how a typed word finds its file, how a row becomes an entry, and that a missing server is harmless.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shardKey, shardName, zhBucket, filesFor } from '../src/dict/shards.js';
import { createBigDict, bigEntry } from '../src/dict/big.js';
import { indexEntry, search } from '../src/dict/search.js';

const manifest = { version: 'v', files: { lat: [shardName('vo'), shardName('ca', true), shardName('cat'), shardName('fo')], ar: [shardName('بر')], zh: [zhBucket('火')] } };

test('each way of typing finds its file', () => {
  assert.deepEqual(shardKey('die Vulkane'), { dir: 'lat', key: 'vulkane' });
  assert.deepEqual(shardKey('البُركان'), { dir: 'ar', key: 'بركان' });
  assert.equal(shardKey('a'), null);
  assert.deepEqual(filesFor('volcano', manifest), [`lat/${shardName('vo')}`]);
  assert.deepEqual(filesFor('بالبركان', manifest), [`ar/${shardName('بر')}`], 'a joined preposition');
  assert.deepEqual(filesFor('火山', manifest), [`zh/${zhBucket('火')}`]);
  assert.deepEqual(filesFor('cat', manifest), [`lat/${shardName('cat')}`], 'a split prefix');
  assert.deepEqual(filesFor('ca', manifest), [`lat/${shardName('ca', true)}`], 'two letters of a split prefix');
  assert.ok(filesFor('feet', manifest).includes(`lat/${shardName('fo')}`), 'the singular files elsewhere');
});

const ROW = ['volcano', 'بُرْكَان', 'بركان', 'der Vulkan', 'le volcan', 'il vulcano', '火山', 'huǒ shān', 'vent or fissure'];

test('a row is found from every language and marked', () => {
  const e = indexEntry(bigEntry(ROW, 'de'));
  assert.equal(e.text, 'der Vulkan');
  assert.equal(e.big.egyptian, true);
  for (const q of ['Vulkan', 'volcano', 'volcanoes', 'le volcan', 'vulcano', 'بركان', 'البُرْكَان', '火山', 'huoshan']) assert.equal(search([e], q).length, 1, q);
  assert.equal(bigEntry(['cat', 'قط'], 'fr'), null, 'no word in that language');
  assert.equal(bigEntry(['cat', 'قِطّ'], 'ar').text, 'قِطّ');
});

test('files are read once, and a missing server gives nothing and is tried again', async () => {
  const asked = [];
  let up = false;
  const big = createBigDict('http://x/', async (u) => {
    asked.push(u);
    if (!up) throw new Error('offline');
    return { ok: true, json: async () => (u.endsWith('manifest.json') ? manifest : [ROW]) };
  });
  assert.deepEqual(await big.rows('volcano'), []);
  up = true;
  assert.equal((await big.rows('volcano')).length, 1);
  const n = asked.length;
  await big.rows('volcan');
  assert.equal(asked.length, n, 'cached');
});
