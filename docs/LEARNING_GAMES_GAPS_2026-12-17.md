# Learning games: what is still missing (audit of 2026-12-17)

Read-only audit of `game_src/learn_games/src` and `assets/games/learn_voice`. Every number below was computed by scripts that import the real
modules (levels.js, learn/sections.js, words.json x4, extra_words.js, manifest.js) and the existing tests were re-run (15 pass: pictures resolve,
every question has a clip, every English word has word + slow + sentence clips). Nothing was changed, built or deleted.

## الملخص بالعربي

- **الصوت مكتمل لكل المحتوى الموجود**: صفر جملة ناقصة. 9617 مقطع عربي و8915 إنجليزي و8835 ألماني و8940 فرنسي و8456 إيطالي. كل كلمات وجمل وضع «اتعلّم»
  (3396 سطر عربي، حوالي 4700 لكل لغة أجنبية) وكل 521 جملة مواقف x4 لغات ولها تسجيل. الناقص صوتيًا هو فقط **الكلمات الجديدة** المقترحة تحت، وحروف
  الصوتيات (69 مقطع من 84)، وأصوات الحيوانات والآلات الحقيقية.
- **الصور مكتملة**: لا توجد أي كلمة أو سؤال يظهر بصورة بديلة (الكورة الشاطئية). 1418 صورة، منها 1198 لها كلمة و220 بدون كلمة (معظمها ديكور). المطلوب
  رسمه فقط للكلمات الجديدة (حوالي 95 صورة، القائمة B).
- **الكلمات**: المحتوى واسع جدًا (1721 عنصر عربي في وضع «اتعلّم» و19 مستوى إنجليزي و16 ألماني وفرنسي و19 إيطالي و29 مستوى عربي). قارنته بقائمة مرجعية
  من 800 كلمة أساسية: الناقص حوالي 150 كلمة، أكبر الفجوات: أجزاء جسم الحيوان (13 من 15 ناقصة) وبيوت الحيوانات (9 من 12) وصغار الحيوانات (8 من 15)
  وكلمات الزمن (دلوقتي، بعدين، دايمًا...) والحركات (يلوّح، يصقّف...) والرياضات (8 من 13) والمهن (11 من 39) والملابس (10 من 32) والمشاعر (7 من 21).
- **أكبر فجوة مش في الكلمات، في المنهج**: (1) الحساب: لا يوجد جمع ولا طرح ولا عدّ بالقفز ولا ساعة ولا فلوس في أي لعبة (لعبة العدّ بتقف عند 10 و20)،
  (2) الأعمار 1-2 و7-8: كل كلمات مستوى «فين الصورة؟» أعمارها 3 إلى 6 فقط، (3) الحروف: لا يوجد تنوين ولا شدّة ولا حروف المد ولا همزة ولا التاء المربوطة ولا
  «ال» الشمسية والقمرية، وحروف ظ وذ وض وث فيها 3 إلى 7 كلمات مصورة فقط، (4) 588 كلمة جديدة موجودة كبطاقات فقط في «اتعلّم» ولا يُسأل عنها في أي مستوى،
  (5) الألماني والفرنسي ناقصهم 3 مستويات (حواليّا، البيت، المدينة) الموجودة في الإنجليزي والإيطالي.
- **ألعاب صغيرة المحتوى**: كل لعبة 5 إلى 8 جولات فقط. أصغرها: «رتّب في مجموعات» (4 مجموعات و22 شيء)، «الكورة فين؟» (5 أماكن)، «الأنماط» (6 خرزات)،
  «الأشكال» (5 أشكال x 5 ألوان)، «السلالم والزلاجات» (لوحة واحدة ثابتة)، «كنز الجزيرة» (5 علامات)، «رتّب يومي» (10 خطوات).
- **الأصوات والموسيقى**: كل المؤثرات والموسيقى مولّدة بالكود (24 مؤثر و12 لحن لعالم)، لم يسمعها شخص. لا توجد تسجيلات حقيقية لأصوات الحيوانات (17 حيوان
  بيُسأل عنه بصوت المذيعة فقط) ولا للآلات الموسيقية ولا للمواصلات ولا للطقس داخل الألعاب التعليمية (ملفات المطر والموج والهوا موجودة في assets/audio لكن غير موصولة).

## 1. Method and what "complete" means here

