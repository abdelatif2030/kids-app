import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LevelPlay, TOPIC_LEVELS } from '../src/letters/levels.js';
import { FreshMemory } from '../src/letters/fresh.js';

test('the vowel-mark level: listed first, every question recorded, one right card, all cards different', () => {
  assert.equal(TOPIC_LEVELS[0].id, 't_harakat');
  const mem = new FreshMemory(null, 999);
  const seen = new Set();
  for (let g = 0; g < 40; g++) for (const age of [2, 4, 7]) {
    mem.begin('t_harakat');
    const p = new LevelPlay('t_harakat', age, g * 31 + age, mem, 'meadow');
    for (const r of p.rounds) {
      assert.match(r.prompt, /^فين حرف .+ اللي عليه (فتحة|ضمة|كسرة)؟$/);
      assert.equal(r.options.filter((o) => o.id === r.answer).length, 1);
      assert.equal(new Set(r.options.map((o) => o.ch)).size, r.options.length);
      assert.ok(!r.options.some((o) => o.ch === 'أِ'));
      seen.add(r.key);
      mem.note(r.key);
    }
  }
  assert.ok(seen.size >= 100, `${seen.size}`);
});

const VOICED = JSON.parse(readFileSync(new URL('../src/letters/voiced.json', import.meta.url), 'utf8'));
test('the clock level: recorded hours, one right clock, no hour twice in a game', () => {
  for (const age of [3, 5, 7]) for (let s = 1; s < 20; s++) {
    const p = new LevelPlay('t_clock', age, s);
    assert.equal(new Set(p.rounds.map((r) => r.key)).size, p.rounds.length);
    for (const r of p.rounds) {
      assert.ok(VOICED.includes(r.prompt), r.prompt);
      assert.equal(r.options.filter((o) => o.id === r.answer).length, 1);
    }
  }
});
