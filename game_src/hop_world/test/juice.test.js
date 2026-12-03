// G2 free-dev regression: landing squash + dust and run-dust juice are wired in
// main.js/art.js, and the juice stays OUT of the sim (level layouts 1–8 are
// byte-pinned by sim.test.js — juice must never consume rng or touch the sim).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const art = fs.readFileSync(new URL('../src/art.js', import.meta.url), 'utf8');
const sim = fs.readFileSync(new URL('../src/sim.js', import.meta.url), 'utf8');

test('G2: landing is detected from the ground transition and squashes the hero', () => {
  assert.ok(main.includes('!prevGround && p.ground && prevVy > 3'), 'landing detection in _update');
  assert.ok(main.includes('this.landT = this.clock'), 'landing timestamp recorded');
  assert.ok(main.includes('sq }') || main.includes('sq,'), 'squash value passed to drawHero');
  assert.ok(art.includes('if (o.sq) g.scale(1 + 0.26 * o.sq, 1 - 0.3 * o.sq)'), 'drawHero applies the squash');
});

test('G2: run dust puffs while running on the ground', () => {
  assert.ok(main.includes('runDustT'), 'run-dust timer exists');
  assert.ok(main.includes("kind: 'dust'"), 'dust particles are pushed to the fx list');
});

test('G2: the sim is untouched by juice (pinned layouts stay pinned)', () => {
  assert.ok(!sim.includes('landT') && !sim.includes('runDust'), 'no juice state in sim.js');
});
