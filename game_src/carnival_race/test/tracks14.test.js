// ROUND 6 item 2 — four new tracks (total 14), each fully authored with its own tables, emoji, background, landmark.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_COUNT, TRACK_STORIES, TRACK_SECRETS, TRACK_SPRINGS, TRACK_RAINBOW, TRACK_SHORTCUT, TRACK_FUN } from '../src/data.js';

const NEW = ['nilebridge', 'carousel', 'pyramids', 'alley'];

test('four new tracks make 14 total, each fully authored', () => {
  assert.equal(TRACK_COUNT, 14);
  assert.equal(TRACKS.length, 14);
  for (const id of NEW) {
    const t = TRACKS.find((x) => x.id === id);
    assert.ok(t, `${id} exists`);
    assert.ok(t.ar && t.en && t.points.length >= 8 && t.hazards.length >= 1 && t.ramps.length >= 1, `${id} authored`);
    for (const tbl of [TRACK_STORIES, TRACK_SECRETS, TRACK_SPRINGS, TRACK_RAINBOW, TRACK_SHORTCUT, TRACK_FUN]) assert.ok(tbl[id], `${id} present in every per-track table`);
  }
});

test('each new track has an emoji, a background and a landmark type', () => {
  const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
  const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
  for (const id of NEW) {
    assert.ok(ui.includes(id + ':'), `${id} ui entry`);
    assert.ok(new RegExp(`\\b${id}:\\s*'[a-z]+'`).test(world), `${id} landmark mapping`);
  }
});
