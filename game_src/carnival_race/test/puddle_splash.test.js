// ROUND 5g — a soft water splash when the child drives into a puddle at speed (ROUND 4 item 2 partial).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i) {
  const r = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[i].difficulty, seed: 3 });
  r.phase = 'race';
  return r;
}

test('driving into a puddle at speed emits exactly one splash; a dry track emits none', () => {
  const puddleIdx = TRACKS.findIndex((t) => (t.puddles || []).length);
  assert.ok(puddleIdx >= 0, 'a track has puddle zones');
  const r = mk(puddleIdx);
  const c = r.player;
  c.v = 14; c.x = 0; c.s = r.puddles[0][0] - 5;
  let n = 0;
  for (let i = 0; i < 160; i++) { r.events.length = 0; r._drive(c, DT, { throttle: 1, steer: 0, item: false, trick: 0 }); if (r.events.some((e) => e.type === 'puddleSplash')) n++; }
  assert.equal(n, 1, 'exactly one splash on entry');

  const dryIdx = TRACKS.findIndex((t) => !(t.puddles || []).length);
  const d = mk(dryIdx);
  d.player.v = 14;
  let any = false;
  for (let i = 0; i < 160; i++) { d.events.length = 0; d._drive(d.player, DT, { throttle: 1, steer: 0, item: false, trick: 0 }); if (d.events.some((e) => e.type === 'puddleSplash')) any = true; }
  assert.equal(any, false, 'no splash on a dry track');
});

test('main plays a splash effect on the cue', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes("case 'puddleSplash'"), 'handles the splash cue');
  assert.ok(main.includes('_splash()'), 'has the splash effect');
});
