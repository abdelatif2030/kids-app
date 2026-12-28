import test from 'node:test';
import assert from 'node:assert/strict';
import { Farm, SPOTS } from '../src/sim.js';
import { nextGoal } from '../src/guide.js';

test('the arrow goes to the money first, then the customer, then the honey', () => {
  const f = new Farm({ seed: 2 });
  assert.equal(nextGoal(f), null);
  f.hives[1].jars = 3;
  assert.equal(nextGoal(f).x, f.hives[1].x);
  f.me.jars = f.bag;
  assert.equal(nextGoal(f).kind, 'machine');
  f.me.jars = 0; f.me.crates = 1; f.customers.push({ patience: 5, max: 10 });
  assert.equal(nextGoal(f).x, SPOTS.counter.x);
  f.cashPile = 20;
  assert.equal(nextGoal(f).kind, 'cash');
});

test('following the arrow alone wins the farm', () => {
  const f = new Farm({ seed: 5 });
  for (let i = 0; i < 60 * 900 && f.state === 'play'; i++) {
    const g = nextGoal(f);
    const d = g ? { dx: g.x - f.me.x, dy: g.y - f.me.y } : { dx: 0, dy: 0 };
    f.step(1 / 60, Math.hypot(d.dx, d.dy) > 1 ? d : { dx: 0, dy: 0 });
  }
  assert.equal(f.state, 'won');
});
