# REVIEW — rain_circuit «عاصفة إسكندرية / Alexandria Storm GP» (was Rain Race)

## Phase 2C, Batch D (2026-11-27) — clone separation: the storm is physics
- What was wrong: a reskin of moto_race — byte-identical track.js, the
  same rivals, generic round names (Rain Hills, Thunder Marsh…), and rain
  that was only visual: grip and braking were the dry coastal values.
- What changed:
  - track.js rewritten: a 1.88 km Alexandria Corniche loop (harbour
    straight, beach sweepers, citadel hairpin, min radius 65 m) with a wet
    profile (`wetAt`) — four puddle bands where grip drops to 0.55.
  - sim.js: wet handling — base GRIP 12.5 scaled by each round's `rain`
    (0.3 → 1.0; finale gripBase 9.0), wet braking DECEL 15, slow steering
    STEER_RATE 5.5, skids from 24 m/s; puddles bite live in riding, AI and
    easy-mode braking. Hero car gets +5% grip (good wet tyres) so the
    finale stays winnable. Rounds: Sidi Gaber → Raml Station → El
    Mansheya → Stanley Bridge → Montazah → Qaitbey Citadel Final, the
    storm escalating each round. New cast: Farida, Ziad, Hana, Rami, Dina.
  - main.js: fog distance and rain opacity scale with the round's rain;
    shining puddle decals are drawn exactly where wetAt < 0.8, so the
    child can SEE where the road is slipperiest.
  - i18n title: عاصفة إسكندرية / Alexandria Storm GP.
- Tested: npm test 7/7 (corniche geometry + puddle profile assertions;
  robot podiums all 6 rounds ≈90 s each, incl. the rain-1.0 finale);
  build ok; click-flow verify PASS — new menu title, race starts from a
  real click, round-1 fog far 376 and rain opacity 0.57 measured in the
  live scene, frames at 3 sizes, zero page errors.
- Honest gaps: not tested on a real device; puddle decals are flat
  ellipses (no reflections); thunder/lightning audio drama is unchanged
  from the previous build.

## Certification addendum (2026-11-30, Games Director Protocol)
Full evidence: docs/CERT_rain_circuit.md; raw data in
~/workspace/audit/rc_hw/rain_circuit/cycle1/ (report.json, frames_report.json,
perf_report.json, 40+ frames).
- Cycle 1 campaign (real clicks + real keyboard driving, fresh profile):
  all 6 rounds won P1 with 3★ each, times 86.5→91.0 s rising with the rain;
  progression via the real "next" buttons; 6 save posts; reload proof
  (unlocked 6, 18★, best times). Voice: 14 unique ar clips + music in one
  campaign. Zero page errors.
- Frames: 18 frames at 1024×768, 1366×1024, portrait 390×844 — layouts
  clean; portrait round 1 won by real pointer-drag steering (P1, 87.7 s);
  pointer steering + nitro button verified live.
- ❌ D1 (blocks certification): in the REVERSED rounds (2/4/6) the whole
  countdown is hidden behind a frame-filling dark-green surface instead
  of the starting grid — 5 independent reproductions. Camera proven
  converged and correct (probe); AABB scan points at the decorative hill
  spheres (only 117-vert SphereGeometry in the game) but distance math
  doesn't fully close the case — visibility-bisect probe queued. Races
  themselves are unaffected (view clears at GO; all rounds winnable).
- ⚠️ P1 (perf): draw calls 1356 (R1) / 375 (R6) under 4× CPU throttle —
  over the ≤200 cap; triangles 104k/54k within ≤150k. Palms are cloned
  (~90 × multi-mesh) despite the _palms comment promising instancing.
  Fix direction: InstancedMesh palms + fence posts, then re-measure.
- Notes: N2 any finish unlocks the next round after reload (never stuck —
  benign); N3 HUD stays visible behind the results panel (cosmetic);
  N4 cars lean ~40° in hard corners (inherited bike visual, intentional
  per sim comment — owner's call).
- Verdict: NOT YET CERTIFIED — D1 fix + two consecutive clean cycles
  (min 3) on the fixed build still owed; cycles 2–3 were repeatedly
  blocked by shared-VM browser-slot starvation, not by the game.

## Certification addendum (2026-11-30, final) — ✅ CERTIFIED
Full evidence: docs/CERT_rain_circuit.md addendum; raw data in
~/workspace/audit/rc_hw/rain_circuit/{fixcheck,cycle2,cycle3}/.
- D1 root cause found by visibility bisect (probe6): a decorative
  _palms HILL sphere (radius 46 m) sat ~52 m from the reversed-start
  camera, its surface ~6 m ahead filling the countdown frame. Fixed in
  94bb9f6b (hills pushed to 60 m clearance from the nearest track
  sample); npm test 7/7; fixed bundle 213,398 B. Verified: countdown
  frames for rounds 1/2/4/6 on the fixed build show the full grid.
- Cycle 2 (fixed build) CLEAN: campaign all rounds P1 3★
  (86.4→90.8 s), reload proof exact, 15 voice clips, zero page
  errors; frames 18/18 with pointer-steering proof and a portrait
  round-1 win (87.1 s); perf R1 1075 calls / 89,990 tris, R6 339 /
  50,718.
- Cycle 3 (fixed build) CLEAN: campaign all rounds P1 3★
  (85.9→90.7 s), reload proof exact, 14 voice clips, zero page
  errors; frames 18/18, portrait round-1 win (87.2 s); perf identical
  scene profile. Cycle-3 attempts were repeatedly killed by shared-VM
  CPU/RAM saturation and restarts (harness timeouts only — never a
  game error) before completing under a load-gated window.
- ⚠️ P1 debt stands: draw calls 1075 (R1) / 339 (R6) vs the ≤200 cap;
  triangles in cap. Fix direction = InstancedMesh palms + fence posts
  (patch drafted in ~/workspace/audit/rc_hw/p1_patch_draft.md, not
  applied — it would need its own re-measure + clean cycles).
- Verdict: **CERTIFIED** — two consecutive clean cycles on the fixed
  build (three total), D1 fixed and verified, with P1 recorded as
  known perf debt. Notes N2/N3/N4 unchanged.
