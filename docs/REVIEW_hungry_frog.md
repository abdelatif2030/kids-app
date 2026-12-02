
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
