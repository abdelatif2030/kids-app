// G5 free-dev pins for «ركضة فوق مصر / Dash Over Egypt» (cloud_dash): the draw-call
// debt fix (instancing) + per-sky landmarks + landing juice live in main.js only —
// the sim's rules, levels and saves are untouched. Source-level pins like the other
// games' juice suites.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const sim = readFileSync(new URL('../src/sim.js', import.meta.url), 'utf8');

test('G5: the track is ONE InstancedMesh, not 132 tile meshes', () => {
  assert.match(main, /new THREE\.InstancedMesh\(this\.geo\.tile/);
  assert.match(main, /_setTileInstance\(ri, l/);
  assert.match(main, /_setTileColor\(ri, l\)/);
  assert.ok(!main.includes('trackGroup'), 'the old per-tile mesh group is gone');
  assert.ok(!main.includes('row.meshes'), 'no per-row mesh arrays remain');
});

test('G5: deco balloons are two InstancedMeshes; puffs trimmed 46 → 26', () => {
  assert.match(main, /this\.decoBalls = new THREE\.InstancedMesh/);
  assert.match(main, /this\.decoSticks = new THREE\.InstancedMesh/);
  assert.match(main, /for \(let i = 0; i < 26; i\+\+\)/);
});

test('G5: spike rows are one merged vertex-coloured geometry', () => {
  assert.match(main, /mergeGeometries\(parts\)/);
  assert.match(main, /vertexColors: true/);
  assert.match(main, /this\._spikeGeo/);
});

test('G5: every sky builds its landmark silhouettes (10 skies, Egypt places)', () => {
  assert.match(main, /_buildLandmarks\(idx\)/);
  for (const name of ['Cairo', 'Giza', 'Delta', 'Alexandria', 'Red Sea', 'Sinai', 'Siwa', 'Western Desert', 'Luxor', 'Aswan']) {
    assert.ok(main.includes(name), `landmark case missing: ${name}`);
  }
  assert.match(main, /this\.landmarkL = build\(-1\)/);
  assert.match(main, /this\.landmarkR = build\(1\)/);
});

test('G5: landing dust + squash/stretch juice is wired to real events', () => {
  assert.match(main, /this\.squashT = 1; \/\/ G5: landing squash/);
  assert.match(main, /this\._spawnDust\(\)/);
  assert.match(main, /this\.stretchT = 1/);
  assert.match(main, /k\.body\.scale\.set\(1 \+ 0\.14 \* this\.squashT/);
});

test('G5: the juice/instancing layer stays out of the sim', () => {
  for (const bad of ['InstancedMesh', 'landmark', 'squashT', 'mergeGeometries', '_spawnDust']) {
    assert.ok(!sim.includes(bad), `sim.js must not contain ${bad}`);
  }
});
