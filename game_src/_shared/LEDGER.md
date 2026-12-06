# Overhaul ledger (branch instinct-test)
Layer 1 (shared, game_src/_shared/polish.js): bloom, filmic tone map, colour grade, vignette, light motes, tap SFX, encouragement voice hook (assets/games/_voice, Puck/Leda). `?nopolish=1`, `?nocheer=1`, `?voice=leda`, `?look=warm|fresh|night|candy|epic` to compare.
Applied to (32): air_race ball_scoop barrel_knights carnival_race cloud_dash coastal_drive deep_sea dino_grow dune_titans fox_family golden_tail gum_ball gummy_squad hamster_warrior happy_farm highway_race hungry_frog ice_dragon moto_race nutmeg_rush ocean_defense pumpkin_pie rain_circuit rhythm samurai space_store splash_race summit_rush temple_army tomb_puzzle zombie_rooftop
Not yet: fizz_runner (other agent), course_race, lane_shooter (renderer in game.js), cozy_kit, 2D canvas games (~29).
Videos: moto_race (before/after) done; coastal_drive, deep_sea in progress.
Layer 2 (per-game deep pass, fx.js): cloud_dash DONE (video sent). ball_scoop: FX bursts + truck outline + dust trail pushed, effect subtle at gameplay framing (no video sent). Next: dino_grow, highway_race, hamster_warrior, ice_dragon.
dino_grow DONE (outlines, halo ring on hero, flowers+grass, closer camera) video sent
highway_race (assets/games/sunset_highway) DONE: race gantries, sun glow, bigger car, wind streaks, nitro flames, finish confetti; video sent

## QA / design pass (user directive 9:27): issues found -> fixed, per game
- fox_family: hero was a static painted sprite (no run, tail, ears) -> real 3D fox with leg gait, tail wag, head nod/tilt, body bob, hop lean; cubs too.
- splash_race: swimmers were animal blobs with no readable faces -> cartoon kids (skin, hair/cap, suit, eyes, smile, goggles); player stroke 2x faster plus splash wake; bloom was washing out the water -> bloom 0.12 / threshold 0.95.
- sky_ace: hero small and flat, bullets faint -> 1.5x hero with glow and trail, bigger enemies, glowing bullets (hitboxes untouched).
- All chase-cam games (rain_circuit, summit_rush, splash_race, deep_sea, air_race, dune_titans, carnival_race, gummy_squad): camera too far, hero small at gameplay distance -> tighter cameras.
- Recording rule: clips are now landscape 960x540, sequential BEFORE then AFTER.

## lane_shooter (squad_shooter / archer_bridge) pass 2
- Fixed: soldiers/enemies were boxes; now rigged 3D characters (faces, helmets, swinging legs, rifle/bow, backpack/quiver). Gates rebuilt as framed arches with number plane on the panel (no longer covers the lane). Houses with windows, trees, cones added. Camera pulled back slightly.
- Open: cages and crates still simple; archer_bridge not yet re-recorded or recoloured.

## Audio pass 1 (cozy_kit/audio.js, all games using it)
- Added hall reverb send on music and SFX buses, detuned twin-oscillator voices with a soft low-pass on saw/square, and a drum/bass groove (kick, snare, hats, sub) under every tune. All 30 games using cozy_kit rebuilt.
- Not verified by ear (no audio capture here); page-error check clean. Open: per-game bespoke SFX/music still to rework.

## course_race obstacles pass
- Fixed: plain slab gates/doors, bare sweeper bar and hammer replaced with striped, capped, spiked models; meteors lumpy with glow. Open: level menu title overlap and stray scrollbar, alien clip not re-recorded.
- course_race menu: tall button list with emoji tofu, banner overlap and stray scrollbar replaced by a 3x2 level-card grid with CSS stars and padlocks (no emoji), readable hint, hidden scrollbar. Verified by screenshot (rhino). Open: in-game HUD icon spans (th.icon, rocket/flag emoji) not yet replaced.

## Menu glyph pass (38 games)
- Found: menu logo emoji rendered as missing-glyph boxes (text-stroke logos); removed emoji from titles in 38 games. Emoji font re-registered after the game's own font so it is not shadowed. Open: menu buttons still use emoji icons (levels, settings, locks) in many games; should become CSS/SVG icons per game, same as course_race menu.
- Icons: lock, star and coin emoji are now swapped for CSS-drawn icons in every polished game (DOM observer in polish.js). Verified golden_tail menu. Open: canvas-drawn text and settings/other emoji icons.

