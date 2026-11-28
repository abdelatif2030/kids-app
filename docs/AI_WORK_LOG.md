# AI work log — branch ai/moss-work

Owner review flow: compare `git diff feature/rehlaty...origin/ai/moss-work`, test, then merge or roll back.
Baseline: feature/rehlaty at cc12d94b (snapshot commit 4898b7f locally; identical tree).

## 2026-11-27 — audit + baselines (no code changes)

- Full inventory: 61 game_src packages → 77 registered web games + native educational games. No orphaned sources (highway_race→sunset_highway, lane_shooter→squad_shooter+archer_bridge, course_race→alien_sky+rhino_summit, learn_games→11 learn games, girls_games→girls_world).
- Code-signal scan of all 61 packages: voice encouragement in 11/61, particles 13/61, music hooks 50/61, camera shake 38/61.
- Test baseline at cc12d94b (Flutter 3.50.1 / Dart 3.14, Node 24):
  - JS: 61/61 packages `npm test` green.
  - flutter analyze: 0 errors, 1 warning (known `_round`, where_animal_game.dart:26), 277 info (mostly Flutter 3.50 material.dart deprecation notices).
  - flutter test: 1608 passed, 1 pre-existing failure — `sky_ace` has a card but is in no fun section (test/fun_sections_test.dart), i.e. unreachable from the sections UI. NOT fixed yet; flagged for a later batch.
- Environment note: sandbox blocked Dart raw TCP; owner enabled it 2026-11-27 morning. An offline pub-cache (curl + SHA-verified archives from the lockfile) also works as a fallback.

## 2026-11-27 — design system

- `docs/AI_DESIGN_SYSTEM.md`: owner's pillars, shared systems, driving model, camera language, per-game identity + verification bar.

## 2026-11-27 — batch 1: shared voice + Sunset Highway prototype

Commits:
- `e32a7d9` cozy_kit/voice.js — VoiceCoach: local mp3 clips first (`voice/<lang>/<event>_<n>.mp3`), speechSynthesis fallback, variant rotation, per-event cooldown 3 s, global gap 1.4 s, girl-aware Arabic, mute-aware.
- `73f8057` highway_race (سباق الغروب / Sunset Highway):
  - sim: spring-damper lateral dynamics (weight, slight overshoot), 5-gear longitudinal model (gear + rpm exposed), firm engine braking, bump = brief scrub with rising target, near-miss events on clean close passes, bump shove has lateral velocity.
  - render: speed FOV (+7, +5 on nitro), bump camera shake, body roll from lateral velocity, pitch from acceleration, pooled particles (nitro flames, bump sparks, win confetti).
  - audio: engine note follows gear + rpm (audible shifts).
  - voice: VoiceCoach wired to go/nitro/overtake/overtaken/near/bump/charge/win/lose/count.
  - BUG FIX: stage progression capped unlock at 3 (`Math.min(3, …)`) although the game has 6 stages — stages 4–6 could never unlock. Now caps at STAGES.length; end screen "last stage" check fixed likewise.
  - Tests: npm test 6/6 (robot still wins all 6 stages; speed test green after tuning). Built game.js committed.
- `812bf7a` voice clips: 22 AR + 22 EN generated clips in assets/games/sunset_highway/voice/ (1.7 MB total).

Identity — Sunset Highway: hero = the child's red racer vs the blue rival; world = Egyptian coastal highway at sunset (Rayan Waterfalls, Sokhna Mountains, Alamein Night, White Desert, Port Said Light, Gouna Lagoons); verb = weave + nitro; voice = excitable racing companion.

Delivery: playable zip sent to owner in chat 2026-11-27 09:18. Gameplay video pending a Chromium download approval on the owner's side (the sandbox's bundled browser refuses standalone CDP: "Hatch WebGL domain policy"); recorder script ready at ~/tools/recorder/record_cdp.mjs (canvas captureStream + in-page autopilot).

## 2026-11-27 — sky_ace reachability fix

- `184a839` fun_sections.dart: `sky_ace` (طيار السحاب / Sky Ace) added to the Racing section. The pre-existing baseline failure is gone: fun_sections_test 3/3 green, no new analyze issues. This also fixes a real product bug — the game was unreachable from the sections UI.

