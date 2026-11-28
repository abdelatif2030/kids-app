# Add to Instinct — Phase 2H voice lines

`add_to_instinct_p2h.csv` — **98 lines** for Instinct to record, all in the
games voice **Puck**, same format as the Phase 2F/2G files
(`file_name,voice,text,delivery_style`; `file_name` is the install path
under `assets/games/`). All texts are the games' exact in-game strings,
taken from `docs/AI_WORK_LOG_P2H.md`.

These are **game lines only — no religious content, no approval gate.**
They can be recorded whenever they reach the top of the queue; no need to
wait for anyone's sign-off.

> Count note: the Phase 2H summary says "95 lines" because it counts
> dino_grow as 3. The log's dino_grow fragment lists **3 new-site facts ×
> ar/en = 6 files**, and all 6 are in this CSV — so the true total is 98.

## What's in the CSV

| Game | Lines | What they are |
|---|---|---|
| squad_shooter «فرقة الإنقاذ» | 32 (16 friends × ar/en) | Crew album facts, one per rescued friend / Nile reach (`crew<id>_1`). |
| girls_world «عالم نور» | 16 (8 × ar/en) | Second-layer lines: one open line per door's deep layer (runway, mirror room, play corner, tea table, garden seasons, Nile felucca) + 2 shared completion lines (`deep_complete`, `deep_felucca_complete`). |
| pearl_divers «غوّاصو لؤلؤ البحر الأحمر» | 16 (8 × ar/en) | Pearl album facts, one per zone (`album_*_1`), + welcome lines for the 2 new ladder zones (`zone_giftun_1`, `zone_ras_temple_1`). |
| splash_race «جولة مياه مصر» | 12 (6 stamps × ar/en) | Stamp album facts, one per tour round (`stamp<N>_1`). |
| samurai «حارس المعبد» | 6 (3 × ar/en) | Sun-disc shield earned (`shield_1`), shield block (`shield_2`), campaign complete (`campaign_1`). |
| fashion_queen | 6 (3 × ar/en) | Style passport open (`passport_open`), new stamp (`stamp`), Egyptian look (`egypt_look`). |
| summit_rush «قمة سانت كاترين» | 4 (2 × ar/en) | Mountain gust (`gust_1`) and sled-home (`sled_1`) event lines for the new peaks. |
| dino_grow «سبينو الصغير» | 6 (3 sites × ar/en) | Subtitle facts for the 3 genuinely new fossil sites only (Siwa, Dakhla, Red Sea Hills). The Spinosaurus stage-fact lines are already on the Phase 2C list — **not duplicated here**. |

## Wiring status (honest)

- **Every game stays silent on these events until the clips land.** All
  lines are screen-only today; nothing references the files yet, so there
  are no silent 404s.
- **samurai — wiring REQUIRED on arrival, install alone is not enough:**
  `shield` and `campaign` are **new VoiceCoach event names**. When the
  clips land, they must be wired as new VoiceCoach events (`shield` /
  `campaign`); the existing generic `win` clip already covers the
  stage-win moment itself.
- **summit_rush:** `gust` / `sled` are also new clip categories — wire
  them into the VoiceCoach when the files land.
- **squad_shooter:** album tap-to-listen wiring lands when the clips
  arrive; the `crewClipName` stems (`crew<id>_1`) are already in the code
  and pinned by test.
- **pearl_divers / splash_race:** facts show on screen in the albums
  today. When the clips arrive, wire tap-to-listen on earned album cards
  exactly like ocean_defense's reef guide.
- **girls_world:** the second layers are fully playable today with the
  lines on screen; voice playback wires in with the clips.
- **fashion_queen:** not wired into the VoiceCoach clip map yet — wiring
  waits for the clips so no silent 404s are introduced.
- **dino_grow:** there is **no fact-clip playback path in the game
  today** — treat these as optional future lines; a fact-clip hook would
  be added later if the owner wants them spoken.
- Nothing needs code changes before recording — record first, wiring
  follows the clips.

## Return path

One zip to the Drive inbox «الأصوات الجاهزة — من Instinct», laid out as
`<game>/voice/<lang>/<file>.mp3` exactly as the CSV's `file_name` column.
The bridge verifies count/names/volume, installs, wires, tests, and moves
the zip to «اتركّب واتثبّت ✓».
