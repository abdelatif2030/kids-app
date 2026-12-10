// ROUND 6 item 6 — sound depth: per-track intro jingle + crowd roar swells, on top of the existing adaptive music,
// per-track key/tempo/ambience, panning and master limiter. (Fully separate per-track tunes remain PARTIAL.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('per-track intro jingle + crowd roar exist and are wired', () => {
  assert.ok(audio.includes('introJingle()'), 'jingle method');
  assert.ok(audio.includes('crowdRoar()'), 'roar method');
  assert.ok(main.includes('this.sound.introJingle()'), 'jingle plays at GO');
  assert.ok(main.includes('this.sound.crowdRoar()'), 'roar plays at lead/finish');
});

test('adaptive layers, per-track key/tempo, ambience and the master limiter are still present', () => {
  assert.ok(/DynamicsCompressor/.test(audio), 'master limiter (anti-clip)');
  assert.ok(audio.includes('setBright'), 'last-lap bright layer');
  assert.ok(audio.includes('this.trackPitch') && audio.includes('this.trackTempo'), 'per-track key + tempo');
  assert.ok(audio.includes('_applyAmbColor') || audio.includes('setMode(mode, true)'), 'per-track ambience applied');
});
