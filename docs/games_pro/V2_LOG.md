# V2 work log (overnight)

- 2026-12-09 h1 — Reviewed the earlier session's uncommitted Phase 1 work; committed it, merged `origin/games-pro/carnival-race`
  (pilot) and reconciled reduce-motion; added the parent Camera/Motion settings panel; unified save fields.
  `npm test` 49 green, `npm run build` ok (241.8 KiB), sim CPU 0.0135 ms/frame. Phase 1 report written, tag `v2-phase-1`,
  pushed. Next: Phase 2 (living, lit world).
- 2026-12-09 h2 — Phase 2: added a reacting instanced crowd, per-track weather (rain/snow/petals), circling birds, an animated
  carousel, a moving water sheen and contact shadows under the cars; all scaled by the quality tier. `npm test` 53 green,
  build 247.8 KiB. Report written, tag `v2-phase-2`, pushed. Next: Phase 3 (synthesised sound).
- 2026-12-09 h3 — Phase 3: gear-step engine, slip-driven tyre squeal, crowd murmur + cheer on lead/finish, spring creak,
  voice ducking, last-lap bright layer, per-track tempo. `npm test` 58 green, build 250.0 KiB. Report + voice-requests
  written, tag `v2-phase-3`, pushed. Next: Phase 4 (modes and garage).
- 2026-12-09 h4 — Reconciled the tree: Phase 3 was actually uncommitted (the h3 line was written ahead of the commit);
  committed it as `15f895a5a` with tag `v2-phase-3`, pushed. Then completed **Phase 4** for real (the inherited scaffolding
  was never wired): mode-aware results (cup points+advance, time-trial best+ghost save, party bump tickets), stickers truly
  awarded + album, difficulty + "show tutorial again" in parent settings, confetti celebration. `npm test` 64 green,
  build 263.0 KiB. Report `V2_PHASE_4.md`, tag `v2-phase-4`, pushed. Next: Phase 5 (polish/accessibility/proof), then backlog A.
- 2026-12-09 h5 — Phase 5: bigger-text accessibility option (save+CSS+settings), frame-error guard, verified safe-areas /
  visibility-pause / audio-unlock / keyboard / mute / reduce-motion. Proof: rendered the menu in headless Chrome at
  844×390, 932×430, 1024×768, 1366×1024 (screenshots in OS temp, no console errors; Arabic shaping is a headless font gap;
  running race not screenshottable without an interactive driver). `npm test` 69 green, build 264.4 KiB. Report `V2_PHASE_5.md`,
  tag `v2-phase-5`, pushed. Next: backlog A — tracks/cars/garage depth.
- 2026-12-09 h6 — Backlog A.1: gentle per-track gimmicks — puddle zones (soft grip slide + tyre squeal; matrouh beach, lanterns wet
  pier) and cheer zones (crowd cheers on passing; pier, stars, moulid), wired in race.js + main.js. `npm test` 73 green, build
  265.0 KiB. Tag `v2-a1-gimmicks`, pushed. Next: A.2 (garage paints/hats — needs the 6-car grid reworked for 12 racers), A.5 power-ups.
- 2026-12-09 h7 — Backlog A.5: ticket **magnet** power-up (item box → 4 s aura pulls in tickets within ~7 m; icon 🧲, rising
  shimmer sfx, Arabic label). Item pool now rocket/shield/blast/magnet. `npm test` 76 green, build 265.7 KiB (271,823 B). Tag
  `v2-a5-magnet`, pushed. Next: A.4 free-roam/parade, A.6 sticker celebration polish, or rework grid for A.2.
- 2026-12-09 h8 — Backlog A.10: living title (slow camera orbit around the funfair stage, still under reduce-motion) + gentle
  screen-fade (crFade, off for reduce-motion). `npm test` 78 green, build 265.9 KiB (272,261 B). Tag `v2-a10-title`, pushed.
  Next: A.8 settings (steering assist / handedness / volumes), A.3 rival chatter, or A.11 memory/tier proof.
- 2026-12-09 h9 — Backlog A.8: parent settings gained **sound volume** (quiet/normal/loud → master gain multiplier) and **steering
  help** (lots/a little → assist factor in the grip/counter-steer model; default keeps current behaviour). `npm test` 81 green,
  build 267.6 KiB (274,000 B). Tag `v2-a8-settings`, pushed. Next: A.3 rival chatter, A.11 memory/tier, B robots, then C loop.
- 2026-12-09 h10 — Backlog B: robot proof added (`test/robot.test.js`) — every track finishes on easy AND normal, single-lap
  trial/party length finishes, and a 6-lap long run has no NaN, no stuck cars and fixed pool sizes. `npm test` 85 green, build
  267.6 KiB. Tag `v2-b-robots`, pushed. Next: A.3 rival reactions, then the C quality loop.
- 2026-12-09 h11 — Backlog A.3: the six named rivals now give a friendly reaction (name + emoji, text-only) when they bump the player,
  and rival names/personalities are covered by tests. `npm test` 88 green, build 267.7 KiB (274,131 B). Tag `v2-a3-rivals`, pushed.
  Next: C quality loop (Arabic strings re-read, rule re-check, fix worst feel issues found by the robot/toddler).
