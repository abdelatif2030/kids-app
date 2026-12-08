# Brief for the second Claude Code account: make the Rehlaty games professional

Written 2026-12-08 by the first Claude Code session (the manager) for the owner's second Claude Code account (the
"worker"). The owner has approved this plan. The manager reviews every delivery; the worker does not decide scope alone.

## 1. What Rehlaty is (read this first)
- «رحلتي / Rehlaty»: an Arabic-first learning app for children aged **1-8** (Egyptian Arabic voices, Arabic UI, English
  switch). Flutter app (Android first, iOS and a web demo too) in `C:\dev\rehlaty`, branch `feature/rehlaty`.
- Two kinds of games: **learning games** (rebuilt as 3D web games, `game_src/learn_games`) and **fun games** (about 75
  registered in `lib/games/web_games/web_game.dart`, each its own folder `game_src/<game>`, built to
  `assets/games/<game>/game.js`). The Flutter app shows them in a WebView (mobile) or inline (web).
- Release 1 is **paid** (monthly 150 EGP, yearly 600 EGP, store in-app purchase) with a Free Taste (3 fun games per
  section). The demo is https://demo-site-e3g.pages.dev (branch `demo-site`, built by the manager only).
- Read: `CLAUDE.md` (project rules and history), `docs/ORIGINAL_BRIEFS.md` (the owner's original request for each game),
  `docs/REVIEW_<game>.md` and `docs/CERT_<game>.md` (how games were reviewed), `docs/AUDIT_2026-12-08.md`.

## 2. Non-negotiable rules (from CLAUDE.md; a delivery that breaks one is rejected)
- Children aged 1-8. No ads, no tracking, no analytics, no external links, no third-party hosts, no YouTube.
- **No violence or fear**: no blood, no weapons aimed at people or animals, enemies pop into puffs. No gambling, no
  real-money, no loot boxes, no pressure timers that end the game, no losing things, no streak or "come back" nudges.
- Rewards (stars) only for finishing, never for time spent. Nothing is lost for missing a day.
- No brand names, no copied characters or art. Everything drawn or synthesised in code (or the owner's own pictures).
  Do not copy a game from a video frame by frame; keep the owner's brief and make it an original.
- Sound is synthesised (Web Audio) or the owner's recorded voices already in the repo. Never call a cloud service, never
  put keys, passwords, tokens or credentials in any file or message. Never invent ids, URLs or credentials.
- Arabic is the main language; every on-screen word has Arabic first and English second (use the game's `i18n.js`).
- Age 3 and below: easy mode (no hearts lost), big targets (at least 56 px), one-finger play.
- Never block the phone's emergency or power functions. Phone and tablet landscape; also usable upright where it exists today.

## 3. Hands off
- **Games the Muse/Raad team owns and certifies** (`CERT_*` docs: creator_tycoon, rain_circuit, trick_or_treat,
  zombie_rooftop, and anything synced from `ai/moss-work`, for example happy_farm, honey_farm): do not edit them. If you
  think one needs work, write it in your report; the manager decides.
- `lib/` Flutter code outside `lib/games/` (accounts, subscription, parent area, audio manifest): not your area.
- `demo-site` branch, Firebase, R2 buckets, store consoles, `pubspec.yaml` packages: never. Ask the manager.

## 4. Working method
- Branch from `feature/rehlaty`: `games-pro/<game-id>` (one branch per game). **Never merge, never push to
  `feature/rehlaty` or `demo-site`.** Push your branch and tell the manager; the manager reviews and merges.
- A game: `cd game_src/<game>; npm install; npm test; npm run build` (the build writes `assets/games/<game>/game.js`).
  Commit the built `game.js` together with the source. Tests must stay green; add tests for what you change.
- Check in a real browser (headless Chrome with real touch taps) at 844x390, 932x430, 1024x768, 1366x1024: no console
  errors, canvas fills the screen, nothing off screen, sound unlocks on the first touch (iPhone audio rules in
  `src/ios_audio.js`).
- The machine is small (disk was full once; builds are heavy). Do not leave build or screenshot folders behind; never
  commit images or videos larger than 1 MB without asking.
- Commit messages end with the usual `Co-Authored-By` line. One reviewable commit per improvement.

## 5. Step 1: full audit (read-only, no edits) → `docs/games_pro/AUDIT_ALL_GAMES.md`
Read the whole project, then audit **every** fun and learning game. For each game record: the owner's original brief
(ORIGINAL_BRIEFS), what exists, and a score 1-5 for each item of the quality bar below, with one-line evidence. End with
a ranked list: which five games would gain the most from a rebuild, which are fine, which break a rule in section 2.
Also list shared problems (one fix helps many games): `game_src/cozy_kit`, `learn_games/src/kit`, audio, touch controls,
HUD, menus, results screen, back button, performance, file size of `game.js`.

## 6. The professional quality bar (what "professional" means here)
1. **First 10 seconds**: a clear title screen, one big Play button, the child's task explained by voice and by a
   picture, never by long text. A child under 5 plays without reading.
2. **Controls**: one obvious gesture, large hit areas, instant response (no lag), works with a finger, no accidental
   exits, pause on app switch, safe on every phone size and notch.
3. **Game feel ("juice")**: smooth 60 fps on a mid-range phone, anticipation and follow-through on every action, particles,
   screen shake only gentle, squash and stretch, sound for every event, music that ducks when voices speak.
4. **Art**: one consistent style per game, readable at phone size, the main object clearly bigger and brighter than the
   background, no placeholder shapes, no text baked into pictures that cannot be translated.
5. **Progression**: a gentle difficulty curve, a first win in under 60 seconds, 3-8 short levels or rounds, stars only
   for finishing, a friendly results screen with "again" and "back", nothing lost.
6. **Audio**: synthesised effects with natural envelopes, no clipping, music loop without a click, Egyptian Arabic voice
   lines where the game talks (use the existing clips; request new lines through the manager).
7. **Robustness**: damaged saves are repaired (see existing `normalizeSave` tests), no crash on rotate, resize, tab
   switch, or low memory; no console errors; loads in under 3 seconds on the demo.
8. **Accessibility**: reduced-motion respected, colours readable (not red/green only), voice and sound can be muted,
   focus and keyboard play on web.
9. **Rules (section 2)**: no violence, no pressure, no loss, no brand, Arabic first.
10. **Tests**: a deterministic simulation test and a robot that plays the whole game to the end.

## 7. Step 2: pilot game (do this one only, then stop and report)
**Pilot: «سباق ملاهي الأبطال / Glowfair Rally» (`carnival_race`, ages 3-6).** It is the owner's first 3D game, has a full
garage progression, tests (`test/race.test.js`, `sim.test.js`, `dressing.test.js`) and docs
(`docs/CARNIVAL_RACE.md`, `docs/REVIEW_carnival_race.md`). Improve it to the bar above:
- Audit it first (section 5, this game only), write `docs/games_pro/PILOT_carnival_race.md`: before-scores, the plan,
  what you change, after-scores, with screenshots **outside the repo** (put them in a temp folder and describe them).
- Fix the weakest three items on the bar. Keep every existing save compatible (`carnival_race` store key).
- Do not change the game's rules of safety (bumper cars, soft bumps, nothing lost) or its name.
- Deliver: branch `games-pro/carnival-race`, tests green, built `game.js` committed, report written. Then **stop**.

## 8. How you report to the manager
- When the audit is done, and again when the pilot is done: a short message to the owner with the branch name, the files
  changed, test results, and what you could not verify (real phone, sound heard by a person). Do not claim anything you
  did not run. The manager reads the diff, plays it in a browser, and either merges the branch or sends back notes.
- If a rule in section 2 conflicts with a request, the rule wins; ask the manager instead of guessing.
- After the pilot is approved the manager gives the next games in order (ranked from your audit).

## 9. ISOLATION (added 2026-12-08, owner's order: do not disturb our current work)
The first session (manager) keeps working in `C:\devehlaty` on `feature/rehlaty` (demo builds, lessons, store prep). On
2026-12-08 the worker changed the branch of that same folder; that must not happen again.
- **Never work inside `C:\devehlaty`.** Use your own folder: `git clone C:\devehlaty C:\devehlaty_games` (or, if you
  prefer, `git worktree add C:\devehlaty_games games-pro/<game>` run from the manager's folder only once, by the owner).
  Set the clone's remote to the same GitHub origin and work only there. Disk is tight: use a sparse checkout
  (`git sparse-checkout set game_src/<game> assets/games/<game> docs/games_pro`) and delete `node_modules` and any screenshots after.
- Never run `git checkout`, `git reset`, `git stash`, `git clean`, build or deploy commands in the manager's folder.
- Touch only: `game_src/<game>/`, `assets/games/<game>/`, `docs/games_pro/`. Not `lib/`, `pubspec.yaml`, `tool/`, `demo-site`, R2, Firebase.
- Push only your own branch `games-pro/<game-id>`. The manager reads it from `origin`, tests it in a separate temporary folder and
  merges only what the owner approves. Nothing of yours reaches the demo or the stores unless the owner approves after playing it.
- If a command is blocked in your sandbox (for example `npm install`), say so in the report and stop; the manager can run that step.
- Work on **one game at a time**: finish the pilot (`carnival_race`; the manager already built and verified it, see
  `docs/games_pro/PILOT_carnival_race.md`), then wait for the owner's yes before the next game.
