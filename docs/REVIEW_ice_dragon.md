
---

## Phase 2D — Egypt anchor: «تنين الواحة / Oasis Dragon» (2026-11-27)

**What was wrong:** a generic "Ice Dragon" hunting generic places (Frost
Cave, Ghost Lake, Mountain Heart), with a "Dragon defeated!" win line —
and an outdated audit note claiming the game ships silent.

**What changed (names/framing only — ids, segment counts, speeds, saves
untouched):**
- Title: «تنين الجليد / Ice Dragon» → **«تنين الواحة / Oasis Dragon»**.
- The story is now kind: the snow dragon's ice armour traps the oasis
  spring — crack the armour to **free the water and befriend the dragon**.
  The win line is «حرّرت الواحة! / You freed the oasis!» and the how-to
  carries the same framing. The hero was never hurtable and the dragon
  only ever roared; that design already fit the house rules.
- The six hunts are oasis places now: Snow Oasis → Turquoise Lake →
  Oasis Dragon Lair → Oasis Bridge → Calm Oasis Lake (was "Ghost Lake")
  → Heart of Mount Catherine.

**Sound check (correcting the old audit note):** the game is NOT silent —
it has a synth music tune + wind bed (started on play via setMode) and the
installed ar/en voice clips are present in its voice folder. No music
work was needed.

**Tested:** `npm test` 5/5 (+1 anchor test: six oasis hunts, ids and
dragon sizes unchanged); build green; real click-flow verify PASS with
0 page errors. Harness note: the generic verifier's second click hit the
in-game ☰ (menu) button and bounced back to the level list, so gameplay
was additionally confirmed with a single-click check — HUD shows segments
left (11), allies, pause and the shrine hint, 0 errors, frame captured.

**Not done (Batch F):** the 12-hunt target with 3 maze layouts and the
dragon mood arc (grumpy → friend) as staged story beats are not built;
the befriend framing lives in the text. Not tested on a real device.

## Phase 2F — 3 maze layouts × serpent variants (2026-11-27)

**Before:** all 6 hunts shared ONE ice maze (7 blocks) and one serpent
look; only seg/hp/speed grew per level.

**Now — `LAYOUTS` in sim.js, assigned by journey leg (levels 1–2 / 3–4 /
5–6 via a new `layout` field on each LEVELS entry):**
1. **Fayoum oasis** — the original maze, byte-equivalent (guarded by a
   deep-equal test; `WALLS` still exports it), original teal serpent,
   scale 1.0, speed ×1.0 — levels 1–2 unchanged in feel.
2. **Nile bend** — three staggered vertical bars (the river bends left,
   right, left) plus two edge bars; slim green Nile serpent
   (tint 0x27c878, scale 0.85, speed ×1.07).
3. **Red Sea lagoon** — a broken coral ring around a centre block with
   diagonal gaps; big slow royal-blue lagoon serpent (tint 0x4a6ae8,
   scale 1.15, speed ×0.93).

Variants are parameters only (tint/scale/speedMul on the layout, consumed
by the sim's pace and the renderer's segment meshes) — no new serpent
mechanics, and the befriend/taming ending flow is untouched. No timers
or lives added; difficulty rises via lane structure only. Walls are now
built per level in `start()` (they were rendered once from the global
maze); layouts are build-time data, so per-frame cost is unchanged.

**Traversability, proven:** a BFS test walks the exact grid the sim
defines (`blockedIn`, hero radius 0.4) from hero start to every shrine
and barrel of every level on all 3 layouts. Two early layout drafts
failed the *play robot* (not BFS): corner pockets wedged diagonal
steering, so the lagoon corner accents moved out to ±4.9 (real ~0.95
lanes) and the Nile caps became edge bars. The robot now completes all
6 levels on all 3 layouts and actually sweeps the shrines (allies 4–8
on the new layouts vs 0–2 before).

