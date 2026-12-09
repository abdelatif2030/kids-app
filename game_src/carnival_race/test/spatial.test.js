// Depth backlog A.11/x11: stereo placement — pure pan/distance helpers and a real playAt() path for rival sounds.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { panFor, gainForDistance } from '../src/spatial.js';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('panFor maps a lateral offset to a clamped stereo pan', () => {
  assert.equal(panFor(0), 0);
  assert.equal(panFor(6, 12), 0.5);
  assert.equal(panFor(-6, 12), -0.5);
  assert.equal(panFor(100, 12), 1, 'clamped right');
  assert.equal(panFor(-100, 12), -1, 'clamped left');
  assert.equal(panFor(NaN), 0, 'bad input is centre');
  assert.ok(panFor(3, 12) > 0 && panFor(-3, 12) < 0);
});

test('gainForDistance is full near, floors at min far, and decreases monotonically', () => {
  assert.equal(gainForDistance(0), 1);
  assert.equal(gainForDistance(4), 1, 'still full at the near radius');
  assert.equal(gainForDistance(70), 0.12, 'floor at the far radius');
  assert.equal(gainForDistance(1000), 0.12, 'never below the floor');
  const a = gainForDistance(5), b = gainForDistance(30), c = gainForDistance(60);
  assert.ok(a > b && b > c, 'falls off with distance');
  assert.ok(gainForDistance(10, { min: 0.5 }) >= 0.5, 'custom floor respected');
});

test('audio has a stereo playAt() and main uses it for the rival honk', () => {
  assert.ok(audio.includes('createStereoPanner'), 'uses a StereoPannerNode');
  assert.ok(audio.includes('playAt(name, opts'), 'exposes playAt');
  assert.ok(audio.includes('this.play(name, opts.arg, g)'), 'routes the effect through the panner bus');
  assert.ok(audio.includes('bus || this.sfx'), 'play() accepts a destination bus');
  assert.ok(main.includes("from './spatial.js'"), 'main imports the helpers');
  assert.ok(/playAt\('honk', \{ pan: panFor\(/.test(main), 'rival honk is panned');
  assert.ok(main.includes('gainForDistance('), 'rival honk fades with distance');
});
