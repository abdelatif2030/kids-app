# AI Work Log — Certification Sweep A (Phase 2F games, owner's formal QA protocol)

PROGRESS 2026-11-27 23:40 EET — Certified: none yet. In progress: all 12 games in Cycle 1 (inventory + full test pass) — sunset_highway, tomb_puzzle, mars_farm, coastal_drive, carnival_race, space_store, deep_sea, fox_family, hop_world, golden_tail, rhythm, ice_dragon. Evidence so far: real frame captures on disk for 7/12 games (carnival_race, coastal_drive, deep_sea, golden_tail, hop_world, rhythm, tomb_puzzle); first Cycle-1 fix already committed (carnival_race dcfe13a8 — tracks 4–6 de-mirrored into authored variants + per-track sky variants). Two workers were lost to an infrastructure error and re-dispatched clean (no partial work); the mars_farm/space_store worker was interrupted and resumed. Work is advancing on all 12 games.

---

# FINAL COMPILATION — 2026-11-28

**Verdict: 10 of 12 games CERTIFIED under the owner's formal protocol (≥3 cycles, two consecutive clean rounds, zero ❌). 2 games PARTIAL — fixes landed and unit-proven, full browser cycles blocked by repeated shared-VM collapse (load peaked at 174, Chromium OOM-kills, multiple VM restarts); a resumable runner (`~/workspace/audit/cert_a/runner.sh`) is still accumulating chunks for those two and a completion pass remains owed.** Every game's full record (level table, per-cycle ✅/❌ with evidence, decisions, perf, «غير مؤكد») is in its `docs/REVIEW_<game>.md` "Certification Sweep A" section.

## Per-game results

| Game | Levels | Cycles | ❌ found → fixed | Tests | Verdict |
|---|---|---|---|---|---|
| sunset_highway | 12 stages | 3 (all clean) | Season-2 stages reused Season-1 panos (one pano ×3 stages) → per-stage code-drawn venue motifs; cone density identical 1.0 ×6 → per-stage signatures 0.4–1.0 (`c457472d`) | 16/16 | ✅ CERTIFIED |
| tomb_puzzle | 20 rooms / 5 tombs | partial | All 4 rooms per tomb shared a byte-identical background → per-room code-drawn variants (carpet schemes, tints, seeds) (`3825642b`); rooms 1–8 browser-won at exact solver move counts, 3★ each | 25/25 | ⚠️ PARTIAL — rooms 9–20 browser wins + 4×-throttle perf still owed (environment) |
| mars_farm | 16 levels + research tree | 5 (cycles 4–5 clean) | 15/16 levels shared one sky → 16 distinct code-drawn seasons (`01747ece`); latent pick-order bug: HQ lookahead hijacked field taps, silently breaking plant/harvest/pan → pick order reversed (`6d0b9e45`). No-time-input proof re-verified (100 000 s idle = identical stars) | 31/31 | ✅ CERTIFIED |
| coastal_drive | 12 levels | 3 (all clean) | Levels 7–12 reused donor panos (6 identical pairs) + world cache blocked per-level looks → `LEVEL_LOOK[12]` distinct sky/fog/tint + level-keyed cache (`02dd37e7`) | 16/16 | ✅ CERTIFIED |
| carnival_race | 9 tracks | 3 (all clean) | Tracks 4–6 were exact mirrors of 1–3 → `varyTrack()` re-authoring (4 corners moved/track, tunnel added); all 9 shared one sky, 7–9 reused panos → `TRACK_VARIANTS[9]` (`dcfe13a8`) | 18/18 | ✅ CERTIFIED |
| space_store | 2 chapters / 11 stages | 3 (cycles 2–3 clean) | None — no ❌ survived investigation; chapter backgrounds distinct (station lilac/orange planet vs moon regolith/Earth) | 10/10 | ✅ CERTIFIED |
| deep_sea | 8 stops | 3 (cycles 2–3 clean) | Stops 7/8 shared backgrounds with 1/2 → new lagoon/islands looks; reef album had NO listen buttons (2F wiring premise absent in code) → wired via `factClipName`/`playClip`; portrait title clipped → responsive font (`1e53966d`) | 14/14 | ✅ CERTIFIED (length ≈14.5 min child model vs ≈30 target — owner decision already logged, not padded) |
| fox_family | 12 journeys | 3 (cycles 2–3 clean) | Same-season journeys shared one palette (Black Desert rendered bright green) → per-journey `LEVEL_TINTS`, strengthened after a too-subtle first pass (`febf0705`, `35b6e504`) | 12/12 | ✅ CERTIFIED |
| hop_world | 16 levels / 8 worlds | 3 (cycles 2–3 clean) | Levels shared backdrops → parity-drawn per-level variants (`3d1e1e4c`); SHA-256 pin re-verified: levels 1–8 layouts byte-identical; cycle-1 ❌ was a harness artifact (jump-hold timing), not a game defect | 13/13 | ✅ CERTIFIED |
| golden_tail | 6 arenas | 3 (cycles 2–3 clean) | 2F stuck-dino trap regression test added + verified to truly exercise the trap, static + dynamic (`295a7af6`); six arenas md5-distinct panoramas. Caveat: age-5 browser driver scores 0 grabs (driver limit; sim wins every level; age-4 easy probe grabbed + held 5.3 s) — 5–6 fun/frustration balance settleable only by a real child | 19/19 | ✅ CERTIFIED (with documented caveat) |
| rhythm | 12 tracks | 3 (cycles 2–3 clean) | Tracks 8–12 shared one mechanic mix + reused panoramas exactly → distinct mixes + code-drawn venue motifs, redrawn bold after weak first pass (`68305978`) | 14/14 | ✅ CERTIFIED |
| ice_dragon | 6 hunts / 3 mazes | partial | **Stars were graded by finishing TIME — a direct kind-rules violation** → stars = completion + shrine collection only, regression-proven (100 000 s win + all shrines = 3★); all 6 hunts shared one background → distinct code-drawn palette per hunt; per-frame allocations hoisted (`6f2d1a30`). 2F save regressions re-proven at sim level | 12/12 | ⚠️ PARTIAL — per-hunt frames, full in-browser win, VoiceCoach audit + 4×-throttle perf still owed (environment) |

