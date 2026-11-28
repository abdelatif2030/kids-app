import { test } from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Run, buildRoad, levelLen, normalizeSave, ROAD, THEMES, CREW_FRIENDS, crewAlbum, crewClipName, SQUAD_SCENES, ARCHER_SCENES, levelScene, currentFor, windHint } from '../src/sim.js';

/** Deterministic fingerprint of a built road (kinds, traits, positions, hp,
 * gate values, cage frees) — pins existing content byte-for-byte in effect. */
function roadFp(level, theme) {
  const r = buildRoad(level, 5, theme);
  const s = r.things.map((t) => [t.kind, t.trait || '', Math.round(t.x * 100), t.z, Math.round((t.hp || 0) * 10), t.val || 0, t.free || 0].join(',')).join(';');
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(16);
}

/** A robot commander: steers to the nearest enemy/cage, prefers the better gate, otherwise stays central. */
function robot(r) {
  let target = 0;
  let bd = 1e9;
  for (const t of r.things) {
    if (t.dead || t.z < r.zs - 0.5 || t.z - r.zs > 40) continue;
    if (t.kind === 'gate') {
      const gs = r.things.filter((o) => o.kind === 'gate' && Math.abs(o.z - t.z) < 0.01 && !o.dead);
      const best = gs.sort((a, b) => b.val - a.val)[0];
      if (best && t.z - r.zs < 14) { target = best.x; bd = 0; break; }
    }
    const d = t.z - r.zs;
    if (d < bd && (t.kind === 'enemy' || t.kind === 'cage' || t.kind === 'crate')) { bd = d; target = t.x; }
  }
  r.steer(target / (ROAD - 0.8));
}

function play(level, opts = {}) {
  const r = new Run({ level, seed: opts.seed ?? 5, easy: opts.easy, bow: opts.bow, rank: opts.rank });
  let t = 0;
  while (r.state === 'run' && t < 400) { robot(r); r.step(1 / 30); t += 1 / 30; }
  return { r, t };
}

test('eight levels, longer and tougher, each ends with a boss wall', () => {
  for (let i = 0; i < 8; i++) {
    const road = buildRoad(i, 5);
    assert.equal(road.L, levelLen(i));
    assert.ok(road.things.some((t) => t.boss));
    assert.ok(road.things.some((t) => t.kind === 'gate'));
  }
  assert.ok(levelLen(7) > levelLen(0));
});

test('cages appear on the roads', () => {
  let n = 0;
  for (let i = 0; i < 8; i++) n += buildRoad(i, 5).things.filter((t) => t.kind === 'cage').length;
  assert.ok(n >= 8);
});

test('a robot commander with the shop upgrades survives every level', () => {
  let wins = 0;
  for (let i = 0; i < 8; i++) {
    const { r, t } = play(i, { bow: Math.min(3, i >> 1), rank: Math.min(4, i >> 1), easy: false });
    console.log(`level ${i + 1}: ${r.state} in ${t.toFixed(0)}s, squad ${r.n}, peak ${r.peak}, kills ${r.kills}, coins ${r.coins}`);
    if (r.state === 'done') wins += 1;
  }
  assert.ok(wins >= 6, `${wins}/8 won`);
});

test('shooting a gate raises its number, cages free soldiers, crates upgrade the weapon', () => {
  const r = new Run({ level: 0, seed: 2 });
  r.things = [{ id: 1, kind: 'gate', x: 0, z: 20, w: 4.6, val: 3, hits: 0 }, { id: 2, kind: 'cage', x: 3.2, z: 12, w: 2.8, hp: 2, free: 4 }, { id: 3, kind: 'crate', x: -3.2, z: 12, w: 1.8, hp: 1, level: 1 }];
  r.steer(0);
  for (let i = 0; i < 30; i++) r.step(1 / 30);
  assert.ok(r.things[0].val > 3);
  r.targetX = 3.2; r.x = 3.2;
  const n0 = r.n;
  for (let i = 0; i < 40; i++) r.step(1 / 30);
  assert.equal(r.n, n0 + 4);
  r.targetX = -3.2; r.x = -3.2; r.zs = 9;
  for (let i = 0; i < 30; i++) r.step(1 / 30);
  assert.equal(r.weapon, 2);
});