- The reference lists are mine (general early-childhood knowledge, ages 1-8, Egyptian Arabic), not an outside standard: the owner should cut or add.
- Words share pictures across languages, so coverage was measured on the English side: 1318 distinct English words (730 in `english/words.json` +
  588 in `extra_words.js`) against about 800 reference words in 53 topics. A word counts as present if the exact word or its plural/"to ..." form exists.
- "Learn mode" (اتعلّم) = flashcards with voice (84 sections). "Levels" = the question games (29 Arabic levels, EN 19, DE 16, FR 16, IT 19). The 10 rebuilt 3D
  games sit on top of the same word tables.

## 2. Vocabulary by topic: exists vs a sensible complete list (ages 1-8)

| Topic | In code now | My core list | Covered | Missing (examples; full list in A) |
|---|---|---|---|---|
| Colours | 34 (Arabic game 34 ids, things of a colour 10 colours) | 20 | 19 | violet |
| Shapes | 25 words (2D+3D); shapes game only 5 | 17 | 17 | none (spiral, cross) |
| Numbers | 0-20, tens, 21-99, to 100000 in learn mode; counting game 1-10 | n/a | all | thousand, million (word), no arithmetic anywhere |
| Fruit | 27 + 14 extra = 41 | 31 | 31 | none |
| Vegetables | 21 + 12 extra = 33 | 26 | 26 | none |
| Food and drink | 47 + 14 + 9 treats | 36 | 30 | pasta, oil, flour, coffee |
| Body | 22 + 7 face + 14 inside | 35 | 32 | fingernail, ankle, hip |
| Family | 16 | 18 | 14 | son, daughter, husband, wife |
| Clothes | 20 | 32 | 22 | slippers, tie, uniform, suit, swimsuit, pocket, button, zip |
| Home objects | 46 + kitchen 10 | 57 | 52 | fan, heater, tap |
| School objects | 12 + 8 | 25 | 20 | pen, chalk, lunch box, student, classroom |
| Transport | 30 + 14 | 24 | 21 | van, sailboat, ferry |
| Weather | 12 | 18 | 12 | storm, fog, sunny, rainy, windy, cloudy |
| Seasons and time | 8 + 28 time words | 18 | 16 | month, year |
| Days / months | 7 / 12 | 7 / 12 | all | none |
| Feelings | 12 faces | 21 | 14 | bored, lonely, worried, jealous, calm, nervous, sick |
| Opposites | 21 pairs | 47 | 42 | young, bad, wrong, easy, difficult |
| Positions | 10 (where) + ball game 5 spots | 22 | 17 | middle, bottom, beside, below, over |
| Directions | 4 + compass | 10 | 6 | forward, backward, straight, turn |
| Jobs | 24 + 11 helpers (level pool t_jobs only 12) | 39 | 28 | judge, soldier, postman, electrician, plumber, librarian... |
| Animals (all) | 117 in learn mode, 63 in the feed game | n/a | very wide | see babies/homes/parts below |
| Animal babies | 7 | 15 | 7 | foal, cub, kid, piglet, duckling, fawn |
| Animal homes | 3 | 12 | 3 | nest, den, hive, burrow, stable, kennel, barn, cage, web |
| Animal parts | 2 | 15 | 2 | wing, tail, fur, beak, paw, horn, fin, feather, claw, hoof, mane, tusk |
| Insects and birds | 15 + 16 + 24 | 23 | 23 | none |
| Nature and space | 16 + 10 + 20 planet | 38 | 38 | none |
| Verbs | 33 | 42 | 35 | cut, kick, wear, carry, sweep, clap, point |
| Adjectives | 15 | 32 | 26 | sharp, lazy, noisy, rich, poor, busy |
| Time adverbs | 28 (days order, today...) | 17 | 8 | now, later, early, late, always, never, sometimes, before, after |
| Sports | 12 | 13 | 5 (of the 8 asked) | gymnastics, volleyball, cycling, skating, karate, yoga, bowling, golf |
| Tools | 10 | 11 | 7 | drill, nail, axe, pliers |
| Money and shop | 10 | 9 | 5 | menu, bill, order, cash (no pound/denominations game) |
| Greetings / polite | 12 + 15 phrases | 11 | 11 | none |
| Questions | 16 | 8 | 8 | none |
| Materials | 9 | 10 | 10 | none |
| Safety | 9 + 108 safety items | 10 | 9 | danger |
| Places | 38 | 43 | 41 | hotel, petrol station |
| Religion and culture | 16 + 21 Egypt + 10 landmarks | 9 | 9 | Alexandria |
| Community helpers | 11 | 8 | 6 | postman |
| Gestures | 1 | 7 | 1 | wave, clap, point, nod, smile, kiss |
| First words in 4 languages | EN 730 + 588 extra, IT same, DE/FR 437 + 588 extra (learn mode) | | | DE/FR levels lack around/home/city |

