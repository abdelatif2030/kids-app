# Review: «الأكول» Chomp Maze — Phase 2B (Batch B3 + rollout 2.7)

## What was reviewed
Audit: the only in-scope game with effectively no music — its Sound class did define a
SynthBase tune, but at vol 0.03 (house norm is 0.045–0.07) with a sparse square line:
present in code, inaudible in play. It was also the fleet's harshest fail state for the
youngest players: 3 ghost catches (5 in easy) ended the maze with a "lost" screen.

## Changed (game_src/chomp_maze)
- Music (B3), in the game's existing pattern (cozy_kit SynthBase `setTune`, no files, no
  packages): `Sound.setMode` now takes 'play' / 'menu' / off. Play = a composed bouncy
  chase loop (triangle melody + walking bass, 126 bpm, vol 0.06); menu = a calm loop
  (92 bpm, vol 0.05). `showMenu()` starts the menu loop; `start()` the chase loop.
- Kind rules (2.7): lives are now a **sweet-count**. `Game.sweets` starts at 3 (easy 5);
  a ghost catch costs one sweet (floored at 0) and Sunny restarts at home — the sim can
  no longer reach a 'lost' state, and no 'lost' event exists. Winning still grades by
  sweets left (all sweets → 3 stars), so care is rewarded without ever ending the game.
  HUD shows 🍬×sweets instead of 🟡×lives.

## Tests & playtest evidence
- Existing tests updated for the rename; NEW test: six consecutive catches — every one
  reports 'caught', the state never leaves 'play', no 'lost' event fires, sweets floor
  at 0, and the maze still completes with 3 stars when sweets are full.
  `npm test` 5/5; `npm run build` ok.
- Real click-flow harness (phase2b_verify.mjs): menu carries the calm tune (vol 0.05);
  clicking level 1 starts play with the chase tune (vol 0.06, 126 bpm); four forced
  catches in easy mode take the HUD from 🍬×5 to 🍬×1 with the game still playing.
  Zero page errors. Frames at 3 sizes in ~/workspace/projects/audit/shots_phase2b/.

## Honest gaps
- The built folder still ships no hero.webp/poster.webp (menu card art) — pre-existing
  gap, unchanged; flagged in docs/AI_WORK_LOG_P2B.md for the art pipeline.
- The now-unreachable 'lost' results branch and its i18n strings remain in main.js as
  dead code (harmless; removing them is a separate cleanup).
- Music was verified as scheduled state (tune object, tempo, volume, ctx running after
  a real click) — headless Chromium cannot prove audibility on a real device.

---

## Phase 2D — Egypt anchor: «مطاردة الحلويات في خان الخليلي / Sweet Chase in Khan el-Khalili» (2026-11-27)

**What changed (name only):** the title «الأكول / Chomp Maze» →
**«مطاردة الحلويات في خان الخليلي / Sweet Chase in Khan el-Khalili»** —
the maze chase now runs through Cairo's famous bazaar alleys. The
Phase 2B conversion stands (audible chase loop, lives shown as sweets
— visible as 🍬×5 in the verified HUD).

**Tested:** `npm test` 6/6 (+1 anchor test); build green; click-flow:
menu title via the harness; gameplay confirmed with a single-click
check — maze HUD with score and sweets, 0 page errors; menu frames at
3 sizes.

**Not done (Batch F):** bazaar dressing (shop-front walls, lantern
dots) is not drawn; the maze art is unchanged. Not tested on a real
device.

---

## Defect fix — levels were practically unwinnable (Barq certification, 2026-11-29)

Barq's certification sweep failed this game: a perfect-knowledge robot won **no**
level in 1,800 s on 3 seeds, easy or normal. Reproduced locally (BFS robot,
240 s cap): **0/16 configurations won**, 45–126 dots left, 11–27 catches each.
Investigation in `game_src/chomp_maze/src/sim.js` found FOUR compounding causes:

1. **The catch teleported Sunny home** (`_reset()` on every catch). Eaten dots
   stay eaten, but the *remaining* dots are always the farthest from home, so
   every excursion was cut short and positional progress was destroyed — the
   endgame was mathematically out of reach.
2. **Turns were sampled at a single instant.** `_movePm` only honoured `want`
   at the exact frame the chomper sat on a tile centre; a direction pressed
   one frame late (at L5+ speeds a tile takes ~165 ms — less than a child's
   reaction time) sailed past the junction, and the player ping-ponged along
   corridors (traced live: 12 s bouncing on row 15 with the target 3 tiles away).
3. **~163–173 dots per maze** — a full clear needs minutes of flawless play.
4. **Ghosts were near-optimal hunters**: greedy distance-minimising targeting
   with a 15% noise nudge, chase mode 50% of the time and 100% on level 8.

**Fixes (identity unchanged — same mazes, ghosts, power fruits, eat-every-dot goal):**
- **Gentle catch** (`_caught()`): Sunny stays on his tile (0.9 s stun, 3 s
  invulnerable); the *ghosts* are sent back to their house and trickle out one
  by one. A catch still costs a sweet (stars only — the no-lose rule stands).
- **Cornering**: a turn pressed within the first 0.35 of a tile still counts —
  Sunny cuts the corner from that tile's centre (the arcade original's feel).
- **Dotted trail, not a carpet**: mid-corridor dots thinned in the constructor
  (junctions/corners keep theirs): 163–173 → **117–126 dots** per maze.
- **Kinder ghosts**: speeds 4.2→3.9 base (easy 3.0→2.8), +0.22/level; scatter
  breaks on a 14 s cycle (8 s scatter / 6 s chase) on *every* level; a third of
  non-frightened turns are a wander instead of the optimal hunt; scared lasts
  8 s (normal) instead of 7.

**Evidence:**
- Robot matrix (two policies — committed-path and child-like: no ghost
  avoidance, slow steering, random distractions): **128/128 wins** across
  seeds {1, 3, 7, 42} × easy/normal × 8 levels, 35–66 s per level, 0–3 catches.
- The original test-suite BFS bot: 16/16 wins, 37–83 s.
- `npm test` **9/9** — new tests lock the fix in: full winnability on every
  level (easy + normal, <180 s), gentle-catch behaviour, cornering.
- **In-browser play-test of the built bundle** (headless Chrome, the game's own
  `start()` flow, robot steering): **16/16 levels won** (age 4 easy + age 9
  normal), 36–52 s each, **0 page errors**. Frame:
  `~/workspace/audit/defect_fixes/chomp_maze_844x390_inplay.png`.

**Honest gaps:** robot players are not children — a real child's first clear
will take longer than 35–66 s (expected ~1.5–3 min, the intended band), and
only the owner's device test proves real-world feel. Not re-certified yet:
Barq's sweep should re-run on this build (his D-cycle was against the old one).
Batch F bazaar dressing still not done (unchanged from Phase 2D).
