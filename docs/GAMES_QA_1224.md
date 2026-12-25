# Fun games quality pass (branch work/games-1224, 2026-12-25)

## How things were checked
- **Tests**: each game's `npm test` (node simulations and bots), one game at a time, before the fixes.
- **Browser tour**: headless Chrome with software rendering, real touch events, 844x390 and 1024x768: open the menu, up to three taps into play, screenshots, layout probe (off screen, covered, under 44 px, overlap), console errors, external requests, audio state, back.
- The browser tour is a **smoke check, not a playthrough**. No game was played level by level to the end in the browser. Winnability rests on the node bots where a game has one.
- Frame rates from software rendering say nothing about real phones. Sound was not listened to.

## Results
No external requests were seen in any game that was opened.

| Game | Checked how | Bugs found | Fixed | Improvements | Still open |
|---|---|---|---|---|---|
| all games | shared_controls.js | back / sound button covered by a menu layer (several games) | lifted above the layer | - | re-checked at 844x390: frost_coil, golden_tail, moto_race, dune_titans, hero_tower, cloud_dash |
| girls_world | tour, tests 51/0 | level pill over objects, doors too tall for short screens | yes | smaller, readable door labels | re-checked at 844x390 |
| baby_and_pet | tour, tests | food bubbles covered the step panel | yes | - | browser re-check |
| jungle_adventure | tour, tests 36/0 | menu did not fit a short landscape screen | yes | compact landscape menu | re-checked at 844x390 |
| ball_scoop | tour | hint drawn over the level banner | yes | hint follows the banner | - |
| cloud_dash | tour | menu dim covered back and sound; low level buttons | yes | - | - |
| fashion_queen | tour | small buttons and tabs | yes (46 px) | - | - |
| card_battle, creator_tycoon, dino_grow, marble_dozer, pearl_divers, hero_tower, fox_family, hungry_frog, shared 2D kit games | tour | buttons under 44 px | yes | - | browser re-check |
| moto_race, dune_titans, rain_circuit | tour | colour buttons 39 px; moto menu cut the colours and rematch row on short screens | yes (buttons; moto menu) | moto: six rounds in one row, whole menu fits 844x390 | rain_circuit menu layout not re-checked |
| hamster_warrior, happy_farm, honey_farm, hop_world, hot_spring, ice_dragon, ice_rink, nutmeg_rush, ocean_defense, pin_puzzle | tour | no blocking fault seen | - | - | levels not played; hot_spring menu "exit" is cut at the bottom on 844x390; ice_dragon level list scrolls; hop_world sound button 43 px wide |
| air_race, alien_sky, archer_bridge, barrel_knights, butterfly_garden, carnival_race, castaway_raft, chomp_maze, coastal_drive, deep_sea, gem_quarry, golden_tail, little_princess_dress, little_salon, mars_farm, cupcake_shop | tour | see open | - | - | levels not played; barrel_knights asks for 4 missing voice clips (falls back to device voice); mars_farm has small ⭐/🎯 buttons; little_salon and cupcake_shop audio stayed suspended after one tap (not confirmed); little_princess_dress «حفلة» button overlaps the tray at 1024x768; carnival_race hint pill slightly off screen at 1024x768 |
| pumpkin_pie, rain_circuit, rhino_summit, rhythm | tour | rhino ☰ is 41 px; rhythm and rhino menus scroll | no | - | levels not played |
| temple_army, summit_rush, splash_race | menu probe 844x390 | menu buttons 35-43 px tall | yes (44 px or more) | - | levels not played |
| rug_cleaning, samurai, sky_ace, sky_capy, sky_jumper, space_store, squad_shooter, sunset_highway, sweet_tray, tomb_puzzle, trick_or_treat, viking_sling, winter_camp, zombie_rooftop, rain_circuit, hot_spring, baby_and_pet | menu probe 844x390 only | no menu fault seen | - | - | not tapped into play; not checked at 1024x768 |

## Tests
Before the fixes all game test suites that finished passed. Three did not finish within the time limit on this low-memory machine (not a failed assertion): `ice_rink` (5 passed before the timeout), `marble_dozer`, `trick_or_treat`.

## Not done
- No level-by-level playthrough or winnability check in the browser.
- No work on making weak games better beyond the small items above.

## Second pass (2026-12-25): speed, levels, weak games

### Speed (headless Chrome, software rendering, 4x CPU throttle: compare, do not read as phone speed)
- 2D canvas games draw at most 1.5x instead of 2x: 44% fewer pixels (1688x780 -> 1266x585 on a 844x390 screen).
- Chomp Maze: 619 -> 178 canvas calls per frame (walls painted once).
- Ice Rink: 22 DOM layouts per second -> 0 (HUD rebuilt only on change).
- Gum Ball: its own bundle 613 KB -> 118 KB (shared 3D engine).
- Shared back/sound button and menu observers run at most 5-10 times a second.
- Web demo: seven 3D games did not load the shared engine when opened first; fixed and guarded by `game_src/cozy_kit/test/pages.test.js` (not run through a Flutter web build).

### Levels
- `ice_rink`, `marble_dozer`, `trick_or_treat` suites finish and pass when run alone.
- New all-level proofs: Chomp Maze (12 mazes, easy and normal), Barrel Knights (9 rounds x 3 difficulties), Viking Sling (all 16 forts, recorded shots).

### Fixed from the open list
- Menus that did not fit: course races (alien sky, rhino summit), kit menus on phones and tablets, hot spring, chomp maze, ice dragon list (two columns).
- Girls world: doll, salon girl and pet stood half a body to the right (the idle animation replaced the centring transform); the dress panel covered the doll on tablets; the hub's sound button covered a room's back button; the «more inside» pill could cover it too.
- Mars Farm small buttons; carnival menu sound button over the ticket count; carnival hint is on screen at 1024x768.

### Development
- Viking Sling: pull needs about twice the finger travel and can start anywhere on the left side; a finger shows the first shot; each fort announces its name.
- Ice Rink: a red arrow shows who each goblin is looking at.
- Hungry Frog: three new ponds (7-9), each cleared by the bot.

### Still open
- No level was played by hand to the end in a browser; no real phone; sound not listened to.
- barrel_knights and zombie_rooftop ask for a few voice clips that do not exist (device voice is used); no audio was created.
- little_salon / cupcake_shop audio after one tap not confirmed.
