import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Store, LEVELS, ITEMS, normalizeSave, finishLevel, levelOpen } from '../src/sim.js';

/** A robot child: walks to whatever the game advises next, round the counters. */
function play(st, limit = 900, dt = 1 / 20) {
  const seen = new Set();
  const at = {};
  let goal = null;
  let think = 0;
  while (!st.done && st.time < limit) {
    if ((think -= dt) <= 0) { goal = st.next(); think = 0.25; }
    const input = st.nav.dir(st.p, goal, 0.2);
    for (const e of st.step(dt, input)) { seen.add(e.type); if (e.type === 'unlock') at[e.pad] = Math.round(st.time); }
  }
  return { seen, at };
}

const TWIST_EVENT = { dust: 'wiped', thief: 'shoo', power: 'charge', warp: 'warp', rush: 'rush', meteor: 'starstone', delivery: 'launch' };

for (const L of LEVELS) {
  test(`station ${L.n} ${L.key}: a robot child finishes it, and it takes at least three minutes`, () => {
    const st = new Store(L.n, 7);
    const { seen, at } = play(st);
    console.log(`station ${L.n} ${L.key}: ${Math.round(st.time)}s served ${st.served} stars ${st.starCount} built`, JSON.stringify(at));
    assert.ok(st.done, `not finished: served ${st.served}/${L.goal}, built ${st.built.join(',')}, coins ${st.coins}, delivered ${st.delivered}, next ${JSON.stringify(st.next())} stack ${st.p.stack}`);
    assert.ok(st.time >= 180, `too short: ${Math.round(st.time)}s`);
    assert.ok(st.time <= 480, `too long: ${Math.round(st.time)}s`);
    if (TWIST_EVENT[L.twist]) assert.ok(seen.has(TWIST_EVENT[L.twist]), `the ${L.twist} twist was never played`);
  });
}

test('every station: twelve different ones, every build spot, station and shopper route is reachable', () => {
  assert.equal(LEVELS.length, 12);
  assert.equal(new Set(LEVELS.map((l) => l.key)).size, 12);
  for (const L of LEVELS) {
    const st = new Store(L.n, 1);
    st.built = L.pads.map((p) => p.id);
    st.nav.setSolids(st.solids());
    const start = { x: L.start[0], z: L.start[1] };
    const spots = [...st.sources.map((s) => (s.roam ? s : s.spot)), ...st.makers.map((m) => m.spot), ...st.shelves.map((s) => s.spot), ...st.tills.flatMap((t) => [t.spot, t.coins]), ...L.pads, ...(st.gen ? [st.gen.spot, st.cells] : []), ...(st.rocket ? [st.rocket.spot] : [])];
    for (const s of spots) {
      const blocked = st.solids().find(([x0, z0, x1, z1]) => s.x > x0 && s.x < x1 && s.z > z0 && s.z < z1);
      // a build circle sits where its own station appears: the child pays before that counter is there
      if (blocked && !L.pads.includes(s)) assert.fail(`level ${L.n}: spot ${s.x},${s.z} inside ${blocked}`);
    }
    if (!L.warps.length) for (const s of spots) if (!L.pads.includes(s)) assert.ok(st.nav.reachable(start, s), `level ${L.n}: cannot reach ${s.x},${s.z}`);
    const unsold = st.shelves.filter((s) => !st.sources.some((x) => x.item === s.item) && !st.makers.some((m) => m.out === s.item));
    assert.deepEqual(unsold, [], `level ${L.n}`);
    for (const s of L.shelves) assert.ok(ITEMS[s.item]);
  }
});

test('the till only works with the child there; robots work alone', () => {
  const st = new Store(1, 4);
  st.shelves[0].n = 10;
  Object.assign(st.p, { x: -8, z: 6 });
  let sold = 0;
  for (let i = 0; i < 600; i++) for (const e of st.step(0.1)) if (e.type === 'sold') sold++;
  assert.equal(sold, 0);
  st.shelves[0].n = 10;
  Object.assign(st.p, st.tills[0].spot);
  for (let i = 0; i < 100; i++) for (const e of st.step(0.1)) if (e.type === 'sold') sold++;
  assert.ok(sold > 0);
  assert.ok(st.tills[0].cash > 0);
});

test('nobody gets stuck with full hands: nothing is picked that has nowhere to go', () => {
  const st = new Store(1, 2);
  Object.assign(st.p, st.sources[0].spot);
  st.shelves[0].n = st.shelves[0].cap - 2;
  for (let i = 0; i < 40; i++) st.step(0.1);
  assert.equal(st.p.stack.length, 2);
});

test('old saves from the first version load; damaged saves load safely', () => {
  const old = normalizeSave({ coins: 320, unlocked: ['rack2', 'hyper'], paid: {}, served: 44, complete: true, muted: true });
  assert.equal(old.served, 44);
  assert.equal(old.muted, true);
  assert.equal(old.levels[1].stars, 3);
  assert.ok(old.gems > 0);
  assert.ok(levelOpen(old, 2) && !levelOpen(old, 3));
  for (const bad of [null, 3, 'x', { v: 2, gems: -4, up: 'x', levels: { 99: { stars: 3 } }, run: { level: 40 } }, { v: 2, run: { level: 2, built: 'x', paid: { cow2: 9999, nope: 1 } }, suit: 'gold' }]) {
    const s = normalizeSave(bad);
    assert.equal(s.gems >= 0, true);
    assert.equal(s.suit, 'mint');
    if (s.run) assert.deepEqual(s.run.paid, {});
  }
});

test('a half-played station resumes; finishing pays gems and opens the next', () => {
  const st = new Store(2, 3);
  st.coins = 40;
  st.built = ['cheeser'];
  st.served = 9;
  const save = normalizeSave({ v: 2, run: st.snapshot() });
  const again = new Store(2, 3, { run: save.run });
  assert.equal(again.served, 9);
  assert.ok(again.has('cheeser'));
  assert.equal(again.coins, 40);
  assert.ok(finishLevel(save, again) > 0);
  assert.equal(save.run, null);
  assert.ok(levelOpen(save, 3));
});

test('age 3: coins are worth half again as much', () => {
  const mk = (easy) => { const st = new Store(1, 3, { easy }); st.tills[0].cash = 10; Object.assign(st.p, st.tills[0].coins); for (let i = 0; i < 40; i++) st.step(0.14); return st.coins; };
  assert.equal(mk(false), 10);
  assert.ok(mk(true) >= 15);
});
