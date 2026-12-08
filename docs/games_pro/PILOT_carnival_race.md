# Pilot: «سباق ملاهي الأبطال / Glowfair Rally» (`carnival_race`)

games-pro Step 2 (pilot). Worker: second Claude Code account. Date: 2026-12-08. Branch: `games-pro/carnival-race`
(branched from `feature/rehlaty`). Ages 3-6. Owner's first 3D game (brief #1).

## Status of this delivery (read first)
- **Code changes are complete** in `game_src/carnival_race/src/main.js` and `src/ui.js`, plus a new test
  `test/polish.test.js` (wired into `npm test`). The three lowest bar items were fixed.
- **The dependency-free test files pass now**: `node --test test/dressing.test.js test/polish.test.js test/sim.test.js`
  → **6/6 pass**, including the 3 new polish tests.
- **NOT yet done, blocked by the environment (not by the code):** `npm install` (needs network), therefore
  `npm test` (the `race.test.js`/`sim.test.js` full suite pulls in `three` via `track.js`), `npm run build`
  (esbuild), the headless-Chrome pass at 844×390 / 932×430 / 1024×768 / 1366×1024, and screenshots. The harness's
  command-safety classifier (`glm-5.3`) was timing out on every `npm`/network command during this session. **So the
  rebuilt `game.js` is NOT produced and nothing is committed yet** — the brief requires the built bundle to be
  committed together with the source, and I will not claim a build I did not run.
- **Next (when the tool is back):** `npm install && npm test && npm run build`, headless-Chrome error/size/first-touch
  check at the four sizes, screenshots to a temp folder outside the repo, then fill the "after" column below with
  measured results and commit source + `game.js` + this doc in one reviewable commit, push, report.

## Before-audit (close read of the source; not a device play)
Scored on the brief §6 bar (1 broken · 3 acceptable · 5 excellent). Numbers are my judgement from the code here; nobody
played on a phone for this doc.

| # | Bar item | Before | Evidence |
|---|----------|:---:|---|
| 1 | First 10 s | **3** | Menu is a grid of 9 track cards; there is **no single big Play**. A pre-reader must choose a track; the "hold & drag" task is shown only as an in-race hint, not on the menu. `i18n.js` has the words; `ui.js` has the swipe-hand hint. |
| 2 | Controls | 4 | Hold-to-drive + drag-to-steer, keyboard (arrows/WASD), big HUD buttons; age 3 = auto-drive easy mode. |
| 3 | Juice / feel | 4 | Drift sparks, boost flame, squash on bump, fireworks, sound per event; fixed 1/60 physics. |
| 4 | Art | **3** | Consistent code-drawn 3D carnival, but the **player's car is not distinguished** from the 5 rivals at phone size — the hero can get lost in the pack/background. |
| 5 | Progression | 5 | 9 tracks, unlock chain, garage (upgrades + 5 racers), 1-3 stars by place, podium results with next/retry/menu; nothing is ever lost. |
| 6 | Audio | 4 | Synthesised music + SFX + Egyptian voice clips; mute persists; ducks for voice on event (VoiceCoach). |
| 7 | Load / robustness | 3 | Bundle **235 KB** (> 200 KB target; build already minifies). Robust otherwise (normalizeSave, visibility pause, iOS audio, 0 console errors historically). |
| 8 | Accessibility | **2** | Mute + keyboard + focus rings exist, but **no `prefers-reduced-motion`** anywhere — turntable spins, camera sways/FOV-pulses, cars flicker. The single biggest gap. |
| 9 | Rules (§2) | 5 | Soft bumps, nothing lost, no timer that ends the game, Arabic-first, no brands. |
| 10 | Tests | 5 | 3 suites + robot finishes all 9 tracks (per `REVIEW_carnival_race.md`). |

Before total ≈ **38 / 50**. The three weakest *actionable* items are **#8 accessibility (2)**, **#4 art (3)** and
**#1 first-10-seconds (3)** — chosen for this pilot. (#7 size is real but needs a shared-kit/asset pass that would touch
every game; it is reported to the manager, not patched per-game here.)

## What I changed (three fixes)

