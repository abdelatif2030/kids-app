# GAMES_DEV_LOG_D — Group D (simulation / tycoon / farms), 2026-12-18

Games: creator_tycoon, happy_farm, honey_farm, hot_spring, mars_farm, pearl_divers, pumpkin_pie, space_store, winter_camp, rug_cleaning, castaway_raft, ice_rink.

How measured: headless Chrome 158 over CDP (build/d_probe/probe.mjs, helper only), viewport 844x390 (also 1024x768), cache off, static server on a private port serving `assets/` (so `../../fonts` and `ui/kit` resolve as in the app). It loads the page, waits for the first menu button, clicks through the menus and taps/drags the canvas for ~15 s, and counts console errors, exceptions and failed requests. Times are on a loaded dev machine with software GL (swiftshader), so they are upper bounds.

## Result for all 12
- Console errors / exceptions: 0 in every game (after menu click-through and play).
- Failed requests: 0 except the browser's own `/favicon.ico` probe (not a game request). One real source was fixed (rug_cleaning, below).
- First menu on screen: 0.25 to 1.7 s warm (single runs up to 3-5 s only while a heavy test was using the CPU).
- hot_spring and mars_farm are NOT incomplete: both run, have menus, levels, saves, easy mode (REVIEW_hot_spring.md / REVIEW_mars_farm.md) and are registered in `kWebGames`. Nothing needed registering.
- `npm test` passes in all 12 (creator 13, happy_farm 21, honey 10, hot_spring 16, mars 34, pearl 19, pumpkin 7, space_store 6, winter 10, rug 22, castaway 13, ice_rink 5 + juice). Note: ice_rink's robot test "wins all 16 levels" takes about 8 minutes (474 s measured); it passes, it is only slow. Do not run it with a 2-minute timeout.

## Size work (nothing deleted; originals of every recompressed picture kept in build/d_probe/orig/)
- space_store `game.js`: 800 KB -> 136 KB. It was bundling its own copy of three.js (the Dec 17 build); it now builds with `cozy_kit/build_game.mjs` like the other 3D games and index.html loads `../three_shared.js` (cached, shared with happy_farm / pumpkin_pie and every other 3D game). Checked playing: 0 errors.
- Pictures (webp q66, posters/panoramas capped at 1280 px wide, only when >15% smaller): 3532 KB -> 1821 KB across 25 files. Biggest: happy_farm poster 226 -> 95 KB, happy_farm win 217 -> 110, pumpkin_pie poster 246 -> 99, space_store poster 228 -> 93, pumpkin/space panoramas 120-190 -> 60-100 KB each, and the pumpkin/space `skin/panel.webp` 79/96 KB -> 10/12 KB (checked visually, identical). Cards (also used by Flutter) were recompressed under the same file names.
- Per-game page weight on first load (844x390, cold cache), before -> after: happy_farm 1585 -> ~1450 KB (673 KB of it is the shared three_shared.js), pumpkin_pie 1391 -> ~1230 KB, space_store 1484 -> ~1490 KB cold (but now 136 KB of game code + the shared engine, which is already cached once any other 3D game was opened), the 2D games 150-1000 KB.

## Bugs found and fixed
- rug_cleaning asked for two pictures that do not exist (`art/floor.webp`, `art/pot.webp`), giving two 404s on every start. They were optional (code fallback already drawn), so they were removed from the load list in `src/main.js` (rebuilt). Add them back to that list when the pictures exist.
- space_store double three.js (above).
- happy_farm "39 s load": not reproducible. Network timeline: HTML, three_shared (673 KB), game.js, OBJ models (5, 250 KB) and the poster all arrive in under 1 s locally; the remaining wait is script parse plus first scene build under software GL. On a slow phone connection the 673 KB engine and 1.4 MB total are what hurts; the engine is shared and cached across all 3D games, and the music (200 KB) already loads after the first menu. Further cut would need removing the OBJ animals (loaded lazily already) — left as is.

