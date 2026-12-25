# Night plan, 2026-12-24 23:00 to 2026-12-25 16:00

Owner (24-12, 23:05): keep working with several agents until tomorrow at 4; when the usage limit ends, continue after it resets; take the decisions that would need his approval; he wants to wake up to a much stronger learning app and games.

**Whoever resumes (same or new session): read this file, then do the first unfinished item. Tick items and add one line to the log at the bottom after each step.**

## Limits of the delegated decisions (not covered, ever)
No passwords, accounts or payments; no paid generation or credits (Higgsfield, ElevenLabs...); no making or editing audio; no Firebase rules publish; no store submission; no deleting Drive files, storage objects or other people's files; no push to anything but origin; no secrets in files. New packages: avoid; if truly needed, free only, and write why in the log.

## Limits of time and machine
- 5-hour usage window resets about 02:10, then every 5 hours. Weekly limit resets 15:00 on 25-12 and was 58% used at 23:07: it can end the night early. When it is high, stop starting agents and finish merge + publish.
- Low memory: at most one flutter/dart build or test, one headless browser per agent. Never build while another heavy job runs if free RAM < 2 GB.
- Publish only after tests pass. Roll back point: demo-site `d4055ab96`, feature branch `ba9a432b1`.

## Using the limit (owner, 23:27: use it up fully before 16:00, at maximum output)
- Run as many agents as the machine allows (heavy: one flutter user, browsers one per agent; extra agents must be text or code only).
- **Reserve the end of the budget:** when the weekly limit is at 85% or more, tell agents to commit and stop, then only merge, test, publish and report. Unmerged work is worth nothing to the owner.
- Agents commit after every small step.
- At 23:27: 5-hour 50% (about 0.5% a minute with 4 agents), weekly 60% (about 6% an hour).

