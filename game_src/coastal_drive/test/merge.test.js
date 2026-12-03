// G2 perf regression: models are baked into one merged mesh per material (bakeMerge),
// so the visible draw calls stay far below the <150 budget. Counts are hard caps with
// headroom — if a model grows new unmerged parts, this fails before the fps does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makePalm, makeLamp, makeRailSegment, makeBush, makeCactus, makeSportsCar, makeTrafficCar } from '../src/models.js';

const meshes = (root) => { let n = 0; root.traverse((o) => { if (o.isMesh) n++; }); return n; };

test('G2: scenery props are merged (palm/lamp/rail/bush/cactus)', () => {
  assert.ok(meshes(makePalm(6)) <= 2, `palm ${meshes(makePalm(6))}`);
  assert.ok(meshes(makeRailSegment(48)) <= 2, `rail48 ${meshes(makeRailSegment(48))}`);
  assert.ok(meshes(makeLamp(1)) <= 2, `lamp ${meshes(makeLamp(1))}`);
  assert.ok(meshes(makeRailSegment(12)) <= 2, `rail ${meshes(makeRailSegment(12))}`);
  assert.ok(meshes(makeBush()) <= 1, `bush ${meshes(makeBush())}`);
  assert.ok(meshes(makeCactus()) <= 1, `cactus ${meshes(makeCactus())}`);
});

test('G2: cars are merged (body per material, wheels 3 meshes each)', () => {
  for (const id of ['striker', 'arrow', 'nightfall', 'volt']) {
    const c = makeSportsCar(id);
    assert.ok(meshes(c.body) <= 9, `${id} body ${meshes(c.body)}`);
    for (const w of c.wheels) assert.ok(meshes(w) <= 3, `${id} wheel ${meshes(w)}`);
    assert.ok(meshes(c.root) <= 24, `${id} total ${meshes(c.root)}`);
  }
  for (const kind of ['sedan', 'hatch', 'van', 'pickup', 'truck']) {
    const c = makeTrafficCar(kind, 1);
    assert.ok(meshes(c.root) <= 28, `${kind} total ${meshes(c.root)}`);
  }
});
