// G6 certification guard (2026-11-29): the shared kit configures VoiceCoach with
// clips {trick: 3, win: 2} per game, loaded from <game>/voice/<lang>/<event>_<n>.mp3.
// The five standalone games shipped with NO voice folder at all (baby_and_pet
// cycle 1: every clip request 404'd and the coach fell back to speechSynthesis,
// silent in the app WebView). girls_world had the clips; the standalones now
// carry the same set in their own folders. This test keeps them from vanishing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'assets', 'games');
const GAMES = ['baby_and_pet', 'butterfly_garden', 'cupcake_shop', 'little_princess_dress', 'little_salon', 'girls_world'];
const CLIPS = ['trick_1', 'trick_2', 'trick_3', 'win_1', 'win_2'];

for (const g of GAMES) {
  test(`voice clips present for ${g} (ar+en, trick x3, win x2)`, () => {
    for (const lang of ['ar', 'en']) {
      for (const c of CLIPS) {
        const p = join(ROOT, g, 'voice', lang, `${c}.mp3`);
        assert.ok(existsSync(p), `missing ${p}`);
        assert.ok(statSync(p).size > 5000, `suspiciously small ${p}`);
      }
    }
  });
}
