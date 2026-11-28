# AI Work Log — Phase 2H (Batch H long tail: longer worlds, fourth chunk)

Coordinator: Phase 2H. Scope: the next 10 items from the Batch F/G
remainder enumerated at the end of docs/AI_WORK_LOG_P2G.md: samurai
9-stage campaign; squad_shooter crew album; archer_bridge 3 bridges;
dino_grow fossil sites; fashion_queen wardrobe + style passport;
girls_world door second layers; ball_scoop tour card; summit_rush
3 peaks; splash_race stamp album; pearl_divers ladder + album.

Rules (same as 2D/2E/2F/2G): own paths only (game_src/<game>/,
assets/games/<game>/, docs/REVIEW_<game>.md, this log); learn_* / lib /
pubspec / Firebase never touched; owner's art never deleted or
replaced (expansions reuse shipped art or code-drawn dressing only);
kind rules everywhere (no fail clocks, no lives pressure, no harsh
game-over; stars only for completion/collection — never speed/par);
expansions append-only (existing ids never renumbered; old saves
migrate, pinned by tests); no per-frame rebuilds/allocations in hot
loops; voices never generated — new lines go in "add to instinct"
lists in this log. sky_ace untouched (owner decision). squad_shooter
and archer_bridge share the game_src/lane_shooter package (one worker,
separate commits/fragments per game); girls_world is the world hub of
the shared game_src/girls_games package (world-only changes, sister
games untouched). Verify harness: ~/tools/recorder/phase2h_verify.mjs
(real menu clicks, audio unlocked, 3 landscape sizes 844x390 /
1024x768 / 1366x1024, zero page errors); frames in
~/workspace/projects/audit/shots_phase2h/; per-game fragments in
~/workspace/projects/audit/p2h_fragments/.

NOTE — owner's formal Games Director Protocol (docs/
GAMES_DIRECTOR_PROTOCOL.md, issued 2026-11-27 while this phase was
finishing) applies to these 10 games on top of this log: per-game
level-table inventory, a different clear background per level, full
per-level frame testing at 3 landscape sizes + portrait, and a pass
bar of two consecutive clean rounds (minimum 3 cycles) recorded in
each REVIEW file. That protocol pass runs as a follow-on to this
phase; its cycle results land in the REVIEW files and a summary
addendum will be appended to this log.

## Phase summary

| Game | Before → after | Playtime (est., method per section) | Tests | Verify |
|---|---|---|---|---|
| samurai | stages 6 → 9 (Philae/Edfu/Abu Simbel) + sun-disc shield (save-derived) + campaign-complete wrapper | robot 328 s → 580 s (+77%); child model ≈29 min (×~3, labelled) | 23/23 | PASS |
| squad_shooter | 16 reaches frozen + crew collection album (16 friends, purely save-derived) | unchanged by design — robot 995.8 s; child model ≈55.1 min (robot ×3 + 20 s/reach) | 17/17 (shared pkg) | PASS |
| archer_bridge | bridges 8 → 11 (Imbaba, 6th of October, Tahya Misr) | robot 355.6 s → 562.4 s (+58%); child model ≈20.4 → ≈31.8 min | 17/17 (shared pkg) | PASS |
| dino_grow | levels 6 → 9 (Siwa, Dakhla, Red Sea Hills — 6 distinct fossil places complete) | robot 248 s → 312 s (+26%); child model ≈12.4 → ≈15.6 min (×3) — plan ≈25 min NOT met, not claimed | 17/17 | PASS |
| fashion_queen | wardrobe +20 items (4 Egyptian collections, code-drawn) + style passport (18 stamps, save-derived) | passport layer: +30–45 min directed play (labelled model) | 21/21 | PASS |
| girls_world | second layer behind all 6 doors (runway, mirror room, play corner, tea table, garden seasons, Nile felucca) | model ≈ +4–6 min per full sweep (labelled) | 32/32 (package) | PASS |
| ball_scoop | 30 levels unchanged (already exactly 30) + 30-stop tour card (save-derived) | levels untouched: robot campaign 1,736.6 s ≈ 29 min; child model ×2 ≈ 58 min | 16/16 | PASS |
| summit_rush | courses 5 → 13 (3 peaks: Catherine frozen, Abbas gusts, Safsafa crystal trails) + base-camp hub + sled-home | robot 4.5 → 13.5 min; child model ×1.5 ≈6.8 → ≈20 min | 18/18 | PASS |
| splash_race | 6 rounds frozen + stamp album (save-derived, no-leak) | collection layer only — robot tour ≈2.8–3.1 min (no new minutes claimed) | 9/9 | PASS |
| pearl_divers | zones 4 → 6 ladder (Giftun, Ras Mohammed; sequential unlock) + pearl album | ladder-first robot campaign 212 s; child model ×4 ≈14 min — plan ≈20 min NOT met, not claimed | 15/15 | PASS |

All 10 games: npm test green with new regression tests, npm run build
green, real click-flow verify PASS at 3 sizes with 0 page errors,
frames eyeballed, scripted first→last campaign proof, REVIEW section,
small commits on ai/moss-work (35 worker commits + this log). Push
manifests prepared (pushP2HT1.nul sources+docs — 47 paths,
pushP2HT2.nul built — the 10 game.js) — they land after the P2GT
manifests in the central queue; pushes are fired centrally, not by
this phase. The manifests will be rebuilt to include the protocol
pass's commits when that pass lands.

---

---

# Phase 2H fragment — samurai («حارس المعبد / Guardian of the Temple»)

Item: **9-stage campaign** (master plan §3 row: «9 stages across 3 temples · sun-disc shield unlocked
mid-campaign · ≈30 min»). Read first: docs/REVIEW_samurai.md (Batch E reskin — 6 stages, Egyptian
identity, Japanese panos deleted by owner decision and NOT restored/referenced here) and the samurai
row + Batch F section of docs/GAMES_MASTER_PLAN.md.

## Changes
1. **Stages 7–9 appended** (`src/sim.js`, append-only; stages 1–6 frozen): 7 «معبد فيلة — الصبح /
   Philae temple — morning», 8 «معبد إدفو — الغروب / Edfu temple — sunset», 9 «معبد أبو سمبل —
   الشروق / Abu Simbel temple — sunrise». Same proven shape (4 waves + stone-golem boss), same gentle
   curve: raider totals 63 / 71 / 77; boss HP 112 / 124 / 136 continuing the existing +12 steps.
   Three new `MOODS` in `main.js` recolour the shipped code-drawn temple arena (Philae island-morning
   teal-gold, Edfu deep sunset, Abu Simbel golden sunrise) — no new art files, no generated art.