## Features added (code only, no new assets)
Age 3 easy mode (`config.age <= 3`) added where the game had none; nothing is ever lost and there is no blood anywhere in this group:
- honey_farm: goal 900 instead of 1500, customers wait 95 s instead of 38 s, new customers every 8-12 s, 30% longer reach everywhere; a hard-mode save can never instantly win in easy mode. Test added.
- space_store: 35% longer reach (dispenser, racks, coins, expansion pads) and every collected coin is worth half again as much (so the expansions arrive sooner). Test added.
- creator_tycoon: green zone +0.16 wider and needle 40% slower. Test added.
- ice_rink: heroes take half damage. Test added (the 16-level robot test is unaffected, the flag defaults off).
- Already had an easy mode (checked, unchanged): winter_camp, castaway_raft, hot_spring, mars_farm. Not needed (no fail state): rug_cleaning, pearl_divers (idle), pumpkin_pie, happy_farm (rocks bump softly).

## Remaining / not done
- More farms for happy_farm: `test/sim.test.js` pins "eight Delta farms" as an owner anchor, so I did not add a 9th without the owner's say; the code supports it (LEVELS array, unlock cap uses LEVELS.length).
- The CPU-heavy ice_rink robot test could be shortened (fewer angles/powers) if it is run in CI.
- Not tested on a real phone/tablet; sound not listened to by a person. Time/size numbers come from headless Chrome with software GL.
- Rebuilt game.js: space_store, rug_cleaning, honey_farm, creator_tycoon, ice_rink. Not committed.

## Second pass: new content (all from code, anchors kept)
Rules followed: fixed counts, never chance; coins only; nothing lost; no blood. Every pinned list/count test (12 raft stops, 6 pearl ledges, 9 winter builds, 18 rugs, 8 farms, pumpkin PADS) is untouched and still passes.
- pearl_divers: Golden pearl. Every 8th pearl brought up is golden and counts as 5 pearls (`GOLD_EVERY`, `GOLD_VALUE`, event `gold`, star banner + chime). Test added (20 pass).
- castaway_raft: Starfish. A pink starfish (own code-drawn look) floats by every 9th spawn; hooking it gives +3 coins (`STAR_EVERY`, `STAR_COINS`). It uses no random numbers, so the seeded robot tests are unchanged. Test added (14 pass).
- winter_camp: Warm boots, a third coin upgrade next to Helper and Bigger bag: 3 levels (12/28/50 coins), each +10% walking speed; new button in the bottom bar (checked in a screenshot at 844x390). Test added (11 pass).
- pumpkin_pie: VIP regular. Every 10th customer served leaves +6 coins with a star on the floating number and a pink/gold sparkle burst (`VIP_EVERY`, `VIP_TIP`). Test added (8 pass).
- rug_cleaning: Regular-client tip. Every 5th rug finished (needs at least one star) adds a 30% thank-you tip, shown as its own line on the result card (`payout()` got an optional 5th argument, so old callers are unchanged). Test added (23 pass).
- honey_farm: Honey festival. Every 10th customer pays double, with a party emoji on the price. Test added (11 pass).
- Not changed this pass: happy_farm (kept at 8 farms; no new tool/animal/decoration added yet, 21 tests pass), creator_tycoon, space_store, hot_spring, mars_farm, ice_rink. Anchor note: none of the pinned tests blocked these additions because each is an extra system, not a new list entry. New expansions in pumpkin_pie/space_store/winter_camp would need their pinned PADS/BUILDS counts changed, so they were not added.
- Verification: rebuilt game.js for pearl_divers, castaway_raft, winter_camp, pumpkin_pie, rug_cleaning, honey_farm; headless 844x390 click-through of all six: 0 console errors, 0 failed requests (apart from the browser's favicon probe). Not played to the point where the new events fire on screen (golden pearl, 9th spawn, 10th customer) except through the unit tests.
