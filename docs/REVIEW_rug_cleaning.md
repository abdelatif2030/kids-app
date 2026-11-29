# Review: Rug Cleaning («تنظيف السجاد») against the owner's original video (brief #20)

Original (recording 20261118-2122, portrait, 72 s): tilted 3D view of a rug on limestone tiles with a drain at the bottom edge,
bottle + bucket at the top. A ticket card first ("Rosa Marino", quote, what's on it, job goals, pay, Accept job / Tool shed).
HUD: job pill, money, pause; a big "0%" bar; hint pill; an eye button. Bottom row of five round tool buttons with progress rings
(beater, foam, rotary brush, rinse jet, squeegee). Tools can be picked in any order. Dust is a grey layer, foam white blobs, the
rotary brush is a disc with a long handle, the squeegee leaves stripes and reveals the bright pattern. Before/after slider at the end.

## Differences found
1. No client ticket before a job. 2. Tools were forced in a fixed order with a "Next" button. 3. Tool buttons were rounded squares with
labels and no per-tool progress. 4. No big overall % bar (a thin bar only). 5. No eye/peek button. 6. Flat top-down 2D rug (no perspective),
pale look. 7. Rug patterns are original code-drawn designs, not the video's medallion rug.

## Fixed (game_src/rug_cleaning)
- Ticket card (`_ticket`): client name + quote, tags (dust, coffee x N, mud boots), goals (95 percent, par time, par water), pay and tips, Accept / Workshop.
- Five round tool buttons with progress rings; any tool can be picked at any time (`_pick`); baselines in logic.js only grow so rings do not jump back; rinse/squeegee rings stay empty until there is foam/water.
- Big percent bar (cleanliness gained since the start) replaces the thin bar; "Done" button replaces "Next" and glows when beating and squeegee are done.
- Eye button: hold to peek at the clean rug.
- New unit test (12 tests pass). Re-played in headless Chrome at 390x800 with real pointer events: all five tools, ticket, rings, result slider, no console errors.

## Still different
- No 3D perspective/tilted camera, no 3D tool models with long handles reaching from the top (tools are drawn flat at the pointer).
- Rug art is original (not the video's red medallion rug); courtyard is code-drawn, no bottle/bucket props.
- Ticket avatar is an emoji; rinse tool is a spinning disc without the long handle.

## Phase 2G — Siwa workshop (chapter 2)

- **Rugs 12 → 18.** Six new rugs appended (ids 13–18, chapter 1 byte-identical, pinned by a freeze test): 13 «سجادة نخيل سيوة / Siwa Palm Rug», 14 «كليم رمل الواحة / Oasis Sand Kilim», 15 «سجادة عين الشمس / Sun Spring Rug», 16 «كليم تمر وزيتون / Dates & Olives Kilim», 17 «سجادة غروب الواحة / Oasis Sunset Rug», 18 «سجادة أم الواحة / Mother of the Oasis Rug». Same five tools and Job mechanics only; dirt rises gently from rug 12 (dust 0.85 → 0.86–0.92, strength stays 1.0, coffee+mud totals non-decreasing), rewards continue the same formula (306 → 468).
- **Siwa look, code-drawn only:** two new patterns (`palm` — frond fans with date clusters; `siwa` — embroidery zigzag bands with a central sun disc) plus `rings`/`kilim` recoloured in three new Siwa palettes (sand/oasis-teal, terracotta/turquoise, oasis-teal/gold). Siwa rugs always render code-drawn (the shipped rug_1–4 photos still serve chapter 1 untouched). The courtyard gains a Siwa dressing while a Siwa job is open: palm fronds shading both top corners, hanging date clusters, a sand wash and a stone-ringed spring pool — all drawn once into the cached background in `drawCourtyard(..., siwa)`, no per-frame cost.
- **Chapter structure:** the level list is grouped under «🏠 ورشة الحوش» and «🌴 ورشة سيوة — سجاجيد الواحة تحت ظل النخيل» headers; Siwa tickets carry a 🌴 «ورشة سيوة» badge and Siwan clients/notes (Hajja Fatma of Siwa, Mr. Barakat, Mrs. Zeinab — dates, olives, spring water). Unlocking is the existing chain: finishing rug 12 opens rug 13; old saves migrate with chapter 1 intact (pinned by tests). No new save fields.
- **Kind rules unchanged:** no fail timers, no lives; stars still come only from `starsFor(cleanliness)` (completion/collection) — par time/water remain payout flavour only, as before.
- **Playtime (coverage model, stated):** each rug needs full coverage passes with all five tools at a child drag speed of 45 cells/s (beat = taps at 1.1 s, scrub ×3 passes per the test robot, +20% pauses) → ≈3.9 min/rug. **Before ≈46.4 min (12 rugs) → after ≈69.6 min (18 rugs).** The model is dirt-independent per rug, so the gain is exactly the six added rugs; a real child scrubbing the heavier Siwa stains will take somewhat longer.
- **Tests:** `npm test` **17/17** (was 12): chapter-1 freeze (all gameplay fields of rugs 1–12 pinned verbatim), chapter-2 table/curve, old-save migration (finished ch.1 → Siwa opens; mid-save → Siwa stays locked), full 1→18 unlock chain, scripted robot campaign proof on rugs 1/12/13/18 plus the pre-existing robot test now cleaning all 18 rugs.
- **Build:** game.js **131.5 KB** (was 128.0 KB; ≤200 KB budget respected). No per-frame rebuilds/allocations added.
- **Verify:** `node phase2g_verify.mjs rug_cleaning` → **PASS, 0 page errors** at 844×390 / 1024×768 / 1366×1024. Seeded captures (finished chapter-1 save via `window.crStart`): level list with chapter headers, rug-13 ticket, and Siwa gameplay at all 3 sizes — palm rug, frond shade and dates visible, 0 errors. Shots in `~/workspace/projects/audit/shots_phase2g/rug_cleaning_siwa_*`.
- **NOT tested:** real device/WebView, sound by ear, human playthrough of rugs 13–18, fps under 4× CPU slowdown (added cost is one cached background redraw per resize/job start only).


---


---

# Certification Sweep C — rug_cleaning (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/rug_cleaning/<cycle>/.
npm test at sweep start: 17/17 green; after the fix: 19/19 (test/backdrop.test.js added).

## Inventory — all 18 rugs

| # | Rug (AR / EN) | chapter | pattern | palette | dust | coffee | mud | reward | par time / water |
|---|---|---|---|---|---|---|---|---|---|
| 1 | سجادة الباب / Doorway Rug | 1 | stripes | 0 | .45 | 1 | 0 | 40 | 110s / 30 |
| 2 | كليم مخطط / Striped Kilim | 1 | kilim | 1 | .49 | 1 | 1 | 56 | 118 / 32 |
| 3 | سجادة الورود / Rose Rug | 1 | floral | 2 | .52 | 2 | 0 | 72 | 126 / 34 |
| 4 | سجادة الجدّة / Grandma's Rug | 1 | medallion | 3 | .56 | 2 | 1 | 90 | 134 / 36 |
| 5 | سجادة الصحراء / Desert Rug | 1 | lattice | 4 | .60 | 2 | 2 | 110 | 142 / 38 |
| 6 | سجادة الفيروز / Turquoise Rug | 1 | gul | 5 | .63 | 3 | 2 | 130 | 150 / 40 |
| 7 | سجادة الحديقة / Garden Rug | 1 | floral | 6 | .67 | 3 | 2 | 152 | 158 / 42 |
| 8 | سجادة السوق / Bazaar Rug | 1 | medallion | 0 | .70 | 3 | 3 | 174 | 166 / 44 |
| 9 | سجادة القصر / Palace Rug | 1 | gul | 7 | .74 | 4 | 3 | 198 | 174 / 46 |
| 10 | سجادة الليل / Midnight Rug | 1 | lattice | 3 | .78 | 4 | 3 | 224 | 182 / 48 |
| 11 | سجادة الذهب / Golden Rug | 1 | rings | 7 | .81 | 5 | 4 | 250 | 190 / 50 |
| 12 | سجادة السلطان / Sultan's Rug | 1 | medallion | 6 | .85 | 5 | 4 | 278 | 198 / 52 |
| 13 | سجادة نخيل سيوة / Siwa Palm Rug | 2 (Siwa) | palm | 8 | .86 | 6 | 5 | 306 | 206 / 54 |
| 14 | كليم رمل الواحة / Oasis Sand Kilim | 2 | siwa | 9 | .87 | 6 | 5 | 336 | 214 / 56 |
| 15 | سجادة عين الشمس / Sun Spring Rug | 2 | rings | 10 | .88 | 7 | 5 | 368 | 222 / 58 |
| 16 | كليم تمر وزيتون / Dates & Olives Kilim | 2 | kilim | 9 | .90 | 7 | 6 | 400 | 230 / 60 |
| 17 | سجادة غروب الواحة / Oasis Sunset Rug | 2 | palm | 8 | .91 | 8 | 6 | 434 | 238 / 62 |
| 18 | سجادة أم الواحة / Mother of the Oasis Rug | 2 | siwa | 10 | .92 | 8 | 6 | 468 | 246 / 64 |

Rugs differ in dirt mix (dust/coffee/mud), client, note and pay; chapter-2 rugs are
code-drawn with Siwa patterns, chapter-1 rugs use the shipped photos (cycling
rug_1–4) under the dirt. **Stars come only from cleanliness** (starsFor in
logic.js); the ticket's time/water goals pay *coin* bonuses in payout() — quicker
or thriftier cleaning earns more coins, never more stars, and there is no fail
state. Recorded as an observation, not a ❌: the kind rules bind stars, and coins
are a soft bonus a child can ignore.

## ❌ found in Cycle 1 and fixed

1. **One courtyard for all 12 chapter-1 rugs** (plus one Siwa variant for
   chapter 2), and the shipped rug photos cycle rug_1–4 — so rugs 1/5/9, 2/6/10,
   3/7/11 and 4/8/12 presented the same photo in the same courtyard.
   **Fix (grade only — photos and courtyard art untouched):** `COURTYARD_LOOK` in
   game_src/rug_cleaning/src/art.js — per-rug light wash + wall band/shutter/door
   colours, keyed by rug id through drawCourtyard (main.js records `this.rugId`
   at start and passes it in _buildBg). test/backdrop.test.js pins all 18 grades
   distinct, including every same-photo group.

## Cycle evidence

**Cycle 1 (shipped bundle): complete, 18/18 ok, zero errors** (after a
first attempt exposed a harness gap — the rug grid sits behind the menu's
«يلا نبدأ», now the config's openLevelsRe; that attempt is archived as
c1_invalid_nogrid). The courtyard ❌ is in the fingerprints: every
chapter-1 rug's top band reads the same courtyard [210,217,213], every
chapter-2 rug [204,206,191]. Sections: perf on rug 14 avg 64.6 ms/frame
unthrottled, 170.1 ms at 4× (SwiftShader floors); old save boots
zero-error with its rug list and stars; fresh save boots to the select
with only rug 1 unlocked.

**Cycles 2–3 (fixed bundle): both complete, 18/18 ok, zero errors.**
Each rug now carries its own courtyard grade — Cycle 2 top bands run
from the near-stock [210,216,213] (rug 1) through the sandy Siwa family
[203–205, 207–210, 180–185] to the warm sunset pair, rug 17 [223,205,171]
and rug 18 [216,205,171]; the wall band/door/shutter colours pinned per
rug in the backdrop test separate neighbours whose light is close.
Cycle 3 perf: avg 47.6 ms unthrottled, 107.6 ms throttled.

**CERTIFICATION VERDICT: PASS** — ❌ found in C1, fixed by grading only
(photos/art untouched), two consecutive clean cycles (C2, C3).

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device; scrub feel is the owner's call.
- Chapter-1 rugs still share the four shipped photos in a cycle — the courtyard
  grade + dirt/pattern/client separate them; more photos are an owner decision.

## G5 Free-Dev — a stubborn spot, a watching client, a courtyard cat (2026-11-29)

**Why this game:** Sweep C's #2 weakest feel — "charming scrub loop,
repetitive over 18 rugs": the same five tools in the same order-feel on
every rug, and nothing in the courtyard reacts to the work.

**What changed:**
- **One stubborn patch per rug (logic.js):** the darkest stain blob on
  every rug now resists the brush — it scrubs at 45% power until its
  stain falls to 35%, then it *breaks*. Deterministic from the
  generated stains (no new randomness, no save fields, chapter tables
  frozen). It is small enough that the campaign robot still finishes
  every rug, and optional enough that 3 stars stay reachable without
  it. In play it is marked with a pulsing dashed ring + 💢 that fades
  as it weakens; breaking it bursts sparks, toasts «كسرت البقعة
  العنيدة!» and fires the voice coach's 'trick' event. A hint toast
  points it out when the brush is first picked.
- **The client watches (main.js):** the rug's client (their photo from
  the ticket) stands at the courtyard edge with a reaction bubble that
  changes as cleanliness climbs — 😴 → 🙂 → 😄 → 🤩 — with a pop
  animation at each stage. Visual encouragement alongside the existing
  voice events.
- **A courtyard cat:** a ginger cat patrols the strip below the rug,
  tail wagging, blinking on the game clock — and hops away when the
  rinse jet sprays near it. A handful of canvas paths per frame.
- **75% sparkle wash** across the rug the first time a job crosses
  three-quarters clean.

**Tested:**
- `npm test` 22/22 (19 certified + 3 new: every rug has a deterministic
  stubborn patch on a real stain; focused scrubbing breaks it; the
  campaign robot tests — which clean rugs 1/12/13/18 past 0.88 — pass
  unchanged with the resistance live). Build green, game.js 140.5 KB.
- Browser (SwiftShader, ~/workspace/audit/g5/rug_cleaning/): real
  pointer flow menu → 18-rug list → ticket → accept; beating by real
  taps, foam by real drags, then foam + **circular scrubbing on the
  stubborn patch until it broke through real input** (left 1.00 → 0,
  broken ✓); jet + squeegee strokes; Done → result card; save posted
  (jobs 1). Frames at 844×390 / 1024×768 / 1366×1024 + portrait; the
  marker, the client's bubble and the cat are all visible in frames;
  0 page errors.
- Perf: rAF under 4× CPU throttle averaged 210.6 ms/frame in this VM
  (SwiftShader floor under fleet load; Sweep C recorded 107.6 ms on a
  quieter VM) — the additions are one marker, one DOM bubble and ~10
  canvas paths per frame.

**Honest notes / غير مؤكد:** the harness session was a partial clean
(27% — it played each tool genuinely but did not scrub the whole rug);
full cleans remain proven by the robot suite. The cat reads small at
the rug's bottom edge by design (it never covers the work). Real
device/WebView and scrub feel remain the owner's call, غير مؤكد.