Arabic letters (alphabet world):
- 28 letters; picture words per letter (WORD_ITEMS, 247 words): ب 28, م 26, ا 15, س 14, ف 14, ن 14 ... but ي 1, ض 1, ظ 1, ذ 2, غ 2, ل 2, ز 3, ه(2) 3.
  Counting every picture label of learn mode (1188) the thin letters are ظ 3, ذ 3, ض 6, ث 7, غ 11, ه 17.
- Vowel questions cover only fatha, damma, kasra («فين حرف الباء اللي عليه فتحة؟»); sukun is only a distractor. No tanween, shadda, long vowels (با بو بي),
  hamza, taa marbuta, alef maqsura, sun/moon letters, singular/plural/dual, masculine/feminine.
- Letter forms (start/middle/end) exist for the 22 connecting letters; the `harakat` section only names the marks.

Age spread of the picture-word level: ages 3: 45, 4: 65, 5: 85, 6: 52 words. Nothing is tagged for ages 1-2 or 7-8 (the tests only run ages 2-6).

## 3. Pictures

| Check | Result |
|---|---|
| Pictures available | 1418 (830 base art + 885 extra, overlapping) + 64 code things + 93 concept models + toys3d |
| Picture ids used by words (EN/DE/FR/IT, extras, more_words) that do not resolve | 0 (placeholder beach ball never appears) |
| Level data: ids that do not resolve (things_resolve test, ages 2-6, 25 seeds x 29 levels) | 0 |
| Pictures with a word | 1198 |
| Pictures with NO word row | 220 (83 plain animals/people poses, ~137 pads/decor of the map worlds) |
| Art never named in any source | 30: cat2, cow2, croc2, dog2, giraffe2, lion2, owlbrown, sheep2, windmill_p, tuft_1-3, stones_p, butterfly_1-3, b_octopus, f_sign, f_bucket, f_stool, f_barrels, f_post, f_birdhouse, c_train, r_star, x_hat, x_nest, x_star, x_van, x_xylophone |

Quick wins (a picture exists, a word row is missing; check first, some may already be covered under another id): x_nest = nest, x_van = van,
x_xylophone, f_birdhouse, f_stool, f_bucket, f_barrels, f_milk, f_eggs, h_doghouse (kennel), h_wateringcan, h_toybox, h_bin, j_flower, j_mushroom, j_vine,
r_unicorn, r_carousel, r_slide, r_swing, r_seesaw, u_brain, u_chest, u_arch, d_well, w_igloo, s_dish.

New pictures are needed for the words in list A (about 95 objects; abstract words reuse existing pictures). See list B.

## 4. Voice and sound

| Check | Result |
|---|---|
| Clips in manifest (files = manifest entries) | ar 9617 (504 slow), en 8915, de 8835, fr 8940, it 8456 |
| Words.json rows without word / slow / sentence clip | EN 0/0/0 of 730, DE 0 of 437, FR 0 of 437, IT 0 of 730 |
| Extra words (588 EN/IT, 885 DE/FR) without word or sentence clip | 0 (but 96 rows per language have no example sentence: animal sounds, some verbs) |
| Learn-mode lines (say + slow + sentence) with no clip | ar 0 of 3396, en 0 of 4704, de 0 of 4712, fr 0 of 4713, it 0 of 4693 |
| Situation phrases (26 scenes) with no clip | 0 of 521 in each of en/de/fr/it |
| Arabic level questions and rewards (voice_coverage test, ages 2-6) | 0 missing, all with diacritics |
| Phonics syllables (letter + fatha/damma/kasra) | 15 of 84 exist (letters ب س ك م ن only); 0 of 28 bare letter sounds; sukun 1, tanween 1 |
| Long-vowel syllables (با بو بي), hamza, tanween per letter | 0 |
| Recorded animal sounds | 0 (17 animals are "said" as «مياو», «هو هو» by the narrator; no files in the repo) |
| Instrument, vehicle, nature, household sounds | 0 files; only the 4 ambient files in assets/audio (rain, waves, wind, musicbox) and 4 hub tunes, not wired into learning games |
| Sound effects (synthesized in code) | 24 names (note, applause, crowd, bell, pop, right, wrong, star, win...), per world 12 synthesized tunes; no person has listened yet |
| Voice approval state | the owner reviews the voices at the very end; nothing is marked reviewed |

