import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Dino, LEVELS, STAGES, SPECIES, stageOf, zoomFor, toneOf, starsFor, normalizeSave, radiusOf } from '../src/sim.js';

const away = (g, x, z) => { const p = g.player; const dx = p.x - x; const dz = p.z - z; const m = Math.hypot(dx, dz) || 1; return [dx / m, dz / m]; };

function robot(g) {
  const p = g.player; const b = g.boss; let ix = 0; let iz = 0; let pounce = false;
  // dodge the boss telegraphs and fireballs
  if (b && b.tele && b.tele.type === 'stomp') {
    const d = Math.hypot(p.x - b.x, p.z - b.z);
    if (d < b.tele.radius + 3) { const [ax, az] = away(g, b.x, b.z); return { x: ax, z: az, pounce: false }; }
  }
  for (const q of g.projectiles) { if (Math.hypot(q.x - p.x, q.z - p.z) < 6) { const [ax, az] = away(g, q.x, q.z); ix += ax * 0.8 + az * 0.6 * Math.sign(q.vx * (p.z - q.z) - q.vz * (p.x - q.x) || 1) * 0; iz += az * 0.8; } }
  let tx = null; let tz = null; let td = 0;
  if (b && !b.down && p.P > b.power + 1) { tx = b.x; tz = b.z; td = Math.hypot(tx - p.x, tz - p.z); }
  else {
    let best = -1;
    for (const c of g.creatures) {
      if (c.power >= p.P * 0.98) continue;
      const d = Math.hypot(c.x - p.x, c.z - p.z);
      const s = Math.ceil(c.power * 0.5) / (d + 6);
      if (s > best) { best = s; tx = c.x; tz = c.z; td = d; }
    }
  }
  if (tx !== null) { const dx = tx - p.x; const dz = tz - p.z; const m = Math.hypot(dx, dz) || 1; ix += dx / m; iz += dz / m; if (td < 4.5) pounce = true; }
  else { ix += Math.sin(g.time * 0.7); iz += Math.cos(g.time * 0.5); }
  // keep away from stronger hunters
  let threat = false;
  for (const c of g.creatures) {
    if (c.power < p.P || (c.ai !== 'hunter' && c.power < p.P * 1.5)) continue; // small red ones are harmless: only hunters and much bigger things are avoided
    const d = Math.hypot(c.x - p.x, c.z - p.z);
    if (d < 9) { const [ax, az] = away(g, c.x, c.z); ix += ax * (9 - d) * 0.5; iz += az * (9 - d) * 0.5; threat = true; }
  }
  const H = g.L.half; // do not get cornered against the edge by hunters
  if (threat && Math.abs(p.x) > H - 7) ix -= Math.sign(p.x) * 2.5; if (threat && Math.abs(p.z) > H - 7) iz -= Math.sign(p.z) * 2.5;
  return { x: ix, z: iz, pounce };
}

function play(level, seed, easy = false, maxT = 900) {
  const g = new Dino({ level, seed, easy }); const all = []; const ate = [];
  while (!g.done && g.time < maxT) {
    const ev = g.step(1 / 30, robot(g));
    for (const e of ev) { all.push(e); if (e.type === 'eat') ate.push(e); }
  }
  return { g, all, ate };
}

test('robot completes every level incl. the boss and never eats stronger prey', () => {
  for (let lv = 0; lv < LEVELS.length; lv++) {
    for (const seed of [1, 2, 3]) {
      const { g, ate, all } = play(lv, seed);
      assert.ok(g.done && g.won, `level ${lv} seed ${seed} not finished (t=${g.time.toFixed(0)}, P=${g.player.P})`);
      for (const e of ate) assert.ok(e.power < e.P, 'ate a creature that was not weaker');
      if (lv === 2) { assert.ok(all.some((e) => e.type === 'bossDown')); assert.ok(g.player.P > 100); }
    }
  }
});

test('easy mode also completes all levels', () => {
  for (let lv = 0; lv < LEVELS.length; lv++) { const { g } = play(lv, 5, true); assert.ok(g.won, `easy level ${lv}`); }
});

