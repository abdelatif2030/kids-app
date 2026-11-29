import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Store, PADS, STATION_PADS, MOON_PADS, DISPENSER, RACKS, CHECKOUTS, BOUNDS, normalizeSave, starsFor, stationComplete } from '../src/sim.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

/** A robot manager: pays for pads, keeps the racks stocked, serves at the till when someone waits, gathers coins. */
function robot(st) {
  const p = st.p;
  if (p.stack === 0) st._unload = false;
  if (p.stack >= st.capacity) st._unload = true;
  const pad = st.pads.find((pd) => st.save.coins >= Math.min(pd.cost - (st.save.paid[pd.id] ?? 0), 20));
  const main = st.checkouts[0];
  const waiting = st._queue(main).some((s) => s.front) && !st.has(st.cfg.topPad);
  const rack = st.racks.filter((r) => st.open(r)).sort((a, b) => a.n - b.n)[0];
  const coins = st.checkouts.filter((c) => c.cash >= 6).sort((a, b) => b.cash - a.cash)[0];
  let target;
  if (pad) target = pad;
  else if (waiting && rack.n > 2) target = main.till;
  else if (coins && p.stack === 0) target = coins.coins;
  else if (st._unload || (p.stack > 0 && st.dispenser === 0)) target = { x: rack.x, z: rack.z + 0.9 };
  else if (rack.n < 6 || p.stack > 0) target = st.cfg.dispenser;
  else if (waiting) target = main.till;
  else target = coins ? coins.coins : main.till;
  return steer(st, target);
}

/** Grid path-finding round counters, racks and shelves: a distance map from the target, then downhill. */
const CELL = 0.5;
let FIELD = { key: '', d: null };
function steer(st, target) {
  const p = st.p;
  const W = Math.round((BOUNDS.x1 - BOUNDS.x0) / CELL);
  const H = Math.round((BOUNDS.z1 - BOUNDS.z0) / CELL);
  const solids = st._solids();
  const key = `${target.x.toFixed(1)},${target.z.toFixed(1)},${solids.length}`;
  const ci = (x, z) => [Math.max(0, Math.min(W - 1, Math.floor((x - BOUNDS.x0) / CELL))), Math.max(0, Math.min(H - 1, Math.floor((z - BOUNDS.z0) / CELL)))];
  if (FIELD.key !== key) {
    const blocked = new Uint8Array(W * H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = BOUNDS.x0 + (i + 0.5) * CELL;
      const z = BOUNDS.z0 + (j + 0.5) * CELL;
      if (solids.some(([x0, z0, x1, z1]) => x > x0 - 0.45 && x < x1 + 0.45 && z > z0 - 0.45 && z < z1 + 0.45)) blocked[j * W + i] = 1;
    }
    const d = new Float32Array(W * H).fill(1e9);
    const [ti, tj] = ci(target.x, target.z);
    d[tj * W + ti] = 0;
    const q = [[ti, tj]];
    while (q.length) {
      const [i, j] = q.shift();
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ni = i + di;
        const nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= W || nj >= H || blocked[nj * W + ni]) continue;
        if (d[nj * W + ni] > d[j * W + i] + 1) { d[nj * W + ni] = d[j * W + i] + 1; q.push([ni, nj]); }
      }
    }
    FIELD = { key, d };
  }
  const dx = target.x - p.x;
  const dz = target.z - p.z;
  const l = Math.hypot(dx, dz);
  if (l < 0.25) return { x: 0, z: 0 };
  const [i, j] = ci(p.x, p.z);
  if (FIELD.d[j * W + i] <= 1) return { x: dx / l, z: dz / l };
  let best = null;
  let bd = FIELD.d[j * W + i];
  for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const ni = i + di;
    const nj = j + dj;
    if (ni < 0 || nj < 0 || ni >= W || nj >= H) continue;
    const v = FIELD.d[nj * W + ni];
    if (v < bd) { bd = v; best = [ni, nj]; }
  }
  if (!best) return { x: dx / l, z: dz / l };
  const tx = BOUNDS.x0 + (best[0] + 0.5) * CELL - p.x;
  const tz = BOUNDS.z0 + (best[1] + 0.5) * CELL - p.z;
  const tl = Math.hypot(tx, tz) || 1;
  return { x: tx / tl, z: tz / tl };
}