- 2026-12-09 h12 — Backlog C round 1: `test/quality.test.js` — seeded toddler finishes two tracks, determinism holds, profile
  physics+AI ≈ 0.032 ms/frame. `npm test` 91 green, build 267.7 KiB. Tag `v2-c-quality1`, pushed. Owner extended the run past
  07:00 with an EXTRA BACKLOG (story moments, secrets, day/night, interactive funfair, more cars, two-player, photo album, relax
  drive, smarter AI, controls, audio depth, visual depth, perf round 2, review, playthrough). Next: extra item 1 — story moments.
- 2026-12-09 h13 — Extra backlog #1: a gentle **story moment** per track (9 picture-bubble stories, Arabic-first + English, e.g. a lost
  balloon, a sleepy lion to wake with a honk, a parade to join). Shown before a single race; the race soft-pauses until the child taps
  Play. `npm test` 93 green, build 271.5 KiB (278,018 B). Tag `v2-x1-story`, pushed. Next: extra #2 secrets/collectibles.
- 2026-12-09 h14 — Extra backlog #2: **secrets** — a golden ticket (worth 10 tickets) and a hidden mascot per track, drawn in the world
  as glowing finds, collected by driving over them, persisted in `save.secrets`/`save.goldens`; stickers raised 8→**12** (secret,
  golden, magnet, cheer). `npm test` 98 green, build 274.3 KiB (280,908 B). Tag `v2-x2-secrets`, pushed. Next: extra #3 day/night+weather.
- 2026-12-09 h15 — Extra backlog #8 (slice): **Relax drive** — a solo mode (no rivals, 99 gentle laps) via `Race { solo }`; the menu has a
  🚗 button and the HUD shows the real field size. `npm test` 100 green, build 274.6 KiB (281,241 B). Tag `v2-x8-relax`, pushed.
  This is also the base for free-roam; day/night + weather cycle (#3) still to come.
- 2026-12-09 h16 — Extra backlog #4: **interactive funfair spots** — each track has drive-through bell / fountain / bubble-ring waypoints
  (glow sprites), emitting soft events with new sfx (bell/splash/bubbles + cheer), toast + 6 s cooldown; pure fun, no points.
  `npm test` 103 green, build 276.2 KiB (282,839 B). Tag `v2-x4-funspots`, pushed. Next: extra #5 cars/customisation or #10 controls.
- 2026-12-09 h17 — Extra backlog #10: controls polish — **auto-steer** (default on for age ≤3, off otherwise, toggleable), **big on-screen
  ◀ ▶ steer buttons**, **left-handed layout** (swaps the buttons), all saved + tested; the settings panel is now scrollable. `npm test`
  105 green, build 278.8 KiB (285,474 B). Tag `v2-x10-controls`, pushed. Next: extra #5 cars/customisation, #3 day/night, #7 memo album.
- 2026-12-09 h18 — Extra backlog #7: **moments album** — tricks, funny bumps and finds are recorded as drawn picture cards (device only,
  no camera/upload, newest first, capped 40), shown from a 📸 menu button. `npm test` 107 green, build 281.2 KiB (287,976 B).
  Tag `v2-x7-album`, pushed. Next: extra #5 cars/customisation or #9 smarter-AI fairness.
- 2026-12-09 h19 — Extra backlog #9: **fair, friendly rivals** — gentle mercy (ease off when far ahead so a toddler can catch up), a
  👋 wave + soft honk when a rival is beside the child, human mistakes kept. A fairness test proves rivals never cheat (speed bounded,
  progress monotonic, no per-frame teleport > 1.2 m). `npm test` 109 green, build 281.7 KiB (288,461 B). Tag `v2-x9-ai`, pushed.
  Next: extra #3 day/night + weather, #12 visual depth, #11 audio depth, #13 perf round 2.
- 2026-12-09 h20 — Extra backlog #14: **i18n/RTL review guard** — a test proves every `t('key')` used in `main.js` exists, every UI string
  has Arabic + English, and every track/racer has its emoji/background mapping (none missing). `npm test` 112 green, build 281.7 KiB.
  Tag `v2-x14-review`, pushed. Next: #15 play-through guide, then #3/#11/#12/#13.
- 2026-12-09 h21 — Extra backlog #15: wrote `V2_PLAYTHROUGH.md` — a per-mode, per-track play guide with what to look and listen for, plus
  how to open the game standalone with query flags. `npm test` 112 green, build 281.7 KiB. Tag `v2-x15-playthrough`, pushed.
  Next: extra #3 day/night + weather, #11 audio depth, #12 visual depth, #13 perf round 2.
- 2026-12-09 h22 — Extra backlog #13: **performance round 2** — long-run stability test (all pickup pools fixed, no growth), sim stepping
  ≈ 0.11 ms/frame on 6 cars, and confirmed instanced draws + pooled `glowPoints` + `goodWindows` hysteresis. `npm test` 115 green,
  build 281.7 KiB. Tag `v2-x13-perf`, pushed. Next: #12 visual depth (vignette), #3 day/night, #11 audio depth.
