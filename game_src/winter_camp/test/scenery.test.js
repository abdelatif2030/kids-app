import test from 'node:test';
import assert from 'node:assert/strict';
import { Camp, SITE } from '../src/sim.js';
import { nextGoal, makeHares, stepHares } from '../src/scenery.js';

test('the arrow points to a pine when empty and to the site when full', () => {
  const c = new Camp({ seed: 3 });
  assert.equal(nextGoal(c).kind, 'tree');
  c.me.bag = c.bagMax;
  assert.deepEqual(nextGoal(c), { x: SITE.x, y: SITE.y, kind: 'site' });
});

test('following the arrow alone builds the first cabin', () => {
  const c = new Camp({ seed: 4 });
  for (let i = 0; i < 60 * 600 && c.stage === 0; i++) {
    const g = nextGoal(c);
    const dx = g.x - c.me.x; const dy = g.y - c.me.y;
    c.step(1 / 60, Math.hypot(dx, dy) > 1.6 ? { dx, dy } : { dx: 0, dy: 0 });
  }
  assert.ok(c.stage >= 1);
});

test('hares stay on the field', () => {
  const hares = makeHares();
  for (let i = 0; i < 5000; i++) stepHares(hares, 1 / 60, { x: hares[0].x, y: hares[0].y });
  for (const r of hares) assert.ok(r.x >= 2 && r.x <= 58 && r.y >= 2 && r.y <= 58);
});
