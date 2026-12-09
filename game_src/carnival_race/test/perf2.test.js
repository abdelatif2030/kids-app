// ROUND 2 item 9 (performance round 3, slice): no per-frame allocations in the hot car-placement / ghost loops.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('_placeCars uses a lazily-created scratch pool and allocates NOTHING inside the per-car loop', () => {
  const start = main.indexOf('_placeCars(dt) {');
  const body = main.slice(start, start + 3200);
  assert.ok(body.includes('this._scratch ||'), 'a reusable scratch pool (created once) exists');
  const loopStart = body.indexOf('for (const o of r.carObjs)');
  assert.ok(loopStart > 0, 'the per-car loop exists');
  const loop = body.slice(loopStart);
  assert.ok(!loop.includes('new THREE.'), 'no allocations inside the per-car loop');
});

test('_driveGhost also uses the scratch pool (no allocations after the lazy init)', () => {
  const start = main.indexOf('_driveGhost(tt) {');
  const body = main.slice(start, start + 1600);
  assert.ok(body.includes('this._scratch ||'), 'ghost uses the scratch pool');
  const afterInit = body.slice(body.indexOf('}') + 1); // past the one-time initializer
  assert.ok(!afterInit.includes('new THREE.Vector3().crossVectors'), 'no fresh Vector3 in the ghost path');
});
