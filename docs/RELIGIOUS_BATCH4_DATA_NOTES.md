# Religious stories — batch 4 data notes (Zain + Layan + the wise owl)

Batch 4 of the «كتاب الحكايات» religious-stories expansion: 10 stories,
sections 7–8 (daily worship + manners with Zain and Layan and the wise
owl). Texts are Claude-approved (batch 4 **v2**, approved for recording
2026-11-28; recording from the v2 CSV only, v1 cancelled). Instinct
recorded from the v2 CSV; the voice bridge installed 89/89 mp3s into
`assets/book_stories/r7_*/r8_*/ar/`. This document covers the DATA build
only: story.json files, code-drawn scenes, audio-analyzed timings,
verification, and activation. Texts themselves live in
`docs/RELIGIOUS_VOICES_BATCH_4_v2.csv` (source of truth) and
`docs/RELIGIOUS_REVIEW_BATCH_4_v2.md`.

## Stories (10) — 89 clips, 1,589 words, 19.0 min audio

| id | title | pages | voice split |
|---|---|---|---|
| r7_53_wudu | الوضوء | 9 | Aoede (narrator) + Puck (Zain) |
| r7_54_prayer | الصلاة | 8 | Aoede + Puck |
| r7_55_fasting | الصيام | 8 | Aoede + Puck/Leda |
| r8_56_basmala | بسم الله | 7 | Aoede + Leda |
| r8_57_salam | السلام | 8 | Aoede + Puck/Leda |
| r8_58_honesty | الصدق | 7 | Aoede + Leda |
| r8_59_parents | بر الوالدين | 8 | Aoede + Puck/Leda |
| r7_62_adhkar | الأذكار | 8 | Aoede + Puck/Leda |
| r7_63_quran | القرآن | 8 | Aoede + Leda |
| r7_64_sadaqa | الصدقة | 8 | Aoede + Leda |

Totals: Aoede 61 clips, Puck (Zain) 15, Leda (Layan) 13. The wise owl is
read by the narrator (Aoede) — no fourth voice, per Claude's batch-4
decision. Quran 11/11 verified programmatically (cumulative 62/62),
hadith 10/10, 0 open [راجع] in the CSV. Bukhari 6407 stays open for a
scholar (1 [راجع] in the review file only, 0 in the CSV) per Claude's
own ruling — same precedent as batch 2's Ibrahim-star.

## ID alignment (CSV wins)

The voice files were recorded from the CSV ids, but `library.json`
used different ids for 4 stories. Aligned library.json to the CSV
(the batch-3 precedent):

| library.json (before) | CSV / audio / story.json (after) |
|---|---|
| r7_54_salah | r7_54_prayer |
| r7_55_siyam | r7_55_fasting |
| r8_56_bismillah | r8_56_basmala |
| r8_58_sidq | r8_58_honesty |

The other 6 ids already matched. No audio file was renamed; only the
library entries changed.

## Scenes (17 new, code-drawn SVG — no faces anywhere)

New in `game_src/book_stories/src/index.html` (player ART table),
plus the `owl()` and `child()` helpers added for this batch:
`owl_tree`, `wudu_tap`, `home_interior`, `mosque_far`, `prayer_rug`,
`ramadan_crescent`, `iftar_table`, `family_table`, `egypt_street`,
`broken_vase`, `market_bags`, `bedroom_night`, `morning_window`,
`quran_read`, `money_box`, `egypt_market`, `gift_toy`. Reused shared
scenes: `heaven_light`, `night_house`, `giving_hands`.

