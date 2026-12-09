// ROUND 5 — adaptive steering assist: if the child keeps scraping a wall, a gentle extra help rises for a few seconds
// so they settle back onto the road (and fades when driving clean). Rivals are unaffected.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i = 0, o = {}) {
  const r = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[i].difficulty, seed: 5, ...o });
  r.phase = 'race';
  return r;
}

test('adaptive help rises when the player scrapes a wall and fades after clean driving', () => {
  const r = mk(0);
  const c = r.player;
  const W = r.track.width / 2 - 1.1;
  c.v = 16;
  for (let i = 0; i < 30; i++) {
    c.x = W; // pinned at the right wall
    c.vx = 6; // still pushing outward
    r._drive(c, DT, { throttle: 1, steer: 1, item: false, trick: 0 });
  }
  assert.ok(c.wallBump > 0.3, `wallBump rises on scrapes (got ${c.wallBump})`);
  assert.ok(c.wallBump <= 1, 'clamped to 1');
  const peak = c.wallBump;
  // now drive clean down the middle for ~4 s -> the memory fades
  c.x = 0; c.vx = 0;
  for (let i = 0; i < 260; i++) r._drive(c, DT, { throttle: 1, steer: 0, item: false, trick: 0 });
  assert.ok(c.wallBump < 0.05, `wallBump fades when clean (was ${peak}, now ${c.wallBump})`);
});

test('adaptive help pulls a scraping car back toward the middle, gently, and never leaves the road', () => {
  const r = mk(0);
  const c = r.player;
  const W = r.track.width / 2 - 1.1;
  c.v = 14; c.x = W * 0.95; c.vx = 0; c.wallBump = 1; // right up against the wall, memory full, steering straight
  const x0 = c.x;
  for (let i = 0; i < 60; i++) r._drive(c, DT, { throttle: 1, steer: 0, item: false, trick: 0 });
  assert.ok(c.x < x0 - 0.5, `moves inward (from ${x0.toFixed(2)} to ${c.x.toFixed(2)})`);
  assert.ok(Math.abs(c.x) <= r.track.width / 2 + 0.001, 'stays on the road');
  assert.ok(Number.isFinite(c.x) && Number.isFinite(c.vx));
});

test('adaptive help never applies to AI rivals (only the child)', () => {
  const r = mk(0);
  const bot = r.cars[1];
  const W = r.track.width / 2 - 1.1;
  bot.v = 16;
  for (let i = 0; i < 30; i++) { bot.x = W; bot.vx = 6; r._drive(bot, DT, { throttle: 1, steer: 1, item: false, trick: 0 }); }
  assert.equal(bot.wallBump, 0, 'rivals never accrue wall memory');
});

test('a full robot race with the adaptive help still finishes and stays finite', () => {
  const r = mk(1, { easy: true });
  let t = 0;
  while (r.phase !== 'done' && t < 400) {
    const ai = r._ai(r.player, DT);
    r.step(DT, { throttle: 1, steer: ai.steer, item: !!r.player.item, trick: 0 });
    for (const c of r.cars) assert.ok(Number.isFinite(c.wallBump ?? 0) && Number.isFinite(c.vx));
    t += DT;
  }
  assert.equal(r.phase, 'done');
});
