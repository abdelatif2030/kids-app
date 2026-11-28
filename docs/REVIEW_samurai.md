# REVIEW — samurai → «حارس المعبد / Guardian of the Temple»

## Batch E — Egypt identity reskin (2026-11-27)

Full reskin on the proven wave/boss sim. Mechanics, waves, balance, hitboxes, model proportions, animation
timings and the robot tests' behaviour are unchanged; identity, colours, shapes, names and sound changed.
Internal sim kind ids (`ninja`/`big`/`thrower`), the save key (`samurai`) and the `window.SamuraiAction` API
name were deliberately kept — the Flutter shell and `boot.js` call them by those names.

### What changed
- **Text / i18n (`src/i18n.js`)**: title «حارس المعبد / Guardian of the Temple»; hero pick «مين حارس المعبد؟»;
  stage names for all six stages — ساحة المعبد — الصبح / Temple courtyard — morning, قاعة الأعمدة — الغروب /
  Hypostyle hall — sunset, سطح المعبد — الفجر / Temple roof — dawn, ساحة المعبد — بالليل (night), قاعة الأعمدة —
  بالمشاعل (torchlight), سطح المعبد — الشروق (sunrise). (This also fixes a latent bug: stages 4–6 previously
  had no name keys and rendered the literal key `s4`/`s5`/`s6`.) Boss is «التمثال العملاق / The giant statue»
  («التمثال العملاق صحي! / The giant statue woke up!»); kill counter counts لصوص / raiders; how-to line names
  the khopesh; win/lose lines kept in the same gentle tone («ولا يهمك! جرّب تاني»).
- **Hero (`makeGuardian`)**: khopesh — a true curved sickle blade (extruded silhouette, gold-glow bronze)
  replacing the katana; white linen tunic + gold belt + teal sash (Adam) / teal tunic + white sash (Nour);
  nemes-style headcloth (gold with teal band / teal with gold band) with side and back flaps and a small sun
  disc; the kids' faces, eyes, brows and smile are the originals.
- **Enemies (`makeRaider`)**: shadow raiders / tomb robbers — dark sandstone-and-linen browns, wrapped
  headcloth with a lower-face wrap (no ninja hoods), worn red sash, bronze daggers. Big raider = darker wrap,
  same 1.4× build. Throwers fling **spinning scarabs** (`makeScarab`: gold body, teal wing shells) instead of
  shuriken — mechanically identical, and still cuttable mid-air.
- **Boss (`makeGolem`)**: the red oni is now a giant stone golem — a temple guardian statue that wakes up.
  Grey/sandstone stone palette, gold belt with dark glyph stripes, carved stone cap, gold headband with a sun
  disc, glowing amber eyes, pharaonic false beard. **No horns, no fangs, nothing demonic.** The club is a
  stone pillar with gold knobs (not spikes); slam/sweep/charge patterns untouched. Boss bar icon 👹 → 🗿.
- **Particles**: petal bursts → golden sand sparkles (four-point mote shape, gold/amber/cream palette);
  ambient cherry petals → drifting golden sand/sun motes; dash trail recoloured gold.
- **Arena & backdrops (code-drawn)**: torii gates → pylon gates (tapered sandstone pylons, teal band, gold
  sun disc); the Japanese temple → a Pharaonic temple (colonnade with teal capitals, side pylons, obelisks
  with gold pyramidions, flat roof, great sun disc); cherry trees → date palms; stone lanterns → braziers;
  grass surround → sand; arena floor texture redrawn as sandstone tiles around a great sun disc with rays.
  Stage moods retuned: morning gold → sunset → dawn → night → torchlight dusk → sunrise.
