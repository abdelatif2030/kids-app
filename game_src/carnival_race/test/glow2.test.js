// ROUND 3 item 3 (deepened): every road bulb gets an additive glow halo — a cheap neon/bloom feel (instanced).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('road bulbs carry additive glow halos (instanced, cheap)', () => {
  assert.ok(/const halos = new THREE\.InstancedMesh/.test(world), 'halo instanced mesh exists');
  assert.ok(/opacity: 0\.32, blending: THREE\.AdditiveBlending/.test(world), 'additive, translucent');
  assert.ok(/halos\.setColorAt\(/.test(world), 'halos coloured like the bulbs');
  assert.ok(/g\.add\(halos\)/.test(world), 'halos added to the road group');
});
