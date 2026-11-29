# Review: «سباق الغروب / Sunset Highway» — Certification Sweep A (2026-11-27)

Game source: `game_src/highway_race/` (builds to `assets/games/sunset_highway/game.js`);
earlier history in docs/SUNSET_HIGHWAY.md + docs/SUNSET_HIGHWAY_AI_LOG.md.

## Inventory — all 12 stages

| # | Stage (EN / AR) | dist | time | traffic | rival | trucks | cones | gentle | Background |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Rayan Waterfalls / شلالات الريان | 4800m | 225s | 1.00 | 35.7 | 0.28 | 0 | 6 | pano1 sunset falls; boats+lighthouse |
| 2 | Sokhna Mountains / جبال السخنة | 5800m | 262s | 1.20 | 36.3 | 0.32 | 0 | 11 | pano2 red dusk; boats+lighthouse |
| 3 | Alamein Night / ليل العلمين | 6800m | 300s | 1.40 | 36.9 | 0.36 | 0.5 | 18 | pano3 starry night; boats+lighthouse |
| 4 | White Desert / الصحرا البيضا | 7800m | 335s | 1.55 | 37.4 | 0.40 | 0.8 | 34 | pano4 bright desert; rocks |
| 5 | Port Said Light / فنار بورسعيد | 8800m | 372s | 1.60 | 37.8 | 0.42 | 1 | 52 | pano5 purple twilight; boats+lighthouse |
| 6 | Gouna Lagoons / بحيرات الجونة | 9800m | 408s | 1.70 | 38.2 | 0.44 | 1 | 58 | pano6 turquoise lagoons; boats+lighthouse |
| 7 | Fayoum Lake / بحيرة الفيوم | 10400m | 428s | 1.78 | 38.5 | 0.46 | **0.4** | 64 | pano1 + **motif: fayoum** (reeds + flamingos); boats |
| 8 | Minya Corniche / كورنيش المنيا | 11000m | 452s | 1.86 | 38.8 | 0.48 | **0.7** | 72 | pano5 + **motif: minya** (green fields + felucca); boats |
| 9 | Luxor Temples / معابد الأقصر | 11600m | 476s | 1.94 | 39.1 | 0.50 | 1 | 80 | pano2 + **motif: luxor** (pylon gates + obelisk); boats + 3D temple dressing |
| 10 | Aswan Nile / نيل أسوان | 12200m | 500s | 2.02 | 39.4 | 0.51 | **0.5** | 90 | pano6 + **motif: aswan** (granite boulders + island palms); boats+rocks |
| 11 | Siwa Oasis / واحة سيوة | 12800m | 524s | 2.10 | 39.7 | 0.52 | **0.8** | 100 | pano4 + **motif: siwa** (spring pool + dunes + palms); rocks |
| 12 | Dahab Shores / شواطئ دهب | 13400m | 548s | 2.18 | 40.0 | 0.53 | 1 | 112 | pano2 + **motif: dahab** (mountain ridge + coral shore); boats+lighthouse+rocks |

Common rules: 4 lanes, drag/keys steering, nitro (3 charges, +1 per 500m), bumps only slow
the car (no crashes), cone taps never count against the gentle star, rival rubber-bands so a
child can always catch up, easy mode (age ≤4) is slower and nearly unlosable. Stars: finish
= 1, win = 2, win with car-bumps ≤ the stage's gentle allowance = 3. VoiceCoach clips are
present ar+en for every bank (go/nitro/overtake/overtaken/near/bump/charge/win/lose/count);
the shared VoiceCoach enforces 9s per-event / 4s global cooldowns (verified in
cozy_kit/voice.js).

**Design note (not counted as a ❌):** the stage clock is the owner's original brief for this
game ("race the clock" from the reference video, SUNSET_HIGHWAY.md) — it is generous
(a lazy no-nitro robot still wins stage 1 in the test suite; the casual-proxy pace beats
every stage), losing is gentle (no lives, no penalty, instant replay, and finishing behind
the rival still earns a star). It is recorded here so the decision is explicit, not hidden.

## ❌ found in Cycle 1 (inventory) and fixed

1. **Season-2 stages reused Season-1 panoramas with only a colour tint** — stage 7 = pano1
   (stage 1's), 8 = pano5 (stage 5's), 10 = pano6 (stage 6's), 11 = pano4 (stage 4's), and
   pano2 was shared by THREE stages (2, 9, 12). Near-identical backdrops = ❌ under the
   certification rule. **Fix:** every Season-2 stage now composites a code-drawn venue motif
   over its reused panorama at stage start (`drawHighwayMotif` in
   game_src/highway_race/src/main.js, canvas 1024×512, once per stage start, no new image
   files): Fayoum lake reeds + pink flamingos, Minya green field stripes + a felucca sail,
   Luxor pylon gates + obelisk, Aswan granite boulders + island palms, a Siwa spring pool
   among dunes, and Dahab's mountain ridge over a coral shore — on top of each stage's
   already-distinct sky/fog/sea palette and 3D dressing flags.