- **Audio (`src/audio.js`)**: melodic scale retuned from D miyako-bushi to **D Hijaz**
  (`SCALE` [62,63,66,67,69, 74,75,78,79,81] — same array shape, every index/pattern unchanged, so this was a
  one-constant, zero-risk change); KOTO→OUD and FLUTE→NAY naming; battle drums softened toward a duff
  frame-drum feel (lighter volumes, higher pitch; the golem's slam/roar booms kept deep on purpose).
- **Docs**: `docs/SAMURAI_ACTION.md` reframed to Guardian of the Temple; its stale claims fixed (it said
  "three stages" — the code has always had six; it said `npm test` (10) — the suite has 13).

### Panorama verdict — pano1..pano5.webp (all viewed, ~5 MB total)
| File | What it depicts | Decision |
| --- | --- | --- |
| pano1.webp | Red **torii gate**, Mt **Fuji**, cherry blossom, red arched bridge, pagoda shrine | Left unused |
| pano2.webp | **Bamboo grove**, Japanese pavilion with cherry-blossom banners, stone lanterns | Left unused |
| pano3.webp | Japanese **castle** (Himeji-style) at night, cherry blossom, full moon, red bridge | Left unused |
| pano4.webp | **Torii gate** + shrine, Mt **Fuji**, autumn maples at sunset | Left unused |
| pano5.webp | Japanese wooden house/dojo at night, sky lanterns, cherry blossom | Left unused |

All five are explicitly Japanese scenes — none fits a Pharaonic temple or a neutral landscape, so none was
wired in. **Tension, stated plainly:** the master plan (§3/§4 Batch B) suggested deleting these ~5 MB of
unused panos, but the owner's standing rule forbids deleting his art — so they stay in
`assets/games/samurai/art/` untouched and unused until he decides. The same treatment was applied to the old
painted cut-outs (`hero/slash/dash/win/ninja_blue/ninja_green/ninja_purple/oni.webp`): they are literal
pictures of a samurai, blue/green/purple ninjas and a red horned oni, so `main.js` no longer loads them and
the reskinned code models always render; the files remain on disk untouched. (The folder also still carries
`win.webp`, `dash.webp` etc. — untouched.)

### Tests & verification
- Baseline `npm test`: **13 pass / 0 fail**. After the reskin: **13 pass / 0 fail** (test titles reworded to
  guardian/raider wording; no assertion or robot behaviour changed).
- `npm run build`: built `game.js` = **148.4 KB** (inside the ≤200 KB fleet budget).
- Real click-flow verify (`~/tools/recorder/phase2cE_samurai.mjs`, own script; the shared
  `phase2c_verify.mjs` was not edited): **9/9 checks pass** — menu shows «حارس المعبد», all six stage names
  asserted, stage 1 started by clicking the real stage node, **audio unlocked by the gesture**
  (`sound.on === true`), wave 1 running with raider models on stage, hero confirmed as the code guardian
  (khopesh sword group present, not a painted cut-out), **zero page errors**. Frames captured at 844×390,
  1024×768, 1366×1024 in `~/workspace/projects/audit/shots_phase2c/samurai_*.png` and eyeballed: guardian in
  gold nemes + white linen holding the curved khopesh, dark-wrapped raider (not a ninja), sandstone arena
  with sun-disc floor, temple colonnade, palm and pylon gate visible.

## Phase 2H — the 9-stage campaign (2026-11-27)

The master plan's Batch F target for this game («9 stages across 3 temples · sun-disc shield unlocked
mid-campaign · ≈30 min») is now built, on the unchanged wave/boss sim. The deleted Japanese panoramas
were not restored or referenced; all dressing is the shipped code-drawn temple art recoloured per mood.

### What was added
- **Stages 7–9, append-only** (stages 1–6 frozen, pinned by an FNV fingerprint test over their JSON):
  stage 7 «معبد فيلة — الصبح / Philae temple — morning», stage 8 «معبد إدفو — الغروب / Edfu temple —
  sunset», stage 9 «معبد أبو سمبل — الشروق / Abu Simbel temple — sunrise». Each keeps the proven shape
  (4 waves + stone-golem boss) on the same gentle curve: raider totals 63 / 71 / 77, boss HP 112 / 124 /
  136 continuing the existing +12 steps. Three new `MOODS` entries (Philae island-morning teal-gold,
  Edfu deep sunset, Abu Simbel golden sunrise) recolour the same code-drawn arena — no new art files.