## 5. Games with too few levels or rounds

| Game | Rounds | Content pool | Problem |
|---|---|---|---|
| All Arabic levels | 8 per play | pools: t_jobs 12, t_weather 16, t_bugs 18, t_food 19, vehicles 24, t_me 24, t_school 24 | a child exhausts t_jobs in 1.5 plays; ages 7-8 have no harder tier |
| sort_groups | 5 (4 things each) | 4 groups, 22 things | too few groups; no 2 attributes (colour, size) |
| where_ball | 5 | 5 spots (on, under, in, beside box, beside table) | no behind/in front/between/above/below |
| pattern | 5 | 6 beads | only 6 items, no growing/number patterns |
| shape_finder (shapes) | 8 | 5 shapes x 5 colours | the Arabic levels have 25 shapes, this game has 5 |
| snakes_ladders | 1 board | 30 squares, 4 ladders, 4 slides | same board every time |
| treasure_hunt | 5 | 5 marks, 7 clue kinds | few landmarks |
| next_in_day | 5 | 10 steps | no times of day, weekdays, seasons, life cycles |
| math (counting) | 8 | apples, 1-10 (to 20 at age 6) | no add/subtract, no number bonds, no skip counting, no money, no clock |
| feed_animal | 8 | 63 animals, 18 foods, 6 homes, 17 sounds | fine; sounds only for 17 |
| letter_fishing | 8 | 28 letters | no harakat, no syllables |
| Learn-mode only content | n/a | 588 new words in 42 sections | never asked in any level or game |
| DE / FR levels | 16 each | 437 words | missing around, home, city (171 words) that EN and IT have |

---

# Actionable lists

## A) Words to add (ar = Egyptian Arabic / en / de / fr / it), one picture id each (snake_case of the English word)

Clothes: شبشب / slippers / Hausschuhe / pantoufles / pantofole ; كرافتة / tie / Krawatte / cravate / cravatta ; يونيفورم المدرسة / school uniform / Schuluniform /
uniforme scolaire / divisa scolastica ; بدلة / suit / Anzug / costume / abito ; مايوه / swimsuit / Badeanzug / maillot de bain / costume da bagno ;
جيب (هدوم) / pocket / Tasche / poche / tasca ; زرار / button / Knopf / bouton / bottone ; سوستة / zip / Reißverschluss / fermeture éclair / cerniera

Home and school: مروحة / fan / Ventilator / ventilateur / ventilatore ; دفاية / heater / Heizung / radiateur / stufa ; حنفية / tap / Wasserhahn / robinet / rubinetto ;
قلم حبر / pen / Kugelschreiber / stylo / penna ; طباشير / chalk / Kreide / craie / gesso ; علبة الأكل / lunch box / Brotdose / boîte à goûter / portamerenda ;
تلميذ / student / Schüler / élève / alunno ; فصل / classroom / Klassenzimmer / salle de classe / aula

Transport: ميكروباص / van / Lieferwagen / camionnette / furgone ; مركب شراعي / sailboat / Segelboot / voilier / barca a vela ; معدّية / ferry / Fähre / ferry-boat / traghetto

Weather: عاصفة / storm / Sturm / tempête / tempesta ; ضباب / fog / Nebel / brouillard / nebbia ; مشمس / sunny / sonnig / ensoleillé / soleggiato ;
ممطر / rainy / regnerisch / pluvieux / piovoso ; عاصف / windy / windig / venteux / ventoso ; غايم / cloudy / bewölkt / nuageux / nuvoloso

Time: شهر / month / Monat / mois / mese ; عام / year / Jahr / an / anno ; دلوقتي / now / jetzt / maintenant / adesso ; بعدين / later / später / plus tard / dopo ;
بدري / early / früh / tôt / presto ; متأخر / late / spät / tard / tardi ; دايمًا / always / immer / toujours / sempre ; أبدًا / never / nie / jamais / mai ;
أحيانًا / sometimes / manchmal / parfois / a volte ; قبل / before / vor / avant / prima ; بعد / after / nach / après / dopo

Feelings: زهقان / bored / gelangweilt / ennuyé / annoiato ; وحيد / lonely / einsam / seul / solo ; قلقان / worried / besorgt / inquiet / preoccupato ;
غيران / jealous / eifersüchtig / jaloux / geloso ; هادي / calm / ruhig / calme / calmo ; متوتر / nervous / nervös / nerveux / nervoso ; عيّان / sick / krank / malade / malato

