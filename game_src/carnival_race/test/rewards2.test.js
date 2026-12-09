// ROUND 3 item 6: rewards & joy — results celebration (stars, confetti, sticker reveal, rival high-fives,
// silly Arabic caption) + a garage turntable with a funny car idle (wobble + blinking headlights).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('results show stars, sticker reveal, rival high-fives and a silly caption', () => {
  assert.ok(main.includes("class: 'cr-stars'"), 'star row');
  assert.ok(main.includes('stickerRow'), 'sticker reveal');
  assert.ok(main.includes('🙌 ✋ 🎉'), 'rival high-fives row');
  assert.ok(main.includes("t('sillyCheer')"), 'silly caption shown');
  assert.ok(/sillyCheer:\s*\['/.test(i18n), 'caption translated (ar + en)');
  assert.ok(main.includes('this._confetti()'), 'confetti');
});

test('the garage turntable car has a funny idle: wobble + blinking headlights (off for reduce-motion)', () => {
  assert.ok(/this\._ttCar = car/.test(main), 'turntable keeps the car');
  assert.ok(/this\._ttLights = \[\]/.test(main) && /glowSprite\(0xfff3bf/.test(main), 'two blinking headlights');
  assert.ok(/this\._ttCar\.rotation\.z = Math\.sin\(tt \* 1\.6\) \* 0\.05/.test(main), 'idle wobble');
  assert.ok(/const blink = Math\.sin\(tt \* 2\.4\) > 0\.55/.test(main), 'headlight blink');
  assert.ok(/if \(this\.reduceMotion\) \{\s*this\._ttCar\.rotation\.z = 0;/.test(main), 'idle stilled for reduce-motion');
  assert.ok(main.includes('showGarage'), 'garage / turntable exists');
});
