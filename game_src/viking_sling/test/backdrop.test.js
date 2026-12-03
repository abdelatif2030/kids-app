import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('Certification Sweep C: every fort has a distinct backdrop look', () => {
  const m = s.match(/const FORT_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'FORT_LOOK table exists in main.js');
  const rows = [...m[1].matchAll(/\{\s*sky: \[([^\]]+)\], wash: '([^']+)', ground: '(#[0-9a-f]+)', groundTop: '(#[0-9a-f]+)', ridge: '(#[0-9a-f]+)', dress: '(\w+)' \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}|${r[4]}|${r[5]}|${r[6]}`);
  assert.equal(rows.length, 16, 'one FORT_LOOK row per fort');
  assert.equal(new Set(rows).size, 16, 'all 16 backdrop looks are distinct');
  const dresses = [...m[1].matchAll(/dress: '(\w+)'/g)].map((r) => r[1]);
  for (const d of ['river', 'dunes', 'sea', 'palms', 'columns', 'temple', 'snow']) assert.ok(dresses.includes(d), `dressing ${d} is used`);
});

test('Certification Sweep C: the draw pass applies the per-fort look and never redraws the painting', () => {
  assert.ok(s.includes('const look = this._fortLook();'), '_draw picks the look by fort');
  assert.ok(s.includes('this.skyKey !== (this.li || 0)'), 'sky gradient is rebuilt per fort');
  assert.ok(s.includes("if (look.wash !== 'rgba(0,0,0,0)')"), 'the grade wash is applied over the painting');
  assert.ok(s.includes('this._ridge(g, cam * 0.7, look.ridge'), 'ridge colour comes from the look');
  assert.ok(s.includes('g.fillStyle = look.ground;'), 'ground colour comes from the look');
  assert.ok(s.includes("if (look.dress !== 'none') this._dress(g, look.dress, W, s, cam);"), 'themed dressing is drawn behind the fort');
});
