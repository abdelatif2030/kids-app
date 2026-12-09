// ROUND 5c — the chosen headlight shape (star / square) is now actually drawn on the car model (A.2/x5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { headlightKind, makeHeadlight } from '../src/models.js';

test('headlight kind: only star/square are drawn; round/none keep the built-in headlights', () => {
  assert.equal(headlightKind('star'), 'star');
  assert.equal(headlightKind('square'), 'square');
  assert.equal(headlightKind('round'), null);
  assert.equal(headlightKind('none'), null);
  assert.equal(headlightKind(undefined), null);
});

test('makeHeadlight builds glowing bulbs in front of the car, distinct per shape', () => {
  const square = makeHeadlight('square');
  const star = makeHeadlight('star');
  assert.ok(square.children.length >= 2, 'two square bulbs');
  assert.ok(star.children.length >= 2, 'star sparks present');
  assert.notEqual(square.children.length, star.children.length, 'the two shapes are visibly different');
  for (const b of square.children) assert.ok(b.position.z > 0.5, 'placed in front of the car (+z)');
});

test('main applies the headlight shape for the chosen id', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('makeHeadlight'), 'main builds the headlight mesh');
  assert.ok(main.includes('headlightKind(look.headlight)'), 'main draws it for the chosen headlight id');
});
