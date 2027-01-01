import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Bakery, VIP_EVERY, VIP_TIP } from '../src/sim.js';
import { LEVELS, ITEMS, PRICES, normalizeSave, enterShop, isOpen, buildLayout, BOUNDS, COUNTER_ZONE, CASH_ZONE } from '../src/data.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const DT = 1 / 30;

/** A robot chef that does whatever the game's helping arrow says. */
function play(b, limit = 900) {
  let t = 0;
  let last = null;
  const unlocked = [];
  while (!b.finished && t < limit) {
    const s = b.suggest();
    last = s;
    let input = { x: 0, z: 0 };
    if (s && dist(b.p, s) > 0.45) input = b.dirTo(b.p, s);
    for (const e of b.step(DT, input)) if (e.type === 'unlock') unlocked.push([e.pad, Math.round(t)]);
    t += DT;
  }
  return { t, unlocked, last };
}

const saveAt = (i) => normalizeSave({ level: i, done: LEVELS.map((_, k) => (k < i ? 3 : 0)) });

test('there are twelve shops, each different', () => {
  assert.equal(LEVELS.length, 12);
  for (const key of ['id', 'theme', 'ar', 'en']) assert.equal(new Set(LEVELS.map((l) => l[key])).size, 12, key);
  assert.equal(new Set(LEVELS.map((l) => l.machines.map((m) => `${m.out}<${Object.keys(m.in)}`).join() + [l.service, l.cart, l.warps, l.belts, l.speeds, l.boost, l.chute].map(Boolean).join())).size, 12, 'recipes or mechanics differ');
  for (const l of LEVELS) {
    assert.ok(l.pads.length >= 9, `${l.id}: expansions`);
    for (const p of l.pads) assert.ok(p.ar && p.en && p.cost > 0, `${l.id}/${p.id}`);
    for (const m of l.machines) for (const k of [...Object.keys(m.in), m.out]) assert.ok(ITEMS[k], `${l.id}: item ${k}`);
    for (const m of l.machines) if (PRICES[m.out] === undefined) assert.ok(l.machines.some((x) => m.out in x.in), `${l.id}: ${m.out} is used`);
    // every ingredient is grown or made in the same shop, before it is needed
    for (const m of l.machines) {
      for (const k of Object.keys(m.in)) {
        const got = l.sources.some((s) => s.item === k && (!s.needs || s.needs === m.needs)) || l.machines.some((x) => x.out === k && !x.needs);
        assert.ok(got, `${l.id}: ${m.id} cannot get ${k}`);
      }
    }
  }
});

test('nothing stands on top of anything else', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const { pads, machines, sources, tables } = buildLayout(i);
    const id = LEVELS[i].id;
    pads.forEach((p, k) => {
      assert.ok(p.x > BOUNDS.x0 && p.x < BOUNDS.x1 && p.z > -5 && p.z < BOUNDS.z1, `${id}/${p.id} outside`);
      if (pads[k + 1]) assert.ok(dist(p, pads[k + 1]) > 2, `${id}: the two pads shown together: ${p.id}, ${pads[k + 1].id}`);
      for (const m of machines) assert.ok(dist(p, m.input) > 1.8 && dist(p, m.shelf) > 1.8, `${id}: pad ${p.id} on ${m.id}`);
    });
    const plots = sources.flatMap((s) => s.plots);
    plots.forEach((a, k) => {
      for (const b of plots.slice(k + 1)) assert.ok(dist(a, b) > 1.2, `${id}: fields overlap at ${a.x},${a.z}`);
      for (const m of machines) assert.ok(Math.abs(a.x - m.x) > 1.6 || Math.abs(a.z - m.z) > 1.4, `${id}: a plot inside ${m.id}`);
    });
    for (const m of machines) assert.ok(dist(m.shelf, COUNTER_ZONE) > 1.9 && dist(m.shelf, CASH_ZONE) > 1.5, id);
    for (const t of tables) for (const m of machines) assert.ok(dist(t, m.input) > 1.7 && dist(t, m) > 2, `${id}: table on ${m.id}`);
  }
});

LEVELS.forEach((level, i) => {
  test(`a robot chef finishes shop ${i + 1} (${level.id}) and it takes a good while`, () => {
    for (const seed of [3, 11]) {
      const b = new Bakery(saveAt(i), seed);
      const { t, unlocked, last } = play(b);
      if (seed === 3) console.log(`${level.id}: ${Math.round(t)} s, served ${b.save.served}, coins left ${b.save.coins}`);
      assert.ok(b.finished, `not finished after ${Math.round(t)} s: ${b.save.unlocked} served ${b.save.served} coins ${b.save.coins} cash ${b.cash} hands ${b.p.kind} ${b.p.stack} doing ${JSON.stringify(last)} stock ${JSON.stringify(b.stock)} at ${b.p.x.toFixed(1)},${b.p.z.toFixed(1)}`);
      assert.ok(t > 180, `${level.id} is over too quickly: ${Math.round(t)} s`);
      assert.ok(t < 420, `${level.id} drags: ${Math.round(t)} s`);
      assert.ok(unlocked[0][1] < 70, `${level.id}: the first expansion comes quickly`);
    }
  });
});

