# سجل تطوير المجموعة B (أكشن) — 2026-12-18

Headless Edge at 844x390 against a static server of assets/. Every game: zero console errors, zero failed game requests (except the missing optional art listed below, now fixed). `npm test` passes in all 12 packages (lane_shooter 23, barrel_knights 15, zombie_rooftop 10, samurai 25, temple_army 26, viking_sling 17, hamster_warrior 6, card_battle 19, gummy_squad 22, ice_dragon 12, sky_jumper 9, sky_capy 15).

## Size changes
- hamster_warrior: game.js 752,873 -> 69,395 B (now built with cozy_kit/build_game.mjs and uses ../three_shared.js; index.html loads it). poster 354->187 KB, card 172->116 KB, sky_1..3 508->339 KB.
- zombie_rooftop: poster 171->78 KB, 8 panoramas 1,106->608 KB total, win 172->105 KB, skin panel 107->19 KB. (Panos/poster/win capped at 1280 px wide, webp q72.)
- samurai: 5 panos 736->499 KB, poster 130->91, card 94->56, win 146->118, skin panel 97->16 KB.
- barrel_knights poster 107->76; temple_army poster 116->83; viking_sling poster 156->112; card_battle poster 136->103; gummy_squad poster 105->77 KB.
- Total saved from images about 1.7 MB, plus 683 KB from hamster game.js.
- zombie_rooftop/models/*.obj (750 KB) are NOT referenced by game.js or src (zombies are code-drawn). Left in place because pubspec.yaml declares the directory; coordinator may remove the folder and the pubspec line together (restorable from git).

## Bugs fixed
- viking_sling requested art/sky_meadow.webp and art/tree_pine.webp (404, code fallback drew the scene). Removed from the load list: no failed requests, same look.
- sky_jumper requested platform_grass, jetpack, propeller art (404). Removed from the load list.

## Features
- sky_jumper easy mode (age <= 5): a soft rescue bubble catches a fall up to 3 times per climb (sim `rescue` event, sound + voice, test added). No hoarded scores added.

## Checked, nothing to do
- ice_dragon already has a screen (src/main.js) and is registered; no change.
- Easy mode for young ages already exists in all other games; no blood found in the code (word only appears in comments / "no blood" notes).

## Remaining
- card_battle once timed out on `load` in a single-threaded test server (not reproducible; DOM ready, no pending requests).
- No real device test; sound not heard. More levels/enemies per game not added this pass.
- Untracked package-lock.json files in game_src were left alone.

## Second pass: new content (2026-12-18)
Every game rebuilt into assets/games/<game>/game.js; `npm test` passes in all; headless load at 844x390 with cache off: 0 console errors, 0 failed requests (also started a level in ice_dragon, hamster_warrior, zombie_rooftop, temple_army, sky_jumper with `?rich=1`).
- hamster_warrior: Heart pickup (levels 2+, restores a heart) and Shield pickup (levels 4+, absorbs one bump; drawn as floating emoji sprites). Easy mode (age <= 4): +1 heart and a starting shield. Tests: 6 -> 9 (pickups present per level, heal/shield behaviour, easy robot wins all 12 levels).
- sky_jumper: Safety Bubble item (every 3rd pickup, 6 s untouchable, code-drawn); easy-mode rescue bubble (3 per climb). Tests 9 -> 10.
- card_battle: new spell card Frost Pulse (cost 3, freezes enemy robots in a circle for 2.6 s; icon, field effect, names added). Deck is now 9 cards. Tests +1.
- ice_dragon: hunts 7 (Oasis Ice Cave) and 8 (Oasis Last Crown) with a new Frost shrine (shoot it: dragon slowed 8 s), easy-mode hero hits harder. Robot wins all 8. Tests 12 -> 13 (save/unlock tests moved to 8 levels).
- temple_army: level 9 Kom Ombo Temple (new map, two gate rows, spikes, cage +25, horde 80); robot wins it with 3 stars. Original 6 level fingerprints unchanged. 
- gummy_squad: Sugar Shield pickup (blue sweet dropped each new wave, whole squad untouchable 5 s). Tests +1.
- sky_capy: Bubble Shield capsule (8 s no damage, weapon kept), icon + names. Tests +1.
- samurai: Healing Lotus (blooms from wave 2, walk on it to heal one heart, wilts after 25 s, 3D flower). Tests +1.
- zombie_rooftop: 9th roof "Cairo Tower Roof" (bigger roof, 5 tanks, second king wave). Old saves that had unlocked "Endless" (unlocked = 9) now see roof 9 unlocked and Endless after it. Tests updated (9 roofs).
- viking_sling: easy mode now actually applied (age <= 4): two spare vikings and a longer aim guide (it was declared but never passed from the UI). Tests +1.
- lane_shooter (archer_bridge): 12th bridge (Giza corniche, pyramids at golden hour), robot crosses all 12.
- barrel_knights: no content added this pass (rounds are indexed in saves with the final fixed last; a new round needs a save migration decision).
Not verified: new art on a real phone, sound, the new levels played by a person (robots only).
