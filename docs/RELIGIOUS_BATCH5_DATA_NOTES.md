# Religious Stories — Batch 5 Data Notes (story.json + scenes)

**Date:** 2026-11-28 · **Branch:** ai/moss-work · **Scope:** the DATA stage for
batch 5 of the «كتاب الحكايات» religious-stories expansion — story.json files
for the 10 batch-5 stories, built from the APPROVED
`docs/RELIGIOUS_VOICES_BATCH_5_v2.csv` (Claude approved batch 5 (v2) for
recording on 2026-11-28; recording from the v2 CSV only, narrator Aoede
79 clips, Leda 4, Puck 3; owl + mama in narrator voice). Texts were decided
in `docs/RELIGIOUS_REVIEW_BATCH_5_v2.md` — this stage changed **no letter**
of them. CSV ↔ review-file cross-check before building: **86/86 pages,
0 mismatches** (independent script, text + file_name per page).

## What was built

- `game_src/book_stories/tools/build_batch5.py` — batch-5 builder, same
  contract as `build_batch3.py`: groups the v2 CSV rows per story, copies
  texts EXACTLY (`" ".join(words) == text` asserted per page), validates
  every art id against the player's ART table (parsed from
  `src/index.html`) and ambiences against {wind, well, calm}.
- 10 × `assets/book_stories/<id>/story.json` — **86 clips (title + 76
  pages), 1,580 words**: r3_09_fidaa (9, 162 w), r2_10_musa_baby (9,
  189), r2_17_ayyub (9, 177), r2_18_yaqub (8, 155), r2_19_maryam (9,
  167), r2_21_zakariya (8, 132), r4_20_maida (8, 130), r4_25_bilqis
  (9, 170), r8_60_nadhafa (8, 130), r8_61_sharing (9, 168). Each story
  carries an original, fully-voweled gentle endText moral + endArt in
  batch-1/2 style. All pages `timingsSource: "estimated"`; narrator
  Aoede on every story (title voice).
- **No new scenes this batch** — unlike batch 3 (31 new) and batch 4
  (18 new), batch 5 reuses 32 EXISTING scenes from the player's ART
  table (119 ids), chosen from each story's «ملاحظة بصرية»: dawn/road/
  light for Fidaa, Nile + palace + family reunion for baby Musa, spring
  + garden for Ayyub, mosque/prayer-rug/quran for Zakariya, tables +
  light for the Maida, palace + hoopoe + letter for Bilqis, home/room +
  owl for Zain & Layan. The review file schedules dedicated batch-5
  scenes (Fidaa mountain + sheep, the Nile box, Maryam's palm, Yaqub's
  sunset window) as a parallel scene stage — when those land, the art
  ids in `build_batch5.py`'s STORIES map can be swapped and the builder
  re-run; texts and timings are untouched by that change.
- Religious visual rules held throughout: NO faces of prophets /
  companions / the Prophet ﷺ / angels; figures from behind only
  (man()/woman()/child()); the sacrifice is NEVER shown (dawn + road +
  light only, Eid warmth at the end); the baby in the box is never
  drawn (Nile + palace from afar only); the voice that calls Maryam is
  never drawn; the baby Jesus in the cradle is never drawn (light
  only); Pharaoh's oppression is only «يبحثون عن الأطفال», no
  frightening detail; the withered-garden class of gloom does not
  occur in this batch.

## Library id alignment (CSV ids win — batch-3 precedent)

The voice files are recorded from the v2 CSV, so the data follows the
CSV ids. Three `library.json` entries were renamed to match (both copies —
`game_src/book_stories/library.json` and the built
`assets/book_stories/library.json`, still byte-identical to each other):
r2_10_musa_box→r2_10_musa_baby, r3_09_fida→r3_09_fidaa,
r8_60_clean→r8_60_nadhafa. The other seven already matched. **All 10
entries stayed `pending`** — hidden from the child, never "coming
soon" — until the real clips arrive and make_timings.py replaces the
timings with audio-analyzed ones. No other library entries were touched;
no duplicate ids; no stale old ids remain anywhere in the repo
(grep-verified).

