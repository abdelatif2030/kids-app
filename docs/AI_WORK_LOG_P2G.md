# AI Work Log — Phase 2G (Batch G long tail: longer worlds, third chunk)

Coordinator: Phase 2G. Scope: the next 10 items from the Batch F
remainder enumerated at the end of docs/AI_WORK_LOG_P2F.md, in order:
air_race southern leg + postcards; moto_race cup rematches + liveries;
sky_jumper height zones + passport; gem_quarry second quarry (Tura) +
museum; castaway_raft 12 stops; hot_spring second site (Bir Sigam);
winter_camp summit camp; rug_cleaning Siwa workshop; viking_sling
Egypt fort pack; temple_army 2-floor Karnak + procession mode.

Rules (same as 2D/2E/2F): own paths only (game_src/<game>/,
assets/games/<game>/, docs/REVIEW_<game>.md, this log); learn_* / lib /
pubspec / Firebase never touched; owner's art never deleted or
replaced (expansions reuse shipped art or code-drawn dressing only);
kind rules everywhere (no fail clocks, no lives pressure, no harsh
game-over; stars only for completion/collection/achievement — never
speed/par); expansions append-only (existing ids never renumbered;
old saves migrate, pinned by tests); no per-frame rebuilds/allocations
in hot loops; voices never generated — new lines go in "add to
instinct" lists in this log. sky_ace untouched (owner decision).
Verify harness: ~/tools/recorder/phase2g_verify.mjs (real menu clicks,
audio unlocked, 3 landscape sizes 844x390 / 1024x768 / 1366x1024, zero
page errors); frames in ~/workspace/projects/audit/shots_phase2g/;
per-game fragments in ~/workspace/projects/audit/p2g_fragments/.

## Phase summary

