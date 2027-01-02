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


---


---

# Certification Sweep C — moto_race (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/moto_race/<cycle>/.
npm test at sweep start: 16/16 green; after the fix: 18/18 (test/backdrop.test.js added).

## Inventory — 6 cups + 6 rematches = 12 race entries

| # | Round (AR / EN) | direction | hour | rival pace | skill | Background |
|---|---|---|---|---|---|---|
| 1 | كورنيش الإسكندرية / Alexandria Corniche | forward | morning | 52.0 | 0.90 | pano1 + morning sky/fog |
| 2 | ساحل البحر الأحمر / Red Sea Coast | reversed | morning | 55.0 | 0.97 | pano2 + morning |
| 3 | كباري النيل / Nile Bridges | forward | sunset | 57.5 | 1.03 | pano3 + sunset |
| 4 | هضبة الأهرامات / Giza Plateau | reversed | sunset | 59.5 | 1.08 | pano4 + sunset |
| 5 | طريق معبد الأقصر / Luxor Temple Road | forward | sunset | 60.5 | 1.10 | pano5 + sunset |
| 6 | كأس المتحف الكبير / Grand Museum Cup | reversed | sunset | 61.0 | 1.12 | pano6 + sunset |
| 1↻–6↻ | rematches (same rounds, mirrored) | mirrored | (was: same as cup) | — | — | **was identical to the cup** |

Each round also has its own ground palette (grass/beach/sea triple in _buildWorld)
and its own track layout/seed; rematch unlock requires a podium (stars ≥ 2) in the
cup. Stars are placement-based race results with rubber-banding; no fail timer.

## ❌ found in Cycle 1 and fixed

1. **Rematches reused the cup's exact background** — same panorama, same sky, same
   fog (the world builder keyed everything by round + the sunset flag, and
   `_panorama` took no grade). A mirrored layout alone does not make a new
   background under the certification rule (the carnival_race mirror precedent in
   Sweep A got re-authored variants for the same reason).
   **Fix (code-only grade, paintings untouched):** `REMATCH_LOOK` in
   game_src/moto_race/src/main.js — every rematch runs at a different hour: the
   morning cups rematch at golden hour and rose dusk; the sunset cups rematch into
   blue/violet/teal night with moonlight sun and a graded panorama.
   test/backdrop.test.js pins all 6 rematch tuples distinct from each other and
   from both cup looks, and the builder wiring (fog/sun/pano tint) in place.

## Cycle evidence

**Cycle 1 (shipped bundle, before the fix) — levels complete.** All 12 entries
(6 cups + 6 rematches) entered by real clicks from the full-save grid, framed,
and recorded ok by the driver (results.json, resumed 5× across VM reboots —
every interruption was environmental; the final per-level records carry zero
game console/page errors). Background fingerprints (ffmpeg band averages of
the 1024×768 frames, top band): cup vs rematch — R1 [88,105,128] vs
[89,102,120], R2 [111,94,109] vs [109,100,120], R3 [73,76,127] vs [71,73,125],
R4 [96,99,113] vs [109,106,114], R5 [114,101,113] vs [107,95,104], R6
[101,91,108] vs [105,93,107] — the rematches are near-identical to their cups,
confirming the ❌ above with frame data, not just code reading. Visual check:
the R1 rematch frame shows the same bright-morning Alexandria scene as the
cup (citadel mirrored to the other side).
Size coverage: cups 1–6 and rematches 1–3 have full 4-size sets
(844×390, 1024×768, 1366×1024, portrait); rematches 4–6 were completed in
the driver's lean mode (1024×768 + fingerprint) after repeated environment
kills — rematch 4 also has 844×390 and 1366×1024 frames banked from earlier
passes; its portrait frame and rematches 5–6's extra sizes are owed and are
covered in Cycles 2–3 (all rematches change look there, so they are framed
in full).
Sections: **perf** on round 3 (Nile Bridges) — 182 draw calls, 179,574
triangles, 175 geometries, 16 textures (rendererInfo). The 182 draw calls
sit above the 150 ALIVE target — the same geometry-merging debt Sweep A
recorded for rhythm/sunset_highway; noted here as an observation for the
free-development phase, not a certification ❌ (no per-frame rebuilds; the
scene is built once per race). rAF rates read null under SwiftShader
contention (environment floor — not reported as game numbers).
**Old save (pre-2G shape)**: boots with zero errors and renders its mixed
star pattern on the cup nodes (⭐⭐⭐ / ⭐⭐☆ / ⭐⭐⭐ / ⭐☆☆ …) — compatible.
**Fresh save**: first-touch start clicked («▶ يلا نسابق!») into a live
Alexandria Corniche race (HUD, rivals, canvas present), zero errors.
No save *writes* were observed during the cycle (savesPostedCount 0) — the
harness enters races but does not finish them; the write path is covered
by the game's logic tests and by both save-load boots above.
**Cycle 1 verdict: complete** — the only ❌ is the rematch-background
finding above, fixed in source; Cycles 2–3 run on the rebuilt bundle.

