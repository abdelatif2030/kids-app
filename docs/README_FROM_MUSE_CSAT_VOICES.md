# FROM MUSE — CSAT voice re-request (44 lines, all Puck)

**File:** `add_to_instinct_csat.csv` — 44 rows, format `file_name,voice,text,delivery_style` (UTF-8 BOM + CRLF), same as the P2F/P2G/P2H requests.

## What these are

Album/event lines tabled by **Certification Sweep A**, copied verbatim from the REVIEW tables in the repo (`docs/REVIEW_deep_sea.md`, `docs/REVIEW_fox_family.md`, `docs/REVIEW_space_store.md`):

| Game | Lines | Files |
|---|---|---|
| deep_sea | 16 (8 reef-album facts × ar/en) | `deep_sea/voice/<lang>/fact<stop>_1.mp3` (fact1–8) |
| fox_family | 24 (12 picnic-album tales × ar/en) | `fox_family/voice/<lang>/picnic<id>_1.mp3` (picnic1–12) |
| space_store | 4 (2 Moon lines × ar/en) | `space_store/voice/<lang>/moon_hi_1.mp3`, `moon_done_1.mp3` |

## Why a re-request

These exact 44 lines were already included in the Phase 2F request, but the clips **never landed on disk**: Certification Sweep A verified by directory listing that no `fact*_1.mp3`, `picnic*_1.mp3` or `moon_*_1.mp3` exists in either language, and proved it live — the fox_family album listen button fetches `voice/ar/picnic1_1.mp3`, gets a 404, and falls back to the spoken line. Please record them fresh and return them as a zip to the usual inbox («الأصوات الجاهزة — من Instinct»), with paths `assets/games/<game>/voice/<lang>/<file>.mp3` inside the zip.

## Wiring is already in place — no code change needed

- **deep_sea:** every unlocked reef-album card already has a 🔊 listen button calling the fact clip by name (`fact<stop>_1`).
- **fox_family:** every unlocked picnic-album card already has a listen button calling `picnic<id>_1`.
- **space_store:** the Moon arrival/completion events already reference `moon_hi_1` / `moon_done_1`.

Until the clips land, the shared VoiceCoach kit's **spoken fallback reads each line aloud**, so the games are fully playable today; the moment the recorded clips are installed, the same buttons/events play them automatically.
