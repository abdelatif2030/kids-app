# AI Work Log — Certification Sweep D (Phase-2H games)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Games: samurai, squad_shooter,
archer_bridge, dino_grow, fashion_queen, girls_world, ball_scoop, summit_rush,
splash_race, pearl_divers (the Phase-2H list, docs/AI_WORK_LOG_P2H.md).

## What this sweep is

The Phase-2H follow-on Director Protocol pass (recorded in the P2H log
addendum + each game's REVIEW "Director Protocol" section, frames in
~/workspace/projects/audit/protocol_frames/) already ran the full cycle
protocol over these 10 games and passed all 10. Sweep D is the independent
certification of that result, in the same shape as Sweeps A/B/C:

1. fresh `npm test` on the current tree for every package;
2. a source-level audit that every level has its own distinct background
   structure (the protocol's hard rule), counted against the level table;
3. first-hand verification of the three flags inherited from the earlier
   (interrupted) Sweep D attempt;
4. a fresh real-click browser cycle per game (menu → play, frames at
   844×390 / 1024×768 / 1366×1024 + portrait 390×844, page errors, rAF fps
   unthrottled and under 4x CPU throttling) — frames in
   ~/workspace/audit/cert_d/<game>/cycle1/;
5. adoption, verification and committing of the previous Sweep D attempt's
   uncommitted in-flight fixes (lane_shooter + girls_world), which were
   entangled in the working tree with the P2H voice-wiring agent's work;
   per the wiring agent's coordination note, its wiring for those two games
   is committed in the same pass, on top of the certification fixes.

Environment note (honest): this sweep ran while ~16 parallel workstreams
shared the VM; load average peaked above 40. Headless fps numbers below are
environment floors (SwiftShader), NOT device measurements — the same caveat
Sweeps A–C and the protocol pass recorded. Portable perf evidence: zero page
errors in real-click flow on the final builds, no per-frame rebuilds added by
any fix in this sweep, and each game's own sim/robot campaign tests.

## Static passes (all 10 games, fresh on the current tree)

- npm test, all green: samurai 25/25, lane_shooter 23/23 (squad_shooter +
  archer_bridge; includes the adopted Cert D + wiring tests), dino_grow
  19/19, fashion_queen 22/22, girls_games 40/40 (girls_world; includes the
  adopted pillSpot + wiring tests), ball_scoop 19/19, summit_rush 19/19,
  splash_race 10/10, pearl_divers 17/17. Total 185 tests.
- Builds verified: lane_shooter and girls_games rebuilt fresh during this
  sweep — squad_shooter and girls_world built files were byte-identical to
  the rebuild; archer_bridge's on-disk build was STALE (pre-dated the
  adopted source fixes) and was refreshed by the rebuild (md5
  94e5ad1c… → f98d98df…). Other games' builds were verified current by
  their wiring commits (bfea27c8, 63af48c0, 46a32c89, 463e0043, 6c4bdf2d)
  and the protocol pass.

## Background-distinctness audit (source level, counted)

| Game | Levels | Per-level background structure | Count |
|---|---|---|---|
| samurai | 9 stages | MOODS palettes + per-stage dressing (columns/obelisks/water/colossi) | 9 |
| squad_shooter | 16 reaches | SQUAD_SCENES | 16 |
| archer_bridge | 11 bridges | ARCHER_SCENES (+ highway/city split adopted this sweep) | 11 |
| dino_grow | 9 levels | LOOK palettes (jungle/swamp/volcano/siwa/dakhla/redsea + 3 return-visit looks) | 9 |
| fashion_queen | 8 themes, 6 rooms, 6 worlds | THEME_ART + ROOM_ART code-drawn sets | 8/6 |
| girls_world | 6 doors + 6 deep layers | distinct sky pairs + decor/floor sets per layer | 6/6 |
| ball_scoop | 30 levels | DRESS table (sky/landmark per level) | 30 |
| summit_rush | 13 courses | COURSE_VIS overrides over PEAK_VIS | 13 |
| splash_race | 6 rounds | ROUND_THEMES + 6 panoramas | 6 |
| pearl_divers | 6 zones | ZONE_THEMES motifs (sand_garden/coral_branch/cave_arch/glow_deep/garden_fans/temple_ruins) | 6 |

No two levels in any game share one background structure. splash_race is the
single noted pair — see flag 3.

## Inherited flags — verified first-hand

