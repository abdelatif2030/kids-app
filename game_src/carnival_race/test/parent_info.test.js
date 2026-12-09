// ROUND 5h — a short parent information card (A.7 TODO), reachable from parent settings.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { t, setLang } from '../src/i18n.js';

test('parent-info strings exist and are bilingual', () => {
  setLang('ar');
  for (const k of ['parentInfo', 'piSafe', 'piTickets', 'piProgress', 'piControls']) {
    assert.ok(t(k) && t(k) !== k, `ar ${k}`);
  }
  setLang('en');
  assert.equal(t('parentInfo'), 'For parents');
  assert.ok(t('piSafe').length > 5);
});

test('main shows a parent info card opened from settings', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('showParentInfo()'), 'has showParentInfo');
  assert.ok(main.includes("line('piSafe')"), 'renders the kid-safety line');
  assert.ok(main.includes("onclick: () => this.showParentInfo()"), 'settings opens it');
});
