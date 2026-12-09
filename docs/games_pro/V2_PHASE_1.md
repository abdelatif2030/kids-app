# V2 Phase 1 — the feel of driving (physics and camera)

Branch: `games-pro/carnival-race-v2` (from `feature/rehlaty`, pilot merged in this phase).
Scope touched: `game_src/carnival_race/`, `assets/games/carnival_race/`, `docs/games_pro/` only.

## What was on the branch before this phase
- The earlier session had started Phase 1 as uncommitted work: suspension fields, speed-sensitive
  steering, counter-steer assist, mass-based bumper impulses, camera look-ahead + speed pull-back, and
  AI personalities + human mistakes, with a new `test/feel.test.js`.
- The pilot branch `origin/games-pro/carnival-race` (reduce-motion, big gold Play, how-to strip, player
  gold ring, source-level `polish.test.js`) was merged in and reconciled with the Phase 1 work.

## What changed in Phase 1
- **Suspension & body roll** (spring-damper, `_suspension` in `race.js`, applied in `main.js` `_placeCars`):
  chassis leans into turns (roll), dips/rocks under throttle/brake (pitch), hops after a landing or a hit
  (bounce spring). Held completely still under reduce-motion.
- **Grip model:** sideways-slip angle (`slip`) exposed for sound/smoke; speed-sensitive steering
  (`steerRate / (1 + v*0.02)`) is light when slow and stable when fast; counter-steer assist pulls the
  car back when it slides and the child is not steering against it; the existing easy-mode auto-assist and
  drift mini-turbo are unchanged, so a 3-year-old still cannot fail.
- **Bumper collisions:** mass-based soft impulse — the lighter car is shoved further, the heavier one
  barely moves; a little spin (`kick`), hop and roll ("boing") scaled by mass; squash on contact. It stays
  soft and nobody is stopped (the "a car driven into any ride always gets through" rule still passes).
- **Camera:** speed-based pull-back (faster/boosting = further and slightly higher), look-ahead that aims
  into the next bend and slides to the outside of it, smooth damping; a **chase / high** view the parent
  picks from the menu gear (`_openSettings`, saved as `save.cameraView`). Reduce-motion gives a calm,
  steady chase with no sway or speed zoom.
- **AI rivals:** per-racer driving personalities (`PERSONALITIES`: careful / bold / bumper-happy) that
  change their line and how they treat nearby cars, plus occasional human-looking wobbles that correct
  themselves. The invisible rubber-band stays.
- **Parent settings (new):** a gear on the menu opens a small panel with **Camera (close/high)** and
  **Motion (normal/less)**. Choices are remembered in the existing `carnival_race` save (optional fields;
  old and damaged saves fall back to chase/normal — `normalizeSave` tests still green).
- **Tests:** `test/feel.test.js` (deterministic grip, collisions, AI, body-motion bounds, robot finishes
  every track on easy and normal) and `test/camera.test.js` (save round-trip + source-level camera/motion).

## Numbers
- Tests: **49 pass, 0 fail** (was 42 before the pilot's polish tests; phase-1 feel + camera tests added).
- Bundle `assets/games/carnival_race/game.js`: **241.8 KiB (247,559 bytes)** — well under the 450 KB ceiling.
- Physics/AI CPU cost (the per-frame simulation for all 6 cars, measured in Node, 3,600 steps/track):
  **average 0.0135 ms/frame** (worst track `luxor` 0.022 ms) against a 16.6 ms/frame budget. Negligible.

## What I could NOT verify
- **Real render frame time at 4x CPU slowdown**: no browser automation is available in this session
  (Chrome is installed but there is no puppeteer/CDP client, and the standalone page needs `assets/games/*`
  shared files that are not in this sparse checkout; headless software GL would not be representative).
  The manager should run the 4x-CPU render profile in a real browser. The sim-CPU number above is a proxy.
- **Feel and sound by a person** — not heard or felt; only logic and bounds were tested.
- **A real phone/tablet** — not tested.
