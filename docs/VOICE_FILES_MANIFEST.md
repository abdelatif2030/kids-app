# Voice Files Manifest — mp3s that must be added to `ai/moss-work` via a real git checkout

**Why this file exists:** Muse's snapshot push channel is text-only and cannot carry
mp3s. The voice clips below exist in Muse's local working tree (the 1,830 game clips
are even committed in local git history), but they never reached the remote branch.
If the branch is merged from the remote as-is, **every game will be silent** (the
VoiceCoach falls back to TTS/silence) and the story-book pilot will have no narration.
Claude: please place these files at the exact repo paths listed in
`docs/VOICE_FILES_MANIFEST.csv` (extracted from the owner's original zips), commit
them on `ai/moss-work` from your real git checkout, and verify with the commands in
§4. The owner will hand you this manifest together with the zips.

Scope of the CSV: **only the files missing from the remote branch** — i.e. files
present in Muse's working tree that are not in the baseline tree the branch was
built from. Audio that already ships on the branch (learn_voice lessons, per-game
`music.mp3`, `assets/audio/*`) is listed in §6 for orientation only and is **not**
in the CSV.

## 1. Totals

| Set | Files | Bytes | MB |
|---|---:|---:|---:|
| Game voice clips (`assets/games/*/voice/**`) | 1,830 | 63,542,388 | 60.60 |
| Story-book pilot clips (`assets/book_stories/**`) | 9 | 1,047,703 | 1.00 |
| **Total to add** | **1,839** | **64,590,091** | **61.60** |

## 2. Breakdown by source zip

| Source (owner's originals) | Files | Bytes | Notes |
|---|---:|---:|---|
| Game-voice zips ×4 (`game_voices` part 1–4) | 1,808 | 61,445,867 | 904 ar + 904 en across 62 games; the complete set as delivered in the 4 zips |
| — of which `sunset_highway` (44) | 44 | 1,393,451 | 22 ar + 22 en; first delivered separately as `sunset_highway_voices.zip`, also part of the 1,808 set above — count it once |
| `new_game_voices.zip` (22 new clips) | 22 | 2,096,521 | ocean_defense reef facts `reef1_1`–`reef10_1` × ar/en (20) + nutmeg_rush `refill_1` × ar/en (2) |
| Story-book pilot clips (Aoede) | 9 | 1,047,703 | `s01_title.mp3` + `s01_p01..p08.mp3`, Arabic only, requested via `docs/BOOK_STORY_PILOT_VOICE_REQUEST.csv` |

Placement paths:

- Game clips → `assets/games/<game>/voice/<lang>/<event>_<n>.mp3` (`<lang>` = `ar` | `en`)
- Book clips → `assets/book_stories/s01_thirsty_dog/ar/s01_*.mp3`

## 3. Per-game clip counts (all under `assets/games/<game>/voice/`)

| Game | Total | ar | en |
|---|---:|---:|---:|
| air_race | 34 | 17 | 17 |
| alien_sky | 38 | 19 | 19 |
| archer_bridge | 26 | 13 | 13 |
| ball_scoop | 22 | 11 | 11 |
| barrel_knights | 26 | 13 | 13 |
| card_battle | 24 | 12 | 12 |
| carnival_race | 42 | 21 | 21 |
| castaway_raft | 28 | 14 | 14 |
| chomp_maze | 26 | 13 | 13 |
| cloud_dash | 28 | 14 | 14 |
| coastal_drive | 36 | 18 | 18 |
| creator_tycoon | 28 | 14 | 14 |
| deep_sea | 36 | 18 | 18 |
| dino_grow | 28 | 14 | 14 |
| dune_titans | 40 | 20 | 20 |
| fashion_queen | 22 | 11 | 11 |
| fizz_runner | 32 | 16 | 16 |
| fox_family | 24 | 12 | 12 |
| frost_coil | 24 | 12 | 12 |
| gem_quarry | 22 | 11 | 11 |
| girls_world | 10 | 5 | 5 |
| golden_tail | 26 | 13 | 13 |
| gum_ball | 22 | 11 | 11 |
| gummy_squad | 38 | 19 | 19 |
| hamster_warrior | 28 | 14 | 14 |
| happy_farm | 26 | 13 | 13 |
| hero_tower | 30 | 15 | 15 |
| honey_farm | 24 | 12 | 12 |
| hop_world | 32 | 16 | 16 |
| hot_spring | 20 | 10 | 10 |
| hungry_frog | 34 | 17 | 17 |
| ice_dragon | 20 | 10 | 10 |
| ice_rink | 32 | 16 | 16 |
| jungle_adventure | 36 | 18 | 18 |
| marble_dozer | 24 | 12 | 12 |
| mars_farm | 22 | 11 | 11 |
| moto_race | 40 | 20 | 20 |
| nutmeg_rush | 34 | 17 | 17 |
| ocean_defense | 54 | 27 | 27 |
| pearl_divers | 16 | 8 | 8 |
| pin_puzzle | 24 | 12 | 12 |
| pumpkin_pie | 22 | 11 | 11 |
| rain_circuit | 40 | 20 | 20 |
| rhino_summit | 38 | 19 | 19 |
| rhythm | 28 | 14 | 14 |
| rug_cleaning | 20 | 10 | 10 |
| samurai | 30 | 15 | 15 |
| sky_ace | 38 | 19 | 19 |
| sky_capy | 36 | 18 | 18 |
| sky_jumper | 28 | 14 | 14 |
| space_store | 22 | 11 | 11 |
| splash_race | 30 | 15 | 15 |
| squad_shooter | 26 | 13 | 13 |
| summit_rush | 42 | 21 | 21 |
| sunset_highway | 44 | 22 | 22 |
| sweet_tray | 28 | 14 | 14 |
| temple_army | 36 | 18 | 18 |
| tomb_puzzle | 28 | 14 | 14 |
| trick_or_treat | 32 | 16 | 16 |
| viking_sling | 24 | 12 | 12 |
| winter_camp | 22 | 11 | 11 |
| zombie_rooftop | 38 | 19 | 19 |

Every game is symmetric: ar count = en count in all 62 games.

## 4. Instructions for Claude (placement + verification)

1. Extract the owner's zips so every file lands at the exact path listed in
   `docs/VOICE_FILES_MANIFEST.csv` (same folder as this file). The zips are laid
   out as `<game>/<lang>/<file>.mp3` — they belong under `assets/games/`, with
   `voice/` between the game folder and the language folder. Book clips go to
   `assets/book_stories/s01_thirsty_dog/ar/`.
2. Commit the mp3s on `ai/moss-work` (binary files are fine in your real git
   checkout — the text-only limit is only on Muse's snapshot channel).
3. Verify — expected outputs are exact:

```bash
find assets/games -path '*/voice/*' -name '*.mp3' | wc -l
# → 1830
find assets/book_stories -name '*.mp3' | wc -l
# → 9
python3 - <<'EOF'
import csv, os
rows = list(csv.DictReader(open('docs/VOICE_FILES_MANIFEST.csv')))
bad = [r['path'] for r in rows
       if not os.path.isfile(r['path']) or os.path.getsize(r['path']) != int(r['size_bytes'])]
print(f"{len(rows)} manifest rows, {len(bad)} mismatches")
for p in bad: print("MISMATCH:", p)
EOF
# → 1839 manifest rows, 0 mismatches
```

If the last check prints `0 mismatches`, the branch carries exactly the audio
Muse's code was built and tested against.

## 5. Code cross-check (performed 2026-11-27 against Muse's tree)

Method: for each of the 62 games, the VoiceCoach `clips` manifest
(`{event: count}`) was extracted — from `game_src/<game>/src/` where sources
exist, and from the built `assets/games/<game>/game.js` for the 6 games without
a `game_src` tree (alien_sky, archer_bridge, girls_world, rhino_summit,
squad_shooter, sunset_highway) — and every expected
`voice/<lang>/<event>_<n>.mp3` was checked on disk, in both directions.

Results:

- **Referenced-but-missing: 0.** Every clip the code can request exists, in both
  languages, for all 62 games.
- **Present-but-unreferenced: 0 real cases.** The only files not covered by a
  clips manifest are ocean_defense's 20 reef clips (`reef1_1`–`reef10_1`, ar+en).
  They are not dead files: the reef album plays them through a separate
  mechanism (`reefClipName(level)` → `voice.playClip('reef<id>_1')`), by design.
- nutmeg_rush `refill_1.mp3` (ar+en) is covered by its clips manifest and wired
  to the ball-refill event.
- Book pilot: `docs/BOOK_STORY_PILOT_VOICE_REQUEST.csv` requests exactly 9
  files (`s01_title`, `s01_p01`–`s01_p08`); all 9 are present under
  `assets/book_stories/s01_thirsty_dog/ar/`.

## 6. Already on the branch — NOT in the CSV (orientation only)

These audio sets came with the owner's baseline and are already tracked on the
remote; do not re-add them:

| Set | Files | Size |
|---|---:|---:|
| `assets/games/learn_voice/**` (Learn-world lesson clips) | 9,479 | 231.22 MB |
| Per-game `assets/games/<game>/music.mp3` | 48 | — |
| `assets/games/girls_world/snd/lullaby.mp3` | 1 | 132,668 B |
| `assets/audio/**` (app-level music/ambience/voices) | 35 | — |

## 7. Demo bundle impact (Cloudflare 20,000-file limit)

Claude's current demo bundle: **19,436 files** (limit 20,000 → 564 free).

Voice mp3s in this manifest that would ship in the bundle:

| Category | Files |
|---|---:|
| Game voices — Arabic (`voice/ar/`) | 915 |
| Game voices — English (`voice/en/`) | 915 |
| — of the above: the 1,808 base set (ar 904 + en 904) | 1,808 |
| — of the above: the 22 new clips (ar 11 + en 11) | 22 |
| — of the above: sunset_highway voices (ar 22 + en 22, inside the 1,808) | 44 |
| Story-book voices (`assets/book_stories/`, ar) | 9 |
| **Total new files** | **1,839** |

Resulting bundle total if all are added:

**19,436 + 1,839 = 21,275 files → 1,275 files OVER the 20,000 limit.**
(The bundle would fail to publish, before counting the ~5,000 incoming Italian
Learn files.)

`*_slow*` variant files (trim candidate): **1,646 files**, 47,261,779 bytes
(45.07 MB) — **all** of them are `assets/games/learn_voice/**_slow.mp3`
(en 732, fr 857, de 57; none in ar). None of the game-voice or book files in
this manifest has a `_slow` variant. These 1,646 files are already in the
baseline tree, i.e. already counted inside the 19,436. If they were excluded
from the demo bundle, the total after adding all voice files would be
21,275 − 1,646 = **19,629 files — back under the limit** (371 spare), which
buys room for the voices but not for the Italian set; the structural fix
(R2 / higher plan) is still needed. This manifest takes no position on the
choice — it only supplies the exact counts.

## 8. Honest notes / anomalies

- The 9 book-pilot mp3s are **untracked even in Muse's local git** (never
  committed anywhere); the 1,830 game clips are committed in Muse's local
  history but absent from the remote for the channel reason above. Both sets
  are in the CSV.
- Stray junk, **not** audio and **not** in the CSV: `assets/games/ar/voice/`
  and `assets/games/en/voice/` are leftover empty directory trees whose
  subdirectories are named like clips (`bump_1`, `nitro_1`, …) but contain no
  files. Git ignores empty directories; they need no action and should not be
  recreated.
- No other audio formats exist under `assets/` (checked: no .wav/.ogg/.m4a/.opus).
- Games without a `voice/` folder (learn_* games, girls' dress-up/salon games)
  intentionally have no VoiceCoach clips; the Learn games use `learn_voice`.
