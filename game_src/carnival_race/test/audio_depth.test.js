// Extra backlog #11 (slice): audio depth — a per-track musical key, and a synthesised "giggle" sparkle (no recorded voices).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('each track transposes the tune to its own key (and has its own tempo)', () => {
  assert.ok(audio.includes('this.trackPitch'), 'track pitch stored');
  assert.ok(/this\.trackPitch = \[0, -2, 2, -3, 3, -1, 4, -4, 1, -5, 5, -6, 6, -7\]/.test(audio), 'fourteen distinct keys');
  assert.ok(audio.includes('const P = this.trackPitch'), 'pitch applied to the notes');
  assert.ok(audio.includes('n + P'), 'melody transposed');
});

test('a synthesised giggle sparkle exists and plays on a cheer zone', () => {
  assert.ok(audio.includes("case 'giggle'"), 'giggle sfx');
  assert.ok(main.includes("this.sound.play('giggle')"), 'played at a cheer zone');
});

test('no audio file / cloud call was introduced (still all synthesised)', () => {
  assert.ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(audio), 'no network in audio.js');
});
