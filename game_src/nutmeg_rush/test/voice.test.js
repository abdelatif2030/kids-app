import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { VoiceCoach } from '../../cozy_kit/voice.js';

// Minimal browser stubs: VoiceCoach only touches Audio / speechSynthesis when speaking.
const played = [];
globalThis.Audio = class {
  constructor(src) { this.src = src; played.push(src); }
  play() { return Promise.resolve(); }
  pause() {}
};

test('refill event resolves to the dedicated clip per language', () => {
  for (const lang of ['ar', 'en']) {
    played.length = 0;
    const v = new VoiceCoach({ base: './', lang, clips: { refill: 1 } });
    v.unlock();
    assert.equal(v.voiceUrl('refill_1'), `./voice/${lang}/refill_1.mp3`);
    assert.equal(v.say('refill', 1000), true, `${lang}: say('refill') should speak`);
    assert.deepEqual(played, [`./voice/${lang}/refill_1.mp3`], `${lang}: refill must play refill_1.mp3, not the pickup placeholder`);
  }
});

test('the installed refill clips exist for both languages', () => {
  for (const lang of ['ar', 'en']) {
    const p = new URL(`../../../assets/games/nutmeg_rush/voice/${lang}/refill_1.mp3`, import.meta.url);
    assert.ok(existsSync(p), `missing assets/games/nutmeg_rush/voice/${lang}/refill_1.mp3`);
  }
});

test('main.js wires the refill event (manifest + case), not the pickup placeholder', () => {
  const src = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(src, /const NUTMEG_CLIPS = \{[^}]*refill: 1/, 'NUTMEG_CLIPS must declare refill: 1');
  const refillCase = src.slice(src.indexOf("case 'refill':"), src.indexOf("case 'refill':") + 220);
  assert.ok(refillCase.includes("this.voice.say('refill')"), 'refill case must say(\'refill\')');
  assert.ok(!refillCase.includes("say('pickup')"), 'refill case must not use the pickup placeholder');
});
