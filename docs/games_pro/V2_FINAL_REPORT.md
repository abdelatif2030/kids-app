# V2 FINAL REPORT — «سباق ملاهي الأبطال» deep upgrade

_Refreshed 2026-12-09 ~h39 (sixth refresh). Owner extended the run past 07:00 — keep going until told to stop; refreshed ~every 3 hours._

## Where things stand
Phases 1-5, depth backlog A (core), proof B, quality loop C rounds 1-3, ALL 15 EXTRA-backlog items, plus a fresh pass this run
that closed the four headline gaps: **spring pads** (`v2-a5-spring`), **rainbow boost pads** (`v2-a5-rainbow`), **per-track ambience
beds** (`v2-a9-ambience`), a **dancing-crowd stage** (`v2-x12-stage`), **stereo-panned audio + distance falloff** (`v2-x11-stereo`),
**car customisation** paint/hat/trail/horn (`v2-customise`), a **free-roam mode** (`v2-roam`) and a **two-player couch co-op**
mode (`v2-twoplayer`). All committed and tagged on `games-pro/carnival-race-v2`; nothing reaches demo/store/`feature/rehlaty`.
Remaining as explicit TODO (honest): decals/patterns
and a paid hat shop a bigger separate tune per track, and panning more sounds than the
rival honk — all noted in `V2_CHECKLIST.md`.

## Tested features (all `npm test` green)
- **Driving feel** (suspension, grip+assist, mass bumps, camera look-ahead, AI personalities) — Phase 1.
- **Living world** (instanced crowd that reacts, per-track weather rain/snow/petals, birds, carousel, a dancing-crowd stage, water sheen, contact shadows) — Phase 2.
- **Synthesised sound** (gear-step engine, slip tyre squeal, crowd murmur + cheer, voice ducking, last-lap bright layer, per-track key+tempo+ambience colour,
  bell/splash/bubbles/honk/magnet/giggle stingers) — Phase 3 + #11.
- **Modes**: single race, **Funfair Cup** (points+advance), **Time Trial** (best + ghost), **Bumper Party** (bump tickets), **Relax drive** (solo,
  calm music, day→night cycle), **Follow the leader** (rivals hang back, nobody loses), **Free roam** (solo, endless, day→night, ticket collecting), **Two players** (true split-screen, two cameras + two HUDs), **True free-roam** (open 2-D plaza, 5 mini-challenges, minimap) — Phase 4 + #6/#8/#3/A.4/B.2.
- **Progression**: 12 selectable racers, buy/upgrade garage, a picture cosmetics shop (paint/hat/trail stars-bubbles-hearts/horn/headlights) bought with tickets, **12 stickers** + album, **moments album**, **story bubble per track**.
- **Secrets**: golden ticket + hidden mascot per track; **interactive funfair** spots (bell/fountain/bubbles); a glowing **spring "boing" pad** (big soft hop + boing) and a **rainbow boost pad** (long sparkly boost), and a **real rainbow shortcut** (a rainbow arch + road that hops the player ~28 m ahead and lands safely), all with confetti.
- **Accessibility**: bigger text, difficulty, camera, reduce-motion, volume, steering help, auto-steer (age 3), big buttons, left-handed, mute.
- **Fair AI**: mercy let-pass, waves/honk; a test proves rivals never cheat.

## ROUND 2 (owner items 6-12) + inventions (this session)
- **6** first-60-seconds polish: a warm first-ever-win moment (banner + second confetti burst). **7** visual depth: waving flags/banners (tier + reduce-motion aware). **8** sound depth: fun-spot bell/splash/bubbles now stereo-panned by side. **10** accessibility & robustness round 2: `:focus-visible` ring + damaged-save/resize/app-switch/audio-unlock/frame-guard/colour-blind tests. **11** Arabic/English review + section-2 rules guard (no network, no violent/gambling words, RTL wired). **12** quality loop: toddler+robot sweep over all 10 tracks (all finish, no NaN, worst stall 0.87 s) + 3 fixes. Inventions: floating balloon bunches. Extra quality rounds: robust `dt` + panic/sleepy profiles; determinism proven on all 10 tracks.
- New tests added this session: `polish2`, `dressing2`, `audio2`, `robust2`, `i18n2`, `quality3`, `setpieces`, `quality4`, `quality5`.

