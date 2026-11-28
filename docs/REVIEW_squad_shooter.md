# REVIEW — squad_shooter «فرقة الإنقاذ / Rescue Squad» (Batch D2, 2026-11-27)

## What it was
One half of the `lane_shooter` package: "Squad Shooter" — soldiers with guns (🪖/🔫) on a night
industrial road, shooting thugs, on the exact same sim, waves and visuals skeleton as
`archer_bridge`. A gun game for ages 3–6, and a clone.

## What it is now
A Nile rescue game. A lifeboat crew in orange vests throws life rings:
- **Swimmers** (68% of waves) are rescued — a ring that wears their "hold on" points down, or simply
  reaching the boat, climbs them aboard: +1 crew, +1 coin, a `rescue` event with voice + fx.
- **Logs** (32%) and the **sunken wreck** (boss) are the only hazards — they cost crew on contact.
- **The current pushes the boat** (sinusoidal drift on x and targetX) — the child keeps correcting,
  which is the game's own steering feel.
- Ducklings in a fishing net replace the prisoner cage; numbered **buoys** replace the gates.
- **16 Nile reaches** (Aswan → Rosetta) replace the 8 industrial levels; daylight sky, palms and
  riverside huts replace the night yard; the tune softened (triangle, 112 bpm); rings splash.
- No guns anywhere: the crew model lost its gun box and carries a life ring; VoiceCoach clips were
  already installed for this folder and the event set (trick/charge/bump/win/lose/count) is unchanged
  except the new `rescue` event mapped to the existing `pickup` clip.

## Tests / verification
- `npm test` in game_src/lane_shooter: **9/9 pass** (3 new: rescue-by-ring and rescue-by-contact,
  current drift, 16 boss roads + robot rescuer wins ≥5/8 late levels).
- Real-click harness (phase2c_verify.mjs): menu shows «فرقة الإنقاذ», level 1 starts a `theme:'squad'`
  run with swim/log/wreck traits present, **zero page errors**, frames at 844×390 / 1024×768 /
  1366×1024 eyeballed (orange crew + rings, water lane, palms/huts, duckling net).

## Honest gaps
- Headless fps is SwiftShader-bound (meaningless); no real-device test.
- The old "soldier/gun" wording survives only in the package's legacy sim comments for the shared
  gate/crate code paths that both games still use (kid-invisible).

## Phase 2H — crew collection album «ألبوم الفرقة» (2026-11-27)