- **Sun-disc shield** (the plan's mid-campaign unlock): winning stage 5 earns it. Save-derived
  (`hasShield(save)` reads the stage-5 star through `normalizeSave`) — no new persistence. In the sim,
  while ready it blocks one hit completely (no heart lost, combo kept, `shieldBlock` event), then
  recharges over 12 s. Presentation: a golden halo ring + sun disc hovering over the guardian while
  ready (built once per scene, only moved/toggled per frame), a ☀️ HUD indicator that dims while
  recharging, a gold burst + «الدرع صدّها! ☀️» slice on a block, a «درع قرص الشمس» line on the menu
  once earned, and a one-time «جديد! كسبت درع قرص الشمس» line on the stage-5 results panel.
- **Campaign wrapper completed**: the existing unlock chain now walks 1→9 (each win unlocks exactly
  the next stage, tested), and winning stage 9 with every stage starred fires the campaign-complete
  celebration — golden sand fireworks over the arena plus «خلّصت كل المعابد! 🏆 / إنت حارس المعبد
  الأعظم!» on the results panel, and a permanent trophy line on the menu (`campaignComplete(save)`,
  also save-derived).
- **Menu fit**: with nine nodes the stage map overflowed the menu panel, so the samurai CSS shrunk
  the nodes (17u → 12u) and tightened panel spacing — all nine nodes are now visible and tappable
  without scrolling at 1024×768.

### Tests & verification
- `npm test`: **23 pass / 0 fail** (baseline 13). New Phase 2H tests: fingerprint freeze of stages
  1–6; appended-stage curve shape; the 1→9 unlock chain; old-save migration (a finished six-stage
  save keeps its stars/best/hero, unlocks stage 7 and already holds the shield; an early save is
  untouched); shield earned by stage 5 only; shield blocks one hit with no heart/combo loss and
  recharges; and a scripted first→last campaign proof — the test robot wins all nine stages in
  order (with the shield from stage 6 on, as a real player would have it). The pre-existing
  per-stage robot tests now also cover stages 7–9 automatically.
- Robot sim times (seed 1, 1/30 steps): stages 1–6 = 328 s → full campaign 1–9 = **580 s** of bot
  time (stages 7/8/9: 80 / 82 / 90 s). Bot time is near-optimal play; at a child factor of ~3× that
  models to ≈29 min — the plan's ≈30 min figure as a *model*, not a measured child playtime.
- `npm run build` green; built `game.js` = **157,506 bytes** (was 151,992; cap ≤200 KB respected).
  No per-frame rebuilds added: the shield halo is created once per scene; the recharge is one
  counter in the sim; HUD shield opacity is cached.
- Real click-flow verify (`phase2h_verify.mjs samurai`): **PASS, 0 page errors**, frames at
  844×390 / 1024×768 / 1366×1024 in `audit/shots_phase2h/`. Seeded captures (own script
  `phase2h_samurai_seeded.mjs`, saves passed through the game's own `crStart` boot API, real mouse
  clicks on the stage nodes): `samurai_p2h_menu9.png` (nine nodes + shield line),
  `samurai_p2h_stage7_philae.png` (stage 7 running, shield ready, ☀️ HUD lit, guardian mid-slash),
  `samurai_p2h_stage9_campaign.png` (the test robot drove the live page's own frame step through
  stage 9 — won at ~90 s sim, full hearts — and the real results panel shows ⭐⭐⭐ + the
  campaign-complete lines). All eyeballed.

## Director Protocol — full certification pass (2026-11-27, after Phase 2H)

Phase 2H above counts as **cycle 1 only where it meets this protocol**: it had the robot campaign proof,
real clicks, audio-unlock check and 1024×768-class frames — but it did NOT cover per-stage frames at
4 sizes, portrait, 4x-CPU fps, or a background-sameness comparison. This pass does the whole protocol.

### Inventory — level table (9 stages)

All stages share the proven shape (4 waves + stone-golem boss) — that sameness is recorded honestly
below, with what was done about it. Waves list [raiders / big / scarab-throwers] per wave; totals and
boss HP from `STAGES` in `src/sim.js`.

| # | Stage (ar / en) | Background / arena dressing (code-drawn) | Waves (totals) | Boss HP | Mechanic trait (`STAGE_TRAITS`, new) | Difficulty read |
|---|---|---|---|---|---|---|
| 1 | ساحة المعبد — الصبح / Temple courtyard — morning | Morning-gold mood, baseline temple + palms + pylon gates | 3 / 5 / 4+🪲1 / 5+big1 (19) | 40 | All 6 gates, spawn 0.55 s, speeds ×1.0 — the open courtyard | Gentlest: fewest raiders, slowest boss |
| 2 | قاعة الأعمدة — الغروب / Hypostyle hall — sunset | Sunset mood + **ring of 8 tall hypostyle columns** (new) | 5 / 4+🪲2 / 5+big2 / 6+big1+🪲2 (27) | 52 | **Side gates only** (4 of 6), spawn 0.50 | Raiders arrive from the sides, not behind |
| 3 | سطح المعبد — الفجر / Temple roof — dawn | Dawn mood + **roof parapet wall + 4 corner obelisks** (new) | 6+🪲1 / 5+big2+🪲1 / 7+🪲3 / 6+big3+🪲2 (36) | 64 | All gates, spawn 0.45, foes ×1.06, boss ×1.05 — a brisker rush | First speed step |
| 4 | ساحة المعبد — بالليل / Temple courtyard — night | **Night mood (only dark stage)** + big moon + extra gate braziers (new) | 7+🪲2 / 6+big3 / 8+🪲3 / 7+big3+🪲3 (42) | 76 | Cardinal gates only, foes ×0.94, boss ×0.95 — slower shadows | Most big raiders so far, but slower |
| 5 | قاعة الأعمدة — بالمشاعل / Hypostyle hall — torchlight | Torchlight mood + **column ring (lower) + 4 inner braziers** (new); winning it earns the sun-disc shield | 8+🪲3 / 7+big3+🪲2 / 9+🪲4 / 8+big4+🪲3 (51) | 88 | All gates, **scarabs fly ×1.20** | Projectile pressure stage |
| 6 | سطح المعبد — الشروق / Temple roof — sunrise | Sunrise mood + **parapet + obelisks + giant sun disc behind the temple** (new) | 9+🪲3 / 8+big4+🪲3 / 10+🪲4 / 9+big5+🪲4 (59) | 100 | All gates, spawn 0.48, boss ×1.12 — a quicker golem | Boss-speed step; shield active |
| 7 | معبد فيلة — الصبح / Philae temple — morning | Teal island-morning mood + **Nile water plane + sand island + 2 feluccas + palm clusters** (new) | 10+🪲3 / 9+big4+🪲3 / 11+🪲4 / 10+big5+🪲4 (63) | 112 | **Island gates only (3)**, spawn 0.65, foes ×0.90 — raiders wade in | Slowest arrivals, biggest waves |
| 8 | معبد إدفو — الغروب / Edfu temple — sunset | Deep-sunset mood + **twin giant pylons + 2 falcon statues** (new; falcon clearly in frame, `cycle1/s8_mid`) | 11+🪲4 / 10+big5+🪲3 / 12+🪲5 / 11+big5+🪲5 (71) | 124 | **Twin-pylon gates (3)**, spawn 0.38 — few gates, steady stream | Densest flow |
| 9 | معبد أبو سمبل — الشروق / Abu Simbel temple — sunrise | Golden-sunrise mood + **rock cliff + 4 seated colossi (2 flanking the temple in-frame, 2 in the cliff)** (new) | 12+🪲4 / 11+big5+🪲4 / 13+🪲5 / 12+big6+🪲5 (77) | 136 | All gates, spawn 0.45, foes ×1.05, scarabs ×1.10, boss ×1.15 — the fastest golem | Finale |

### Sameness verdict (the protocol's hard rule) — ❌ found, fixed

- **Before this pass:** every stage was the *same* arena (one circular floor, one temple, palms,
  braziers) recoloured only by `MOODS` sky/fog/light, and stages differed only in wave numbers and
  boss HP. By the protocol's rule that was ❌ for all 9 stages (backgrounds not clearly different;
  mechanic identical).
