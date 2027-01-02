---
name: rehlaty-games
description: Use when building, reworking or reviewing a Rehlaty web game (game_src/*) — matching the owner's reference video, levels, level cards, characters, look-alike risk, screenshot checks. Lessons already paid for; add each new one here.
---

# Rehlaty games

Owner asked (2026-12-30): add every new lesson to this file as it is learned.

## Matching a reference video
- Extract full frames with ffmpeg and compare side by side with the game's screenshot: camera angle, vehicle or hero shape, driver, HUD position, crowd, colours, what happens on screen. Do it again after calling a game done.
- Match literally, with our own art: no real brands, logos, team identities or close look-alikes.
- People are never pill shapes: give proportions, limbs, clothes (nutmeg_rush/src/people.js). If a figure looks bad small, seat it inside a cabin or vehicle as the film does.
- Crowds are many low-poly people in rows, not coloured dots; they react to a goal or a win.

## Levels and cards
- Every level differs from the next: sky, ground or water, scenery, hazards. Where there are about 6, raise to 10 to 12.
- Level cards, menu card and poster use the level's own colours; regenerate card.webp and poster.webp after a visual upgrade.
- A new level or game without recorded sounds: ask the voice partner for them; never invent audio.

## Screens and checks
- Test at 844x390 and a portrait phone; take real screenshots and look at them. `npm test` passing says nothing about the look.
- A floor marker must sit inside the distance that triggers it (hot_spring drew ♨️ at 7.8 while delivery reached 6.3).
- Measure draw calls and triangles; merge static meshes (cozy_kit/merge_static.js) and instance scenery.
- 'three' is a shared bundle: index.html needs `<script src="../three_shared.js"></script>` before game.js.

## Look-alikes
- A generic platformer drifts into a famous one: question-mark blocks, green pipes, mushroom power-up, castle. Use our own set (star chest, palm trunk, date, temple gate).
- The owner judged «فيزمان» reworked enough (2026-12-30): leave its look unless he asks.

## App side
- A new game: lib/games/web_games entry, data_reset key, pubspec assets, a fun page card, fun_sections list and emoji, test/games_choice_test.dart.
- In a scrolling card grid, `ensureVisible` before tapping in a test.

## Harness
- Screenshot scripts live in D:\dev-work\audit (CDP helper ../cdp/cdp.mjs, assets served from the worktree).

## Characters, vehicles, streets (owner, 2026-12-30)
- A person built from separate capsules reads as a toy and the owner rejects it. Make each limb one tapered tube skinned to two bones (see fizz_runner smoothLimb), give hands, trainers and a face.
- Vehicles in any road game use cozy_kit/real_car.js (build one per kind and colour, then clone). No box cars.
- Buildings need parts that stand out of the wall (sills, shutters, awnings with goods, bay windows, drain pipes, dishes, wires); a painted texture alone is not enough.
- Anything strung across a street (lanterns, bunting) goes above y 7.5, or it fills the screen as the camera passes under it.
- A new way of playing that shares lanes and controls can be one more level of an existing game (night market delivery in fizz_runner): cheaper than a new game and no app registration.

## Series videos
- A series is lessons.json entries: category `series`, `series`, `episode`, `seriesCover`, `seriesCoverLandscape`. The app shows one cover per series, then its episodes.

## Stage names in two languages (owner, 2026-12-30)
- Every Arabic stage name shows its English name under it, nearly the same size, bold and clear (never small or faded).
- Nothing to write per screen: keep `{ ar: '…', en: '…' }` together in the game's data and end the package build with `node ../cozy_kit/add_names.mjs` (it appends cozy_kit/bilingual.js with the pairs it finds). A new game package needs that step.
- After adding it, photograph the stage screen: the taller cards must not be clipped or covered by a lock.

## Turning a flat game into 3D (2026-12-30)
- Keep the rules (sim.js) untouched; add `src/view3d.js` and keep the flat drawing as the fallback when WebGL fails.
- Match the old screen exactly so taps and effects still line up: an orthographic camera (gem_quarry: dimetric with the pitch asin(B); sky_jumper: screen pixels; sky_ace: world units straight down).
- Layers: 2D background canvas, then the 3D canvas, then a transparent 2D canvas for shots, text and marks.
- A 3D game needs all of: `build_game.mjs` in package.json, `../three_shared.js` in index.html, and its name in `_sharedThree` (web_game_view_web.dart). Without the last it opens blank on the web; test/web_skin_test.dart catches it.
- Shared kit: `cozy_kit/diorama.js` (shapes), `drive_world.js` (wet road), `gt_car.js` (car). Merged geometries need a uv attribute. Camera far must reach past the backdrop.

## Shared child figures (2026-12-30)
- The bundled KayKit `boy.glb` has long hair and reads as a girl; `girl.glb` is short, tied dark hair. In Sky Jumper the girl wears `figure: "boy"` with a bow and the boy `figure: "girl"` with a cap (`Child` option `figure` + `dress`). Look at the screenshot before trusting a model name.

## Weak-game pass lessons (2026-12-30)
- The content must match the game's name and country: «صينية الكنافة» showed cupcakes; «ليلة الوحاوي» showed sheet ghosts. Check what the child actually sees.
- Upright phones: size the unit from what the screen must show (column width, the whole fort), not from a fixed divisor; screenshot 390x844 and 844x390.
- Hint banners need a sideways rule (`@media (orientation:landscape)`): the upright size covers the play area.
- A follow camera that sits close beats a whole-island view: the child must find themself (a bright ring under the hero).
- Test-screenshot the real entry point (nutmeg needs `showBrief(i)`, not `startLevel()`), or you judge the menu flyover.

## Level cards (owner, 2027-01-02)
- Every level card is a picture taken inside that level (assets/games/<game>/levels/<n>.webp, made with D:\dev-work\audit\_thumbs.mjs), dressed by assets/games/levelart.js: window.LEVEL_ART={cards, name, panel}. Short names (one line Arabic, one English), a small number in the corner, never over the words.
- Sideways phone: as many levels as possible on one screen (16 = 6 columns, 3 rows).

## The web app never loads a game's index.html (2027-01-02)
- On the web the game runs inside the app's page (`lib/games/web_games/web_game_view_web.dart`). Anything a game's `index.html` loads (shared_controls, menubg, levelart, skin.css) must also be started there, or it works on a local preview and is missing for the child. Three releases shipped "picture cards" that nobody could see.
- Test shared scripts inside an app-like page with the site's security policy (no inline scripts), not on `index.html`.
- A new game's level pictures: `assets/games/<g>/levels/<i>.webp`, pubspec line, one row in `GAMES` in `assets/games/levelart.js`, and `data-game` on its index.html.
