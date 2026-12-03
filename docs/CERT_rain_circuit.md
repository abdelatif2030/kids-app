# CERT — rain_circuit «عاصفة إسكندرية / Alexandria Storm GP»

Certification under the Games Director Protocol, ai/moss-work, shipped bundle
assets/games/rain_circuit/game.js (209,655 B). Fresh build verified green and
string-equivalent (diff = minifier renaming + shared cozy_kit voice.js fallback
banks of other games added since; no rain_circuit feature missing) — certified
on the shipped bundle, per precedent (alien_sky / fizz_runner / rhino_summit).

## Level inventory
6 rounds, 2 laps each, 6 cars (player + Farida, Ziad, Hana, Rami, Dina):
1. سيدي جابر Sidi Gaber — rain 0.30, morning, forward
2. محطة الرمل Raml Station — rain 0.45, reversed
3. المنشية El Mansheya — rain 0.60, forward
4. جسر ستانلي Stanley Bridge — rain 0.75, reversed
5. المنتزه Montazah — rain 0.90, sunset, forward
6. نهائي قلعة قايتباي Qaitbey Citadel Final — rain 1.00, sunset, reversed

## Background per level — ✅ PASS
art/pano1..6.webp — all six md5-distinct, all 2048×880, distinct average
colours (pano6 warm sunset 152/103/79; pano4 dark violet 103/95/112).
Fog distance and rain opacity scale with each round's rain value.
In-race visual confirmation (cycle 1): round 1 daytime corniche, round 3
misty green coast, round 5 night-sunset illuminated buildings, round 6
citadel-arch sunset — every round's backdrop visibly different.

## Source-level checks — ✅ PASS
- npm test 7/7 PASS (corniche geometry, puddle profile, robot podiums all 6
  rounds, braking matters, slipstream/nitro, barriers, lights+assist, save).
- Voice: VoiceCoach wired, 20 ar + 20 en clips; events count/go/nitro/draft/
  bump/lap/overtake/win/lose all say(). Music: music.mp3 + synth engine.
- Controls: ←/→/A/D steer, ↓/S brake, Space/N/Shift nitro; pointer drag and
  hold-side steering; on-screen brake/nitro buttons (.mr-cbtn); pause on
  Esc/P and on visibilitychange.
- Save: post({type:'save'}) — stars per round, unlocked, best times, car
  colour, muted. Damaged saves normalised (test-covered).
- Note N2 (benign, kid-friendly): stars are place-based (win 3★, podium 2★,
  finish 1★) and normalizeSave derives unlocked = highest starred round + 1,
  so any finish unlocks the next round after a reload, while the in-session
  results screen offers "next" only on a podium. A child can never get stuck.

## Cycle 1 — campaign ✅ CLEAN (real clicks, real keyboard driving)
Fresh profile, menu → rounds 1→6 via the results screen's real
«الجولة الجاية ▶» (next) buttons; bot drives with real CDP keyboard events
using the sim's own racing-line model:
- R1 P1 86.5s 3★ · R2 P1 86.1s 3★ · R3 P1 88.0s 3★ · R4 P1 88.9s 3★ ·
  R5 P1 90.3s 3★ · R6 P1 91.0s 3★ (times escalate with the rain, as designed)
- Unlock chain 1→6 correct; 6 save posts captured; reload-with-save proof:
  unlocked 6 + all 18 stars + best times restored.
- Voice: 14 unique ar clips requested in one campaign (count/go/draft/
  overtake ×3 variants/nitro ×3/lap ×2/win ×2) + music.mp3.
- Zero page errors. Only console 404s are known artifacts: hero.webp
  (shared menubg N1), Tajawal fonts + kit icons (harness server roots at
  assets/games; files exist at assets/fonts and assets/ui/kit), favicon.
- Independent bot validation: R1 P1 84.9s 3★, R6 P1 89.6s 3★ (quick runs).
Evidence: ~/workspace/audit/rc_hw/rain_circuit/cycle1/report.json + frames.

## Cycle 1 — frames ✅ (with D1 below)
18 frames: menu + every round start at 1024×768 and 1366×1024, portrait
390×844 menu/start/mid/results — layouts clean at all sizes.
- Portrait round 1 WON by real pointer-drag steering: P1, 87.7s (touch
  playable and winnable).
- Pointer steering proof: steer 0 → 0.85 during drag. Nitro button tap
  registered (nitro activated). Brake button present («✋ فرامل»); its flag
  sample raced the tap release — re-verify with a hold in a later cycle
  (harness note, not a game finding: keyboard ↓ braking is test-covered
  and bot braking worked all campaign).

