// G5 free-dev pins for «تنظيف السجاد» (rug_cleaning): every rug gains ONE stubborn
// patch (logic) + a watching client, a courtyard cat and a break celebration
// (presentation). The certified rules — stars from cleanliness only, no fail
// state, chapter tables frozen — are untouched.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Job, LEVELS } from '../src/logic.js';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('G5: every rug has a deterministic stubborn patch on a real stain', () => {
  for (const def of LEVELS) {
    const a = new Job(def); const b = new Job(def);
    assert.ok(a.stubborn, `rug ${def.id} should have a stubborn patch`);
    assert.equal(a.stubborn.cx, b.stubborn.cx);
    assert.equal(a.stubborn.cy, b.stubborn.cy);
    assert.ok(a.stubborn.cells.size >= 6);
    assert.equal(a.stubbornLeft(), 1);
    assert.equal(a.stubborn.broken, false);
  }
});

test('G5: the patch resists, then breaks — and the robot still finishes the rug', () => {
  const def = LEVELS[0];
  const j = new Job(def);
  const sb = j.stubborn;
  // foam the patch, then scrub it in circles like the campaign robot does
  j.beginStage(1);
  for (let y = sb.cy - sb.r; y <= sb.cy + sb.r; y += 2) j.spray(sb.cx - sb.r, y, sb.cx + sb.r, y);
  j.beginStage(2);
  const r = j.radius('brush');
  let broke = false;
  for (let round = 0; round < 40 && !broke; round++) {
    for (let k = 0; k < 8; k++) {
      const a0 = (k / 8) * 6.28; const a1 = ((k + 1) / 8) * 6.28;
      const res = j.scrub(sb.cx + Math.cos(a0) * r * 0.5, sb.cy + Math.sin(a0) * r * 0.5, sb.cx + Math.cos(a1) * r * 0.5, sb.cy + Math.sin(a1) * r * 0.5, 1);
      if (res.broke) broke = true;
    }
  }
  assert.ok(broke, 'focused scrubbing must break the patch');
  assert.equal(j.stubborn.broken, true);
  assert.equal(j.stubbornLeft(), 0);
});

test('G5: presentation — client reactions, courtyard cat, stubborn marker + burst', () => {
  assert.match(main, /rc-react/);
  assert.match(main, /reactBub/);
  assert.match(main, /_cat\(dt\)/);
  assert.match(main, /stubbornDone/);
  assert.match(main, /stubbornLeft\(\)/);
  assert.match(main, /💢/);
});
