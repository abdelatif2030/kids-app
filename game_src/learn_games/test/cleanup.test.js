// Closing a game must free it: a phone reloads the whole app when closed games pile up in memory.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const g of ['ball', 'ladders', 'maze', 'pattern', 'sort', 'treasure']) {
  const src = readFileSync(new URL(`../src/${g}/main.js`, import.meta.url), 'utf8');
  test(`${g}: dispose stops the hint and gives the graphics context back`, () => {
    assert.match(src, /this\._stopHint = idleHint\(/);
    const body = src.slice(src.indexOf('\n  dispose() {'));
    assert.match(body, /this\._stopHint\?\.\(\)/);
    assert.match(body, /forceContextLoss\(\)/);
  });
}
