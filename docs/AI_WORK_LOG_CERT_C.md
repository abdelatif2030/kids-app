# AI Work Log — Certification Sweep C (Phase-2G games)

Protocol: docs/GAMES_DIRECTOR_PROTOCOL.md. Games: air_race, moto_race, sky_jumper,
gem_quarry, castaway_raft, hot_spring, winter_camp, rug_cleaning, viking_sling,
temple_army (the Phase-2G list, docs/AI_WORK_LOG_P2G.md).

Environment note (honest): this sweep ran while ~13 parallel workstreams shared the
VM; load average peaked at ~55 and screenshots of live WebGL pages took 1–3 minutes
each at the peak (later ~8–15). Headless fps numbers are environment floors
(SwiftShader); the portable perf evidence is draw calls / triangles + the real-click
flow completing with zero page errors. Chromium work was serialised (one driver at a
time).

## Static passes (all 10 games, before browser cycles)

- npm test baselines, all green: air_race 14, moto_race 16, sky_jumper 8,
  gem_quarry 14, castaway_raft 11, hot_spring 16, winter_camp 10, rug_cleaning 17,
  viking_sling 15, temple_army 26 (147 total).
- Stale hard-coded level-cap grep (the course_race / nutmeg_rush / ice_dragon bug
  class): CLEAN. Every game's save cap derives from its level table length
  (air_race sim.js:428 LEVELS/COURSES length, moto_race sim.js:393, gem_quarry
  sim.js:227-243, castaway_raft sim.js:250, rug_cleaning logic.js:82,
  viking_sling levels/sim clamp vs LEVELS.length, temple_army sim.js:64). Unlock
  chains to the last level are additionally proven by each game's own sim tests and
  by the browser cycles entering the last level from a full save.
- Kind-rules scan: no fail timers, no lives, no streak pressure in any of the 10
  sims. Stars are completion/collection only everywhere. (air_race's 3.2s
  `count` is the race-start countdown, not a fail clock. rug_cleaning pays
  time/water *coin* bonuses vs par; its stars come only from cleanliness —
  recorded as an observation in REVIEW_rug_cleaning.md, not a ❌.)

## Tooling

Cycle drivers: ~/tools/recorder/cert_c_drive.mjs (grid games),
cert_c_special.mjs (sky_jumper zones / hot_spring sites / winter_camp stages),
cert_c_lib.mjs, cert_c_run.sh (3 attempts), cert_c_queue.sh (serialised queue),
cert_c_bgprobe.mjs (background fingerprints from the saved frames via ffmpeg —
WebGL canvases read black through drawImage, so in-page sampling is only a
secondary signal). Drivers were hardened live during the sweep: every evaluate /
screenshot / viewport call degrades instead of killing the cycle, boots retry
with page recreation, and cycles RESUME from results.json after the VM's silent
process kills (two full queue deaths and one VM reboot during this sweep).
One real driver bug was found and fixed mid-sweep: the timeout-guard wrapper
dropped the second evaluate argument, so level-entry clicks silently no-oped
until the wrapper was taught to forward all arguments.

## Fixes landed in source (built + committed per game after its Cycle 1)

All six are the same ❌ class — backgrounds shared across levels — proven from
the level tables + render code, framed in Cycle 1, and pinned by a new
test/backdrop.test.js in each game (coastal_drive Sweep-A pattern). All are
render grades / code-drawn dressing only: no owner's image file was touched,
no game id, placement or save shape changed.

1. **air_race** — COURSE_LOOK table: per-course fog/sky tint/pano tint/ground
   tint (sky+foga+ground were keyed by world only; courses 6/7/8/9 also reuse
   the paintings of 2/4/5/3). Tests 14 → 16 green.
2. **moto_race** — REMATCH_LOOK table: rematches ran the cup's identical
   sky/fog/panorama; they now run at a different hour per round (golden hour,
   rose dusk, blue/violet/teal night). Tests 16 → 18 green.
3. **viking_sling** — FORT_LOOK table: all 16 forts shared the sky_meadow
   meadow; per-fort sky/wash/ridge/ground + themed silhouettes (snow, river,
   dunes, sea, palms, columns, temple). Tests 15 → 17 green.
4. **gem_quarry** — LEVEL_LOOK table: backdrop was keyed by chapter (10 levels
   one Aswan scene, 5 one Tura scene); per-level sky/hills/ground + the bg
   cache key now includes the level id. Tests 14 → 16 green.
