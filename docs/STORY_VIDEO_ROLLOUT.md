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

## Wave 2 — Yusuf ×4 + Adam/Ibrahim ×6 (10/10 done)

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
| r3_08_hajar_zamzam | 9 | 1 | 14KJmPrFTCicdL7e_8ZUz9HaSs6PAxQUi |

## Wave 3 — Musa/cave/Luqman + section-5 stories (beats + QA done, rendering)

QA: test_story integrity 10/10 OK · audio harness (waves 3+4 combined)
2008/2008 checks, 0 page errors.

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r4_11_musa_sea | 10 | 1 | 1pSUZ8gbmCZSYVi2Y2k5wQTzShmv4Y8Qc |
| r4_12_musa_shuayb | 8 | 0 | 1Vo68tXMbqu_aCdLOPDY1shoTxDHEsLRF |
| r4_30_ashab_alkahf | 8 | 0 | 1se1LoYFR277zy69WL5u_aMCcSgoJwaG_ |
| r4_31_luqman | 8 | 0 | 1g1rzVgptHxvh6wueQ-dI9EisMynOt7t3 |
| r4_32_two_gardens | 8 | 0 | 1dGoxezrTV1zCiTzYVBGd_bam2UCcoetV |
| r5_37_three_in_cave | 8 | 0 | 1tCnOpLhPDv14SxLzi3EHzNIlDtI8rWdJ |
| r5_38_thorn | 8 | 0 | 1E6P7tLU-PhRU7_CDabEb-MGCc52HzcwC |
| r5_39_blind_bald_leper | 11 | 1 | 1E-x35ngdKWEaeLaNbOTZ53re-X2sBkS5 |
| r5_40_forgiver | 7 | 0 | 1qBMxrFGqwaBP5bXLfeGwhG9LXFhi42l_ |
| r5_50_cloud | 7 | 0 | 1Wavzuov0cbgX6046A0P-6YKKmMtKOK7M |

## Wave 4 — companions + adab stories (beats + QA done, rendering)

QA: test_story integrity 12/12 OK · audio harness (waves 3+4 combined)
2008/2008 checks, 0 page errors.

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r6_42_anas | 9 | 1 | 1WzD5IhBrv9JLSmz7SHqEmzEP4DKB6AQn |
| r6_43_ibn_abbas | 8 | 0 | 1EVbzyKn_okHgoohu-xuZqnuhwFJRc53I |
| r6_47_bilal | 9 | 1 | 1EUw49qIvjWHCc5Ne24KTH2uWdQjQ2vKq |
| r7_53_wudu | 10 | 1 | 1IBeWURTau03Atk60Zgah_t6blt_Ow4hN |
| r7_54_prayer | 8 | 0 | 1vkIu2RG9Jk7EijKn2Cfaj4J7ixlTHBCH |
| r7_55_fasting | 8 | 0 | 1mdoqHYnNyDNYB1T-TDynHhAV85Brt16h |
| r7_62_adhkar | 8 | 0 | 1nB0ZikDCxUhbRZo6SWnOQew6HTkOZ_Q5 |
| r7_63_quran | 8 | 0 | 1hbKDDbkzt2pyNg5RrCM1Oy7MxD4vW3JS |
| r7_64_sadaqa | 8 | 0 | 17oDquPa9G6IJN7_jo9w-miwY0OvxWxH4 |
| r8_56_basmala | 7 | 0 | 10qGDKRm4ddKKYnqwG6fQmPmuJ5YJHBWm |
| r8_57_salam | 8 | 0 | 1DwNSAUKWY7YWNP3cfzLqy2gRrAs66dPD |
| r8_58_honesty | 8 | 1 | 1qyYnm5TAmCCXVfeqnXHDHxypBbgMM137 |
| r8_59_parents | 8 | 0 | 1jqc-tmyrZJ0B8f0sbUbo7e6DB4YQu_y9 |

## Wave 5 — batch-5 stories (beats + integrity QA done, rendering)

