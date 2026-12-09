# V2 FINAL REPORT — «سباق ملاهي الأبطال» deep upgrade

_Refreshed 2026-12-09 ~h17 (second refresh). Owner extended the run past 07:00; keep going until told to stop; this file is refreshed ~every 3 hours._

## Where things stand
Phases 1-5, depth backlog A (core), proof B and quality loop C round 1 are committed and tagged; the EXTRA backlog is in progress
(items 1,2,4,8,10 done as cores). All work is on `games-pro/carnival-race-v2`; nothing reaches demo/store/`feature/rehlaty`.

| Item | Status | Tag |
|---|---|---|
| Phase 1 — driving feel | DONE | `v2-phase-1` |
| Phase 2 — living world | DONE | `v2-phase-2` |
| Phase 3 — synthesised sound | DONE | `v2-phase-3` |
| Phase 4 — modes, stickers+album, difficulty, confetti | DONE | `v2-phase-4` |
| Phase 5 — bigger text, frame guard, headless menu proof | DONE (menus proven) | `v2-phase-5` |
| A.1 puddle + cheer gimmicks | improved | `v2-a1-gimmicks` |
| A.5 ticket magnet | improved | `v2-a5-magnet` |
| A.10 living title + fades | improved | `v2-a10-title` |
| A.8 volume + steering help | improved | `v2-a8-settings` |
| B robot proof (all tracks easy+normal, 6-lap run) | DONE | `v2-b-robots` |
| A.3 named rival reactions | improved | `v2-a3-rivals` |
| C quality round 1 (toddler, determinism, profile) | done | `v2-c-quality1` |
| Extra #1 story moments (9 picture-bubble stories) | DONE (core) | `v2-x1-story` |
| Extra #2 secrets (golden ticket + hidden mascot/track, 12 stickers) | DONE (core) | `v2-x2-secrets` |
| Extra #8 Relax drive (solo, no rivals) | DONE (core) | `v2-x8-relax` |
| Extra #4 interactive funfair (bell/fountain/bubbles) | DONE (core) | `v2-x4-funspots` |
| Extra #10 controls (auto-steer, big buttons, left-handed) | DONE (core) | `v2-x10-controls` |

## Numbers
- `npm test`: **105 pass, 0 fail** (started this run at 58).
- Bundle `assets/games/carnival_race/game.js`: **278.8 KiB (285,474 bytes)** — under 450 KB (500 KB absolute).
- Physics+AI profile: ≈ 0.032 ms/frame (60 fps budget 16.7 ms).

## What is NOT verified (be honest)
- **Real phone / tablet** — not run.
- **Ears** — none of the synthesised sound has been listened to by a person (engine gears, tyre squeal, cheer, bells, magnet shimmer).
- **iPhone** — audio unlock / `ios_audio.js` not re-tested.
- **Arabic shaping in headless** — menu screenshots show disconnected glyphs only because this sparse checkout has no `fonts/` and the
  headless container has no Arabic font; real devices use the app font / system Arabic.
- **Gameplay screenshots** — only menus captured (`--headless --screenshot` can't capture the live rAF/WebGL loop; no puppeteer installed).
- The new modes/screens (stories, secrets, relax, big buttons, the longer settings panel) are **unit-pinned, not visually seen**.

## What the owner should check first in the morning
1. **Sound mix** on a phone — gear steps, tyre squeal, crowd cheer, magnet shimmer, bell/splash, and that the Egyptian-Arabic voice is clear (ducking).
2. **Feel & controls** — Easy vs Normal from the gear menu; try Big buttons + auto-steer (age 3) and left-handed layout.
3. **Modes** — Funfair Cup, Time Trial (ghost), Bumper Party, Relax drive; sticker album; the pre-race story bubble.
4. **Secrets & fun spots** — drive off the racing line for a golden ticket / hidden mascot; ring the bell, splash the fountain.
5. **Arabic text on a real device** — confirm every label shapes correctly (headless can't show this).

## Still to do (from the EXTRA backlog, in order)
#3 day/night+weather cycle in relax/free-roam · #5 more cars & customisation · #6 two-player / follow-the-leader · #7 photo album of moments ·
#9 smarter AI (wave/honk/let pass, fairness tests) · #11 audio depth · #12 visual depth · #13 perf round 2 · #14 full Arabic/RTL/rules review ·
#15 written play-through guide.
