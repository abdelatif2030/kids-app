// Every level can be cleared: a robot that eats the nearest safe dot and runs from the ghosts wins all twelve mazes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, LEVELS } from '../src/sim.js';

const DIRS = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
const STEPS = Object.values(DIRS);

/** Tile distances from (x, y) over open tiles (the side tunnels wrap round); 99 = cannot be reached. */
function spread(g, x, y) {
  const w = g.w; const d = new Uint8Array(w * g.h).fill(99); const q = [y * w + x]; d[y * w + x] = 0;
  for (let i = 0; i < q.length; i++) {
    const at = q[i]; const cx = at % w; const cy = (at - cx) / w;
    for (const [dx, dy] of STEPS) {
      const nx = (cx + dx + w) % w; const ny = cy + dy;
      if (!g.open(nx, ny)) continue;
      const n = ny * w + nx;
      if (d[n] === 99) { d[n] = Math.min(98, d[at] + 1); q.push(n); }
    }
  }
  return d;
}

function bot(g, care = 0.8, keep = 1) {
  const p = g.pm;
  // one decision per tile, like a player: deciding again halfway would make the robot shuffle between two tiles for ever
  const here = p.ty * g.w + p.tx;
  if (p.moving && g.botAt === here) return;
  g.botAt = here;
  // the tile the chomper will stand on next is where it can turn
  const sx = p.moving ? (p.tx + DIRS[p.dir][0] + g.w) % g.w : p.tx; const sy = p.moving ? p.ty + DIRS[p.dir][1] : p.ty;
  const hunters = g.ghosts.filter((x) => x.mode === 'out' && (g.scared < 1.5 || x.eaten)).map((x) => spread(g, (x.tx + g.w) % g.w, x.ty));
  const danger = (x, y) => { let v = 99; for (const m of hunters) v = Math.min(v, m[y * g.w + x]); return v; };
  // reversing acts at once, so only do it to get away: otherwise the robot would shuffle between two tiles for ever
  const back = p.moving && danger(sx, sy) > 2 ? { l: 'r', r: 'l', u: 'd', d: 'u' }[p.dir] : null;
  // a dot just ahead: finish the step (turning round now would leave it behind for ever)
  const ahead = g.map[sy][sx];
  if (p.moving && (ahead === '.' || ahead === 'o') && danger(sx, sy) > 1) return g.setDir(p.dir);
  // first a way that stays clear of the ghosts; if there is none and they are not close, just keep them out of the next steps
  const near = danger(sx, sy);
  for (const [look, c1, k1] of [[7, care, keep], ...(near > 3 ? [[3, 0.5, 0.5]] : [])]) {
    const seen = new Set([sy * g.w + sx]); const q = [[sx, sy, null, 0]];
    for (let i = 0; i < q.length; i++) {
      const [x, y, first, n] = q[i];
      const c = g.map[y][x];
      if (first && (c === '.' || c === 'o')) return g.setDir(first);
      for (const [name, [dx, dy]] of Object.entries(DIRS)) {
        const nx = (x + dx + g.w) % g.w; const ny = y + dy; const k = ny * g.w + nx;
        if (seen.has(k) || (!first && name === back) || !g.open(nx, ny) || (n < look && danger(nx, ny) <= (n + 1) * c1 + k1)) continue;
        seen.add(k); q.push([nx, ny, first || name, n + 1]);
      }
    }
  }
  // nothing safe to eat: step as far from the ghosts as possible
  let best = null; let far = -1;
  for (const [name, [dx, dy]] of Object.entries(DIRS)) {
    const nx = (sx + dx + g.w) % g.w; const ny = sy + dy;
    if (!g.open(nx, ny)) continue;
    const v = danger(nx, ny);
    if (v > far) { far = v; best = name; }
  }
  if (best) g.setDir(best);
}

// three temperaments, from careful to bold: a level passes as soon as one of them clears it
const WAYS = [[0.8, 1], [0.5, 0.5], [1, 2]];

function play(level, easy, seed, [care, keep]) {
  const g = new Game({ level, easy, seed });
  for (let t = 0; g.state === 'play' && t < 300; t += 1 / 30) { bot(g, care, keep); g.step(1 / 30); }
  return g;
}

for (const easy of [true, false]) {
  test(`a robot clears every one of the ${LEVELS} levels (${easy ? 'easy' : 'normal'})`, { timeout: 900000 }, () => {
    const lost = [];
    for (let lv = 0; lv < LEVELS; lv++) {
      let won = null; let best = 1e9;
      for (let seed = 1; seed <= 40 && won === null; seed++) {
        for (const way of WAYS) {
          const g = play(lv, easy, seed, way);
          best = Math.min(best, g.dots);
          if (g.state === 'won') { won = seed; break; }
        }
      }
      console.log(`${easy ? 'easy' : 'normal'} level ${lv + 1}: ${won === null ? `not cleared, ${best} dots left at best` : `cleared (seed ${won})`}`);
      if (won === null) lost.push(lv + 1);
    }
    assert.deepEqual(lost, []);
  });
}
