// ROUND 3 item 5: sound — overtake music swell + ground-aware tyres (dry/wet/sand), on top of the existing
// gear-step engine, last-lap bright layer, voice ducking and master limiter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('a music swell fires on overtake/lead, capped under the limiter', () => {
  assert.ok(/swell\(\) \{/.test(audio), 'Sound.swell exists');
  assert.ok(/Math\.min\(0\.42, base \* 1\.31\)/.test(audio), 'swell is capped (no clipping)');
  assert.ok(/S\.swell\(\)/.test(main), 'called on taking the lead');
  assert.ok(/this\.sound\.swell\(\);/.test(main), 'called on an overtake (rivalCheer)');
});

test('tyre sound changes with the ground (dry / wet / sand)', () => {
  assert.ok(/tyre\(slip, ground = 'dry'\)/.test(audio), 'tyre takes a ground argument');
  assert.ok(/ground === 'wet'/.test(audio) && /ground === 'sand'/.test(audio), 'wet + sand branches');
  assert.ok(/this\.sound\.tyre\(pp\.slip, ground\)/.test(main), 'main passes the computed ground');
  assert.ok(/'matrouh' \? 'sand'/.test(main), 'the beach track is sand');
  assert.ok(/onWet \? 'wet'/.test(main), 'puddle/rain is wet');
});

test('the adaptive/engine/ducking/limiter stack is still present', () => {
  assert.ok(audio.includes('setBright('), 'last-lap bright layer');
  assert.ok(audio.includes('engineUpdate('), 'engine follows speed/load (gear steps)');
  assert.ok(/duck\(secs/.test(audio), 'voice ducking');
  assert.ok(audio.includes('createDynamicsCompressor'), 'master limiter (no clipping)');
});
