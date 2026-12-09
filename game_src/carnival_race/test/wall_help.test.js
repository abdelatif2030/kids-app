// ROUND 5b — one gentle on-screen cue when the child keeps scraping a wall (accompanies the adaptive steering help).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i = 0) {
  const r = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: 0, seed: 5 });
  r.phase = 'race';
  return r;
}
function scrape(r, car, n) {
  const W = r.track.width / 2 - 1.1;
  let count = 0;
  for (let i = 0; i < n; i++) {
    car.x = W; car.vx = 6; car.v = 16; r.events.length = 0;
    r._drive(car, DT, { throttle: 1, steer: 1, item: false, trick: 0 });
    if (r.events.some((e) => e.type === 'wallHelp')) count++;
  }
  return count;
}
function calm(r, car, n) {
  car.x = 0; car.vx = 0;
  for (let i = 0; i < n; i++) r._drive(car, DT, { throttle: 1, steer: 0, item: false, trick: 0 });
}

test('the wall-help cue fires exactly once per scrape episode, and can fire again after recovery', () => {
  const r = mk(0);
  const c = r.player;
  assert.equal(scrape(r, c, 40), 1, 'cue shown once, not every frame');
  calm(r, c, 300);
  assert.ok(c.wallBump < 0.2, 'memory decayed');
  assert.equal(scrape(r, c, 40), 1, 'cue can fire again after the child has recovered');
});

test('rivals never emit the wall-help cue (only the child is helped)', () => {
  const r = mk(0);
  assert.equal(scrape(r, r.cars[1], 40), 0);
});

test('main handles the cue and the string exists bilingually', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
  assert.ok(main.includes("case 'wallHelp'"), 'main shows the cue');
  assert.ok(/wallHelp:\s*\[/.test(i18n), 'i18n has the wallHelp key');
});
