# Review: «سباق التلج» Summit Rush — Phase 2B (Batch C, rollout 2.1)

## What was reviewed
Audit card (racing_action.md): the only hard fail clock in Racing — every course ended
at ~60 s ('timeup'), and three wipeouts ended the run ('out'). Both are pressure
mechanics the house rules ban for ages 3–6. The audit's identity proposal (Mount
Catherine + "reach the monastery before the lanterns light") needs new art; the
kind-rules conversion below adopts its lantern story beat in code now.

## Changed (game_src/summit_rush)
- `src/sim.js`: the course clock is no longer a deadline. At `course.time` the summit
  lanterns light — a one-time 'lanterns' event that also warms the child back to 3
  hearts — and the run simply continues. The 'timeup' and 'out' endings are deleted:
  the only way a run ends is reaching the summit ('won'), in whatever place. Wipeouts
  still cost a heart (floored at 0) and ground, but hearts can never end the run.
- `src/main.js`: 'lanterns' event → summit chime, celebration voice clip and a
  "🏮 The summit lanterns are lit!" float. The HUD clock now fills toward the lantern
  moment and then shows 🏮 (the red 'low time' urgency state is gone). Finishing in
  any place plays the WIN voice (was: 'lose' for places 2–4), and the win-card text
  for non-first places is now a plain celebration. The dead `_loseCard` and its
  "Out of hearts / Time's up" strings are removed.

## Tests & playtest evidence
- The old "three hits end the race" test is replaced by: repeated hits can never end
  the race (no 'out'/'timeup' events exist), plus a new lantern test (fires once at
  the course moment, refills hearts 1 → 3, race continues). `npm test` 10/10;
  `npm run build` ok.
- Real click-flow harness (phase2b_verify.mjs): a tap on the menu starts the race;
  at the lantern moment the HUD clock becomes 🏮 with hearts refilled and the race
  still running; reaching the summit opens the celebration card. Zero page errors.
  Frames at 3 sizes in ~/workspace/projects/audit/shots_phase2b/.

## Honest gaps
- The full Mount Catherine re-anchor (monastery finish landmark, Sinai identity,
  rename) needs new backdrop art — it stays a Batch E identity item; this batch only
  removed the pressure mechanics and adopted the lantern beat.
- Score is still points-based (+10/+5/+20) with place medals; converting scoring to
  the fleet's completion-stars is a wider change, noted in the work log.

---

## Phase 2D — Egypt anchor: «قمة سانت كاترين / Catherine Summit» (2026-11-27)

**What changed (names only):** the title «سباق التلج / Snow Race» →
**«قمة سانت كاترين / Catherine Summit»**, and the course list now
climbs one mountain instead of touring the world: St Catherine Snow →
Catherine Village → **Wadi El-Arbaein** (the valley on the real
Catherine trail) → Catherine Return → **Mount Catherine Summit**. The
Alps Village and Kilimanjaro names are gone. Course data, the Phase 2B
kind-rules conversion (no fail clock; the summit lanterns refill
hearts; the run ends only at the summit) and saves are untouched —
the verified frame shows the course list with the new names over the
start line.

**Tested:** `npm test` 11/11 (+1 anchor test); build green; real
click-flow verify PASS — title and course names in the menu scene,
frames at 3 sizes, 0 page errors.

**Not done (Batch F):** sunrise-summit ceremony dressing and a
monastery bell at the finish are not built. Not tested on a real
device.

---

## Phase 2H — Three peaks + base camp (2026-11-27)

The Batch F remainder from the master plan (§3 row: "3 peaks (Catherine,
Abbas, Safsafa) + base-camp hub + sled-home bonuses · ≈20 min") is built.
The game was a 5-course list, so the expansion follows that architecture:
courses are append-only, grouped into peaks by a new `PEAKS` table in
`src/sim.js`. No endless-climber zoning was needed.

**The three peaks (13 courses, ids append-only 6–13):**
- **Catherine (1–5)** — frozen byte-identical (test-pinned deep-equal +
  laid-course snapshot). Blue-white snow, pines, red summit arch.
