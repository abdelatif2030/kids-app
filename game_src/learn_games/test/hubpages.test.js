// The «اتعلّم» home: every section is in a group, pages of 8 (owner 2026-12-27).
import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, groupItems, PER_PAGE } from '../src/learn/hubpages.js';

test('every item lands in exactly one group, and no section id is named twice', () => {
  const ids = GROUPS.flatMap((g) => g.ids);
  assert.equal(new Set(ids).size, ids.length);
  const items = [...ids, 'something_new'].map((id) => ({ id }));
  const got = groupItems(items);
  assert.equal(got.reduce((n, g) => n + g.items.length, 0), items.length);
  assert.ok(got.find((g) => g.id === 'world').items.some((i) => i.id === 'something_new'));
  assert.equal(PER_PAGE, 8);
  assert.equal(got[0].items[0].id, 'situations');
});
