# «الحساب والعدّ»: clips that would make the new sum rounds nicer (not needed to play)

The addition and subtraction rounds (ages 5-8, `game_src/learn_games/src/counting`) are fully playable with the recorded clips that
already exist. The question is spoken as five clips in a row, for example «تمانية» / «زائد» / «أربعة» / «يساوي» / «كام؟»
(numbers 1-20, «زائد», «ناقص», «يساوي», «كام؟» all exist in `assets/games/learn_voice/ar`; `test/counting_sums.test.js` checks every
clip id against the manifest). The answer is counted aloud with the number clips.

Nothing below exists yet. No file was invented and no service was called. To add them: put the lines (one per line, plain Arabic,
same format as `tools/game_voice/new_lines.txt`) through `tools/game_voice/generate.mjs` or the home-recording flow, then in the game
replace the `OP`/`sumClips` pieces in `src/counting/sim.js` and, if wanted, add the sentences to `tools/game_voice/lines.mjs`
(`add(q, 'ar')`) so the coverage tests list them.

## Lines (Egyptian Arabic, in order of usefulness)

```
كام تفاحة فاضلة؟
كام تفاحة معانا كلهم؟
يلا نجمع التفاحات
يلا نشيل التفاحات
التفاحات طارت!
عدّهم معايا
كلهم مع بعض
فاضل كام؟
بقوا كام؟
صح! اتنين زائد تلاتة يساوي خمسة
جمعنا الاتنين مع بعض
شيلنا الاتنين فضل تلاتة
حاول تاني، عدّ التفاحات معايا
```

Notes for the reader of the voice (the owner): the sums are said as separate clips, so a pause shows between the words; a few
whole-sentence clips (the lines above, or complete questions such as «اتنين زائد تلاتة يساوي كام؟» for the first ten sums)
would sound smoother. Whole-sentence clips for every sum would be 100 + 190 clips; not recommended: the joined clips are enough.
