# V2 Decisions log (overnight, owner asleep)

One line per ambiguous choice: what I decided and why. Safest option that respects the rules (section 2 of the brief).

- **Merged the pilot branch into the v2 branch.** The owner's morning message asked to merge `origin/games-pro/carnival-race`;
  the pilot's reduce-motion / big Play / player ring are its "first step". Kept the pilot's live OS reduce-motion listener.
- **Reconciled reduce-motion to one flag = saved override OR host config OR OS media query.** The raw merge left two
  blocks that reset the flag; unified so a saved parent override and the host config are not silently lost, and live OS
  changes still apply. Reduce-motion now fully stills body lean, driving bob, camera sway/pull-back, FOV pulse, turntable.
- **Added a small in-game parent settings panel (gear on the menu) for Camera + Motion.** `lib/` is hands-off and the host
  passes no UI, so the "chase / high view choice for parents" and "reduced motion" toggles live inside the game (within
  the allowed `game_src/` scope), not in Flutter.
- **Stored `cameraView` and `reduceMotion` inside the existing `carnival_race` save** as optional fields with safe
  defaults (chase / normal). This keeps the save key and `normalizeSave` compatible; old and damaged saves keep working.
- **The player keeps full manual control; only rivals use AI personalities.** The player still takes the bumper *mass* of
  the racer they picked (a heavier animal nudges lighter cars a bit more) — treated as the car's own trait, not AI control.
- **Did not measure real render frame time at 4x CPU slowdown.** No puppeteer/CDP client and the standalone page's shared
  `assets/games/*` files are outside the sparse checkout. Reported the per-frame physics/AI CPU cost instead and flagged
  the browser perf step for the manager. (Honest: not claimed.)
- **Phase 2: fake blob shadows instead of real shadow maps.** Real shadows are a heavy GPU cost on the phones this ships to
  and could tank the 30 fps floor. A soft dark contact blob reads fine at phone size and costs nothing. "Bloom-lite" is the
  existing additive glow, not a post-processing pass (a real bloom pass risks a big perf hit / black screen on old GPUs).
- **Phase 2: water "waves" as a scrolling additive ripple sheen, not a vertex shader.** The water plane already looked
  correct; a displacement/sparkle shader I cannot see could regress it. The sheen is additive and safe.
- **Phase 2: weather as cheap Points (rain dots / snow / petals) centred on the camera.** Counts scale with the device
  tier; the 'stars' and 'clear' tracks show none. Chosen over a particle texture atlas to stay within budget with no files.
- **Phase 2: crowd = one instanced draw, all instances recomposed each frame (~150 tiny matrix ops).** Density halves on
  the low-end tier; carousel and birds are skipped there too.
- **Phase 3: gear steps and tyre squeal are synthesised from the existing oscillators/noise buffer** — no files, no new
  packages. Tyre squeal is a band-passed noise bed driven by the physics `slip`, silent when the car is straight.
- **Phase 3: voice ducking lowers the music + crowd bed, not the voice.** The Egyptian-Arabic clips play through the shared
  VoiceCoach (not our gains), so ducking our own buses is exactly what makes the line stand out. Restores after ~1.2 s.
- **Phase 3: no new voice lines generated** (owner rule). Any nice-to-have lines are listed in `V2_VOICE_REQUESTS.md`; the
  game currently reuses existing clips (generic lap for last lap, overtake for lead).
- **Phase 3: per-track "ambience" is a small tempo offset** rather than separate recorded beds — keeps it synthesised and
  in budget. The full organ tune already carries the carnival character.
- **Phase 4: side modes do NOT open new tracks.** Only a normal single race advances `save.unlocked`, so a child cannot skip the
  gentle progression by repeating the party. Side modes still pay finish tickets (nothing lost) and party adds 2 tickets/bump (cap 60).
- **Phase 4: the time trial saves only a NEW best** (both the time and the ghost line together), so the ghost always matches the
  best time a child actually drove. Old saves without `ghost`/`trialBest` load empty and are filled on the first trial.
- **Phase 4: stickers are "fun firsts" only** (first finish/lap/bump/podium/win/party/trial/cup), granted once, never removed, never
  for time spent. They are separate from the star rating (stars still only for finishing a race) and are not a counter.
- **Phase 4: celebration is DOM confetti**, 36 pieces, removed after 2.3 s, off under reduce-motion — no GPU particle cost and no
  effect on the low-end tier.
- **Phase 5: "bigger text" enlarges words via CSS overrides, not a global scale.** Scaling `--u` would push buttons off small
  screens; enlarging the text classes keeps the layout and only grows the words an older child/grown-up needs to read.