Owner confirmed 2026-11-28/29: every ready story gets a video — batches 5+6
are in scope. Beats authored 2026-11-29 (commit 2251cc28): 80 beats,
4 multi-beat pages (r2_10 p02 God's promise → heaven_light at «وَوَعَدَهَا»,
p06 the sister following the box → ship_sea; r2_18 p01 Yaqub praying →
dua_hands; r4_20 p05 the table descending → iftar_table). All other pages
keep a single beat at word 0 on their authored art — narration does not
change subject mid-page; beats were not forced. QA: test_story integrity
20/20 OK (waves 5+6 combined); every story.json verified byte-identical to
git HEAD except the added `beats` (0 differing). Audio harness: r2_10
1366×1024 done clean; at 844×390 one flag — p07 mp3 served check failed
(«undefined», likely load-related; re-run pending) — then the harness died
on a navigation timeout under extreme machine load; remaining stories'
harness runs are being re-done per story as load allows.

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r2_10_musa_baby | 10 | 2 | 1udzX5yH9lTbaSeO0DSREVgdLd6gUf2TB |
| r2_17_ayyub | 8 | 0 | 1B4CN4VJLFWjV9Eqtf9PQAbtqNRaCbBk5 |
| r2_18_yaqub | 8 | 1 | 1Oz638eU4tPDHBEQDivM8qUagAF-L-0db |
| r2_19_maryam | 8 | 0 | 1oPArKuqtQSlOfsDYAYnIQBl6QhqNXQh4 |
| r2_21_zakariya | 7 | 0 | 19d0dxnjKI6DH4_dtusaMNdr0LLRbiD7E |
| r3_09_fidaa | 8 | 0 | 1IVOE-v7SvFpUy4QiczIlJdogORureN-t |
| r4_20_maida | 8 | 1 | 1o9QpHI_vH8ArnshH6XEa_xDTUss9A6nk |
| r4_25_bilqis | 8 | 0 | 1SFSyRZx9BpE7-RoiEGBKQhAPN5JWArlx |
| r8_60_nadhafa | 7 | 0 | 12cabak6Zj1CQIlD4AiFjDeNS80R4tTqL |
| r8_61_sharing | 8 | 0 | 13K9YC7oVC2SgQjDV2RdW80-5HT75AfeX |

## Wave 6 — batch-6 stories (beats + integrity QA done, rendering)

Beats authored 2026-11-29 (commit 2251cc28): 88 beats, 2 multi-beat pages
(r4_26 p06 Hud saved after the wind → prophet_back_valley; r6_51 p05 the
Prophet ﷺ calls all the trench people → trench_city). Sensitive pages kept
calm/single-beat per the book rules (r5_49 p05 stays `sky`; hadith pages in
r8_60/r8_61 keep their authored scenes).

| Story | Beats | Multi-beat pages | Video Drive id |
|---|---|---|---|
| r4_26_hud | 9 | 1 | 19JWkpSG0cgtXtSrHIv_YDvkPOcgxpRll |
| r4_34_garden | 8 | 0 | 1O_lrdvo_qyII4JtUby_UM2400DLuPN0h |
| r4_35_dhulqarnayn | 8 | 0 | 1aG9Bd_ihj8VlgxvDKOwzkQK6rmTiUYYO |
| r5_49_hasan_husayn | 8 | 0 | 18YB_OUotp10OiU38Pok8Uyp10QNOiG2O |
| r5_52_umm_mihjan | 8 | 0 | 1xcN4qvNyu17-3zhjNVT-pYQbhVSeMwRh |
| r6_44_abubakr | 8 | 0 | 1gVnK5DmOcr-kUihEn3l9Guq-OQccIuXl |
| r6_45_asma | 8 | 0 | 1TFlM97Ug-V_hl1DLzVyFWO37RMvv8RB7 |
| r6_46_uthman | 8 | 0 | 187atU6zmm-YI4f6L5xAE2EVMakKkBoFj |
| r6_48_guest | 8 | 0 | 1QfnRjV0bQsQ1ZT9CiXbr872rxxevEIq0 |
| r6_51_jabir | 9 | 1 | 1RFYmO5Z9e0UgY3BsBlI_hzXexX0y9hag |

## Notes

- Many pages keep a single beat at word 0 on purpose: their per-page art was
  already authored narration-matched when the stories were built, and the
  narration never changes subject mid-page. Beats were not forced.
- r6_47_bilal («بلال والأذان») was activated later (library reached 62/62,
  commit ce2dbe7e) and joined wave 4 per the standing rule: beats authored
  (9 beats, 1 multi-beat page — p07 teaching → minaret_dawn at «وَصَعِدَ
  بِلَالٌ»), test_story integrity OK, audio harness 90/90 checks, 0 page
  errors. Its video renders with the wave-4 sweep.
- The batch-5 and batch-6 stories flagged here on 2026-11-28 were confirmed
  by the owner and are now waves 5 and 6 above (beats + integrity QA done
  2026-11-29, rendering). Target is all 62 stories with a finished video in
  the Drive subfolder, including r1_01_ant (the reference implementation —
  rendered and uploaded 2026-11-29, Drive id 1T33VWVMEcYw4Hi2AvPRUoa7uH6g1Vo80,
  so the set is complete in one place).
- غير مؤكد: all QA is headless; the owner's viewing is the final judge.
  Videos are landscape 1280×720 only (portrait is verified for the in-app
  book player, not for video).
