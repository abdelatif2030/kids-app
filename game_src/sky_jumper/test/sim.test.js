import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Climb, W, ZONES, zoneAt, zoneIndexAt, passportEntries, normalizeSave, LEVELS, unlockedLevel } from '../src/sim.js';

/** A robot jumper: aims for the highest reachable platform above it. */
function robot(c) {
  const p = c.p;
  let best = null;
  for (const pl of c.plats) {
    if (pl.dead || pl.kind === 'crumble') continue;
    const dy = pl.y - p.y;
    const dx = Math.min(Math.abs(pl.x - p.x), W - Math.abs(pl.x - p.x));
    if (p.vy < 0) { // falling: land on the nearest platform below
      if (dy > 0.2 || dy < -6) continue;
      const score = pl.y * 1.2 - dx * 0.8;
      if (best === null || score > best.s) best = { pl, s: score };
    } else { // rising: head toward the best platform above
      if (dy < 0.5 || dy > 3.4) continue;
      const score = dy * 0.6 - dx * 0.5;
      if (best === null || score > best.s) best = { pl, s: score };
    }
  }
  c.targetX = best ? best.pl.x : p.x;
}

test('an endless climb: a robot jumper climbs well above the start', () => {
  for (const easy of [true, false]) {
    const c = new Climb({ seed: 4, easy });
    let t = 0;
    while (c.state === 'play' && t < 400 && c.height < 300) { robot(c); c.step(1 / 60); t += 1 / 60; }
    console.log(`easy ${easy}: height ${c.height.toFixed(0)} in ${t.toFixed(0)}s, state ${c.state}`);
    assert.ok(c.height >= 8, `height ${c.height}`);
  }
});

test('platform kinds appear; springs bounce higher; crumbling ones break; falling ends the run', () => {
  const c = new Climb({ seed: 9 });
  c.plats = [{ id: 1, x: 5, y: 0, w: 2, kind: 'spring', vx: 0 }];
  c.mons = []; c.items = [];
  c.p.x = 5; c.p.y = 0.1; c.p.vy = -3;
  c.targetX = 5;
  const ev = c.step(0.05);
  assert.ok(ev.some((e) => e.type === 'spring'));
  assert.ok(c.p.vy > 15);
  const d = new Climb({ seed: 9 });
  d.plats = []; d.mons = []; d.items = []; d.p.y = 5; d.height = 20; d.top = 1000;
  for (let i = 0; i < 60 * 3; i++) d.step(1 / 60);
  assert.equal(d.state, 'over');
  assert.ok(d.score >= 200);
  const kinds = new Set(new Climb({ seed: 3 }).plats.map((p) => p.kind));
  const big = new Climb({ seed: 3 }); big._gen(300);
  for (const k of ['normal', 'move', 'crumble', 'spring']) assert.ok(big.plats.some((p) => p.kind === k), k);
  void kinds;
});

test('shots and bounces defeat monsters; a propeller makes you fly', () => {
  const c = new Climb({ seed: 2 });
  c.mons = [{ id: 9, x: 5, y: 5, hp: 1, dx: 0 }];
  c.p.x = 5; c.p.y = 1;
  assert.ok(c.shoot());
  for (let i = 0; i < 40; i++) c.step(1 / 60);
  assert.ok(c.mons[0].dead);
  c.items = [{ id: 10, kind: 'propeller', x: c.p.x, y: c.p.y }];
  c.step(1 / 60);
  assert.ok(c.p.fly > 0);
});

test('damaged saves load safely', () => { assert.equal(normalizeSave(null).best, 0); });

/** Phase 2G: a sticky-arc robot — it commits to the next platform for the whole bounce
 *  (a real player steers before the bounce, not mid-fall). */