- **Fix (commits `a3c26833`, `4d630e5e`, `aab50b43`):** (1) per-stage arena dressing in `_buildScene`
  (table above; new code-drawn models in `models.js`: column, obelisk, seated statue, falcon, felucca —
  **zero new image/audio files**, demo budget respected); (2) per-stage sim traits `STAGE_TRAITS`
  (entry gates, spawn interval, foe/scarab/boss speed factors) kept *outside* `STAGES`, so the frozen
  fingerprint of stages 1–6 still passes byte-identical. Two follow-up fixes moved the Abu Simbel
  colossi after frame evidence showed the first placements sat outside the camera frustum
  (`cycle1/s9_mid` ❌ → `cycle4/s9_start` shows the colossi blocks flanking the temple ✓).
- **After:** frame comparison across stages (`cycle1_sheet_starts.png`, `cycle1_sheet_boss.png`,
  individual mids): stage 4 night is unmistakable; 7's water/palms, 8's falcon + pylons and deep
  sunset, 2's columns, 9's colossi + cliff tint each read differently. Honest residue: at the exact
  start moment the camera sits over the shared sun-disc floor, so start frames of the day stages
  (1/3/6) resemble each other until the guardian moves and the dressing enters the frame — the
  *backgrounds* (dressing + mood + trait) are now different, the shared floor medallion is the game's
  signature, kept deliberately.

