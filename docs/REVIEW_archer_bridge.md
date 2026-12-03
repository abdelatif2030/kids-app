# REVIEW — archer_bridge «رماة جسر قصر النيل / Qasr El Nil Archers» (Batch D2, 2026-11-27)

## What it was
The other half of `lane_shooter`: archers shooting **skeletons over lava** — scary content for the
age group, and the same sim/waves as squad_shooter with different colours.

## What it is now
Target shooting on a great bridge over the Nile at golden hour:
- The "enemies" are **wooden target dummies** on the far bank (post + ringed board + gold centre).
  They never advance and cost nothing when passed — nobody is hurt, nothing is scary.
- **Arrows arc** (vy 5.5, gravity −14) and **the wind bends them** — each level has a wind value
  (−1.4 … +1.4 m/s) the child learns to lean into; the boss is a **grand target** that blocks the
  bridge like a gate until shot down.
- 8 real bridges (Qasr El Nil → Aswan Dam) replace the lava names; bridge lamps replace the flame
  cones; the "lava" plane under the bridge is now the Nile; warmer, faster volley (0.30 s) and
  longer arrow range (46 m/s) give it a different rhythm from the rescue boat (0.42 s rings).
- Gates/cages stay (grow the squad / free archers) — the shared skeleton — but the verb, the physics
  and the fantasy are now entirely its own.

## Tests / verification
- `npm test` in game_src/lane_shooter: **9/9 pass** (new: targets never advance, a real wind exists
  and measurably bends a flying arrow, the grand target blocks, robot archer wins ≥6/8 levels).
- Real-click harness: menu shows «رماة جسر قصر النيل», level 1 starts a `theme:'archers'` run
  (wind −1.4 on L1), target/grand traits present, **zero page errors**, frames at 3 sizes eyeballed
  (stone bridge, lamps, Nile below, target dummies ahead).

## Honest gaps
- Headless fps meaningless (SwiftShader); no real-device test.
- The wind is not yet shown in the HUD (a flag/ribbon indicator is a polish item for Batch F).

## Phase 2H — three new bridges (2026-11-27)

- **Bridges 8 → 11 (append-only).** `THEMES.archers.levels` 8 → 11 and three names appended to
  the menu list (the existing eight keep their order and their roads): **جسر إمبابة / Imbaba
  Bridge** (level 9), **جسر ٦ أكتوبر / 6th of October Bridge** (level 10) and **جسر تحيا مصر /
  Tahya Misr Bridge** (level 11, the finale). No new mechanics: the new roads are built by the
  same `buildRoad` (target dummies, number gates, archer cages, weapon crates, grand-target
  finale), lengths continue the curve (580 / 620 / 660 m) and the winds continue in the same
  gentle band (0 / −0.7 / −1.4 m/s — a test pins |wind| ≤ 1.4). Difficulty rises only through the
  sim's existing level scaling (target hp, road length). Kind rules untouched.
- **Existing bridges frozen**: a road-fingerprint test pins all 8 original roads (seed 5) to
  their pre-2H values. **Old saves migrate for free**: `normalizeSave` is unchanged (its caps
  already reach 16); a finished 8-bridge save keeps its stars/unlocked exactly, bridge 9 unlocks
  on completing bridge 8 through the existing `_end` logic, and a test pins that level 10 is no
  longer clamped to the old count.
- **Scripted campaign proof**: the test-suite robot crosses **11/11** bridges in order with
  progressive shop upgrades, and each new bridge again with full upgrades (bow 3 / rank 4).
- Tests: package `npm test` **17/17** (the file is shared with squad_shooter; +4 archer tests:
  freeze, new-bridge structure/mechanics, save migration + clamp, scripted campaign). Build
  green — game.js 74,125 bytes. Verify: `phase2h_verify.mjs archer_bridge` **PASS, 0 page
  errors** at 844×390 / 1024×768 / 1366×1024; seeded captures (`phase2h_archer_captures.mjs`)
  eyeballed: 11-bridge menu (bridges 1–8 starred, 9–11 unlocked) and a real click into bridge 11
  gameplay (lamps, Nile, +4/+7 gates, cage ahead) — clean.
