# Review: Ice Rink Brawl (brief 24) against the original video

Video: 20261118-2131-15 (338x584 portrait, 87 s). Source `game_src/ice_rink`, bundle `assets/games/ice_rink/game.js`.

## What the original does
- Bright daytime snowy winter-market scene around a wooden-rimmed rink (not night).
- Top HUD: pause (left), pill "LEVEL 1 - TURN 1 / Your move" or "Goblins move", goblin portrait with "x 2" remaining (right).
- Three arctic heroes at the bottom (penguin Tuck, husky Fenna, owl Olwen); goblins at the top with a pink ring, heroes with cyan ring; a health bar over every body.
- Slingshot: pull a hero back, dotted aim line, release; bounce off walls, crystals and teammates for chain hits. Then the goblins take their turn (a pink arrow shows where one will go).
- ONE shared special meter "Gala Spirit" above the hero cards; hero cards show portrait, name, HP bar and "120 / 120".
- Each hero has a passive shown in a tooltip: Shield Wall (takes 30% less damage), Ricochet (each wall bounce before a hit adds +40% damage), Mending Glow (heals every ally she touches).

## Already matching
Turn-based slingshot physics, wall/crystal/teammate bounces, goblin turn, win by knocking out all goblins, tougher levels, bosses, special attacks.

## Differences found and fixed
1. Night sky and dark scenery -> bright daytime snowy colours.
2. One special meter per hero -> one shared "Gala Spirit" bar above the cards (sim: `state.gala`; filled by damage dealt/taken, hero chains and each round; any hero can use it once full; tap the bar to arm/disarm).
3. No passives -> Shield Wall (penguin, damage x0.7), Ricochet (fox, +40% per wall/block bounce before the hit, max 4 bounces), Mending Glow (bear heals an ally it touches by 10). Tooltip shown when a hero card is tapped.
4. HUD: top pill now "LEVEL n - TURN t / Your move | Goblins move", goblin counter "x N" at the right, hero cards show "hp / max". Tests updated and 4 new tests added (15 pass).

## Still different
- Third hero is a polar bear, not an owl (art is drawn in code; no owl art), so Mending Glow sits on the bear. Goblins are green goblins, not dark hooded figures. Hero HP numbers differ from the video (80/64/120).
- Flat top-down canvas instead of the video's slightly tilted 3D rink; no market stall scenery.
- No pink telegraph arrow for the goblins' next move.
- Not tested on a real phone.

## Checks
`npm test` 15 pass. Played in headless Chrome at 390x780: start, tooltip, slingshot drag/release, goblin turn, shared meter; no console errors.

---

## Phase 2D — Egypt anchor: «حلبة شرم / Sharm Ice Rink» (2026-11-27)

**What was wrong:** "Ice Rink Brawl" — a brawl against "goblins" in
chapters named for nowhere (Goblin Camp, Goblin King…), in a country that
has real ice rinks (Sharm, Mall of Egypt) and real snow (Saint Catherine).

**What changed (names/framing only — physics, HP, foe layouts, boss
flags, saves untouched):**
- Title: «معركة حلبة الجليد / Ice Rink Brawl» → **«حلبة شرم / Sharm Ice
  Rink»**; the penguin hero is now **Lulu (لولو)** the skater, per plan.
- The "goblins" are reframed as **the other team** in a friendly winter
  championship: turn banner, win/lose lines and the three special-move
  descriptions now say rivals/other team, and the flame dash "dazzles"
  instead of "burns".
- The 12 chapters are an Egypt winter tour: Sharm Start → Rink Friends →
  Snowball Match → Slush Pool → Mall of Egypt Walls → Captain Snow
  (boss) → The Big Match → Healers Rest → The Two Giants → The Little
  Swarm → Ice Team Camp → **Catherine Final** (boss). Arabic names match.

**Tested:** `npm test` 16/16 (+1 anchor test: tour names, exactly two
bosses, layouts unchanged); build green (one build failure on the way —
an apostrophe in "Healer's Rest" inside a single-quoted sim string —
caught by the test/build gate and fixed to "Healers Rest" before
verifying); real click-flow verify PASS on the rebuilt game — menu shows
«حلبة شرم», match HUD shows Lulu and "Your turn!", frames at 3 sizes,
0 page errors.

**Not done (Batch F):** the 16-chapter target with a between-chapter
figure-skating show is not built. The HP/knock-about physics are the
owner's game design and were not redesigned — only the framing language
moved from "brawl vs goblins" to a team championship. Not tested on a
real device.