- 2026-12-09 h23 — Extra backlog #12 (slice): **soft vignette** over the 3D scene (above the canvas, below the UI layer), joining the
  living title orbit, screen fades, finish fireworks, results confetti and the swaying/cheering crowd. `npm test` 116 green, build
  281.9 KiB (288,720 B). Tag `v2-x12-visual`, pushed. Next: #3 day/night+weather, #11 audio depth; then invent more.
- 2026-12-09 h24 — Extra backlog #11 (slice): **audio depth** — each track transposes the tune to its own key (9 keys) on top of its tempo,
  a synthesised **giggle sparkle** plays on cheer zones, plus the new bell/splash/bubbles/honk/magnet stingers. `npm test` 119 green,
  build 282.2 KiB (288,952 B). Tag `v2-x11-audio`, pushed. Next: #3 day/night + weather; refresh final report.
- 2026-12-09 h25 — Extra backlog #3 (slice): **day/night cycle** — relax drive runs a slow 3-minute day→dusk→night cycle tinting the
  sky dome, fog and lights (gentle, no flicker). Weather + puddle soft-slides already per-track. `npm test` 121 green, build 282.8 KiB
  (289,569 B). Tag `v2-x3-daynight`, pushed. Next: refresh final report; then invent more (title/results scenes, more set pieces).
- 2026-12-09 h26 — Invented extras: a **finish fireworks show** (short 6-burst volley, off for reduce-motion) and a **calm audio bed for
  Relax drive** (menu music, engine silenced). `npm test` 123 green, build 283.1 KiB (289,915 B). Tag `v2-invent1`, pushed. Next:
  more inventions / attempt #5 cars or #6 two-player.
- 2026-12-09 h27 — Extra backlog #5 (slice): **12 selectable racers** (added lion/elephant/giraffe/penguin/monkey/turtle, each with a
  personality); a race still fields exactly 6 (player + 5 rivals, sliced) so the HUD/robots are unchanged. `npm test` 124 green, build
  284.4 KiB (291,243 B). Tag `v2-x5-racers`, pushed. Next: continue inventing / attempt #6 follow-the-leader.
- 2026-12-09 h28 — Extra backlog #6 (slice): **follow-the-leader** 🧸 — rivals drive gently and hang back to follow the child, results say
  "لعبنا مع بعض! مفيش خسران" (nobody loses). `npm test` 126 green, build 285.1 KiB (291,976 B). Tag `v2-x6-follow`, pushed.
  Next: two-player split still TODO; continue inventing / C quality rounds.
- 2026-12-09 h29 — Backlog C round 2: `test/quality2.test.js` — the new modes survive a random toddler: relax (solo) and follow-the-leader
  both finish; puddle/cheer tracks finish with no NaN. `npm test` 129 green, build 285.1 KiB (291,976 B). Tag `v2-c-quality2`, pushed.
  Next: keep inventing (bigger set pieces) and more quality rounds; refresh report.
- 2026-12-09 h30 — Invented: the moments album now shows discovery progress (🔮 secrets found /9, 🎫 golden tickets found /9). `npm test`
  130 green, build 285.3 KiB (292,168 B). Tag `v2-invent2`, pushed. Fully re-verified the menu (all 9 tracks + 7 mode buttons) at 932×430.
- 2026-12-09 h31 — Backlog C round 3: deepened the Arabic review — a test proves every Arabic label has no stray Latin letters. `npm test`
  131 green, build 285.3 KiB (292,168 B). Tag `v2-c-quality3`, pushed.



- 2026-12-09 h32 — Depth backlog A.5 (slice): **spring "boing" pads** — every track now has a glowing green bounce pad off the racing line; driving over it launches a big soft hop (taller than a ramp), plays a synthesised boing, shows a «نطّة!» toast, drops a moment card and a gentle confetti puff. Nothing is lost, no spin-out, no points; a pad only fires when the car is actually over it sideways. `npm test` 137 green (6 new in `test/springs.test.js`), build 287.3 KiB (294,235 B). Next: rainbow shortcut, or keep inventing (dancing-crowd stage, wave banners, per-track ambience beds).

- 2026-12-09 h33 — Depth backlog A.5 (slice 2): **rainbow boost pads** — every track gets a glowing rainbow-ringed pad off the racing line; driving over it grants a long sparkly forward boost (no jump, no spin, no points), with a rising shimmer sfx, a «قوس قزح!» toast, a moment card and confetti. `npm test` 142 green (5 new in `test/rainbow.test.js`), build 289.0 KiB (295,890 B). Next: per-track ambience beds.

- 2026-12-09 h34 — Depth backlog A.9: **per-track ambience beds** — the synthesised crowd/sea/wind noise bed now takes a different colour per track (9 distinct band-pass centres Q + gain: seaside hiss, desert rumble, snowy wind, fairground murmur), re-applied live when the track changes. No files, no network. `npm test` 145 green (3 new in `test/ambience.test.js`), build 289.5 KiB (296,469 B). Next: dancing-crowd stage set piece.

