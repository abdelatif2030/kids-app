import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, levelDef, LEVELS, ZONES, ZH, AW, AH, MR, normalizeSave, zoneTop } from '../src/sim.js';
import { makeBot } from '../src/bot.js';
import { THEMES } from '../src/themes.js';
import { t, setLang } from '../src/i18n.js';

/** Let the robot play; returns the seconds each of the three parts took. */
function play(g, maxSec) {
  const bot = makeBot();
  const parts = [];
  let last = 0;
  while (g.state === 'play' && g.t < maxSec) {
    for (const e of g.step(1 / 30, bot(g))) if (e.type === 'zone' || e.type === 'won') { parts.push(Math.round(g.t - last)); last = g.t; }
  }
  return parts;
}

test('twelve levels, three parts each, every one with its own world, its own rule and both languages', () => {
  assert.equal(LEVELS, 12);
  assert.equal(THEMES.length, LEVELS);
  assert.equal(new Set(THEMES.map((x) => x.en)).size, LEVELS);
  assert.equal(new Set(THEMES.map((x) => x.style)).size, LEVELS, 'every floor is different');
  const uses = [];
  for (let n = 1; n <= LEVELS; n++) {
    const d = levelDef(n);
    assert.equal(d.zones.length, ZONES);
    for (const lang of ['ar', 'en']) { setLang(lang); assert.notEqual(t(`tip_${d.name}`), `tip_${d.name}`); }
    const has = (k) => d.zones.some((z) => (k === 'rival' ? z.rival : z[k].length));
    uses.push(['pits', 'ditches', 'balls', 'pins', 'drifts', 'bumpers', 'belts', 'gates', 'portals', 'fans', 'ice', 'mud', 'rival'].filter(has).join());
    for (const z of d.zones) {
      for (const p of z.pits) {
        assert.ok(p.x > 4 && p.x < AW - 4 && p.y > 4 && p.y < ZH - 4);
        const have = z.clusters.filter((c) => c.c === p.c).reduce((a, c) => a + c.count, 0);
        const mul = z.gates.reduce((a, g) => Math.max(a, g.mul), 1);
        assert.ok(have * mul >= p.target, `level ${n}: ${have} x${mul} marbles for a pit of ${p.target}`);
      }
      assert.ok(z.pits.length + z.ditches.length + z.balls.length + z.pins.length + z.drifts.length > 0);
    }
  }
  assert.equal(new Set(uses).size, LEVELS, 'no two levels use the same mix of things');
});

test('physics: marbles stay inside their part of the yard, slow down, nothing becomes NaN', () => {
  const g = new Game(1, 1);
  for (const m of g.marbles) { m.vx = 30; m.vy = -25; }
  for (let i = 0; i < 600; i++) g.step(1 / 60, {});
  for (const m of g.marbles) {
    assert.ok(Number.isFinite(m.x) && Number.isFinite(m.y));
    assert.ok(m.x >= MR - 0.01 && m.x <= AW - MR + 0.01 && m.y >= 0 && m.y <= AH);
    if (m.zone === 0) assert.ok(m.y >= zoneTop(0) - 0.01);
  }
});

test('the barrier holds the dozer until the part is done, then opens', () => {
  const g = new Game(1, 2);
  for (let i = 0; i < 600; i++) g.step(1 / 60, { sx: 0.35, sy: -1 });
  assert.ok(g.dz.y > zoneTop(0), 'stopped at the barrier');
  for (const p of g.zone.pits) { p.count = p.target; p.done = true; }
  const ev = g.step(1 / 60, {});
  assert.ok(ev.some((e) => e.type === 'zone' && e.zone === 1));
  assert.ok(g.barriers[0].open && g.zi === 1);
});

