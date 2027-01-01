// A driving robot for «جرّافة الكرات». The test uses it to prove that every level can be finished, and in level 11 it drives the
// friendly rival dozer. It only steers with the same stick a child has. It finds the way round walls on a coarse grid, gets behind a
// group of marbles (or the giant ball) and pushes it along the way to its goal.
const W = 60, H = 80, CS = 2;
const NX = W / CS, NY = H / CS;
const N = NX * NY;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function segDist(x, y, s) {
  const dx = s.x2 - s.x1, dy = s.y2 - s.y1, l2 = dx * dx + dy * dy;
  const t = l2 ? clamp(((x - s.x1) * dx + (y - s.y1) * dy) / l2, 0, 1) : 0;
  return Math.hypot(x - s.x1 - dx * t, y - s.y1 - dy * t);
}

/** Blocked cells for something of radius `r` (and a softer cost near walls). */
function costGrid(g, Z, r, extra) {
  const grid = new Float32Array(N);
  const segs = g.walls.filter((w) => !w.open && (w.zone === Z.k || w.barrier !== undefined)).map((w) => g._seg(w));
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = i * CS + CS / 2, y = Z.top + j * CS + CS / 2;
    let c = 1;
    const near = (d) => { if (d < r) c = 1e4; else if (d < r + 2.5 && c < 1e4) c = Math.max(c, 3); };
    for (const s of segs) near(segDist(x, y, s));
    for (const b of Z.bumpers) near(Math.hypot(x - b.x, y - b.y) - b.r);
    near(Math.min(x, W - x) + 0.6);
    if (extra) c = extra(x, y, c);
    grid[j * NX + i] = c;
  }
  return grid;
}

const cellOf = (Z, x, y) => clamp(Math.floor((y - Z.top) / CS), 0, NY - 1) * NX + clamp(Math.floor(x / CS), 0, NX - 1);
const cellPos = (Z, k) => ({ x: (k % NX) * CS + CS / 2, y: Z.top + Math.floor(k / NX) * CS + CS / 2 });

/** Distances to the goal cells; `next[k]` is the following cell on the way there. Rings let marbles jump (entrance -> exit). */
function flow(grid, goals, Z, rings) {
  const dist = new Float64Array(N).fill(1e9);
  const next = new Int16Array(N).fill(-1);
  const heap = [];
  const push = (d, k) => { heap.push([d, k]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let s = i; const l = i * 2 + 1, r = l + 1; if (l < heap.length && heap[l][0] < heap[s][0]) s = l; if (r < heap.length && heap[r][0] < heap[s][0]) s = r; if (s === i) break; [heap[s], heap[i]] = [heap[i], heap[s]]; i = s; } } return top; };
  for (const k of goals) { dist[k] = 0; push(0, k); }
  while (heap.length) {
    const [d, k] = pop();
    if (d > dist[k]) continue;
    const i = k % NX, j = Math.floor(k / NX);
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const a = i + di, b = j + dj;
      if (a < 0 || b < 0 || a >= NX || b >= NY) continue;
      const m = b * NX + a;
      const nd = d + (di && dj ? 1.41 : 1) * grid[m];
      if (nd < dist[m]) { dist[m] = nd; next[m] = k; push(nd, m); }
    }
    for (const p of rings || []) {
      const here = cellPos(Z, k);
      if (Math.hypot(here.x - p.bx, here.y - p.by) > 2.5) continue;
      const m = cellOf(Z, p.ax, p.ay);
      if (d + 2 < dist[m]) { dist[m] = d + 2; next[m] = k; push(d + 2, m); }
    }
  }
  return { dist, next };
}

/** The direction to travel from (x, y): a few cells ahead along the way, without jumping through a ring. */
function heading(F, Z, x, y, ahead = 4, rings) {
  let k = cellOf(Z, x, y);
  let last = k;
  for (let s = 0; s < ahead; s++) {
    const n = F.next[k];
    if (n < 0) break;
    if (Math.abs((n % NX) - (k % NX)) > 1 || Math.abs(Math.floor(n / NX) - Math.floor(k / NX)) > 1) {
      // the way goes through a ring here: aim straight through its middle
      const here = cellPos(Z, k);
      const ring = (rings || []).find((p) => Math.hypot(here.x - p.ax, here.y - p.ay) < 3);
      if (ring) { const rx = ring.ax - x, ry = ring.ay - 2 - y, rd = Math.hypot(rx, ry) || 1; return { x: rx / rd, y: ry / rd }; }
      break;
    }
    k = n; last = n;
  }
  const p = cellPos(Z, last);
  const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
  return { x: dx / d, y: dy / d };
}