## 2026-11-27 — batch 2: circuit racers get a voice (moto / dune / rain)

The three circuit racers share one sim family (grip-limited steering, lean/skid, slipstream, soft-barrier crashes) and already had gear/RPM engine synths, sparks and camera shake. Their missing pillar was the living voice.

- `5d6ff6d` Moto Race (سباق الدراجات / Egyptian circuits: Alexandria Corniche → Grand Museum Cup): VoiceCoach wired to go/nitro/overtake/crash/wall/draft/lap/win/lose/count. Tests 7/7, build committed. Clips: 20 AR + 20 EN bike-flavoured lines (`…` commit).
- `ebeb173` Dune Titans (desert trucks): same wiring, tests 9/9, build committed. Clips generating (desert-truck lines).
- `cb9ea2a` Rain Circuit (wet racing): same wiring, tests 7/7, build committed. Clips generating (rain lines).
- VoiceCoach phrase banks gained `draft` and `lap` events for all games.

## 2026-11-27 — batch 3: the whole Racing section speaks

Every game in the Racing fun section now has live voice encouragement via VoiceCoach, each with its own flavour of generated AR+EN clips:

- `3f9136c` Coastal Drive (الكورنيش): near-miss/coin/nitro/crash/win voice. Tests 9/9. Clips 18+18 committed in `91fd94f`.
- `1303c15` Carnival Race (Mario-Kart-like): boost/trick/ticket/lead/spin voice; race.js ticket events now carry the collecting car's id so only the child's pickups speak. Tests 10/10.
- `f0e63ca` Air Race (ring flying): rings/boost/bump/laps voice. Tests 7/7.
- `38bbe06` Splash Race (rhythm swimming): perfect-stroke praise, leaps, slides, bonks, qualify win/lose voice. Tests 6/6.
- `91fd94f` Summit Rush (snow climb): crystals/dodges/tailwind/wipeouts/summit voice. Tests 9/9.
- `a39541b` Sky Ace (canvas plane shooter): kills/coins/power-ups/boss-arrival/bomb voice + stage intro. Tests 10/10.
- VoiceCoach banks gained `pickup` and `trick` events.
- Clips for carnival/air/splash/summit generated in one batch (148 files); sky_ace clips next.

Racing section: 10/10 games voiced. Next families: Action & Battles, Runners & Jumpers.

## 2026-11-27 — batch 4: the whole Action & Battles section speaks

All 16 action packages (17 built games) now have VoiceCoach wiring with per-game AR+EN clips:

- `b3d4987` Samurai: kills/deflects/waves/boss voice. Tests 13/13. Clips 15+15.
- `2f5589d` Zombie Rooftop: pops/coins/weapons/king/waves voice. Tests 9/9. Clips 19+19.
- `5aae586` Ice Dragon: segment breaks/chain blasts/new allies voice. Tests 4/4. Clips 10+10.
- `b004777` Hero Tower: fights/loot/keys/victory voice. Tests 19/19. Clips 15+15.
- `7045e92` Hamster Warrior: power cards/absorbs/stronger-warnings voice.
- `627fbf0` Ocean Defense: kills/waves/octopus boss/wall hits voice.
- `2a615a2` Squad Shooter + Archer Bridge (shared lane_shooter source, two built games): kills/good gates/freed teammates/weapon-up voice; each built game gets its own flavour of clips in its own folder.
- `4013ab2` Nutmeg Rush (football): nutmegs/dodges/goals/keeper saves voice — goals use the win bank.
- `573278e` Viking Sling: goblins down/barrel booms/special abilities voice.
- `31f5b4d` Card Battle: enemy-unit defeats (side-aware)/own-base hits/double-time voice.
- `435306e` Dino Grow: eating/evolving/boss bites/alpha defeats voice.
- `ba537c8` Ice Rink: chain hits/special launches/hero KOs/enemy-phase voice.
- `068a899` Barrel Knights: own goals vs conceded (win vs bump), dash barrel hits, boulder warnings voice.
- `55682ca` Gummy Squad: crumbles/candy/bear downs/boss intro voice.
- `36d952e` Temple Army: good/bad gates, freed cages, fight wins, boss voice.

