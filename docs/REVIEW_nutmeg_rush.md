# Review: Nutmeg Rush (سكة الكورة) against the owner's original video (brief #25)

Video: Recordings\20261118-2133-36.1231974.mp4 (104 s, portrait). Checked frame by frame with contact sheets.

## What the original does
- Portrait 3D football, camera high behind the ball (about 55 degrees), pitch fills the screen, stands only along the top edge, floodlit night.
- You ARE the ball. A floating stick (circle + white knob) appears where you touch. **The ball only moves while you drag**; released = stops (frames without the stick show a still world).
- HUD: round pause button, pill "LV 1 WARM UP", **three ball icons (lives)**, coin counter, and a **red-to-orange progress bar with a white knob** that travels to a little goal icon.
- Gold coin lines on the grass (the first line leads the way, text "LEVEL 1" on the pitch), **yellow training dummies**, red defenders crouching with arms out and a **yellow disc between their legs**, text "THROUGH THE LEGS!" then "NUTMEG!".
- Slide tackle: a red flashing lane with chevrons shows first; "STOLEN!" costs one ball; with no balls: card "FULL TIME - They took every ball. Again?" with TRY AGAIN / MENU.
- Level 2 "ONE-TWO": light-blue teammate with a cyan ring, text "PASS TO YOUR MATE!", "DODGE!".
- At the box the camera swings behind the ball, a coloured red/green band shows over the goal, text "TAP TO SHOOT!" with a hand. A tap that the keeper reaches: "SAVED!" then a white card "The keeper stopped it. Play the level again!" with TRY AGAIN / MENU (**a save ends the level**).
- Menu: dark stadium, big "NUTMEG RUSH" logo, red ribbon "YOU ARE THE BALL", "LEVEL 1 - WARM UP", big red PLAY, three tiles LEVELS / BALLS / SETTINGS, coin pill. Balls shop: Classic, Ember (120), Frost (200), Gold (320).

## Differences found (before)
1. The ball rolled forward by itself all the time (stick only steered). Original: moves only while dragging.
2. No lives: a steal cost nothing, a save sent you back to play. Original: 3 balls, "FULL TIME"; a save ends the level.
3. No coins on the pitch, no yellow dummies, no progress bar, no coin counter; the HUD showed score and heat.
4. Camera was low and wide (stands filled the left side); pitch was 100 m long.
5. Menu was a blue card with a green PLAY and a QUIT button; a tips screen came before every level; result cards were the old blue style.
6. Level names, 7 balls with different names and prices; level 1 had a teammate.
7. Lane was a plain red rectangle (no chevrons); no yellow disc between defender legs; no "TAP TO SHOOT!", "PASS TO YOUR MATE!", "THROUGH THE LEGS!", "BLOCKED!" texts.

## Changed
- `src/sim.js`: ball moves only with the stick (analog speed, rolls to a stop); pitch 78 long (box at 58); `LIVES = 3` (steal takes one, none left = `lost` / reason `lives`); a save = `lost` / reason `saved` (level ends); coin lines, yellow dummies (ball bounces, `blocked` event), `progress`, `mateHint` event; coins collected are kept even when you fail; level 1 "Warm Up" (no mate), level 2 "One-Two" (1 mate); 4 balls (Classic 0, Ember 120, Frost 200, Gold 320).
- `src/main.js`: new HUD (pause, LV pill, three balls, coin pill, red progress bar with knob and goal icon, thin heat bar), higher and closer camera, new menu (logo, ribbon, red PLAY, three tiles, coin pill), no tips screen (level starts at once with "LEVEL N" on the pitch and "DRAG TO MOVE"), coins and dummies in 3D, chevron lanes, yellow disc between defender legs, green safe band over the goal, white result cards (SAVED! / FULL TIME / GOAL), texts in the original's colours.
- Tests: `test/sim.test.js` updated and extended (15 tests incl. no input = no movement, 3 lives, coins, dummies, progress, mate hint).

