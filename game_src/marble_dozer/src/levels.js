// «جرّافة الكرات» — the twelve levels (data only, no browser). Every level is a long yard of THREE zones, driven from the bottom up;
// a barrier opens when a zone is done. Zone coordinates: x 0..60 (left to right), y 0..80 (0 = the far end of that zone).
// Every level brings its own world and its own rule:
//  1 pits and a marble bridge · 2 salt to sweep away · 3 belts and multiplier gates · 4 ice and a growing snowball ·
//  5 mud, crates and rolling logs · 6 portals at night · 7 the tide · 8 lava bridges, pushers and boulders ·
//  9 the moon (no grip) and air jets · 10 a giant ball and bowling pins · 11 a friendly race with another dozer · 12 everything.
export const ZW = 60;
export const ZH = 80;
export const ZONES = 3;
export const LEVELS = 12;

/** A tiny builder so each zone reads like a plan. */
function zone() {
  const Z = { pits: [], ditches: [], balls: [], pins: [], drifts: [], clusters: [], walls: [], bumpers: [], belts: [], ramps: [], gates: [], portals: [], fans: [], ice: [], mud: [], gems: [], rival: null };
  const api = {
    Z,
    pit(c, x, y, target, funnel = false, r = 5) { Z.pits.push({ c, x, y, r, target, funnel }); return api; },
    heap(c, x, y, count) { Z.clusters.push({ c, x, y, count }); return api; },
    ditch(y, h, need, x1 = 0, x2 = ZW) { Z.ditches.push({ x1, x2, y, h, need }); return api; },
    wall(x1, y1, x2, y2, move = null) { Z.walls.push({ x1, y1, x2, y2, move }); return api; },
    bump(x, y, r = 3) { Z.bumpers.push({ x, y, r }); return api; },
    belt(x, y, w, h, dx, dy = 0, speed = 8) { Z.belts.push({ x, y, w, h, dx, dy, speed }); return api; },
    ramp(x, y, w, h, boost = 22) { Z.ramps.push({ x, y, w, h, dx: 0, dy: -1, boost }); return api; },
    mult(x1, x2, y, mul) { Z.gates.push({ x1, x2, y, mul }); return api; },
    portal(ax, ay, bx, by, r = 4.2) { Z.portals.push({ ax, ay, bx, by, r }); return api; },
    fan(x, y, w, h, ax, ay, per = 0) { Z.fans.push({ x, y, w, h, ax, ay, per }); return api; },
    ice(x, y, w, h) { Z.ice.push({ x, y, w, h }); return api; },
    mud(x, y, w, h) { Z.mud.push({ x, y, w, h }); return api; },
    /** a patch of salt / sand / snow to sweep away with the blade */
    drift(x, y, w, h) { for (let i = x; i < x + w - 0.1; i += 4) for (let j = y; j < y + h - 0.1; j += 4) Z.drifts.push({ x: i + 2, y: j + 2 }); return api; },
    pins(x, y, rows, kind = 'pin', gap = 4.2) { for (let i = 0; i < rows; i++) for (let j = 0; j <= i; j++) Z.pins.push({ x: x + (j - i / 2) * gap, y: y - i * gap * 0.85, kind }); return api; },
    crate(x, y) { Z.pins.push({ x, y, kind: 'crate' }); return api; },
    ball(x, y, r, sx, sy, kind = 'boulder', grow = 0) { Z.balls.push({ x, y, r, sx, sy, kind, grow }); return api; },
    gems(...p) { for (let i = 0; i < p.length; i += 2) Z.gems.push({ x: p[i], y: p[i + 1] }); return api; },
    rival(c, tx, ty, count) { Z.rival = { c, x: tx, y: ty, target: count }; return api; },
  };
  return api;
}

const B = 0, R = 1, Y = 2, G = 3, P = 4;

