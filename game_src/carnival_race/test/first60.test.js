// ROUND 3 item 7: first 60 seconds — the very first race is gentle and ends in a win; title/Play/tutorial wired.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('the very first race ends in a win for a scripted toddler (random steering, long-ish pauses)', () => {
  const rnd = lcg(11);
  const race = new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, firstRace: true, seed: 7 });
  const dt = 1 / 60; let t = 0, steer = 0, until = 0;
  while (race.phase !== 'done' && t < 300) {
    if (t >= until) { steer = rnd() * 2 - 1; until = t + 0.4 + rnd() * 0.8; }
    const throttle = rnd() < 0.15 ? 0 : 1;
    race.step(dt, { throttle, steer, item: false, trick: 0 }); race.events.length = 0; t += dt;
  }
  // eslint-disable-next-line no-console
  console.log('[first60] done=', race.phase, 'place=', race.result && race.result.place, 't=', t.toFixed(1));
  assert.equal(race.phase, 'done', 'the first race finishes');
  assert.equal(race.result.place, 1, 'and the child wins it');
});

test('first-race is wired from startRace (detected by no finishes yet) with gentle rivals', () => {
  assert.ok(/const firstEver = mode === 'race' && !\(this\.save\.stickers && this\.save\.stickers\.length\)/.test(main), 'firstEver detection');
  assert.ok(/firstRace: firstEver/.test(main), 'passed into the Race');
  const race = fs.readFileSync(new URL('../src/race.js', import.meta.url), 'utf8');
  assert.ok(/if \(opts\.firstRace\) c\.skill = Math\.min\(c\.skill, 0\.5\)/.test(race), 'gentle rivals for the first race');
});

test('title is alive, one big Play button, and a picture tutorial with voice', () => {
  assert.ok(main.includes("class: 'cr-btn gold cr-play'"), 'one big gold Play button');
  assert.ok(main.includes('this.startRace(this._playNextIndex())'), 'Play starts the next race');
  assert.ok(main.includes('_showTutorial') && main.includes('this._voiceSay('), 'picture tutorial uses the voice clips');
  assert.ok(/living title|slow circle around the funfair/.test(main), 'title camera is alive');
});