- **Phase 5: frame loop wrapped in try/catch (logs first 3 errors).** One bad frame (lost GL context, resize race, low memory)
  must not freeze the game; errors are still logged for the manager, not swallowed silently beyond the third.
- **Phase 5: added a guarded QA deep-link in `boot.js` (`?play=1&track=N`).** Lets the manager screenshot gameplay; only fires
  when the page is opened standalone (`!window.RehlatyRace`), wrapped in try/catch, so the app path is untouched.
- **A.1: gimmicks are soft and reward-free.** Puddles lower grip to 55% for a moment (a slide, never a spin-out or loss) and raise
  tyre squeal; cheer zones only make the crowd cheer (no boost, no points). Both are deterministic and unit-tested.
- **A.2 deferred/deprioritised:** the race is built around exactly 6 cars (5 rivals + a fixed grid order and a 6-dot HUD). Adding
  12 racers needs the grid + HUD reworked, so it is a larger, riskier change; paints/hats are art-dependent. Doing A.5/A.4 (logic) first.
- **A.5: the magnet only helps collectible tickets, never steals from rivals or adds points directly.** It widens the pickup radius
  for 4 s; tickets are still the same ticket-lines a child drives to. This keeps it a gentle convenience, not a shortcut past the race.
- **A.10: the title orbit is a slow (0.18 rad/s) circle, not a swooping fly-through**, and it stops entirely for reduce-motion users so
  the title is still. Screen fades are 0.26 s and CSS-only (no JS timing), also disabled under reduce-motion.
- **A.8: "steering help" maps to an assist multiplier (full=1, light=0.6) on the counter-steer pull-back and the bend hold.** Default
  'full' keeps the exact pre-existing physics (all sim tests unchanged). Volume multiplies the existing master gain (quiet 0.55,
  loud 1.25, capped 1.4), so it never bypasses the limiter or the mute.
- **C: quality loop is test-driven, not a human play-test.** This session has no browser driver or ears, so "play two tracks as a robot
  and a toddler" is done as a seeded simulation (`test/quality.test.js`): the toddler is random late inputs; the profile is wall-clock
  on 2000 steps. Honest limitation, stated in the report.
- **Owner extension (2026-12-09): keep working past 07:00 until told to stop; refresh `V2_FINAL_REPORT.md` every ~3 hours.** Applies the
  same limits; work continues through the EXTRA BACKLOG list in order, then inventing more in the same spirit.
- **Extra #1: a single-race story bubble soft-pauses the countdown** (no time passes) and starts on the child's tap; cup/trial/party skip it
  to keep those quick. The story is a soft goal only — it never changes stars (still only for finishing) or blocks anything.
- **Extra #2: secrets are optional and never lost.** A golden ticket is worth 10 extra tickets and a hidden mascot is a pure "find"
  (sticker + a record only); neither is required and missing them costs nothing. `save.secrets`/`save.goldens` are optional arrays so
  old saves load empty. The "hidden shortcut" and "rainbow ride" need track-geometry work and are left as TODO.
- **Extra #8: "Relax drive" is a solo race (Race option `solo`)** with 99 gentle laps, no rivals, place always 1. It reuses the whole race
  pipeline (physics, sound, secrets, weather) rather than a separate engine, so it stays tested by the same robots. A dedicated calm
  music bed and dusk lighting are still TODO (#3/#11).
- **Extra #4: fun spots are pure delight — no points, no requirement, 6 s cooldown.** They are simulated in `race.js` (so they are
  deterministic and tested) and drawn as cheap glow sprites in `world.js`; the sound is synthesised (bell/splash/bubbles).
- **Extra #10: auto-steer only nudges when the child is NOT touching anything**, so it never fights a deliberate input; default on for
  age ≤3 only. Big buttons feed a separate `btnSteer` so drag still works; left-handed only swaps the two buttons' sides.
- **Extra #7: "moments" are drawn picture cards, not real screenshots.** There is no camera and nothing uploaded; each moment is a small
  `{kind, track, at}` record rendered as an emoji card. Kept on the device only, capped at 40, consecutive duplicates within 5 s suppressed.
- **Extra #9: fairness is a hard invariant, not a feel.** Mercy only *reduces* a rival's throttle when it is far ahead (never boosts beyond
  their own top speed), and a test asserts every rival's speed stays bounded, progress never goes backwards, and no frame moves a rival
  more than ~1.2 m — so the AI cannot cheat to win.
