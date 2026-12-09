// Invented child-visible: little ducks on the water that hop when the child honks the horn.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('ducks are built on the water and hop after a honk (reduce-motion safe, low-tier skip)', () => {
  assert.ok(/function makeDuck\(/.test(world), 'duck builder');
  assert.ok(/this\.ducks = \[\]/.test(world) && /this\.ducks\.push\(d\)/.test(world), 'ducks placed');
  assert.ok(/reactDucks\(\) \{ this\.duckHop = 0\.8; \}/.test(world), 'reactDucks sets the hop');
  assert.ok(/this\.duckHop > 0 && !reduceMotion/.test(world), 'hop gated by reduce-motion');
  assert.ok(/if \(!\(quality && quality\.low\)\) \{[\s\S]{0,120}makeDuck/.test(world), 'skipped on the low tier');
});

test('the horn makes the ducks react', () => {
  assert.ok(/this\.r\.world\.reactDucks\(\)/.test(main), 'horn calls reactDucks');
  assert.ok(/🦆/.test(main) || main.includes('🦆'), 'duck reaction toast');
});
