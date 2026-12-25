# Dictionary translation test, 2026-12-25

Method: the real dictionary page (`learn_letters`, `learnMode=dict`) in headless Chrome, served from localhost with a local copy of the
translator models. Egyptian Arabic and English typed in the English section, a smaller set in French, German and Italian.

| Run | Sentences | Ready (phrase bank) | Machine | Wrong (judged by eye) | Right |
|---|---|---|---|---|---|
| before | 252 | 94 | 156 (+2 word cards) | about 61 | about 76% |
| after (same 252) | 252 | about 243 | about 9 | about 2 | about 99% |

The second figure is flattering: many of those sentences were then added to the phrase bank. On 19 sentences NOT in the bank the machine
translator got about 12 right. Chinese input and Chinese output of the translator were not tested.

## Changed
- Sentence bank (`tools/dictionary/build_sentences.mjs` -> `assets/games/learn_voice/dict_sentences.js`): 2623 sentences (345 hand-written,
  the rest from templates) besides the older 1556-line phrase book. Machine-written; samples checked, NOT reviewed by native speakers.
- Spelling variants reach one ready translation; more certain-only Egyptian rewrites before the machine translator.
- Listen buttons: the sentence's recording, else every word's recording in order («كلمة كلمة»), else no button. Never the device voice.
- No multiplication question before the model download; no «المصادر» button or unreviewed labels (credits stay in the parent area).
- Speed: typing pause 700 -> 350 ms, a downloaded model loads when the dictionary opens, results cached for the session.

## Speed (headless Chrome on a busy PC, from typing to the translation)
- first sentence after opening: 8.6-10.2 s before, 4.2-7.9 s after
- later sentences: about 2.5-3.2 s before, 2.1-2.4 s after in the five-sentence run (some shorter runs were slower, 4-6 s: the PC was loaded)
- a ready sentence or a repeated one: at once. Not measured on a phone.

## Still wrong (machine translator)
- Words it does not know in Egyptian: «شايف», «قد ايه» outside the listed forms, question words in the middle («هييجي امتى عمو»).
- Recordings: see `D:\dev-work\audit\DICT_WORDS_TO_RECORD_1225.csv` (about 20,700 lines, about 398,000 characters; the first 1,858 lines are
  the hand-written everyday sentences).
- Loading the model at open uses memory on the phone even if no sentence is typed.