1. **menubg.js poster over fashion_queen's canvas** — CONFIRMED first-hand
   (probe in ~/workspace/audit/cert_d/fashion_queen/probe/): with a menu
   panel visible, the poster div sits at opacity 1 across the full frame;
   hiding it (fq_menubg_OFF.png vs fq_menubg_ON.png) changes 55.6% of
   pixels materially (34.2% strongly; top band 58.3% strong). Visually:
   the painted boutique poster completely hides the game's own menu stage
   — the palace hall and Layla the doll waving in her pink gown. FIXED
   this sweep the same way as samurai: the menubg include was removed
   from fashion_queen's own index.html; poster.webp stays on disk
   untouched; post-fix cycle re-verified (see verdicts). The shared
   menubg.js itself was NOT changed — for games whose menus have no live
   scene behind the panel the poster is presumably the intended backdrop;
   the two games fixed here are the ones whose own scene it defeated.
2. **samurai menubg backdrop = old Japanese imagery** — CONFIRMED by direct
   inspection of assets/games/samurai/poster.webp (samurai kid with katana,
   Japanese castle, Mt. Fuji, cherry blossoms) while the game is «حارس
   المعبد / Guardian of the Temple» (Egyptian temples since Phase 2C).
   FIXED this sweep (commit fb6aa172): the menubg include was removed from
   samurai's own index.html (and its stale «سيف الساموراي» page title set to
   «حارس المعبد»); menus now sit over the game's own temple courtyard —
   proven by the fresh cycle frame
   ~/workspace/audit/cert_d/samurai/cycle1/menu_1024x768.png (palm trees,
   pylon gate, sun-disc floor; no poster). poster.webp/hero.webp are the
   owner's art and remain on disk untouched; restoring the include is a
   one-line revert if an Egyptian poster is painted later.
3. **splash_race rounds 3/4 closest background pair** — CONFIRMED
   quantitatively: mean-colour distance between pano3.webp and pano4.webp is
   15.4 RGB units, the smallest of all 15 panorama pairs (next: pano1–pano4
   15.8). The panoramas are the OWNER's own art — not redrawn, per rule.
   The rounds still differ in play and in-scene dressing: ROUND_THEMES 3 vs
   4 (sky 0xaee6ff vs 0x8fd4f8; floor 0x7ad0d8 vs 0x9adcc0 green springs) and
   distinct obstacle mixes (R3: 12 bumpers/3 walls/2 waves/2 slides; R4:
   10 bumpers/2 walls/3 waves/1 slide, noodles 3 vs 4). Recorded as an
   OWNER-DECISION item: accept the pair as-is, or commission a replacement
   panorama for one of the two rounds.

## Adopted from the previous (interrupted) Sweep D attempt

The attempt died without commits, but its working-tree fixes were complete
and have been verified (tests + rebuild + browser cycle) and committed by
this sweep, together with the P2H voice wiring entangled in the same files:

- **lane_shooter** — (a) background fix: the 'city' dressing case was split
  so El Galaa (street-level buildings) and the 6th of October Bridge (a new
  ELEVATED flyover: pillars, raised roadway, little cars) no longer read as
  the same place; (b) the archers' missing HUD wind indicator (flagged since
  Batch F) is now shown — pure `windHint(wind)` in sim.js, screen-direction
  corrected for the mirrored camera, shown as a 💨 pill on archer bridges
  only; (c) collision fix: a target already passed (rel < −1.4) can no
  longer collide/rescue from behind. Wiring on top: crew-album 🔊 listen
  buttons (`crewClipName` + `playClip`) on earned cards.
- **girls_world** — (a) the «More inside» pill placement fix: `pillSpot()`
  (pure, unit-tested) + live measurement place the pill at the first anchor
  with zero overlap against the room's real button rects — the fixed
  bottom-left pill covered room buttons in garden/party/salon/dress.
  Wiring on top: deep-layer VoiceCoach (DEEP_VOICE stems, unlock on first
  gesture, mute sync).

## First-hand captures of the adopted fixes (seeded, this sweep)

- archer_bridge (~/tools/recorder/cert_d_archer10.mjs — seeds via the
  game's own crStart, clicks the level button by its «المرحلة N» label,
  0 page errors): bridge 10 frame
  (~/workspace/audit/cert_d/archer_bridge/cycle1/archer_bridge10_highway.png)
  shows the new ELEVATED flyover — raised roadway slabs on pillars with
  little cars on top — running beside the deck, and the HUD reads
  «💨 ⬅» (wind −0.7 by the sim formula ((level×29)%5−2)×0.7, one arrow,
  screen-left as the mirrored camera requires). Bridge 2 frame
  (archer_bridge2_city.png) shows street-level city building blocks and
  «💨 ➡➡» (wind +1.4, two arrows). The two dressings are visibly distinct
  places, and the wind pill differentiates direction AND strength per
  bridge. (An earlier capture run that clicked the shop card's 🏹 by
  mistake landed on bridge 9 — wind 0, pill «💨 ·» — consistent with the
  same formula.)
