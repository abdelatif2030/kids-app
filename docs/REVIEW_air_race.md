# Review: «سباق الطيارات» Air Race — Phase 2B (Batch B2)

## What was reviewed
Audit card (racing_action.md): five courses named for Cairo/Alexandria landmarks flew
over 'lagoon', 'glacier' and 'sunset' worlds — snow and ice palettes under Cairo
landmarks — and the panoramas loaded by a positional cycle. On inspection the five
paintings are in fact place-true and in course order (viewed all five): pano1 = Cairo
Airport with the pyramids, pano2 = the New Capital's Iconic Tower, pano3 = Alexandria
Library + Qaitbay, pano4 = Montaza Palace, pano5 = the Baron Palace at sunset. The real
mismatch was the 3D worlds beneath them.

## Changed (game_src/air_race)
- `src/sim.js`: every course now carries an explicit `pano` field (loaded by name, not
  by cycle position), and worlds were re-matched to each painting's place and light:
  Cairo Airport lagoon → sunset (golden-hour painting), New Capital glacier → desert
  (new world), Alex Library sunset → lagoon (midday sea painting), Montaza lagoon
  (unchanged), Baron Palace glacier → sunset (sunset painting). No course flies over
  ice any more — no Egyptian landmark here is icy.
- `src/main.js`: FOG gains `desert` (warm haze); the desert ground is sand-coloured
  with a sandy hemisphere bounce; the pano loads from `course.pano`.
- `src/models.js`: RING_COLORS gains a desert entry (required — rings index by world).

## Tests & playtest evidence
- New regression test: every course names an existing pano file, no course is a
  glacier, and the three re-matched worlds are as designed. `npm test` 8/8; build ok.
- Real click-flow harness (phase2b_verify.mjs): clicked the New Capital course button —
  scene fog is the desert haze (f2ddb0) and pano2 is loaded and visible; Baron Palace
  loads pano5. Zero page errors. Frames at 3 sizes in
  ~/workspace/projects/audit/shots_phase2b/ — the New Capital frame shows sand and
  green oasis islands, no snow.

## Honest gaps
- The 'glacier' world code remains (unused by any course now) as the mountain-pass
  scenery set; removing it would be a bigger change than this data fix.
- Courses are still ~1.5 min with no championship structure (audit point) — length
  work belongs to the identity/length batches, not B2.

---

## Phase 2D — Egypt anchor: «جولة النيل الجوية / Nile Air Tour» (2026-11-27)

**What changed (name only):** the title «سباق الطيارات / Plane Race» →
**«جولة النيل الجوية / Nile Air Tour»**. The five courses were already
Egyptian landmarks with truthfully matched panoramas (Phase 2B):
Cairo Airport → New Capital → Alex Library → Montaza Palace → Baron
Palace. Courses, laps, rings and saves untouched.

**Tested:** `npm test` 9/9 (+1 anchor test); build green; real
click-flow verify PASS — course menu with the new title, race HUD with
lap/ring counters and the steer hint, frames at 3 sizes, 0 page
errors.

**Not done (Batch F):** a Luxor/Aswan southern leg is not built. Not
tested on a real device.

---

## Phase 2G — southern leg + postcards (2026-11-27)

**Southern leg (append-only):** four new courses appended after Baron Palace, taking the
tour south in its own geography: **06 «معابد الأقصر / Luxor Temples»** (desert, temple
canyon), **07 «أسوان والنيل / Aswan & the Nile»** (lagoon — river islands and felucca-blue
water), **08 «أبو سمبل / Abu Simbel»** (sunset over Lake Nasser, canyon), **09 «الغردقة
والبحر الأحمر / Hurghada & the Red Sea»** (lagoon finale, the longest course in the game).
Courses 1–5 are byte-identical data (freeze test); ids/order never renumbered; rings grow
gently 33→34→35→36 and every new course uses only the existing mechanics (rings, bridges,
pillars, arches, canyon). New courses reuse a shipped same-world panorama via the existing
`pano` field (the Phase 2F pattern — no image files added or touched); a bespoke painting
per southern stop can replace each with a one-line change.

