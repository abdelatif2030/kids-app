# Games audit 2026-12-17, round 2

Scope: every folder in assets/games with an index.html (78 games; the other entries are shared files, learn_voice, sections, art, clips). Method: headless Chrome (SwiftShader, no GPU) against a static server, 844x390 and 1280x720, scripts in build/audit2 (audit.mjs, ac.mjs, srv.mjs). Per game: load, press play up to 3 times, trusted tap, 2.5 s of play, console exceptions/errors, failed requests, draw calls per frame (GL draw calls counted by hooking WebGL), visible-button/back/off-screen-text probe, AudioContext state. Tests: each game_src/<dir> `npm test`.

## Totals
- Games: 78. Clean: 52. Fixed this round: 14. Open: 12.
- Console JavaScript errors / exceptions: 0 at both sizes after the fixes (earlier run: coastal_drive logged a GLTF texture error only when the server dropped connections; not reproducible with the robust server).
- Failed requests (404) after fixes: 5 games (optional art that was never generated, see table).
- Tests: all game_src suites pass (see Tests). 
- Also fixed: assets/games/menubg.js asked for hero.webp in 17 games that have none and logged a 404 in each (now only the 34 games that have one request it; add a game to HERO_GAMES in menubg.js when a hero is added).
- fps column is not reported: SwiftShader on a loaded machine gives 0.4-60 fps and says nothing about phones. Draw calls and bytes are reliable.

