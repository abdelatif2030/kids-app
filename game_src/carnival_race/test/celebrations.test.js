// Invented child-visible celebrations: a confetti burst when the child takes the lead, and a big
// «آخر لفة!» banner on the final lap. Source-level guards (main.js/i18n.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('taking the lead fires a confetti burst (skipped for reduce-motion)', () => {
  assert.ok(/case 'lead': S\.play\('lead'\); S\.cheer\(\); S\.swell\(\); if \(!this\.reduceMotion\) this\._confetti\(\)/.test(main), 'confetti on lead, reduce-motion safe');
});

test('the final lap shows a big banner', () => {
  assert.ok(/this\.toast\(t\('lastLapBanner'\)/.test(main), 'banner on the last lap');
  assert.ok(/lastLapBanner:\s*\['/.test(i18n), 'banner text translated (ar + en)');
});