- Playtime (robot campaign, seed 5, progressive upgrades; child model = robot ×3 + 20 s/bridge,
  a labelled model not a measurement): before 355.6 s robot ≈ **20.4 min** child model → after
  562.4 s robot ≈ **31.8 min** child model — in line with the master plan's ≈30 min for the game.
- No new spoken lines were needed (the existing VoiceCoach event set covers the new bridges), so
  there is no Add-to-Instinct list for this game.

## Director Protocol (owner's formal protocol, 2026-11-27)

Phase 2H above counts as cycle 1 only where it meets the protocol; it did NOT cover per-level
frames at 4 sizes, portrait, 4x-CPU fps, or background-sameness comparison — those start here.
Frames live in `~/workspace/projects/audit/protocol_frames/archer_bridge/cycle<N>/` (start/mid/end
× 844×390, 1024×768, 1366×1024, portrait 390×844 per level). Capture technique and its VM-load
rationale are documented in `~/tools/recorder/protocol_lane_captures.mjs` and in the squad
REVIEW's protocol section (shared package).

### Level inventory — 11 bridges (seed-5 roads; layout/difficulty from the sim)

| # | Bridge | Len | Composition (gates/cages/crates/targets + grand HP) | Wind | Background (post-fix scene) |
|---|--------|-----|------------------------------------------------------|------|-----------------------------|
| 1 | جسر قصر النيل Qasr El Nil | 260 | 6/3/1/8, grand 12 | −1.4 | lions — lion statues + lamps |
| 2 | جسر الجلاء El Galaa | 300 | 8/2/1/12, grand 21 | +1.4 | city — modern buildings |
| 3 | جسر ستانلي Stanley | 340 | 6/5/2/7, grand 30 | +0.7 | sea — Alexandria corniche + waves |
| 4 | جسر المنيا Minya | 380 | 12/5/2/6, grand 39 | 0 | palms — palm banks + huts |
| 5 | جسر سوهاج Sohag | 420 | 14/2/2/12, grand 48 | −0.7 | pillars — white temple pylons |
| 6 | جسر الأقصر Luxor | 460 | 10/3/5/13, grand 57 | −1.4 | temple — columns + obelisk landmark |
| 7 | جسر أسوان Aswan | 500 | 6/6/4/17, grand 66 | +1.4 | granite — Aswan boulders |
| 8 | سد أسوان Aswan Dam | 540 | 10/7/3/17, grand 75 | +0.7 | dam — great concrete blocks + spillway foam |
| 9 | جسر إمبابة Imbaba | 580 | 12/8/3/16, grand 84 | 0 | truss — railway steel truss over the deck |
| 10 | جسر ٦ أكتوبر 6th of October | 620 | 18/4/4/17, grand 93 | −0.7 | highway — elevated-highway city |
| 11 | جسر تحيا مصر Tahya Misr | 660 | 22/5/3/16, grand 102 | −1.4 | cablestay — twin pylons + fan cables |

Roads were already distinct per bridge (seed/length/composition, frozen by the Phase 2H
fingerprint tests for bridges 1–8) and the wind already varied per bridge; what was NOT
distinct was everything the child sees (below).

### Cycle 1 (pre-fix build; Phase 2H + protocol spot captures) — ❌

- ❌ **Background sameness (hard rule violated)**: `_buildWorld` was identical for all 11
  bridges — same golden sky, same stone deck, same lamps every 14 m, same Nile plane.
  Evidence: cycle1 frames `L01_start_1024x768.png` vs `L11_start_1024x768.png` are
  near-identical; eyeballed directly.
- ✅ Levels open and play: cycle1 captures entered L1 and L11 by real click, runs created
  (L1: 17 things, wind −1.4; L11: 48 things, wind −1.4), **0 page errors**.
- ✅ Winnable (Phase 2H scripted campaign: robot crosses 11/11 in order; each new bridge
  again with full upgrades); targets never advance, passing one costs nothing, so a gentle
  loss is only via negative gates — the `lost` path is covered by the shared sim test.
- Not covered in cycle 1: per-level frames at 4 sizes, portrait, 4x-CPU fps, touch,
  save-reload, audio request log.

### Fix (my decision, code-drawn only — zero new files)

