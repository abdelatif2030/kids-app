# Religious Stories — Batch 1 activation note

**Date:** 2026-11-28 · **Branch:** ai/moss-work · **Commit:** `f0947c6c`
("Story Book: activate religious batch 1 (real voices + timings verified)")

The 10 batch-1 stories were flipped `pending` → `ready` in
`game_src/book_stories/library.json` (and the built copy
`assets/book_stories/library.json`, regenerated with `build.mjs`):

r1_01_ant · r1_02_hoopoe · r1_03_yunus · r1_29_elephant · r4_30_ashab_alkahf ·
r4_31_luqman · r5_37_three_in_cave · r5_38_thorn · r5_39_blind_bald_leper ·
r6_42_anas

The library now shows 11 ready stories (batch 1 + the pilot). All batch-2
stories remain `pending` and hidden — never shown as "coming soon".

> **Standing caveat (Claude):** a specialist review is still required before
> **publishing** these stories to children. Activation on this development
> branch is not publishing: nothing was merged, pushed to a store build, or
> released. The publish gate stands exactly as recorded.

## What was verified before the flip

All runs headless Chromium (puppeteer, `~/tools/recorder`), serving the
repo's real `assets/`:

| Gate | Result |
|---|---|
| `test_story.py` integrity (all 11 stories) | **exit 0 × 11** — exact text reconstruction, monotonic timings, known art/ambience ids, `make_timings --check-only` agrees |
| Pilot regression `capture.mjs` | **93/93 checks, 0 page errors** — unchanged |
| Audio-mode batch harness `capture_audio.mjs` (new) | **977/977 checks, 0 page errors** |
| Library harness `library_capture.mjs` (updated, post-flip) | **66/66 checks, 0 page errors** |

The audio harness clicks «ابدأ الحكاية» for real and, for **every page of
every story** at 1366×1024 and 844×390 (plus 390×844 portrait spot-checks
for r1_01_ant and r5_39_blind_bald_leper), asserts: the page's mp3 is
requested and served (HTTP 200/206 — an mp3 404 is an error in audio mode);
deterministic seeks land the highlighted word within ±1 of the shipped
real timings (fractions 0.12/0.5/0.88 at full size); the fully-written
frame shows all words with the last word current; a real-time pass finds
the narrator element unpaused and buffered with the highlight tracking
the live audio clock; page turns work (curl leaf mid-turn, forward and
back); and the end screen shows the story's own `endText` with its
`endArt` rendered. Frames: `~/workspace/book_batch1_audio_frames/`.

**Environment note on the real-time pass:** on this CPU-throttled box a
*bare* `Audio` element (control probe, no player code) advances its
`currentTime` at only ~0.55× wall speed in headless Chrome — an artifact
of the dummy audio device, not of the player (the player never touches
`playbackRate`). Sync is therefore asserted relative to the audio clock
itself — the same standard the pilot's 93/93 harness uses.

Per-story audio-harness results (checks passed/total, 0 errors each):
ant 123/123 · hoopoe 90/90 · yunus 90/90 · elephant 90/90 · kahf 90/90 ·
luqman 90/90 · three_in_cave 90/90 · thorn 90/90 · blind_bald_leper
134/134 · anas 90/90 (final clean run; totals include all sizes).

Library harness post-flip: section 1 shows exactly its 5 ready stories,
section 4 → 2, section 5 → 3, section 6 → 1; sections 2 and 7 show the
calm empty shelf; back navigation, pilot open, and the in-book library
button all verified at 4 sizes.

## The 12 soft-note pages — disposition: all benign, none held back

`timings_validation.json` flags 12 of 91 pages SUSPICIOUS (79 fully
clean). Each was inspected against the actual speech segments (ffmpeg
silencedetect, the same parameters `make_timings` uses):

- **9 pages — one clause boundary interpolated** (hoopoe p06 1/2 anchored;
  yunus p03 2/3; elephant p02 2/3, p05 4/5; luqman p01 2/3, p05 3/4;
  three_in_cave p05 7/8; thorn p03 2/3; anas p07 1/2): the narrator read
  through one clause boundary without pausing, so the boundary words are
  distributed proportionally *inside continuous speech*. Measured: no
  word's highlight ever sits inside a real (≥0.35 s) pause on these
  pages (worst overlap 0.00 s). Same accepted class as the pilot's p08.
- **kahf p05** — the word وَيُقَلِّبُهُمْ spans 1,912 ms because the
  narrator delivers it slowly across natural breath gaps; neighbours are
  proportional. The flagged word «وَلَبِثُوا (the opening word of the
  Qur'an quote) starts exactly on speech and its window spans a 0.38 s
  breath before the quote continues — an emphasis hold on a quote's
  first word, not a sync break.
- **thorn p04** — the sentence-final word الطَّرِيقِ. stays current
  through the 0.47 s inter-sentence pause; the next sentence starts on
  time. Normal current-word behaviour at a sentence boundary.
- **blind_bald_leper p04** — أُحِبُّ: the recorded narration itself
  hesitates 0.48 s right after the word's onset (a delivery artifact
  inside the quote); the timings track the recording faithfully, every
  following word starts inside speech, in order.

No page shows a word appearing before it is spoken, a skipped word, or a
highlight stranded across a pause. **No story was held back.**

## Commit note (transparency)

Commit `f0947c6c` also carried, in the same two library.json files, four
batch-2 story-id reconciliations that were **already uncommitted in the
working tree** before this activation (left by the batch-2 work):
`r1_04_nuh→r1_04_noah`, `r1_27_salih→r1_27_saleh`,
`r2_13_yusuf_1→r2_13_yusuf1`, `r2_14_yusuf_2→r2_14_yusuf2` — aligning
library.json with the batch-2 voice CSV spellings. Content verified
consistent in both library copies; those stories remain `pending`.

## Not verified

- Real-device / WebView playback (headless Chromium only — same
  limitation as the pilot).
- Human listening pass over the 91 clips (levels, pronunciation) — the
  timings analysis is acoustic, not a listen.
