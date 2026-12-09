// ROUND 2 item 1b: true free-roam — open arena drive + ticket collecting + 5 mini-challenges + minimap model.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Roam, ROAM_CHALLENGES, ROAM_HALF } from '../src/roam.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

const at = (r, x, z) => { r.player.x = x; r.player.z = z; };

test('the plaza is open: driving and steering move the car freely in 2-D and it stays in bounds', () => {
  const r = new Roam();
  const x0 = r.player.x, z0 = r.player.z;
  for (let i = 0; i < 30; i++) r.step(1 / 60, { throttle: 1, steer: 0 });
  assert.ok(r.player.z > z0 + 1, 'drives forward');
  r.step(1 / 60, { throttle: 1, steer: 1 });
  // drive hard to a wall and confirm clamp
  for (let i = 0; i < 2000; i++) r.step(1 / 60, { throttle: 1, steer: 0.3 });
  assert.ok(Math.abs(r.player.x) <= ROAM_HALF && Math.abs(r.player.z) <= ROAM_HALF, 'stays inside the arena');
});

test('driving over tickets collects them', () => {
  const r = new Roam();
  const t = r.tickets[0];
  at(r, t.x, t.z);
  const ev = r.step(1 / 60, { throttle: 0, steer: 0 });
  assert.equal(t.live, false, 'ticket taken');
  assert.ok(r.collected >= 1);
  assert.ok(ev.some((e) => e.type === 'ticket'), 'ticket event');
});

test('the five mini-challenges can all be completed', () => {
  const r = new Roam();
  // balloons
  for (const b of r.balloons) { at(r, b.x, b.z); r.step(1 / 60, { throttle: 0, steer: 0 }); }
  assert.equal(r.ch.balloons, 1, 'all balloons popped');
  // rides
  for (const rd of r.rides) { at(r, rd.x, rd.z); r.step(1 / 60, { throttle: 0, steer: 0 }); }
  assert.equal(r.ch.rides, 1, 'three rides visited');
  // bell
  at(r, r.bell.x, r.bell.z); r.step(1 / 60, { throttle: 0, steer: 0 });
  assert.equal(r.ch.bell, 1, 'bell rung');
  // golden
  at(r, r.golden.x, r.golden.z); r.step(1 / 60, { throttle: 0, steer: 0 });
  assert.equal(r.ch.golden, 1, 'golden ticket found');
  // parade: stay near the moving parade for the required time
  for (let i = 0; i < 500; i++) { at(r, r.parade.x, r.parade.z); r.step(1 / 60, { throttle: 0, steer: 0 }); }
  assert.equal(r.ch.parade, 1, 'parade followed');
  assert.equal(r.challengeCount, 5, 'all five done');
  assert.equal(r.done, true);
});

test('the minimap model is normalised (0..1) and lists the live objects', () => {
  const r = new Roam();
  const mm = r.minimap();
  assert.ok(mm.player.x >= 0 && mm.player.x <= 1 && mm.player.z >= 0 && mm.player.z <= 1, 'player within 0..1');
  assert.ok(Array.isArray(mm.tickets) && mm.tickets.length >= 1, 'tickets listed');
  assert.ok(mm.rides.length === 3 && mm.balloons.length === 6, 'rides + balloons listed');
  assert.ok(mm.challenges && 'golden' in mm.challenges, 'challenge state included');
});

test('main wires free-roam: menu button, scene, minimap canvas, 5 challenges, i18n', () => {
  assert.equal(ROAM_CHALLENGES.length, 5, 'exactly five challenges');
  assert.ok(main.includes("this.startMode('freeroam')"), 'a free-roam button exists');
  assert.ok(main.includes('_roamFrame') && main.includes('_renderRoam'), 'roam update + render');
  assert.ok(main.includes("getContext('2d')"), 'a 2D minimap canvas is drawn');
  assert.ok(main.includes('_drawRoamMinimap'), 'minimap drawing method');
  assert.ok(/freeroam:\s*\[/.test(i18nSrc), 'freeroam label translated');
});