test('only the matching colour drops into a pit; the others bounce off', () => {
  const g = new Game(1, 3);
  g.zi = 1; // the part with two pits
  const h = g.zone.pits[0];
  const mine = g.marbles.filter((m) => m.zone === 1);
  const wrong = mine.find((m) => m.c !== h.c), right = mine.find((m) => m.c === h.c);
  wrong.x = h.x + 0.2; wrong.y = h.y + 0.2; right.x = h.x + 0.1; right.y = h.y;
  const ev = g.step(1 / 60, {});
  assert.ok(ev.some((e) => e.type === 'score'));
  assert.equal(h.count, 1);
  assert.ok(g.marbles.includes(wrong) && Math.hypot(wrong.x - h.x, wrong.y - h.y) >= h.r);
});

test('a ditch swallows marbles until it is full and becomes a bridge; multiplier gates copy once; rings carry marbles', () => {
  const g = new Game(1, 4);
  g.zi = 2;
  const d = g.zone.ditches[0];
  const m = g.marbles.find((x) => x.zone === 2);
  m.x = 30; m.y = d.y + d.h / 2;
  d.count = d.need - 1;
  const ev = g.step(1 / 60, {});
  assert.ok(ev.some((e) => e.type === 'bridge') && d.done);

  const c = new Game(3, 4);
  const gate = c.zone.gates[0];
  const k = c.marbles.find((x) => x.zone === 0);
  k.x = (gate.x1 + gate.x2) / 2; k.y = gate.y + 1.5; k.vx = 0; k.vy = -20;
  let copies = 0;
  for (let i = 0; i < 30; i++) for (const e of c.step(1 / 60, {})) if (e.type === 'gate') copies++;
  assert.equal(copies, 1);

  const p = new Game(6, 4);
  const ring = p.zone.portals[0];
  const q = p.marbles.find((x) => x.zone === 0);
  q.x = ring.ax; q.y = ring.ay;
  assert.ok(p.step(1 / 60, {}).some((e) => e.type === 'warp'));
  assert.ok(q.y < ring.by + 1);
});

test('the snowball grows as it rolls and only then sits in its socket', () => {
  const g = new Game(4, 1);
  g.zi = 1;
  const b = g.zone.balls[0];
  b.x = b.sx; b.y = b.sy + 1;
  g.step(1 / 60, {});
  assert.ok(!b.done, 'still small');
  b.r = b.grow;
  for (let i = 0; i < 120 && !b.done; i++) g.step(1 / 60, {});
  assert.ok(b.done);
});

test('nothing is ever lost: time only lowers the stars; easy mode asks for less', () => {
  const g = new Game(1, 1);
  for (let i = 0; i < 400 * 30; i++) g.step(1 / 30, {});
  assert.equal(g.state, 'play');
  assert.equal(g.stars, 1);
  g.t = 10; assert.equal(g.stars, 3);
  assert.ok(levelDef(2, true).par > levelDef(2).par);
  assert.ok(levelDef(2, true).zones[0].pits[0].target < levelDef(2).zones[0].pits[0].target);
});

test('doing nothing never finishes even the first part of any level', () => {
  for (const easy of [false, true]) for (let n = 1; n <= LEVELS; n++) {
    const g = new Game(n, 1, easy);
    for (let i = 0; i < 180 * 30; i++) g.step(1 / 30, {});
    assert.equal(g.zi, 0, `level ${n}`);
    assert.ok(g.jobs().some((j) => !j.done));
  }
});

for (const easy of [false, true]) {
  for (let n = 1; n <= LEVELS; n++) {
    test(`WINNABLE level ${n}${easy ? ' (easy)' : ''}: the robot finishes all three parts, and it is a long level`, () => {
      const g = new Game(n, 1, easy);
      const parts = play(g, 900);
      assert.equal(g.state, 'won', `stopped in part ${g.zi + 1}: ${JSON.stringify(g.jobs())}`);
      assert.equal(parts.length, ZONES);
      assert.ok(g.t > 90, `too short: ${Math.round(g.t)}s`);
    });
  }
}

test('saves: the old ten-level save still loads and opens the new levels', () => {
  assert.deepEqual(normalizeSave(null), { unlocked: 1, stars: {}, muted: false });
  assert.equal(normalizeSave({ unlocked: 99 }).unlocked, LEVELS);
  assert.equal(normalizeSave({ unlocked: 10, stars: { 10: 2 }, muted: true }).unlocked, 11);
});