**Postcards:** a menu-reachable album («✉️ بطاقات الجولة / Tour postcards», with an n/9
counter on the menu button). One postcard per stop, derived purely from the existing save
by the new pure `postcards(save)` in `src/sim.js` — **no new persistence**. A card is earned
by finishing its race (a star in the save; stars are completion-only here, never speed).
Earned cards show the stop's own panorama painting, name, stars and a true one-line fact
(ar+en, added as a `fact` field on every course). Locked cards are grayscale silhouettes
(«؟؟؟») and `postcards()` does not even hand out their fact. Finishing a stop for the first
time adds a «بطاقة جديدة وصلت» line to the results card. All new text is display-only via
the existing i18n — no new voice lines.

**Playtime (method: the game's own sim, seed 11 — robot-pilot finish times and
never-steer-child finish times, summed over the campaign):** before 5 courses: pilot
414.9 s, child 502.2 s. After 9 courses: pilot **811.6 s**, child **976.3 s** (≈ +95%).
Labelled child model (never-steer total × 1.25 for pauses/replays/looking around):
≈ 10.5 min → **≈ 20 min** for one full tour pass, before replays for stars/postcards.

**Tests:** `npm test` **14/14** (was 9/9). New pins: freeze of courses 1–5 field-for-field,
sequential append-only ids 1–9, unlock chain to the end of the leg, old-save migration
(a finished pre-2G save keeps stars/best/muted exactly, opens course 6, and shows its five
earned postcards), postcard lock/unlock derivation (fresh save leaks no fact), and a
scripted first→last campaign proof (pilot flies all 9 in order under the game's own
progression rule and collects every postcard). The pre-existing pilot/child tests now also
cover the four new courses (pilot wins all 9 with 0 bumps; a child who never steers still
finishes all 9). Two old expectations were updated for the longer tour only: `unlocked: 9`
is now a valid save value (the damaged-save test uses 42), and the 2D anchor test slices
the first five course names. Build green; built `game.js` **148,250 B** (was 139,208 B).

**Verify:** `node phase2g_verify.mjs air_race` → **PASS, 0 page errors** (real menu
clicks, race HUD live at 844×390 / 1024×768 / 1366×1024). Own seeded captures
(`phase2g_air_race_album.mjs`): fresh album = 9 silhouette secrets; seeded save (stops
1–6 finished) = 6 open postcards with facts/stars + 3 secrets; the Hurghada finale
entered by a real menu click with the race running. Frames in
~/workspace/projects/audit/shots_phase2g/.

**Honest gaps:** not played on a real device; the southern stops fly over reused
same-world panoramas (2F precedent), not bespoke Luxor/Aswan/Abu Simbel/Hurghada
paintings; the full 9-race campaign was proven by the sim robot and spot-entered in the
browser, not played end-to-end by hand; EN album strings verified via the shared i18n
table, screenshotted in AR only.


---


---

# Certification Sweep C — air_race (2026-11-28)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Frames: ~/workspace/audit/cert_c/air_race/<cycle>/.
npm test at sweep start: 14/14 green; after the fix: 16/16 (test/backdrop.test.js added).

## Inventory — all 9 courses

| # | Course (AR / EN) | world | pano | rings | golden | course radius (rx×rz) | Background (before sweep) |
|---|---|---|---|---|---|---|---|
| 1 | مطار القاهرة / Cairo Airport | sunset | 1 | 26 | 4 | 380×300 | sunset sky/fog/sea + pano1 |
| 2 | العاصمة الجديدة / New Capital | desert | 2 | 28 | 4 | 420×330 | desert sky/fog/sand + pano2 |
| 3 | مكتبة إسكندرية / Alex Library | lagoon | 3 | 30 | 5 | 400×340 | lagoon sky/fog/sea + pano3 |
| 4 | قصر المنتزه / Montaza Palace | lagoon | 4 | 30 | 5 | 440×340 | lagoon (same as 3) + pano4 |
| 5 | قصر البارون / Baron Palace | sunset | 5 | 32 | 5 | 460×360 | sunset (same as 1) + pano5 |
| 6 | معابد الأقصر / Luxor Temples | desert | 2 | 33 | 5 | 470×350 | desert (same as 2) + pano2 |
| 7 | أسوان والنيل / Aswan & the Nile | lagoon | 4 | 34 | 5 | 480×365 | lagoon (same as 3/4) + pano4 |
| 8 | أبو سمبل / Abu Simbel | sunset | 5 | 35 | 6 | 495×375 | sunset (same as 1/5) + pano5 |
| 9 | الغردقة والبحر الأحمر / Hurghada & the Red Sea | lagoon | 3 | 36 | 6 | 515×395 | lagoon (same as 3/4/7) + pano3 |