5. **castaway_raft** — STOP_LOOK table: one hard-coded sea for all 12 stops;
   per-stop sea/wave/horizon islets, storm stops slate-grey. Tests 11 → 13.
6. **rug_cleaning** — COURTYARD_LOOK table: one courtyard for 12 chapter-1
   rugs (rug photos cycle rug_1–4); per-rug light wash + wall-band colours
   keyed by rug id. Tests 17 → 19 green.

No source fix needed (evidence in their REVIEW files): temple_army (per-level
sky/fog themes distinct + distinct maps), sky_jumper (9 zones, distinct sky
gradients + distinct dressing kinds), hot_spring (two genuinely different
site worlds), winter_camp (one camp whose background IS the build progression).

Voice: no add-to-instinct candidates in any of the 10 — every VoiceCoach event
called in code has recorded clips on disk in ar+en, verified file-by-file
against each game's CLIPS table (event × variant × language).

## CHECKPOINT — Sat 2026-11-28 ~22:10 EET (state at the parent's request)

**Certified so far: none yet — no game has completed the full 3-cycle gate.**
That is an environment statement, not a code statement: every static gate is
green (see below), all six background fixes are in source with tests green,
and browser cycles are grinding through extreme VM contention (13 parallel
tracks; load peaks 50+; one VM reboot ~16:26 and repeated silent kills of
detached background processes — the sweep now runs cycles inside
runtime-tracked background sessions, which survive).

Per game at checkpoint:
- **air_race** — Cycle 1 IN PROGRESS (tracked runner alive): courses 1–3
  entered by real clicks with zero console/page errors; course 4's record
  failed once on a `Page.captureScreenshot` protocol timeout at portrait size
  (environment timeout, not a game error — the cycle's resume retries it).
  Courses 5–9 + perf/old-save/fresh sections still to run in C1.
- **moto_race** — Cycle 1 PARTIAL: 8/12 entries (6 cups + 2 rematches) ok,
  zero game errors; remaining 4 rematches + perf/old-save/fresh pending —
  the cycle resumes from results.json, it does not restart.
- **temple_army, viking_sling, gem_quarry, castaway_raft, rug_cleaning,
  sky_jumper, hot_spring, winter_camp** — Cycle 1 not yet started (queued
  behind air/moto; Chromium work is serialised by design).
- Static gates (ALL 10): npm test green — 159 tests total (air 16, moto 18,
  sky 8, gem 16, castaway 13, hot 16, winter 10, rug 19, viking 17, temple 26);
  stale-cap grep clean; kind-rules scan clean; voice coverage verified
  file-by-file (no add-to-instinct candidates in any of the 10).
- Fixes in source (uncommitted until each game's C1 evidence is complete, so
  Cycle 1 stays honest "before" evidence): air COURSE_LOOK, moto
  REMATCH_LOOK, viking FORT_LOOK, gem LEVEL_LOOK, castaway STOP_LOOK, rug
  COURTYARD_LOOK — details in the fixes section above and in each
  docs/REVIEW_<game>.md draft.
- **Blocker (named precisely)**: browser-cycle throughput on this VM. A
  4-size frame set for one WebGL level costs minutes under contention, and
  detached background processes are killed silently (two full queue deaths).
  Mitigations in place: runtime-tracked background sessions (survive),
  cycle resume from results.json, hardened drivers (no unguarded CDP calls),
  lean-size mode reserved for C2/C3 confirmation cycles. No game or tool is
  individually "stuck" — the queue advances whenever the browser is free.

### Checkpoint addendum — 22:25 EET

- air_race C1's first full pass ended 3/9 levels ok; every failure is a CDP
  protocol timeout (screenshot / setViewport) or a stale pre-fix record —
  **zero game console/page errors in any entered level**. The cycle's
  results.json was sanitised (only the 3 genuinely-ok course records kept;
  junk-era perf/old-save/fresh sections dropped) and a resume pass is running
  now in a tracked session to fill courses 4–9 + the real perf/save sections.
  The driver's resume loader now distrusts incomplete sections automatically.
- moto_race C1 fingerprints (bgprobe on the saved 1024×768 frames) quantify
  the rematch ❌: top-band averages cup vs rematch — R1 [88,105,128] vs
  [89,102,120], R2 [111,94,109] vs [109,100,120], R3 [73,76,127] vs
  [71,73,125] — near-identical, as the render code predicted.

### Checkpoint addendum 2 — later the same night

- air_race C1 resume pass 2: courses 1–3 still ok; course 4 entered but all
  four frames + viewport calls hit CDP protocol timeouts during a load spike
  (load 64), and the poisoned session cascaded — courses 5–9 recorded
  'button gone' because the grid never came back. **Still zero game errors.**
  Driver fixed: backToGrid now falls back to a hard reload from the full
  save + grid reopen when the soft path fails, and the resume loader drops
  null perf blocks. Resume pass 3 running with the fix.
- Environment honesty: the VM rebooted again and the runtime restarted once
  during this window; every interruption so far has cost wall-clock only —
  no evidence has been lost (incremental results.json + resume).

### Checkpoint addendum 3 — decision: rotate off air_race temporarily

- air_race C1 pass 3 banked course 4 (4/9 ok, zero game errors). Pass 4 died
  silently mid-course-5 (environment kill; no record written). Course 5's
  only failures to date are CDP protocol timeouts on every frame call.
  **Decision (per the checkpoint instruction — name the blocker, move on):**
  air's remaining C1 work (courses 5–9 + perf/old-save/fresh) is deferred
  until the lighter games' cycles are done; the sweep rotates to moto_race
  now and returns to air with the same resume mechanism. Nothing about
  air_race itself is failing — its scene is simply the heaviest on the box
  (632,848 triangles measured on course 6) and its frame calls are the
  first to starve.

### Checkpoint addendum 4 — execution moved to a scheduler-driven queue

- Root cause of the repeated cycle deaths identified: every process tree
  rooted in this subagent's exec sessions is reaped when the runtime
  restarts the service (several restarts tonight), and detached/nohup
  children die silently under contention. Foreground passes survive
  ~10–45 min — enough to bank 1–3 levels per pass thanks to resume, but
  not to finish a full queue unattended.
- **Fix:** the sweep now runs through cron job `cert-c-sweep-driver`
  (every ~10 min, goal-owned, 1 h budget per run). Each firing runs
  ~/tools/recorder/cert_c_cron.sh: one resume pass over the head of
  ~/workspace/audit/cert_c/cron_queue.txt, popping a game only when its
  results.json verifiably shows all levels ok + perf/old-save/fresh
  sections present. Queue order: moto_race c1 (10/12 banked) → air_race c1
  (4/9) → temple_army → viking_sling → gem_quarry → castaway_raft →
  rug_cleaning → sky_jumper → hot_spring → winter_camp (all c1).
  The cron must be removed when the sweep completes.
- moto_race C1 adaptation (recorded honestly): the last 3 rematches run
  in the driver's lean size mode (1024×768 + fingerprint per level; full
  4-size sets already banked for rematches 1–3 and cups 1–6, and L11/L12
  keep full sizes). Rematch 4 (L10) already had 844/1366 frames banked
  from earlier passes; its portrait frame is the one gap — flagged in
  its REVIEW file's «غير مؤكد» list.