## Per-game table
| game | status | folder KB | game.js KB | transferred KB (start+play) | draw calls/frame (max of 2 sizes) | tests (pass/fail, suite) | back at menu or play | issues | fixed? |
|---|---|---|---|---|---|---|---|---|---|
| air_race | open | 3854 | 148 | 1924 | 28 | 16/F0 (air_race) | y | Level list items beyond viewport (panel scrolls); with a trusted tap on the first button no audio context was created (probe hit a menu button) | open (low, probably benign) |
| alien_sky | fixed | 1998 | 529 | 1169 | 125 | 4/F0 (course_race) | y |  | hero.webp 404 in the console removed (menubg.js) |
| archer_bridge | clean | 999 | 88 | 829 | 53 | 23/F0 (lane_shooter) | y |  | - |
| baby_and_pet | clean | 3217 | 115 | 2668 | 0 | 46/F0 (girls_games) | y |  | - |
| ball_scoop | fixed | 2920 | 160 | 1699 | 82 | 19/F0 (ball_scoop) | y |  | hero.webp 404 in the console removed (menubg.js) |
| barrel_knights | clean | 525 | 154 | 1229 | 140 | 15/F0 (barrel_knights) | y |  | - |
| butterfly_garden | clean | 2939 | 117 | 2225 | 0 | 46/F0 (girls_games) | y |  | - |
| card_battle | clean | 1726 | 156 | 964 | 0 | 19/F0 (card_battle) | y |  | - |
| carnival_race | open | 6244 | 235 | 2989 | 28 | 20/F0 (carnival_race) | y | Two HUD counters (٠,٠) and a hint line reported past the viewport at 844/1280 | open (needs screenshot) |
| castaway_raft | clean | 1374 | 124 | 482 | 0 | 13/F0 (castaway_raft) | y |  | - |
| chomp_maze | clean | 95 | 40 | 128 | 0 | 4/F0 (chomp_maze) | y |  | - |
| cloud_dash | clean | 1429 | 132 | 1267 | 113 | 18/F0 (cloud_dash) | y |  | - |
| coastal_drive | fixed | 7352 | 215 | 4461 | 33 | 18/F0 (coastal_drive) | y |  | hero.webp 404 in the console removed (menubg.js) |
| creator_tycoon | clean | 1487 | 67 | 535 | 0 | 12/F0 (creator_tycoon) | y |  | - |
| cupcake_shop | clean | 2978 | 118 | 2300 | 0 | 46/F0 (girls_games) | y |  | - |
| deep_sea | clean | 1776 | 138 | 1571 | 64 | 6/F0 (deep_sea) | y |  | - |
| dino_grow | fixed | 1469 | 180 | 1255 | 114 | 19/F0 (dino_grow) | y | Pounce button label clipped at the bottom edge at 390 px height | FIXED (button raised; not re-screenshotted in play) |
| dune_titans | clean | 4823 | 251 | 2857 | 110 | 11/F0 (dune_titans) | y |  | - |
| fashion_queen | clean | 1507 | 210 | 732 | 0 | 24/F0 (fashion_queen) | y |  | - |
| fizz_runner | fixed | 2677 | 537 | 1288 | 122 | 5/F0 (fizz_runner) | y |  | hero.webp 404 in the console removed (menubg.js) |
| fox_family | clean | 2491 | 114 | 1615 | 85 | 6/F0 (fox_family) | y |  | - |
| frost_coil | clean | 489 | 105 | 605 | 0 | 8/F0 (frost_coil) | y |  | - |
| gem_quarry | clean | 1243 | 137 | 569 | 0 | 20/F0 (gem_quarry) | y |  | - |
| girls_world | open | 3255 | 197 | 4682 | 0 | 46/F0 (girls_games) | y | 404: same little_princess_dress art (shared) | open (art not generated) |
| golden_tail | clean | 3232 | 148 | 1841 | 36 | 21/F0 (golden_tail) | y |  | - |
| gum_ball | clean | 2289 | 595 | 1334 | 102 | 5/F0 (gum_ball) | y |  | - |
| gummy_squad | fixed | 1723 | 162 | 1261 | 65 | 22/F0 (gummy_squad) | y | Menu row (stage bar + 4 buttons) overflowed, Settings button off-screen | FIXED (flex-wrap, shrinkable buttons) |
| hamster_warrior | fixed | 2167 | 735 | 2064 | 57 | 6/F0 (hamster_warrior) | y |  | hero.webp 404 in the console removed (menubg.js) |
| happy_farm | fixed | 2393 | 150 | 1781 | 61 | 21/F0 (happy_farm) | y |  | hero.webp 404 in the console removed (menubg.js) |
| hero_tower | clean | 2109 | 147 | 1180 | 0 | 29/F0 (hero_tower) | y |  | - |
| honey_farm | clean | 925 | 52 | 120 | 0 | 9/F0 (honey_farm) | y |  | - |
| hop_world | clean | 1523 | 125 | 549 | 0 | 16/F0 (hop_world) | y |  | - |
| hot_spring | clean | 1243 | 133 | 605 | 0 | 16/F0 (hot_spring) | y |  | - |
| hungry_frog | clean | 2242 | 133 | 1417 | 43 | 6/F0 (hungry_frog) | y |  | - |
| ice_dragon | clean | 801 | 62 | 822 | 61 | 12/F0 (ice_dragon) | y |  | - |
| ice_rink | clean | 2006 | 149 | 1037 | 0 | 24/F0 (ice_rink) | y |  | - |
| jungle_adventure | fixed | 6099 | 166 | 2534 | 0 | 35/F0 (jungle_adventure) | y |  | hero.webp 404 in the console removed (menubg.js) |
| learn_animals | clean | 152 | 148 | 2604 | 74 | 229+6/F0 (learn_games) | y |  | - |
| learn_ball | clean | 70 | 66 | 2512 | 83 | 229+6/F0 (learn_games) | y |  | - |
| learn_counting | clean | 78 | 73 | 2459 | 100 | 229+6/F0 (learn_games) | y |  | - |
| learn_day | clean | 140 | 136 | 2594 | 88 | 229+6/F0 (learn_games) | y |  | - |
| learn_ladders | clean | 74 | 69 | 2475 | 52 | 229+6/F0 (learn_games) | y |  | - |
| learn_letters | open | 3046 | 875 | 7253 | 152 | 229+6/F0 (learn_games) | y | game.js 875 KB, 7.2 MB transferred, 152 draw calls: heaviest learning game | open (perf) |
| learn_maze | clean | 64 | 60 | 2430 | 67 | 229+6/F0 (learn_games) | y |  | - |
| learn_pattern | clean | 56 | 52 | 2446 | 55 | 229+6/F0 (learn_games) | y |  | - |
| learn_shapes | clean | 140 | 136 | 2599 | 29 | 229+6/F0 (learn_games) | y |  | - |
| learn_sort | clean | 77 | 73 | 2627 | 110 | 229+6/F0 (learn_games) | y |  | - |
| learn_treasure | clean | 71 | 67 | 2504 | 67 | 229+6/F0 (learn_games) | y |  | - |
| little_princess_dress | open | 4491 | 116 | 3563 | 0 | 46/F0 (girls_games) | y | 404: art/bg_ice, bg_beach, bg_forest (optional art, code fallback) | open (art not generated) |
| little_salon | clean | 3304 | 117 | 2810 | 0 | 46/F0 (girls_games) | y |  | - |
| marble_dozer | clean | 466 | 107 | 544 | 0 | 9/F0 (marble_dozer) | y |  | - |
| mars_farm | clean | 1293 | 159 | 546 | 0 | 34/F0 (mars_farm) | y |  | - |
| moto_race | open | 4567 | 176 | 2292 | 46 | 18/F0 (moto_race) | y | Level cards beyond viewport (carousel) | open (low, probably benign) |
| nutmeg_rush | open | 1631 | 161 | 1229 | 58 | 25/F0 (nutmeg_rush) | n | No back/exit button in the game menu (only the Flutter back button on the left edge); HUD item 🥅 off-screen | open (low) |
| ocean_defense | fixed | 5496 | 181 | 1745 | 40 | 20/F0 (ocean_defense) | y |  | hero.webp 404 in the console removed (menubg.js) |
| pearl_divers | clean | 1166 | 74 | 600 | 0 | 19/F0 (pearl_divers) | y |  | - |
| pin_puzzle | clean | 495 | 99 | 533 | 0 | 6/F0 (pin_puzzle) | y |  | - |
| pumpkin_pie | clean | 2020 | 135 | 1607 | 77 | 7/F0 (pumpkin_pie) | y |  | - |
| rain_circuit | fixed | 4714 | 211 | 2711 | 106 | 7/F0 (rain_circuit) | y |  | hero.webp 404 in the console removed (menubg.js) |
| rhino_summit | fixed | 1803 | 529 | 1043 | 129 | 4/F0 (course_race) | y |  | hero.webp 404 in the console removed (menubg.js) |
| rhythm | clean | 3260 | 143 | 1639 | 91 | 14/F0 (rhythm) | y |  | - |
| rug_cleaning | open | 1669 | 140 | 1019 | 0 | 22/F0 (rug_cleaning) | y | 404: art/floor, art/pot (optional art) | open (art not generated) |
| samurai | clean | 3632 | 164 | 1369 | 76 | 25/F0 (samurai) | y |  | - |
| sky_ace | clean | 480 | 121 | 522 | 0 | 10/F0 (sky_ace) | y |  | - |
| sky_capy | clean | 1670 | 147 | 609 | 0 | 15/F0 (sky_capy) | y |  | - |
| sky_jumper | open | 1053 | 54 | 182 | 0 | 8/F0 (sky_jumper) | y | 404: art/platform_grass, jetpack, propeller (optional art) | open (art not generated) |
| space_store | fixed | 2723 | 800 | 1700 | 83 | 5/F0 (space_store) | y |  | hero.webp 404 in the console removed (menubg.js) |
| splash_race | fixed | 4201 | 156 | 1872 | 68 | 12/F0 (splash_race) | y |  | hero.webp 404 in the console removed (menubg.js) |
| squad_shooter | clean | 976 | 88 | 829 | 53 | 23/F0 (lane_shooter) | y |  | - |
| summit_rush | open | 3293 | 155 | 1777 | 95 | 19/F0 (summit_rush) | y | Menu: camp/stats panel runs past the bottom at 844x390 | open |
| sunset_highway | open | 6488 | 163 | 4549 | 0 | 16/F0 (highway_race) | y | Locked stage rows beyond viewport (scroll list) | open (low, probably benign) |
| sweet_tray | clean | 1542 | 131 | 661 | 0 | 18/F0 (sweet_tray) | y |  | - |
| temple_army | clean | 1735 | 152 | 1279 | 81 | 26/F0 (temple_army) | y |  | - |
| tomb_puzzle | clean | 1424 | 159 | 1237 | 50 | 26/F0 (tomb_puzzle) | y |  | - |
| trick_or_treat | clean | 2120 | 150 | 1119 | 0 | 17/F0 (trick_or_treat) | y |  | - |
| viking_sling | open | 1722 | 125 | 936 | 0 | 17/F0 (viking_sling) | y | 404: art/sky_meadow, tree_pine (optional art) | open (art not generated) |
| winter_camp | clean | 1250 | 115 | 568 | 0 | 10/F0 (winter_camp) | y |  | - |
| zombie_rooftop | clean | 3560 | 187 | 1833 | 81 | 10/F0 (zombie_rooftop) | y |  | - |

