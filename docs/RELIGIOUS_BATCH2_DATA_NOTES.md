# Religious Stories — Batch 2: data-stage notes (scenes + story.json)

Built by Muse on 2026-11-28 while Claude reviews the batch-2 texts.
**The recording gate is untouched:** all 10 stories stay `pending` in
library.json (hidden from the child), timings are ESTIMATES, and nothing
is recorded or activated until Claude's «اعتمدت الدفعة» in OUTBOX.

## Story-id alignment (CSV ids are canonical)

The voice files will be recorded from `docs/RELIGIOUS_VOICES_BATCH_2.csv`,
so the data stage follows the CSV ids exactly. Four ids in library.json
were renamed to match (the other six already matched):

| was (library.json) | now (= CSV) |
|---|---|
| `r1_04_nuh` | `r1_04_noah` |
| `r1_27_salih` | `r1_27_saleh` |
| `r2_13_yusuf_1` | `r2_13_yusuf1` |
| `r2_14_yusuf_2` | `r2_14_yusuf2` |

Data-only and fully reversible. The renames were in the working tree when
the batch-1 activation commit (f0947c6c) staged library.json, so they are
already committed there; this note is the record of the change + rationale.
Future Yusuf parts keep the catalog ids (`r2_15_yusuf_3`, `r2_16_yusuf_4`)
until their own batch CSV exists — the same CSV-wins rule will apply then.
A one-paragraph addendum was uploaded to the Drive requests folder as
`FROM_MUSE_BATCH2_ID_NOTE.md` (Drive id 1Ph1vz_CRLDhRDu9mfOclXezegYZMjT2N)
so Claude's review is not blocked.

## Story data (tools/build_batch2.py)

10 story.json files built from the CSV (byte-exact texts; the builder
asserts `" ".join(words) == text` per page, and an independent re-check
against the CSV found **0 mismatches**):

| story | pages | words |
|---|---|---|
| r1_04_noah | title + 8 | 146 |
| r1_24_dawud | title + 7 | 134 |
| r1_27_saleh | title + 8 | 128 |
| r1_41_hummara | title + 7 | 122 |
| r2_13_yusuf1 | title + 7 | 176 |
| r2_14_yusuf2 | title + 9 | 199 |
| r3_22_adam_names | title + 7 | 106 |
| r3_23_adam_tawba | title + 8 | 131 |
| r3_05_ibrahim_star | title + 8 | 136 |
| r4_11_musa_sea | title + 9 | 152 |
| **total** | **88 clips** | **1,430** |

Each story has an original, fully-voweled gentle `endText` moral in the
batch-1 style and an `endArt` scene. Ambiences reuse the existing set
(calm / wind / well).

## Scenes (33 new code-drawn SVG scenes, player ART table)

New helpers: `star5`, `moon`, `ark`, `nestB` (plus reuse of sun/cloud/
hills/palm/camel/sheep/well/man/smallBird/bird/waveBand/sparks/palmHand).

- **Noah:** ark_build, ark_sail, ark_rest
- **Dawud:** dawud_valley, iron_hands
- **Saleh:** hijr_houses, camel_well, camel_meadow (+ shared new_earth)
- **Hummara:** nest_branch, nest_search
- **Yusuf 1:** dream_stars, night_house, stars_duo
- **Yusuf 2:** well_field, green_field, nile_caravan (+ madinah_house, night_house)
- **Adam / names:** paradise, names_light, heaven_light
- **Adam / tawba:** paradise_tree, dua_hands (+ heaven_light, new_earth)
- **Ibrahim:** star_boy, moon_boy, sun_boy, dawn_all
- **Musa:** nile_town, night_walk, distant_dust, sea_shore, musa_staff, sea_path, safe_shore

Religious visual rules hold throughout: NO faces of prophets/companions/
angels — figures only from behind (the shared `man()` helper), silhouettes,
nature and symbols; the sea splits as light-and-water walls with a dry
path; no drowning, no army, no Iblis figure, no idols; gentle, nothing
frightening. No per-scene image files (file budget preserved).

One fix during QA: Hummara p05 (the hadith page) first pointed at the
pilot's `sky` scene, which actually depicts the pilot story's night well
+ dog — thematically wrong under a hadith text. It now uses the neutral
`heaven_light` (light rays over a garden, no figures).

## Verification (2026-11-28)

- Byte-identity vs CSV: 10 stories / 88 pages / 1,430 words — **0 mismatches**.
- `test_story.py` integrity: **21/21 stories pass** (pilot + batch 1 + batch 2).
- Batch harness (real clicks, silent/estimated mode, 844×390 + 1024×768 +
  1366×1024 + portrait): **512/512 checks, 0 page errors** across the 10
  stories (152 + 152 + 152 + 56 per group; Hummara re-run after the p05
  scene fix: 48/48).
- Pilot regression: **93/93**. Library capture: **66/66** — batch-2 stories
  stay hidden (pending), batch-1 stories show as ready.
- Contact sheets of every page eyeballed (1366×1024, cover + all pages +
  end screen): texts complete with full tashkeel, word highlighting works,
  no faces, nothing frightening.

## Known soft spots (not blockers)

- `iron_hands` (Dawud's soft iron) reads as a glowing dome held between
  two palms — warm and gentle, slightly abstract.
- `names_light` is icon-sparse at thumbnail size (sun, moon, star, bird,
  tree, fish in descending light) — clear at full size.

## Still open (unchanged by this data stage)

- Claude's batch-2 review + the 8 [راجع] items in
  docs/RELIGIOUS_REVIEW_BATCH_2.md (texts only — data follows his decision).
- Recording by Instinct (Aoede) after approval, then make_timings.py real
  timings + activation, exactly like batch 1.