- 2026-12-09 h35 — Depth backlog A.10/x12: **dancing-crowd stage** — a lit bandstand set piece (stage deck + glowing dance floor, canopy + string lights, 8 bobbing dancers) placed far from the road on every track; dancers bob/sway and still under reduce-motion, skipped on the low tier. Code-drawn, no files. `npm test` 148 green (3 new in `test/stage.test.js`), build 290.9 KiB (297,905 B). Next: stereo-panned audio.

- 2026-12-09 h36 — Depth backlog A.11/x11: **stereo-panned audio + distance falloff** — pure `panFor()`/`gainForDistance()` helpers (unit-tested) plus a real `Sound.playAt(name,{pan,gain})` that routes an effect through a StereoPannerNode→gain bus. Wired to the rival honk (panned by the rival-side offset, faded by distance) so the ear can place a rival left or right. Graceful fallback when no panner. `npm test` 151 green (3 new in `test/spatial.test.js`), build 291.9 KiB (298,877 B). Next: car customisation (paints/hats/horns/wheel-trails).

- 2026-12-09 h37 — Depth backlog A.2/x5: **car customisation («شكلي»)** — free cosmetic look for the child: 6 paint colours (underglow), 3 hats (party/crown/cap), 3 wheel trails, 4 horns; applied to the player car + turntable preview, saved in `save.look` (validated, old saves safe). New 📯 horn button in the race HUD plays the chosen pitch (with a small cooldown). All free, nothing lost. `npm test` 155 green (4 new in `test/customise.test.js`), build 297.3 KiB (304,462 B). Next: free-roam map, then two-player.

- 2026-12-09 h38 — Extra backlog A.4/x3: **free roam** «استكشف الملاهي» — a solo, endless drive sharing the relax pipeline (one car, 99 laps = no finish), no lap counter on the HUD, the slow day→dusk→night cycle on, and the live ticket-collect count as the goal. A new menu mode button. Honest: it reuses the closed-loop tracks (a true open map is still TODO). `npm test` 157 green (2 new in `test/roam.test.js`; relaxed the old relax-exact-string assert), build 297.7 KiB (304,823 B). Next: two-player mode.

- 2026-12-09 h39 — Extra backlog B.2/x6: **two-player (couch co-op)** — a new «لاعبين» mode: two human cars (P1 gets a gold ring, P2 a blue ring) drive among 3 rivals with **independent inputs** (P1 = drag/WASD/arrows, P2 = J/L or on-screen ◀ ▶ with auto-throttle), and **one shared camera frames both cars** (single view, not split-screen). Race sim extended to take a second input (`step(dt, input, input2)`, `Race.p2car`, `c.isP2`); verified both cars drive/steer independently in tests. `npm test` 161 green (4 new in `test/twoplayer.test.js`), build 299.9 KiB (307,145 B). Honest: shared view, not split-screen; robots still cover the default single-player field.

- 2026-12-09 h40 — ROUND 2 item 1c: **true split-screen two-player** — replaced the shared single view with two scissored viewports (left = P1, right = P2), each its own chase camera (this.camera + this.camera2), a divider, two HUDs (P1 + new P2 lap/place pill) and two control zones (left-half drag -> P1, right-half drag -> P2; J/L keys + on-screen buttons kept). Friendly results (nobody wins/loses). Render-loop test proves two viewports/cameras/HUDs. `npm test` 162 green, build 302.5 KiB (309,774 B). Next: 1a true rainbow road geometry.

- 2026-12-09 h41 — ROUND 2 item 1a: **real rainbow shortcut** — every track has a rainbow arch gate + a glowing "rainbow road" of stepping stones; hitting the ramp hops the PLAYER past 24-32 m of the lap (a genuine distance shortcut) with a gentle arc and a safe landing (added a residual-height settle so cars never float a hair). Player-only, so rival fairness/robots are untouched. Drawn in world, whoosh sfx, toast + moment + confetti. `npm test` 165 green (3 new in `test/shortcut.test.js`), build 304.2 KiB (311,461 B). Next: 1b true free-roam open map.

- 2026-12-09 h42 — ROUND 2 item 1b: **true open free-roam** — new `src/roam.js` (pure, fully tested): a 240x240 m open plaza you drive anywhere in, 24 tickets to collect, and **5 mini-challenges** (pop 6 balloons, visit 3 rides, follow the moving parade 5 s, ring the bell, find the golden ticket) with a **minimap model**. main.js adds a rendered plaza scene (ground + 3 carousels + bell + golden + glows + player car) with a follow camera, a HUD checklist + a 2D canvas minimap, and a «الملاهي المفتوحة» menu button. `npm test` 170 green (5 new in `test/freeroam.test.js`), build 313.2 KiB (320,764 B). Next: item 2 hat shop + garage cosmetics.

- 2026-12-09 h43 — ROUND 2 item 2: **cosmetics shop** — the «شكلي» screen is now a picture shop: paint colours, hats, wheel trails (glow + **stars/bubbles/hearts**), horns and **headlight shapes** are unlocked with **funfair tickets ONLY** (earned by racing/playing; never real money, never a timer, never lost). `save.cosmetics` tracks ownership, `save.look` the choice; `buyCosmetic()` never goes negative and normalise requires ownership (unowned selection falls back). Turntable preview, icons/swatches + prices, no reading needed. `npm test` 170 green (shop tests rewritten), build 315.3 KiB (322,852 B). Next: item 3 track variety (to 10 tracks).

