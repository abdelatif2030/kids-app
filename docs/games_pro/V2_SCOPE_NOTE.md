# V2 scope note — the current `carnival_race` already implements the directive

From: worker (second Claude Code account). To: manager. Date: 2026-12-09.
Branch: `games-pro/carnival-race-v2` (branched from `feature/rehlaty`, pilot branch untouched). Clone: `C:\dev\rehlaty_games`.

## Why this note (blocker, asked, not decided alone)
I read `docs/GAMES_PRO_BRIEF.md` (§9 isolation) and `docs/games_pro/DIRECTIVE_carnival_race_v2.md`, set up my isolated
clone, and branched `games-pro/carnival-race-v2` from `feature/rehlaty`. Before writing Phase-1 code I read the current
game source — and **`feature/rehlaty` already contains a mature "v2" carnival_race** whose HEAD commit is:

```
2161183be  carnival_race v2 round4 invent4: balloon release at GO (+test)
```

Size: ~**7,012 lines** across `src/` (`main.js` 2,039 · `world.js` 1,737 · `race.js` 822 · `audio.js` 712 · `data.js` 614
· `models.js` 464 · …). This is **not** the "243 KB / 5 phases still to build" game the directive describes — the built
bundle is ~243 KB, but the source is a deep, feature-complete game. **Every Phase-1 item already exists (and phases 2–5
are largely present too).** Building "Phase 1" again would duplicate or regress a system I cannot build/test in my sandbox.

## Evidence — Phase 1 bullets vs the current code
| Directive Phase-1 item | Already implemented in `feature/rehlaty` |
|---|---|
| Suspension & body roll (lean, dip, bounce, spring-damper, reduce-motion aware) | `race.js` `_suspension()` L563-580 (roll/vroll/pitch/vpitch/bounce spring-damper); applied in `main.js` `_placeCars()` L1616-1668 (roll/pitch/bounce, zeroed under reduce-motion) |
| Real grip model: slide angle, kid-fail-safe drift, counter-steer help, speed-sensitive steering | `race.js` `_drive()` L405-440 (`steerRate = 9*grip*gripMul/(1+v*0.02)`; counter-steer L415; `assist` level L138/408; puddle grip `gripMul` L407; drift tiers L419+) |
| Bumper collisions: mass-based impulse, soft rebound, spin, sparks, squash, "boing", nobody stuck | `race.js` `_bumps()` L626-666 (mass weights `wa/wb`, `kick/vbounce/vroll` boing, no crash); `_hit()`/spin/`safe` L610+; spin keeps rolling L381-387 (car always clears a ride) |
| Camera: look-ahead on turns, speed pull-back, smooth damping, chase + high view for parents | `main.js` `_placeCamera()` L1669-1715 (speedK pull-back, `bend` look-ahead, `damp`, `cameraView==='high'`, gentle bump shake); `_photoFinishCamera`, `_startSweepCamera` |
| AI rivals: distinct personalities, invisible rubber-band, human-looking mistakes | `race.js` `_ai()` L300-373 (`P.bold/careful/bumper`, `mistake` wobble, mercy rubber-band L353-357, rival chatter); `PERSONALITIES` in `data.js` L31-44 |
| Tests: deterministic sim tests; robot finishes every track easy+normal | `test/` race/sim/dressing suites + robot (per `REVIEW_carnival_race.md`) |

## Later phases already present too (so the directive reads as stale)
- **Phase 4 depth:** cups (`cupBest`), Time Trial + ghost (`trialBest`, `ghost`), cosmetics (PAINTS/HATS/TRAILS/HORNS/HEADLIGHTS in `data.js`), boost meter (`boostCharge`), stickers/`STICKERS`, difficulty easy/normal/challenge (`difficultyFlags`).
- **Phase 3 sound:** `audio.js` (712 lines) with engine/cheer/swell/ducking.
- **Phase 2 world:** `world.js` (1,737 lines) lighting/dressing.

## What I need from you (scope — per "worker does not decide scope alone")
1. Is the directive based on an older snapshot? If yes, I should **not** rebuild Phase 1.
2. Which do you want?
   - **(a) Read-only audit of the current v2 against the 5-phase bar** → a prioritized, evidence-based gap list + a few
     specific low-risk polish proposals per gap. (My recommendation — no blind rewrite, no regression risk.)
   - **(b) Target one concrete area you consider below the bar** (e.g. art realism, audio depth, on-device camera feel) —
     tell me which, and I'll improve only that on `games-pro/carnival-race-v2`.
   - **(c) Something else** — e.g. you are already doing v2 rounds on `feature/rehlaty` and my role changes.
3. Heads-up on the blocker (per §9): `npm install` / `npm run build` are refused by my sandbox this session, so I cannot
   build, run the full test suite, or do the 4-size browser/perf pass here. You'd run the build step as before.

I have **not** changed any code. I stopped at this note to avoid regressing mature work on a wrong premise.
