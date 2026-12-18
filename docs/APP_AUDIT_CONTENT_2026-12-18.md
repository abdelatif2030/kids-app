# Content quality and coverage audit (ages 1-8), 2026-12-18

Read-only audit. Nothing was built, run, played or edited. Method: reading the source and data (`lib/curriculum`, `lib/library`, `lib/literacy`,
`lib/journey`, `game_src/learn_games/src`, `assets/content`, `assets/book_stories*`, `lib/coloring`, `lib/progress_report.dart`) and small
read-only Python counts over the JSON/JS data. It builds on the earlier audits in `docs/` (`CONTENT_MASTER_AUDIT.md`, `LEARNING_GAMES_GAPS_2026-12-17.md`,
`LEARN_COVERAGE_MASTER.md`, `LEVELS_REPORT.md`). Numbers taken from those files and NOT recounted here are marked **(prior)**.

What this audit cannot say: whether a real child enjoys or learns from any of it, whether any Arabic is correct to a native teacher (I read it as a
reader, not as a certified reviewer), how it sounds, or what the owner's 60 lesson videos contain (they live in remote `lessons.json`, which is not in
the repo; `assets/videos.json` is empty by owner rule). No competitor app was installed or measured, so nothing below is a statistic about other apps.

## 1. Structure in one paragraph

There are two learning stacks. (A) The **Learning World** (web games in `game_src/learn_games`): ~29 Arabic levels, 19 English, 16 German, 16 French,
19 Italian **(prior)**, the flashcard mode «اتعلّم» (84 sections **(prior)**, about 1,300 English words), 26 phrase scenes in 4 foreign languages, and 9 other
3D games. (B) The **native Flutter side**: journey lands, `lib/literacy` (guided letter lesson, tracing, adaptive plan), `lib/library` vocabulary (107 emoji
words), real-life activities (18), explore-with-parents (10), 152 stories (62 religious + 90 general, `assets/book_stories*`), 17 colouring books, a dashboard.
`gamesForAge()` returns only the Learning World, so (A) is what the child meets first. `lib/curriculum/units.dart` (33 units) is documentation, not wired in.

## 2. Age x subject coverage

Legend: **A** = solid for this age (content exists and is tiered or tagged for it), **B** = present but thin or untiered (the child gets the same thing as a
different age), **C** = nothing a child at this age can really do, **P** = parent-led only (no screen content), **U** = could not be verified from the repo.