test('touching an enemy costs soldiers; no soldiers left means the level is lost (try again)', () => {
  const r = new Run({ level: 0, seed: 2 });
  r.n = 3;
  r.things = [{ id: 1, kind: 'enemy', x: 0, z: 5, hp: 30, w: 1.1, t: 0 }];
  for (let i = 0; i < 200 && r.state === 'run'; i++) r.step(1 / 30);
  assert.equal(r.state, 'lost');
});

test('damaged saves load safely', () => {
  assert.equal(normalizeSave(null).unlocked, 1);
  assert.equal(normalizeSave({ bow: 99 }).bow, 3);
});

test('rescue squad: swimmers are rescued by rings and by reaching the boat; logs are the danger', () => {
  const road = buildRoad(3, 5, 'squad');
  assert.ok(road.things.some((t) => t.trait === 'swim'));
  assert.ok(road.things.some((t) => t.trait === 'log'));
  assert.ok(road.things.some((t) => t.trait === 'wreck' && t.boss));
  // ring a swimmer down to zero -> rescued, crew grows
  const r = new Run({ level: 0, seed: 2, theme: 'squad' });
  r.things = [{ id: 1, kind: 'enemy', trait: 'swim', x: 0, z: 14, hp: 1, w: 1.1, t: 0 }];
  const n0 = r.n;
  let rescued = false;
  for (let i = 0; i < 90 && !rescued; i++) for (const e of r.step(1 / 30)) if (e.type === 'rescue') rescued = true;
  assert.ok(rescued && r.n === n0 + 1, `rescued ${rescued}, crew ${n0} -> ${r.n}`);
  // a swimmer who reaches the boat climbs aboard too
  const r2 = new Run({ level: 0, seed: 2, theme: 'squad' });
  r2.things = [{ id: 1, kind: 'enemy', trait: 'swim', x: 0, z: 4, hp: 9, w: 1.1, t: 0 }];
  const n1 = r2.n;
  let rescued2 = false;
  for (let i = 0; i < 120 && !rescued2; i++) for (const e of r2.step(1 / 30)) if (e.type === 'rescue') rescued2 = true;
  assert.ok(rescued2 && r2.n === n1 + 1);
  // the current really pushes the boat
  const r3 = new Run({ level: 0, seed: 2, theme: 'squad' });
  r3.things = [];
  let moved = 0;
  for (let i = 0; i < 300; i++) { r3.step(1 / 30); moved = Math.max(moved, Math.abs(r3.x)); }
  assert.ok(moved > 0.2, `current drift moved the boat ${moved}`);
});

test('archers: targets stand still, the wind bends arrows, the grand target blocks the bridge', () => {
  const road = buildRoad(2, 5, 'archers');
  assert.ok(road.things.some((t) => t.trait === 'target'));
  assert.ok(road.things.some((t) => t.trait === 'grand' && t.boss));
  const r = new Run({ level: 2, seed: 2, theme: 'archers' });
  const tgt = r.things.find((t) => t.trait === 'target');
  const z0 = tgt.z;
  for (let i = 0; i < 60; i++) r.step(1 / 30);
  assert.equal(tgt.z, z0, 'targets never advance');
  // wind: some level has a real wind, and a flying arrow's x drifts with it
  const windy = [0, 1, 2, 3, 4, 5, 6, 7].map((l) => new Run({ level: l, seed: 1, theme: 'archers' }).wind);
  assert.ok(windy.some((w) => w !== 0), `winds ${windy}`);
  const rw = new Run({ level: windy.findIndex((w) => w !== 0), seed: 1, theme: 'archers' });
  rw.things = [];
  for (let i = 0; i < 12 && !rw.bullets.length; i++) rw.step(1 / 30);
  const b = rw.bullets[0];
  assert.ok(b, 'an arrow is flying');
  const bx = b.x;
  for (let i = 0; i < 10; i++) rw.step(1 / 30);
  assert.ok(Math.abs(b.x - bx) > 0.01, `arrow bent by wind ${bx} -> ${b.x}`);
  // the grand target blocks like a gate until shot down
  const rb = new Run({ level: 0, seed: 2, theme: 'archers' });
  rb.things = [{ id: 1, kind: 'enemy', trait: 'grand', x: 0, z: 8, hp: 9999, w: 3.2, t: 0, boss: true }];
  for (let i = 0; i < 90; i++) rb.step(1 / 30);
  assert.ok(rb.zs < 8, `blocked at ${rb.zs}`);
});

