
---

## Phase 2D — Egypt anchor + Batch C fix: «فرفور بحيرة البرلس / Farfour of Lake Burullus» (2026-11-27)

**What was wrong:** (1) being caught cost a heart, three catches ended
the run with a "Gulped!" card, and stars were graded by hearts lost —
the lives mechanic Batch C listed for this game; (2) a generic "Hungry
Frog" on generic swamps.

**What changed:**
- **Hearts are now splashes.** Being caught costs a splash: the frog
  slips free with the same knockback and brief invulnerability, the
  splash is counted for the result card, and **a catch can never end
  the run** — the 'lost' state is unreachable from `_hurt`. The HUD
  heart pips became a 💦 splash counter. Stars no longer grade
  mistakes: they reward the feast (eaten ≥ 8 → +1★, ≥ 16 → +1★; the
  suite's robot eats 20–30 per level and earns 2★, a bigger feast
  earns 3). The old hearts tests were rewritten to pin the new rule,
  including an idle frog that gets splashed 36 times and is never lost.
- Title: «لعبة الضفدع الجائع / Hungry Frog» → **«فرفور بحيرة البرلس /
  Farfour of Lake Burullus»**; the six ponds are all Lake Burullus now
  (Burullus Dawn → Lily Marsh → Sunset → Moon Pond → Emerald Fen →
  Lake Burullus). ids/thresholds/bosses/saves unchanged.
- Quirk found and left alone: the frog's tongue is automatic, so a
  completely idle frog can still grow and even win — the owner's
  design, noted here rather than changed.

**Tested:** `npm test` 7/7 (three mechanic tests rewritten +1 anchor
test); build green; real click-flow verify PASS — menu title, pond HUD
with the growth goal and drops counter (no heart pips), frames at
3 sizes, 0 page errors.

**Not done (Batch F):** Burullus dressing (felucca silhouettes, reed
beds) and a seventh pond are not built. The now-unreachable "gulped"
card code remains in main.js as dead code — flagged here rather than
deleted mid-phase. Not tested on a real device.

---

## D1 fix — map back button dead to real touch (2026-12-02)

**Defect (Barq certification, 2026-11-30, CERT_hungry_frog_2026-11-29.md):** on the
pond-map screen the round back button (`aria-label 'رجوع'`) was appended **before**
the full-screen `.hf-dim` overlay (`position:absolute; inset:0; pointer-events:auto`),
so a real coordinate tap hit-tested to `DIV.hf-dim` and the mode stayed `map`, while
programmatic DOM clicks worked. Same report: device-back from the map also missed it
— `boot.js` `crBack()` skips pure-arrow buttons — so the app exited the game instead
of returning to the menu.

**Why the first fix did not cure it in play:** commit `6ae4d5ef` (the hash
`b9ad28ead` cited in the register does not resolve in this clone) only reordered the
DOM — button after dim. That fix is genuinely present in the shipped artifact: a
fresh build of the pre-fix source is byte-identical to the previously shipped
`assets/games/hungry_frog/game.js` (MD5 `71daefdf412916684c4670a879a8ec67`), so the
build was not stale. But the reorder left the button's hit priority resting entirely
on *implicit paint order* between two positioned, `z-index:auto` siblings, against a
full-screen overlay that carries `pointer-events:auto`. Barq's real-click recheck
(2026-12-02, two runs; run 2 won L1 ★2 with 0 errors) still recorded the real click
as not reaching the button, with the DOM-click fallback succeeding — the classic
signature of a fix that passes code review and DOM-level tests but not coordinate
hit-tests. A live-browser reproduction was not possible in this environment
(managed Chromium refuses direct launch; available RAM below the 1500 MB browser
gate), so which composited layer wins the tap in Barq's harness is recorded as
**غير مؤكد** — the fix below removes the ambiguity instead of depending on it.

**The fix (this commit):**
- `game_src/hungry_frog/src/ui.js`: new rule `.hf-round.hf-back{z-index:40;pointer-events:auto}`
  — the map back button now has explicit stacking priority above the dim regardless
  of DOM order or paint-order subtleties.
- `game_src/hungry_frog/src/main.js` (`showMap`): the back button carries the
  `hf-back` class (it stays after the dim as well — belt and braces).
- `assets/games/hungry_frog/boot.js`: new `window.__gameBack` hook (checked first by
  the existing `crBack`): while the map is open (`.hf-dim .hf-map` present) it clicks
  the back button and returns `true`; otherwise it falls through to the generic
  search. Device-back from the map now returns to the menu instead of exiting.
- Rebuilt `assets/games/hungry_frog/game.js`: MD5 `71daefdf…` → `f742bc2de1f19afa7e662a3b726fcb79`;
  the build delta against the pre-fix build is exactly +58 bytes — the two insertions
  above and nothing else (prefix/suffix diff verified).

