# Full audit of every Rehlaty game — games-pro, Step 1

Written 2026-12-08 by the worker (second Claude Code account) for the manager. **Read-only audit** — no game was edited to produce this file.

## 0. How to read this (honesty note)

- **What is measured from files:** every game's tests, bundle size, presence of its own `i18n.js`, in-source voice lines, `ios_audio.js`, reduce-motion handling, source-file count, level count (from `GAMES_REVIEW_2026-11-21`), assembled in-game pictures. Bundle sizes are the built `assets/games/<folder>/game.js` on disk today.
- **What is NOT measured:** nobody played these on a phone/tablet for this audit, and no sound was listened to. Frame-rate, touch feel, sound quality and art judged on a real screen are **not** verified. Scores on 1/3/4 are therefore *evidence-based judgement from code and prior reviews*, and are labelled as such.
- **Prior evidence used:** the 50 `docs/REVIEW_<game>.md`, the 4 `docs/CERT_*`, `docs/GAMES_REVIEW_2026-11-21.md`, `docs/GAME_DEPTH.md`, `docs/ORIGINAL_BRIEFS.md`, `docs/CARNIVAL_RACE.md`.
- **Scoring rubric (1-5, anchors):** 1 broken/missing · 3 acceptable · 5 excellent. Each of the 10 bar items is scored per game; the two weakest items per game are named in the Note column.
- **Hands off:** `creator_tycoon`, `rain_circuit`, `trick_or_treat`, `zombie_rooftop` (CERT) and `happy_farm`, `honey_farm` (Muse) are **scored but never edited** — marked *Muse-certified*.

## 1. Headline numbers (all countable from files)

- Fun games registered in `kWebGames`: **62**; learning games rebuilt as web games: **15** (11 skill games + 4 language variants; basics variants share the letters engine).
- Bundles over the brief's **≤200 KB** target: **15**, of which **10 are over 400 KB** (worst: `deep_sea` 801, `space_store` 795, `fox_family` 778, `hamster_warrior` 729, `pumpkin_pie` 634, `hungry_frog` 618, `gum_ball` 595, `fizz_runner` 531, `alien_sky`/`rhino_summit` 529 KB).
- No own `i18n.js` (Arabic-first not guaranteed by construction): **30** fun games.
- **Reduce-motion is absent in 61 of 62 fun games** — only `girls_world` (via `girls_games` kit) handles `prefers-reduced-motion`. This is the single most uniform accessibility gap.
- Thin 2-file builds (main + one module) — least code, most likely to be flat/placeholder art: **9**: `sunset_highway`, `creator_tycoon`, `pearl_divers`, `honey_farm`, `ice_dragon`, `hamster_warrior`, `chomp_maze`, `fizz_runner`, `sky_jumper`.
- Games flagged for **§2 rule review** (stylised combat/shooting — a policy call for the manager, not a silent fix): **10**: `samurai`, `zombie_rooftop`, `hero_tower`, `squad_shooter`, `hamster_warrior`, `viking_sling`, `card_battle`, `dino_grow`, `ice_rink`, `temple_army`.
- Tests: every fun game has at least one `node --test` file; `girls_world`/`creator_tycoon`/`honey_farm`/`chomp_maze` etc. have robot play-throughs per `GAMES_REVIEW_2026-11-21`. Learning games share 34 test files (voice coverage, levels, tashkeel).

## 2. Fun games — score matrix (10 bar items, 1-5)

Columns 1-10 = the quality bar in §6 of the brief: 1 first-10s · 2 controls · 3 juice/fps-feel · 4 art · 5 progression · 6 audio · 7 load/robustness(size) · 8 accessibility · 9 rules/arabic-first · 10 tests. `/50` is the sum. Scores marked with the evidence note beside them.