## ❌ D1 — reversed rounds' countdown is hidden behind a green occlusion
Rounds 2, 4, 6 (the reversed ones) show a frame-filling dark-green surface
during the whole countdown instead of the starting grid — reproduced in
5 independent runs (campaign r2/r4/r6 start frames, frames f1024_r6 +
f1366_r6, two probe runs). Forward rounds 1/3/5 start frames are perfect.
The view clears as soon as the race starts; all reversed rounds are fully
playable and winnable (cycle-1 campaign won all three).
Diagnosis so far (probe, 2026-11-30):
- The chase camera is CONVERGED at the mathematically correct position at
  countdown in both directions (cam == player − forward×5.6, y = 2.4) —
  not a camera/lerp bug.
- An AABB scene scan found only: the pano cylinder (by design), the
  player's own car cluster, and one 117-vertex SphereGeometry — the only
  such geometry in the game is the decorative hill spheres in _palms
  (main.js:430, greens 0x3f7a4a/0x2f6a3a). Static distance math (~100 m)
  argues a hill is too far to hide the grid, so the identification is NOT
  closed; a visibility-bisect probe (rc_probe6.mjs) is written and queued.
- Track fact: buildTrack(reverse) reverses the point order — reversed
  rounds start on the western closing segment near (0,0)→(−51,37), not at
  the forward start line; the occluder is tied to that sightline.
Status: OPEN — game is NOT certifiable until D1 is fixed and cycles re-run,
per protocol (a defect blocks the "two consecutive clean cycles" count).

## Perf (CDP 4× CPU throttle, SwiftShader) — ⚠️ P1
- Round 1: avg frame 371 ms (fps 2.7), p95 433 ms, draw calls 1356,
  triangles 104,478.
- Round 6: avg frame 112 ms (fps 9.0), p95 283 ms, draw calls 375,
  triangles 53,808.
- Triangles within the ≤150k cap. Draw calls EXCEED the ≤200 cap in both
  samples (round 1 severely) — finding P1: palms are cloned (~90 palms ×
  several meshes) despite the _palms comment promising instancing; stands,
  fences and crowd add the rest. SwiftShader fps is software-rendering
  bound and NOT representative of a real phone GPU; calls/triangles are
  the transferable metrics. Recommended fix: InstancedMesh for palms
  (and fence posts), then re-measure.

## Notes (not defects)
- N3: the race HUD (position/board) stays visible behind the results
  panel — cosmetic only.
- N4: cars lean up to ~40° in hard corners (bike-derived visual from the
  shared moto heritage; sim comment marks it intentional). Owner's call
  if he wants it reduced for cars.

## Cycles 2 and 3 — ⏳ PENDING (infrastructure, not the game)
A slot-disciplined chain (campaign+frames+perf per cycle, each step gated
on free RAM ≥ 1500 MB and < 2 concurrent chrome cycles per the owner's
2026-11-30 rule) has been queued repeatedly since ~10:00; the shared VM
has been RAM-starved by the other parallel tracks and three service
restarts killed queued runs. Cycle 1 above is complete and clean except
D1/P1. Certification verdict: **NOT YET CERTIFIED** — D1 must be fixed
and two consecutive clean cycles (min 3 total) completed on the fixed
build.

## «غير مؤكد» (not verified)
- The exact occluding mesh for D1 (bisect probe queued, not yet run).
- Cycles 2–3 (all parts) — pending browser slots.
- Brake touch-button hold behaviour (keyboard braking verified; button
  flag sample was a harness race).
- Real device / real WebView performance (SwiftShader numbers only).
- Human ear check of voice/music mix.

---

## ADDENDUM (2026-11-30, later) — D1 FIXED, cycles 2–3 clean, CERTIFIED ✅
This addendum supersedes the D1 status, the "Cycles 2 and 3 — PENDING"
section, and the «غير مؤكد» list above (kept as the pre-fix record).
Certified build CHANGED: cycles 2–3 and the fix verification ran on the
FIXED bundle assets/games/rain_circuit/game.js = 213,398 B (commit
94bb9f6b). Cycle 1 above ran on the pre-fix 209,655 B bundle.

### D1 — root cause CLOSED + fix verified
Probe6 visibility bisect over the 505 scene children: hiding children
127–253 restored the round-2 countdown completely. Combined with the
probe3 AABB scan (only non-trivial hit = a 117-vertex SphereGeometry),
the occluder was a decorative HILL sphere from _palms (main.js): a hill
~52 m from the reversed-start camera with radius 46 m put its surface
~6 m ahead of the camera, filling the countdown frame in reversed
rounds only (forward rounds face the other way).
Fix (94bb9f6b, game_src/rain_circuit/src/main.js): in the _palms hill
loop each hill is measured against the nearest track sample; if
clearance (distance − radius) < 60 m the hill is pushed radially
outward until clearance = 60 m. npm test 7/7 PASS post-fix; build green.
Verification (rc_verify_fix.mjs, fixed build, exit 0): countdown frames
for rounds 1, 2, 4, 6 in
~/workspace/audit/rc_hw/rain_circuit/fixcheck/ — rounds 2 and 6 frames
visually inspected: full starting grid, lights gantry and HUD visible,
hills at the sides, NO occlusion. Cycle-2/3 campaign start frames for
rounds 2/4/6 corroborate.