| Subject | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Evidence / main gap |
|---|---|---|---|---|---|---|---|---|---|
| Arabic letters (names, sounds, forms) | C | B | B | A | A | A | B | B | Pool: 8 letters at age <=4, 16 at 5, 28 at 6+ (`letters/sim.js poolFor`). Age 1 cannot even be selected (see G1). Flutter lesson is age-agnostic. 7-8 get the same 28 letters plus harakat questions only. Sounds: 15 of 84 syllable clips **(prior)**. |
| Harakat, tanween, shadda, long vowels, sun/moon | C | C | C | C | B | B | C | C | Only fatha/damma/kasra "find the letter with the mark"; no tanween, shadda, madd, hamza, taa marbuta, alef maqsura, al-shamsiyya/qamariyya **(prior, re-confirmed in `levels.js` HARAKAT)**. Nothing for 7-8. |
| Early reading (syllables -> words -> sentences) | C | C | C | B | B | B | C | C | `kSyllableWords` = 10 words; `kReadingItems` = 6 sentences (`letters_data.dart`); Learning World "first letter" level is recognition, not decoding. No graded reader, no timed fluency, nothing for 7-8. |
| Writing / tracing | C | C | C | B | B | B | C | C | Tracing exists (`trace_game`, Flutter `_TraceScreen`); guide is a right-to-left cue only, stroke order is not validated (CLAUDE.md). No joined-letter or word writing. |
| Numbers and counting | C | B | B | A | A | A | B | B | Numbers 0-100 at every age, only tier mix changes (`numbers.js tierCounts`); ages 1-3 share one tier `{A:7,B:1}`. Counting game caps at 3 for age <=4, 20 for 6+. |
| Maths (add, subtract, shapes of numbers, money, clock) | C | C | C | B | B | A | B | B | `counting/sim.js`: add/sub from age 5 (to 10), 6-8 to 20, mul-style items in journey for 7+. Money/clock/time-telling = flashcards only (`n_money`, `n_time`), no game (the earlier audit says "no arithmetic" - that is now stale for the 3D counting game). Nothing for place value, doubles, number bonds, multiplication tables beyond one journey mode. |
| Shapes | C | B | A | A | A | A | B | B | 25 shapes in Arabic levels, sides question, colour+shape; the 3D shape game has 5 shapes x 5 colours **(prior)**. 7-8: no angles/symmetry/3D-faces. |
| Colours | C | B | A | A | A | A | B | B | 34 colours, mixing, things-of-a-colour (10 colours). Violet missing **(prior)**. |
| Animals (names, sounds, homes, foods) | B | B | A | A | A | A | B | B | 117 learn-mode animals, 63 in the feed game, but animal sounds are narrator imitations, 0 recordings **(prior)**; babies 7/15, homes 3/12, parts 2/15 **(prior)**. Learn mode gives age-1 the same animal list as everyone (no tiering). |
| Daily life (routines, home, food, clothes, family, jobs, places) | B | B | A | A | A | A | B | B | Strongest area by volume (30+ levels/sections). Day-order game: 10 steps. Polite words, safety, health exist as flashcards 4-8. Age tagging is missing (G2). |
| Feelings and manners | C | B | A | A | A | A | B | B | Arabic: 12 faces + senses/feelings/manners levels. German/French: 0 feelings words **(prior)**. No "what would you do" scenarios inside the Learning World (journey has them). |
| English | C | B | A | A | A | A | B | B | 19 levels, 1,300+ words, ABC, colours, numbers, phrases; every row has word + slow + sentence clip **(prior)**. No phonics (letter sounds), no reading, no sentence building. |
| German / French / Italian | C | B | B | B | B | B | B | B | Words only, 437 de/fr vs 730 en/it; levels "around/home/city" missing for de/fr **(prior)**. 26 phrase scenes in 4 languages: no age tag. Age 1-2 gets the same flashcards. |
| Quran / deen | C | C | B | B | B | B | B | B | `n_deen` = 16 flashcard words (mosque, prayer, wudu...), no Quran or prayer lesson in the Learning World. Stories: 62 prophet/companion/ethics stories (`assets/book_stories`) with narration. Quran/short-surah/lesson videos may exist in the owner's `lessons.json` (U). No recitation, memorisation, dua or prayer-steps content in the app. |
| Science / nature | C | C | B | B | B | B | B | B | `n_science` 17 words, `n_body` 14, `n_planet` 20, `n_materials` 9, plant/float-sink/nature-walk home activities (4-10), 5 science stories. No experiment-style game, no life cycles/states of matter/habitats questions beyond the "what is it used for" facts. |
| Drawing / colouring | B | B | B | A | A | A | B | B | Free drawing + studio at every age. 17 colouring books: ages 3-5 (b02,b03,b09), 3-6 (b04), 4-6 (b01, b11-b17), 4-7 (b05,b07,b10), 5-8 (b06), 6-8 (b08). Age 1-2: none (and none planned: fine). Ages 7-8: 3 books. 7 of the 17 are letter books but only ا ب ت ث ج ح خ exist (7 of 28 letters); b12-b14 had broken masks at last check (`COLORING_BOOKS.md`). |
| Stories | B | B | A | A | A | A | B | B | 152 stories, **no age field** in either `library.json`: a 1-year-old and an 8-year-old browse the same shelf (filter by category only). 5 learn-mode picture stories, 4 pages each. |
| Parent-led play | A | A | A | B | B | B | C | C | 10 "explore with mum and dad" items for 1-3, 18 real-life activities up to age 9-10. Good, but nothing for 7-8 beyond the activity list. |

Reading the table: ages 3-6 are well served; the weak edges are **1-2** and **7-8**, and the **bridge from letters to reading** at every age.

## 3. Ranked gaps (most damaging first)