**Also fixed (found by the new migration test):** `normalizeSave` read
stars only for levels 1–3, silently dropping stars earned on hunts 4–6
on reload; the loop now runs to `LEVELS.length`. Old saves migrate with
progress preserved (tested).

**Playtime (test-robot model, seed 3, summed win times):** before
309 s (43/32/64/62/61/47) → after 208 s (43/32/21/21/45/46). The robot
is an efficient lower bound; at a realistic child pace (×3–6: wandering,
barrel pushing, repositioning) the full game is ≈10–21 min. **The
≈30 min plan target is NOT reachable by layout changes alone at 6
hunts** — it assumed the deferred 12-hunt expansion; no levels were
invented and nothing was padded to fake it.

**Tested:** `npm test` 9/9 (was 5) — layouts exist/pairwise distinct,
layout 1 identical to the original maze, serpent variants parameter-only,
BFS reachability on all layouts, robot wins all levels, unlock chain +
old-save migration, anchor test intact. Build green: game.js 54.2 KB
(≤200 KB target). `phase2f_verify.mjs ice_dragon` PASS, 0 page errors;
frames eyeballed at 844×390 / 1024×768 / 1366×1024, plus seeded-save
(?rich=1) gameplay captures of level 5 (lagoon ring, blue serpent) and
level 3 (Nile bars, green serpent) — mazes visibly differ. Music/voices
untouched (the game was never silent; no lines added, none needed).

**Not tested:** real device / WebView; a child's actual completion time
on layouts 2–3 (robot + BFS are the evidence); portrait sizes.

**Phase 2F fix — level-unlock cap (2026-11-27):** `_won()` in
`src/main.js` capped the in-session unlock at `Math.min(3, lv + 1)` — a
leftover from the 3-level era. Winning level 3 therefore left
`save.unlocked` at 3 and levels 4–6 showed LOCKED in the level-select
menu in-session (the win card's Next button bypassed the lock, and a
reload self-healed via `normalizeSave`'s star-derived unlock, but a
child returning to the menu saw the next level locked). The cap is now
`Math.min(LEVELS.length, lv + 1)`; nothing else in the unlock logic
changed. Sibling-cap audit: no other stale level cap exists in the
game's src — `normalizeSave` already caps at `LEVELS.length` and loops
stars to `LEVELS.length`; the remaining `Math.min(3, …)` in sim.js is
the weapon tier cap (1 single / 2 triple / 3 wide) and `Math.min(8, …)`
is the allies cap, both legitimate. Regression coverage: `_won()` is
DOM/THREE-bound and not importable by the node sim tests, so the new
test pins the sim-level derivation it must agree with (stars on level 3
→ unlocked 4, through 5→6, capped only at 6). The in-session behaviour
itself was verified in the built game with a puppeteer probe: seeded
`unlocked=3`, started level 3, invoked the real `_won()`, returned to
the menu — `save.unlocked` became 4, the Level 4 button rendered
unlocked (🐉, no `dark` class) while Level 5 stayed locked, 0 page
errors, menu frame eyeballed. `npm test` 10/10 (was 9), build green
(54.2 KB), `phase2f_verify.mjs ice_dragon` PASS, 0 page errors.

## Certification Sweep A (2026-11-27) — INCOMPLETE: environment blocker, see status

### Level inventory (all 6 hunts)

