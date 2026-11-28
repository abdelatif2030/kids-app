# Religious Stories — Batch 6 Voices Install (98/99)

**Date:** 2026-11-28 · **Branch:** ai/moss-work · **Source:** `~/workspace/inbox_zips/religious_batch6_v2_aoede.zip`
(16,544,988 B, Drive id `1krS6ugXiEOBJRXFUXXSUxZBpN_wIcSir`, md5 `fd2773b61afc9abedfc2336147b46fe9`)
· **Expected files:** `docs/RELIGIOUS_VOICES_BATCH_6_v2.csv` (99 clips, all Aoede).

## Verification (before install)
- Name match vs v2 CSV: **98 present / 99 expected — 0 extra, 0 zero-size.**
- **Only absent file: `r6_47_bilal_p05.mp3` — DELIBERATELY HELD**, not missing:
  Claude has not yet confirmed its one-line v3 patch («فَفَرِحَ النَّبِيُّ» →
  «وَقَالَ النَّبِيُّ…»). It will be recorded + installed separately after his
  one-line OUTBOX confirmation.
- ffprobe: **98/98 valid mp3**, durations 3.08–21.68 s, total 1385.0 s (23.1 min).
- Silence check (ffmpeg volumedetect, mean_volume): **0 silent / 0 near-silent**;
  range −22.2 … −17.8 dB — healthy narration levels.

## Installed — `assets/book_stories/<story>/ar/` (9 each, Bilal 8)
| Story | Clips |
|---|---|
| r4_26_hud | 9 |
| r4_34_garden | 9 |
| r4_35_dhulqarnayn | 9 |
| r5_49_hasan_husayn | 9 |
| r5_52_umm_mihjan | 9 |
| r6_44_abubakr | 9 |
| r6_45_asma | 9 |
| r6_46_uthman | 9 |
| r6_47_bilal | 8 (p05 held — see above) |
| r6_48_guest | 9 |
| r6_51_jabir | 9 |
| **Total** | **98** |

Installed copies re-verified md5-identical to the zip contents. **No activation
done** — the batch-6 data build (story.json / scenes / library `pending`
entries) is still running in parallel. Ready for activation once it lands:
run the real-timings pass over these `ar/` dirs and flip the 11 entries to
`ready` (library 51 → 62), then install Bilal p05 when it arrives.