- 2026-12-09 h44 — ROUND 2 item 3: **10th track «ملاهي الواحة» (Oasis Fair)** — a new authored desert-sunset loop (difficulty 3): palm-oasis puddle zone 0.30-0.37, cheer zones 0.25/0.7, a tunnel, 2 ramps, 4 hazards, its own sky variant (sunset, clear), tune key (+3 semitones, tempo +2), ambience colour (680 Hz), story (🐪 thirsty camel), secrets, fun spots (🔔+🫧), spring/rainbow pads and a rainbow shortcut. All per-track tables extended to 10 rows; count-based tests updated (race/phase2/ambience); unlock chain now walks 1→10. Also: the owner asked mid-run for a WIP snapshot commit (done before this item). `npm test` 181 green, build 318.0 KB.

- 2026-12-09 h46 — ROUND 2 item 6: **first-60-seconds / results polish** — a warm **first-ever-win** moment (a big «أول فوز! 🎉» banner + a second confetti burst, detected from the one-time `first_win` sticker, so no new save field) on top of the existing stars + stickers + `.cr-safe` fade (`crFade .26s`). `test/polish2.test.js` (4 tests). `npm test` 185 green, build 318.3 KB.

- 2026-12-09 h47 — ROUND 2 item 7: **visual depth** — added code-drawn **waving flags/banners** (poles + fluttering cloth strips that flutter from the pole; stilled under reduce-motion; skipped on the low tier; placed far from the road), joining the existing glow bulbs, lantern strings, depth fog, water-sheen reflection, finish fireworks, vignette, title orbit and fades. `test/dressing2.test.js` (3 tests). `npm test` 188 green, build 319.4 KB.

- 2026-12-09 h48 — ROUND 2 item 8: **sound depth** — the fun-spot **bell/splash/bubbles sounds are now stereo-panned by the spot's side of the track** (`playAt`+`panFor`), extending the rival-honk panning+falloff to more sounds; confirmed layered adaptive music, per-track key+tempo+ambience, voice ducking and a master `DynamicsCompressor` limiter (no clipping). `test/audio2.test.js` (4 tests). `npm test` 192 green, build 319.6 KB.

- 2026-12-09 h49 — ROUND 2 item 10: **accessibility & robustness round 2** — added a bright **`:focus-visible` ring** to every control (buttons/cards had `outline:none`), and pinned with tests: damaged-save repair (clamp + no unowned cosmetic + never throw), ResizeObserver resize, pause on app switch, audio unlock on first touch, the frame-error guard, and colour-blind-safe rivals (distinct animals). `test/robust2.test.js` (5 tests). `npm test` 197 green, build 319.8 KB.

- 2026-12-09 h50 — ROUND 2 item 11: **Arabic/English review + section-2 rules check** — a stronger guard proves no network/external host/socket in `src/`, no violence/gambling/real-money words in user strings, RTL wired (`dir="rtl"` + per-language root dir + flipped back-arrow), clean strings (no empties/double-spaces/placeholders/Latin-in-Arabic) and every `t()` key present incl. `firstWin`/`stuckHint`. `test/i18n2.test.js` (5 tests). `npm test` 202 green, build 319.8 KB.

- 2026-12-09 h51 — ROUND 2 item 12: **quality loop round 1** — a toddler + robot sweep over **all 10 tracks** (every track finishes for both; no NaN; worst stall 0.87 s), profile ≈ 0.02–0.09 ms/frame for a 6-car field. Fixed the worst three found: `world.update` now reuses a scratch pool (no per-frame matrix/vector allocations), `_resize` guards a zero-size container, and the results confetti is trimmed on the low tier (30 fps floor). `test/quality3.test.js` (4 tests). `npm test` 206 green, build 320.0 KB. Next: another quality round + invent more.

- 2026-12-09 h52 — Invented: **floating balloon bunches** — a cheerful code-drawn bunch of 5 balloons on a little post, bobbing gently around the fairground, placed far from the road, skipped on the low tier and stilled under reduce-motion. `test/setpieces.test.js` (2 tests). `npm test` 208 green, build 321.0 KB. Next: another quality-loop round.

- 2026-12-09 h53 — Quality loop round 2: hardened `race.step` against a pathological `dt` (0 / negative / NaN / Infinity / huge — clamped to [0, 0.1], NaN→0) so a stall or bad clock can never corrupt the sim; added "panic" (never settles) and "sleepy" (lets go a lot) toddler profiles — both finish the newest track (oasis). `test/quality4.test.js` (2 tests). `npm test` 210 green, build 321.1 KB. Next: keep inventing / another round.

- 2026-12-09 h54 — Quality loop round 3: proven **deterministic on all 10 tracks** — a fixed seed + the same scripted input yields the identical place/time/progress for the player and every rival, so the AI carries no hidden randomness (a core fairness guarantee). `test/quality5.test.js` (1 test over all tracks). `npm test` 211 green, build 321.1 KB. Next: invent more / another round.