**G1. Age 1 is not representable; age 1-2 is effectively age 3 with a smaller tier.** `letters/main.js:515` `_ageKnown()` needs age >= 2, and the in-game
age picker (`main.js:526`) offers only 2,3,4,5,6; `main.js:116` only trusts a saved age 2-6. A 1-year-old therefore sees an age question the child cannot
answer and cannot pick "1". Content: every picture word is tagged age 3-6 (`more_words.json`: 37 at age 3, 65 at 4, 77 at 5, 40 at 6; letters 3/5/6), so
the "words" level at age 1-2 serves age-3 words. Ages <=3 share one tier mix for numbers (`tierCounts`) and one for the levels (`TRI=[7,1,0]`). The only content that
is really for 1-2 is the explore-with-parents list (P) and a few animal-sound flashcards. Honest picture: the app is a 3-6 app with a 1-8 label.

**G2. «اتعلّم» (learn mode) has no age filter.** The CSV `docs/LEARN_NEW_ITEMS.csv` carries ages (e.g. `math` 5-8, `earth` 5-8, `deen` 4-8, `sounds` 1-3), but no
code under `game_src/learn_games/src/learn` or `kit/words.js` reads it (grep: no `ages`/`minAge` use). A 1-year-old can open "زائد / ناقص / قسمة / رسم بياني"
and "دول العالم"; a 7-year-old is offered "أصوات الحيوانات". `assets/content/sections.json` (letters 3-6, harakat 5-6, clock 5-6, body 1-6...) has the right
tags but is not referenced by any code (see G9).

**G3. No path from letters to reading.** 28 letters -> 10 syllable words -> 6 sentences, and the Learning World never asks the child to read a written
word and pick the picture. Typical early-reading ladders (as I know the category; not measured) move: letter+vowel syllables -> 2-3 syllable words ->
decodable sentences -> short texts with questions. Missing for ages 5-8: word reading, sentence reading, comprehension, a graded set of at least dozens of
words/sentences per step. Ages 7-8 have no reading at all.

**G4. Ages 7-8 are "age 6 with harder numbers".** Owner extended the range to 8 on 2026-11-28; only maths (`4-8`), the `TRI` tier weights and the
colouring/story shelves reach them. Missing: harakat/tanween/shadda/madd/hamza/ta marbuta, sun/moon letters, singular/dual/plural, masculine/feminine,
place value, tables, clock and money games, longer texts, Quran/deen beyond flashcards, science beyond flashcards. Many cells in section 2 are "B" only because a
flashcard exists.

**G5. Arabic phonics and the harakat are thin and mostly silent.** 15 of 84 letter+vowel clips exist; bare letter sounds 0 of 28; long-vowel syllables, tanween, hamza 0
**(prior)**. Isolated sounds are deliberately never read by the device voice. `lib/curriculum/units.dart` itself lists "84 items silent today".

**G6. Parent dashboard cannot say anything useful about languages and carries retired labels.**
- All foreign-language levels (EN/DE/FR/IT) copy the English level objects (`english/levels.js`, `{ ...l, id: 'de_..', ... }`), so they report the **same skill ids**
  (`vocab`, `counting`, `colors`, `shapes`) as the Arabic levels. `kSkills` defines `letters_en/de/fr` and `english_vocab`, but no game in `game_src` emits them
  (grep). Result: German, French and Italian progress is invisible and Arabic vs English vocabulary is mixed in one bar.
- No Italian skill exists at all; `adaptive/destinations.dart` notes "no activity for letters_de/fr".
- Recommendation text sends the parent to games by name from `kSkills` (`«جزيرة الألوان»`, `«مدينة الإنجليزية»`, `«قطار القصص»`, `«نادي الذكاء»`...). Only the journey
  lands carry those names; the Learning World levels have other names, so the advice may point to something the child cannot find (U: depends on which home is
  active).
- Wording is always masculine for the child ("يحتاج إلى تدريب", "أتقن", "ويمكنه الآن", "لم يكمل", `progress_report.dart:200,220,221,233`) although `ChildProfile.gender` exists
  and the games already use boy/girl strings (`kit/shell.js:44`).
- `_nextSkill` has one chain (counting -> addition -> subtraction -> multiplication); letters, reading, language, feelings have no "what next".
- No age-expected reference ("what most children of this age do"), no tracked reading level, and `learning_summary` evidence levels (exposure/practice/
  demonstrated) are not shown for Learning-World levels (they report skill events only).