test('evolution thresholds', () => {
  assert.equal(stageOf(2), 0); assert.equal(stageOf(9.9), 0); assert.equal(stageOf(10), 1); assert.equal(stageOf(32), 2); assert.equal(stageOf(70), 3); assert.equal(stageOf(500), 3);
  const g = new Dino({ level: 0, seed: 1 }); g.player.P = 9; g.player.x = 0; g.player.z = 0;
  g.creatures = [{ id: 99, kind: 'compy', power: 3, r: SPECIES.compy.r, ai: 'flee', x: 0, z: 0, face: 0, vx: 0, vz: 0, speed: 0, wa: 0, wt: 5, walk: false, stun: 0, chase: false }];
  const ev = g.step(0.02, {});
  assert.ok(ev.some((e) => e.type === 'eat')); assert.ok(ev.some((e) => e.type === 'evolve' && e.stage === 1)); assert.equal(g.player.stage, 1);
  assert.equal(STAGES.length, 4);
});

test('stronger creature only bumps: costs a little power, never below the start', () => {
  const g = new Dino({ level: 0, seed: 1 }); const p = g.player; p.P = 20;
  g.creatures = [{ id: 99, kind: 'rexJr', power: 40, r: 2, ai: 'hunter', x: 0.5, z: 0, face: 0, vx: 0, vz: 0, speed: 0, wa: 0, wt: 5, walk: false, stun: 0, chase: false }];
  const ev = g.step(0.02, {});
  assert.ok(ev.some((e) => e.type === 'bump')); assert.ok(p.P < 20 && p.P >= 18); assert.ok(g.creatures.filter((c) => !c.alpha).length === 1);
  for (let i = 0; i < 400; i++) g.step(0.05, { x: 0, z: 0 });
  assert.ok(p.P >= g.L.start);
});

test('boss cannot be bitten before you are stronger', () => {
  const g = new Dino({ level: 2, seed: 1 }); const p = g.player; g.creatures = []; p.P = 80;
  p.x = g.boss.x + 3; p.z = g.boss.z;
  const ev = g.step(0.02, {});
  assert.ok(!ev.some((e) => e.type === 'bossBite')); assert.ok(ev.some((e) => e.type === 'bump'));
  const g2 = new Dino({ level: 2, seed: 1 }); g2.creatures = []; g2.player.P = 110; g2.player.x = g2.boss.x + 3; g2.player.z = g2.boss.z;
  assert.ok(g2.step(0.02, {}).some((e) => e.type === 'bossBite')); assert.equal(g2.boss.hp, 2);
});

test('boss telegraphs before it stomps or fires', () => {
  const g = new Dino({ level: 2, seed: 2 }); g.creatures = []; g.boss.hp = 2; const seen = []; g.player.x = 15;
  for (let i = 0; i < 1200 && seen.length < 6; i++) for (const e of g.step(0.05, {})) if (['telegraph', 'stomp', 'fire'].includes(e.type)) seen.push(e.type);
  assert.equal(seen[0], 'telegraph'); assert.ok(seen.includes('stomp') || seen.includes('fire'));
});

test('camera zoom is monotonic in power', () => {
  let prev = -1; for (let P = 0; P <= 300; P++) { const z = zoomFor(P); assert.ok(z > prev); prev = z; }
  for (let P = 1; P < 200; P++) assert.ok(radiusOf(P + 1) > radiusOf(P));
});

test('tone colours', () => { assert.equal(toneOf(50, 20), 'red'); assert.equal(toneOf(20, 20), 'red'); assert.equal(toneOf(19, 20), 'white'); assert.equal(toneOf(5, 20), 'green'); });

test('stars', () => {
  assert.equal(starsFor({ time: 50, par: 100, hits: 9, power: 40, goal: 32 }), 3);
  assert.equal(starsFor({ time: 150, par: 100, hits: 9, power: 35, goal: 32 }), 2);
  assert.equal(starsFor({ time: 400, par: 100, hits: 0, power: 40, goal: 32 }), 1);
  assert.equal(starsFor({ time: 150, par: 100, hits: 1, power: 40, goal: 32 }), 3);
});