---

## Phase 2E — Batch F: 16 chapters + skating-show finale (2026-11-27)

**Chapters 12 → 16.** The four new chapters are **appended** after the
Catherine Final as an encore winter tour — not inserted — because saves key
stars by chapter number and `unlocked` is a plain count: appending keeps
every existing save byte-correct (a 12-chapter save keeps its stars/unlocks;
chapters 13–16 stay locked until chapter 12 is beaten again under the
existing derived unlock rule in `main.js _result`).

The 16 chapters in order: 1 Sharm Start · 2 Rink Friends · 3 Snowball Match ·
4 Slush Pool · 5 Mall of Egypt Walls · 6 Captain Snow (boss) · 7 The Big
Match · 8 Healers Rest · 9 The Two Giants · 10 The Little Swarm · 11 Ice Team
Camp · 12 Catherine Final (boss) · **13 Alexandria Corniche Rink
(حلبة كورنيش إسكندرية) · 14 Genena Mall Rink (حلبة مول جنينة — Cairo's real
Nasr City rink) · 15 Catherine Champions Cup (كأس أبطال كاترين, boss) ·
16 Sharm Skating Show (عرض شرم للتزلج)**.

Each new chapter differs in the fields the sim consumes, along the 9–12
curve: ch13 = brute + 2 grunts + 2 throwers + shaman with 3 crystals and a
slush pool; ch14 = twin brutes + twin throwers + grunt + shaman behind two
ice walls; ch15 = king boss rematch with twin brutes, a shaman and twin
throwers; ch16 = five light performers and a festive 4-crystal ring.

**The show finale is a real variant, not just a rename.** The sim gained a
per-level `show` field (plus optional `hpMul`/`atkMul` overrides on the
level-data helper). In a show chapter the rival skaters are fellow
performers: their charge moves launch with `attacking = false`, so they
skate friendly laps and can never hurt a hero; their HP/attack are halved
via the level multipliers. The routine is won by gently bumping every
performer out (the existing clear-the-rink win condition), stars stay
completion/HP-based, and the chapter cannot be lost. Proven by test: the
robot wins ch16 with `taken = 0` and full team HP (264/264). The level
select gives the show chapter a 🎉 icon.

**Playtime estimate:** robot turn counts are 102 turns for chapters 1–12
and 49 for 13–16 (151 total); at ≈12 s per real turn (aim + shot + rival
phase for a child) that is ≈20 min before → **≈30 min after**, matching the
master-plan target.

**Tested:** `npm test` 19/19 (was 16): robot test extended to all 16
chapters and now asserts 16/16 wins; new regression tests pin
`LEVELS.length === 16`, the encore-tour/show structure, the unlock chain
across all 16, 12-chapter save migration, and the show's zero-damage rule;
the Phase 2D anchor test still pins the original 12 names/layouts verbatim.
Build green, game.js 138.6 KB. Click-flow verify (phase2e_verify) PASS at
3 sizes, 0 page errors — frames show the chapter-1 match HUD (Lulu & team
cards, Gala Spirit bar, "Your turn!") over the painted festival rink.
A scripted first→last playthrough from a fresh save (derived unlock rule)
won all 16 chapters in order and reached/won the show finale.

**Not tested:** on a real device; the chapter-select grid with all 16
buttons was not in the saved verify frames (menu text was verified by the
harness). No new voices or images were generated.

## Certification Sweep B (2026-11-28)

**Level inventory** — 16 chapters (bosses at 6/12/15, show finale 16):

| # | chapter | grade |
|---|---|---|
| 1 | Sharm Start | sea blue |
| 2 | Rink Friends | rose |
| 3 | Snowball Match | mint |
| 4 | Slush Pool | pool blue |
| 5 | Mall of Egypt Walls | gold |
| 6 | Captain Snow (boss) | indigo |
| 7 | The Big Match | ember |
| 8 | Healers Rest | healer green |
| 9 | The Two Giants | violet |
| 10 | The Little Swarm | orange |
| 11 | Ice Team Camp | deep teal |
| 12 | Catherine Final (boss) | royal indigo |
| 13 | Alexandria Corniche Rink | corniche teal |
| 14 | Genena Mall Rink | mall pink |
| 15 | Catherine Champions Cup (boss) | cup gold |
| 16 | Sharm Skating Show | sunset |

**Cycle 1 (audit) — ❌ found:** one painted festival backdrop + one
fixed rink scene for all 16 chapters. **Fix (46875197):**
`CHAPTER_GRADES` — per-chapter tint wash over the margins, a bunting
garland in the chapter's colours, and the crowd dressed in them.
Test pins 16 distinct tints + buntings.

