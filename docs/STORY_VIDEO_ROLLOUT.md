# Story Book — New Video Format Rollout

Owner approved the new video format on 2026-11-28 after watching the rebuilt
ant story (r1_01_ant, the reference implementation): `?video=1` presentation
mode (large text, controls hidden) + narration-matched `beats` in story.json
(illustration swaps at the spoken word) + MP4 rendered by
`game_src/book_stories/tools/render_video.mjs` at 1280×720.

This log tracks the rollout to every other `ready` story: beats authored →
`test_story.py` integrity → audio harness (`book_capture_audio.mjs`, 2 sizes)
→ MP4 rendered → uploaded to Drive folder «فيديوهات الحكايات — الشكل الجديد»
(id `1O-4E1f_spEcONHe2VDLdoks7F0sGkuGO`, inside «جسر التسليمات — رحلتي»).

Rules kept throughout: story text / words / timings / audio are byte-exact
from the approved CSVs (verified against git HEAD for every story — only
`beats` added, plus `page.art` aligned to `beats[0].art` where a page's
opening scene changed). Book rules: no faces of prophets/companions/angels;
figures from behind/silhouette only; pages carrying a saying of the Prophet ﷺ
keep a calm light/nature scene.

## Wave 1 — batch-1 stories + pilot (8/8 done)

QA: test_story integrity 8/8 OK · audio harness 704/704 checks, 0 page errors.
Beat timing visually verified on r1_02_hoopoe p04 (scene swaps to
egypt_palace exactly at «وَلَهَا عَرْشٌ عَظِيمٌ») and s01_thirsty_dog p06
(well → shoe at «وَمَلَأَ حِذَاءَهُ بِالْمَاءِ»).

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r1_02_hoopoe | 11 | 3 | 1ouAnHiG7u5w_YU3Wt8-0hBZcMvFVHixR |
| r1_03_yunus | 12 | 4 | 1jkrwtOjR2F20LTZMgoldA1pp6sWzG0tr |
| r1_04_noah | 11 | 3 | 1p_YUpXb6-gKUTK6p-d5BxUiJ8ZV7aY6o |
| r1_24_dawud | 9 | 2 | 1_WQGe329EaY2238FLjNZb29L6VFjNoV- |
| r1_27_saleh | 9 | 1 | 17c9GFsfJelvHxKRGbyeuvWvYLGDUru16 |
| r1_29_elephant | 9 | 1 | 1MkFUHwV7JFifFFKDgjKd6OVT_K6S8hRc |
| r1_41_hummara | 7 | 0 | 11Bg9MgzuHK-G2-XND0rUqMHlUsnjvVt5 |
| s01_thirsty_dog | 9 | 1 | 1lMn2eAwJVBmesndW2sJBsYjrhiRIpHZK |

## Wave 2 — Yusuf ×4 + Adam/Ibrahim ×6 (9/10 uploaded; hajar rendering)

QA: test_story integrity 10/10 OK · audio harness 900/900 checks, 0 page errors.
Note: r3_06_ibrahim_fire and r3_08_hajar_zamzam renders repeatedly hit
Chromium screenshot protocol timeouts under extreme shared-machine load
(load avg 30–60 from parallel workstreams) — transient infra failures,
retried until clean; the other 8 rendered first try or after one retry.

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r2_13_yusuf1 | 8 | 1 | 1SvllPc5EzWRsQ08H4pH5tNEgJbhUD9Ra |
| r2_14_yusuf2 | 10 | 1 | 1lQliuxgqugE8vZsLiiEXGrF6W_ceEYO_ |
| r2_15_yusuf3 | 11 | 2 | 1NYrRCWSRCQmd2kRUrQ6P3hrESzIwroek |
| r2_16_yusuf4 | 10 | 1 | 1-vSD7RcJAHyaVi76bUzRmP24dDLTywry |
| r3_22_adam_names | 7 | 0 | 1GZ1ta037uVUxGBjDvVtuLBldZNFlsmFf |
| r3_23_adam_tawba | 8 | 0 | 1R0i6b2Y7-GfUArWymVIVHDBwV1m82Ojm |
| r3_05_ibrahim_star | 8 | 0 | 1xgb0HHtlFU_MLq3t-xkbra6_N5EwRqDF |
| r3_06_ibrahim_fire | 8 | 0 | 1R3nCgiXCqB3Xnp5FR_CDvUm_aNahldpo |
| r3_07_ibrahim_kaaba | 8 | 1 | 12uKJZH2tHKPo2mvmP_w_T8ex-Q-hABhz |
| r3_08_hajar_zamzam | 9 | 1 | — |

## Wave 3 — Musa/cave/Luqman + section-5 stories (beats + QA done, rendering)

QA: test_story integrity 10/10 OK · audio harness (waves 3+4 combined)
2008/2008 checks, 0 page errors.

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r4_11_musa_sea | 10 | 1 | — |
| r4_12_musa_shuayb | 8 | 0 | — |
| r4_30_ashab_alkahf | 8 | 0 | — |
| r4_31_luqman | 8 | 0 | — |
| r4_32_two_gardens | 8 | 0 | — |
| r5_37_three_in_cave | 8 | 0 | — |
| r5_38_thorn | 8 | 0 | — |
| r5_39_blind_bald_leper | 11 | 1 | — |
| r5_40_forgiver | 7 | 0 | — |
| r5_50_cloud | 7 | 0 | — |

## Wave 4 — companions + adab stories (beats + QA done, rendering)

QA: test_story integrity 12/12 OK · audio harness (waves 3+4 combined)
2008/2008 checks, 0 page errors.

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r6_42_anas | 9 | 1 | — |
| r6_43_ibn_abbas | 8 | 0 | — |
| r7_53_wudu | 10 | 1 | — |
| r7_54_prayer | 8 | 0 | — |
| r7_55_fasting | 8 | 0 | — |
| r7_62_adhkar | 8 | 0 | — |
| r7_63_quran | 8 | 0 | — |
| r7_64_sadaqa | 8 | 0 | — |
| r8_56_basmala | 7 | 0 | — |
| r8_57_salam | 8 | 0 | — |
| r8_58_honesty | 8 | 1 | — |
| r8_59_parents | 8 | 0 | — |

## Notes

- Many pages keep a single beat at word 0 on purpose: their per-page art was
  already authored narration-matched when the stories were built, and the
  narration never changes subject mid-page. Beats were not forced.
- Skipped (still `pending` in library.json — waiting for activation):
  batch-5 stories r2_10_musa_baby, r2_17_ayyub, r2_18_yaqub, r2_19_maryam,
  r2_21_zakariya, r3_09_fidaa, r4_20_maida, r4_25_bilqis, r8_60_nadhafa,
  r8_61_sharing. 11 further catalog entries have no story built yet.
- غير مؤكد: all QA is headless; the owner's viewing is the final judge.
  Videos are landscape 1280×720 only (portrait is verified for the in-app
  book player, not for video).
