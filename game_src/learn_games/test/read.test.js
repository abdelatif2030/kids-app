import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LevelPlay, TOPIC_LEVELS } from '../src/letters/levels.js';
import { FreshMemory } from '../src/letters/fresh.js';
import { ROUNDS } from '../src/letters/sim.js';

const lines = JSON.parse(readFileSync(new URL('../../../assets/games/learn_voice/lines.json', import.meta.url), 'utf8')).filter((l) => l.lang === 'ar');
const byText = new Map(lines.map((l) => [l.text, l.id]));

test('the reading level shows a written word, says nothing before the answer, and has one right picture', () => {
  assert.ok(TOPIC_LEVELS.some((l) => l.id === 't_read'));
  const mem = new FreshMemory(null, 2900);
  for (let g = 0; g < 40; g++) {
    mem.begin('t_read');
    const p = new LevelPlay('t_read', 5 + (g % 2), g * 17 + 3, mem, 'home');
    assert.equal(p.rounds.length, ROUNDS);
    for (const round of p.rounds) {
      assert.equal(round.mute, true);
      assert.ok(/[ً-ْ]/.test(round.prompt) || round.prompt.length > 0);
      assert.equal(round.options.filter((o) => o.id === round.answer).length, 1);
      assert.equal(new Set(round.options.map((o) => o.id)).size, round.options.length);
      // the word said after the answer has a clip on disk
      readFileSync(new URL(`../../../assets/games/learn_voice/ar/${byText.get(round.reward)}.mp3`, import.meta.url));
      mem.note(round.key);
    }
  }
});
