# Review: Dino Grow (ديناصور صغير يكبر) against the owner's original video (brief #26)

Video: Recordings\20261118-2136-28.7504658.mp4 (139 s, portrait), checked with contact sheets.

## What the original does
- Near top-down 3D camera, far enough to see a dozen creatures; a small baby raptor with a plain outlined power number above it; every creature shows its number (green/white = edible, red with "!" = bigger, run).
- HUD: leaf level badge; orange power pill (egg icon, claw after evolving) plus a white counter; pause; a thin progress bar with a red goal pill (37); "BEAT THE ALPHA 36"; big teal POUNCE button (claw, cooldown arc, label under it).
- Level title ("FERN HOLLOW - Eat green, run from red!"), hint capsules ("TAP POUNCE TO LEAP!", "GROW TO EVOLVE!", "RED IS BIGGER - RUN!"), floating +N, "EVOLVED! CREST HUNTER", floating joystick with "DRAG TO MOVE".
- The level goal is the ALPHA: a boss bar (name + power) appears, an edge arrow points to it, eating it shows "DEFEATED!". Level 2 "Mirefen Swamp" (start power 40, "Lure the divers into the mud!") ends with the flying "Gale-wing 360" boss; swamp has mud, giant ribs.

## Differences found (before)
1. Camera too close: the baby filled the screen, the world looked empty.
2. Numbers were big coloured pills; HUD was text pills (power, goal 2/32), orange round POUNCE button with a dino.
3. Levels 1 and 2 ended when power reached a number, no alpha, no boss bar, no arrow; level names generic; level 1 started at 2, swamp at 14.
4. Evolution was a hint line, no EVOLVED banner or name "Crest Hunter".

## Changed
- `src/sim.js`: camera zoom starts farther (`zoomFor` 20 + 9 ln(1+P/10), still monotonic); level 1 "Fern Hollow" start 3, alpha "Snapjaw Alpha" 36 (spawns at power 20, hunts you while stronger, flees when weaker, eating it wins); level 2 "Mirefen Swamp" start 40, "Marsh Fang Alpha" 80 (spawns at 55); `alpha` / `alphaDown` events; stage 2 renamed Crest Hunter; level subtitles. Volcano boss unchanged.
- `src/main.js`: steeper, farther camera; outlined plain numbers (red ones with "!"); new HUD (level badge, orange power pill with egg/claw, eaten counter, pause, progress bar + goal pill, "BEAT THE ALPHA 36", alpha bar green/red, edge arrow, teal POUNCE with cooldown number); level title, "DRAG TO MOVE", EVOLVED! / DEFEATED! banners.
- Tests: updated robot (no stuck in corners), two new alpha tests; all pass. Browser check (headless Chrome 390x780): menu, level 1 HUD, camera, numbers, pounce cooldown; no script errors (WebGL context loss only in the software renderer).

## Still different
- No flying divers / mud pools in the swamp, no Gale-wing boss (level 2 ends with a ground alpha; scale 360 not used). No giant ribs or leafy ground texture; the jungle floor is flatter than the original.
- Pack of small purple raptors swarming is not specific; creature models are code-drawn shapes.
- Eaten counter is my reading of the original's second white pill. Alpha bar was not re-checked in the browser (HUD logic covered only by sim tests). Sound not heard; no real phone.

## Batch E — Egypt identity: «سبينو الصغير / Little Spino» (2026-11-27)

The game is now Egypt's own dinosaur story: the hero is a baby **Spinosaurus** (found in the Bahariya Oasis), growing up across real fossil places.