**G7. Several small pools repeat fast.** (prior) sort groups 4 groups / 22 things, where-ball 5 spots, pattern 6 beads, shapes game 5x5, ladders one board, day game 10 steps, topic levels
t_jobs 12 / t_weather 16 pools. Eight rounds per play means the same child meets repeats within 2 sessions.

**G8. Content that is wide but not reached.** 588 new words sit only as flashcards, never asked in a level **(prior)**; DE/FR miss 342 words against EN **(prior)**; many
words have a picture and no question; animal sounds, instruments, vehicles and weather have no real recordings **(prior)**.

**G9. Duplicated, stale or orphaned content.**
- `assets/content/*.json` (11 files, 42 KB, bundled via `pubspec.yaml:91`) is referenced by no source under `lib/`, `game_src/` or `tools/` (grep). It is a duplicate/older
  content model (letters, harakat, clock, calendar, tracing).
- `lib/library/vocab.dart` (107 emoji words) and `lib/curriculum/planned_vocab.dart` (56 planned) versus 1,300+ words in the Learning World: two vocabularies.
- `lib/curriculum/units.dart`: 33 units, ages **1-6 only**, only 14 name any game; many `games:` ids are retired (`letters`, `listen_picture`...). Not used by the dashboard.
- `game_catalog.dart`: only `math` (4-8) reaches 7-8; the other GameInfo entries are 2/3/4-6 and are "no longer offered" (comment in `gamesForAge`). `learning_page.dart:68` still
  shows "هذه اللعبة لأعمار ٣ إلى ٦ سنوات", which contradicts the 1-8 range (it is currently unreachable because `gamesForAge` is never empty).
- Two letter stacks with different registers: Flutter `lib/literacy` uses MSA (تفاحة، طائرة، كرة، "ماذا تحب القطة؟") while the Learning World uses Egyptian (طيارة، كورة، ترابيزة،
  "فين ...؟", voice ar-EG). Same letter, two spellings for the same picture (ط: طائرة / طيارة; ك: كرة / كورة).

**G10. Arabic text issues spotted** (reader's check, not a teacher's review; each needs the owner's/teacher's decision, none changed):
1. **Alef is taught as `أ`** (hamza on alef) in both stacks (`letters_data.dart:66`, `sim.js` `alef`, `kShapeGroups`), and its words are أرنب/أسد/فأر. The plain `ا` is never
   practised (no words with alef in the middle/end: باب، نار), so "letter position" for alef is untestable, and `فأر` teaches a hamza in the middle of a word as the letter alef.
2. **No taa marbuta (ة), alef maqsura (ى), hamza (ء)** as lessons, though the words are full of them (تفاحة، مستشفى، سماء).
3. **`سنة` for "tooth"** (`more_words.json y_tooth`): the displayed `word` is undiacritised and reads "year"; only `wd` (سِنَّة) is right. The picture disambiguates, the
   written word alone does not. Same risk class for any undiacritised ambiguous word shown without a picture.
4. **Thin letters**: ظ, ذ, ض, غ, ث have 1-3 picture words each (Flutter: 2 words for ث ذ ظ غ; web: more_words has ghayn 1, laam 1, dhal 1, haa2 2, zayn 2, thaa 3). Rounds on these repeat the same word.
5. `raa` item uses `thing:'pomegranate'` but its fallback emoji is an apple (`sim.js`): only a fallback, but wrong if the picture fails.
6. Dialect choices that a school-readiness reviewer may flag: ودن/إيد/صحاب/نارجيل (نارجيل is a rare word in Egypt; جوز الهند is the common one), شراب (also "drink"). These are consistent with the
   owner's Egyptian-voice decision, so they are flags, not errors.
7. Register mixing inside one screen family (see G9): child-facing Egyptian vs parent-facing and Flutter-lesson MSA.
8. Gendered wording to the child: games use boy/girl strings, but Flutter lesson messages are masculine imperative ("جرّب حرفاً آخر") and the dashboard text is masculine (G6).
No missing-diacritic or taa-marbuta/haa errors were found by pattern search in `lib`, `game_src` or `assets/content` (searched for common mis-spellings; absence of hits is not proof).

