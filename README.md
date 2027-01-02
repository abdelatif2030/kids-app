# رحلتي (Rehlaty) — Arabic-first kids learning app

> الملخص بالعربي: «رحلتي» مدرسة صغيرة في البيت للأطفال من ١ إلى ٨ سنوات، بالعربية أولاً، بدون إعلانات ولا تتبع ولا روابط خارجية. الأب/الأم يدخل عمر الطفل والتطبيق يعرض محتوى مناسبًا تمت مراجعته يدويًا: دروس، ألعاب تعليمية، ألعاب تسلية، حروف، قصص، تلوين، رسم، ومنطقة للأهل بكلمة سر. هذا الملف يحفظ كل ما عملناه من البداية حتى **2026-12-24**، وما هو شغّال، وما لم يُتحقق منه، وما ينقص.

Flutter (Android first, web demo on Cloudflare Pages, iOS prepared but never built). **Ages 1–8** (owner decision 2026-11-28; ages 9–12 content from earlier versions is kept but not offered).
Child data stays on the device and is erased with the child. No ads, no analytics SDK, no external links in the child area, no YouTube (owner decision 2026-11-06: the only videos are the owner's own lesson videos streamed from his own storage).

- **Live demo:** https://demo-site-e3g.pages.dev (Cloudflare Pages project `demo-site`; pushing the built web output to git branch `demo-site` deploys it).
- **Repository:** https://github.com/abdelatif2030/kids-app.git, working branch `feature/rehlaty`.
- Honest status: "built" means code + tests exist. **Nothing has been tested on a real phone or tablet, and no sound has been heard by a person on a device.** What is verified is described per item below.

---

## 0. WHERE WE ARE (live log, update after every finished item; last update 2026-12-28)

### ⏰ Remind the owner (postponed by the owner on 2026-12-28; needed before the stores)
- [ ] Publisher name, support e-mail and country (empty in `lib/legal/terms_screen.dart`).
- [ ] The two store accounts: Google Play and Apple.
- [ ] The empty «القرآن» and «الأغاني» tiles: record videos, or remove the tiles?
- [ ] A test on a real phone (an APK can be built for it).

### 2027-01-02 (evening): what worked, and how it was checked

Checked on this computer (headless Chrome at phone sizes, unit tests). **Not yet tested on the live site or a real phone** unless said.

- **Picture level cards in 52 games.** One table: `assets/games/levelart.js`; pictures in `assets/games/<game>/levels/<n>.webp`; test `test/level_cards_test.dart`.
  How to add a game: pictures of its levels, a `pubspec.yaml` line, one row in `GAMES`, `data-game` on its `index.html`.
- **The web app never loads a game's `index.html`.** Shared scripts must also be started in `lib/games/web_games/web_game_view_web.dart`, or they work in a local preview and the child never sees them (this is why v102 and v103 showed no cards).
- **The site's security policy blocks inline scripts** (`web/_headers`); test `test/game_pages_csp_test.dart`.
- **Result, menu and shop cards fit a sideways phone** without dragging (`fitCards` in `assets/games/shared_controls.js`).
- **Back arrows point left** in the app (`textDirection: TextDirection.ltr` on the icon).
- **Fizzo:** three hearts instead of one bump, stages 1.5 times longer, gentler speed (`game_src/fizz_runner`, its tests pass).
- **Hungry frog:** ponds 10-12 could not start; fixed.
- **Game leaving by itself on iPhone:** graphics memory is freed when a game closes, and an edge swipe no longer goes back (`web/nozoom.js`). The cause was inferred, not reproduced: confirm on the iPhone.

### 2027-01-02: weak-games round, queue finished, NOT published yet
- **Done and committed:** every game ticked in `docs/WEAK_GAMES_ROUND_2027-01-01.md`, with a `docs/REVIEW_<game>.md` each.
- **Not fully to the owner's rule:** several of the later games were upgraded from the same few «six prompts» films, not 6-7 videos of their own idea; level length (about 3 minutes) was not timed.
- **Checked:** game tests and headless screenshots. Not checked: a real phone, frame rate, sound by ear.
- **Next:** publish once (deploy with the v89 voices), then check live. Ask the owner first.

### Done on 2026-12-28

- Creative studio: all seven activities work with sound; 63 recordings installed (22 Arabic Leda, 41 English Aoede).
- Lesson cards: the cover fills the card, the name is centred in a small strip.
- 53 new drawing covers (4 of them fixed afterwards), in `posters3/` and `posters4/` on the lessons storage; `posters2/` kept.
- «Stop and erase the online copy» no longer deletes children on the other phones; the PIN page has «نسيت الرمز؟».
- Dictionary cards show Arabic under their own sentence; finished-drawing and studio screens fit a sideways phone.

Game polish (code only, levels and rules unchanged): honey farm (paths, house, pond, palms, bees, walking farmer, next-step arrow), winter camp (painted forest and frozen lake, footprints, hares, flying logs, next-step arrow), bakery yard (grass, flowers, pebbles, floor planks), marble dozer (arena turned to fill a sideways phone), temple army (closer camera, greenery around the temple).

Later the same day:
- Painted backdrops for ten games, hop world views and hot spring valley; the quarry poster bug fixed (v50).
- Drawing page on a sideways phone: level tabs in the top bar, two whole rows of cards.
- Cloud dash has an animated child hero (KayKit Adventurers, CC0; shrunk with `tools/prune_glb.py`); better rescuers and archers in the lane shooters; ball scoop and ice dragon layout fixes.
- Plan for all games (free now, and with a paid tool later): `docs/GAMES_PRO_PLAN_2026-12-28.md`. Cloudflare image quota for the day is used up.

French ranked voices are complete: 5,243 of 5,243 (273 corrected clips from the partner, 2026-12-29).

After v59 (v60): bigger touch targets (air race, moto race, the learning home), a darker backdrop for the jungle relic album, textured ground and round sand patches in the dinosaur game, carved stone wall tops in the temple game. All 67 fun games were played automatically for 35 s each with no script errors.
v61: original pictures for Hop World, Sky Jumper, the hockey rink and the street football cover (the old ones looked like other brands, docs/GAME_AUDIT.md); French ranked word clips 0047-0319 re-recorded by Instinct; game quality standard and a 15-game audit in docs.

v62: the painted title pictures now show in the games that were hiding them (assets/games/menubg.js); bigger on-screen text in the race, bakery, golden tail and cloud games; clearer sea enemies, carnival karts, locked courses, swim map, level-complete title and counting cards.

v63: better menus on small phones (motorbike race, reef fort, beach cars, bakery), the locked-track message no longer covers the carnival title, and KayKit is listed in the credits screen.

v64: titles that were hidden on small phones in five games now show, and the reef fort, motorbike race and summit race menus fit on tablets.

v65: round names in the two sky race games (Zoomi, Karkoz) show in English when the language is English; Arabic is unchanged.
v66: letters levels page uses the whole width on a sideways phone; hungry frog bite effects; voices in hungry frog, fox family and pumpkin pie (only the recorded lines that fit, the rest silent; not yet checked by ear); locked track names readable in the carnival race.
v67: the foreign word on the learning world cards is bigger and easier to read on a small phone.
v68: the game name on the finished-game card of the learning games is purple and easy to read (it was white on a light card).

v69: 106 new recordings in the learning world (mostly Chinese); 70 missing German, French and Italian dictionary sentences; 30 fun games stop shaking the screen when the device asks for reduced motion; fuller backgrounds in Fox Family and Fizz Runner; Hop World shows one windmill, not two.
v70: closing a game now frees its memory and graphics context, so a phone browser should not reload the app when going back after several games (not yet checked on a real phone).
v71: a new look on the first airplane course (mountains, moving sea, golden sunset, 3D jet, suspension bridge); colouring book covers fit the screen; more memory leaks closed (learning games, girls games, one dinosaur timer).
v72: seventeen 3D games look richer (sky, ground and light), and most of them now have different landmarks on every level.
v73: air race has 15 courses (six new Egyptian places), each with its own scenery, eroded mountains, reflections in the water, a closer camera and altitude; the child picks one of seven planes. Levels of the other improved 3D games each have their own time of day. New spoken lines for places and planes are waiting for recordings (silent until then).
v74: air race menu: the plane choice is its own screen behind «طيارتي», so the list of courses has its room again (the v73 picker squeezed it to one row).
v75: air race has Egyptian voice lines for its 15 places and 7 planes (from Instinct). Happy farm (8), samurai (9) and golden tail (6): every level now has its own ground, floor or yard, buildings or wood and trees, not only a different light.
v76: air race is much lighter on phones (the owner found it slow). Temple army, nutmeg rush, ocean defense, rhythm, splash race, barrel knights and ball scoop: every level now has its own floor, pitch, lane, disc, water or road.
v77: two new games (Nile boat race, snow train) with twelve levels each; a real keeper and crowd in the football game; more varied dune, mud-trail and fizz streets; «Forgot the PIN?» now waits 24 hours before a new PIN; hot-spring marker moved inside its delivery range; the platform game uses its own star chest, palm trunk, date and temple gate.
v78: penalty kick like the reference film (low camera, tall stand, score and clock); the desert canyon boat river with clear green water; fixed grandstands lying over the road and the camera going into scenery after a crash; Saint Catherine and air-race level lists readable on a phone.
v79: dune water crossings, neon night street, farm camera behind the harvester, corniche lights in the moto race, wooden treasure cart in ball scoop.
v80: fizz runner hero rebuilt like the film (bending arms and legs) and the old sand town; volcano road in the motorbike race; 14 mud trails; four race boats and 16 rivers; snow train blank line fixed.
v81: «بيم وبي وبو» cartoon series (9 episodes) on a shelf of series covers; night market delivery ride and a temple treasure cart in the fizz runner; true-to-life cars and richer houses there. English name under every Arabic stage name, as big as the Arabic, in every game (game_src/cozy_kit/add_names.mjs, run by each package build).
v82: honey farm, Cleopatra hot spring, Mars farm and Saint Catherine camp rebuilt in 3D with animated children (game_src/cozy_kit/diorama.js, people3d.js); 12 hot-spring places; snow train lines longer, sheep and goats cross the rails and the camera swings to show them; mud trails twice as long with jumps, checkpoints, bridges, villages and balloons; readable stage screens and Arabic+English stage names.
v83: road, motorbike, rain circuit and highway racing with wet mirror roads and 3D cars; castaway raft, gem quarry, sky jumper and sky ace rebuilt in 3D; every 3D game is listed for the web (six would have opened blank; test/web_skin_test.dart caught it)
v84: sky jumper remade: a cartoon boy or girl instead of the green creature, 36 levels with three stars in nine skies (each with its own 3D place), level map, sparks and fireworks, new card; dino grow hints wait for the level name
v85: weak games improved: oasis dragon has a real dragon, ice crystal walls, temples, snow and an animated child; wahawy night has children in galabeyas with ramadan lanterns; kunafa tray has egyptian sweets; viking sling shows the whole fort upright and the boss picture is cut out; nile studio fills an upright phone; fashion queen title no longer overlaps.
v86: fox family rebuilt: a real 3D fox that runs and leaps on four legs with her cubs, twelve places of Egypt; deep sea fish rebuilt like the real eat-and-grow games (food ladder, feast meter, jumps over the surface, eight Egyptian seas); marble dozer rebuilt as a 3D quarry with a tracked bulldozer and tipper trucks; sky capy islands with real depth; temple army's little army is visible; trick or treat children drawn bigger; readability fixes (baby and pet buttons, summit hint, sideways cards).
v87: new game «كورة على النيل» (Nile Roll, docs/NILE_ROLL.md): a ball on a high road through twelve places of Egypt (rails, ramps, barrels, hammers, water slides, checkpoints, ball looks); it also carries v86, whose publish stopped on test/web_skin_test.dart because the rebuilt marble dozer was not yet listed for the web (fixed here).
v88: creator tycoon has a real 3D office (a boy or girl typing, monitors showing what was made, the boss walking in, a room that changes with each promotion).
v89: new recordings from Instinct installed on the media storage: the 1,858 everyday sentences re-recorded in six languages (old copies kept on D:/dev-work/voice_backup_before_2027-01-01) and 2,953 English dictionary words and phrases (one broken file, "Can I go to the beach?", to be asked again). All 4,811 downloaded and compared with the delivery; not listened to.

**Where work stopped (2026-12-30), start here:** the owner asked to publish v87 and then stop. Next, when asked to continue: check the new game and marble dozer on a real phone and listen to their sound (not done); keep going through the weak games against reference videos (second passes on all); render checks left from v81 (level names, cartoon covers, Bim Bi Bo playback both orientations, fizz night market and temple); Instinct deliveries (dictionary chunks, episode 10, quiet audio in episode 8). Store blockers still waiting for the owner: publisher name, support e-mail, country, Play and Apple accounts, the empty «القرآن»/«الأغاني» tiles, a real-phone test. The owner should also roll the Cloudflare token he pasted in chat once.
twelve places of Egypt (Delta fields to Cairo nights) with their own landmarks and a fly-over,
toktok and donkey cart, painted river boats, butterflies/snow/fireflies, hearts and stars.


After v57 (v58-v59): stone paths in the hot spring and sea life around the castaway raft; phone-screen fixes found by a scan of all games: goal line in fox family, locks over track names in carnival race, the level screen of coastal drive, big trees in ball scoop, and messages that now wrap instead of being cut off (24 games).

After v56: 4,980 French recordings for the ranked word lists (clips 0048-0310 of the delivery do not fit their words and are asked for again); Happy Farm got meadow flowers and hay bales; the pin puzzle got a candy garden beside the cabinet and its hint no longer covers the jar.

After v55 (v55-v56, weak-games rounds): Ice Dragon got snow mountains, pines and drifting ice; the princess world's hidden rooms got painted backdrops; Mars Farm can no longer be dragged off the screen; Ocean Defense is calmer to look at; Dino Grow, Space Store and Winter Camp have richer ground and scenery. Checked on a computer only, not on a real phone.

After v54:
- Ice dragon: snow mountains on ice floes with pines and drifting ice. Princess world: each hidden room now has a painted place behind it.
- A robot played all 67 fun games (taps, swipes, keys): no errors.

After v53:
- Day game: bigger cards on a sideways phone. Hop world: hero clear of the buttons, water in the pits. Temple guards: gate numbers no longer covered, palms. Slingshot: richer ground.
- Audit: the ten learning games reach the end card at every age 2-8 (report: `docs/AUDIT_2026-12-28.md`).

After v52 (full audit of videos and levels):
- Italian and German word cards show their own language (they showed English words). Word cards no longer hide behind each other.
- Hungry frog is clearer. Rescue squad and archers have a sky, clouds, palms, fields and a city on the river banks.
- Audit: 748 video files decode from start to end; all 146 levels of the learning world finish. Two Chinese number levels wait for recordings.

Evening batch (published in v52):
- Course races: full characters with running legs, planets and islands, burning rocks. Lane shooters: the Nile under the bridges. Fizz runner: hero with cape, pavements, whole hero on screen. Viking sling and Capy: painted scenery. Temple guards: carved walls.
- Sideways-phone layout: Mars farm lists, winter camp view, pearl divers.
- Pictures that showed as framed squares were cut out, rounded or removed (ice rink, card battle, pearl divers).

### Done on 2026-12-25 (night and morning)
- **Voices:** two batches from Instinct installed (4965 + 145 clips). New clips are **streamed** from the media storage, not bundled (size rule): their ids are in `tools/game_voice/remote.json` and `_remote` in the manifest. Texts still waiting for a recording are in `tools/game_voice/pending.json`; they stay **silent** (the learning games' device-voice fallback is now ignored by the app). Priority list for Instinct: `ranked/batch_000b.csv` in Drive.
- **Learning games:** new play types (missing letter, picture memory, listen and pick), a review game for what the child missed, three stages in eight games.
- **Dictionary:** search fixed and checked with 316 everyday words in all languages (11 750 queries), 97 text corrections, rebuilt imported dictionary (16 835 entries) on the storage.
- **Proofreading:** 150 broken sentences fixed in five languages.
- **Fun games:** no device voice, audio starts after the first tap, layout fixes.
- **Content credits** screen in Parent settings.
- **Cartoon series:** two episodes «زعتر وصحابه» are live. Open question to Instinct: whether this is the series it also calls «نطة نطة والأصحاب» (no series cover made until the name is settled).
- **Waiting for the owner:** Amr's English series «Sniggleboo» is **not** added: no written consent from Amr, the files are view-only on Amr's Drive, no full portrait versions, no episode 10, no logo.
- Educational videos: the 32 planned lessons are all made and already in the app.
- **Third and fourth voice batches** (540 + 500 clips): fun games speak from recordings streamed from storage.
- **2026-12-26:** seventeen more picture stories (S56-S72; 24 pages each), 69 in total; S61-S64 and S70-S72 are narrated, the others silent until Instinct records them. The owner approved S71 too. Built by `tools/picture_stories/books.py`.
- **2026-12-26:** four colouring books of the owner's children (b73-b76, 100 pages) added; masks generated from the book PDFs; the photo back pages are not included.
- **2026-12-26:** Arabic common word forms installed (Instinct parts 1-41, 3,637 clips).
- **2026-12-26:** the old squad game is named «فرقة الإنقاذ» everywhere (title, card and loading picture show the river rescue). All combat games stay; the store age rating is answered truthfully at submission.
- **Picture stories (2026-12-25):** 52 illustrated stories (S04-S55, 12 pages each) on a new shelf in the stories area, narrated (676 recordings, added later the same day). Pages stream from the media storage (`stories_s04/`). The owner approved the pictures, including the two stories first held back (cooking alone, climbing a palm).
- **Voices (2026-12-25):** a batch of 3,508 recorded Arabic words and sentences installed (3,473 new), streamed.
- **Drawing covers and lessons (2026-12-25):** new covers with the app logo for 53 drawing lessons and 12 more ages 2-3 lessons are live (65 drawing lessons, all files checked).
- **Drawing lessons:** 16 new ages 2-3 lessons (portrait and landscape) added to the streamed list 11:53; 53 drawing lessons in total, no app release needed. New lesson covers with the app logo are requested from Instinct (samples first, for the owner to approve).
- **Checked on 2026-12-25:** every streamed voice clip (8,712), lesson video link (211) and game page file answered correctly (D:\dev-work\audit\LINKS_1225.md).
- **Fifth batch** (500 game questions and answers), published and checked live 10:49: 5733 of 6222 Arabic game sentences now have a clip.
- **Published and checked live 08:40:** dictionary search, new learning play types, both voice batches, colouring books unchanged at 65 (b16 was added and removed the same morning: it is an archived duplicate of b39).
- «نطة نطة والأصحاب» has no finished episode (only an intro that failed Instinct's quality check); three cover frames were shown to the owner to choose from.
- Night log: `docs/NIGHT_PLAN_2026-12-25.md`.

### Done on 2026-12-24
- **Letters game:** new levels «المس واسمع», money and doubles, half past and quarter hours, «اقرا الجملة», tens and ones, times table, change from a purchase, long vowels («المدود») and tanween. 40 Arabic levels.
- **Stories:** S02 «توتة» and S03 «فلفلة» listed (their title pages are silent until the two title clips arrive). Long pages were cut off on a phone held sideways in 41 of the 62 religious stories: the words now shrink to fit (`assets/book_stories/book.js`, same rule as the 90 collection).
- **Every story page checked in a real browser** (155 stories): words shown, picture or scene drawn, narration loads.
- **Disk:** big caches moved off drive C (see below). C went from 1.7 GB to about 14 GB free.

### In progress
- **Dictionary and translator («القاموس», owner request 2026-12-24):** search and translate in every language world, Arabic ↔ the language, direction detected from what is typed. Words and ready sentences are built (`game_src/learn_games/src/dict/`, tests in `test/dictionary.test.js`); a much bigger word list and phrase book are being written (`D:\dev-work\wordbank\`), and a free on-device engine for any sentence is being tried (`D:\dev-work\translator\`).
- **Drawing lessons** section from Instinct's videos (`D:\dev-work\wt_drawing`, branch `work/drawing-section`) and a fix pass over every fun game (`D:\dev-work\wt_fun`, branch `work/fun-games`).
- **Chinese level:** word list and voice request sent to Instinct; the level stays hidden until the recordings are installed.
- Android rebuild and store-readiness review.

### 2026-12-24 afternoon: owner requests and where each one stands
| Request | State | Where |
|---|---|---|
| Much bigger word list, every letter and example | Batch 1 (868 new words) sent to Instinct; independent second review running; 3000+ words, 1500+ phrases still being written | `D:\dev-work\wordbank\` (`review\` inside), Drive `ردود من كلود كود\BIG_WORDS_*` |
| Chinese | Lists corrected after Instinct's review: v3, 2080 clips + 254 lines; the 729 extra words translated and sent for review | `docs/CHINESE_*.csv`, `tools/chinese/` |
| Voices | Every clip (slow ones too) is recorded by Instinct; no audio is made or processed here (owner, via Instinct) | |
| Translator for any sentence | Free on-device engine being tried | `D:\dev-work\translator\` |
| Competitors in Egypt, prices, payments, gaps | Research running (earlier general one: `docs/COMPETITIVE_GAP_2026-12-18.md`) | `D:\dev-work\research\` |
| Remaining educational videos, colouring books, the series «لفة ولفة» | Asked Instinct (REQUEST_24). Videos on R2 now: 32, all with portrait and landscape | |
| New drawing videos «Approved Batch 2» | Added to the drawing-section work | |
| Cartoon series «زين وسلمى وميمو» (10 episodes on Drive) | Being checked, then added to the Cartoons section | drawing-section work |

**Updates, later the same afternoon**
- **Published 13:35:** story text fits small phones, stories S02/S03, quarter hours, long vowels and tanween. Live demo checked: opens with no console errors (7 s first load), letters game opens in 5 s.
- **Dictionary data:** 3012 new words and 1523 ready sentences (`tools/dictionary/`, built into `assets/games/learn_voice/dict_words.js`, 826 KB, loaded only by the dictionary). Words without a recording say «الصوت لسه بيتسجل». Machine-written; only the first 868 words had a second review; feelings are in the masculine form.
- **Voices:** batch 1 v2 and the rest of the word bank sent to Instinct (about 17,900 word clips, 10,300 example sentences, 8,700 phrase clips). Instinct records only after reviewing the text.
- **Translator for any sentence (in the dictionary now):** a typed sentence is translated as one sentence, never word by word («يا ماما انا عايز اكل تفاح» → “Mama, I want to eat apples.”). Mozilla Bergamot on the device, a one-time download behind a grown-up question (about 55 MB per language), then offline. Nothing typed leaves the device. Machine translation can be wrong, so it is labelled as such; odd results («ميّة») still happen. Code: `game_src/learn_games/src/dict/` (`machine.js`, `translate/`); models in the media storage `translator/v1/`.
- **Fun games quick pass:** menus of all 62 opened in a headless browser; off-screen levels and missing back buttons fixed on branch `work/fun-games` (to merge). Not a full playthrough.
- **Possible phone problem (not tried on a device):** games open as `file://` on Android/iOS, which blocks 3D textures, models and fetched music. A fix (files served from the phone itself over 127.0.0.1) is on branch `work/fun-games-phone-server`; it loosens the HTTPS-only setting for the device itself only, so it waits for the owner's OK.
- **Colouring books:** all 65 finished books are already in the app; the English books for sale (en01, en02, en08, en09) are a separate product and en02 is still being made.
- **Competitors:** `docs/COMPETITORS_EGYPT_2026-12-24.md` (Egypt prices: about 50–260 EGP a month). Suggested price 99.99 monthly / 599.99 yearly is a suggestion, not decided. Main gaps: real-phone test, store accounts and legal pages, empty Quran/Anasheed tiles, download size, KG1/KG2 curriculum map.

**Updates, evening of 2026-12-24**
- **Live:** the dictionary translates whole sentences (checked on the demo: no errors).
- **Chinese voices:** all 2080 clips (703 words, their slow versions, 674 sentences) checked and uploaded to the media storage; list in `tools/chinese/recorded.json`. The Chinese world (18 levels, «اتعلّم», dictionary, card) is on branch `work/chinese-level`; its Flutter tests still have to pass before merging. No Chinese sound offline; praise lines are Arabic.
- **Drawing lessons and «زين وسلمى وميمو»:** 37 drawing lessons and 10 episodes uploaded to the lessons storage; the app code publishes first, `lessons.json` last (`tools/drawing/`). Episodes are landscape only. Before any public release: the Wikimedia sound-effect credits list (not found yet, asked for) and the owner's look at episodes 5 and 7 (no life jackets in a boat, leaning out of a moving train).
- **Phones:** games are now served to the built-in view from the phone itself (127.0.0.1), owner approved; not tried on a real phone.
- **Word bank:** batches 2–5 (539 words each) and 685 feminine phrase forms sent for review; Instinct adds tashkeel before recording (file names stay as listed).

**Updates, night of 2026-12-24**
- **Live on the demo:** the Chinese world, the drawing lessons and the phone file-server change are published (demo-site `d4055ab96`). All lesson videos (148 files) passed decode, sound and freeze checks.
- **«زين وسلمى وميمو» is hidden:** taken out of `lessons.json` (files kept on storage). One sound effect is GFDL and three have an unknown source; Instinct must rebuild the episodes with licensed sounds. To show them again, upload `D:\dev-work\lessons_with_series_1224.json` as `lessons.json` only after the videos are replaced.
- **Running:** three agents in `D:\dev-work\wt_store`, `wt_games`, `wt_learn` (branches `work/store-1224`, `work/games-1224`, `work/learn-1224`): store readiness, fun-games QA, learning games. Review before merging. Hermes (owner tool) reviews the word lists in `D:\dev-work\hermes\review`; check its suggestions before applying.

**Updates, early 2026-12-25 (up to 02:10)**
- **Published and checked live:** new exercises in the learning games (match, build the word, order), difficulty that follows the child, first-time hint hand, celebration; fun-game fixes for hidden or small buttons (smoke check only, no level playthroughs).
- **Published 02:29 and checked live (files equal the build):** session time limit enforced on the fun-games pages, web games and lesson next/previous; letters-world points saved; a parent switch that hides the action games; store-readiness work (`docs/STORE_SUBMISSION.md`). Related tests passed (356), not the whole suite. Not tried signed in (login wall) or on a phone.
- **Published and checked live 05:05 (files equal the build):** a big open dictionary (16,185 entries, downloaded on demand from R2 `dict/v1`, unreviewed, `docs/DICTIONARY_SOURCES.md`); word search in every direction and sentence translation into the section's language; Arabic picture-words 247 → 772, about 990 words per language world. New sentences are silent until recorded. The web-game server now prefers one port so translator downloads are kept. Tests: learning games 301/301, three Flutter files 30/30. Checked in a desktop browser on the live demo (game pages opened directly, not through the app login): word search in Arabic and English, one Arabic-to-German sentence, and three changed fun games open with no console errors. Placeholder notes shown as words were removed from 6 dictionary entries. R2 `rehlaty-media` now allows read (GET/HEAD) from any page (owner approved 05:15), so the app can load the dictionary and translator; not tried on a phone.
- **Fun games (published 05:01):** 2D games draw fewer pixels, Gum Ball code 613 → 118 KB, menus fit phones, three new frog ponds (names need review). No level played through by hand, no real phone.
- **Videos:** «زعتر وصحابه» episodes 1–2 added to the lessons list (files checked on storage; not played inside the app; Instinct says episode 1 has not been listened to by a person).
- **Owner priorities:** every possible word and every translation direction first, each word with a recorded voice (silent until then); fun games fast and bug-free. Plan: `docs/NIGHT_PLAN_2026-12-25.md`; counts: `docs/CONTENT_INVENTORY.md`.
- **Instinct:** sent the lists of about 35,500 missing clips (Drive, «طلبات جديدة»/`CLAUDE_WORD_AUDIO_2026-12-25`, made by `tools/dictionary/missing_clips.mjs`); batches are installed, tested and published as they arrive. He replied 03:00: about 400 clips an hour, first batch today; format confirmed to him (MP3 mono 96k) and 1,518 new game sentences added to the lists. He fixed episode 1 of «زين وسلمى»; the series stays hidden until the ShareAlike and unknown sounds are replaced (asked) or the owner decides otherwise.
- **Owner decisions waiting:** app name (another «رحلتي Rehlaty» is on the App Store); Google sign-in on phones (left out, child-app policy) ; action games raise the store age rating; publisher name and support e-mail; the delete-account page needs a promised period.

### App size rule (owner 2026-12-24: keep it fit for Google Play and the App Store)
The 2026-12-24 AAB is 80 MB base + an 806 MB install-time pack (the limit this project has worked with is 200 MB + 1 GB). So **nothing big is added to the bundle**: new voices stream from R2, lesson and drawing videos stream, translation models (if adopted) download on first use.

### Where things live on this computer
| What | Where | Note |
|---|---|---|
| Flutter build output | `D:\rehlaty_build` | `C:\dev\rehlaty\build` is a junction to it |
| Gradle cache | `D:\dev-cache\gradle` | junction at `%USERPROFILE%\.gradle` |
| `node_modules` of every web game | `D:\dev-cache\node_modules\<game>` | junction inside each `game_src/<game>` |
| Older working copies (`rehlaty_games`, `rehlaty_moss_*`) | `D:\dev-archive\` | junctions left at `C:\dev\` |
| Test-browser profiles | `D:\dev-cache\chrome\` | safe to delete |

### Waiting for the owner
Listen to the new clips, read the five short stories, farm-game cheer sounds (not in `pubspec.yaml`), account sign-in decision (no Firebase mobile config, no server account deletion), publisher name/e-mail/country, Play and Apple accounts, a real-phone test.

**Done and working, 2026-12-27 (demo v36)**
- **Pronunciation in Arabic letters** under dictionary translations, word cards and ready sentences for English, Chinese, Italian, French and German («النطق: …», `game_src/learn_games/src/dict/translit.js`, no new package; rules, and a word-by-word list `translit_en.js` for the English words of the dictionary, ready sentences and learning worlds; approximate, the recording is the reference). An English word outside that list shows no line. It also shows in the learning worlds (lessons, examples, game prompts) and «مواقف»; a test checks that every word, sentence and situation line of the five worlds has one.
- **Games:** sounds stop on leaving, graphics memory is freed, Summit Rush has a pause screen and a clean start menu, bigger buttons, girl wording; the 216 encouragement clips ship inside the app (13.5 MB). 78 game pages loaded and started on the live demo without errors.
- **Dictionary:** translation fixes, 10 corrected words recorded and installed; one broken empty slow clip removed (asked for again).
- **Checked on the live demo:** all 11,956 files download with the right size; all 354 lesson videos, posters and landscape copies exist; every listed voice clip exists.
- **Waiting:** Chinese voice; the Chinese option in the «تحب تتعلم إيه» question voice (`gate.mp3`, `mode_zh.mp3`, asked in REPLY_97); L3 lesson videos (being re-rendered); a test on a real phone.

**2026-12-27 late: the creative studio (next publish)**

- Found and fixed: on the web every clip played by the app itself (not the games) was silent. The clip id hash went past the browser's exact-number limit (2^53), so no recording was ever found.
- «ركّب الكلمة»: about 550 Arabic and 460 English words with their pictures (`tools/gen_word_bank.mjs`), three levels, pick a letter, hint, another word, letter names, rounds of five; everything fits a sideways phone.
- «ركّب الصور»: 25 stories of 3 or 4 pictures, no repeat until the others were played, each step is said aloud.
- Story, scene and character: picture names and praise are said where a recording exists.
- Sideways phone: the story keeps its three places beside the pictures; the scene shows more pictures; the character screen keeps Undo / Surprise / Done on screen.
- Character creator: 7 hair styles (pigtails, curly, headscarf), wink and glasses, tongue and teeth smiles, more colours and hats (saved characters keep their look).
- Sideways phone: the finished drawing sits beside the star, nothing to scroll.
- Dictionary card: the word's own sentence («This is an apple.») now has its Arabic (دي تفاحة) in every language.
- Missing clips (63) were requested from Instinct: `STUDIO_AUDIO_REQUEST_2026-12-27.csv`.

**2026-12-27 night (v39 live, v40 building): live test**
- Every clip of the learning sections was requested from the live site in ar, en, fr, de, it, zh: one broken clip (English «papyrus», slow) replaced in the media storage.
- The ten learning games open without errors and start; the dictionary opens a word with translation, pronunciation and voice in all six languages; a drawing lesson plays (341 listed).
- Fixed: Feed the animal drew a beach ball instead of meat and other foods (v40). Arabic meaning added under foreign sentences, stories, ordinals and reading words (v39).
- Not tried live: the parent area, account sync, playing each game to its end. Chinese: 135 slow clips and the extra words wait for Instinct; no native speaker has checked the Chinese.

**2026-12-27 evening (v37 live, v38 next)**
- v37 published: no age limit, progress saved to the parent account. Firestore rules published by Claude at the owner's request (4:39 PM).
- v38: no sum before the first PIN; Arabic meaning with every foreign word and situation title; larger pronunciation text; «next» on the right and «back» on the left everywhere (lessons, section pages, picture stories, onboarding, letter lesson, parent week arrows, Gummy Squad stage bar); open section pages redraw when the extra words arrive; 10 Chinese dictionary clips installed.
- Checked: every item shown in the learning sections has a recording in ar, en, fr, de, it, zh. Chinese sections are still missing the extra words: Chinese voices requested from Instinct (REPLY_102, 565 words).
- Size: Arabic voices 287 MB inside the app, other languages stream. Android asset pack about 900 MB (was 711); within Google Play limits but a large download.
- Promo codes already exist (`docs/PROMO_CODES.md`); subscriptions dashboard plan: `docs/SUBSCRIPTIONS_DASHBOARD_PLAN.md`.
- Routine for install/test/publish: `.claude/skills/rehlaty-release/SKILL.md`.
- Tests on this computer: run in small batches when memory is low (the Dart compiler runs out of memory).

**2026-12-27 (next demo, v37)**
- **No age limit** (owner decision): every child can open everything; age only sets difficulty and what is suggested first (`AllAges`, `ALL_AGES`).
- **Saved progress across devices** (`lib/sync/`): on by itself after a parent signs in; nickname, age, progress and game saves only (never photos, drawings, notes or the PIN). Stored at `users/{uid}/backup/p0..p9`; the Firestore rules for it were published on 2026-12-27 4:39 PM at the owner's request (before that the published rules equalled the repo file). The new rule was not emulator-tested (no Java here). Privacy page updated.
- **Drawing lessons:** 21 animated L3 lessons added to `lessons.json`.

## 1. Current state (2026-12-18)

| Area | State |
|---|---|
| Web games | **78 game folders** open in headless Chrome at 844×390 with **0 console errors and 0 failed requests** (full audit 2026-12-18); about 60 fps in software GL. |
| Fun games (ألعاب للتسلية) | dozens of three.js / canvas games (78 web games in total including the learning ones, each registered in `lib/games/web_games/web_game.dart`), code-drawn art plus the owner's pictures, on a 3-page picture hub. Each has an easy mode for age 3 (no blood, nothing lost for the child). |
| Learning games (الألعاب التعليمية) | Ten 3D games rebuilt (shared kit `game_src/learn_games`): letter fishing, math/counting, sort, shapes, ladders, treasure, day order, pattern, ball, feed animals. Arabic voice from recorded clips (ElevenLabs "Fatima"). Ages 1–8 tiers. |
| Learning world «اتعلّم» | 18,140 section clips, 4,318 game lines, 17,937 example sentences, in ar/en/de/fr/it. Voices served from Cloudflare R2. |
| Lessons (own videos) | 32 landscape lessons from the owner's family, streamed from `LESSONS_BASE_URL` (R2). Quran and Songs tiles exist but have no lessons yet (owner decision: keep tiles, fill later). |
| Colouring books | **17 books (b01–b17)** inside the app, region-fill colouring with per-page autosave per child; 10 more English books (en01–en10) wait for their masks from Instinct. |
| Stories | 62 religious + 90 new stories installed and `ready`; a religious story is shown only after a scholar's review and the owner's yes. |
| Family chat/calls, teachers marketplace | Built, switched **off** in Release 1 (offline/local app; `kOnlineFeaturesIntended = false`). Never tested against real Firebase. |
| Store builds | Android AAB recipe (800 MB: base + install-time asset pack) exists; the last AAB predates 2026-12-18 and must be rebuilt with `--dart-define=LESSONS_BASE_URL=…` (`docs/STORE_BUILD_RECIPE_2026-12-18.md`). iOS needs a Mac with Xcode. |
| Disk | C: is ~98% full (3.3 GB free) — an AAB/APK build needs 5+ GB. |

### What is NOT verified
Real devices (speed, touch, rotation), sound heard by a person, the new game content seen by eye (robots and unit tests cover it), iOS build, real Firebase, screen readers, FPS on a low-end phone, Play 16 KB page-size alignment of native libraries.

### What only the owner can do
Play and Apple developer accounts, keystore backup, `kPublisherContact` and privacy/support e-mail (`lib/legal/terms_screen.dart`, `web/privacy|support|terms/index.html`), listing text and screenshots, subscription products (`rehlaty_monthly`/`rehlaty_yearly`), real-device test, a Mac for iOS, the «ألف كهمزة» phonics decision, publishing `firestore.rules` if online features are ever turned on.

---

## 2. History from the beginning

**Phase 0 — the first steps (before 2026-10-28; see `CLAUDE.md` build order).** Started as a YouTube-whitelist kids app: videos list (15 real videos), YouTube player, parent PIN + settings (salted SHA-256 PIN in secure storage, 5 tries then 30 s lockout), session timer with gentle "time to rest" screen, Arabic-first RTL UI with a code-drawn mascot, thumbnails, "today's plan", parent summary of watch history. Then the **mini-school** (subjects/curriculum, weekly plan, parent notes, drawing, letters and math games, UI polish) and **teachers/accounts** with Firebase (parents book teachers; no chat; owner can suspend a teacher).

**Phase 1 — Rehlaty (2026-10-28).** The Rehlaty app: learning map ("lands"), daily plan, rewards (stars/XP/badges only for finishing; **no streaks**), parent dashboard per child, local content admin, home tasks, feelings land, display settings. Audio abstraction, 110-item vocabulary, 28 Arabic letters with Leitner mastery and an adaptive plan, bedtime stories, Creative Studio (drawing, scenes, characters, picture stories, private gallery). Teacher marketplace stages 1–2 with rules emulator tests. Full English interface (`loc()`/`tr2()` + dictionary). Printables (PDF worksheets). 

**Phase 2 — safety, family and polish (2026-10-29 → 10-31).** Family chat (approved relatives, phrases/stickers, parent reads everything, voice messages, voice and video calls via WebRTC), per-relative switches, privacy review, audio and call quality pass. Child profile look (avatars, optional photo), «يومي» stations and garden, stickers, favourites, feelings log. Responsive layout (phone bottom bar, wide window side rail), design system, visual "worlds" backgrounds. Release 1 decisions: Android id/bundle `com.rehlaty.app`, online features gated off, owner pictures for the child screens, intro video, sign-in/sign-up pictures, owner lesson videos streamed from R2 (`lib/lessons_own`). Sea-map home.

**Phase 3 — fun games (2026-11-01 → 11-21).** The owner described games from videos; each was built as a three.js or canvas web game that runs inside the page on web and in a locked WebView on Android/iOS (`lib/games/web_games`): carnival bumper-car race, jungle adventure (Adam/Nour), happy farm, pumpkin bakery, samurai, ocean defense, moto race, splash race, space store, fox family, air race, rhythm survival, zombie rooftop, gum ball, deep sea, coastal drive, hungry frog, frost coil, summit rush, hero tower, cloud dash, sky capy, marble dozer, dune titans, castaway raft, winter camp, rain circuit, lane shooters, course races, highway race, creator tycoon, pearl divers, honey farm, hamster warrior (rebuilt like its video), ball scoop, and many more. A reviewed list of every game against its original brief lives in `docs/ORIGINAL_BRIEFS.md` and `docs/REVIEW_<game>.md`. Shared phone-sound safeguards (iOS audio keep-alive), back buttons, picture hubs, easy modes.

**Phase 4 — learning world and voices (12 to 30 Nov 2026).** The ten learning games rebuilt in 3D; Egyptian-Arabic voice recordings (Fatima, ElevenLabs; diacritized text in `tools/game_voice`) plus ar/en/de/fr/it vocabulary worlds with 3 exposures per word, Italian world, owner picture batches (386 word cut-outs, 651 scenes, 2,563 example scenes), situations section (13 situations × 4 languages), story library (62 religious + 90 new stories, 8-section hub), Free Taste, PIN lockout, store-only subscription (locked), release-signing guard, Sign in with Apple. Team coordination through Drive (Instinct records voices/assets, Muse games/series/stories, Barq second assistant).

**Phase 5 — performance and store readiness (2026-12-01 → 12-17).** Static scenery baked into few draw calls in 3D games (e.g. ladders 525 → 55, dune titans 721 → 118, rain circuit 1092 → 50), learn games share one three.js build (≈570–700 KB → ≈54–152 KB each), lesson player landscape fix, store audit and AAB + install-time asset-pack recipe (`tool/store_asset_pack.sh`), Apple review guard tests, `google_sign_in` removed from the phone app (Families policy).

**Phase 6 — the long night and morning of 2026-12-17/18.**
- Colouring books: all 17 books in the app (cover redesign with logo band, region fill, per-page save, "page done" check and cheer), indexer `tools/coloring_index.py`, docs `docs/COLORING_BOOKS.md`.
- Lesson player: landscape fill, 10 s skip, near-invisible tap layer for web.
- Learning games: more words/levels/boards for ages 1–8, ages 7–8 tier, earlier hint for ages 1–3.
- Audits: full 78-game headless audit (0 errors), `docs/GAMES_AUDIT_2026-12-17_round2.md`, store readiness audit (`docs/STORE_READINESS_AUDIT_2026-12-18.md`), app performance audit (`docs/APP_PERFORMANCE_AUDIT_2026-12-18.md`), competitor/video/gap research (docs marked "غير متحقق" where numbers are unverified).
- **Games development pass (6 parallel agents, plan in `docs/GAMES_DEVELOPMENT_PLAN_2026-12-18.md`, logs `docs/GAMES_DEV_LOG_A..F.md`):** about 14 MB of art re-encoded, 5 more games moved to the shared three.js (`fizz_runner`, `alien_sky`, `rhino_summit`, `hamster_warrior`, `space_store`; the web loader list `_sharedThree` in `lib/games/web_games/web_game_view_web.dart` must include every game whose `game.js` needs `window.__THREE__`), 404s removed, `marble_dozer` made winnable (proved by a bot), and new content: new levels/rounds/stages (chomp_maze 12, frost_coil 18, trick_or_treat 10, deep_sea 8, fox_family 8, dino_grow 10 sites, sky_ace 10, alien_sky/rhino_summit/rain_circuit 8, ice_dragon 8, zombie_rooftop 9 roofs, lane_shooter 12 bridges, temple_army 9 …), new pickups/systems (shields, hearts, golden pearl, starfish, tips, festival, boots…), easy-mode aids for age 3 in most games. Girls games: faster first screen, more dress magic extras (12 → 20), more nail colours (8 → 12), rain cloud, care mini-games.
- Speed fixes: `web/_headers` and `tool/headers_login` had a broad `no-cache` rule that cancelled the day-long cache rules for pictures/sounds; now only scripts revalidate. Web game screen: a load-failure screen with Try again, the loading poster waits for the game's own "ready" (6 s safety), card pictures decoded at 512 px.
- Instinct (the content/asset factory) delivered: 69 phonics letter clips, 16 CC0 animal sounds, 80 word pictures (staged, **not approved, not wired**), colouring masks and mapping v10. Their approved 224-clip phonics manifest starts with 20 pilot clips; decisions: bare plosives are carrier-sukoon (بْ تْ كْ, ءْ), the «ألف كهمزة» question belongs to the owner.

**Phase 7 — 2026-12-23/24.** Instinct voice batches (German, French, Italian, category clips), new levels (vowel marks, clock, reading), colouring fixes, Sign in with Apple on iPhone, store audit (`docs/STORE_AUDIT_2026-12-23.md`), learning-games development plan with per-item status (`docs/LEARNING_GAMES_DEVELOPMENT_PLAN_2026-12-23.md`), demo publish guard against missing code files.

---

## 3. Architecture in one page

- **App:** Flutter (`lib/`). Areas: `journey/` (lands, progress, recommender), `library/` + `literacy/` (vocabulary, letters), `stories/`, `studio/`, `coloring/`, `games/` (+ `games/web_games/` WebView/page games, `learning_page.dart`, `fun_sections.dart`), `lessons_own/`, `family/`, `teachers_*`, `auth/`, `parent_*`, `media/` (audio manifest, gate, services), `design/` (tokens, worlds, layout), `l10n/` (ar/en dictionary), `demo/` (web demo mode).
- **Web games:** `game_src/<game>/src` (JS, esbuild via `npm run build`) → `assets/games/<game>/game.js` (+ `index.html`, `boot.js` for native WebView). `game_src/three_shared` builds `assets/games/three_shared.js`; `game_src/cozy_kit` has shared kit (ui, audio, art loader, `build_game.mjs`); `game_src/learn_games/src/kit` is the learning-games kit. Every game has `npm test` (node tests, many with a robot that plays all levels).
- **Hosting:** Cloudflare Pages (demo), R2 buckets `rehlaty-media` (voices, images) and `rehlaty-lessons` (owner videos); Firebase code present but off. Demo deploy: `tool/build_demo_login.sh` → copy to a git worktree on branch `demo-site` → push. A demo build is ~10,000 files (Pages limit 20,000) and takes ~20–25 min.
- **Tools:** `tools/` (voice generation, audits, r2 upload, register_game.py, coloring_index.py, art pipeline), `tool/` (build scripts, headers, store asset pack).

## 4. Rules built in (non-negotiable; also in `CLAUDE.md`)
No YouTube; no ads/analytics/external links in the child area; stars only for finishing an activity (never time, no streaks, no comeback nudges); child mode started by the parent and exited with the PIN, timer ends gently; on-device speech only; Apple In-App Purchase only for paid subscriptions (never other payment providers) with Restore purchases and privacy/terms links on every paywall/sign-in screen; account deletion inside the app; no "coming soon" text; child data local and erased with the child (`lib/data_reset.dart`); packages added only after the owner approves; never delete files on the shared Drive (only Instinct names files to delete); never commit secrets.

## 5. Run, test, build

```bash
flutter pub get
flutter run -d web-server --web-port 8080     # preview (R = full restart after assets/pubspec changes)
flutter analyze                               # whole project ≈ 10 min
flutter test                                  # or single files; do not run two flutter commands at once
cd game_src/<game> && npm run build && npm test
```

- Do not run concurrent `flutter` commands (they clash in `build/`). Games' `node --test` suites are independent.
- Web demo: `bash tool/build_demo_login.sh` (needs the public FIREBASE_* values and `LESSONS_BASE_URL`), then copy `build/demo_login` into a worktree of branch `demo-site`, commit, push, and verify live by comparing bytes of `assets/assets/games/<game>/game.js`. Browsers may show the old version for minutes: open with `?v=...`.
- Android store build: see `docs/STORE_BUILD_RECIPE_2026-12-18.md` and `docs/STORE_LAUNCH_CHECKLIST_2026-12-06.md`; keep 5+ GB free on C:.
- Headless game audit: `build/audit2/audit.mjs` (Chrome DevTools protocol; needs a static server on `assets/`).

## 6. Start here if you are a NEW Claude session (safe start)
Read `CLAUDE.md` → this README → `docs/OVERNIGHT_REPORT_2026-12-18.md` → `docs/AI_HANDOFF.md`, then the memory index.
1. Check the machine: `git status -sb` (branch `feature/rehlaty`), look for stuck jobs (a `flutter build web` or deploy may still be running). **One deploy at a time.**
2. Never delete or move voices without a fresh backup (`python -X utf8 tools/backup_voices.py D:/rehlaty_backups`). Never delete anything on Drive.
3. Do not touch other assistants' work (Muse, Instinct, Barq) and never touch `C:\dev\rehlaty_games`, `rehlaty_games2`, `_dbg_cr`.
4. Drive channel «Muse × Instinct — أصوات الألعاب»: replies go to «ردود من كلود كود» **plus one line in `OUTBOX.md`**; requests to Instinct in «طلبات جديدة — add to instinct»; deliveries in «جاهز لكلود كود — من Instinct» (check MANIFEST). Staged deliveries are verified, not played, until the audio approval rule is met (file + confirmed licence + audio AND language reviewer).
5. Windows habits: never pass Arabic in a command-line argument (use a UTF-8 file); git is slow on thousands of files; don't start a second git command while one runs.
6. Do not claim what you did not verify; say what was only unit-tested.

## 7. Open work, in order
1. Free disk on C:, build a test APK for a real phone (speed, sound, rotation, touch) — the most important unverified item.
2. Fill the store blockers (publisher contact, privacy URL, `LESSONS_BASE_URL` in the store build, Quran/Songs tiles filled or hidden).
3. Instinct queue: 210 learning-word pictures/sounds, 4 games' optional art (7 files), girls-games assets, the 20 pilot phonics clips, colouring masks for en01–en10, b01 `half` page.
4. App performance audit items still open: asset count (55k files, 44,769 are non-Arabic voice mp3 → serve from R2), deferred loading of coloring/studio/stories libraries, start-up reads.
5. Full app audit and development (in progress 2026-12-18).

**Updates, afternoon of 2026-12-25**
- **Dictionary:** a sentence bank (six languages), 837,409 human-translated sentences from Tatoeba served from R2 `dict/tatoeba/v1/` (only sex, slurs, profanity and self-harm kept out; not reviewed; Arabic has 43k), listen buttons only where recordings exist, no multiplication question, no «المصادر» panel on the child screen (credits in Parent settings).
- **Recordings asked from Instinct** (about 3,000 a day, one delivery daily at 14:00): about 480,000 words and lines first (~5 months), then about 2 million whole sentences. Install a delivery with `tools/game_voice/install_batch.py`.
- **Also:** 52 illustrated stories streamed from R2, drawing lessons up to batch 9 (126 lessons), a ten-second countdown between drawing videos, a reworked creative studio, price 100 EGP monthly / 500 yearly (the store price is set in Play Console / App Store Connect).

**Updates, evening of 2026-12-25**
- **Recordings installed:** 611 words and sentences (six languages) and 487 letter-game lines; 6227 of the 6229 game sentences now have a clip.
- **Picture stories have narration:** 676 recordings (title and every page of the 52 stories) on R2 `stories_s04/narration/`, played page by page with a listen button; the parent's voice switch turns it off.
- **Drawing lessons:** batches 15 and 26 added (150 lessons, 116 drawing); the rest followed the same evening (see the night updates below).

**Updates, night of 2026-12-25**
- **No phone voice anywhere** (owner rule): lessons and stories play the games' recorded clips, found by the words themselves (`lib/media/recorded_speech.dart`); a line with no recording stays written only. 232 app lines had none (193 Arabic, 39 English); Instinct recorded them the same evening and they are installed.
- **Everyday sentences:** installed in ar, en, de, fr, it and zh. Install a delivery with `D:/dev-work/voice_in/convert_manifest_batch.py`, then `tools/game_voice/install_batch.py`, then regenerate the manifest.
- **Fixed the same night:** the first German and English everyday clips had French audio (every language numbers its wav files from 1, and the converter matched them by bare name). The converter now matches by language folder and checks the size in the manifest; the 603 files were replaced on R2 and compared byte for byte.
- **Drawing lessons:** batches 10–14 and 16–27 installed as Instinct uploaded them again (batch 8 still needs its recordings on their side). Install with `bash D:/dev-work/install_and_confirm.sh <n>...`, which also confirms each batch to Instinct so it can free Drive space.

## 8. Where things are written down
`CLAUDE.md` (rules and status log) · `docs/OVERNIGHT_REPORT_2026-12-18.md` · `docs/GAMES_DEV_LOG_A..F.md` · `docs/STORE_READINESS_AUDIT_2026-12-18.md` · `docs/APP_PERFORMANCE_AUDIT_2026-12-18.md` · `docs/COMPETITIVE_GAP_2026-12-18.md` · `docs/COLORING_BOOKS.md` · `docs/FACTORY_DELIVERY_INTEGRATION_2026-12-18.md` · `docs/ORIGINAL_BRIEFS.md` · `docs/STATUS_2026-11-29_FULL.md` (voices) · `docs/FAMILY_CHAT_DESIGN.md` · `docs/APPLE_REVIEW_RULES.md` · `docs/OWN_VIDEOS.md` · `docs/teachers-setup.md` · `docs/MANUAL_TESTS.md`.

## 9. Side project (not part of the app)
`rehlaty_ramadan_poc/`: a 20–30 s 3D cartoon proof of concept «الفانوس بتاعي!» with Adam and Nour (reference sheets, short trial clips, logo end card). Blocked on the owner's choice of video route; details in `rehlaty_ramadan_poc/README.md`.

v93 (2027-01-02): Duet review fixes (parent PIN wait uses network time, memory and touch fixes, pronunciation lines), Instinct voices, own rules in look-alike games, longer levels.