- **Abbas Pasha (6–9)** — dawn-gold sky/fog, warm sun, rocky dressing
  (fewer pines, more boulders), crimson flags, a stone palace-ruins arch
  at the summit (Abbas Pasha's real unfinished palace crowns this peak).
  Mechanics twist: **mountain wind gusts** — every ~7–12 s a 2.2 s gust
  shoves *every* runner sideways (~0.4 m against full steering for the
  child, more for rivals, whose steering is softer). It can never end a
  run; it is a wobble to lean against. Gusts use the sim's rng only on
  gust courses, so the frozen courses' hazard sequence is untouched.
- **Mount Safsafa (10–13)** — green sunset valley: code-drawn willow
  trees instead of pines, green flags, a green stone arch. Twist:
  **crystal trails** (`crysGap` spacing lays 164–208 crystals per course
  vs 66–101 elsewhere) and more boost pads, with gentler hazard gaps —
  a generous finale peak.

**Sled-home bonuses:** finishing a peak's *final* course (5, 9, 13) no
longer ends at the arch: the child turns around and **sleds 170 m back
down** (new sim state `sled`, 17 m/s, ~10 s) on a code-drawn wooden sled,
steering through a line of home crystals (+5 each). No hazards, no
hearts — a fast happy ride to base camp. The win card gains a
"🛷 Sled crystals" stat, and sled crystals count into the save's
crystal total. The camera flips uphill for the descent; the HUD clock
shows 🛷 while sledding.

**Base-camp hub:** the menu is now a camp. Three peak tabs (🔒 until the
peak's first course unlocks, 🏔️ when every course of the peak has a best
place), the selected peak's course chips, and a camp strip — 🏕️ camp ·
💎 total crystals · 🏔️ peaks completed x/3 · 🛷 sled rides home — all
**derived from the existing save** (`best` + `crystals`); no new save
fields, so old saves migrate for free (a pre-2H save with course 5 won
now opens Abbas course 6; test-pinned chain for every course). In
landscape the chip column becomes a 2-column grid so all five Catherine
chips + the camp strip fit at 844×390.

**Kind rules:** untouched — no timers/lives/streaks added; gusts and the
sled cannot fail a run; stars/medals remain completion-only as before.

**Tests:** `npm test` **18/18** (was 11; +7 Phase 2H: Catherine freeze,
peak structure/twists, unlock chain + old-save migration, gust behaviour
incl. "Catherine never gusts", sled only on finals + crystal gathering,
robot wins all 8 new courses, scripted first→last campaign in unlock
order). Two pre-existing assertions were updated for the expansion, not
weakened in spirit: the save cap is now 13 courses, and the anchor test
counts 13 courses. `npm run build` green; built `game.js` **144.0 KB**.

**Playtime (robot-measured, child = model):** the game's robot plays
every course at seeds 1–3 (median, incl. 3 s countdowns): before =
**4.5 min** robot for the whole 5-course game; after = **13.5 min**
robot for 13 courses (Abbas 4.5, Safsafa 4.5, sled rides 30 s of it).
Child model = robot × 1.5 (the child's runner speed is fixed; the
factor covers wipeouts at ~2 s each and missed boosts — stated as a
model, not a measurement): **≈6.8 min → ≈20 min**, matching the plan's
≈20 min target.

**Verify:** `phase2h_verify.mjs summit_rush` PASS, 0 page errors, frames
at 844×390 / 1024×768 / 1366×1024 in
`~/workspace/projects/audit/shots_phase2h/`. Seeded captures added for
what the harness cannot reach: the camp hub with stamps
(`summit_rush_hub_camp.png`), the Abbas menu (`summit_rush_abbas_menu.png`),
the Safsafa willow menu (`summit_rush_safsafa_menu.png`) and a live sled
ride mid-descent with the 🛷 clock (`summit_rush_sled.png`, race state
read back as `sled`, 0 errors). Eyeballed: peak tabs sit cleanly under
the logo, willows read as willows, the sled camera looks down the slope
at the crystal line.

**Not done / not tested:** the monastery bell at the Catherine finish
(carried over from Phase 2D's Batch F note) is still not built; the
gust and sled floats are screen-only until Instinct records the two new
voice lines (listed in the work-log fragment). Not tested on a real
device; the sled framing was eyeballed in headless frames only.

---

## Director Protocol — summit_rush (2026-11-27/28)

### Level table (13 courses + sled-home finales + base camp)

All courses: 4 runners (child + Lila/Saber/Mariam), rolling hazards (boulders/snowballs/logs)
on red warning ladders, crystals +10, dodge +5, overtake +20, boost pads, tailwind/shield
orbs, 3 checkpoint lines, summit-arch finish. Kind rules (Phase 2B) hold everywhere: the
course clock only lights the summit lanterns (hearts refill), a wipeout costs a heart
(floored; free in easy mode) and ground — a run can only end at the summit. Difficulty =
length / hazard gap / hazard speed / log share / rival pace; crystals laid at seed 7:

| # | Course (AR / EN) | Peak | Len | Hazard gap | Hazard speed | Logs | Orbs | Pads | Rival | Crystals | Twist / elements |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | ثلج سانت كاترين / St Catherine Snow | Catherine | 520 m | 34–46 m | 4.5–6 | 0.15 | 3 | 5 | 0.92 | 66 | gentle opener |
| 2 | قرية سانت كاترين / Catherine Village | Catherine | 555 m | 28–40 m | 5–7 | 0.30 | 3 | 5 | 0.97 | 71 | denser hazards |
| 3 | وادي الأربعين / Wadi El-Arbaein | Catherine | 585 m | 24–34 m | 6–8 | 0.40 | 4 | 6 | 1.02 | 76 | valley climb |
| 4 | سانت كاترين تاني / Catherine Return | Catherine | 615 m | 22–31 m | 6.5–8.5 | 0.45 | 4 | 6 | 1.04 | 81 | — |
| 5 | قمة جبل سانت كاترين / Mount Catherine Summit | Catherine | 645 m | 20–29 m | 7–9 | 0.50 | 4 | 7 | 1.06 | 86 | PEAK FINAL → sled-home |
| 6 | سفح عباس باشا / Abbas Pasha Foothills | Abbas | 640 m | 21–30 m | 6.5–8.5 | 0.35 | 5 | 6 | 1.03 | 86 | wind gusts begin |
| 7 | طريق القصر / The Palace Road | Abbas | 675 m | 20–28 m | 7–9 | 0.40 | 5 | 6 | 1.05 | 91 | gusts |
| 8 | صخور عباس / Abbas Rocks | Abbas | 705 m | 19–27 m | 7–9.5 | 0.45 | 5 | 7 | 1.07 | 96 | gusts |
| 9 | قمة عباس باشا / Abbas Pasha Summit | Abbas | 740 m | 18–26 m | 7.5–9.5 | 0.50 | 6 | 7 | 1.08 | 101 | gusts · PEAK FINAL → sled-home · palace-ruins arch |
| 10 | وادي الصفصاف / Willow Valley | Safsafa | 680 m | 24–34 m | 6–8 | 0.30 | 4 | 7 | 1.00 | 164 | crystal trails (crysGap 13–22) |
| 11 | ظل الصفصافة / Willow Shade | Safsafa | 715 m | 23–32 m | 6.5–8.5 | 0.35 | 4 | 7 | 1.02 | 172 | crystal trails |
| 12 | عيون الصفصاف / Willow Springs | Safsafa | 750 m | 22–31 m | 7–9 | 0.40 | 5 | 8 | 1.04 | 194 | crystal trails (crysGap 12–20) |
| 13 | قمة الصفصافة / Mount Safsafa Summit | Safsafa | 790 m | 21–30 m | 7–9 | 0.45 | 5 | 8 | 1.05 | 208 | crystal trails · PEAK FINAL → sled-home |

**Sled-home finales (5/9/13):** after the summit the state becomes `sled` — 170 m descent at
17 m/s (~10 s) steering through a deterministic line of home crystals (+5 each); no hazards,
no hearts; place fixed at the summit; win card gains a 🛷 sled-crystals stat; sled crystals
count into the save's crystal total.

**Base camp (menu):** 3 peak tabs (🔒 locked / ⛰️ open / 🏔️ completed), course chips for the
selected peak (medal = best place), camp strip 🏕️ · 💎 total crystals · 🏔️ peaks x/3 ·
🛷 sled rides — all derived from the existing save `{unlocked, best, crystals, muted}`;
no new save fields, old saves migrate (pinned by test).

### Cycle 1 — inventory + full sim testing + frames (pre-fix build)
- ✅ `npm test` **18/18** on the untouched Phase 2H build. The suite is a real first→last
  playthrough: the careful robot wins **every** course at seeds 1–4 (place ≤2), wins all
  Abbas+Safsafa courses at seeds 1–2 (place ≤3), a scripted campaign plays 1→13 in unlock
  order asserting each course is locked before its turn and won on it; sled fires only on
  the 3 finals and gathers home crystals; gusts fire on Abbas only and can never end a run;
  standing still gets wiped out repeatedly yet the race can never be lost (no `out`/`timeup`
  events exist); easy mode costs no hearts; save normalisation + old-save migration pinned.
- ✅ Frames banked before the fix (real frames, eyeballed): `c01_menu_844x390` (base camp:
  tabs, chips with medals, camp strip 💎 ٤٣٢ · 🏔️ ٢/٣ · 🛷 — counters render correctly),
  `c01_start_844x390` (race running, HUD complete, nothing off-screen or cut), `c06_menu_844x390`,
  `c10_menu_844x390` — in `~/workspace/projects/audit/protocol_frames/summit_rush/`. Plus the
  Phase 2H frames at 3 sizes in `shots_phase2h/`.
- ❌ **Background sameness (protocol hard rule)** — confirmed in code and consistent with the
  frames: presentation was per-PEAK only (`PEAK_VIS`: one sky/sun/flag/arch/tree set per
  peak) and the painted pano backdrop cycled just **3 images** by course id
  (`pano${(id-1)%3+1}`, offset fixed). Courses 1 & 4 shared pano1 + the identical Catherine
  palette, 2 & 5 pano2, 7 & 10 pano1 across peaks, etc. Within a peak, neighbours differed
  only in seeded dressing layout. Two levels with a near-identical background = ❌.
- ⚠️ Suspected, not confirmed (needs native-res frames): in `c01_menu_844x390` the selected
  peak tab appears to touch the rotated logo banner and the drag hint pill overlaps the
  course-3 chip; the racer-card portraits read very dark at small size. CSS math
  (peaks top 44u vs logo bottom ≈150 px at u=3.9) suggests clearance except the logo's −5°
  rotation dip — listed under غير مؤكد below.

### Fix (autonomous decision, presentation only — gameplay data untouched)
New `COURSE_VIS` table in `src/sim.js`, merged over `PEAK_VIS` in `_buildWorld`: **every
course now has its own background** — distinct sky/fog colour, sun colour + intensity, pano
image + horizontal offset + tint, flag/arch colours, pine/rock dressing density, snow-ground
tint and snowfall weight. Time-of-day story per peak: Catherine pale dawn → bright midday
village → warm rocky wadi → golden return → violet-dusk summit; Abbas pale dawn → palace-road
morning → amber rock noon → rose-dusk summit; Safsafa fresh green morning → deep willow
shade → golden springs → sunset summit. Code-drawn only, **zero new files** (demo budget).
Catherine 1–5 gameplay stays byte-frozen (freeze test still green; `COURSE_VIS` is a separate
table and the new test re-pins course 1's data). The monastery bell remains unbuilt —
owner-gated story element, not added.
- ✅ New unit test ("Director Protocol: every course has its OWN background"): all 13 courses
  carry an explicit look; no two share a (sky, pano, offset, tint) signature; in-peak
  neighbours always differ in sky colour. `npm test` **19/19**.
- ✅ `npm run build` green; built `game.js` **145.5 KB**. Commits `2411aad4` (src+test) and
  `bb1f17b4` (rebuild), local only.

### Finisher round (2026-11-28) — cycles A–D on the post-fix builds

**Cycle A (build `bb1f17b4`, the COURSE_VIS build) — ❌ found and fixed.** The full capture
was assembled (the harness's per-size click-start repeatedly stalled at 1024×768/1366×1024
under VM load — a `tag`-scoping bug in its error handler also killed whole loops; both were
harness bugs, fixed in `~/tools/recorder/protocol_summit_capture.mjs`, which now starts the
race once at 844×390 and resizes per size for the race frames). Eyeballing the banked menu
frames **confirmed the suspected menu crowding as a real ❌**: at 844×390 the drag-hint pill
covered the «وادي الأربعين» chip and the selected peak tab touched the rotated logo banner;
in portrait the pill covered the camp strip and the wrapped second peak-tab row was tucked
behind the course chips. Cycle A mid frames already showed COURSE_VIS working (c06 dawn-gold
Abbas vs c10 willow-green Safsafa vs c01 pale Catherine).

**Fixes (presentation only, Catherine gameplay byte-frozen, `npm test` 19/19 after each):**
- `4687203b` + rebuild `a4c33ce1`: logo raised and shrunk (wrap top 16u→9u, name 11u→9u,
  peak 24×12u→19×9.5u) so its banner clears the peak tabs; drag pill moved off the chips
  (landscape: left 70% / top 38%; portrait: top 64%, below the camp strip) and its font
  capped at 20 px so it cannot balloon at large sizes.
- `83c057fd` + rebuild `999b65cb`: peak tabs single-row (`nowrap`, smaller tabs, 38 px min
  height) and chips nudged down (51.5u→53u) — the portrait Safsafa tab is no longer hidden.
- `0f28f05c` + rebuild `ac1ed349`: win-card stats row spans the full card width in
  landscape — the crystal stat was clipped at the card's left edge at 844×390.
- `dbf5d59e` + rebuild `ba13de09`: **the landscape win card required scrolling at every
  landscape size** (measured: scrollHeight 522 vs clientHeight 355 at 844×390, 1057 vs 697
  at 1024×768, 1408 vs 928 at 1366×1024 — «↻ تاني» and «السباقات» off-screen, even
  «السباق الجاي» cut). Compact landscape card (medal 24u→12u, smaller logo/type/buttons,
  tighter gaps/padding): now scrollHeight == clientHeight at all 4 sizes with every stat
  and button inside the card (win-card probe, `protocol_summit_wincard.mjs`).

**Cycle B (build `999b65cb`) — capture clean, flow exposed the win-card ❌ above.** All
**220 frames** banked (13 courses × menu/start/mid/end × 4 sizes + 12 sled frames), **0 page
errors**; contact sheets eyeballed — **background differentiation VISIBLY confirmed**: the
13 mid frames are 13 different worlds (Catherine pale dawn → violet-dusk summit with ski
lift; Abbas cloudy dawn-gold → rose-sunset summit; Safsafa willow greens → teal sunset),
and the sky-band means are all distinct with in-peak neighbours always apart (e.g. c04
(201,169,160) → c05 (154,144,200); c08 (136,136,153) → c09 (210,157,131)). Sled frames on
5/9/13 show three different home valleys. DOM probe: zero overlaps (logo∩peaks,
drag∩chips, drag∩camp) at all 4 sizes. Flow then passed 20/20 — but its win-card screenshot
showed the clipped crystal stat, and the dedicated probe proved the scrolling card → fixes
above, clean-round count restarted.

**Cycle C (final build `ba13de09`) — ✅ CLEAN.** Fresh capture from scratch: **220/220
frames, 0 page errors**, contact sheets re-eyeballed (differentiation and un-crowded menus
hold; sled sheet clean). Real-click flow **20/20 PASS, 0 failed checks**: fresh camp →
locked tabs behave → real click starts the race (audio ctx + voice coach unlock on the
gesture) → mouse drag and ArrowLeft steer → countdown completes → touch tap harmless →
robot wins course 1 (place 1) → save posted `{unlocked:2, best{1:1}, crystals:62}` → win
card buttons → "Next race" opens course 2 → exit posts `{type:exit}` → reload with the
posted save restores medal chip + crystal counter. Voice instrumentation: `say` log
go/pickup×many/near/nitro/win with real mp3 requests (`voice/ar/go_1.mp3`, `pickup_*.mp3`,
`music.mp3`).

**Cycle D (final build `ba13de09`) — ✅ CLEAN (second consecutive).** Fresh capture again:
**220/220 frames, 0 page errors**; sheets re-eyeballed with fresh eyes (mid/sled/menu —
differentiation holds, nothing cut or overlapping); DOM probe zero overlaps at all 4 sizes;
win-card probe: scrollHeight == clientHeight at all 4 sizes, all stats/buttons inside;
flow **20/20 PASS** again (win place 1, save `{unlocked:2, best{1:1}, crystals:62}`).
`npm test` **19/19** on the final build.

**FPS (final build, `protocol_summit_fps.mjs`, CDP 4× CPU throttle):** course 1 no-throttle
**0.5 fps** (worst frame 3483 ms); 4× throttle: course 1 **0.4 fps**, course 9 **0.4 fps**
(worst 4183 ms), course 13 **0.3 fps** (worst 4700 ms); 0 errors. These numbers are a
**SwiftShader floor, not a device measurement**: the unthrottled control is equally slow,
i.e. the shared 1.5-CPU VM software-rasterising a full three.js scene is the bottleneck
(the game's dt is timestamp-capped at 50 ms, so game time simply runs slow here; the same
build played a full real-click race to a win in the flow runs). On-device fps remains
unmeasured — see غير مؤكد.

**Verdict: ✅ PASS — Director Protocol certified.** Two consecutive clean rounds (C and D)
with zero game ❌ on the final build `ba13de09`, on top of cycle 1's sim proof and the
COURSE_VIS fix. Frames: `~/workspace/projects/audit/protocol_frames/summit_rush/`
(cycle B in `cycleB/`, cycle C in `cycleC/`, cycle D in the root, win-card frames
`wincard_c05_*.png`, `flow_result.json`, `fps_result.json`).

### غير مؤكد (unconfirmed)
- Real device / real WebView / iPhone: never tested (headless only) — including on-device
  fps; the 4×-throttle numbers above are a SwiftShader floor on a saturated shared VM.
- Audio heard by ear: voice *events and file requests* are instrumented and proven in the
  flow runs, but no human listened. The gust/sled voice lines remain unrecorded by Instinct
  (screen floats only) — carried over from Phase 2H.
- The win-card 🛷 sled-crystals stat with sledGot > 0: the stat renders only when the sled
  gathers crystals (code-gated, `main.js`); the win-card probe teleported through the sled
  (sledGot 0), so the 4-stat card was measured by layout math (flex row, full-width span)
  but not framed. The 3-stat card is framed and fits at all 4 sizes.
- Racer-card portraits read dark at small sizes (cycle-1 observation) — cosmetic, unchanged;
  the cards are legible in the cycle C/D start frames.
- The monastery bell at the Catherine finish — still not built (owner-gated).

## Certification Sweep D (2026-11-28)

Independent certification of the Phase-2H Director Protocol pass above, in
the shape of Sweeps A/B/C (full record: docs/AI_WORK_LOG_CERT_D.md).

- Fresh `npm test` on the final tree: 19/19 green (suite ~46s).
- Background audit (source level): COURSE_VIS keys 1–13 over PEAK_VIS —
  all 13 courses distinct.
- Fresh real-click cycle (frames at 844×390 / 1024×768 / 1366×1024 +
  portrait in ~/workspace/audit/cert_d/summit_rush/cycle1/): 0 page
  errors; both rAF fps readings starved past the 30s cap (VM load ~40 at
  the time; SwiftShader floor, not a device figure). The captured state
  shows the Saint Catherine base camp alive (hearts, race positions,
  «اطلع للقمة!»). Portable perf evidence rests on the protocol pass and
  the robot suite, as recorded in the sweep log's «غير مؤكد» list.

Verdict: ✅ CERTIFIED.
