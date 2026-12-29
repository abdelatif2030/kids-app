import test from 'node:test';
import assert from 'node:assert/strict';
import { calmShake, calmMotion } from '../motion.js';

test('with less motion the shake stays 0 whatever the game writes', () => {
  const g = { shake: 0.4 };
  calmShake(g, 'shake', true);
  g.shake = 0.8; g.shake += 0.2; g.shake = Math.max(g.shake, 0.5);
  assert.equal(g.shake, 0);
});

test('without the request the game keeps its own value', () => {
  const g = {};
  calmShake(g, 'shake', false);
  g.shake = 0.8;
  assert.equal(g.shake, 0.8);
});

test('outside a browser nothing is calm', () => assert.equal(calmMotion(), false));