Rules held: Zain/Layan/Baba/Mama are always drawn from behind
(the shared `man()`/`woman()`/`child()` helpers); the owl is a bird;
no prophets, companions or angels appear in these stories at all.
Builder: `game_src/book_stories/tools/build_batch4.py` (same contract
as `build_batch3.py` — texts copied exactly from the v2 CSV,
`" ".join(words) == text` asserted per page; every art id validated
against the player's ART table). End-screen morals are original,
fully-voweled sentences written for this batch (in the builder).

Scene fixes found by eyeballing frames (before activation):
- `ramadan_crescent` drew a FULL moon (the arc-overlay path failed
  to cut it) — wrong phase for the text «كَانَ الْهِلَالُ صَغِيرًا
  وَلَامِعًا». Rebuilt as a true crescent via an SVG mask; verified
  in the re-run frame.
- `prayer_rug` read as a solid red block. Added a gold border, a
  mihrab-arch motif and fringe; verified in the re-run frame.
- `wudu_tap` water stream strengthened (thicker `anim-rain` stream +
  splash). Note: the stream is animated (rainFall cycle) so a static
  screenshot can catch it faint — in motion it reads clearly.

## Timings (audio-analyzed, not estimated)

`tools/make_timings.py` per story, from the real installed mp3s.
All 89 pages `timingsSource=audio-analyzed`. 40/89 pages fully clean,
49 with notes — all in the same benign classes as batches 2/3:

- 41 pages: some clause boundaries interpolated (no detected pause
  at that boundary) — word onsets still sit on speech; the highlight
  never jumps ahead of the narration.
- 11 long words (1.6–2.9s): every onset checked against
  silencedetect — all start in speech, none starts inside a silence.
  Slowly-spoken words (e.g. `وَقَالَ` 2.85s in wudu p03, `وَنَسْجُدُ».`
  2.12s in prayer p03), or words holding through their own pause.
- 2 overlap-holds, both measured benign:
  - r7_63_quran p03 `الْقُرْآنِ:` (7.41–8.74s) holds through the
    0.42s pause after the word ends, before the quoted verse
    «بِسْمِ…» starts at 9.14s. Onset is in speech; the highlight
    stays on the just-spoken word through the pause.
  - r8_58_honesty p02 `«أَنَا` (4.32–5.31s): Layan hesitates
    mid-word — first syllable at 4.32s (mean −48.2 dB, real speech),
    pause 4.46–5.13s, second syllable at 5.13s. Onset exactly at
    speech resumption; the silence sits inside the word's own window.

No word is highlighted before it is spoken; no word's window ends
before its speech ends.

## Verification

- Byte-identity vs v2 CSV: **89/89** (text, word-split, audio
  filename, mp3 present, timingsSource=audio-analyzed).
- `test/test_story.py`: **41/41** stories pass (31 existing + 10 new).
- Audio harness (`book_capture_audio23.mjs`, 2 sizes 1366×1024 +
  844×390, deterministic seeks + real-time pass + flips + end
  screen): **892/892 checks, 0 page errors** for the 10 stories.
  After the 3 scene fixes: re-run **278/278, 0 errors**.
- Library harness (`book_library_capture_b23.mjs`, expectations
  updated: section 7 = 6 ready, section 8 = 4 ready):
  **74/74 checks, 0 page errors**.
- Pilot regression: **90/90, 0 errors** (both the batch-1 and the
  23-harness). Note: batch 3 recorded the pilot as 93/93 — the
  denominator differs by 3 with zero failures; see «غير مؤكد».
- Frames eyeballed (1366×1024): owl_tree, wudu_tap, prayer_rug,
  ramadan_crescent, broken_vase, quran_read, bedroom_night, gift_toy,
  + the section-7 library screen. Text renders with full tashkeel,
  word highlight tracks, no faces, no prophet/angel imagery.

## Activation

10 stories flipped `pending` → `ready` in `library.json`
(both copies, via `build.mjs`): **library ready 31 → 41**.
Section 7 complete (6/6); section 8 at 4/6 — `r8_60_clean` and
`r8_61_sharing` belong to batch 5 and stay pending.

## Files changed

- `game_src/book_stories/tools/build_batch4.py` (new)
- `game_src/book_stories/src/index.html` (17 scenes + `owl()`/`child()` helpers + 3 scene fixes)
- `game_src/book_stories/test/test_story.py` (17 art ids registered)
- `game_src/book_stories/test/library_capture.mjs` (EXPECT: s7 = 6, s8 = 4)
- `game_src/book_stories/library.json` + `assets/book_stories/library.json` (4 id renames + 10 flips)
- `assets/book_stories/index.html` (built copy, via `build.mjs`)
- `assets/book_stories/r7_*/r8_*/story.json` + `timings_validation.json` (10 each)
- `~/tools/recorder/book_library_capture_b23.mjs` updated identically (tool copy, outside the repo)

## «غير مؤكد»

- Pilot harness denominator: 90 checks now vs 93 recorded in
  batch 3, zero failures in both runs. Unexplained count drift —
  likely a player/harness change since batch 3, not a regression
  (no check fails). Worth one look if the pilot is ever re-baselined.
- Real-device / WebView playback not verified (same standing gap
  as batches 1–3); all verification above is desktop headless Chrome.
- No human listening pass on the 89 clips; timings are
  machine-verified only.
- Library cards all share one generic thumbnail (the well+dog art)
  — pre-existing player design, same for all 41 stories, not a
  batch-4 issue. Per-story thumbnails would be a future polish.
- Bukhari 6407 wording stays open for a scholar (see above).