Opposites and positions: صغير في السن / young / jung / jeune / giovane ; وحش / bad / schlecht / mauvais / cattivo ; غلط / wrong / falsch / faux / sbagliato ;
سهل / easy / leicht / facile / facile ; صعب / difficult / schwer / difficile / difficile ; في النص / middle / Mitte / milieu / mezzo ; تحت خالص / bottom / unten / en bas / in basso ;
لقدام / forward / vorwärts / en avant / avanti ; لورا / backward / rückwärts / en arrière / indietro ; على طول / straight / geradeaus / tout droit / dritto ; لفّ / turn / abbiegen / tourner / girare

Jobs: قاضي / judge / Richter / juge / giudice ; جندي / soldier / Soldat / soldat / soldato ; ساعي البريد / postman / Briefträger / facteur / postino ;
كهربائي / electrician / Elektriker / électricien / elettricista ; سباك / plumber / Klempner / plombier / idraulico ; أمين مكتبة / librarian / Bibliothekar / bibliothécaire / bibliotecario ;
كوافير / hairdresser / Friseur / coiffeur / parrucchiere ; ممثل / actor / Schauspieler / acteur / attore ; لاعب كورة / footballer / Fußballspieler / footballeur / calciatore ;
محامي / lawyer / Anwalt / avocat / avvocato ; صحفي / journalist / Journalist / journaliste / giornalista

Verbs and gestures: يقصّ / cut / schneiden / couper / tagliare ; يشوط / kick / kicken / donner un coup de pied / calciare ; يلبس / wear / anziehen / porter / indossare ;
يشيل / carry / tragen / porter / portare ; يكنس / sweep / fegen / balayer / spazzare ; يصقّف / clap / klatschen / applaudir / applaudire ;
يشاور / point / zeigen / montrer du doigt / indicare ; يلوّح / wave (hand) / winken / faire signe / salutare ; يهز راسه / nod / nicken / hocher la tête / annuire ;
يبتسم / smile / lächeln / sourire / sorridere ; يبوس / kiss / küssen / embrasser / baciare

Adjectives: حاد / sharp / scharf / tranchant / affilato ; كسلان / lazy / faul / paresseux / pigro ; عالي الصوت / noisy / laut / bruyant / rumoroso ;
غني / rich / reich / riche / ricco ; فقير / poor / arm / pauvre / povero ; مشغول / busy / beschäftigt / occupé / occupato

Sports: جمباز / gymnastics / Turnen / gymnastique / ginnastica ; كورة طايرة / volleyball / Volleyball / volley-ball / pallavolo ; ركوب العجل / cycling / Radfahren / cyclisme / ciclismo ;
تزلج / skating / Eislaufen / patinage / pattinaggio ; كاراتيه / karate / Karate / karaté / karate ; يوجا / yoga / Yoga / yoga / yoga ; بولينج / bowling / Bowling / bowling / bowling ; جولف / golf / Golf / golf / golf

Tools, kitchen, food: مثقاب / drill / Bohrmaschine / perceuse / trapano ; مسمار / nail / Nagel / clou / chiodo ; فأس / axe / Axt / hache / ascia ; زرادية / pliers / Zange / pince / pinza ;
مضرب بيض / whisk / Schneebesen / fouet / frusta ; صينية / tray / Tablett / plateau / vassoio ; إبريق / jug / Krug / carafe / brocca ; مكرونة / pasta / Nudeln / pâtes / pasta ;
زيت / oil / Öl / huile / olio ; دقيق / flour / Mehl / farine / farina ; قهوة / coffee / Kaffee / café / caffè

Body and family: ضفر / fingernail / Fingernagel / ongle / unghia ; كعب الرجل / ankle / Knöchel / cheville / caviglia ; وسط / hip / Hüfte / hanche / anca ;
ابن / son / Sohn / fils / figlio ; ابنة / daughter / Tochter / fille / figlia ; جوز / husband / Ehemann / mari / marito ; مرات / wife / Ehefrau / femme / moglie

Animal babies: مهر / foal / Fohlen / poulain / puledro ; شبل / cub / Junges / petit / cucciolo ; جدي / kid (goat) / Zicklein / chevreau / capretto ;
خنزير صغير / piglet / Ferkel / porcelet / porcellino ; كتكوت البط / duckling / Entenküken / caneton / anatroccolo ; غزال صغير / fawn / Rehkitz / faon / cerbiatto

