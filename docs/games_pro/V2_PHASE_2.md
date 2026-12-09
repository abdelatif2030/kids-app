# V2 Phase 2 — the world looks real and alive (art direction, in code)

Branch: `games-pro/carnival-race-v2`. Scope: `game_src/carnival_race/`, `assets/games/carnival_race/`, `docs/games_pro/` only.

## What was there before this phase
Rich but mostly static: a sunset sky with a sun/moon/starfield (one gradient per track), a glossy road with
bulbs and glowing rails, fanous-lantern strings + tahtib gate, balloon arches, tunnels, ramps, lamp posts,
ferris wheels (animated), tents, a flat water plane, the hazard rides, pickups and finish fireworks.

## What changed in Phase 2
- **A cheering crowd** (`class Crowd` in `world.js`): one instanced draw of little people lining both sides of
  every track (skips the upside-down loop section). Everyone sways gently; the people the player is passing
  **jump and grow a little** to cheer. Density scales with the device tier (150 on normal, 70 on low-end).
- **Per-track weather** (`class Weather` + `weather` on each of the 9 `TRACK_VARIANTS`): rain, snow and drifting
  petals, plus clear/star tracks. Particles are cheap `Points`, kept centred on the camera so they always surround
  the player. Counts scale with the device tier.
- **Birds** circling high over the funfair, with flapping wings (off under reduce-motion).
- **An animated carousel** (horses on poles) turning among the scenery (normal tier only).
- **Moving water** (`makeWaterSheen`): a soft additive ripple texture scrolling over the water — "simple waves"
  for almost no cost (the water plane itself is unchanged, so nothing that already looked right can break).
- **Contact shadows**: a cheap soft dark blob under every car (`groundShadow`/`shadowTexture` in `models.js`,
  added in `main.js`) so the cars read as sitting on the road instead of floating.
- **Quality tiers**: crowd size, weather count, carousel and birds all respect `quality.low`, on top of the existing
  dynamic pixel-ratio dropper. No new image files, no new packages.

## Numbers
- Tests: **53 pass, 0 fail** (was 49; new `test/phase2.test.js` checks the systems exist, all 9 tracks declare a
  weather with real rain + snow, the loop is wired with camera + reduce-motion, and shadows are added).
- Bundle `assets/games/carnival_race/game.js`: **247.8 KiB (253,736 bytes)** — up ~6 KB from Phase 1, still far
  under the 450 KB ceiling. No extra files added.
- Physics/AI CPU unchanged (~0.0135 ms/frame). The new per-frame work is ~150 instanced crowd matrices + ≤520
  weather points — a few microseconds in JS, plus the extra draw calls (crowd = 1, weather = 1, carousel/birds a few).

## What I could NOT verify
- **The look** — no browser/GPU in this session, so I could not open the scene and see it. The code compiles into
  the bundle and the data/logic is unit-checked, but the visual result (crowd placement, weather density, carousel
  position, shadow softness) is **unseen**. The manager should look at it in a browser.
- **Real render frame time at 4x CPU slowdown** — same limitation as Phase 1 (no puppeteer/CDP; shared page assets
  outside the sparse checkout). The bundle-size and CPU numbers are the honest proxies.
- **Sound, a real phone, ears** — not tested.

## Design notes (safer choices, see V2_DECISIONS.md)
- Shadows are **fake blob shadows**, not real shadow maps (GPU cost on phones); "bloom-lite" is the existing additive
  glow, not a post-processing pass (avoids a heavy effect and a possible black-screen on old GPUs).
- Water "waves" are a scrolling additive sheen rather than a vertex-displacement shader, so the water that already
  looked correct cannot regress.