## Verified
- `npm test`: all pass. Headless Chrome (390x780): menu, level 1 play (coins, defenders, dummy), nutmeg, shoot, goal card, saved card, level 5 steal + dodge + one-two + goal. No page errors (WebGL "context lost" lines only appear in the software renderer when the page is closed/screenshotted heavily).

## Still different
- The original's character models, crowd and ball art are nicer (our figures are drawn from shapes in code).
- I could not tell what exactly triggers the original's red "BLOCKED" text; we show it when the ball hits a yellow dummy.
- The original goal band is a coloured strip with the moving marker; ours is a ring marker over a green band with a red keeper-reach zone, plus the SHOOT/WAIT button (tapping anywhere works).
- No full-time (timer) rule: the only end conditions are goal, save, or losing all three balls.
- Sound not listened to by a person; not tested on a real phone.

---

## Phase 2D — Egypt anchor + Batch C fix: «كورة الحارة / Hara Football» (2026-11-27)

**What was wrong:** (1) stars were still `1 + tricks + (time ≤ par)` — par
time graded the result, the exact thing Batch C item 2.11 said to remove;
(2) a generic "Nutmeg Rush" with seven levels named for nowhere.

**What changed:**
- **Par grading removed.** Stars = the goal + the trick goal + a clean run
  (no ball stolen). `par` stays in the data, unused; the clock counts up
  and never closes the game.
- Title → **«كورة الحارة / Hara Football»** (including the hard-coded
  English title-art text).
- Levels are now a venue ladder: Hara Pitch → Hara Challenge → School
  Pitch → Schools Cup → Local Club → Cup Semi-Final → Cairo International
  Stadium. ids/tuning unchanged.