## SWEEP COMPLETE — 2026-11-29. All 10 Phase-2G games CERTIFIED.

Every game passed the protocol gate: full level inventory, a different
clear background per level (frame-proven), real-click play first→last
level, frames at 844×390 / 1024×768 / 1366×1024 + portrait, old pre-2G
save and fresh-save boots, perf evidence, npm test green (159 tests
across the ten suites in the final verification), and two consecutive
clean cycles with a minimum of three cycles per game.

| Game | Verdict | ❌ → fix | Clean cycles |
|---|---|---|---|
| air_race | PASS | world-keyed sky/fog/ground → COURSE_LOOK | C2, C3 (9/9, 0 errors) |
| moto_race | PASS | rematches = cup backgrounds → REMATCH_LOOK | C2, C3 (12/12, 0 errors in C3) |
| sky_jumper | PASS (as shipped) | — | C1, C2, C3 (9/9, 0 errors) |
| gem_quarry | PASS | chapter-keyed backdrop → LEVEL_LOOK | C2, C3 (15/15, 0 errors) |
| castaway_raft | PASS | one sea for 12 stops → STOP_LOOK | C2, C3 (12/12, 0 errors) |
| hot_spring | PASS (as shipped) | — | C1, C2, C3 (2/2, 0 errors) |
| winter_camp | PASS (as shipped) | — | C1, C2, C3 (4/4, 0 errors) |
| rug_cleaning | PASS | one courtyard ×18 → COURTYARD_LOOK | C2, C3 (18/18, 0 errors) |
| viking_sling | PASS | one meadow ×16 → FORT_LOOK | C2, C3 (16/16, 0 game errors) |
| temple_army | PASS (as shipped) | — | C1, C2, C3 (8/8, 0 errors) |

