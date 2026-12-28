import test from 'node:test';
import assert from 'node:assert/strict';
import { clampCamera, GRID } from '../src/sim.js';

test('dragging far away keeps the farm in the middle of the screen', () => {
  for (const [x, y] of [[9999, -9999], [-9999, -9999], [9999, 9999], [-9999, 9999]]) {
    const c = clampCamera(x, y);
    const gx = (c.y / 16 + c.x / 32) / 2; const gy = (c.y / 16 - c.x / 32) / 2;
    assert.ok(gx >= 1 && gx <= GRID - 1 && gy >= 1 && gy <= GRID - 1);
  }
  assert.deepEqual(clampCamera(0, 192), { x: 0, y: 192 });
});