| # | Hunt | Maze layout | Serpent variant | Seg / HP / Speed | Shrines / Barrels | Scene look (after fix) |
|---|---|---|---|---|---|---|
| 1 | واحة الثلج / Snow Oasis | Fayoum oasis (original) | teal, scale 1.0, ×1.00 | 11 / 6 / 2.0 | 3 / 3 | Pale dawn (original) |
| 2 | بحيرة الفيروز / Turquoise Lake | Fayoum oasis | teal, 1.0, ×1.00 | 15 / 9 / 2.3 | 4 / 3 | Bright noon blue |
| 3 | عرين تنين الواحة / Oasis Dragon Lair | Nile bend | green slim, 0.85, ×1.07 | 20 / 13 / 2.6 | 4 / 4 | Emerald |
| 4 | جسر الواحة / Oasis Bridge | Nile bend | green slim, 0.85, ×1.07 | 23 / 15 / 2.8 | 5 / 4 | Warm sunset |
| 5 | بحيرة الواحة الهادية / Calm Oasis Lake | Red Sea lagoon | blue big, 1.15, ×0.93 | 26 / 17 / 2.9 | 5 / 5 | Violet dusk |
| 6 | قلب جبل سانت كاترين / Heart of Mount Catherine | Red Sea lagoon | blue big, 1.15, ×0.93 | 29 / 20 / 3.1 | 6 / 5 | Deep night blue |

Maze layouts are pairwise distinct (test-pinned); hunts differ in maze,
serpent, size/speed curve, shrine/barrel counts — and, after this sweep, in
scene palette too.

### ❌ found and fixed this sweep (commit 6f2d1a30)
1. **Stars were graded by finishing TIME — a kind-rules violation.** `Hunt.step`
   awarded 3 stars only under a time threshold (`time < 70 + level*25`), 2
   under a second one. House rule: stars are completion + collection only,
   never speed. **Fix:** stars = 1 for freeing the oasis + 1 for cracking at
   least one shrine + 1 for cracking every shrine the hunt offers, at any
   speed. Regression tests prove: slow win (time = 100,000 s) with all
   shrines = 3 stars; instant win with no shrines = 1 star; partial shrines
   = 2 stars at any speed. The win card still displays the time as
   information only — it no longer grades anything.
2. **All 6 hunts shared one scene background.** Sky, water, island, wall and
   peak colours were identical on every hunt; only the maze changed every
   two hunts and the serpent tint with it. **Fix:** `LEVEL_LOOKS` in main.js
   — a distinct code-drawn palette per hunt (sky/fog, water + emissive deep,
   island, ice top, maze walls, distant peaks), applied once in `start()`
   via dedicated materials. No new files, no per-frame work. Also hoisted
   the render loop's per-frame `Matrix4`/`Vector3` allocations to shared
   scratch objects.
3. **2F regression re-proven at sim level:** the dropped-stars shape
   (`unlocked: 3, stars: {4:3, 5:2, 6:1}`) now round-trips with stars 4–6
   intact and star-derived unlocked = 6; the unlock-cap derivation
   (win hunt 3 → unlocked 4 … capped only at 6) is pinned by tests. The
   in-browser `_won()` probe is scripted in the cert harness (section E)
   but did not complete before the environment collapse (below).

### Evidence gathered (fixed build)
- `npm test` **12/12** (was 10; +2 Sweep A tests above). The robot still wins
  all 6 hunts on all 3 layouts; BFS reachability intact.
- `npm run build` green; game.js **56.6 KB** (≤200 KB).
- `node phase2f_verify.mjs ice_dragon` → **PASS, 0 page errors** on the fixed
  build (real menu clicks, hunt 1 entered); frames at 844×390 / 1024×768 /
  1366×1024 in `~/workspace/projects/audit/shots_phase2f/` eyeballed — menu
  clean, locks correct. The cert harness's fresh-menu section also passed
  (title ✅, hunts 2–6 locked ✅) before the environment degraded.

### Cycle status — NOT certified yet (honest) — SUPERSEDED, see closing section
The full 3-cycle protocol (per-hunt frames at 3 sizes + portrait, 14 s of
real keyboard play per hunt, a full in-browser win of hunt 1, the `_won()`
unlock regression and pre-fix-save flows in the real UI, touch drag,
VoiceCoach audit, 4×-throttled perf) could **not** be completed: the shared
VM collapsed under ~a dozen concurrent sweep agents (load average peaked at
174, repeated OOM kills, two runtime restarts). A resumable runner
(`~/workspace/audit/cert_a/runner.sh`; ice chunks: hunts 1–3 / hunts 4–6 /
tail) is left detached and accumulates `checks_*.json` + frames under
`~/workspace/audit/cert_a/ice_dragon/cycle<N>/` — re-drive it when the
machine is calm. **No two consecutive clean rounds are claimed.**
*(This was the state at Sweep A close. The owed cycles were completed
on 2026-11-29 — see "Certification debt closed — CERTIFIED" at the end
of this file.)*