## Numbers
- `npm test`: **287 pass, 0 fail**.
- Bundle `assets/games/carnival_race/game.js`: **336.3 KiB (344,414 B)** — under 450 KB (500 KB absolute).
- Sim profile: physics+AI ≈ **0.11 ms/frame** for 6 cars (60 fps budget 16.7 ms); long run keeps all pickup pools fixed (no leak).

## Verified vs NOT verified (be honest)
- **Verified here:** all 170 tests; long-run pool stability; the **full menu renders in headless Chrome at 844×390, 932×430, 1024×768,
  1366×1024 with no console errors** (checked again after adding Follow/Album/12-sticker counter — no clipping); vignette + title orbit safe.
- **NOT verified:** a **real phone/tablet**; **ears** (no synthesised sound has been listened to); **iPhone** audio unlock; the *look* of live
  gameplay (only menus captured — `--headless --screenshot` can't capture a running rAF/WebGL loop, no puppeteer); a real 4×-CPU-throttled
  frame time. Arabic shaping in headless shots is a font gap (no `fonts/` in this sparse checkout), not a game bug.

## What the owner should check first in the morning
1. **Sound mix** on a phone — gears, tyre squeal, cheer, per-track key change, magnet/bell/splash, and voice ducking.
2. **Feel & controls** — Easy vs Normal; Big buttons; auto-steer (age 3); left-handed.
3. **Modes** — Cup, Time Trial (ghost), Party, Relax (day/night), Follow-the-leader; sticker album; moments album; story bubble.
4. **Secrets & fun spots** — golden ticket / hidden mascot off the racing line; bell / fountain / bubbles.
5. **Arabic text on a real device** — confirm every label shapes correctly.

Tags: `v2-phase-1..5`, `v2-a1-gimmicks`, `v2-a3-rivals`, `v2-a5-magnet`, `v2-a8-settings`, `v2-a10-title`, `v2-b-robots`, `v2-c-quality1/2`,
`v2-x1-story`, `v2-x2-secrets`, `v2-x3-daynight`, `v2-x4-funspots`, `v2-x5-racers`, `v2-x6-follow`, `v2-x7-album`, `v2-x8-relax`,
`v2-x9-ai`, `v2-x10-controls`, `v2-x11-audio`, `v2-x12-visual`, `v2-x13-perf`, `v2-x14-review`, `v2-x15-playthrough`, `v2-invent1`, `v2-a5-spring`, `v2-a5-rainbow`,
`v2-round2-3-4-5-9`, `v2-round2-6`, `v2-round2-7`, `v2-round2-8`, `v2-round2-10`, `v2-round2-11`, `v2-round2-12`, `v2-invent-balloons`, `v2-invent-cosmetics`, `v2-quality-r2b`, `v2-quality-r2c`, `v2-quality-r2d`, `v2-quality-r2e`, `v2-quality-r2f`, `v2-quality-r2g`, `v2-quality-r2h`, `v2-quality-r2i`, `v2-quality-r2j`, `v2-quality-r2k`, `v2-quality-r2l`.

## ROUND 6 — performance round 4 (item 7)

- **CPU hot path (physics + AI, 6‑car field)** measured in `test/perf4.test.js` across all **14 tracks**:
  **avg 0.041 ms/frame, worst 0.101 ms, worst ×4 (CPU‑slowdown estimate) 0.403 ms** — far under the **16.7 ms** (60 fps)
  budget, so **no CPU hot spot needed fixing** (removing per‑frame allocations in `world.update` was already done in
  ROUND 2). Pool sizes stay fixed (leak test).
- **NOT measured here (honest):** real **GPU/render** frame time at 844×390 / 932×430 / 1024×768 / 1366×1024 and a real
  **4×‑CPU‑throttled rAF** (no browser driver in this sandbox). Screen size affects only the renderer, not the sim numbers
  above — the manager should capture GPU numbers when building.
- **Quality tiers:** `quality.low` halves crowd/weather/particles and skips landmarks/neon; dynamic pixel‑ratio +
  good‑window hysteresis kept from earlier rounds (protects the ~30 fps low‑end floor).
