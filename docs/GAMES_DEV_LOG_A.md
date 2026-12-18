# Games dev log, group A (racing) - 2026-12-18

Folders: game_src/course_race builds alien_sky + rhino_summit; game_src/highway_race builds sunset_highway.

## Method
- Sizes measured with `du`/`os.walk` over assets/games/<game> before and after.
- Images: every .webp >= 50 KB re-encoded with PIL at quality 72 (method 6, alpha kept, dimensions unchanged), kept only if >= 10% smaller. Splash `poster.webp` wider than 1280 px was scaled to 1280 px. Nothing deleted, moved or renamed.
- Headless Chrome (puppeteer-core, SwiftShader GL, 844x390 touch) loaded each game from a local static server on assets/ (own ports, stopped afterwards); recorded console errors, failed requests, time to first menu button.
- `npm test` in every game package: all pass (air_race 16, carnival_race 20, coastal_drive 18, course_race 4, dune_titans 11, fizz_runner 5, highway_race 16, moto_race 18, rain_circuit 7, splash_race 12, summit_rush 19, sky_ace 10).

## Sizes of assets/games/<game> (KB, before -> after)
| game | before | after |
|---|---|---|
| air_race | 3854 | 3370 |
| carnival_race | 6244 | 5529 |
| coastal_drive | 6229 | 6114 |
| alien_sky | 1998 | 1167 |
| rhino_summit | 1803 | 1075 |
| dune_titans | 4216 | 4107 |
| fizz_runner | 2677 | 1716 |
| sunset_highway | 5673 | 5596 |
| moto_race | 4568 | 3900 |
| rain_circuit | 4121 | 3977 |
| splash_race | 3092 | 2966 |
| summit_rush | 3294 | 2933 |
| sky_ace | 480 | 460 |
Total about 47.1 MB -> 42.9 MB.

## Biggest finding: three.js bundled privately in 3 games
fizz_runner game.js was 550 KB, alien_sky and rhino_summit 542 KB each, because their build used plain esbuild with a private copy of three.js. Switched their `build` scripts to `node ../cozy_kit/build_game.mjs` (shared engine `window.__THREE__` from assets/games/three_shared.js, like the other racing games) and added `<script src="../three_shared.js"></script>` before game.js in each index.html.
- fizz_runner game.js 550 KB -> 61 KB; alien_sky 542 -> 52 KB; rhino_summit 542 -> 52 KB. three_shared.js is already cached by the other games.
- Verified in headless Chrome: menu loads, a level starts and renders (screenshots), zero console/page errors. Old bundles saved only in scratchpad (not in repo).
- Note for the app: any place that lists a game's files for preloading/caching should treat these three like the other three.js games (needs ../three_shared.js).

