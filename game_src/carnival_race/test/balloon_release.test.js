// Invented child-visible: a balloon release floats up when the countdown hits GO (skipped for reduce-motion).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('balloons float up at GO', () => {
  assert.ok(main.includes('_balloonRelease() {'), 'balloon-release method exists');
  assert.ok(/if \(!this\.reduceMotion\) this\._balloonRelease\(\)/.test(main), 'fired at GO, reduce-motion safe');
  assert.ok(/🎈/.test(main), 'balloon emoji');
});
