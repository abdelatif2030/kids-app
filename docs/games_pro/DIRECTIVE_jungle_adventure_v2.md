# Directive (owner order, 2026-12-09): «مغامرة الأدغال / Jungle Adventure» v2, a deep upgrade, no stopping

To: the third Claude Code account (worker B). From: the manager, on the owner's order. The owner is asleep or busy: **nobody will answer questions.**
Read first: `docs/GAMES_PRO_BRIEF.md` (rules in section 2, hands-off list, section 9 isolation), `docs/JUNGLE_ADVENTURE.md`,
`docs/REVIEW_jungle_adventure.md`, `docs/ORIGINAL_BRIEFS.md` (the owner's brief for this game), `docs/games_pro/AUDIT_ALL_GAMES.md` (branch `games-pro/audit-all-games`).
Everything in `DIRECTIVE_carnival_race_overnight.md` (working loop, hard limits, "if something goes wrong") applies here too. Same standing order as worker A.

## Why this game
It is the owner's own early game (a young explorer runs through ancient ruins; tap = jump, hold = higher, wall-kicks, beetles/bats/spikes/pits, 3 levels,
coins, jade relics, power-ups, heroes آدم / نور and a clothes shop). It scores well in the audit, so this is a DEPTH upgrade, not a rewrite.
Today: plain JS canvas, about 3,600 lines, `game.js` about 170 KB, one test file (`test/sim.test.js`). Keep the `jungle_adventure` save key compatible and the name.

## Setup (own clone, never touch C:\dev\rehlaty or C:\dev\rehlaty_games)
`C:\dev\rehlaty_games2`, branch `games-pro/jungle-adventure-v2` from `origin/feature/rehlaty`. Sparse checkout only: `game_src/jungle_adventure`, `game_src/cozy_kit`,
`assets/games/jungle_adventure`, `docs/games_pro`, `docs/JUNGLE_ADVENTURE.md`, `docs/REVIEW_jungle_adventure.md`. Build/test: `cd game_src/jungle_adventure; npm install; npm test; npm run build`.
Touch only `game_src/jungle_adventure/`, `assets/games/jungle_adventure/`, `docs/games_pro/`. Push only your branch and tags. Never push to `feature/rehlaty` or `demo-site`.

## Phase 1: the feel of running and jumping
- Fair, kind physics: coyote time, jump buffering, variable jump height with a smooth curve, wall-kick that always feels earned, soft landing squash, gentle auto-help at pits for age 3.
- Beetle stomp with a generous hit area, bounce and a coin pop; bats and spikes that give a soft knock-back (hearts as today; easy mode for age 3 loses nothing).
- Camera: look-ahead, smooth damping, gentle zoom on big jumps, never nauseating, reduce-motion safe.
- Deterministic sim tests for jump height, coyote, wall-kick, stomp, knock-back; a robot that finishes every level on easy and normal.

## Phase 2: the world looks painted and alive
- Layered parallax (4-6 layers), light shafts through trees, floating dust and fireflies, swaying vines and leaves, water with ripples and reflections, glowing ruins and runes.
- Characters with real animation: idle, run (secondary motion on hair and scarf), jump, fall, wall-slide, win dance; beetles, bats, birds, monkeys, butterflies that react softly.
- Each level its own look and time of day (dawn trail, misty sunken ruins, golden temple); set pieces (rolling vines, a waterfall, a collapsing bridge that is gentle and fair).
- All art stays drawn in code, or uses the owner's pictures already in the repo. Quality tiers that auto-drop; 60 fps target, 30 fps floor at 4x CPU slowdown.

## Phase 3: sound that sells it (synthesised)
- Layered adaptive music per level (calm base, rhythm when running, bright layer near the goal), footsteps on different ground, jump/land/stomp/coin/relic stingers,
  ambience (birds, insects, water, wind in ruins), ducking when a voice clip plays, no clicks at loop points, no clipping. Use existing Egyptian-Arabic clips only; list new lines in `V2_VOICE_REQUESTS.md`.

## Phase 4: more to play (depth without pressure)
- Grow from 3 to 6-8 levels (new places: waterfall cliff, glowing cave, tree-top village, river rapids), each short with 3 relics; a gentle boss moment that is funny, not scary (a giant sleepy stone frog you tiptoe past).
- Heroes and shop: more outfits, hats, backpacks, trails, pets that follow you; paid ONLY with coins collected by playing/finishing (never real money, never time spent, nothing lost).
- Modes: Story (levels in order), Free Run (endless gentle runner with coin trails), Time-Free Explore (no clock at all), a daily "find the golden idol" is NOT allowed (no streaks, no daily nudges).
- A results scene with stars, a relic gallery, a short celebration; picture tutorial with existing voice clips; parent settings (difficulty, reduced motion, sound).

## Phase 5: polish, accessibility, proof
- Big targets (>= 56 px), RTL/Arabic first, safe areas, keyboard play on web, colour-blind safe, mute, large-text option, pause on app switch, damaged saves, rotate/resize, audio unlock on first touch.
- Proof: headless Chrome with real touch at 844x390, 932x430, 1024x768, 1366x1024; no console errors; perf numbers at 4x CPU slowdown; a written play-through of every level and mode.

## Budgets
`game.js` up to 450 KB (170 KB today); any extra file under 150 KB; no new npm packages; all rules of section 2 of the brief. Not tested on a real phone and sound not heard by a person: say so.

## Working loop and standing order (same as worker A, no gates)
After each phase or item: `npm test`, `npm run build`, one commit, tag `jb-<item>`, push the branch, line in `V2_LOG.md`, then continue at once. Keep `V2_DECISIONS.md`,
`V2_CHECKLIST.md` (honest DONE/PARTIAL/TODO), `V2_VISUAL_NOTES.md` (what a person will notice and where to see it), and refresh `V2_FINAL_REPORT.md` every 3 hours.
Never ask, never end your turn with a question or summary, retry once then skip, revert an item after 3 failed tries. After phase 5: invent child-visible features, then run the quality loop
(play two levels as a robot and as a scripted toddler, fix the three worst problems, profile, re-read Arabic strings, rule check) again and again. Write commit-message files inside your clone only.
The manager builds your branch in a temporary folder and plays it; nothing reaches the demo or the stores unless the owner approves after playing it.