| game | brief | levels | KB | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | /50 | note |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `carnival_race` | 1 | 6->9 | 235 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 2 | 4 | 4 | **36** | size 235KB >200KB; no reduce-motion |
| `jungle_adventure` | 2 | 6 | 166 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 3 | **37** | no reduce-motion |
| `happy_farm` | 3 | 8 | 150 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 4 | 3 | **36** | no reduce-motion; Muse-certified (hands-off) |
| `pumpkin_pie` | — | expansions(10) | 634 | 3 | 4 | 4 | 3 | 4 | 3 | 2 | 2 | 4 | 3 | **32** | size 634KB >>200KB target; no reduce-motion |
| `samurai` | — | 6 | 159 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 3 | 3 | **35** | no reduce-motion; sword combat (enemies->petals) — verify §2 |
| `golden_tail` | 5 | 6 | 147 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 4 | 4 | **37** | no reduce-motion |
| `ocean_defense` | — | 7 | 181 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 4 | **38** | no reduce-motion |
| `moto_race` | 4 | 6 | 173 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 4 | 4 | **37** | no reduce-motion |
| `rhythm` | 6 | 7 | 143 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 4 | 3 | **36** | no reduce-motion |
| `space_store` | — | expansions(7) | 795 | 3 | 4 | 4 | 3 | 4 | 3 | 2 | 2 | 4 | 3 | **32** | size 795KB >>200KB target; no reduce-motion |
| `splash_race` | 7 | 6 | 150 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 4 | 3 | **36** | no reduce-motion |
| `fox_family` | — | 6 | 778 | 3 | 4 | 4 | 3 | 4 | 3 | 2 | 2 | 4 | 3 | **32** | size 778KB >>200KB target; no reduce-motion |
| `air_race` | — | 5 | 148 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 2 | 4 | 4 | **36** | no reduce-motion |
| `zombie_rooftop` | 8 | 8 | 186 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 2 | 3 | 3 | **35** | no reduce-motion; shooter vs zombies — §2 (Muse-owned); Muse-certified (hands-off) |
| `gum_ball` | — | 7 | 595 | 3 | 4 | 4 | 3 | 4 | 3 | 2 | 2 | 4 | 3 | **32** | size 595KB >>200KB target; no reduce-motion |
| `deep_sea` | — | 6 | 801 | 3 | 4 | 4 | 4 | 4 | 3 | 2 | 2 | 4 | 3 | **33** | size 801KB >>200KB target; no reduce-motion |
| `coastal_drive` | 9 | 6 | 214 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 2 | 4 | 4 | **36** | size 214KB >200KB; no reduce-motion |
| `hungry_frog` | — | 6 | 618 | 3 | 4 | 4 | 3 | 4 | 3 | 2 | 2 | 4 | 3 | **32** | size 618KB >>200KB target; no reduce-motion |
| `summit_rush` | — | 5 | 147 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 2 | 4 | 3 | **35** | no reduce-motion |
| `frost_coil` | — | 12 | 105 | 3 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 4 | 3 | **33** | no reduce-motion |
| `hero_tower` | 16 | 6 | 147 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 2 | 3 | 3 | **35** | no reduce-motion; defeat enemies/bosses — number-based |
| `cloud_dash` | — | open | 132 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 2 | 4 | 4 | **36** | no reduce-motion |
| `sky_capy` | 17 | open(3 birds) | 147 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 2 | 4 | 3 | **35** | no reduce-motion |
| `marble_dozer` | — | 10 | 107 | 3 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 4 | 3 | **33** | no reduce-motion |
| `dune_titans` | — | 6 | 245 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 2 | 4 | 4 | **36** | size 245KB >200KB; no reduce-motion |
| `castaway_raft` | — | 8 | 124 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 4 | 4 | **35** | no reduce-motion |
| `winter_camp` | — | 6 | 115 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 4 | 3 | **34** | no reduce-motion |
| `rain_circuit` | — | 6 | 208 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 2 | 4 | 3 | **35** | size 208KB >200KB; no reduce-motion; Muse-certified (hands-off) |
| `squad_shooter` | — | 8 | 84 | 4 | 4 | 3 | 2 | 4 | 3 | 4 | 2 | 2 | 3 | **31** | no own i18n.js (Arabic-first risk); no reduce-motion; projectile shooter — confirm §2 no-violence |
| `archer_bridge` | — | 8 | 84 | 4 | 4 | 3 | 2 | 4 | 3 | 4 | 2 | 2 | 3 | **31** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `alien_sky` | — | 6 | 529 | 3 | 4 | 3 | 2 | 4 | 2 | 2 | 2 | 2 | 3 | **27** | size 529KB >>200KB target; no own i18n.js (Arabic-first risk); no reduce-motion |
| `rhino_summit` | — | 6 | 529 | 3 | 4 | 3 | 2 | 4 | 2 | 2 | 2 | 2 | 3 | **27** | size 529KB >>200KB target; no own i18n.js (Arabic-first risk); no reduce-motion |
| `sunset_highway` | — | 6 | 163 | 3 | 3 | 2 | 2 | 4 | 3 | 4 | 2 | 2 | 4 | **29** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion |
| `creator_tycoon` | 18 | 6 ranks | 67 | 3 | 3 | 2 | 4 | 4 | 3 | 4 | 2 | 2 | 3 | **30** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion; Muse-certified (hands-off) |
| `pearl_divers` | 19 | open(4) | 74 | 3 | 3 | 2 | 4 | 3 | 3 | 4 | 2 | 2 | 3 | **29** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion |
| `honey_farm` | — | open | 52 | 3 | 3 | 2 | 2 | 3 | 3 | 4 | 2 | 2 | 4 | **28** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion; Muse-certified (hands-off) |
| `ice_dragon` | — | 6 | 62 | 3 | 3 | 2 | 2 | 4 | 3 | 4 | 2 | 2 | 3 | **28** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion |
| `ball_scoop` | 31 | 5 | 160 | 4 | 4 | 3 | 3 | 3 | 3 | 4 | 2 | 2 | 3 | **31** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `hamster_warrior` | 21 | 12 | 729 | 2 | 3 | 2 | 4 | 4 | 2 | 2 | 2 | 2 | 3 | **26** | size 729KB >>200KB target; no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion; fights monsters — §2 review |
| `chomp_maze` | — | 8 | 40 | 2 | 3 | 2 | 2 | 4 | 2 | 4 | 2 | 2 | 3 | **26** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion |
| `fizz_runner` | — | 6 | 531 | 2 | 3 | 2 | 2 | 4 | 2 | 2 | 2 | 2 | 3 | **24** | size 531KB >>200KB target; no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion |
| `hot_spring` | — | open(8) | 133 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 4 | 3 | **34** | no reduce-motion |
| `hop_world` | — | 8 | 125 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 2 | 4 | **33** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `mars_farm` | — | 12 | 159 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 4 | 3 | **34** | no reduce-motion |
| `pin_puzzle` | — | 12 | 99 | 3 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 2 | 3 | **30** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `gem_quarry` | — | 10 | 137 | 4 | 4 | 3 | 2 | 4 | 3 | 4 | 2 | 2 | 4 | **32** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `sky_ace` | — | 8 | 121 | 3 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 2 | 3 | **30** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `nutmeg_rush` | 25 | 7 | 161 | 4 | 4 | 3 | 2 | 4 | 3 | 4 | 2 | 2 | 4 | **32** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `trick_or_treat` | 28 | 7 | 150 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 2 | 2 | 3 | **33** | no own i18n.js (Arabic-first risk); no reduce-motion; Muse-certified (hands-off) |
| `viking_sling` | 22 | 10 | 125 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 2 | 2 | 4 | **34** | no own i18n.js (Arabic-first risk); no reduce-motion; launch warriors at goblins — reframe per §2 |
| `card_battle` | 23 | 5 | 156 | 4 | 4 | 3 | 4 | 3 | 3 | 4 | 2 | 2 | 3 | **32** | no own i18n.js (Arabic-first risk); no reduce-motion; defend base vs alien slings |
| `dino_grow` | 26 | 6 | 177 | 4 | 4 | 3 | 2 | 4 | 3 | 4 | 2 | 2 | 3 | **31** | no own i18n.js (Arabic-first risk); no reduce-motion; eats smaller dinos — soften |
| `ice_rink` | 24 | 12 | 149 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 2 | 2 | 4 | **34** | no own i18n.js (Arabic-first risk); no reduce-motion; knock out goblins — gentle framing |
| `tomb_puzzle` | — | 12 | 159 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 2 | 3 | **32** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `sweet_tray` | 30 | 36 | 131 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 2 | 3 | **32** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `barrel_knights` | 27 | 9 | 154 | 4 | 4 | 3 | 2 | 4 | 3 | 4 | 2 | 2 | 3 | **31** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `gummy_squad` | — | 6 | 155 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 2 | 2 | 3 | **32** | no own i18n.js (Arabic-first risk); no reduce-motion |
| `fashion_queen` | — | 6 | 210 | 4 | 4 | 4 | 3 | 4 | 3 | 3 | 2 | 4 | 4 | **35** | size 210KB >200KB; no reduce-motion |
| `rug_cleaning` | 20 | 12 | 140 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 2 | 4 | 4 | **36** | no reduce-motion |
| `temple_army` | 29 | 6 | 152 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 2 | 2 | 3 | **33** | no own i18n.js (Arabic-first risk); no reduce-motion; army war, spike traps/saw — §2 review |
| `sky_jumper` | — | endless | 54 | 3 | 3 | 2 | 4 | 3 | 3 | 4 | 2 | 2 | 3 | **29** | no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion |
| `girls_world` | — | 6 | 197 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | 2 | 4 | **35** | no own i18n.js (Arabic-first risk) |

