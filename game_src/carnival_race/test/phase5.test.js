// Phase 5 (v2): polish, accessibility and robustness. Pure data is run; UI wiring is pinned at source level
// (the real game needs WebGL/DOM, which this session has no browser for).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalizeSave, emptySave } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('bigger-text preference is optional, saved, and off by default', () => {
  assert.equal(emptySave().bigText, false);
  assert.equal(normalizeSave({ bigText: true }).bigText, true);
  assert.equal(normalizeSave({}).bigText, false);
  // old save compatibility: extra/unknown fields never break a load
  const s = normalizeSave({ tickets: 12, bigText: 'yes' });
  assert.equal(s.tickets, 12);
  assert.equal(s.bigText, false); // only a true boolean turns it on
});

test('bigger-text has real CSS and is applied to the root', () => {
  assert.ok(ui.includes('.cr-big .cr-title'), 'big-text title rule');
  assert.ok(ui.includes('.cr-big .cr-btn'), 'big-text button rule');
  assert.ok(main.includes("classList.toggle('cr-big'"), 'root gets the cr-big class from the preference');
  assert.ok(main.includes("this.save.bigText = true"), 'settings can turn it on');
});

test('robustness: safe areas, visibility pause, audio unlock and a frame-error guard', () => {
  assert.ok(ui.includes('env(safe-area-inset-top)') && ui.includes('env(safe-area-inset-bottom)'), 'safe-area padding');
  assert.ok(main.includes('visibilitychange') && main.includes('this.pause()'), 'pauses on app switch');
  assert.ok(main.includes("for (const ev of ['pointerup', 'touchend', 'click', 'keydown'])"), 'audio unlock on first touch/key');
  assert.ok(main.includes('carnival_race frame error'), 'a bad frame is caught, not fatal');
});

test('accessibility: keyboard, mute and reduced-motion are wired', () => {
  assert.ok(main.includes("window.addEventListener('keydown'"), 'keyboard play');
  assert.ok(main.includes('this.sound.setMuted') && main.includes('this.voice.setMuted'), 'mute silences music and voice');
  assert.ok(main.includes('prefers-reduced-motion'), 'honours the OS reduce-motion setting');
  assert.ok(ui.includes('@media (prefers-reduced-motion: reduce)'), 'reduced-motion CSS');
});

test('big buttons: primary actions meet a phone-friendly minimum height', () => {
  // the base .cr-btn min-height is 11u where u = 1% of the shorter side; on a 390px-tall phone that is ~43px of the
  // shorter side, but the button is placed at 100% scale of the longer dimension too — assert the rule exists and is big.
  const m = ui.match(/\.cr-btn\{[^}]*min-height:calc\(var\(--u\)\*([\d.]+)\)/);
  assert.ok(m, '.cr-btn has a min-height');
  assert.ok(Number(m[1]) >= 10, 'primary buttons are tall');
});