Action section: 17/17 built games voiced. Remaining families: Runners & Jumpers, Build & Collect, Puzzle & Logic, Girls World, Learn games.

## 2026-11-27 — batch 5: the whole Runners & Jumpers section speaks; Action clips complete

Action-section clips finished: `f8c0eb8` adds Hamster Warrior (14+14), Ocean Defense (17+17), Squad Shooter (13+13), Archer Bridge (13+13, bow flavour), Nutmeg Rush (16+16), Viking Sling (12+12). Card Battle, Dino Grow, Ice Rink, Barrel Knights, Gummy Squad and Temple Army clips follow in batch 6.

All 13 Runners & Jumpers games now have VoiceCoach wiring, each with its own event flavour:

- `18a3f9c` Sky Jumper (was one of the 13 zero-audio games): springs/power-ups/monster squashes/new-record voice. Tests 4/4.
- `6877bd6` Jungle Adventure: coins/relics/stomps/checkpoints voice; girl flag follows the chosen hero. Tests 18/18.
- `462b740` Cloud Dash: coins/power-ups/perfect landings voice. Tests 7/7.
- `9a0cef6` Alien Sky + Rhino Summit (shared course_race source): rings/powers/smashes voice; space vs mountain clip flavours per built game. Tests 4/4.
- `7a1127e` Fizz Runner: cans/stunts/shield saves/crashes voice. Tests 5/5.
- `ad4d780` Ball Scoop: scoops/multiply gates/wall hits/banking voice. Tests 8/8.
- `ba7633e` Sky Capy: pops/pearls/rescues/thief-and-boss warnings voice. Tests 9/9.
- `a04b94b` Golden Tail: tail grabs/stolen/falls voice. Tests 10/10.
- `5968d8d` Rhythm Show: rival outs/saved hearts/obstacle hits voice. Tests 6/6.
- `9d8ce41` Fox Family: berries/cubs joining/train warnings/safe-home voice. Tests 6/6.
- `edbebb0` Hop World: coins/stomps/mushroom growth/checkpoints/castle voice. Tests 7/7.
- `cc77ac5` Trick or Treat: candy/friends joining/perfect rings/boss voice. Tests 16/16.

Runners section: 13/13 wired. Runner clips generate in batches 6b/6c. Remaining families: Build & Collect, Puzzle & Logic, Girls World, Learn games.

## 2026-11-27 — batch 6: the whole Build & Collect section speaks

All 12 build/management games now have VoiceCoach wiring, each with its own event flavour:

- `5185caa` Pumpkin Pie: pies baked/customers served/new pads/day complete voice. Tests 7/7.
- `60c95e2` Space Store: shelves stocked/sales/robots and sections unlocked/day complete voice. Tests 5/5.
- `16d676c` Honey Farm: jars/crates packed/customers served/goal reached voice. Tests 4/4.
- `bab032f` Pearl Divers (was zero-audio): pearls found/sold/divers hired/rival beaten voice. Tests 5/5.
- `45ae6e3` Winter Camp: logs delivered/buildings raised/storm warnings/gate opened voice. Tests 5/5.
- `8ceda7e` Castaway Raft: salvage and fish caught/golden bottles/shark warnings and scares/island voice. Tests 6/6.
- `5cc4a6c` Creator Tycoon: masterpieces vs slop/client orders/promotions voice. Tests 9/9.
- `b4ddf41` Hot Spring: guests thawed/tea served/lanterns lit/valley warm voice. Tests 11/11.
- `a6be67b` Mars Farm: harvests/products built/colonists/regions/levels voice. Tests 23/23.
- `62ecebe` Gem Quarry: trucks loaded/deliveries/upgrades/full-pile warnings voice. Tests 8/8.
- `5c3e068` Happy Farm: harvest coins/trailer unloaded/animals penned/upgrades/field done voice. Tests 19/19.
- `11d1f65` Rug Cleaning: halfway praise/rug ready/job stars voice. Tests 12/12.

Build section: 12/12 wired. Clips generate in batch 7 (272 files).

## 2026-11-27 — batch 7: Puzzle & Logic speaks; Girls World speaks; Learn verified

