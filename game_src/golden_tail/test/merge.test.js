// G2 perf regression: characters and playground pieces are baked into one merged mesh
// per material (bakeMerge), keeping draw calls far below the <150 budget (was ~400).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDino, makeAnimal, makeMushroom, makeDeck, makeStrip } from '../src/models.js';
import { getArena } from '../src/data.js';

const meshes = (root) => { let n = 0; root.traverse((o) => { if (o.isMesh) n++; }); return n; };

test('G2: dino and animals are merged per rigid part', () => {
  const d = makeDino();
  assert.ok(meshes(d.root) <= 22, `dino ${meshes(d.root)}`);
  for (const kind of ['raccoon', 'bear', 'fox', 'bunny', 'cat']) {
    const a = makeAnimal(kind);
    assert.ok(meshes(a.root) <= 20, `${kind} ${meshes(a.root)}`);
  }
});

test('G2: playground pieces are merged', () => {
  const arena = getArena(5); // Oasis Cup: the biggest arena
  let worst = 0;
  for (const p of arena.platforms) worst = Math.max(worst, meshes(makeDeck(p, false)));
  assert.ok(worst <= 8, `deck meshes ${worst}`);
  const m = makeMushroom();
  assert.ok(meshes(m.root) <= 3, `mushroom ${meshes(m.root)}`);
  assert.ok(m.cap && m.cap.isMesh, 'mushroom cap stays a live mesh (it squashes)');
});
