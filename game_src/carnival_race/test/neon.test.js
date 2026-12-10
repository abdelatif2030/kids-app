// ROUND 5k — neon signage on the night track (Phase-2 / A.10). Code-drawn, additive.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const w = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('the night track gets code-drawn neon signage along the road', () => {
  assert.ok(w.includes('function makeNeon('), 'neon builder exists');
  assert.ok(w.includes("variant.weather === 'stars'"), 'wired for the night weather');
  assert.ok(w.includes('this.neon = makeNeon(track, quality)'), 'added to the world');
  assert.ok(w.includes('glow(cols[i % cols.length])'), 'emissive glow faces (code-drawn, no image files)');
});