- **Extra #13: "4x CPU slowdown" can't be reproduced here (no device/GPU-throttler).** I report the honest JS simulation cost (~0.11 ms/frame
  for 6 cars) and pool-stability instead, and keep the existing pixel-ratio tier-dropper with its `goodWindows` hysteresis. A real 4x-throttled
  browser frame-time measurement is flagged for the manager (puppeteer/CDP), not claimed.
- **Extra #12: the vignette is a CSS radial shadow, not a post-processing pass.** It costs nothing on the GPU, sits at z-index 6 (above the
  canvas, below the UI layer at z-index 10) so it dims only the edges of the 3D scene, never the buttons or text.
- **Extra #11: per-track "different tunes" = a transposed key + tempo offset**, not nine separate melodies (which would bloat the bundle).
  Stereo panning / distance falloff need PannerNodes on every sfx and are left as TODO rather than done half-way.
- **Extra #3: the day/night cycle is a slow tint of sky/fog/lights over 3 minutes**, only in relax drive (no sudden changes, so it is
  reduce-motion safe). A full open free-roam map is out of scope for this pass; weather and puddle soft-slides already work per track.
- **Invented: finish fireworks show is a 6-burst volley inside the 2.4 s finish window**, off for reduce-motion; relax drive uses the calm
  menu music bed and silences the engine so it stays restful.
- **Extra #5: "more cars" = 12 selectable racers, but the race still fields 6** (player + five rivals, `.slice(0,5)`). This adds choice in the
  garage without changing the grid/HUD/test assumptions; paints/hats/horns/trails are still TODO.
- **Extra #6: "follow the leader" is a Race option (`follow`)**, not a new engine: rivals get a low skill and strongly ease back when ahead of
  the child, so they drive alongside and never race off. True two-player split-screen is left as TODO (needs a second input + split view).