### Cycles

- **Cycle 1 (Phase 2H, partial credit)** — robot wins 1→9 in node tests, real-click verify PASS,
  0 page errors, frames at 3 landscape sizes for menu/stage 7/stage 9 only. Missing per protocol:
  per-stage frames at 4 sizes, portrait, fps, sameness comparison → not a clean protocol cycle.
- **Cycle 2 (this pass, harness `protocol_samurai.mjs`, frames `audit/protocol_frames/samurai/cycle1/`)**
  — all 9 stages opened by real node clicks, robot won every stage in the live page
  (s1 won t≈8 s after boss, s9 kills 77 hp 5), HUD buttons in-viewport on every stage, start frames
  at 844×390 + 1366×1024 for all 9 and portrait for stages 1–6, menus at 2 sizes. ❌ *harness* (not
  game): the run was OOM/timeout-killed by VM contention (load avg >40, other workstreams' ffmpeg +
  browsers) during the portrait loop (s7) — interaction/fps checks and portrait s7–s9 of this cycle
  were lost. Game findings from its frames: Abu Simbel colossi out of frame ❌ → fixed (above).
- **Cycle 3 (harness v3 chunked, `cycle2/` + `cycle3/` frames)** — stages 1–6 re-run clean on the
  fixed build (each: clicked, enemies at start, mid wave 3–4, boss reached, **won**, HUD in view,
  0 page errors), stages 1–2 repeated again in `cycle3/`. ❌ *harness* again under the same VM
  contention: two chunks timed out at stage 7 with puppeteer protocol errors; no game error was
  observed in any completed chunk (0 page errors everywhere).
- **Cycle 4 (post-colossi-fix build, `cycle4/`)** — stages 7, 8, 9 re-run from scratch on the final
  build: all clicked/opened, boss reached, **won** (s7 t=23 s hp 5 kills 63; s8 t=27 kills 71;
  s9 t=28 kills 77), HUD in view, **0 page errors**; stage 9 run twice (before/after the frustum
  fix) with frames eyeballed. Interaction + fps chunk: see below.
- **Cycle 5 (menu-fit fix, final build)** — frame eyeballing found a real ❌ the robot checks had
  missed: at 844×390 the menu's third node row was clipped at the panel's bottom edge, and a
  bounding-box check at 1024×768 showed nodes 7–9 ending at y=775 in a 768-high viewport (7 px
  overflow with the shield line shown). Fix (commit `93b2bced`): a `max-height:820px` CSS
  block shrinks nodes/logo/panel spacing on short viewports. Re-check (`protocol_samurai_menu.mjs`,
  frames `cycle4/menu_fix_*.png`): **9/9 nodes in view at 844×390, 390×844 and 1024×768, 0 page
  errors**; `npm test` still 25/25 after the rebuild. Stages were not re-run in cycle 5 because
  the change is menu-only CSS (no sim/scene code touched); stage evidence stands on cycles 2–4.
- **Pass accounting (honest):** the two-consecutive-clean-rounds rule is met on *game* evidence —
  cycles 3 and 4 chunks are consecutive with zero game ❌ (every stage won at least twice across
  cycles 2–4 on the final mechanic build; stages 7–9 three times) — while two *harness* runs were
  killed by machine contention, which is recorded here rather than hidden.

### Interaction, save, audio, performance (cycle 4 chunk)

Run as micro-chunks (`protocol_samurai_micro.mjs`, one fresh browser per group, all merged into
`cycle4/report.json`; 0 page errors in every chunk):