test('a robot manager builds the whole space supermarket and the hyper checkout', () => {
  const save = normalizeSave(null);
  const st = new Store(save, 2);
  let t = 0;
  const at = {};
  while (!save.complete && t < 1500) {
    for (const e of st.step(1 / 30, robot(st))) if (e.type === 'unlock') at[e.pad] = Math.round(t);
    t += 1 / 30;
  }
  console.log('unlocked at (s):', JSON.stringify(at), 'served', save.served);
  assert.ok(save.complete, `not finished in ${Math.round(t)} s: ${save.unlocked.join(',')}`);
  assert.ok(t < 1200);
});

test('baskets: picked at the dispenser, stacked on the rack, taken by shoppers', () => {
  const save = normalizeSave(null);
  const st = new Store(save, 1);
  Object.assign(st.p, { x: DISPENSER.x, z: DISPENSER.z });
  for (let i = 0; i < 20; i++) st.step(0.1);
  assert.equal(st.p.stack, st.capacity);
  Object.assign(st.p, { x: RACKS[0].x, z: RACKS[0].z + 0.9 });
  for (let i = 0; i < 20; i++) st.step(0.1);
  assert.equal(st.p.stack, 0);
  assert.ok(st.racks[0].n > 0);
  let took = false;
  for (let i = 0; i < 300 && !took; i++) for (const e of st.step(0.1)) if (e.type === 'takeBasket') took = true;
  assert.ok(took);
});

test('the main till only works with the child there; robots work alone; coins pile up and are gathered', () => {
  const save = normalizeSave(null);
  const st = new Store(save, 4);
  st.racks[0].n = 12;
  Object.assign(st.p, { x: -8, z: -1 });
  let sold = 0;
  for (let i = 0; i < 600; i++) for (const e of st.step(0.1)) if (e.type === 'sold') sold++;
  assert.equal(sold, 0, 'nobody at the till');
  Object.assign(st.p, CHECKOUTS[0].till);
  for (let i = 0; i < 100; i++) for (const e of st.step(0.1)) if (e.type === 'sold') sold++;
  assert.ok(sold > 0, 'served with the child at the till');
  assert.ok(st.checkouts[0].cash > 0, 'coins on the pile');
  Object.assign(st.p, CHECKOUTS[0].coins);
  const before = save.coins;
  for (let i = 0; i < 30; i++) st.step(0.1);
  assert.ok(save.coins > before, `gathered ${save.coins} vs ${before}`);
  const r = new Store(normalizeSave({ unlocked: ['robot1'] }), 4);
  r.racks[0].n = 12;
  Object.assign(r.p, { x: -8, z: -1 });
  let robotSold = 0;
  for (let i = 0; i < 900; i++) for (const e of r.step(0.1)) if (e.type === 'sold' && e.by === 'robot') robotSold++;
  assert.ok(robotSold > 0, 'the robot cashier served');
});

test('pads keep partial payments; the stack grows with the upgrade; nobody leaves the station', () => {
  const save = normalizeSave({ coins: 10 });
  const st = new Store(save, 1);
  Object.assign(st.p, { x: PADS[0].x, z: PADS[0].z });
  for (let i = 0; i < 40; i++) st.step(0.1);
  assert.equal(save.paid.rack2, 10);
  assert.ok(!st.has('rack2'));
  assert.equal(new Store(normalizeSave({ unlocked: ['bigstack'] })).capacity, 10);
  for (let i = 0; i < 400; i++) {
    st.step(0.05, { x: Math.sin(i / 20), z: Math.cos(i / 31) });
    assert.ok(st.p.x >= BOUNDS.x0 && st.p.x <= BOUNDS.x1 && st.p.z >= BOUNDS.z0 && st.p.z <= BOUNDS.z1);
  }
});

test('damaged saves load safely', () => {
  for (const bad of [null, 3, 'x', { coins: -1, unlocked: 'x', paid: 4 }, { unlocked: ['nope', 'rack2', 'rack2'], paid: { hyper: 9999, robot1: 3 }, complete: true }]) {
    const s = normalizeSave(bad);
    assert.ok(s.coins >= 0 && Array.isArray(s.unlocked) && s.complete === false);
  }
  assert.deepEqual(normalizeSave({ unlocked: ['nope', 'rack2', 'rack2'], paid: { hyper: 9999, robot1: 3 } }).paid, { robot1: 3 });
});

