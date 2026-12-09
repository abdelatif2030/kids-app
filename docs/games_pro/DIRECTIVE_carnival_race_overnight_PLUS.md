# Overnight directive, addendum PLUS (owner order, 2026-12-09): never run out of work

Adds to `DIRECTIVE_carnival_race_overnight.md` (read it first; all its rules, limits and the working loop stay). The owner wants the worker to keep
developing «سباق ملاهي الأبطال» with all its ability until morning and never stop for lack of tasks. Phases 1-5 and the first backlog are the floor, not the ceiling.

## Rule of the night: there is always a next task
- When the backlog below is exhausted, start the QUALITY LOOP (section C) and repeat it. Never write "done" and stop before 07:00 local time.
- Stop only if: (1) it is past 07:00 and the final report is written, or (2) login or push fails repeatedly (write `BLOCKED.md`).
- After every phase or backlog item: tests green, `npm run build`, commit, push the branch (and tag `v2-<item>`), add a line to `V2_LOG.md`, continue.
- Keep the bundle `game.js` at or under 500 KB. If a feature would exceed it, first trim dead code, share helpers, shrink data tables; log the choice in `V2_DECISIONS.md`.

## A. Depth backlog (after phases 1-5 and the first extra backlog, in this order)
1. **Tracks**: grow to 8 tracks, each with its own place, time of day, weather, landmarks and a unique gimmick that is gentle (a moving bridge, a tunnel of lights,
   a puddle zone that makes soft slides, a hill with a gentle jump, a ride you can pass through, a crowd zone that cheers). Egyptian funfair identity stays the main theme
   (Moulid, Nile corniche, Khan el-Khalili market night, Alexandria pier, Ramadan lanterns fair, Aswan desert fair).
2. **Cars and garage**: 12 racers/cars with distinct silhouettes, paints, decals, horns (synthesised), hats, wheels, light trails; upgrades make driving easier, never harder;
   a garage screen with a turntable preview, pictures first, no reading needed.
3. **Rivals with personalities**: 6 named rivals (Arabic names, kid friendly), each with a driving style, a funny reaction line (existing clips or text only), a colour-blind safe
   livery; invisible rubber-banding; friendly rivalries that reward fair play, not winning only.
4. **Race variety**: grand prix cups (3-4 tracks), time trial with ghost, bumper party arena (tickets for bumps, nobody knocked out), free roam funfair with ticket
   collecting and mini-challenges (pop 5 balloons, visit 3 rides, follow the parade), a parade/convoy mode, a "photo spot" that gives a sticker.
5. **Power-ups and tricks** (soft, readable, no violence): boost pads, bubble shield, magnet for tickets, confetti burst that gently nudges rivals, a "boing" spring pad,
   a rainbow shortcut. Each with a clear icon, sound and a 1-sentence picture tutorial.
6. **Reward and sticker system**: stars only for finishing, stickers for fun firsts (first bump, first lap, first parade), an album with silly Arabic captions,
   a celebration scene at the end of a race (reduced-motion safe). Nothing lost, no streaks, no timers that punish.
7. **Tutorial and onboarding**: a first-time 40-second guided drive by pictures and the existing voice clips, skippable, never shown again after done; a parent info
   card (how to set difficulty, reduced motion, sound).
8. **Settings screen for parents**: difficulty (easy/normal/challenge), camera (chase/high), reduced motion, sound/music/voice volumes, steering assist level, left/right-handed
   controls, show/hide tutorial; all saved with the existing save format (keep `normalizeSave` compatible).
9. **Sound and music**: layered adaptive music per track (calm base, racing rhythm, last-lap brightness), per-track ambience (organ, bells, crowd, sea, wind), engine and tyre
   details, event stingers; check loop points, headroom (no clipping), ducking under voice clips, mute and unlock rules for iPhone.
10. **Visual finish**: bloom-lite glow, neon, wet-ground reflections, fireworks at the finish, confetti cannons, day/night cycle in free roam, a title screen scene that
    is alive (camera orbit around the funfair), smooth fades between screens.
11. **Performance and quality tiers**: automatic tier drop (shadows, crowd, particles, resolution scale) with hysteresis; measure at 4x CPU slowdown on all four sizes;
    object pooling, instancing, no per-frame allocations in the hot path; memory stable over 15 minutes of racing.
12. **Accessibility and robustness** as in phase 5 and backlog items 5-6 of the first file, then repeat on every new screen.

## B. Tests and proof for everything new
- A deterministic test per feature (physics, AI personalities, each power-up, each mode, each track gimmick, save migration, tier switching).
- A robot that finishes every track in every mode on easy and normal; one test that races 10 minutes without a stuck car or a memory leak (count objects).
- Headless Chrome screenshots at 844x390, 932x430, 1024x768, 1366x1024 for each screen and each track (kept OUTSIDE the repo; list their names in the report).

## C. Quality loop (repeat until morning, after A is done)
Each round (about 45 minutes): (1) play two tracks as a robot and as a scripted "toddler" (random taps, late reactions) and write down every moment that feels bad;
(2) fix the three worst; (3) profile and cut the slowest function; (4) re-read all Arabic strings (spelling, tone, kid-friendly) and all rule checks of section 2 of the brief;
(5) update `V2_LOG.md`, commit, push. Then start the next round.

## Final report (write it before stopping, and refresh it after every 3 hours)
`docs/games_pro/V2_FINAL_REPORT.md`: list of everything that changed per phase and item, bundle size, frame-time numbers, test counts, what was NOT verified (real phone,
real ears, iPhone), known issues, and "what the owner should check first in the morning" (5 bullets, most important first).
