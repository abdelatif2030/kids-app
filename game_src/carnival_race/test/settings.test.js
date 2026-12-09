// Backlog A.8: parent settings — sound volume and steering help. Data + simulation run; audio/UI pinned at source.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalizeSave, emptySave, TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');

test('volume and steering-help are optional, validated, and default safely', () => {
  const s = emptySave();
  assert.equal(s.volume, 'normal');
  assert.equal(s.steerAssist, 'full');
  assert.equal(normalizeSave({ volume: 'quiet' }).volume, 'quiet');
  assert.equal(normalizeSave({ volume: 'loud' }).volume, 'loud');
  assert.equal(normalizeSave({ volume: 'earsplitting' }).volume, 'normal');
  assert.equal(normalizeSave({ steerAssist: 'light' }).steerAssist, 'light');
  assert.equal(normalizeSave({ steerAssist: 'nope' }).steerAssist, 'full');
});

test('the race takes the steering-help level and defaults to full', () => {
  const track = new TrackPath(TRACKS[0]);
  const full = new Race(track, { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 1 });
  assert.equal(full.assist, 'full');
  const light = new Race(track, { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 1, assist: 'light' });
  assert.equal(light.assist, 'light');
});

test('audio exposes a volume multiplier and main applies it + passes the assist', () => {
  assert.ok(audio.includes('setVolume(mult)'), 'sound has setVolume');
  assert.ok(audio.includes('this.volMult'), 'volume multiplier stored');
  assert.ok(main.includes("this.sound.setVolume("), 'main applies the saved volume');
  assert.ok(main.includes('assist: this.save.steerAssist'), 'main passes steering help into the race');
  assert.ok(main.includes("this.save.volume = v"), 'settings can change the volume');
  assert.ok(main.includes("this.save.steerAssist = v"), 'settings can change steering help');
});