**G11. Hints and feedback.** Good: after one wrong tap ages <=3 get the answer highlighted, after two for older (`test/ages_1_8.test.js`); wrong taps never punish; each right
answer is voiced with the word. Gaps: no "why" feedback for wrong choices (only the answer glows); no spoken explanation for maths errors in the 3D counting game beyond the picture help of the older
journey (prior note); no easier step after repeated misses in the Learning World (the adaptive plan exists only for letters in `lib/literacy/adaptive.dart`); the "fresh memory"
avoids repeats but does not slow down for a struggling child.

**G12. Progression without a clear next step.** Levels are all open at every age ("nothing is ever closed", `levelsFor`), the age only picks the tier mix; there is no "you did levels 1-3, now
try X" except via the adaptive letters plan. For languages nothing says "after 10 animals words, try family". Colouring: letter books stop at ح خ. Stories: no sequence or age order.

**G13. Flat parts of the foreign-language worlds.** English has no letter sounds, reading, grammar or 'I like...' sentence building; German/French/Italian are word-only. The phrase scenes (26 x 4 languages)
have no tiering and no Arabic scenes (e.g. mosque, family visit).

## 4. What a good early-learning app in this category usually includes (from my general knowledge, not measured)

1. A visible level path with a placement/start point and a "next" button. (Rehlaty: map of levels, but a fresh child has no placement and no next-step prompt except letters.)
2. Letters with harakat, tanween, shadda and madd, then syllable and word reading, with stroke-order writing. (Rehlaty: letters + three harakat + tracing cue only.)
3. Short surahs and daily duas with recitation and repeat-after-me, plus prayer/wudu steps. (Rehlaty: stories and flashcards; recitation absent.)
4. Songs and rhymes, especially for 1-3. (Rehlaty: calm music, lullabies in the old video list; no sung learning content found in the repo.)
5. Age-banded content: a separate baby/toddler mode, a pre-school and an early-school mode. (Rehlaty: one world, tier weights.)
6. Parent reports that map to a curriculum with expected ranges. (Rehlaty: skill accuracy and recommendations, no per-language or per-curriculum view.)
No numbers about other apps are given because none were checked.

## 5. Where the parent dashboard shows nothing useful

- Brand-new child or a week with only Learning-World play of a foreign language: language shows as generic `vocab`.
- Reading, harakat, phonics: skills (`phonics`, `reading`, `syllables`, `word_building`) exist, but the Learning World never emits them, so they stay empty unless the Flutter letter lesson is used.
- Stories (152) and colouring (17 books) are not counted as learning evidence (stories are exposure-only by design; colouring has no signal).
- Age 1-2: little to report; the dashboard shows only time and activities.
- Feelings are deliberately not shown on the dashboard (design rule); manners/safety levels record only `listening`/`vocab`-type events.

## 6. Development backlog (ranked)

Effort: S = a day or less, M = a few days, L = a week or more. "Instinct assets" = needs pictures or recordings from the art/voice team; "Text only" = code and data reusing existing pictures.

