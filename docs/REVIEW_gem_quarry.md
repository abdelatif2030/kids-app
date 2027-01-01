
---

## Phase 2D — Egypt anchor + Batch C fix: «محاجر أسوان / Aswan Quarries» (2026-11-27)

**What was wrong:** (1) stars were graded by `overflowT` — how long the
gem pile sat full — an efficiency timer by another name, which Batch C
listed for conversion; (2) a generic "Gemlode Quarry" with levels like
Rush Hour and Quarry King.

**What changed:**
- **Efficiency grading removed.** Stars now come from **collection**:
  gems shipped + waiting in the pile + loaded on trucks, beyond the
  goal (+6 → 2★, +15 → 3★). The overflow mechanic itself stays (a full
  pile pauses digging and warns) — it just never grades. The old
  "stars follow overflow time" test was rewritten to pin the new rule,
  including that 600 s of overflow changes nothing.
- Title: «محجر الجواهر / Gemlode Quarry» → **«محاجر أسوان / Aswan
  Quarries»** — the granite quarries that built the temples.
- The ten levels are quarry sites now: Quarry Gate → Pink Granite Hill
  → Granite Crates → Nile Road → Quarry Helper → Polish Shop → **Obelisk
  Quarry** (Aswan's famous unfinished obelisk) → The Great Quarry → Gem
  Flood → Master of Aswan Quarries. ids/goals/prices/saves unchanged.

**Tested:** `npm test` 9/9 (star test rewritten +1 anchor test); build
green; real click-flow verify PASS — level select shows the new site
names, Play reaches the quarry floor HUD, frames at 3 sizes, 0 page
errors.

**Not done (Batch F):** a granite-block "build a temple" meta-goal
across levels is not built. Not tested on a real device.

---

## Phase 2G — Second quarry (Tura) + museum book (2026-11-27)

**What was missing (Batch F remainder):** one quarry only — the game ended at
Aswan level 10 — and no museum for the stones the child had shipped.

**Second quarry — Tura (append-only):**
- 5 new levels (ids 11–15) appended after Aswan; ids 1–10 frozen (pinned by a
  freeze test on id/goal/price/rate/trip/coins/name). Tura is the real
  limestone quarry south of Cairo whose white stone cased the Giza pyramids:
  Tura Gate → White Limestone → Pyramid Casing → Great Tura Quarry → Master
  of Tura. Goals/prices/trips rise gently (360→650 crates), starting crews
  grow with them, existing mechanics only (no new upgrade kinds).
- Distinct dressing, code-drawn only: pale cream sky, white limestone hills
  and ground, and the purple crystals become pale limestone blocks; map
  buttons for Tura are gold-tinted. No owner art touched.
- Old saves migrate: a finished Aswan save (stars on 10) already has
  `unlocked = 11`, so Tura opens with no progress lost (pinned by test).

**Museum book (tomb_puzzle Phase 2F pattern):**
- Menu-reachable «🏛️ كتاب المتحف / MUSEUM BOOK». `museumEntries(save)` in
  sim.js derives one exhibit per quarry site purely from the existing save's
  stars — no new persistence. A finished site shows icon, name ar+en, its
  stars and one true fact ar+en (Aswan granite, the unfinished obelisk, Nile
  stone boats, Tura's pyramid casing…); an unfinished site is a locked
  silhouette with a finish-it hint. Read-only.

**Playtime before → after (method):** the test-suite robot (tap + balanced
buys, sim seconds) summed over the campaign, ×1.75 labelled child-pace
factor (slower tapping/buying + watching trucks). Before: 973 s robot ≈
**28 min child-model**. After: 1,524 s robot (Tura adds 551 s: 106/117/113/
115/100 s) ≈ **45 min child-model**. No padding: Tura levels run about as
long as late Aswan levels, not longer.

**Tested:** `npm test` 14/14 (was 9/9) — robot completes all 15 levels
(normal + easy), freeze test, Tura structure/curve/mechanics-only,
scripted first→last campaign proof via recordWin chain, museum
lock/unlock derivation, old-save migration. Build green, game.js 129.8 KB
(was ~119 KB, ≤200 KB). `phase2g_verify.mjs gem_quarry` → PASS, 0 page
errors, 3 sizes. Seeded captures (`phase2g_gem_seed.mjs`): fresh museum all
locked; seeded museum (Aswan done + Tura 11) shows facts/stars with Tura
12–15 locked; map shows all 15 sites with gold Tura buttons; level 11
entered by real map click (450 coins, goal 360 HUD live), 0 errors.

**Honest gaps:** in the standalone browser captures the shared menu poster
art forms the backdrop, so the Tura canvas palette is verified in code and
by the chapter plumbing rather than being visible in those frames; no
real-device/WebView run; Tura levels proven by the robot, not hand-played
end-to-end. No new spoken lines — museum facts are display-only, so the
add-to-instinct table is empty.


---


---

# Certification Sweep C — gem_quarry (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/gem_quarry/<cycle>/.
npm test at sweep start: 14/14 green; after the fix: 16/16 (test/backdrop.test.js added).

## Inventory — all 15 levels

| # | Chapter | goal (crystals) | price | fill rate | trip (s) | start coins | Background (before sweep) |
|---|---|---|---|---|---|---|---|
| 1–10 | Aswan (gold sand) | 30 → 320 | 10 → 22 | 0.68 → 0.84 | 3.5 → 4.9 | 0 → 400 | ONE identical Aswan backdrop for all 10 |
| 11–15 | Tura (limestone) | 360 → 650 | 24 → 32 | 0.86 → 0.93 | 5.0 → 5.6 | 450 → 700 | ONE identical Tura backdrop for all 5 |

(Full per-level numbers in ~/workspace/audit/cert_c/tables.json.) The board (road,
nodes, pad) is one quarry site that the child's upgrades permanently improve —
layout sameness is the game's tycoon design; each level also carries its own
museum exhibit + fact. Challenge differs by economy: goal, price, fill rate, trip
time and starting coins all move every level. Stars are completion-based.

## ❌ found in Cycle 1 and fixed

1. **The backdrop was keyed by chapter only** — levels 1–10 rendered the identical
   Aswan sky/hills/ground and 11–15 the identical Tura one (`_bgRender` + a bg
   cache key of chapter + road upgrades). Ten levels with one background = ❌.
   **Fix:** `LEVEL_LOOK` in game_src/gem_quarry/src/main.js — every level gets its
   own sky stops, hill colours and ground glow inside its chapter family (the
   light deepens as the expedition pushes on: morning gold → amber → rose dusk in
   Aswan; bright cream → pale → warm rose limestone in Tura), and the bg cache key
   now includes the level id. test/backdrop.test.js pins all 15 distinct.

## Cycle evidence

**Cycle 1 (shipped bundle): complete, 15/15 ok, zero errors** (after the
same «يلا نبدأ» config fix as rug_cleaning; the no-grid attempt is
archived as c1_invalid_nogrid). The chapter ❌ in fingerprints: levels 9
and 10 read identically ([244,217,157] / [228,199,137] / [210,173,119])
and every Aswan level matches them; the Tura chapter reads its own
single value ([252,244,221] …). Sections: perf the lightest of the sweep
(avg 24.3 ms/frame unthrottled, 65.6 ms at 4× — SwiftShader floors); old
save boots zero-error with its level stars; fresh save boots to the
level select with only level 1 open.

**Cycles 2–3 (fixed bundle): both complete, 15/15 ok, zero errors.**
The Aswan family now warms level by level (Cycle 2: L9 [232,181,115],
L10 [229,165,117] — distinct from each other and from L1's morning
gold), and the Tura family separates inside its limestone range (L11
keeps the chapter's stock cream by design as its opener).

**CERTIFICATION VERDICT: PASS** — ❌ found in C1, fixed, two consecutive
clean cycles (C2, C3) on the fixed bundle.

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device.
- The board layout itself is shared by design (one growing quarry); if the owner
  wants per-level board shapes, that is a free-development-phase change, not a
  certification fix.

## G5 Free-Dev — the quarry comes alive (2026-11-29)

**Why this game:** Sweep C's weakest-feel ranking put gem_quarry first —
"thinnest feel: one economy board; the loop is clicks." The loop itself
(idle logistics: diggers → pile → tap-load trucks → depot → coins →
upgrades) was certified sound; what was missing was *feedback* — the
player's work was invisible between the numbers.

**What changed (main.js only — sim.js untouched, saves/stars/level ids
exactly as certified):**
- **The monument (Batch F signature, made visible):** beside the depot
  the crew raises an obelisk from the stone the player ships — one block
  per eighth of the level goal, golden glowing capstone at the goal.
  Pink granite in Aswan, pale limestone in Tura; a soft ground shadow
  and a ✨ crown the newest block. It reads only q.shipped/q.goal.
- **Crate flights:** tapping the pad (and every sim 'load' event) arcs
  crates through the air from the pile onto the waiting truck —
  the tap finally *shows* what it did.
- **Dig dust + pile pop:** pickaxe digs puff dust; the newest crate on
  the pile lands with a pop scale.
- **Deliver burst:** a truck leaving the gate bursts gold sparks.
- **Birds:** two birds circle over the quarry, wings flapping on the
  game clock (the living-world layer the other boards already had).

**Tested:**
- `npm test` 20/20 (16 certified + 4 new juice pins: monument wiring,
  crate/dust/pop/birds presence, juice absent from sim.js). Build green,
  game.js 137.1 KB.
- Browser (SwiftShader, ~/workspace/audit/g5/gem_quarry/): real-click
  flow menu → map → L1 **played to a WIN by real canvas clicks + real
  pad-button clicks** (shipped 32/30, 170 coins, save posted:
  unlocked 2, stars {1: 2}); rich-save entries into L11 (Tura) and L15
  played; frames at 844×390 / 1024×768 / 1366×1024 + portrait; 0 page
  errors; audio context running.
- Monument rendering proven two ways: a recording stub context captured
  its exact polygons (x 183–305, y 126–262 at 1024×768, all 7 block face
  colours at shipped 27/30), and an in-page canvas A/B diff localised
  the shipped 0→27 change to exactly that region (~5.5K px in the
  monument's grid cells; other cells only HUD/bird noise).
- Perf: canvas-2D board, no new per-frame allocations (fx reuse the
  existing list); rAF under 4× CPU throttle averaged 265.9 ms/frame in
  this VM — the SwiftShader floor shared by every canvas game here,
  not device evidence.

**Honest notes / غير مؤكد:** at small sizes the monument reads subtly
against the painted hills despite the pinker granite + shadow (it is
unmistakable by mid-level at desktop sizes). The result card's
"next level" button was not re-clicked in this pass (map-click entry
was used for L11/L15; the win→save unlock chain is proven). Real-device
feel remains غير مؤكد, as for every game in this VM.

## 2027-01-01, weak-games round
Fifteen levels in two chapters, five halls each, with a different hall job per level, themes, and a level map. Checked: rule tests (a robot completes every level, about 140 to 170 s without thinking time), headless screenshots upright and sideways. Not checked: a real phone, sound by ear.