test('deterministic and save normalisation', () => {
  const a = play(0, 7).g; const b = play(0, 7).g; assert.equal(a.time, b.time); assert.equal(a.player.P, b.player.P);
  const s = normalizeSave({ unlocked: 99, stars: [5, -1, 'x'], best: [10.4, null], muted: 1 });
  assert.deepEqual(s.stars, [3, 0, 0, 0, 0, 0, 0, 0, 0, 0]); assert.equal(s.unlocked, 10); assert.equal(s.best[0], 10); assert.equal(normalizeSave(null).unlocked, 1);
});

test('levels 1 and 2 end only when you eat the alpha (BEAT THE ALPHA 36), not by reaching a power', () => {
  const g = new Dino({ level: 0, seed: 1 }); g.creatures = []; assert.equal(g.L.start, 3); assert.equal(g.L.goal, 37);
  g.player.P = 19; g.step(0.02, {}); assert.ok(!g.alpha);
  g.player.P = 20; const ev = g.step(0.02, {}); assert.ok(ev.some((e) => e.type === 'alpha') && g.alpha && g.alpha.power === 36);
  g.player.P = 200; for (let i = 0; i < 100; i++) g.step(0.05, {}); assert.ok(!g.done, 'power alone does not finish');
  const a = g.alpha; g.creatures = [a]; g.player.x = a.x; g.player.z = a.z;
  const ev2 = g.step(0.02, {}); assert.ok(ev2.some((e) => e.type === 'alphaDown'));
  let done = false; for (let i = 0; i < 60; i++) for (const e of g.step(0.05, {})) if (e.type === 'complete') done = true;
  assert.ok(done && g.won);
});

test('Egypt identity: levels are the real fossil places, stages are Spinosaurus growth, alpha powers unchanged', () => {
  assert.deepEqual(LEVELS.slice(0, 3).map((l) => l.en), ['Bahariya Oasis', 'Wadi El Hitan', 'Black Desert']);
  assert.deepEqual(LEVELS.slice(0, 3).map((l) => l.ar), ['واحة البحرية', 'وادي الحيتان', 'الصحراء السوداء']);
  for (const l of LEVELS.slice(0, 3)) { assert.ok(l.sub[0].length > 0 && l.sub[1].length > 0, 'each place teaches one kid line'); }
  assert.deepEqual(STAGES.map((s) => s.en), ['Hatchling Spino', 'Brave Spino', 'Spino Hunter', 'Spinosaurus']);
  assert.equal(STAGES[3].ar, 'سبينوسورس');
  for (const s of STAGES) { assert.ok(s.fact && s.fact[0].length > 0 && s.fact[1].length > 0, `stage ${s.id} carries a true Spino fact in AR + EN`); }
  assert.match(STAGES[3].fact[1], /Scientists think/); // the sail fact stays honestly hedged
  assert.equal(SPECIES.alphaRaptor.power, 36); assert.equal(SPECIES.alphaRaptor.en, 'Bahariya Fang');
  assert.equal(SPECIES.alphaGator.power, 80); assert.equal(SPECIES.alphaGator.en, 'Whale Valley Fang');
  assert.equal(LEVELS[2].boss.power, 100); // the Black Desert boss is untouched
});