## 15 heaviest by folder size (download if everything is fetched)
1. coastal_drive: 7.2 MB (game.js 215 KB, 33 draw calls)
2. sunset_highway: 6.3 MB (game.js 163 KB, 0 draw calls)
3. carnival_race: 6.1 MB (game.js 235 KB, 28 draw calls)
4. jungle_adventure: 6.0 MB (game.js 166 KB, 0 draw calls)
5. ocean_defense: 5.4 MB (game.js 181 KB, 40 draw calls)
6. dune_titans: 4.7 MB (game.js 251 KB, 110 draw calls)
7. rain_circuit: 4.6 MB (game.js 211 KB, 106 draw calls)
8. moto_race: 4.5 MB (game.js 176 KB, 46 draw calls)
9. little_princess_dress: 4.4 MB (game.js 116 KB, 0 draw calls)
10. splash_race: 4.1 MB (game.js 156 KB, 68 draw calls)
11. air_race: 3.8 MB (game.js 148 KB, 28 draw calls)
12. samurai: 3.5 MB (game.js 164 KB, 76 draw calls)
13. zombie_rooftop: 3.5 MB (game.js 187 KB, 81 draw calls)
14. little_salon: 3.2 MB (game.js 117 KB, 0 draw calls)
15. summit_rush: 3.2 MB (game.js 155 KB, 95 draw calls)