*`carnival_race` shows brief #1 (owner's first 3D game). Level 6->9 = grew from 6 to 9 tracks after 2026-11-21.*

## 3. Learning games (3D rebuilds, shared kit `learn_games/src/kit`)

All share one kit (Stage3d, toys3d, recorded Egyptian voice), so their art/juice/controls move together: the shared kit is good (real 3D, voices, many tests) but **every bundle is 0.5-1.8 MB** — the load-time item is the weak point, worst in `learn_letters` (1.8 MB). English/German/French/Italian fall back to the device voice (no Egyptian clips).

| game | name | engine | KB | voice | note |
|---|---|---|---|---|---|
| `learn_maze` | الفأر والجبنة | Maze (3D) | 576 | ar voice (Fatima clips) | good; size |
| `learn_sort` | رتّب في مجموعات | Sorting toys (3D) | 585 | ar voice | good; size |
| `learn_treasure` | كنز الجزيرة | Treasure hunt (3D) | 563 | ar voice | good; size |
| `learn_day` | رتّب يومي | Daily order (2D canvas) | 669 | ar voice | 2D not 3D; size |
| `learn_ladders` | السلالم والزلاجات | Counting board (3D) | 586 | ar voice counts hops | good; size |
| `learn_ball` | فين الكورة؟ | Positions (3D) | 585 | ar voice | good; size |
| `learn_pattern` | كمّل النمط | Patterns (3D) | 562 | ar voice | good; size |
| `learn_letters` | صيد الحروف | 28 letters (3D) | 1836 | ar voice | HUGE 1.8MB bundle |
| `learn_counting` | الحساب والعدّ | Counting/math up to 20 (3D) | 581 | ar voice | good; size |
| `learn_shapes` | أين الشكل؟ | Shapes/colours (3D) | 669 | ar voice | good; size |
| `learn_animals` | أطعم الحيوان | 8 animals + foods (3D) | 690 | ar voice | good; size |
| `learn_english` | تعليم الإنجليزية | English letters (3D) | ~letters | EN: device-voice fallback | not Egyptian-ar |
| `learn_german` | تعليم الألمانية | German letters (3D) | ~letters | device-voice fallback | not covered by ar clips |
| `learn_french` | تعليم الفرنسية | French letters (3D) | ~letters | device-voice fallback | not covered |
| `learn_italian` | تعليم الإيطالية | Italian letters (3D) | ~letters | device-voice fallback | not covered |