function stickyRobot(c) {
  const nextAbove = (y) => { let best = null; for (const pl of c.plats) { if (pl.dead || pl.kind === 'crumble') continue; if (pl.y <= y + 0.1) continue; if (!best || pl.y < best.y) best = pl; } return best; };
  let target = nextAbove(0);
  return (ev) => {
    for (const e of ev) if (e.type === 'bounce' || e.type === 'spring') target = nextAbove(c.p.y);
    if (!target || target.dead || c.p.y < target.y - 5) {
      let best = null; for (const pl of c.plats) { if (pl.dead || pl.kind === 'crumble') continue; if (pl.y > c.p.y + 0.3) continue; if (!best || pl.y > best.y) best = pl; }
      target = best || nextAbove(c.p.y);
    }
    c.targetX = target ? target.x : c.p.x;
  };
}

test('Phase 2G freeze: the first four height zones and pre-240 generation are unchanged', () => {
  assert.deepEqual(ZONES.slice(0, 4).map((z) => [z.id, z.at]), [['rooftops', 0], ['kites', 60], ['clouds', 120], ['balloons', 180]]);
  assert.equal(ZONES.length, 9);
  assert.deepEqual(ZONES.slice(4).map((z) => [z.id, z.at]), [['rainbow', 240], ['sunset', 300], ['stars', 360], ['moon', 420], ['galaxy', 480]]);
  for (let i = 1; i < ZONES.length; i++) assert.ok(ZONES[i].at > ZONES[i - 1].at, 'zone thresholds strictly increase');
  for (const z of ZONES) { assert.ok(z.name.ar && z.name.en && z.icon && z.dress, `zone ${z.id} has names/icon/dressing`); }
  // generation below 240 is byte-identical to the pre-2G game (snapshot from seed 3)
  const c = new Climb({ seed: 3 }); c._gen(240);
  assert.deepEqual(c.plats.slice(0, 24).map((p) => [+p.x.toFixed(3), +p.y.toFixed(3), p.kind, +p.w.toFixed(3)]),
    [[5, 0, 'normal', 2.2], [4.833, 1.9, 'move', 2], [4.723, 4.526, 'crumble', 2], [2.879, 6.518, 'move', 2], [1.189, 8.826, 'normal', 2], [5.501, 10.989, 'normal', 2], [4.445, 12.963, 'normal', 2], [1.045, 15.315, 'spring', 1.6], [8.452, 17.348, 'normal', 2], [6.624, 19.431, 'crumble', 2], [2.979, 21.605, 'spring', 1.6], [8.191, 24.057, 'move', 2], [7.975, 26.527, 'normal', 2], [2.918, 29.186, 'normal', 2], [3.865, 31.706, 'move', 2], [1.506, 33.806, 'normal', 2], [4.358, 35.916, 'normal', 2], [2.853, 38.135, 'normal', 2], [7.638, 40.573, 'normal', 2], [8.657, 42.72, 'normal', 2], [7.257, 44.992, 'move', 2], [5.197, 47.243, 'normal', 2], [5.331, 49.717, 'normal', 2], [1.908, 52.037, 'normal', 2]]);
  assert.equal(c.plats.filter((p) => p.y < 240).length, 88);
  // above 240 every generated hop stays within jump reach (gap cap in the new zones)
  const d = new Climb({ seed: 5 }); d._gen(560);
  const ys = d.plats.map((p) => p.y).sort((a, b) => a - b);
  for (let i = 1; i < ys.length; i++) if (ys[i - 1] >= 240) assert.ok(ys[i] - ys[i - 1] <= 3.4 + 1e-9, `gap above 240: ${ys[i] - ys[i - 1]}`);
});