2. **Season-2 cone density was identical (cones: 1) on all six stages** — same slalom layout
   everywhere. **Fix:** cone density is now a per-stage layout signature (0.4 / 0.7 / 1 /
   0.5 / 0.8 / 1 — calm straights on the lake/corniche/Nile stages, a real slalom at Luxor
   and Dahab). Stages 1–6 are byte-frozen (a test pins them); a new regression test pins
   Season-2 motif uniqueness + cone variation, and the robot still wins all 12 stages with
   3 stars.

## Cycles

- **Cycle 1:** ✅ CLEAN (final build, commit c457472d; build re-verified byte-in-sync,
  game.js 157.2 KB) — real menu click-flow opened all 12 stages by name (clicked labels
  recorded: "🏎️ Stage N · <name> ⭐⭐⭐"), canvas = 1 on every stage, live race HUD
  (timer, "Barq is ahead 55m", nitro charges, countdown), `backToMenu = true` ×12,
  **0 page errors**. Frames in `~/workspace/audit/cert_a/sunset_highway/c1/` (start at
  844×390 / 1024×768 / 1366×1024 + portrait + mid per stage; machine-readable evidence
  `c1/report.json`). Eyeball: L7 Fayoum (flamingos + reeds over the lake pano) and L9
  Luxor (pylon gates flanking the road) are unmistakably distinct from each other and
  from their Season-1 pano twins; HUD complete and inside the viewport, NITRO button
  and speedo unobstructed. Fresh-save probe: 19 menu buttons, only stage 1 open.
  Old pre-2F-shaped save probe (`unlocked: 6`, `color: 2`, partial stars): menu renders
  19 buttons with the saved state, **0 errors** — old saves do not break. The pass was
  assembled from sequential chunks because the shared VM rebooted three times mid-pass
  (each chunk re-verified against the same build; no game errors in any chunk).
- **Cycle 2:** ✅ CLEAN (same build) — full re-run from scratch in four chunks
  (1–3, 4–6, 7–9, 10–12, MERGE-merged `c2/report.json`): all 12 stages opened by real
  menu clicks, canvas = 1 and live HUD on every stage, `backToMenu = true` ×12,
  **0 page errors**; fresh-save and old-save probes repeated clean (oldSaveErrors = 0).
  Frames in `~/workspace/audit/cert_a/sunset_highway/c2/` (same 5-frame set per stage).
- **Cycle 3:** ✅ CLEAN (same build) — full re-run from scratch (chunks 1–2, 3–5, 6–8,
  9–10, 11–12, MERGE-merged `c3/report.json`; one shared-VM reboot mid-pass, chunks
  re-verified): all 12 stages opened by real menu clicks, canvas = 1, live HUD,
  `backToMenu = true` ×12, **0 page errors**; fresh-save probe (19 buttons) and
  old-save probe (oldSaveErrors = 0) repeated clean. Frames in
  `~/workspace/audit/cert_a/sunset_highway/c3/`.
  → **Cycles 1, 2 and 3 are three consecutive clean rounds (zero ❌) — the protocol
  minimum (3 cycles, two consecutive clean) is exceeded. PASS.**
- **Final review (as if first time):** menu → every stage → HUD → exit path re-walked
  on the Cycle-3 frames with fresh eyes: L12 Dahab shows its mountain-ridge + coral
  shore motif, clearly different from L7's flamingos and L9's pylons; portrait
  (390×844) keeps timer, rival pill, progress bar, speedo and the NITRO button on
  screen and reachable (the ☰ menu pill renders narrow in portrait but is visible
  and the exit path was exercised by the harness on every stage); no covered buttons,
  no cut HUD text (full strings in the recorded HUD text), no dead backgrounds.
  No new findings.

## Performance & tests

- `npm test` **16/16** (was 15/15; +1 Sweep-A regression test). `npm run build` → game.js
  157.2 KB (≤200 KB budget). Motif compositing runs once per stage start; the per-frame
  render loop is untouched (no new per-frame allocations).
- Perf (stage 12, the heaviest; `cert_a_perf_sr2.mjs`, evidence in
  `~/workspace/audit/cert_a/perf_sunset.json`): stage opened via real menu click,
  mode = play, **0 page errors**; **renderer.info = 385 draw calls, 238,298 triangles,
  255 geometries, 10 textures** (stable at the 4× read: 387 calls / 238,318 triangles).
  Draw calls and triangles are above the 150-call ALIVE target — recorded honestly as
  this game's main perf debt (full 3D traffic + dressing; geometry merging is a future
  refactor, not attempted in this sweep because it would void the completed cycles).
  rAF frame times in this headless SwiftShader environment are environment-bound and
  are **not** presented as device evidence: the game page produced only 2 rAF frames
  in a 15 s window while ~10 sibling browsers shared 1.5 vCPUs (a blank page at 4×
  throttling on the same box averaged 36.2 ms/frame, p95 83.4 ms). The game's own
  logic cost is covered by the node sim suite (robot wins all 12 stages, 3 stars);
  the owner has played this build family on his real laptop ("اللعبة اشتغلت فعلا",
  2026-11-27). No per-frame rebuilds: the render loop is the post-2F fixed loop;
  motif compositing runs once per stage start.

