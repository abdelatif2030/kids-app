// Phase 3 (v2): synthesised sound. audio.js talks to Web Audio (not node-importable), so the new sound features are
// pinned at source level and the main.js wiring is checked too — same pattern as the other source tests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('engine follows speed with gear-like pitch steps and a continuous tyre squeal', () => {
  assert.ok(audio.includes('gear-like pitch steps'), 'comment/marker');
  assert.ok(audio.includes('const gear = Math.min(4, Math.floor(v / 7))'), 'gears computed from speed');
  assert.ok(audio.includes('tyre(slip, ground'), 'tyre squeal method (ground-aware)');
  assert.ok(main.includes('this.sound.tyre(pp.slip, ground)'), 'tyre driven by the car slip + ground each frame');
});

test('crowd murmur bed and cheer exist and are wired to lead/finish', () => {
  assert.ok(audio.includes('ambience(on)'), 'crowd murmur bed');
  assert.ok(audio.includes('cheer()'), 'cheer method');
  assert.ok(audio.includes("case 'cheer':"), 'cheer sfx case');
  assert.ok(main.includes("case 'lead': S.play('lead'); S.cheer();"), 'cheer on taking the lead');
  assert.ok(main.includes("S.play('finish'); S.cheer();"), 'cheer at the finish');
});

test('voice lines duck the music (music gain drops then restores)', () => {
  assert.ok(audio.includes('duck(secs = 1.2)'), 'duck method');
  assert.ok(audio.includes('this.music.gain.setTargetAtTime(0.09, t, 0.05)'), 'music ducks down');
  assert.ok(audio.includes('this.music.gain.setTargetAtTime(0.32, t + secs, 0.25)'), 'music restores after');
  assert.ok(main.includes('_voiceSay(key) { this.sound.duck(1.2); this.voice.say(key); }'), 'voice is spoken through a ducking helper');
});

test('music has a last-lap bright layer and a small per-track tempo change', () => {
  assert.ok(audio.includes('setBright(on)'), 'bright layer switch');
  assert.ok(audio.includes('if (this.bright && inBar % 2 === 0) this.bell(chord[0] + 24'), 'bright bell layer scheduled');
  assert.ok(audio.includes('setTrack(index)'), 'per-track tempo');
  assert.ok(main.includes('this.sound.setTrack(index)'), 'track passed to the music');
  assert.ok(main.includes("S.setBright(true)"), 'last lap turns the bright layer on');
});

test('a spring creak plays when the car lands', () => {
  assert.ok(audio.includes("case 'creak':"), 'creak sfx');
  assert.ok(main.includes("S.play('land'); S.play('creak');"), 'creak plays on landing');
});