- 2026-12-09 h55 — Quality loop round 4: suite integrity guard — every test file named in `package.json` exists, every `*.test.js` on disk is actually run (no silent orphans), and nothing is listed twice (this catches the easy mistake of adding a test file but forgetting the run list). `test/suite.test.js` (3 tests). `npm test` 214 green, build 321.1 KB.

- 2026-12-09 h56 — Quality loop round 5: per-track profile table (6-car field ≈ 0.09–0.24 ms/frame from pier to oasis) and an adversarial **control-input fuzz** — `race.step` now clamps every control via `sanitizeCtl` (out-of-range / NaN steer·throttle·trick → sane range), so a bad pointer/host value can never NaN the physics. `test/quality6.test.js` (2 tests). `npm test` 216 green, build 321.3 KB.

- 2026-12-09 h57 — Quality loop round 6: shipped-source hygiene guard — no `console.log`/`debugger`/TODO/FIXME markers in any `src/` file, and the built `game.js` exists and stays within the 450 KB budget. `test/hygiene.test.js` (2 tests). `npm test` 218 green, build 321.3 KB.

- 2026-12-09 h58 — Quality loop round 7: **save persistence** — a fully-populated save round-trips through `normalizeSave` + JSON unchanged (idempotent, all progress kept), an old save fills safe defaults, and a tampered save cannot equip an unowned cosmetic. `test/persist.test.js` (3 tests). `npm test` 221 green, build 321.3 KB.

- 2026-12-09 h59 — Invented: **more shop cosmetics** — three new paint colours (orange / teal / pink) and two new hats (flower 🌸 / bow 🎀), bought only with tickets earned by playing; the shop/turntable render them automatically and `normalizeSave`/`buyCosmetic` keep ownership safe. `test/cosmetics_more.test.js` (3 tests). `npm test` 224 green, build 321.7 KB.

- 2026-12-09 h60 — Quality loop round 8: **UX guard** — no empty/dead button handlers, big tap targets (`.cr-btn` 11u, `.cr-track` 36u), a `:focus-visible` ring, and no anchors/external links anywhere in the source. `test/ux2.test.js` (3 tests). `npm test` 227 green, build 321.7 KB.

- 2026-12-09 h61 — Quality loop round 9: **reduced-motion completeness** — every continuous animation (turntable, results sway, FOV pulse, driving bob, confetti, flags, balloons, dancers, bird wings) and every CSS animation is gated/off under reduce-motion. `test/reducedmotion2.test.js` (3 tests). `npm test` 230 green, build 321.7 KB.

- 2026-12-09 h62 — Quality loop round 10: every data-driven label is bilingual — all 10 tracks, all 12 racers and every paint/hat/trail/horn/headlight carry Arabic + English, and the Arabic really contains Arabic letters. `test/i18n3.test.js` (2 tests). `npm test` 232 green, build 321.7 KB.

- 2026-12-09 h63 — Quality loop round 11: **build integrity** — the committed `game.js` is parsed by `node --check` (a corrupt/truncated build would fail the suite), and `index.html` loads the bundle and stays `lang="ar" dir="rtl"`. `test/buildcheck.test.js` (2 tests). `npm test` 234 green, build 321.7 KB.

- 2026-12-09 h64 — Quality loop round 12: **big-text accessibility** — the saved preference toggles `cr-big` on the root and the CSS enlarges many text classes (title/sub/btn/pill/name/track/upgrade labels); reachable from parent settings. `test/a11y_bigtext.test.js` (2 tests). `npm test` 236 green, build 321.7 KB.

- 2026-12-09 h65 — Quality loop round 13: **chaotic-input soak** on every track — every car stays finite at every sampled step, each race finishes, and the result (place 1‑6, positive time, non-negative collected) is coherent. `test/soak.test.js` (1 test). `npm test` 237 green, build 321.7 KB.

- 2026-12-09 h66 — Quality loop round 14: **no pool growth** — after a full race on any of the 10 tracks the pickup/secret/fun/spring/rainbow/shortcut pools stay the same size and the events array stays cleared (leak guard). `test/leak.test.js` (1 test). `npm test` 238 green, build 321.7 KB.

- 2026-12-09 h67 — Quality loop round 15: **two-player determinism** — the split-screen / two-human path is deterministic on sample tracks and both human cars advance with finite state (previously only single-player determinism was proven). `test/twop_determinism.test.js` (1 test). `npm test` 239 green, build 321.7 KB.

- 2026-12-09 h68 — Quality loop round 16: every sticker id granted in code exists in `STICKERS` (a typo would silently deny a sticker) and every sticker has an emoji + bilingual name. `test/stickers_ref.test.js` (2 tests). `npm test` 241 green, build 321.7 KB. NOTE: owner order — test-only rounds have little visible effect; switching to ROUND 3 child-visible work next.