Courses differ in layout (radius grows, ring counts rise, obstacle mixes per course in
sim.js) and laps are 2 everywhere. The unlock chain and star rules are completion-based
(rings + placement, no fail timer — the 3.2s `count` in sim.js is the start countdown).

## ❌ found in Cycle 1 and fixed

1. **Sky, fog and ground were keyed by WORLD only, and four courses reuse another
   course's panorama painting** — courses 3/4/7/9 were the same lagoon, 2/6 the same
   desert, 1/5/8 the same sunset; 6/7/8/9 additionally fly over the exact paintings of
   2/4/5/3. Near-identical backgrounds = ❌ under the certification rule (the P2G
   review's own "honest gaps" already admitted the reused panoramas).
   **Fix (code-only grade, the owner's paintings untouched):** a `COURSE_LOOK` table
   in game_src/air_race/src/main.js gives every course its own fog colour, sky tint
   (multiplies the vertex-colour sky), panorama tint and ground tint — Luxor flies at
   golden hour, Aswan at green Nile dawn, Abu Simbel at violet dusk, Hurghada in vivid
   azure. test/backdrop.test.js pins all 9 tuples distinct, every reused pano graded
   away from its donor, and every same-world pair distinct.
2. (perf observation, not a ❌) Renderer info at course 6 across the sweep's
   samples: draw-call reads varied 32–168 by sampling point, triangles stable
   at ~545–633k — the heaviest scene of the ten games (panorama cylinder, sky
   sphere, ground disc). Triangle reduction is free-development work; headless
   fps on this VM is an environment floor (SwiftShader + contention), so the
   portable evidence is the geometry counts + the click-flow completing clean.

## Cycle evidence

**Cycle 1 (shipped bundle): complete, 9/9 ok, zero game errors in the
final records** — the hardest cycle of the sweep to land (the heaviest
scene on a melting VM: repeated reboots, OOM kills and CDP timeouts
across many resume passes; courses 1–4 framed at all four sizes, 5–9
completed in lean mode at 1024×768 and framed in full in Cycles 2–3).
Sky fingerprints confirm the world-sharing: sunset pair L05 [175,135,186]
≈ L08 [171,136,191]; lagoon courses 3/4/7/9 one blue family
([148–174, 187–198, 208–214]); desert pair in one family. Sections:
perf (course 6) 168 calls / 554,992 triangles at the perf-block read;
old save boots zero-error with mixed stars and a recorded lap time
(١:٢٨.٤٠); fresh save clicks «▶ يلا نطير!» into a live race.

**Cycles 2–3 (fixed bundle): both complete, 9/9 ok, ZERO errors in each
— the sweep's cleanest WebGL cycles.** Changed courses framed at all
four sizes. Fingerprint deltas (top band): course 5 deep-gold
[175,135,186] → [174,120,157], course 8 violet dusk [171,136,191] →
[167,115,191], course 9 vivid azure [174,198,214] → [150,190,213];
courses 1 and 3 (stock by design) identical. Because the lagoon/desert
grades are subtle in band averages, they were verified at the scene
level with a live probe (window.AirRace.last): course 3 reads stock
(fog #bfe6fa, tints #ffffff), course 4 reads fog **#a8ecd8** / skyTint
**#d8fff2** / panoTint **#eafffa**, course 9 reads fog **#9adcf8** /
skyTint **#c0e8ff** / panoTint **#d8f4ff** — each exactly its
COURSE_LOOK row. Cycle 3 sections clean again (old save zero errors,
fresh start live; perf read 53 calls / 544,092 triangles).

**CERTIFICATION VERDICT: PASS** — ❌ found in C1, fixed, two consecutive
clean cycles (C2, C3) on the fixed bundle.

## Voice candidates for Instinct (not yet requested)

None. Every VoiceCoach event this game calls has recorded clips on disk in both
languages — verified file-by-file against the game's CLIPS table
(event × variant × {ar, en}) during this sweep; no add-to-instinct request is
needed for this game.

## غير مؤكد

- Not played on a real device; touch steering feel is the owner's call.
- The four southern courses still fly over graded reuses of earlier paintings, not
  bespoke Luxor/Aswan/Abu Simbel/Hurghada paintings (a new-painting decision for the
  owner, same as after Phase 2F).
