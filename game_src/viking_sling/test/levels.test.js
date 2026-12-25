// Every fort can be brought down: one recorded set of shots per level (angle in degrees, pull as a share of the longest, and
// the second of a tap for bomb vikings). If a level or the physics changes, find new shots and put them here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Battle, MAX_PULL } from '../src/sim.js';
import { LEVELS } from '../src/levels.js';

const SHOTS = [
  [[8,0.6]], // level 1,
  [[8,0.6],[8,0.6]], // level 2,
  [[14,0.6],[8,0.6],[8,0.85]], // level 3,
  [[8,0.85],[8,0.6]], // level 4,
  [[8,0.85],[8,0.6]], // level 5,
  [[20,0.6],[8,0.6],[8,0.85]], // level 6,
  [[14,1],[8,0.6]], // level 7,
  [[14,1],[32,0.6]], // level 8,
  [[32,0.6],[8,0.85],[62,0.6],[8,0.85]], // level 9,
  [[14,0.6],[8,0.85],[20,0.6]], // level 10,
  [[8,0.7],[8,0.55,1.2]], // level 11,
  [[8,0.85],[8,0.85]], // level 12,
  [[56,0.6],[20,0.6],[14,0.6]], // level 13,
  [[14,0.6],[20,0.6],[8,0.6]], // level 14,
  [[8,0.85],[38,0.6],[8,0.85]], // level 15,
  [[8,0.85],[8,1],[8,1],[8,0.6]], // level 16
];

function playShot(b, deg, pull, tapAt) {
  const a = (deg * Math.PI) / 180;
  b.launch(Math.cos(a) * pull, Math.sin(a) * pull);
  let t = 0;
  while ((b.state === 'fly' || b.state === 'settle') && t < 25) {
    b._step(); t += 1 / 120;
    if (tapAt !== undefined && b.state === 'fly' && t >= tapAt) { b.tap(); tapAt = undefined; }
  }
}

test('every level can be won', () => {
  assert.equal(SHOTS.length, LEVELS.length);
  const lost = [];
  SHOTS.forEach((shots, i) => {
    const b = new Battle(i);
    for (const [deg, f, tap] of shots) if (b.state === 'aim') playShot(b, deg, f * MAX_PULL, tap);
    if (b.state !== 'won') lost.push(i + 1);
  });
  assert.deepEqual(lost, []);
});