**Evidence:** `npm test` 7/7 pass (unchanged suite — the defect is DOM/hit-test
level, outside the sim's scope); `node --check` on boot.js OK; build green.
Game id, placement and save format unchanged; no Dart files touched (Dart-side
verification static-only, as there is no Flutter/Dart toolchain in this environment).

**غير مؤكد (remains open):** real-browser re-certification belongs to Barq — his
protocol (real-click D1 checks at 844×390, 1024×768, 1366×1024 and portrait, two
consecutive clean rounds) must confirm `elementFromPoint` now returns
`BUTTON.hf-round` and the real click returns to `menu`. Separately, this fix lives
on `ai/moss-work`; `feature/rehlaty` still carries the defect until a merge
(register row 11 gap), and Barq's recheck waiter keys off origin, so it will only
pick this up once the commit is pushed by the normal approval route.

---

## D1 second fix — the tap's `click` never fires (2026-12-03)

**Barq's cycle-1 evidence on the pushed first fix (remote `743009c5de`, game.js
MD5 `f742bc2de…`, 2026-12-02 17:43:59Z, 844×390):** the hit-test now passes —
`elementFromPoint` returns `BUTTON.hf-round` — but a real tap still leaves
`mode=map` («D1 STILL BROKEN», measured twice, 0 page errors, L1 itself winnable
in the same harness). So the first fix cured the *hit-test* layer of D1 and a
second, independent layer remained: the tap reaches the button, but the
activation event the button listened for never fires.

**Diagnosis (this session, headless Chromium 158 + Puppeteer 25 driven over CDP,
game served standalone from this repo at 844×390):**

- Static trace of the whole click path: the button's only activation was a
  `click` listener (attached by `h()` in `src/ui.js`); `showMenu()` itself is
  sound (verified live from menu, pause and results entries). No file in this
  repo's click path (`src/*`, `boot.js`, `../nozoom.js`, `../shared_controls.js`,
  `../menubg.js`, `../three_shared.js`) cancels `touchend` or otherwise
  suppresses clicks — all read line by line.
- The pre-fix build navigates correctly in ~30 clean-environment scenarios
  (CDP mouse and touch taps, Puppeteer `mouse.click`/`handle.click()`/
  `touchscreen.tap`, mobile emulation, DSF 2, fast clicks, 4× CPU throttling,
  mid-session resizes, entries via menu/pause/results, drag-play before the
  test). The failure is therefore **not** reproducible from the game tree alone.
- The failure **is** reproduced exactly — same signature as Barq's (hit-test
  returns the button, real tap leaves `mode=map`, zero errors, programmatic
  `.click()` still works) — the moment a single non-passive `touchend`
  `preventDefault()` exists anywhere in the document: a tap's compatibility
  `click` is synthesized *after* `touchend`, and cancelling `touchend` silently
  swallows it. Mouse input is immune (native events), which matches the
  touch-first recheck failing while desktop-style checks pass. Which component
  of Barq's serving/harness stack performs that cancellation lives on his VM
  and is **غير مؤكد** from here; the game-side root cause is certain: this
  navigation depended solely on the one event a touch stack is allowed to
  suppress.

**The fix (this commit):** in `showMap()` (`game_src/hungry_frog/src/main.js`)
the back button now navigates on **`pointerdown`** — which fires before the
suppression point in both touch and mouse sequences — via a guarded `goBack`
closure; the `click` listener is kept as a fallback for keyboard and
programmatic activation (so `boot.js` `__gameBack`'s `.click()` keeps working).
The z-index/DOM-order fix from 2026-12-02 stays (hit priority is still what
routes the press to the button). No `boot.js` change was needed. Rebuilt
`assets/games/hungry_frog/game.js`: MD5 `f742bc2de…` →
`295273585856ee3dbd78df9b89b784ac` (141,148 B, +81 B vs the previous build).

**Verification on the fixed build (same headless harness, fresh browser
profile):** tap under `touchend` suppression → `menu` ✅ (the reproduced
failure, now cured); clean touch tap → `menu` ✅; clean mouse click → `menu`
✅; programmatic `.click()` → `menu` ✅; `window.__gameBack()` → `true` +
`menu` ✅; map node click still starts level 1 (`play`) ✅; pause → map → back
→ `menu` ✅; 0 exceptions throughout. `npm test` 7/7 pass; build green.

**What Barq should re-test:** the standard D1 protocol on this build — real
tap/click on the map back button at 844×390, 1024×768, 1366×1024 and portrait:
`elementFromPoint` → `BUTTON.hf-round` **and** the tap returns to the menu
(`mode=menu`), two consecutive clean rounds. If his harness can log it, the
event stream at the button (`pointerdown` vs `click`) will show which event
his stack delivers — useful confirmation of the diagnosis, not a condition
for the fix.

---

## D1 third fix — the tap's ghost `click` exits the game (2026-12-03)

**Barq's cycle-1 evidence on the pushed second fix (remote `181b8d7523`, game.js
MD5 `29527358…`, 2026-12-03 07:43–07:52Z, 844×390):** identical signature to
fix 1 — hit-test passes (`elementFromPoint` → `BUTTON.hf-round hf-back`) but a
real tap leaves `mode=map`, `L1:FAIL(stall)`, `FINISH mode=play`, 0 errors,
0 failed requests. The pointerdown hypothesis is DEAD: pointerdown demonstrably
fires and navigates in real Chromium (below), yet Barq's cycle still fails.

