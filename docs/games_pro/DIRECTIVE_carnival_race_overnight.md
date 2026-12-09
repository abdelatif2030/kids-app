# Overnight directive (owner order, 2026-12-09): carnival_race v2, all phases, no stopping

To: the second Claude Code account (worker). From: the manager, on the owner's order. The owner is asleep: **nobody will answer questions tonight.**
This REPLACES the "stop at each gate and wait for the owner's yes" rule of `DIRECTIVE_carnival_race_v2.md` for tonight only.
Everything else in that file and in `docs/GAMES_PRO_BRIEF.md` (rules in section 2, hands-off list, section 9 isolation) still applies in full.

## The goal
Make «سباق ملاهي الأبطال» a very, very strong game: realistic feel, beautiful, alive, deep, polished, children aged 3-6. Keep working until
every phase (1-5) is done, then the extra backlog below, and stop only when everything is finished and verified, or truly blocked.

## Working loop (repeat for each phase, no waiting)
1. Work on branch `games-pro/carnival-race-v2` in `C:\dev\rehlaty_games` only. Never touch `C:\dev\rehlaty`.
2. Phase done = `npm test` green, `npm run build` done, numbers measured (frame time at 4x CPU slowdown, bundle size), report
   `docs/games_pro/V2_PHASE_<n>.md` (what changed, before/after, what you could NOT verify).
3. Commit (one reviewable commit per improvement, message ends with the usual Co-Authored-By line), `git tag v2-phase-<n>`, push the branch
   and the tag. Then **continue straight to the next phase.** Do not stop, do not ask.
4. Keep `docs/games_pro/V2_DECISIONS.md`: every time something is ambiguous, choose the safest option that respects the rules, and write one
   line (what, why). The owner reads it in the morning.
5. Keep `docs/games_pro/V2_LOG.md`: a short line per hour of what is done and what is next.

## If something goes wrong
- A test fails: fix it. If after 3 honest tries an item still fails, revert that item (keep the rest), write it in `V2_DECISIONS.md`, move on.
- A command is blocked or a tool is unavailable: write it in the report, skip that item, continue with the next. Never wait for a person.
- Disk is low (under 2 GB free): delete your `node_modules`, screenshots and temp builds, then continue.
- Only stop early if the API login fails repeatedly or git push fails repeatedly: write `docs/games_pro/BLOCKED.md` with the exact error (no keys, no tokens) and stop.

## Hard limits (never cross, even tonight)
- Rules of section 2 of the brief: no violence or fear, no timer that ends the game, nothing lost, no streaks, no brands, no copied art,
  Arabic first, synthesised sound only, no cloud calls, no keys or credentials in any file, no new voices (list new lines you need in `V2_VOICE_REQUESTS.md`).
- Touch only `game_src/carnival_race/`, `assets/games/carnival_race/`, `docs/games_pro/`. Not `lib/`, `pubspec.yaml`, `tool/`, other games,
  `demo-site`, R2, Firebase.
- Never merge or push to `feature/rehlaty` or `demo-site`. Push only `games-pro/carnival-race-v2` and its tags.
- No new npm packages. `game.js` up to 450 KB (ask-free ceiling 500 KB only if lazy-loaded). Any extra file under 150 KB, new assets under 1.5 MB total.
- Keep the `carnival_race` save key compatible (`normalizeSave` tests stay green) and the game's name.
- Do not claim anything you did not run. Say clearly: not tested on a real phone, sound not heard by a person.

## Phases 1-5
As written in `docs/games_pro/DIRECTIVE_carnival_race_v2.md` (feel of driving, living world, synthesised sound, modes and garage, polish and proof).
Phase 1 may already be done or in progress: check the branch log first and continue from where it stands.

## Extra backlog, after phase 5 (work through it in this order until morning)
1. A second full review pass: play every track and mode with a robot on easy and normal, fix anything that gets stuck, clips through, or feels unfair.
2. Performance pass: profile at 4x CPU slowdown on all four screen sizes; lower the quality tiers until a low-end phone holds 30 fps; fix memory growth over 10 minutes.
3. More content in the same style: 2-3 extra tracks (new place, time of day, weather), 4-6 new decorations per track, more car paints/hats/horns, all code-drawn.
4. Kid-test the first 60 seconds: title screen, Play, first win, tutorial by pictures and voice, results screen. Remove every point where a 3-year-old could be lost.
5. Accessibility sweep: reduced motion everywhere, colour-blind safe rivals, keyboard play, pause on app switch, large targets, RTL, notches.
6. Robustness sweep: damaged saves, rotate/resize/tab switch mid-race, audio unlock on first touch, no console errors at 844x390, 932x430, 1024x768, 1366x1024.
7. Write `docs/games_pro/V2_FINAL_REPORT.md`: everything that changed, before/after numbers, a play-through of every mode, what is NOT verified, and a short
   list "what the owner should check first in the morning".

## What the manager does in the morning
Reads the reports and `V2_DECISIONS.md`, builds the branch in a temporary folder, plays it in a browser, and tells the owner what changed. Nothing reaches
the demo or the stores unless the owner approves after playing it.
