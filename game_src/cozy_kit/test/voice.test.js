// The game voice plays recorded clips only: anything without a recording stays silent (owner decision 2026-12-25).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VoiceCoach } from '../voice.js';

const played = [];
let spoken = 0;
let broken = false;
globalThis.Audio = class {
  constructor(src) { this.src = src; played.push(src); }
  play() { if (broken) { const e = new Error('no file'); e.name = 'NotSupportedError'; return Promise.reject(e); } return Promise.resolve(); }
  pause() {}
};
globalThis.window = { speechSynthesis: { speak: () => { spoken++; }, cancel() {}, getVoices: () => [] } };

test('the voice module never uses the device voice', () => {
  const src = readFileSync(new URL('../voice.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /speechSynthesis\s*[.&;)]|SpeechSynthesisUtterance|window\.speechSynthesis/);
});

test('an event or phrase variant without a clip is silent; a recorded one plays', () => {
  played.length = 0;
  const v = new VoiceCoach({ base: './', lang: 'ar', clips: { nitro: 1 }, cooldown: 0, gap: 0 });
  v.unlock();
  assert.equal(v.say('bump', 1), false, 'no recording for bump');
  assert.equal(v.say('nitro', 2), true);
  assert.equal(v.say('nitro', 3), false, 'the second nitro phrase is not recorded');
  assert.equal(v.say('nitro', 4), false, 'nor the third');
  assert.equal(v.say('nitro', 5), true, 'back to the recorded one');
  assert.deepEqual(played, ['./voice/ar/nitro_1.mp3', './voice/ar/nitro_1.mp3']);
  assert.equal(spoken, 0);
});

test('a clip file that cannot play stays silent and is not tried again', async () => {
  played.length = 0; broken = true;
  const v = new VoiceCoach({ base: './', lang: 'en', clips: {} });
  v.unlock();
  v.playClip('missing_1', 'text that must not be spoken');
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(v.playClip('missing_1', 'text'), false);
  assert.equal(played.length, 1);
  assert.equal(spoken, 0);
  broken = false;
});