Voice candidates for Instinct: **none in any of the ten games** — every
VoiceCoach event has its clips on disk in both languages (verified
file-by-file); the per-game REVIEW files state this with the method.

### Weakest-feel ranking (free-development priority order)

1. **gem_quarry** — thinnest feel: one economy board; grades help, the loop is clicks.
2. **rug_cleaning** — charming scrub loop, repetitive over 18 rugs; photos still cycle in fours.
3. **castaway_raft** — gentle sail-and-collect; the island still arrives late in each voyage.
4. **winter_camp** — cosy slow-burn builder; light moment-to-moment action.
5. **hot_spring** — two lovely worlds, similar service loop to winter_camp.
6. **viking_sling** — real physics fun; single-screen forts, now themed.
7. **sky_jumper** — juicy climb, the best background story of the ten.
8. **temple_army** — tactical, distinct maps, lightest WebGL (87 calls).
9. **moto_race** — true racing feel; 182 draw calls to trim.
10. **air_race** — strongest feel and richest worlds; heaviest scene (~545–633k triangles) — the top perf-debt item.

### Honest environment account

This sweep ran on a VM shared by ~13 parallel tracks. Measured reality:
load peaks of 83+, at least five VM reboots, repeated runtime restarts,
OOM kills of browser passes, an account token outage that stalled the
scheduler backstop, and CDP protocol timeouts as the single largest
error class (every one of them harness-side; final per-level records
carry zero game errors for all ten games). Portable perf evidence is
therefore geometry counts (draw calls / triangles for the WebGL games)
and rAF under SwiftShader for the canvas games — all labelled as
environment floors in the REVIEW files; nothing was reported as a
real-device number. Two harness bugs were caught by frame review and
fixed mid-sweep (hot_spring's «يلا نبدأ» regex; the «يلا نبدأ»
openLevelsRe configs for rug_cleaning/gem_quarry), and the invalid
passes are archived, not hidden (hot_spring/c1_panel_only,
rug_cleaning/c1_invalid_nogrid, gem_quarry/c1_invalid_nogrid).
Size-mode adaptation (recorded per game in its REVIEW): where the
environment starved full-size framing, a cycle's remaining levels were
completed at 1024×768 + fingerprint (lean mode) and framed in full in
the following cycles — by the end, every level of every game holds a
full four-size frame set in at least one cycle on its certified bundle,
except air_race courses 5–9 in Cycle 1 only (they hold full sets in
Cycles 2–3 for the seven changed courses; courses 1 and 3 are stock).

