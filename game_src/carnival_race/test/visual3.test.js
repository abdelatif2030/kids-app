// ROUND 3 item 4: track identity — every track has a distinct far landmark (plus its own sky/tune/ambience).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('every track id has a landmark type, and the builder covers each type', () => {
  // the mapping literal must name every track
  for (const t of TRACKS) {
    assert.ok(new RegExp(`\\b${t.id}:\\s*'[a-z]+'`).test(world) || new RegExp(`\\b${t.id}:\\s*'`).test(world), `LANDMARKS has ${t.id}`);
  }
  assert.ok(world.includes('function makeLandmark('), 'a landmark builder exists');
  for (const type of ['lighthouse', 'arch', 'tent', 'pyramid', 'rocket', 'sandcastle', 'palm']) {
    assert.ok(world.includes(`type === '${type}'`), `builds a ${type} landmark`);
  }
});

test('the landmark is placed far from the road and skipped on the low tier', () => {
  assert.ok(/LANDMARKS\[track\.def\.id\]/.test(world), 'chosen by track id');
  assert.ok(/if \(!\(quality && quality\.low\) && LANDMARKS\[track\.def\.id\]\)/.test(world), 'skipped on the low tier');
  assert.ok(/farFromTrack\(track, x, z, 72\)/.test(world), 'placed far from the racing line');
});

test('each track still has its own sky variant, tune key and ambience colour (identity beyond the landmark)', () => {
  const trv = world.slice(world.indexOf('export const TRACK_VARIANTS'), world.indexOf('];', world.indexOf('export const TRACK_VARIANTS')));
  assert.equal((trv.match(/weather:\s*'[a-z]+'/g) || []).length, 14, '14 sky variants');
  const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
  assert.ok(audio.includes('this.trackPitch') && audio.includes('this.trackTempo') && audio.includes('this.ambFreq'), 'per-track tune key/tempo/ambience');
});
