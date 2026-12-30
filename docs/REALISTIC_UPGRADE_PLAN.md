# Realistic upgrade (owner request 2026-12-30, five reference videos)

References (owner screen recordings, kept in D:\dev-work\videos_1230): boat race before/after, night rain city car,
desert truck race, farm harvester, coastal motorbike.

Rule from the owner: do the FIRST level, check it, then the other levels, each one different.

## Order (before videos 9 to 11)
1. Dune Titans (desert race)
2. Moto Race (coast road)
3. Rain Circuit, Coastal Drive, Carnival Race (cars)
4. Happy Farm
5. Other weak 3D games

## What the videos add, and how we do it (all made in code, no paid generation, no new package)
| Video step | Ours |
|---|---|
| Hard-surface modelling | bevelled bodies, vents, grille, exhausts, roll bars; our own shapes and animal drivers |
| PBR, clearcoat, chrome | physical materials lit by a sky environment map |
| Normal / roughness maps, procedural noise | canvas-made sand, asphalt, rock and wet-road maps |
| Soft shadows, ambient occlusion | one shadow map that follows the player; contact shadow under each car |
| Image-based lighting, sunset | sky dome with sun, environment map from it |
| Emissive + bloom, god rays | small bloom pass in cozy_kit/cine.js |
| Volumetric / aerial fog | fog in the horizon colour of the sky |
| Planar reflections (wet road) | strong computers only; phones use a glossy road and light streaks |
| Particles, motion blur | dust, spray, nitro flames, speed lines |
| ACES tone mapping | final pass of cine.js |

## Videos 6 to 8 (added the same day)
| Video | Ours |
|---|---|
| Night-market delivery on a scooter (lanterns, wet road, rain, 3 lanes) | the closest lane runner (check fizz_runner) |
| Superbike by a volcano (real bike, rider leaning, knee sparks, rain) | one more look and these effects in Moto Race |
| Mine cart in a flooded temple (instanced jungle, mirror floor, torches, moonbeams) | Ball Scoop |

## Videos 9 to 11 (same day): three new games
| Video | New game |
|---|---|
| Steam train on a trestle in a snowy valley (11 steps) | «قطار التلج» (the owner's words «لعبة الجدار» were read as a dictation slip for «القطار»; to confirm) |
| Off-road luxury SUV, mud forest then snow (12 steps) | «مغامرة الطين والتلج», with a choice of cars |
| Marsh boat race (12 words) and the canyon boat race (video 1) | «سباق مراكب النيل» |

No real car makes, names or badges (the owner asked for Mercedes): store rejection and legal claims, and the owner's
own programme rule. Our own shapes and names: a boxy luxury jeep, a sporty SUV, a sedan, a low sports car.

## Build prompts (one effect at a time, per game)

### «قطار التلج»
1. Model a steam locomotive from shapes: boiler with brass bands, cab with lit windows, funnel, dome, spoked driving
   wheels joined by rods, cow-catcher, headlamp; tender and wagons with logs and coal.
2. A wooden trestle bridge: bents with cross braces under a curved track, rails and sleepers.
3. A valley: displaced ground, mountains, thousands of instanced fir trees.
4. Physical materials: black iron, red paint, brass, wet wood.
5. One soft shadow following the engine. 6. Sky-lit reflections.
7. Snow settles on flat surfaces only (slope mask). 8. Haze in the valley and the headlamp's beam.
9. Smoke as soft growing puffs, never balls. 10. A snow storm of small flakes.
11. Set piece: the bridge breaks away behind the train.
Play: hold to speed up, let go to slow; slow down for curves; stop at stations to load; six valleys.

### «مغامرة الطين والتلج»
1. Cars with real panels, arches, spare wheel, roof rack, lamps, plates with our own letters.
2. Mud and snow ground from noise: wet and dry patches, ruts. 3. Normal maps in the grooves.
4. Wet road shines, tyres stay matte. 5. Contact shadow under every wheel. 6. Real sky light.
7. Soft branch shadows. 8. Puddles that mirror the sky. 9. Spray from each wheel. 10. Light glowing in the snow.
11. Sun beams through trees. 12. Motion blur at the edges, warm highlights and cool shadows.
Play: steer and drive the trail, splash, collect, reach camp; car choice and paint; six trails (mud to snow).

### «سباق مراكب النيل»
1. Boats with hull, planks, outboard motor, canopy and a number. 2. Water from moving noise waves.
3. Small ripples (normal map), glints (roughness). 4. Shade among the reeds. 5. Sunset sky.
6. Palm shadows on the water. 7. The sky mirrored in the water. 8. Papyrus that glows against the sun.
9. Spray and a foam wake. 10. Sun shafts. 11. Motion blur. 12. Film colour.
Levels: papyrus marsh, Nile by the palms, Aswan granite islands, desert canyon, night with lanterns, cup.

## Videos 12 and 13: two games we already have
### Penalty kick (video 12, a match in the 90th minute)
1. Grass with real blades and mown stripes. 2. A stitched ball. 3. A full stand (instanced crowd).
4. Floodlight beams in mist. 5. Shadows from the four floodlights under the ball and keeper.
6. Dark corners. 7. A net that moves like cloth when the ball hits it. 8. Rain in the light.
9. Lights mirrored in the wet grass. 10. The ball curls in the air. 11. Camera flashes in the crowd.
12. Film tone. Plus a slow-motion replay of the goal from behind the net.
To find first: which of our games is the football one.

### «فيزمان» (video 13: a runner in an old town at golden hour)
1. Low warm sun. 2. Long soft shadows. 3. Sand raised in dunes. 4. Ripples in the sand.
5. Mud-brick and stone walls. 6. A scarf that flies like cloth. 7. Sun glowing through cloth.
8. Sand thrown by the feet. 9. A sandstorm haze. 10. Film tone. Our own Egyptian street, not the video's city.

## Phones (lesson from the air race)
Every effect has a light setting. Measure triangles and draw calls on each game before and after.
Target: under 300k triangles and under 250 draws on the phone setting. Real speed is only known on a real phone.