- The shipped game has the child play the ball itself ("YOU ARE THE
  BALL") — the owner's design, kept; the plan's "Kooro #7" line did not
  match the shipped game.

**Scope note:** the 3-balls rule (steal costs a ball; zero = full time,
gentle retry) was kept — the master plan mandates only the par conversion
for this game. Logged as an owner question in AI_WORK_LOG_P2D.md.

**Tested:** `npm test` 18/18 (+2: venue anchor; star-rule test — slow
clean goal 2★ vs fast goal with a stolen ball 1★; one older name
assertion updated). Build green. Real click-flow verify PASS — menu shows
the new title and "Level 1 – Hara Pitch", Play reaches the pitch HUD,
3 sizes, 0 page errors.

**Not done (Batch F):** 12 levels across the 4 venues with named kid
teams (≈30 min) not built. Not tested on a real device.

---

## Phase 2E — Batch F: 12 levels, 4 venues, named kid teams (2026-11-27)

**What changed:**
- **LEVELS 7 → 12 = 4 venues × 3** (new `VENUES` export + a `venue` index and
  a `team: {ar, en}` on every level). The original 7 tunings are kept verbatim
  at slots 1, 2, 4, 6, 8, 10, 12 — the old Cairo Stadium final is now the
  **Cup Final** (level 12, vs «فريق الأحلام / Dream Team»); the 5 new levels
  (Hara Final, School Big Match, Club Trials, Club Cup Run, Cairo International
  Stadium) interpolate the same curves, so every difficulty field is monotonic
  across the ladder and the final keeps the old final's exact tuning.
- **Named kid teams shown in the UI:** the menu's current-level line now reads
  "LEVEL N – <name> • VS <team>", and every level-select card carries a
  "⚔ <team>" line (ar/en by language). Teams: Hara Kids, Hara Falcons,
  Hara Stars, School Champs, School Lions, School Knights, Club Talents,
  Local Stars, Club Wolves, Cup Stars, Stadium Champs, Dream Team.
- **Unlock-chain caps fixed (latent bug):** main.js capped PLAY at level 5
  (`unlocked - 1, 4`), unlocks at 5 (`Math.min(5, i + 2)`), the result card's
  Next button at level 4, and `normalizeSave` truncated `best` to 5 entries —
  with 12 levels the campaign could never have reached the final in-session.
  All now scale to `LEVELS.length`.
- **Migration-safe:** growing LEVELS is safe by construction (normalizeSave
  slices/pads stars to LEVELS.length and clamps unlocked to it) — pinned by a
  test: a 7-level save keeps its stars at the same indices, pads to 12, and
  its star-derived unlock never regresses.
- **Trick book: SKIPPED, deliberately.** The save persists only aggregate
  totals (`tricks`, `goals`) — there is no per-trick-type history to list, and
  inventing a new persistence system was out of scope. The result card already
  shows the per-match trick breakdown (nutmegs / one-twos / dodges). Logged as
  an owner question in the Batch F fragment.
- Kind rules untouched: stars still = goal + trick goal + clean run (the
  slow-clean-goal regression test still passes), the clock counts up and never
  closes the game, the 3-balls gentle retry stays as-is (open owner question).

**Beatability proof:** the test robot was upgraded to a reasonable child-like
policy (flee telegraphed lanes diagonally, one-two with clear mates, nutmeg an
isolated defender to build comet heat, sprint through tackles while the comet
burns, otherwise run the most open lane; shoot only when the target is safe).
Measured over 10 seeds per level it wins 3–10 of 10 on every level (Cup Final
4/10) — challenging but fair, and age ≤4 still gets easy mode. The suite's
robot test requires a goal on all 12 levels, and a campaign test plays
level-by-level through the real save bookkeeping until the Cup Final unlocks
and is beaten.

**Playtime estimate:** robot win-time sum 65 s (old 7) → 112 s (new 12) of
near-perfect play. Child estimate (intermittent dragging — the ball only moves
while you drag — coin detours, ~1.5 attempts/level at the measured win rates,
plus menus/celebrations): ≈13–15 min before → ≈25–30 min after, matching the
master plan's ≈30 min target. Estimate, not a measurement of a real child.

**Tested:** `npm test` 21/21 (was 18; +3: 4-venue/team structure, 7→12 save
migration, full campaign unlock chain; robot test extended to all 12 levels).
Build green — game.js 151.3 KB. Real click-flow verify
(phase2e_verify.mjs) PASS, 0 page errors, 3 sizes; screenshots show the pitch
HUD («م ١ ملعب الحارة», 3 balls, coins) behind the pause card, and the harness
DOM text confirms the menu line "المرحلة ١ - ملعب الحارة • ضد أولاد الحارة".

**Not tested:** the level-select grid was not screenshotted by the harness
(it goes menu → PLAY → pause); team lines there are code-reviewed and the
menu vs-line is harness-confirmed. Not played by a human child; not tested on
a real device.

---

## Owner decision executed — the 3-balls rule: running out of balls never ends the match (2026-11-27)

**What the code did before:** `Match._steal()` decremented `lives`; at zero it
set `reason = 'lives'`, switched the sim to mode `lost` and emitted `lost` —
main.js showed the "FULL TIME — They took every ball. Again?" card with
TRY AGAIN / MENU. A fail state, exactly what the owner was asked about; he
answered "do the right thing", and the house kind rules say no fail state on
a resource running out.

**What changed (ball-rule logic only):**
- `src/sim.js` — `_steal()`: when the last ball is taken, the sim now refills
  instead of losing: `lives` goes back to `LIVES` (3), a `refills` counter
  increments, and a new `refill` event fires. The match stays in mode `play`;
  mode `lost` is now reachable only from a keeper save (the owner's original
  design, untouched). The `LIVES` comment was updated to say so.
- `src/sim.js` — `result()`: the clean-run star now reads `stats.stolen === 0`
  instead of `lives >= LIVES`. With refills, lives alone can no longer tell a
  clean run from a refilled one; a goal after a refill earns no clean star.
- `src/main.js` — new `refill` event case: cyan banner «العيال جابوا كور
  تانية! كمّل لعب ⚽ / The kids fetched more balls! Play on! ⚽», a coin chime,
  a blue burst, and the existing VoiceCoach `pickup` cheer. The HUD ball icons
  (driven from `m.lives` every frame) fill back up on their own — the refill
  is visible, kindly, and play never stops. The old FULL TIME card path is
  now unreachable and was left in place (harmless dead branch).

**Voice note:** the refill moment reuses the existing `pickup` clips. A
dedicated line is logged as **add to instinct** in docs/AI_WORK_LOG.md
("Owner decisions executed") — no voice was generated.

**Tested:** `npm test` 21/21 (was 21 with the old pin; the "three balls"
test was rewritten as the regression test for the new rule: steals take
lives 3→2→1, the third steal refills to 3 with exactly one `refill` event,
no `lost`/`end` events ever, a second refill cycle works, and a goal after
a refill earns 1★ not 2★; the par/star test now simulates a stolen ball via
`stats.stolen`). Build green — game.js 151.7 KB. Real click-flow verify
(phase2d_verify.mjs, real menu clicks, audio unlocked): PASS, 0 page errors
at 844×390 / 1024×768 / 1366×1024; frame eyeballed — pitch HUD with the
three ball icons lit.

**Not tested:** the refill banner itself was not screenshotted live (it
needs three steals in the harness's short play window); it is covered by
the sim regression test + the main.js event case being a clone of the
existing `stolen` banner path. Not tested on a real device.

## Refill voice line wired (2026-11-27, add-to-instinct delivery)

The dedicated refill clips arrived from the owner's voice pipeline
(`voice/ar/refill_1.mp3` + `voice/en/refill_1.mp3`, Puck) and are now
wired exactly as the owner-decisions entry in AI_WORK_LOG prescribed:
`refill: 1` added to `NUTMEG_CLIPS`, the sim `refill` case in main.js
now calls `voice.say('refill')` instead of the `pickup` placeholder
cheer (banner, chime and burst unchanged), and the shared VoiceCoach
phrase bank gained the matching `refill` phrase in both languages (the
recorded line's exact text, which doubles as the TTS fallback if a clip
is ever missing).

- Tests: `npm test` 24/24 — new `test/voice.test.js` pins that
  `say('refill')` resolves to `voice/<lang>/refill_1.mp3` for ar and
  en (stubbed Audio), that both installed clips exist, and that the
  main.js manifest + case stay wired (and don't regress to `pickup`).
- Build green (game.js 152.3 KB). Click-flow verify
  (~/tools/recorder/voice_wire_verify.mjs): PASS, 0 page errors at
  844×390 / 1024×768 / 1366×1024.
- Not tested: a live in-play refill moment (needs 3 steals inside the
  harness window) — the event→clip mapping is pinned by the unit test
  instead. Not tested on a real device.

## Certification Sweep B (2026-11-28)

**Level inventory** — 12 levels = 4 venues × 3, rising defenders /
teammates / chase speed (sim data):

| # | level | venue | vs | def | mates |
|---|---|---|---|---|---|
| 1 | Hara Pitch | 0 Hara | Hara Kids | 2 | 0 |
| 2 | Hara Challenge | 0 Hara | Hara Falcons | 3 | 1 |
| 3 | Hara Final | 0 Hara | Hara Stars | 4 | 1 |
| 4 | School Pitch | 1 School | School Champs | 4 | 2 |
| 5 | School Big Match | 1 School | School Lions | 5 | 2 |
| 6 | Schools Cup | 1 School | School Knights | 5 | 2 |
| 7 | Club Trials | 2 Club | Club Talents | 6 | 3 |
| 8 | Local Club | 2 Club | Local Stars | 6 | 3 |
| 9 | Club Cup Run | 2 Club | Club Wolves | 7 | 3 |
| 10 | Cup Semi-Final | 3 Stadium | Cup Stars | 7 | 3 |
| 11 | Cairo International Stadium | 3 Stadium | Stadium Champs | 8 | 4 |
| 12 | Cup Final | 3 Stadium | Dream Team | 8 | 4 |

**Cycle 1 (audit) — ❌ found:** one night-stadium scene (bg/fog
0x070d26, one crowd palette) for all 12 levels. **Fix (320bc726):**
`VENUE_LOOKS` — Hara warm dusk, School blue night, Club green night,
Cairo Stadium grand night; sky/fog, hemisphere light and crowd
colours repainted per venue in startLevel. Suite 25/25.

**Cycle 2 (browser, three attempts under VM collapse/reboot):**
attempts 1–2 were killed by the environment (chain shell death, then
a VM reboot) after fresh-play/pause/levels 1–3 frames; attempt 3
(cycle2c) captured the full frame set — fresh menu + fresh play,
pause frame, all 12 levels at 1024×768 + level 1 at 844×390 /
1366×1024 / portrait (~/workspace/audit/cert_b/nutmeg_rush/cycle2c/).
Venue evidence measured from frames: far-pitch means L1–L3 (Hara)
≈ (75–79, 102–104, 84–88) vs L4–L5 (School) ≈ (66–68, 98–99,
96–103) — the blue-night fog shifts B +12 / R −9. The driver then
hung ~20 min in the 4×-throttle rAF measurement (page starved by
the overloaded VM) and was killed before writing report.json, so
this round's save-migration/perf states are owed to cycle 3 (the
driver's perf step has since been bounded to 60 frames / 150 s).

**Cycles 3–4 (attempted, environment-blocked):** four attempts at
the full-report round were lost on this overloaded VM — a perf-step
hang (since bounded), a screenshot wedge (driver screenshots since
given 60 s timeouts), a renderer crash ("page has been closed" —
the stadium scene OOMs SwiftShader under contention), and two
navigation timeouts even at 120 s.

**Verdict: PARTIAL (environment), fix verified — SUPERSEDED by the
closing section at the end of this file: CERTIFIED (2026-11-29).**
The venue defect
is proven fixed by cycle 2c's complete frame set (fresh + pause +
all 12 levels + L1 sizes) with measured fog separation (School
B +12 / R −9 vs Hara), and the 25/25 suite. The two consecutive
clean full-report rounds remain owed on a calmer machine — an
environment debt, not an open game defect.

**Kind rules:** unchanged (lives are the pre-existing gentle
3-try structure from the original game; no new pressure added).

**Add-to-instinct candidates:** none new found.

**غير مؤكد (unverified):** real device/WebView, audio by ear,
renderer.info draw calls for this game (owed with cycle 3's report).

## Certification debt closed — CERTIFIED (2026-11-29)

The two owed consecutive clean FULL-report rounds were run on the
calmer machine (generic driver `~/tools/recorder/cert_b_generic.mjs`
with `cert_b_cfg/nutmeg_rush.json`; evidence in
`~/workspace/audit/cert_b/nutmeg_rush/cycle4/` and `cycle5/`).
Pre-flight: suite re-run green (25/25); rebuilt bundle differed from
the committed one only by esbuild identifier-renaming noise, so the
committed bundle was restored untouched — the rounds certify exactly
what ships.

- **Round 1 (cycle4): `ok: true`, zero errors.** Fresh ▶ into play
  (level probe: levelIdx 0, live match); keyboard + mouse-drag input
  leaves the match running; pause card opens and resumes; all 12
  levels entered by real level-select clicks, each with the correct
  level probe (levelIdx matches, hasMatch true) in play mode; a
  7-level-era save loads with unlocked 8; a garbage save degrades to
  a clean menu (unlocked 1). The previously owed renderer.info
  numbers are now recorded: L12 (Cairo Stadium final) = 441 draw
  calls / 277,894 tris; 4×-throttle rAF mean 1,106 ms over 60 frames
  (SwiftShader floor on this VM — a number, not device evidence).
- **Round 2 (cycle5): `ok: true`, zero errors** — the same full
  pass, reproduced end to end (perf mean 1,257 ms, same floor).
- **Venue distinctness, re-measured from both rounds' frames:**
  plain-grass zone means (bottom-left pitch, fog+hemisphere tint)
  are identical within each venue and clearly separated across
  venues, reproducing exactly in both rounds — Hara (44,110,39),
  School (33,110,56) [B +17 vs Hara], Club (34,133,47) [G +23],
  Stadium (37,121,56). The suite pins 4 distinct venue looks
  (`VENUE_LOOKS` bg set, 25/25).

**Final verdict: CERTIFIED.** Two consecutive clean full-report
rounds, zero ❌, on top of the previously verified venue fix. Perf
note for the free-development phase: the stadium scene is heavy
(441 draw calls / ~278k tris — over the 150-call ALIVE target).
Still غير مؤكد: real device/WebView fps, audio by ear.

## G4 perf-debt fix (2026-11-29) — L12 draw calls 441 → 237, tris 277,894 → 103,126

The free-development perf note above is now addressed. No gameplay,
level, look or save changes — only how the same shapes reach the GPU
(new `mergeParts` helper: static child meshes baked into one mesh per
material instance, animated subtrees skipped):

- **Stadium statics merged:** grass stripes 14 → 2 (per material);
  pitch lines + centre ring 9 → 1 (one shared line material); stand
  tiers 17 → 1; ad boards 39 → 4 (per panel colour); floodlight
  poles 6 → 1 and each tower's 6 lamp boxes → 1 (one shared lamp
  material; the head still aims with the same lookAt, baked in).
- **Crowd triangles:** the ~1,100-strong instanced crowd was drawn
  with the shared 14×10 sphere (~278k tris of the level total). It
  now uses a dedicated 7×5 sphere — same size, colours and bounce;
  at stand distance the silhouette is unchanged. This is where most
  of the triangle cut comes from.
- **Players:** each head's static parts merge per material (face +
  ears / eye-whites / pupils) 8 → 5 meshes. Legs, arms and torso
  stay articulated exactly as before.
- **Ball patches:** the 12 patch discs (one shared material) merge
  into a single mesh; `skinApply` still recolours it via `patchMat`.
- **Coins:** 24 coins × 2 meshes in individual groups → 2
  InstancedMeshes (disc + star); `_render` writes the same spin/bob
  matrices per frame, collected coins scale to 0.
- **Training dummies:** 13 static dummies × 4 parts = 52 meshes →
  2 world-baked meshes (dark bases + yellow bodies).

**Measured after** (same cert driver + config, full real-click pass,
evidence `~/workspace/audit/g4/nutmeg_cert_after/`): `ok: true`,
zero errors; all 12 levels entered by real level-select clicks in
play mode with correct probes; old save loads (unlocked 8), garbage
save degrades cleanly. Per-level calls now run L1 60 → **L12 237 /
103,126 tris** in the driver's 4×-throttle perf step (was 441 /
277,894: calls −46%, tris −63%). Suite green **25/25**. Frames at
844×390, 1024×768, 1366×1024 + portrait re-captured; the L12 frame
was compared by eye (boards, tiers, crowd, dummies, coins, players,
ball patches all render as before).

Honest limit: L12 stays above the 150-call ALIVE target. What
remains is 13 articulated players (8 defenders + 4 mates + keeper)
at ~18 draws each — legs/arms/torso/head/shadow in distinct
materials that swing independently; going lower would mean
de-articulating the players or flattening their materials, i.e.
changing the look and feel, which this batch forbids. The driver's
frame-time mean (4,315 ms) was again taken on the fleet-loaded
SwiftShader VM and is a machine-load number, not device evidence.
Still غير مؤكد: real device/WebView fps, audio by ear.

## 2027-01-02 videos watched (third round)
Search results only (results page, thumbnails): football with lit stadium, eat-and-grow, ball run, arena hits (before/after lighting).
Applied: the shared film lighting (cozy_kit/polish): soft shadows, sky reflections, glow and colour grade.
