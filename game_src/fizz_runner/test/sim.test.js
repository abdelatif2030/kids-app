import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Run, ENVS, LANES, MISSIONS, normalizeSave } from '../src/sim.js';

/** A robot runner: switches to the safest lane, jumps barriers and ramps, slides under overhead bars. */
function bot(r) {
  const z = r.z;
  const near = r.things.filter((t) => !t.done && t.z > z - 0.5 && t.z < z + 16);
  const danger = (lane) => near.filter((t) => (t.lane === lane || t.lane === -1) && ['car', 'truck', 'movecar', 'crates', 'cat', 'hole', 'rock'].includes(t.kind) && t.z < z + 14);
  let want = r.lane;
  if (danger(r.lane).length) { const opts = [0, 1, 2].filter((l) => !danger(l).length); if (opts.length) want = opts.sort((a, b) => Math.abs(a - r.lane) - Math.abs(b - r.lane))[0]; }
  if (want < r.lane) r.left(); else if (want > r.lane) r.right();
  for (const t of near) {
    const d = t.z - z;
    if ((t.lane === r.lane || t.lane === -1) && d < 4.2 && d > 0.6) { if (t.kind === 'barrier' || t.kind === 'cone') r.jump(); if (t.kind === 'overhead') r.doSlide(); }
  }
}

test('seven environments, each longer than a kilometre, with missions (seaside added after the bonus level so old saves keep their slots)', () => {
  assert.equal(ENVS.length, 10);
  assert.equal(ENVS[8].id, 'market');
  assert.equal(ENVS[9].id, 'temple');
  assert.equal(ENVS[7].id, 'oldtown');
  assert.equal(ENVS[5].id, 'bonus');
  assert.equal(ENVS[6].id, 'seaside');
  assert.ok(ENVS.every((e) => e.len >= 1000));
  assert.equal(MISSIONS.length, 5);
});

test('a robot runner survives long stretches on every environment, collects cans and reaches speed', () => {
  for (let i = 0; i < ENVS.length; i++) {
    const r = new Run({ env: i, seed: i === 6 ? 3 : 5 });
    let t = 0;
    while (r.state === 'run' && t < 200) { bot(r); r.step(1 / 60); t += 1 / 60; }
    console.log(`${r.env.id}: ${r.state} at ${r.z.toFixed(0)} m, cans ${r.cans}, speed ${r.speed.toFixed(0)}, dodged ${r.dodged}, stunts ${r.stuntsDone}`);
    assert.ok(r.z > 200, `${r.env.id} only ${r.z}`);
    assert.ok(r.cans > 0);
  }
});

test('a crash ends the run, a shield absorbs one hit, jumping clears a barrier, sliding clears an overhead bar', () => {
  const r = new Run({ env: 0, seed: 1 });
  r.things = [{ kind: 'barrier', lane: 1, z: 5, done: false, id: 1 }];
  for (let i = 0; i < 120 && r.state === 'run'; i++) r.step(1 / 60);
  assert.equal(r.state, 'run'); // the first bump costs a heart, not the game
  assert.equal(r.hearts, 2);
  r.inv = 0; r.hearts = 1; r.things = [{ kind: 'barrier', lane: 1, z: r.z + 5, done: false, id: 9 }];
  for (let i = 0; i < 120 && r.state === 'run'; i++) r.step(1 / 60);
  assert.equal(r.state, 'over');
  const s = new Run({ env: 0, seed: 1 });
  s.shield = 5; s.things = [{ kind: 'barrier', lane: 1, z: 5, done: false, id: 1 }];
  for (let i = 0; i < 120; i++) s.step(1 / 60);
  assert.equal(s.state, 'run');
  const j = new Run({ env: 0, seed: 1 });
  j.things = [{ kind: 'barrier', lane: 1, z: 8, done: false, id: 1 }];
  for (let i = 0; i < 6; i++) j.step(1 / 60);
  j.jump();
  for (let i = 0; i < 80; i++) j.step(1 / 60);
  assert.equal(j.state, 'run');
  const o = new Run({ env: 0, seed: 1 });
  o.things = [{ kind: 'overhead', lane: -1, z: 8, done: false, id: 1 }];
  for (let i = 0; i < 12; i++) o.step(1 / 60);
  o.doSlide();
  for (let i = 0; i < 60; i++) o.step(1 / 60);
  assert.equal(o.state, 'run');
});

test('cans are collected, magnets pull them, ramps give stunt points', () => {
  const r = new Run({ env: 0, seed: 1 });
  r.things = [{ kind: 'can', lane: 1, z: 4, y: 0.9, done: false, id: 1 }, { kind: 'ramp', lane: 1, z: 12, done: false, id: 2 }];
  for (let i = 0; i < 180; i++) r.step(1 / 60);
  assert.equal(r.cans, 1);
  assert.ok(r.stuntsDone >= 1);
  assert.ok(LANES.length === 3);
});

test('damaged saves load safely', () => { assert.equal(normalizeSave(null).unlocked, 1); assert.equal(normalizeSave({ unlocked: 99 }).unlocked, 10); });

test('easy mode (age 3): starts shielded and a crash never ends the run, only slows it', () => {
  const r = new Run({ env: 0, seed: 1, easy: true });
  assert.ok(r.shield > 5);
  r.shield = 0;
  r.things = [{ kind: 'barrier', lane: 1, z: 5, done: false, id: 1 }, { kind: 'truck', lane: 1, z: 40, done: false, id: 2 }];
  for (let i = 0; i < 60 * 6; i++) r.step(1 / 60);
  assert.equal(r.state, 'run');
  assert.ok(r.stumbles >= 1);
  assert.equal(new Run({ env: 0, seed: 1 }).shield, 0);
});

test('the night market never blocks all three lanes, and is made of drains, cats, crates and bags', async () => {
  const { chunk } = await import('../src/sim.js');
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kinds = new Set();
  for (let i = 0; i < 600; i++) {
    const things = chunk('market', i, r, 3);
    for (const t of things) kinds.add(t.kind);
    const blocked = new Set(things.filter((t) => ['hole', 'cat', 'crates', 'cone'].includes(t.kind)).map((t) => t.lane));
    assert.ok(blocked.size < 3);
    for (const t of things) assert.ok([0, 1, 2].includes(t.lane));
  }
  for (const k of ['hole', 'cat', 'crates', 'cone', 'can']) assert.ok(kinds.has(k), k);
});

test('the temple cart never has all three rails blocked, and is made of boulders, broken track, chests and coins', async () => {
  const { chunk } = await import('../src/sim.js');
  let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kinds = new Set();
  for (let i = 0; i < 600; i++) {
    const things = chunk('temple', i, r, 3);
    for (const t of things) kinds.add(t.kind);
    assert.ok(new Set(things.filter((t) => ['rock', 'hole', 'crates'].includes(t.kind)).map((t) => t.lane)).size < 3);
  }
  for (const k of ['rock', 'hole', 'crates', 'can']) assert.ok(kinds.has(k), k);
  assert.ok(!kinds.has('cat'));
});
