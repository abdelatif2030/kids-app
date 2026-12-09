// Invented child-visible delight: driving under a balloon arch pops a little star-burst + a soft pop.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('driving under a balloon arch pops a star-burst (off for reduce-motion)', () => {
  assert.ok(/r\.track\.def && r\.track\.def\.arches/.test(main), 'reads the arch positions');
  assert.ok(/prevS <= pos && s > pos && s - prevS < L \* 0\.5/.test(main), 'detects crossing an arch forward');
  assert.ok(/if \(!this\.reduceMotion\) \{ this\._bumpPuff\(0\.8\); this\.sound\.play\('bubbles'\); \}/.test(main), 'pops a puff + sound, reduce-motion safe');
  assert.ok(/r\._archPrev = s/.test(main), 'tracks last position');
});
