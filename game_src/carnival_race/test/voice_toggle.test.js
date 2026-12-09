// ROUND 5d — a separate "voice lines on/off" switch (silence spoken lines without muting all sound).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { emptySave, normalizeSave } from '../src/data.js';

test('voiceOn defaults on and is only turned off by an explicit false', () => {
  assert.equal(emptySave().voiceOn, true);
  assert.equal(normalizeSave({}).voiceOn, true);
  assert.equal(normalizeSave({ voiceOn: true }).voiceOn, true);
  assert.equal(normalizeSave({ voiceOn: false }).voiceOn, false);
  // survives a JSON round-trip (persisted with the profile)
  const s = normalizeSave({ voiceOn: false });
  assert.equal(normalizeSave(JSON.parse(JSON.stringify(s))).voiceOn, false);
});

test('main honours voiceOn when muting the narrator and offers a settings switch', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
  assert.ok(main.includes('this.voiceOn = this.save.voiceOn !== false'), 'reads voiceOn');
  assert.ok(main.includes('this.voice.setMuted(this.sound.muted || !this.voiceOn)'), 'narrator muted when voice off');
  assert.ok(main.includes("this.save.voiceOn = false"), 'settings can turn voice off');
  assert.ok(/voiceLines:\s*\[/.test(i18n), 'i18n has the voiceLines label');
});
