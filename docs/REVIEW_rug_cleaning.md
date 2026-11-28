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