## Load / error check (844x390, zero real errors in all 13)
No console errors or page errors in any game. All requests succeed when the site root is assets/ (the games use absolute /fonts and /ui/kit paths, so serving assets/games as root shows false 404s for Tajawal font and ui/kit/*.webp; not a bug in the app). Menu appears in about 3-9 s under software GL (SwiftShader), mostly parse + texture decode; carnival_race and moto_race were slowest (up to ~28 s in one noisy run, caused by overlapping test runs).

## Age 3 / easy mode
Already present in every game (`easy` option from `age <= 4`, or similar). No blood in any racing game. Rewards unchanged.

## Not done / remains
- coastal_drive, sunset_highway, carnival_race still ship 100-270 KB glb car models (cannot be re-compressed without Draco/meshopt tooling; left alone).
- 200 KB music.mp3 in every racing game is identical in size (probably the same file): could be one shared file, needs app-level change.
- No new tracks/levels were added this pass (no safe way to verify winnability without a player); the pure sim tests were left untouched.
- Not tested on a real phone; sound not listened to.
- three_shared/cozy_kit not modified.

---

## Second pass (content, same day)

### IMPORTANT for the app (found while verifying the shared-three move)
- Native (webview) path: `assets/games/<game>/index.html` now loads `../three_shared.js` before `game.js` for fizz_runner, alien_sky, rhino_summit. pubspec has the directory entry `- assets/games/` (line 568), which bundles `assets/games/three_shared.js`, so nothing to add in pubspec. No other preload/cache list mentions three_shared.
- Flutter WEB path is NOT yet ready: `lib/games/web_games/web_game_view_web.dart` loads only `game.js` and uses the hard-coded set `_sharedThree` to also load `three_shared.js`. `fizz_runner`, `alien_sky` and `rhino_summit` are NOT in that set, so on web their `game.js` would throw (no `window.__THREE__`). One-line fix needed there: add `'alien_sky', 'fizz_runner', 'rhino_summit'` to `_sharedThree`. (Not edited: outside group A files.) Until then, either apply that line or revert those three to the private-three build.

### course_race (alien_sky + rhino_summit), tests 4 -> 6
- BUG FIXED: only 3 of the 6 rounds were reachable (`final = round === 2`, unlocked capped at 3, no "next" after round 3). Final is now the last round; unlock cap and save normalisation use `ROUNDS.length`.
- 2 new rounds in each game (8 total): alien "محطة النجوم" and "سباق الكواكب"; rhino "سلالم السحاب" and "قمة العالم" (longer courses, 500 and 540 m; gap length capped at 8.3 m so every jump stays clearable).
- New pickup: bubble shield (`shield`, blue bubble on the road). Takes the next knock-back from a door, meteor, sweeper or hammer; 0.9 s grace after a block; a bubble shows around the runner; first pickup shows a hint. About one in three of the old "boost" pickups is now a shield.
- Easy mode (age <= 4): starts with 2 shields.
- Tests: shield pickup, block, grace, easy start, last round is the final. Rebuilt both game.js (53.8 KB). Headless 844x390: no errors.

### fizz_runner, tests 5 -> 6
- New 7th environment «كورنيش البحر / Seaside Boardwalk» (1100 m, sea/sand look, slow bikes on the road, ramps and can arcs). Added AFTER the bonus level so old saves keep their slots; save/unlock/"next" now use `ENVS.length`. Its card has no picture file (gradient only, no 404).
- Easy mode (age <= 4): starts with a 10 s shield and a crash NEVER ends the run: it slows the runner, gives 1.6 s of safety and steps back 2 m (nothing lost).
- Tests: 7 environments, easy mode cannot end the run. Rebuilt game.js (61.6 KB). Headless age 3, seaside run: no errors.

### sky_ace, tests 10 -> 10
- 2 new stages (10 total): «حديقة القمر / Moon Garden» (night colours, UFO boss) and «بوابة قوس قزح / Rainbow Gate» (fortress boss), with their own themes (night stars on stage 9). Difficulty curve, robot test (clears all 10 stages with bosses) and save normalisation extended. game.js 121.5 KB. Headless: stage 10 plays, no errors; stage menu fits at 844x390.
- Existing tutorial and easy mode untouched.

### splash_race, tests 12 -> 13
- New pickup: life rings (3 per course, 4 from round 4). Picking one up saves the next bump (a bumper, noodle or wall) with a 1 s grace; toasts in Arabic/English. Easy mode (age <= 4) starts with one ring.
- The round list and stamp album (ids frozen by tests) were NOT touched. Test added for pickup, save and grace. game.js 157.9 KB. Headless round 1: no errors.

### rain_circuit, tests 7 -> 8
- 2 new rounds (8 total): «كورنيش بحري بالليل» and «نهائي ليلة العاصفة» (night: dark sky, fog, moon light, darker grass; no painted backdrop so no 404). Heavier rain, rivals slightly faster. Robot test finishes both on the podium on 3 seeds. Old saves keep progress (unlock cap raised to 8). game.js 211.7 KB. Headless age 3 round 7: no errors.

### Not touched this pass
air_race, carnival_race, coastal_drive, dune_titans, highway_race, moto_race, summit_rush (already 6-20 content units each; no new content this pass).