test('shoppers never wait forever at an empty rack, delivery rockets dock, stars are earned', () => {
  const save = normalizeSave({});
  const st = new Store(save, 5);
  // drain the rack path: no baskets anywhere, dispenser empty
  st.dispenser = 0;
  st.rocketT = 9999; // keep rockets out of this part
  let gaveUp = false;
  for (let i = 0; i < 60 * 40 && !gaveUp; i++) {
    st.dispenser = 0; // the child never restocks in this test
    for (const e of st.step(1 / 60, { x: 0, z: 0 })) if (e.type === 'giveUp') gaveUp = true;
  }
  assert.ok(gaveUp, 'a shopper gave up kindly instead of waiting forever');
  // a rocket tops the dispenser up
  const st2 = new Store(normalizeSave({}), 5);
  st2.dispenser = 0;
  st2.rocketT = 0.01;
  let rocket = null;
  for (const e of st2.step(1 / 60, { x: 0, z: 0 })) if (e.type === 'rocket') rocket = e;
  assert.ok(rocket && st2.dispenser === 3, `rocket delivered ${rocket && rocket.add}, dispenser ${st2.dispenser}`);
  assert.equal(starsFor(0), 1);
  assert.equal(starsFor(39), 1);
  assert.equal(starsFor(40), 2);
  assert.equal(starsFor(90), 3);
});

const STATION_IDS = ['rack2', 'bigstack', 'robot1', 'shelves2', 'shuttle2', 'robot2', 'hyper'];
const finishedStation = () => normalizeSave({ unlocked: [...STATION_IDS], complete: true, served: 95, coins: 12 });

test('chapter 2: moon pads are appended with new stable ids and costs continue the station curve', () => {
  assert.deepEqual(PADS.slice(0, 7).map((p) => p.id), STATION_IDS, 'the seven station pads keep order and ids');
  assert.deepEqual(STATION_PADS.map((p) => p.id), STATION_IDS);
  assert.deepEqual(MOON_PADS.map((p) => p.id), ['moon_rack', 'moon_dome', 'moon_robot', 'moon_checkout']);
  assert.ok(MOON_PADS.every((p) => !STATION_IDS.includes(p.id)), 'moon ids are new');
  const costs = PADS.map((p) => p.cost);
  assert.deepEqual(costs, [...costs].sort((a, b) => a - b), 'one ascending coin curve across both chapters');
});

test('chapter 2: an old finished save loads finished, with the Moon newly available — never incomplete again', () => {
  const s = finishedStation();
  assert.equal(s.complete, true, 'chapter 1 stays complete');
  assert.equal(s.moonComplete, false);
  assert.equal(s.area, 'station');
  assert.ok(stationComplete(s));
  const moon = new Store(s, 3, 'moon');
  assert.equal(moon.area, 'moon', 'a finished station may travel');
  assert.equal(moon.complete, false, 'chapter 2 itself is not done yet');
  assert.deepEqual(moon.pads.map((p) => p.id), ['moon_rack', 'moon_dome'], 'moon pads are offered first two at a time');
  // a save that claims the Moon without finishing the station is sent back to the station, kindly
  const cheat = normalizeSave({ unlocked: ['rack2'], area: 'moon' });
  assert.equal(cheat.area, 'station');
  assert.equal(new Store(cheat, 3).area, 'station');
  assert.equal(new Store(normalizeSave({}), 3, 'moon').area, 'station', 'the sim itself refuses early travel');
  // a save written while on the Moon round-trips
  const onMoon = normalizeSave({ unlocked: [...STATION_IDS], complete: true, area: 'moon', paid: { moon_dome: 40 } });
  assert.equal(onMoon.area, 'moon');
  assert.equal(onMoon.paid.moon_dome, 40);
});

