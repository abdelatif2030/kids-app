# V2 FINAL REPORT — «سباق ملاهي الأبطال» deep upgrade

_Refreshed 2026-12-09 ~h12 (first refresh). Owner extended the run past 07:00; this file is refreshed roughly every 3 hours._

## Where things stand
Phases 1-5 are complete, committed and tagged on `games-pro/carnival-race-v2`; the depth backlog (A) and proof (B) and quality loop (C)
are in progress. This is an autonomous, honest record — nothing is claimed that was not run.

| Item | Status | Tag / commit |
|---|---|---|
| Phase 1 — driving feel (suspension, grip, bumps, camera, AI) | DONE | `v2-phase-1` |
| Phase 2 — living world (crowd, weather, birds, carousel, shadows) | DONE | `v2-phase-2` |
| Phase 3 — synthesised sound (gear engine, tyre, cheer, ducking, last-lap) | DONE | `v2-phase-3` |
| Phase 4 — modes (cup/trial/party), stickers+album, difficulty, confetti | DONE | `v2-phase-4` |
| Phase 5 — bigger-text option, frame guard, headless menu proof | DONE (menus proven) | `v2-phase-5` |
| A.1 tracks — puddle + cheer gimmicks | improved | `v2-a1-gimmicks` |
| A.5 power-ups — ticket magnet | improved | `v2-a5-magnet` |
| A.10 visual — living title orbit + screen fades | improved | `v2-a10-title` |
| A.8 settings — volume + steering help | improved | `v2-a8-settings` |
| B — robot proof (every track easy+normal, long run) | DONE | `v2-b-robots` |
| A.3 rivals — named reactions on bump | improved | `v2-a3-rivals` |
| C — quality loop round 1 (toddler, determinism, profile) | done | `v2-c-quality1` |

## Numbers
- `npm test`: **91 pass, 0 fail** (was 58 before this run).
- Bundle `assets/games/carnival_race/game.js`: **267.7 KiB (274,131 bytes)** — under the 450 KB ceiling (500 KB absolute).
- Physics+AI profile: **≈ 0.032 ms/frame** (60 fps budget = 16.7 ms). Room to spare.

## What is NOT verified (be honest)
- **Real phone / tablet**: not run. No GPU device here.
- **Ears**: no audio device — none of the synthesised sound has been listened to by a person.
- **iPhone**: audio unlock / `ios_audio.js` not re-tested.
- **Arabic shaping in headless**: the menu screenshots show disconnected glyphs only because this sparse checkout has no `fonts/` and
  the headless container has no Arabic font; real devices use the app font / system Arabic.
- **Gameplay screenshots**: only menus could be captured with `--headless --screenshot` (the live rAF/WebGL loop blocks capture and no
  puppeteer is installed). Race/garage/results visuals are unit-pinned but unseen.

## What the owner should check first in the morning
1. **Sound mix** — play one race on a phone: gear steps, tyre squeal, crowd cheer, and that the Egyptian-Arabic voice is clear over the music (ducking).
2. **Feel** — does it drive "heavy but forgiving" for a 3-year-old? Try difficulty Easy and Normal from the gear menu.
3. **Modes** — Funfair Cup (3 races), Time Trial (ghost), Bumper Party (bump tickets); and the sticker album from the menu.
4. **Title** — the slow camera orbit and the screen fades (and that they stop when device reduce-motion is on).
5. **Arabic text on a real device** — confirm all labels shape correctly (headless can't show this).
