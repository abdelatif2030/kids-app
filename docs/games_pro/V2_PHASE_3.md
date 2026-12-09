# V2 Phase 3 — sound that sells it (all synthesised)

Branch: `games-pro/carnival-race-v2`. Scope: `game_src/carnival_race/`, `assets/games/carnival_race/`, `docs/games_pro/` only.
No sound files added; everything is Web Audio (the rules forbid cloud calls and new packages).

## What was there before this phase
A full synthesised soundtrack already existed (`audio.js`): an original calliope-organ tune with oom-pah bass and drums
(menu = soft music box), a motor that follows speed, and an effect for almost every race event (count, go, ticket, item,
rocket, boost, shield, blast, a rubbery bump "boing", spin, wall, jump, land, trick, drift tiers, lap, last lap, lead,
finish, win, fireworks, tap, buy, locked). Mute worked; the voice coach spoke Egyptian-Arabic clips.

## What changed in Phase 3
- **Gear-like engine**: pitch now climbs within a gear and drops at each shift (`gear = floor(v/7)`, 5 gears) instead of a
  flat linear sweep, so it sounds like a real motor changing up.
- **Tyre squeal on slides**: a continuous band-passed noise squeal whose volume and pitch follow the car's new `slip`
  value (`Sound.tyre(slip)` called every frame), so drifting and hard cornering squeal and straight driving is silent.
- **Spring creak**: a short creak on every landing (`creak` sfx, played with `land`).
- **Crowd that reacts**: a low crowd-murmur bed under the race (`ambience`, faded in with the engine), and a real crowd
  **cheer** on taking the lead and at the finish (`Sound.cheer()`).
- **Music in layers**: the calm base plays everywhere; the racing rhythm layer already came in during a race; a **bright
  bell counter-melody** now lifts the tune on the **last lap** (`setBright`).
- **Voice ducking**: every spoken line goes through `_voiceSay`, which ducks the music and crowd for ~1.2 s so the
  Egyptian-Arabic voice is heard clearly, then restores.
- **Per-track ambience**: a small per-track tempo offset (`setTrack`) so each fairground feels a little different.
- **Volume/mute everywhere**: unchanged master + limiter; mute still silences everything.

## Numbers
- Tests: **58 pass, 0 fail** (was 53; new `test/phase3.test.js` checks gear steps, tyre, crowd/cheer, ducking, bright
  layer, per-track tempo and the creak).
- Bundle `assets/games/carnival_race/game.js`: **250.0 KiB (255,956 bytes)** — up ~2 KB, still far under the 450 KB cap.
  No extra files added.

## What I could NOT verify
- **Sound heard by a person** — there is no audio device in this session, so I could not listen to any of it. The code
  compiles and the wiring is unit-checked, but whether the mix (levels, gear feel, squeal amount, cheer) sounds right is
  **unheard**. The manager/owner should listen.
- **A real phone/tablet**, and audio unlock on a real iPhone — not tested.
- No new voice lines were generated (that is the manager's job); see `V2_VOICE_REQUESTS.md` for optional extras.
