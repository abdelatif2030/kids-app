// ROUND 6 (alternation) — "follow the parade": a gentle challenge (stay close to a drifting float). No timer, no loss,
// stars only for finishing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(parade) {
  return new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, difficulty: 0, seed: 6, easy: true, parade });
}
function drive(r) {
  let t = 0;
  while (r.phase !== 'done' && t < 400) { r.step(DT, { throttle: 1, steer: 0, item: false, trick: 0 }); t += DT; }
  return r;
}

test('parade mode sets the float, finishes, and carries a finite closeness score', () => {
  const r = mk(true);
  assert.ok(Number.isFinite(r.paradeS), 'float position set');
  drive(r);
  assert.equal(r.phase, 'done');
  assert.ok(Number.isFinite(r.result.paradeClose) && r.result.paradeClose >= 0);
});

test('parade mode is deterministic for the same seed', () => {
  const a = drive(mk(true)), b = drive(mk(true));
  assert.equal(a.paradeClose, b.paradeClose);
  assert.equal(a.result.paradeClose, b.result.paradeClose);
});

test('main exposes the parade mode (menu + launch + opts + title)', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
  assert.ok(main.includes("startMode('parade')"), 'menu button');
  assert.ok(main.includes("startRace(firstIdx, 'parade')"), 'launch');
  assert.ok(main.includes("parade: mode === 'parade'"), 'race opts');
  assert.ok(/parade:\s*\[/.test(i18n), 'i18n parade label');
});
