// Invented child-visible: a checkered start/finish line painted across the road at s = 0.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('a checkered finish line is built and added to the road', () => {
  assert.ok(/function makeFinishLine\(/.test(world), 'finish-line builder exists');
  assert.ok(/this\.root\.add\(makeFinishLine\(track\)\)/.test(world), 'added to the world');
  assert.ok(/\(i \+ j\) % 2 \? 0x101018 : 0xf5f5f5/.test(world), 'alternating black/white cells');
  assert.ok(/g\.userData\.finishLine = true/.test(world), 'marked');
});
