# V2 Phase 4 — more to play: modes, garage, progression (modes + stickers + settings)

Branch: `games-pro/carnival-race-v2`. Scope: `game_src/carnival_race/`, `assets/games/carnival_race/`, `docs/games_pro/` only.
No new packages; all sound stays synthesised; every save field is optional so old saves keep working.

## What was there before this phase (the scaffolding I inherited)
The previous session left Phase-4 *scaffolding* in the tree: mode entry buttons (`startMode('cup'|'trial'|'party')`),
a ghost recorder, `STICKERS`/`awardSticker`/`difficultyFlags`/`CUP_POINTS` data, and a first-time picture tutorial — but the
results screen ignored all of it (`awardSticker` was imported and never called; cup never advanced, trial best time was never
saved, the ghost was never written, party had no ticket rule, and there was no album or difficulty UI). That is why the
checklist calls Phase 4 PARTIAL before this commit.

## What changed in Phase 4
- **Mode-aware results screen** (`showResults`): one screen now branches on `raceMode`.
  - **Single race** — exactly as before: place/stars, tickets, next-track unlock, Retry / Garage / Menu.
  - **Funfair Cup** — 3 unlocked tracks, scored by `CUP_POINTS` (5/4/3/2/1/0 per place). After each race a **"next cup race"**
    button continues the cup; at the end a **"cup finished"** screen shows the total and stores the best total in `save.cupBest.cup`.
    A cup never opens new tracks on its own (progression stays with the normal race).
  - **Time Trial** — best lap time is saved to `save.trialBest[track]`; when a run is faster it **saves the ghost line** to
    `save.ghost[track]` (replayed as a translucent car next time) and shows "new best time". One lap, calm.
  - **Bumper Party** — everyone finishes, nobody is knocked out; **bumps pay extra tickets** (2 each, capped at 60) added to the
    finish tickets, and the results show the bump count. Nothing is lost for a low place.
- **"Fun first" stickers, actually awarded**: `awardSticker` is now called for `first_finish`, `first_lap`, `first_bump`,
  `first_podium`, `first_win`, `first_party`, `first_trial`, `first_cup`. A sticker is granted once, never removed, never for
  time spent. New ones are shown on the results screen as pictures + a toast.
- **Sticker album** (`showStickers`): a new screen from the menu showing all eight stickers as pictures; locked ones are a
  question mark. Pictures first — a pre-reader can enjoy it.
- **Parent settings**: added a **Difficulty** row (easy / normal / challenge) and a **"show tutorial again"** button, next to the
  existing camera and reduced-motion toggles. Difficulty maps through `difficultyFlags` (easy forces easy; challenge gives rivals a
  small boost; normal keeps the gentle "age 3 = easy" rule).
- **Finish celebration**: a short, gentle confetti burst on the results screen, skipped entirely for reduce-motion users.

## Numbers
- Tests: **64 pass, 0 fail** (was 58; new `test/phase4.test.js` checks `CUP_POINTS`, `difficultyFlags`, sticker once-only,
  `normalizeSave` of stickers/ghost/trial/cup bests + old-save compatibility, and the main.js wiring for all four modes, the
  album, the difficulty setting and the confetti).
- Bundle `assets/games/carnival_race/game.js`: **263 KiB (269,345 bytes)** — up ~6 KiB, far under the 450 KB ceiling. No new files.

## What I could NOT verify
- **Looked at in a browser / on a phone** — no browser/GPU in this session. The results screen, album, settings panel and confetti
  are DOM+CSS built from the existing components and unit-pinned at source level, but their appearance is **unseen**.
- **Ears** — sound unchanged in this phase.
- **A real iPhone** — audio unlock and layout not re-checked.

## Design notes (see `V2_DECISIONS.md`)
- Side modes do **not** unlock tracks; only a normal single race does, so a child cannot skip the gentle progression by spamming the party.
- Cup/trial/party still pay finish tickets by place (nothing is lost); party adds bump tickets on top.
- Confetti is DOM, capped at 36 pieces, removed after 2.3 s, and off for reduce-motion — no new particle cost on the GPU.
