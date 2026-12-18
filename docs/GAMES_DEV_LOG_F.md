# GAMES_DEV_LOG_F (group F: girls, fashion_queen, learning) — 2026-12-18

Method: headless Chrome 844x390 (CDP), assets served from `assets/` on a private port (started and stopped by this agent), fresh cache, one tap in the middle, 2.5 s wait. Checked: console errors, failed requests, HTTP >= 400, bytes loaded.

## Result of the console / network check (all 18 pages)
Zero JS exceptions, zero failed requests, zero 404 except `/favicon.ico` (comes from the test server root, not from the app). No empty screens.

## Load weight (KB over the network, startup + first tap)
| game | before | after |
|---|---|---|
| little_princess_dress (art 3910 -> 2790 KB) | 3551 | 2542 |
| baby_and_pet (art 2647 -> 1903) | 2637 | 1936 |
| little_salon (art 2676 -> 1916) | 2768 | 2029 |
| cupcake_shop (art 2409 -> 1756) | 2272 | 1707 |
| butterfly_garden (art 2331 -> 1777) | 2218 | 1715 |
| girls_world (art 1526 -> 1118) | 2868 | 2391 |
| learn_maze / sort / treasure / day / ladders / ball / pattern / counting / shapes / animals | 2.3-2.6 MB each | 1.37-1.52 MB each (about -1.0 MB each) |
| fashion_queen | 728 | 728 (already light, 15 requests) |
| learn_letters | 7002 (first tap enters a world) | unchanged (it needs the words) |

### What was changed
- Girls games: every `art/*.webp` of the 6 folders re-encoded in place (quality 78, backgrounds wider than 1152 px scaled to 1152, items taller than 360 px scaled to 360; a file is only replaced when it gets at least 10% smaller; aspect ratios kept, the games use `naturalWidth/naturalHeight`). Nothing deleted. Screenshot of the dress game checked after the change.
- Learning games: `Voice` (game_src/learn_games/src/kit/voice.js) loaded three big scripts in EVERY learning game: `examples.js` (632 KB), `extra_words.js` (428 KB), `extra_art_dims.js`. Only the letters game reads them. Moved into `Voice.wantWords()`, called only by `letters/main.js`. The ten other games no longer download about 1 MB each. The manifest (`manifest.js`, 531 KB, the clip list) is still loaded by all (needed for voice).
- learn_letters `game.js`: 897,637 -> 897,719 bytes (still 0.88 MB; 570 KB of it is word data: voiced.json 147, italian 92, english 71, french 55, german 52 KB). Not split: those lists are imported synchronously to build the level tables; lazy loading needs a refactor (remaining).
- Draw calls (letters, home scene): measured 138 (121 main pass + 17 shadow pass, 93 visible meshes). The 2026-12-17 `bake.js` already merges static scenery; the rest are textured pictures (one texture each) and the characters. Not reduced further (merging would need a texture atlas / instancing, remaining).

## Development
- Ages 7-8 (the app is now 1-8): the letters/words/maths question tiers had nothing for 7-8 (age 6 and above used [2,2,4]); ages 7-8 now use [1,2,5] (hardest questions most). `levels.js`.
- New test `test/ages_1_8.test.js`: every level (ALL_LEVELS) makes valid rounds (5 rounds, one right option, no duplicates) at every age 1-8 over 11 seeds.
- Girls games already had: second layers, magic extras, easy mode for age 3, one star only for a finished thing (see tests). No new girls content was added (the extra items need new pictures; none were invented).
- Staged word pictures (`assets/games/learn_staged_words`, 83 files) NOT wired: they have no approved Arabic text or audio, and many are actions/professions that need curation; wiring them would make silent questions.

## Tests
- learn_games: `node --test` 239 pass (before the final build) ; all `npm run build` outputs rebuilt.
- girls_games: 51 pass. fashion_queen: not changed, sim test unchanged.

## Remaining
- Split the four foreign-language word lists out of the letters bundle (lazy script).
- Girls games still wait for ALL pictures before building (`loadAll`); a priority list (first page + backgrounds) would cut the first paint further.
- learn_letters art folder (maps/win pictures 1600 px, 115-167 KB each) could be 1280 px.
- Nothing tested on a real phone; sound not listened to.

---
# Second pass (2026-12-18, later)

## Speed
- Girls games priority loading: `loadAll` (girls_games/src/kit/kit.js) now resolves as soon as the first-screen pictures are in; the guide fairies and the backgrounds of places 2-6 keep loading in the background (`art.__late`). New `liveArt(A)` gives the stage live `bgs`/`fairy` containers that are filled when the late pictures arrive (a not-yet-loaded one is simply the existing fallback gradient / no fairy). Used by dress, salon, pet, cupcake, garden. Same bytes, earlier start (about 0.7 MB per game no longer blocks the first screen).
- learn_letters `art/*_map.webp` and `*_win.webp` (1600 px) -> 1280 px, quality 78: 1057 KB -> 703 KB (aspect ratio kept).
- NOT done: lazy-loading the four foreign word lists and voiced.json. The levels are built at import time by filtering those lists (EN/DE/FR/IT_LEVELS) and `isVoiced` runs per question, so a lazy load needs a loader/ready-gate refactor and risks silent questions. Measured instead: `game.js` 897,719 B is 238 KB gzip / 176 KB brotli, so the real network cost with compression is small.

## Content (no new pictures, Arabic only, stars unchanged)
- Dress: 8 new magic extras drawn as emoji (unicorn, fairy, crystal ball, tulip, jewel, glasses, bow, sparkle): 12 -> 20 (`MAGIC`, `CATS.magic.count`).
- Salon: nail polish colours 8 -> 12.
- Learning: the youngest (ages 1-3) get the glowing right card after ONE wrong tap (older: two) in the letters/words/maths world (`LevelPlay.hint`). Spaced review of earlier words and tiers for ages 7-8 already existed (mem + tiers, see first pass).
- Tests: dress magic test updated; `ages_1_8.test.js` +1 test (hint). learn_games 240 pass, girls_games 51 pass. All game.js rebuilt (learn `npm run build`, girls `npm run build` + build:dress/salon/pet/cupcake/garden).

## Check
18 pages at 844x390: zero exceptions / failed requests (only the test server's /favicon.ico 404). Screenshots checked for all 6 girls games (hub, dress, salon, pet, cupcake, garden): render correctly, hub cards and place pictures present.