**Renames (AR + EN, display only — ids, powers, sizes, behaviour untouched)**
- Title: ديناصور صغير يكبر / Dino Grow → **سبينو الصغير / Little Spino** (menu, `<title>`, comments).
- Levels: Fern Hollow → **Bahariya Oasis / واحة البحرية** ("هنا لقوا عظام سبينو من زمان!" / "Spino bones were found here long ago!"); Mirefen Swamp → **Wadi El Hitan / وادي الحيتان** ("Ancient whales lived in an old sea here!"); Volcano Valley → **Black Desert / الصحراء السوداء** ("Black hills from old volcanoes!"). The three harder return visits follow the same places: Deep Bahariya Oasis, Deep Wadi El Hitan, Black Desert Peak.
- Evolution stages: Baby Raptor → **Hatchling Spino / صغير سبينو**; Raptor → **Brave Spino / سبينو الشجاع**; Crest Hunter → **Spino Hunter / سبينو الصيّاد**; Giant → **Spinosaurus / سبينوسورس**. Thresholds (0/10/32/70) unchanged.
- Alphas (powers identical): Snapjaw Alpha 36 → **Bahariya Fang / ناب البحرية**; Marsh Fang Alpha 80 → **Whale Valley Fang / ناب وادي الحيتان**. The Black Desert boss was unnamed in code (power 100) and stays so.

**Hero model (`src/main.js`)** — `makeBiped` gained two cheap options used only by `PLAYER_LOOK`: `snout` (1.3→1.45 by stage) stretches the muzzle/jaw for the long Spinosaurus snout, and `sailRound` adds the signature sail as **one rounded plate** (a squashed sphere) built once with the model — no per-frame work. `sailK` grows it per stage: 0.45 → 0.7 → 1.0 → 1.3 (measured sail scaleY 0.675 as a baby vs 1.95 at the final stage). The hero's old back-spikes were dropped where the sail now sits; every other creature model is unchanged.

**Real Spinosaurus facts (text only, AR + EN)** — one per stage, stored on `STAGES[].fact`: (baby) Spinosaurus lived in Egypt long ago; (brave) it was bigger than T. rex; (hunter) it loved water and ate fish; (Spinosaurus) "Scientists think its sail helped it stay cool and show off" — hedged as العلماء فاكرين…. The fact for the new stage rides the EVOLVED! banner line under the stage name, and the end card gained a one-line "🦖 From the Spino album: …" with the fact of the stage the player finished at. No new screens, no voice lines generated (spoken versions would need owner clips — listed in the worker report).

**Palette (existing `LOOK` constants only)** — Bahariya: oasis green ground with sand patches; Wadi El Hitan: sandy whale-bone ground (0xc2a061) with the existing alternating teal wetland-pool patches; Black Desert: darker volcanic ground/patch (0x2e2426 / 0x1e1618). Level-select cards and icons recoloured to match (🐋 for the whale valley). No new art files.

**Tests** — baseline 12/12 → **13/13** (`npm test`): one new test pins the three place names (AR+EN), the four Spinosaurus stage names, a fact on every stage (incl. the "Scientists think" hedge), and the unchanged alpha/boss powers (36/80/100). `npm run build` clean; built game.js 170.4 KB (under the 200 KB budget).

**Click-flow verify** — own script `~/tools/recorder/phase2cE_dino_grow.mjs` (pattern copied from `phase2c_verify.mjs`, shared harness untouched): standalone page, real PLAY button clicked with the audio context confirmed `running` after the gesture, **9/9 checks passed, zero page errors**. Frames at 844×390, 1024×768, 1366×1024 in `~/workspace/projects/audit/shots_phase2c/dino_grow_*.png` were eyeballed: Bahariya title card + fossil subtitle show, oasis green with sand patches reads clearly, the baby hero carries a small yellow sail ridge along its back, HUD/«اهزم الزعيم ٣٦» intact.

**Honest gaps**
- At stage 0 the sail is deliberately a small baby ridge (sailK 0.45) — visible as a yellow fin stripe from the top-down camera, unmistakable from stage 2 on; if the owner wants it bolder at hatching, raise sailK on stage 0 only.
- Wadi El Hitan's scenery still uses the swamp's dead trees/reeds on the new sandy ground (palette-level re-anchor only, per batch scope); whale-bone props are a Batch F art item, as is the plan's 6-fossil-site expansion (Siwa, Dakhla, Red Sea hills).
- Facts are text-only; no spoken versions exist yet (owner voice batch). The evolution album is a single end-card line, not a collection screen (Batch F scope).
- Sound not heard (headless); no real phone/WebView check.