All 9 puzzle games now have VoiceCoach wiring:

- `057e036` Marble Dozer: marbles home/8-streak combos/colours complete/multiplier gates voice. Tests 9/9.
- `067941c` Chomp Maze (was zero-audio): power fruit/ghosts eaten/caught/maze cleared voice. Tests 4/4.
- `621c2fe`+`f705c60` Frost Coil: ice path grows/star reached/frozen tiles/dragon home voice. Tests 8/8.
- `547ea77` Gum Ball: things stick/size goals/too-big bumps voice. Tests 5/5.
- `0761ced`+`14c77e9` Hungry Frog: eating combos/evolving/predator warnings/boss fights voice. Tests 6/6.
- `473ad7a` Deep Sea: eating and growth combos/dashes/predator lunges/shark boss voice. Tests 6/6.
- `3d2bc39` Pin Puzzle: candies jarred/jar goal/lava losses voice. Tests 6/6.
- `8762cbe` Tomb Puzzle: ankh keys/plates and doors/braziers lit/pit falls voice. Tests 17/17.
- `bc89c4e`+`14c77e9` Sweet Tray: matches/combos/magic wand/blocked picks voice. Tests 11/11.

Girls section:
- `84cf694` Fashion Queen: rewards/purchases/mission-ready/runway stars voice (girl forms). Tests 16/16.
- `44caf3f` Girls World kit: all six toddler games (girls_world hub, little_princess_dress, little_salon, baby_and_pet, cupcake_shop, butterfly_garden) now speak the fairy's praise aloud via VoiceCoach in the shared kit say()/finish(), keeping the interactive melody and fairy. This follows the owner's 2026-11-27 spoken-encouragement instruction, superseding the 2026-11-22 melody-only note for these games. Tests 24/24.

Learn games (11 built learn_* games): verified they already speak through their own recorded-voice architecture (kit/voice.js + shell speak()/say()): questions, praise on correct answers, gentle correction, and a spoken finish card. No VoiceCoach wiring added — event clips would talk over the educational sentences.

Every section is now wired: Racing 10/10, Action 17/17, Runners 13/13, Build 12/12, Puzzle 9/9, Girls 7/7, Learn 11/11 (native). Remaining: clip generation batches 6b/6c (runners), 7 (build), 8 (puzzle), 9 (girls), then the shared three.js engine pass and per-game graphics/physics polish.

## 2026-11-27 — master plan: full audit synthesis (docs only)

- `docs/GAMES_MASTER_PLAN.md`: the upgrade program for all 62 in-scope games, synthesised from the day's three section audits (73 game cards) + the fleet performance audit. Contains: cross-fleet findings (441 MB built weight, template clones, stat-change levels, dead/unreachable content, place↔art mismatches, pressure-mechanic drift, wired-but-absent voice, unused Egyptian heritage art); a hard performance budget (game.js ≤200 KB post-conversion, folder ≤5 MB cap, ≤200 draw calls / ≤150k triangles ceilings, zero per-frame rebuilds — the Sunset rule — plus the real click-flow boot test); the shared-engine rollout schedule (Flutter loader first, then 32 packages / 44 folders, ≈26 MB saved); a per-game table for all 62 games (name AR+EN current→new, hero, Egyptian place anchor, in-repo art to reuse first, level-structure target with playtime, signature upgrade, batch); rollout batches A–F ordered by impact-per-effort (foundation → free wins → kind-rules sweep → clone separation → Egypt identity → longer worlds) with voice installation and the 830-image art batch as standing parallel pipelines; the Sunset-method production checklist (incl. playtest first→last level); and the owner's open decisions (learn_voice 237 MB, RC/DS style unification) marked as his alone.
- Learn games (11) appear only as a coordination appendix — externally owned by the owner + Claude Code; no work scheduled on them.
- Arabic executive summary delivered to the owner: ~/workspace/your_files/master_plan_summary_ar.txt.

## 2026-11-27 — Lead-Designer brief: housekeeping, sky_ace alignment, rollout plan