## sky_capy (2D) pass 1 - NOT clip-worthy
- Larger plane/enemies/bullets/pickups, exhaust trail. Still flat 2D canvas: tiny plane, plain islands, weak HUD. Needs a 3D rewrite (three.js renderer over existing sim.js) to meet the bar. Same applies to the other ~28 canvas games.
- sky_capy: rebuilt as three.js (view3d.js): 3D plane, floating islands with houses/windmill, cloud banks, 3D enemies/boss/birds, instanced bubbles, 2D overlay for HUD/texts. Frame-checked; pilot face still small (TODO).
- hop_world: three.js rebuild (view3d.js): 3D fox hero with swinging limbs/tail, 3D bugs, bricks/? blocks with textures, pipes, castle, parallax scenery per world. rec.mjs now supports HOLD/JUMPK env for held-key demos.
- sky_jumper: three.js rebuild (view3d.js): 3D creature w/ propeller hat+jetpack, grass islands/crystal/crumble/spring platforms, horned monsters, height-deepening sky. Drawn heart/pause/up/flag icons added to polish.js (applied to all games' src/polish.js and rebuilt).
- sky_jumper: refined face/single creature pushed (2e5b297e). Not resent: still not a clear leap vs BEFORE hero art (bigger hero + better bot needed). TODO next pass: hero scale up, richer platforms, use existing background images. Next games: card_battle, castaway_raft, chomp_maze.

- chomp_maze: three.js neon-candy board rebuilt (view3d.js). Renders and plays, npm test 0 fail. Chomper and ghosts are too small at gameplay distance, board too wide. TODO: tighter camera following the chomper, bigger chomper, then BEFORE/AFTER clip. Not sent.
- chomp_maze: follow camera + bigger chomper, clip sent (b003c522). Next: card_battle, castaway_raft.
- card_battle: three.js rebuild pushed (3D hex arena, tower, UFO, robots/aliens). Clip NOT sent: units still small in landscape, tower looks off-center, floor bright. TODO: bigger units, centered tower, richer fights (more units on the bot), use existing bg_menu art in menu, bespoke music. Next: castaway_raft.
- card_battle: units scaled up 2x, tower visible; clip recorded (/tmp/out/card_battle_land.mp4) but held: arena is small in landscape and the BEFORE tower art is rich. Candidate to resend after a menu bg_menu pass and richer fights.
- castaway_raft: three.js rebuild pushed (ortho-tilted 3D sea, raft, castaway, items, shark, islands). Clip held: still top-down, hero only readable from above, HUD covers raft. TODO: lower camera pitch (EL 52 -> ~38), face the hero toward camera, verify island/shark/landing screens, richer sea (foam trails, rocks, birds). Next: creator_tycoon, fashion_queen, frost_coil.
- castaway_raft: EL 38deg, hero 1.0. Still marginal (hero face hidden by hat, raft small). Needs bigger raft/hero, visible face, island and shark screens checked before a clip.
- creator_tycoon: tried a procedural 3D office; the existing generated art (3D-rendered creator, CEO, bin, desks, office pictures) is clearly better, so the rebuild was reverted. Keep art-driven; only polish HUD/panels. Same rule for other art-driven DOM games: do not replace good generated renders with procedural 3D.

## frost_coil (three.js rebuild, WIP)
- Ortho tilted camera, snowy valley, 3D ice tubes, wooden board, ice dragon. Fog removed (it washed the board out). Dragon enlarged (reads well now). Clip NOT sent yet. TODO: richer sky/aurora, check travel/win screens, record BEFORE/AFTER.
- frost_coil clip (BEFORE/AFTER) HELD, not a clear leap: BEFORE has cabin, dusk mood and a cute dragon; AFTER is pale/washed, lost the cabin, no motion in idle. TODO: restore dusk sky + cabin + aurora in 3D, darker richer grade, animate idle dragon, fix blank HUD title bars (white strips on top of HUD).
- frost_coil v3: cooler dusk grade + cabin added; cabin roof shape off (use a proper gable), HUD title strips still blank white bars, sky/aurora never visible (ground covers view). Still held; low priority vs other games.

## gem_quarry (three.js rebuild, WIP)
- Custom affine projection matrix keeps main.js's iso P() so taps/fx/HUD unchanged. 3D workers (limbs, pickaxe), trucks, crates, crystals, depot, workshop.
- FIXED existing bug: menubg.js shows the poster when any element with class *-panel is visible; gq-panel (upgrade pads) matched and covered gameplay in landscape. Renamed to gq-pads.
- NOT sent: scene still small in landscape (portrait BBOX), mine cut off at bottom, flat colors. TODO: landscape-specific layout/scale up, richer terrain, shadows, pile/crate polish, replace emoji (hint/!), menu/level select/end screens polish, pad icons as SVG (emoji tofu in pad panel).
- gem_quarry: pad icons now inline SVG (no emoji). Still TODO: scene scale/terrain richness before sending clip.
- gem_quarry: palms + soft shadows added; still small scene in landscape, clip held.
- gem_quarry: diorama island over the game's own poster.webp as 3D backdrop. Clip recorded for sending.
- gem_quarry v2: oasis, grass+flowers, lamps, flag, birds, sparkles, bigger workers/trucks, drawn hand hint, no emoji in fx. BEFORE clip now uses old game.js with the gq-panel->gq-pads fix so real old gameplay shows.
- AUDIT TODO: menubg.js covers gameplay with poster whenever an element with class containing -panel/-tracks is visible. Check in-game panels in: carnival_race coastal_drive dune_titans fashion_queen golden_tail happy_farm moto_race ocean_defense pumpkin_pie rain_circuit rhythm samurai space_store splash_race zombie_rooftop (screenshot gameplay in landscape; rename in-game panel class if poster shows).
- gem_quarry menu: hero beside the card, blurred live 3D backdrop; level select bigger names. (frame-checked; hero size reduced to avoid card overlap, not re-recorded)
- castaway_raft v2: hat brim raised (face visible), front fill light, hero + raft bigger. HUD buttons still cover the lower raft; menu level buttons use emoji palm.
- castaway_raft: landscape HUD moved to the right column (raft uncovered); level-select emoji replaced with drawn SVG icons (not screenshot-verified).
- card_battle: landscape camera now fits the hex arena to the frame (side-on, solved by bisection). Remaining: tower HP bars offset from towers, units sparse. Clip held.
- ice_rink: art-driven (goblin_*/hero_* webp + bg_festival), main.js 675 lines canvas2D. Next: poster backdrop + 3D diorama approach, keep art sprites as billboards.
- ice_rink: added src/rink3d.js (three.js lit ice, 3D wooden boards with snow caps, corner lanterns, string lights, snowfall) under the 2D sprite layer; straight-down perspective keeps sim/taps exact. Landscape still a narrow portrait rink with small sprites, fox art has a box bg. Held, not a clear leap yet.
- hero_tower: art-driven (hero/foe/boss webp + 3 sky backdrops), canvas 2D main.js 679 lines, art.js holds the draw helpers. Plan: three.js layer for tower (lit stone floors, torches) under sprites, same as ice_rink.
- hero_tower: added src/tower3d.js (three.js lit open-box rooms: stone back wall with arched window, wood floor slab, side pillars, ceiling beam, torch point light) between a sky canvas and the sprite canvas; art.js drawRoom has flat3d flag. Tower still narrow in landscape.
- hero_tower clip checked: AFTER is darker, depth subtle, tower narrow in landscape, no motion in the 10s test. HELD. Next: brighten rooms, widen tower in landscape (use side space for backdrop pillars/banners), add hero idle bob and foe motion.
- hero_tower: brightened 3D rooms (exposure, emissive wall). Still held until a clip shows a clear leap.
- hero_tower: landscape tower widened (4.2:1 rooms), brighter. Frame looks like a leap (real depth, lit stone, arched windows). Clip being made.
- hero_tower: floating golden dust motes in the hero room (3D points). Still need real combat motion in clip.
- fashion_queen: DOM-heavy dress-up (closet/salon/pets/house/runway views) with a canvas drawDoll (art.js 171 lines) over 6 painted backdrops. Plan: replace drawDoll with a lit three.js doll (sphere/capsule body, hair/outfit colours from look) on a stage in front of the existing bg webp; menus already use art. Not started.
- fashion_queen: doll3d.js wired (paintDoll tries 3D first, falls back). Landscape closet shows art girl sprite, not the 3D doll; tofu icons in tabs/HUD remain. Needs: find where the closet hero is drawn, show 3D doll, replace emoji. Not clip-ready.
- fashion_queen finding: the shared menubg poster cover hides the canvas whenever a -panel is visible, so the 3D doll never shows on menu/closet screens. Fix = poster-cover audit (same TODO as above), then re-record the closet.
- fashion_queen: added window.__noMenuBg opt-out in menubg.js (fashion_queen only). Landscape world-map panel is a full-width white list; next: landscape-friendly layout, then closet/runway doll check, then emoji to drawn icons.
- fashion_queen: landscape 'full' screens now use side panel + stage (palace bg visible). Still owed: doll on menu stage, closet check, tofu icons.
- fashion_queen: doll face now smiling with bigger eyes; studio shows 3D doll. Still plain vs target: needs hands, shoes visible, hair volume, tofu tab icons replaced, then BEFORE/AFTER clip.
- fashion_queen: closet tabs use drawn SVG icons (src/icons.js). Owed: HUD pill icons, tool buttons, salon tabs, doll polish, clip.
- fashion_queen: doll hands + warmer skin. Still not a clear leap vs 2D art doll, no clip sent.
- jungle_adventure: real 3D explorer (src/hero3d.js, three.js offscreen, run/jump/wall poses, outfit from shop), landscape tile bigger (hero ~20% height). Terrain/backdrop still 2D. Clip recording.
- viking_sling: 3D vikings and goblins (src/actors3d.js, lit sprites per type/pose), landscape zoom up. Held, no clip: environment is bare (flat sky, hills), launches need a better bot (~/rec/bot_vs.js lands short). Next: 3D dressed backdrop (trees, banners, castle), bigger scale, bot.
- viking_sling: poster.webp now the world backdrop (vikings village scene) - big visual leap. Clip pending: ~/rec/bot_vs.js still does not hit goblins; tune by solving launch(px,py) against goblin position (b.world.bodies kind goblin).
- viking_sling bot note: node solver (/tmp/solve.mjs idea: Battle clone + _step grid search) says level 1 wins with launch(1.901,0.267), but live recording did not show the hit; investigate camera/live step mismatch before clip.
- viking_sling clip checked 23:38: AFTER shows poster backdrop + 3D actors but no hit or win in 10 s (bot shot misses live), goblins small. NOT sent. Needs: closer zoom on fort, bot that hits, 3D goblin sprites bigger.
- viking_sling clip sent 00:24 (bot fixed: rec.mjs NOCLICK=1 env stops random clicks that burned shots; BOT return value is printed). Owed: 3D blocks/ground/slingshot, bigger actors, HUD tofu.
- pearl_divers: 3D diver (8 swim frames) and 3D clam with pearl (src/actors3d.js), landscape column widened (Wc up to 1.0*ch). Held: divers still small, ledges/background art 2D, HUD tofu glyphs. Not a clear leap yet.
- trick_or_treat: 8 costume kids now 3D (src/kid3d.js plugged into art.js sprite(), same 200x270 slot, run/jump poses). Ghost sheet is plain shaded cone, other costumes not yet frame-checked in play, background still 2D houses. Held, no clip.
- trick_or_treat: kids enlarged ~1.5x in landscape; menu start click not matched by rec bot, gameplay frames unverified. Held.
- trick_or_treat: emoji removed from HUD/menus/canvas (no tofu), CSS icon dots. Still held (ghost kids plain).
- honey_farm: src/actors3d.js (3D farmer w/ walk frames, customers, beehives) drawn as sprites; ground still flat 2D, HUD/shop tofu remains, body proportions stubby. Held, no clip.
- honey_farm: emoji removed, CSS coin/jar icons in shop. Still held (flat ground, 2D machines).
- sky_ace: src/planes3d.js real 3D planes (fuselage, wings, pilot head/goggles, spinning prop) via drawPlane sprites; verified in play. Bomb button emoji tofu and UFO/boss still 2D; game column narrow in landscape. Held.
- sky_ace: emoji removed, CSS bomb/coin icons; BEFORE/AFTER clip sent to main.
- marble_dozer: dozer3d.js 3D bulldozer + glossy 3D marbles as sprites. Arena is a fixed portrait trapezoid so in landscape everything is tiny (bot did not drive); not clip-worthy. Held. Needs landscape arena rework.
- mars_farm: actors3d.js (3D astronaut colonists, goats) wired in draw.js; unverified in play (new game starts empty, needs build bot). HUD, bubbles and crop buttons full of emoji tofu; fix next. Held.
- mars_farm: emoji removed everywhere, drawn colored item dots (HUD, chips, bubbles). Walker/goat 3D still unverified in play. Held.
- winter_camp: actors3d.js 3D survivor (parka, hat, axe swing, walk) + 3D snowy pines, emoji removed. FIXED camera framing bug in honey_farm and mars_farm sprites (were cropping legs). winter_camp clip next.
- honey_farm: clip sent (bot bot_hf.js plays the loop, 3D farmer/customers/hives, no tofu).
- sweet_tray: sweets3d.js, all 12 sweets real 3D kawaii models rendered into the existing sprite slots; helper icons tofu-free. Clip sent.
- sweet_tray: faces fixed on macaron, lollipop, strawberry; candy no longer clipped (verified all 12 on a test sheet).
- pin_puzzle: candy3d.js 3D glossy candy balls with faces swapped into the sprite slot; balls are tiny in landscape, pins/board still 2D, HUD emoji tofu. Held.
- hot_spring: 3D gatherer + fox sprites (actors3d.js), clip recorded, HELD (HUD tofu icons, guests/scene still 2D).
- hot_spring: emoji stripped from HUD/end screens.
- rug_cleaning: emoji stripped from HUD/menus (still 2D canvas).
- marble_dozer: landscape arena fills height (was tiny); dozer still small, held.
- pin_puzzle: candies drawn 1.5x, HUD emoji replaced.
- mars_farm: idle landscape play verified (menu, HUD, goat pen render, no tofu). Astronaut walkers not seen without player input, still needs a build bot.
- i18n emoji stripped (text labels) in 30 games; all rebuilt, npm test 0 fails. Not pushed (no token).
- jungle_adventure: ground lit gradient, strata, shaded rocks, depth darkening, grass-lip shadow (still tile-grid; needs 3D foreground props).
- jungle_adventure: fern fans, flowers, mushrooms on grass; landscape zoom 8.5x5.6 tiles (hero ~25% bigger).
- jungle_adventure: integer tile size removes grid seams.
- honey_farm: lit striped grass, tufts, dirt path, curb, vignette.
- sweet_tray: sweets 14% bigger, contact shadows.
- sky_capy: plane 1.5x, pilot head turned and larger.
- hot_spring: sunlit snow gradient, wind ripples, sparkles, lit drifts.
- sky_capy: SVG menu icons (sound/wrench/cup), story cards shown once.
- hero_tower: camera shake on enemy/boss hits, key emoji replaced with Arabic text.
- marble_dozer: dozer 1.74x bigger with contact shadow, marbles 1.27x; bot_md drives marbles. Weak: black hole sits under HUD in landscape, side bg still flat tiles.
- rug_cleaning: removed wrench emoji from job card button. mars_farm: tried landscape zoom 1.3x, no visible change, reverted. Both still need real 3D rebuild.
- rug_cleaning: tool drop shadow; bot_rc.js scrub bot verified (25% clean, dust clouds). Still 2D, no 3D worker.
- pin_puzzle: wallpaper stripes/dots, light beam, vignette. Subtle only; still 2D physics canvas with small candies.
- frost_coil: emoji replaced by SVG (ice cube HUD, sound, lock, stars). Already 3D dragon + lit scene. Open: blank white pill bottom-right in play (unknown source), HUD panels overlap portal.
- sweet_tray: all st-dim cards auto-scale to fit frame (no cut buttons/scrollbar), Arabic labels: undo=تراجع, slot=مساحة إضافية.
- sweet_tray: badge digit centred, slot label مساحة, clip re-cut with gameplay-only BEFORE.
- sweet_tray: badge padding fix (word and digit inside border with margin).
- castaway_raft: bottle and tile emoji swapped for inline SVG (Twemoji lacks them, showed as tofu); canvas fx text plain; gem emoji replaced by drawn diamond.
- fashion_queen: SVG spin/broom/folder buttons, SVG gem in diamond pill, diamond char in reward strings.
- ice_rink: rink margins trimmed (topR 15->11, botR 9->6.5) and characters drawn 1.5x (faces readable at landscape).
- pearl_divers: SVG megaphone/up/lock icons on shop buttons (Twemoji lacked them, showed as tofu); ledge icon no longer overwritten by emoji text.
- frost_coil (track 2): removed orphan snow-cap pill on kit buttons (.fc-wood[data-sk]::before hidden) — the "blank white pill" bottom-right/top-left; level HUD text nowrap 3.4u so it stops clipping. Verified 960x540, 844x390, 390x844.
- pin_puzzle (track 2): camera tightened (VX -0.45..16.45, VY -0.55..10.25) and candy sprites 3.3R->3.7R: candies ~21% bigger, cabinet fills landscape. npm test 6/6. Verified 960x540 + 844x390.
- mars_farm (track 2): "empty circle top-left" was the recenter FAB with its emoji stripped to a space — now a drawn crosshair SVG. HUD pills got drawn dots (coin/colonist) and an SVG star (was bare numbers with leftover spaces). Crop lock badges pinned to the button corner (no more text collision "دره ٤"). Camera fit zoom 1.22x (buildings bigger). Moon got shading+craters. npm test 23/23. Verified 960x540.
- jungle_adventure: level-card icons (leaf/ruins/sun) as SVG; the trail card showed tofu.
- marble_dozer (track 2): landscape arena moved down (ay 0.07->0.175, k 0.9->0.8) so the hole clears the HUD; mat tiles now quilted with highlight, seams and vignette; emoji (lock, star, clock, hint, menu dots) replaced by drawn SVG/dots; pause button moved clear of exit. npm test 9/9. Verified 960x540 + 844x390. Side mat still a tile pattern, no real 3D arena.
- rug_cleaning (track 2): HUD pills/buttons had emoji stripped to spaces (empty coin/time/water pills, tofu eye/pause/stars) - now drawn SVG icons (coin, clock, drop, eye, pause, menu, stars, lock, sound); peek button moved off the tool column in landscape; progress bar no longer overlaps the rug; rug gets sheen, bevel, thickness edge and deeper shadow. Still a 2D canvas mask sim: a real 3D rug rebuild is NOT done. npm test 12/12. Verified 960x540 + 844x390.
- hot_spring: the painted poster art (snowy onsen village) is now the scene backdrop under a soft snow veil; ground fills made translucent so the bridge, maples, houses and lanterns read behind gameplay.
- gum_ball (track 2): scene triangles ~487k -> ~245k via leaner prop primitives (teddy, duck, ball, building windows); landscape result card compacted so both buttons fit at 960x540. npm test 5/5. NOT certified (Mudir decides); within the <=300k documented exception.
- PLANNING NOTE (track 2): marble_dozer and rug_cleaning both need proper 3D rebuilds as separate jobs. Current fixes are lift/polish only, not 3D.
- hungry_frog (track 2): dead map back button fixed (full-screen hf-dim covered it; hit-test hf-dim -> back button, z-index); tofu crown emoji replaced with drawn crown; clipped map ribbon fixed. npm test 6/6. NOT certified. Register's cited fix 6ae4d5ef8 does not exist in instinct-test.
- honey_farm: skipped by owner coordination (Barq / Mudir side is actively working it, D2 fix pushed). No work from this side until their side finishes; then only what is still missing.
- hero_tower: pass 1 of 3D rebuild: knight and foes (slime, goblin, skeleton, imp, orc) are real lit three.js models with posed idle/strike/hurt/win, replacing painted sprites; falls back to painted art without WebGL. Weak: knight helmet and face are crude, bosses still painted. Not a clip candidate yet.
- zombie_rooftop (track 2): tofu emoji (weapon/upgrade/perk/toast/sound/crown icons) replaced by drawn SVG icons via polish.js sweep; landscape camera tightened (7.5,6.5 -> 5.8,5.0). npm test 9/9. NOT certified (cycles 2/3 pending). Open: hero model still small on screen, coin counter value empty at start, menu title overlaps coin chip.
- hero_tower: 3D knight/foes kept behind ENABLED=false in actors3d.js (painted art is the default again; owner/main: 3D must clearly beat painted first). Face and helmet improved, bosses still to do.
- zombie_rooftop (track 2, follow-up): hero scale 1.35 -> 1.8, landscape menu logo moved clear of the coin chip. Coin counter was not empty: it shows Arabic-Indic zero. NOT certified.
- marble_dozer (track 2): REAL 3D REBUILD done. Canvas-2D renderer replaced by a three.js scene (src/scene3d.js): quilted toy mat, wooden arena, 3D border blocks, 3D walls/funnels, extruded circle/triangle/star holes, bumpers, animated belts, wedge ramps, gates, 330 instanced glossy marbles with shadows, tread marks, modelled bulldozer with moving tracks. Landscape uses a follow camera. sim.js untouched, npm test 9/9. Dozer is a basic modelled placeholder; character styling waits for the owner's method. NOT certified.
- rug_cleaning (track 2): REAL 3D REBUILD done. 2D canvas scene replaced by a three.js courtyard (src/scene3d.js): thick textured rug mesh with fringe and bump, live dirt and foam layers from the existing masks, limestone tiles, whitewashed wall with arch door, windows with shutters, 3D geranium pots, drain, sun shadows, and five modelled 3D tools (beater, foam bottle, scrub brush, jet nozzle with spray cone, squeegee) following the finger via raycast. logic.js untouched, npm test 12/12. Placeholder tools only, no character yet (waits for owner's method). NOT certified.
- rug_cleaning (track 2, props+framing): the five tools are now glossy cartoon props with dark outlines (red wicker beater with ribbon, smiling spray bottle, rainbow-bristle scrub brush, toy jet nozzle with coiled hose, rounded squeegee). Wall brought closer and scaled so it is visible in both landscape and portrait; landscape camera lowered. npm test 12/12. Character still pending. NOT certified.
- girls_games hub: emoji tofu removed (drawn SVG crown, stars, speaker, bag icons; no emoji in card names); star row stays on one line; card names readable at 960x540 (was tofu boxes and wrapped stars). Characters untouched. Note: card number badges are slightly clipped by the card corner.
- rug_cleaning (track 2, hardening): foam/water/dust/spark particles now live in the 3D scene (pooled lit meshes with shadows) instead of 2D sprites; tool scale in landscape raised (min 0.9, wr/2.4); result screen checked with the 3D rug (fail and 3-button win rows fit at 960x540); perf headless: 85 draw calls, 11k triangles. npm test 12/12. NOT certified.
- marble_dozer (track 2, hardening): score sparks moved from 2D sprites into the 3D scene (glowing tumbling stars); win card verified at 960x540 with the 3D arena (3 stars, 3 buttons fit); perf headless: 99 draw calls, 57k triangles. npm test 9/9. NOT certified.
- girls_games + learn_games: bundled Twemoji unicode-range fallback (kit/emojifont.js) added; these bundles had no emoji font so every emoji rendered as tofu boxes (cupcake tabs, hub, learn UI). All girls sub-games and learn_* rebuilt, npm test 0 fails. Verified cupcake_shop frame; learn frames pending.
- girls/learn emoji: added explicit TwEmoji family to the .gk-root/.lk-root font stack (the unicode-range fallback alone still lost to the game's own Tajawal FontFace in learn_letters). learn_letters bottom pills verified: no tofu. Cupcake layout/contrast still open.
- cupcake_shop landscape: step ribbon fits one row (5 steps), cup panel fits in one row below the title, girl fully in frame, step icons given saturation and outline so they read as tappable. Verified frames: cupcake_shop, little_salon, learn_letters (no tofu).
- cupcake_shop: baker now stands on the floor (feet anchored, landscape). little_salon: tools and look-picker are one panel on one 5-column tile grid. little_princess_dress frame verified clean. Pending frames: baby_and_pet, butterfly_garden, party, other learn_*.
- girls_games: progress stars moved to a pill at top-left (they sat on the girl's head/bow); salon panel sized to content.
- girls kit: progress pill smaller and hidden when empty; butterfly_garden pots lifted clear of the seed bar (landscape); baby_and_pet frame verified clean.
- butterfly_garden: removed a stray watering-can fragment from the red seed packet art (gi_02, largest-component crop) and replaced the flat orange square with a recoloured orange packet (gi_13). Party screen (girls_world) viewed: readable but busy, still to polish.
- girls_world party: landscape layout redone (three labelled target groups fully in view, bigger tiles with pictures, 4x3 bag without scroll, one go-button, digits font fixed, hair tile icon). Baby_and_pet re-framed: empty pill gone.
- learn_animals: food on plates auto-fitted (hay pile no longer covers the animal); learn_* emoji font now preloaded (no empty boxes in the progress pill on first paint).
- learn_ball: wall picture (frame, art, sun) nudged fully into view (was cropped at the top/right screen edge); targets fully in view, puppy grounded, prompt bar clean. Frame verified.
- learn_counting: frame verified clean, no changes needed (apples, basket, chef, prompt and progress pill all read well).
- character method v6 received from main (owner-approved fox-walk puppet): reference prototype installed at game_src/_shared/puppet_proto (rig, art parts, capture script, method doc). Character work unblocked; certified games change only after Mudir re-certification.
- learn_day: bath card was a white tub on a near-white card (read as blank); added a blue rim, bluer water and a yellow duck. Frame verified clean.
- learn_ladders: tile numbers moved to the tile front edge (slides and ladders crossing tile centres hid most numbers). Frame verified: nearly all numbers now read; a couple still sit behind slide ends (layout is randomized per game).
- learn_maze: frame verified clean, no changes needed (maze, mouse, cheese, D-pad and hint all read well; no tofu).
- fizz_runner v2 pass 1 (world): city palette to Toy Town pastels (pink/mint/cream/blue facades, more lit windows), vivid blue sky with soft clouds, lighter skyline silhouette, brighter grass, lighter sidewalk and asphalt, farther gentler fog. Before/after frames verified (before fizzd, after fizz1b). Passes to come: hero motion (puppet v6 rules), camera polish, more street props and depth.
- fizz_runner v2 pass 2 (hero motion): legs split into thigh + knee joints; knees fold on the swing and straighten on the plant (puppet v6 rules 4-5 adapted to the 3D biped). Run cycle reads as real running in frames. Frame verified (fizz2b).
- fizz_runner v2 pass 3 (hero motion): arms split at the elbow; elbows stay bent and pump opposite the legs. Frame verified (fizz3a).
- fizz_runner v2 pass 4 (street life): benches, balloon bunches, bushes added to city blocks. Frame check: props not clearly in captured frames yet (demo run crashes early); verification pending.
- fizz_runner v2 pass 5 (hero = card art, owner direction): suit now blue with silver forearm/shin pads, white gloves and white sneakers with orange soles, glowing blue chest orb, orange goggle strap and frames, blue belt with canisters. Matches the game's card/poster character. Frame verified (fizz5a/b).
- learn_pattern: frame verified clean, no changes needed (bead string pattern readable, three choices clear, progress pill fine).
- learn_shapes: prompt icon was a static blue diamond that could contradict the question; now a drawn canvas icon matching the asked shape and color. Frame re-verification pending next wake.
- learn_shapes: prompt icon color bug - canvas fillStyle ignored the numeric hex, so the icon drew black; now converts to a CSS hex string. npm test 0 fails. Frame verification pending.
- fizz_runner pass A (owner: hero must be an exact replica of the card-art character): chibi head rebuild - big round head, huge brown eyes with highlights, eyebrows, wide open smile with tongue, cheeks, ears, bigger swept-back hair volume, goggles pushed up on the forehead (thick orange frames, blue lenses, strap); subtle head sway in the run cycle. npm test 0 fails. Frame verification pending.
- fizz_runner pass B (exact-replica body) + pass C (lighting): white shoulder caps, silver suit side stripes, glowing ring around the chest orb, blue glove cuffs, sneakers with blue trim + orange toe caps; cool rim directional light so the hero pops from the street. npm test 0 fails. Frame verified (fzB0.8).
- fizz_runner pass A2 (face detail, owner: exact replica of card character): bigger cartoon eyes with white sclera + brown irises + highlights, eyebrows, open smile with teeth and tongue, brighter skin, goggles raised onto the forehead; hidden ?heroview=1 debug pose (front-facing, clean backdrop) for art-comparison frames. npm test 0 fails pending next build run; frame verified vs card.webp side by side (compare.png).
- fizz_runner pass A3 (exact-replica rebuild, smooth geometry): rounded sphere-based torso and limbs, brighter blue suit, layered curl hair with blue headband and front fringe, bigger glossy eyes with highlights, wide smile with teeth and tongue, belt canisters moved to the hip, bigger gloves and sneakers, warm key light; heroview=front|run debug poses. npm test 0 fails. Side-by-side vs card.webp verified (compare2.png).
- fizz_runner pass A4 (exact-replica polish): thick orange goggle frames with bigger glossy blue lenses, smoother gloss hair with side-swoop volume, eyes/mouth inset for side-view readability, warmer skin, visible eyebrows, bigger flowing cape, stronger run pose (deep lean, knee-up, arm swing), antialiasing + warm key light in proof views. Frames verified (hvf/hvr), side-by-side compare3.png.
- fizz_runner pass A5 (replica polish round 2): bigger flowing cape, solid glossy blue goggle lenses with highlights and thicker orange frames, huge close-set eyes with big highlights, bold eyebrows, sleeve white bands, banded leg armor, belt buckle, bigger glowing chest emblem, chunkier white-orange sneakers, more dynamic sprint pose. Frames verified (hvf/hvr), side-by-side compare4.png.

## fizz_runner pass A6 (hero replica rebuild) - 2026-12-01
- Rebuilt hero with proper geometry per main's A5 rejection: capsule limbs (CapsuleGeometry), sculpted head (large close-set glossy eyes with highlights, bold brows, teeth+tongue smile, warm cheeks), thick orange goggle frames with glossy blue lenses + highlights, curved rippled cape with baked flare, white sleeve bands, banded leg armor, belt buckle, capsule torso.
- heroview debug mode extended: ?heroview=front|run|face (face = close-up cam).
- Verified frames: /tmp/out/hvf.png (front), hvr.png (run), hvface.png (face close-up); composite /tmp/out/compare5.png (card|front|run|face|cape crop).
- npm test: 5 pass 0 fail.

## fizz_runner pass A7 (replica detail pass) - 2026-12-01
- Per main's A7 list: goggles moved onto forehead/headband, tilted, larger glossy deep-blue lenses with highlights; cape rebuilt as draped cloth (narrow at shoulders, wide rippled hem, top corners wrap forward, deep red with valley shading, gold clasps on front shoulders); hair merged into smooth darker curly mass with front fringe + caramel highlights; white shoulder pads, darker suit side panels, glowing bubble emblem (brighter + point light), 3 hip canisters enlarged; legs got silver thigh bands, knee pads, orange ankle band; run pose stronger (higher knee, deeper lean, trailing arm back, cape streams).
- Verified frames: hvf.png (front), hvr.png (run), hvface.png (face close-up); composite compare6.png.
- npm test: 5 pass 0 fail.

## fizz_runner pass A8 (goggles + eyes) - 2026-12-01
- Per main's A8: goggles shrunk ~40%, glued to forehead over the headband, tilted back; domed solid glossy blue lenses filling the orange rims (no empty rings), small bridge, orange strap ring merging into the blue headband. Eyes: bigger glossy brown irises, single clear highlight each, lash flicks. Thicker red scarf ring.
- Verified frames: hvf.png, hvr.png, hvface.png; composite compare7.png.
- npm test: 5 pass 0 fail.

## fizz_runner pass A9 (goggle placement + lens fill) - 2026-12-01
- Per main's A9: goggles moved down/forward onto the headband across the forehead, tilted back ~20deg, rims resting on the band in front of the hair; lenses now solid glossy deep-blue filling the rims (fixed half-size lens bug - geo.cyl radius is 0.5, lens scale doubled), small bridge at forehead center; orange strap ring merges into the blue headband; hair clumps smaller/more/heavily overlapped + fringe pulled over the headband top; hair roughness up (no more beady speculars).
- Verified frames: hvf.png, hvr.png, hvface.png + gogzoom.png; composite compare8.png.
- npm test: 5 pass 0 fail.
- pass A10 (fizz_runner hero): goggle pair mirrored across head center line, seated flush on headband (z 0.97, tilt back), lenses ~22% head width; front pose yaw near zero for symmetric front view; glove cuffs added (orange+blue+white rings before white glove ball). Frames: hvf/hvr/hvface + compare9 (card vs front/face/run/cape).
- pass A11 (fizz_runner hero): goggles lowered so lens centres sit on the headband line (y 0.34, z 0.60, flush on the band), scale 0.42 (pair ~55-60% head width); orange strap bands visible on both sides of the headband; swept curly quiff added at the front hairline; skin warmed to tan (0xefb27a); front curls overlap the rim tops. Frames: hvf/hvface/hvr + compare10.
- pass A12 (fizz_runner hero): warm tan skin fixed (low emissive 0x3a2008 under 0xd98d52), quiff rebuilt as fewer bigger side-parted locks with lit highlight tips, eyes gained iris ring + second highlight + thick upper lash line + arched brows, gloved fists gained knuckle bumps, torso gained utility belt pouches + white panel seams. Frames: hvf/hvr/hvface + compare11.
- pass A13 (fizz_runner hero): eyes shrunk ~20%% and spaced apart, brows lifted clear, clean smile with pink tongue (teeth block removed). Frames: hvf/hvface + compare12.
- learn_sort: frame verified (conveyor sorting, robot host, fruit/car baskets with matching icons, progress pill, no tofu). Recording was done via raw frames (rec.mjs killed at timeout before mp4 mux).
- fizz_runner scale pass (owner 2:49: hero too big): hero scale 1.18 -> 0.98, chase cam pulled back/up (z -7.2 -> -8.6, y 4.7 -> 5.3, lookAt y 2.3). Hero now ~1/5 screen height, road + obstacles clearly visible. Frames: chase_v2/v3.
- learn_treasure: frame verified (island dig grid, pirate + parrot, flag/rock/pond props, prompt bar reads, progress pill, no tofu). Raw frames (rec killed before mux).
- fizz_runner props pass 4 cont: balloons/bench/bush moved toward road (z 5.4-5.6) so they read in chase cam. ba2 re-recorded with a lane-dodge bot (bot_fizz.js): clean 10s runs both sides, no crash popup.
- fizz_runner scale pass 2: hero 0.98 -> 0.60 + wider chase cam (owner: still too big, "كبير اوووي"). Verified frame before re-record; clean ba2 bot clip re-recorded after.
- fizz_runner scale pass 2 DONE: clean 10s ba2 at hero scale 0.60 + wide cam sent to main (BEFORE needed bot retry loop with freeze-detect; try 3 clean, both sides popup-free, frame-verified). Leftover noted: HUD counter icon tofu in headless recordings.
- fizz_runner icon sweep (main 3:34, scale locked at 0.60 per owner approval "جميله اوي"): all emoji replaced with drawn SVG icons (can, runner, play, restart, home, lock, star, gear, magnet, shield, crown, trophy) across HUD counters, power pill, floaters, menu, level cards, pause/game-over cards. Verified frames: icm.jpg (menu icons), ich.jpg (HUD pills). npm test 5/5.
- fizz_runner hero body pass (main 3:39): white belt (was blue), bigger blue hip canisters with orange caps, blue trim under white shoulder pads, sneakers got cyan toe + orange heel + tan sole. Frames hf2z/hr2z vs card.webp. Buildings pass 1: cornice band, pilasters, sloped striped awning over storefronts, stepped setback crowns on mid/tower blocks (breaks the box silhouette). npm test 5/5.
- fizz_runner FULL VISUAL QA (main 3:59, reported 4:44 with 12-frame contact sheet): fixed card scrollbars (hidden), tofu emoji -> drawn SVG (new pause icon; scores title trophy; missions star/starO), heroview cameras re-tuned for locked 0.60 scale, scores screen fits 448/448 (2-col missions, merged totals, scrollTop anchor). Verified: menu/scores/settings/city/downtown/highway/game-over x2/win/heroview x3. Commits 1db80172, a0bf388a, 758b5980c. OPEN: highway flat purple roadside slabs (NEXT per main 4:44), cat+drone card extras, hip canisters hidden by arms, awning color variation, props pass-4 invisible.
- fizz_runner highway roadside pass (main 4:44): gas station (canopy+pumps+pole sign), diner hut (barrel roof), water tower, road shed cycle in every roadside block; billboard ad text bumped readable (FIZZ 34px, ICE COLD 22px); skyRing for highway now distant low mesas+sparse antennas instead of crisp city slabs. Verified hw2a/hw2b.
- fizz_runner hip canisters fixed: arms get a fixed 0.22 rad outward flare (only rotation.x animates), canisters now visible in front pose (hf3 verified).
- fizz_runner companions (card art): hovering drone buddy (quad rotors, bob+sway) off the right shoulder + orange tabby cat chasing on the left, in gameplay AND menu backdrop. Verified hw2a/hw2b.
- fizz_runner QA fixes round 2 (main 5:01): highway horizon mesas now 2-layer stepped profiles in sunset haze (no more big flat slabs); roadside ground got scrub texture (speckles, dry patches, tufts, pebbles) + gravel shoulder texture; rock clusters + scrub tufts added to roadside blocks. Hip canisters now silver with blue band + orange caps at lower hip (readable against the blue suit, clear of the white glove). Verified hw3a + hf6.
- sky_jumper pass (main 4:44 queue): hero scale 1.35 -> 1.7 (gameplay+menu); platforms got grass-rim tufts, stem flowers (4 colour variants), hanging roots, chance of a mushroom; drifting hot-air balloons added to the far background (parallax retuned so they cross the view); menu card reuses art/hero.webp (24% w), game-over card reuses art/monster.webp (18%); shared cozy_kit cards now hide scrollbars (scrollbar-width:none + webkit). Verified sjm2 (menu, no overflow), g3play/g3last (gameplay: big hero, flowers, roots, balloon). NOT yet verified: game-over card with monster art (hero survives 14s; recorder synthetic clicks masked it in two captures - diagnosed, use NOCLICK=1).
- sky_jumper: game-over card with monster art VERIFIED (forced _over() headless probe, sjover.jpg: art+title+score+buttons fit). ba2 20s BEFORE/AFTER concat recorded+frame-verified (sjc_before/sjc_after sent to main 6:00, clip held for main's go). Note: ba2/recorder runs MUST use NOCLICK=1 - synthetic mouse clicks bounce over-card back to menu.
- card_battle: UFO HP bar anchored to the saucer (was floating right of it); built, npm test 12/12, committed standalone d386a20c0. card_battle otherwise PARKED per main 6:17 until sky_jumper is re-accepted.
- sky_jumper pass 1 REJECTED by owner (main 6:17, "وحشه جدا"). REBUILD (view3d only): hero face now matches card art - big white eyes with green iris + small pupil + highlight, tall upright pink-lined ears, small red nose at snout tip, cyan curl-centre tail, green feet; pose cleaned (yaw 0.55->0.24, milder squash, menu sway 0.6->0.35, no twist); flowers now open daisies (flat fanned petals + raised yellow centre, no dome caps - old ones read as red mushrooms); islands got two-tone darker underside tips + occasional tiny pine + clearly flat-capped dotted mushrooms; sky got a glowing sun disc, 4 drifting flapping birds, 3 hazy far-island silhouettes; cool rim light added. Build clean, npm test 4/4. Verified frames: sjr_menu (menu card), sjr_play f00060/f00119/f00179/f00204 (gameplay). Leftovers: crumble platform reads as a plain wooden plank (could use crack/edge texture); capture bot kept the hero near start altitude (score ~74) so no high-altitude variety in this capture.
- hungry_frog (track 2, glyph fix): HUD pill showed empty boxes (frog/drop) and map button a tofu glyph, a real build gap (TwemojiMozilla loads, but those glyphs still rendered as boxes in headless Chrome). polish.js sweep now draws frog, drop, fly, map, snake and heron as inline SVG icons. npm test 6/6. NOT certified.
- hungry_frog (track 2): level-start banner moved from 26% to 37% so it no longer overlaps the goal/hint bar (checked 960x540, 844x390, 540x960). npm test 6/6. NOT certified.
- barrel_knights (track 2): fixed build from the feature/rehlaty lineage now on instinct-test (main/sim/audio/samples + test, npm test 15/15), plus game_src/cozy_kit/voice.js (new shared file) and `import './polish.js'` for side effects only - no polishRenderer, so no extra render passes. Score-badge shields (castle/sun) and the crown, ox, jester and restart glyphs are now drawn inline-SVG icons: TwemojiMozilla has no glyphs for U+1F451/U+1F402/U+1F921/U+1F504 and they rendered as empty boxes in headless Chrome. Draw calls per round 1-9: 149/152/157/154/165/173/173/181/176 (max 181, budget 200). Screens checked at 960x540: menu, rounds, settings, shop colours, shop helmets, play, pause, win, lose - no empty boxes left. NOT verified: 4x CPU slowdown on a real device (headless software GL only); voice clips absent on this branch so it falls back to speech synthesis. NOT certified.
