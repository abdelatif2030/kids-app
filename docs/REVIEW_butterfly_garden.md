# REVIEW — butterfly_garden «حديقة الفراشات» (G6 certification)

DOM game (no canvas): `game_src/girls_games/src/garden/main.js` on the
shared girls kit (`src/kit/`), built with esbuild to
`assets/games/butterfly_garden/game.js`. Certified by the G6 batch under
`docs/GAMES_DIRECTOR_PROTOCOL.md`; evidence = real-click harness cycles
(puppeteer, mouse at element centres) in `~/workspace/audit/g6/butterfly_garden/`
— frames + `results.json` per cycle, no videos (owner's rule).

## What the game is

Six flower pots on a meadow. For each pot: pick a seed packet from the
tray (5 kinds: rose, sunflower, tulip, bluebell, violet), tap the pot to
plant, then tap the watering can / pot to water — the plant grows through
stages; at stage 3 it blooms and a **butterfly** hatches and flies around
the garden; tap the butterfly to catch it. Bloom all 6 pots and catch
all 6 butterflies → finish card + star (`{type:'star'}` post; one
`{type:'item'}` post per pot completed). No fail state, no timer.

## Inventory

### Journey (the game's "levels")

| Step | Content | Verified |
|---|---|---|
| 1–6 | One pot each: seed → plant → water ×3 → bloom + butterfly → catch | ✅ harness, every cycle |

### Places (backgrounds, kit places dialog)

| # | Place (ar) | Backdrop |
|---|---|---|
| 1 | مرج الربيع | spring meadow (default) |
| 2 | حقل التوليب | tulip field |
| 3 | مزرعة دوّار الشمس | sunflower farm |
| 4 | حديقة الورد | rose garden |
| 5 | حديقة الثلج | winter garden |
| 6 | حديقة الليل السحرية | magic night garden |

Place switching verified every cycle (background changes, keyboard
Enter on the places button opens the dialog). Progress/save lives in
the app (star/item posts) — the game itself keeps no save, by design,
same as the other kit games.

## Defects found & fixed

1. **No voice clips (inherited, shared by all five G6 games).** The
   game's folder had no `voice/` at all; the kit's VoiceCoach was
   configured (`trick`/`win`) but every clip 404'd and the coach fell
   back to `speechSynthesis` (silent in the app WebView). Fixed before
   this game's cycles by shipping the same approved clip set girls_world
   uses (Puck; `voice/{ar,en}/{trick_1..3,win_1..2}.mp3`) in the game's
   own folder + a guard test (`test/voice_assets.test.js`). Evidence:
   baby_and_pet cycle 1 (same kit state) logged 17–19 TTS fallbacks per
   size; this game's cycles log 0 TTS calls and all mp3 requests 200.
2. **Places card overflowed at 1024×768 and 1366×1024** (pre-fix cycle,
   kept as `cycle0_prefix`): this game's place names are the longest of
   the five («مزرعة دوّار الشمس», «حديقة الليل السحرية» wrap to two
   lines), the tiles grow, and the card's OK button ended 6–9 px below
   the screen edge. Fixed in the shared kit (round 3): place-name font
   4.4u→3.9u with line-height 1.15, tile padding 1u→0.7u, dialog title
   4.4u inside cards, places gap 2u→1.8u. Probe-verified for all five
   games at both large sizes before re-cycling: garden card
   6,28→1011×713 at 1024×768 and 9,37→1348×950 at 1366×1024, no
   internal scroll, every control inside.

## Certification cycles (harness, 4 sizes each)

Sizes: 844×390, 1024×768, 1366×1024, 390×844 (portrait). Each cycle:
real mouse clicks — places dialog (keyboard Enter + switch + OK), the
full Journey (6 pots planted/watered/bloomed, 6 butterflies caught),
finish card, Again; overflow measured at open / places / mid-play /
finish; page errors, mp3 statuses, star/item/exit posts captured.

### Pre-fix cycle (`cycle0_prefix`) — ❌ card overflow at the two large sizes

Journey clean everywhere (fps 41.4 @1× / 41.2 @4× at 1024×768, star
posts 4, item posts 24, exit ✓); places card + OK button overflow as
described above.

### Cycles 1, 2, 3 (final build) — ✅ clean, three consecutive

Every cycle, all 4 sizes ok: **0 page errors, 0 overflow at every
checkpoint**; voice requests all **200**; star posts 4, item posts 24,
exit post ✓; keyboard Enter opens places; place switch changes the
background. fps (headless SwiftShader, 1024×768): cycle 1 **48.2 @1× /
40.0 @4×**, cycle 2 32.7 / 33.4, cycle 3 38.9 / 35.2 (headless renderer
variance; always ≥ 30 under 4× CPU throttle); 52 DOM nodes.

### Portrait observation (checked, not a defect)

At 390×844 the second pot row overlaps the translucent seed tray
visually. An `elementFromPoint` probe at every pot's centre returns the
pot itself for all 6 pots — the pots stack above the tray for
hit-testing and stay fully tappable; the overlap is the tray's
translucency only.

### Final review (as if new)

Re-eyeballed the cycle-3 frames fresh: the meadow is bright, the six
pots read instantly, grown blooms tower behind the pots with butterflies
on the wing; the seed tray's packets and the watering can are clear,
the needed step pulses gold. The finish card closes a complete garden.
**Verdict: PASS — three consecutive clean rounds on the final build
(4 cycles total including the pre-fix one).** Playable zip:
`butterfly_garden_playable.zip` on the delivery bridge (Drive id
1OQV_8P8yREmdeQW1PVzZ65FeuZaGxDqp, 3,031,897 bytes).

## Decisions

- Kit round-3 places metrics ride in this game's commit
  (`game_src/girls_games/src/kit/kit.js`); baby_and_pet's already-
  committed bundle keeps the round-2 kit it was certified with — each
  bundle is self-contained, so there is no runtime skew.
- The tray's first seed packet sits at the tray's left edge in
  landscape (the tray row is wide); every packet is reachable and the
  journey never stalls — left as designed.

## غير مؤكد (not verified)

- Real-device fps and touch feel (headless SwiftShader numbers only) —
  the owner's phone pass via the demo decides.
- Voice/music pleasantness by ear (levels machine-checked: mp3 200s,
  AudioContext running; no human listened in this batch).
- The girls_world hub bundle was not rebuilt, so in-hub clip playback
  uses the same files by path — verified standalone only.
