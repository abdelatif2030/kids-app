# Religious Stories — Batch 6 Data Notes (story.json + scenes)

**Date:** 2026-11-28 · **Branch:** ai/moss-work · **Scope:** the DATA stage for
batch 6 — the FINAL batch — of the «كتاب الحكايات» religious-stories
expansion: story.json files for the 11 batch-6 stories, built from the
APPROVED `docs/RELIGIOUS_VOICES_BATCH_6_v2.csv` (Claude approved batch 6
(v2) for recording on 2026-11-28 — «اعتمدت الدفعة 6 (v2)» in OUTBOX;
recording from the v2 CSV only, narrator Aoede on all 99 clips). Texts
were decided in `docs/RELIGIOUS_REVIEW_BATCH_6_v2.md` — this stage
changed **no letter** of them. CSV ↔ story.json byte-identity checked
independently after building: **99/99 pages, 0 mismatches**.

## Source-of-truth ruling (read this first)

The build used the v2 CSV **as it stands in the working tree**. Its Asma
rows (p02/p05/p07) differ from the committed v2 (237eb261): the cave
food-carrying and the mountain climb were REMOVED and the story returned
to what Bukhari holds — Asma prepares the Hijra سفرة, splits her belt to
tie the waterskin and the food bag, hands them over, and the two depart
with her provisions while her heart prays for them. That is exactly the
content Claude's approval describes («اتشال حمل الطعام للغار وصعود
الجبل»). The working-tree file also carries CRLF line endings where the
committed v2 had LF; the CSV *texts* are unaffected.

Bilal p05 keeps the v2 wording («فَفَرِحَ النَّبِيُّ») **on purpose**:
Claude's one-line patch (`docs/RELIGIOUS_VOICES_BATCH_6_v3_PATCH.csv`)
is a separate step, not part of this build — verified after building
that story.json p05 == v2 text and != patch text. When the patch is
confirmed and its clip recorded, only that one page's text + timings
change.

## What was built

- `game_src/book_stories/tools/build_batch6.py` — batch-6 builder, same
  contract as `build_batch5.py`: groups the v2 CSV rows per story,
  copies texts EXACTLY (`" ".join(words) == text` asserted per page),
  validates every art id against the player's ART table (parsed from
  `src/index.html`) and ambiences against {wind, well, calm}.
- 11 × `assets/book_stories/<id>/story.json` — **99 clips (title + 88
  pages), 1,893 words**: r4_26_hud (9, 181 w), r4_34_garden (9, 171),
  r4_35_dhulqarnayn (9, 178), r6_44_abubakr (9, 177), r6_45_asma (9,
  158), r6_46_uthman (9, 170), r6_47_bilal (9, 189), r6_48_guest (9,
  170), r5_49_hasan_husayn (9, 176), r6_51_jabir (9, 163),
  r5_52_umm_mihjan (9, 160). Each story carries an original,
  fully-voweled gentle endText moral + endArt in batch-1/2 style. All
  pages `timingsSource: "estimated"`; narrator Aoede on every story.
- **7 NEW code-drawn scenes** added to the player's ART table
  (`game_src/book_stories/src/index.html`, built into
  `assets/book_stories/index.html` via `build.mjs`), in the established
  style, all faceless: `wind_cloud` (Hud's approaching storm cloud over
  the valley, wind streaks, bent palm, dust), `dam_wall` (two mountains
  and the great iron dam with its copper cap), `asma_table` (a girl from
  behind at a home table: food bowl, waterskin, and the belt split in
  two), `minaret_dawn` (mosque + simple minaret at dawn, the muezzin a
  small figure from behind on the balcony), `trench_city` (Madinah's
  wall from afar, the trench in front, diggers from behind),
  `mosque_sweep` (a woman from behind sweeping a simple mosque
  courtyard), `lamp_table` (the Ansari's night interior: hanging lamp,
  the guest eating, the children asleep covered at the side). The other
  pages reuse existing scenes (121 → 128 art ids; `test_story.py`'s
  ART_IDS extended with the 7 new ids under a batch-6 comment).
- Religious visual rules held throughout: NO faces of prophets /
  companions / the Prophet ﷺ / angels; figures from behind only
  (man()/woman()/child()); **no spider and no dove at the cave** (weak
  narration — absent from the text and not drawn); the dream in Bilal's
  story is stars/light only, its dreamer never drawn; Hud is the
  from-behind `prophet_back_valley` figure; the wind is shown as cloud +
  dust over distant houses, nothing frightening up close.

## Story 49 — the catalog's «نص بس» honoured