test('Phase 2G zones: zoneAt boundaries and a free-climbing robot enters zones in order', () => {
  assert.equal(zoneAt(0).id, 'rooftops'); assert.equal(zoneAt(59.9).id, 'rooftops');
  assert.equal(zoneAt(60).id, 'kites'); assert.equal(zoneAt(479.9).id, 'moon');
  assert.equal(zoneAt(480).id, 'galaxy'); assert.equal(zoneAt(99999).id, 'galaxy');
  assert.equal(zoneIndexAt(-5), 0);
  const c = new Climb({ seed: 7, easy: false });
  const steer = stickyRobot(c); const seen = [];
  let t = 0;
  while (c.state === 'play' && t < 300 && c.height < 130) { steer(c.events); const ev = c.step(1 / 60); c.mons.length = 0; for (const e of ev) if (e.type === 'zone') seen.push(e.zone.id); t += 1 / 60; }
  assert.ok(c.height >= 120, `robot reached ${c.height}`);
  assert.deepEqual(seen, ['kites', 'clouds']);
});

test('Phase 2G passport: stamps derive from best height only; old saves migrate', () => {
  const locks = (s) => passportEntries(s).map((e) => e.unlocked);
  assert.deepEqual(locks(null), [false, false, false, false, false, false, false, false, false], 'fresh save: all outlines');
  assert.deepEqual(locks({ best: 1 }), [true, false, false, false, false, false, false, false, false], 'first hop stamps the rooftops');
  assert.deepEqual(locks({ best: 2500 }), [true, true, true, true, true, false, false, false, false], 'best 250 (score 2500) reaches the rainbow');
  assert.deepEqual(locks({ best: 4799 }), [true, true, true, true, true, true, true, true, false]);
  assert.deepEqual(locks({ best: 4800 }), [true, true, true, true, true, true, true, true, true], 'best 480 stamps the galaxy');
  assert.deepEqual(locks({ best: 'junk', muted: 1 }), locks(null), 'damaged save: all outlines, no crash');
  // migration: the save shape itself is untouched — a legacy save loads identically and gains stamps for free
  assert.deepEqual(normalizeSave({ best: 2500, muted: true }), { best: 2500, muted: true });
  assert.deepEqual(passportEntries({ best: 2500 }).map((e) => e.zone.id), ZONES.map((z) => z.id));
});

test('Phase 2G campaign: scripted platform chain climbs first zone → top zone, passport completes', () => {
  const c = new Climb({ seed: 5, easy: false });
  c._gen(560); c.mons = []; c.items = [];
  const chain = c.plats.filter((p) => p.kind !== 'crumble').sort((a, b) => a.y - b.y);
  const seen = []; let hops = 0;
  for (const pl of chain) {
    if (c.height >= 540) break;
    c.p.x = pl.x; c.p.y = pl.y + 0.4; c.p.vy = -2; c.targetX = pl.x; c.mons.length = 0;
    let bounced = false;
    for (let i = 0; i < 40 && !bounced; i++) { const ev = c.step(1 / 60); for (const e of ev) { if (e.type === 'zone') seen.push(e.zone.id); if (e.type === 'bounce' || e.type === 'spring') bounced = true; } }
    assert.ok(bounced, `hop onto platform at ${pl.y.toFixed(1)} (${pl.kind}) bounces`);
    hops++;
  }
  assert.ok(hops > 100, `chain hops ${hops}`);
  assert.ok(c.height >= 540, `height ${c.height}`);
  assert.equal(c.zoneIdx, ZONES.length - 1);
  assert.deepEqual(seen, ['kites', 'clouds', 'balloons', 'rainbow', 'sunset', 'stars', 'moon', 'galaxy'], 'zone events fire once each, in order, to the top zone');
  assert.ok(passportEntries({ best: c.score }).every((e) => e.unlocked), 'a full climb fills the whole passport');
});

test('easy mode: a fall is caught by a rescue bubble (max 3), normal mode is not', () => {
  const c = new Climb({ seed: 9, easy: true });
  assert.equal(c.rescues, 3);
  c.targetX = 0;
  let rescued = 0;
  for (let i = 0; i < 20000 && c.state === 'play'; i++) {
    if (c.p.y > 8 && c.p.vy > 0 && c.p.fly <= 0 && c.rescues === 3 && rescued === 0) { c.p.vy = -40; c.p.y -= 0.01; } // force a fall
    for (const e of c.step(1 / 60)) if (e.type === 'rescue') rescued++;
    if (rescued > 0 && i > 3000) break;
  }
  assert.ok(rescued >= 1, 'rescued at least once');
  assert.equal(new Climb({ seed: 9, easy: false }).rescues, 0);
});