- girls_world (~/tools/recorder/p2h_girls_capture.mjs re-run):
  DEEP-CAPTURE PASS, 0 errors — the dress/garden/party deep layers were
  driven to completion (5/5 found, star banners), the repositioned
  «More inside» pill was clicked in every room, and back navigation
  restored each room (25–40 buttons) and the hub (6 doors). Frames in
  ~/workspace/projects/audit/shots_phase2h/.

## Per-game verdicts

(filled from the fresh browser cycles — see each game's REVIEW file,
"Certification Sweep D" section, for the per-game record)

Fresh-cycle format: real clicks (menu → play), 0 page errors for every
game, frames at 4 sizes in ~/workspace/audit/cert_d/<game>/cycle1/,
fps = rAF plain / under 4x CPU throttle (environment floors, see note).

| Game | Protocol pass (inherited) | Sweep D fresh cycle | Verdict |
|---|---|---|---|
| samurai | PASS (C3+C4 clean chunks) | ok, 0 errors, fps 0.6/0.6; menu frame proves the poster fix | ✅ CERTIFIED |
| squad_shooter | PASS (C2+C3 clean) | ok, 0 errors, fps starved/0.3 | ✅ CERTIFIED |
| archer_bridge | PASS (C2+C3 clean) | ok, 0 errors, fps 0.2/0.3; seeded bridge-10/bridge-2 captures prove the dressing split + wind pill | ✅ CERTIFIED |
| dino_grow | PASS (C3+C4 clean) | ok, 0 errors, fps 0.2/0.3; live level-1 HUD + Bahariya fact in frame text | ✅ CERTIFIED |
| fashion_queen | PASS (C2+C3 clean) | ok, 0 errors, fps 7.4/3.5 pre-fix and 4.2/1.5 post-fix; post-fix menu frame shows the doll on her stage | ✅ CERTIFIED |
| girls_world | PASS (C4+C5 clean) | ok, 0 errors, fps 6.2/6.4 (DOM game); deep-layer capture re-run clean | ✅ CERTIFIED |
| ball_scoop | PASS (C2+C3 clean) | ok, 0 errors, fps 0.5/starved | ✅ CERTIFIED |
| summit_rush | PASS (C+D clean) | ok, 0 errors, fps starved/starved (load ~40) | ✅ CERTIFIED |
| splash_race | PASS (C3+C4 clean) | ok, 0 errors, fps 0.1/0.2; real flow menu → round 1 → pause panel | ✅ CERTIFIED (owner-decision note: pano 3/4 pair, flag 3) |
| pearl_divers | PASS (C5+C6 clean) | ok, 0 errors, fps 6.9/4.4 | ✅ CERTIFIED |

All 10 games are certified. The two defects this sweep itself found
(samurai + fashion_queen menu backdrops) were fixed inside the games' own
index.html files and re-verified; no game code was changed by the fixes.

## Commits of this sweep (local only, no push)

- fb6aa172 — samurai: drop shared menubg poster from menu (flag 2 fix) +
  stale page title «سيف الساموراي» → «حارس المعبد».
- bd942caa — lane_shooter (squad_shooter + archer_bridge): adopted Cert D
  fixes (city/highway dressing split, archers' wind HUD pill, passed-target
  collision fix) + P2H crew-album voice wiring on top, per the wiring
  agent's coordination note.
- 630b4610 — girls_world: adopted Cert D pillSpot fix + P2H deep-layer
  VoiceCoach wiring on top.
- b42e84c1 — fashion_queen: drop shared menubg poster from menu (flag 1 fix).
- Docs commits for this log and the ten REVIEW appends (see git log).

## «غير مؤكد» (unconfirmed) — whole sweep

- No real-device/WebView run for any game (headless SwiftShader only); no
  sound heard by a human ear — audio evidence is the real-click gesture
  unlock path completing with zero page errors plus each game's clip
  request/wiring tests.
- fps figures are VM-contention floors, not device numbers (see environment
  note). Draw-call/triangle budgets were certified by the protocol pass and
  unchanged by this sweep's fixes (presentation-only dressing + HUD + DOM
  pill placement; no per-frame work added).
- The fresh Sweep D cycle enters the first level(s) by real clicks and
  samples frames; exhaustive per-level frames at all 4 sizes are the
  protocol pass's banked evidence in
  ~/workspace/projects/audit/protocol_frames/<game>/ (audited onto the final
  builds by that pass), not re-shot wholesale by this sweep.
- The menu PANEL skins of samurai and fashion_queen (the games' own
  shipped art, not the shared shell) still carry floral/crest ornament —
  unchanged by this sweep; only the shared-shell backdrop behaviour is
  flagged (flags 1–2).