- `sim.js`: `ARCHER_SCENES` — a pure per-bridge scene table (dressing set + sky/fog/water/
  ground/bank palette), all 11 unique, pinned by a new unit test (shared with squad's).
- `game.js`: `_buildWorld(L, level)` applies the palette (sky, fog, river, banks) and
  builds that bridge's own dressing between the lamps (lion statues, city blocks, corniche
  + wave caps, palms, pylons, temple columns, granite, dam blocks, Imbaba's overhead truss
  at every bay) plus mid/end landmarks (Aswan Dam wall, Tahya Misr cable-stayed pylons
  with fan cables, Luxor obelisk…). Roads/saves/wind untouched.
- Commit `c7af8113` (local, shared with the squad fix). Tests 17 → **19/19**.

### Cycle 2 (post-fix build, full re-test) — ✅ with one harness-caught invalid set, recaptured

- **Frames**: every bridge start/mid/end × 844×390, 1024×768, 1366×1024, portrait 390×844 in
  `protocol_frames/archer_bridge/cycle2/` (L1–L3 full-page PNGs, L4–L11 canvas-readback JPGs
  + one full-page PNG each). Every level entered and built its run, **0 page errors** (run
  info per level: L, things, wind −1.4…+1.4 as designed).
- **Sameness comparison**: cycle-1 start-frame mean-colour distance L1↔L11 was **0.0**
  (identical); cycle-2 spread max **42.3**, closest pair L8 (Aswan Dam) vs L10 (6th of
  October) at 2.4 mean-colour — but visually distinct (grey dam blocks/spillway vs city
  buildings), eyeballed on the contact sheets.
- **End frames**: the grand target with its HP label stands at every bridge's end —
  12/21/30/39/48/57/66/75/84/93/102, exactly the inventory curve — with each bridge's own
  dressing around it (lions L1, city L2, pillars L5, columns L6, granite L7, dam L8,
  truss + red gates L9, cablestay stubs L11).
- ⚠️ One invalid frame set was caught BY the sheet review: L10's first capture set showed
  menu-world frames (a session death + a swallowed re-enter failure in the harness). The
  harness was hardened (capture now asserts `mode==='play'`) and L10 was recaptured —
  13 frames, live run (L=620, wind −0.7), start frame shows squad + gates + cage + city.
- Slot-dressing sub-fix (shared with squad, commit `492ec915`): dam and cablestay kinds
  got real slot dressing; L8/L11 recaptured as part of the cycle-2 completion pass.
- **Interaction/audio checks** (`protocol_frames/checks_archer.json`): real-click entry →
  `play`, AudioContext `running`; keyboard targetX **+4.2 / −4.2**; touch drag **+2.94**;
  pause/resume ✅; voice clips fetched during play: `ar/count_1`, `ar/charge_1/2`,
  `ar/trick_1/2` — event wiring fires.
- **Performance**: same environment caveat as squad — **0.3 fps unthrottled / 0.3 fps at
  4x CPU** on the overloaded VM (load 20–55); the numbers measure the VM. No per-frame
  rebuilds in the renderer (cached thing objects, one InstancedMesh for arrows, pooled
  units). Real-device fps → «غير مؤكد».
- Win/save/reload: dedicated patient probe (`protocol_lane_finish.mjs`) — see Cycle 3.

### Cycle 3 (final build, from scratch) — ✅ CLEAN

- **Finisher audit (2026-11-28)**: the original protocol worker was killed by a runtime
  restart mid-cycle-3 (archer had reached only L1 + a partial L2). Fixes `c7af8113` +
  `492ec915` verified committed; `npm test` re-run by the finisher: **19/19 green**;
  `npm run build` byte-identical — banked frames are on the final build. The finisher
  re-ran cycle 3 from scratch: L2–L8 clean first pass; L9/L10/L11 harness processes
  died under VM load (browser-launch failures, no game errors) and were re-run clean;
  L1 was recaptured last because its banked set was canvas-only (no DOM HUD) — the
  recapture shows the full HUD (chips, progress bar, Arabic drag hint, lion statues).