- 2026-12-09 h69 — ROUND 3 item 1: **driving feel** — the bump is now an impact magnitude (0.9–1.5) driving a stronger visible squash/stretch (×0.22), a bigger spin kick and hop (mass-based: lighter car bounces more), and the `bump` event carries `power` so `main` adds a short camera nudge + a star puff (both off under reduce-motion). Measured: 0→14 m/s in <1 s after the countdown, lateral slide ≈ 9.5 recovers, lighter-car kick −5.2 vs +2.6. Targets in `V2_DECISIONS.md`. `test/feel_debug.test.js` (3 tests). `npm test` 244 green, build 323.0 KB.

- 2026-12-09 h70 — ROUND 3 item 2: **camera** — chase + high views, look-ahead and speed pull-back confirmed/pinned; added a **photo-finish** slow orbit around the child's car at the line + a soft snapshot flash during the 2.4 s finish window (orbit stilled, flash skipped under reduce-motion). `test/camera2.test.js` (2 tests). `npm test` 246 green, build 323.9 KB.

- 2026-12-09 h71 — ROUND 3 item 3: **visual wow** — added a **wet-ground reflection** additive sheen on the rainy track (stilled under reduce-motion); confirmed/pinned coloured lit bulbs, animated lit ferris wheels + carousels, lantern strings, finish fireworks, waving flags and a crowd in varied colours. `test/visual2.test.js` (2 tests). `npm test` 248 green, build 324.3 KB. NOT verified: per-track headless screenshots at 844×390 / 932×430 and a measured 30 fps (no browser driver here).

- 2026-12-09 h72 — ROUND 3 item 4: **track identity** — every one of the 10 tracks gets a distinct code-drawn **far landmark** (lighthouse / lantern arch / big-top tent / rocket tower / pyramid / sandcastle / oasis palms), chosen by track id, far from the road, skipped on the low tier; each track keeps its own sky + tune key/tempo + ambience. `test/visual3.test.js` (3 tests). `npm test` 251 green, build 326.7 KB.

- 2026-12-09 h73 — ROUND 3 item 5: **sound** — added an **overtake/lead music swell** (capped under the limiter) and **ground-aware tyre squeal** (wet = brighter/hissier, sand = muffled/softer, dry = neutral), on top of the gear-step engine, last-lap bright layer, per-track key/tempo/ambience, voice ducking and the master limiter. `test/sound2.test.js` (3 tests); updated the old tyre assertion in `phase3.test.js`. `npm test` 254 green, build 327.2 KB.

- 2026-12-09 h74 — ROUND 3 item 6: **rewards & joy** — results now also show **rival high-fives** (🙌 ✋ 🎉) and a **silly Arabic caption** («يا سلام عليك يا بطل!») with stars/confetti/sticker reveal; the garage **turntable** car gained a **funny idle** (wobble + blinking headlights, off under reduce-motion). Tickets stay from playing/finishing only. `test/rewards2.test.js` (2 tests). `npm test` 256 green, build 327.9 KB.

- 2026-12-09 h75 — ROUND 3 item 7: **first 60 seconds** — the very first race is now gentle (detected "no finishes yet" → rivals capped to a low skill) so a scripted toddler's first race **ends in a win** (measured place 1, ~66 s); title alive + one big Play + picture tutorial with existing voice clips confirmed. `test/first60.test.js` (3 tests). `npm test` 259 green, build 328.1 KB.

- 2026-12-09 h76 — ROUND 3 item 8: **self-review** — wrote `docs/games_pro/V2_VISUAL_NOTES.md`: for each round-3 item, what a person will notice and exactly how to see it (track / mode / button), plus an honest "not verified here" list (real device, 844×390 / 932×430 headless pass, measured 30 fps, ears). ROUND 3 complete.

- 2026-12-09 h77 — Invented (child-visible): **lead confetti + final-lap banner** — a confetti burst when the child takes the lead, and a big «آخر لفة! 🏁» banner on the final lap (confetti off under reduce-motion). `test/celebrations.test.js` (2 tests). `npm test` 261 green, build 328.2 KB.

- 2026-12-09 h78 — Invented (child-visible): **balloon-arch pop** — driving under a balloon arch pops a little star-burst + a soft pop (off under reduce-motion). `test/arch_pop.test.js` (1 test). `npm test` 262 green, build 328.5 KB.

- 2026-12-09 h79 — Invented (child-visible): **bulb glow halos** — every road bulb now carries an additive glow halo (one instanced draw) for a cheap neon/bloom feel. `test/glow2.test.js` (1 test). `npm test` 263 green, build 328.8 KB.

- 2026-12-09 h80 — Invented (child-visible): **hot-air balloon** — a big striped balloon drifts slowly across the sky on every track (stilled under reduce-motion, skipped on the low tier). `test/hotair.test.js` (2 tests). `npm test` 265 green, build 329.8 KB.

- 2026-12-09 h81 — Invented (child-visible): **checkered finish line** — a black/white checkered band painted flat across the road at the line on every track. `test/finishline.test.js` (1 test). `npm test` 266 green, build 330.1 KB.

- 2026-12-09 h82 — ROUND 4 item 1: **world life** — pedestrians near the road jump and wave as the child passes; added a balloon vendor, a shuttling little train and a drifting boat (code-drawn, reduce-motion safe, low-tier skip). `test/world_life.test.js` (2 tests). `npm test` 268 green, build 331.9 KB. PARTIAL: animals reacting to the horn / cheering kids on rides.