Animal homes: عش / nest / Nest / nid / nido ; عرين / den / Höhle / tanière / covo ; خلية النحل / hive / Bienenstock / ruche / alveare ; جحر / burrow / Bau / terrier / tana ;
إسطبل / stable / Stall / écurie / scuderia ; بيت الكلب / kennel / Hundehütte / niche / cuccia ; حظيرة / barn / Scheune / grange / fienile ; قفص / cage / Käfig / cage / gabbia ;
نسيج العنكبوت / spider web / Spinnennetz / toile d'araignée / ragnatela

Animal parts: جناح / wing / Flügel / aile / ala ; ديل / tail / Schwanz / queue / coda ; فرو / fur / Fell / fourrure / pelo ; منقار / beak / Schnabel / bec / becco ;
كف الحيوان / paw / Pfote / patte / zampa ; قرن / horn / Horn / corne / corno ; زعنفة / fin / Flosse / nageoire / pinna ; ريشة / feather / Feder / plume / piuma ;
مخلب / claw / Kralle / griffe / artiglio ; حافر / hoof / Huf / sabot / zoccolo ; عُرف / mane / Mähne / crinière / criniera ; ناب / tusk / Stoßzahn / défense / zanna ;
شوارب القطة / whiskers / Schnurrhaare / moustaches / baffi

Other: حرير / silk / Seide / soie / seta ; شجيرة / bush / Busch / buisson / cespuglio ; صندوق الرمل / sandbox / Sandkasten / bac à sable / sabbiera ;
قايمة الأكل / menu / Speisekarte / menu / menù ; الحساب / bill / Rechnung / addition / conto ; الطلب / order / Bestellung / commande / ordine ;
فلوس كاش / cash / Bargeld / espèces / contanti ; موب / mop / Wischmopp / serpillière / mocio ; ليفة / sponge / Schwamm / éponge / spugna ;
راديو / radio / Radio / radio / radio ; ألف / thousand / tausend / mille / mille ; مليون / million / Million / million / milione ; لولب / spiral / Spirale / spirale / spirale ;
موجة / wave / Welle / vague / onda ; بحّار / sailor / Matrose / marin / marinaio ; الإسكندرية / Alexandria / Alexandria / Alexandrie / Alessandria ;
جنيه مصري / Egyptian pound / ägyptisches Pfund / livre égyptienne / sterlina egiziana ; رقم زوجي / even number / gerade Zahl / nombre pair / numero pari ;
رقم فردي / odd number / ungerade Zahl / nombre impair / numero dispari ; فندق / hotel / Hotel / hôtel / albergo ; محطة بنزين / petrol station / Tankstelle / station-service / distributore di benzina

Arabic words for the thin letters (first-letter and letter levels; each needs a picture and a clip): ظ: ظبي (exists), ظرف (exists), ظفر, ظل (shadow), ظهر (back) ;
ذ: ذرة (exists), ذبابة (exists), ذيل (tail), ذهب (gold), ذراع (arm), ذئب (exists) ; ض: ضفدع (exists), ضرس (molar), ضوء (light), ضباب (fog), ضبع, ضيف (guest) ;
ث: ثعلب (exists), ثوب (garment), ثلاجة (fridge), ثمرة (fruit), ثور (bull), ثريا (chandelier) ; غ: غيمة (cloud), غواص (diver), غسالة (exists), غرفة (room), غزال (exists) ;
ي: يد (hand), يمين, يخت (yacht), ياسمين (jasmine), يوسفي (exists), يمامة (exists) ; ل: ليمون (exists), لعبة (toy), لسان (exists), لحاف (quilt), لوحة (painting).

Content types to add (not words): addition and subtraction 1-20 with pictures, number bonds, skip counting, even/odd, clock reading (o'clock, half past), Egyptian money
(جنيه، نص جنيه، خمسة جنيه), measuring (long/short with a ruler), tanween, shadda, long vowels, taa marbuta, sun/moon letters, singular/plural/dual,
masculine/feminine, word-to-sentence reading for ages 7-8, a question level for every one of the 42 learn-mode sections, and DE/FR levels for around/home/city.

## B) Pictures to draw

Style for every prompt below: "friendly flat cartoon object, soft bright colours, clean thick outline, centred, plain white or transparent background, no text,
no logo, original design (no existing character or brand)". Abstract words (calm, bored, now, later, early, late, always, never, sometimes, before, after, easy,
difficult, bad, wrong, young, busy, noisy, rich, poor, lazy, sunny, rainy, windy, cloudy, forward, backward, straight, turn, middle, bottom) reuse existing pictures,
faces or the code-drawn concept models; draw only the new faces for bored, lonely, worried, jealous, nervous, sick (round friendly faces like the existing ones).