## Waves
- [ ] Wave 1 (running): `wt_store` store readiness; `wt_games` fun-games QA; `wt_learn` learning games; read-only code review (report in `D:\dev-work\audit\`).
- [ ] Checkpoint A: review each diff, run tests, merge into feature/rehlaty, publish demo, check live files.
- [ ] Wave 2: fix the code-review findings (by severity); parent weekly report share and curriculum map (competitor gaps); fun games not reached in wave 1; more learning levels/exercises per language; apply verified Hermes corrections (`D:\dev-work\hermes\review\out`).
- [ ] Checkpoint B: merge, full `flutter test` file by file, publish, check live.
- [ ] Android AAB build and size check (only when memory is free).
- [ ] Instinct folder (`G:\My Drive\Muse × Instinct — أصوات الألعاب`): look at every checkpoint; install delivered recordings (upload to R2), reply in «ردود من كلود كود».
- [ ] Morning report: README section 0 + simple Egyptian Arabic summary to the owner: done, not verified, needs him.

## Still needing the owner (do not block on these)
Real-phone test; publisher name/email/country; Play and Apple accounts and signing; listening to voices; credits list for the hidden series (from Instinct).

## Log
- 23:07 plan written; Chinese world live; Zein/Salma series hidden; Hermes reviewing word lists.

01:52 status: wave 1 merged; first publish verified live (learn_letters/game.js equals build 91869ee18). Second publish (feature aa33aa762) building; verify it when it finishes (compare live main.dart.js size/content with origin/demo-site).
Wave 2 (launch right after the 02:10 reset, agents commit after every step). OWNER PRIORITIES given 01:55 - they replace the old wave 2; do NOT spend effort on the parent weekly report or curriculum map:
1. DICTIONARY AND LEARNING WORDS (most important): every possible word in the learning games; translation search really works in every direction (ar<->en/de/fr/it/zh and between them) and covers all the words. Audit what exists (search + sentence translator), find missing words and missing/wrong translations, add them, and send Instinct concrete lists for what only they can do (recordings; anything else needed).
2. FUN GAMES: fast (load and run), no problems, every level works and can be finished, then improve them.
3. Instinct folder check and reply at each checkpoint.

01:57 owner, on item 1: "all the words anyone could think of; the learning game should be a treasure for every language. Do a full search of what dictionaries collect, gather them all, request and implement them."
How (first agent to launch at the reset):
- Research open dictionary and frequency sources whose licence allows a commercial app (e.g. Wiktionary extracts, FreeDict, Open Multilingual WordNet, CC-CEDICT, frequency lists): record licence and attribution for each; reject non-commercial ones.
- Build a large offline dictionary (ar, en, de, fr, it, zh, every direction), most frequent words first, downloaded on demand from the R2 media bucket (not inside the app), with a child-safety filter for adult words.
- Keep the hand-made wordbank as the first, trusted layer; mark imported entries as unreviewed.
- Recordings cannot cover everything: give Instinct a ranked list (most frequent and child words first); entries without a recording stay silent.

01:57 owner: keep a full inventory of how many words and examples the learning games have (to show it as a feature later). Start: docs/CONTENT_INVENTORY.md. The dictionary agent adds tools/content_inventory.mjs that regenerates it (also letters, levels, situations, stories, drawing lessons, fun games).

01:57 owner: EVERY word must end up with a recorded voice, not only the important ones. So: every word, phrase and example added goes on the recording list for Instinct (batches, most important first, with file names); the goal is 100% coverage, and the inventory reports words still without a clip per language. Claude makes no audio and uses no paid generation. The owner was asked whether the phone's voice may be used until a recording arrives: until the owner says yes, unrecorded stays silent.

01:59 sent Instinct the lists of 35,500 missing clips (Drive, «طلبات جديدة»/CLAUDE_WORD_AUDIO_2026-12-25; made by tools/dictionary/missing_clips.mjs). Check at every checkpoint for their reply and batches in «جاهز لكلود كود»; install batches into assets/games/learn_voice/<lang> + manifest and R2 as before. Owner: unrecorded stays silent (decided).

02:15 Instinct had fixed «زين وسلمى» ep1 (GFDL meow -> CC0) and sent the sources CSV. NOT restored yet: the CSV still marks CC BY-SA sounds «needs decision», and eps 8-10 still carry 3 unknown ones. Asked Instinct to replace them (FROM_CLAUDE_TO_INSTINCT_ZS_SOUNDS_2026-12-25.md); owner asked whether to restore before that. When restoring: ep1 = zs_ep01.mp4 (not _OLD), add the CC BY credits screen in the app first, then lessons.json from D:\dev-work\lessons_with_series_1224.json.
02:15 wave 2 running: dictionary (wt_store, work/dict-1225), fun games (wt_games), learning content (wt_learn).

02:35 second publish verified live (demo-site 28b986ddc).

05:15 owner: R2 CORS approved and applied; keep working through the whole plan and follow Instinct, do not stop.

06:20 NEW owner requests (also sent to Instinct, FROM_CLAUDE_TO_INSTINCT_OWNER_VIDEOS_AND_BOOKS_2026-12-25.md), follow up every check until done:
1. Amr's English cartoon series (made by Amr and their Instinct): all videos; are the 10 episodes ready portrait AND landscape, with the Rehlaty logo? Add to the cartoon series section.
2. «نطة نطة والأصحاب» (our cartoon): upload finished episodes to the cartoon series and make a cover.
3. Colouring books (Instinct owes about 200): how many done; take the finished ones into the app.
4. Educational videos the manager was making: how many remain; take the finished ones.

06:25 agents finished, NOT merged yet (merge after the publish job b49py60h6 ends; never edit lib/assets while it builds):
- work/learn2-1225 (wt_learn): new play types, review, stages; 312/312. Add its 2 question lines to letters/voiced.json; CSV instinct_req_1225/learn2 (6).
- work/games2-1225 (wt_games): silent instead of device voice, audio/layout fixes; CSV instinct_req_1225/games (216). Also make learning games' 'speak' path silent (web_game_screen 'speak' -> owner rule: no device voice).
- work/dict2-1225 (wt_store): search fixed (316 words, 11,750 queries), 97 text corrections; CSV dict2 (315); upload D:\dev-work\dict_dist2 to R2 dict/v1 after merge.
After merging: rebuild bundles (npm run build), regenerate dict_words.js, add new silent ids to tools/game_voice/pending.json, make coverage tests accept it, send Instinct batch_000b with the new CSVs, test, publish, verify, README.

07:02 usage limit hit again; resume at 07:14. Publish job finished OK (PUSHED; verify live). NEW from Instinct, unread: voices_batch_000.zip (+BATCH_000_READY), SERIES_DEFECT_REGISTER, ROW_764_856_CORRECTION, OWNER_ATTRIBUTION_CORRECTION, OWNER_VIDEOS_AND_BOOKS_MEASURED, STOP_ITEM1_AMR (read this first). Then merge the three finished branches (note above).

07:56 merged all three branches, batch_000 installed, tests green, pushed. Do NOT add the 2 memory/missing-letter question lines to letters/voiced.json until their clips arrive (instinct_req_1225/learn2). Then import b16 and publish.

09:12 batch_001 (500 ar) uploaded to R2 (ids D:\dev-work\voice_in\batch001\ids.json). After publish bnscd4lki ends: add them to remote.json + manifest + pending; REMOVE colouring book b16 (archived per the 22-12 ready list; b39 is the live Haa book), README says 65; publish.

11:05 Owner delegated the Natta cover: 45s frame + title (D:\dev-work\natta_cover\cover_natta.png); add to the app with the first real episode. Three agents running: Instinct audit (D:\dev-work\audit\INSTINCT_PENDING_1225.md), learning games (wt_learn, work/learn3-1225), fun games speed (wt_games, work/games3-1225). After they finish: merge, rebuild bundles, test, publish.
11:10 Two more agents: dictionary (D:\dev-work\wt_dict3, work/dict3-1225; upload shards after review) and file/link check (D:\dev-work\audit\LINKS_1225.md). Weekly usage 82% at start, resets 15:00.
11:45 Extra agent (haiku): owner review page D:\dev-work\owner_review\owner_review.html (send to owner). Weekly 87% (resets 15:00), RAM ~1.2 GB free: replace an agent only when one finishes. Next in queue: Flutter lib bug hunt, «ringed planet» Arabic fix in the English world.

12:45 Owner approved the S04-S55 story pictures and asked me to check them; reviewed all 624 pages: 50 approved, S19 (child alone up a tall palm) and S36 (small child cooking alone on a gas flame) held for the owner. Agent building the streamed picture-story shelf (D:\dev-work\wt_stories, work/stories-1225); upload D:\dev-work\stories_stream\stories_s04 after. Big voice batch (3508, D:\dev-work\voice_in\big) waits for an index from Instinct.

12:50 Big batch 3508 ar uploaded to R2 (ids D:\dev-work\voice_in\big\ids.json): after publish b7vft8mz5 ends add to remote.json, generate --manifest, voiced.mjs, build learn_games, test, commit, deploy. Drawing: covers53 (posters2/) + batch 5 uploading (bni0am03e; D:\dev-work\drawing_b5): then lessons.json: poster->posters2/<id>.jpg for the 53, add 12 new L1 (gift هدية, clock ساعة, window شباك, phone تليفون, strawberry فراولة, shirt قميص, bed سرير, grapes عنب, fork شوكة, key مفتاح, arrow سهم, rectangle مستطيل; poster posters/<id>.jpg) like the 11:53 update, backup first; verify.
12:59 Live: 99 lessons (65 drawing), covers posters2/ for the 53, 12 new L1 lessons; 195 files 0 broken (backup D:\rehlaty_backups\lessons_2026-12-25_before_b5.json). Story pictures uploaded to stories_s04/ (677). To do after b7vft8mz5: merge work/stories-1225, big voice batch install, build, test, commit, deploy, verify, README, tell Instinct (covers live, B5 12 lessons live).
13:06 Owner (screenshot): no «ترجمة آلية» note under translations: done on work/stories-1225. When b7vft8mz5 ends: merge that branch (voices, stories, ringed planet, note), npm run build in learn_games, tests, commit, deploy, verify, tell the owner.
13:25 Owner: full translation index, every word listenable. Sent Instinct 71,943 big-dictionary words (CLAUDE_DICTIONARY_INDEX_AUDIO, reply 53). Listen buttons under translations asked from agent a67460b9e6345bd59 (work/dict4-1225). Free typed sentences: no recording possible; ask owner about phone voice for those only.
13:15 Owner: no multiplication question before translation download: asked agent a67460b9e6345bd59.
13:18 Owner: no phone voice for sentences: record them via Instinct. Agent a67460b9e6345bd59 builds 500+ sentence phrasebook -> D:\dev-work\audit\DICT_WORDS_TO_RECORD_1225.csv; when it reports, copy CSV to Drive «طلبات جديدة/CLAUDE_SENTENCE_BANK_AUDIO_2026-12-25» with REQUEST.md and a reply note; install clips when delivered.
13:38 Owner: dictionary «المصادر» panel and «لسه متراجعتش» labels removed (agent a67460b9); attribution stays in Parent settings -> حقوق المحتوى. Voice batches: tools/game_voice/install_batch.py (on work/stories-1225).
13:45 Owner: Instinct delivers once a day (told, reply 55; rate 3000/day, ~30 days for ~90k). Install each with tools/game_voice/install_batch.py. Batch 7 drawing install running; then batch 8.
13:50 Owner: series_za_01/02 voices mispronounced, music/speed: sent Instinct (reply 57); replace videos when delivered. Publish-2 tests passed (node 326, flutter in bmyplp1jn).
14:00 Owner: cover every word/sentence every direction, any count. Sent Instinct: 20,671 sentence-bank lines + 76,182 common en/zh forms (tools/dictionary/word_forms.py). ar/de/fr/it frequency lists need owner download OK.
14:02 Owner: dictionary is for everyone, full coverage like a translator. Tatoeba: all sentences except sex/slurs/profanity/self-harm (tools/dictionary/build_tatoeba.mjs on work/dict4-1225); voices for all of them to be asked from Instinct.
14:15 Instinct: daily delivery 14:00 Cairo (from 26th), 3000/day; EP01/02 fixes + thumbnails in that batch; coloring books all installed (b16 archived); ep1 title set in lessons.json (backup before_ep1title). Instinct relays a price decision (99.99/499.99 EGP): NOT applied, waiting for the owner in chat.
14:25 Owner in chat: price is 100 EGP monthly, 500 yearly (corrects the 14:20 note); applied in code.