## «غير مؤكد» (unconfirmed)

- Real device / real WebView (iPhone/Android) — not tested; headless SwiftShader only.
- Sound and voice clips — verified by file presence + code paths, **not heard by a human
  ear** in this sweep.
- One intermittent headless page error (`Cannot read properties of null (reading 'trim')`)
  was seen ONCE during an early probe (lang=en, seeded save) and never reproduced in three
  later identical probes or in any cycle run (all 0 page errors); its source is outside this
  game's code (no `.trim` exists in game_src/highway_race or cozy_kit) — flagged, unconfirmed.
- Full human 12-stage playthrough (robot + click-flow + frames instead).

## Add-to-instinct candidates

- None: every VoiceCoach event bank used by this game already has clips in both ar and en.
  No new spoken lines were added.

## G3 free-dev pass — draw-call debt paid (2026-11-29)

Sunset Highway is the ALIVE showcase, but the heaviest stage (12 · Dahab Shores) cost
**401 draw calls / 280 geometries** — the road alone was 70 separate segment meshes,
palms 36, rocks 26, and every traffic car ~6 calls (body + 4 wheels + shadow) with ~26
cars in the window. This pass keeps every visual and behaviour identical and pays the
debt with instancing and merging (cozy_kit/real_car.js is shared and was NOT touched).

### Changed (game_src/highway_race/src/main.js only)
- All repeated scenery is now `InstancedMesh` with per-frame matrix composition (reused
  temps, no per-frame allocations): road 70 meshes → 2 (dash/plain), palms 36 → 1,
  rocks 26 → 1, temples 12 → 1, clouds 7 → 1, boats 3 → 1, fans 10 → 2 (cone bodies with
  per-fan `instanceColor` tint + shared heads), arch frames + balloons 8 → 2, sign-board
  posts 4 → 1 (the 4 textured faces keep their own meshes). Sway, bobbing, drift and
  per-stage visibility behave exactly as before.
- Traffic cones: the 3-part group is now ONE merged vertex-coloured mesh per cone.
- Hero/rival: their static lean meshes are batched by material at `start()`
  (`mergeLeanByMaterial`, ~25 parts → ~7 meshes per car). Wheel pivots, the shared
  brake-light material and the mascot/flame additions are untouched.
- Traffic wheels + shadows: the per-car originals are hidden and drawn through shared
  InstancedMeshes (`_renderTrafficInstances`) — wheels keyed by kind+side, matrices
  composed as root · lean · pivot · spin, so the suspension bob and wheel spin are
  preserved; shadows composed as root · T · Rx(−90°) · S with each car's own radius.

### Measured (cert_a_perf_sr2 harness, stage 12, this machine)
- Draw calls **401 → 99**; geometries **280 → 108**; triangles 261,982 → 248,516.
  Traffic subtree meshes in the window: 162 → 32. Under the <150 ALIVE budget.
- Headless fps on this shared SwiftShader box is environment-bound (blank-page 4× floor
  ~29–32 fps across runs) — draw calls/geometries are the controlled metrics, as in
  Sweep A; real-device fps remains the owner's phone test (غير مؤكد).

### Verification
- `npm test` 16/16 pass; `npm run build` green.
- Frames eyeballed pre/post on stages 12 (Dahab), 9 (Luxor temples), 4 (White Desert
  rocks) at 1024×768 + stage-12 portrait: road, palms, rocks, temples, boats, fans,
  arches, traffic (wheels on the ground, shadows under cars) all render identically;
  0 page errors.
- Two consecutive clean click-flow cycles on the final build (cert_a_sunset_rhythm
  cycles `cg3a` + `cg3b`): all 12 stages opened by real menu clicks, frames at
  844×390 / 1024×768 / 1366×1024 + portrait, back-to-menu every stage, fresh/old-save
  probes — **0 page errors** in both cycles. (The first g3b attempt was interrupted at
  stage 3 by a VM restart; the recovery run completed clean — the interrupted attempt
  is not counted.)

### غير مؤكد (unverified)
- Real-device fps and feel at speed (owner's phone) — headless is not device evidence.
- Sound/voice heard by a human ear (unchanged from Sweep A).
- Balloon strings take the balloon's instance tint (the string is 0.03 thick — not
  discernible at gameplay distance; accepted).