| Game | Before → after | Playtime (est., method per section) | Tests | Verify |
|---|---|---|---|---|
| air_race | 5 → 9 courses (southern leg: Luxor, Aswan, Abu Simbel, Hurghada) + postcard album | ≈10.5 → ≈20 min (never-steer child model ×1.25) | 14/14 | PASS |
| moto_race | 6 cups frozen; replayable races 6 → 12 (podium opens mirrored rematch); liveries 4 → 8 | 8.7 → 17.3 min (skilled robot, completable content) | 16/16 | PASS |
| sky_jumper | height zones 4 → 9 (Rooftop Garden → Jumper Galaxy) + sky passport (9 stamps) | ≈3.8 → ≈7.0 min per full climb (perfect-play ×3 child model) | 8/8 | PASS |
| gem_quarry | 10 → 15 levels (Tura second quarry) + museum book (15 exhibits) | ≈28 → ≈45 min (robot × 1.75 child model) | 14/14 | PASS |
| castaway_raft | stops 8 → 12 (Kitchener's, Elephantine, Sehel, Philae) + stops logbook | ≈21.0 → ≈34.6 min (robot median ×3 + 20 s/stop model) | 11/11 | PASS |
| hot_spring | sites 1 → 2 (Bir Sigam second site, mirrored layout, desert dressing) | ≈13 → ≈28 min (robot ×3 child model — ≈30 target just missed, stated plainly) | 16/16 | PASS |
| winter_camp | builds 6 → 9 (Saint Catherine summit tier: trail, shelter, beacon) | 196 s → 332 s robot (+69%; a finale tier, not a second campaign) | 10/10 | PASS |
| rug_cleaning | rugs 12 → 18 (Siwa workshop chapter 2) + 2 patterns, 3 palettes, 3 clients | ≈46 → ≈70 min (coverage model, dirt-independent) | 17/17 | PASS |
| viking_sling | levels 10 → 16 (Egypt fort pack: Nile Fort → Pharaoh's Fortress) | ≈17 → ≈28 min (labelled shot model) | 15/15 | PASS |
| temple_army | levels 6 → 8 (2-floor Karnak + procession finale) | 165.4 s → 207.1 s bot campaign (+25%; ≈35 min plan figure not met, not claimed) | 26/26 | PASS |

All 10 games: npm test green with new regression tests, npm run build
green, real click-flow verify PASS at 3 sizes with 0 page errors,
frames eyeballed, scripted first→last campaign proof, REVIEW section,
small commits on ai/moss-work (29 worker commits + this log). Push
manifests prepared (pushP2GT1.nul sources+docs, pushP2GT2.nul built)
— they land after the P2FT manifests in the central queue; pushes are
fired centrally, not by this phase.

---

# Phase 2G fragment — air_race «جولة النيل الجوية / Nile Air Tour»

## Changes (own paths only)
- `game_src/air_race/src/sim.js` — appended 4 southern-leg courses (ids 6–9, append-only; ids 1–5 data untouched), added an ar+en `fact` field to all 9 courses, and a new pure `postcards(save)` that derives the album from the existing save (no new persistence; locked cards return `fact: null`).
- `game_src/air_race/src/i18n.js` — 4 display-only keys: `postcards`, `postcardsSub`, `cardLocked`, `cardNew`.
- `game_src/air_race/src/main.js` — menu gains an «✉️ بطاقات الجولة n/9» button; new `showPostcards()` album screen (earned card = the stop's own shipped pano painting + name + stars + fact; locked = grayscale silhouette «؟؟؟» + secret line); results card shows a «بطاقة جديدة وصلت من …» line on a stop's first finish; `_frame` treats `postcards` mode like `menu` (idle orbit behind the album).
- `game_src/air_race/src/ui.js` — album CSS (`.ar-postcards` grid, `.ar-postcard`, `.ar-cardpic.lock` grayscale silhouette, `.ar-newcard`).
- `game_src/air_race/test/sim.test.js` — +5 tests (see below); two old expectations updated for the longer tour (damaged-save probe `unlocked: 9 → 42` since 9 is now valid; the 2D anchor name check slices the first five).
- `assets/games/air_race/game.js` — rebuilt.
- `docs/REVIEW_air_race.md` — Phase 2G section appended; the Phase 2D "Not done (Batch F)" note is now closed by it.

## Courses before → after
- Before: **5 courses** (Cairo Airport, New Capital, Alex Library, Montaza Palace, Baron Palace).
- After: **9 courses**. New southern leg, in the tour's own geography: 06 «معابد الأقصر / Luxor Temples» (desert + canyon, 33 rings), 07 «أسوان والنيل / Aswan & the Nile» (lagoon, 34 rings), 08 «أبو سمبل / Abu Simbel» (sunset + canyon, 35 rings), 09 «الغردقة والبحر الأحمر / Hurghada & the Red Sea» (lagoon finale, 36 rings, longest track in the game at 3,752 units). Only existing mechanics (rings/bridges/pillars/arches/canyon); difficulty continues gently (rings and track length grow monotonically-ish, pilot times 89→101→95→112 s).
- Panoramas: no image files added or modified. Each new course reuses a shipped same-world panorama via the existing `pano` field (6→pano2 desert, 7→pano4 lagoon, 8→pano5 sunset, 9→pano3 lagoon) — the Phase 2F precedent (coastal_drive/carnival_race). Swapping in bespoke southern paintings later is a one-line change per course.

## Postcards
- Menu-reachable album following the ocean_defense reef-guide / tomb_puzzle museum pattern. One postcard per stop, unlocked by **finishing** that race (stars in this game are completion/placement only — the card needs just the finish star, never speed/par). Derived purely from the existing save via `postcards()`; locked cards are grayscale silhouettes and their facts are not even returned by the derivation. Earned cards show the stop's own panorama painting, name, earned stars and a true one-line fact (ar+en). First finish of a stop adds a new-postcard line to the results card. All text display-only through the game's i18n; **no voices generated, no new spoken lines**.

## Playtime before → after (method)
- Method: the game's own sim (seed 11, 60 Hz steps), two measured pilots summed over the whole campaign — the test-suite robot pilot (steers to rings, boosts, ducks bridges) and the never-steer child (finishes on ring-pull assist alone). Labelled child model = never-steer total × 1.25 for pauses, replays and looking around.
- Before (5 courses): robot 414.9 s · never-steer 502.2 s · child model ≈ 628 s ≈ **10.5 min**.
- After (9 courses): robot **811.6 s** · never-steer **976.3 s** · child model ≈ 1,220 s ≈ **20 min** (≈ +95% on every measure). Per new course (robot / never-steer): Luxor 89.0/107.4 s, Aswan 100.9/120.8 s, Abu Simbel 94.9/112.2 s, Hurghada 112.0/133.7 s. No padding: these are single clean passes; star-chasing replays add more on top.

## Tests
- `npm test`: **14/14 pass** (was 9/9). New: (1) freeze — courses 1–5 deep-equal their pre-2G data field-for-field, ids sequential 1–9, southern names/worlds, gentle ring curve, every course has ar+en facts, obstacle ring indices in range; (2) unlock chain — finishing course k opens k+1 all the way to 9, cap = 9; (3) old-save migration — a finished pre-2G save (`unlocked 5`, stars on 1–5, best, muted) normalizes with stars/best/muted identical, `unlocked` follows the stars to 6, and its postcards are exactly the first five; (4) postcard derivation — fresh save: 9 locked, all facts null; partial save: only finished stops open, mid-tour unearned cards stay secret; (5) scripted campaign proof — the robot flies all 9 courses in order under main.js's own progression rule (asserting each course is open when reached) and ends with all 9 postcards earned.
- The pre-existing whole-suite tests now cover the new courses too: robot pilot wins all 9 (place 1, 3 stars, 0 bumps, 40 s < time < 160 s each) and the never-steer child finishes all 9.

## Build
- `npm run build` green. Built `game.js`: **148,250 B** (was 139,208 B; +9,042 B) — inside the ≤200 KB target. No per-frame changes: the album is DOM built once per open; the sim additions are data + one pure function called from menus/results only.

## Verify
- `cd ~/tools/recorder && node phase2g_verify.mjs air_race` → **PASS, 0 page errors** (real menu clicks; second click landed on pause, race HUD live behind it; frames at 844×390, 1024×768, 1366×1024 in `~/workspace/projects/audit/shots_phase2g/`).
- Own seeded captures (`~/tools/recorder/phase2g_air_race_album.mjs`, 0 page errors): `air_race_album_fresh.png` — all 9 postcards grayscale silhouettes with «؟؟؟» + secret line; `air_race_album_seeded.png` — seeded save (stops 1–6 finished) shows 6 open postcards with paintings/facts/stars and 3 locked; `air_race_menu9_1024x768.png` — menu lists all 9 stops with correct stars/locks; `air_race_hurghada_1024x768.png` — the Red Sea finale entered by a real menu click, race running (position ٤/٤, lap ١/٢, rings/islands/pillars live). All frames eyeballed.
- Note: the first capture attempt timed out on menu load under heavy concurrent VM load (SwiftShader); the rerun passed cleanly — the game itself was verified healthy by a debug probe in between (menu + postcard button present in ~10 s).

## NOT tested
- No real-device/WebView run (headless Chromium/SwiftShader only, as in prior batches).
- The full 9-race campaign was not played end-to-end by hand in the browser — proven by the sim campaign test and spot-entered (course 9) via real clicks.
- EN album screen not screenshotted (AR was; EN strings go through the same i18n table and facts are asserted in tests).
- Sound not listened to by a person (unchanged audio; no new clips).

## Owner questions
- None blocking. Optional art note: the four southern stops reuse same-world panoramas (desert/lagoon/sunset paintings from stops 2/4/5/3). If bespoke pano art for Luxor / Aswan / Abu Simbel / Hurghada is ever commissioned, each swap is a one-line `pano` change — the postcard album uses the same painting, so the cards would gain their real pictures at the same time.

## Add to instinct
- None — no new spoken lines. All new text (album title/subtitle, secret line, new-card line, the 9 postcard facts) is display-only via the existing i18n mechanism; existing VoiceCoach events/clips are unchanged.

---

## Phase 2G fragment — moto_race «سباق الموتوسيكل / Motorbike Race» — cup rematches + liveries

**Finisher note (read first):** this item was started by a previous worker who
ended prematurely without reporting. I found their complete-but-uncommitted
work in the working tree (sim.js rematch/livery system, main.js menu + HUD
wiring, models.js livery patterns, ui.js CSS, i18n strings, a full new test
file `test/phase2g.test.js`, package.json test wiring, and a rebuilt game.js).
I audited it line by line against the item and the Phase 2F rules, ran its
tests (16/16 as found), and KEPT the design and almost all of the code. My own
changes on top of it:

1. **Rematch tuning fix (theirs was too hard):** the draft boost
   (+2 m/s rival speed, +0.05 grip skill) made the skilled test robot finish
   6th in the round‑5 rematch on all 3 seeds and 6th in 2 of 3 round‑6 seeds —
   more than "a touch stronger". Retuned to **+1.2 m/s / +0.03 skill**: the
   robot now podiums at least once per rematch round (R5: 3/6/1, R6: 1/4/2)
   while every rematch stays harder than its cup. Added a regression
   assertion pinning "podium-able in every round" so the tuning can't drift.
2. **Menu overflow fix:** the new 8-swatch livery row overflowed the menu
   panel sideways (labels clipped off-panel at 844×390 and 1024×768 in my
   seeded captures). Added flex-wrap/centering to the two new menu rows and
   to `.mr-colors`; re-captured — rows now wrap inside the panel.
3. Everything else below is the previous worker's work, verified by me:
   tests as written, build, verify, seeded captures, and this write-up.

## What changed (own paths only)
- `game_src/moto_race/src/sim.js` — append-only additions: `LIVERIES` (8),
  `liveryById`, `liveryUnlocked`, `rematchUnlocked`, `starsForPlace`,
  `recordResult`, `REMATCH_RIVAL_BOOST`/`REMATCH_SKILL_BOOST` (retuned, see
  above); `Race` gains `opts.rematch` (mirrored track via the existing
  `buildTrack(reverse)` flag flipped, rival-only boosts, player's bike
  untouched); `normalizeSave` gains `rematch` + `livery` with migration.
  `ROUNDS`/`RIDERS`/`LAPS` data untouched.
- `game_src/moto_race/src/models.js` — `makeBike` gains an optional livery
  opts arg (accent recolours stripes/helmet stripe; `checker` and `stars`
  patterns add small code-drawn fairing accents). Built once per world.
- `game_src/moto_race/src/main.js` — menu: the 4 colour dots become the
  8-livery garage row (locked ones greyed with 🔒 + toast), a ↻ rematch chip
  per round (greyed until podiumed, rematch stars shown); `startRace(i,
  rematch)`; pause-restart and results-again keep the rematch mode; results
  go through `recordResult` (rematch writes only its own card) with a
  "new livery opened" toast; the child's livery shows in the HUD board,
  minimap dot, podium and speedometer accent; a cached canvas glow texture
  in the livery colour pools under the child's bike. Painted billboard art
  is reused by colour family (`livery.art`) and never tinted.
- `game_src/moto_race/src/ui.js` — CSS for locked swatches and rematch chips
  (+ my wrap fix).
- `game_src/moto_race/src/i18n.js` — 5 new strings ar+en (livery, rematch,
  rematchLocked, liveryLocked, newLivery).
- `game_src/moto_race/package.json` — test script runs both test files.
- `game_src/moto_race/test/phase2g.test.js` — new, 9 tests (previous worker)
  + my podium-able assertion.
- `assets/games/moto_race/game.js` — rebuilt.
- `docs/REVIEW_moto_race.md` — Phase 2G section appended.

## Content before → after
- Rounds: 6 cups, unchanged (ids, order, names, direction, rival pace,
  sunset, skill — pinned byte-for-byte by the freeze test).
- Replayable races: 6 → **12** (each cup + its mirrored rematch, unlocked by
  a podium in that cup, tracked on its own rematch card).
- Bike colours: 4 free colours → **8 liveries**: the same 4 as starters,
  plus Sahara Gold (any cup win), Coral Chequer (podium in every round),
  Champion Black (win the Grand Museum Cup), Rematch Phantom (win a
  rematch). Unlocks are derived from the best-only stars/rematch records —
  nothing already earned can ever be taken away.

## Playtime before → after (method)
Method: the test-suite skilled robot (the rivals' own AI brain driving the
player's controls), seed 1, summed `finishT` over a clean pass. "Before" was
measured on the pre-change sim taken from git (`git show
HEAD:game_src/moto_race/src/sim.js` + `track.js` in a temp copy), not from
memory.
- Before: 6 cups = 520.3 s ≈ **8.7 min** robot.
- After: the same 6 cups = 520.3 s (unchanged, to the tenth) + 6 rematches
  = 519.3 s → **17.3 min** robot of completable content.
- Labelled child model (×~2 for slower pace, menus, and replays): ≈17 min →
  ≈35 min for a full clear; chasing the last liveries (e.g. winning the
  Grand Museum Cup and a rematch) takes extra passes beyond that and is not
  counted. No numeric target was set for this item; nothing is padded — the
  gain is replay content, not a longer first pass.

## Tests
- `npm test`: **16/16 pass** (7 pre-existing + 9 new). New coverage: ROUNDS
  freeze; rematch mirrors the circuit and strengthens only the rivals
  (player vmax/grip identical); robot finishes all 18 rematch races
  (6 rounds × 3 seeds, no fail state) and podiums at least once per round;
  rematch unlock chain (finish alone doesn't open it, podium does, a later
  bad result never re-locks); a rematch result leaves normal stars/unlocks/
  best times byte-identical; livery unlock rules for all 8; selection
  persistence through a JSON round-trip and safe fallback for an unearned
  stored livery; old-save migration (pre-2G shape keeps colour/unlocks/
  stars/best/muted, gains empty rematch card, colour → its livery; damaged
  saves clamp safely); scripted first→last campaign proof through the real
  save helpers ending with the full 8-livery shelf open.

## Build
- `npm run build` green. Built `game.js`: **174,464 B (~170 KB)** — was
  174,320 B in the draft build; ≤200 KB budget kept.

## Verify
- `cd ~/tools/recorder && node phase2g_verify.mjs moto_race` → **PASS,
  0 page errors** (run on the final build; real menu clicks, audio
  unlocked, 844×390 / 1024×768 / 1366×1024). Menu text confirms the livery
  row and rematch chips render.
- Own seeded captures (`window.crStart` with a full-progress save) in
  `~/workspace/projects/audit/shots_phase2g/`: `moto_race_p2g_menu_seeded_
  1024x768.png` and `_844x390.png` (all 8 liveries, phantom selected; 6
  rematch chips with their stars; rows wrap inside the panel after my fix)
  and `moto_race_p2g_rematch3_1024x768.png` (a real chip click into the
  round‑3 rematch: mirrored Nile Bridges at sunset, teal phantom glow on
  the player's HUD row). No page errors in the captures either.

## NOT tested
- Real device / app WebView; sound by ear; a full human 12-race clear.
- The 3D-fallback bike path (painted art missing) with the new livery
  patterns — the shipped billboard path is what the captures exercise.
- fps under 4× CPU slowdown: no new per-frame work was added (the glow is
  one cached texture + one static plane created at world build; livery
  patterns are built once in `makeBike`), but it was not re-measured.

## Owner questions
- None blocking. Taste call: in the 3D-fallback path the player's helmet
  takes the livery accent colour (e.g. white for Heritage Red) while the
  podium/HUD dots use the paint colour — invisible in the shipped billboard
  path; say the word if the fallback should match the paint instead.
- The rematch difficulty (+1.2 m/s / +0.03) is my tuning call after the
  draft proved too hard for the skilled robot; it can be raised again if
  the owner wants rematches to be a sterner test for older kids.

## Add to instinct
- None. No new spoken lines: the rematch/livery UI is text-only, race voice
  events are the existing generic set, and no voice was generated.

---

# Phase 2G fragment — sky_jumper «النطاط / Sky Jumper» (height zones + passport)

## Changes
- **Height zones 4 → 9 (append-only).** The generator's difficulty already stepped every 60 units
  (`level = floor(top/60)`); the first four 60-unit bands are now formalised as named zones with
  frozen ids/thresholds (test-pinned) and five NEW zones appended above 240:
  1. 🏠 rooftops «سطوح الحارة / Rooftop Garden» at 0 — birds dressing
  2. 🪁 kites «طيارات الحارة / Kite Sky» at 60 — code-drawn kites
  3. ☁️ clouds «بحر السحاب / Cloud Sea» at 120 — big cloud puffs
  4. 🎈 balloons «بالونات الأقصر / Luxor Balloons» at 180 — hot-air balloons
  5. 🌈 rainbow «قوس قزح / Rainbow Ridge» at 240 — rainbow arc, pink horizon *(new)*
  6. 🌅 sunset «غروب النيل / Nile Sunset» at 300 — big sun + bird silhouettes, orange sky *(new)*
  7. ⭐ stars «نجوم سيناء / Sinai Stars» at 360 — twinkling stars, dusk-purple sky *(new)*
  8. 🌙 moon «قمر أسوان / Aswan Moon» at 420 — crescent moon + stars, night sky *(new)*
  9. 🚀 galaxy «مجرة النطاط / Jumper Galaxy» at 480 — ringed planet, shooting star, deep space *(new)*
  Each zone carries sky colours in `ZONES` (sim.js); main.js blends into the next zone over the
  band's last 12 units. All dressing is code-drawn (fixed-count deterministic loops, parallax like
  the existing clouds — no allocations, no per-frame rebuilds). No art files added/changed/deleted.
- **Reachability cap in new-zone territory only.** The uncapped gap formula reaches 3.7–4.5 above
  level 4, beyond the jump apex (≈3.8) — the new zones would have been walled. For `top ≥ 240`
  the gap is capped at 3.4; move/crumble chances keep rising on the existing formula. Generation
  below 240 is byte-identical (freeze-pinned).
- **Sim zone events.** `Climb.zoneIdx` tracks the current zone; `step()` emits one
  `{type:'zone', zone, index}` event per new zone entered. HUD pill shows the current zone
  (updated only on change); a banner + the existing 'win' voice clip celebrate each new zone.
- **Sky passport «جواز سفر السما»** — ocean_defense album pattern:
  - sim.js: pure `passportEntries(save)` → one entry per zone, `unlocked = best > 0 && best >= zone.at * 10`,
    derived **purely from the existing save's `best`** — no new persistence, old saves migrate for free.
  - main.js: 🛂 passport button on the menu (with stamp count) and on the game-over card;
    `showPassport()` renders a 3×3 grid — stamped zones show their icon in a dashed stamp circle +
    «اتختم! ✓», locked zones are grey unstamped outlines with 🔒 and the height still to reach.
    All display text via the existing i18n table (ar+en). No voices generated.
- Kind rules untouched: falling still just ends the run (best kept), no timers/lives added,
  stamps are for reaching/collection only. sky_ace not touched in any way.

## Zones / playtime before → after (+ method)
- Zones: **4 (implicit difficulty bands, unnamed) → 9 named zones**; named climb top 240 → 540
  (the climb stays endless past the galaxy).
- Method: perfect-play climb time = sum of real bounce-cycle times over the generated platform
  chain (analytic from JUMP/SPRING physics per generated gap), median of seeds 4/5/7/11.
  Child estimate = perfect ×3 (missed hops/retries), labelled model. Corroboration: a sticky-arc
  robot free-climbed seed 7 to height 120 in 31.5 s of sim time.
- Before: perfect **75.1 s** to 240 → child model ≈ **3.8 min** per full climb.
- After: perfect **140.5 s** to 540 → child model ≈ **7.0 min** per full climb.
- **Honest note:** the single-climb time roughly doubles — no bigger figure is claimed. The game
  is an endless climber; the passport (9 stamps) is the new replay goal on top of the best-height chase.

## Tests
- `npm test`: **8/8 pass** (was 4, +4 new):
  - Freeze: first-4 zone ids/thresholds deep-equal; appended 5 zones in order; seed-3 platform
    snapshot (first 24 platforms, exact x/y/kind/w) + 88 platforms below y=240 unchanged;
    every generated gap above 240 ≤ 3.4.
  - zoneAt/zoneIndexAt boundaries (0/60/480/clamping); sticky-arc robot free-climbs seed 7 past
    120 with zone events exactly [kites, clouds].
  - Passport derivation: fresh all-locked / best 1 → 1 stamp / best 2500 → 5 stamps / 4799 → 8 /
    4800 → 9 / damaged save safe; old-save migration (legacy `{best, muted}` shape unchanged,
    stamps appear for free).
  - Scripted campaign: platform chain (154 hops, real landing/bounce physics per hop, seed 5)
    from the first zone to height 540 — zone events exactly
    [kites, clouds, balloons, rainbow, sunset, stars, moon, galaxy], `zoneIdx` = top zone,
    passport complete at the end.

## Build / verify
- `npm run build` green — **game.js 54.0 KB** (55,296 bytes; was ~45 KB; ≤200 KB budget kept).
- `cd ~/tools/recorder && node phase2g_verify.mjs sky_jumper` → **PASS, 0 page errors**
  (real menu clicks, audio unlocked; menu title text shows the new 🛂 passport button).
  Frames at 844×390, 1024×768, 1366×1024 in `~/workspace/projects/audit/shots_phase2g/` eyeballed:
  menu with passport button, gameplay clean.
- Seeded captures via own harness `~/tools/recorder/phase2g_sky_jumper_shots.mjs` (0 errors):
  `sky_jumper_passport_locked.png` (fresh: 9/9 outline cards), `sky_jumper_passport_seeded.png`
  (best 2500: 5 stamped / 4 locked, clean 3×3 grid), `sky_jumper_zone_rainbow.png`,
  `sky_jumper_zone_sunset.png` (orange sky, big sun, birds), `sky_jumper_zone_moon.png`,
  `sky_jumper_zone_galaxy.png` (deep-space sky, ringed planet, shooting star, zone banner + HUD
  zone pill) — all eyeballed, clean.

## NOT tested
- Real phone/tablet or real WebView (headless SwiftShader only); sound not listened to by a person.
- A human child's full climb to the galaxy — robot free-climb (to clouds) + scripted chain (to 540) only.
- English passport/zone rendering not screenshotted (Arabic was; en strings use the same i18n path).

## Owner questions
1. Dedicated art plates for any new zone? Until then all five new zones use code-drawn dressing only.
2. The above-240 gap cap (3.4) keeps every hop reachable but gentler than the uncapped curve —
   accept, or raise to 3.6 (still under the ≈3.8 apex)?
3. Zone names (ar/en) as chosen — any renames wanted before the Dart registry is updated elsewhere?

## ADD TO INSTINCT — sky_jumper zone celebration lines (18 lines, no voices generated)
Pattern: the game's VoiceCoach currently reuses the existing `win` clip for a zone crossing.
If dedicated zone lines are wanted, install to `assets/games/sky_jumper/voice/<lang>/zone<id>_1.mp3`
and wire as a new VoiceCoach clip kind `zone` (wiring lands when the clips arrive; until then the
`win` clip + banner carry the moment). Voice: the game's existing jumper coach voice.

| game | lang | file | text |
|---|---|---|---|
| sky_jumper | ar | voice/ar/zoneRainbow_1.mp3 | وصلت لقوس قزح! السما بقى لونها وردي! |
| sky_jumper | en | voice/en/zoneRainbow_1.mp3 | You reached the Rainbow Ridge! The sky turned pink! |
| sky_jumper | ar | voice/ar/zoneSunset_1.mp3 | غروب النيل! الشمس بتنام على النيل! |
| sky_jumper | en | voice/en/zoneSunset_1.mp3 | Nile Sunset! The sun is setting over the Nile! |
| sky_jumper | ar | voice/ar/zoneStars_1.mp3 | نجوم سيناء! بص على النجوم بتلمع! |
| sky_jumper | en | voice/en/zoneStars_1.mp3 | Sinai Stars! Look at the stars twinkling! |
| sky_jumper | ar | voice/ar/zoneMoon_1.mp3 | قمر أسوان! وصلت للقمر يا بطل! |
| sky_jumper | en | voice/en/zoneMoon_1.mp3 | Aswan Moon! You reached the Moon, champ! |
| sky_jumper | ar | voice/ar/zoneGalaxy_1.mp3 | مجرة النطاط! انت في الفضاء دلوقتي! |
| sky_jumper | en | voice/en/zoneGalaxy_1.mp3 | Jumper Galaxy! You are in space now! |
| sky_jumper | ar | voice/ar/zoneKites_1.mp3 | طيارات الحارة! طير مع الطيارات! |
| sky_jumper | en | voice/en/zoneKites_1.mp3 | Kite Sky! Fly with the kites! |
| sky_jumper | ar | voice/ar/zoneClouds_1.mp3 | بحر السحاب! انت فوق السحاب! |
| sky_jumper | en | voice/en/zoneClouds_1.mp3 | Cloud Sea! You are above the clouds! |
| sky_jumper | ar | voice/ar/zoneBalloons_1.mp3 | بالونات الأقصر! شايف البالونات الملونة؟ |
| sky_jumper | en | voice/en/zoneBalloons_1.mp3 | Luxor Balloons! Can you see the colourful balloons? |
| sky_jumper | ar | voice/ar/passportFull_1.mp3 | جوازك اتملى أختام! انت أعلى نطاط في مصر! |
| sky_jumper | en | voice/en/passportFull_1.mp3 | Your passport is full of stamps! You are Egypt's highest jumper! |

---

## Phase 2G fragment — gem_quarry «محاجر أسوان / Aswan Quarries» (+ محاجر طرة / Tura Quarries)

## Changes (own paths only)
- `game_src/gem_quarry/src/sim.js` — appended 5 Tura levels (ids 11–15, append-only; ids 1–10 frozen), `chapterOf()`, `EXHIBITS` (15 sites, one true fact ar+en each), pure `museumEntries(save)` (tomb_puzzle 2F pattern). `normalizeSave`/`recordWin` already cap against `LEVELS.length`, so the cap rose 10 → 15 with no code change there.
- `game_src/gem_quarry/src/main.js` — menu gains 🏛️ museum button; new `showMuseum()` screen + CSS; Tura dressing: pale limestone palette in `_bgRender` (cream sky, white hills/ground) and limestone-block colours in `_crystal`, keyed off `chapterOf(cfg)` and included in the bg cache key; Tura map buttons gold-tinted (`.gq-lv.tura`).
- `game_src/gem_quarry/test/sim.test.js` — extended (see Tests); two pre-existing assertions updated for the new totals (save cap 15, star id 12 now valid).
- `assets/games/gem_quarry/game.js` — rebuilt.
- `docs/REVIEW_gem_quarry.md` — Phase 2G section appended; Batch F remainder item for this game closed.

## Levels before → after
- Before: 10 levels, one quarry (Aswan).
- After: **15 levels, two quarries**. New chapter «محاجر طرة / Tura Quarries» (ids 11–15): Tura Gate (360) → White Limestone (420) → Pyramid Casing (480) → Great Tura Quarry (560) → Master of Tura (650). Tura is the real white-limestone quarry south of Cairo whose stone cased the Giza pyramids — the natural second act to Aswan's granite. Existing mechanics only; goals/prices/trips rise gently and starting crews grow to match, so each Tura level runs about as long as a late Aswan level (robot 100–117 s).

## Museum book
- Menu-reachable (🏛️ كتاب المتحف / MUSEUM BOOK), tomb_puzzle 2F pattern. `museumEntries(save)` derives one exhibit per site purely from the existing save's stars map — **no new persistence**. Finished site: icon, name ar+en, stars, one-line true fact ar+en. Unfinished site: locked silhouette + "finish this site" hint, no fact. Read-only screen.
- Save safety: ids only appended and the save cap follows `LEVELS.length`, so a finished 10-level save keeps every star and already has `unlocked = 11` — Tura opens immediately, museum shows its 10 Aswan exhibits open and Tura locked (pinned by tests).

## Playtime before → after (method)
- Method: the test-suite robot (periodic pile taps + balanced upgrade buys) sim-time summed over the whole campaign, × 1.75 labelled child-pace factor (slower tapping/buying, watching trucks) — same robot and factor family as prior phases; robot figures are measured, child figures are a labelled model, not playtesting.
- Before: 973 s robot ≈ **28 min child-model**. After: **1,524 s robot** (Tura adds 551 s: L11 106 s, L12 117 s, L13 113 s, L14 115 s, L15 100 s) ≈ **45 min child-model**. Stated plainly: no 60-minute target was set for this item and none is claimed — the gain is +57% robot time.

## Tests
- `npm test`: **14/14 pass** (was 9/9). Robot test now completes all 15 levels (normal + easy). New: FREEZE test on levels 1–10 (id/goal/price/rate/trip/coins/name), Tura structure + rising curve + existing-mechanics-only, scripted first→last campaign proof (recordWin chain asserts the frontier level at every step and robot-completes each), museum lock/unlock derivation (fresh 0/15, partial, Tura-only completion), old-save migration (finished Aswan save → stars intact, unlocked 11, cap 15).

## Build
- `npm run build` done. Built `game.js`: **129.8 KB** (was ~119 KB) — inside the ≤200 KB target. No per-frame changes: the palette is chosen in the cached background render and per-crystal colour pick only.

## Verify
- `cd ~/tools/recorder && node phase2g_verify.mjs gem_quarry` → **PASS, 0 page errors** (real menu clicks: Play → level 1 entered, HUD live, frames at 844×390 / 1024×768 / 1366×1024).
- Seeded captures (own script `~/tools/recorder/phase2g_gem_seed.mjs`, 0 page errors): fresh museum → all 15 exhibits locked silhouettes; seeded save (Aswan complete + Tura 11 done) → open exhibits with facts/stars, Tura 12–15 locked; map shows all 15 sites, Tura buttons gold, locks correct for `unlocked = 12`; level 11 entered by a real map click (450 starting coins, 0/360 goal HUD, full upgrade panel). Frames eyeballed in `~/workspace/projects/audit/shots_phase2g/`: `gem_quarry_museum_fresh.png`, `gem_quarry_museum_seeded.png`, `gem_quarry_map15.png`, `gem_quarry_tura11_1024x768.png`, plus the harness's 3-size frames.

## NOT tested
- No real-device/WebView run (headless Chromium/SwiftShader only, as in prior batches).
- Tura levels not hand-played end-to-end — proven by the robot + campaign chain tests and spot-entered in the browser.
- The Tura canvas palette is not visible in the standalone captures (the shared menu poster art forms the backdrop there, pre-existing standalone behaviour); the palette/chapter plumbing is code-verified and the level itself is entered live. In-app rendering of the pale limestone scene was not captured.
- EN museum screen not screenshotted (AR was; EN strings go through the same i18n table).

## Owner questions
- None blocking. Note: Tura reuses the Aswan scene geometry with a limestone palette by design (code-drawn dressing, no new art); a fully distinct Tura scene layout (underground gallery look) would be a bigger art step if wanted.

## Add to instinct
- None — no new spoken lines. All new text (Tura level names, museum strings, 15 facts ar+en) is display-only via the existing i18n mechanism; existing VoiceCoach events/clips are unchanged.

---

# Phase 2G fragment — castaway_raft «فلوكة النيل / Nile Felucca»

## Changes
- **Stops 8 → 12 (append-only; ids 1–8 order and gameplay data frozen, test-pinned).** The felucca sails on up the Nile to four real Aswan islands, each with a distinct feel using only existing fields (len/spawn/shark→Nile crocodile/bottles/need/isl/storm):
  - **Stop 9 «جزيرة النباتات / Kitchener's Island»** — green breather after the finale-that-was: palm plate, len 84, spawn 1.4, 3 bottles, full build list (tile 3 + sail + fish + hut).
  - **Stop 10 «جزيرة الفنتين / Elephantine Island»** — rock plate, len 88, spawn 1.5 (busiest salvage water so far).
  - **Stop 11 «جزيرة سهيل / Sehel Island»** — coral plate + **storm** (faster drift, echoing stop 6), len 92, 4 golden bottles.
  - **Stop 12 «جزيرة فيلة / Philae Island»** — gold-plate finale, len 96, spawn 1.6, 4 bottles.
  - Difficulty curve rises gently (len 40→96 monotonic across all 12; spawn 1.0→1.6). Kind rules untouched: no fail timers, no lives, no harsh game-over; stars only for landing / all bottles / no logs lost — never speed/par (a test asserts no timeLimit/lives/par fields exist).
- **Backgrounds — reuse, honestly noted.** The game ships no image plates; islands are code-drawn from the `isl` kind (palm/sand/rock/coral/gold). Stops 9–12 reuse those shipped plates (palm/rock/coral/gold). No image files added, deleted or replaced; no owner art touched.
- **Stops logbook «دفتر المحطات» added** (the game had no collection screen; a captain's logbook fits the felucca identity):
  - sim.js: every LEVEL gained `fact` {ar, en} — one true, simple sentence about its stop. New pure export `logbookEntries(save)` → LEVELS.map(…unlocked: stars[id] > 0…) over `normalizeSave(save)`.
  - main.js: 📖 logbook button on the menu + `showLogbook()` — landed stops show icon, name, stars and fact (current lang); unlanded stops are greyed silhouettes with «🔒 ؟؟؟» and the "still a secret" line. Menu level icons extended 8→12 (🌿🐘🪨🏛️ for the new stops; stop 11 reuses 🪨 in the logbook list).
  - i18n.js: `logbook`/`logbookSub`/`lockedFact` (ar+en).
  - **Unlock basis: stop completion (stars > 0)** — the only per-stop state the save persists. **Old saves migrate for free**: a finished 8-stop save shows stops 1–8 open, 9–12 locked (test-pinned). No per-frame work added (logbook is a static menu screen).

## Stops / playtime before → after (+ method)
- Stops: **8 → 12**.
- Method: median robot win time per stop over 6 seeds (30 Hz sim, the test-suite robot), summed; child estimate = robot ×3 + 20 s/stop for menus/hints/logbook — the same labelled model deep_sea used in Phase 2F.
- Before: robot medians 42.2/37.1/42.1/44.6/46.9/45.0/51.7/56.5 s = **366.1 s** → child model ≈ **21.0 min**.
- After: + stops 9–12 medians 59.1/61.5/58.5/66.5 s → robot sum **611.6 s (+67%)** → child model ≈ **34.6 min**.
- Honest note: the robot hooks optimally and scares the crocodile instantly, so robot medians understate a young child's real pace; no larger factor is claimed without evidence. Stops 1–8 could not be lengthened (freeze rule).

## Tests
- `npm test`: **11/11 pass** (was 7, +4 new). The existing all-levels robot test now clears all 12 stops (3 stars each in the seed-3 run).
- New tests: freeze of stops 1–8 gameplay fields deep-equal to pre-2G values + ids 1..12 in order; 12-stop structure (Aswan names, monotonic len, facts in both languages, shipped island plates only, no timer/lives/par fields); old-save migration (finished 8-stop save → stars kept, logbook [open×8, locked×4], fresh save all locked); scripted campaign stop 1→12 asserting the unlock chain at each step and a complete logbook at the end.
- One existing assertion updated: damaged-save unlocked cap 8 → 12 (LEVELS.length grew; the clamping logic is unchanged).

## Build / verify
- `npm run build` green — **game.js 123,169 bytes** (was 115,253; ≤200 KB budget kept).
- `cd ~/tools/recorder && node phase2g_verify.mjs castaway_raft` → **PASS, 0 page errors** (real menu clicks, audio unlocked). Frames at 844×390, 1024×768, 1366×1024 in `~/workspace/projects/audit/shots_phase2g/` eyeballed: 12 stop buttons in two rows + 📖 logbook button, clean.
- Seeded captures via own harness `~/tools/recorder/phase2g_castaway_captures.mjs` (seeded save: stops 1–8 landed, all 12 unlocked; real clicks throughout): `castaway_raft_menu12.png`, `castaway_raft_logbook.png` (open cards with names/facts/stars, scrollable card), `castaway_raft_stop12.png` («١٢ جزيرة فيلة» pill, full build row, salvage drifting, hook click registered) — eyeballed clean, 0 page errors.

## NOT tested
- Real phone/tablet or iOS WebView (SwiftShader headless only); sound not listened to by a person.
- Stops 9–12 click-played only into their opening seconds in the browser; full clears are the sim robot's (same as previous batches).
- English logbook rendering not screenshotted (Arabic was; the en strings are data-identical in shape and use the same i18n path).

## Owner questions
1. Dedicated drawn plates for the four Aswan islands (botanical garden / elephant rocks / inscribed rocks / Philae temple)? Until then they reuse the shipped code-drawn palm/rock/coral/gold plates.
2. Dart-side display names for stops 9–12 in the app registry (lib/ out of bounds for this batch).
3. Logbook fact voices below — record with the game's existing VoiceCoach voice when convenient; facts are read on screen until then.

## ADD TO INSTINCT — castaway_raft logbook facts (24 lines, NO voices generated)
Pattern (following deep_sea's album-fact request): `game_src/castaway_raft` → install to `assets/games/castaway_raft/voice/<lang>/fact<stop>_1.mp3`. Logbook playback wiring lands when the clips arrive; until then the facts are read on screen only.

| file | lang | text |
|---|---|---|
| voice/ar/fact1_1.mp3 | ar | النخلة بتعيش جنب المية وبتدينا بلح حلو وضل جميل. |
| voice/en/fact1_1.mp3 | en | A palm tree lives by the water and gives us sweet dates and lovely shade. |
| voice/ar/fact2_1.mp3 | ar | الخشب بيطفو على وش المية، عشان كده التيار بياخده ويمشي بيه بعيد. |
| voice/en/fact2_1.mp3 | en | Wood floats on the water, so the current carries it far away. |
| voice/ar/fact3_1.mp3 | ar | تمساح النيل بيحب يستخبى في المية الهادية جنب الصخور. |
| voice/en/fact3_1.mp3 | en | The Nile crocodile likes to hide in calm water beside the rocks. |
| voice/ar/fact4_1.mp3 | ar | الصخور الكبيرة في النيل بتخلي المية تدور حواليها زي دوّامة صغيرة. |
| voice/en/fact4_1.mp3 | en | Big rocks in the Nile make the water swirl around them in a tiny whirlpool. |
| voice/ar/fact5_1.mp3 | ar | الشعاب المرجانية بيوت صغيرة لسمك كتير ملوّن. |
| voice/en/fact5_1.mp3 | en | Coral reefs are tiny homes for lots of colourful fish. |
| voice/ar/fact6_1.mp3 | ar | الهوا القوي بيحرّك الشراع وبيخلي الفلوكة تجري بسرعة! |
| voice/en/fact6_1.mp3 | en | Strong wind pushes the sail and makes the felucca race along! |
| voice/ar/fact7_1.mp3 | ar | الحوت من أكبر الكائنات في الدنيا، وقلبه كبير زي عربية صغيرة! |
| voice/en/fact7_1.mp3 | en | The whale is one of the biggest creatures in the world, and its heart is as big as a small car! |
| voice/ar/fact8_1.mp3 | ar | البحّارة زمان كانوا بيحطوا رسايلهم في زجاجات ويرموها في المية. |
| voice/en/fact8_1.mp3 | en | Long ago, sailors put their messages in bottles and tossed them into the water. |
| voice/ar/fact9_1.mp3 | ar | جزيرة النباتات في أسوان مليانة شجر جاي من بلاد كتير في العالم كله. |
| voice/en/fact9_1.mp3 | en | Kitchener's Island in Aswan is full of trees that came from many countries all over the world. |
| voice/ar/fact10_1.mp3 | ar | جزيرة الفنتين في أسوان اسمها جه من صخور كبيرة شكلها زي الفيل. |
| voice/en/fact10_1.mp3 | en | Elephantine Island in Aswan got its name from big rocks shaped like elephants. |
| voice/ar/fact11_1.mp3 | ar | على صخور جزيرة سهيل، المصريين القدام رسموا وكتبوا حكاياتهم من آلاف السنين. |
| voice/en/fact11_1.mp3 | en | On the rocks of Sehel Island, ancient Egyptians drew and wrote their stories thousands of years ago. |
| voice/ar/fact12_1.mp3 | ar | معبد فيلة اتفك حجر حجر واتنقل لجزيرة تانية عشان المية ما تغرّقهوش. |
| voice/en/fact12_1.mp3 | en | The temple of Philae was taken apart stone by stone and moved to another island so the water would not cover it. |

---

## Phase 2G fragment — hot_spring «عين كليوباترا / Cleopatra's Spring» — second site: Bir Sigam

## Design (written before coding)

**Architecture — smallest honest second site (space_store Moon pattern).** The `Village` sim becomes
*site-parameterised*: one `SITES` table in `sim.js` holds a full layout config per site (mill spots,
teahouse + door, queue, lantern curve, upgrades, guest kinds, spawn-gap tuning). The Cleopatra entry
references the original exported constants (`MILL_SPOTS`, `TEAHOUSE`, `QUEUE`, `LANTERN_AT`,
`UPGRADES`, `KINDS`) unchanged, so site-1 behaviour, coordinates and content are byte-identical —
pinned by a freeze test. Bir Sigam mirrors the layout left↔right on the same 56×40 field (spring and
gate are on the centre line, so seats/queues/movement work unchanged) and feels like a different
place: the tea house and mills swap sides.

**Bir Sigam content (appended, save-stable):**
- Lantern curve `BIR_LANTERN_AT = [3, 6, 10, 15, 21, 28, 36, 45, 55, 66]` — 10 lanterns, 66 warmed
  guests instead of 56 (gently rising).
- Upgrades: the same 8 effects in the same order/ids (per-site list), mirrored spots, costs
  continuing to rise: 15 / 22 / 34 / 48 / 66 / 90 / 115 / 140 (site 1: 12…115).
- Guests: more bears in the mix; arrivals slightly busier (gap base 5.9 vs 6.2).
- Existing mechanics only: ginger-slice warming loop, coins, pads, helper fox. No timers, no lives,
  no fail state; lanterns are completion/collection only.

**Bir Sigam dressing (code-drawn only, no art files added or touched):** warm sand ground and
paths, sandstone plateau backdrop with no snow caps, palm trees with date clusters instead of snow
pines, sandstone rocks, golden dust motes drifting up instead of snowfall, warm dusk tint, and the
spring water runs mineral green (Bir Sigam's real mineral water) instead of turquoise.

**Save safety.** `normalizeSave` adds `finishedCleopatra`, `finishedBir`, `bestTimeBir`,
`birUnlocked`, `site`, all defaulted. Old saves have only the shared `finished` counter and every
finish in them was at Cleopatra's Spring, so they migrate to `finishedCleopatra` — Bir Sigam is
newly available and site 1 never becomes "incomplete again". `finished` is kept as the sum of both
sites (backward compatible). A save claiming `site: 'bir'` before any Cleopatra finish is forced
back to `'cleopatra'`; gating also lives in `Game.start()` and the menu (locked Bir button shows 🔒
plus the reason line). Finishing Cleopatra for the first time adds a «لبير سيجم / To Bir Sigam»
button to the result card. Best times are per-site from now on (old `bestTime` stays Cleopatra's).

**Playtime method.** The existing robot-caretaker test driver plays each site to completion in the
sim (near-optimal pathfinding, no hesitation); child playtime is modelled at ≈3× robot time (a young
child walks manually, backtracks, watches guests thaw), ≈2.2× as the fast end. Master-plan target
for the two sites: ≈30 min.

## Changes
- `src/sim.js` — `SITES` table + `siteCfg()`; `Village` takes `opts.site` and reads layout/curve/
  upgrades/kinds/gap from `this.cfg`; `BIR_LANTERN_AT` and `BIR_UPGRADES` appended (mirrored spots,
  rising costs); `normalizeSave` per-site migration as designed above.
- `src/main.js` — menu site selector (Cleopatra / Bir Sigam, 🔒 + reason while locked, per-site best
  time); `start(site)` with sim-level unlock coercion; HUD lantern total from the site's curve;
  per-site result bookkeeping (finishes, best times, `birUnlocked`, `site`) and the first-finish
  «To Bir Sigam» result button; site-aware drawing: `_mountains(g, bir)`, `_paths(g, c)` built from
  the site config, mineral-green spring water, `_palm()` dressing, sandstone `_rock()`, sand
  ground/paths, dust motes, warm dusk. No per-frame rebuilds: dressing is branch-selected inside the
  existing draw calls; decor arrays are built once as before.
- `src/i18n.js` — `cleoName`, `birName`, `birLocked`, `toBir`, `birOpened`, `birHi`, `doneBir`,
  `doneTextBir` (ar+en). All display text goes through the existing i18n.
- `test/sim.test.js` — 4 new Phase 2G tests (below).
- `assets/games/hot_spring/game.js` — rebuilt: **133.8 KB** (was 128 KB; ≤200 KB respected).

## Content before → after
- Sites: 1 → **2** (Cleopatra's Spring + Bir Sigam).
- Lantern campaigns: 1 (56 guests) → 2 (56 + 66 guests).
- Upgrade pads: 8 → 16 (8 per site, same effects, Bir costs rise to 140).
- Save fields: 4 (`bestTime`, `finished`, `guests`, `muted`) → 9 (+ per-site finishes, Bir best
  time, `birUnlocked`, `site`); old saves migrate automatically.

## Playtime before → after (method above)
- Before: Cleopatra only — robot **258 s** (seeds 255–259 s) → **≈13 min** child model (×3).
- After: Cleopatra robot 258 s (identical — site 1 provably unchanged) + Bir Sigam robot **295 s**
  (seeds 294–320 s, 66–67 thawed, 5–6 of 8 Bir upgrades bought by the robot) = **553 s robot →
  ≈28 min total at ×3, ≈20 min at ×2.2**. The master plan's ≈30 min target is *just* missed at the
  ×3 model and not met at ×2.2 — stated plainly, not padded. Both sites remain open for free play
  after completion, which the model does not count.

## Tests
`npm test` in `game_src/hot_spring`: **16/16 pass** (was 12/12).
- The original 12 tests pass unchanged (site-1 robot campaign at the identical 258 s, easy mode,
  determinism, mill/heat/guests/pads/teahouse/lanterns/helper, damaged saves, anchor).
- New: (1) freeze — Cleopatra upgrade ids/order/costs/spots, `LANTERN_AT`, mill spots, teahouse
  deep-equal the pre-2G values, and `SITES.cleopatra` references the same objects; (2) Bir Sigam
  append-only — same effect ids in order, mirrored x spots, strictly ascending costs ending at 140,
  `BIR_LANTERN_AT` ending at 66 > 56, a Bir village is driven by the Bir curve; (3) old-save
  migration — `{finished: 2}` → `finishedCleopatra 2`, Bir unlocked, site 1 intact; fresh save has
  Bir locked and a Bir-claiming save is coerced back; unlocked Bir save round-trips identically;
  (4) scripted first→last campaign proof — robot warms Cleopatra, the save migrates and unlocks Bir,
  the robot warms Bir Sigam to `done` (all 10 lanterns, ≥66 thawed), and the combined save
  round-trips with both finishes intact.

## Verify
- `npm run build` → game.js **133.8 KB**.
- `cd ~/tools/recorder && node phase2g_verify.mjs hot_spring` → **PASS, 0 page errors** (final
  build). Frames eyeballed at 844×390 / 1024×768 / 1366×1024: menu shows both site buttons, Bir
  locked with 🔒 and the reason line on a fresh save; gameplay HUD correct.
- Bir Sigam capture (seeded old-style rich save `{finished: 3}` → real menu clicks: Bir Sigam
  button, then Play): menu shows Bir unlocked (migration working end-to-end), after Play
  `c.site === 'bir'`, lantern total 10, **0 page errors**. Screenshots at all 3 sizes eyeballed:
  sand ground/paths, palms at the edges, sandstone plateau, mirrored mill (right) and tea-house
  ghost (left, pad cost 15), mineral-green spring, frozen guest arriving with the arrival hint.
  Shots: `~/workspace/projects/audit/shots_phase2g/hot_spring_bir_{844x390,1024x768,1366x1024}.png`,
  `hot_spring_menu_unlocked_1024x768.png`.

## NOT tested
- Real-device performance / fps (headless numbers are meaningless, as in every batch).
- A full in-browser robot playthrough of both sites back-to-back via the result-card «To Bir»
  button (covered instead by the sim campaign test + the seeded menu→Bir capture above).
- Playing Bir Sigam in the Flutter WebView with a real child's save file end-to-end.

## Owner questions
- None blocking. Two taste notes: (1) the ≈30 min two-site target lands at ≈28 min under the ×3
  child model — lengthening Bir's last lantern (66 → 72 guests) is a one-line change if a longer
  second site is wanted; (2) Bir Sigam reuses the tea-house building/effect (guests take tea after
  soaking) — a date-grove reskin of that one building is possible later if wanted.

## Add to instinct
No voices were generated. Two short lines would suit the new site if the owner wants them recorded
(the game currently reuses the existing `go` clip on Bir start and `win` on the Bir finale):

| game | lang | file | text |
|---|---|---|---|
| hot_spring | ar | voice/ar/bir_hi_1.mp3 | أهلًا بيك في بير سيجم! |
| hot_spring | en | voice/en/bir_hi_1.mp3 | Welcome to Bir Sigam! |
| hot_spring | ar | voice/ar/bir_done_1.mp3 | دفّيت بير سيجم ونوّرت فوانيسه! |
| hot_spring | en | voice/en/bir_done_1.mp3 | You warmed Bir Sigam and lit its lanterns! |

(File naming follows the game's existing voice layout; wiring them in is a small follow-up once recorded.)

---

# Phase 2G fragment — winter_camp «معسكر سانت كاترين / Saint Catherine Camp» — summit camp

## Changes
- `game_src/winter_camp/src/sim.js`: 3 NEW builds appended to `BUILDS` after the frozen original six (ids/order/costs of cabin 8 / workshop 14 / sawmill 20 / greenhouse 34 / tower 42 / sled 52 untouched): `trail` «درب القمة / Summit trail» 60 logs, `shelter` «ملجأ القمة الحجري / Summit stone shelter» 68, `beacon` «منارة القمة / Summit beacon» 76. New export `SUMMIT_START = 6`, `Camp.atSummit` getter, a one-time `summit` event when the sled completes, and `normalizeSave` gains `summits` (old saves → 0). The gate/win now follows the beacon (stage ≥ BUILDS.length, the existing rule — no win-condition code changed). No new mechanics: same chopping, carrying, helpers, warmth and blizzard rules; nothing harsher.
- `game_src/winter_camp/src/i18n.js`: names for trail/shelter/beacon + `summit` announcement + `summits` label (ar+en); `doneText` now mentions the summit camp. Bug fix in passing: `greenhouse` and `tower` had no i18n entries, so the HUD/built hints showed the raw keys — both now render properly in Arabic and English.
- `game_src/winter_camp/src/main.js`: `summit` event → built sound + existing 'charge' voice clip + 5 s hint. `_ridge()` code-drawn dressing: grey granite peaks with snow caps behind the camp once the sled is built, sunrise glow once the beacon is lit. Three new `_structure` drawings (cairn trail with red flags, granite-block shelter with warm window, stone beacon tower with glowing lamp) standing on three new ridge spots; the current build's ghost still rises at the site as before. Result card increments and shows the `summits` counter. No per-frame allocations added (ridge/structures draw with the existing site pass).
- `docs/REVIEW_winter_camp.md`: Phase 2G section appended.
- No owner art touched; no files outside winter_camp touched.

## Builds / playtime before → after
Method: the test-suite robot (walks to trees, chops, delivers, auto-hires helpers, auto-upgrades bag when coins > 60, seed 4, sim-time at 30 steps/s) run to `done`.
- Before: 6 builds, **170 logs, 196 s** robot sim-time.
- After: 9 builds, **374 logs, 332 s** robot sim-time (+69%). The summit tier alone is 204 logs at +8-per-step increments — the same gentle slope as the last original steps (42 → 52 → 60 → 68 → 76).
- Stated honestly: this is a finale tier, not a second campaign; a child's real playtime grows by roughly the same share as the robot's. No target was set for this item beyond "a final summit-camp tier", and that is what was delivered.

## Tests
`npm test` **10/10 pass** (was 6/6). New coverage:
- Freeze: `BUILDS.slice(0, 6)` deep-equals the original six entries (id/ar/en/logs); length 9; summit ids exactly `['trail','shelter','beacon']`; `SUMMIT_START === 6`.
- Unlock chain: scripted deliveries complete builds strictly in `BUILDS` order; `summit` event fires exactly once (after the sled); `gate` never fires before the beacon; `atSummit` false before the sled, true after.
- Gentle curve: each summit cost exceeds the previous by ≤ 10 logs; total 374.
- Old-save migration: `{best: 170, finished: 1, muted: true}` → summits 0 with best/finished/muted preserved; `{summits: 3}` kept; garbage → 0.
- Campaign proof: the robot test now runs first→last through all nine builds to `done` (374 logs, 332 s < 1500 s bound).
- The 2D anchor test's `BUILDS.length === 6` assertion was replaced by the freeze test (the ladder is intentionally 9 now; the original six are pinned byte-identical instead).

## Build & verify
- `npm run build` green. game.js **117,837 bytes** (was 111,855; +5,982) — well under the ≤200 KB cap.
- `cd ~/tools/recorder && node phase2g_verify.mjs winter_camp` → **PASS, 0 page errors** (real menu clicks, audio unlocked, frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2g/`).
- Seeded captures eyeballed (`winter_camp_summit_unlocked/building/complete.png`): stage 6 — ridge up, HUD «درب القمة ٢٠/٦٠»; stage 8 — trail + shelter on the ridge, beacon ghost at the site, HUD «منارة القمة ٤٠/٧٦»; stage 9 — all nine builds standing, gate text shown. Grey granite ridge with snow caps reads clearly behind the camp.

## NOT tested
- Real device / real fingers; sound and voice not listened to.
- The Batch F neighbours (second camp site — Sinai coast / White Desert — and the monastery-visit story beat) remain unbuilt; this item was the summit camp only.
- Ridge builds sit at the top edge of the frame when the player stands at the site (same as the pre-existing finished-build row); fully visible when walking north of the site.

## Owner questions
- None blocking. Optional: if the owner ever wants the monastery-visit story beat (from the 2D notes), it would fit naturally as a no-cost celebration moment after the shelter is built — not built here, needs an owner yes because it adds a story element, not just a tier.

## Add to instinct
- None — no new spoken lines were added. The summit announcement reuses the existing 'charge' voice clip and the built sound; all new text is on-screen hints only.

---

# Phase 2G fragment — rug_cleaning «تنظيف السجاد / Rug Cleaning» — Siwa workshop (chapter 2)

## Design (written before coding)
Chapter 2 is a second workshop in Siwa Oasis, in the game's existing format: the same
courtyard job loop (ticket → five tools in any order → before/after slider), the same
`Job` grid mechanics, the same save shape. Chapter 1 (rugs 1–12, home courtyard) stays
byte-identical; six Siwa rugs are appended as ids 13–18 with `chapter: 2, siwa: true`.
Siwa identity comes from code-drawn art only: two new rug patterns (`palm`, `siwa`),
three new palettes, Siwan clients/notes, and a palm-shade dressing of the courtyard
(fronds, date clusters, spring pool) drawn once into the cached background. The shipped
rug_1–4 photos keep serving chapter 1 exactly as before; Siwa rugs always render
code-drawn so their patterns are actually visible. No new save fields: `normalizeSave`
already derives `unlocked` from stars over `LEVELS`, so finishing rug 12 opens rug 13
and old saves migrate untouched.

## Changes (own paths only)
- `game_src/rug_cleaning/src/logic.js` — appended 6 Siwa levels (ids 13–18) after the
  unchanged chapter-1 table; new `chapterOf(def)` + `CHAPTER2_FIRST_ID = 13` exports.
  Curve continues gently: dust 0.86→0.92 (rug 12: 0.85), strength 1.0, coffee 6,6,7,7,8,8,
  mud 5,5,5,6,6,6, parTime/parWater/reward continue the chapter-1 formulas (reward 306→468).
- `game_src/rug_cleaning/src/art.js` — palettes 8–10 appended (Siwa sand/teal, terracotta/
  turquoise, oasis teal/gold); new `palm` pattern (frond fans + date clusters) and `siwa`
  pattern (embroidery zigzags + sun disc) in `drawRug`; Siwa defs skip the shipped-photo
  path; `drawCourtyard(..., siwa)` adds sand wash, stone-ringed spring pool, palm fronds
  from both top corners and hanging dates (cached background only).
- `game_src/rug_cleaning/src/main.js` — level list grouped under chapter headers;
  `start()` sets `siwaMode` from `chapterOf(def)` and rebuilds the cached background;
  main menu resets it; Siwa tickets show a 🌴 «ورشة سيوة» badge.
- `game_src/rug_cleaning/src/i18n.js` — `ch1`, `ch2`, `ch2sub`, `inSiwa` strings (ar+en).
- `game_src/rug_cleaning/test/sim.test.js` — 5 new tests (below); the old "twelve rugs"
  test generalised to the full table.
- `assets/games/rug_cleaning/game.js` — rebuilt: **131.5 KB** (was 128.0 KB).
- `docs/REVIEW_rug_cleaning.md` — Phase 2G section appended.

## Content before → after
- Rugs: **12 → 18** (chapter 1: 12 courtyard rugs; chapter 2: 6 Siwa rugs).
- Patterns: 6 code patterns → **8** (+ `palm`, `siwa`); palettes 8 → **11**.
- Clients: 6 → **9** (+3 Siwan clients with oasis notes).
- One workshop setting → **two** (courtyard / palm-shade Siwa courtyard).

## Playtime before → after (method)
Coverage model: a child must cover the whole 144×92 rug with each tool — drag tools at
45 cells/s hand speed, beat as taps (area/πr² × 1.1 s, ×2 passes), scrub ×3 passes (the
test robot's loops), squeegee at 0.6 effective width, +20% pauses/wandering.
- Before: 12 rugs × ≈3.9 min = **≈46.4 min**.
- After: 18 rugs × ≈3.9 min = **≈69.6 min** (+50%).
- Honest note: the model is dirt-independent per rug, so the gain is exactly the six
  added rugs; the heavier Siwa stains (stain0 up to ≈2,921 vs rug 1's 303) will make a
  real child scrub longer than the model on chapter 2. No padding applied.

## Tests
`npm test` in game_src/rug_cleaning: **17/17 pass** (was 12/12).
- New: (1) FREEZE — every gameplay field of rugs 1–12 pinned verbatim; (2) chapter-2
  table: ids 13–18, siwa flags, patterns/palettes, gentle curve, unique seed combos;
  (3) old-save migration — finished chapter-1 save keeps all stars/coins/jobs and opens
  rug 13, a mid chapter-1 save keeps Siwa locked; (4) unlock chain 1→18 with no gaps,
  full campaign survives a save round-trip; (5) scripted robot campaign proof on rugs
  1, 12, 13, 18 (cleanliness > 0.88, stages READY). The pre-existing robot test now
  cleans all 18 rugs end-to-end.
- Kind rules: `starsFor` untouched (cleanliness only); no timers/lives added anywhere.

## Verify
- `npm run build` → game.js **131.5 KB** (≤200 KB budget).
- `cd ~/tools/recorder && node phase2g_verify.mjs rug_cleaning` → **PASS, 0 page errors**
  (real menu clicks, audio unlocked, 844×390 / 1024×768 / 1366×1024).
- Seeded captures (finished chapter-1 save seeded through the game's own
  `window.crStart` config.save, then real clicks: Play → rug 13 card → Accept):
  level list with both chapter headers, rug-13 ticket («١٣. سجادة نخيل سيوة 💰٣٠٦»),
  Siwa gameplay at all 3 sizes — palm-pattern rug under heavy oasis dirt, palm-frond
  shade and date clusters in the courtyard, full HUD, **0 page errors**. Eyeballed.
  Shots: `~/workspace/projects/audit/shots_phase2g/rug_cleaning_siwa_{levels,ticket}_1024x768.png`,
  `rug_cleaning_siwa_play_{844x390,1024x768,1366x1024}.png` plus the harness frames.

## NOT tested
- Real device / app WebView; sound by ear; full human playthrough of rugs 13–18;
  fps under 4× CPU slowdown (no per-frame work added — Siwa dressing is in the cached
  background, rebuilt only on resize/job start); English rendering of the new strings
  (added ar+en, Arabic verified visually); the spring pool sits partly behind the tool
  column in landscape — cosmetic, accepted.

## Owner questions
- None blocking. Optional taste call: Siwa rugs are code-drawn by design (the shipped
  rug photos cycle rug_1–4 and would have repeated chapter-1 looks); if the owner later
  wants bespoke Siwa rug photos, that is an art batch, not code.

## Add to instinct
None required — VoiceCoach lines are generic across rugs (go/trick/charge/win/lose) and
rug names are never spoken. Optional flavour lines if the owner wants a Siwa welcome:

| game | lang | file | text |
|---|---|---|---|
| rug_cleaning | ar | voice/ar/siwa_hi_1.mp3 | أهلًا بيك في ورشة سيوة! |
| rug_cleaning | en | voice/en/siwa_hi_1.mp3 | Welcome to the Siwa workshop! |
| rug_cleaning | ar | voice/ar/siwa_done_1.mp3 | سجاجيد الواحة بقت تلمع! |
| rug_cleaning | en | voice/en/siwa_done_1.mp3 | The oasis rugs are shining! |

(Not wired in code — the existing generic clips cover chapter 2; add only if recorded.)

## Commits (ai/moss-work, not pushed)
- `c137b3f9` — rug_cleaning: add Siwa workshop chapter 2 (rugs 13-18, palm/oasis patterns, palm-shade courtyard) — sources + tests.
- `6b5b0b97` — rug_cleaning: rebuild game.js for Siwa workshop + Phase 2G review notes — built game.js + REVIEW_rug_cleaning.md.

---

# Phase 2G fragment — viking_sling «مقلاع الفايكنج / Viking Slingshot» — Egypt fort pack

## Changes (own paths only)
- `game_src/viking_sling/src/levels.js` — appended 6 forts (levels 11–16, append-only; levels 1–10 untouched, hash-pinned in tests). Existing helpers/materials only.
- `game_src/viking_sling/src/main.js` — boss crown/red styling on the level map and the in-level pill now follow "fort has a boss goblin" instead of "is the last level" (level 10 keeps its crown, level 16 gains one); header comment updated to sixteen levels. No other behaviour change.
- `game_src/viking_sling/test/sim.test.js` — +6 tests (below).
- `assets/games/viking_sling/game.js` — rebuilt.
- `docs/REVIEW_viking_sling.md` — Phase 2G section appended.

## Levels before → after
- Before: **10 levels** (one campaign ending at the Goblin King boss).
- After: **16 levels**. New pack, in order:
  11. «حصن النيل / The Nile Fort» — two wood huts + an ice stack, 5 goblins, queue axe/axe/bomb/axe/axe.
  12. «خان الصحراء / Desert Caravanserai» — low stone wall, wood room + stone room (first pack helmet goblin), roof lookout; 5 goblins.
  13. «قلعة الإسكندرية / Alexandria Citadel» — 3-high stone wall, stone house, ice hut, wood hut; 6 goblins, giant joins the queue.
  14. «برج واحة سيوة / Siwa Oasis Tower» — two-storey wooden tower + stone hut + ice hut; 7 goblins.
  15. «بوابة الكرنك / The Karnak Gate» — stone gatehouse with a wooden upper floor and helmet guards + two side huts; 7 goblins.
  16. «حصن الفرعون / The Pharaoh's Fortress» — 4-high wall, big stone treasure hall with the boss on top, two side towers; 7 goblins incl. boss, queue of 7 (same economy as level 10).
- Goblin counts rise gently 5→5→6→7→7→7; every fort stays inside the existing playfield (max block x ≤ 33, camera FARX unchanged). Kind rules untouched: no timers, no lives; shot limits are exactly the queues above (never tightened — pack queues are as generous as the late old levels); stars still only from spare vikings (completion), never speed/par.

## Solvability proof (per fort)
- Winning shot sequences were found offline: levels 12–13 by the game's existing greedy robot; levels 11, 14, 15, 16 by a beam search (width 8, angle step 4°, powers 0.5/0.7/0.85/1.0, bomb/giant taps) because the greedy robot alone lost those (it wastes shots on low flat shots — a solver weakness, not a fort defect; stated plainly).
- Beam results: L11 won in 3 shots (2★), L14 in 3 (3★), L15 in 3 (3★), L16 in 2 (3★). L12/L13 robot wins in 2/3 shots (3★).
- The found sequences for **all 16 levels** are recorded in the test file; the physics is deterministic (fixed seed per level), so replaying a sequence is the proof. Tests replay each pack fort to a win within its queue, and play the scripted campaign 1→16 asserting the unlock chain at every step.

## Playtime before → after (method)
- Method (labelled model, same style as earlier phases): proven winning runs use 24 shots (old 10) + 16 shots (pack) = 40. Child pace ≈18 s per shot (aim, drag, flight, settle, cheer) + ≈20 s per level (intro, result card, map) → perfect run before ≈10.5 min, after ≈17.3 min; with a gentle ×1.6 retry factor ≈17 min → **≈28 min** of campaign. Sim-measured physics time of the winning replays: 132.8 s (old) + 120.9 s (pack).
- No fixed minute target was set for this item (a fort pack, not a tour); content grew +60% and modelled playtime +65%. Not padded: pack queues are 5–7 vikings, not inflated.

## Tests
- `npm test`: **15/15 pass** (was 9/9). New: (1) freeze — JSON hash of levels 1–10 equals the pre-pack value 1613141200 + name order; (2) pack structure — 16 levels, Egyptian names ar+en, only wood/stone/ice blocks, only g/h/boss goblins, only the four viking types, non-decreasing goblin counts, boss in both finales; (3) unlock chain — old-campaign save opens 11, each pack win opens the next, ends at 16; (4) old-save migration — a full 10-level save keeps every star/coin/upgrade exactly and migrates to unlocked 11; (5) per-fort solvability replay; (6) scripted campaign 1→16.
- The pre-existing 5-second stability test now covers all 16 forts (all stand still, no goblin falls). The pre-existing robot test still passes (≥7 wins incl. the last-level boss — now the Pharaoh).

## Build / verify
- `npm run build` green — **game.js 120,787 bytes** (was 117,691; ≤200 KB kept). No per-frame work added (levels are static data; boss check is once per menu render).
- `cd ~/tools/recorder && node phase2g_verify.mjs viking_sling` → **PASS, 0 page errors** (real menu clicks, audio unlocked, 844×390 / 1024×768 / 1366×1024 frames in `~/workspace/projects/audit/shots_phase2g/`).
- Seeded captures via own harness `~/tools/recorder/vs_pack_shots.mjs` (save with all 16 unlocked, real clicks through Levels): `viking_sling_pack_map_1024x768.png` (16 buttons, crowns on 10 AND 16, stars carried), `viking_sling_pack_l11_fort_1024x768.png`, `viking_sling_pack_l13_fort_1024x768.png`, `viking_sling_pack_l16_fort_1024x768.png` (boss + HP bar on the stone hall, side towers, 👑 pill) + play frames — all eyeballed clean, 0 page errors.

## NOT tested
- No real phone/WebView (headless SwiftShader only, as in prior phases); sound not listened to by a person.
- Pack forts were entered and rendered in the browser but not hand-played end-to-end there; full clears are the deterministic sim replays + robot/beam proofs.
- English level-name rendering of the pack not screenshotted (Arabic was; names are data in the same LEVELS table the pause card already renders bilingually).

## Owner questions
1. Scenery: the pack forts stand in the same green meadow with the shipped wood/stone/ice textures — no Nile water, desert sand, Alexandria sea or temple backdrop art exists in the game. Want dedicated code-drawn backdrops per pack fort (river bank / dunes / sea wall / palms / temple columns), or generated art plates? Until then the Egyptian identity is carried by the fort names and layouts only — stated plainly.
2. The greedy in-test robot could not clear forts 11/14/15/16 (beam search could, comfortably, in 2–3 shots). If a young child finds the Karnak Gate hard, the kind fix is +1 axe in its queue — not done unilaterally since its beam proof wins with half the queue spare.

## Add to instinct
- None — no new spoken lines. Level names are display text (level map numbers + pause-card names via the existing LEVELS table); all VoiceCoach events/clips are unchanged and fire identically on the new forts.

---

# Phase 2G fragment — temple_army («حرّاس الكرنك / Guardians of Karnak»)

Item: **2-floor Karnak + procession mode** (Batch F remainder, docs/AI_WORK_LOG_P2F.md).
Read first: docs/REVIEW_temple_army.md (incl. the Phase 2C/Batch E section — naming-only pass,
zero sim changes at that time) and the Phase 2E/2F remainder lists naming this exact item.

## What was added

### 1. Level 7 — «الكرنك من طابقين / Karnak: Two Floors» (2-floor Karnak)
**Design choice (and why):** the engine is a flat 2D grid — no z-levels, no elevation in
collision, crowd trail, camera or boss telegraphs. Building true stacked geometry would mean
rewriting all of those for one level. The smallest honest "2-floor" in this architecture is
**two stacked maps in one level def** (`floors: [ground, upper]`), joined by a staircase:

- New map char `T` = staircase (exactly one per floor; rendered as three gold-trimmed stone
  steps in `main.js`). `Run.tickStairs()`: stepping on `T` swaps the active floor — army,
  coins and run time carry over untouched; each floor is parsed once at run start
  (`floorLv`) and keeps its own gates/cages/hordes state. An arrival latch prevents an
  instant bounce back; the captain must step off before climbing again. Emits a `floor`
  event; the renderer rebuilds the stage, bursts stars and floats «⬆️ الطابق العلوي».
- Ground floor (13×20): start room → +12 cage of friends BEFORE the fork (kind path) →
  fork ×2/+8/÷2 → a gentle 25-crowd → +6 cage room → the grand staircase. **No exit
  downstairs** — the temple is only half done when you climb.
- Upper floor (13×20): arrival room → fork ×3/+15/−6 → +25 cage room → 40-crowd → exit.
- The test bot gained exactly one rule: when this floor offers no reachable target, path to
  the staircase (`bot.js`).

### 2. Level 8 — «موكب الحرّاس / Guardians Procession» (procession finale)
**Honest scope call:** a separate non-combat *mode* is disproportionate in this engine — the
crowd-follow system already is a march — so the procession is implemented as a **finale
level** flagged `procession: true`, and it sits at the end of the unlock chain (win 7 →
unlock 8). Wide festival avenue (15×22) to the Karnak gate: **no hordes, no traps, no saws,
no boss** (asserted by test), **every gate grows the crowd** (+6/×2/+10 then ×2/+15/×3),
cages are friends joining the parade (+6/+12), 8 celebration coins. It cannot be lost;
stars are for marchers collected, never speed.

### Kind rules
No fail timers, no lives, no harsh defeat added anywhere. Level 7's crowds use the game's
existing gentle clash/soft-retry, unchanged. Level 8 has no lose path at all. Negative
gates still floor the army at 1 (Batch E rule). No graphic content added — same tiny
cartoon warriors as before.

## Levels before → after
6 → **8** (append-only; ids/order/data of 1–6 unchanged, locked by an FNV fingerprint
freeze test; two pre-existing generic tests re-scoped — not weakened — to count S/E and
check solvability across both floor maps of a `floors` level).

## Playtime before → after (stated method)
Scripted best-gate bot (`playLevel` from src/bot.js, sim seconds at 1/30 steps, collects
optionals, deterministic):
- Campaign levels 1–6: **165.4 s** → levels 1–8: **207.1 s (+25 %)**.
- Level 7 alone: 25.7 s, 98 survivors, 3★. Level 8 alone: 16.0 s, 102 marchers, 3★.
This is bot time, not child time; a child exploring both floors takes minutes. The old
Batch E plan figure of a ≈35 min campaign is **not** met by this item and is not claimed.

## Tests
`npm test` **26/26** (baseline 19/19), +7 Phase 2G tests:
freeze fingerprint of the original six levels; 2-floor structure (2 floors, one staircase
each, no ground-floor exit, exit upstairs); staircase carry-over + no-bounce; scripted bot
completion of level 7 ending on floor 1 with a `floor` event seen; procession hazard-free +
all-growing + bot completion with a grown crowd; full first→last campaign unlock chain
(each win unlocks exactly the next level, finale included); old-save migration (6-entry
stars/best arrays padded, progress/coins/upgrades kept, finished old campaign unlocks
level 7 only).

## Build / performance
`npm run build` green. Built `assets/games/temple_army/game.js`: 152,022 → **156,072 bytes**
(+4,050; cap ≤200 KB respected). No per-frame rebuilds/allocations added: both floors parse
once per run; the staircase is one tile lookup per tick; the stage rebuild happens only on
the `floor` event.

## Verify
`cd ~/tools/recorder && node phase2g_verify.mjs temple_army` → **PASS, 0 page errors**
(real menu clicks, audio unlocked; frames at 844×390, 1024×768, 1366×1024).
Seeded captures (real clicks LEVELS → card, in-game bot playing, `audit/shots_phase2g/`):
- `temple_army_karnak2f_ground_b.png` — ground floor: captain + crowd, fork and cage room.
- `temple_army_karnak2f_upper_arrival.png` — upper floor: army of 28 just up the gold steps
  (star burst still visible), facing the ×3/+15/−6 fork, +25 cage room top-right.
- `temple_army_karnak2f_upper_exit.png` — upper floor: grown crowd of 98 near the exit.
- `temple_army_procession_mid.png` — procession avenue, all-green growing gates, friend
  cages in the alcoves.
All eyeballed. Note: under SwiftShader the browser bot runs far slower than real time, so
the upper-floor frames come from polling one continuous real run (coin counter 0→8 across
both floors) — no teleporting or state injection was used.

## Add to instinct
None. No new voice lines: the existing event-based VoiceCoach clips (charge/win/lose/…)
cover both new levels; the floor-change and procession moments reuse `open`/`win` sounds
and on-screen Arabic floats. (If the owner later wants a dedicated "procession" cheer line,
it would be one Puck line — not requested now, no voices generated.)

## Owner questions
1. The Dart registry display names (lib/, not touched per rules) still list the old level
   count expectations if any — levels 7–8 show their names from the game's own i18n; flag
   if the registry needs the two new names added on the Flutter side.
2. Is a *reusable* procession mode (selectable from the menu for any temple) wanted later?
   Delivered here as a finale level by design; a true mode is a bigger menu/state change.

## Honest gaps
- "2 floors" = two stacked maps joined by a walk-on staircase tile, not visible stacked
  3D storeys; no climbing animation (star burst + float text mark the transition).
- Procession is a finale level, not a mode toggle (see owner question 2).
- Campaign bot playtime +25 % only; the ≈35 min plan figure is not reached by this item.

---

---

## PHASE 2G SUMMARY — Batch G long tail, third chunk (2026-11-27)

All ten items were delivered, each with npm test green (with new
regression tests), npm run build green, the real click-flow verify
PASS at 3 sizes with 0 page errors, frames eyeballed, a scripted
first→last campaign proof, a REVIEW section and small commits on
ai/moss-work (29 commits).

### Add to instinct (new, from this phase)
- castaway_raft: 24 logbook-fact lines (12 stops × ar/en, narrator,
  voice/<lang>/fact<stop>_1.mp3) — table in the castaway_raft
  section. Facts are screen-only until clips land; playback wiring is
  a small follow-up then (ocean_defense pattern).
- sky_jumper: 18 lines (zone celebrations for the 5 new zones +
  kites/clouds/balloons + passport-full, ar/en,
  voice/<lang>/zone<Id>_1.mp3) — table in the sky_jumper section.
  Until they land, zone crossings reuse the existing `win` clip.
- hot_spring: 4 optional lines (bir_hi / bir_done, ar/en) — table in
  the hot_spring section; the game currently reuses `go`/`win`.
- rug_cleaning: 4 optional Siwa flavour lines (siwa_hi / siwa_done,
  ar/en) — table in the rug_cleaning section; not wired, generic
  VoiceCoach clips cover chapter 2.
- No other game in this phase requested new lines (air_race,
  gem_quarry, moto_race, viking_sling, temple_army, winter_camp added
  display-only text or reused existing event clips).

### Owner questions consolidated (work is NOT blocked on any of these)
1. hot_spring: the ≈30 min plan target lands at ≈28 min under the ×3
   child model (≈20 min at ×2.2) — accept, or lengthen Bir Sigam's
   last lantern stage 66 → 72 guests (one line)? Also: Bir reuses the
   tea-house building/effect; a date-grove reskin is a possible later
   taste pass.
2. temple_army: the ≈35 min campaign plan figure is not met by this
   item (bot campaign 165 s → 207 s) and is not claimed — more levels
   would be a further batch. Also: is a reusable menu-selectable
   procession MODE wanted later (delivered as a finale level by
   design)? And Dart registry names for the 2 new levels (lib-side).
3. sky_jumper: accept the 3.4 gap cap above height 240 (below it,
   generation is byte-identical), or raise to 3.6 (still under the
   ≈3.8 jump apex)? Dedicated art plates for any of the 5 new zones
   (all code-drawn now)? Zone names as chosen — any renames?
4. air_race: the 4 southern stops reuse same-world panoramas; bespoke
   Luxor/Aswan/Abu Simbel/Hurghada paintings would each be a one-line
   `pano` swap and would give the postcards their real pictures.
5. castaway_raft: dedicated drawn plates for the 4 Aswan islands
   (code-drawn plates reused now)? Dart-side display names for stops
   9–12 (lib-side).
6. gem_quarry: a fully distinct underground-gallery Tura scene layout
   would be a bigger art step if wanted (Tura currently reuses Aswan
   geometry with the limestone palette).
7. viking_sling: pack forts reuse the meadow backdrop/shipped
   textures — dedicated code-drawn backdrops or generated plates for
   the Nile/desert/sea/temple forts? If Karnak Gate proves hard for a
   child, the kind fix is +1 axe in its queue (the beam proof wins
   with half the queue spare, so it was not done unilaterally).
8. winter_camp: the neighbouring Batch F items (second camp site —
   Sinai coast / White Desert — and the monastery-visit story beat)
   remain unbuilt; the monastery beat adds a story element and needs
   an owner yes.
9. moto_race: two taste calls — the gentler rematch boost (+1.2 m/s /
   +0.03 skill; raisable for older kids) and, in the 3D-fallback path
   only, the helmet taking the livery accent while HUD dots use the
   paint colour (invisible in the shipped billboard path).
10. rug_cleaning: bespoke Siwa rug photos would be an art batch;
    code-drawn was deliberate so chapter 2 doesn't repeat chapter-1
    photo looks.

### Batch F/G remainder (NOT done in this phase)
From the P2F enumeration, still open: samurai 9-stage temple
campaign; squad_shooter crew album; archer_bridge 3 bridges;
dino_grow 6 fossil sites; hamster_warrior chapter art pass (needs
owner art step); fashion_queen Egyptian wardrobe + style passport;
girls_world door second layers; ball_scoop 30-stop tour card;
summit_rush 3 peaks + base camp; splash_race stamp album;
pearl_divers zone ladder + pearl album; happy_farm seasons;
creator_tycoon second ladder; chomp_maze real layouts ×8 day/night;
frost_coil 24 levels + new piece types; marble_dozer districts +
sandbox; pin_puzzle 24 levels/chapters; hungry_frog 9 ponds + pond
album; barrel_knights night cups + parade mode; alien_sky rounds
7–12 Grand Tour; fizz_runner Grand Tour run; rhino_summit summit
journal; cloud_dash authored set-pieces + endless expedition;
deep_sea rebalance/more stops (owner decision, P2F question 1);
ice_dragon 12-hunt expansion (owner scheduling, P2F question 2);
nutmeg_rush trick book (needs the per-trick persistence decision);
dune_titans rally-diary map; card_battle duel-5 balance watch.

### Process notes
- The moto_race worker ended prematurely without a report, leaving a
  complete-but-uncommitted implementation in the working tree. A
  finisher worker audited it line-by-line, kept the design, and made
  two fixes: the rematch rival boost was retuned (+2 → +1.2 m/s,
  +0.05 → +0.03 skill) after the draft made the round-5 rematch
  un-podium-able for the skilled robot on all seeds, and a flex-wrap
  fix for the overflowing livery row. All moto_race deliverables
  (tests, verify, REVIEW, fragment) were completed by the finisher.
- One staging race: castaway_raft's REVIEW commit (107aa4b8) also
  swept in gem_quarry's already-staged sim.js + test file. Content
  verified complete and correct at HEAD (gem_quarry tests 14/14);
  only the commit-message attribution for those two files is off.
  History was not rewritten (no force-push; other workstreams share
  the branch) — same handling as the Phase 2F incident.
- The branch carries concurrent work from other workstreams
  (religious-stories batches, book_stories, voice-clip installs);
  this phase's manifests were therefore built from this phase's own
  commit list, not a range diff.

### Honest gaps for the whole phase
- All verification is headless (SwiftShader) — fps numbers are not
  device numbers; nothing was tested on a real phone/WebView, and no
  sound was listened to by a person.
- Playtime figures are robot/sim measurements or labelled models,
  each stated per game; no child playtesting exists here. Two games
  honestly miss their plan targets under their models (hot_spring
  ≈28 vs ≈30 min; temple_army vs the ≈35 min campaign figure) —
  both flagged with the decision that would close the gap, and no
  content was padded to fake the numbers.
- sky_jumper found a real reachability wall (uncapped gaps above
  height 240 exceeded the jump apex) and capped gaps at 3.4 in the
  new territory only; generation below 240 is byte-identical.
- viking_sling's pack solvability rests partly on an offline beam
  search: the game's greedy robot alone loses 4 of the 6 new forts.
  The forts are proven winnable with recorded shot sequences, but a
  stronger in-game robot was not built.
- Every built game.js in this phase is ≤ ~170 KB (moto_race), inside
  the ≤200 KB target; no pre-existing overages were grown.