- Snapshot-push backlog finished: built-games chunks C4–C7 pushed (ea94f400, 2ffec98a, a7a67e95, 437fbec3); the durable sync record `rehlaty-moss.muse-github-snapshot-sync.json` was created and now holds all 10 confirmed snapshot entries (156 paths).
- **sky_ace alignment (owner decision)**: my earlier commit 184a839b had re-added sky_ace to the Racing fun section to silence a failing reachability test — the opposite of the owner's decision. Reverted in code (sky_ace is out of `kFunSections` again; it stays a registered web game) and fixed the test instead: `test/fun_sections_test.dart` now carries an explicit `intentionallyUnsectioned = {'sky_ace'}` exclusion with the owner's reason, plus a positive test that owner-removed games stay out of every section. flutter analyze: 278 issues (baseline-identical). Targeted section tests 15/15 pass; full suite re-run with this change (result appended below when it lands).
- `docs/GAMES_ROLLOUT_PLAN.md`: the 62 in-scope games ordered by the owner's priorities (broken → weakest feel → shared-engine conversion → polish), each with a one-line done criterion defined before work starts, plus the testing/fps protocol (real click-flow, robot playtest first→last level, frames at 844×390 / 1024×768 / 1366×1024, fps under 4× CPU throttling reported with the SwiftShader caveat).

## 2026-11-27 — Priority 1.1: course_race unlock cap (alien_sky + rhino_summit)

- The 6-round campaign was capped at round 3 in four places: game.js `_finish` (`unlocked` hard-capped at 3; round 3 treated as the final, so no Next button), sim.js `won` (round index 2), and `normalizeSave` (stars loop `i <= 3` silently dropped rounds 4–6 stars). All now derive from `ROUNDS.length`. Qualify curve eased to 4/3/2/2/2/1 so only the true final demands the win (was: win-only gates on rounds 3–6, against the gentle-losing rule). Stale "three rounds" comments fixed; a no-op setTimeout in the sim removed.
- Tests: npm test 6/6 (2 new regression tests: full-campaign unlock chain for both themes with a driving robot — 1st place in all 12 races; save round-trip keeps rounds 4–6 stars). Builds rebuilt for both games.
- Verified end to end in Chromium through the real shell: menu renders 6 cards; real click starts round 1 with zero page errors; qualifying round 3 moves unlocked 3→4 and offers Next; winning round 6 increments wins and shows the trophy card with no Next. Draw calls 130 (target ≤150), ~15–16k triangles. fps under 4× CPU throttling in headless SwiftShader measured 2.4–2.7 (software-GL artifact, not a device number — recorded honestly in the REVIEW docs).
- Reports: docs/REVIEW_alien_sky.md, docs/REVIEW_rhino_summit.md.

## 2026-11-27 — sky_ace follow-up: full Flutter suite result

- The full `flutter test` run launched with the sky_ace alignment finished: **1610/1610 passed** (baseline was 1608 passed + 1 failed — the failure is gone and the new owner-decision test is in the count). The sky_ace item is fully closed: code, test, analyze (278, baseline-identical) and full suite all agree with the owner's decision.

## 2026-11-27 — Priority 1.2–1.7: the audit's remaining code-level breakages