### Cycle 2 (fixed build) — ✅ CLEAN
- Campaign (real clicks + real keyboard driving, fresh profile): all 6
  rounds P1, 3★ each — 86.4 / 86.7 / 86.9 / 88.1 / 90.5 / 90.8 s;
  progression via the real «الجولة الجاية ▶» buttons; 6 save posts;
  reload proof exact (unlocked 6, 18★, best times == expected).
  Voice: 15 unique ar clips + music.mp3. Zero page errors; console
  errors are only the known harness-artifact 404s (hero.webp — the held
  hero image, Tajawal fonts, kit icons, favicon; server-root artifacts).
- Frames: 18 frames (1024×768, 1366×1024, portrait 390×844) — layouts
  clean; pointer steering proven live (steer 0 → 0.85 during drag);
  nitro button tap registered; portrait round 1 WON by real
  pointer-drag steering (P1, 87.1 s).
- Perf (CDP 4× throttle, SwiftShader, loaded VM): R1 avg 1702 ms
  (fps 0.6), calls 1075, tris 89,990 · R6 avg 1538 ms (fps 0.7),
  calls 339, tris 50,718. Zero errors.
Evidence: ~/workspace/audit/rc_hw/rain_circuit/cycle2/ (report.json,
frames_report.json, perf_report.json, 40+ frames).

### Cycle 3 (fixed build) — ✅ CLEAN
- Campaign: all 6 rounds P1, 3★ each — 85.9 / 86.1 / 86.9 / 89.3 /
  90.2 / 90.7 s; real "next" progression ×5; 6 save posts; reload
  proof exact (unlocked 6, 18★ == expected). Voice: 14 unique ar
  clips + music. Zero page errors; only the same known-artifact 404s.
- Frames: 18 frames, all sets complete; pointer steering 0 → 0.85;
  nitro tap seen live (boost 2.6); portrait round 1 WON by pointer
  steering (P1, 87.2 s); zero page errors.
- Perf: R1 calls 1075, tris 89,990 · R6 calls 339, tris 50,718 —
  identical scene profile to cycle 2. (fps samples were taken during
  severe VM contention — 1 frame at 5833 ms — and are not meaningful;
  calls/tris are the transferable metrics.)
Evidence: ~/workspace/audit/rc_hw/rain_circuit/cycle3/ (report.json,
frames_report.json, perf_report.json, 43 files).
- Infrastructure note: cycle 3 needed repeated attempts across
  2026-11-30 17:01–20:06 UTC — every failure was a harness timeout
  (30 s mode-wait / CDP protocol timeout) caused by shared-VM CPU/RAM
  saturation from parallel tracks and VM restarts, never a game error;
  the successful run completed under a load-gated window
  (free ≥ 1500 MB, load1 < 2.0 sustained). Full chronology:
  ~/workspace/projects/RC_CHECKPOINT.md.

### ⚠️ P1 — draw calls over cap (KNOWN DEBT, documented, not hidden)
Confirmed on the fixed build in cycles 2 and 3: R1 1075 calls /
89,990 tris; R6 339 calls / 50,718 tris (cycle 1 pre-fix: 1356 / 375).
Cap ≤200 calls; triangles within ≤150k in every sample. Root causes:
palms cloned (~90 × multi-mesh) despite the _palms comment promising
instancing; ~317 individual fence-post cylinder meshes; stands/crowd
add the rest. SwiftShader fps is software-bound and NOT representative
of a real phone GPU. Fix direction (drafted, deliberately NOT applied
here — it changes the build and would need its own re-measure + clean
cycles): InstancedMesh for palms + fence posts; full patch draft in
~/workspace/audit/rc_hw/p1_patch_draft.md (expected to bring R1 close
to the cap; stands/chevrons/pickups are follow-up targets). Queued as
perf debt in the fleet's B-grade draw-call class.

### Verdict — ✅ CERTIFIED (Games Director Protocol)
Two consecutive clean cycles (2 and 3) on the fixed build, three
cycles total including the pre-fix cycle 1; D1 fixed and verified;
save/load, touch + keyboard, voice and per-round distinct backgrounds
all proven with real input. Known debt: P1 draw calls (above). Notes
carried: N2 any finish unlocks the next round after reload (benign,
never stuck); N3 HUD visible behind the results panel (cosmetic);
N4 car lean ~40° in hard corners (inherited bike visual, intentional
per sim comment — owner's call).

### «غير مؤكد» (not verified — updated)
- Real device / real WebView performance (all numbers here are
  headless SwiftShader on a shared VM).
- Human ear check of the voice/music mix.
- Brake touch-button HOLD behaviour: the button is present and found
  in all 3 cycles («✋ فرامل»), but the harness's flag sample raced
  the tap release every time; keyboard ↓ braking is test-covered and
  the campaign bot braked successfully through 18 raced rounds.
  Harness limitation, not a game finding.
