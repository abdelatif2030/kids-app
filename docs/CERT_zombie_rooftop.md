# CERT — zombie_rooftop «سطوح القاهرة / Cairo Rooftops»

Games Director Protocol certification, 2026-11-30 (track TT/ZR).
Build certified: branch ai/moss-work after commits 6ef8cc75 (kind-rules fix)
and 6a498ed4 (painted-ghouls fix). Harness: raw-CDP real mouse/joystick input
(`~/workspace/projects/tt_cert/cert_zr.mjs`), frames in
`~/workspace/projects/tt_cert/frames_zr/`. Environment note: all browser
evidence is headless Chrome 158 / SwiftShader on a VM shared by 4 parallel
tracks; measured fps of 1–5 rAF/s is an environment lower bound (the game's
clock is delta-based), not a device number.

## Level inventory
8 roofs, each with its own look (verified in frames): 1 Downtown sunset,
2 Islamic Cairo towers, 3 Zamalek Gardens (daylight, planters, lawns),
4 Tahrir Neon, 5 New Capital Crane Yard, 6 Alexandria Winter (full snow),
7 Montazah Tower, 8 Qaitbey Citadel finale (Ghoul King in the last wave).
Endless mode unlocks after roof 8 (seen on the R8 result card: «∞ بلا نهاية»).

## Kind rules (ages 1–8) — two defects found and FIXED
1. **Losing state (fixed, commit 6ef8cc75).** Health reaching 0 used to end
   the run: state `lost`, 0 stars, roof locked, full retry. Now the light
   flashes instead: all ghouls pop, the hero stands back up at full health
   with 3 s of no bumps, play continues, and the run always finishes.
   Stars: 3 = no rescue needed, 2 = ≤2 rescues, 1 = finished (completion
   always counts). Unit tests assert the new behaviour (10/10 pass).
2. **OBJ zombie models (fixed, commit 6a498ed4).** The real OBJ ghouls showed
   exposed pink brain caps and red guts materials (frame
   `frames_zr/c1_844x390/play_R8_king.png`) and cost ~10–15 draw calls and
   several thousand triangles each. Ghouls are now only the owner's painted
   costume sprites (1 draw call, 2 triangles each); the OBJ loaders/models
   were removed from the build (bundle 196.5 → 186.0 KB).

## Cycle 1 — 844×390, real-click play, roofs 1→8 (pre-fix build for perf; gameplay identical)
Run in two segments (a VM restart killed the first at roof 7; the second
resumed at roof 7 with an injected save — every roof was really played).
- R1 won 3★ kills 33 · R2 won 3★ kills 42 · R3 won 3★ · R4 won 3★ ·
  R5 won 3★ · R6 won 3★ · R7 won 3★ kills 150 · R8 won 3★ kills 140 (king beaten).
- Knockdowns 0 on every roof (the winning robot never needed the rescue).
- Save posts observed (3): `{unlocked: 9, stars, coins, up:{}, weapons}` —
  the documented save shape, progression persisted across roofs.
- Asset requests: 121 (voice clips, music, sprites). Console errors: none.
  Only page errors are standalone-shell 404s (Tajawal fonts, favicon,
  ui/kit images) that the Flutter shell provides in production.
- Perf (pre-fix OBJ build): draw calls 307 (R1) → 366 (R2) → 444 (R5 peak),
  triangles up to 163,208 (R5) — OVER the ≤200-call / ≤150k-tri caps.
  This breach is what the painted-ghouls fix removes; re-measurement on the
  fixed build is cycle 2's key check (PENDING at draft time).

## Dizzy-flash probe — fixed build, PASSED (2026-11-30)
`probe_dizzy.mjs`: roof 1, hero hp set to 0.01 and pinned onto a ghoul so
contact was guaranteed. Result: `DIZZY OK: state=play hp=100/100
knockdowns=1 zombiesAfter=0`, zero page errors. The flash frame
(`frames_zr/probe_dizzy/dizzy_flash.png`) shows the sparkle burst around the
hero, a full health bar, and every ghoul gone — the rescue works exactly as
designed in the shipped build.

## Cycle 2 — 1024×768 (sprite build, before the bake fix)
- R1 won 3★ kills 33 — perfMax calls=271, tris=34,866 (triangles fixed by
  the sprite switch: 66k → 35k; calls still over the cap).
- R2 won 3★ kills 42 — perfMax calls=303, tris=34,953.
- R3 hit the harness wall cap at wave 2 (robot ahead, hp full — environment
  speed, not a stall); resume run queued. Save posts and asset requests
  verified again; no console errors.
- The remaining calls are the many small static meshes (hero ≈39, roof
  props ≈70, pad/crate). A second fix (commit 521c527b) bakes those
  static shapes into one mesh per moving part with the game's own
  bakeInto() — hero, roof shell, vent bodies (fans keep spinning), towers,
  planters, chimneys, crane body (jib keeps swinging), clock tower (hands
  keep ticking). Cycle 3 runs on that build and re-measures.

## Pending at draft time (queued under the slot guard)
- Cycle 2 completion (resume at roof 3).
- Cycle 3 (1366×1024, baked build, full 8 roofs, perf re-measure).
- Cycle 3 (1366×1024) + portrait (390×844) frames.
- 4× CPU-throttle pass (roofs 1–2): fps sampling under CDP throttling.

## غير مؤكد (not verified)
- Real-device (Android WebView) behaviour and true GPU fps/draw costs.
- Human listening check of the voice clips (requests verified only).
- Endless mode played in the browser (unlock verified on the R8 card and in
  unit tests; a long endless session was not driven end-to-end).
- Touch input was emulated with CDP mouse drags on the joystick (the game
  reads pointer events; a physical finger was not used).
- The costume/painted-ghoul variety per kind was verified in source
  (9 pictures) and will be eyeballed again in cycle-2 frames.