| # | Item | Why | Effort | Instinct assets? |
|---|---|---|---|---|
| 1 | Let age 1 exist: add `1` to the in-game age picker or skip it when the app passes the age, and make `_ageKnown` accept 1 (`letters/main.js:515-526,116`) | Bug: a 1-year-old gets a picker with no valid answer | S | No |
| 2 | Age-filter «اتعلّم»: read the `ages` column (build step in `tools/learn_new`) into each section/item; hide >age by default, parent toggle "show everything" | Stops 1-3 seeing maths/countries and 6-8 seeing baby sounds | S-M | No |
| 3 | Real baby path (age 1-2): 6-8 curated sections (animal sounds, body, family, polite words, colours, first words, songs) with big pictures, auto-play voice, no wrong answers, parent-led prompts from the existing explore list | Today ages 1-2 are mostly covered by P/flashcards | M | Yes: real animal/vehicle/nature sound recordings, songs/rhymes (Arabic) |
| 4 | Dashboard fix: emit language-specific skills (`english_vocab`, new `vocab_de/fr/it`, `letters_en/de/fr/it` already defined) from `LevelPlay` by `lang`; per-language bar; gender-aware report text (`ChildProfile.gender`); retire game names in `kSkills.game` that the child cannot reach; add "what to do next" chains for letters/reading/languages | G6; makes the report honest | S-M | No |
| 5 | Reading ladder in the Learning World: new levels "read the word", "read the sentence", "pick the picture for the written word", using the existing 247 + 219 picture words, 100+ decodable sentences, graded by letters known (the adaptive plan already knows which) | G3, biggest learning gap | L | Voice for sentences (Instinct) optional; pictures reused |
| 6 | Harakat/tanween/shadda/madd/hamza/taa marbuta/alef maqsura/sun-moon lessons as levels (data + generators like `harakaQ`) | G4, G5 | M | Yes: ~70+ syllable and rule clips (the 84-clip phonics gap is in the voice backlog) |
| 7 | Ages 7-8 tier: place value, tables, doubles/bonds, clock reading (hour/half/quarter), money games, longer texts with 3 comprehension questions, Arabic grammar basics (singular/dual/plural, masculine/feminine), 5-8 deen and science question levels | G4 | L | Mostly text; clock/money pictures are code-drawable |
| 8 | Quran/deen lessons: prayer steps, wudu steps, five pillars, 5-8 short surahs (listen + repeat + order the verses), duas of the day; needs scholarly review | G: only 16 flashcards today | M-L | Yes: a reciter's recordings (or the owner's), plus owner/teacher review |
| 9 | Science levels: states of matter, life cycles (frog, butterfly, plant), habitats, senses, simple experiments with parent steps, reuse `TOPIC_USE` facts | science is flashcards only | M | Some pictures (cycle diagrams) |
| 10 | Age tags for stories (`library.json` `ageMin/ageMax`) and a default age filter; sequence "next story" | 152 stories with no age | S | No (owner assigns ages) |
| 11 | Retire or wire the orphans: delete or consume `assets/content`; decide between `lib/library/vocab` and the Learning World vocabulary; refresh `units.dart` to 1-8 and link games that exist (or remove it) | G9 (duplication) | S-M | No |
| 12 | Decide Arabic register policy (Egyptian everywhere child-facing, or MSA for the school-style lessons) and unify spelling of the same picture word across both stacks; alef policy (teach both ا and أ); add ة/ى examples | G9/G10 | S + owner decision | No |
| 13 | Enlarge small pools: sort groups, ball positions, pattern beads, shapes, ladders boards, treasure marks, day steps (add times of day, weekdays, seasons, life cycles) | G7 | M | Few new pictures; many reuse existing |
| 14 | Learning-World adaptive step (easier question after 2 misses, spaced review of missed items) extended from letters to numbers and vocab | G11/G12 | M | No |
| 15 | More letter colouring books (the other 21 letters) + fix b12-b14 masks; 2 more books for ages 7-8 | colouring covers 7/28 letters | L (factory work) | Yes: book factory output |
| 16 | German/French/Italian: feelings, home, city, around levels; sentence-building level; letter sounds for English | G13 | M-L | Voice for new lines |
| 17 | Short human-readable "age 1-8 content matrix" test: for each age and subject the build fails when the number of tagged items is zero (guards against regression of this table) | Prevents silent gaps | S | No |

## 7. What is genuinely good (so it is not lost)

- Fresh-memory rounds (new items first, no repeats until the child has seen everything).
- Hint after one wrong tap for ages <=3; wrong taps never punish; the right answer is spoken in a full sentence with the word.
- 5 languages with the same pictures, recorded word + slow + sentence clips **(prior, not re-listened)**.
- 152 stories with narration, 26 phrase scenes, 18 home activities with safety notes, 10 parent-led play items for 1-3.
- Sensible safety rules around feelings (no diagnosis, never on the dashboard).

## 8. Limits of this audit

- Counts of levels/words/sections/clips marked **(prior)** come from the earlier audits; I did not re-run those scripts.
- I did not check pictures, audio files or the owner's remote `lessons.json`, nor run any test, game or build.
- Arabic checks are by reading and pattern search only, not by a qualified reviewer; the diacritised `wd`/`thed` fields were not read item by item.
- Whether the child home opens the Learning World, the journey lands or both at a given age depends on UI wiring I only sampled.
