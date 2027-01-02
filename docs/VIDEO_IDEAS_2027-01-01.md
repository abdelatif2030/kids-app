# Ideas gathered from strong YouTube shorts (ideas only; our own characters, art and code)

Rule (owner, 2027-01-01): watch several strong videos before touching a game, and merge their best ideas.
Search form: "one Claude prompt built this ... game PromptBase", "Claude make a professional <game> game".

| Video | What it shows | For our game |
|---|---|---|
| Aox35i4c33Y hat tag | eight chasers, one glowing hat; every 20 s a wind gust throws it up and all race for its shadow; drums, belly slide | golden_tail |
| 03PQJxikYx4 jelly race | eight racers, spinning bars, swinging hammers, candy tracks | golden_tail, course races |
| jmw649ozm90 road crossing | cars, fast trains, rivers to hop, coins, characters to unlock | fox_family |
| 6KrCUCIKBNY eat and grow | live leaderboard, a bully that chases then gets eaten, shark bosses | hungry_frog |
| yl-NTzuRc5s fish school | spared small fry follow and count toward size; 3 modes, cup | hungry_frog |
| 71AiCmQKPEU army runner | multiplier gates, army evolves, tower with HP, upgrade shop | gummy_squad, squad_shooter |
| e3q70I_NIZY sheep herding | six rivals, pen, 3 arenas, 3 modes, shop, trophies | farm games |
| gEEU78ge1k0 puppy runner | magnet, shield, double score, best score | runners |
| v6Jcq6CcJjU runner roguelite | upgrade cards, route portals, 3 bosses (boulders, frozen lanes, fire) | cloud_dash, runners |
| gYprJKS7ScA kaiju | 5 stages, 3 sizes, boss, combos, stars | hungry_frog |
| MqyUqkLb2Rg rolling ball | grow through waves to a giant boss | nile_roll |
| AEmeuqkX7HA train surfer | sky trains, runaways, a chasing squall | runners, cloud_dash |

## Graphics words from the strong prompt videos (owner: looks matter most)
Use on every game: soft shadow maps, PBR materials with low roughness on paint and water, HDRI/sky reflections, normal maps, ACES tone mapping, bloom, emissive lights, particles, instancing for detail, atmospheric haze, depth of field, motion blur for speed, squash and stretch.
Shared code that already does much of it: game_src/cozy_kit/cine.js (makeSun, envFromSky, makeCine), surfaces.js, scenery.js.
Sources: pyezeGNTX6I, NclEDNYE7rw, oIGy2croA4c, fogWbv6EyFg, ZFPqws6XR9E, XpHLI1iLy78, 7Fo0Avv1wXg, MA63UEdcnFI.

## Reference bar (owner: videos must be much better, and the same idea as the game)
Start from published professional games of the same idea (official trailers, full walkthroughs), then the AI-prompt shorts for ideas.

## 2027-01-02, second round (same series as the flying and boat films)
- ieG5IXdo-5I car «six prompts apart»: sunset sky with clouds; wet asphalt that reflects the sky in puddles; lit tunnel; motion blur on the road only, the car stays sharp.
- 3sbl33TUzTU jet ski: fresnel reflections; light glowing through the wave crests; warm low sun; palms at the shore; spray behind.
- 4VbWQu7nqEs reef: light nets (caustics) on sand and hull; headlight beams through floating specks; glowing jellyfish and plants in the deep.
- lojDnSbsPLQ dragon: body that follows the head; sun glowing through wing skin; tall rock pillars.
- WjM9tNHX-qo monkey swing: a jointed character with elbows and tail; vines that bend.
Applied: nile_roll (cloud sky with a low sun, shadows and glow, textured land), archer_bridge (cut stone paving on the deck).

## 2027-01-02, third round (owner: every game not yet covered)
Order: moto_race, dune_titans, rain_circuit, highway_race, happy_farm, sky_capy, ice_rink, viking_sling, rug_cleaning, pearl_divers, nutmeg_rush, ball_scoop, barrel_knights, dino_grow, girls games (7). Tick here when done.
Done 2027-01-02: rain_circuit, moto_race, dune_titans, happy_farm, nutmeg_rush, ball_scoop, barrel_knights, dino_grow. highway_race already had the layers.
Not done: sky_capy, ice_rink, viking_sling, rug_cleaning, pearl_divers (2D games: they need a move to 3D to use the ladder; only the pearl hint fix), girls games (7).
Girls games (2027-01-02): picture-based, the 3D ladder does not apply; cupcake shop sideways layout fixed (baker over the back button, last step cut off).
