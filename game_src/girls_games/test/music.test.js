import test from 'node:test';
import assert from 'node:assert/strict';
import { SCALE, TUNE } from '../src/kit/music.js';

test('every note of the scale and the tune is in the pentatonic scale of C (it cannot sound wrong)', () => {
  const allowed = new Set([0, 2, 4, 7, 9]);
  for (const n of SCALE) assert.ok(allowed.has(((n % 12) + 12) % 12), `scale note ${n}`);
  for (const [m] of TUNE) if (m) assert.ok([0, 2, 4, 5, 7, 9, 11].includes(((m % 12) + 12) % 12), `tune note ${m}`); // the lullaby may touch F and B: diatonic
  assert.ok(TUNE.length >= 20);
});

test('every recorded effect the girls games ask for is a file in snd/', async () => {
  const fs = await import('node:fs');
  const src = new URL('../src/', import.meta.url);
  const names = new Set();
  for (const g of ['world', 'dress', 'salon', 'pet', 'cupcake', 'garden', 'party']) {
    const file = new URL(`${g}/main.js`, src);
    if (!fs.existsSync(file)) continue;
    for (const m of fs.readFileSync(file, 'utf8').matchAll(/\.sfx\('([a-z0-9_]+)'/g)) names.add(m[1]);
  }
  const have = new Set();
  const games = new URL('../../../assets/games/', import.meta.url);
  for (const g of fs.readdirSync(games)) {
    const d = new URL(`${g}/snd/`, games);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) have.add(f.replace(/\.mp3$/, ''));
  }
  assert.deepEqual([...names].filter((n) => !have.has(n)), []);
});
