import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, LEVELS, buildLevel, normalizeSave } from '../src/sim.js';

/** A careful player: counters the curve, steers round what is ahead, waits for swinging things to move aside. */
function bot(g) {
  const seg = g.segAt(g.s);
  let goal = 0;
  let drive = 0;
  for (const o of g.level.obstacles) {
    const d = g.obS(o) - g.s;
    if (d < -1 || d > 9) continue;
    const ox = g.obX(o, g.t + Math.max(0, d) / Math.max(4, g.vs));
    goal = ox > 0 ? ox - 2.4 : ox + 2.4;
    goal = Math.max(-2.6, Math.min(2.6, goal));
    if (o.amp && d > 2 && Math.abs(ox - g.x) < 1.9) drive = -1;
    break;
  }
  const pull = (seg.curve * g.vs * g.vs * 0.5) / 9;
  return { steer: (goal - g.x) * 0.9 + pull, drive };
}

function play(n, easy = false, input = bot) {
  const g = new Game(n, easy);
  for (let i = 0; i < 60 * 240 && g.state === 'play'; i++) g.step(1 / 60, input(g));
  return g;
}

test('a careful player finishes all the levels, for both ages', () => {
  for (const easy of [false, true]) {
    for (let n = 1; n <= LEVELS; n++) {
      const g = play(n, easy);
      assert.equal(g.state, 'won', `level ${n} easy=${easy}: stopped at ${g.s.toFixed(0)}/${g.level.finish.toFixed(0)} falls ${g.falls}`);
      assert.ok(g.falls <= 6, `level ${n}: ${g.falls} falls`);
      assert.ok(g.coins > 0);
    }
  }
});

test('the youngest cannot fall off the road at all, and doing nothing still moves', () => {
  for (let n = 1; n <= LEVELS; n++) {
    const L = buildLevel(n, true);
    assert.ok(L.segs.every((s) => s.walls || s.kind === 'gap'), `level ${n}`);
  }
  const g = play(1, true, () => ({}));
  assert.equal(g.state, 'won');
});

test('rolling off an open edge goes back to the checkpoint, with no game over', () => {
  const g = new Game(7);
  const open = g.level.segs.find((s) => !s.walls && s.kind === 'road');
  assert.ok(open, 'an open piece exists');
  g.s = open.s + 1; g.vs = 8;
  const seen = [];
  for (let i = 0; i < 400 && !seen.includes('respawn'); i++) seen.push(...g.step(1 / 60, { steer: 1 }).map((e) => e.type));
  assert.ok(seen.includes('fall') && seen.includes('respawn'));
  assert.equal(g.state, 'play');
  assert.equal(g.falls, 1);
});

test('levels get longer and bring new things; saves are repaired', () => {
  assert.ok(buildLevel(12).length > buildLevel(1).length);
  assert.ok(buildLevel(6).obstacles.some((o) => o.type === 'hammer'));
  assert.ok(buildLevel(3).segs.some((s) => s.kind === 'gap'));
  assert.ok(buildLevel(5).segs.some((s) => s.kind === 'slide'), 'a water slide');
  const b = buildLevel(7).obstacles.find((o) => o.type === 'barrel');
  assert.ok(b, 'rolling barrels');
  const g = new Game(7);
  assert.ok(g.obS(b, 0) !== g.obS(b, 1), 'they move');
  const s = normalizeSave({ unlocked: 99, coins: -4, skin: 'x', stars: { 1: 9, 2: 2 } });
  assert.deepEqual(s, { unlocked: 12, stars: { 2: 2 }, coins: 0, skins: ['amber'], skin: 'amber', muted: false });
});

test('number gates: the side taken adds that many marbles, once', async () => {
  const { Game, buildLevel } = await import('../src/sim.js');
  for (let n = 1; n <= 12; n++) assert.ok(buildLevel(n, true).gates.length >= 1, `level ${n} has a gate`);
  const g = new Game(1, true);
  const gt = g.level.gates[0];
  g.s = gt.s - 0.05; g.x = -1.4; g.vs = 9;
  const ev = g.step(0.05, {});
  assert.equal(g.friends, gt.left);
  assert.ok(ev.some((e) => e.type === 'friends' && e.total === gt.left));
  g.step(0.2, {});
  assert.equal(g.friends, gt.left);
});
