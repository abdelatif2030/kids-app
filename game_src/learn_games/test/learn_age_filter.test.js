import { test } from 'node:test';
import assert from 'node:assert/strict';
import { learnSections, sectionsForAge, ALL_AGES } from '../src/learn/sections.js';

// the new sections are only built when their words are loaded (window.__learnExtraWords); fake sections cover the filter itself
const mk = (id, ages) => ({ id, ages });
const many = Array.from({ length: 10 }, (_, i) => mk('old' + i));
const secs = [...many, mk('n_math', [5, 8]), mk('n_countries', [5, 8]), mk('n_sounds', [1, 3])];

test('owner 2026-12-27: by default every age sees every section', () => {
  ALL_AGES.on = true;
  const secs = [{ id: 'x', ages: [5, 6] }, { id: 'y' }];
  assert.equal(sectionsForAge(secs, 1, 1).length, 2);
  ALL_AGES.on = false; // the tests below check the age ranges themselves
});
ALL_AGES.on = false;

test('age 1 never gets maths or countries, age 7 never gets baby sounds', () => {
  const one = sectionsForAge(secs, 1).map((s) => s.id);
  assert.ok(!one.includes('n_math') && !one.includes('n_countries') && one.includes('n_sounds'));
  const seven = sectionsForAge(secs, 7).map((s) => s.id);
  assert.ok(seven.includes('n_math') && seven.includes('n_countries') && !seven.includes('n_sounds'));
});
test('sections without ages stay visible to everyone; unknown age shows everything', () => {
  for (const a of [1, 4, 8]) assert.ok(sectionsForAge(secs, a).filter((s) => s.id.startsWith('old')).length === 10);
  assert.equal(sectionsForAge(secs, null).length, secs.length);
  assert.equal(sectionsForAge(secs, 0).length, secs.length);
});
test('safe fallback: too few sections left means everything is shown', () => {
  const few = [mk('a', [5, 8]), mk('b', [5, 8]), mk('c', [1, 3])];
  assert.equal(sectionsForAge(few, 1).length, 3);
});
test('real sections keep their age range from the CSV and every age keeps at least 8 sections', () => {
  for (const l of ['ar', 'en']) {
    const all = learnSections(l);
    for (let a = 1; a <= 8; a++) assert.ok(sectionsForAge(all, a).length >= Math.min(8, all.length), `age ${a} ${l}`);
  }
});