- **A.5 spring pad: optional, off the racing line, no points, no spin-out.** The pad only launches a jump (taller than a ramp, vh = 7.5 + 0.45v) when the car is grounded, moving and actually over the pad sideways (|dx| < 2.4 m), so it is a playful choice, never forced. Rivals can bounce too but only the player emits the event (sound/toast/moment/confetti), keeping the sim deterministic and the tests simple. Confetti reuses the existing DOM burst and is off under reduce-motion. A "rainbow shortcut" is still TODO (needs track geometry).
- **A.5 rainbow pad: a forward boost, not geometry.** A true hidden-shortcut road would need new track meshes and risk the tested layouts, so "rainbow shortcut" is a rainbow boost pad: drive over it for a long sparkly boost (c.boost=2.6·turbo, power 1.8). Gentle, optional, off the line, no points, never a penalty; tested for boost + no jump + off-side ignore.
- **Dancing-crowd stage: decoration only, far from the road, low-tier-safe.** A bandstand with a glowing floor, canopy, string lights and 8 bobbing dancers placed via farFromTrack(…, 46) so it never crowds the racing line; skipped entirely on the low performance tier and stilled under reduce-motion. Code-drawn, no files.
- **Stereo: helpers computed in world/track units, applied at the event layer.** panFor maps a rival-side offset (±12 units) to a clamped pan; gainForDistance is full ≤2 units, floors at 0.45 by 20 units for honks (so a rival is never silent). playAt builds a panner+gain bus and re-uses play(name, arg, bus); if the browser lacks createStereoPanner it falls back to mono. Only the rival honk is panned for now (lowest-risk, clearly spatial); more sounds can adopt it later.
- **Customisation is free and cosmetic.** Paint changes the under-car glow colour, a hat is placed above the car bbox, a wheel trail adds two glow puffs behind, and a horn changes the pitch of a new in-race 📯 button. Nothing is bought and nothing changes the physics — so it can never make the race harder and no one loses anything. save.look validates every id; unknown values fall back to the default. The hat uses Box3 on the built model (wrapped in try/catch) so it works for GLB karts, billboards and the code-drawn bumper car alike.
- **Free roam reuses the Race pipeline, not a new open world.** A true non-loop map needs new track geometry and untested path logic; instead free-roam is a solo endless race (laps=99, solo) with the lap counter hidden, day/night on, and the existing per-lap ticket respawn as a gentle collect goal. No finish, no pressure; the child leaves via the pause menu. A real open map stays TODO.
- **Two-player is a shared single-view (couch co-op), not split-screen.** Split-screen needs two viewports/scissors in the render loop plus per-viewport HUD — higher risk with no way to verify rendering here. Instead: two human cars with independent inputs and ONE camera that zooms out to keep both in frame. Race.step gained an optional second input; Race.p2car + c.isP2 mark the second human; the primary player keeps the HUD/events/story. Split-screen stays TODO.
- **Split-screen uses two viewports + two cameras, not two scenes.** One scene rendered twice with gl.setViewport/setScissor (left = camera chasing P1, right = camera2 chasing P2); per-half aspect fixed each frame. Input by screen half keeps it simple for two children on one tablet (plus J/L + on-screen buttons for P2). Friendly results reuse followDone. Same scene/physics, so the robots/tests are unchanged; only rendering + input routing + a second HUD differ.
- **Rainbow shortcut is a distance hop inside the 1-D lap model.** A fully separate branching road needs a second path parameter alongside s — a large engine change. Instead the shortcut advances the player car s+progress by len (24-32 m) while it hops via the normal jump physics and lands safely; the arch + rainbow-road meshes make it read as a shortcut. Player-only so AI rivals and the "never cheat" fairness test are unchanged.
- **True free-roam is a separate 2-D sim (Roam), not the Race spline.** The racing sim is 1-D along a path; an open map needs free x/z movement, so Roam is its own small state machine (position, heading, speed, pickups, challenges) with no track. main renders a simple code-drawn plaza around it. This keeps all existing Race/robot/fairness tests untouched, and the roam logic is unit-tested headless. The plaza art is deliberately simple (ground + carousels + glows); richer town dressing is a later polish.
- **Cosmetics cost tickets (earned), never real money — and are never lost.** Buying deducts `save.tickets` (never below 0) and adds the id to `save.cosmetics[cat]`; the free defaults are always owned. The look still requires ownership on load, so a tampered save cannot equip unowned items. Headlight shapes are selectable data (drawn later); trails give stars/bubbles/hearts as colour-styled glows. Races still award tickets on every finish, so the shop is fed only by play.
- **10th track appended last, everything per-track extended to 10 rows.** The new «ملاهي الواحة» (Oasis Fair) is authored (not a mirror), appended after matrouh so ids/order/unlock-chain never change; a finished 9-track save simply sees track 10 locked. Sky variant #10 is a warm desert sunset (clear weather); the tune transposes +3 semitones at tempo +2 and the ambience bed centres at 680 Hz. Pano art reuses pano4 via index % 6. Count-based tests were updated from 9 to 10 (race/phase2/ambience).
- **Invented: floating balloon bunches are decoration only.** Cheerful, code-drawn (spheres + strings on a post), placed far from the racing line via `farFromTrack`, bobbing gently, skipped on the low tier and stilled under reduce-motion. No gameplay effect, no points, no cost — pure delight for a 3-6 year old watching the sky.
- **Invented: more shop cosmetics (orange/teal/pink paints, flower/bow hats).** Data-only additions to `PAINTS`/`HATS`; the existing shop/turntable render them automatically. Bought with tickets earned by playing only (never money), ownership validated by `normalizeSave`/`buyCosmetic`, nothing changes the driving.

## ROUND 3 (owner, child-visible) — measured targets

### Item 1 — driving feel (measured by `test/feel_debug.test.js`)
A real bumper car should feel heavy to start, quickly rolling, springy on contact, with a soft "boing" rebound and a slide that is easy to recover. Targets vs measured:
- **Acceleration**: after the 3.2 s countdown, 0 → ~14 m/s in <1 s, ~20 m/s by 6 s (measured 14.03 @4 s, 17.19 @5 s, 20.01 @6 s, top ≈ 22 m/s). Weighty but never sluggish.
- **Grip / slide**: a hard steer at ~18 m/s gives a strong lateral slide (measured max lateral ≈ 9.5) that stays finite and recovers when centred (slip ≈ 0.1 afterwards) — drifty, never a spin-out.
- **Bump rebound (now clearly visible)**: impact scales a real squash/stretch (bump magnitude 0.9–1.5 × visual factor 0.22 → up to ≈ +33%), a spin kick (measured lighter car kick −5.2 vs heavier +2.6 ≈ 2×), and a hop (vbounce ≈ 2.2). Mass keeps the heavier car steadier and the lighter car bouncier. The `bump` event now carries `power`, so `main.js` adds a short **camera nudge** and a **star puff** at the car — both skipped under reduce-motion.
- **Soft rules kept**: never a spin-out from a bump, never speed-to-zero, nobody loses anything.
- **Invented (child-visible): lead confetti + final-lap banner.** Taking the lead fires a confetti burst (off under reduce-motion); the final lap shows a big «آخر لفة! 🏁» banner. Pure celebration, no gameplay effect, nothing lost.