All six fixed, tested, reviewed and committed locally (docs/REVIEW_<game>.md per game; the four games that already had an owner REVIEW doc got an appended Phase-1 section — nothing of the owner's text was changed):

- **1.2 creator_tycoon** (2f6d8b97): the career (rank/cash/stars/upgrades) is now snapshotted, validated in normalizeSave, restored on start, and persisted on buy/promote/win/menu. The two nonexistent office backgrounds (office_dark/office_bright) are no longer requested; all ranks use the owner's existing office_sunset with per-rank mood tints. npm test 11/11 (2 new). Browser-verified restore + a real purchase posting the career (upgrades 7 → 8). fps 57.5 @4× CPU (SwiftShader).
- **1.3 honey_farm** (28f2956e): farm progress (cash, goal progress, purchases) is snapshotted/validated/restored and persisted on sale/buy/menu; winning clears the snapshot; restored earned is capped at GOAL−1 so a farm can never insta-win. $ → ج.م/EGP. npm test 6/6 (2 new). Browser-verified restore + menu persist. fps 42.9 @4×.
- **1.4 pearl_divers** (4633943d): "best" is now the FASTEST dive (new sim helper recordBest; was Math.max = slowest). The upgrade label reads UP_MULT from the sim instead of a hard-coded literal (the ×3 step itself was verified true). $ → ج.م/EGP in all money renders. npm test 7/7 (2 new). Browser: dives of 130/80/200 s posted best 130 → 80 → 80. fps 10.4 @4× (SwiftShader; pre-existing canvas paint cost — see Phase-2 note below).
- **1.5 castaway_raft** (00feecf6): `_girl()` was `... && false` — the Game now stores the config gender and girls get the feminine win line where the language has one. npm test 6/6. Browser differential: girl «شطووووورة! 🏝️» vs boy «شطووووور! 🏝️». fps 34.9 @4×.
- **1.6 trick_or_treat** (8271446f): the win-line ternary returned 'm' on both branches — same fix pattern as castaway. npm test 16/16. Browser differential through the real _won(): «شطووووورة!» vs «شطووووور!». fps 8.2 @4× (SwiftShader; pre-existing canvas paint cost).
- **1.7 sky_jumper** (34edaa60): power-ups rendered as 🚀/🚁 emoji because loadArt never requested jetpack/propeller/platform_grass (and no such files ship). loadArt now requests all five names (owner art will win automatically if it ever ships); the fallback is a code-drawn painter in the game's own style — twin-tank jetpack with flickering flames, propeller hat with a spinning blade — for world pickups and worn while flying. npm test 4/4. Frames eyeballed at 844×390 / 1024×768 / 1366×1024, zero page errors. fps 41.2 @4×.

Verification harness: ~/tools/recorder/phase1_verify.mjs — 16/16 checks passed (real shell entry, real mouse clicks, post-capture assertions); fps probe: ~/tools/recorder/phase1_fps.mjs. All fps numbers are headless-SwiftShader lower bounds under 4× CPU throttling, not device measurements.

**Phase-2 perf note (not regressions):** pearl_divers and trick_or_treat paint full-screen canvases every frame and measure lowest under software GL (10.4 / 8.2 fps @4× here; the 3D course games measured 2.4–2.7 in the same environment). Their render loops predate Phase 1 and were not touched; a paint-cost pass (pre-rendered gradients, dirty-rect) belongs to the Phase-2/4 perf work.

**Coordination (owner's rule, 2026-11-27):** Claude Code is pushing to ai/moss-work concurrently (book_stories). Before this batch's pushes I checked the remote head (d7629a2d, "Book story pilot s01…"), fetched its tarball and diffed it against the local tree: his files (assets/book_stories/**, docs/BOOK_STORY_PILOT_VOICE_REQUEST.csv, game_src/book_stories/**) are already present locally byte-identical, and **no path he changed intersects any Phase-1 path** — zero collisions, nothing of his is in my manifests, nothing of his was overwritten.

---

## Book Stories pilot — «كتاب الحكايات» (2026-11-27)

New data-driven read-along storybook template + pilot story «قصة الرجل الطيب والكلب العطشان» (owner's text CSV + Aoede clips, his commit d7629a2d; clips/CSV are his and were NOT re-committed by me).

- **Player** (game_src/book_stories/src/index.html → assets/book_stories/index.html): open book that writes itself — each word appears exactly when the narrator says it (real audio clock) and glows while spoken; 3D page-curl turn with bend shading, cast shadow and a synthesized paper sound; code-drawn animated SVG scenes per page (the man always from behind, no face; the hadith page is text-only over a calm night scene — no person drawn); synthesized original music + per-page ambience (wind/well/calm), page-turn SFX — no speechSynthesis, no external requests (standalone bundle verified: 5 requests, 0 external); silent fallback mode with estimated timings; reduced-motion support; calm end screen, no stars/scores.
- **Tools**: tools/build_story.py (CSV → story.json, text byte-exact, estimated timings) and tools/make_timings.py (real word timings from the clips: silencedetect pause anchoring + speech-only letter distribution + validation report). Result: 8/9 pages fully clean; p08 has 2 of 5 clause boundaries interpolated (narrator reads the quote continuously) — flagged in timings_validation.json and in the pilot report, never hidden.
- **Verification**: automated harness (game_src/book_stories/test/capture.mjs) — 93/93 checks, 0 page errors: word sync vs story.json at 8/50/88% of every page (1366×1024) and 50% at 844×390 / 1024×768 / 390×844, real-time sync vs the live audio clock, pause freeze, replay reset, flip forward/back, end screen, silent mode, reduced motion; frames eyeballed at all sizes (game_src/book_stories/test/frames/); story integrity test (test/test_story.py) green. Full detail: docs/BOOK_STORY_PILOT_REPORT.md.
- Two real bugs found by the harness and fixed: the flip animation could stall forever if paused mid-turn (its rAF loop stopped rescheduling — which also blocked the end screen), and replay now reloads the clip instead of seeking (python http.server ignores Range seeks; normal playback unaffected).

---

## Owner decisions executed (2026-11-27)

The owner was asked about the two open kind-rule questions left by Phases 2D/2E and answered "do the right thing" (شوف الصح واعمله). Both are now executed, tested and verified:

- **nutmeg_rush «كورة الحارة» — the 3-balls rule.** Before: losing the third ball ended the match (mode `lost`, reason `lives`, "FULL TIME" card). Now: the last steal triggers a refill — the kids fetch more balls, `lives` returns to 3, a `refill` event shows a kind cyan banner («العيال جابوا كور تانية! كمّل لعب ⚽») with a chime and the existing VoiceCoach `pickup` cheer, and play never stops. The clean-run star now reads `stats.stolen === 0` (lives can no longer distinguish a clean run from a refilled one). Regression test pins: 3→2→1→refill, no `lost`/`end` ever, repeat refills work, no clean star after a refill. npm test 21/21, build green, click-flow verify PASS (0 errors, 3 sizes). Detail: docs/REVIEW_nutmeg_rush.md.
- **gum_ball «لفة إسكندرية الكبيرة» — the 2-minute timer.** Before: a 120 s countdown (150 s easy) ended the run in celebration, with last-10-seconds ticks and a red "low" HUD pill. Now: there is no countdown at all — `elapsed` counts up for the HUD («وقت اللفة / Roll time») and the roll ends only by completing the course (final GOALS stop, the whole city), emitting `finished`; the results card celebrates «لفّيت إسكندرية كلها! 🎉». Stars unchanged (stop completion). Regression test pins: an idle run stepped 150 sim-seconds is still playing with no forced result, and the same run then completes the course with 3★; the robot test pins zero `tick` events. npm test 6/6, build green, click-flow verify PASS (0 errors, 3 sizes). Detail: docs/REVIEW_gum_ball.md.

**add to instinct (new voice line wanted — NOT generated):** nutmeg_rush refill encouragement, VoiceCoach narrator (the game's cartoon coach voice), one clip per language, to be wired as event `refill` (add `refill: 1` to NUTMEG_CLIPS and switch the refill case in main.js from `pickup` to `refill` when the clips land):
- ar `voice/ar/refill_1.mp3`: «ما تقلقش! العيال جابوا كور تانية، كمّل لعب!»
- en `voice/en/refill_1.mp3`: "Don't worry! The kids fetched more balls — play on!"

---

## Owner decisions executed — samurai panos + registry display names (2026-11-27)

The owner was asked the two remaining open questions from Phase 2C — (1) samurai's unused Japanese panoramas (~5 MB): delete or keep? (2) Dart registry display names for the Batch D/E/2D renamed games: update or keep? — and answered "do the right thing" (شوف الصح واعمله). Decisions taken: DELETE the panos, UPDATE the names. Both executed:

- **samurai — unused art deleted (commit 1791e6b0).** Verified unreferenced first: the built `game.js` references zero `.webp` files at all, and `index.html` / `boot.js` / `skin.css` / `game_src/samurai/src/` were grepped per file (the only hits were two source comments describing the files as unused). Deleted 12 files from `assets/games/samurai/art/` (1,260,432 bytes total — the "~5 MB" in the older notes was an overestimate):
  - `pano1.webp` (193,154), `pano2.webp` (187,322), `pano3.webp` (178,114), `pano4.webp` (198,226), `pano5.webp` (198,616) — the five Japanese panoramas (torii/Fuji/castle/dojo scenes).
  - `hero.webp` (42,328), `slash.webp` (48,750), `dash.webp` (58,650), `ninja_blue.webp` (40,954), `ninja_green.webp` (38,256), `ninja_purple.webp` (34,054), `oni.webp` (42,008) — the old painted cut-outs.
  - **KEPT on purpose: `art/win.webp` (196,124).** The Batch E review lumped it with the dead cut-outs, but it is live: `skin.css` `.sa-win` uses it as the win-screen backdrop and `main.js` applies that class on every stage win. Deleting it would have broken the win screen. The 12 `icon_*.webp` files were not candidates and are untouched.
  - Verification after deletion: `game_src/samurai` npm test 13/13, `npm run build` green (game.js 148.4 KB, unchanged).
  - **⚠️ Deletion propagation:** snapshot pushes cannot carry file deletions, so this deletion exists only in this local branch (commit 1791e6b0). To make it real on GitHub / in the owner's working copy, delete the 12 paths listed above there too (or take commit 1791e6b0 via a real git merge/push).

- **Registry display names updated (commit fae79d44).** `lib/games/web_games/web_game.dart`: only the `title: () => tr2(...)` strings changed — 52 titles (the 51 Batch D/E/2D renames + sky_ace). No ids, folders, sections, ordering or logic touched; the diff is title lines only. sky_ace's entry was updated to «طيّار النيل / Nile Sky Ace» because the entry exists but the game is in NO fun section (verified: `kSkyAce` is referenced nowhere else in lib/, and 'sky_ace' appears in no `kFunSections` games list — only a leftover emoji-map entry) and it was NOT re-added anywhere. trick_or_treat uses «ليلة الوحاوي / Wahawy Night Run» — the actual in-game title in `game_src/trick_or_treat/src/main.js` (the older plan name «وحوي يا وحوي» was never shipped in-game). Verification: `flutter analyze` = 278 issues, identical to baseline, 0 in web_game.dart; `flutter test` on apple_review + fun_sections + fun_games + fun_section_voices + learn_web_games = 28/28 passed. Note: the `///` doc comments above each registry entry still carry the old names/descriptions — left untouched (only display-name strings were in scope).

## Voice wiring — nutmeg refill line + ocean reef-guide narration (2026-11-27)

The 22 add-to-instinct clips (Puck/narrator, from the owner's pipeline) landed and are wired:

- **nutmeg_rush refill:** `voice/{ar,en}/refill_1.mp3` now plays on the sim `refill` event, per the owner-decisions entry above — `refill: 1` in `NUTMEG_CLIPS`, the refill case switched from the `pickup` placeholder to `say('refill')`, and VoiceCoach's phrase bank gained the `refill` phrase (both languages, exact recorded text = TTS fallback). npm test 24/24 (new test/voice.test.js), build green, click-flow PASS.
- **ocean_defense reef guide:** `voice/{ar,en}/reef1_1..reef10_1.mp3` — every unlocked album card got a «🔊 اسمع الحكاية» speaker pill (≥52px at all sizes) playing its reef's clip via the new VoiceCoach `playClip()` direct-play method (user-requested narration; say()'s cooldowns would swallow rapid browsing; missing file → speaks the on-card fact). Pure helper `reefClipName(level)` in sim.js. npm test 18/18 (new test/voice.test.js), build green, verify PASS incl. a real tap fetching reef1_1.mp3 (HTTP 200, readyState 4). Harness caught a real shell collision — shared_controls.js re-skins bare-'🔊' buttons as the sound toggle and pins them to the corner — fixed by making the button a worded pill; pinned by test + harness.
- **Kit note:** the `refill` bank phrases and `playClip()` live in game_src/cozy_kit/voice.js because the phrase banks and all clip playback live there; no other game's behaviour changes (no other game declares a `refill` clip or calls `playClip` yet).
- **Push note:** the 22 mp3s are committed in this local branch like all previous voice installs, but mp3 binaries cannot travel through the snapshot push channel — they reach GitHub only via a real git push/merge of ai/moss-work.