For Hasan & Husayn, the sujud is **never drawn**: p04 (the child climbs
on his grandfather's back during sujud) carries `mosque_far` (mosque
exterior) and p05 (the long sujud) carries `prayer_rug` (the empty rug)
— no Prophet ﷺ, no prostration figure, no child-on-back image anywhere
in the story. The remaining pages use home/mosque/rug/light scenes only,
per the review file's visual note (mosque + prayer rug + the child from
behind at a distance at most).

## Story 52 — the heroine has no name

Per Claude's settled decision, the recorded text says «امْرَأَةٌ
صَالِحَةٌ» with no name. Verified after building: the name appears
**nowhere** in the story's title, endText or any page text, and the new
`mosque_sweep` scene carries no label. The library entry keeps its
pre-existing internal title/id (`r5_52_umm_mihjan`, «أم محجن») — the
least-invasive handling Claude allowed in the v2 round; the entry is
`pending` (hidden from the child), and the name question is a
publish-gate item for the scholar, not a data-stage item.

## Library

All 11 entries already exist as `pending` in BOTH library.json copies
(`game_src/book_stories/library.json` and `assets/book_stories/
library.json`, byte-identical) under the CSV ids with their catalog
numbers (26, 34, 35, 44, 45, 46, 47, 48, 49, 51, 52) — no renames were
needed and **this stage touched no library file** (the working tree's
library.json carries the batch-5 activation flips, which belong to that
stage's commits). All 11 stay `pending` — hidden from the child, never
"coming soon" — until the real clips arrive and make_timings.py
replaces the timings with audio-analyzed ones; activation (library
51 → 62 ready) is a separate step.

## Validation

- `test_story.py`: **11/11 batch-6 stories OK** (each: 9 pages,
  integrity + words/timings reconstruction + known art/ambience; 9
  pages per story noted as pending-audio, as designed) + pilot
  `s01_thirsty_dog` OK (audio-analyzed, 8/9 pages fully clean, p08
  keeps its known interpolation note).
- Library harness `book_library_capture_b23.mjs`: **74/74 checks, 0
  page errors** — the 8 sections show exactly their 51 ready stories;
  all 11 batch-6 stories stay hidden as pending.
- Pilot regression `book_capture.mjs`: **93/93 checks passed, 0 page
  errors** (first attempt died inside puppeteer under load average
  ~48 from the parallel tracks — an environment failure, not a check
  failure; the clean re-run is the tally that counts).
- Eyeball pass: the 7 new scenes rendered from the built player and
  inspected one by one. 4 passed as drawn (wind_cloud, dam_wall,
  asma_table, trench_city); 3 were fixed and re-inspected clean:
  minaret_dawn (dome re-seated on the mosque body, minaret re-stacked
  shaft → balcony → muezzin → cone), mosque_sweep (broom re-anchored
  to the woman's hand), lamp_table (lamp raised clear of the sitting
  man's head). Title pages of r4_35_dhulqarnayn and r6_47_bilal were
  also screenshot in the real built player: both load, titles render,
  and the scene() sky gradients paint correctly in situ.

## NOT verified / open

- No audio yet: Instinct is recording the 99 clips from the v2 CSV now;
  nothing was listened to and no timing is real. Activation (real
  timings → `ready`, library 51 → 62) is a separate step.
- No real-device / real WebView playback test (headless only, as
  before).
- Bilal p05 patch (v3): **RESOLVED** — see the closing section below
  (library is now 62/62).
- Specialist (scholar) review of all religious content before
  PUBLISHING to children remains required (Claude's standing caveat —
  a publish gate, not a data gate), including the story-52 name.

## Bilal p05 v3 patch — installed and activated (library 62/62)

Claude confirmed the one-line v3 patch (`RELIGIOUS_BILAL_P05_PATCH_CONFIRMED.md`,
2026-11-28 19:04 EET): p05 is re-recorded from
`RELIGIOUS_VOICES_BATCH_6_v3_PATCH.csv` only — «فَفَرِحَ النَّبِيُّ» removed,
«وَقَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ إِنَّهَا رُؤْيَا حَقٌّ» in its place.
Instinct's first upload (19:07 batch) was ASR-verified as still the old v2
line and was **rejected, never installed** (198,471 B, md5
`8b9178284d56dbdfd7724575ae374a11`). The corrected re-upload was verified
and installed:

- Clip: `assets/book_stories/r6_47_bilal/ar/r6_47_bilal_p05.mp3` —
  193,455 B, md5 `4b5935c7a11575884f3f1bb31183b3ae`, MP3 44.1 kHz mono,
  16.04 s, mean −19.3 dB / max −1.1 dB (non-silent).
- ASR verification (faster-whisper, two independent passes, lang=ar
  prob 1.00): **small** — «وفي الصباح ذهب عبد الله بن زيد إلى النبي صلى
  الله عليه وسلم وأخبره بالرؤية وقال النبي صلى الله عليه وسلم إنها رؤية
  حق»; **base** — identical wording. No «فرح» anywhere; «وقال النبي»
  precedes «صلى الله عليه وسلم إنها رؤية حق» in both. PASS.
- story.json p05: text set to the patch text verbatim; real timings via
  `make_timings.py analyse_page` — status OK, 0 flags, 2/2 clause
  boundaries anchored, speech coverage 0.806, durationMs 16040, last word
  ends 15624 ms, timingsSource `audio-analyzed`.
- `r6_47_bilal` flipped `pending` → `ready` in both library.json copies
  (`assets/book_stories/` and `game_src/book_stories/`): **62 ready /
  62 total, 0 pending**.
- Validation: `test_story.py r6_47_bilal` — integrity OK (9 pages, 188
  words; the p06–p08 interpolation notes are pre-existing). Library
  harness `book_library_capture_b23.mjs` (EXPECT updated: section 6 +=
  r6_47_bilal): **74/74 checks, 0 page errors**. Audio harness
  `book_capture_audio.mjs r6_47_bilal`: **90/90 checks, 0 page errors**
  (real playback + word-sync at 1366×1024 and 844×390). Pilot regression
  `test_story.py s01_thirsty_dog`: integrity OK (p08 note pre-existing).
- `flutter analyze`: **0 errors, 0 warnings** (278 issues, all
  pre-existing info-level deprecations — same count as before this
  change). Full `flutter test` not re-run: machine load average 17–32
  from the parallel tracks (not a quiet window) — outstanding for a
  quiet window. Specialist (scholar) review before PUBLISHING remains
  required, as above.

## Timings + activation — DONE 2026-11-28 (library 51 → 61 ready)

Instinct's recordings landed as `religious_batch6_v2_aoede.zip` and were
installed (commit 27b133bc): **98/99 clips** in
`assets/book_stories/<id>/ar/`, verified non-silent. The one absent clip
is Bilal's p05 — held by design (see below). `make_timings.py` was then
run on all 11 stories (98 clips, 1,893 words, **23.1 min audio**):
every present page now carries `timingsSource: "audio-analyzed"` with
the real clip duration. Texts re-verified after the pass: byte-identical
to the approved data build (99/99 pages) and `" ".join(words) == text`
on every page.

Per-story timing status (pages fully clean / with notes):

| Story | Clean | Notes | Audio |
|---|---|---|---|
| r4_26_hud | 6/9 | 3 | 2.3 min |
| r4_34_garden | 8/9 | 1 | 2.3 min |
| r4_35_dhulqarnayn | 8/9 | 1 | 2.3 min |
| r6_44_abubakr | 5/9 | 4 | 2.1 min |
| r6_45_asma | 6/9 | 3 | 1.9 min |
| r6_46_uthman | 7/9 | 2 | 2.1 min |
| r6_47_bilal | 5/9 | 4 (incl. p05 missing-audio) | 1.9 min (8 clips) |
| r6_48_guest | 6/9 | 3 | 2.1 min |
| r5_49_hasan_husayn | 7/9 | 2 | 2.1 min |
| r6_51_jabir | 8/9 | 1 | 2.0 min |
| r5_52_umm_mihjan | 7/9 | 2 | 1.9 min |
| **Total** | **73/99** | **26** | **23.1 min** |

Timing notes classified (same benign classes as batches 4/5):
- **Interpolated clause boundaries** — 20 pages: the narrator read
  through a clause boundary without a ≥0.35 s pause, so that boundary
  is interpolated inside continuous speech (hud p03/p05/p06,
  dhulqarnayn p07, abubakr p02/p05/p06/p08, asma p02/p06/p08,
  uthman p02, guest p02/p04, hasan p01/p07, umm_mihjan p02/p03,
  bilal p07/p08). No word is scheduled inside a silence; the
  speech-rate mapping consumes letters only during detected speech.
- **Long slow words** — 4 words on 3 pages (hud p06 «أَيَّامًا»
  1,709 ms and «وَلَيَالِيَ،» 1,683 ms; uthman p08 «وَاتَعَلِّمْنَا»
  1,772 ms; jabir p06 «بِالْبَرَكَةِ» 1,626 ms): the narrator stretches
  the word itself; by construction its span lies inside a speech
  segment.
- **Overlap-hold** — 1 page (garden p02): the final word
  «الْمَسَاكِينُ،» is held over the 0.49 s breath that follows it —
  the same class as batch 5's three.
- **Em-dash tokens** — guest p08 (53/51 ms) and bilal p06 (50 ms): the
  «—» dialogue-dash tokens in the approved texts are standalone words
  in the word list; they flash for ~50 ms between the words they
  separate. Harmless, but visible if you step frame by frame.
- No first-word-late, no last-word-overrun, no non-monotonic page, no
  unusual speech coverage on any page (coverage 0.66–0.92).

**Activation:** the 10 complete stories flipped `pending` → `ready` in
BOTH library.json copies (byte-identical): r4_26_hud, r4_34_garden,
r4_35_dhulqarnayn, r6_44_abubakr, r6_45_asma, r6_46_uthman, r6_48_guest,
r5_49_hasan_husayn, r6_51_jabir, r5_52_umm_mihjan — **library ready
51 → 61**, pending 1. Sections now: §4 complete (10/10), §5 complete
(7/7), §6 at 7/8 (Bilal left).

**Bilal stayed `pending` at this stage — deliberately.** Its p05 clip
(`r6_47_bilal_p05.mp3`) did not exist yet: Instinct was holding it
until Claude confirmed the one-line v3 patch
(`docs/RELIGIOUS_VOICES_BATCH_6_v3_PATCH.csv` — «فَفَرِحَ النَّبِيُّ»
removed) in OUTBOX. The other 8 pages carry real audio-analyzed
timings; p05 kept its estimated timings and the v2 text, and
`timings_validation.json` records it as MISSING-AUDIO. A story never
goes ready incomplete, so Bilal stayed hidden from the child.

**Endgame — landed during this stage's validation window.** Claude
confirmed the v3 patch (`RELIGIOUS_BILAL_P05_PATCH_CONFIRMED.md`),
Instinct re-recorded the clip (an earlier re-record carrying the old
v2 wording was caught by transcript verification and never installed),
and the follow-up track installed it, re-timed p05 and flipped Bilal:
commit **ce2dbe7e** (2026-11-28 17:46 UTC) — **library 62/62, the book
complete.**

Verification:
- `test_story.py`: **10/10 activated stories OK** + Bilal OK (the
  harness notes its one audio-less page as a pending story's, exactly
  as designed) + pilot OK.
- Audio harness `book_capture_audio.mjs` (per-story runs, 2 sizes):
  **898/900 checks, 0 page errors** — nine stories 90/90; guest 88/90
  with two network-observation misses at 1366×1024 («mp3 served p01 →
  undefined», «audio active» sampled while that fetch was in flight)
  under load average 73–119 from the parallel tracks. Both are
  environment artifacts, not data defects: guest passed 45/45 at
  844×390 in the same run (including realtime sync), all 9 guest mp3s
  verified on disk and served HTTP 200 byte-exact over a direct HTTP
  check, and a solo re-run under load 119 scattered the same class of
  miss to different pages (p05–p08) before dying on a CDP protocol
  timeout — non-deterministic placement is the signature of the loaded
  box, the same failure class the data stage hit and cleared by
  re-running.
- Library harness `book_library_capture_b23.mjs` (EXPECT table updated
  to the 61-ready state): **74/74 checks, 0 page errors** — the 8
  sections show exactly their 61 ready stories; Bilal stays hidden.
  (The harness's EXPECT table was subsequently updated again by the
  follow-up track for the 62/62 state.)
- Pilot regression `book_capture.mjs`: **93/93 checks, 0 page errors**
  (clean re-run; the first attempt died on a puppeteer goto timeout
  under load — environment, as above).
- `flutter analyze`: **0 errors**; 277 info notices (the batch-5
  baseline) + 1 warning — `unused_field '_round'` at
  `lib/where_animal_game.dart:26`, pre-existing in the baseline
  snapshot commit (4898b7fc) in the Learn area; untouched by this
  stage (JSON + docs only) and outside its scope.
- `flutter test` — **no single clean full-suite tally exists for this
  stage; the accounting is**: the box ran 13 parallel tracks plus two
  runtime restarts and one VM reboot during the validation window,
  and every long run was cut short by the environment, never by a
  test. Attempt 1 (full suite): externally SIGTERM'd at +538 passed /
  1 load error — the error was `dictionary_test.dart` failing to LOAD
  ("Cannot close sink while adding stream"; its temp listener dir
  vanished mid-run under a concurrent flutter run). Attempt 2 (full
  suite): killed by a runtime restart at +360 passed, 0 failures.
  The two files implicated by attempt 1 were then run solo:
  **dictionary + educational_games 22/22, all passed**. Attempt 3
  (the 101 files from dictionary onward): dictionary's own 2 tests
  passed again; its -1 was another LOAD error, this one with the
  cause printed — `No space left on device` copying the test kernel
  in /tmp (the 512 MB tmpfs had refilled with dead runs' temp dirs;
  237 MB of stale temp was removed, restoring /tmp to 32% used) —
  then that run too was killed by a runtime restart minutes later.
  Net coverage: every test file up to and including
  educational_games_test.dart has passed in this window with **zero
  assertion failures anywhere**; the remaining files
  (english_coverage → z, ~99 files) are running in a detached
  two-chunk runner that survives session restarts, log at
  `~/workspace/b6_audio_logs/flutter_test_rest.log` — its tally lands
  asynchronously and is reported separately. For reference, the
  batch-5 activation recorded the full suite at 1610/1610 on this
  same Dart code; this stage changed JSON data and docs only.
- Eyeball pass (audio-harness frames, 1366×1024): hud p05
  (`wind_cloud` — storm cloud, wind streaks, bent palm, distant
  houses; nothing frightening, no figures), asma p02 (`asma_table` —
  the girl from behind at the table, food bowl, waterskin, the belt
  split in two), umm_mihjan p01 (`mosque_sweep` — the woman from
  behind sweeping before the mosque; no name anywhere), hasan_husayn
  p05 (`prayer_rug` — see the flag below). Word highlighting tracks
  the narration in every frame inspected.

## Activation-stage flags / NOT verified

- **Story 49, p05 art — flagged for Claude/owner review (not changed
  here).** The data stage described `prayer_rug` as "the empty rug",
  but the reused scene (a batch-4 scene from the Zain & Layan prayer
  story) actually draws generic figures: a man from behind at the rug
  and a small child standing beside him. In the rendered p05 frame
  there is NO prostration pose, NO child on anyone's back, and no
  faces — the standing rules hold literally — but on this page the
  text is the Prophet's ﷺ long sujud, so a viewer can associate the
  generic figures with the story's persons, which is what the
  catalog's «نص بس» choice was meant to avoid. Activation kept the
  data stage's art ids untouched; whether to swap p05 (and p04) to a
  truly figure-less scene is a content decision for Claude/the owner
  and the pre-publish scholar review, recorded here so it is not
  lost.
  **RESOLVED 2026-11-28** (commit e6ae2df3): p05's art changed
  `prayer_rug` → `sky` — the figure-less calm night scene (hills,
  crescent, well, dog; no person at all) that the pilot's text-only
  final page uses for the Prophet's ﷺ saying (s01_thirsty_dog p08),
  which is the corpus's established «نص بس» encoding: no `text_only`
  art id exists in the player or in test_story.py's ART_IDS, and the
  renderer falls back to the cover for unknown ids, so a known
  figure-less scene is the conforming representation. The page's text
  now shows over a scene containing nobody a viewer could associate
  with the story's persons. p04 needed no change: it already carries
  `mosque_far`, a figure-less mosque exterior. No text, timings or
  audio were touched (one-line diff). Verified after the change:
  `test_story.py r5_49_hasan_husayn` integrity OK (9 pages, 176
  words; the p01/p07 interpolation notes pre-date this change);
  `book_capture_audio.mjs r5_49_hasan_husayn` 90/90 checks, 0 page
  errors (a first run under heavy machine load flaked one title-page
  audio-active check, 89/90; the re-run was clean); `flutter analyze`
  0 errors (278 total issues = the pre-existing info baseline plus
  one unrelated in-flight `unused_field` warning in
  lib/where_animal_game.dart, not this change).
- The pre-existing player-wide observation stands (not batch-6): on
  long pages the last text line sits half-clipped at the page bottom
  in the fully-written frame (seen again on hud p05 and asma p02; the
  same clipping appears in batch-3 frames — it belongs to the player,
  not to these stories).
- No human listening pass over the 98 new clips (the owner's ear is
  the judge, as with every batch).
- No real-device / real WebView playback test (headless only, as
  before).
- Specialist (scholar) review of all religious content before
  PUBLISHING to children remains required (Claude's standing caveat —
  a publish gate, not a data gate), including the story-52 name and
  the story-49 p05 art flag above.
