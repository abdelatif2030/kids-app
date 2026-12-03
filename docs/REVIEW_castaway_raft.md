# REVIEW — castaway_raft («الناجي» / Castaway Raft)

Phase 1, item 1.5 of docs/GAMES_ROLLOUT_PLAN.md. Commit 00feecf6 on ai/moss-work.
(This game had no pre-existing REVIEW doc; this file starts with the Phase 1 review.)

## What was wrong

`_girl()` — the check that picks the result card's win line — was
`return t('win_f') !== t('win_m') && false;`: hard-wired to false. Girl players always
got the masculine win line, even though the config gender was already being passed to
`setGirl()` and to VoiceCoach. The Game class simply never stored it.

## What changed and why

- The constructor stores `this.girl = config.gender === 'girl'`.
- `_girl()` returns `this.girl && t('win_f') !== t('win_m')` — the feminine line for a
  girl player, and only where the language actually has a distinct feminine form
  (where win_f and win_m read the same, the choice is moot and nothing changes).

## What was actually tested

- `npm test`: **6/6 pass** (sim untouched by this fix).
- Browser differential, real shell entry (~/tools/recorder/phase1_verify.mjs):
  `_girl()` is true for a girl instance and false for a boy instance; a scaffolded
  `_result()` card (a real verdict object, rendered by the real shell) differs between
  the two runs in exactly one line — girl: «شطووووورة! 🏝️», boy: «شطووووور! 🏝️».
  Zero page errors.
- fps: **34.9 fps** rAF under CDP 4× CPU throttling, headless SwiftShader, 1024×768
  (phase1_fps.mjs) — a comparable lower bound from a software-GL environment, not a
  device measurement.

## What was NOT verified

- German/French feminine forms were not eyeballed (the guard falls back to win_m
  wherever the two forms are identical).
- The result card was produced from a scaffolded verdict, not a full played level;
  the card code path itself is the real one.
- No real-device or iOS WebView test exists in this environment.
- VoiceCoach is wired (with the girl flag, as before); owner clips for this game are
  not installed yet — they are on the "add to instinct" list.

---

## Phase 2D — Egypt anchor: «فلوكة النيل / Nile Felucca» (2026-11-27)

**What changed (names/strings only):** the title «طوف الناجي / Castaway
Raft» → **«فلوكة النيل / Nile Felucca»** — the castaway premise becomes
a felucca trip down the Nile. The "hungry shark" is now honestly a
**Nile crocodile** (tap it and it swims off; it may take a log — same
mechanics, same ids), the sea is the Nile in the tutorial line, and the
destination is a Nile island. The levels already carried place names
(level 1 is Palm Island); sim, building and saves untouched. Phase 1's
girl-line fix stands.

**Tested:** `npm test` 7/7 (+1 anchor test); build green; click-flow:
menu title via the harness; gameplay confirmed with a single-click
check on the level-1 node — building HUD with the hook tutorial,
0 page errors; menu frames at 3 sizes.

**Honest note:** the crocodile is a rename of the shark's strings; the
code-drawn swimmer model was not re-shaped. **Not done (Batch F):** the
multi-island Nile journey (named islands with a fact each) is not
built. Not tested on a real device.

---

## Phase 2G — 12 stops: the felucca sails on to Aswan (2026-11-27)

**What changed (append-only; stops 1–8 ids/order/gameplay data frozen, test-pinned):**
the Nile journey grows from 8 to **12 stops**. The four new stops are real
Egyptian Nile islands in Aswan, reached in sailing order, each with a distinct
feel built only from existing fields (len/spawn/crocodile/bottles/build list/
island plate/storm):
- **9 «جزيرة النباتات / Kitchener's Island»** — the green breather after the
  Treasure Atoll: palm plate, len 84, 3 bottles, full build list.
- **10 «جزيرة الفنتين / Elephantine Island»** — rock plate, len 88, spawn 1.5:
  the busiest salvage water so far.
- **11 «جزيرة سهيل / Sehel Island»** — coral plate with a **storm** (faster
  drift, like stop 6), len 92, 4 golden bottles.
- **12 «جزيرة فيلة / Philae Island»** — the finale: gold plate, len 96,
  spawn 1.6, 4 bottles. Difficulty rises gently (len 40→96 across the game);
  kind rules untouched — no timers, no lives, stars only for landing / all
  bottles / no logs lost, never speed.