## Timings + activation — DONE 2026-11-28 (library 41 → 51 ready)

The voice bridge installed `RELIGIOUS_VOICES_BATCH_5_v2_voices.zip`
(86/86 clips) into `assets/book_stories/<id>/ar/` (10 local install
commits). `make_timings.py` was then run on all 10 stories: every page
now carries `timingsSource: "audio-analyzed"` with the real clip
duration (86 clips, 1,580 words, 20.1 min audio). Byte-identity vs the
approved v2 CSV re-checked independently: **86/86, 0 mismatches,
0 [راجع]**; voices Aoede 79 / Leda 4 / Puck 3; every installed mp3
matches a CSV row, none extra or missing.

Timing notes classified (same classes as batch 4, all benign): 58/86
pages fully clean; 28 with notes — 24 interpolated clause boundaries
(no real pause at that boundary), 4 long slow words (onsets verified
in speech: musa p02 «وَوَعَدَهَا:» 2,859 ms, maida p05 «اللَّهُ»
1,649 ms, sharing p06 «الْمُشَارَكَةُ» 1,880 ms and «أَنْفُسِهِمْ:»
1,612 ms — each holds a breath inside the word), 3 overlap-holds
(fidaa p05 «اللَّهِ.» 0.49 s, maryam p07 «الْقُرْآنِ:» 0.56 s,
zakariya p02 «لَكِنَّهُ» 0.55 s — the narrator holds the final word
over a breath). Two onsets sit 3 ms past a silence end (sharing p06,
zakariya p02) — a silencedetect boundary rounding artifact. No word
highlights before it is spoken.

Verification: `test_story.py` 10/10 batch-5 stories + pilot OK;
audio harness `book_capture_audio.mjs` (2 sizes) **868/868, 0 page
errors**; library harness `book_library_capture_b23.mjs` (EXPECT
table updated to the 51-ready state) **74/74**; pilot regression
`book_capture.mjs` **93/93**; `flutter analyze` 0 errors;
`flutter test` **1610/1610**. The 10 stories flipped to `ready` in
both library.json copies (identical): **library ready 41 → 51**,
pending 11 (batch 6). Section 7 complete (6/6); section 8 at 6/6
(`r8_60_nadhafa`, `r8_61_sharing` join batch 4's four). Section 6
was also renamed to «الصحابة» only in both copies, per the owner's
own decision (2026-11-28 ~16:20) — content unchanged.

Eyeball pass (harness frames, 1366×1024): 8 frames inspected
across all 10 stories — no faces of prophets/companions/angels;
every figure from behind or hands-only; the sacrifice is never
shown (dawn/road/light/family table only); the baby in the box is
never drawn; Maryam's caller and the baby Jesus are never drawn.
One pre-existing player-wide observation (not batch-5): on long
pages the last text line sits half-clipped at the page bottom in
the «fully-written» harness frame — the same clipping appears in
batch-3 frames (e.g. r3_06 p05), so it predates batch 5 and is not
a batch-5 defect; it belongs to the player, not to these stories.

## NOT verified / open

- No dedicated batch-5 scenes yet (see above) — the reused scenes fit
  the stories but are not bespoke; the Fidaa mountain/sheep, Nile box,
  Maryam palm and Yaqub sunset-window scenes are the highest-value
  additions for a follow-up scene stage.
- No real-device / real WebView playback test (headless only, as
  before — no harness run was needed for this data-only stage).
- No human listening pass over the 86 new clips (the owner's ear is
  the judge, as with batch 1's mom_02 caveat); clips not yet installed.
- Specialist review of all religious content before PUBLISHING to
  children remains required (Claude's standing caveat — a publish gate,
  not a data gate).
