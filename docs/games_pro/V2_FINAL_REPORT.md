# V2 FINAL REPORT — «سباق ملاهي الأبطال» deep upgrade

_Refreshed 2026-12-09 ~h25 (third refresh). Owner extended the run past 07:00 — keep going until told to stop; refreshed ~every 3 hours._

## Where things stand
Phases 1-5, depth backlog A (core), proof B, quality loop C round 1 are committed and tagged. The EXTRA backlog is now almost all done
as tested cores (1,2,3,4,7,8,9,10,11,12,13,14,15); #5 (more cars) and #6 (two-player) remain (both need larger grid/engine changes).
All on `games-pro/carnival-race-v2`; nothing reaches demo/store/`feature/rehlaty`.

| Item | Status | Tag |
|---|---|---|
| Phase 1 driving feel · Phase 2 living world · Phase 3 sound | DONE | `v2-phase-1/2/3` |
| Phase 4 modes/stickers/difficulty · Phase 5 text/frame-guard/menu proof | DONE | `v2-phase-4/5` |
| A.1 gimmicks · A.3 rival reactions · A.5 magnet · A.8 settings · A.10 title/fades | improved/DONE | `v2-a1/a3/a5/a8/a10-*` |
| B robot proof · C quality round 1 | DONE | `v2-b-robots`, `v2-c-quality1` |
| Extra #1 story moments | DONE | `v2-x1-story` |
| Extra #2 secrets (golden + mascot, 12 stickers) | DONE | `v2-x2-secrets` |
| Extra #3 day/night cycle (relax) | improved | `v2-x3-daynight` |
| Extra #4 interactive funfair (bell/fountain/bubbles) | DONE | `v2-x4-funspots` |
| Extra #7 moments album | DONE | `v2-x7-album` |
| Extra #8 Relax drive (solo) | DONE | `v2-x8-relax` |
| Extra #9 fair AI (mercy, waves/honk, never-cheat test) | DONE | `v2-x9-ai` |
| Extra #10 controls (auto-steer, big buttons, left-handed) | DONE | `v2-x10-controls` |
| Extra #11 audio depth (per-track key, giggle) | improved | `v2-x11-audio` |
| Extra #12 visual depth (vignette) | improved | `v2-x12-visual` |
| Extra #13 perf round 2 (pools, profile, hysteresis) | DONE | `v2-x13-perf` |
| Extra #14 i18n/RTL review guard | DONE | `v2-x14-review` |
| Extra #15 play-through guide | DONE | `v2-x15-playthrough` |

## Numbers
- `npm test`: **121 pass, 0 fail** (started this run at 58).
- Bundle `assets/games/carnival_race/game.js`: **282.8 KiB (289,569 bytes)** — under 450 KB (500 KB absolute).
- Sim profile: physics+AI **≈ 0.11 ms/frame** for 6 cars (60 fps budget 16.7 ms).

## Verified vs NOT verified (be honest)
- **Verified here:** all tests above; a long run keeps pools fixed (no leak); the menu renders in headless Chrome at 844×390, 932×430,
  1024×768, 1366×1024 with **no console errors**; a soft vignette/title orbit don't break the menu.
- **NOT verified:** a **real phone/tablet**; **ears** (no synthesised sound has been listened to); **iPhone** audio unlock; the *look* of live
  gameplay (only menus captured — classic `--headless --screenshot` can't capture a running rAF/WebGL loop, no puppeteer installed); and a
  real 4×-CPU-throttled frame time. Arabic shaping in headless shots is a font gap (no `fonts/` in this sparse checkout), not a bug.

## What the owner should check first in the morning
1. **Sound mix** on a phone — gear steps, tyre squeal, crowd cheer, magnet shimmer, bell/splash, per-track key change, voice ducking.
2. **Feel & controls** — Easy vs Normal; Big buttons; auto-steer (age 3); left-handed layout.
3. **Modes** — Funfair Cup, Time Trial (ghost), Bumper Party, Relax drive (day/night); sticker album; moments album; pre-race story bubble.
4. **Secrets & fun spots** — golden ticket / hidden mascot off the racing line; ring the bell, splash the fountain, pop bubbles.
5. **Arabic text on a real device** — confirm every label shapes correctly (headless can't show this).

## Still to do (extra backlog + invented extras)
#5 more cars & customisation (needs the 6-car grid reworked to 12) · #6 two-player / follow-the-leader (needs a second input + split view) ·
plus continued invention: bigger finish fireworks, waving banners, a dancing-crowd stage set piece, a calm-music bed for Relax drive.