2. **Sun-disc shield** (plan's mid-campaign unlock): winning stage 5 earns it. Save-derived —
   `hasShield(save)` / `campaignComplete(save)` in `sim.js` read the normalized save; **no new
   persistence**. Sim: while ready, one hit is fully blocked (no heart lost, combo kept, `shieldBlock`
   event), then a 12 s recharge (`SHIELD_RECHARGE`). Presentation (`main.js`): golden halo ring + sun
   disc over the guardian while ready (built once per scene; per-frame work is position/visibility
   only), ☀️ HUD indicator (cached opacity, dims while recharging), gold burst + «الدرع صدّها! ☀️»
   slice on block, menu line «☀️ درع قرص الشمس» once earned, one-time «جديد! كسبت درع قرص الشمس»
   line on the stage-5 results panel, start-of-stage toast when the shield is carried.
3. **Campaign-complete celebration**: winning stage 9 with all 9 stages starred → golden sand
   fireworks over the arena + «خلّصت كل المعابد! 🏆 / إنت حارس المعبد الأعظم!» on the results panel;
   a permanent 🏆 trophy line on the menu afterwards. The pre-existing unlock logic already chained
   generically; it now walks 1→9 (pinned by test).
4. **Menu fit fix** (`src/ui.js` CSS): 9 nodes overflowed the menu panel, so samurai's node size went
   17u → 12u and panel spacing tightened — all nine nodes visible/tappable without scrolling at
   1024×768 (eyeballed).

Kind rules: no timers, no lives/game-over pressure, no streaks added. The shield only ever *removes*
harm. The pre-existing hearts/try-again loop and star rule (win + low-hurt + combo) are the shipped
game's, frozen with stages 1–6 — not re-graded in this pass (flagged below).

## Content before → after
Stages **6 → 9** (ids/order/data of 1–6 unchanged, FNV fingerprint `0e7290e0` over their JSON pinned
by test). Campaign wrapper: partial (unlock chain + stars existed) → full (chain to 9 + shield
unlock at stage 5 + campaign-complete celebration + menu trophy). Temples told by name/mood/dressing
on the one code-drawn arena — same honest limit as Batch E.

## Playtime before → after (method labelled)
Scripted test robot (`robot()` in test/sim.test.js, sim seconds at 1/30 steps, seed 1 per stage —
the same robot that must win every stage):
- Stages 1–6: **328 s** → stages 1–9: **580 s (+77 %)**. New stages alone: 80 / 82 / 90 s.
- This is bot (near-optimal) time, not child time. At a child factor of ~3× the campaign models to
  ≈29 min, matching the plan's ≈30 min figure **as a model with the factor stated** — no child
  playtime was measured and none is claimed.

## Tests
`npm test` **23/23** (baseline 13/13). +10 Phase 2H tests (the per-stage robot loop also auto-covers
7–9): fingerprint freeze of stages 1–6; appended-stage curve shape (4 waves, boss 112/124/136,
monotonic); unlock chain 1→9 (each win unlocks exactly the next); old-save migration (finished
6-stage save: stars/best/hero kept, stage 7 unlocked, shield held; early save untouched); shield
earned by stage 5 only; shield blocks one hit (no heart, no `hurts`, combo kept) then recharges and
is ready again; no-shield fight unchanged; **scripted first→last campaign proof** — robot wins all
nine stages in order, shield carried from stage 6 on as a real player would have it.

## Build
`npm run build` green. Built `assets/games/samurai/game.js`: 151,992 → **157,506 bytes** (+5,514;
≤200 KB cap respected). No per-frame rebuilds/allocations added (halo built once per scene; recharge
is one sim counter; HUD updates cached).

## Verify
`cd ~/tools/recorder && node phase2h_verify.mjs samurai` → **PASS, 0 page errors** (run on the final
build), frames at 844×390 / 1024×768 / 1366×1024 in `audit/shots_phase2h/`, eyeballed (menu shows
stage 1 + 8 locked nodes).
Seeded captures (own script `~/tools/recorder/phase2h_samurai_seeded.mjs`; saves passed through the
game's own `crStart` boot API — the same channel the app uses — and stage nodes clicked with real
mouse gestures):
- `samurai_p2h_menu9.png` — menu with a stages-1–8 save: 9 nodes with stars, «☀️ درع قرص الشمس» line.
- `samurai_p2h_stage7_philae.png` — stage 7 (Philae mood) running after a real click: raider inbound,
  guardian mid-slash, shield reported ready by the live fight, ☀️ HUD indicator lit.
- `samurai_p2h_stage9_campaign.png` — stage 9 won in the live page (the test robot drove the game's
  own `_fightFrame`, 90 s sim, full hearts, 77 kills) and the real results panel: ⭐⭐⭐ +
  «خلّصت كل المعابد! 🏆 / إنت حارس المعبد الأعظم!». Eyeballed.

## NOT tested
- No real-device/WebView run; no by-ear check of the (unchanged) Hijaz audio; the shield *block*
  moment was verified in the sim tests and by code path, but the seeded stage-7 frame shows the
  shield ready, not the exact block frame.
- Portrait orientation not re-captured this pass (harness sizes are the 3 landscape ones).

## Owner questions
1. The pre-existing star rule still awards bonus stars for low hurts / high combo (shipped behaviour,
   frozen here). Batch C's fleet rule says stars for completion only — convert samurai's stars to
   completion-only in a separate kind-rules pass, or keep as shipped?
2. Stages 7–9 name three more temples (Philae / Edfu / Abu Simbel) on the shared arena dressing.
   If you want a distinct arena silhouette per temple (island pylons for Philae, etc.), that's a
   models pass — say the word.
3. Dart registry display names were not touched (lib/ is out of scope); the new stage names render
   from the game's own i18n.

## Add to instinct
New spoken lines are **screen-only until clips land**. Speaker: **Puck** (the game's existing
VoiceCoach voice). No clips generated. When recorded, they need wiring as new VoiceCoach events
(`shield` / `campaign`) — file installation alone is not enough for these two event names; the
existing generic `win` clip already covers the stage-win moment itself.

| # | lang | path | text |
|---|------|------|------|
| 1 | ar | assets/games/samurai/voice/ar/shield_1.mp3 | «برافو! كسبت درع قرص الشمس! هيصدّ عنك ضربة ويرجع يتشحن» |
| 2 | en | assets/games/samurai/voice/en/shield_1.mp3 | "Bravo! You earned the sun-disc shield! It blocks a hit for you, then charges back up" |
| 3 | ar | assets/games/samurai/voice/ar/shield_2.mp3 | «الدرع صدّها! الشمس حارساك» |
| 4 | en | assets/games/samurai/voice/en/shield_2.mp3 | "The shield blocked it! The sun is guarding you" |
| 5 | ar | assets/games/samurai/voice/ar/campaign_1.mp3 | «خلّصت كل المعابد! إنت حارس المعبد الأعظم!» |
| 6 | en | assets/games/samurai/voice/en/campaign_1.mp3 | "You finished every temple! You are the greatest temple guardian!" |

---

# Phase 2H fragment — squad_shooter «فرقة الإنقاذ / Rescue Squad»

## Changes
- **Crew collection album «ألبوم الفرقة» added** (master-plan item: "crew album of rescued friends"), following the ocean_defense reef-guide / castaway_raft logbook pattern:
  - `game_src/lane_shooter/src/sim.js`: new `CREW_FRIENDS` — **16 rescued friends, one per Nile reach**, append-only ids 1–16 (= the reach's level number): 🦆 Lulu the Duckling (Aswan), 🐟 Nilo the Fish (Esna), 🐦 Hudhud the Hoopoe (Luxor), 🦋 Farfousha the Butterfly (Qena), 🐝 Zannana the Bee (Nag Hammadi), 🕊️ Salam the Dove (Sohag), 🐢 Saboura the Turtle (Assiut), 🐤 Zaqzouqa the Sparrow (Minya), 🐸 Nattat the Frog (Beni Suef), 🐪 Jammal the Camel (Giza), 🐱 Nousa the Cat (Cairo), 🐔 Katkouta the Hen (Benha), 🐴 Aseel the Horse (Tanta), 🦢 Warda the Swan (Mansoura), 🐠 Bouri the Mullet (Damietta), 🦉 Hakeema the Owl (Rosetta). Each has one true, simple fact about their reach in ar + en (display-only).
  - New pure export `crewAlbum(save)`: earned entries (reach completed, `stars[reach] > 0`) return icon/name/fact; **locked entries return only `{id, unlocked:false}` — name and fact are not returned at all**, so a locked secret cannot leak to the screen.
  - New pure export `crewClipName(friend)` → `crew<id>_1` (the future voice file stem; pinned by test, not yet wired — screen-only until clips land).
  - `game_src/lane_shooter/src/game.js`: 📖 «ألبوم الفرقة» button on the menu (squad theme only; archer_bridge does not show it) + `showAlbum()` — scrollable card, 🛟 earned/total pill, earned cards (icon, name in both languages, fact, the reach's stars) and locked cards (blacked-out duckling silhouette, «🔒 ؟؟؟», "still a secret" line). New i18n strings `album`/`albumSub`/`lockedFact` (ar+en).
- **Save derivation — no new persistence.** The save never recorded per-run counters (swimmers rescued / ducklings freed are run-time events only), so the album derives from what the save does record: reach completion (stars). `normalizeSave` is untouched — a test pins its exact key set, and a pre-album save object opens exactly its finished reaches. No light additive field was needed.
- Kind rules untouched: no timers, no lives, stars only from completion as before. No per-frame work added (album is a static menu screen). The 16 reaches' gameplay is frozen — see Tests.

## Content before → after
- Reaches: **16 → 16** (frozen, fingerprint-pinned).
- Collection content: **none → 16 album friends** with names + facts in 2 languages, menu-reachable.

## Playtime before → after (+ method)
- Method: package robot (the test-suite steering robot) playing the full campaign at 30 Hz sim, seed 5, progressive shop upgrades (bow = min(3, level/2), rank = min(4, level/2)); child estimate = robot ×3 + 20 s/reach for menus/hints — the same labelled model castaway_raft used in Phase 2G. Child figures are models, not measurements.
- Before: robot sum **995.8 s** (16/16 reaches won) → child model ≈ **55.1 min**.
- After: **identical** — robot sum 995.8 s → child model ≈ **55.1 min**. The album adds a collection goal across the same campaign, not levels; no time is claimed for browsing it.
- Honest note: this is above the master plan's ≈40 min sketch for the game; the difference is the model (the plan figure predates the current robot/model convention), not padding — the reaches themselves were not lengthened (freeze rule).

## Tests
- `npm test` in game_src/lane_shooter: **13/13 pass** (was 9, +4 new; the test file is shared with archer_bridge — the 4 new tests are squad's).
- New: (1) freeze — road fingerprints of all 16 squad reaches (seed 5) equal their pre-2H values; (2) album structure — 16 friends, ids 1..16 in order, icons + names + facts in both languages, `crewClipName` stems; (3) save derivation — fresh save all locked with `Object.keys == [id, unlocked]` (no fact leak), partial save opens exactly its starred reaches, full save opens all 16; (4) old-save migration — a pre-album save shape derives 8 open / 8 locked and `normalizeSave` gains no keys.

## Build
- `npm run build` green — `assets/games/squad_shooter/game.js` **73,934 bytes** (≤ ~200 KB budget). Note: the shared package rebuilds both games, so `assets/games/archer_bridge/game.js` was also rebuilt (73,936 bytes) carrying the shared game.js album code (inert there — the button/screen are squad-gated); archer_bridge's own expansion is the separate Phase 2H commit that follows.

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs squad_shooter` → **PASS, 0 page errors**; frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/` eyeballed (menu clean; the harness's generic clicks land on the unaffordable shop button, so its frames are menu frames — same behaviour as earlier batches for this game).
- Seeded captures via own harness `~/tools/recorder/phase2h_squad_captures.mjs` (real click on the 📖 album button; save seeded with reaches 1–8 finished): `squad_shooter_menu_album.png`, `squad_shooter_album_top.png` (progress 🛟 ٨/١٦, earned cards with icons/names/facts/stars), `squad_shooter_album_bottom.png` (locked duckling silhouettes + «لسه سرّ» + القائمة return button) — eyeballed clean, 0 page errors.

## NOT tested
- Real phone/tablet or iOS WebView (SwiftShader headless only); no human listened to audio.
- Gameplay itself was not re-click-played in the browser this phase (roads are fingerprint-frozen and the sim robot clears 16/16 in tests); the album screen was click-tested with a seeded save, not by playing 8 reaches live in the browser.
- English album rendering not screenshotted (Arabic was; the en strings are data-identical in shape and use the same i18n path).

## Owner questions
1. Album friend voices below — record with Puck when convenient; facts are read on screen until then (no wiring yet, `crewClipName` is ready).
2. Dedicated drawn portraits for the 16 friends? Until then they are emoji icons (earned) / a generic duckling silhouette (locked).
3. Dart-side: nothing needed — the album lives entirely inside the game; the save shape did not change.

## Add to instinct — squad_shooter crew album facts (32 lines, NO voices generated)
Pattern: install to `assets/games/squad_shooter/voice/<lang>/crew<id>_1.mp3`. Album tap-to-listen wiring lands when the clips arrive; until then the facts are read on screen only. Voice: Puck (the game's VoiceCoach voice).

| file | lang | text |
|---|---|---|
| voice/ar/crew1_1.mp3 | ar | أسوان فيها السد العالي اللي بيحمي مصر من الفيضان وبيولّد كهربا من قوة المية. |
| voice/en/crew1_1.mp3 | en | Aswan is home to the High Dam, which protects Egypt from floods and makes electricity from the power of the water. |
| voice/ar/crew2_1.mp3 | ar | في إسنا هويس بيعدّي المراكب بين مستويين مختلفين للمية، زي أسانسير للمراكب! |
| voice/en/crew2_1.mp3 | en | Esna has a lock that carries boats between two different water levels — like a lift for boats! |
| voice/ar/crew3_1.mp3 | ar | الأقصر فيها معبد الكرنك، أكبر مكان عبادة قديم اتبنى في العالم كله. |
| voice/en/crew3_1.mp3 | en | Luxor has Karnak, the largest ancient place of worship ever built anywhere in the world. |
| voice/ar/crew4_1.mp3 | ar | قنا مشهورة بصناعة الفخار، وبيتعمل من الطين اللي النيل بيجيبه. |
| voice/en/crew4_1.mp3 | en | Qena is famous for pottery, made from the clay the Nile brings. |
| voice/ar/crew5_1.mp3 | ar | حوالين نجع حمادي مزارع كبيرة لقصب السكر اللي بيتصنع منه السكر. |
| voice/en/crew5_1.mp3 | en | Around Nag Hammadi there are big fields of sugar cane, which is made into sugar. |
| voice/ar/crew6_1.mp3 | ar | في محافظة سوهاج معبد أبيدوس القديم، مشهور برسومات ملوّنة على حيطانه من آلاف السنين. |
| voice/en/crew6_1.mp3 | en | Sohag Governorate has the ancient temple of Abydos, famous for colourful carvings on its walls from thousands of years ago. |
| voice/ar/crew7_1.mp3 | ar | أسيوط في نص صعيد مصر بالظبط، وعندها قناطر قديمة بتنظّم مية النيل. |
| voice/en/crew7_1.mp3 | en | Assiut sits right in the middle of Upper Egypt, and it has old barrages that organise the Nile water. |
| voice/ar/crew8_1.mp3 | ar | المنيا اسمها «عروس الصعيد»، وفيها مقابر بني حسن القديمة المحفورة في الجبل. |
| voice/en/crew8_1.mp3 | en | Minya is called the Bride of Upper Egypt, and it has the ancient Beni Hasan tombs carved into the mountain. |
| voice/ar/crew9_1.mp3 | ar | قريب من بني سويف هرم ميدوم، واحد من أقدم الأهرامات اللي اتبنت في مصر. |
| voice/en/crew9_1.mp3 | en | Near Beni Suef stands the Meidum Pyramid, one of the oldest pyramids ever built in Egypt. |
| voice/ar/crew10_1.mp3 | ar | في الجيزة الأهرامات التلاتة، وأبو الهول واقف يحرسها من آلاف السنين. |
| voice/en/crew10_1.mp3 | en | Giza has the three pyramids, and the Sphinx has stood guarding them for thousands of years. |
| voice/ar/crew11_1.mp3 | ar | القاهرة أكبر مدينة على النيل، وبرج القاهرة شايف النيل كله من فوق. |
| voice/en/crew11_1.mp3 | en | Cairo is the biggest city on the Nile, and Cairo Tower can see the whole river from the top. |
| voice/ar/crew12_1.mp3 | ar | بنها في قلب الدلتا، والأرض حواليها خضرا ومليانة زرع وبرتقال. |
| voice/en/crew12_1.mp3 | en | Benha is in the heart of the Delta, and the land around it is green and full of fields and oranges. |
| voice/ar/crew13_1.mp3 | ar | طنطا مشهورة بمولد السيد البدوي، وناس كتير من كل مصر بتيجي تحتفل فيه. |
| voice/en/crew13_1.mp3 | en | Tanta is famous for the Moulid of Sayyid al-Badawi, and people from all over Egypt come to celebrate it. |
| voice/ar/crew14_1.mp3 | ar | المنصورة اتبنت على ضفة النيل، واسمها «المنصورة» يعني المنتصرة. |
| voice/en/crew14_1.mp3 | en | Mansoura was built on the bank of the Nile, and its name means “the Victorious”. |
| voice/ar/crew15_1.mp3 | ar | دمياط قريبة من البحر، وصيادينها بيجيبوا سمك طازة كل يوم الصبح. |
| voice/en/crew15_1.mp3 | en | Damietta is close to the sea, and its fishermen bring fresh fish every morning. |
| voice/ar/crew16_1.mp3 | ar | في رشيد اتلقى حجر رشيد المشهور، وهو اللي فكّ أسرار كتابة المصريين القدام. |
| voice/en/crew16_1.mp3 | en | The famous Rosetta Stone was found in Rosetta, and it unlocked the secrets of ancient Egyptian writing. |

---

# Phase 2H fragment — archer_bridge «رماة جسر قصر النيل / Qasr El Nil Archers»

## Changes
- **3 new bridges (stages), append-only — bridges 8 → 11:**
  - `game_src/lane_shooter/src/sim.js`: `THEMES.archers.levels` 8 → 11 (the only sim change; `buildRoad`, wind formula and difficulty scaling are untouched, so the new roads come from the existing generator).
  - `game_src/lane_shooter/src/game.js`: three names appended to the archers menu list (existing eight keep their order): **level 9 «جسر إمبابة / Imbaba Bridge»**, **level 10 «جسر ٦ أكتوبر / 6th of October Bridge»**, **level 11 «جسر تحيا مصر / Tahya Misr Bridge»** (finale — fitting: one of the widest cable-stayed bridges in the world).
  - Existing mechanics only (test-asserted): target dummies, number gates, archer cages, weapon crates, grand-target finale; no new kinds or traits. Road lengths continue the curve (580 / 620 / 660 m); winds continue in the same gentle band (0 / −0.7 / −1.4 m/s, test pins |wind| ≤ 1.4). Difficulty rises only via the sim's existing level scaling (target hp + length) — a gentle continuation, no new pressure of any kind.
  - Unlock flow unchanged: `_end` already caps at `names.length`, so completing bridge 8 now unlocks bridge 9. `normalizeSave` untouched (caps already reach 16).
- Kind rules untouched: no fail timers, no lives, targets cost nothing when passed, stars only for completion as before. No per-frame work added (same road generator, same render path).

## Content before → after
- Bridges: **8 → 11** (existing 8 frozen — fingerprint-pinned, see Tests).
- New spoken lines: **none** — the existing VoiceCoach event set (trick/charge/bump/win/lose/count) covers the new bridges; no Add-to-Instinct list for this game.

## Playtime before → after (+ method)
- Method: package robot (the test-suite steering robot) playing the full campaign at 30 Hz sim, seed 5, progressive shop upgrades (bow = min(3, level/2), rank = min(4, level/2)); child estimate = robot ×3 + 20 s/bridge for menus/hints — the same labelled model used across Phase 2G/2H. Child figures are models, not measurements.
- Before: robot times 28.9/33.3/37.8/42.2/46.7/51.1/55.6/60.0 s = **355.6 s** (8/8 won) → child model ≈ **20.4 min**.
- After: + bridges 9–11 at 64.5/68.9/73.4 s → robot sum **562.4 s (+58%)** (11/11 won) → child model ≈ **31.8 min** — in line with the master plan's ≈30 min sketch for this game.
- Honest note: the robot aims optimally and never hesitates at the wind; a young child's real pace will differ. No larger factor is claimed without evidence.

## Tests
- `npm test` in game_src/lane_shooter: **17/17 pass** (13 after the squad_shooter Phase 2H commit, +4 new archer tests; the test file is shared with squad_shooter).
- New: (1) freeze — road fingerprints of the 8 original bridges (seed 5) equal their pre-2H values; (2) new-bridge structure — levels = 11, bridges 9–11 have grand-target boss + targets + gates + cages, only pre-existing kinds/traits appear, winds within the gentle band, lengths monotonic across all 11; (3) old-save migration — a finished 8-bridge save keeps unlocked/stars exactly, `Run` level 10 no longer clamps to 7 and level 99 clamps to 10; (4) scripted campaign — robot crosses ≥10/11 in order with progressive upgrades (measured 11/11) and each new bridge with full upgrades.

## Build
- `npm run build` green — `assets/games/archer_bridge/game.js` **74,125 bytes** (≤ ~200 KB budget). The shared package rebuild also refreshed `assets/games/squad_shooter/game.js` (74,123 bytes; squad content unchanged — the delta is the archers level count/name data in the shared game.js).

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs archer_bridge` → **PASS, 0 page errors**; frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/` eyeballed (menu clean; as with squad_shooter, the harness's generic clicks land on the unaffordable shop button, so its frames are menu frames).
- Seeded captures via own harness `~/tools/recorder/phase2h_archer_captures.mjs` (save seeded: bridges 1–8 finished, 9–11 unlocked; real clicks throughout): `archer_bridge_menu11.png` (8 starred bridges + 3 new unlocked bridges in the second row) and `archer_bridge_bridge11.png` (clicked «المرحلة 11» — Tahya Misr gameplay running: bridge lamps, Nile below, +4/+7 gates, archer cage ahead, squad of 4) — eyeballed clean, 0 page errors.

## NOT tested
- Real phone/tablet or iOS WebView (SwiftShader headless only); no human listened to audio.
- Bridges 9–10 were not click-played in the browser (bridge 11 was, into its opening seconds); full clears of 9–11 are the sim robot's, as in previous batches.
- The HUD wind indicator is still missing (pre-existing polish gap from Batch F, noted in the REVIEW doc — not part of this task).

## Owner questions
1. Dart-side display names for bridges 9–11 in the app registry, if the registry lists stage names (lib/ out of bounds for this batch). The in-game menu names are done (ar).
2. Dedicated skyline/backdrop art for Imbaba / 6th of October / Tahya Misr? Until then the new bridges reuse the shipped code-drawn bridge dressing (lamps, stone parapet, Nile) — consistent with bridges 1–8.

## Add to instinct
- None — no new spoken lines were introduced by this expansion.

---

## Phase 2H fragment — dino_grow «سبينو الصغير / Little Spino» (fossil sites expansion)

## Changes (own paths only)
- `game_src/dino_grow/src/sim.js` — appended 3 levels (ids `siwa`, `dakhla`, `redsea`, append-only; the six existing levels frozen) + one new alpha species `alphaSpino` (power 145, «ناب سيوة / Siwa Fang», reuses the existing `spino` look). `normalizeSave` was already length-generic — no save code change needed.
- `game_src/dino_grow/src/main.js` — three new `LOOK` palettes (siwa: oasis green + teal salt-lake patches; dakhla: green oasis + sand patches; redsea: warm rocky golden-hour, deliberately no lava glow); scenery branches extended for the new ids only (oasis decor for siwa/dakhla, rocky no-glow decor + warm border hills for redsea) — all inside the one-time merged scenery build, zero per-frame work; level-select icon/gradient arrays extended 6 → 9 (🏝️/🦕/⛰️) — without this `showLevels()` would have crashed on the new cards.
- `game_src/dino_grow/test/sim.test.js` — extended (see Tests); one pre-existing assertion updated for the new totals (save stars array 9, damaged-save clamp 9).
- `assets/games/dino_grow/game.js` — rebuilt.
- `docs/REVIEW_dino_grow.md` — Phase 2H section appended; the Batch F remainder item for this game ("6 fossil sites") is closed.
- Commits (local only, branch ai/moss-work): `80cfb48d` sim+tests, `f97a12d3` main+build, `12b302f9` docs.

## Content before → after
- Before: **6 levels, 3 distinct fossil places** — Bahariya Oasis, Wadi El Hitan, Black Desert, each with a harder return visit.
- After: **9 levels, 6 distinct fossil places** (the master plan's target). New sites, existing mechanics only, gentle continuation from Black Desert Peak (start 70 / goal 130):
  - **7. Siwa Oasis / واحة سيوة** — alpha hunt: new alpha Siwa Fang 145 (summoned at power 100), start 75 → goal 146, par 280, half 40. Lake-prey mix (mudbug/frog/swampEgg/compy/gator/ankylo/calf/swampRex/spino). Subtitle fact: Siwa's sand hides fossils of an ancient sea.
  - **8. Dakhla Oasis / واحة الداخلة** — boss 175, 4 bites, start 85 → goal 170, par 310, half 42. Subtitle teaches the real find: Mansourasaurus was discovered in Dakhla.
  - **9. Red Sea Hills / تلال البحر الأحمر** — boss finale 200, 5 bites, start 100 → goal 195, par 350, half 44. Subtitle: the hills hold fossils of an ancient sea.
- Starts/goals/pars/world sizes rise monotonically site by site (pinned by test). Two tuning fixes during development, caught by the new structure test: Siwa's start/world were first set below Black Desert Peak's — raised to 75 / half 40 so the curve never steps backwards.
- Kind rules untouched: no timers, lives, fail states or streaks; stronger creatures still only bump; stars still only from the existing completion formula.

## Playtime before → after (method labelled honestly)
- Method: the test-suite robot (same robot as `sim.test.js`), seeds 1–3, sim-time summed over one full campaign pass. Robot figures are measured; the child figure is a labelled model (robot ×3), not playtesting.
- Before: **248 s robot** per pass (per level ≈83/21/19/70/24/25 s seed-averaged) ≈ **12.4 min child-model**.
- After: **312 s robot** per pass (+64 s, +26%) ≈ **15.6 min child-model**. New sites per robot pass: Siwa ≈14 s, Dakhla ≈23 s, Red Sea Hills ≈27 s.
- Stated plainly: the plan row's "≈25 min" is **not** claimed — a single pass at the child model is ≈15.6 min; reaching ~25 min would rely on replays/exploration, and no padding was added to chase the number.

## Tests
- `npm test`: **17/17 pass** (was 13/13). The pre-existing robot test now completes all 9 levels (normal seeds 1–3 + easy). New:
  - FREEZE test: original six levels pinned verbatim (id/start/goal/par/half, alpha kind+summon, boss power/hp/r, full species tables) + original alpha powers 36/80.
  - New-sites structure: ids/names AR+EN appended in order, subtitles present, six distinct places present across the campaign, monotonic gentle curve, existing-mechanics-only (alpha kinds resolve in SPECIES, boss shape, prey all existing species), winnable prey ladder (best edible gain ≥ 20 per site).
  - Scripted first→last campaign proof: robot plays levels 0→8 in order with save round-trips (`normalizeSave`) asserting the unlock frontier at every step; ends with all 9 starred, unlocked 9.
  - Old-save migration: a finished 6-level save (stars [3,2,3,1,2,3], best, eaten 321, muted) migrates with everything intact, arrays extended to 9, `unlocked = 7` (Siwa opens), new sites locked.

## Build
- `npm run build` green. Built `game.js`: **177,646 B** (was 174,481 B) — inside the ≤200 KB budget. No per-frame changes (palettes/dressing are chosen in the one-time scenery build).

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs dino_grow` → **PASS, 0 page errors** (real menu clicks; level 1 HUD live; frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/`).
- Seeded captures (own script `~/tools/recorder/phase2h_dino_sites.mjs`, 0 page errors), all eyeballed:
  - `dino_grow_levels9_1024x768.png` — level map with a finished-six save: all 9 cards, seeded stars intact on 1–6, Siwa open (🏝️), Dakhla (🦕) and Red Sea Hills (⛰️) locked grey.
  - `dino_grow_siwa_1024x768.png` — Siwa in play: title card + «رمل سيوة بيخبّي حفريات بحر قديم!», teal salt-lake patches, HUD «اهزم الزعيم ١٤٥» / goal pill ١٤٦, hero at full Spinosaurus stage with sail.
  - `dino_grow_dakhla_1024x768.png` — Dakhla in play: boss bar «الزعيم ١٧٥» with 4 hearts, Mansourasaurus subtitle, sandy oasis patches.
  - `dino_grow_redsea_1024x768.png` — Red Sea Hills in play: boss bar «الزعيم ٢٠٠» with 5 hearts, warm brown rocky ground, acacia tree, no lava glow.

## NOT tested
- No real-device/WebView run (headless Chromium/SwiftShader only, as in prior batches); sound not heard.
- New levels not hand-played end-to-end — proven by the robot + scripted campaign tests and spot-entered live in the browser (all three entered in play mode, bosses/alphas wired).
- EN rendering of the new level cards not screenshotted (AR was; EN names pinned by unit tests through the same data).
- fps under 4× CPU slowdown not re-measured on the new sites (no new per-frame cost — same renderer, species models and scenery system; only data + one-time build branches).

## Owner questions
- None blocking. Two notes: (1) the menu PLAY button still starts at `min(unlocked − 1, 2)` (pre-existing behaviour, left untouched) — a player whose frontier is Siwa reaches it via the LEVELS map, not PLAY; flagging in case he wants PLAY to jump to the frontier. (2) The new sites reuse existing species models and scenery systems with new palettes by design; bespoke Siwa salt-lake / Dakhla fossil-bed art would be an art batch if wanted.

## Add to instinct
- **Note first:** the Spinosaurus stage-fact voice lines for this game are **already on the older Phase 2C add-to-instinct list — do NOT duplicate them.** Only the three genuinely new lines below (the new sites' subtitle facts, currently screen-only like the existing sites' subtitles) are new. Speaker: Puck. Screen-only until clips land; no code change needed when they arrive only if a fact-clip hook is added later — today there is no fact-clip playback path in dino_grow, so treat these as optional future lines:
  - `assets/games/dino_grow/voice/ar/fact_siwa_1.mp3` — «رمل سيوة بيخبّي حفريات بحر قديم!»
  - `assets/games/dino_grow/voice/en/fact_siwa_1.mp3` — "Siwa's sand hides fossils of an ancient sea!"
  - `assets/games/dino_grow/voice/ar/fact_dakhla_1.mp3` — «هنا لقوا ديناصور المنصوراصورس!»
  - `assets/games/dino_grow/voice/en/fact_dakhla_1.mp3` — "Mansourasaurus the dinosaur was found here!"
  - `assets/games/dino_grow/voice/ar/fact_redsea_1.mp3` — «تلال البحر الأحمر فيها حفريات بحر قديم!»
  - `assets/games/dino_grow/voice/en/fact_redsea_1.mp3` — "These hills hold fossils of an ancient sea!"

---

# Phase 2H fragment — fashion_queen (wardrobe expansion + style passport)

## Changes
- `game_src/fashion_queen/src/data.js`: +20 append-only Egyptian items in 4 collections (galabeya ×4, pharaoh ×5: gold gown + collar ×2 + nemes ×2, Alexandria ×5: sundress ×3 + sunhat ×2, Nubian ×6: wrap ×2 + crop + longskirt ×2 + bangles), each with a `col` field and the `egypt` tag; new STYLE_NAME entries (galabeya/sundress/collar/nemes); `COLLECTIONS` and the derived `PASSPORT` table (18 entries: 8 themes + 6 worlds + 4 collections, bilingual hints).
- `src/art.js`: code-drawn support for the new styles — galabeya shape + gold embroidery (V-neck, stitched seams, woven hem band), sundress shape + wavy sea hem, the broad striped pharaoh collar (neck), and the striped nemes headdress (head). No new art files.
- `src/logic.js`: `passportState(save)` / `passportCount(save)` — pure derivation from `save.runway` (theme stamps), `save.levels` (world stamps) and `save.favs` (collection stamps; saved looks only). No new save field.
- `src/screens_main.js`: `passportView` (stamped = icon + name + «اتختم!»; locked = ❔ silhouette + hint only) and a menu button with the earned-stamp badge.
- `src/main.js`: `passport` registered in VIEWS. `src/i18n.js`: `m_passport`, `passportHint`, `stampGot`, `tag_egypt` (ar/en).
- `assets/games/fashion_queen/game.js`: rebuilt.

## Content before → after
- Wardrobe items: 129 → 149 (+20, +15.5%); collections: 0 → 4 Egyptian collections; runway themes 8 (unchanged); worlds 6 (unchanged); collection screens: 0 → 1 style passport with 18 stamps.

## Playtime before → after (MODEL, not measured)
- Basis: the game's own structure. Before: open-ended dress-up over 129 items + 30 world levels + 8 repeatable shows (the master plan already rates it "hours").
- After (model): the passport adds a directed completion layer — 8 shows ≈ 2–3 min each incl. dress-up (~20 min), 4 collection looks ≈ 5 min each to compose + save (~20 min), and a reason to finish all 6 worlds (existing content). Estimated net-new directed play ≈ +30–45 min on top of the existing hours; no target was set for this game in 2H, nothing padded.

## Tests
- `npm test`: 21/21 green (16 pre-existing + 5 new): (1) freeze — the 129 original item ids byte-identical and first, originals carry no `col`; (2) collection completeness — 20 items, 4 collections, named styles/colours, free/owned, `egypt` tag; (3) kind scoring — pharaoh set = 3-star royal look, Alexandria set beats an empty look at the beach; (4) passport derivation — 18 stamps, theme/world/collection rules incl. "wearing without saving does not stamp"; (5) migration — a hand-built pre-2H save keeps coins/runway/levels, its saved Nubian-wrap look survives cleanLook, stamps are earned retroactively, the save shape gains no passport/stamps field, and derivation is stable across a save/load round-trip.

## Build
- `npm run build` green. game.js 200,222 → 207,588 bytes (+7,366, +3.7%). Honest note: the game already sat on the ~200 KB soft line before 2H; the delta is item data + one screen + three small canvas drawing branches, zero new asset files.

## Verify
- `node phase2h_verify.mjs fashion_queen` → PASS, 0 page errors, frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/` (menu → Play → closet click-flow).
- Seeded captures (script `~/tools/recorder/p2h_fq_capture.mjs`, save seeded via `window.crStart`): `fashion_queen_p2h_menu_pharaoh.png` (passport button, badge 5), `fashion_queen_p2h_passport.png` (5/18 stamps: princess + beach themes, Fashion City world, galabeya + Alexandria collections from seeded saved looks; locked entries show ❔ + hint only), `fashion_queen_p2h_closet_egypt.png` (dress grid scrolled to the end: galabeya, sundress and Nubian wrap thumbnails render in the existing doll art). 0 page errors in the capture run; passport innerText cross-checked (٥/١٨).

## NOT tested
- Real device / WebView.
- The stage doll wearing the nemes + collar at full size in landscape captures: the menu/closet stage shows no visible doll in headless landscape captures — checked against the pre-2H HEAD build (pathspec stash, same capture script, identical pixel-column profile of 43 distinct colours), so this is a pre-existing capture-setup quirk, NOT a 2H regression. The new head/neck pieces were eyeballed through the thumbnail drawing path (same drawDoll code) and unit-level item/style checks. Capture kept: `fashion_queen_p2h_menu_HEAD.png`.
- English UI of the passport screen (Arabic captured; strings are bilingual in data/i18n and the i18n completeness test covers the keys).

## Owner questions
- None blocking. Optional taste call: should a collection stamp also count the *current* look once it is saved as a favourite is required today — if the owner prefers "worn once is enough", it is a one-line change in `passportState`.

## Add to instinct
New spoken lines are screen-only until clips land (Puck, girl voice as per the game's existing VoiceCoach set). Paths under `assets/games/fashion_queen/voice/<lang>/<file>.mp3`:
- ar `passport_open.mp3`: «جواز الأناقة بتاعك! اجمعي الأختام من العروض والعوالم والإطلالات المصرية»
- en `passport_open.mp3`: "Your style passport! Collect stamps from shows, worlds and Egyptian looks"
- ar `stamp.mp3`: «ختم جديد في جواز الأناقة! برافو يا ليلى»
- en `stamp.mp3`: "A new stamp in your style passport! Bravo, Layla"
- ar `egypt_look.mp3`: «إطلالة مصرية جميلة! الجلابية والدهب الفرعوني يجننوا عليكي»
- en `egypt_look.mp3`: "A beautiful Egyptian look! The galabeya and pharaoh gold look wonderful on you"
(Not wired into the VoiceCoach clip map yet — wiring waits for the clips so no silent 404s are introduced.)

---

# Phase 2H fragment — girls_world «عالم نور / Nour's World»

## Commits (local, ai/moss-work — ⚠️ staging race note)
- `d841defa` — src/world/main.js + test/world.test.js (clean, only my paths).
- `a55c4727` — ⚠️ RACE: a concurrent worker held `.git/index.lock`; my `git add docs/REVIEW_girls_world.md` failed under the lock and my commit then landed with the OTHER worker's already-staged index. The commit (message "girls_world Phase 2H: review section for second layers") actually contains: my `assets/games/girls_world/game.js` (correct content, verified in the stat) **plus the pearl_divers worker's staged `assets/games/pearl_divers/game.js` and `game_src/pearl_divers/src/main.js`** — their files committed intact but under my message, possibly before that worker intended. I did not rewrite history (other workers active, no force rules). Orchestrator: please let the pearl_divers worker know their source+build are already committed in a55c4727.
- `c8e20d5d` — docs/REVIEW_girls_world.md only (verified via show --stat). All girls_world paths clean afterwards.

## Changes
- `game_src/girls_games/src/world/main.js` ONLY (plus its test file). **No sister game source was changed, no sister build was run, no sister output staged.** No shared girls_games file was touched — the layers live entirely in the world file (the world imports `FRIENDS` from `../party/main.js`, a read-only import that already exported it; party source unchanged).
- Six second layers (`DEEP_LAYERS` + pure `DeepRoom` model), one per door, reached from INSIDE the room: `_open()` adds a pulsing «فيه أكتر جوه / More inside» pill (`.gw-deep-btn`, z-20 on the world root) to the open room; tapping it opens the world's overlay layer (`.gw-deep`, z-30); the layer's back arrow — and `window.__gameBack`, which now closes the layer before the room — returns to the room still mounted and untouched underneath. `_close()` removes pill + layer.
  - dress → 🎀 The runway (find 5 party things in gift boxes) — gift: look
  - salon → 🪞 The mirror room (find 5 hair treasures) — gift: hairdo
  - pet → 🧸 The play corner (find 5 toys) — gift: friend (rotates FRIENDS)
  - cupcake → 🫖 The tea table (set 5 places) — gift: cupcake
  - garden → 🌷 Garden seasons (two-tap grow: seed → bloom; tulip, sunflower, baladi rose, daisy, Nile lotus) — gift: flower (colour rotates)
  - party → ⛵ The Nile felucca at sunset (board 5 guests; the plan's "party integrator sailing on a Nile felucca") — no bag gift; the sail is the reward
- Completion (all 5 spots found): +1 completion star for that door (same rule as the rooms), visit counted in the save, one bag gift via the existing `addItem`. No timers, no lives, no streaks, no losing; a found spot can never be lost; re-entering starts a fresh visit.
- Dressing is code-only: per-layer CSS gradient sky + emoji spots (≥64px), zero new art files, zero per-frame work (DOM built once per open; taps mutate one button).
- Save: append-only `deep: {door: completions}` added to `normalizeSave`, cleaned/clamped exactly like `stars`.

## Content before → after
- Before: hub → one room per door (6 places each) → party integrator room. Plan's "second layers behind each door" and "felucca at sunset" listed NOT done.
- After: hub → room → second layer per door (6 new named bilingual places, 30 spots; garden layer has a distinct grow mechanic, felucca a boarding mechanic), all feeding the same BAG meta-loop.

## Playtime before → after (MODEL — stated basis, not a measurement)
- Before: plan figure ≈30 min + free play for the hub.
- Model for the addition: 5 spots per layer (garden 10 taps) × ~4–8 s toddler tap-and-delight per spot ≈ 0.5–1 min per layer visit; a full six-layer sweep ≈ +4–6 min of directed content, repeatable per visit. No timed play session was measured.

## Tests
- `npm test` in game_src/girls_games: **32/32 pass** (26 baseline + 6 new, all in test/world.test.js; sister suites untouched and green).
- New tests: (1) freeze — LEVELS id/folder/ar/en byte-pinned for all six doors; (2) DEEP_LAYERS shape — exactly one layer per door, bilingual, 5 spots each, party layer is "The Nile felucca"; (3) DeepRoom — spot counts once, repeat tap is a gentle no-op, completion needs all 5, 'done' on the last; (4) DeepRoom garden — two-tap grow (grew → found); (5) save migration — old save without `deep` gains zeros and keeps stars+bag, damaged `deep` cleaned/capped; (6) wiring — world source contains the pill, _openDeep/_closeDeep, data-deep-layer.

## Build
- `npm run build:world` green (build:world only; package `build` is an alias of it). Built `assets/games/girls_world/game.js`: **192,037 bytes** (was 182,846; +9,191) — inside the ~200KB budget.

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs girls_world` → **PASS, 0 page errors**; frames 844×390 / 1024×768 / 1366×1024 in ~/workspace/projects/audit/shots_phase2h/ (eyeballed: dress room with the new pill bottom-left, clean).
- Own real-click capture `~/tools/recorder/p2h_girls_capture.mjs` → **DEEP-CAPTURE PASS, 0 errors**: dress→runway, garden→seasons, party→felucca each driven hub-door click → pill click → all spots tapped → 5/5 found + star banner («لقيتي كل حاجة!» / «الفلوكة ماشية وقت الغروب!») → back arrow → room alive underneath (25–40 buttons) → hub restored with 6 doors. Frames `girls_world_deep_{hub,dress_runway_open,dress_runway_done,garden_seasons_open,garden_seasons_done,party_felucca_open,party_felucca_done}.png` eyeballed (sunset felucca covers, labelled garden blooms, runway gift boxes all render correctly; one label-size nit found and fixed, then re-verified).

## NOT tested
- Salon, pet and cupcake layers were not individually click-driven (same world code path as the three driven doors; their rules are unit-tested). Their entry pill may overlap a room's own bottom-left button in those rooms — not frame-checked.
- No real device / WebView. New layer lines are screen-only (no clips yet — see Add to instinct).
- The plan row's 43-webp compression pass remains undone (out of this task's scope).

## Owner questions
- None blocking. One judgement call to flag: finishing a second layer can be repeated on each fresh visit and gives a star + bag gift each time — this matches the sister rooms' own "star per finished outfit/party" behaviour; if the owner wants layers to award only once ever, the `awarded` gate can move into the save's `deep` count in one line.

## Add to instinct (Puck, screen-only until clips land)
World hub voice folder convention: `assets/games/girls_world/voice/<lang>/<file>.mp3`. Lines (layer-open line per door + two shared completion lines):
- assets/games/girls_world/voice/ar/deep_dress_open.mp3 — «ممر العرض! افتحي الهدايا وشوفي إيه جواها!»
- assets/games/girls_world/voice/en/deep_dress_open.mp3 — "The runway! Open the gifts and see what's inside!"
- assets/games/girls_world/voice/ar/deep_salon_open.mp3 — «غرفة المرايات! إيه الكنوز اللي مستخبية هنا؟»
- assets/games/girls_world/voice/en/deep_salon_open.mp3 — "The mirror room! What treasures are hiding here?"
- assets/games/girls_world/voice/ar/deep_pet_open.mp3 — «ركن اللعب! يلا نلاقي اللعب كلها!»
- assets/games/girls_world/voice/en/deep_pet_open.mp3 — "The play corner! Let's find all the toys!"
- assets/games/girls_world/voice/ar/deep_cupcake_open.mp3 — «طاولة الشاي! جهزي الطاولة حاجة حاجة!»
- assets/games/girls_world/voice/en/deep_cupcake_open.mp3 — "The tea table! Set the table, one thing at a time!"
- assets/games/girls_world/voice/ar/deep_garden_open.mp3 — «مواسم الجنينة! دوسي على البذرة مرتين عشان تفتح!»
- assets/games/girls_world/voice/en/deep_garden_open.mp3 — "Garden seasons! Tap each seed twice to make it bloom!"
- assets/games/girls_world/voice/ar/deep_party_open.mp3 — «فلوكة النيل! ركبي الضيوف كلهم عشان نمشي وقت الغروب!»
- assets/games/girls_world/voice/en/deep_party_open.mp3 — "The Nile felucca! Board all the guests so we can sail at sunset!"
- assets/games/girls_world/voice/ar/deep_complete.mp3 — «برافو! لقيتي كل حاجة!»
- assets/games/girls_world/voice/en/deep_complete.mp3 — "Bravo! You found everything!"
- assets/games/girls_world/voice/ar/deep_felucca_complete.mp3 — «الفلوكة ماشية على النيل وقت الغروب! يا سلام!»
- assets/games/girls_world/voice/en/deep_felucca_complete.mp3 — "The felucca is sailing on the Nile at sunset! How lovely!"

---

# Phase 2H fragment — ball_scoop «جولة الكورنيش / Corniche Scoop Tour» (30-stop tour card)

## Changes (own paths only)
- `game_src/ball_scoop/src/sim.js` — new `STOPS` table (30 stops, append-only: stop n = level n−1 forever), each with ar+en name and one true one-line fact (ar+en, display-only); new pure `tourCards(save)` deriving the whole card from the existing save (no new persistence). Earned = level finished (stars ≥ 1, completion only). Locked cards' facts are **not returned** by the derivation (`factAr/factEn: null`).
- `game_src/ball_scoop/src/main.js` — 4 display-only i18n keys (`tour`, `tourSub`, `cardLocked`, `newCard`); menu gains an «✉️ بطاقة الجولة n/30» button (live earned count); new paged `showMenu('tour')` screen (one page per theme leg, same nav/dots pattern as the level grid): earned cards are cream postcards with theme icon + stop name + earned stars + fact; locked cards are grey grayscale silhouettes («؟؟؟» + «سرّي لسه!»). The tour opens on the player's current leg. First finish of a stop adds an «✉️ بطاقة جديدة وصلت! <stop>» pill to the results card. Tour CSS in `EXTRA_CSS` (`.bs-tour/.bs-tcard/.bs-newcard`), tightened once so both rows of a leg show in the panel.
- `game_src/ball_scoop/test/sim.test.js` — +6 tests (below).
- `assets/games/ball_scoop/game.js` — rebuilt.
- `docs/REVIEW_ball_scoop.md` — Phase 2H section appended; the Phase 2D "Not done (Batch F)" note now points to it.
- No levels, roads, goals, physics, saves or art changed. No per-frame work added: the tour is DOM built once per screen open; `tourCards()` runs only on menu/results renders. Hot physics loop untouched.

## The stops (content before → after)
- Before: **30 levels, 0 named stops** — levels were numbers inside 5 named theme worlds; the Phase 2D note promised "each level a Corniche stop from Qaitbey to Montazah" but it was never built.
- After: **30 named stops — the honest full 30, no padding**, because the game already had exactly 30 levels. Six stops per theme leg, matched to what each leg actually shows (Phase 2B pano truth):
  1. **Qaitbey Coast (Alexandria Corniche, west→east, as promised):** Qaitbey Citadel → El Anfoushi → Bibliotheca Alexandrina → Stanley Bridge → San Stefano → Montazah Palace.
  2. **Khan el-Khalili (Old Cairo):** Khan el-Khalili → Al-Azhar → Al-Muizz Street → Bab Zuweila → Ibn Tulun → Citadel of Saladin.
  3. **Catherine Snow (Sinai):** Saint Catherine's Monastery → Mount Moses → Mount Catherine → Coloured Canyon → Dahab Blue Hole → Ras Mohammed.
  4. **Moulid Funfair:** Tanta → Sayyida Zaynab → Desouk → Luxor (Abu El-Haggag) → Al-Hussein → Sidi Gaber moulids.
  5. **Rainbow Sky Road (Egypt under the sky):** Cairo Tower → Giza Pyramids → Siwa Oasis → Black Desert → Wadi El-Hitan → Aswan Sky.
- Every fact is a conservative, verifiable one-liner (e.g. Mount Catherine is Egypt's highest peak; the Great Pyramid was the world's tallest building for 3,800+ years; Ras Mohammed is Egypt's first national park).

## Playtime before → after (method labelled honestly)
- Method: the game's own sim robot driver (`robotRun`, 30 Hz steps) summed over all 30 levels, measured this session: **1,736.6 s ≈ 29 min** of perfect play for the full campaign (per level 25.7 s → 89.7 s, rising with road length). Child figure is a **model**: robot ×2 for pauses, imperfect steering, wall losses and replays ≈ **58 min** to complete the whole tour card.
- Before → after: **unchanged in raw minutes** — no level was added, removed or altered, so no bigger figure is claimed. What changed is the goal structure: before, the 30 levels were just a numbered grid; now finishing them completes a named 30-stop Egyptian tour with a collectible card per stop.

## Tests
- `npm test`: **16/16 pass** (was 10/10, +6 new), run twice (before and after the layout tweak):
  1. **Freeze** — levels/roads/goals byte-identical: `buildRoad` thing counts + lengths for levels 1/8/30 (22/230, 43/412, 108/984), `goalFor(0)=150`, `goalFor(29)=700`, theme keys unchanged.
  2. **Stop table** — exactly 30 stops, unique names, ar+en names+facts on all, card leg follows the level's theme, Corniche leg order Qaitbey→Montazah pinned.
  3. **Derivation** — fresh save: 30 locked, all facts null; partial save: only finished stops open with stars/best/facts, mid-tour unearned cards stay secret; full save: all 30 earned.
  4. **Old-save migration** — a pre-tour legacy save (`unlocked 5`, stars on 1–4, best/coins/upgrades/muted) normalizes identically and gains exactly cards 1–4 for free; damaged saves clamp safely.
  5. **Scripted campaign proof** — the robot plays levels 1→30 in order under main.js's own progression rule (each level asserted open when reached, `_done` save updates mirrored), asserting the earned-card count grows by exactly one per level and the tour completes at 30/30.
  6. **Menu wiring** — main.js contains the tour screen, the save-derived call and the i18n title.

## Build
- `npm run build` green. Built `game.js`: **156,573 B** (≤ ~200 KB budget kept).

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs ball_scoop` → **PASS, 0 page errors** (real menu clicks; menu shows the new «بطاقة الجولة ٠/٣٠» button; frames at 844×390, 1024×768, 1366×1024 in `~/workspace/projects/audit/shots_phase2h/`, eyeballed — menu clean at 844×390).
- Own seeded captures (`~/tools/recorder/phase2h_ball_scoop_shots.mjs`, 0 page errors), all eyeballed:
  - `ball_scoop_tour_fresh.png` — fresh save: leg 1 page, all 6 cards grey silhouettes with 🔒/؟؟؟/«سرّي لسه!».
  - `ball_scoop_tour_seeded_leg1.png` — save with levels 1–8 finished: all six Corniche postcards earned with names, stars and facts readable.
  - `ball_scoop_tour_seeded.png` / `ball_scoop_tour_seeded_p2.png` — leg 2 (Old Cairo): stops 7–8 earned with facts, stops 9–12 still secret silhouettes.

## NOT tested
- No real-device/WebView run (headless Chromium/SwiftShader only, as in prior batches).
- EN tour screen not screenshotted (AR was; EN strings/facts go through the same i18n path and are asserted in tests).
- The full 30-level campaign was not played end-to-end by hand in the browser — proven by the sim campaign test; the tour screen itself was reached by real clicks in captures.
- At 1024×768 the tour panel scrolls for the last row's facts — identical behaviour to the game's existing level/shop panels in this skin (shared `.bs-card` is `overflow-y:auto`); both card rows themselves are visible after the layout tightening.
- Sound not listened to by a person (audio untouched; no new clips).

## Owner questions
- None blocking. Optional: the leg-4 stops are moulid celebrations rather than places you can point at on a map — they match the funfair world the levels show. If a purely geographic leg is preferred, the names are a one-table edit in `STOPS` (ids/order stay frozen).

## Add to instinct
- None — no new spoken lines. All new text (tour title/subtitle, secret line, new-card line, the 30 stop names and facts) is display-only via the existing i18n mechanism; existing VoiceCoach events/clips are unchanged. If a spoken celebration for completing the whole tour is ever wanted, it would be one new clip kind wired when the clip lands — not requested now.

## Commits (local only, branch ai/moss-work)
- `5c4a9c5f` ball_scoop: add 30-stop Corniche tour card (save-derived, Phase 2H)
- `15c1d0ca` ball_scoop: rebuild game.js with the tour card
- `8462e2ee` ball_scoop: tighten tour card layout so a full leg fits the panel
- `b4c779dc` ball_scoop: rebuild game.js (tour card layout)
- (docs commit for REVIEW_ball_scoop.md follows this fragment)

---

# Phase 2H fragment — summit_rush «قمة سانت كاترين / Catherine Summit» (3 peaks + base camp)

## Changes
- **Architecture followed:** the game is a course list (not an endless climber), so peaks are
  formalised as an append-only `PEAKS` table in `src/sim.js` grouping course ids — no zoning
  retrofit. Courses 1–5 (Catherine) are frozen; 8 new courses appended (ids 6–13).
- **Peak 2 — Abbas Pasha (courses 6–9):** dawn-gold sky/fog + warm sun tint, rocky dressing
  (pine probability 0.75→0.30, rock 0.20→0.55, same rng-call sequence shape), crimson flags,
  stone-coloured summit arch (the palace ruins). Twist: **wind gusts** — sim state on gust
  courses only: every 7–12 s a 2.2 s gust pushes every unfinished runner sideways at 8 m/s
  (≈0.4 m net for the child against full steering, more for softer-steering rivals); emits a
  `gust` event → screen float «رياح الجبل! 💨» + the existing synth tailwind sound. Gust
  scheduling uses its own rng stream so frozen courses' hazard sequences are byte-identical.
- **Peak 3 — Mount Safsafa (courses 10–13):** green sunset palette, code-drawn **willow**
  trees (`makeWillow`) instead of pines, green flags, green stone arch. Twist: **crystal
  trails** — new optional `crysGap` course field densifies `layCourse` crystal lines
  (164–208 crystals/course vs 66–101; default [22,40] reproduces the original spacing
  exactly), more boost pads, wider (gentler) hazard gaps, slightly softer rivals.
- **Sled-home bonus (plan's "sled-home bonuses"):** on each peak's final course (5/9/13),
  reaching the summit enters a new sim state `sled`: 170 m descent at 17 m/s (~10 s) on a
  code-drawn wooden sled (`makeSled`), steering through a deterministic line of home
  crystals (+5 each, `sledcrystal` events). No hazards/hearts in the descent. Place is fixed
  at the summit; `finish` fires at the bottom. Win card gains a 🛷 sled-crystals stat; sled
  crystals add into the save's crystal total. Camera flips uphill, HUD clock shows 🛷,
  runner turns to face downhill.
- **Base-camp hub (menu):** three peak tabs (🔒 locked / ⛰️ open / 🏔️ completed) that scope
  the course chips to the selected peak, plus a camp strip — 🏕️ camp · 💎 save crystals ·
  🏔️ peaks completed x/3 · 🛷 sled rides home — **all derived from the existing save**
  (`best` + `crystals`); zero new persistence. Landscape menus use a 2-column chip grid so
  5 chips + camp fit at 844×390. Peak tabs moved below the logo after the first capture
  showed them crossing the title.
- **i18n:** course names c6–c13, peak names, camp/gust/sled strings, ar+en.
- Kind rules untouched: no timers, lives, streaks or fail states added; gusts/sled cannot
  end a run. No per-frame rebuilds: sled/gust state is plain sim fields; new meshes are
  built once in `_buildWorld`; the loop only toggles visibility/positions as before.
  No art files added — all new dressing is code-drawn; the 3 existing panos are reused.

## Content before → after
- Courses: **5 → 13** (Catherine 5 frozen, Abbas 4, Safsafa 4), ids append-only 1–13.
- Peaks: **1 (implicit) → 3 named peaks** with distinct palette/dressing/twist each.
- Endings: summit-only → summit + **sled ride home on the 3 peak finals**.
- Menu: flat course list → **base-camp hub** (peak tabs + per-peak courses + camp stamps).
- Save: unchanged shape `{unlocked, best, crystals, muted}`; cap auto-grows 5 → 13.

## Playtime before → after (method labelled)
- Method: the game's own careful robot (test-suite robot, extended to lean against gusts
  and chase sled crystals) plays every course at seeds 1–3, median race time + 3 s
  countdown per course. **Robot figures are measurements; child figures are a model.**
- Before: robot **4.5 min** for the whole game (5 courses). Child model = robot × 1.5
  (runner speed is fixed; the factor covers child wipeouts at ~2 s each and missed
  boosts) → **≈6.8 min**.
- After: robot **13.5 min** for 13 courses (Catherine 4.5, Abbas 4.5, Safsafa 4.5;
  sled rides contribute 30 s). Child model × 1.5 → **≈20 min** — the plan's ≈20 min
  target, reached by the model, not padded: the robot number is what it is (13.5).

## Tests
- `npm test`: **18/18 pass** (was 11, +7 new; suite ~30 s — robot campaign tests).
  - Freeze: COURSES[0..4] deep-equal to pre-2H values; `layCourse(course 1, seed 7)`
    snapshot (66 crystals, first crystal exact).
  - Peaks: PEAKS structure, append-only ids 1–13, Abbas `gusts` flags, Safsafa `crysGap`
    + crystal-count > 1.5× Catherine, gentle length continuation (in-peak growth,
    ≤70 m restart at a new peak).
  - Unlock chain + old-save migration: pre-2H save (all 5 won, unlocked 5) → unlocked 6;
    best{9} → 10; best{13} → 13; winning course n opens exactly n+1 for all n.
  - Gusts: fires once per gust, displaces the runner >0.3 m (measured ~0.4 m), race
    continues; a Catherine race never gusts in 30 sim-seconds.
  - Sled: course 5 playthrough passes through `sledstart`/`sledcrystal`, robot gathers
    home crystals, ends `won` at SLED_LEN below the summit; course 1 never sleds.
  - Robot wins all 8 new courses (seeds 1–2, place ≤3); the pre-existing top-two robot
    test also passes across all 13 courses unscoped.
  - Scripted campaign: courses 1→13 in unlock order (seed 7), each asserted locked
    before its turn and won on it; final save has all 13 bests.
  - Two old assertions updated for the expansion: save cap 5→13 behaviour and the
    anchor test's course count 5→13 (Catherine name assertions unchanged).

## Build
- `npm run build` green; built `assets/games/summit_rush/game.js` = **144.0 KB** (≤ ~200 KB).

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs summit_rush` → **PASS, 0 page errors**,
  frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/`.
- Seeded captures (full-save restart via `crStart`, plus a forced-countdown summit jump
  for the sled): `summit_rush_hub_camp.png` (Safsafa hub, camp strip reads 💎 ٤٣٢ ·
  🏔️ ٢/٣ · 🛷 ٢), `summit_rush_abbas_menu.png` (medals on chips, red flags, rocks),
  `summit_rush_safsafa_menu.png` (willows, green flag), `summit_rush_sled.png` (live
  `race.state === 'sled'` read back from the page, camera looking down the slope at the
  crystal line, 🛷 in the clock, 0 errors).
- Eyeball fixes made from frames: peak tabs moved out of the logo title; landscape chip
  grid added after the 844×390 frame showed the 5th chip + camp pushed off-screen.

## NOT tested
- Real device / real WebView (headless SwiftShader only; game-time runs slow there, so
  the sled capture used a forced countdown skip + summit teleport — the sled state,
  camera and crystals are real, the climb to that summit in that capture is not).
- The win card's new 🛷 stat row was not captured (sim + code path tested; the card
  itself is the pre-existing verified card with one added stat).
- Easy mode (age ≤4) with gusts: gusts apply in easy mode too (they cannot fail a run);
  not separately robot-tested.
- The monastery bell from Phase 2D's Batch F note is still not built.

## Owner questions
- None blocking. One taste call made solo, flagging it: Abbas Pasha is peak 2 and Safsafa
  peak 3 per the master plan's own ordering (Catherine, Abbas, Safsafa) — the plan's
  ≈20 min assumed that order and the child model lands on it.

## Add to instinct
New spoken lines are screen-only until recorded (Puck, existing VoiceCoach categories do
not cover them; wire as new `gust`/`sled` clip categories when the files land):

| File | Text |
|---|---|
| `assets/games/summit_rush/voice/ar/gust_1.mp3` | الله! رياح الجبل بتهب! اتمسّك كويس! |
| `assets/games/summit_rush/voice/en/gust_1.mp3` | Whoa! The mountain wind is blowing! Hold on tight! |
| `assets/games/summit_rush/voice/ar/sled_1.mp3` | يلا بينا! نزول بالمزلجة لحد المعسكر! |
| `assets/games/summit_rush/voice/en/sled_1.mp3` | Here we go! Sled ride home to base camp! |

---

# Phase 2H — splash_race («جولة مياه مصر / Egypt Waters Tour»): stamp collection album

## Changes
- `game_src/splash_race/src/sim.js`: added `STAMPS` (one definition per tour round: icon + one true fact ar/en + hint ar/en, aligned by round id with `ROUNDS`) and `stampEntries(save)` — a pure derivation in the sky_jumper passport / ocean_defense album pattern. **No new persistence and no change to `normalizeSave`** (justified: the save already records everything needed — see basis below).
- `game_src/splash_race/src/main.js`: menu gains a «🏅 ألبوم أختام المياه / Water Stamps Album (n/6)» button; new `showAlbum()` screen; results card gains an album button. Earned cards: icon + place name + fact + «اتختم! ✓». Locked cards: grey silhouette (🔒 + ؟؟؟) + hint only.
- `game_src/splash_race/src/i18n.js`: 4 new keys (`album`, `albumSub`, `stampGot`, `back`).
- `game_src/splash_race/src/ui.js`: album CSS only (`.sp-album` grid, `.sp-card .fact/.got`, `.sp-card.lock` grey) appended to CSS3.
- `game_src/splash_race/test/sim.test.js`: +2 regression tests (content freeze; derivation/migration/no-leak/purity).
- `assets/games/splash_race/game.js`: rebuilt bundle.
- `docs/REVIEW_splash_race.md`: Phase 2H section appended.

**Derivation basis (exactly):** a round counts as finished when `stamps[id]` is set (the Phase 2D finisher's stamp, written on *every* finish) **OR** `stars[id] > 0` (stars are only awarded in the results step of a finished, qualifying race — so pre-stamp saves that qualified still show their stamps). Locked entries return only `{ roundId, unlocked:false, hint }` — the derivation does not return the fact or icon at all for locked stamps, so nothing can leak. Stamps reward finishing/collecting only — never speed, place, or beating others; no timers/lives/streaks added; no per-frame work added (album is a static menu screen).

## Content before → after
- Races/rounds: 6 → 6 (unchanged, byte-identical — pinned field-by-field by test: names, swimmer counts, qualify, lengths, bpm, obstacle counts).
- Collection: finisher's stamp shown transiently on the results card only → persistent menu-reachable album with 6 stamps (icon + name + true fact ar/en each).
- Save format: unchanged (`{ unlocked, stars, stamps, muted }`).

## Playtime before → after (method labelled honestly)
- **Collection layer over existing content — no new races, no added racing minutes claimed.**
- Existing campaign measured by the game's own robot (`npm test`, robot swimmer, seeds 1–4): round times ≈24–26 s / 26–29 s / 28–32 s / 29–32 s / 29–33 s / 31–32 s → ≈2.8–3.1 min of pure robot racing for the full 6-round tour (excluding countdowns, menus and results). A child will take several times longer. Before = after (identical content).
- The album itself adds browsing/collection time only, not measured.

## Tests
- `npm test` in `game_src/splash_race`: **9/9 pass** (7 pre-existing + 2 new Phase 2H tests).
  - Freeze test: all ROUNDS fields byte-identical; STAMPS aligned 1:1 with ROUNDS, facts/hints present in both languages.
  - Derivation test: fresh/empty save → all locked with keys exactly `{hint, roundId, unlocked}` and no fact/icon substring anywhere in the locked JSON; stamps{1,3} → exactly those earned with their own facts; **old-save migration**: stars-only save `{stars:{1:2, 2:1}}` (no stamps field) → rounds 1–2 earned; full stamps → 6/6; garbage stamps/stars fields earn nothing; derivation does not mutate its input; `normalizeSave` output unchanged.

## Build
- `npm run build` green. Built `game.js`: **145,987 B (~143 KB)**, was 138,130 B (+7,857 B for the album) — within the ≤ ~200 KB budget.

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs splash_race` → **PASS, 0 page errors**; real clicks (Swim ▶ → race HUD, pause panel); frames at 844×390 / 1024×768 / 1366×1024 in `~/workspace/projects/audit/shots_phase2h/` — eyeballed: race HUD + pause render correctly.
- Seeded album captures (script `~/tools/recorder/p2h_splash_album.mjs`, real click on the album button via `window.crStart` with a seeded save):
  - `splash_race_album_fresh.png`: 6 cards, 6 locked — 🔒 + ؟؟؟ + hint only, no facts. 0 errors.
  - `splash_race_album_seeded.png`: save `{stamps:{1,3}, stars:{5:2}}` → **3/6 earned** (rounds 1+3 via stamps, round 5 via the pre-stamp stars path), facts shown only on earned cards. 0 errors. Eyeballed both frames: earned cards colourful with icon/name/fact/«اتختم! ✓», locked cards grey.
  - Note: at 1024×768 the album panel scrolls (existing `.sp-panel` overflow:auto) — second row reached by scrolling.

## NOT tested
- Real device / real WebView.
- Album screen in English (strings exist for all keys; captures were Arabic).
- A full human playthrough finishing all six rounds to fill the album organically (derivation + seeded saves cover the logic; the robot covers finishing every round).
- Portrait orientation.

## Owner questions
- None blocking. Optional taste call: the album panel scrolls on shorter landscape screens rather than shrinking the cards — fine as-is, can tighten card size later if the owner prefers all six visible at once.

## Add to instinct
Speaker: **Puck** for all lines. Facts are **screen-only until these clips land** — no listen button is wired yet; when the clips arrive, wire tap-to-listen on earned album cards exactly like ocean_defense's reef guide. Paths: `assets/games/splash_race/voice/<lang>/<file>.mp3`.

| file | lang | text |
|---|---|---|
| stamp1_1 | ar | نهر النيل بيجري في مصر من الجنوب للشمال، وبيصب في البحر المتوسط. |
| stamp1_1 | en | The Nile flows through Egypt from south to north, into the Mediterranean Sea. |
| stamp2_1 | ar | الفيوم واحة خضرا مشهورة بشلالات وادي الريان الجميلة. |
| stamp2_1 | en | Faiyum is a green oasis famous for the pretty Wadi El Rayan waterfalls. |
| stamp3_1 | ar | بحيرة قارون في الفيوم من أقدم البحيرات الطبيعية في مصر، وطيور النحام بتيجي تعيش عندها. |
| stamp3_1 | en | Lake Qarun in Faiyum is one of Egypt's oldest natural lakes, and flamingos come to live by it. |
| stamp4_1 | ar | عيون موسى في سيناء عيون مياه طبيعية وسط النخل، قريب من قناة السويس. |
| stamp4_1 | en | Moses Springs in Sinai are natural springs among palm trees, near the Suez Canal. |
| stamp5_1 | ar | أسوان مدينة في جنوب مصر على النيل، مشهورة بجزرها ومراكبها الشراعية البيضا. |
| stamp5_1 | en | Aswan is a city in the south of Egypt on the Nile, famous for its islands and white sailboats. |
| stamp6_1 | ar | البحر الأحمر مشهور بشعابه المرجانية الملونة وأسماكه الكتير الملونة. |
| stamp6_1 | en | The Red Sea is famous for its colourful coral reefs and its many colourful fish. |

Full paths: `assets/games/splash_race/voice/ar/stamp<N>_1.mp3` and `assets/games/splash_race/voice/en/stamp<N>_1.mp3` for N = 1..6 (12 files total).

---

# Phase 2H fragment — pearl_divers («غوّاصو لؤلؤ البحر الأحمر / Red Sea Pearl Divers»)

## Changes
- **Depth-zone ladder (sim):** `LEDGES` extended append-only from 4 → 6 rungs. New deeper zones: `giftun` «حدائق جفتون — الغردقة / Giftun Coral Gardens — Hurghada» (pearl 52,000, open 320,000, hire 800,000, up 1,100,000, clam 2.7) and `ras_temple` «معبد رأس محمد الغارق / Ras Mohammed Sunken Temple» (pearl 210,000, open 900,000, hire 2,400,000, up 3,200,000, clam 3.0). Gentle curve: pearl ×4 per new zone (old steps were ×5), clam time +0.3 s/zone. `depthOf(i)` = (i+1)×10 m label, drawn beside each zone name on the canvas.
- **Sequential unlock:** `cost('area')` now returns null unless the zone is the next rung — zones unlock up the ladder in order; cash can no longer skip a rung. `RIVAL_GOAL` (1,500,000) untouched.
- **Pearl album (sim + main):** new `ZONE_FACTS` (icon + true one-line fact ar/en per zone), pure `pearlAlbum(save)` derivation (ocean_defense guide pattern, stricter: locked entries return `fact/ar/en/icon = null` — facts never leak), `recordZone(save, id)` append-only helper. Menu gains «📖 ألبوم اللؤلؤ» button → album screen: earned cards show icon + name (both languages) + fact + depth; locked cards are silhouettes (shadowed 🦪, «؟؟؟», "dive deeper" line). Facts are display-only — no voice wiring.
- **Save:** `normalizeSave` gains append-only `zones` (opened rung ids). Main posts the save when a rung opens and at the win (existing save channel; no new persistence). Renderer colour tables (ROCK/WATER/clam) extended by append for rungs 5–6.

## Content before → after
- Zones/dives: 4 (Shallows, Coral Reef, Pearl Cave, The Deep) → 6 (+ Giftun Coral Gardens — Hurghada, + Ras Mohammed Sunken Temple). Original four frozen byte-identical (deep-equal test).
- Album: none → 6 entries, one per zone, each with a true bilingual Red Sea fact.
- Unlock: any unopened ledge buyable with cash → strictly sequential ladder.

## Playtime before → after (method labelled honestly)
- Sim robot (optimal taps every ~0.33 s, instant buys), measured by `npm test`: plain robot win 191 s before → 191 s after (unchanged — it wins off the old zones; the ladder never gates winning). NEW ladder-first robot (saves toward next rung, spends only surplus): climbs reef → cave → abyss → giftun → ras_temple in order and wins in 212 s of game time.
- Child figures are a MODEL, not a measurement: at a ×4 factor over the robot, full ladder climb ≈ 14 min, plain win ≈ 13 min. The master plan's ≈20 min ambition is NOT claimed — no padding.

## Tests
- `npm test` 15/15 green (was 8/8). New: freeze of original 4 ledges + goal; gentle-curve bounds; sequential-unlock chain (skip attempts fail even with 1e9 cash, full order asserted); old-save migration (wins>0 → original 4 zones credited; wins=0 → none; damaged list filtered/de-duped); recordZone append-only/no-mutation; album derivation (earned shows icon+name+fact; locked returns nulls and its JSON contains no fact text; migrated save unlocks exactly the original 4); scripted first→last campaign proof (212 s).

## Build
- `npm run build` green; built `assets/games/pearl_divers/game.js` = 67,635 bytes (≤ ~200 KB budget).

## Verify
- `cd ~/tools/recorder && node phase2h_verify.mjs pearl_divers` → PASS, 0 page errors, sizes 844×390 / 1024×768 / 1366×1024 (frames in ~/workspace/projects/audit/shots_phase2h/).
- Seeded captures eyeballed (script ~/tools/recorder/pd_capture.mjs): `pearl_divers_album_locked_1024x768.png` (all silhouettes), `pearl_divers_album_seeded_1024x768.png` (4 earned cards with facts/depths + silhouettes), `pearl_divers_ladder_deep_1024x768.png` (all six rungs open, new-zone hire/upgrade buttons live at 800K/1.10M and 2.40M/3.20M). 0 page errors in the capture run too.

## NOT tested
- No real-device test; no human listening (no new audio added — synth/voice unchanged).
- Album facts are screen-only until Instinct clips land (below).
- Seeded captures used a manipulated in-page save/cash to reach the album/deep ladder — the earning path itself is proven by the sim campaign test, not by hours of browser play.

## Owner questions
- None blocking. Note: the plain robot still wins without ever opening the two new zones (the rival goal predates them). If you want the win to require the full ladder, that means moving RIVAL_GOAL — a design decision left to you; not changed here.

## Add to instinct
Speaker: Puck. Screen-only until clips land; paths `assets/games/pearl_divers/voice/<lang>/<file>.mp3`. Album facts (6) + new-zone welcome lines (2):

| file | ar text | en text |
|---|---|---|
| album_shallows_1 | كلمة دهب يعني ذهب! وشعاب دهب المرجانية بتبدأ من عند الشط على طول. | The word Dahab means gold! And Dahab's coral reefs begin right at the shore. |
| album_reef_1 | الغردقة مدينة على ساحل البحر الأحمر، وشعابها الملوّنة بيت لسمك صغير كتير ومرجان جميل. | Hurghada is a town on the Red Sea coast, and its colourful reefs are home to many little fish and beautiful coral. |
| album_cave_1 | اللؤلؤة بتتكوّن جوه المحارة حوالين حبة رمل صغيرة دخلت جواها، وبتكبر سنة ورا سنة. | A pearl grows inside an oyster around one tiny grain of sand that slipped in, growing year after year. |
| album_abyss_1 | البحر الأحمر من أدفى بحار العالم، وعمقه بيعدّي ٢٠٠٠ متر في أعمق حتة فيه. | The Red Sea is one of the warmest seas in the world, and it is more than 2,000 metres deep at its deepest. |
| album_giftun_1 | جزيرة الجفتون محمية طبيعية، والدلافين بتيجي ترتاح وتلعب في المياه الهادية حواليها. | Giftun Island is a nature reserve, and dolphins come to rest and play in the calm water around it. |
| album_ras_temple_1 | رأس محمد أول محمية طبيعية في مصر، والسفن القديمة الغرقانة هناك بقت بيوت للمرجان والسمك. | Ras Mohammed is Egypt's very first national park, and its old sunken ships have become homes for coral and fish. |
| zone_giftun_1 | عمق جديد! حدائق جفتون في الغردقة — مرجان ملوّن ودلافين! | New depth! Giftun Coral Gardens in Hurghada — colourful coral and dolphins! |
| zone_ras_temple_1 | أعمق عمق! معبد رأس محمد الغارق — كنز اللؤلؤ الكبير مستنيك! | The deepest depth! The Ras Mohammed Sunken Temple — the great pearl treasure is waiting for you! |

---

## PHASE 2H SUMMARY — Batch H long tail, fourth chunk (2026-11-27)

All ten items were delivered, each with npm test green (with new
regression tests), npm run build green, the real click-flow verify
PASS at 3 sizes with 0 page errors, frames eyeballed, a scripted
first→last campaign proof, a REVIEW section and small commits on
ai/moss-work (35 commits).

### Add to instinct (new, from this phase — 95 lines, all Puck, ar/en, screen-only until clips land)
- squad_shooter: 32 lines (16 crew-friend facts, voice/<lang>/crew<id>_1.mp3) — table in the squad_shooter section.
- girls_world: 16 lines (second-layer lines, voice/<lang>/deep_*.mp3) — table in the girls_world fragment/REVIEW.
- pearl_divers: 16 lines (6 album facts + 2 zone welcomes) — table in the pearl_divers section.
- splash_race: 12 lines (6 stamp facts, voice/<lang>/stamp<N>_1.mp3) — table in the splash_race section.
- samurai: 6 lines (shield earned / shield block / campaign complete) — the two new event names need VoiceCoach wiring when clips arrive.
- fashion_queen: 6 lines — table in the fashion_queen section.
- summit_rush: 4 lines (gust_1, sled_1) — table in the summit_rush section.
- dino_grow: 3 lines (genuinely new site facts only) — the Spinosaurus fact lines already exist on the Phase 2C list and were NOT duplicated.
- archer_bridge, ball_scoop: none (no new spoken lines; display-only text or existing clips).

### Owner questions consolidated (work is NOT blocked on any of these)
1. pearl_divers: the plain robot still wins without opening the two new zones (the rival goal predates them). Requiring the full ladder for a win means moving RIVAL_GOAL — owner's design call.
2. samurai: the shipped star rule (win + low-hurt + combo bonuses) was frozen with stages 1–6; converting to completion-only stars per Batch C would be a separate pass.
3. fashion_queen: passport collection stamps currently derive from *saved* looks (matching the hint) — stamp on wear instead? Taste call.
4. splash_race: the album panel scrolls on shorter screens (existing .sp-panel overflow) — acceptable, or restyle? Taste call.
5. dino_grow: pre-existing PLAY button caps at level 3; the frontier is reached via the LEVELS map — noted by the worker as pre-existing behaviour.
6. summit_rush: the monastery bell (carried from 2D) is still not built — same status as winter_camp's monastery beat (owner yes needed for story elements).

### Batch F/G remainder after this phase (~18 items, NOT done)
hamster_warrior chapter art pass (needs owner art step); happy_farm
seasons; creator_tycoon second ladder; chomp_maze real layouts ×8
day/night; frost_coil 24 levels + new piece types; marble_dozer
districts + sandbox; pin_puzzle 24 levels/chapters; hungry_frog
9 ponds + pond album; barrel_knights night cups + parade mode;
alien_sky rounds 7–12 Grand Tour; fizz_runner Grand Tour run;
rhino_summit summit journal; cloud_dash authored set-pieces +
endless expedition; deep_sea rebalance/more stops (owner decision,
P2F question 1); ice_dragon 12-hunt expansion (owner scheduling,
P2F question 2); nutmeg_rush trick book (needs the per-trick
persistence decision); dune_titans rally-diary map; card_battle
duel-5 balance watch.

### Process notes
- One staging race: girls_world's commit a55c4727 (message "review
  section") also swept in pearl_divers' already-staged built
  game.js and game_src/pearl_divers/src/main.js during a git
  index-lock contention between two parallel workers. Content
  verified complete and correct at HEAD (pearl_divers tests 15/15,
  its own sim/docs commits 57a79a8b/3a06f6d7 are clean); only the
  commit-message attribution for those two files is off. History
  was not rewritten (no force-push; other workstreams share the
  branch) — same handling as the Phase 2F/2G incidents.
- The branch carries concurrent work from other workstreams
  (religious-stories batches, book_stories, series, the Phase 2G
  add-to-instinct commit); this phase's manifests were therefore
  built from this phase's own commit list, not a range diff.
- The owner's Games Director Protocol (docs/
  GAMES_DIRECTOR_PROTOCOL.md) was issued as this phase finished;
  the protocol pass over these 10 games (level tables, per-level
  backgrounds, per-level frame testing, 3-cycle pass bar) follows
  this log — see the NOTE in the header.

### Honest gaps for the whole phase
- All verification is headless (SwiftShader) — fps numbers are not
  device numbers; nothing was tested on a real phone/WebView, and
  no sound was listened to by a person.
- Playtime figures are robot/sim measurements or labelled models,
  each stated per game; no child playtesting exists here. Two games
  honestly miss their plan targets under their models (dino_grow
  ≈15.6 vs ≈25 min child model; pearl_divers ≈14 vs ≈20 min) —
  both flagged plainly, no content padded to fake the numbers.
- fashion_queen's built game.js is 207,588 B — over the ~200 KB
  soft target; it already sat at 200,222 B before this phase
  (pre-existing overage, +3.7%). All other built games are ≤ ~192 KB.
- ball_scoop added no levels: the game already had exactly the 30
  levels the tour card needed; claiming "30 new stops" would have
  been false, so the delivery is the collection layer only.
- The generic verify harness's clicks land on the shop button for
  both lane_shooter games, so its frames there are menu frames; the
  workers' seeded harnesses did the real screen clicks (album,
  bridge 11 gameplay) — stated in both fragments.
- summit_rush's sled capture used a forced countdown skip + summit
  teleport under slow headless SwiftShader (the sled state, camera
  and crystals are real; that one climb was not).

> Progress note (2026-11-27, ~23:40): Phase 2H expansion DONE for all 10 games (samurai, squad_shooter, archer_bridge, dino_grow, fashion_queen, girls_world, ball_scoop, summit_rush, splash_race, pearl_divers); Director Protocol pass IN PROGRESS on all 10 — cycle 1 = the 2H expansion verify (complete), cycle 2 (level-table inventory + full per-level frame testing + background-differentiation fixes) actively running per game, cycles 3+ (clean-round re-tests) to follow; work is advancing, nothing blocked.

---

## ADDENDUM — Director Protocol pass over the 10 Phase 2H games (2026-11-27 → 11-28)

After this log was first committed, the owner's formal Games Director
Protocol (docs/GAMES_DIRECTOR_PROTOCOL.md) was applied to all 10 games
of this phase: per-game level-table inventory in the REVIEW file, the
hard rule that every level has a DIFFERENT clear background, full
per-level frame testing (start/mid/end at 844×390, 1024×768,
1366×1024 + portrait 390×844), touch/keyboard/save/audio checks, fps
under 4x CPU slowdown, and a pass bar of TWO consecutive clean rounds
with zero ❌ (minimum 3 cycles). Full per-game records (level tables,
cycle-by-cycle ✅/❌ with evidence, decisions, «غير مؤكد» lists) live
in each docs/REVIEW_<game>.md "Director Protocol" section; frames in
~/workspace/projects/audit/protocol_frames/<game>/; summary fragments
in ~/workspace/projects/audit/p2h_fragments/protocol_<game>.md.

### Verdicts — all 10 games PASS (certified)

| Game | Cycles | Consecutive clean | Headline ❌ found by the protocol → fix |
|---|---|---|---|
| samurai | 5 (2H = C1 partial) | C3+C4 chunks (every stage won ≥2×) | All 9 stages were one arena recoloured → per-stage dressing (columns, obelisks, Philae water+feluccas, Edfu pylons, Abu Simbel colossi) + per-stage sim traits; colossi out of frustum; menu row clipped |
| squad_shooter | 3 | C2 + C3 | All 16 reaches shared one world (L1↔L16 colour distance 1.0) → SQUAD_SCENES per-reach dressing + per-reach current |
| archer_bridge | 3 | C2 + C3 | All 11 bridges shared one golden world (distance 0.0) → ARCHER_SCENES per-bridge structures/scenery |
| dino_grow | 4 | C3 + C4 | Return visits reused first-visit looks (+ wrong scenery family, lava on the oasis) → own looks/palettes/ribcages; real bug: levels 4–9 had NO music (3-entry mode table) → 9-entry fix |
| fashion_queen | 3 | C2 + C3 | 8 runway themes shared one backdrop; map reused palace art; 6 house rooms identical → THEME_ART / ROOM_ART code-drawn sets + own map/missions/passport scenes; menu title covered at 1024×768 |
| girls_world | 5 | C4 + C5 | 6 second layers were hue-only gradients (2 near-identical pairs, dead backgrounds) → distinct skies + per-layer decor; banner cut at 844×390; pill covered a button; shared-kit card clipped ~14px (world-stylesheet-only guard) |
| ball_scoop | 3 | C2 + C3 | Levels within a leg shared backdrops → DRESS table: 30 unique code-drawn landmarks/skies/lamp accents (presentation-only; freeze intact) |
| summit_rush | 4 (A–D) | C + D | Backgrounds per-peak only, pano cycled 3 images → COURSE_VIS per-course looks; menu crowding at 844×390/portrait; landscape win card needed scrolling at EVERY size → compact card (scrollH == clientH at all 4 sizes) |
| splash_race | 4 | C3 + C4 | Shared in-scene look; rounds 3/4 identical obstacle mixes; menu label collisions; R4 HUD mislabelled «النهائي» → per-round dressing/light themes, distinct R4 mix, label fixes |
| pearl_divers | 6 | C5 + C6 | All 6 zones shared water art + reef dressing (tint only) → per-zone code-drawn motifs (starfish, staghorn, stalactites, jellyfish, sea fans, sunken columns); x3 button covered the HIRE label |

Tests after the protocol pass: samurai 25/25, lane_shooter 19/19,
dino_grow 18/18, fashion_queen 22/22, girls_games package 34/34,
ball_scoop 19/19, summit_rush 19/19, splash_race 10/10,
pearl_divers 17/17. Zero new image/audio files were added anywhere
in the protocol pass (demo file budget respected — all
differentiation is code-drawn).

### Cross-cutting flags for the parent (outside this phase's paths, NOT fixed)
1. **Shared shell `assets/games/menubg.js`** draws `poster.webp`
   over fashion_queen's canvas whenever a panel is visible (frozen-
   draw probes prove the game renders correctly underneath) — if the
   poster is meant to sit behind the canvas, the fix is in that
   shared file.
2. **samurai's menubg backdrop still shows the old Japanese samurai
   imagery** — the game itself was reskinned in Phase 2C, the shell
   backdrop was not.

### Process notes for the protocol pass
- Four protocol workers were killed by runtime restarts mid-pass
  (lane_shooter pair, dino_grow, splash_race, ball_scoop's first
  worker, summit_rush's browser cycles blocked ~3.5 h by VM
  saturation from the parallel certification sweep). Finishers
  audited the inherited state before trusting it — banked frames
  were accepted only when proven to be on the final build (byte-
  identical rebuilds, timestamps); splash_race's inherited cycle 2
  was explicitly NOT counted (no written verdict) and dino_grow's
  banked cycle-3 stub was discarded and re-run. All 10 games
  reached the pass bar on audited evidence.
- fps under 4x CPU slowdown is recorded per game in the REVIEWs.
  On this shared 1.5-CPU SwiftShader VM under parallel load the
  rendered numbers are environment floors (0.2–4.4 fps in the worst
  contention), NOT device measurements; isolated probes on quieter
  moments read materially higher (dino_grow rAF 33 fps unthrottled
  / 30.3 at 4x; ball_scoop JS-only cost ≈63/36 fps). No game added
  per-frame rebuilds; A/B probes (pearl_divers) show the new
  dressing adds no measurable per-frame cost. Real-device fps
  remains in every game's «غير مؤكد» list.

### Honest gaps for the protocol pass
- Everything above is headless Chromium/SwiftShader; no real
  device/WebView, no sound heard by a human ear (audio evidence is
  request-logs + AudioContext state + clip HTTP 200s).
- samurai's two-clean-round accounting rests on cycles 3–4 chunks
  (two harness runs died from machine contention; portrait frames
  for stages 7–9 were lost to a harness OOM) — stated plainly in
  its REVIEW.
- splash_race rounds 3/4 remain the closest background pair: their
  panoramas are owner art (untouched by rule); identity is carried
  by foreground dressing + distinct obstacle mixes.
- fashion_queen's build grew slightly to 210,556 B (pre-existing
  overage, +1.4% in this pass); all other builds ≤ ~195 KB.
