// ROUND 2 item 8: sound depth — fun-spot sounds are now stereo-panned by their track side (bell/splash/bubbles),
// building on the existing rival-honk panning, voice ducking, per-track key/ambience and a master limiter.
// Source-level guards (main.js/audio.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');

test('fun-spot sounds are stereo-panned by their side of the track', () => {
  assert.ok(/case 'fun'[\s\S]{0,900}playAt[\s\S]{0,120}panFor/.test(main), 'bell/splash/bubbles panned with playAt + panFor');
  assert.ok(/spot\.x - pc\.x/.test(main), 'pan follows the spot lateral offset');
});

test('playAt clamps pan and gain, and falls back when there is no panner', () => {
  assert.ok(/const pan = Math\.max\(-1, Math\.min\(1/.test(audio), 'pan clamped to [-1,1]');
  assert.ok(/const gain = Math\.max\(0, Math\.min\(1/.test(audio), 'gain clamped to [0,1]');
  assert.ok(audio.includes('createStereoPanner'), 'uses a StereoPannerNode');
  assert.ok(/if \(!this\.ctx\.createStereoPanner\)/.test(audio), 'graceful mono fallback');
});

test('music ducks under the voice, and a limiter prevents clipping', () => {
  assert.ok(/this\.sound\.duck\(/.test(main), 'voice lines duck the bed');
  assert.ok(audio.includes('duck('), 'Sound.duck exists');
  assert.ok(audio.includes('createDynamicsCompressor'), 'a soft limiter is on the master bus');
});

test('adaptive music layers and per-track key exist (calm / bright last lap / key+tempo)', () => {
  assert.ok(/setMode\(/.test(audio) && /setBright\(/.test(audio), 'mode + bright last-lap layer');
  assert.ok(audio.includes('this.trackPitch') && audio.includes('this.trackTempo'), 'per-track key + tempo');
  assert.ok(audio.includes('this.ambFreq'), 'per-track ambience colour');
});
