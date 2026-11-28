# Add to Instinct — Phase 2G voice lines

`add_to_instinct_p2g.csv` — **42 lines** for Instinct to record, all in the
games voice **Puck**, same format as the Phase 2F file
(`file_name,voice,text,delivery_style`; `file_name` is the install path
under `assets/games/`).

These are **game lines only — no religious content, no approval gate.**
They can be recorded whenever they reach the top of the queue; no need to
wait for anyone's sign-off.

## What's in the CSV

| Game | Lines | What they are |
|---|---|---|
| castaway_raft «فلوكة النيل» | 24 (12 stops × ar/en) | Logbook facts, one per stop. Texts are the game's exact in-game fact strings (`game_src/castaway_raft/src/sim.js`). |
| sky_jumper «النطاط» | 18 (9 × ar/en) | Zone celebration lines (Rainbow, Sunset, Stars, Moon, Galaxy, Kites, Clouds, Balloons) + the passport-full line. |

## Wiring status (honest)

- **castaway_raft:** the logbook shows the facts on screen today. Playback
  wiring lands when the clips arrive, following the ocean_defense
  `playClip()` pattern (a «🔊 اسمع الحكاية» pill on each open logbook card).
- **sky_jumper:** zone crossings currently celebrate with the banner + the
  existing `win` clip. When these clips land, they wire in as a dedicated
  VoiceCoach `zone` clip kind (+ `passportFull` on the final stamp).
- Nothing needs code changes before recording — record first, wiring
  follows the clips.

## Optional lines — NOT in the CSV (record only if you feel like it)

Two games have short flavour lines that are **optional and not wired in
code**; the games already cover those moments with existing generic clips
(hot_spring reuses `go`/`win`, rug_cleaning's VoiceCoach is generic across
rugs). They are listed here only, so they never block the main batch:

| game | lang | file | text |
|---|---|---|---|
| hot_spring | ar | voice/ar/bir_hi_1.mp3 | أهلًا بيك في بير سيجم! |
| hot_spring | en | voice/en/bir_hi_1.mp3 | Welcome to Bir Sigam! |
| hot_spring | ar | voice/ar/bir_done_1.mp3 | دفّيت بير سيجم ونوّرت فوانيسه! |
| hot_spring | en | voice/en/bir_done_1.mp3 | You warmed Bir Sigam and lit its lanterns! |
| rug_cleaning | ar | voice/ar/siwa_hi_1.mp3 | أهلًا بيك في ورشة سيوة! |
| rug_cleaning | en | voice/en/siwa_hi_1.mp3 | Welcome to the Siwa workshop! |
| rug_cleaning | ar | voice/ar/siwa_done_1.mp3 | سجاجيد الواحة بقت تلمع! |
| rug_cleaning | en | voice/en/siwa_done_1.mp3 | The oasis rugs are shining! |

## Return path

One zip to the Drive inbox «الأصوات الجاهزة — من Instinct», laid out as
`<game>/voice/<lang>/<file>.mp3` exactly as the CSV's `file_name` column.
The bridge verifies count/names/volume, installs, wires, tests, and moves
the zip to «اتركّب واتثبّت ✓».
