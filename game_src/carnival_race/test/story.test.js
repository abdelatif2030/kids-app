// Extra backlog #1: a gentle story moment per track (picture bubble, Arabic-first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_STORIES } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('every track has a story with a picture, Arabic and English text', () => {
  for (const tr of TRACKS) {
    const s = TRACK_STORIES[tr.id];
    assert.ok(s, `${tr.id} has a story`);
    assert.ok(s.emoji && s.emoji.length, `${tr.id} story has a picture`);
    assert.ok(s.ar && s.ar.length > 4, `${tr.id} story has Arabic`);
    assert.ok(s.en && s.en.length > 4, `${tr.id} story has English`);
  }
});

test('the story bubble soft-pauses the race until Play, and only for a single race', () => {
  assert.ok(main.includes('_showStoryCard(story)'), 'story card method');
  assert.ok(main.includes("if (mode === 'race')"), 'story only on a single race');
  assert.ok(main.includes('this._storyPaused = true'), 'race holds while the story is up');
  assert.ok(main.includes('if (this._storyPaused)'), 'race frame checks the story pause');
  assert.ok(main.includes("TRACK_STORIES[def.id]"), 'reads the track story');
});
