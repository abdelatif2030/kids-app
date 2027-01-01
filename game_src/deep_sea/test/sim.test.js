import test from 'node:test';
import assert from 'node:assert/strict';
import { Sea, LEVELS, robotSwim, normalizeSave, EAT } from '../src/sim.js';

function swim(opts, mode = 'robot') {
  const s = new Sea(opts);
  const dt = 1 / 30;
  const seen = { stages: [], bitten: 0, boss: 0, bossHit: 0, goal: 0, evolve: 0, dash: 0 };
  let since = 0;
  for (let i = 0; i < 700 * 30; i++) {
    if (mode === 'robot') { const m = robotSwim(s); s.setMove(m.x, m.z); if (m.dash) s.dash(); }
    for (const e of s.step(dt)) {
      if (e.type === 'stageDone') { seen.stages.push(Math.round(s.t - since)); since = s.t; }
      else if (e.type in seen) seen[e.type]++;
    }
    assert.ok(Number.isFinite(s.fish.x + s.fish.z + s.fish.cm), 'numbers stay sane');
    if (s.state !== 'play') break;
  }
  return { s, seen };
}

test('there are twelve seas, each its own look and its own four stages', () => {
  assert.equal(LEVELS.length, 12);
  assert.equal(new Set(LEVELS.map((l) => l.look)).size, 12);
  assert.equal(new Set(LEVELS.map((l) => l.stages.map((s) => s.type + (s.hazard || s.boss || s.item || s.kind || '')).join())).size, 12);
  for (const l of LEVELS) assert.equal(l.stages.length, 4);
});

for (let i = 0; i < LEVELS.length; i++) {
  test(`level ${i + 1} (${LEVELS[i].en}): the robot finishes it, and it takes a long while`, () => {
    let wins = 0;
    const times = [];
    for (let k = 0; k < 4; k++) {
      const { s, seen } = swim({ level: i, seed: 11 + i * 17 + k * 101 });
      console.log(`L${i + 1} seed${k}: ${s.state} stage ${s.stageIndex + 1} t=${s.t.toFixed(0)}s stages=${seen.stages} bites=${s.bites} cm=${s.fish.cm.toFixed(0)} eaten=${s.eaten} pearls=${s.pearls} by=${s.result?.by ?? ''}`);
      if (s.state === 'won') { wins++; times.push(s.t); assert.equal(seen.stages.length, 4); }
    }
    assert.ok(wins >= 3, `wins ${wins}/4`);
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    assert.ok(avg >= 140, `too short: ${avg.toFixed(0)}s`);
    assert.ok(avg <= 320, `too long: ${avg.toFixed(0)}s`);
  });
}

test('a fish that does not swim never finishes (try again, nothing is lost)', () => {
  const { s } = swim({ level: 0, seed: 2 }, 'none');
  assert.equal(s.state, 'lost');
});

test('carrying on starts from the stage that was reached, with its size', () => {
  const s = new Sea({ level: 0, stage: 2, pearls: 2 });
  assert.equal(s.stageIndex, 2);
  assert.equal(s.fish.cm, 24);
  assert.equal(s.pearls, 2);
  assert.equal(new Sea({ level: 11, stage: 1 }).evolved, true);
});

test('eating smaller creatures grows the fish; bigger ones cannot be eaten', () => {
  const s = new Sea({ level: 0, seed: 1 });
  s.creatures = [];
  s.rand = () => 0.99;
  const f = s.fish;
  const mk = (id, cm, x, z) => s.creatures.push({ id, kind: 'damsel', x, z, cm, a: 0, t: 0, y: 0, warn: 0, lunge: 0, cool: 9, ink: 0 });
  mk(900, f.cm * EAT - 1, f.x + Math.sin(f.a) * 0.6, f.z + Math.cos(f.a) * 0.6);
  mk(901, f.cm * 2, f.x - 0.5, f.z);
  const before = f.cm;
  s.step(1 / 30);
  assert.ok(f.cm > before);
  assert.ok(s.creatures.some((c) => c.id === 901));
});

test('a predator warns before it lunges; easy mode is gentler', () => {
  const s = new Sea({ level: 0, seed: 1 });
  s.creatures = [];
  s.creatures.push({ id: 950, kind: 'grouper', x: s.fish.x + 5, z: s.fish.z, cm: 60, a: -Math.PI / 2, t: 0, y: 0, warn: 0, lunge: 0, cool: 0, ink: 0 });
  s.rand = () => 0.99;
  s.t = 20;
  assert.ok(s.step(1 / 30).some((e) => e.type === 'warn'));
  assert.equal(s.lives, 4);
  assert.equal(new Sea({ easy: true }).lives, 5);
  assert.equal(s.dash(), true);
  assert.equal(s.dash(), false);
});

test('the boss can only be touched safely while it is dizzy', () => {
  const s = new Sea({ level: 0, stage: 3, seed: 4 });
  s.creatures = [];
  const b = s.boss;
  b.state = 'dizzy'; b.t = 3; b.x = s.fish.x + 1; b.z = s.fish.z;
  s.step(1 / 30);
  assert.equal(b.hp, b.max - 1);
});

test('a gift and a jump over the water', () => {
  const g = new Sea({ level: 0, seed: 3 });
  g.creatures = [];
  const it = g._spawnItem('shield');
  it.x = g.fish.x; it.z = g.fish.z;
  g.step(1 / 30);
  assert.ok(g.power.shield > 0);
  g.setMove(0, -1);
  let flew = false;
  let back = false;
  for (let i = 0; i < 400; i++) { g.step(1 / 30); if (g.fish.air) flew = true; if (flew && !g.fish.air) { back = true; break; } }
  assert.ok(flew && back);
});

test('old saves still load', () => {
  const v = normalizeSave({ unlocked: 99, stars: { 1: 3, 2: 9 }, best: { 1: 44.6 } });
  assert.equal(v.unlocked, 12);
  assert.equal(normalizeSave({ unlocked: 3, stars: { 3: 1 } }).unlocked, 4);
  assert.equal(normalizeSave({ unlocked: 8, stars: { 8: 2 } }).unlocked, 9);
  assert.deepEqual(v.stars, { 1: 3 });
  assert.deepEqual(v.best, { 1: 45 });
});