- **Frames**: all 11 bridges start/mid/end × 844×390, 1024×768, 1366×1024, portrait
  390×844 in `protocol_frames/archer_bridge/cycle3/` (13 files per bridge), every
  bridge entered and built its run (things 17→49, wind −1.4…+1.4 as designed),
  **0 page errors** across all 11.
- **Sameness**: finisher-built contact sheets `sheet3_start/mid/end.png` eyeballed —
  no two bridges share a background: L1 lion statues, L2 city blocks, L3 corniche,
  L4 green palm banks + huts, L5 white pylons, L6 temple columns, L7 granite boulders,
  L8 dam blocks, L9 Imbaba's overhead truss (portrait spot-check: truss, targets and
  HUD all on-screen), L10 highway city, L11 Tahya Misr fan cables. Grand-target HP
  labels at the ends read 12→102, exactly the inventory curve.
- **Win/save/reload/replay** (`finish_archer.json`): probe crossed L1 — save posted
  once with `stars {"1": 3}`; after reload the save returned identical and replay
  after reload started ✅, 0 errors. (Same end-card DOM-watch timeout as squad —
  the win is proven by the save; the card visual is in «غير مؤكد».)
- **Interaction/audio**: cycle-2 checks stand on the identical final build:
  real-click entry → `play`, AudioContext `running`, keyboard +4.2/−4.2, touch drag
  +2.94, pause/resume ✅, voice clips fetched in play (`count_1`, `charge_1/2`,
  `trick_1/2`).
- **Performance**: 0.3 fps unthrottled / 0.3 fps at 4x CPU on the overloaded shared
  VM (load 20–55) — VM-bound, not a game measurement; no per-frame rebuilds in the
  renderer. Real-device fps → «غير مؤكد».

### Final review (as-new, finisher 2026-11-28) — PASS

Re-eyeballed the whole game from the cycle-3 sheets + portrait spot-check (L9 mid
portrait). Menu→11 bridges flow coherent; every bridge reads as its own structure
over the Nile, and the wind differences are visible in play (flags/target drift in
the mid frames). **Verdict: PASS — two consecutive clean rounds (Cycle 2 as
completed after its in-cycle recaptures, Cycle 3 from scratch), 3 cycles total,
zero ❌ on the final build.**

«غير مؤكد»:
- Real-device / quiet-machine fps (headless numbers here are VM-bound).
- The win end-card's visual (win itself proven via the posted save + stars).
- iPhone WebView audio behaviour (AudioContext `running` proven in Chromium only).
- German/French voice playback in these flows (request log sampled Arabic only).

## Certification Sweep D (2026-11-28)

Independent certification of the Phase-2H Director Protocol pass above, in
the shape of Sweeps A/B/C (full record: docs/AI_WORK_LOG_CERT_D.md).

- Fresh `npm test` on the final tree: lane_shooter package 23/23 green
  (shared with squad_shooter).
- Background audit (source level): ARCHER_SCENES = 11 — all 11 bridges
  distinct, including the split adopted below.
- Fresh real-click cycle (frames at 844×390 / 1024×768 / 1366×1024 +
  portrait in ~/workspace/audit/cert_d/archer_bridge/cycle1/): 0 page
  errors; rAF fps 0.2 plain / 0.3 under 4x throttle (VM-contention floor
  under SwiftShader, not a device figure).
- Adopted fixes verified first-hand and committed by this sweep (commit
  bd942caa, together with the P2H crew-album wiring): (a) the 'city'
  dressing split — El Galaa keeps street-level buildings while the 6th of
  October Bridge now builds an ELEVATED flyover (pillars, raised roadway,
  little cars); seeded captures prove it: cycle1/archer_bridge10_highway.png
  (flyover beside the deck) vs cycle1/archer_bridge2_city.png (ground-level
  blocks); (b) the archers' HUD wind pill, missing since Batch F — the same
  captures show «💨 ⬅» on bridge 10 (wind −0.7) and «💨 ➡➡» on bridge 2
  (wind +1.4), direction corrected for the mirrored camera; (c) a target
  already passed (rel < −1.4) can no longer collide/rescue from behind.
  Note: archer_bridge's on-disk build was STALE when this sweep started
  and was refreshed by rebuild (md5 94e5ad1c… → f98d98df…).

Verdict: ✅ CERTIFIED.