**Stops logbook «دفتر المحطات»** (the game had no collection screen; a
captain's logbook fits the felucca identity): every stop gained a `fact`
{ar, en} — one true, simple sentence. New pure export `logbookEntries(save)`
derives entries from the save's stars (a stop opens once landed on), so **old
saves migrate for free**: a finished 8-stop save shows stops 1–8 open with
their facts and stars, 9–12 secret. Menu gains a 📖 logbook button; locked
cards are greyed silhouettes with «لسه سر…». No new image files — island
artwork reuses the shipped code-drawn plates (palm/rock/coral/gold) by stop.

**Playtime (honest, stated method):** median robot win time per stop over 6
seeds (30 Hz sim, the test robot), summed; child estimate = robot ×3 + 20 s
per stop for menus/hints/logbook — the same labelled model deep_sea used in
2F. Before: robot sum **366.1 s** → child model ≈ **21.0 min**. After: stops
9–12 medians 59.1/61.5/58.5/66.5 s, robot sum **611.6 s (+67%)** → child
model ≈ **34.6 min**. No padding: the robot hooks optimally, so a real child
will be slower; no larger factor is claimed without evidence.

**Tested:** `npm test` **11/11** (was 7, +4: freeze of stops 1–8 gameplay
fields, 12-stop structure + Aswan names + gentle len curve + facts both
languages + no timer/lives/par fields, old-save migration + logbook
lock pattern, scripted campaign robot sailing stop 1→12 asserting the unlock
chain 1→12 and a complete logbook; the existing all-levels robot test now
clears all 12, 3 stars each). One existing assertion updated: damaged-save
unlocked cap 8→12 (LEVELS.length grew; logic unchanged). `npm run build`
green — **game.js 123,169 bytes** (was 115,253; ≤200 KB kept).
`node phase2g_verify.mjs castaway_raft` → **PASS, 0 page errors** (real menu
clicks, audio unlocked; frames at 844×390, 1024×768, 1366×1024 eyeballed:
12 stop buttons in two rows + logbook button, clean). Seeded captures via
`phase2g_castaway_captures.mjs` (save with stops 1–8 landed, all unlocked):
menu, logbook (open cards with names/facts/stars, scrollable) and stop 12
gameplay («١٢ جزيرة فيلة» pill, full build row, salvage drifting) — eyeballed
clean, 0 page errors.

**NOT tested:** real phone/tablet or iOS WebView; sound not heard by a
person; stops 9–12 click-played only into the opening seconds in the browser
(full clears are the sim robot's, same as previous batches); English logbook
not screenshotted (Arabic was; same i18n path).


---


---

# Certification Sweep C — castaway_raft (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/castaway_raft/<cycle>/.
npm test at sweep start: 11/11 green; after the fix: 13/13 (test/backdrop.test.js added).

## Inventory — all 12 stops

| # | Stop | len | spawn | island | storm | bottles | build needs | Background (before sweep) |
|---|---|---|---|---|---|---|---|---|
| 1 | Palm Cay Run | 40 | 1.0 | palm | – | 1 | tile | identical sea |
| 2 | — | 48 | 1.0 | sand | – | 1 | tile sail | identical sea |
| 3 | — | 56 | 1.1 | rock | – | 2 | tile sail fish | identical sea |
| 4 | — | 60 | 1.1 | rock | – | 2 | + hut | identical sea |
| 5 | — | 64 | 1.2 | coral | – | 2 | tile×2 sail fish hut | identical sea |
| 6 | — | 68 | 1.3 | palm | ⚡ | 3 | same | identical sea (storm not shown) |
| 7 | — | 72 | 1.3 | sand | – | 3 | tile×3 … | identical sea |
| 8 | — | 80 | 1.4 | gold | – | 3 | same | identical sea |
| 9 | — | 84 | 1.4 | palm | – | 3 | same | identical sea |
| 10 | — | 88 | 1.5 | rock | – | 3 | same | identical sea |
| 11 | — | 92 | 1.5 | coral | ⚡ | 4 | same | identical sea (storm not shown) |
| 12 | — | 96 | 1.6 | gold | – | 4 | same | identical sea |

(Full names/facts per stop in ~/workspace/audit/cert_c/tables.json + sim.js.)
Voyages differ in length, item spawn rate, build requirements and island kind;
the island only rises at approach (progress > 0.78), so for most of every voyage
the background IS the sea. Stars are completion/collection-based.

## ❌ found in Cycle 1 and fixed

1. **One hard-coded sea for all 12 stops** — the same blue gradient and wave tint
   filled every voyage, and the two storm voyages looked exactly like the calm
   ones. Island kinds also repeat (palm ×3, rock ×3, sand ×2, coral ×2, gold ×2).
   **Fix:** `STOP_LOOK` in game_src/castaway_raft/src/main.js — per-stop sea
   gradient, wave tint and code-drawn horizon islets; stops 6 and 11 sail
   slate-grey storm water. test/backdrop.test.js pins all 12 distinct, including
   every same-island pair.

## Cycle evidence

**Cycle 1 (shipped bundle): complete, 12/12 ok, zero errors — and the ❌ in
full frame data.** Every stop's canvas fingerprint is the same sea (top
[42–46, 147–149, 213–219], mid [69–70, 138, 196–197], bot [37–38,
105–106, 190] — all twelve within noise of each other), including storm
stops 6 and 11. Sections: perf avg 69.9 ms/frame unthrottled, 133.6 ms
at 4× (SwiftShader floors); old save boots zero-error with its stars;
fresh save boots to the felucca start with only stop 1 unlocked.

**Cycles 2–3 (fixed bundle): both complete, 12/12 ok, zero errors.**
Every stop now carries its own sea (Cycle 2 fingerprints, top band):
1 [44,144,207], 2 [46,158,203], 3 [40,140,203], 4 [44,136,192],
5 [42,165,188], 6 **[86,115,140] storm slate**, 7 [52,159,208],
8 [44,146,202], 9 [40,154,213], 10 [36,131,194], 11 **[97,120,137]
storm slate**, 12 [45,169,198]. The two storm voyages are unmistakable;
the calm stops separate by grade (deepest at 10, greenest at 5 and 12).

**CERTIFICATION VERDICT: PASS** — ❌ found in C1, fixed, and two
consecutive clean cycles (C2, C3) on the fixed bundle.

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device.
- Island plates still repeat by kind (palm/rock/…) — the sea, light and horizon
  now separate the stops; bespoke island art per stop is an owner decision.
