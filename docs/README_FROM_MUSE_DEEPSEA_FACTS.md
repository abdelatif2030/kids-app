# FROM MUSE — deep_sea NEW album facts, stops 9–13 (10 lines, all Puck)

**File:** `add_to_instinct_deepsea_facts.csv` — 10 rows, format `file_name,voice,text,delivery_style` (UTF-8 BOM + CRLF), same as the P2F/P2G/P2H/CSAT requests.

## What these are

Reef-album fact lines for the five NEW deep_sea stops added by free-dev wave 1 (the tour grew from 8 to 13 stops). Texts are copied verbatim from the table in `docs/REVIEW_deep_sea.md` («Add to instinct — NEW (free-dev wave)»), and they are byte-identical to the fact data the game itself stores for stops 9–13:

| Stop | Files |
|---|---|
| 9–13 (5 stops × ar/en) | `deep_sea/voice/<lang>/fact<stop>_1.mp3` (fact9–13) |

Same naming convention as the existing fact1–8 clips. Please record and return them as a zip to the usual inbox («الأصوات الجاهزة — من Instinct»), with paths `assets/games/deep_sea/voice/<lang>/<file>.mp3` inside the zip.

## Wiring is already in place — no code change needed

The album already covers all 13 stops: `albumEntries()` in `game_src/deep_sea/src/sim.js` maps every level, each unlocked card's 🔊 listen button calls `voice.playClip(factClipName(lv), …)`, and `factClipName` resolves stops 9–13 to `fact9_1`…`fact13_1` — the exact names in this CSV. The shipped bundle (`assets/games/deep_sea/game.js`) contains the same logic and the stop 9–13 fact texts. Until these clips land, the kit's spoken fallback reads each fact aloud, exactly as it does for any missing clip — so the moment the files are installed, the recorded voices play with zero code changes.