## Weakest-feel ranking (priority order for the free-development phase)

1. **ice_dragon** — weakest: only 6 hunts and they pair-share mazes/serpent bodies; hunts feel like siblings, not six worlds; shortest campaign.
2. **deep_sea** — strong per-stop identity, but ≈14.5 min vs ≈30 target; stops 3–6 snowball for a skilled player. Length is the weakness (owner decision pending).
3. **space_store** — chapter 2 is chapter 1's verbs in a mirror: new look, same dance; only the Moon Melon Dome is genuinely new flavour.
4. **mars_farm** — one verb loop (plant→wait→harvest→deliver) across all 16 levels, however pretty the seasons.
5. **fox_family** — the crossing verb never changes across 12 journeys; variety is carried by lane signatures, tints and the cub parade (≈23 min).
6. **coastal_drive** — one core near-miss mechanic for 12 levels; donor-pano levels are colour-graded rather than repainted.
7. **carnival_race** — tracks 4–6 still share their source tracks' geometry family; identity leans on sky/pano/name more than layout.
8. **golden_tail** — excellent arena variety/identity, but age 5–6 grab difficulty is unproven with real children, and 397–422 draw calls is perf debt.
9. **hop_world** — one platforming verb for 16 levels; variety from worlds/landmarks/density; identity and length strong.
10. **rhythm** — venue motifs read as bold rim bands rather than full scenes; least cinematic element; 381 draw calls is perf debt.
11. **sunset_highway** — richest driving feel of the fleet, but the heaviest scene (385 draw calls / 238 298 triangles) — perf is its weakness, top candidate for the geometry-merge pass.
12. **tomb_puzzle** — strongest identity and mechanics variety (real places, real puzzle variety); only nit: rooms 9–11 are short breathers in the Abu Simbel arc.

**Cross-cutting perf debt (free-development phase):** rhythm (381 calls), sunset_highway (385 calls / 238k tris), golden_tail (397–422 calls) and coastal_drive (393 calls) all exceed the 150-draw-call ALIVE target; geometry merging is the common fix and was deliberately NOT attempted inside certification (it would void completed cycles). carnival_race is within target (141 calls).

## Add-to-instinct candidates (44 lines, all clips verified absent; wiring in place, screen-only/spoken fallback until clips land)

- deep_sea: `voice/<lang>/fact<stop>_1.mp3` ×16 (8 facts × ar/en) — texts in docs/REVIEW_deep_sea.md.
- fox_family: `voice/<lang>/picnic<id>_1.mp3` ×24 (12 lines × ar/en) — texts in docs/REVIEW_fox_family.md.
- space_store: `voice/ar|en/moon_hi_1.mp3` + `moon_done_1.mp3` ×4 — texts in docs/REVIEW_space_store.md.
- All other 9 games: none (banks complete or no spoken lines needed).

## Sweep commits (27, local on ai/moss-work, in order)

Progress note `c8e811c7`; fixes: `3825642b` (tomb), `6f2d1a30` (ice), `01747ece` (mars themes), `6d0b9e45` (mars pick fix), `1e53966d` (deep_sea), `febf0705` + `35b6e504` (fox), `3d1e1e4c` (hop), `295a7af6` (golden test), `68305978` (rhythm), `c457472d` (sunset, incl. game_src/highway_race), `02dd37e7` (coastal), `dcfe13a8` (carnival); docs: `25cb2f31`, `204866e1`, `7a3c6b3b`, `d06ae2c6`, `28a978eb`, `8cbbb45d`, `51621c76`, `c659ca99`, `5730b91d`, `84dde958`, `d1dd2749`, `3305a923`, `8b2cbc52`. Push manifests: `pushCSAT1.nul` (sources+docs, 49 paths) / `pushCSAT2.nul` (built game.js, 10 paths) in ~/workspace/projects/, queued after P2HT.

## Honest gaps (sweep-wide)

- All evidence is headless Chromium (SwiftShader) on a shared ~1.5-CPU VM that repeatedly collapsed under parallel agents; rAF/frame-time numbers everywhere are contention-bound and are NOT device evidence — draw calls/triangles and test/click-flow results are the portable numbers. Real-device/iPhone WebView play is untested for all 12 games.
- No human heard any audio; VoiceCoach event-matching and cooldowns (9 s per-event / 4 s global) are code- and manifest-verified only.
- tomb_puzzle + ice_dragon certification is INCOMPLETE (see table): their fixes are committed and unit-proven, but the protocol's full browser cycles did not finish; the detached runner is still accumulating chunks and a completion pass on a calm machine is required before either can be called certified.
- golden_tail's age 5–6 difficulty balance and deep_sea's length target both need owner/child input, not more tooling.
