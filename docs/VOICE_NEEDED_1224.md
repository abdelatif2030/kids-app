# Recordings needed for the learning games (2026-12-24)

Nothing here was generated. Until a clip exists the game stays silent (never the device voice); the sentence is only
written on the question bar, and the screen shows what to do (empty boxes, two rows, the hand hint).

## New instructions (Arabic, Egyptian; the world's narrator voice)

| # | Sentence | Where | Read with |
|---|----------|-------|-----------|
| 1 | وصّل كل صورة بحرفها | «اصطاد الحرف» and «كلماتي الأولى»: two pictures, two letters | وَصَّلْ كُلّ صُورَة بِحَرْفَها |
| 2 | رتّب من الصغير للكبير | numbers level: tap the numbers from small to big | رَتِّبْ مِنِ الصُّغَيَّر لِلْكِبِير |
| 3 | رتّب الحروف | alphabet-order level: tap the letters in order | رَتِّبِ الحُرُوف |
| 4 | ركّب الكلمة | build-the-word: said before the word | رَكِّبِ الكِلْمَة |

No code change is needed after recording: add the sentence to the voice lines the usual way (clip + manifest +
`src/letters/voiced.json`); the exercise then says it by itself.

## Words with no recording that the new exercises touch

| Word | Effect today |
|------|--------------|
| مظلة | building it is silent until the right word is finished (the praise sentence after it is recorded) |
| الدجاجة (or دجاجة) | tapping the hen picture in a matching exercise is silent |
| الليمونة (or ليمونة) | tapping the lemon picture in a matching exercise is silent |
| حشرة | the Arabic word said before the foreign word «bug / insect» in the four language worlds and Chinese is skipped |
| كوكب بحلقة | the same, in the Chinese world only (ringed planet) |

## Coverage check (2026-12-24)

- Arabic: all 28 letters have a recorded letter question, name and reward; every picture-word question is recorded.
- Only one picture-word each for ض ظ ي (more words would need art and recordings). ي has no word short enough to build.
- English, German, French, Italian, Chinese: every word and its slow form is recorded; every sentence is recorded
  (29 Chinese rows have no sentence at all, so only the word is said).
- Short lists that repeat inside one game: «where is the ball» (5 words) and beads (6 words) in every language.