const norm = (x, y) => { const d = Math.hypot(x, y) || 1; return { sx: x / d, sy: y / d }; };

export function makeBot(opt = {}) {
  const rivalSide = opt.dozer === 'rival';
  const st = { key: '', seed: -1, seedT: -99, cache: null, cacheT: -99, px: 0, py: 0, pt: -9, back: 0, turn: 1, mode: 'go', done: 0, doneT: 0, skip: new Map(), target: null };

  /** Drive to a point, round the walls. `avoid` = a disc not to drive through. */
  function goTo(g, Z, D, tx, ty, avoid) {
    const grid = costGrid(g, Z, 3.4, (x, y, c) => {
      for (const d of Z.ditches) if (!d.done && x > d.x - 2.4 && x < d.x + d.w + 2.4 && y > d.y - 2.4 && y < d.y + d.h + 2.4) return 1e4;
      if (avoid && Math.hypot(x - avoid.x, y - avoid.y) < avoid.r) return Math.max(c, 14);
      return c;
    });
    const F = flow(grid, [cellOf(Z, tx, ty)], Z);
    if (Math.hypot(tx - D.x, ty - D.y) < 3) return norm(tx - D.x, ty - D.y);
    const h = heading(F, Z, D.x, D.y, 3);
    return { sx: h.x, sy: h.y };
  }

  /** Push the thing at `c` (radius R) toward the goal cells. */
  function shove(g, Z, D, c, R, goals, colour, rings, ball) {
    const grid = costGrid(g, Z, ball ? ball.r + 0.6 : 2, (x, y, cost) => {
      for (const p of Z.pits) if (p.c !== colour && !ball && Math.hypot(x - p.x, y - p.y) < p.r + 1.5) return Math.max(cost, 30);
      if (ball) for (const d of Z.ditches) if (!d.done && y + ball.r > d.y && y - ball.r < d.y + d.h && x > d.x - ball.r && x < d.x + d.w + ball.r) return 1e4;
      return cost;
    });
    const F = flow(grid, goals, Z, rings);
    const u = heading(F, Z, c.x, c.y, 4, rings);
    const px = -u.y, py = u.x;
    const rx = D.x - c.x, ry = D.y - c.y;
    const along = rx * u.x + ry * u.y, across = rx * px + ry * py;
    if (st.mode === 'push' && (along > -1 || Math.abs(across) > R + 3.5)) st.mode = 'go';
    if (st.mode === 'go' && along < -(R + 2) && Math.abs(across) < R * 0.6 + 1.6) st.mode = 'push';
    if (st.mode === 'push') {
      const corr = clamp(across * 1.3, -6, 6);
      return norm(u.x * 7 - px * corr, u.y * 7 - py * corr);
    }
    let bx = c.x - u.x * (R + 6), by = c.y - u.y * (R + 6);
    const inY = (v) => clamp(v, Z.top + 4, Z.top + H - 4);
    const dist = Math.hypot(bx - D.x, by - D.y);
    if (dist < 4) return norm(c.x - D.x, c.y - D.y);
    bx = clamp(bx, 4, W - 4); by = inY(by);
    return goTo(g, Z, D, bx, by, along > -(R + 3) ? { x: c.x, y: c.y, r: R + 4 } : null);
  }

  function ditchGoals(d, Z) {
    const out = [];
    for (let x = d.x + 3; x < d.x + d.w - 2; x += CS) out.push(cellOf(Z, x, d.y + d.h / 2));
    return out;
  }

  let held = {}, heldAt = -9;
  const think = (g) => {
    const Z = g.zones[g.zi];
    const D = rivalSide ? g.rival : g.dz;
    // stuck relief: back off and turn
    if (g.t < st.back) return { sx: -Math.cos(D.a) + Math.sin(D.a) * 0.6 * st.turn, sy: -Math.sin(D.a) - Math.cos(D.a) * 0.6 * st.turn };
    if (g.t - st.pt > 1.6 || g.t < st.pt) {
      const moved = Math.hypot(D.x - st.px, D.y - st.py);
      st.px = D.x; st.py = D.y; st.pt = g.t;
      if (moved < 1.2) { st.back = g.t + 0.8; st.turn = -st.turn; st.mode = 'go'; st.seedT = -99; }
    }
    const pick = () => {
      if (rivalSide) return Z.rival && !Z.rival.done ? { type: 'pit', p: Z.rival } : null;
      if (D.y > Z.top + H - 2) return { type: 'enter' };
      const pin = Z.pins.filter((p) => !p.down);
      const sweep = Z.drifts.filter((p) => !p.gone);
      if (sweep.length > Z.drifts.length * 0.1) return { type: 'visit', list: sweep };
      // a pit or a socket on the far side of a ditch needs the bridge first
      const over = Z.ditches.find((q) => !q.done && (Z.pits.some((p) => !p.done && p.y < q.y) || Z.balls.some((b) => !b.done && b.sy < q.y && b.y > q.y)));
      if (over) return { type: 'ditch', d: over };
      const balls = Z.balls.filter((b) => !b.done);
      if (balls.length) return { type: 'ball', b: balls[0] };
      const pit = Z.pits.find((p) => !p.done);
      if (pit) return { type: 'pit', p: pit };
      const d = Z.ditches.find((q) => !q.done);
      if (d) return { type: 'ditch', d };
      if (pin.length) return { type: 'visit', list: pin };
      return null;
    };
    const task = pick();
    if (!task) return {};
    if (task.type === 'enter') return { sx: 0, sy: -1 };
    if (task.type === 'visit') {
      let best = st.target;
      if (!best || best.down || best.gone || g.t - st.seedT > 7 || !task.list.includes(best)) {
        best = task.list.slice().sort((a, b) => Math.hypot(a.x - D.x, a.y - D.y) - Math.hypot(b.x - D.x, b.y - D.y))[0];
        if (st.target === best && g.t - st.seedT > 7 && task.list.length > 1) best = task.list[Math.floor(g.t) % task.list.length];
        st.target = best; st.seedT = g.t;
      }
      return goTo(g, Z, D, best.x, best.y);
    }
    if (task.type === 'ball') {
      const b = task.b;
      // a snowball still small is rolled up and down until it has grown
      if (b.grow && b.r < b.grow - 0.05) {
        const gy = b.y < Z.top + 36 ? (st.roll = 1) : b.y > Z.top + 54 ? (st.roll = 0) : st.roll ?? 0;
        return shove(g, Z, D, b, b.r, [cellOf(Z, clamp(b.x < 30 ? b.x + 4 : b.x - 4, 12, 48), Z.top + (gy ? 66 : 26))], -1, null, b);
      }
      return shove(g, Z, D, b, b.r, [cellOf(Z, b.sx, b.sy)], -1, null, b);
    }
    // marbles: choose a group
    const colour = task.type === 'pit' ? task.p.c : null;
    let ms = g.marbles.filter((m) => m.zone === Z.k && (colour === null || m.c === colour));
    if (!ms.length) return {};
    const goals = task.type === 'pit' ? [cellOf(Z, task.p.x, task.p.y)] : ditchGoals(task.d, Z);
    const key = `${Z.k}:${task.type}:${colour}`;
    let seed = ms.find((m) => m.id === st.seed);
    if (!seed || st.key !== key || g.t - st.seedT > 14) {
      const old = seed;
      if (old && st.key === key && g.t - st.seedT > 14) st.skip.set(old.id, g.t + 20);
      const open = costGrid(g, Z, 1.2);
      const F = flow(open, goals, Z, Z.portals);
      let best = null, score = -1e9;
      for (const m of ms) {
        if ((st.skip.get(m.id) || 0) > g.t) continue;
        const way = F.dist[cellOf(Z, m.x, m.y)];
        if (way > 1e4) continue;
        let n = 0;
        for (const o of ms) if (Math.abs(o.x - m.x) < 6 && Math.abs(o.y - m.y) < 6) n++;
        const s = Math.min(n, 14) * 3 - way * 0.5 - Math.hypot(m.x - D.x, m.y - D.y) * 0.5;
        if (s > score) { score = s; best = m; }
      }
      seed = best || ms[Math.floor(g.t) % ms.length];
      st.seed = seed.id; st.seedT = g.t; st.key = key; st.mode = 'go';
    }
    const core = ms.filter((m) => Math.hypot(m.x - seed.x, m.y - seed.y) < 7);
    const c = { x: core.reduce((a, m) => a + m.x, 0) / core.length, y: core.reduce((a, m) => a + m.y, 0) / core.length };
    const R = clamp(0.8 * Math.max(...core.map((m) => Math.hypot(m.x - c.x, m.y - c.y))) + 1, 2, 5);
    return shove(g, Z, D, c, R, goals, colour, Z.portals);
  };
  /** Think eight times a second and hold the stick in between (a child is no faster). */
  return function bot(g) {
    if (g.t - heldAt >= 0.12 || g.t < heldAt) { heldAt = g.t; held = think(g); }
    return held;
  };
}
