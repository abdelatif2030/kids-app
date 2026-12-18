// A herding robot for «جرّافة الكرات»: it picks the colour with most still to deliver, gets behind the cluster of that colour on the far side from
// the hole, and drives the whole cluster toward the hole. It only uses what a child sees (marble and hole positions) and the same stick input.
export function makeBot() {
  const st = { mode: 'go', hole: -1, lastProg: 0, lastT: 0, lastCnt: 0, wiggle: 0 };
  const wrap = (inner) => (g) => {
    // stuck relief: if the dozer has hardly moved for 1.2 s while driving, back away from the obstacle for 0.8 s
    const D = g.dz;
    if (st.px === undefined) { st.px = D.x; st.py = D.y; st.pt = g.t; st.back = 0; }
    if (g.t < st.back) return { sx: -Math.cos(D.a), sy: -Math.sin(D.a), back: true };
    if (g.t - st.pt > 1.2) {
      const moved = Math.hypot(D.x - st.px, D.y - st.py);
      st.px = D.x; st.py = D.y; st.pt = g.t;
      if (moved < 1.0) { st.back = g.t + 0.8; st.mode = 'go'; st.seedT = -99; return { sx: -Math.cos(D.a), sy: -Math.sin(D.a) }; }
    }
    return inner(g);
  };
  return wrap(function bot(g) {
    const D = g.dz;
    const total = g.counts.reduce((a, b) => a + b, 0);
    if (total !== st.lastCnt) { st.lastCnt = total; st.lastT = g.t; }
    // pick the hole (keep it a while so the robot does not dither)
    let hi = -1, bestNeed = 0;
    g.holes.forEach((h, i) => { const need = h.target - g.counts[i]; if (need > bestNeed) { bestNeed = need; hi = i; } });
    if (hi < 0) return { sx: 0, sy: 0 };
    const cur = st.hole;
    if (cur >= 0 && g.holes[cur].target - g.counts[cur] > 0) {
      const mine = g.marbles.some((m) => m.c === g.holes[cur].c);
      if (mine && (st.mode === 'push' || g.t - st.lastT < 14)) hi = cur;
    }
    if (hi !== st.hole) { st.hole = hi; st.mode = 'go'; }
    const h = g.holes[hi];
    let ms = g.marbles.filter((m) => m.c === h.c);
    if (!ms.length) return { sx: 0, sy: 0 };
    // marbles still far from the hole's funnel
    const far = ms.filter((m) => Math.hypot(m.x - h.x, m.y - h.y) > 13);
    if (far.length) ms = far;
    // a local group: a seed marble (kept until it is delivered or reaches the funnel) and the marbles of its colour near it
    let seed = ms.find((m) => m.id === st.seed);
    if (!seed || g.t - st.seedT > 25) {
      seed = ms.slice().sort((a, b) => (Math.hypot(a.x - D.x, a.y - D.y) + Math.hypot(a.x - h.x, a.y - h.y) * 0.4) - (Math.hypot(b.x - D.x, b.y - D.y) + Math.hypot(b.x - h.x, b.y - h.y) * 0.4))[0];
      st.seed = seed.id; st.seedT = g.t; st.mode = 'go';
    }
    let core = ms.filter((m) => Math.hypot(m.x - seed.x, m.y - seed.y) < 9);
    if (!core.length) core = [seed];
    const cx = core.reduce((a, m) => a + m.x, 0) / core.length, cy = core.reduce((a, m) => a + m.y, 0) / core.length;
    const R = Math.min(6, Math.max(2.5, 0.8 * Math.max(...core.map((m) => Math.hypot(m.x - cx, m.y - cy))) + 1));
    let ux = h.x - cx, uy = h.y + 4 - cy; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    const rx = D.x - cx, ry = D.y - cy;
    const along = rx * ux + ry * uy, across = -rx * uy + ry * ux;
    // stuck for a long time: wiggle away from walls
    if (g.t - st.lastT > 18 && Math.floor(g.t) % 7 < 2) { st.mode = 'go'; return { sx: Math.sin(g.t * 3), sy: 1 }; }
    const px = -uy, py = ux; // across axis
    if (st.mode === 'push' && (along > 1.5 || Math.abs(across) > R + 4)) st.mode = 'go';
    if (st.mode === 'go' && along < -(R + 1.5) && Math.abs(across) < R * 0.8 + 1) st.mode = 'push';
    if (st.mode === 'push' || along < -(R + 1.5)) {
      // behind the cluster: pure pursuit of the line through the cluster toward the hole
      const corr = Math.max(-8, Math.min(8, across));
      const tx = ux * 8 - px * corr, ty = uy * 8 - py * corr;
      const l = Math.hypot(tx, ty) || 1;
      return { sx: tx / l, sy: ty / l };
    }
    // beside or in front of the cluster: swing around it on the side we are on, then come in behind
    const wp = (side) => ({ x: cx + px * side * (R + 6) - ux * (R + 6), y: cy + py * side * (R + 6) - uy * (R + 6) });
    const inside = (q) => q.x > 6 && q.x < 54 && q.y > 6 && q.y < 84;
    let side = across >= 0 ? 1 : -1;
    if (!inside(wp(side)) && inside(wp(-side))) side = -side;
    const W = wp(side);
    const wx = Math.max(6, Math.min(54, W.x)), wy = Math.max(6, Math.min(84, W.y));
    const dx = wx - D.x, dy = wy - D.y, dl = Math.hypot(dx, dy) || 1;
    return { sx: dx / dl, sy: dy / dl };
  });
}
