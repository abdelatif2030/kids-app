# REVIEW — moto_race «سباق الموتوسيكل / Motorbike Race»

## Phase 2C, Batch D (2026-11-27) — clone separation: the original, sharpened
- What was wrong: moto_race was one of three games sharing a byte-identical
  track.js and a near-identical sim (dune_titans and rain_circuit were
  reskins of it, down to the same five rivals).
- What changed: the heritage coastal circuit is now moto's own layout —
  tightened harbour hairpin and a new chicane on the back straight
  (≈1.65 km, 21 control points); ACCEL 15→16 and STEER_RATE 10 so the light
  bikes feel nimbler than the trucks (6) and the wet cars (5.5). Rounds
  (Alexandria → Giza → Luxor → Grand Museum), the original cast and GRIP 16
  dry-tarmac handling are unchanged — this game is the heritage GP.
- Tested: npm test 7/7 (robot podiums all 6 rounds on the new geometry);
  npm run build ok; click-flow verify (phase2c_verify.mjs) PASS — menu
  title, real race-button click starts the race, cast intact, frames at
  844×390 / 1024×768 / 1366×1024, zero page errors.
- Not tested: real device / iOS WebView (no such environment here); fps is
  SwiftShader-bound headless and not reported as a device number.

## Phase 2G (2026-11-27) — cup rematches + liveries

- Finished/audited a previous worker's uncommitted Phase 2G work (kept its
  design; fixed the tuning and a menu overflow — see the log fragment).
- **Cup rematches:** every round that has been podiumed (stars ≥ 2, the same
  rule that opens the next round) gains a ↻ rematch chip on the menu: the
  same heritage circuit ridden the other way round (the track builder's
  existing mirror), rivals a touch stronger (+1.2 m/s, +0.03 grip skill —
  tuned down from the draft's +2/+0.05, under which the skilled test robot
  finished 6th in the round‑5 rematch on every seed; now every rematch is
  podium-able but harder than its cup). A rematch writes only its own
  `save.rematch` card (best stars kept); normal stars, unlocks and best
  times are never touched, and nothing already earned is ever taken away.
  No new mechanics, no fail states, stars only for finishing/placing.
- **Liveries (4 → 8):** the four original bike colours are now the starter
  liveries (Heritage Red, Nile Blue, Palm Green, Royal Purple); four more
  open by completion/collection only — Sahara Gold (any cup win), Coral
  Chequer (a podium in every round), Champion Black (win the Grand Museum
  Cup), Rematch Phantom (win a rematch). Code-drawn only: paint/accent/
  pattern on the 3D bike, CSS swatches, a cached glow texture under the
  child's bike, and the shipped painted art is reused by colour family,
  never tinted or replaced. Selection persists; old saves migrate
  (colour → its livery, empty rematch card); a stored livery whose unlock
  rule is not met falls back safely to the colour's livery.
- Playtime (skilled test robot, seed 1, summed finish times; HEAD sim
  measured from git for "before"): a clean campaign pass was 8.7 min and
  is unchanged; the six rematches add a second full pass of 8.7 min, so
  completable content is 17.3 min robot (≈×2 labelled child model:
  ≈17 min → ≈35 min for a full clear, before counting repeat passes to
  chase the last liveries). No time target was set for this item.
- Tested: npm test 16/16 (7 old + 9 new: ROUNDS freeze byte-for-byte,
  mirrored/stronger-rivals rematch construction, robot finishes all 18
  rematch races and podiums at least once per round, rematch unlock chain,
  rematch isolation from normal progress, livery unlock rules, selection
  persistence, old-save migration, scripted first→last campaign proof).
  npm run build ok — game.js 174,464 B (~170 KB, ≤200 KB).
  phase2g_verify PASS, 0 page errors (real menu clicks, audio unlocked,
  844×390 / 1024×768 / 1366×1024); seeded-save captures eyeballed: menu
  with all 8 liveries + 6 rematch chips (stars shown), and a real chip
  click into the round‑3 rematch (mirrored Nile Bridges at sunset).
- Not tested: real device / iOS WebView; sound by ear; a full human
  12-race clear; the 3D-fallback bike path with art missing (the painted
  billboard path is what ships and was captured); fps under 4× CPU
  slowdown (new per-frame cost is zero — the glow is one cached texture
  and one static plane per world build).