**Test-suite note:** the npm suite was twice cut at ~113 s by 120 s
exec caps and looked like a hang; run uncapped it passes **20/20**
(the bounded-search robot wins all 16 levels; robot test 22.8 min of
starved wall time vs 6.1 s CPU in an 82 s IR_LEVEL=1 pass — pure VM
contention, not a defect).

**Cycle 2 (browser):** first attempt INVALID — the driver's
level-select regex missed the real «المراحل» label (fresh Play entry
was proven: mode play, level 1, turn 1). **Cycle 2b** (fixed config,
~/workspace/audit/cert_b/ice_rink/cycle2b/): CLEAN — fresh Play, all
16 chapters really clicked with correct level probes (1–16), old
12-chapter save preserved, garbage save clamped, 0 page errors.
Eyeball: chapter 13's margins are corniche-teal with a teal/yellow
bunting garland across the top — the grade reads clearly in play.

**Cycle 3 (browser, ~/workspace/audit/cert_b/ice_rink/cycle3/):**
CLEAN — 0 errors; 16/16 chapters clicked again.

**Verdict: CERTIFIED** — two consecutive clean rounds (cycles 2b–3),
minimum 3 cycles met.

**Perf:** canvas 2D; rAF under 4× throttle mean 343 ms over 60
frames — environment floor, not device evidence.

**Add-to-instinct candidates:** none new found.

**غير مؤكد (unverified):** real device/WebView, audio by ear.

## G5 Free-Dev — real scenery for all 16 chapters + living snowfall (2026-11-29)

**Why this game:** Sweep B's #5 weakest feel — "the grade is a tint +
bunting, not a place; chapters want real scenery." The certification
fix had given every chapter a colour; none of them had their *place*.

**What changed (main.js only — sim.js, chapter tables, grades and
saves untouched):**
- **`_scenery(g, GR)` in the cached background** (zero per-frame cost):
  each chapter's place drawn as silhouettes in the top margin — a focal
  landmark above the rink's left corner (moved off-centre after the
  first frames showed the chapter pill hiding mid-screen focals) plus
  flanking elements: Sharm sea + sun + palms (1), mountains + snowman
  (2, 3), pool sea + umbrella (4), **Mall of Egypt facade** (5),
  floodlights for the boss/match chapters (6, 7, 12, 15), Healers'
  cabin (8), giant pines (9), forest + tent (10), camp tents +
  campfire (11), trophies for the Catherine finals (12, small; 15,
  big), **Alexandria lighthouse + corniche palms** (13), Genena Mall
  facade (14), and the Sharm show's sunset + stage beams (16). The
  Sweep B tint/bunting/crowd grade still separates chapters that share
  a scenery family.
- **Ambient snowfall:** capped at 42 recycled flakes drifting over the
  rink during play (no gravity, soft alpha) — the living-world layer.

**Tested:**
- `npm test` **24/24** (20 certified + 4 new scenery/snowfall pins).
  The full suite ran on the build before the focal-placement fix; that
  fix touches only main.js scenery coordinates, and the juice pins
  were re-run green (4/4) after it. Build green, game.js 149.6 KB.
- Browser (SwiftShader, ~/workspace/audit/g5/ice_rink/): real clicks
  menu → chapter grid → ch1; **3 slingshot shots fired with real
  pointer drags** (turn advanced 1 → 4 through real play); snowfall
  counted live (10 flakes at entry, capped at 42 in play); rich-save
  visits to ch5/ch13/ch16 in play; frames at 844×390 / 1024×768 /
  1366×1024 + portrait; the Alexandria lighthouse, corniche palms and
  sea band verified in frames (v2 frame after the focal fix); 0 page
  errors.
- Perf: rAF under 4× CPU throttle averaged 116.4 ms/frame in this VM
  (Sweep B recorded 343 ms for the same probe — SwiftShader floors,
  not device evidence). Scenery is painted once into the cached bg;
  snowfall is ≤42 tiny arcs.

**Honest notes / غير مؤكد:** the harness's blind shots did not win
ch1 (turns advanced, nobody died) — chapter wins remain proven by the
sim robot suite (16/16, unchanged). Scenery frames were individually
verified for ch1, ch5 (entered), ch13 and ch16 (entered); the other
chapters' scenery shares the same painters and is pinned by tests.
Real device/WebView غير مؤكد.
