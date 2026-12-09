// ROUND 2 item 12: quality loop — the toddler + robot sweep across ALL tracks, hunting bad moments
// (finish, NaN, long stalls), and a per-frame profile. Prints a written record of the worst moments found.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const worldSrc = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const mainSrc = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const finite = (...xs) => xs.every((x) => Number.isFinite(x));

function toddler(trackIndex, seed) {
  const rnd = lcg(seed);
  const race = new Race(new TrackPath(TRACKS[trackIndex]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[trackIndex].difficulty, seed: 2 });
  const dt = 1 / 60; let t = 0, steer = 0, untilChange = 0, stall = 0, maxStall = 0, bad = 0;
  while (race.phase !== 'done' && t < 700) {
    if (t >= untilChange) { steer = rnd() * 2 - 1; untilChange = t + 0.3 + rnd() * 0.9; }
    const throttle = rnd() < 0.08 ? 0 : 1;
    race.step(dt, { throttle, steer, item: rnd() < 0.02, trick: 0 });
    race.events.length = 0;
    const p = race.player;
    if (!finite(p.v, p.s, p.progress, p.x)) bad++;
    // a "stuck" moment = trying to drive but barely moving for a while
    if (throttle > 0 && p.v < 0.5 && !p.finished) { stall += dt; maxStall = Math.max(maxStall, stall); } else stall = 0;
    t += dt;
  }
  return { race, t, maxStall, bad };
}

test('toddler finishes ALL 10 tracks with no NaN and no long stall', () => {
  for (let i = 0; i < TRACKS.length; i++) {
    const { race, t, maxStall, bad } = toddler(i, 100 + i * 7);
    // eslint-disable-next-line no-console
    console.log(`[toddler] ${TRACKS[i].id}: done=${race.phase === 'done'} t=${t.toFixed(1)}s place=${race.result ? race.result.place : '-'} maxStall=${maxStall.toFixed(2)}s badFrames=${bad}`);
    assert.equal(race.phase, 'done', `${TRACKS[i].id}: a toddler finishes`);
    assert.ok(race.result.place >= 1 && race.result.place <= 6, `${TRACKS[i].id}: valid place`);
    assert.equal(bad, 0, `${TRACKS[i].id}: no NaN in the player state`);
    assert.ok(maxStall < 5, `${TRACKS[i].id}: never stuck for 5s+ (got ${maxStall.toFixed(2)}s)`);
  }
});

test('robot (full throttle, centred) finishes ALL 10 tracks on easy AND normal', () => {
  for (const easy of [true, false]) {
    for (let i = 0; i < TRACKS.length; i++) {
      const race = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy, difficulty: TRACKS[i].difficulty, seed: 5 });
      const dt = 1 / 60; let t = 0;
      while (race.phase !== 'done' && t < 700) { race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 }); race.events.length = 0; t += dt; }
      assert.equal(race.phase, 'done', `${TRACKS[i].id} finishes (easy=${easy})`);
      assert.ok(finite(race.player.v, race.player.progress), `${TRACKS[i].id} finite state`);
    }
  }
});

test('quality-loop fixes: no per-frame allocs in world.update, resize guarded, lighter confetti on low tier', () => {
  assert.ok(/this\._upd \|\|=/.test(worldSrc), 'world.update reuses a scratch pool');
  assert.ok(/const spin = U\.spin\.makeRotationY/.test(worldSrc), 'the spin matrix is reused, not reallocated');
  assert.ok(/Math\.max\(1, w0\)/.test(mainSrc) && /Math\.max\(1, hh0\)/.test(mainSrc), 'resize guards a zero-size container');
  assert.ok(/this\.quality && this\.quality\.low \? 16 : 36/.test(mainSrc), 'confetti trimmed on the low tier');
});

test('profile: stepping a full 6-car field stays well under a 60fps frame budget', () => {
  const race = new Race(new TrackPath(TRACKS[9]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 3, seed: 7 });
  const dt = 1 / 60; const N = 3000;
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < N; i++) { race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 }); race.events.length = 0; if (race.phase === 'done') break; }
  const perFrame = Number(process.hrtime.bigint() - t0) / 1e6 / N;
  // eslint-disable-next-line no-console
  console.log(`[profile] 6-car oasis sim ~ ${perFrame.toFixed(4)} ms/frame`);
  assert.ok(perFrame < 3, `sim cheap (${perFrame.toFixed(4)} ms/frame)`);
});
