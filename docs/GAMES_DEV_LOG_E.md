# GAMES_DEV_LOG_E — Group E (adventure), 2026-12-18

Method: headless Chrome (CDP) against `python -m http.server` on assets/ (own port, stopped afterwards), 844x390 and 1024x768, 5-6 s after load, plus a scripted menu -> play click-through at 844x390 for cloud_dash, deep_sea, dino_grow, fox_family. Checked console errors, failed/404 requests, canvas bounds, page scroll size.

## Result for all 9 games
- Zero console errors, zero failed requests (only the harmless `/favicon.ico` 404 from the plain test server; one transient ERR_CONNECTION_REFUSED on hero_tower that did not repeat).
- Canvas fills the viewport exactly at both sizes, no page scroll, nothing off screen.
- Every game already has an easy mode for age <= 4 and no blood (defeats pop into stars/puffs).
- All `npm test` pass after the changes: cloud_dash 18, deep_sea 6, dino_grow 19, fox_family 6, golden_tail 21, hero_tower 29, jungle_adventure 35, nutmeg_rush 25, ocean_defense 20.

## Sizes (all .webp re-encoded q68 only where it saved >= 15%; same file names/dimensions, nothing deleted)
| game | webp before KB | webp after KB | saved |
|---|---|---|---|
| cloud_dash | 175 | 149 | 26 |
| deep_sea | 1435 | 1081 | 354 |
| dino_grow | 166 | 115 | 51 |
| fox_family | 2174 | 1578 | 596 |
| golden_tail | 1733 | 1483 | 250 |
| hero_tower | 771 | 652 | 119 |
| jungle_adventure | 3415 | 3254 | 161 |
| nutmeg_rush | 154 | 106 | 48 |
| ocean_defense | 1855 | 1533 | 322 |
Total about 1.93 MB less. game.js sizes unchanged (136-215 KB source, already minified) except deep_sea rebuilt (141.5 -> 140.3 KB). Largest remaining single files: each game's music.mp3 (196 KB), fox_family poster 321 KB, jungle sky art ~200 KB. First-load transfer at 844x390 after: cloud_dash ~1.0 MB, deep_sea 0.4, dino_grow 0.27, fox_family 0.34, golden_tail 0.5, hero_tower 0.4, jungle_adventure 1.8 (31 requests), nutmeg_rush 0.28, ocean_defense 0.19 (numbers include browser cache effects between runs).

## Per game
- cloud_dash: clean; sizes above. Remaining: first load 1 MB because music + poster; could lazy-load music after first tap.
- deep_sea: fixed pause/menu cards at 844x390 (the last button overlapped the bubble frame's bottom coral): `.ds-card` bottom padding u*4 -> u*8 (src/ui.js), rebuilt. Not re-screenshotted after the fix. Six levels already exist.
- dino_grow: clean (9 fossil levels). Remaining: none found.
- fox_family: biggest saving (-596 KB panoramas). Remaining: poster.webp 321 KB is the heaviest file.
- golden_tail: clean. Levels are frozen by tests (one pano per level, fixed names/clock list), so new levels were NOT added.
- hero_tower: clean.
- jungle_adventure: heaviest game (3.2 MB art, 31 requests); art mostly already well compressed. Remaining: lazy-load sky_*.webp per level.
- nutmeg_rush: clean (12 levels).
- ocean_defense: clean (10 levels).

## Not done
New levels/powers: existing tests freeze level lists and per-level art in several games and every game already has 6-12 levels, so no gameplay content was added this pass. No real-device or sound testing.

## Second pass (development) — 2026-12-18
Added from code, with tests updated/added; every game rebuilt (`npm run build`) and `npm test` green (cloud_dash 19, deep_sea 7, dino_grow 20, fox_family 7, golden_tail 22, hero_tower 30, jungle_adventure 36, nutmeg_rush 25, ocean_defense 21).

| game | added |
|---|---|
| deep_sea | Levels 7 «حديقة المرجان» (Coral Garden: pink/gold palette, squid task of 4) and 8 «أخدود القمر» (Moonlit Trench: moonlit blue palette, shark boss), two new BIOME looks. Tests: 8 levels, saves clamp to 8, robot wins both. Pause/menu card padding fix (see pass 1). |
| fox_family | Levels 7 «تلة القطارات» (train-heavy hill) and 8 «نهر الجليد» (frozen river), speeds 1.55/1.6; menu map now 4 columns x 2 rows with icons 🚂 🧊 (the old 3-column map had only 6 icons). Test: 8 levels, well-formed lanes, robot reaches home on all (level 8: 3 of 4 seeds in 240 s; the robot, not the level, is the limit). |
| dino_grow | 10th fossil site «بحيرة قارون» (Lake Qarun, own look, boss, 10 species mix). Tests updated 9 -> 10 (saves, unlocks, album) and a robot win on normal + easy. |
| golden_tail | Easy aid: the player's grab radius is 1.3x in easy mode (little hands). New test. Levels NOT added: tests tie each level to its own panorama and fixed clocks. |
| ocean_defense | Easy aid: the fortress slowly mends itself (+1.5 wall/s) in easy mode only. New test. Levels NOT added: each reef needs a recorded narration clip (voice test) and a variant backdrop. |
| cloud_dash | Easy aid: calm start 64 m instead of 34 m for the youngest (nothing in the first 60 m, tested on all 10 levels). |
| hero_tower | Easy aid: a bobbing 👇 over the next thing in the floor's winning plan (new `Tower.nextStep()`, tested). |
| jungle_adventure | Easy aid: coins within 3 m drift to the explorer without a magnet (normal mode unchanged, tested). |
| nutmeg_rush | Nothing new this pass (12 levels = 4 venues x 3 is frozen by tests; easy mode already slows defenders). |

Checks: deep_sea level 7/8 played headless at 844x390 (clean, screenshot reviewed); fox menu with 8 levels screenshotted and fits; fox level 8 started. dino level 10: sim robot test only (I could not drive its level menu headless, so no screenshot). Not done: first-play tutorial hints beyond what exists, new enemy/obstacle types, the deep_sea pause card was not re-screenshotted.
Note: calling `crStart()` by hand on a page that already auto-started shows an intermittent three.js `getUniforms ... trim` exception (old game's WebGL context disposed); it also appears on untouched levels, so it is a test-harness artifact, not seen in normal loads.
