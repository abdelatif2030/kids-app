
---

## Phase 2D — Egypt anchor: «عين كليوباترا / Cleopatra's Spring» (2026-11-27)

**What changed (name only):** the title «ينابيع القرية / Hot Spring
Village» → **«عين كليوباترا / Cleopatra's Spring»** — the village
spring is now Siwa's famous spring, where legend says Cleopatra
bathed. The ginger-slice warming loop, guests, lanterns and saves are
untouched.

**Tested:** `npm test` 12/12 (+1 anchor test); build green; click-flow:
menu title via the harness; gameplay confirmed with a single-click
check — spring HUD with guest/lantern counters and the first frozen
guest arriving, 0 page errors; menu frames at 3 sizes.

**Not done (Batch F):** a Siwa palm-grove dressing pass and a second
spring (Ain Sokhna) are not built. Not tested on a real device.

## Phase 2G — Second site: «بير سيجم / Bir Sigam» (2026-11-27)

**What changed:** the game is now site-parameterised (`SITES` in
`sim.js`), following the space_store Moon-chapter pattern. Site 1 is
Cleopatra's Spring exactly as before — `SITES.cleopatra` references the
original exported constants, and a freeze test pins the upgrade
ids/order/costs/spots, `LANTERN_AT`, mill spots and teahouse. Site 2 is
**Bir Sigam**, Bahariya's famous hot spring, appended only: the same
layout mirrored left↔right on the same field, the same eight upgrade
effects in the same order with costs continuing to rise
(15/22/34/48/66/90/115/140 vs 12…115), a gently rising lantern curve
(10 lanterns at 3…66 warmed guests instead of 2…56), slightly busier
guest arrivals, and more bears among the guests. No new mechanics, no
timers, no lives — progress is completion/collection only, as before.

**Unlock & saves:** Bir Sigam unlocks once Cleopatra's Spring has been
warmed once. `normalizeSave` gained per-site fields
(`finishedCleopatra`, `finishedBir`, `bestTimeBir`, `birUnlocked`,
`site`) with safe defaults: old saves migrate with all past finishes
counted as Cleopatra's (the only site that existed), so Bir Sigam is
newly available and site 1 is never "incomplete again"; a save claiming
Bir Sigam before any Cleopatra finish is forced back to site 1. The
shared `finished` counter is kept as the sum of both sites. The menu
shows both sites (Bir with 🔒 + a reason line while locked); finishing
Cleopatra for the first time offers a «لبير سيجم» button on the result
card. Per-site best times are kept separately.

**Look (code-drawn only, no art files touched):** Bir Sigam is a desert
site — warm sand ground and paths, sandstone plateau instead of snowy
peaks (no snow caps), palm trees with date clusters instead of pines,
sandstone rocks, golden dust motes drifting up instead of snowfall, a
warm dusk tint, and the spring water runs mineral green instead of
turquoise. Cleopatra's Spring rendering is unchanged.

**Playtime (honest, robot method):** the existing robot-caretaker test
driver plays each site to completion in the sim (near-optimal, no
hesitation); child playtime is modelled at ≈3× robot time (a young
child walks manually, backtracks, watches guests thaw), with ≈2.2× as
the fast end. Before: Cleopatra only, robot 258 s → ≈13 min. After:
Cleopatra robot 258 s (identical) + Bir Sigam robot 295 s = 553 s
robot → **≈28 min total at ×3 (≈20 min at ×2.2)**, just under the
master plan's ≈30 min for the two sites — stated plainly, not padded.
Both sites stay open for free play after completion.

**Tests:** `npm test` 16/16 (was 12/12): +4 — (1) freeze of Cleopatra
content; (2) Bir append-only shape (mirrored spots, ascending costs,
rising lantern curve, Bir village driven by the Bir curve); (3) old-save
migration / lock coercion / round-trip; (4) scripted first→last
campaign proof (robot warms Cleopatra → save migrates → Bir unlocks →
robot warms Bir Sigam → round-trip keeps both finishes).

