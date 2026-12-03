# REVIEW — cupcake_shop «محل الكب كيك» (G6 certification)

DOM game (no canvas): `game_src/girls_games/src/cupcake/main.js` on the
shared girls kit (`src/kit/`), built with esbuild to
`assets/games/cupcake_shop/game.js`. Certified by the G6 batch under
`docs/GAMES_DIRECTOR_PROTOCOL.md`; evidence = real-click harness cycles
(puppeteer, mouse at element centres) in `~/workspace/audit/g6/cupcake_shop/`
— frames + `results.json` per cycle, no videos (owner's rule).

## What the game is

A bakery shift of **3 orders**. Each order: build one cupcake in five
ordered steps shown on a ribbon — liner → batter → frosting → sprinkles
→ cherry (the current step pulses gold; a wrong tap simply does nothing)
— then serve it to the waiting animal guests by tapping each one. The
guests **grow per order** (bakery № + 0, 1, 2; the harness plays bakery
3: 3, 4, then 5 guests — it quietly teaches counting). One star after
the third order is served (`{type:'star'}` post; one `{type:'item'}`
post per guest served). No fail state, no timer.

## Inventory

### Orders (the game's "levels")

| Order | Guests (bakery 3) | Content |
|---|---|---|
| 1 | 3 | 5 steps → serve 3 |
| 2 | 4 | 5 steps → serve 4 |
| 3 | 5 | 5 steps → serve 5 → star |

(The shift's base cycles with the bakery — `1 + (place % 3)` — so the
six bakeries run shifts of 1-2-3, 2-3-4 or 3-4-5 guests; 5 is the
maximum any order ever seats.)

### Places (backgrounds, kit places dialog)

Six bakeries via the kit places dialog (bgp_1..6 backdrops); place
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
2. **Soft-lock at 844×390: the 5th guest could not be tapped**
   (cycles 1–2, deterministic — identical 47 item posts both times,
   the shift stalling 11 serves in). With 5 guests the guest row wraps;
   the wrapped guest landed at (603, 191) with its centre covered by
   the serve-banner panel (`.cu-opts` «قدّمي لأصحابك!»), so real taps
   hit the banner and the order could never complete — a real child
   would be stuck the same way. Proven by an `elementFromPoint` probe
   (`~/tools/recorder/probe_cupcake.mjs`): guests 0–3 hit themselves,
   guest 4 hit `gk-title`. **Fix (this game's CSS only):** a
   short-screen rule — `@media (max-height:500px)` shrinks guests to
   10u×12u and raises the guest row to top:11u, so all five fit one row
   clear of the banner. Probe after the fix: all 5 guests in one row
   (y=69, 62×75 px), every centre hit-tests to the guest itself, full
   playthrough reaches the finish card. Note the harness's overflow
   checks did **not** catch this (nothing was off-screen — the guest
   was covered, not clipped); the hit-test probe is now part of this
   batch's method for the remaining games.

## Certification cycles (harness, 4 sizes each)

Sizes: 844×390, 1024×768, 1366×1024, 390×844 (portrait). Each cycle:
real mouse clicks — places dialog (keyboard Enter + switch + OK), the
full shift (3 orders × 5 steps + all serves), finish card, Again;
overflow at open / places / mid-play / finish; page errors, mp3
statuses, star/item/exit posts captured.

### Cycles 1–2 — ❌ 844×390 soft-lock (defect 2 above)

Other three sizes clean in both cycles (fps 42.8 @1× / 40.2 @4× at
1024×768 in cycle 1). Cycle 3 was started on the same build and stopped
once the probe proved the defect (kept as `cycle3_prefix_partial`).

### Cycles 4, 5, 6 (fixed build) — ✅ clean, three consecutive

Every cycle, all 4 sizes ok: **0 page errors, 0 overflow at every
checkpoint**; voice requests all **200**; star posts 4 (one per size),
item posts **48** (12 serves × 4 sizes — the full count, vs 47 in the
broken cycles), exit post ✓; keyboard Enter opens places; place switch
changes the background. fps (headless SwiftShader, 1024×768): cycle 4
**35.1 @1× / 32.2 @4×**, cycle 5 36.7 / 32.5, cycle 6 36.7 / 34.4;
68 DOM nodes.

### Final review (as if new)

Re-eyeballed the cycle-6 frames fresh: the bakery is bright, the baker
girl and her fairy helper frame the scene, the cupcake grows visibly on
the table step by step, the step ribbon fills green as she works, and
the guests line up in one clear row waiting to be served — at 844×390
included, nobody hides behind the banner any more. **Verdict: PASS —
three consecutive clean rounds on the fixed build (6 cycles total).**
Playable zip: `cupcake_shop_playable.zip` on the delivery bridge
(Drive id 1uBByRD0iehMK9rGr_h9mUn0DsgOCH_Ql, 3,070,431 bytes).

## غير مؤكد (not verified)

- The base-1 and base-2 bakeries were not played end-to-end by the
  harness, but they seat fewer guests (max 4) than the worst case that
  was fully probed: base 3 (5 guests) at 844×390 — via the harness on
  bakery 3 and via the probe on bakery 6 (same base), where all five
  guests hit-tested clean and the shift reached the finish card.
- Real-device fps and touch feel (headless SwiftShader numbers only) —
  the owner's phone pass via the demo decides.
- Voice/music pleasantness by ear (levels machine-checked: mp3 200s,
  AudioContext running; no human listened in this batch).
- The girls_world hub bundle was not rebuilt; in-hub playback uses the
  same clip files by path — verified standalone only.