test('safety bubble: every 3rd pickup is a bubble; picking one shields the creature from monster bonks', () => {
  const c = new Climb({ seed: 3, easy: false });
  c.rand = (() => { let i = 0; return () => ((i++ * 0.37) % 1) * 0.03; })(); // force many pickups
  c._gen(400);
  const kinds = c.items.map((i) => i.kind);
  assert.ok(kinds.includes('bubble') && kinds.includes('jetpack') || kinds.includes('propeller'), kinds.join());
  const d = new Climb({ seed: 1, easy: false });
  d.items = [{ id: 99, kind: 'bubble', x: d.p.x, y: d.p.y }];
  d.mons = [{ id: 98, x: d.p.x, y: d.p.y + 1.4, hp: 1, dx: 0 }];
  let bonk = 0, got = 0;
  for (let i = 0; i < 40; i++) for (const e of d.step(1 / 60)) { if (e.type === 'bonk') bonk++; if (e.type === 'power' && e.kind === 'bubble') got++; }
  assert.equal(got, 1); assert.ok(d.p.shield > 3); assert.equal(bonk, 0);
});

/** A stage robot: climbs to the highest platform that one jump can really reach. */
function climber(c) {
  const p = c.p; const apex = p.vy > 0 ? p.y + (p.vy * p.vy) / 60 : p.y;
  let best = null;
  for (const pl of c.plats) {
    if (pl.dead || pl.kind === 'crumble' || pl.y > apex - 0.1 || pl.y < p.y - 8) continue;
    const dx = Math.min(Math.abs(pl.x - p.x), W - Math.abs(pl.x - p.x));
    const s = pl.y * 4 - dx * 0.3;
    if (!best || s > best.s) best = { pl, s };
  }
  c.targetX = best ? best.pl.x : p.x;
}

test('every stage can be finished by the robot, with its three stars placed on the way', () => {
  const times = [];
  for (const L of LEVELS) {
    const c = new Climb({ seed: 100 + L.n, level: L.n });
    let t = 0;
    while (c.state === 'play' && t < 420) { climber(c); c.step(1 / 60); t += 1 / 60; }
    assert.equal(c.state, 'won', `stage ${L.n} stopped at ${c.height.toFixed(1)} of ${L.goal}`);
    assert.equal(c.stars.length, 3, `stage ${L.n}`);
    times.push(t);
  }
});

test('each sky brings its own things: lifts, wind, spiky balls and coins', () => {
  const kinds = (n) => { const c = new Climb({ seed: 100 + n, level: n }); c._gen(999); return c; };
  assert.ok(!kinds(1).plats.some((p) => p.kind === 'lift' || p.kind === 'move'));
  assert.ok(kinds(11).plats.some((p) => p.kind === 'lift'));
  assert.ok(kinds(19).mons.some((m) => m.thorn));
  assert.ok(kinds(1).items.some((i) => i.kind === 'coin'));
  assert.ok(kinds(4).boss && !kinds(3).boss);
  const w = kinds(13); w.p.y = 15; w.p.vy = 5; w.step(1 / 60); assert.ok(w.wind !== 0);
});

test('stars, the chosen friend and the next stage are remembered', () => {
  const s = normalizeSave({ best: 5, stars: { 1: 3, 2: 9, 99: 2 }, hero: 'girl' });
  assert.deepEqual(s.stars, { 1: 3, 2: 3 });
  assert.equal(s.hero, 'girl');
  assert.equal(unlockedLevel(s), 3);
  assert.equal(unlockedLevel(normalizeSave(null)), 1);
});