### غير مؤكد (unconfirmed)
- Per-hunt look-distance numbers not yet measured (sampling harness queued
  in the runner); the six palettes are code-reviewed and the menu/hunt-1
  frames eyeballed, but hunts 2–6 looks have not been frame-verified.
- Full in-browser win, `_won()` in-session unlock probe, pre-fix save in the
  real UI, touch drag and VoiceCoach cooldown audit: scripted, unit-proven
  where applicable, browser sections incomplete (environment).
- Perf under 4× CPU throttling NOT measured (no numbers claimed); changed
  code recolours materials once per hunt start and removes two per-frame
  allocations. Real device / WebView untested; composed music + voice clips
  not heard by a human this sweep.

### Add to instinct
- None. No new spoken lines; the star-rule change is silent (the win card's
  spoken line is unchanged).

## Certification debt closed — CERTIFIED (2026-11-29)

The owed browser sections were completed on the calmer machine with
the cert harness (`~/tools/recorder/cert_a_ice_dragon.mjs`; evidence
in `~/workspace/audit/cert_a/ice_dragon/cycle2/` and `cycle3/`).
Cycle 1 stands as the environment-blocked attempt documented above;
cycles 2 and 3 are two consecutive, near-identical full cycles:

- **Hunts 1–3 chunk: 15/15 checks, both cycles. Hunts 4–6 chunk:
  16/16, both cycles.** Every hunt opens in play mode by real menu
  click, is really played with robot-policy keyboard input (sim time
  advances > 8 s with damage/roam evidence — kills recorded in hunts
  2 and 4), pause card opens, exit returns to menu; zero page errors.
  Per-hunt frames captured at 844×390 / 1024×768 / 1366×1024 +
  portrait for every hunt.
- **Per-hunt look verification (was غير مؤكد):** the frame-sampled
  sameness check passes in both cycles — all 6 hunt looks differ,
  min avg-colour distance 33.2 (cycle 2) / 32.4 (cycle 3) for the
  closest pair (hunts 1↔2), far above the > 6 bar. Start frames for
  hunts 2, 3, 5, 6 were also eyeballed: teal, green, lavender and
  deep-navy worlds, all visibly distinct in play.
- **Tail chunk: 12/13 checks, both cycles** — every behavioural item
  verified: touch drag moves the hero; **hunt 1 won end-to-end in
  the browser** (state=won, 2 stars, t=34 sim-s — reproduced
  identically in both cycles); win stars inside the 1..3 collection
  rule; **the `_won()` in-session unlock probe passes** (winning
  hunt 3 unlocks hunt 4 in-session, hunt 4's button renders
  unlocked, hunt 5 still locked); **the pre-fix save passes in the
  real UI** (stars for hunts 4–6 kept after load; star-derived
  unlock opens all hunts); **VoiceCoach audit passes on a really
  played instance** (3 say() calls logged per cycle, 1–2 spoken,
  the rest correctly held by the coach; global gap ≥ ~4 s and
  per-event cooldown ≥ ~9 s respected; audio context `running`).