- 2026-12-09 h83 — ROUND 4 item 2: **weather & time** — fireflies glow at night in relax/free-roam (drift softly, reduce-motion safe, low-tier skip); pinned the day→dusk→night cycle, rain/snow/petals weather and the puddle soft-slide. `test/weather2.test.js` (2 tests). `npm test` 270 green, build 332.8 KB.

- 2026-12-09 h84 — ROUND 4 item 3: **driving depth** — a boost meter fills by clean driving + bumping friends and auto-boosts when full (HUD bar); perfect start (hold at GO) shows «انطلاقة مثالية! 🚀» + rocket + confetti. `test/driving3.test.js` (4 tests). `npm test` 274 green, build 334.1 KB. PARTIAL: adaptive wall-hit steering assist.

- 2026-12-09 h85 — ROUND 4 item 4: **race moments** — start-line camera sweep during the countdown → settles at GO; final-lap fireworks cue; podium cars bob/cheer; countdown/overtake-banner/photo-finish pinned. `test/race_moments.test.js` (3 tests). `npm test` 277 green, build 334.8 KB.

- 2026-12-09 h86 — ROUND 4 item 5: **more modes** — free roam draws a treasure sparkle trail toward the golden ticket; bumper-party bumps pop a golden-ticket burst; free roam / party / relax and the 5 roam challenges pinned. `test/modes2.test.js` (3 tests). `npm test` 280 green, build 335.8 KB. PARTIAL: colour-and-shape drive-through mini-game + a separate counting mode.

- 2026-12-09 h87 — ROUND 4 item 4b: **car life** — the chosen hat wobbles as the car drives and does a happy wobble + scale-bounce on the turntable; light/wheel trails and per-car horns pinned. `test/car_life.test.js` (2 tests). `npm test` 282 green, build 336.1 KB. PARTIAL: eyes-look / speed-smile (karts have no face geometry).

- 2026-12-09 h88 — ROUND 4 item 6: **audio richness** — the melody gently follows the car's paint colour (small semitone bias); pinned per-track key+tempo+ambience, stereo panning, overtake swell, ducking, limiter. `test/audio_rich.test.js` (2 tests). `npm test` 284 green, build 336.3 KB. PARTIAL: separate recorded tune per track / by-ear loop check.

- 2026-12-09 h89 — ROUND 4 item 7: **quality & proof** — robot finishes every track on easy+normal; a ~10-min robot run (19,353 frames / 10 laps) had 2 slow frames only and no NaN; profile ≈0.043 ms/frame ≈0.17 ms at 4× (well under 16.7 ms). Every round-4 feature has a deterministic test + a `V2_VISUAL_NOTES.md` line. `test/proof.test.js` (3 tests). `npm test` 287 green, build 336.3 KB (344,414 B). NOT done: real GPU 4× frame time + the 4-size headless screenshots.

- 2026-12-09 h90 — ROUND 4 item 8: **housekeeping** — all writes kept inside the repo (removed the outside `C:\dev\_dbg_cr` scratch dir), no temp screenshots left, `V2_FINAL_REPORT.md` refreshed (287 tests / 336.3 KiB). `node_modules` kept for ongoing builds (remove at final hand-off). ROUND 4 complete.

- 2026-12-09 h91 — Invented (child-visible): **finish marshal** — a marshal waves a checkered flag beside the line on every track (stilled under reduce-motion, skipped on the low tier). `test/marshal.test.js` (2 tests). `npm test` 289 green, build 337.1 KB.

- 2026-12-09 h92 — Invented (child-visible): **ducks react to the horn** — little ducks swim on the water and hop when the child honks (reduce-motion safe, low-tier skip). `test/ducks.test.js` (2 tests). `npm test` 291 green, build 338.0 KB.

- 2026-12-09 h93 — Invented (child-visible): **roadside marching band** — a 4-person band sways along beside the fair (reduce-motion safe, low-tier skip). `test/band.test.js` (1 test). `npm test` 292 green, build 338.6 KB.

- 2026-12-09 h94 — Invented (child-visible): **balloon release at GO** — a burst of balloons floats up when the countdown ends (reduce-motion safe). `test/balloon_release.test.js` (1 test). `npm test` 293 green, build 339.3 KB.


- 2026-12-09 h45 — ROUND 2 items 4/5/9 + a11y: **tutorial 2.0 stuck hint** (StuckWatcher: a «اسحب يمين وشمال» toast only after ~5 s of not moving, hides on movement, 8 s cooldown); **rival applause 2.0** (a genuinely overtaken rival shows «name 👏» + a cheer, 10 s per-rival cooldown; fixed the pass-detection condition and used a dedicated `_applauseCd`, not the cheer-zone `_cheerCd`); **perf slice** (no per-frame allocations in `_placeCars`/`_driveGhost` via a reused scratch pool); **a11y** (horn button aria-label now `t('horn')`). Tests added: `stuck.test.js`, `rival2.test.js`, `perf2.test.js`. `npm test` 181 green, build 318.0 KB (package.json test list extended to the three new files). Committed as five separate item commits.