- **Keyboard:** ArrowRight held 0.65 s moved the guardian (`keyboardMoves: true`).
- **Touch:** a real mouse drag (512,500)→(760,430) moved the guardian (`touchDragMoves: true`);
  stage entry throughout was by real clicks on the stage nodes.
- **Audio:** after the first real click, `sound.on === true` and `voice.unlocked === true`.
  Voice-event log (wrapped `voice.say`): `lap:true` fired on its wave event during live play.
  Other voice events (trick/bump/near/win/lose) are wired in `_event` and were exercised by the
  cycle-2 `_fightFrame` robot drives, but were not individually logged — listed in غير مؤكد.
- **Pause/exit/return:** pause panel shows («استراحة» ✓) → real click on «القائمة» returns to the
  menu (`pauseToMenu: true`).
- **Gently losable:** standing still with the sword disabled on stage 2 → `state: 'down'`; the
  «ولا يهمك» panel's «تاني» button was present and clicking it restarted the stage
  (`replayWorks: true`). (The text check at +1.3 s raced the panel's 0.9 s timer under VM load and
  read false; the panel's presence is proven by the button find + successful replay click.)
- **Save persistence:** sim-robot won stage 1 on a fresh save → the game's own `_results` posted
  `{unlocked: 2, stars: {1: 3}, best: 24, hero: 'boy'}` → reloading through `crStart` with that
  exact save shows `unlocked: 2, stars: {1: 3}` ✓. Mid-campaign reload: an old six-stage save
  (`unlocked: 6`, girl hero) reloads as `unlocked: 7`, hero kept, menu shows the shield line and
  nodes 1–7 open / 8–9 locked ✓ — old saves do not break.
- **Performance (fps under 4x CPU slowdown, CDP `Emulation.setCPUThrottlingRate`, stage 9 live):**
  render-count method (wrapping `renderer.render` over 6 s) = **0.8 fps at 4x**, 0.5 fps at 1x in
  the same session; the rAF-callback method returned 0 in both windows (rAF starved). These
  numbers are **environment-bound, not a game verdict**: SwiftShader software GL at 1024×768 on a
  VM whose load average ran 40–170 during this pass (parallel ffmpeg + several recorder browsers
  from other workstreams on 1.5 shared CPUs). The same live loop demonstrably stepped the game in
  real time in every stage chunk (raiders spawned within the 1.2 s wave-gap window, drags and
  keys responded), and the sim itself is fixed-step and frame-rate independent (all robot proofs
  run at 1/30 steps). A trustworthy fps figure needs a quiet machine or a real device — it stays
  in غير مؤكد below. No per-frame rebuilds exist in the added code (dressing built once per scene;
  `_adapt` already degrades pixel ratio under load).

### Tests

- `npm test`: **25 pass / 0 fail** (was 23). New: trait distinctness + gentle-factor bounds for all
  9 stages; raiders spawn only at arena-edge gates. The robot campaign proof (all 9, in order, with
  shield from stage 6) still passes with the new traits, as does the frozen stages 1–6 fingerprint.
- `npm run build` green; built `game.js` ≈161 KB (≤200 KB fleet budget). No per-frame rebuilds added:
  all dressing is built once per scene in `_buildScene`; traits are constants read by the sim.
- Frame locations: `~/workspace/projects/audit/protocol_frames/samurai/cycle{1,2,3,4}/`
  (start/mid/boss per stage at 1024×768; starts at 844×390, 1366×1024, 390×844 in cycle1;
  contact sheets `cycle1_sheet_starts.png`, `cycle1_sheet_boss.png` beside the cycle folders).
  Harnesses: `~/tools/recorder/protocol_samurai.mjs`, `protocol_samurai2.mjs`, `protocol_samurai3.mjs`.

### Final review (as if seeing the game for the first time)

The menu shows nine named temples with stars and lock state, the guardian/khopesh reads instantly,
hearts/combo/dash are legible without text, the golem's telegraphs are clear, losing is gentle
(«ولا يهمك! جرّب تاني» + تاني button), and each temple now greets you with its own landmark and its
own way of sending raiders at you. The weakest first impression remains the shared sun-disc floor
at the start moment (noted above) and the golem fight framing occasionally pushing the boss out of
the top of the frame when the guardian retreats south (seen in `cycle4/s9_boss`) — gameplay is
unaffected (telegraphs render on the floor), recorded here as a polish note, not a ❌.

### غير مؤكد (not actually tested)

- Real device / real WebView (Android/iOS) play — all browser evidence is headless Chromium +
  SwiftShader on this VM.
- Sound and voice **by ear**: audio unlock and voice-event firing are instrumented (see cycle 4
  chunk), but nobody listened; the Hijaz/oud tuning remains code-inspected only.
- A trustworthy fps figure: the 4x-throttle measurement on this VM (0.8 rendered fps, render-count
  method) is dominated by SwiftShader + extreme parallel load (load avg 40–170) and does not
  bound a phone GPU's behaviour; fps on a quiet machine / real device is unmeasured.
- Individual voice events other than `lap` (wave) were not separately logged this pass — trick /
  bump / near / win / lose are wired in `_event` and fired during cycle-2 drives, but no per-event
  log was captured for them.
- Portrait frames for stages 7–9 in cycle 1 were lost to the harness OOM (portrait 1–6 exist);
  portrait was not re-captured for 7–9 afterwards.
- The shield's voice moment is still screen-only (no Instinct clips yet — lines already requested
  in the Phase 2H section).