**Build/verify:** `npm run build` green, game.js 133.8 KB (was 128 KB,
≤200 KB respected). `node phase2g_verify.mjs hot_spring` → PASS, 0 page
errors, frames eyeballed at 844×390 / 1024×768 / 1366×1024. Seeded
capture (old-style rich save → menu → Bir Sigam button → Play): menu
shows Bir unlocked, in-game `site === 'bir'`, desert dressing and
mirrored mill/teahouse confirmed at all 3 sizes, 0 page errors. Shots:
`~/workspace/projects/audit/shots_phase2g/hot_spring_bir_*.png` and
`hot_spring_menu_unlocked_1024x768.png`.

**Not done / not tested:** no real-device run; the Bir result-card
«to Bir» flow is covered by sim/save tests and the seeded menu capture,
not by a full in-browser robot playthrough of both sites back to back.
No new voice lines were recorded; two optional Bir lines are listed in
the Phase 2G log fragment's Add-to-instinct table.


---


---

# Certification Sweep C — hot_spring (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/hot_spring/<cycle>/.
npm test at sweep start: 16/16 green.

## Inventory — the 2 sites (the game's "levels": two springs, one village scene each)

| # | Site | world | lantern stages (guests served) | upgrades | Background |
|---|---|---|---|---|---|
| 1 | Cleopatra's Spring (Siwa) | desert oasis, palms | 2, 4, 7, 11, 16, 22, 29, 37, 46, 56 | 8 (teahouse 12 → seats2 115) | warm desert day |
| 2 | Bir Sigam | snow (unlocks after finishing Cleopatra once) | 3, 6, 10, 15, 21, 28, 36, 45, 55, 66 | 8 (teahouse 15 → …) | snowy, clearly distinct |

The two sites are genuinely different worlds (desert vs snow dressing, own
upgrade ladders, own lantern curves, own best times). Inside a site the scene
evolves as guests are served (lanterns light at the stage counts, guests thaw)
— progression dressing in one scene, the game's design. Stars are not used;
finishing a site is the completion record (finished / finishedCleopatra /
finishedBir), no timers or fail states (a site's "best time" is a record, not
a countdown).

## ❌ found

None in the game. One ❌ in the sweep's own harness, caught and fixed during
Cycle 1: the special driver's Play-button regex ('العب|Play') did not match
the panel's actual start button («يلا نبدأ»), so the first pass framed the
site-select panel twice and reported a hollow "2/2 ok". The identical
fingerprints and the panel photos exposed it; that pass is archived as
hot_spring/c1_panel_only, the regex was fixed, and Cycle 1 was rerun.

## Cycle evidence

**Cycles 1–3 (shipped bundle, unchanged): three consecutive clean cycles,
2/2 sites entered in-play in each, zero errors in every cycle.** Cycle 1:
Cleopatra entered via the panel's real «يلا نبدأ» click (played: يلا نبدأ),
Bir Sigam framed in-play (its frame carries the game's pause overlay —
the driver's crBack opens pause in this game; the snow world behind it is
unmistakable: snow-covered mill, snowfall, icy path, steaming pool).
Fingerprints stable across cycles (in-page canvas samples): Cleopatra
[173–175, 187–188, 208–210] top band, Bir [174–175, 187–188, 210] — the
two scenes are both blue-dominant, so the frames, not the averages, carry
the distinction (desert palms/spring vs snow). Perf at Cleopatra
(rAF under SwiftShader, environment floors): unthrottled avg 61.6–163.5
ms/frame across cycles, 4×-throttled avg 204–417 ms/frame. Old pre-2G
save (no Bir fields at all): boots with zero errors in every cycle.
Fresh save: first-touch «يلا نبدأ» starts a run, audio context running,
zero errors.

**CERTIFICATION VERDICT: PASS** — no source change was needed; the game
met the gate as shipped (two consecutive clean cycles, three run).

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device.
- Late-stage lantern scenes (46–66 guests served) are evidenced from the sim
  tests + the served-count dressing code, not from a full hand-played site per
  cycle.
