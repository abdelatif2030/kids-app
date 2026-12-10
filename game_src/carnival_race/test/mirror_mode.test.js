// ROUND 6 item 5 — "mirror drive": a gentle challenge mode (follow a friend's line). Stars only for finishing, no timer, no loss.
// (The other three gentle modes are noted PARTIAL in V2_CHECKLIST.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(mirror) {
  return new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, difficulty: 0, seed: 9, easy: true, mirror });
}
function drive(r, follow) {
  let t = 0;
  const p = r.player, mc = r.mirrorCar;
  while (r.phase !== 'done' && t < 400) {
    const steer = follow && mc ? Math.max(-1, Math.min(1, (mc.x - p.x) * 0.6)) : 0;
    r.step(DT, { throttle: 1, steer, item: false, trick: 0 });
    t += DT;
  }
  return r;
}

test('mirror mode sets a mirror car, finishes, and carries a finite closeness score', () => {
  const r = mk(true);
  assert.ok(r.mirrorCar, 'mirror car chosen');
  drive(r, true);
  assert.equal(r.phase, 'done');
  assert.ok(Number.isFinite(r.result.mirrorClose) && r.result.mirrorClose >= 0);
});

test('mirror mode: following the friend scores more than ignoring them', () => {
  const follow = drive(mk(true), true);
  const ignore = drive(mk(true), false);
  assert.ok(follow.mirrorClose > ignore.mirrorClose, `follow ${follow.mirrorClose} > ignore ${ignore.mirrorClose}`);
});

test('mirror mode is deterministic for the same seed', () => {
  const a = drive(mk(true), true), b = drive(mk(true), true);
  assert.equal(a.mirrorClose, b.mirrorClose);
  assert.equal(a.result.mirrorClose, b.result.mirrorClose);
});

test('main exposes the mirror mode (menu + launch + opts + title)', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
  assert.ok(main.includes("startMode('mirror')"), 'menu button');
  assert.ok(main.includes("startRace(firstIdx, 'mirror')"), 'launch');
  assert.ok(main.includes("mirror: mode === 'mirror'"), 'race opts');
  assert.ok(/mirror:\s*\[/.test(i18n), 'i18n mirror label');
});
