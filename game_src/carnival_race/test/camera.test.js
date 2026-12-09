// Phase 1 (v2): camera views for parents and reduce-motion. main.js builds DOM/WebGL and is not node-importable,
// so the rendering behaviour is pinned at source level (same pattern as polish.test.js); the save round-trip is
// tested for real through normalizeSave.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalizeSave, emptySave } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('save: camera view and a forced reduce-motion are kept; old/damaged saves fall back to chase + normal', () => {
  assert.equal(normalizeSave(null).cameraView, 'chase');
  assert.equal(normalizeSave({}).cameraView, 'chase');
  assert.equal(normalizeSave({ cameraView: 'high' }).cameraView, 'high');
  assert.equal(normalizeSave({ cameraView: 'sideways' }).cameraView, 'chase');
  assert.equal(normalizeSave({ reduceMotion: true }).reduceMotion, true);
  assert.equal(normalizeSave({ reduceMotion: 'yes' }).reduceMotion, undefined);
  assert.equal(emptySave().cameraView, 'chase');
});

test('camera: a parent can pick chase or high and the choice is remembered', () => {
  assert.ok(main.includes("this.cameraView = (this.save.cameraView || config.cameraView) === 'high'"), 'view chosen from save/config');
  assert.ok(main.includes('_settingsBtn'), 'gear button exists');
  assert.ok(main.includes('_openSettings'), 'settings sheet exists');
  assert.ok(main.includes("this.save.cameraView = 'high'"), 'high can be saved');
  assert.ok(main.includes("this.save.cameraView = 'chase'"), 'chase can be saved');
});

test('camera: speed pull-back and turn look-ahead exist and the high view sits further back', () => {
  assert.ok(main.includes('speedK'), 'speed-based pull-back present');
  assert.ok(main.includes('curvature(c.s + 10)'), 'turn look-ahead present');
  assert.ok(main.includes('high ? 10.5 : 7.6'), 'high sits further back than chase');
});

test('reduce motion: host config and saved override both force it, and it stills body + bob + camera sway', () => {
  assert.ok(main.includes('this._configReduce = !!config.reduceMotion'), 'host config honoured');
  assert.ok(main.includes('!!this.save.reduceMotion || this._configReduce'), 'saved override honoured');
  assert.ok(main.includes('const m = this.reduceMotion ? 0 : 1;'), 'body lean/pitch/bounce off under reduce-motion');
  assert.ok(main.includes('const bob = this.reduceMotion ? 0 :'), 'driving bob off under reduce-motion');
});
