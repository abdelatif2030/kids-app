# Review: Sky Jumper («النطاط»)

An original Doodle-Jump-like climber (notebook paper, green creature, platforms, springs, jetpack/propeller, silly monsters). 2D canvas, art and sound in code.

## 2026-11-20: generated pictures (AI Horde)
- Added `assets/games/sky_jumper/art/`: `hero.webp` (lime creature with pink ears, cut out, faces right, drawn centred on the old body position and wrapped at both edges like before) and `monster.webp` (purple bat-winged blob). About 40 KB. Loaded optionally with `cozy_kit/art.js`; if a file is missing the old code drawing is used. Gameplay, hitboxes and sim unchanged.
- Hooks exist for `platform_grass`, `jetpack`, `propeller` but no good picture came out (the free generator ignored the white background or the safety filter blocked them), so platforms, springs and power-ups stay code-drawn.
- Cut-outs were made with a border flood-fill that tolerates a flat coloured background (`tools/process_art.py` only handles white backgrounds).
- Checked in headless Chrome (430x800): menu and real play (drag steering) show the hero clearly on the notebook grid, correct size vs platforms, no console errors (font 404 only because of the test server root), 61 fps in the headless renderer. The monster was not seen in the play run (none appeared), only checked as a cut-out picture. `npm test` 4 pass.

---

## Phase 1 fix review — Moss, 2026-11-27 (commit 34edaa60)

**What was wrong.** The renderer had art hooks for platform_grass / jetpack / propeller, but `loadArt` was only ever called with ['hero', 'monster'] — and no jetpack/propeller/platform files exist in the game's art folder anyway — so power-ups ALWAYS fell back to 🚀/🚁 emoji text, and the flying state drew 🔥/🚁 emoji over the hero.

**What changed and why.** `loadArt` now requests all five names, so if the owner ever ships art/jetpack.webp or art/propeller.webp the pictures win automatically. The fallback is a code-drawn painter, `_item()`, in the game's own cartoon style (twin-tank jetpack with flickering exhaust flames; propeller hat with a spinning-pulsing blade), used both for world pickups and on the creature while flying (jetpack on its back, propeller above its head). No emoji remains in the render path.

**Tested.** npm test 4/4. Browser frames eyeballed at 844×390, 1024×768 and 1366×1024 (~/workspace/projects/audit/shots_phase1/): both pickups read instantly and match the game's style, nothing off-screen, HUD intact; a flying frame shows the jetpack worn on the creature's back; zero page errors at all three sizes. fps 41.2 rAF under CDP 4× CPU throttling, headless SwiftShader — a software-GL lower bound, not a device measurement.

**Not verified.** No real-device test. The menu-card/hero mismatch noted in the fleet audit (the card shows a different hero than the in-game art) is a Phase-2 identity item, not touched here. Hidden-tab behaviour: the shell suspends sound on visibilitychange and rAF stops in hidden tabs with dt clamped to 0.05 s, so a hidden tab cannot fast-forward the climb — established by code reading, not a tab-switch test.

---

## Phase 2G — height zones + sky passport (Moss, 2026-11-27)