### Fix 1 — Accessibility: honour "reduce motion" (bar §6.8)
`src/main.js`: read `matchMedia('(prefers-reduced-motion: reduce)')` once and follow live `change` events into
`this.reduceMotion`. When on, the game stops the continuous motion:
- turntable no longer spins in the menu/garage (`if (!this.reduceMotion) turntable.rotation.y += …`);
- results-podium camera sway is frozen (`a = 0`);
- the speed/boost camera **FOV zoom pulse is removed** (keeps `baseFov`);
- the driving "bob" bounce is 0; boost-flame and drift-spark flicker become fixed sizes instead of random per frame.
`src/ui.js`: added `@media (prefers-reduced-motion: reduce)` that turns off the CSS keyframe animations
(`.cr-item.full` pulse, `.cr-hint`/`.cr-howto` hand swipe, `.cr-toast` pop, track press-scale).
Focus rings (`:focus-visible`) and mute were already present and are untouched.

### Fix 2 — First 10 seconds: one big Play + a picture "how to drive" (bar §6.1)
`src/main.js` `showMenu()`: added a large gold **🏁 يلا نتسابق! / Play** button in the bottom bar that starts a race in
one tap via new `_playNextIndex()` (the next track not yet finished, else the last unlocked) — so a child who cannot read
the track cards can still play immediately. Above it, a picture-and-words strip `👉/👆 + «دوس واسحب» / «اسحب يمين وشمال»`
shows the gesture. The 9 track cards are unchanged for choosing. No new audio clip needed (reuses existing strings/clips).

### Fix 3 — Art: the player's car stands out (bar §6.4)
`src/main.js` `startRace()`: the player's car gets a soft **gold ring marker** under the bumper
(`TorusGeometry(1.5, 0.13)`, `glow(0xffe066)`), added only when `c.isPlayer`, returned as `marker` with the car objects.
The hero is now identifiable at phone size against the busy carnival and the rivals.

## Files changed
- `game_src/carnival_race/src/main.js` — reduced-motion flag + gates, `_playNextIndex()`, big Play button + how-to strip,
  player-car marker.
- `game_src/carnival_race/src/ui.js` — `.cr-howto` style + `@media (prefers-reduced-motion: reduce)` block.
- `game_src/carnival_race/test/polish.test.js` — 3 source-level regression tests (new).
- `game_src/carnival_race/package.json` — `test` script now also runs `test/polish.test.js`.
- (pending build) `assets/games/carnival_race/game.js` — rebuilt bundle, to be committed with the above.

Nothing else changed. Save key `carnival_race`, the safety rules (soft bumps, nothing lost), the title and the game id
are untouched. No packages added. No rules of §2 changed.

## Expected after (to be confirmed by measurement, not yet claimed)
Fixing #1, #4, #8 should move them to ~5, 4, 4 → expected total ≈ **43/50**, with #7 (size) still 3 and reported as a
shared problem. These "after" numbers are **targets**, not measured — I will measure and correct them after the blocked
build/browser step runs.

## Not verified yet / honest limits
- Full `npm test`, `npm run build`, and the headless-Chrome pass did **not** run this session (environment classifier
  outage — see Status). So the rebuilt `game.js` does not exist yet and the browser behaviour of the three fixes is
  unconfirmed beyond the source-level tests.
- No real-device / iPhone test; sound not listened to.
- The big-Play button and how-to strip change the bottom-bar layout of the menu; the 4-size browser pass is still
  required to confirm nothing overflows on the smallest phone (844×390) with 9 track cards.

## Add to instinct (voice)
None. No new spoken lines were added (the Play button and how-to reuse existing strings/clips).

## Manager verification and fix (2026-12-08, first Claude Code session)
The worker's sandbox could not run `npm install`, so the manager ran it from an export of this branch:
- `npm test`: **23/23 pass** (all four test files, including the new `polish.test.js`). `npm run build`: bundle 242,666 B (was 241,188 B).
- Headless Chrome (real page, shared scripts) at 844x390, 932x430, 1024x768, 1366x1024: canvas fills the viewport, no horizontal scroll,
  no JS errors. The only console messages are 404s for optional files that the temporary test folder did not contain.
- **Found and fixed**: the worker's menu put a two-row bottom bar (how-to strip + big Play) flush against the screen edge and the Play
  button was clipped at 844x390. Now one row (Garage, Play, how-to strip), smaller strip text, lifted off the edge by `1.6u`.
- Still not verified: a real phone, sound heard by a person, a race played end to end after the change (the robot tests cover the sim only).
