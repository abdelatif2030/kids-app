# Religious Stories — Batches 2+3 activation note

**Date:** 2026-11-28 · **Branch:** ai/moss-work

Instinct's recorded v2 voices for religious batches 2 and 3 arrived in the
shared Drive inbox as two zips (`religious_batch2_v2.zip`,
`religious_batch3_v2.zip`). The zips split the recordings across each other:
each zip holds part of both batches' files, but together they cover the
approved v2 CSVs exactly — batch 2: 88/88 files, batch 3: 89/89 files,
0 missing, 0 extra, 0 overlap between the zips. All 177 clips are valid
mp3s (ffprobe, min 2.48 s) and match `story.json` audio references exactly.

The 20 stories were flipped `pending` → `ready` in
`game_src/book_stories/library.json` (and the built copy
`assets/book_stories/library.json`, regenerated with `build.mjs`):

- Batch 2 (10 stories, 88 clips): r1_04_noah · r1_24_dawud · r1_27_saleh ·
  r1_41_hummara · r2_13_yusuf1 · r2_14_yusuf2 · r3_05_ibrahim_star ·
  r3_22_adam_names · r3_23_adam_tawba · r4_11_musa_sea
- Batch 3 (10 stories, 89 clips): r2_15_yusuf3 · r2_16_yusuf4 ·
  r3_06_ibrahim_fire · r3_07_ibrahim_kaaba · r3_08_hajar_zamzam ·
  r4_12_musa_shuayb · r4_32_two_gardens · r5_40_forgiver · r5_50_cloud ·
  r6_43_ibn_abbas

The library now shows 31 ready stories (batch 1 + pilot + batches 2+3).
Sections 7 and 8 still show the calm empty shelf — their stories are
batch 4, still being written. Pending stories stay hidden — never shown
as "coming soon".

> **Standing caveat (Claude):** a specialist review is still required before
> **publishing** these stories to children. Activation on this development
> branch is not publishing: nothing was merged, pushed to a store build, or
> released. The publish gate stands exactly as recorded.

## What was verified before the flip

All runs headless Chromium (puppeteer, `~/tools/recorder`), serving the
repo's real `assets/`:

| Gate | Result |
|---|---|
| `test_story.py` integrity (all 20 stories) | **exit 0 × 20** — exact text reconstruction, monotonic timings, known art/ambience ids, `make_timings --check-only` agrees |
| Audio-mode batch harness `capture_audio.mjs` (batch-2/3 run) | **1844/1845 checks, 0 page errors** — the single miss was a timing flake on the real-time-advance check for r5_40_forgiver p01 (see note below); re-run of that story alone: **82/82, 0 page errors** |
| Library harness `library_capture.mjs` (updated, post-flip) | **82/82 checks, 0 page errors** |

The one flaky check — `realtime sync r5_40_forgiver 1366x1024 b` — failed
only its `rt2.cur > rt1.cur` advance condition: at the second sample the
audio clock read 1,710 ms (the known headless ~0.53× clock) and the
highlight was correctly still on word 1 (زَمَانٍ، spans 573–1,024 ms;
word 2 starts at 1,773 ms — 63 ms after the sample). The deterministic
seek-based sync checks for the same page all passed, and the isolated
re-run passed 82/82. Environment artifact, not a player or timings defect.

Frames: `~/workspace/book_batch23_audio_frames/`.

## The 31 soft-note pages — disposition: all benign, none held back

`timings_validation.json` flags 31 of 177 pages SUSPICIOUS (146 fully
clean). Each was inspected against the actual speech segments (ffmpeg
silencedetect, the same parameters `make_timings` uses). No word appears
before it is spoken, no word is skipped, and no highlight is stranded
across a pause where the word had not started. Classes:

- **Interpolated clause boundaries (20 pages):** the narrator read
  through a clause boundary without pausing, so the boundary words are
  distributed proportionally *inside continuous speech*. Measured: no
  word's highlight sits inside a real (≥0.35 s) pause on these pages
  (worst overlap 0.00 s). Same accepted class as batch 1 / the pilot's
  p08.
- **Slow-delivery long words (10 flags on 7 pages):** single words spanning
  1.6–2.5 s of slow, emphatic delivery (e.g. يَعْنِي: 2,364 ms,
  وَطَيِّبًا، 2,479 ms, نَعَمْ. 2,144 ms) with only sub-0.35 s breath gaps
  inside — the timings track the recording faithfully.
- **Sentence-end hold through a pause (4 pages):** a sentence-final word
  stays current through the inter-sentence pause (0.37–0.63 s) and the
  next sentence starts on time — normal current-word behaviour, same as
  batch 1's thorn p04.
- **Mid-word breath / hesitation (4 pages):** the narrator breathes or
  hesitates inside one word's delivery (r2_13_yusuf1 p06 وَعَاشَ,
  r2_16_yusuf4 p06 فَاشْتَدَّ, r3_06_ibrahim_fire p05 أَرَادَ,
  r5_50_cloud p04 فَسَأَلَهُ — the last hesitates 0.50 s right after the
  word's onset). In each case the word's onset is exactly at speech
  resumption after the preceding pause, the silence sits inside the
  word's own window, and the following word starts exactly when speech
  resumes. Same accepted class as batch 1's blind_bald_leper p04.
- **Title punctuation token (1 page):** r2_14_yusuf2 title — the em-dash
  «—» in the title text is not spoken; its 56 ms window is harmless.

No story was held back.

## Commit note (transparency)

The library-flip commit also carries, in the same two library.json
files, six batch-3 story-id reconciliations that were **already staged
in the working tree** before this activation (left by the parallel
batch-3 data build): `r2_15_yusuf_3→r2_15_yusuf3`,
`r2_16_yusuf_4→r2_16_yusuf4`, `r3_06_ibrahim_idols→r3_06_ibrahim_fire`,
`r3_07_kaaba→r3_07_ibrahim_kaaba`, `r3_08_hajar→r3_08_hajar_zamzam`,
`r5_40_musamih→r5_40_forgiver` — aligning library.json with the batch-3
voice CSV spellings. Content verified consistent in both library
copies; those stories are flipped ready by this same activation.

The batch-3 `story.json` data files themselves (built by the parallel
batch-3 run, with their art and scenes) are committed here only as the
voice-install carriers for their stories — the per-story install
commits carry each story's mp3s plus its `story.json` (real,
audio-analyzed timings) and `timings_validation.json`. The parallel
run's other staged work (player scenes in `src/index.html`,
`build_batch3.py`, `RELIGIOUS_BATCH3_DATA_NOTES.md`, `test_story.py`)
is NOT part of these commits.

## Not verified

- Real-device / WebView playback (headless Chromium only — same
  limitation as the pilot and batch 1).
- Human listening pass over the 177 clips (levels, pronunciation) — the
  timings analysis is acoustic, not a listen.
