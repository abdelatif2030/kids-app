# REVIEW — baby_and_pet «بيبي وصاحبها الصغير / Baby & Pet»

Gentle care game for ages 2–4 (girls' world, game 3 of the section plan).
Pick a friend — baby 👶, kitten 🐱, bunny 🐰, puppy 🐶 — then care for it with
four big step buttons (Feed 🍼, Bath 🛁, Brush 🪮, Sleep 🌙, any order). The
friend shows its need (hungry, muddy, towel, sleepy), each step plays its pose
and a praise line, and a finished friend gives a big hug. Caring for **all
four friends = ONE star** (never for time). No timers, locks, coins or
failing — a wrong tap does nothing bad. Source:
`game_src/girls_games/src/pet/main.js` + shared `src/kit`; DOM game (no
canvas — draw calls N/A; DOM node count + fps recorded instead).

## Inventory — the game's real "levels"

The level is a **Journey**: 4 friends × 4 care steps = 16 rewarded actions,
then the finish card. Six places (🗺️ dialog) repaint the room behind the
same care loop; every place uses a different painted background.

| # | Friend | Steps (each shows a need → doing → done pose) | Backdrop |
|---|---|---|---|
| 1 | baby 👶 | feed (hungry→bottle) · bath (muddy→bath) · brush (towel→brush) · sleep (yawn→sleep) | place picture |
| 2 | kitten 🐱 | same four steps, kitten poses | place picture |
| 3 | bunny 🐰 | same four steps, bunny poses | place picture |
| 4 | puppy 🐶 | same four steps, puppy poses | place picture → ⭐ finish |

| Place | Nursery 🍼 | Garden 🌳 | Bathroom 🛁 | Barn 🐄 | Cozy cabin 🏔️ | Rainbow room 🌈 |
|---|---|---|---|---|---|---|
| bg | bgp_1 | bgp_2 | bgp_3 | bgp_4 | bgp_5 | bgp_6 |

Background-identity check: the six bgp pictures are six different painted
rooms (verified in the places-dialog frames, all sizes); the care stage
itself is the room picture, so no two places look alike.

## G6 certification (2026-11-29) — driver `~/tools/recorder/g6_cert.mjs`

Real mouse clicks, full Journey to the star at 844×390 / 1024×768 /
1366×1024 / 390×844 (portrait), frames + logs in
`~/workspace/audit/g6/baby_and_pet/<cycle>/`.

### Cycle 1 (committed bundle) — ❌ 3 defects, all fixed

The full journey already passed at every size (star posts 4, friend item
posts 16, exit post ✓, AudioContext `running`, fps 35.1 @1× / 32.4 @4× at
1024×768, 34 DOM nodes, no art 404s). Three real defects:

1. **❌ No voice clips at all.** The kit's VoiceCoach is configured with
   `{trick: 3, win: 2}` clips under `voice/<lang>/`, but the game shipped
   with **no voice folder** — `voice/ar/trick_1.mp3`, `trick_2.mp3`,
   `win_1.mp3` all **404** at every size, and the coach fell back to
   speechSynthesis (17–19 TTS calls per size in headless; in the app
   WebView that fallback is silent, so the game's spoken praise simply
   never played). **Fix:** the five standalone girls games now carry the
   same pre-generated clip set girls_world already had, in their own
   `voice/{ar,en}/` folders (trick ×3 + win ×2 per language, 10 clips,
   332 KB) + a guard test (`test/voice_assets.test.js`) so the folders
   cannot silently vanish again.
2. **❌ Places card taller than the screen (shared kit).** The 🗺️ places
   card overflowed the viewport at **all four sizes**; at 844×390 the card
   ran −38…428 px against a 390 px height — the title «اختاري مكان!» was
   half-cut at the top and the OK button «تمام» was cut at the bottom.
   **Fix (kit CSS):** `.gk-card` capped at `max-height:96%` with
   `overflow-y:auto`; place tiles `min-height` 19u → 16.5u; a
   `@media (max-height:500px)` compaction (smaller card padding, tiles
   13u, OK button min-height 52px).
3. **❌ Portrait friend-picker spilled off-screen.** At 390×844 the four
   pick cards (min-width 92 px, one row) measured 404 px wide — the
   puppy and baby cards hung off both edges (−7…85 and 305…397 vs 390).
   **Fix (pet CSS, portrait):** cards `min-width:72px`, picker wraps.

Harness notes (not game defects): the 4 page "errors" in the cycle-1 log
were my own driver's Again-check referencing a Node-side constant inside
the page (fixed in the driver); `ui/kit/back.webp` 404s only under the
harness server root — the file exists at `assets/ui/kit/back.webp` and
`shared_controls.js` resolves it correctly in the app layout.

### Cycles 2–3 (first fixed build) — journey clean, one residual ❌

The full Journey, voice, keyboard, places switching, Again and exit all
passed at every size (0 page errors; star posts 4, item posts 16 per
cycle; fps 33.7/31.4 and 30.7/30.2 @1×/@4×). **But** the places-card
*container* still overflowed at 1024×768 and 1366×1024 (card −32…801 vs
768) — every control inside it was visible, only the panel's own
background bled past the screen edge, so these two cycles do **not**
count as clean. A probe found the mechanism: the card is a flex item
whose automatic minimum size (its content height) defeats `max-height`,
so the cap never applied. **Fix, round 2 (kit CSS):** `.gk-card` gets
`min-height:0` + a `max-height:96dvh` backstop, and the card metrics
slim down (padding 4u→2.6u, place tiles 16.5u→13u, tighter places
gap/margin, `.gk-btn` min-height 13u→10.5u). Probe after the fix at
1024×768: card rect 6,1 → 1011×766, fully inside, no internal scroll,
title 35…105, OK button 625…733.

### Cycle 4 (final build) — ✅ clean

All 4 sizes ok: **0 page errors, 0 overflow at every checkpoint**
(open / places / mid-play / finish — the card container included);
voice requests all **200**; star posts 4, item posts 16, exit post ✓;
keyboard Enter opens places; place switch changes the background.
fps (headless SwiftShader, 1024×768): **33.0 @1× / 32.1 @4× CPU
throttle**; 34 DOM nodes.

### Cycle 5 (final build) — ✅ clean, second consecutive

All 4 sizes ok again: 0 errors, 0 overflow, star posts 4, item posts
16, exit post ✓, voice 200s. fps **32.0 @1× / 33.0 @4×** (1024×768).

### Final review (as if new)

Re-eyeballed the cycle-5 frames fresh: the picker is bright and every
friend is fully on-screen in portrait; the care stage reads clearly — the
friend large in the room, the needed step pulsing gold, done steps green;
the towel/brush poses are unmistakably different states; the places
dialog sits whole inside the screen at every size with all six rooms and
the OK button visible; the finish card is centred with its single star
over the sleeping puppy. Judging stays kind everywhere — the game has no
fail state at all. **Verdict: PASS — two consecutive clean rounds
(cycles 4 and 5) on the final build, 5 cycles total.** Playable zip:
`baby_and_pet_playable.zip` on the delivery bridge (Drive id
1W9SHuIyJ5pvNyUOPgF5NOSrsDK3B4HsR, 3,319,160 bytes).

### Decisions / changes (this certification)

- `game_src/girls_games/src/kit/kit.js` — places-card fit: height cap that actually applies (min-height:0 + 96dvh backstop), slimmer card metrics, short-screen compaction (shared by all five G6 games; girls_world's own bundle is untouched).
- `game_src/girls_games/src/pet/main.js` — portrait picker card fix.
- `assets/games/baby_and_pet/voice/{ar,en}/` — 10 pre-generated praise clips added (same set as girls_world).
- `game_src/girls_games/test/voice_assets.test.js` + `package.json` test list — regression guard. Suite: **46/46** (was 40).
- Bundle rebuilt: `assets/games/baby_and_pet/game.js` (local esbuild renames minified identifiers vs the previously committed bundle — cosmetic; the inlined audio data is byte-identical).
- Save shape unchanged (the game keeps no save; it posts `{type:'star'}` / `{type:'item', kind:'friend'}` to the app/hub, which own progress). id/placement untouched.

## غير مؤكد

- Real-device behaviour and fps (iPhone/Android WebView with a GPU) — all numbers here are headless SwiftShader on a shared 1.5-CPU cell; the 4× figure is an environment floor, not a device measurement.
- Audio *by ear* — voice clips and music verified by request log (all 200), AudioContext state `running`, and the VoiceCoach/music code paths; nobody listened to the mix in this pass.
- The portrait back button can be momentarily overlapped by the guide fairy's animation in screenshots; its DOM rect, visibility and click were verified directly (8,8 → 51×56 at 390×844) and the exit post fires.
- Play inside the girls_world hub uses the hub's own bundle of this game (not rebuilt here); the standalone package above is what was certified.