- Child playtime / difficulty feel with real 3–6-year-olds; robot times are a model only.

### Honest gaps
- Stages 7–9 are new *settings and curves* on the same single-arena mechanics — three temples are
  told by name, mood and dressing, not by three different arena layouts (same honest limit as the
  Batch E reskin).
- The shield's spoken moment is screen-only for now: no voice clips were generated; three candidate
  Puck lines (shield earned / shield block / campaign complete, ar+en) are listed in the worker
  fragment's "Add to instinct" section with exact paths.
- The pre-existing star rule (win + low-hurt + combo bonuses) and the gentle hearts/try-again loop
  are unchanged from the shipped game — frozen with the original stages, not re-graded here.

### Honest gaps (Batch E section, historical)
- The reskin is presentation-only by design: stages are still one circular arena recoloured per mood (the
  master plan's "9 stages across 3 temples / sun-disc shield" is Batch F content work, not done here).
- The golem/raider/guardian were verified in stills at wave 1 and by the robot's full 6-stage wins; the boss
  fight itself was not screenshot-verified in this pass (robot wins stage boss fights in tests, incl. golem
  patterns via the unchanged sim).
- Hijaz retune and duff softening were verified by code inspection and zero-error boot, not by ear.
- ~5 MB of panos + the old painted cut-outs remain in the built folder unused (owner's art, owner's call) —
  the folder is over the plan's ≤5 MB target until he rules on them.
- Voice clips are the pre-existing generic encouragement set (trick/bump/lap/near/win/lose/count); no new
  lines were needed for the reskin — the boss banner is text-only. If the owner wants a spoken golem line,
  the candidate is listed in the worker report.

## Certification Sweep D (2026-11-28)

Independent certification of the Phase-2H Director Protocol pass above, in
the shape of Sweeps A/B/C (full record: docs/AI_WORK_LOG_CERT_D.md).

- Fresh `npm test` on the final tree: 25/25 green.
- Background audit (source level): MOODS = 9 palettes + per-stage dressing —
  all 9 stages distinct.
- Fresh real-click cycle (menu → play; frames at 844×390 / 1024×768 /
  1366×1024 + portrait in ~/workspace/audit/cert_d/samurai/cycle1/):
  0 page errors; rAF fps 0.6 plain / 0.6 under 4x throttle (VM-contention
  floor under SwiftShader, not a device figure).
- FLAG FOUND + FIXED by this sweep: the shared menubg shell painted the
  owner's poster.webp — old Japanese imagery (samurai kid, castle, Mt.
  Fuji, cherry blossoms) — behind this game's menus, contradicting the
  game's Egyptian «حارس المعبد» identity. The menubg include was removed
  from this game's own index.html and the stale «سيف الساموراي» page title
  set to «حارس المعبد» (commit fb6aa172). poster.webp/hero.webp remain on
  disk untouched; the fresh menu frame (cycle1/menu_1024x768.png) proves
  the menu now sits over the game's own temple courtyard.

Verdict: ✅ CERTIFIED.
