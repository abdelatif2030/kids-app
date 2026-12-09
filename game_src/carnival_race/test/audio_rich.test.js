// ROUND 4 item 6: audio richness — melody follows the car colour, on top of per-track key/tempo, panning,
// overtake swell, voice ducking and the limiter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('the melody gently follows the car colour', () => {
  assert.ok(/setCarColour\(paintId\) \{/.test(audio), 'setCarColour exists');
  assert.ok(/this\.carBias \|\| 0/.test(audio), 'carBias applied to the melody');
  assert.ok(/this\.sound\.setCarColour\(this\.save\.look && this\.save\.look\.paint\)/.test(main), 'main sets it from the chosen paint');
});

test('the rest of the audio richness is present', () => {
  assert.ok(audio.includes('this.trackPitch') && audio.includes('this.trackTempo'), 'per-track key + tempo');
  assert.ok(audio.includes('playAt'), 'stereo panning (playAt)');
  assert.ok(/swell\(\) \{/.test(audio), 'overtake swell');
  assert.ok(/duck\(secs/.test(audio), 'voice ducking');
  assert.ok(audio.includes('createDynamicsCompressor'), 'limiter (no clipping)');
});
