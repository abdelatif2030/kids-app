// Extra backlog #14: a review guard — every UI string key used in the code exists in i18n (Arabic-first), and every track/racer has
// the emoji + background mappings the UI needs. Catches untranslated labels and missing art mappings.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, RACERS } from '../src/data.js';
import { ANIMAL_EMOJI, TRACK_EMOJI, TRACK_BG } from '../src/ui.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('every t(\'key\') used in main.js exists in i18n (nothing untranslated)', () => {
  const keys = new Set([...i18n.matchAll(/^  ([A-Za-z0-9_]+):/gm)].map((m) => m[1]));
  const used = new Set([...main.matchAll(/\bt\('([A-Za-z0-9_]+)'/g)].map((m) => m[1]));
  const missing = [...used].filter((k) => !keys.has(k));
  assert.deepEqual(missing, [], `missing i18n keys: ${missing.join(', ')}`);
});

test('every UI string has an Arabic and an English form', () => {
  // each top-level entry is [ar, en] (except `places`, a pair of arrays)
  const entries = [...i18n.matchAll(/^  ([A-Za-z0-9_]+): \[(.+?)\],?$/gm)];
  for (const [, key, body] of entries) {
    if (key === 'places') continue;
    assert.ok(/['"]/.test(body), `${key} has a string pair`);
    // a pair looks like ['..','..'] — must contain a comma separating two quoted strings
    assert.ok(body.includes(','), `${key} has two forms (ar,en)`);
  }
});

test('Arabic labels contain no stray Latin letters (they are really Arabic)', () => {
  const pairs = [...i18n.matchAll(/^  ([A-Za-z0-9_]+): \['([^']*)'/gm)];
  const bad = pairs.filter(([, , ar]) => /[A-Za-z]/.test(ar));
  assert.deepEqual(bad.map(([, k]) => k), [], 'no Latin letters inside an Arabic label');
});

test('every track has an emoji and a background, every racer an animal emoji', () => {
  for (const tr of TRACKS) {
    assert.ok(TRACK_EMOJI[tr.id], `track ${tr.id} emoji`);
    assert.ok(TRACK_BG[tr.id], `track ${tr.id} background`);
  }
  for (const r of RACERS) assert.ok(ANIMAL_EMOJI[r.animal], `racer ${r.id} animal emoji`);
});
