import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { LEVELS, reefClipName } from '../src/sim.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

// Minimal browser stubs: VoiceCoach only touches Audio / speechSynthesis when speaking.
const played = [];
globalThis.Audio = class {
  constructor(src) { this.src = src; played.push(src); }
  play() { return Promise.resolve(); }
  pause() {}
};

test('every reef maps to its narration clip stem', () => {
  assert.equal(LEVELS.length, 10);
  for (const lv of LEVELS) assert.equal(reefClipName(lv), `reef${lv.id}_1`);
});

test('a narration clip is installed for every reef in both languages', () => {
  for (const lv of LEVELS) for (const lang of ['ar', 'en']) {
    const p = new URL(`../../../assets/games/ocean_defense/voice/${lang}/${reefClipName(lv)}.mp3`, import.meta.url);
    assert.ok(existsSync(p), `missing assets/games/ocean_defense/voice/${lang}/${reefClipName(lv)}.mp3`);
  }
});

test('playClip resolves the reef clip per language and honours mute/lock', () => {
  for (const lang of ['ar', 'en']) {
    played.length = 0;
    const v = new VoiceCoach({ base: './', lang, clips: {} });
    assert.equal(v.playClip('reef3_1', 'fact'), false, 'locked coach must stay silent');
    v.unlock();
    assert.equal(v.playClip('reef3_1', 'fact'), true);
    assert.deepEqual(played, [`./voice/${lang}/reef3_1.mp3`]);
    v.setMuted(true);
    assert.equal(v.playClip('reef4_1', 'fact'), false, 'muted coach must stay silent');
    assert.equal(played.length, 1);
  }
});

test('album cards wire the speaker button to the reef clip', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('od-speak'), 'album card must render the speaker button');
  assert.ok(main.includes('playClip(reefClipName(lv)'), 'speaker button must play the reef clip');
  // The label must be a worded pill ('🔊 ' + listen), never a bare '🔊': the app
  // shell's shared_controls.js re-skins any bare-🔊 button as the sound toggle
  // and pins it to the corner, which would rip the button out of the card.
  assert.ok(main.includes("'🔊 ', t('listen')"), 'speaker button must carry the listen label');
  const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
  assert.ok(ui.includes('.od-speak'), 'ui.js must style the speaker button');
  assert.ok(ui.includes('min-height:max(52px'), 'speaker button must guarantee a >=52px tap target');
});