const BUILD = [
  // 1 — Aswan granite: one pit, then two, then the first bridge of marbles
  (z) => [
    z().pit(B, 30, 13, 26, true).heap(B, 30, 46, 30).gems(12, 60, 48, 60, 30, 30),
    z().pit(B, 14, 12, 22, true).pit(R, 46, 12, 22, true).heap(B, 15, 48, 26).heap(R, 45, 48, 26).wall(30, 8, 30, 38).gems(30, 55, 8, 30, 52, 30),
    z().ditch(20, 8, 48).heap(Y, 16, 48, 28).heap(G, 44, 48, 28).gems(10, 12, 30, 10, 50, 12),
  ],
  // 2 — Siwa salt: sweep the salt away with the blade
  (z) => [
    z().drift(4, 24, 52, 24).pit(Y, 30, 10, 22).heap(Y, 30, 64, 26).gems(8, 20, 52, 20),
    z().drift(2, 40, 24, 24).drift(34, 16, 24, 24).wall(30, 20, 30, 60).pit(B, 14, 10, 20).pit(G, 46, 62, 20).heap(B, 16, 32, 24).heap(G, 44, 50, 24),
    z().ditch(16, 8, 46).heap(Y, 30, 62, 30).heap(B, 30, 42, 22).drift(2, 50, 16, 20).drift(42, 50, 16, 20).drift(2, 28, 12, 16).drift(46, 28, 12, 16),
  ],
  // 3 — the candy works: belts carry them, candy gates multiply them
  (z) => [
    z().pit(R, 46, 12, 36).heap(R, 14, 54, 20).belt(6, 30, 36, 8, 1).mult(34, 56, 24, 2).gems(10, 20, 30, 60),
    z().pit(Y, 14, 10, 36).pit(P, 46, 10, 36).heap(Y, 15, 62, 16).heap(P, 45, 62, 16).mult(5, 25, 36, 3).mult(35, 55, 36, 3).wall(30, 22, 30, 54).gems(30, 66, 30, 14),
    z().pit(G, 30, 9, 55).heap(G, 30, 66, 22).belt(4, 48, 24, 7, 1).belt(32, 48, 24, 7, -1).mult(18, 42, 38, 3).mult(18, 42, 24, 2).gems(8, 14, 52, 14, 8, 62, 52, 62),
  ],
  // 4 — the snow mountain: slippery ice and a snowball that grows as it rolls
  (z) => [
    z().ice(8, 18, 44, 36).pit(B, 30, 10, 30).heap(B, 30, 44, 36).bump(14, 24).bump(46, 24).gems(12, 66, 48, 66),
    z().ball(30, 62, 2.6, 30, 12, 'snow', 5.4).drift(8, 34, 44, 16).heap(P, 12, 24, 14).pit(P, 10, 10, 10).gems(30, 30, 50, 60),
    z().ice(0, 20, 28, 40).ball(14, 56, 4, 46, 12, 'snow', 5.6).pit(B, 12, 10, 24).heap(B, 44, 50, 30).wall(30, 38, 30, 66).gems(46, 66, 20, 20, 50, 30),
  ],
  // 5 — the jungle: sticky mud, crates to smash and logs that roll to and fro
  (z) => [
    z().mud(0, 30, 24, 20).mud(36, 30, 24, 20).pit(G, 30, 10, 30).heap(G, 30, 60, 34).crate(8, 14).crate(13, 14).crate(47, 14).crate(52, 14).gems(10, 40, 50, 40),
    z().wall(6, 40, 22, 40, { ax: 16, ay: 0, per: 9, ph: 0 }).wall(38, 24, 54, 24, { ax: -16, ay: 0, per: 9, ph: 2 }).pit(Y, 14, 10, 24).pit(R, 46, 10, 24).heap(Y, 16, 62, 28).heap(R, 44, 62, 28).gems(30, 32, 30, 70),
    z().mud(16, 34, 28, 16).ditch(16, 8, 44).heap(G, 12, 54, 26).heap(Y, 48, 54, 26).crate(30, 60).crate(26, 60).crate(34, 60).crate(30, 56).crate(8, 8).crate(52, 8),
  ],
  // 6 — the night city: blue rings send the marbles somewhere else
  (z) => [
    z().wall(0, 30, 60, 30).portal(30, 40, 30, 22).pit(B, 30, 9, 28).heap(B, 30, 60, 34).gems(10, 68, 50, 68, 12, 40, 48, 40),
    z().wall(30, 30, 30, 56).wall(0, 30, 30, 30).wall(30, 30, 60, 30).portal(14, 40, 46, 20).portal(46, 40, 14, 20).pit(P, 46, 7, 24).pit(Y, 14, 7, 24).heap(P, 15, 60, 28).heap(Y, 45, 60, 28).gems(30, 68, 6, 50, 54, 50),
    z().wall(0, 26, 22, 26).wall(38, 26, 60, 26).wall(22, 26, 38, 26).portal(8, 36, 12, 18).portal(52, 36, 48, 18).pit(B, 12, 8, 22).pit(R, 48, 8, 22).heap(B, 20, 58, 26).heap(R, 40, 58, 26).bump(30, 44, 3.4).gems(30, 10, 30, 66),
  ],
  // 7 — the sea shore: the tide pushes everything to one side, then the other
  (z) => [
    z().fan(0, 26, 60, 26, 9, 0, 9).pit(B, 30, 10, 30).heap(B, 30, 62, 36).gems(6, 38, 54, 38),
    z().ditch(22, 9, 48).fan(0, 34, 60, 22, -9, 0, 8).heap(Y, 18, 64, 30).heap(R, 42, 64, 30).gems(10, 10, 50, 10, 30, 44),
    z().fan(0, 20, 30, 40, 8, 0, 7).fan(30, 20, 30, 40, -8, 0, 7).pit(G, 14, 10, 24).pit(P, 46, 10, 24).heap(G, 16, 62, 28).heap(P, 44, 62, 28).bump(30, 30, 3.4),
  ],
  // 8 — the volcano: bridge the lava, dodge the pushers, plug the vents with boulders
  (z) => [
    z().ditch(22, 8, 40).pit(P, 30, 10, 22).heap(R, 18, 50, 28).heap(Y, 42, 50, 28).heap(P, 30, 66, 28).bump(8, 38).bump(52, 38).gems(12, 12, 48, 12),
    z().ball(18, 56, 3.6, 14, 14).ball(42, 56, 3.6, 46, 14).wall(2, 34, 16, 34, { ax: 10, ay: 0, per: 8, ph: 0 }).wall(44, 34, 58, 34, { ax: -10, ay: 0, per: 8, ph: 0 }).pit(R, 30, 9, 22).heap(R, 30, 66, 28).gems(30, 24, 30, 50),
    z().ditch(28, 8, 32).heap(Y, 12, 58, 26).heap(R, 48, 58, 26).ball(30, 62, 4, 30, 12).wall(8, 46, 20, 46, { ax: 8, ay: 0, per: 7, ph: 1 }).wall(40, 46, 52, 46, { ax: -8, ay: 0, per: 7, ph: 1 }),
  ],
  // 9 — the moon: hardly any grip, everything bounces, air jets blow across the yard
  (z) => [
    z().pit(P, 30, 10, 28).heap(P, 30, 50, 34).bump(16, 28, 3.4).bump(44, 28, 3.4).gems(10, 60, 50, 60, 30, 30),
    z().fan(0, 30, 24, 14, 14, 0).fan(36, 30, 24, 14, -14, 0).pit(B, 14, 10, 24).pit(Y, 46, 10, 24).heap(B, 15, 62, 28).heap(Y, 45, 62, 28).wall(30, 8, 30, 24).gems(30, 40, 30, 68),
    z().ball(30, 56, 5, 30, 14, 'moon').bump(12, 34, 3.4).bump(48, 34, 3.4).pit(G, 10, 10, 18).heap(G, 12, 56, 22).gems(52, 12, 52, 60, 30, 70),
  ],
  // 10 — the playroom: bowling pins and a giant ball
  (z) => [
    z().pins(30, 30, 4).heap(R, 16, 58, 18).heap(R, 44, 58, 18).pins(9, 44, 3).pins(51, 44, 3).pit(R, 30, 9, 26).gems(8, 66, 52, 66),
    z().ball(30, 60, 6, 30, 10, 'bowl').pins(14, 26, 4).pins(46, 26, 4).pit(G, 9, 9, 18).pit(P, 51, 9, 18).heap(G, 16, 48, 22).heap(P, 44, 48, 22).gems(30, 40, 8, 50, 52, 50),
    z().pit(Y, 14, 10, 24, true).pit(B, 46, 10, 24, true).heap(Y, 16, 60, 28).heap(B, 44, 60, 28).bump(20, 34, 3).bump(40, 34, 3).bump(30, 46, 3).pins(30, 16, 2),
  ],
  // 11 — the harvest: a friendly race against another little dozer (your half is on the left)
  (z) => [
    z().wall(34, 0, 34, 80).pit(Y, 9, 12, 24).pit(R, 25, 12, 24).heap(Y, 9, 50, 28).heap(R, 25, 50, 28).crate(6, 32).crate(17, 32).crate(28, 32).rival(B, 47, 12, 40).heap(B, 47, 50, 46).gems(6, 66, 28, 66, 17, 24),
    z().wall(34, 0, 34, 80).drift(2, 28, 32, 12).ditch(20, 8, 38, 0, 34).heap(Y, 12, 52, 26).heap(R, 22, 64, 24).rival(B, 47, 12, 30).heap(B, 47, 50, 36).crate(8, 10).crate(17, 8).crate(26, 10),
    z().wall(34, 0, 34, 80).ball(17, 58, 3.8, 17, 12).pit(G, 7, 12, 18).pit(P, 27, 12, 18).heap(G, 8, 42, 22).heap(P, 26, 42, 22).rival(B, 47, 12, 40).heap(B, 47, 52, 46).gems(17, 30, 17, 70),
  ],
  // 12 — the pharaohs' treasure: everything together, and a giant golden ball at the end
  (z) => [
    z().belt(4, 40, 22, 7, 1).belt(34, 40, 22, 7, -1).pit(Y, 30, 9, 50).heap(Y, 16, 62, 18).heap(Y, 44, 62, 18).mult(20, 40, 28, 2).gems(8, 20, 52, 20),
    z().wall(0, 34, 60, 34).portal(12, 46, 12, 24).portal(48, 46, 48, 24).pit(B, 14, 9, 22).pit(R, 46, 9, 22).heap(B, 16, 64, 26).heap(R, 44, 64, 26).crate(30, 52).crate(30, 60).crate(30, 68),
    z().ditch(36, 7, 30).heap(Y, 12, 62, 24).heap(P, 48, 62, 24).ball(30, 30, 5.4, 30, 11, 'gold').pins(10, 20, 2, 'urn').pins(50, 20, 2, 'urn').gems(20, 26, 40, 26, 30, 72),
  ],
];

/** Seconds for three stars (an easy pace for a child; slower still gives a star, and nothing is ever lost). */
const PAR = [170, 200, 190, 200, 210, 210, 210, 220, 220, 200, 220, 260];
const KEYS = ['granite', 'salt', 'candy', 'snow', 'jungle', 'night', 'shore', 'volcano', 'moon', 'playroom', 'harvest', 'treasure'];

/** The level definitions. [easy] = younger children: fewer marbles to deliver and more time for three stars. */
export function levelDef(n, easy = false) {
  const zones = BUILD[n - 1](zone).map((b) => b.Z);
  if (easy) for (const z of zones) {
    for (const p of z.pits) p.target = Math.max(8, Math.round(p.target * 0.85));
    for (const d of z.ditches) d.need = Math.round(d.need * 0.85);
    if (z.rival) z.rival.target = Math.round(z.rival.target * 1.1);
  }
  return {
    n,
    name: KEYS[n - 1],
    zones,
    par: Math.round(PAR[n - 1] * (easy ? 1.4 : 1)),
    friction: n === 9 ? 1.5 : 2.6,
    bounce: n === 9 ? 0.85 : 0.6,
    grip: n === 9 ? 2.6 : 8,
  };
}
