# REVIEW — little_salon «الصالون الصغير» (G6 certification)

DOM game (no canvas): `game_src/girls_games/src/salon/main.js` on the
shared girls kit (`src/kit/`), built with esbuild to
`assets/games/little_salon/game.js`. Certified by the G6 batch under
`docs/GAMES_DIRECTOR_PROTOCOL.md`; evidence = real-click harness cycles
(puppeteer, mouse at element centres) in `~/workspace/audit/g6/little_salon/`
— frames + `results.json` per cycle, no videos (owner's rule).

## What the game is

A beauty salon for ages 2–4. A girl sits in the salon chair; five big
tools are offered — brush, colour wand, bows, hair style, mirror. Each
tool opens a grid of options (a scrollable panel); tapping an option
applies it with sparkle + praise and posts `{type:'item'}`. After
**three different tools** have been used, the **Mirror** button
appears: the makeover is done. **Three clients = one star**
(`{type:'star'}`). No locks, coins, timers or failing.

## Inventory

### Clients (the game's "levels")

| Client | Content | Verified |
|---|---|---|
| 1–3 | ≥3 different tools applied → Mirror | ✅ harness, every cycle |

### Places (backgrounds, kit places dialog)

Six salon rooms via the kit places dialog (bgp_1..6 backdrops, plus
bg_salon1..3 scene art — all files present, all requests 200). Place
switching verified every cycle (background changes, keyboard Enter
opens the dialog). Progress/save lives in the app (star/item posts) —
the game itself keeps no save, by design, same as the other kit games.

## Defects found & fixed

1. **No voice clips (inherited, shared by all five G6 games).** No
   `voice/` folder; the kit VoiceCoach's clips 404'd and it fell back
   to `speechSynthesis` (silent in the app WebView). Fixed before this
   game's cycles with the approved girls_world clip set (Puck;
   `voice/{ar,en}/{trick_1..3,win_1..2}.mp3`) in the game's own folder
   + guard test (`test/voice_assets.test.js`, in baby_and_pet's G6
   commit). Cycles log 0 TTS calls, all mp3 requests 200.
2. **Brush options overflowed the screen at 844×390** (found by the
   hit-test probe after three harness-clean cycles — the harness's
   overflow checks do not include `.sl-opt`). The brush tool's three
   option images are portrait (280–351×398 px); their intrinsic size
   blew out the options grid tracks (`1fr` = `minmax(auto, 1fr)`), so
   the buttons rendered 110 px wide instead of 85 px and the third
   stuck out past the screen's right edge (rect 781…891 vs 844),
   untappable at its centre (`elementFromPoint` returned the stage
   layer). Any of the other two options still applied the tool, so it
   was a layout defect, not a soft-lock. **Fix (this game's CSS):**
   the options grid tracks are now `minmax(0, 1fr)` in both the
   landscape (3-col) and portrait (4-col) rules, so content can never
   widen a track. Probe after the fix: all brush options uniform
   85×85, every centre hit-tests to the option itself.

## Certification cycles (harness, 4 sizes each)

Sizes: 844×390, 1024×768, 1366×1024, 390×844 (portrait). Each cycle:
real mouse clicks — places dialog (keyboard Enter + switch + OK), the
full salon day (3 clients × brush/bow/style + Mirror), finish card,
Again; overflow at open / places / mid-play / finish; page errors, mp3
statuses, star/item/exit posts captured.

### Pre-fix cycles (`prefix_cycle1..3`) — harness-clean, ❌ brush overflow (probe)

All sizes completed the day (star posts 4, item posts 12, exit ✓);
the brush-option overflow above was only visible to the hit-test
probe. One additional cycle attempt on the fixed build was lost to a
VM restart mid-run (browser connection closed; partial posts) — an
infrastructure kill, not a game result; it was discarded and re-run.

### Cycles 1, 2, 3 (fixed build) — ✅ clean, three consecutive

Every cycle, all 4 sizes ok: **0 page errors, 0 overflow at every
checkpoint**; voice requests all **200**; star posts 4, item posts 12,
exit post ✓; keyboard Enter opens places; place switch changes the
background. fps (headless SwiftShader, 1024×768): cycle 1 **52.4 @1× /
45.1 @4×**, cycle 2 40.2 / 40.8, cycle 3 35.7 / 32.7; 52 DOM nodes.

### Hit-test probes at 844×390 (post-cupcake method)

- All 5 tool buttons: centres hit-test to themselves ✓.
- Brush options after the fix: 3 × 85×85, all hit-clean ✓. Bow/style
  option grids: visible rows hit-clean; deeper rows sit in the
  panel's scroll area (`overflow-y:auto`, `touch-action:pan-y`) and
  become tappable on scroll — any single option applies its tool, so
  nothing can soft-lock.
- `.sl-mirror` (260×59, bottom-left): hit-clean ✓.

### Final review (as if new)

Re-eyeballed the cycle-3 frames fresh: the client sits large in her
chair, the tool row is chunky and clear, the option panel's grid is
tidy and scrollable, and the Mirror button is unmissable once three
tools are used. **Verdict: PASS — three consecutive clean rounds on
the fixed build (6 cycles total).** Playable zip:
`little_salon_playable.zip` on the delivery bridge (Drive id
1K1ASrQ0kTVmKcIi2j0wWuHn3hMDi83-l, 3,405,393 bytes).

## غير مؤكد (not verified)

- Every option of every tool was not tapped one by one (the harness
  uses the first option of brush/bow/style per client; all options
  render by the same grid path the probe measured).
- Real-device fps and touch feel (headless SwiftShader numbers only) —
  the owner's phone pass via the demo decides.
- Voice/music pleasantness by ear (levels machine-checked: mp3 200s,
  AudioContext running; no human listened in this batch).
- The girls_world hub bundle was not rebuilt; in-hub playback uses the
  same clip files by path — verified standalone only.
