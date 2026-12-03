# REVIEW — little_princess_dress «ألبسي نور» (G6 certification)

DOM game (no canvas): `game_src/girls_games/src/dress/main.js` on the
shared girls kit (`src/kit/`), built with esbuild to
`assets/games/little_princess_dress/game.js`. Certified by the G6 batch
under `docs/GAMES_DIRECTOR_PROTOCOL.md`; evidence = real-click harness
cycles (puppeteer, mouse at element centres) in
`~/workspace/audit/g6/little_princess_dress/` — frames + `results.json`
per cycle, no videos (owner's rule).

## What the game is

Dress-up for ages 2–4. A doll (Nour) stands in a room; a wardrobe panel
offers four categories — dress (24), shoes (12), crown (12), bow (12) —
in a scrollable grid. Tap an item to put it on (the doll bounces, praise
is spoken). Once she wears a dress, shoes and a crown, a big **Party!**
button appears: she twirls with sparkles («الأميرة بترقص!») and the look
is posted (`{type:'item', kind:'look'}`). **Three finished looks = one
star** (`{type:'star'}`). No locks, coins, timers or failing.

## Inventory

### Looks (the game's "levels")

| Look | Content | Verified |
|---|---|---|
| 1–3 | dress + shoes + crown (bow optional) → Party twirl | ✅ harness, every cycle |

### Places (backgrounds, kit places dialog)

| # | Place (ar) | Backdrop |
|---|---|---|
| 1 | غرفة القلعة | bgp_1 |
| 2 | حفلة حديقة النيل | bgp_2 |
| 3 | قلعة الثلج | bgp_3 |
| 4 | حفلة شاطئ إسكندرية | bgp_4 |
| 5 | الغابة السحرية | bgp_5 |
| 6 | قاعة قوس قزح | bgp_6 |

Place switching verified every cycle (background changes, keyboard
Enter opens the dialog). Progress/save lives in the app (star/item
posts) — the game itself keeps no save, by design, same as the other
kit games.

## Defects found & fixed

1. **No voice clips (inherited, shared by all five G6 games).** No
   `voice/` folder; the kit VoiceCoach's clips 404'd and it fell back
   to `speechSynthesis` (silent in the app WebView). Fixed before this
   game's cycles with the approved girls_world clip set (Puck;
   `voice/{ar,en}/{trick_1..3,win_1..2}.mp3`) in the game's own folder
   + guard test (`test/voice_assets.test.js`, in baby_and_pet's G6
   commit). Cycles log 0 TTS calls, all mp3 requests 200.
2. **Dead asset requests: 3 backdrop files 404 on every load.** The
   loader's name list included six scene backgrounds (`bg_bedroom`,
   `bg_garden_tea`, `bg_ice`, `bg_beach`, `bg_forest`, `bg_ballroom`);
   nothing in the game ever displays them (the stage backdrops are
   `bgp_1..6`), and three of the files were never shipped — so every
   load fired three 404s and downloaded three unused images. Fixed by
   removing the six dead names from the loader list
   (`src/dress/main.js`); the pre-fix cycle (kept as `cycle1_prefix`)
   shows the 404s, the fixed build's cycles show none. The image files
   themselves stay in the repo untouched (other tooling may want them);
   only the dead requests stopped.

## Certification cycles (harness, 4 sizes each)

Sizes: 844×390, 1024×768, 1366×1024, 390×844 (portrait). Each cycle:
real mouse clicks — places dialog (keyboard Enter + switch + OK), the
full fashion show (3 looks × dress/shoes/crown + Party), finish card,
Again; overflow at open / places / mid-play / finish; page errors, mp3
statuses, star/item/exit posts captured.

### Pre-fix cycle (`cycle1_prefix`) — journey clean, ❌ 3×404 backdrops

All sizes completed the show (star posts 4, item posts 12, exit ✓);
the only defect was the dead backdrop requests above.

### Cycles 1, 2, 3 (fixed build) — ✅ clean, three consecutive

Every cycle, all 4 sizes ok: **0 page errors, 0 overflow at every
checkpoint, 0 unexpected 404s**; voice requests all **200**; star
posts 4, item posts 12, exit post ✓; keyboard Enter opens places;
place switch changes the background. fps (headless SwiftShader,
1024×768): cycle 1 **33.9 @1× / 32.9 @4×**, cycle 2 31.7 / 30.7,
cycle 3 33.1 / 30.4; 86 DOM nodes.

### Hit-test probes at 844×390 (post-cupcake method)

- `.dr-party` (236×60, bottom-left): centre hit-tests to the button ✓.
- Wardrobe items: the tray is a scroll grid (`overflow-y:auto`,
  `touch-action:pan-y`; scrollHeight 578 vs clientHeight 168 at this
  size) — the first two rows hit-test to themselves; deeper rows are
  clipped by the tray until scrolled, and a scroll probe confirms a
  clipped item (№9) becomes fully tappable after scrolling. Any item
  completes an outfit, so nothing can soft-lock; this is the intended
  wardrobe design, not a defect.

### Final review (as if new)

Re-eyeballed the cycle-3 frames fresh: the doll is large and centred,
the wardrobe panel is bright with clear category tabs, worn items
appear on the doll immediately, and the Party button is unmissable
when the outfit completes. **Verdict: PASS — three consecutive clean
rounds on the fixed build (4 cycles total).** Playable zip:
`little_princess_dress_playable.zip` on the delivery bridge (Drive id
1p5u9Hg_ygqw2qXhWsbHpH84KdWCi9QhV, 4,629,855 bytes).

## غير مؤكد (not verified)

- The four doll variants and every wardrobe item were not eyeballed
  one by one (the harness wears items 1–3 of each category per look;
  items load by the same path the loader verified with 200s).
- Real-device fps and touch feel (headless SwiftShader numbers only) —
  the owner's phone pass via the demo decides.
- Voice/music pleasantness by ear (levels machine-checked: mp3 200s,
  AudioContext running; no human listened in this batch).
- The girls_world hub bundle was not rebuilt; in-hub playback uses the
  same clip files by path — verified standalone only.
