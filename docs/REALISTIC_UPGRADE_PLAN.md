# Realistic upgrade (owner request 2026-12-30, five reference videos)

References (owner screen recordings, kept in D:\dev-work\videos_1230): boat race before/after, night rain city car,
desert truck race, farm harvester, coastal motorbike.

Rule from the owner: do the FIRST level, check it, then the other levels, each one different.

## Order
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

## Phones (lesson from the air race)
Every effect has a light setting. Measure triangles and draw calls on each game before and after.
Target: under 300k triangles and under 250 draws on the phone setting. Real speed is only known on a real phone.
