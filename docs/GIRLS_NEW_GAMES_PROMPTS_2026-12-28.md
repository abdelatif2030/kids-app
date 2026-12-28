# 4 new game ideas for girls (boys can play them too)

They do not repeat what «عالم نور» already has (dress-up, hair salon, pet care, cupcakes, garden, party).

## Shared rules (paste before any of the prompts)

```
You are building one game for Rehlaty, an Arabic-first kids app (ages 3-8, played on a phone held sideways, 844x390, also tablets).
- Folder game_src/<id>, built to assets/games/<id>/ (game.js, boot.js, index.html), same bridge and shared controls as the other web games; register with tools/register_game.py.
- Plain JavaScript canvas or three.js. No new packages, no network requests, no ads, no links.
- All logic in a pure simulation file with node tests; a robot test must finish every level.
- Hero: the app's own girl explorer «نور» with her approved look; other characters friendly and original.
- Every step is SPOKEN with recorded clips (list every Arabic sentence in a CSV for the voice partner); a sentence without a clip stays silent, never the phone voice.
- Touch targets at least 64 px, one finger only (tap, or drag), no double tap, no pinch.
- No losing, no countdown, no coins to buy things, nothing locked behind money. A star only when a level is finished.
- At least 12 levels, each adding one new idea; levels are generated from a seed so replaying is different.
- Every correct action answers with movement, sound and sparkle; a wrong one gets a gentle hint, then the right place glows.
- Verify with screenshots at 844x390 and 1366x1024: no overlap, nothing off screen.
```

## 1. «عيادة نور البيطرية» (Nour's vet clinic)

```
Build «عيادة نور البيطرية». A waiting room with animals; the child taps who comes in next. Each visit is a short detective job:
1) ask: the animal shows where it hurts (the child taps the body part that is named aloud);
2) check: drag the stethoscope and count the heartbeats aloud with her (1 to 10); read a big colour thermometer (cool / warm);
3) treat: pick the right tool out of 3 (bandage, ice pack, drops, blanket), trace the bandage around the paw with a finger;
4) goodbye: the animal is happy, the owner says thank you, the child answers by choosing the polite phrase.
12 levels: 8 animals, then two patients at once (who came first?), then a night shift with a torch to find the hurt spot.
Never show blood or needles; nothing frightening.
```

## 2. «محل ورد نور» (Nour's flower shop)

```
Build «محل ورد نور». A customer comes with an order shown as pictures and said aloud. The child picks flowers from buckets into a vase, chooses the paper and ribbon, and hands it over.
Difficulty: colours (levels 1-3), counting to 5 then 10 (4-6), two colours with different counts (7-9), "one more / one less" and simple adding (10-12).
The child counts along: each flower added is counted aloud. Between customers she may arrange her own shop window freely (saved on the device).
```

## 3. «بيت الأحلام» (Room designer)

```
Build «بيت الأحلام». A family member asks for a room in one spoken sentence with a place word: «السرير جنب الشباك», «الكورة تحت الترابيزة». The child drags furniture to a large grid; correct places snap with a sparkle. Then free decoration: wall colour, rug, pictures, and the family walks in and uses the room.
12 levels: on/under/next to (1-4), between/behind/in front (5-8), two requests at once (9-12). Six rooms including an Egyptian balcony with plants.
```

## 4. «مسرح نور» (Music and dance stage)

```
Build «مسرح نور». Animal musicians play a short pattern (drum, bell, tambourine); the child repeats it by tapping them, from 2 notes up to 6. After each success the child adds a dance move for the dancer, and at the end the whole show plays back with her choices.
All sounds synthesised with Web Audio; every note also flashes and moves, so it works muted.
12 levels, three stages (school, garden, Nile boat). A free-play stage with no rules.
```