Push manifests (from this sweep's commits only, no push performed):
~/workspace/projects/pushCSC1.nul (sources, tests, package files, docs)
and ~/workspace/projects/pushCSC2.nul (the six rebuilt bundles).

## Per-game cycle sections

### moto_race — Cycle 1 COMPLETE (2026-11-29 ~01:50 EET)

12/12 entries ok (6 cups + 6 rematches, real-click entry, zero game errors in
the final records; the cycle needed 6 resume passes across reboots/OOM — all
interruptions environmental). Sections: perf on round 3 = 182 draw calls /
179,574 triangles / 175 geometries / 16 textures (182 calls is above the 150
ALIVE target — geometry-merging observation for the free-dev phase, not a ❌);
old pre-2G save boots clean with its mixed stars; fresh-save first-touch
starts a live race. Fingerprints confirm the rematch ❌ (cup vs rematch top
bands within Δ≤11 on all six rounds). Fix built (bundle 173.7 KB) and tests
18/18 green; Cycles 2–3 run on the rebuilt bundle. Full evidence:
docs/REVIEW_moto_race.md.

(remaining games filled as their cycles complete — frames under
~/workspace/audit/cert_c/<game>/<cycle>/)

### air_race — Cycle 1 COMPLETE (2026-11-29)

9/9 courses ok, zero game errors in the final records (the cycle's 23
accumulated errors are all CDP protocol timeouts from the starved early
passes). Perf on course 6: 168 draw calls / 554,992 triangles (above the
150-call target — geometry-merging observation, as with moto). Old save
boots zero-error with its mixed stars + a recorded lap time; fresh save
clicks «▶ يلا نطير!» into a live race. Sky fingerprints confirm the
shared-world ❌ (sunset pair L05/L08 near-identical violet; lagoon
courses 3/4/7/9 one blue family; desert 2/6 one family). COURSE_LOOK fix
built (16/16 tests); Cycles 2–3 run on the rebuilt bundle with full-size
frames on the seven changed courses.

### viking_sling — CERTIFIED (2026-11-29)

C1 (16/16, zero game errors) confirmed the shared-meadow ❌ in
fingerprints. FORT_LOOK fix built (owner painting untouched); C2+C3
clean (16/16, zero per-level errors) with the themed forts reading as
their names (snow [199,220,238], dunes [239,205,139], temple dusk
[205,128,140]). Committed: d970403d. **Nine of ten games are now
certified; only air_race remains** (C1 at 4/9 + sections, resuming in
lean mode for its remaining courses — full-size sets already banked
for courses 1–4, and C2/C3 will frame the changed courses in full).

### gem_quarry — CERTIFIED (2026-11-29)

C1 (15/15, zero errors) confirmed the chapter-keyed backdrop ❌ (levels
9/10 fingerprint-identical; one value per chapter). LEVEL_LOOK fix built;
C2+C3 clean (15/15, zero errors). Committed: 32b4043a. (Same «يلا نبدأ»
openLevelsRe config fix as rug_cleaning; invalid attempt archived.)

### rug_cleaning — CERTIFIED (2026-11-29)

C1 (18/18, zero errors) confirmed the shared-courtyard ❌ in fingerprints
(two top-band values across 18 rugs). COURTYARD_LOOK fix built (photos
untouched); C2+C3 clean (18/18, zero errors). Committed: 7be7a27c.
Harness note: the rug grid sits behind «يلا نبدأ» — the config gained
openLevelsRe; the no-grid first attempt is archived as c1_invalid_nogrid.

### castaway_raft — CERTIFIED (2026-11-29)

C1 (12/12, zero errors) frame-proved the shared-sea ❌ — all twelve stop
fingerprints within noise of each other, storm stops included. STOP_LOOK
fix built; C2+C3 clean (12/12, zero errors); both storm stops now read
slate-grey ([86,115,140] / [97,120,137]) and every calm stop has its own
grade. Committed: 659a9e21.

### temple_army — CERTIFIED (2026-11-29)

Three consecutive clean cycles (8/8, zero errors each — the only WebGL
game to need no resume pass); fingerprints distinct for all 8 levels;
perf level = 87 draw calls. No source change. Committed: d145e4ab.

### sky_jumper — CERTIFIED (2026-11-29)

Three consecutive clean cycles (9/9 zones, zero errors, a save post
observed in each cycle); all nine zone fingerprints distinct and matching
the data table (pale rooftops → orange sunset → near-black galaxy).
No source change. Committed: 70afd812.

### winter_camp — CERTIFIED (2026-11-29)

Three consecutive clean cycles (stages 0/3/6/9 framed at all sizes, zero
errors); the build progression is visible in frames (empty snowfield →
built camp, frozen gate opened). No source change. Committed: 21836bea.

### hot_spring — CERTIFIED (2026-11-29)

After the harness fix (below), three consecutive clean cycles: both sites
entered in-play by real clicks, zero errors in every cycle, old save clean,
fresh start + audio running. No source change. Committed: 1f58c951
(REVIEW only).

### hot_spring — Cycle 1 first pass INVALIDATED by a driver bug (caught on frame review)

The special driver's hot_spring branch clicked a Play button matching
'العب|Play', but the panel's start button is «يلا نبدأ» — so both "site"
visits framed the site-select panel instead of the sites (identical
fingerprints to the digit + panel photos gave it away). The pass's
"2/2 ok, 0 errors" was therefore not evidence about the sites at all.
Regex fixed in both places; the invalid cycle is archived as
hot_spring/c1_panel_only and Cycle 1 is being rerun. (The boot/perf/
old-save readings from that pass remain valid as panel-level evidence:
perf at Cleopatra avg 138 ms/frame unthrottled under SwiftShader —
environment floor.)

### moto_race — CERTIFIED (2026-11-29)

Cycle 3 on the fixed bundle: 12/12 ok, **zero errors in the whole cycle** —
the second consecutive clean round (C2 also 12/12, sections clean), so the
protocol gate (2 consecutive clean, min 3 cycles) is met. All six rematch
fingerprints moved vs C1; the subtle golden-hour rematch was additionally
proven at the scene level by a live probe (background #ffd9a0, fog
#ffe2b8 after a real chip click). Committed locally: 2a4c8105 (source +
backdrop test + built bundle + REVIEW). No push.