**Diagnosis (this session, real headless Chromium 158 driven over CDP, game
served standalone at 844×390, render loop paused only so CDP evaluates stay
fast; full event stream + `HungryFrog.last.mode` timeline + `post()` log):**

- The tap's `pointerdown` DOES reach the button and `showMenu()` DOES run
  (`mode=map` → `menu`, verified in every scenario below). The navigation is
  not the failing part.
- What the pointerdown navigation **leaves behind** is the defect: `showMenu()`
  synchronously replaces the layer, so the tap's `pointerup` and its
  compatibility `click` re-target to the element now sitting at the tap point —
  the menu's **EXIT button**, which occupies the exact same top-left slot
  (`_tl()`, same 46px `shared_controls` size). The log proves it: after the
  tap, `pointerup`/`mousedown`/`mouseup`/`click` all land on `BUTTON.hf-round`
  (no `hf-back` class — that is the exit button, not the back button) and the
  harness records `post({type:'save'})` followed by `post({type:'exit'})`. In
  the real app that `exit` pops the game view: the player taps "back" on the
  map and the game EXITS instead of showing the menu. A mouse click produces
  no click at all (common-ancestor = layer) and no exit post, which is why
  desktop-style checks pass while the touch-first recheck fails.
- Hypothesis tests, all on the fix-2 build: clean touch tap → menu + exit post
  ❌ · mouse click → menu, no post ✅ · touch tap + `touchend` suppression →
  menu + exit post ❌ · touch tap + `touchstart` suppression (capture and
  bubble) → menu + exit post ❌ (so neither suppression kills `pointerdown` —
  the pointerdown hypothesis died twice over) · programmatic `.click()` →
  menu, no post ✅ · `__gameBack()` → `true` + menu ✅. Mode never reverts
  after a successful tap (10/10 polls over 2s = `menu`); no save/restore loop
  re-asserts `map`; the tap never reaches a map node (the back button and the
  card do not overlap at 844×390 — `u = min(w,h)/100`, card starts at x≈266).
- The `L1:FAIL(stall)` in Barq's cycle is not explained by this defect and is
  not claimed to be: after the exit post his cycle starts L1 (the menu PLAY
  button sits where node 1 was) and the level stalls under load. It stays an
  open observation for his cycle, not part of D1.

**The fix (this commit):** in `showMap()` (`game_src/hungry_frog/src/main.js`)
the back button now cancels **both** halves of the tap's tail: `pointerdown`
is `preventDefault()`ed (kills the mouse compatibility events — for a real
mouse the click disappears entirely) **and** `touchend` is `preventDefault()`ed
(non-passive; navigation already happened on `pointerdown`, the click is no
longer needed, and canceling `touchend` is exactly what suppresses its
synthesis). Canceling `pointerdown` alone was tried first and proven
INSUFFICIENT in Chromium: it suppressed `mousedown`/`mouseup` but the touch
`click` still fired and still exited the game. Keyboard/programmatic
activation never produces a `pointerdown`/`touchend`, so the `click` fallback
for `boot.js` `__gameBack` and keyboard use is untouched. No other file
changed; the menu exit button stays where the suite puts it.

**Verification on the fixed build (same harness, fresh browser profile):**
touch tap → `menu`, **zero posts** ✅ · mouse click → `menu`, zero posts ✅ ·
touch tap + `touchend` suppression → `menu`, zero posts ✅ · touch tap +
`touchstart` suppression (capture + bubble) → `menu`, zero posts ✅ ·
programmatic `.click()` → `menu` ✅ · `__gameBack()` → `true` + `menu` ✅ ·
touch tap + 2s mode poll → `menu` × 10, zero posts ✅ · 0 page exceptions
throughout. `npm test` 7/7 pass; build green. Rebuilt
`assets/games/hungry_frog/game.js`: MD5 `29527358…` → `ac176ff5623cfa4a6162468fa0883a86` (141,242 B).

**What Barq should re-test:** the standard D1 protocol on this build — real
tap/click on the map back button at 844×390, 1024×768, 1366×1024 and portrait:
`elementFromPoint` → `BUTTON.hf-round` **and** the tap returns to the menu
(`mode=menu`) **and stays there with the game still open (no `exit` post)**,
two consecutive clean rounds. His cycle 2 (1024×768) was in `wait_mem` and
skips ~11:22 EET without a ≥1500MB slot — the memo tells him to re-pull this
build first and restart re-certification from zero on it. If his cycle still
fails with this exact signature after re-pulling, the cause is in his harness's
tap path (no pointer event reaches the page at all), not in the game: the game
passes every real-input variant — touch, mouse, suppressed-touch, programmatic
— in clean Chromium.

