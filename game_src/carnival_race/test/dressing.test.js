// G2 free-dev regression: the moulid dressing (Phase 2D's promised, previously
// unbuilt dressing) exists and is wired into every track's world: fanous lantern
// strings over the start gate and across the track, tahtib frames at the gate.
// Source-level test (world.js builds canvas textures at module scope, so it is
// not node-importable — same pattern as coastal_drive's backdrop.test.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const s = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('G2: fanous lantern strings + tahtib gate dressing are built', () => {
  assert.ok(s.includes('function makeFanous('), 'fanous lantern builder');
  assert.ok(s.includes('function makeLanternString('), 'sagging lantern string builder');
  assert.ok(s.includes('function makeTahtibX('), 'tahtib crossed-sticks builder');
  assert.ok(s.includes('function makeTrackLanternString('), 'track-spanning lantern string');
});

test('G2: dressing is wired into the start arch and every track world', () => {
  const arch = s.slice(s.indexOf('function makeStartArch'), s.indexOf('function makeBalloonArch'));
  assert.ok(arch.includes('makeLanternString(w, 10.6'), 'two lantern strings over the gate');
  assert.ok(arch.includes('makeTahtibX()'), 'tahtib frames flank the gate');
  const world = s.slice(s.indexOf('export class World'));
  assert.ok(world.includes('makeTrackLanternString(track, s)'), 'strings span the track');
  assert.ok(world.includes('race.inTunnel(s)'), 'strings skip tunnels (and the loop via upAt)');
  assert.ok(world.includes('mergeByMaterial(lanterns)'), 'strings are baked into few draws');
});