test('things regrow, machines cook, guests pay', () => {
  const save = normalizeSave(null);
  const b = new Bakery(save, 1);
  const plot = b.plots[0];
  b.p.x = plot.x;
  b.p.z = plot.z;
  b.step(0.2, { x: 0, z: 0 });
  assert.equal(b.p.kind, 'pumpkin');
  assert.equal(plot.ripe, false);
  b.p.x = 0;
  b.p.z = 1.8;
  for (let i = 0; i < 70; i++) b.step(0.1, { x: 0, z: 0 });
  assert.equal(plot.ripe, true);
  const oven = b.machines[0];
  b.p.x = oven.input.x;
  b.p.z = oven.input.z;
  b.p.kind = 'pumpkin';
  b.p.stack = 1;
  for (let i = 0; i < 31; i++) b.step(0.1, { x: 0, z: 0 });
  assert.equal(oven.ready, 1, 'one pie baked');
  assert.equal(b.p.kind, null);
  b.stock.pie = 3;
  for (let i = 0; i < 300 && b.cash === 0; i++) b.step(0.1, { x: 0, z: 0 });
  assert.ok(b.cash >= 3);
  b.p.x = CASH_ZONE.x;
  b.p.z = CASH_ZONE.z;
  for (let i = 0; i < 20; i++) b.step(0.2, { x: 0, z: 0 });
  assert.ok(save.coins > 0);
});

test('the basket has a size and holds one kind; the return basket empties it', () => {
  const b = new Bakery(normalizeSave(null), 2);
  for (const pl of b.plots.slice(0, 12)) {
    b.p.x = pl.x;
    b.p.z = pl.z;
    for (let i = 0; i < 3; i++) b.step(0.2, { x: 0, z: 0 });
  }
  assert.equal(b.p.stack, 5);
  b.p.x = 0;
  b.p.z = -0.4;
  for (let i = 0; i < 60; i++) b.step(0.1, { x: 0, z: 0 });
  assert.equal(b.p.stack, 0);
  assert.equal(b.p.kind, null);
});

test('a pad is paid a little at a time and keeps what was paid', () => {
  const save = normalizeSave(null);
  const b = new Bakery(save, 2);
  const pad = b.pads[0];
  save.coins = pad.cost - 2;
  b.p.x = pad.x;
  b.p.z = pad.z;
  for (let i = 0; i < 40; i++) b.step(0.2, { x: 0, z: 0 });
  assert.equal(save.paid.basket, pad.cost - 2);
  save.coins = 20;
  for (let i = 0; i < 40; i++) b.step(0.2, { x: 0, z: 0 });
  assert.ok(b.has('basket'));
  assert.equal(save.coins, 18);
  assert.equal(b.capacity, 9);
});

test('the chef cannot walk through machines or leave the yard', () => {
  const b = new Bakery(normalizeSave(null), 2);
  b.p.x = -2;
  b.p.z = -3.4;
  for (let i = 0; i < 60; i++) b.step(0.05, { x: -1, z: 0 });
  assert.ok(b.p.x > -4.7, `in the oven at ${b.p.x}`);
  for (let i = 0; i < 400; i++) b.step(0.05, { x: 1, z: 1 });
  assert.ok(b.p.x <= BOUNDS.x1 && b.p.z <= BOUNDS.z1);
});

test('old and damaged saves load safely', () => {
  for (const bad of [null, 5, 'x', { coins: -4, unlocked: 'all', paid: 3, level: 99 }, { shops: 7, done: 'yes' }]) {
    const s = normalizeSave(bad);
    assert.ok(s.coins >= 0 && s.level >= 0 && s.level < 12);
    assert.equal(s.done.length, 12);
    assert.equal(s.complete, false);
  }
  const old = normalizeSave({ coins: 40, unlocked: ['basket', 'field2', 'nope', 'basket'], paid: { chute: 5 }, served: 9, pies: 30 });
  assert.deepEqual(old.unlocked, ['basket', 'field2']);
  assert.deepEqual(old.paid, { chute: 5 });
  assert.equal(old.coins, 40);
  const finished = normalizeSave({ complete: true, unlocked: LEVELS[0].pads.map((p) => p.id) });
  assert.equal(finished.done[0], 3);
  assert.ok(isOpen(finished, 1));
});

test('shops open one after another and keep their own progress', () => {
  const s = normalizeSave({ coins: 12, unlocked: ['basket'] });
  assert.equal(enterShop(s, 1), false);
  s.done[0] = 3;
  assert.equal(enterShop(s, 1), true);
  assert.equal(s.coins, 0);
  s.coins = 7;
  assert.equal(enterShop(s, 0), true);
  assert.equal(s.coins, 12);
  assert.deepEqual(s.unlocked, ['basket']);
  const again = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.equal(enterShop(again, 1), true);
  assert.equal(again.coins, 7);
  enterShop(again, 0, true);
  assert.equal(again.coins, 0);
});

test('every 10th guest is a regular who tips more', () => {
  assert.equal(VIP_EVERY, 10);
  assert.ok(VIP_TIP > 0);
});
