// ROUND 5l — confetti cannons fire from the bottom corners at the finish (A.10). Reduce-motion safe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('confetti cannons fire at the finish, skipped under reduce-motion, fewer on the low tier', () => {
  assert.ok(main.includes('_confettiCannons()'), 'has the cannon burst');
  assert.ok(main.includes('if (!this.reduceMotion) this._confettiCannons()'), 'called on finish, skipped for reduce-motion');
  assert.ok(main.includes('this.quality && this.quality.low ? 12 : 24'), 'fewer pieces on the low tier');
});