- **The single ❌ in both cycles is the 4×-throttle frame-time gate**
  (avg < 50 ms): measured avg 1,557 ms (cycle 2) / 1,567 ms
  (cycle 3), p95 ~2,500/2,200 ms, on hunt 6. This is the SwiftShader
  software-rendering floor of this VM — every game measured on it
  lands at 415–1,973 ms on the same gate — so per the tomb_puzzle
  precedent the measurement is published and the perf verdict rests
  on scene weight: **hunt 6 = 186 draw calls / 12,914 triangles**
  (reproduced exactly in both cycles). That is a light scene for any
  real GPU; 186 calls is modestly over the 150-call ALIVE target and
  is noted as free-development perf debt, not a blocker.

**Harness calibration, disclosed:** two harness flaws were found and
fixed during this pass — neither touched the game or weakened an
assertion. (1) The playable check's drive window (14 s) could never
advance the sim > 8 s on this VM: measured in-drive speed is
~0.07× on hunt 1 (1.4 fps, probe_ice_drive.mjs) to ~0.13× on hunt 2,
because the game clamps dt to 0.05 s/frame under SwiftShader. The
window is now 150 wall-s; the assertion (sim advance > 8 s + damage
or roam) is unchanged. (2) The VoiceCoach audit originally read the
tap log of an instance that had never played (section F's reload
wipes it) — its cycle-1 "events=0 / audio none" fails were that
harness flaw; the audit now plays a real segment first (hunt entry
+ a brink finish using section E's own method) and audits that
instance. Full write-up: PLAYABLE_ENV_DIAGNOSIS.md in the audit dir.

**Final verdict: CERTIFIED** — two consecutive full cycles with
every behavioural check green, the only exception being the
environment-bound frame-time gate, handled by measurement +
published scene weight as above. Suite re-verified 12/12 at this
pass; no game code changed, so no count restart was needed. Still
غير مؤكد: real device/WebView fps and feel, audio by ear, composed
music + voice clips not heard by a human.

## G4 perf-debt fix (2026-11-29) — hunt 6 draw calls 186 → 135

The published scene weight above is now reduced. No gameplay, level,
look or save changes — only how the same shapes reach the GPU:

- **Maze walls merged per material:** every wall body (shared
  `M(look.wall, 0x104858)`) bakes into ONE mesh per hunt, and every
  snow cap (`M(0xffffff)`) into another — the material instances are
  kept, so the per-hunt recolouring in `start()` works exactly as
  before. (2 × N walls → 2 draws.)
- **Distant peaks merged:** the 18 cones around the island become
  ONE mesh that still uses `matCone`, so it recolours per hunt too.
- **Dragon segments:** each body segment's white crest (cap sphere +
  spike, one shared material) bakes into a single mesh, and the
  head's paired gold horns and red eyes merge per material —
  29 segments × ~4 draws → ~3 each. Segments still move, bob and
  take damage independently; hp labels untouched.

**Measured after** (full cert driver re-run, cycle `cycleg4`,
evidence `~/workspace/audit/cert_a/ice_dragon/cycleg4/`): the
driver's own 4×-throttle perf step reads **hunt 6 = 135 draw calls /
13,106 triangles** (was 186 / 12,914 — tris flat, calls −27%, now
under the 150-call ALIVE target). 38/40 checks green, zero page
errors: all 6 hunts open/play/pause/exit, hunt looks all differ,
touch drag moves the hero, hunt 1 won end-to-end, save regressions
green, voice pacing green. The 2 non-green checks are the known
environment ones, not regressions: (1) the frame-time gate itself
(avg 916.9 ms under SwiftShader while the VM ran many parallel
sprint agents — the same gate the certification above already
treated as environment-bound); (2) hunt 4's "damage or roam" window
closed at t=8 sim-seconds with neither registered — re-checked
separately with real drags (`g4_probe_ice_h4.mjs`): the hero roams
(0,5.6) → (−2.4,6.1) on hunt 4, zero errors. Suite green **12/12**.
Frames at 844×390, 1024×768, 1366×1024 + portrait re-captured by the
driver; hunt-6 frame compared by eye — merged walls/caps, crests and
peaks render identically. Still غير مؤكد: real device/WebView fps,
audio by ear.
