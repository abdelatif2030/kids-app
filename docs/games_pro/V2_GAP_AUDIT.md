# V2 GAP AUDIT — «سباق ملاهي الأبطال» vs the 5-phase bar and the overnight/PLUS/ROUND2 backlog

Worker (second Claude Code account). Date 2026-12-09. Branch `games-pro/carnival-race-v2` (the mature v2 = my earlier
phases 1-5 / rounds 2-4 work). Clone `C:\dev\rehlaty_games`. This is **(a)** the read-only gap pass the owner asked for;
item (b) — implementing the top gaps one per commit — follows in `V2_LOG.md` / commits.

## Sources compared
- **Bar:** `docs/games_pro/DIRECTIVE_carnival_race_v2.md` §6 quality bar (10 items) + its 5 phases.
- **Backlog:** `docs/games_pro/V2_CHECKLIST.md`, which faithfully enumerates the two overnight directive files
  (`DIRECTIVE_carnival_race_overnight.md`, `..._overnight_PLUS.md` A.1-A.12/B/C) and `ROUND2_ITEMS_6_to_12.md`.
  _Note: those three directive files are referenced by the checklist but are not present in this branch's tree; the
  comparison below uses the checklist's item-by-item enumeration (authoritative) plus a fresh read of the source._
- **Code:** `game_src/carnival_race/src` (main.js 2039, world.js 1737, race.js 822, audio.js 712, data.js 614, models.js 464,
  roam.js 127, spatial.js 21). HEAD behind this branch: `2161183be` (v2 round4 invent4).

## Honesty / coverage of this audit
- **Read here (evidence in Code/Checklist):** source structure and every item's implementation status via
  `V2_CHECKLIST.md` (which already claims code+test for each DONE item) plus spot-reading `race.js` (`_suspension`, `_ai`,
  `_drive`, `_bumps`), `data.js` (PERSONALITIES, cosmetics, saves), `main.js` (`_placeCamera`, `_placeCars`, settings).
- **NOT re-verified here:** a full source read of all 7000 lines; a real browser/GPU run; a human listening to audio. Where a
  gap is "visual/audio feel" I say so and mark it lower-confidence.

## Status vs the 10-item bar (headline)
| Bar item | Status | Where it stands |
|---|---|---|
| 1 First 10 s | **Good** | Big Play + picture tutorial + track stories; first race softened to win (`v2-r3-7`). |
| 2 Controls | **Good** | one-finger drag, big ◀▶, auto-steer age≤3, left-handed flag; **TODO: physical steering-wheel widget / tilt** (x10). |
| 3 Juice | **Good** | particles, bump squash/stretch, gentle shake, boost meter, confetti — all reduce-motion aware. |
| 4 Art | **Partial** | strong set-dressing/crowd/rides; **TODO: neon signage, true wet-reflection pass, vendors, confetti cannons, materials clear-coat/fabric** (Phase2/A.10). |
| 5 Progression | **Good** | 12 racers, garage, cosmetics shop, stickers+album, cups/trial/party/relax/follow/roam/two-player. |
| 6 Audio | **Partial** | gear-step engine, squeal, crowd, ducking, per-track key/tempo, stereo pan of honk+fun-spots; **TODO: bigger fully-separate tune per track, pan more sounds, balloon pops** (A.9/#11). Ears not tested. |
| 7 Robustness | **Good** | normalizeSave, frame guard, resize, visibility pause, audio unlock; **TODO: measured 4×-CPU GPU frame time / device proof** (no device here). |
| 8 Accessibility | **Partial** | reduce-motion, big text, focus ring, mute, keyboard; **TODO: music-vs-voice volume sliders, left/right-handed toggle UI** (A.8). |
| 9 Rules | **Good** | i18n2/i18n3 guards: no network, no violent/gambling words, RTL wired, Arabic-first. |
| 10 Tests | **Good** | 287 pass; robot per track easy+normal; determinism; pool/no-leak; build `node --check`. |

_Phases 1, 3, 4, 5 are DONE per `V2_CHECKLIST`; Phase 2 is DONE with deliberate cheap proxies + a few TODO visual items._

## Ranked gap list (child-visible value × feasibility; testable-here flagged)
1. **Adaptive steering assist** — a child who keeps scraping the wall gets a gentle extra help so they settle back on the
   road. _PARTIAL in checklist (ROUND 4 item 3). Sim-only, deterministic test. **TESTABLE HERE.** ← implementing first.
2. **Headlight shapes drawn on the model** — selectable in the shop but the car looks identical (checklist A.2 & x5 TODO).
   Child-visible customisation; model code; source+logic testable.
3. **Decals / patterns** as an extra paint layer (A.2 / FINAL_REPORT TODO). Child-visible; model/shop code.
4. **Vendors set-dressing** at the fair (Phase 2 TODO "vendors"). World code; source-testable.
5. **Neon signage + real wet-reflection pass + confetti cannons** (Phase 2 / A.10 TODO). Visual wow; world code; only
   menu screenshots possible here (no live-GL capture) → higher risk of "look" issues.
6. **Splash particles on puddles; snow that visibly settles** (ROUND 4 item 2 PARTIAL). Visual; world/particles.
7. **Waving-animated banners; bigger finish fireworks show** (ROUND 3 / A.10 PARTIAL). Visual.
8. **Separate music-vs-voice volume sliders; on-screen left/right-handed toggle** (A.8 TODO). Settings UI + audio plumbing;
   UI-side testable.
9. **Parent info card** (A.7 TODO). Parent-facing (not child-visible); trivial UI + i18n test.
10. **Bigger fully separate per-track tune; pan more sounds than the honk** (A.9/#11 TODO). Audio; **needs ears** → cannot
    verify here.
11. **Richer free-roam plaza / authored town layout** (A.4 TODO). World code; large.
12. **Physical steering-wheel widget / device-tilt controls** (x10 TODO). Input/UI; device-dependent.

## Method for (b) — implementing the top gaps
One gap at a time, lowest-risk first, each: change + a deterministic test → `node --check` + `node --test` (node_modules
present in this clone, so the suite runs) → `npm run build` (or `node ../cozy_kit/build_game.mjs …`) → commit the source +
built `game.js` + test → tag `v2-r5-<slug>` → push `games-pro/carnival-race-v2`. If a build/test command is refused by the
sandbox classifier, retry once, then record it in `V2_LOG.md` and continue with the next gap (the manager runs the build).
Hard limits unchanged: `game.js` ≤ 450 KB, any extra file < 150 KB, section-2 rules win, nothing to demo/store/feature/rehlaty.
