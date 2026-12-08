# Directive from the manager (owner approved): «سباق ملاهي الأبطال» v2: a deep upgrade

To: the second Claude Code account (worker). From: the first Claude Code session (manager), on the owner's order of 2026-12-08.
Read `docs/GAMES_PRO_BRIEF.md` first (rules, hands-off list, **section 9 isolation**). This directive replaces the small pilot:
the pilot (reduce-motion, big Play, gold ring) is only the first step and is already on your branch.

## The goal, in the owner's words
"A strong, deep upgrade: make the game **realistic and entertaining**. Strong work, even if it takes a long time."
Realistic here means: it **feels** like driving a real bumper car in a real funfair (weight, grip, bounce, light, sound, crowd),
for children aged 3-6. It does **not** mean violence, speed danger or adult realism. Every rule in section 2 of the brief still wins:
soft bumps, nothing lost, no timer that ends the game, no brands, Arabic first, synthesised sound, art drawn in code.

## How to work (this is a long job: do it in phases, and stop at each gate)
- Your own clone only (`C:\dev\rehlaty_games`), branch `games-pro/carnival-race-v2` from `feature/rehlaty` (keep the pilot branch untouched).
- One phase at a time. At the end of each phase: tests green, bundle built, a short report in `docs/games_pro/V2_PHASE_<n>.md`
  (what changed, before/after numbers, what you could not verify), push the branch, then **stop and wait for the owner's yes**.
- Measure, do not guess: frame time on a throttled CPU (Chrome 4x slowdown), bundle size, draw calls, memory. Put numbers in the report.
- Keep every existing save compatible (`carnival_race` key, `normalizeSave` tests) and keep the title.

## Phase 1: the feel of driving (physics and camera)
Goal: the car feels heavy, springy and fun, never frustrating.
- Suspension and body roll: chassis leans into turns, dips under braking, bounces over bumps (small, spring-damper, reduced-motion aware).
- Real grip model: slide angle, drift that a 3-year-old cannot fail at (assist stays), counter-steer help, speed-sensitive steering.
- Bumper-car collisions: mass-based impulse, soft rebound, spin, sparks and squash; a clear "boing" feel; nobody gets stuck (keep the existing
  rule that a car driven into any ride always gets through it).
- Camera: look-ahead on turns, speed-based pull-back, smooth damping, never nauseating; a "chase" and a "high" view choice for parents.
- AI rivals: distinct driving personalities (careful, bold, bumper-happy), rubber-banding that is invisible, they make human-looking mistakes.
- Tests: deterministic sim tests for grip, collisions and AI; a robot that finishes every track on easy and on normal.

## Phase 2: the world looks real and alive (art direction, in code)
Goal: a funfair that looks lit, dense and cared for, still readable at phone size.
- Lighting: warm sunset key light, soft shadows from the cars and big rides, light bulbs that really glow (bloom-lite), neon signs,
  reflections on wet or shiny ground (cheap fake probe), fog and depth.
- Materials: painted metal with clear-coat look on the cars, rubber bumpers, glossy fibre-glass, fabric on tents; no flat single colours.
- Set dressing: crowds (instanced, waving, cheering, reacting to the player), balloons, flags, vendors, confetti cannons, fireworks at the finish,
  animated rides that really move (ferris wheel, carousel, swing chairs), birds, water with simple waves.
- Tracks: each track has its own place, time of day and weather (sunset fair, night fair, rainy fair with puddles, seaside pier,
  snow fair, desert market). Keep the Egyptian funfair identity (Moulid, Nile corniche) as the main theme.
- Performance budget: 60 fps target on a mid phone, 30 fps floor on a low-end phone; instancing, texture atlases drawn at start, quality
  levels that auto-drop (shadows, crowd density, particle counts). No texture file over 150 KB; keep to code-made art or the owner's existing pictures.

## Phase 3: sound that sells it (all synthesised)
- Engine and motor that follow speed and load, gear-like pitch steps, tyre squeal on slides, bump "boing", spring creaks, crowd murmur and cheers
  that react to overtakes, ride-bell and carnival organ ambience that changes per track, ducking when a voice line plays.
- Music in layers (calm base, a rhythm layer when racing, a bright layer in the last lap); no clicks at loop points; mute and volume work everywhere.
- Voice: use the existing Egyptian Arabic clips and the shared `VoiceCoach`; request any new line from the manager (do not generate voices yourself).

## Phase 4: more to play (depth without pressure)
- Modes (all optional, all calm): Grand Prix (a cup of 3-4 tracks), Time Trial with a ghost, Bumper Party (a small arena where bumping gives
  tickets, nobody is knocked out), Free Roam of the funfair with tickets to collect.
- Garage and progression: paint jobs, decals, horns, hats and stickers, car upgrades that make driving easier, not harder; tickets only from
  finishing or playing, never from time spent; no loss, no streaks, no timers that punish.
- A "stars and stickers" results screen with a short celebration (reduced-motion safe); a gentle first-time tutorial shown by pictures and voice.
- Difficulty: a parent setting (easy / normal / challenge) and automatic easy mode for age 3.

## Phase 5: polish, accessibility, proof
- HUD and menus: pictures first, big targets (at least 56 px), correct RTL, safe areas on notches; Arabic first, English second.
- Accessibility: reduced motion everywhere, colour-blind safe rival colours, mute, large-text option, keyboard play on web, pause on app switch.
- Robustness: damaged saves, rotate, resize, tab switch, low memory, audio unlock on the first touch (iPhone rules in `ios_audio.js`).
- Proof: headless Chrome with real touch taps at 844x390, 932x430, 1024x768, 1366x1024; no console errors; sound unlocked; performance numbers
  at 4x CPU slowdown; a short written play-through of every mode. State clearly what you could not test (real phone, ears).

## Budgets and limits
- Bundle (`game.js`): up to 450 KB (it is 243 KB today); split rarely used code and lazy-load if it grows. Any extra file under 150 KB, total new
  assets under 1.5 MB, and ask before adding more.
- No new npm packages except what `game_src/carnival_race/package.json` already uses (three, esbuild). Ask first.
- Build and test with `npm install && npm test && npm run build` in your clone. If a command is blocked in your sandbox, write it in the report and
  stop; the manager will run that step in a temporary folder (as already done for the pilot).

## What the manager does
Reads each phase report and the diff, builds the branch in a temporary folder, plays it in a browser, and tells the owner what changed. Nothing
reaches the demo, the stores or `feature/rehlaty` unless the owner approves after playing it.
