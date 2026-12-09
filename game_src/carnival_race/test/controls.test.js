// Extra backlog #10: controls polish — auto-steer (age 3), big on-screen buttons, left-handed layout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalizeSave, emptySave } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('control preferences are optional and validated', () => {
  const s = emptySave();
  assert.equal(s.autoSteer, null);
  assert.equal(s.bigButtons, false);
  assert.equal(s.leftHanded, false);
  assert.equal(normalizeSave({ autoSteer: false }).autoSteer, false);
  assert.equal(normalizeSave({ autoSteer: true }).autoSteer, true);
  assert.equal(normalizeSave({}).autoSteer, null);
  assert.equal(normalizeSave({ bigButtons: true }).bigButtons, true);
  assert.equal(normalizeSave({ leftHanded: true }).leftHanded, true);
  assert.equal(normalizeSave({ bigButtons: 'yes' }).bigButtons, false);
});

test('main implements auto-steer, big buttons and left-handed layout', () => {
  assert.ok(main.includes('this.autoSteer = this.save.autoSteer === true'), 'auto-steer flag');
  assert.ok(main.includes('this.age <= 3'), 'auto-steer defaults on for the youngest');
  assert.ok(main.includes('this.bigButtons'), 'big buttons flag');
  assert.ok(main.includes('this.leftHanded'), 'left-handed flag');
  assert.ok(main.includes('this.input.btnSteer'), 'big buttons feed steering');
  assert.ok(main.includes('curvature(c.s + 6)'), 'auto-steer follows the road');
  assert.ok(main.includes("this.save.autoSteer = true") && main.includes("this.save.leftHanded = true"), 'settings save the controls');
});