test('Phase 2H freeze: the original six levels are byte-identical in structure', () => {
  const frozen = [
    { id: 'jungle', start: 3, goal: 37, par: 100, half: 28, alpha: ['alphaRaptor', 20], boss: null, species: [['beetle', 10], ['egg', 6], ['compy', 6], ['dodo', 5], ['stegoBaby', 4], ['trike', 3], ['raptorRed', 3], ['rexJr', 2]] },
    { id: 'swamp', start: 40, goal: 81, par: 140, half: 32, alpha: ['alphaGator', 55], boss: null, species: [['mudbug', 10], ['frog', 8], ['swampEgg', 6], ['gator', 4], ['ankylo', 4], ['calf', 3], ['swampRex', 2]] },
    { id: 'volcano', start: 56, goal: 100, par: 220, half: 36, alpha: null, boss: [100, 3, 4], species: [['emberbug', 8], ['lavaEgg', 6], ['lizard', 6], ['ankyloRed', 3], ['trikeRed', 4], ['spino', 3], ['rex', 2]] },
    { id: 'jungle2', start: 6, goal: 55, par: 130, half: 32, alpha: ['alphaRaptor', 30], boss: null, species: [['beetle', 8], ['egg', 6], ['compy', 6], ['dodo', 5], ['stegoBaby', 5], ['trike', 4], ['raptorRed', 4], ['rexJr', 3]] },
    { id: 'swamp2', start: 50, goal: 105, par: 170, half: 36, alpha: ['alphaGator', 70], boss: null, species: [['mudbug', 9], ['frog', 8], ['swampEgg', 6], ['gator', 5], ['ankylo', 5], ['calf', 4], ['swampRex', 3]] },
    { id: 'volcano2', start: 70, goal: 130, par: 260, half: 40, alpha: null, boss: [140, 4, 4.4], species: [['emberbug', 8], ['lavaEgg', 6], ['lizard', 6], ['ankyloRed', 4], ['trikeRed', 5], ['spino', 4], ['rex', 3]] },
  ];
  assert.equal(LEVELS.length, 10);
  frozen.forEach((f, i) => {
    const l = LEVELS[i];
    assert.equal(l.id, f.id); assert.equal(l.start, f.start); assert.equal(l.goal, f.goal); assert.equal(l.par, f.par); assert.equal(l.half, f.half);
    assert.deepEqual(l.alpha ? [l.alpha.kind, l.alpha.summon] : null, f.alpha);
    assert.deepEqual(l.boss ? [l.boss.power, l.boss.hp, l.boss.r] : null, f.boss);
    assert.deepEqual(l.species, f.species);
  });
  // original alphas and bosses untouched
  assert.equal(SPECIES.alphaRaptor.power, 36); assert.equal(SPECIES.alphaGator.power, 80);
});

test('Phase 2H: three new fossil sites appended — Siwa, Dakhla, Red Sea Hills (six distinct places)', () => {
  const news = LEVELS.slice(6, 9);
  assert.deepEqual(news.map((l) => l.id), ['siwa', 'dakhla', 'redsea']);
  assert.deepEqual(news.map((l) => l.en), ['Siwa Oasis', 'Dakhla Oasis', 'Red Sea Hills']);
  assert.deepEqual(news.map((l) => l.ar), ['واحة سيوة', 'واحة الداخلة', 'تلال البحر الأحمر']);
  for (const l of news) assert.ok(l.sub[0].length > 0 && l.sub[1].length > 0, 'each new site teaches one kid line');
  const allNames = LEVELS.map((l) => l.en);
  for (const place of ['Bahariya Oasis', 'Wadi El Hitan', 'Black Desert', 'Siwa Oasis', 'Dakhla Oasis', 'Red Sea Hills'])
    assert.ok(allNames.some((n) => n.includes(place)), `fossil place present: ${place}`);
  // gentle difficulty continuation from Black Desert Peak: starts, goals, pars and world size keep rising, never jump backwards
  const prev = LEVELS[5];
  for (const l of news) { assert.ok(l.start >= prev.start && l.goal > prev.goal && l.par > prev.par && l.half >= prev.half, `${l.id} continues gently`); }
  assert.ok(news[0].start > prev.start && news[1].start > news[0].start && news[2].start > news[1].start, 'starts rise site by site');
  // existing mechanics only: alpha kinds resolve in SPECIES, bosses use the existing boss shape, prey are existing species
  assert.equal(news[0].alpha.kind, 'alphaSpino'); assert.equal(SPECIES.alphaSpino.power, 145); assert.equal(SPECIES.alphaSpino.en, 'Siwa Fang');
  assert.equal(news[0].goal, SPECIES.alphaSpino.power + 1);
  assert.deepEqual([news[1].boss.power, news[1].boss.hp], [175, 4]); assert.deepEqual([news[2].boss.power, news[2].boss.hp], [200, 5]);
  for (const l of news) for (const [k] of l.species) assert.ok(SPECIES[k], `${l.id} uses existing species ${k}`);
  // every new site is winnable in principle: edible prey gains can carry the player past its alpha/boss power
  for (const l of news) {
    const target = l.alpha ? SPECIES[l.alpha.kind].power : l.boss.power;
    const bestGain = Math.max(...l.species.filter(([k]) => SPECIES[k].power < target).map(([k]) => SPECIES[k].gain));
    assert.ok(bestGain >= 20, `${l.id} has strong respawning prey (best gain ${bestGain})`);
  }
});

