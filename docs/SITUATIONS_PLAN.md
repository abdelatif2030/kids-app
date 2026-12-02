# «مواقف» / Situations (everyday phrases and short dialogues in each language)

Owner choice 2026-12-02 (suggestion #5 of the language audit). Decisions:
- NO character names in any sentence: the two speakers never call each other by name (so Adam/Nour or any name is not needed, and a recording works in any story).
- Two recorded voices per language: the shopkeeper/adult (`shop`) and the child (`kid`). The owner (or Instinct) records; the app never generates voices.
- Ages 4-8. No points, no loss: a wrong reply only replays the line slowly; the star comes when the dialogue is finished (same rule as the other learning games).
- Pictures: only the app's existing vocabulary pictures; nothing new to draw for the pilot.

## Pilot: «At the market» (English)
Data: `game_src/learn_games/src/situations/market_en.json` (5 items, 18 phrases, 3 dialogues, each with one "choose the right reply" step).
Recording list: `docs/SITUATIONS_MARKET_EN_VOICE_REQUEST.csv` (18 sentences x normal + slow = 36 clips, file names are `clipId(text,'en')` like all other clips, none of them exists yet).
After the clips arrive: copy to `assets/games/learn_voice/en/`, `node tools/game_voice/generate.mjs --manifest`, upload to R2 with `tools/r2_put.py`, back up, deploy.

## Not built yet (next step after the owner listens to the pilot content)
- The dialogue screen itself (a new `mode` in the learn game: two speech bubbles, picture of the item, two reply choices).
- The other 7 situations and the other 4 languages (German/French/Italian sentences need a native-speaker review before recording).