test('chapter 2: moon shoppers still leave kindly, and Earth-supply rockets top the moon dispenser', () => {
  const st = new Store(finishedStation(), 5, 'moon');
  st.dispenser = 0;
  st.rocketT = 9999;
  let gaveUp = false;
  for (let i = 0; i < 60 * 40 && !gaveUp; i++) {
    st.dispenser = 0;
    for (const e of st.step(1 / 60, { x: 0, z: 0 })) if (e.type === 'giveUp') gaveUp = true;
  }
  assert.ok(gaveUp, 'a moon shopper gave up kindly instead of waiting forever');
  const st2 = new Store(finishedStation(), 5, 'moon');
  st2.dispenser = 0;
  st2.rocketT = 0.01;
  let rocket = null;
  for (const e of st2.step(1 / 60, { x: 0, z: 0 })) if (e.type === 'rocket') rocket = e;
  assert.ok(rocket && st2.dispenser === 3, 'the Earth-supply rocket delivered baskets');
});

test('chapter 2: a robot manager builds the whole Moon base and the game reads fully complete', () => {
  const save = finishedStation();
  save.coins = 0;
  const servedBefore = save.served;
  const st = new Store(save, 7, 'moon');
  assert.equal(st.area, 'moon');
  let t = 0;
  const at = {};
  let moonEvent = false;
  while (!save.moonComplete && t < 1800) {
    for (const e of st.step(1 / 30, robot(st))) {
      if (e.type === 'unlock') at[e.pad] = Math.round(t);
      if (e.type === 'moonComplete') moonEvent = true;
    }
    t += 1 / 30;
  }
  console.log('moon unlocked at (s):', JSON.stringify(at), 'served', save.served);
  assert.ok(save.moonComplete, `moon not finished in ${Math.round(t)} s: ${save.unlocked.join(',')}`);
  assert.ok(moonEvent, 'the moonComplete event fired');
  assert.equal(save.complete, true, 'chapter 1 completion never regressed');
  assert.ok(st.allComplete && st.complete);
  assert.ok(save.served > servedBefore, 'moon service added happy shoppers to the shared count');
  assert.equal(starsFor(save.served), 3, 'stars still come from the one shared served counter');
  // and the finished whole game survives a save round-trip
  const back = normalizeSave(JSON.parse(JSON.stringify(save)));
  assert.equal(back.complete, true);
  assert.equal(back.moonComplete, true);
  assert.equal(new Store(back, 7, 'moon').allComplete, true);
});

test('G1 moon crystals: sprout on the Moon only, wait forever, and gather for coins', () => {
  const fin = normalizeSave({ unlocked: [...STATION_IDS], complete: true, served: 95, coins: 0 });
  const st = new Store(fin, 7, 'moon');
  assert.equal(st.area, 'moon');
  st.rocketT = 9999; st.spawnT = 9999; // quiet sky and doors: crystals only
  let spawned = null;
  for (let i = 0; i < 60 * 20 && !spawned; i++) {
    for (const e of st.step(1 / 60, { x: 0, z: 0 })) if (e.type === 'crystalSpawn') spawned = e;
  }
  assert.ok(spawned, 'a crystal sprouted on the Moon');
  const c = st.crystals[0];
  assert.ok(Math.abs(c.x) <= 9 && Math.abs(c.z) <= 8.5, 'inside the moon bounds');
  const before = st.save.coins;
  for (let i = 0; i < 60 * 30; i++) st.step(1 / 60, { x: 0, z: 0 });
  assert.ok(st.crystals.some((x) => x.id === c.id), 'the crystal never expired while the child idled');
  let got = null;
  for (let i = 0; i < 60 * 25 && !got; i++) {
    const dx = c.x - st.p.x, dz = c.z - st.p.z;
    const m = Math.hypot(dx, dz) || 1;
    for (const e of st.step(1 / 60, { x: dx / m, z: dz / m })) if (e.type === 'crystal') got = e;
  }
  assert.ok(got, 'walking over the crystal gathered it');
  assert.equal(st.save.coins, before + 6, 'a crystal pays six star coins');
});

test('G1 moon crystals: the station never grows any (chapter 1 untouched)', () => {
  const st = new Store(normalizeSave({}), 3, 'station');
  for (let i = 0; i < 60 * 120; i++) st.step(1 / 60, { x: 0, z: 0 });
  assert.equal(st.crystals.length, 0);
});