test('phase 2H freeze: the sixteen rescue reaches are byte-identical to before the album', () => {
  const pinned = ['87494f91', '5767ce0c', '5caabbb3', '2fe68dad', 'b0b58143', '9e068dfd', 'd7ed6dac', 'b5698e2a', '7531a643', 'b27f70fa', 'f7ff244e', '2d32551a', '972305f4', '52310d72', 'c72208e4', '6c24ffe2'];
  for (let i = 0; i < 16; i++) assert.equal(roadFp(i, 'squad'), pinned[i], `reach ${i + 1} road changed`);
});

test('crew album: 16 friends, one per reach, names and true facts in both languages', () => {
  assert.equal(CREW_FRIENDS.length, 16);
  CREW_FRIENDS.forEach((f, i) => {
    assert.equal(f.id, i + 1, 'append-only ids 1..16 in order');
    assert.ok(f.icon && f.name.ar && f.name.en, `friend ${f.id} icon + names`);
    assert.ok(f.fact.ar.length > 10 && f.fact.en.length > 10, `friend ${f.id} fact in both languages`);
  });
  assert.equal(crewClipName(CREW_FRIENDS[0]), 'crew1_1');
  assert.equal(crewClipName(CREW_FRIENDS[15]), 'crew16_1');
});

test('crew album is save-derived: locked friends return NO name, icon or fact at all', () => {
  const fresh = crewAlbum(null);
  assert.equal(fresh.length, 16);
  for (const e of fresh) {
    assert.equal(e.unlocked, false);
    assert.deepEqual(Object.keys(e).sort(), ['id', 'unlocked'], 'a locked entry must not leak its fact');
  }
  const mid = crewAlbum({ unlocked: 3, stars: { 1: 2, 3: 1 } });
  assert.deepEqual(mid.map((e) => e.unlocked), [true, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false]);
  assert.equal(mid[0].name.en, CREW_FRIENDS[0].name.en);
  assert.equal(mid[2].fact.ar, CREW_FRIENDS[2].fact.ar);
  const full = crewAlbum({ unlocked: 16, stars: Object.fromEntries(Array.from({ length: 16 }, (_, i) => [i + 1, 3])) });
  assert.ok(full.every((e) => e.unlocked && e.fact && e.name && e.icon), 'a finished save opens the whole album');
});

test('old saves migrate to the album for free: no new persisted fields, stars drive everything', () => {
  // a pre-album save exactly as the old game wrote it
  const old = { unlocked: 9, stars: { 1: 3, 2: 2, 3: 1, 4: 3, 5: 2, 6: 1, 7: 3, 8: 2 }, coins: 120, bow: 1, rank: 2, muted: false };
  const n = normalizeSave(old);
  assert.deepEqual(Object.keys(n).sort(), ['bow', 'coins', 'muted', 'rank', 'stars', 'unlocked'], 'normalizeSave gains no album persistence');
  const album = crewAlbum(old);
  assert.equal(album.filter((e) => e.unlocked).length, 8, 'the 8 finished reaches open, the rest stay silhouettes');
  assert.deepEqual(crewAlbum({ stars: { 1: 0 } })[0].unlocked, false, 'zero stars is not a completion');
});

test('phase 2H freeze: the eight original bridges are byte-identical to before the expansion', () => {
  const pinned = ['4217b0bb', 'a9b414d5', '244f0ba5', 'ff33f59b', '8b05d5f0', 'd7421bf5', '7cd044a1', '19831745'];
  for (let i = 0; i < 8; i++) assert.equal(roadFp(i, 'archers'), pinned[i], `bridge ${i + 1} road changed`);
});

