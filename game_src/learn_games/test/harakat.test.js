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