**Zones 4 → 9.** The climb always stepped its difficulty every 60 units (`level = floor(top/60)`); Phase 2G formalises the first four bands as named zones (frozen, test-pinned) and appends five new zones above 240: 🏠 Rooftop Garden «سطوح الحارة» 0 · 🪁 Kite Sky «طيارات الحارة» 60 · ☁️ Cloud Sea «بحر السحاب» 120 · 🎈 Luxor Balloons «بالونات الأقصر» 180 · 🌈 Rainbow Ridge «قوس قزح» 240 · 🌅 Nile Sunset «غروب النيل» 300 · ⭐ Sinai Stars «نجوم سيناء» 360 · 🌙 Aswan Moon «قمر أسوان» 420 · 🚀 Jumper Galaxy «مجرة النطاط» 480. Each zone has its own sky colours (blended over the band's last 12 units, no hard cut) and code-drawn dressing: birds, kites, a cloud sea, Luxor balloons, a rainbow arc, a big Nile sun, twinkling stars, a crescent moon, and a ringed planet + shooting star in the galaxy. No art files added, changed or deleted; no per-frame allocations (fixed-count deterministic dressing loops, same pattern as the existing clouds).

**Reachability fix inside the new zones only.** The uncapped gap formula outgrows the jump apex (13.5²/2·24 ≈ 3.8) from level 4 up (gaps 3.7–4.5), which would have walled the new zones. For `top ≥ 240` only, the gap is capped at 3.4 so every hop stays reachable, while move/crumble chances keep rising gently on the existing formula. Generation below 240 is byte-identical (freeze test: seed-3 platform snapshot + 88 platforms below 240).

**Sky passport «جواز سفر السما»** (ocean_defense album pattern): menu-reachable, one stamp per zone, earned by *reaching* the zone. `passportEntries(save)` derives everything from the existing save's `best` (score = height × 10) — **no new persistence**, so old saves migrate for free (a legacy best of 2500 shows 5 stamps). Locked zones are grey unstamped outlines (🔒 + the height still to reach); stamped zones show their icon in a dashed stamp circle + «اتختم! ✓». In play, a HUD pill shows the current zone and a banner + voice 'win' celebrate each new zone (the sim emits one `zone` event per zone entered). The game-over card shows the stamp count and links to the passport.

**Playtime (honest, method stated).** Perfect-play climb time = sum of real bounce-cycle times over the generated platform chain, median of seeds 4/5/7/11: to the top of the old zones (240) **75.1 s** → to the end of the top zone (540) **140.5 s**. Child model ×3 (missed hops and retries; a sticky-arc robot free-climbed seed 7 to 120 in 31.5 s, corroborating the pace): **≈3.8 min → ≈7.0 min for one full climb**. The climb roughly doubles; the game stays endless past the galaxy, and the passport gives the replay a goal. No larger figure is claimed.

**Tests / verify.** `npm test` **8/8** (was 4, +4): zone freeze + generation snapshot + above-240 gap cap; zoneAt boundaries + free-climbing robot entering kites→clouds in order; passport derivation (fresh/partial/full/damaged) + old-save migration; scripted platform chain (154 hops, real landing/bounce physics per hop) from the first zone to the galaxy with zone events exactly in order and a complete passport. `npm run build` green — **game.js 54.0 KB** (was ~45 KB, ≤200 KB kept). `phase2g_verify.mjs sky_jumper` → **PASS, 0 page errors**; frames eyeballed at 844×390 / 1024×768 / 1366×1024 plus seeded captures (passport fresh 9/9 locked, seeded best-2500 → 5 stamped/4 locked; rainbow/sunset/moon/galaxy in-play frames with HUD zone pill + banner) in `~/workspace/projects/audit/shots_phase2g/`.

**Kind rules.** Nothing about falling changed (a fall still just ends the run kindly, best kept); no timers, no lives; stamps are for reaching/collection only.

**Not verified.** Real device/WebView; a human child's full climb to the galaxy (robot + scripted chain only); English passport rendering screenshotted (Arabic was; en strings go through the same i18n path).

**Owner questions.** (1) Zone names/art: the five new zones reuse code-drawn dressing only — want dedicated art plates for any of them? (2) The Dart registry display name is unchanged («النطاط») — fine as-is? (3) Above-240 gap cap (3.4) makes the new zones gentler than the uncapped curve — accept, or prefer a slightly higher cap (3.6, still under the 3.8 apex)?


---


---

# Certification Sweep C — sky_jumper (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/sky_jumper/<cycle>/.
npm test at sweep start: 8/8 green.

## Inventory — the 9 height zones (the game's "levels": one endless climb)

| # | Zone | starts at | sky top → bottom | dressing |
|---|---|---|---|---|
| 1 | rooftops | 0 m | (120,200,255) → (228,246,255) | rooftops |
| 2 | kites | 60 m | (99,176,243) → (214,240,255) | kites |
| 3 | clouds | 120 m | (78,152,231) → (200,232,255) | clouds |
| 4 | balloons | 180 m | (64,132,218) → (186,222,250) | balloons |
| 5 | rainbow | 240 m | (88,140,225) → (255,214,235) | rainbow |
| 6 | sunset | 300 m | (255,140,80) → (255,205,130) | sunset |
| 7 | stars | 360 m | (38,48,110) → (110,90,170) | stars |
| 8 | moon | 420 m | (18,24,64) → (70,80,140) | moon |
| 9 | galaxy | 480 m | (8,8,32) → (48,32,96) | galaxy |

Every zone has a distinct sky gradient in the data (sim.js ZONES) AND its own
code-drawn dressing kind (_dress in main.js) — the strongest background story of
the ten games. The passport (`.sj-lv` grid) stamps each zone reached; the save
is a single best-height (deci-units) with stamps derived from it — no level cap
exists to go stale. Falling ends a run kindly (best is kept, instant restart);
no lives, no timer.

## ❌ found

None.

## Cycle evidence

**Cycles 1–3 (shipped bundle, unchanged): three consecutive clean cycles,
9/9 zones ok, zero errors in every cycle, and a save POST observed in each**
(the best-height write fires as the climb teleports through the zones —
the sweep's clearest save-write evidence). Zone fingerprints (canvas
samples, top band) match the data table and are all distinct: rooftops
[138,205,248], kites [125,188,239], clouds [95,162,234], balloons
[77,141,221], rainbow [102,145,225] with its pink base [243,212,236],
sunset fully orange [255,165,116], stars [49,57,118], moon [29,35,75],
galaxy near-black [11,10,37]. Perf (zone 1, SwiftShader floors):
unthrottled avg 43–61 ms/frame, 4×-throttled avg 122–131 ms/frame.
Old save: the passport renders 9 cards with the reached zones stamped
(«اتختم!») and 6 still locked. Fresh save: «يلا نطّ» clicked into a live
climb (height counter running), audio running, zero errors.

**CERTIFICATION VERDICT: PASS** — no source change was needed (two
consecutive clean cycles, three run).

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device; bounce feel is the owner's call.
- Zone frames are captured by teleporting the climb height through the game's
  own api after a real-click start (playing 480 m by hand per cycle is not
  feasible); the passport and the run start are real clicks.