**Cycle 2 (rebuilt bundle, in progress).** Cups 1–6 re-entered clean (lean
frames). Rematch 1 framed at all four sizes. Because its golden-hour grade
is the subtlest of the six and the in-frame sky is dominated by the
painting's own baked sky, the fix was verified at the source of truth — a
live probe of the running game (window.MotoRace.last) after a real chip
click reads: rematchMode true, scene.background **#ffd9a0**, scene.fog
**#ffe2b8** — exactly REMATCH_LOOK[0]; the cup reads the stock morning
values. Frame fingerprints also shift (top band [89,102,120] → [81,97,112],
mid band relatively warmer). The night rematches (rounds 3–6) differ
unmissably — and they are: the rematch-3 frame (Nile Bridges) shows a deep
blue-violet night with city lights on the water, a different world from
the cup's warm sunset (fingerprint top band [73,76,127] → [61,59,124],
mid band bluer [106,82,74] → [96,81,88]). Rematches 2–3 recorded ok;
rematches 1 and 4 entered and framed but their records carry harness
timeouts only (retried by resume); rematches 5–6 plus the C2 sections
(perf / old-save / fresh) are being completed by resume passes.

**Cycle 2 verdict: complete — 12/12 ok, zero game errors in the final
records.** Sections repeated clean: perf identical (182 calls / 179,574
triangles), old save boots clean, fresh start live. Rematch fingerprints
moved on every round vs Cycle 1 (top band): R1 [89,102,120] → [83,97,113]
(golden hour — subtle by design, proven at the scene level by the live
probe), R2 [109,100,120] → [118,93,108] (rose dusk), R3 [73,76,127] →
[61,59,124] (blue night), R4 [96,99,113] → [82,84,109] (deep blue night).
Cup fingerprints unchanged where the capture moment matched (R1–R3, R6
identical); R4/R5 cup frames differ between cycles only by capture moment
under contention (their sky/fog code is untouched by the fix — grades
apply to rematches only).

**Cycle 3 (fixed bundle, final confirmation): complete — 12/12 ok, ZERO
errors in the whole cycle** (the cleanest run of the sweep). Sections
clean again (perf 182 calls / 179,574 triangles; old save zero errors;
fresh start clicked through). Rematch fingerprints completed: R5
[107,95,104] → [100,81,101] (violet night), R6 [105,93,107] → [77,76,99]
(teal night). Cycles 2–3 also closed Cycle 1's only frame gap — all
rematches now hold full 4-size frame sets.

**CERTIFICATION VERDICT: PASS.** Two consecutive clean cycles (C2, C3) on
the fixed bundle after the C1 ❌, min-3-cycle rule met; the final review
pass over the C3 frames shows every rematch at its own hour, cups
unchanged, HUD/controls live in every frame. Remaining notes are the
«غير مؤكد» items below and the 182-draw-call observation (free-dev phase).

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device; bike feel at speed is the owner's call.
- Rematch track geometry is the cup's mirrored — layout sameness is by design
  (a "rematch"), the background and hour now differ.
- Save writes not observed in-cycle (see Cycle 1 sections note).
- rAF/fps numbers are environment floors on this VM, not game measurements.

## 2027-01-02 videos watched (third round)
pyJkoXGB-Ls (6 prompts bike game: PBR, wet asphalt, rain, headlight god rays).
Applied: headlight pool and beam, tail-lamp glow on wet and night cups.
