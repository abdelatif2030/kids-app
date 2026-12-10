// ROUND 5j — settled snow on the snow track (finishes the ROUND-4 weather item). Code-drawn, additive.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const w = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('the snow track gets settled snow-banks along the road shoulders', () => {
  assert.ok(w.includes('function makeSnowGround('), 'snow-ground builder exists');
  assert.ok(w.includes("variant.weather === 'snow'"), 'wired for the snow weather');
  assert.ok(w.includes('this.snowGround = makeSnowGround(track)'), 'added to the world');
  assert.ok(w.includes("stripGeometry(track, [[sx * w, 0.05, 'up']"), 'uses the proven road-strip builder (2 draws)');
});
