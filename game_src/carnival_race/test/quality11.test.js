// ROUND 6 quality round 11 — UX/accessibility sweep for the new modes + effects: bilingual labels + results titles,
// reduce-motion guards on the new DOM bursts, and audio stingers that refuse to fire without a running context.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('every new mode has a bilingual label and a results title', () => {
  for (const k of ['mirror', 'mirrorDone', 'parade', 'paradeDone']) {
    assert.ok(new RegExp('\\b' + k + ':\\s*\\[').test(i18n), `${k} bilingual`);
  }
  assert.ok(main.includes("mode === 'mirror') title"), 'mirror results title');
  assert.ok(main.includes("mode === 'parade') title"), 'parade results title');
  assert.ok(main.includes("startMode('mirror')") && main.includes("startMode('parade')"), 'menu entries');
});

test('reduce-motion: the new DOM effect bursts bail out for reduce-motion', () => {
  const guards = (main.match(/if \(this\.reduceMotion \|\| !this\.root\) return;/g) || []).length;
  assert.ok(guards >= 4, `effect bursts have reduce-motion guards (got ${guards})`);
  assert.ok(main.includes('if (!this.reduceMotion) this._confettiCannons()'), 'cannons gated at the finish');
});

test('audio: new stingers never fire without a running audio context', () => {
  for (const fn of ['introJingle', 'crowdRoar']) {
    const re = new RegExp(fn + '\\(\\)[\\s\\S]{0,80}?state !== \'running\'');
    assert.ok(re.test(audio), `${fn} guards the audio context`);
  }
});
