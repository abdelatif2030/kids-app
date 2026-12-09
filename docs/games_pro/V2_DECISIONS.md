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