test('phase 2H: three new bridges appended (Imbaba, 6th of October, Tahya Misr) on existing mechanics only', () => {
  assert.equal(THEMES.archers.levels, 11);
  const kinds = new Set(['gate', 'cage', 'crate', 'enemy']);
  const traits = new Set([undefined, 'target', 'grand']);
  for (let i = 8; i < 11; i++) {
    const road = buildRoad(i, 5, 'archers');
    assert.ok(road.things.some((t) => t.trait === 'grand' && t.boss), `bridge ${i + 1} ends with the grand target`);
    assert.ok(road.things.some((t) => t.trait === 'target'), `bridge ${i + 1} has target dummies`);
    assert.ok(road.things.some((t) => t.kind === 'gate') && road.things.some((t) => t.kind === 'cage'), `bridge ${i + 1} gates + cages`);
    for (const t of road.things) { assert.ok(kinds.has(t.kind), `bridge ${i + 1} kind ${t.kind}`); assert.ok(traits.has(t.trait), `bridge ${i + 1} trait ${t.trait}`); }
    const wind = new Run({ level: i, seed: 1, theme: 'archers' }).wind;
    assert.ok(Math.abs(wind) <= 1.4, `bridge ${i + 1} wind ${wind} stays in the gentle existing band`);
  }
  for (let i = 1; i < 11; i++) assert.ok(levelLen(i) > levelLen(i - 1), 'bridges keep growing gently');
});

test('phase 2H: old archer saves migrate — a finished 8-bridge save keeps everything, new bridges unlock next', () => {
  const old = { unlocked: 8, stars: { 1: 3, 2: 3, 3: 2, 4: 3, 5: 2, 6: 3, 7: 2, 8: 3 }, coins: 90, bow: 2, rank: 3, muted: false };
  const n = normalizeSave(old);
  assert.equal(n.unlocked, 8);
  assert.deepEqual(n.stars, old.stars);
  assert.equal(new Run({ level: 10, seed: 1, theme: 'archers' }).level, 10, 'bridge 11 is playable, not clamped to the old 8');
  assert.equal(new Run({ level: 99, seed: 1, theme: 'archers' }).level, 10, 'clamp follows the new count');
});

test('phase 2H: scripted campaign — the robot archer crosses all eleven bridges in order', () => {
  function playT(level, opts = {}) {
    const r = new Run({ level, seed: 5, theme: 'archers', bow: opts.bow, rank: opts.rank });
    let t = 0;
    while (r.state === 'run' && t < 400) { robot(r); r.step(1 / 30); t += 1 / 30; }
    return r;
  }
  let wins = 0;
  for (let i = 0; i < 11; i++) { const r = playT(i, { bow: Math.min(3, i >> 1), rank: Math.min(4, i >> 1) }); if (r.state === 'done') wins += 1; }
  assert.ok(wins >= 10, `campaign ${wins}/11 crossed`);
  for (let i = 8; i < 11; i++) assert.equal(playT(i, { bow: 3, rank: 4 }).state, 'done', `new bridge ${i + 1} is crossable with full shop upgrades`);
});

test('director protocol: every level has a DIFFERENT scene — dressing and palette unique per level', () => {
  assert.equal(SQUAD_SCENES.length, THEMES.squad.levels);
  assert.equal(ARCHER_SCENES.length, THEMES.archers.levels);
  for (const [theme, table] of [['squad', SQUAD_SCENES], ['archers', ARCHER_SCENES]]) {
    const dresses = new Set(); const sigs = new Set();
    for (let i = 0; i < table.length; i++) {
      const sc = levelScene(theme, i);
      assert.equal(sc, table[i]);
      dresses.add(sc.dress);
      sigs.add([sc.sky, sc.fog, sc.water, sc.ground, sc.bank].join('|'));
      for (const k of ['sky', 'fog', 'water', 'ground', 'bank']) assert.ok(Number.isInteger(sc[k]), `${theme} L${i + 1} palette ${k}`);
    }
    assert.equal(dresses.size, table.length, `${theme}: every level its own dressing set (${[...dresses].join(',')})`);
    assert.equal(sigs.size, table.length, `${theme}: every level its own palette`);
  }
  assert.equal(levelScene('squad', 99), SQUAD_SCENES[15], 'scene lookup clamps');
  assert.equal(levelScene('archers', -3), ARCHER_SCENES[0], 'scene lookup clamps low');
});

test('director protocol: the Nile current differs per reach and stays gentle; archers have none', () => {
  const seen = new Set();
  for (let i = 0; i < 16; i++) {
    const c = currentFor(i);
    seen.add(`${c.amp}|${c.freq}`);
    assert.ok(c.amp >= 0.4 && c.amp <= 1.2, `reach ${i + 1} current amp ${c.amp} gentle`);
    const r = new Run({ level: i, seed: 3, theme: 'squad' });
    assert.deepEqual(r.current, c, `reach ${i + 1} run carries its own current`);
  }
  assert.ok(seen.size >= 12, `currents genuinely vary (${seen.size} distinct of 16)`);
  assert.equal(new Run({ level: 0, seed: 3, theme: 'archers' }).current.amp, 0);
});