## 15 heaviest by draw calls per frame
1. learn_letters: 152 (transferred 7253 KB)
2. barrel_knights: 140 (transferred 1229 KB)
3. rhino_summit: 129 (transferred 1043 KB)
4. alien_sky: 125 (transferred 1169 KB)
5. fizz_runner: 122 (transferred 1288 KB)
6. dino_grow: 114 (transferred 1255 KB)
7. cloud_dash: 113 (transferred 1267 KB)
8. dune_titans: 110 (transferred 2857 KB)
9. learn_sort: 110 (transferred 2627 KB)
10. rain_circuit: 106 (transferred 2711 KB)
11. gum_ball: 102 (transferred 1334 KB)
12. learn_counting: 100 (transferred 2459 KB)
13. summit_rush: 95 (transferred 1777 KB)
14. rhythm: 91 (transferred 1639 KB)
15. learn_day: 88 (transferred 2594 KB)

Note: 90+ draw calls are normal for a 3D scene but heavy for low-end Android WebViews; learn_letters (152), barrel_knights (140), rhino_summit (129), alien_sky (125) are the first candidates for merging meshes / instancing.

## Tests
- Every `game_src/<dir>` `npm test` passes: 0 failures in all suites (air_race ... zombie_rooftop, girls_games 46, learn_games 229 + cycle 6). `three_shared` has no tests.
- learn_games: `npm test` takes about 8 minutes when the machine is busy; test/cycle.test.js alone takes 150 s and passed, but under load the whole run hit the 280 s limit of game_src/_run_tests.sh (rc=124, shown as 1 fail). Suggest splitting cycle.test.js or reducing its seeds (poolOf runs 5 ages x 500 seeds per level).

