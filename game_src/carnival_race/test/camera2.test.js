// ROUND 3 item 2: camera — chase + high views, look-ahead, speed pull-back, smooth damping, and a
// new photo-finish slow orbit + snapshot flash (reduce-motion safe). Source-level guards (main.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('there are two views (chase + high) with speed pull-back and look-ahead, smoothly damped', () => {
  assert.ok(/const high = this\.cameraView === 'high'/.test(main), 'chase + high views');
  assert.ok(/high \? 10\.5 : 7\.6/.test(main), 'high sits further back');
  assert.ok(/const speedK = Math\.min\(1, c\.v \/ 30\)/.test(main), 'speed-based pull-back');
  assert.ok(/tr\.curvature\(c\.s \+ 10\)/.test(main), 'look-ahead reads the upcoming bend');
  assert.ok(/r\.camPos\.lerp\(want, damp\(7, dt\)\)/.test(main), 'smooth damped follow (never snappy/nauseating)');
});

test('photo finish: a slow orbit around the car + a snapshot flash, off for reduce-motion', () => {
  assert.ok(main.includes('_photoFinishCamera(dt)'), 'photo-finish camera exists');
  assert.ok(/if \(r\.finishT >= 0\) \{ this\._photoFinishCamera\(dt\); return; \}/.test(main), 'engages during the finish window');
  assert.ok(/const ang = 0\.6 \+ \(this\.reduceMotion \? 0 : r\.finishT \* 0\.5\)/.test(main), 'orbit stilled under reduce-motion');
  assert.ok(/if \(!this\.reduceMotion\) this\._photoFlash\(\)/.test(main), 'flash skipped under reduce-motion');
});