test('cert D regression: a hazard already passed can never hit from behind', () => {
  // CERT D audit found the enemy collision had no lower z-bound: every live
  // hazard BEHIND the squad whose lane the squad re-entered "hit" again —
  // a teleport probe lost a full crew of 40 to hazards up to 700 m behind.
  for (const theme of ['squad', 'archers']) {
    const r = new Run({ level: 3, seed: 5, theme });
    const hz = r.things.find((t) => t.kind === 'enemy' && !t.boss && t.trait !== 'swim');
    assert.ok(hz, `${theme}: a hazard exists`);
    r.n = 20; r.peak = 20;
    hz.z = r.zs - 6; // already passed, 6 m behind
    r.x = hz.x; r.targetX = hz.x; // squad squarely in its lane
    const ev = r.step(1 / 30);
    assert.ok(!ev.some((e) => e.type === 'hurt'), `${theme}: no phantom hurt from behind`);
    assert.equal(r.n, 20, `${theme}: crew untouched by a passed hazard`);
    assert.ok(!hz.dead, `${theme}: passed hazard not consumed from behind`);
    // …while a hazard AT the squad still connects, as before
    hz.z = r.zs + 0.4;
    const ev2 = r.step(1 / 30);
    if (theme === 'squad') assert.ok(ev2.some((e) => e.type === 'hurt'), 'squad: a log at the boat still hurts');
  }
});

test('cert D: windHint maps every bridge wind to its on-screen arrow drift', () => {
  // arrows render at -x, so a positive wind (world +x) drifts them screen-right
  assert.equal(windHint(-1.4), '⬅⬅');
  assert.equal(windHint(-0.7), '⬅');
  assert.equal(windHint(0), '·');
  assert.equal(windHint(0.7), '➡');
  assert.equal(windHint(1.4), '➡➡');
  for (let i = 0; i < THEMES.archers.levels; i++) {
    const r = new Run({ level: i, seed: 3, theme: 'archers' });
    assert.equal(windHint(r.wind), windHint(((i * 29) % 5 - 2) * 0.7), `bridge ${i + 1} wind hint`);
  }
});

test('rescue has sixteen Nile reaches; a robot rescuer and a robot archer both finish their games', () => {
  for (let i = 0; i < 16; i++) assert.ok(buildRoad(i, 5, 'squad').things.some((t) => t.boss), `rescue level ${i + 1} boss`);
  function playT(level, theme, opts = {}) {
    const r = new Run({ level, seed: opts.seed ?? 5, theme, bow: opts.bow, rank: opts.rank });
    let t = 0;
    while (r.state === 'run' && t < 400) { robot(r); r.step(1 / 30); t += 1 / 30; }
    return r;
  }
  let wins = 0;
  for (let i = 8; i < 16; i++) { const r = playT(i, 'squad', { bow: 3, rank: 4 }); if (r.state === 'done') wins += 1; }
  assert.ok(wins >= 5, `rescue late levels ${wins}/8 won`);
  wins = 0;
  for (let i = 0; i < 8; i++) { const r = playT(i, 'archers', { bow: Math.min(3, i >> 1), rank: Math.min(4, i >> 1) }); if (r.state === 'done') wins += 1; }
  assert.ok(wins >= 6, `archers levels ${wins}/8 won`);
});

test('P2H voices: crew clip names map every friend to its voice file stem', () => {
  for (const f of CREW_FRIENDS) assert.equal(crewClipName({ id: f.id }), `crew${f.id}_1`);
  assert.equal(crewClipName({ id: 1 }), 'crew1_1');
});

test('P2H voices: crew album listen buttons play each rescued friend fact (game.js wiring)', () => {
  const game = fs.readFileSync(new URL('../src/game.js', import.meta.url), 'utf8');
  assert.ok(game.includes("playClip(crewClipName(e), en ? e.fact.en : e.fact.ar)"), 'crew card has a tap-to-listen button');
});
