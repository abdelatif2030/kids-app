import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Camp, LEVELS, normalizeSave } from '../src/sim.js';

/** A robot explorer that only follows the game's own guiding arrow (and buys helpers and bags when it can). */
function robot(c) {
  const goal = c.plan(c.me);
  if (!goal) return { dx: 0, dy: 0 };
  const to = c.route(c.me, goal);
  const d = Math.hypot(to.x - c.me.x, to.y - c.me.y);
  const stop = to !== goal ? 0.1 : goal.kind === 'node' ? 1.4 : goal.kind === 'ball' || goal.kind === 'goat' ? 0.3 : 0.9;
  return d <= stop ? { dx: 0, dy: 0 } : { dx: (to.x - c.me.x) / d, dy: (to.y - c.me.y) / d };
}

function play(level, { easy = false, shop = true, seed = 4 } = {}) {
  const c = new Camp({ level, easy, seed });
  let t = 0;
  while (c.state !== 'done' && t < 1500) {
    if (shop) for (const k of ['helper', 'bag', 'axe', 'boots']) c.buy(k);
    c.step(1 / 30, robot(c));
    t += 1 / 30;
  }
  return { c, t };
}

const stuck = (c) => JSON.stringify({ goals: c.goals(), open: c.openPads().map((p) => [p.id, p.have, p.need]), me: [c.me.x | 0, c.me.y | 0, c.me.bag], goal: c.plan(c.me)?.kind });

test('ten levels, each with its own name, place and look', () => {
  assert.equal(LEVELS.length, 10);
  assert.equal(new Set(LEVELS.map((l) => l.id)).size, 10);
  assert.equal(new Set(LEVELS.map((l) => l.theme)).size, 10);
});

for (let i = 0; i < LEVELS.length; i++) {
  test(`level ${i + 1} (${LEVELS[i].id}) can be finished by a robot and is long`, () => {
    const { c, t } = play(i);
    assert.equal(c.state, 'done', `stuck after ${t | 0}s: ${stuck(c)}`);
    assert.ok(c.stars >= 1);
    console.log(`level ${i + 1} ${LEVELS[i].id}: robot ${t.toFixed(0)}s, delivered ${c.delivered}, served ${c.served}, penned ${c.penned}`);
    // the robot walks straight, never stops and buys everything at once: a child takes about twice as long
    assert.ok(t >= 100, `too short: ${t | 0}s`);
    assert.ok(t <= 420, `too long: ${t | 0}s`);
  });
}

test('every level can also be finished without buying anything, on easy', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const { c, t } = play(i, { shop: false, easy: true, seed: 11 });
    assert.equal(c.state, 'done', `level ${i + 1} stuck after ${t | 0}s: ${stuck(c)}`);
  }
});

test('every level can be finished with other forests too', () => {
  for (let i = 0; i < LEVELS.length; i++) for (const seed of [1, 23, 77]) {
    const { c, t } = play(i, { seed });
    assert.equal(c.state, 'done', `level ${i + 1} seed ${seed} stuck after ${t | 0}s: ${stuck(c)}`);
  }
});

test('stars: one for finishing, one for the three golden flakes, one for the extra building', () => {
  const c = new Camp({ level: 0 });
  for (const f of c.flakes) { c.me.x = f.x; c.me.y = f.y; c.step(0.05); }
  assert.ok(c.flakes.every((f) => f.got));
  for (let k = 0; k < 30 && c.state === 'play'; k++) {
    // the extra building first
    for (const p of c.openPads().sort((a, b) => Number(!!b.optional) - Number(!!a.optional))) {
      c.me.x = p.x; c.me.y = p.y; c.me.bag = [];
      for (const [item, n] of Object.entries(p.need)) for (let j = p.have[item]; j < n; j++) c.me.bag.push(item);
      for (let s = 0; s < 400 && !p.done; s++) c.step(0.1);
    }
  }
  assert.equal(c.stars, 3);
});

test('nothing is gathered that no one needs (the bag can never fill with the wrong thing)', () => {
  const c = new Camp({ level: 1 });
  assert.equal(c.need('fish'), 0);
  assert.ok(c.need('wood') > 0);
});

test('a stream stops the explorer until the bridge is built', () => {
  const c = new Camp({ level: 4 });
  const d = c.bands[0];
  c.me.x = d.x; c.me.y = d.y + 3;
  for (let i = 0; i < 90; i++) c.step(1 / 30, { dx: 0, dy: -1 });
  assert.ok(c.me.y >= d.y + 1.6);
  c.pads.find((p) => p.id === d.pad).done = true;
  for (let i = 0; i < 90; i++) c.step(1 / 30, { dx: 0, dy: -1 });
  assert.ok(c.me.y < d.y - 1);
});

test('the fire warms, being away chills, a blizzard comes and nothing is lost', () => {
  const c = new Camp({ level: 6 });
  c.me.x = 3; c.me.y = 3;
  let storm = false;
  for (let i = 0; i < 30 * 40; i++) for (const e of c.step(1 / 30)) if (e.type === 'storm') storm = true;
  assert.ok(storm);
  assert.ok(c.me.cold < 1 && c.me.cold >= 0);
  c.me.x = c.level.start.x; c.me.y = c.level.start.y;
  for (let i = 0; i < 30 * 10; i++) c.step(1 / 30);
  assert.equal(c.me.cold, 1);
});

test('upgrades cost coins, are reported by the next step and stop at their last level', () => {
  const c = new Camp();
  assert.equal(c.buy('bag'), false);
  c.coins = 1000;
  assert.ok(c.buy('helper'));
  assert.equal(c.helpers.length, 1);
  assert.ok(c.step(0.05).some((e) => e.type === 'hire'));
  assert.ok(!c.step(0.05).some((e) => e.type === 'hire'));
  for (let i = 0; i < 3; i++) assert.ok(c.buy('bag'));
  assert.equal(c.buy('bag'), false);
  assert.equal(c.bagMax, 10);
});

test('old and damaged saves load safely', () => {
  const old = normalizeSave({ best: 170, finished: 1, summits: 1, muted: true });
  assert.deepEqual(old, { best: 170, finished: 1, summits: 1, muted: true, unlocked: 1, stars: {} });
  assert.equal(normalizeSave(null).unlocked, 1);
  assert.equal(normalizeSave({ best: 'x', unlocked: 99 }).unlocked, 10);
  assert.deepEqual(normalizeSave({ stars: { 1: 9, 77: 2 } }).stars, { 1: 3 });
});

test('the camp keeps its Saint Catherine name', () => {
  const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
  assert.ok(i18n.includes("title: ['معسكر سانت كاترين', 'Saint Catherine Camp']"));
});