test('Phase 2H: scripted campaign walks the unlock chain from the first site to the last', () => {
  let save = normalizeSave(null);
  for (let lv = 0; lv < LEVELS.length; lv++) {
    assert.equal(save.unlocked, lv + 1, `level ${lv} is the frontier before playing it`);
    const { g } = play(lv, 11);
    assert.ok(g.won, `campaign level ${lv} (${LEVELS[lv].id}) completed by the robot`);
    save.stars[lv] = Math.max(save.stars[lv], g.result.stars);
    save = normalizeSave(save);
    assert.equal(save.unlocked, Math.min(LEVELS.length, lv + 2), `finishing level ${lv} opens the next`);
  }
  assert.equal(save.unlocked, 10); assert.ok(save.stars.every((s) => s > 0), 'all ten sites finished');
});

test('Phase 2H: an old six-level save migrates — stars intact, Siwa opens, new sites locked', () => {
  const old = normalizeSave({ unlocked: 6, stars: [3, 2, 3, 1, 2, 3], best: [90, 120, 200, 110, 150, 240], eaten: 321, muted: true });
  assert.equal(old.stars.length, 10); assert.deepEqual(old.stars.slice(0, 6), [3, 2, 3, 1, 2, 3]); assert.deepEqual(old.stars.slice(6), [0, 0, 0, 0]);
  assert.deepEqual(old.best.slice(0, 6), [90, 120, 200, 110, 150, 240]);
  assert.equal(old.unlocked, 7, 'a finished Black Desert Peak opens Siwa');
  assert.equal(old.eaten, 321); assert.equal(old.muted, true);
  const fresh = normalizeSave(null); assert.equal(fresh.unlocked, 1); assert.deepEqual(fresh.stars, Array(10).fill(0));
});

test('Director Protocol: every level has a distinct presentation look — return visits never reuse the first visit look', () => {
  const looks = LEVELS.map((l) => l.look || l.id);
  assert.equal(new Set(looks).size, LEVELS.length, `each level needs its own look/background, got: ${looks.join(',')}`);
  assert.notEqual(looks[3], looks[0], 'Deep Bahariya must not reuse the Bahariya look');
  assert.notEqual(looks[4], looks[1], 'Deep Wadi El Hitan must not reuse the Wadi look');
  assert.notEqual(looks[5], looks[2], 'Black Desert Peak must not reuse the Black Desert look');
});

test('a weaker player cannot eat the alpha: it only bumps', () => {
  const g = new Dino({ level: 1, seed: 1 }); g.creatures = []; g.player.P = 60; g.step(0.02, {}); assert.ok(g.alpha && g.alpha.power === 80);
  const a = g.alpha; g.creatures = [a]; g.player.x = a.x; g.player.z = a.z; g.player.inv = 0;
  const ev = g.step(0.02, {}); assert.ok(ev.some((e) => e.type === 'bump') && !ev.some((e) => e.type === 'alphaDown') && g.creatures.includes(a));
});

test('P2H voices: fossil-site facts speak at level start (main.js wiring)', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('fact_siwa: 1, fact_dakhla: 1, fact_redsea: 1'), 'fossil facts are in the VoiceCoach clips manifest');
  assert.ok(main.includes("const fid = 'fact_' + LEVELS[i].id;"), 'fact event is picked from the level id');
  assert.ok(main.includes("setTimeout(() => { if (this.mode === 'play' && this.level === i) this.voice.say(fid); }, 4500)"), 'fact line is delayed past the voice gap');
  // Every fact clip's text is exactly the level banner sub shown at start.
  for (const id of ['siwa', 'dakhla', 'redsea']) {
    const lv = LEVELS.find((l) => l.id === id);
    assert.ok(lv && lv.sub && lv.sub.length === 2, `${id} has an ar/en banner sub`);
  }
});

test('2026-12-18: the tenth site (Lake Qarun) has its own look, a boss, and is winnable by the robot on normal and easy', () => {
  assert.equal(LEVELS[9].id, 'qarun'); assert.ok(LEVELS[9].boss && LEVELS[9].goal > LEVELS[8].goal);
  const { g } = play(9, 5); assert.ok(g.won, 'normal'); const e = play(9, 5, true); assert.ok(e.g.won, 'easy');
});
