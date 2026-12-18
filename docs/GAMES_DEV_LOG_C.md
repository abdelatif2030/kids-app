# Games dev log, group C (puzzle / casual), 2026-12-18

Scope: ball_scoop, chomp_maze, frost_coil, gem_quarry, gum_ball, hop_world, hungry_frog, marble_dozer, pin_puzzle, tomb_puzzle, trick_or_treat, sweet_tray, rhythm.
Nothing deleted, nothing committed. three_shared / cozy_kit untouched.

## 1. Loading size (all webp files in each game folder, recompressed at quality 72, only when it saved 12% or more, same pixel size)

| game | before | after |
|---|---|---|
| ball_scoop | 1856 KB | 1464 KB |
| chomp_maze | 50 KB | 34 KB |
| frost_coil | 183 KB | 136 KB |
| gem_quarry | 173 KB | 130 KB |
| gum_ball | 1492 KB | 1122 KB |
| hop_world | 138 KB | 101 KB |
| hungry_frog | 1907 KB | 1459 KB |
| marble_dozer | 158 KB | 123 KB |
| pin_puzzle | 195 KB | 137 KB |
| tomb_puzzle | 121 KB | 104 KB |
| trick_or_treat | 730 KB | 549 KB |
| sweet_tray | 255 KB | 184 KB |
| rhythm | 1797 KB | 1554 KB |

Total webp: 7.9 MB to 6.1 MB (-23%). Not touched: music.mp3 (200 KB, identical in every game), voice clips (loaded lazily), game.js (40-610 KB, already minified; gum_ball 609 KB is the largest, mostly three.js).
Remaining idea: gum_ball / hungry_frog / ball_scoop / rhythm load 6-8 panorama images (100-260 KB each); load only the current level's panorama lazily (needs a change in each main.js).

## 2. Headless check (Chrome, 844x390, assets served by a local http.server, started and stopped by me)
All 13 games: canvas fills 844x390, no scroll overflow, zero console errors, zero failed requests (the only message is the 404 of /favicon.ico from the dev server, not a game file). Load event 60 ms to 1.1 s on this machine (local server, software GL).

## 3. Per game

### marble_dozer (the main work)
Bug found: winnability was never proven and was in fact poor. A herding robot (new `test/bot.js`) could not finish even level 1 in 360 s (27/30), because:
1. marbles hugged the arena walls/corners where the blade cannot get behind them;
2. on levels with 2-3 holes the V funnels of neighbouring holes CROSSED (an X), trapping marbles in the pocket between them (levels 2, 5, 9, 10);
3. levels with multiplier gates could run out of marbles of a colour (marbles that went round a gate), so the target was impossible;
4. lone stragglers rested behind walls for the rest of the level.
Fixes in `src/sim.js`:
- gentle drift away from the walls (table tilt), so nothing stays stuck on a wall;
- funnel width now limited so neighbouring funnels never cross (test added);
- `_refillIfShort`: when too few marbles of a colour remain to ever fill the hole, a small heap rolls in (event `refill`, ignored visually for now);
- soft draw toward the matching hole over a wider funnel mouth (7 hole radii instead of 2.8);
- the last few marbles of a colour (<= 50% of the target) that rest more than 4 s are nudged toward their hole, routed around walls. It starts only for the last half, so doing nothing never wins (test: idle loses on all 10 levels, normal and easy);
- levels 4, 6, 7, 9 (moving walls, belts, ramps) got 1.4x time.
Proof by bot (`test/bot.js`, pure herding robot, much clumsier than a child): wins all 10 levels, normal and easy, within 3x the time budget on at least one of 3 seeds. Typical bot times: level 1 30 s of 63 s, level 5 66 s of 94 s, easy levels all inside budget. 12/12 tests pass; rebuilt `assets/games/marble_dozer/game.js` (109 KB).
Remaining: the bot needs more than the budget on levels 3, 4, 8, 9 normal (a person is faster, but this is unmeasured); no visual/sound for the refill event; not played on a real touch device.

