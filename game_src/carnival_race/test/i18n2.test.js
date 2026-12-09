// ROUND 2 item 11: Arabic/English review + section-2 rules check (every new feature).
// Guards: no network/external host anywhere in src; no violent/gambling words in the user-facing strings;
// RTL is wired (dir=rtl + a per-language root dir + flipped back-arrow); strings are clean (no empties,
// no double spaces, no placeholders, no Latin letters inside Arabic, every t() key exists).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const here = new URL('../src/', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, here), 'utf8');
const main = read('main.js');
const i18n = read('i18n.js');

test('section-2: no network, external host or socket anywhere in the game source', () => {
  const files = ['main.js', 'audio.js', 'world.js', 'race.js', 'data.js', 'roam.js', 'models.js', 'ui.js'];
  for (const f of files) {
    const s = read(f);
    assert.ok(!/https?:\/\//.test(s), `${f}: no external URL`);
    assert.ok(!/\bfetch\(|XMLHttpRequest|WebSocket|navigator\.sendBeacon/.test(s), `${f}: no network call`);
  }
});

test('section-2: user-facing strings contain no violence / gambling / real-money words', () => {
  const banned = /\b(blood|gore|kill|murder|weapon|rifle|pistol|casino|gamble|bet|betting)\b/i;
  // Only inspect the actual English strings inside i18n (comments are allowed to say "never real money").
  const en = [...i18n.matchAll(/'([^']*)'/g)].map((m) => m[1]).join(' | ');
  assert.ok(!banned.test(en), 'no banned words in the UI strings');
});

test('RTL is wired: html dir=rtl, a per-language root dir, and a flipped back-arrow', () => {
  const html = fs.readFileSync(new URL('../../../assets/games/carnival_race/index.html', import.meta.url), 'utf8');
  assert.ok(/<html[^>]*dir="rtl"/.test(html), 'document is RTL by default');
  assert.ok(/dir:\s*getLang\(\) === 'en' \? 'ltr' : 'rtl'/.test(main), 'root direction follows the language');
  assert.ok(/getLang\(\) === 'en' \? '←' : '→'/.test(main), 'back-arrow flips for RTL');
});

test('strings are clean and kid-friendly: no empties, double spaces, placeholders or Latin in Arabic', () => {
  const pairs = [...i18n.matchAll(/^  ([A-Za-z0-9_]+): \['([^']*)', '([^']*)'/gm)];
  assert.ok(pairs.length > 30, 'lots of translated strings');
  for (const [, key, ar, en] of pairs) {
    assert.ok(ar.length > 0 && en.length > 0, `${key}: both forms non-empty`);
    assert.ok(!/  /.test(ar) && !/  /.test(en), `${key}: no double spaces`);
    assert.ok(!/TODO|XXX|lorem|undefined|null/i.test(ar + en), `${key}: no placeholder text`);
    assert.ok(!/[A-Za-z]/.test(ar), `${key}: no Latin letters inside the Arabic form`);
  }
});

test('every t() key used in the code exists (incl. the round-2 keys)', () => {
  const keys = new Set([...i18n.matchAll(/^  ([A-Za-z0-9_]+):/gm)].map((m) => m[1]));
  const used = new Set([...main.matchAll(/\bt\('([A-Za-z0-9_]+)'/g)].map((m) => m[1]));
  const missing = [...used].filter((k) => !keys.has(k));
  assert.deepEqual(missing, [], `missing i18n keys: ${missing.join(', ')}`);
  for (const k of ['firstWin', 'stuckHint']) assert.ok(keys.has(k), `round-2 key ${k} present`);
});
