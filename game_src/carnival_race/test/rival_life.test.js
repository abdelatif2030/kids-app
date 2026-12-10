// ROUND 6 item 3 — rival life (horn + reactions). (Rival faces / crowd signs are noted PARTIAL in V2_CHECKLIST.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { RACERS, rivalHornNote } from '../src/data.js';

const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('each rival has a distinct horn pitch within a friendly range', () => {
  const notes = RACERS.map((r) => rivalHornNote(r.id));
  assert.equal(new Set(notes).size, RACERS.length, 'all rival horns distinct');
  assert.ok(notes.every((n) => n > 0.7 && n < 1.4), 'pitch multipliers are gentle');
});

test('the honk is pitched per rival and main passes each rival its pitch', () => {
  assert.ok(audio.includes('const m = Number(arg) || 1'), 'honk uses the pitch arg');
  assert.ok(audio.includes('300 * m'), 'horn frequency is pitched');
  assert.ok(main.includes('arg: rivalHornNote(e.car)'), 'main passes the rival pitch (playAt)');
  assert.ok(main.includes("this.sound.play('honk', rivalHornNote(e.car))"), 'main passes the rival pitch (play)');
});

test('rivals react (win/cheer) on the results podium', () => {
  assert.ok(main.includes('rivalsRow'), 'rival reactions row on results');
  assert.ok(main.includes('🥳'), 'winner reaction');
});