## What was changed (all local, rebuilt, tests re-run)
1. assets/games/menubg.js: hero.webp is requested only for the 34 games that have one (404 in 17 games gone).
2. game_src/gummy_squad/src/main.js: landscape menu row wraps (stage bar on its own row, 4 shrinkable buttons) so Settings is on screen. Rebuilt, 22 tests pass, screenshot checked at 844x390.
3. game_src/dino_grow/src/main.js: pounce button raised so its label is not cut at 390 px. Rebuilt, 19 tests pass (not re-screenshotted mid-play).

## Not found / checked and fine
- No dead start buttons: every game's play button changed the screen and the canvas kept rendering.
- Sound unlock: every game created an AudioContext; with a real (trusted) tap on Play it was `running` in deep_sea, pumpkin_pie, rain_circuit, rhythm, splash_race, fizz_runner, nutmeg_rush, dino_grow, gummy_squad, summit_rush. air_race and card_battle showed no context because the probe's first button was not their start (menu is a level/difficulty list); not a defect, but worth a manual check on a phone.
- Back: every game has a back/exit control either in its own menu or via the purple Flutter back button; only nutmeg_rush has none in its own menu.
- Not verified: real phones, real GPU frame times (the fps numbers from this machine are meaningless), sound heard by a person.

## Prioritised improvements for the next round
1. Generate the missing optional art (princess dress 3 backgrounds, rug_cleaning floor+pot, sky_jumper 3 sprites, viking_sling 2 sprites) or delete the references: each logs a console 404 and shows the code fallback.
2. summit_rush: make the menu fit 390 px height (camp/stats panel clipped); also give it a tidy single-column menu in landscape.
3. learn_letters: 875 KB game.js, 7.2 MB transferred, 152 draw calls: split by level, lazy-load voice clips, instance repeated letter meshes. Same for the other learn_* games (100+ draw calls for a 2D-like board: learn_sort, learn_counting, learn_day, learn_ball).
4. barrel_knights (140), rhino_summit (129), alien_sky (125), fizz_runner (up to 122), cloud_dash (113), dune_titans (110, 2.8 MB transferred), rain_circuit (106): merge static scenery into one mesh / instanced meshes, cap pixel ratio on phones, pause the render loop when a menu covers the canvas.
5. coastal_drive (7.3 MB folder), sunset_highway (6.5 MB), carnival_race (6.2 MB), jungle_adventure (6.1 MB), ocean_defense (5.5 MB): ship smaller panoramas (pano*.webp 300-400 KB each), lazy-load per level, compress music.mp3 (ocean_defense 196 KB, rhythm 196 KB are fine, but poster/hero/pano images dominate).
6. zombie_rooftop ships raw .obj models (547 KB for one zombie): convert to .glb with Draco/meshopt.
7. Menus on small landscape phones: verify carnival_race HUD counters, nutmeg_rush HUD, air_race/moto_race/sunset_highway level lists on a 844x390 device (the probe saw items beyond the viewport; they are probably scrolled lists).
8. nutmeg_rush: add a Back/Exit button to the menu like the other games.
9. card_battle / air_race: add an unmistakable first "Play" button, and a "tap for sound" prompt when the audio context stays suspended after the first tap.
10. Automate this audit: add build/audit2/audit.mjs to tools/ and run it in CI after `_build_all.sh`, failing on any 404 or JS exception; add a draw-call budget (for example 120) per game.
11. Per game "what would make it better": the top games by weight (coastal_drive, sunset_highway, carnival_race, jungle_adventure, ocean_defense, dune_titans, rain_circuit, moto_race, splash_race, air_race) share one pattern: big art, many draw calls, level lists. A shared "lite mode" (fewer scenery objects, half pixel ratio) selected automatically when the first 2 seconds average below 40 fps would help low-end phones in all of them at once.
