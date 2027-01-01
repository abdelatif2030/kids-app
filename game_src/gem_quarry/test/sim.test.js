import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Quarry, LEVELS, T, W, SH, ROWS, HALLS, normalizeSave, recordWin, museumEntries, chapterOf, EXHIBITS } from '../src/sim.js';
import { robot } from './robot.js';

const DT = 1 / 30;

test('15 levels, ids and names frozen for old saves and the museum', () => {
  assert.deepEqual(LEVELS.map((l) => l.id), Array.from({ length: 15 }, (_, i) => i + 1));
  assert.equal(LEVELS[0].en, 'Quarry Gate'); assert.equal(LEVELS[6].en, 'Obelisk Quarry'); assert.equal(LEVELS[14].en, 'Master of Tura');
  assert.equal(LEVELS.slice(0, 10).every((l) => chapterOf(l) === 'aswan'), true);
  assert.equal(LEVELS.slice(10).every((l) => chapterOf(l) === 'tura'), true);
});

test('every level plays differently', () => {
  const keys = LEVELS.map((l) => `${l.jobs.join()}|${!!l.dark}`);
  assert.equal(new Set(keys).size, LEVELS.length);
});

test('a robot completes every level, each one long (about three minutes for a child)', () => {
  const times = [];
  for (const l of LEVELS) {
    const q = robot(new Quarry({ level: l.id }), 700);
    assert.equal(q.state, 'won', `level ${l.id} stuck in hall ${q.hall} job ${q.halls[q.hall].job} gems ${q.got}/${q.quota} obj ${q.halls[q.hall].done}/${q.halls[q.hall].total}`);
    times.push(`${l.id}:${q.t.toFixed(0)}s/${q.stars()}*`);
    // the robot never thinks, looks or misses: a child takes at least 1.4x as long
    assert.ok(q.t >= 135, `level ${l.id} too short: ${q.t.toFixed(0)}s`);
    assert.ok(q.t <= 420, `level ${l.id} too long: ${q.t.toFixed(0)}s`);
    assert.equal(q.scarabs, 3, `level ${l.id} scarabs`);
    assert.ok(q.stars() >= 2, `level ${l.id} stars`);
  }
  console.log(times.join(' '));
});

test('easy mode completes every level', () => {
  for (const l of LEVELS) assert.equal(robot(new Quarry({ level: l.id, easy: true }), 700).state, 'won', `easy ${l.id}`);
});

test('halls are deterministic and every hall has its job, door and enough gems', () => {
  for (const l of LEVELS) {
    const a = new Quarry({ level: l.id }); const b = new Quarry({ level: l.id });
    assert.deepEqual([...a.g], [...b.g]);
    for (const h of a.halls) {
      assert.equal(a.at(h.door, h.y0 + ROWS), T.DOOR);
      if (h.job !== 'gems' && h.job !== 'rain') assert.ok(h.total > 0, `level ${l.id} ${h.job}`);
      let gems = 0;
      for (let y = h.y0; y < h.y0 + ROWS; y++) for (let x = 0; x < W; x++) if (a.at(x, y) === T.GEM) gems++;
      if (h.job !== 'rain') assert.ok(gems >= a.cfg.quota + 2, `level ${l.id} hall gems ${gems}, three stars need spare gems`);
    }
    assert.equal(a.scarab.size, 3);
    assert.equal(a.H, HALLS * SH);
  }
});

test('nothing hurts: a boulder waits on the hero and nothing is ever lost', () => {
  const q = new Quarry({ level: 8 });
  const i = q.I(2, 3); q.g[i] = T.BOULDER; q.g[i + W] = T.E; q.hero.x = 2; q.hero.y = 4;
  for (let k = 0; k < 60; k++) q.step(DT);
  assert.equal(q.g[i], T.BOULDER);
  assert.equal(q.state, 'play');
});

test('taps on bedrock, lava and doors are ignored; a tap walks and digs', () => {
  const q = new Quarry({ level: 1 });
  assert.equal(q.tap(0, ROWS), false);
  assert.equal(q.tap(4, 3), true);
  for (let k = 0; k < 600 && q.goal !== null; k++) q.step(DT);
  assert.equal(q.hero.x, 4); assert.equal(q.hero.y, 3);
});

test('stars follow collection, never time; saves normalise', () => {
  const q = new Quarry({ level: 1 }); q.state = 'won';
  q.total = q.quota * HALLS; q.t = 9999; assert.equal(q.stars(), 1);
  q.total += 10; assert.equal(q.stars(), 2);
  q.scarabs = 3; assert.equal(q.stars(), 3);
  assert.deepEqual(normalizeSave(null), { unlocked: 1, stars: {}, muted: false });
  const s = normalizeSave({ unlocked: 99, stars: { 1: 9, x: 1, 12: 3 }, muted: 'yes' });
  assert.equal(s.unlocked, 15); assert.deepEqual(s.stars, { 1: 3, 12: 3 }); assert.equal(s.muted, false);
  const r = recordWin(null, 3, 2);
  assert.equal(r.unlocked, 4); assert.equal(recordWin(r, 3, 1).stars[3], 2);
});

test('old saves keep their progress', () => {
  const old = { unlocked: 10, stars: { 1: 3, 2: 3, 10: 3 }, muted: true };
  const s = normalizeSave(old);
  assert.deepEqual(s.stars, old.stars); assert.equal(s.unlocked, 11); assert.equal(s.muted, true);
});

test('museum: exhibits lock and unlock from the save stars', () => {
  const fresh = museumEntries(null);
  assert.equal(fresh.length, 15); assert.equal(EXHIBITS.length, 15);
  assert.ok(fresh.every((e) => !e.complete && e.fact[0] && e.fact[1] && e.icon));
  assert.equal(museumEntries({ unlocked: 11, stars: { 1: 3, 7: 2, 10: 1 } }).filter((e) => e.complete).length, 3);
});