- slippers: a pair of soft blue house slippers with fluffy tops ; tie: a red striped necktie ; school_uniform: a folded blue-and-white school shirt with a small tie ;
  suit: a dark grey suit jacket with trousers on a hanger ; swimsuit: a one-piece yellow swimsuit with white dots ; pocket: a jeans pocket with a button, close-up ;
  button: a big round green button with four holes ; zip: a yellow zipper half open on blue cloth
- fan: a white standing electric fan with three blades ; heater: a small orange room heater with glowing bars ; tap: a silver water tap with one blue drop ;
  pen: a blue ballpoint pen with a click top ; chalk: three sticks of white and yellow chalk ; lunch_box: a red lunch box with a handle and a sandwich peeking out ;
  student: a smiling child with a backpack at a desk (use the neutral boy/girl style of the app) ; classroom: a bright classroom with desks and a board
- van: a small white minibus with sliding door ; sailboat: a little red sailboat with a white sail ; ferry: a wide white river ferry with two decks ;
  storm: a dark cloud with lightning and rain over wavy sea ; fog: soft grey fog over a green field with only tree tops visible
- judge: a person in a black robe holding a wooden hammer ; soldier: a person in green uniform and cap saluting ; postman: a person with a blue cap and a mailbag ;
  electrician: a person with a yellow helmet holding a cable ; plumber: a person with a big wrench and a pipe ; librarian: a person with glasses holding a stack of books ;
  hairdresser: a person with scissors and a comb ; actor: a person with a theatre mask and a curtain ; footballer: a child kicking a ball in a team shirt ;
  lawyer: a person with a briefcase and papers ; journalist: a person with a notepad and a microphone
- cut_action: scissors cutting a paper strip ; kick_action: a foot kicking a ball with motion lines ; carry_action: a child carrying a big box ;
  sweep_action: a child sweeping with a broom and a small dust cloud ; clap_action: two hands clapping with sparkles ; point_action: a hand pointing a finger ;
  wave_action: a hand waving with three curved lines ; nod_action: a smiling child head with an arrow up and down ; smile_action: a big smiling face ; kiss_action: a face blowing a heart
- sharp: a sharp knife-like pencil tip with sparkle ; gymnastics: a child doing a cartwheel on a mat ; volleyball: a white-blue volleyball over a net ;
  cycling: a child on a bicycle with a helmet ; skating: a child on ice skates ; karate: a child in a white uniform with a belt in a pose ;
  yoga: a child sitting cross-legged on a mat with closed eyes ; bowling: a bowling ball hitting pins ; golf: a golf ball on a tee with a flag
- drill: an orange electric drill ; nail: a silver nail and a hammer ; axe: a small wooden axe ; pliers: red-handled pliers ; whisk: a metal whisk with a wooden handle ;
  tray: a round tray with a teapot and two glasses ; jug: a glass jug of water ; pasta: a bowl of spaghetti with tomato sauce ; oil: a bottle of golden olive oil ;
  flour: a paper sack of flour with a scoop ; coffee: a cup of coffee with steam and two beans
- fingernail: a finger tip close-up with a clean nail ; ankle: a bare foot with the ankle circled ; hip: a child silhouette with the hip marked by a soft circle ;
  son: a boy next to a man and a woman (family group) ; daughter: a girl next to a man and a woman ; husband: a smiling man in a shirt ; wife: a smiling woman in a dress
- foal: a baby horse with long legs ; cub: a baby lion with a small mane ; kid_goat: a baby goat with tiny horns ; piglet: a small pink baby pig ;
  duckling: a fluffy yellow baby duck ; fawn: a baby deer with white spots
- nest: a round twig nest with three blue eggs ; den: a dark cave opening with a fox tail ; hive: a beehive with bees ; burrow: a hole in the ground with a rabbit ear ;
  stable: a red wooden stable with a horse head ; kennel: a small wooden dog house with a bone sign ; barn: a red barn with a hay loft ;
  cage: a round bird cage with a canary ; spider_web: a dewy web between two twigs with a small spider
- wing: a white bird wing spread open ; tail: a fluffy fox tail ; fur: a close-up of soft brown fur ; beak: a bird head from the side with the beak highlighted ;
  paw: a cat paw with pads ; horn: a curved ram horn ; fin: a shark fin above water ; feather: a colourful feather ; claw: an eagle claw ; hoof: a horse hoof ;
  mane: a lion head with a big mane ; tusk: an elephant face with two tusks ; whiskers: a cat face with long whiskers
