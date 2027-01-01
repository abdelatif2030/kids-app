// A robot player that only uses what a child can do: tap a cell and choose a perk card.
import { T, W, ROWS, HALLS } from '../src/sim.js';

const cellsOf = (q, h, pred) => {
  const out = []; const y0 = q.halls[h].y0;
  for (let i = y0 * W; i < (y0 + ROWS) * W; i++) if (pred(i)) out.push(i);
  return out;
};
const nearest = (q, list) => {
  let best = null; let bd = Infinity;
  for (const i of list) { const p = q.path(i); if (p && p.length < bd) { bd = p.length; best = i; } }
  return best;
};

export function pick(q) {
  const h = q.hall; const a = q.halls[h];
  if (h < q.hallDone) return q.I(a.door, a.y0 + ROWS + 1);
  const scarab = nearest(q, cellsOf(q, h, (i) => q.scarab.has(i)));
  if (scarab !== null) return scarab;
  const of = (t) => cellsOf(q, h, (i) => q.g[i] === t);
  if (a.done < a.total) {
    let t = null;
    if (a.job === 'vein') t = nearest(q, of(T.VEIN));
    else if (a.job === 'lanterns') t = nearest(q, of(T.LANTERN).filter((i) => !q.meta.get(i).lit));
    else if (a.job === 'friends' || a.job === 'pipes') t = nearest(q, of(T.CAGE));
    else if (a.job === 'mirrors') t = nearest(q, of(T.MIRROR).filter((i) => q.meta.get(i).state !== q.meta.get(i).sol));
    else if (a.job === 'keys' || a.job === 'numbers') {
      const stones = of(T.STONE); const socks = of(T.SOCKET).filter((i) => !q.meta.get(i).filled);
      const want = a.job === 'numbers' ? a.done + 1 : 0;
      if (q.carry && (!want || q.carry === want)) t = nearest(q, want ? socks.filter((i) => q.meta.get(i).label === want) : socks);
      else t = nearest(q, want ? stones.filter((i) => q.meta.get(i).label === want) : stones);
    } else if (a.job === 'water' || a.job === 'lava') {
      t = a.chan.find((i) => q.g[i] !== T.E) ?? null;
    } else if (a.job === 'crush') {
      t = a.chan.find((i) => q.g[i] !== T.E && q.g[i] !== T.BOULDER) ?? null;
      if (t === null) {
        // any geode whose boulder is gone from above is chipped open by hand
        t = nearest(q, of(T.GEODE).filter((g) => { for (let y = q.Y(g) - 1; y >= a.y0; y--) { const j = q.I(q.X(g), y); if (q.g[j] === T.BOULDER) return false; if (q.g[j] !== T.E) return true; } return true; }));
      }
    } else if (a.job === 'blast') {
      const near = (b) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const x = q.X(b) + dx; const y = q.Y(b) + dy; if (q.at(x, y) === T.BLACK) return true; } return false; };
      t = nearest(q, of(T.BARREL).filter((b) => near(b) && !q.meta.get(b).fuse));
    }
    if (t !== null) return t;
  } else if (h === HALLS - 1 && q.ready(h)) return a.chest;
  const gem = nearest(q, of(T.GEM));
  if (gem !== null) return gem;
  // step out of the way (lets a waiting boulder fall)
  const air = of(T.E).filter((i) => Math.abs(q.X(i) - q.hero.x) >= 1);
  return air.length ? air[air.length >> 1] : null;
}

export function robot(q, limit = 900, dt = 1 / 30) {
  let last = -1; let lastT = 0;
  while (q.state === 'play' && q.t < limit) {
    if (q.choices) { q.choosePerk(q.choices[0]); continue; }
    if (q.goal === null && q.hero.dur === 0) {
      const t = pick(q);
      if (t !== null && !(t === last && q.t - lastT < 0.5)) { q.tap(q.X(t), q.Y(t)); last = t; lastT = q.t; }
    }
    q.step(dt);
  }
  return q;
}