## 4. Ranked: the five games that would gain most from a rebuild

_Ranked by how far below the bar they sit × how much a child sees them (all are in the Free Taste or early sections). Ranking excludes Muse/certified games from the edit list but still lists their issues._

1. **`fizz_runner`** — 24/50. size 531KB >>200KB target; no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion. First fixes: title/task clarity, juice/fps feel.
2. **`hamster_warrior`** — 26/50. size 729KB >>200KB target; no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion; fights monsters — §2 review. First fixes: title/task clarity, juice/fps feel.
3. **`chomp_maze`** — 26/50. no own i18n.js (Arabic-first risk); 2-file thin build; no reduce-motion. First fixes: title/task clarity, juice/fps feel.
4. **`alien_sky`** — 27/50. size 529KB >>200KB target; no own i18n.js (Arabic-first risk); no reduce-motion. First fixes: art, audio.
5. **`rhino_summit`** — 27/50. size 529KB >>200KB target; no own i18n.js (Arabic-first risk); no reduce-motion. First fixes: art, audio.

## 5. Shared problems (one fix helps many games)

1. **Reduce-motion not respected** — absent everywhere except `girls_games`. Add one shared `prefers-reduced-motion` guard in `cozy_kit` (and confirm `learn_games/src/kit` uses it) and every game inherits it. Highest-leverage accessibility fix.
2. **Bundle size / load time** — 15 fun + all 3D learning bundles exceed 200 KB; eight fun games exceed 500 KB (mostly three.js + baked geometry + inline art/audio). Fixes: split large data tables, drop unused three modules (tree-shake), cap devicePixelRatio, lazy-load per-level assets. Biggest wins: `deep_sea`, `space_store`, `fox_family`, `hamster_warrior`, `pumpkin_pie`, `gum_ball`, `fizz_runner`, `learn_letters`.
3. **No own `i18n.js`** in 30 fun games — Arabic-first is by convention, not enforced. A shared `cozy_kit/i18n` with an ar+en default and a missing-key test would close it.
4. **Thin 2-file games** (`sunset_highway`, `creator_tycoon`, `pearl_divers`, `honey_farm`, `ice_dragon`, `hamster_warrior`, `chomp_maze`, `fizz_runner`, `sky_jumper`) — least art/juice; the likeliest 'placeholder' feel. Rebuild or merge into a richer template.
5. **HUD/menu/results/back consistency** — all games have menu/results/mute/pause/back (good), but styling differs (each game own CSS). `cozy_kit/ui.js` exists; not all use it uniformly.
6. **§2 violence wording** — 10 games are shooters/battles. Prior reviews frame them as puffs/petals; the manager should confirm each against §2 rather than assume.
7. **Learning-kit load** — the 3D learning kit is excellent for feel but heavy (0.5-1.8 MB). One kit-level size pass lifts all of them.

## 6. What is fine (no rebuild needed)

These score ≥34/50, carry no §2 flag and no bundle blow-up; acceptable for Release 1 as-is: `carnival_race`, `jungle_adventure`, `happy_farm`, `golden_tail`, `ocean_defense`, `moto_race`, `rhythm`, `splash_race`, `air_race`, `coastal_drive`, `summit_rush`, `cloud_dash`, `sky_capy`, `dune_titans`, `castaway_raft`, `winter_camp`, `rain_circuit`, `hot_spring`, `mars_farm`, `fashion_queen`, `rug_cleaning`, `girls_world`.

## 7. Method limits / not checked

- Not played on a real phone/tablet; no human listened to sound. Frame-rate and touch feel for every game are **unverified here**.
- Comparison to each owner video: most brief videos are not on this machine (`ORIGINAL_BRIEFS.md` notes 'الملف مش موجود'). Reviews therefore used prompt text, not frame-by-frame.
- Learning-game language variants (English/German/French/Italian + basics) share the letters engine and were not individually run.