- silk: a shiny silk scarf with a cocoon ; bush: a round green bush with small flowers ; sandbox: a wooden sandbox with a bucket and spade ; menu: an open menu card with pictures ;
  bill: a receipt with a total and a pen ; order: a waiter notepad with a pencil ; cash: a few banknotes and coins fanned out ; mop: a mop in a blue bucket ;
  sponge: a yellow sponge with soap bubbles ; radio: a small old-style radio with an antenna ; thousand: a pile of stars with the number 1000 ;
  million: a mountain of stars with the number 1,000,000 ; spiral: a rainbow spiral ; wave_sea: a blue sea wave with white foam ; sailor: a person in a sailor hat at a ship wheel ;
  alexandria: the Alexandria lighthouse and library silhouette (simple) ; egyptian_pound: an Egyptian one-pound coin and a banknote (generic design, no real portrait) ;
  even_odd: two rows of dots, one even in pairs and one odd with a single leftover ; hotel: a tall building with a bed sign and a bell ;
  petrol_station: a fuel pump with a car
- Thin-letter words: shadow (ظل): a child and a long blue shadow ; guest (ضيف): a smiling guest at a door with flowers ; quilt (لحاف): a patterned folded quilt ;
  chandelier (ثريا): a gold ceiling chandelier ; jasmine (ياسمين): a white jasmine branch ; yacht (يخت): a white yacht on the sea ; tail_zayn (ذيل): reuse the animal tail

## C) Voice lines and sounds to record

1. For every word in list A (about 175 words): 3 clips per language = word, slow word, sentence («دي ...» / "This is a ..." / "Das ist ..." / "Voici ..." / "Questo è ...").
   Arabic needs word + slow + «فين ...؟» question + the "the" form. Total about 175 x 3 x 5 = 2600 clips. Clip ids are the same hash the games compute (kit/voice.js
   `clipId(text, lang)`), so generate from the new rows with tools/game_voice and rebuild manifest.js. Abstract words need a short example sentence each.
2. Arabic phonics (all currently missing, 69 of 84 syllables): the three vowel marks on every letter except ب س ك م ن: بَ بُ بِ style syllables for ا ت ث ج ح خ د ذ ر ز ش ص ض ط ظ ع غ
   ف ق ل ه و ي (23 letters x 3 = 69); then 28 sukun, 28 tanween (ـً ـٌ ـٍ x 28 = 84), long vowels (با بو بي x 28 = 84), and the bare letter sounds (28).
3. New Arabic question lines needed by new levels: tanween, shadda, long vowel, sun/moon letters, singular/plural/dual, masculine/feminine, addition/subtraction
   («كام واحد زائد اتنين؟»... 1-20 = about 200 sentences), skip counting, even/odd, clock («الساعة كام؟» 12 + half hours), money, plus a question line for each of the
   588 learn-mode words if they become a level (only the Arabic `فين ...؟` form is needed first).
4. German and French levels: no new clips (words already recorded) but the three missing levels need only wiring, not recording.
5. Real sounds (recordings or licensed/original files, not synthesized): 17 existing animal questions (cow, cat, dog, sheep, rooster, hen, chick, duck, donkey, horse, lion, frog,
   bee, mouse, elephant, pigeon, monkey) + 12 `n_sounds` words (cluck, oink, tweet...) + wolf, owl, bird song; instruments (drum, piano, guitar, violin, flute, trumpet,
   tambourine, oud, bell, xylophone, qanun, darbuka); vehicles (car horn, bus, train, plane, helicopter, boat horn, ambulance siren, fire truck, police siren, tractor);
   nature (rain, thunder, wind, sea waves, river, fire crackle, birds morning); home (door knock, phone ring, clock tick, tap water, kettle, doorbell, alarm).
   Rain, waves and wind already exist in assets/audio but are not wired into any learning game.
6. Per-game effects and music that are missing or untested by a person: a level-up and a finish jingle with a real instrument for every game, a gentle wrong-answer sound that is not
   a buzzer (the current one is synthesized), a counting "pop" per object for counting, a coin/clink for money, ticking for the clock game, and one calm real loop per world
   (12 worlds) to replace the code-made tunes after the owner listens to them.
7. Listening review: the owner has not yet reviewed the voices; keep the "voices reviewed at the very end" rule, but flag new clips as `needs review` in the manifest.
