# Certification Sweep B — Phase-2E games (Games Director Protocol)

Scope: the 11 Phase-2E games — dune_titans, ocean_defense, nutmeg_rush,
hero_tower, gummy_squad, cloud_dash, sweet_tray, ice_rink, card_battle,
sky_capy, jungle_adventure. Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md.
Pass = two consecutive clean rounds, minimum 3 cycles; every level a
DIFFERENT clear background (two sharing one = ❌); real-click play;
frames of every level at 1024×768 plus level 1 at 844×390 / 1366×1024 /
portrait; save migration + garbage-save safety; npm test green.

Environment note (honest): the VM ran at load 15–52 all day (13 parallel
tracks on ~1.5 shared CPUs). Headless rAF numbers are environment floors,
never device evidence; the portable perf evidence is draw calls /
triangles + click-flow + unit tests. One ocean cycle-2 run was killed
mid-run by the environment after capturing all 10 level frames; the
ice_rink npm suite (bounded-search robot, 20-min test timeout by design)
was twice cut by 120 s exec caps at ~113 s and was re-run uncapped in
the background — with IR_LEVEL=1 the full file passes 20/20 (6.1 s of
CPU in 82 s of wall time: pure starvation, not a defect).

## Cycle 1 — static audit (code + data proof) for every game

Baselines: npm test green for 10 games (durations normal); ice_rink's
suite hung under a 120 s cap — investigated separately (see above).

Background-sameness findings (the sweep's headline):

| game | cycle-1 verdict | evidence |
|---|---|---|
| ocean_defense | ❌ | main.js used `bg_reef${(i % 7) + 1}` → levels 8/9/10 reuse plates 1/2/3 byte-identically (plates themselves mutually distinct, PIL distances 306–522) |
| sky_capy | ❌ | STOPS (sky, island) pairs: s7 (2,1) = s5, s8 (0,2) = s6 |
| card_battle | ❌ | `_bakeBg()` painted ONE fixed cosmic arena for all 8 duels + free play |
| gummy_squad | ❌ | `_three()` built ONE sky/fog/floor for all 10 stages |
| hero_tower | ❌ | paintSky/drawRoom keyed on THEME only → ch4 = ch1 (castle), ch5 = ch2 (ice), ch6 = ch3 (fire) |
| jungle_adventure | ❌ | only 4 backdrop themes for 12 levels; the painted sky was even picked at random per theme |
| ice_rink | ❌ | one painted `bg_festival` + one fixed rink scene for all 16 chapters |
| nutmeg_rush | ❌ | one night-stadium scene (bg/fog 0x070d26) for all 12 levels / 4 venues |
| sweet_tray | ❌ | 4 chapter board scenes for 36 levels → 9 levels share a scene exactly |
| dune_titans | ✅ structurally | 6 legs = 6 md5-distinct pano files; sunset only in the finale |
| cloud_dash | ✅ structurally | 10 pairwise-distinct PALETTES (unit-tested in 2E); tint-distinct looks |

## Fixes committed (each: sim data + view wiring + regression test + build)

- ocean_defense `247750aa` — southern-reef backdrop variants for levels
  8–10 painted on canvas copies of the owner's plates (plates untouched).
- ocean_defense `4eab1d18` — round-2 finding: cycle-2 frame diffs proved
  the plate is ~invisible in play (plate-vs-plate frame difference was
  noise-level; the corridor fills the screen). The VISIBLE background is
  fog + sand: `reefBackdrop()` now returns a distinct fog colour and
  sand tint per reef. Suite 20/20.
- sky_capy `b5496407` — Cairo → (sky 1, island 2), Alexandria → (0, 1);
  all 8 stop pairs distinct. Suite 15/15.
- card_battle `02fabf5c` + `3df5c961` — ARENA_THEMES: 8 per-duel arena
  palettes rebaked in start(duel); free play keeps the classic arena.
  Suite 19/19.
- gummy_squad `9f11cfb5` — STAGE_SKIES: 10 per-stage sky/fog/floor/light
  palettes, repainted on menu preview + run start. Suite 22/22.
- hero_tower `e917c1a7` — paintSky/drawRoom take the chapter's place:
  Nubia dunes + palms, Shali oasis, Philae island temple, room tints +
  pennants. Suite 29/29.
- jungle_adventure `2f91f35b` — Backdrop(theme, variant): every layer
  re-seeded per level, sun travels, painted sky alternates
  deterministically, tint wash per variant. Suite 35/35.
- nutmeg_rush `320bc726` — VENUE_LOOKS: Hara dusk / School blue night /
  Club green night / Stadium grand night (sky, fog, light, crowd).
  Suite 25/25.
- sweet_tray `9ffda946` — per-level board dressing variant (level % 9):
  table tints, rotated bunting/jar colours, shifted seeds, travelling
  picnic sun, shifted gingham/awning. Suite 18/18.
- ice_rink — CHAPTER_GRADES: 16 per-chapter tint + bunting + crowd
  colours (commit lands with the uncapped suite result).

## Browser rounds

Round A (first full post-fix pass per game, serialised Chromium,
drivers in ~/tools/recorder/cert_b_*.mjs, evidence in
~/workspace/audit/cert_b/<game>/): results appended per game below and
in each docs/REVIEW_<game>.md «Certification Sweep B» section.

### Round A results (as they land)

- **ocean_defense cycle 3**: all 10 levels + fresh/pause/sizes frames
  captured (~/workspace/audit/cert_b/ocean_defense/cycle3/); the driver
  died at the perf step on a closed CDP session (environment) before
  writing report.json — perf + save-migration states still owed.
  Mood evidence measured from the frames: horizon-zone means L1
  (163,195,199), L3 (148,172,190), L8 (178,199,156), L9 (167,160,185),
  L10 (144,180,167) — clearly distinct (pre-fix plate diffs were ≤5).
- **sky_capy cycle 2: CLEAN** — 0 errors; all 8 stops in play with the
  fixed (sky, island) pairs; frames eyeballed (stop 5 laundry islands
  vs stop 7 hill islands). REVIEW section written (16d10776).
- **card_battle cycle 2: ❌ caught by frames** — all duels showed the
  classic arena; root cause `_proj()` rebaking without the duel on
  resize. Fixed in 53d53f0b. REVIEW section written (ab0832d8).
- **gummy_squad cycle 2: driver crashed** — 60 s navigation timeout at
  page load (environment); no frames. Retry owed in Round B.

<!-- ROUND RESULTS APPENDED AS THEY LAND -->
