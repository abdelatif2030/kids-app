import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Race, LADDERS, SLIDES, BOARDS, boardsFor, facesFor, LAST, cellXY } from '../src/ladders/sim.js';

test('ladders go up, slides go down, none start where another ends (on every board)', () => {
  assert.equal(BOARDS.length, 4);
  assert.deepEqual(BOARDS[0].ladders, LADDERS);
  assert.deepEqual(BOARDS[0].slides, SLIDES);
  for (const b of BOARDS) {
    for (const [x, y] of Object.entries(b.ladders)) assert.ok(y > Number(x), b.id);
    for (const [x, y] of Object.entries(b.slides)) assert.ok(y < Number(x), b.id);
    const starts = [...Object.keys(b.ladders), ...Object.keys(b.slides)].map(Number);
    assert.equal(new Set(starts).size, starts.length, `${b.id} shares a square`);
    for (const end of [...Object.values(b.ladders), ...Object.values(b.slides)]) assert.ok(!starts.includes(end), `${b.id}: ${end} chains`);
    assert.ok(!starts.includes(LAST) && !starts.includes(1), b.id);
  }
});

test('the youngest get two boards, everyone else four; the die has 2, 3 or 6 faces by age', () => {
  assert.equal(boardsFor(2).length, 2);
  assert.equal(boardsFor(6).length, 4);
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8].map(facesFor), [2, 2, 3, 3, 6, 6, 6, 6]);
  const seen = new Set();
  for (let seed = 1; seed < 60; seed++) seen.add(new Race(7, seed).board.id);
  assert.equal(seen.size, 4);
  for (let seed = 1; seed < 60; seed++) assert.ok(['park', 'hill'].includes(new Race(3, seed).board.id));
});

test('the board zig-zags: neighbours are next to each other', () => {
  for (let n = 1; n < LAST; n++) {
    const a = cellXY(n), b = cellXY(n + 1);
    assert.equal(Math.abs(a.col - b.col) + Math.abs(a.row - b.row), 1);
  }
});

test('young children roll 1-3, older 1-6', () => {
  const y = new Race(3, 1), o = new Race(6, 1);
  for (let i = 0; i < 200; i++) { const a = y.roll(), b = o.roll(); assert.ok(a >= 1 && a <= 3); assert.ok(b >= 1 && b <= 6); }
});

test('hops count one square at a time, turns alternate, a ladder or slide moves after the hops', () => {
  const r = new Race(6, 2);
  r.ladders = LADDERS; r.slides = SLIDES; // the first board
  const e = r.move(3);
  assert.deepEqual(e.hops, [1, 2, 3]);
  assert.equal(e.ride.kind, 'ladder');
  assert.equal(r.pos[0], 11);
  assert.equal(r.turn, 1);
  r.pos[1] = 14;
  const s = r.move(2);
  assert.equal(s.ride.kind, 'slide');
  assert.equal(r.pos[1], 6);
});

test('every race ends with a winner, passing 30 is enough', () => {
  for (let seed = 1; seed < 200; seed++) {
    const r = new Race([2, 4, 6, 8][seed % 4], seed);
    let guard = 0;
    while (r.winner < 0 && guard++ < 500) r.move(r.roll());
    assert.ok(r.winner === 0 || r.winner === 1, `seed ${seed}`);
    assert.equal(r.pos[r.winner], LAST);
  }
});