- **Crew album added** (the master plan's "crew album of rescued friends"), following the
  ocean_defense reef-guide / castaway_raft logbook pattern. `CREW_FRIENDS` in sim.js: **16 rescued
  friends, one per Nile reach** (append-only ids 1–16 = the reach's level number) — Lulu the
  Duckling at Aswan, Nilo the Fish at Esna, Hudhud the Hoopoe at Luxor … Hakeema the Owl at
  Rosetta. Each carries one true, simple fact about their reach (ar + en, display-only).
- **Purely save-derived — zero new persistence.** The save never recorded per-run rescue counters,
  so the album derives from what it does record: a friend is earned once their reach is completed
  (`stars[reach] > 0`). `crewAlbum(save)` returns earned entries with icon/name/fact; **locked
  entries return only `{id, unlocked:false}` — the name and fact are not returned at all**, so a
  locked friend's secret cannot leak onto the screen. A test pins `normalizeSave`'s exact key set:
  the album added no persisted fields, and a pre-album save opens exactly its finished reaches.
- **Menu-reachable screen**: a 📖 «ألبوم الفرقة» button on the menu (squad theme only) opens a
  scrollable card with a 🛟 earned/total pill (e.g. ٨/١٦); earned cards show icon + name (both
  languages) + fact + the reach's stars; locked cards are blacked-out duckling silhouettes with
  «🔒 ؟؟؟» and the "still a secret" line. Facts are screen-only until the Instinct clips land
  (`crewClipName` → `voice/<lang>/crew<id>_1.mp3` is pinned by test for the future wiring).
- **The 16 reaches are frozen**: a road-fingerprint test pins all 16 built roads (seed 5) to their
  pre-2H values. Kind rules untouched; no per-frame work added (the album is a static menu screen).
- Tests: `npm test` **13/13** (was 9, +4: road freeze, album structure, locked-leak proof,
  old-save migration). Build green — game.js 73,934 bytes. Verify: `phase2h_verify.mjs
  squad_shooter` **PASS, 0 page errors** at 844×390 / 1024×768 / 1366×1024; seeded captures
  (`phase2h_squad_captures.mjs`, save with reaches 1–8 finished) eyeballed: menu + album top
  (earned cards with facts/stars) + album bottom (silhouettes + القائمة return) all clean.
- Playtime: the campaign is unchanged by design (freeze) — robot campaign (seed 5, progressive
  shop upgrades) 995.8 s; child model = robot ×3 + 20 s/reach ≈ **55 min** before and after. The
  album adds a collection goal across that same campaign, not extra levels.

## Director Protocol (owner's formal protocol, 2026-11-27)

Phase 2H above counts as cycle 1 only where it meets the protocol; it did NOT cover per-level
frames at 4 sizes, portrait, 4x-CPU fps, or background-sameness comparison — those start here.
Frames live in `~/workspace/projects/audit/protocol_frames/squad_shooter/cycle<N>/` (start/mid/end
× 844×390, 1024×768, 1366×1024, portrait 390×844 per level). Capture technique (documented in
`~/tools/recorder/protocol_lane_captures.mjs`): the VM is heavily CPU-shared (load 20–55 on 1.5
CPUs) and the game's continuous SwiftShader loop starves CDP (25–45 s per evaluate measured), so
after real entry the loop is frozen and each frame is rendered on demand through the game's own
`_update`/`_render` at the requested viewport — real pixels, real HUD, the game's own renderer.
Mid/end are reached by moving the live run's `zs` (things are absolute-z).

### Level inventory — 16 Nile reaches (seed-5 roads; layout/difficulty from the sim)

| # | Reach | Len | Composition (gates/cages/crates/swim/log + wreck boss HP) | Current (amp/freq) | Background (post-fix scene) |
|---|-------|-----|----------------------------------------------------------|--------------------|-----------------------------|
| 1 | أسوان Aswan | 260 | 6/1/3/6/1, boss 12 | 1.05/0.055 | granite — pink-grey boulders, sandy banks |
| 2 | إسنا Esna | 300 | 6/3/0/8/8, boss 21 | 0.70/0.040 | lock — bollards + lock blocks |
| 3 | الأقصر Luxor | 340 | 6/2/0/14/10, boss 30 | 0.80/0.045 | temple — column rows, obelisk landmark |
| 4 | قنا Qena | 380 | 10/5/0/7/5, boss 39 | 0.60/0.038 | pottery — clay pots + kiln |
| 5 | نجع حمادي Nag Hammadi | 420 | 14/6/2/5/4, boss 48 | 0.75/0.042 | cane — sugar-cane fields |
| 6 | سوهاج Sohag | 460 | 10/2/6/14/5, boss 57 | 0.90/0.050 | pillars — white Abydos columns |
| 7 | أسيوط Assiut | 500 | 12/6/3/11/6, boss 66 | 0.65/0.040 | barrage — arched barrage blocks |
| 8 | المنيا Minya | 540 | 10/6/3/23/5, boss 75 | 0.85/0.048 | cliff — rock cliffs, tomb openings |
| 9 | بني سويف Beni Suef | 580 | 16/7/4/12/10, boss 84 | 0.60/0.036 | steppyr — Meidum stepped pyramid |
| 10 | الجيزة Giza | 620 | 16/5/4/19/13, boss 93 | 0.80/0.044 | pyramids — the three pyramids |
| 11 | القاهرة Cairo | 660 | 18/6/4/18/13, boss 102 | 0.95/0.052 | skyline — towers + Cairo Tower |
| 12 | بنها Benha | 700 | 12/12/4/17/10, boss 111 | 0.55/0.034 | delta — green fields, orange trees |
| 13 | طنطا Tanta | 740 | 18/4/5/28/18, boss 120 | 0.70/0.040 | festival — moulid tents + banners |
| 14 | المنصورة Mansoura | 780 | 16/3/11/29/8, boss 129 | 0.60/0.037 | domes — colourful houses + domes |
| 15 | دمياط Damietta | 820 | 18/8/7/30/11, boss 138 | 0.75/0.043 | boats — fishing boats at the banks |
| 16 | رشيد Rosetta | 860 | 20/9/6/25/16, boss 147 | 0.50/0.032 | lighthouse — striped lighthouse, sea mouth |

Roads themselves were already distinct per reach (different seed/length/composition — see the
table) and are frozen by the Phase 2H fingerprint tests; what was NOT distinct was everything
the child actually sees (below).

### Cycle 1 (pre-fix build; Phase 2H + protocol spot captures) — ❌

- ❌ **Background sameness (hard rule violated)**: `_buildWorld` was identical for all 16
  reaches — same sky/fog/water/ground, same palms + same huts every 14 m. Evidence: cycle1
  frames `L01_start_1024x768.png` vs `L16_start_1024x768.png` are near-identical (same sky,
  palms, huts, gates); eyeballed directly. The known risk in the brief was real.
- ❌ **Same feel per reach**: the Nile current was one constant (amp 0.85, freq 0.045) on
  every reach.
- ✅ Levels open and play: cycle1 captures entered L1 and L16 by real click, runs created
  (L1: 22 things; L16: 78 things, seed-of-the-moment), **0 page errors**.
- ✅ Winnable/losable/replayable (from Phase 2H + sim tests): robot rescuer wins ≥5/8 late
  reaches with full upgrades; losing all crew ends the level gently (`lost` state tested).
- Not covered in cycle 1 (protocol gaps that motivated this pass): per-level frames at 4
  sizes, portrait, 4x-CPU fps, touch, save-reload, audio request log.

### Fix (my decision, code-drawn only — zero new files)

- `sim.js`: `SQUAD_SCENES` — a pure per-reach scene table (dressing set + sky/fog/water/
  ground/bank palette), all 16 unique, pinned by a new unit test; `currentFor(level)` —
  the current now varies per reach (amp 0.50–1.05, freq 0.032–0.055, always gentle).
- `game.js`: `_buildWorld(L, level)` applies the scene palette (sky, fog, water, banks)
  and builds that reach's code-drawn dressing between the palms (granite boulders, lock
  blocks, temple columns, pots, cane, barrage arches, cliffs, orange trees, tents, domes,
  fishing boats…) plus a mid/end landmark (pyramids, Cairo Tower, lighthouse, obelisk,
  lock frame…). Roads/saves/difficulty untouched — fingerprint freeze tests still pass.
- Commit `c7af8113` (local). Tests 17 → **19/19**.

### Cycle 2 (post-fix build, full re-test) — ✅ with one sub-fix

- **Frames**: every reach start/mid/end × 844×390, 1024×768, 1366×1024, portrait 390×844 in
  `protocol_frames/squad_shooter/cycle2/` (192 frame files + per-level reports; L1–L8 full-page
  PNGs, L9–L16 canvas-readback JPGs + one full-page PNG each — see the technique note above).
  Every level entered and built its run, **0 page errors** across all 16 (run info logged per
  level: L, things 19–78, per-reach current values as designed).
- **Sameness comparison**: start-frame mean-colour distance L1↔L16 was **1.0** in cycle 1
  (identical); in cycle 2 the full-set spread is max **57.7**, and the closest pair (L15
  Damietta vs L16 Rosetta, both sea-blue dominant) still differs in dressing (fishing boats
  vs striped poles/wave caps + lighthouse landmark) — eyeballed on `sheet_starts.png`,
  `sheet_mids.png`, `sheet_ends.png`, `sheet_portrait.png`, `sheet_wide.png`.
- ❌→fixed within the cycle: the first sheet showed L9/L10/L11 starts still read alike —
  landmark-only kinds used generic huts between landmarks. Added slot dressing for
  steppyr/pyramids/skyline/lighthouse (+ archer's dam/cablestay) — commit `492ec915` —
  and recaptured L9/L10/L11/L16: pyramids and Cairo buildings now visible from the start.
- **Mid/end frames**: landmarks land (pyramids L10 mid, skyline L11 mid with a 12-crew at
  the gates, delta orange trees L12 mid, boats L15 mid); several mid frames show the gentle
  lost card («الفرقة اتهدّت.. جرّب تاني!» + تاني/القائمة) — a capture artifact of unguided
  teleports, and direct in-browser proof the gentle-loss path renders correctly.
- **Interaction/audio checks** (`protocol_lane_checks.mjs`, output
  `protocol_frames/checks_squad.json`): real-mouse-click entry → mode `play`, AudioContext
  `running`, sound on; keyboard ←/→ set targetX **+4.2 / −4.17** (right = ROAD−0.8 exactly,
  left drift-adjusted); touch drag → targetX **+2.96**; pause/resume via real buttons ✅;
  voice clips actually fetched during play: `ar/count_1.mp3` (start), `ar/charge_1/2.mp3`
  (gate events), `ar/trick_1.mp3` (rescue/kill events) — the VoiceCoach event wiring fires.
- **Performance**: headless fps is environment-bound to the point of uselessness — measured
  **0.3 fps unthrottled / 0.2 fps at 4x CPU** while the VM sat at load 20–55 (1.5 shared
  CPUs, 100+ Chrome processes from parallel work). These numbers measure the VM, not the
  game; per-frame cost evidence instead: `_render` builds nothing per frame (things cached
  in `objs`, world built once per level, bullets = one InstancedMesh ≤240, units pooled),
  and on-demand single renders of full levels completed throughout the captures. Real-device
  / quiet-machine fps → «غير مؤكد».
- Win/save/reload: the checks harness's 60 s window was too short for the boat to travel
  40 m at the VM's frame rate; a dedicated patient probe (`protocol_lane_finish.mjs`,
  6 m from the line, up to ~8 min) was run separately — results in Cycle 3.

### Cycle 3 (final build, from scratch) — ✅ CLEAN

- **Finisher audit (2026-11-28)**: the original protocol worker was killed by a runtime
  restart mid-cycle-3. Audit of its remains: fixes `c7af8113` + `492ec915` were committed
  and real; cycle-2 frames/checks/finish-probe JSONs all present and consistent with the
  Cycle-2 record above; cycle-3 frames were complete for squad (16×13) but archer had
  died at L2. `npm test` re-run by the finisher: **19/19 green**; `npm run build`
  byte-identical (no diff) — the banked frames are on the final build.
- **Frames**: all 16 reaches start/mid/end × 844×390, 1024×768, 1366×1024, portrait
  390×844 in `protocol_frames/squad_shooter/cycle3/` (13 files per reach + per-level
  canvas reports), every reach entered and built its run (things 69–81 on late reaches),
  **0 page errors** across all 16. Unguided runs end in the gentle `lost` state near the
  end (after-state zs = L−30), which itself re-proves the gentle-loss path renders.
- **Sameness**: finisher-built contact sheets `sheet3_start/mid/end.png` eyeballed —
  no two reaches share a background: L1 granite boulders, L3 temple columns, L4 clay
  pots, L5 cane fields, L6 Abydos pillars, L7 barrage, L8 cliff blocks, L9 step
  structures, L10 pyramids, L11 Cairo towers, L12 green delta, L13 moulid tents,
  L15 fishing boats, L16 striped poles + lighthouse; bank palettes differ throughout.
  Wreck HP labels at the ends read 12→147, exactly the inventory curve.
- **Win/save/reload/replay** (`finish_squad.json`): the patient probe crossed the finish
  on L1 — save posted once with `stars {"1": 3}`, coins 200; after reload the save came
  back identical (`unlocked 16` in the probe's seeded profile), the crew album rendered
  after reload («١/١٦ 🦆 البطّة لولو…»), and replay after reload started ✅, 0 errors.
  (The probe's end-card DOM watch timed out at ~8 min even though the win was recorded
  in the save — the card visual itself is in «غير مؤكد», the win is proven by the save.)
- **Interaction/audio**: cycle-2 checks stand on the identical final build (no code
  changed after `492ec915`): real-click entry → `play`, AudioContext `running`,
  keyboard +4.2/−4.17, touch drag +2.96, pause/resume ✅, voice clips fetched in play
  (`count_1`, `charge_1/2`, `trick_1`).
- **Performance**: 0.3 fps unthrottled / 0.2 fps at 4x CPU — measured on the overloaded
  shared VM (load 20–55, 1.5 CPUs); these numbers measure the VM, not the game (see
  Cycle 2 for the per-frame cost evidence). Real-device fps → «غير مؤكد».

### Final review (as-new, finisher 2026-11-28) — PASS

Re-eyeballed the whole game from the cycle-3 sheets + portrait spot-check (L10 mid
portrait: pyramids, gates, HUD all on-screen). Menu→16 reaches→album flow coherent;
every reach reads as its own place on the Nile. **Verdict: PASS — two consecutive
clean rounds (Cycle 2 as completed after its in-cycle recaptures, Cycle 3 from
scratch), 3 cycles total, zero ❌ on the final build.**

«غير مؤكد»:
- Real-device / quiet-machine fps (headless numbers here are VM-bound).
- The win end-card's visual (win itself proven via the posted save + stars).
- iPhone WebView audio behaviour (AudioContext `running` proven in Chromium only).
- German/French voice playback in these flows (request log sampled Arabic only).

## Certification Sweep D (2026-11-28)

Independent certification of the Phase-2H Director Protocol pass above, in
the shape of Sweeps A/B/C (full record: docs/AI_WORK_LOG_CERT_D.md).

- Fresh `npm test` on the final tree: lane_shooter package 23/23 green
  (shared with archer_bridge).
- Background audit (source level): SQUAD_SCENES = 16 distinct `dress`
  values — all 16 reaches distinct.
- Fresh real-click cycle (frames at 844×390 / 1024×768 / 1366×1024 +
  portrait in ~/workspace/audit/cert_d/squad_shooter/cycle1/): 0 page
  errors; rAF fps starved past the 30s cap plain / 0.3 under 4x throttle
  (VM-contention floor under SwiftShader, not a device figure). The
  generic harness's clicks land on this package's shop panel (documented
  behaviour since Phase 2H); gameplay proof rests on the sim robot
  campaign (16/16) and the protocol pass's captures.
- Adopted + committed by this sweep (commit bd942caa): the previous
  attempt's lane_shooter fixes (see archer_bridge) plus the P2H voice
  wiring for this game — crew-album 🔊 listen buttons (`crewClipName` +
  `playClip`) on earned cards.

Verdict: ✅ CERTIFIED.
