// ROUND 5 quality round 2 — the round-5 additions stay deterministic on EVERY track (incl. the new puddle
// detection), and the round-5 save fields (decal ownership/look, voiceOn) persist and validate together.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS, normalizeSave, emptySave, buyCosmetic } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[i].difficulty, seed: 21 });
}
function runCapture(r) {
  let t = 0, splash = 0;
  while (r.phase !== 'done' && t < 400) {
    const ai = r._ai(r.player, DT);
    r.step(DT, { throttle: 1, steer: ai.steer, item: !!r.player.item, trick: 0 });
    for (const e of r.events) if (e.type === 'puddleSplash') splash++;
    t += DT;
  }
  return { place: r.cars.map((c) => c.place), splash, time: r.result.time };
}

test('determinism across all 10 tracks, including puddle splash count', () => {
  for (let i = 0; i < TRACKS.length; i++) {
    const a = runCapture(mk(i));
    const b = runCapture(mk(i));
    assert.deepEqual(a, b, `track ${TRACKS[i].id} is deterministic`);
  }
});

test('round-5 save fields persist and validate together', () => {
  const s = emptySave();
  s.tickets = 300;
  buyCosmetic(s, 'decal', 'dots');
  s.look.decal = 'dots';
  s.voiceOn = false;
  const n = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.equal(n.look.decal, 'dots', 'decal equipped persists');
  assert.equal(n.voiceOn, false, 'voiceOn off persists');
  assert.ok(n.cosmetics.decal.includes('dots'), 'decal ownership persists');
});