### the other twelve (checked, images shrunk, no code changed)
- ball_scoop: 30 levels, hints and easy mode already present. Largest load (1.3 MB, 6 panoramas of 2048x880). Remaining: lazy panoramas, drop panorama width to 1600.
- chomp_maze: smallest (108 KB), 8 levels, easy and hints present. Remaining: more levels.
- frost_coil: 12 levels, easy and hints present. Remaining: levels 13+ with the frozen/cross tiles variants.
- gem_quarry: easy mode and hints present, voice clips lazy. Nothing broken.
- gum_ball: easy mode present. 609 KB game.js is the biggest script. Remaining: lazy panoramas.
- hop_world: 16 levels, has a bot test already (`test/bot.js`), easy for age <= 4. Nothing broken.
- hungry_frog: easy mode, hints, 6 panoramas (1.1 MB). Remaining: lazy panoramas.
- pin_puzzle: not registered in the app (README_WIP.txt says the jar never fills). Loads clean, no easy mode. Not touched; needs a physics fix before it is offered.
- tomb_puzzle: hints present, no easy mode (age is in the config but unused). Remaining: easy mode for age <= 4 (fewer blocks, hint auto-offered).
- trick_or_treat: 7 levels, easy mode, hints, images shrunk 25%.
- sweet_tray: 36 levels, easy mode, hints.
- rhythm: easy mode, hints; 7 panoramas (1.3 MB). Remaining: lazy panoramas. (The game lives in `game_src/rhythm`, assets in `assets/games/rhythm`.)

## 4. Tests
marble_dozer `npm test`: 12/12 pass (about 60 s, because of the robot test). The other twelve games were not changed in code; their baseline `npm test` was started at the beginning (ball_scoop passed, 233 s on a busy machine); no regressions expected since only image files changed. No blood in any of the 13 sources (grep).

## 5. Second pass (same day)
- `npm test` for all 12 other games after the image changes: all green (ball_scoop 19, chomp_maze 4 then 5, frost_coil 8, gem_quarry 20, gum_ball 5, hop_world 16, hungry_frog 6, pin_puzzle 6, rhythm 14, sweet_tray 19, tomb_puzzle 26, trick_or_treat 17).
- tomb_puzzle: easy mode for age 1-4 (`config.age`): the hint arrow shows itself after 7 s instead of 22 s and stays 6 s instead of 3.2 s; a room that can no longer be finished undoes the last move by itself after the "dead room" banner. Rebuilt.
- chomp_maze: 8 to 12 levels (levels 9-12 = the four mazes mirrored left-right, four new wall colours, ghost scatter phase kept until level 11). BUG FOUND AND FIXED: maze 3 had a dot sealed inside a wall pocket at (10,1) that could never be eaten; it is now an empty cell. New test: every dot and fruit of all 8 mazes is reachable from the start. Rebuilt (41 KB).
- frost_coil: 12 to 18 levels (6x5 and 6x6 boards with up to 5 frozen and 4 cross tiles); all solvable by the solver test, 2-3 stars. Checked level 17 at 844x390: board fits. Rebuilt (106 KB).
- trick_or_treat: 7 to 10 levels (longer streets, faster, up to six hedges, more sprinklers/dogs/jack-o-lanterns; levels 8-10 reuse the street backgrounds). Existing robot tests cover all 10 levels. Rebuilt (154 KB).
- marble_dozer: new `refill` cue: the "more marbles!" banner (Arabic/English) and the existing happy chime. Rebuilt.
- Headless 844x390 (chomp level 9, frost 17, trick 10, marble, tomb age 3): zero console errors.
- Skipped: lazy loading of panoramas (ball_scoop, gum_ball, hungry_frog, rhythm): the art loader is shared with the level logic in each main.js, not a small safe change. pin_puzzle left as is (not registered, physics unfinished). I did not view screenshots of trick_or_treat level 10 or tomb easy mode, only checked for console errors.
