# «أسماك الأعماق» (deep_sea): the big rework, 2027-01-01

Owner: the game was weak; 8 to 12 levels, each long (about 3 minutes), each looking and playing differently,
at least as good as the "Claude made a game" Shorts, with our own characters.
(docs/DEEP_SEA.md still describes the earlier version.)

## Watched on YouTube Shorts (looked at in snapshots, ideas only, nothing copied or downloaded)
| Short | Idea taken (drawn and written from scratch) |
|---|---|
| fish-school arena (yl-NTzuRc5s) | named friends to race, a live order list |
| eat-and-grow (6KrCUCIKBNY) | combo and feast banners, "level clear", a named bully to beat, jellyfish stings |
| tadpole to sea monster (ZV49ucvApAM) | a transformation finale, hooks and nets, a progress row at the top |
| koi to dragon (0nO2jHGrc0M) | obstacles to dodge, collect pearls then become a dragon |
| fish eat fish with manta (-yK20unEqew) | big "BONK" feedback on a hit |
| ocean dive (n5SlXO-XNds) | light from above, turtles and shoals behind |
| 3D aquarium (eFX4cAipUxE) | glowing things in dark water |
Full prompts were not published by these videos; only their descriptions and what is on screen.

## Twelve seas, four stages each
| # | Sea | Its own look | Its own way of playing | Stages |
|---|---|---|---|---|
| 1 | Ras Mohamed Reef | bright blue reef | the basics | grow, shells, grow, grouper boss |
| 2 | Marsa Alam | green meadows | water currents that carry you | grow, rings, squid, escape hunters |
| 3 | Dahab Blue Hole | tall dark shaft | gets darker with depth | lanterns, grow, crystals, shark boss |
| 4 | Hurghada Night | moon and town lights | only your glow lights the sea | grow, lanterns, jellyfish rise, squid |
| 5 | Sha'ab Ali Wreck | wreck and anchors | fishing hooks | grow, treasure, net gaps, mackerel |
| 6 | Sunken Alexandria | purple ruins | crown hunt | grow, crown, rings, octopus boss |
| 7 | Sharm Coral Garden | pink coral | lead lost little fish home | grow, escort, hunters, butterflyfish |
| 8 | Safaga Moonlight | shallow under the moon | leap out of the water | sky rings, grow, moon sparks, sharks |
| 9 | Nile at Aswan | green river, lilies, feluccas | the river pushes, logs drift | grow, lotus, logs, crocodile boss |
| 10 | Matrouh Lagoon | turquoise | eating race with four friends | race, rings, grow, race |
| 11 | Red Sea Volcanoes | red water, embers | vents bubble, then erupt | grow, crystals, vents, lanternfish |
| 12 | Heart of the Sea | violet gems | become a golden sea dragon | rainbow pearls, grow, escort, boss |

## Also new
Stage banner and four-part progress bar; an arrow to the next goal; five bosses that warn, charge and get dizzy
(touch them then); three golden pearls per sea; a heart back after each stage; losing carries on from the same
stage; stars for finishing, few bumps and all three pearls (never for speed); the clock only shows in the last
minute; new creatures (Nile tilapia and catfish, four rival fish, the little lost fish, octopus, crocodile).
Saves keep the same format: old stars and unlocked levels still load.

## Checked
- `npm test`: 20 tests pass. A robot finishes every sea (at least 3 of 4 seeds) and its average is 140 s to 320 s
  per sea; a child will be slower.
- Headless Chrome screenshots upright (390x780, 360x640) and sideways (844x390), with no console errors.

## Not done or not verified
- Not played on a real phone or tablet; frame rate on a weak phone not measured; sound not listened to.
- No new music or sound effects: the new seas reuse the three existing tunes.
- Long-level times come from the robot, not from children.
- The friends in the race cannot beat the child (their count stops short of the goal on purpose).
- The dragon's body and the towers are still simple shapes; card.webp and poster.webp are unchanged.
