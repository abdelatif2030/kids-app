# Religious Stories — Batch 3 Data Notes (story.json + scenes)

**Date:** 2026-11-28 · **Branch:** ai/moss-work · **Scope:** the DATA stage for
batch 3 of the «كتاب الحكايات» religious-stories expansion — story.json files
+ code-drawn scenes for the 10 batch-3 stories, built from the APPROVED
`docs/RELIGIOUS_VOICES_BATCH_3_v2.csv` (Claude approved batches 2+3 for
recording on 2026-11-28; recording from the v2 CSV only, narrator Aoede).
Texts were decided in `docs/RELIGIOUS_REVIEW_BATCH_3_v2.md` — this stage
changed **no letter** of them.

## What was built

- `game_src/book_stories/tools/build_batch3.py` — batch-3 builder, same
  contract as `build_batch2.py`: groups the v2 CSV rows per story, copies
  texts EXACTLY (`" ".join(words) == text` asserted per page), validates
  every art id against the player's ART table and ambiences against
  {wind, well, calm}.
- 10 × `assets/book_stories/<id>/story.json` — **89 clips (title + 79
  pages), 1,782 words**: r2_15_yusuf3 (10 pp, 249 w), r2_16_yusuf4 (10,
  241), r3_06_ibrahim_fire (9, 184), r3_07_ibrahim_kaaba (8, 145),
  r3_08_hajar_zamzam (9, 200), r4_12_musa_shuayb (9, 171),
  r4_32_two_gardens (9, 146), r5_40_forgiver (8, 109), r5_50_cloud (8,
  144), r6_43_ibn_abbas (9, 193). Each story carries an original,
  fully-voweled gentle endText moral + endArt in batch-1/2 style.
- 31 NEW code-drawn scenes in `game_src/book_stories/src/index.html`
  (egypt_palace, palace_door, prison_light, prison_dreams, dream_cows,
  grain_stores, wheat_sacks, king_cup, brothers_meet, family_reunion,
  idols_temple, ibrahim_call, idols_broken, fire_distant, fire_cool,
  makkah_valley, kaaba_build, safa_marwa, hajar_trust, zamzam_spring,
  makkah_grows, madyan_well, two_gardens, garden_river, gardens_withered,
  market_shop, cloud_land, rain_rocks, garden_farmer, ride_teach,
  doors_learn) + 11 batch-1/2 scenes reused; 42 distinct arts used.
  One new shared figure helper: `woman()` — a woman strictly from
  behind, long dress + head-covering scarf, no face, no hair (Hajar;
  Musa's two girls). New scene ids registered in
  `test/test_story.py` ART_IDS.
- Religious visual rules held throughout: NO faces of prophets /
  companions / the Prophet ﷺ / angels; figures from behind only
  (man()/woman()); the angel at Zamzam is NEVER drawn (spring + nature
  only); the Prophet ﷺ never drawn (Forgiver = market + giving hands;
  Ibn Abbas = boy from behind behind a faceless rider); idols are plain
  undetailed stone shapes, shown broken as plain fragments; the fire is
  distant and small, then a calm light on grass; the withered gardens
  are muted and quiet, never frightening.

## Library id alignment (CSV ids win — batch-2 precedent)

The voice files are recorded from the v2 CSV, so the data follows the
CSV ids. Six `library.json` entries were renamed to match (both copies —
`game_src/book_stories/library.json` and the built
`assets/book_stories/library.json`): r2_15_yusuf_3→r2_15_yusuf3,
r2_16_yusuf_4→r2_16_yusuf4, r3_06_ibrahim_idols→r3_06_ibrahim_fire,
r3_07_kaaba→r3_07_ibrahim_kaaba, r3_08_hajar→r3_08_hajar_zamzam,
r5_40_musamih→r5_40_forgiver. The other four already matched. **All 10
entries stayed `pending` at build time** — hidden from the child, never
"coming soon" (the pipeline flipped them to `ready` later the same
day; see the activation section below).

## Timings + activation — landed DURING this build (parallel voice pipeline)

The builder first wrote `timingsSource: "estimated"` timings. While the
verification harness was running, Instinct's batch-3 recordings arrived
and the voice pipeline installed all **89/89 mp3s** into
`assets/book_stories/<id>/ar/` and ran the timings step in place: every
story.json now carries **`timingsSource: "audio-analyzed"`** with a
`timings_validation.json` beside it. The upgrade preserved texts, art
assignments and end screens exactly (byte-identity re-verified after
the upgrade: 89 pages, 0 mismatches). Two pages carry the timings
validator's SUSPICIOUS interpolation notes (r3_06_ibrahim_fire p05
coverage 0.731, p06 0.696 — long multi-sentence pages; same class as
batch 1's soft notes, measured benign there).

The pipeline then committed the clips per story (e.g. `4ec7d09d` for
r3_06_ibrahim_fire — the batch-3 story.json files went in with those
folder commits) and **activated batches 2+3** in commit `2fd8c8d8`
(library.json: the id renames above + `pending` → `ready` for all 20
stories; activation note `docs/RELIGIOUS_BATCH23_ACTIVATION.md` in
`d3216edb`). So batch 3 no longer sits at the "pending, timings
remaining" state this data stage was built for — it is live in the
library (31 ready stories total). This commit adds only the source-side
files the pipeline did not touch: the 31 scenes + `woman()` helper
(src + built index.html), the ART_IDS registration, the builder, and
this note.

## Verification (2026-11-28)

- Byte-identity vs `RELIGIOUS_VOICES_BATCH_3_v2.csv`: **89 pages, 1,782
  words, 0 mismatches** (independent re-check, run twice — before and
  after the timings upgrade).
- `test/test_story.py`: **31/31 stories pass** (whole book, estimated
  stage); batch 3 re-run after the timings upgrade: **10/10 "story
  integrity OK"**.
- Batch harness (silent-mode, `capture_batch.mjs`): ran WHILE the audio
  landed — 456/516 with 0 page errors; all 60 failures trace to the
  mid-run state change (stories stopped being silent as their mp3s
  arrived: "silent mode" audioOk=true is correct with audio present;
  end-screen/full-text seeks raced the story.json swap). Superseded by
  the audio-mode harness on the settled state:
- Audio harness (`capture_audio.mjs`, batch 3, real clips):
  **891/892 checks, 0 page errors**; the single failure was one
  realtime-sync sample for r5_40_forgiver at 1366×1024 under load —
  isolated re-run of that story: **82/82, 0 page errors**.
- Library harness with the post-activation expectations (repo
  `library_capture.mjs` as updated in `d3216edb`): **82/82, 0 page
  errors** — all 31 ready stories shelved correctly. (The stale
  pre-activation recorder copy scores 42/66 against its batch-1-era
  expectations; that is an expectations mismatch, not a library defect.)
- Pilot regression (`capture.mjs`): **93/93, 0 page errors** — the new
  scenes/helpers did not disturb the pilot story.
- Frames eyeballed (1366×1024 full-text frames): fire distant/cool,
  Hajar trust, Zamzam spring, prison dreams, dream cows, king's cup,
  the ride, broken idols, Kaaba building, withered gardens, rain rocks
  — no faces, no angel, nothing frightening, no broken scenes.

## NOT verified / open

- No real-device / real WebView playback test (headless Chromium only).
- No human listening pass over the 89 new clips (the owner's ear is the
  judge, as with batch 1's mom_02 caveat).
- Specialist review of all religious content before PUBLISHING to
  children remains required (Claude's standing caveat — a publish gate,
  not a data gate). The Ibrahim-star framing item belongs to batch 3's
  sibling batch-2 story r3_05 and stays open for a scholar.
