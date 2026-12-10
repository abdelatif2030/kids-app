// Depth backlog A.9: distinct per-track ambience beds — the crowd/sea/wind noise bed takes a different colour per track (all synthesised).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');

test('each track sets its own ambience colour (frequency, Q, gain) in setTrack', () => {
  assert.ok(audio.includes('this.ambFreq = ['), 'per-track ambience frequency table');
  assert.ok(audio.includes('this.ambQ = ['), 'per-track ambience Q table');
  assert.ok(audio.includes('this.ambGain = ['), 'per-track ambience gain table');
  const m = audio.match(/this\.ambFreq = \[([^\]]+)\]/);
  assert.ok(m, 'frequency table found');
  const freqs = m[1].split(',').map((s) => Number(s.trim()));
  assert.equal(freqs.length, 14, 'fourteen tracks');
  assert.equal(new Set(freqs).size, 14, 'fourteen distinct ambience colours');
  assert.ok(freqs.every((f) => f > 100 && f < 2000), 'frequencies are audible band-pass centres');
});

test('the ambience bed uses the per-track colour and is re-applied when the track changes', () => {
  assert.ok(audio.includes('this.ambFreq || 520'), '_buildAmb uses the per-track frequency');
  assert.ok(audio.includes('this.ambQ ?? 0.5'), '_buildAmb uses the per-track Q');
  assert.ok(audio.includes('_applyAmbColor'), 'a helper pushes the colour onto the live bed');
  assert.ok(/setTrack[\s\S]{0,900}_applyAmbColor/.test(audio), 'setTrack re-applies the colour');
  assert.ok(audio.includes('this.ambGain || 0.05'), 'ambience() uses the per-track gain');
});

test('the ambience is still synthesised (no files, no network)', () => {
  assert.ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(audio), 'no network in audio.js');
});
