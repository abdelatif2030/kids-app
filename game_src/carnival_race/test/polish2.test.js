// ROUND 2 item 6: polish the first 60 seconds — a warm results scene (stars, stickers, celebration),
// a special first-win moment, and smooth fades. Source-level guards (main.js builds DOM/WebGL).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('results screen celebrates stars + new stickers + confetti', () => {
  assert.ok(main.includes("class: 'cr-stars'"), 'star row');
  assert.ok(main.includes('stickerRow'), 'new stickers shown');
  assert.ok(main.includes('this._confetti()'), 'confetti celebration');
});

test('a warm first-ever-win moment: banner + extra confetti, translated', () => {
  assert.ok(/const firstWin = got\.includes\('first_win'\)/.test(main), 'first win detected from the one-time sticker');
  assert.ok(main.includes("t('firstWin')"), 'first-win banner text');
  assert.ok(/if \(firstWin\) setTimeout\(\(\) => this\._confetti\(\)/.test(main), 'extra confetti for a first win');
  assert.ok(/firstWin:\s*\['/.test(i18n), 'first-win text translated (ar + en)');
});

test('smooth fades on every safe screen, stilled for reduce-motion', () => {
  assert.ok(/\.cr-safe\{animation:crFade/.test(ui), 'safe screens fade in');
  assert.ok(/@keyframes crFade/.test(ui), 'fade keyframes');
  assert.ok(ui.includes('.cr-safe{animation:none}'), 'fade off under reduce-motion');
});

test('the results screen always offers a way forward (no dead end)', () => {
  assert.ok(main.includes("t('menu')"), 'a menu button');
  assert.ok(main.includes("t('retry')"), 'a retry button');
  assert.ok(main.includes("t('nextRace')") && main.includes("t('garage')"), 'next race / garage too');
});