## Phase 2H — Fossil sites expansion: six distinct fossil places (2026-11-27)

The Batch F remainder for this game ("6 fossil sites") is closed. The campaign had **3 distinct fossil places across 6 levels** (Bahariya Oasis, Wadi El Hitan, Black Desert, each with a harder return visit). It now has **6 distinct places across 9 levels** — three new sites appended, append-only, existing levels frozen:

| # | Site | Mechanic | Start → goal | Notes |
|---|---|---|---|---|
| 7 | **Siwa Oasis / واحة سيوة** | Alpha hunt — new alpha **Siwa Fang / ناب سيوة** (alphaSpino, power 145, summoned at 100) | 75 → 146, par 280, half 40 | Salt-lake world: oasis green with teal salt-lake patches; lake prey mix (mud bugs, frogs, gators, swamp rex, wild spino) |
| 8 | **Dakhla Oasis / واحة الداخلة** | Boss, power 175, 4 bites | 85 → 170, par 310, half 42 | Real Mansourasaurus country — the subtitle teaches it: «هنا لقوا ديناصور المنصوراصورس!» |
| 9 | **Red Sea Hills / تلال البحر الأحمر** | Boss finale, power 200, 5 bites | 100 → 195, par 350, half 44 | Warm rocky hills at golden hour, code-drawn rocks/scrub — deliberately **no lava glow** (that stays the Black Desert's identity) |

- **Gentle continuation, existing mechanics only.** Starts/goals/pars/world sizes rise monotonically from Black Desert Peak (70 → 130); the only new data is one alpha species (`alphaSpino`, reusing the existing `spino` look) and three level rows built from existing species, the existing alpha-hunt and the existing boss. No new mechanics, no timers, no lives, no fail states; stars still come only from the existing completion formula.
- **Dressing (`src/main.js`)** — three new `LOOK` palettes (siwa/dakhla/redsea); scenery branches extended for the new ids only (oasis decor for Siwa/Dakhla, rocky no-glow decor + warm border hills for Red Sea); level-select icon/gradient arrays extended to 9 cards (🏝️ Siwa, 🦕 Dakhla, ⛰️ Red Sea Hills) — without this the map screen would have crashed on the new cards. No per-frame work added: all of it is in the one-time merged scenery build.
- **Saves migrate for free.** `normalizeSave` was already length-generic; a finished six-level save keeps every star/best and opens Siwa immediately (frontier rule), with Dakhla and Red Sea Hills locked behind it — pinned by test and visible in the seeded map capture.
- **Tests** — 13/13 → **17/17** (`npm test`): a freeze test pins the original six levels' structure verbatim (ids, starts, goals, pars, halves, alpha/boss, full species tables) plus the original alpha powers; a structure test pins the three new sites (names AR+EN, subtitles, rising curve, existing-mechanics-only, winnable prey ladder); a scripted campaign test robot-plays levels 1→9 in order asserting the unlock frontier at every step; an old-save migration test. The pre-existing robot test now completes all 9 levels (normal + easy, seeds 1–3), and one pre-existing save assertion was updated for the new totals (stars array 9, damaged-save clamp 9). Two tuning fixes during development, caught by the new structure test: Siwa's start/world were first set *below* Black Desert Peak's — raised to 75 / half 40 so the curve never steps backwards.
- **Playtime (honest method)** — the test-suite robot, seeds 1–3, summed per campaign pass: **248 s → 312 s robot (+26%)**; the new sites contribute ≈14 s (Siwa) / ≈23 s (Dakhla) / ≈27 s (Red Sea) per robot pass. At a labelled child-pace model of robot ×3 that is ≈12.4 → ≈15.6 min per full pass. The plan row's "≈25 min" is **not** claimed: it would need replays/albums on top of a single pass, and no padding was added to chase it.
- **Build** — `npm run build` clean; built game.js **177,646 B** (was 174,481 B), inside the ≤200 KB budget.
- **Verify** — `node phase2h_verify.mjs dino_grow` → **PASS, 0 page errors**, frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/`. Seeded captures (own script `~/tools/recorder/phase2h_dino_sites.mjs`, 0 page errors): the 9-card level map with a finished-six save (Siwa open, Dakhla/Red Sea locked, stars intact), Siwa in play (title card + ancient-sea subtitle, teal salt lakes, «اهزم الزعيم ١٤٥» / goal ١٤٦), Dakhla in play (boss bar ١٧٥ with 4 hearts, Mansourasaurus subtitle), Red Sea Hills in play (boss bar ٢٠٠ with 5 hearts, warm rocky ground, no lava). All eyeballed.
- **Voices** — no clips generated. The three new site subtitle lines are screen text today (like the existing sites' subtitles); if the owner wants them spoken, they are listed in the Phase 2H worker fragment's "Add to instinct" — the older Spinosaurus stage-fact lines from Phase 2C are **not** re-listed (they already exist on that list).

**Honest gaps**
- New sites reuse existing species models and the oasis/boss scenery systems with new palettes — no bespoke Siwa salt-lake or Dakhla fossil-bed art (code-drawn dressing per batch rules).
- New levels proven by the robot + campaign tests and spot-entered in the browser; not hand-played end-to-end, no real phone/WebView, sound not heard.
- The menu PLAY button still starts at `min(unlocked − 1, 2)` (pre-existing behaviour, untouched): a player whose frontier is Siwa reaches it via the LEVELS map, not PLAY.

## Director Protocol — Certification (2026-11-28, finisher)

### Inherited-state audit (finisher, before trusting anything)
- Two inherited fix commits verified by diff:
  - `5b92c52c` — levels 4–6 (`jungle2`/`swamp2`/`volcano2`) got their own `look` ids in `src/sim.js`; the only other change is a new unit test pinning a unique look per level. The Phase 2H freeze test still passes **unmodified** — the freeze pins id/start/goal/par/half/alpha/boss/species, and `look` is presentation, so the gameplay freeze is intact.
  - `5ff74d2e` — new `LOOK` palettes + family-correct `buildScenery` dressing in `src/main.js` (return visits previously fell through to the volcano branch: lava pools on the oasis/whale valley), whale ribcages in both Wadi visits (2 in L2, 4 bigger in L5), level-card recolours, and the `audio.setMode` tune-table fix (below). Built `game.js` 178,936 B ≤ 200 KB budget.
  - **Music bug confirmed real and fixed:** `setMode` indexed a 3-entry family table by level, so levels 4–9 (index 3–8) got `undefined` → `setTune(undefined)` → **no music at all**. The table is now 9 entries (return visits keep their place's family; Siwa = swamp/water tune, Dakhla = jungle/oasis tune, Red Sea = volcano tune). Verified instrumentally in cycle frames runs: `sound.tune` non-null on all 9 levels (see cycles).
- Banked frames audit (`~/workspace/projects/audit/protocol_frames/dino_grow/`):
  - **Cycle 1 frames are PRE-fix** (file timestamps 2026-11-27 23:14 UTC, fix commits 2026-11-28 01:18 UTC) — they show the old shared backgrounds and do **not** count toward any round on the final build.
  - **Cycle 2 is on the final build and complete**: 108 level frames (9 levels × start/mid/end × 844×390, 1024×768, 1366×1024, 390×844) + flow map frame, `results_A/B/C` all present, **0 page errors** in every phase.
  - **Cycle 3 was interrupted** by the runtime restart that killed the original worker: only 3 frames, no results — discarded and re-run from scratch by the finisher.
- Finisher re-verified on the current tree: `npm test` **18/18 pass** (incl. the unmodified Phase 2H freeze test, the scripted 1→9 campaign, old-save migration, and the distinct-look test), `npm run build` clean, built `game.js` 178,936 B — byte-size identical to the inherited commit's build.

### Level table (all 9 levels)

| # | Level (AR / EN) | Design / mechanic | Background (own LOOK, code-drawn) | Difficulty | Elements |
|---|---|---|---|---|---|
| 1 | واحة البحرية / Bahariya Oasis | Alpha hunt: grow 3 → 37, eat Bahariya Fang (alphaRaptor 36, summoned at power 20) | `jungle` — bright oasis green, sand patches, palm trees/rocks (14 obst.) | Start 3, goal 37, par 100, world half 28 — gentlest | beetle/egg/compy/dodo/stegoBaby/trike/raptorRed/rexJr |
| 2 | وادي الحيتان / Wadi El Hitan | Alpha hunt: 40 → 81, Whale Valley Fang (alphaGator 80, summoned at 55) | `swamp` — sandy whale-bone ground, teal wetland pools, stumps, **2 whale ribcages** | Start 40, goal 81, par 140, half 32 | mudbug/frog/swampEgg/gator/ankylo/calf/swampRex |
| 3 | الصحراء السوداء / Black Desert | Boss fight: boss 100, 3 bites, goal 100 | `volcano` — dark volcanic ground, lava-glow pools, rock pillars | Start 56, par 220, half 36 | emberbug/lavaEgg/lizard/ankyloRed/trikeRed/spino/rex |
| 4 | قلب واحة البحرية / Deep Bahariya Oasis | Alpha hunt, return visit: 6 → 55, Bahariya Fang 36 (summoned at 30), denser rivals | `jungle2` — **golden hour**: amber sky, deeper green, golden sand patches + golden dry grass — NOT L1's look | Start 6, goal 55, par 130, half 32 | L1 mix, more trike/raptorRed/rexJr |
| 5 | وادي الحيتان العميق / Deep Wadi El Hitan | Alpha hunt, return visit: 50 → 105, Whale Valley Fang 80 (summoned at 70) | `swamp2` — **dusk**: dusky teal sky, darker wet sand, bigger teal pools (×1.3), **4 bigger whale ribcages** — NOT L2's look | Start 50, goal 105, par 170, half 36 | L2 mix, more gator/ankylo/swampRex |
| 6 | قمة الصحراء السوداء / Black Desert Peak | Boss fight, return visit: boss 140, 4 bites, goal 130 | `volcano2` — **night**: near-black violet sky/ground, denser lava glow carries the scene — NOT L3's look | Start 70, par 260, half 40 | L3 mix, more trikeRed/spino/rex |
| 7 | واحة سيوة / Siwa Oasis | Alpha hunt: 75 → 146, Siwa Fang (alphaSpino 145, summoned at 100) | `siwa` — palm-green oasis, **teal salt-lake patches** | Start 75, goal 146, par 280, half 40 | lake mix: mudbug/frog/swampEgg/compy/gator/ankylo/calf/swampRex/spino |
| 8 | واحة الداخلة / Dakhla Oasis | Boss fight: boss 175, 4 bites, goal 170 | `dakhla` — greener oasis fields, sand patches | Start 85, par 310, half 42 | beetle/egg/compy/trike/raptorRed/rexJr/trikeRed/spino/rex |
| 9 | تلال البحر الأحمر / Red Sea Hills | Boss finale: boss 200, 5 bites, goal 195 | `redsea` — warm rocky golden-hour hills, rocks/scrub, deliberately **no lava glow** (pale warm sky) | Start 100, par 350, half 44 | emberbug/lavaEgg/lizard/swampEgg/ankyloRed/trikeRed/spino/rex |

Difficulty curve is monotonic (start/goal/par/world all rise; pinned by tests). Kind rules throughout: no timers, lives or fail states; a stronger creature only bumps (small power cost, never below the level start floor); stars only from the existing completion formula. Easy mode completes all levels (test).

### Background-differentiation verdict
- **All 9 levels read clearly different — ✅.** Evidence: cycle-2 contact sheets (starts at all 4 sizes + mid/end sheet) eyeballed by the finisher, plus pixel analysis (`protocol_dino_analyze.py`, median ground/sky strips of start frames at 1024×768): every pair of levels differs — smallest ground distance is L5↔L9 at 16.0 RGB units but their skies differ by 183.6; the three return-visit pairs differ strongly: **L1↔L4 ground 52.8 / sky 137.2** (bright midday green → golden-hour deeper green + amber sky), **L2↔L5 ground 73.0** (pale sand → dusk brown, bigger teal pools, more ribcages), **L3↔L6 ground 34.5 / sky 18.4** plus the night palette is visibly near-black with lava glow dominant in the frames. L7↔L8 (both green oases) differ by ground 35.4 and by dressing: Siwa's patches are teal salt lakes, Dakhla's are sand.
- No game-code fix was needed by the finisher: the inherited presentation fixes hold up in frames. The clean-round count was therefore NOT restarted for game code. (Finisher changes were harness-only, in `~/tools/recorder/protocol_dino_grow.mjs`: the inherited Phase-A drag test dragged at y=520 on an 844×**390** viewport — outside the page, so `dragMoved` could never pass; the drag now happens inside the viewport. The voice-pickup check now polls for the mp3 request instead of one fixed 800 ms wait, and Phase B now records per-level `sound.tune`/`bed` as music evidence. Puppeteer `protocolTimeout` raised to 600 s after CDP timeouts under VM load ~40–50.)

### Cycles
- **Cycle 1 (inherited, PRE-fix build) — ❌ does not count.** Frames show L4–L6 sharing L1–L3 backgrounds pixel-for-pixel (that is what the fix commits repaired). Flow (final run): keyboard ❌ (false), drag ❌ (false — later proven a harness artifact, see above), voice pickup ✅, everything else ✅, 0 page errors. fps 0.1–0.5 (environment, see fps note).
- **Cycle 2 (inherited, final build) — ❌ not clean, but no game fault found.** Frames: 108/108, 0 page errors, all eyeballed (finisher re-eyeballed the contact sheets + pixel analysis above) ✅. Flow: boot/menu/PLAY/audio-ctx running ✅, keyboard ✅, touch pounce ✅, ate prey ✅, gentle bump ✅ (hits 1, mode stays play, power floored), pause/resume/restart/home ✅, level 1 completed ✅, replay ✅, next level ✅, save posted + persistence after reload ✅ (card 1 ★★★, card 2 unlocked, card 3 locked). Two ❌s: drag ❌ and voice-pickup ❌ — both later shown to be harness artifacts (drag coordinates outside the viewport; pickup request raced the fixed wait — in cycle 2 only `ar/near_1.mp3` had been requested at snapshot time). fps phase completed, 0 page errors (values environment-invalid, see below).
- **Cycle 3 (finisher, final build, fixed harness) — ✅ CLEAN (flow + frames), fps environment-blocked (see below).** Phase A: every check passed — boot, menu buttons, real PLAY click (audio ctx `running` from first touch), keyboard ✅, drag ✅, touch pounce ✅, ate prey ✅, voice requests `ar/bump_1.mp3` + `ar/pickup_1.mp3` (event-matched) ✅, gentle bump ✅ (hits 2, mode stays `play`, power floored at start 3→4), pause/resume/restart/home ✅, level 1 completed via the alpha hunt ✅ (end card ★★★), replay ✅, next level ✅, save posted (`unlocked 2, stars [3,0,…]`) and **persistence after full reload** ✅ (card 1 ★★★, card 2 unlocked, card 3 locked), **0 page errors**. Phase B: **108/108 frames**, 0 page errors; contact sheets eyeballed — all 9 backgrounds distinct (pixel distances match cycle 2: L1↔L4 ground 52.8, L2↔L5 73.0, L3↔L6 34.5), title cards readable at 844×390, HUD/pounce inside the frame at all sizes incl. portrait. Music evidence (Phase B probe): audio ctx `running` on all 9 levels, ambience **bed follows the fixed 9-level family table** (L1 wind, L2 waves, L3 wind, L4 wind, L5 waves, L6 wind, L7 waves, L8 wind, L9 wind) — pre-fix, L5/L7 would have wrongly been `wind` and the synth tune `undefined`; `sound.tune` reads null on all levels because `attachMusic`'s real `music.mp3` song deliberately replaces the synth tune once loaded (cozy_kit/sample_hook.js) — a probe artifact, not silence.
- **fps under 4× CPU throttle (CDP) — environment-blocked, NOT a game measurement.** All three cycles measured 0.1–0.6 fps with only 2–4 rAF frames per 5 s window, while the shared VM ran at load average 20–58 (1.5 shared CPUs, dozens of parallel agents' Chrome instances) and SwiftShader software rendering; even unthrottled phases crawled (single screenshots took up to 90 s). The numbers measure VM starvation, not the game. A supplementary cost probe (`~/tools/recorder/protocol_dino_perfprobe.mjs`: per-level manual-render ms + sim-step ms + draw calls) was written to isolate the game's own CPU cost; its first run was killed by a runtime restart and is being re-run. The renderer adds no per-frame rebuilds (scenery is one merged build; the inherited commits changed no per-frame code), and the robot completes all 9 levels in the unit suite. Honest status: fps-at-4× stays in «غير مؤكد» until measured on an uncontended machine or a real device.
- **Cycle 4 (finisher, final build, from scratch) — ✅ CLEAN.** Phase A: every check passed again (keyboard ✅, drag ✅, touch pounce ✅, ate prey ✅, voice `ar/pickup_1.mp3` ✅, gentle bump ✅, pause/resume/restart/home ✅, level 1 completed twice ✅, next level ✅, save posted and persistence after reload ✅, **0 page errors**). Phase B: **108/108 frames**, 0 page errors; contact sheets eyeballed (starts at 1024×768 and portrait 390×844 — HUD and pounce button inside the frame everywhere, backgrounds distinct; pixel pairs match cycles 2–3). Music probe (now including the song state): **`song: true` on all 9 levels** — the real `music.mp3` loop is playing on every level including 4–9 — with ctx `running` and beds per the family table. Phase C: 0 page errors (fps values again starvation-bound, see below).
- **Performance evidence (isolated probe, `perfprobe.log`).** A single-purpose page with no parallel screenshot storm: **rAF fps on L1 = 33 unthrottled and 30.3 at 4× CPU throttle (CDP)** in SwiftShader software rendering — i.e. the game holds ~30 fps at 4× even on a software rasteriser; the 0.2–0.6 readings inside the full harness phases are VM-starvation artifacts (load 12–58, dozens of parallel agents), not game cost. Per-level own-cost (median of 20 manual renders / 100 sim steps at 1024×768, measured while cycle-4 frames were capturing in parallel, so ceilings not floors): sim step **0.1–0.2 ms on every level** (negligible); render 2.0–16.6 ms on L1–L6/L8/L9; **L7 (Siwa) is the heaviest: 475 draw calls, 147,640 tris, render median 81.3 ms in that contended window** — recorded honestly; its draw calls come from the densest creature set (46) + salt-lake dressing, all pre-existing structure, no per-frame rebuilds. Draw calls elsewhere: 147–368.

### Decisions (finisher)
- **No game-code changes.** The inherited presentation fixes were verified correct and sufficient; changing game code would have restarted the clean-round count for no benefit. All finisher changes are in the test harness (`~/tools/recorder/protocol_dino_grow.mjs`, plus the new `protocol_dino_perfprobe.mjs`): drag coordinates inside the viewport, voice-pickup acceptance spaced around VoiceCoach's by-design 4 s gap / 9 s cooldown (the owner-requested anti-repetition rule — a swallowed pickup right after a `near`/`bump` line is correct behaviour, and event-matched requests are the evidence), per-level music probe (tune/bed/song), `protocolTimeout` 600 s.
- The interrupted inherited cycle 3 was discarded entirely and re-run from scratch; cycle 1 (pre-fix) is kept in the record as the ❌ that motivated the fixes, not counted toward the pass.

### Final as-new review
Re-eyeballed as a first-time player on the cycle-4 sheets (all sizes + portrait) and cycle-3 mid/end sheet: menu → PLAY starts instantly with sound; every level's title card names a real Egyptian fossil place with a one-line fact; HUD (power pill, progress, goal/alpha/boss bar, pounce) is readable at every size; alpha bars flip red→green as you outgrow the alpha; boss hearts read clearly; no dead backgrounds, no covered buttons, no cut text found. The three return visits genuinely feel like different times of day in the same place (midday → golden hour, pale sand → dusk pools, volcanic dusk → lava-lit night), which is exactly the intended design. Remaining niggles (not ❌): in end-frames a boss at point-blank range can overlap the top-left badge area transiently (it is a creature in the world, the HUD itself stays on top and readable); L7/L8 are both green oases and are told apart by their patches (teal salt lakes vs sand) rather than by ground hue alone.

### Verdict: **PASS** — two consecutive clean rounds on the final build (cycles 3 and 4, zero ❌, 0 page errors in every phase), minimum 3 cycles on the final build satisfied (2, 3, 4 — cycle 2's only ❌s proven harness artifacts and re-proven clean in 3 and 4), `npm test` 18/18, build green (178,936 B).

### «غير مؤكد»
- fps on a real phone/WebView and on an uncontended machine: the 4× figure (30.3 fps) is from SwiftShader on a contended VM via an isolated probe; in-harness Phase C remains environment-poisoned. L7's true render cost on hardware is unmeasured (its 81.3 ms median was taken during a parallel capture storm).
- Sound not *heard* by a human (headless): music/beds/voice verified instrumentally (ctx running, song playing on all 9 levels, event-matched mp3 requests), not by ear; iPhone audio behaviour untested.
- No real-device touch test: drag/pounce verified via CDP mouse/touch emulation in headless Chromium.
- EN rendering of level cards not re-screenshotted in the protocol cycles (AR was; EN names/data pinned by unit tests).
- Levels 2–9 were browser-entered and frame-verified at start/mid/end and robot-completed in the unit suite (incl. easy mode and the scripted 1→9 campaign); only level 1 was click-completed end-to-end in the browser harness (same pattern as prior batches).

## Certification Sweep D (2026-11-28)

Independent certification of the Phase-2H Director Protocol pass above, in
the shape of Sweeps A/B/C (full record: docs/AI_WORK_LOG_CERT_D.md).

- Fresh `npm test` on the final tree: 19/19 green.
- Background audit (source level): LOOK = 9 palettes (jungle / swamp /
  volcano / siwa / dakhla / redsea + three return-visit looks) — all 9
  levels distinct.
- Fresh real-click cycle (menu → play; frames at 844×390 / 1024×768 /
  1366×1024 + portrait in ~/workspace/audit/cert_d/dino_grow/cycle1/):
  0 page errors; rAF fps 0.2 plain / 0.3 under 4x throttle (VM-contention
  floor under SwiftShader, not a device figure). The captured frame text
  shows the live level-1 HUD (boss target + the Bahariya fact line), i.e.
  the click flow reached real gameplay.

Verdict: ✅ CERTIFIED.

## 2027-01-02 videos watched (third round)
Search results only (results page, thumbnails): football with lit stadium, eat-and-grow, ball run, arena hits (before/after lighting).
Applied: the shared film lighting (cozy_kit/polish): soft shadows, sky reflections, glow and colour grade.
