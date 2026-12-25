# Dictionary sources and licences

Checked on 2026-12-25 against the publishers' own pages (links below). This is a developer's reading of the licences, not legal advice.

## Used

| Source | What we take | Licence | Commercial use | What we must do | Raw file |
|---|---|---|---|---|---|
| English Wiktionary, extracted by Wiktextract / kaikki.org (dump dated 2026-10-30) | English headwords, senses, translations into Arabic (Standard and Egyptian), German, French, Italian, Mandarin; English plural/past forms | CC BY-SA 4.0 (also GFDL) | Allowed | Credit, link the licence, say we changed it, **ShareAlike** | kaikki-en.jsonl.gz, 534 MB |
| Wiktionary "Egyptian Arabic" entries (kaikki.org) | Egyptian words by English meaning | same | Allowed | same | arz.jsonl, 6 MB |
| CC-CEDICT (MDBG, 2026-12-24 export) | Extra Chinese words, pinyin, traditional forms | CC BY-SA 4.0 | Allowed | Credit, **ShareAlike** | cedict.txt.gz, 4 MB |
| FrequencyWords 2018 (Hermit Dave), from OpenSubtitles 2018 / OPUS | Only the order of words (most frequent first). No counts or text are shipped | Content CC BY-SA 4.0, code MIT | Allowed | Credit; ShareAlike if the list itself is redistributed (we do not) | freq_en.txt, freq_zh_cn.txt, 1.2 MB |
| List of Dirty, Naughty, Obscene, and Otherwise Bad Words (Shutterstock and contributors) | The child-safety filter (build time only) | CC BY 4.0 | Allowed | Credit | bad_*.txt, 10 KB |

Raw downloads are kept outside the repository in `D:\dev-cache\dict_raw`.

Licence pages:
- https://en.wiktionary.org/wiki/Wiktionary:Copyrights
- https://kaikki.org/dictionary/rawdata.html (asks for a citation and a link; the licence is Wiktionary's)
- https://www.mdbg.net/chinese/dictionary?page=cc-cedict
- https://github.com/hermitdave/FrequencyWords (README)
- https://github.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words (LICENSE)

## ShareAlike: what it means for us

The built files (`dict/v1/`) are an adaptation of CC BY-SA 4.0 data. So:
1. Those files are themselves CC BY-SA 4.0. Anyone may copy them; the manifest and a `LICENSE.txt` next to them say so.
2. We must not put technical or legal restrictions on reusing them (keep them as plain JSON on a public address).
3. The obligation covers the dictionary data, not the app's code or our hand-made word bank, which stay separate files that are only *shown* side by side. Do **not** merge Wiktionary or CC-CEDICT text into `tools/dictionary/wordbank.csv`, `phrases.csv` or the game word lists: that would pull those into ShareAlike.
4. Attribution is shown in the app: parent area → credits (lib/parent/credits_screen.dart, kDictionaryCredits).

Open question for the owner before a store release: Apple's and Google's store terms add restrictions to the app download. The data files are downloaded from a public address, not wrapped in the store package, which is the safer arrangement. Keep it that way.

The OpenSubtitles origin of the frequency lists is a remaining soft spot: the list's author licenses it CC BY-SA 4.0, but the underlying subtitles have their own authors. Only word order is derived from it.

## Rejected

| Source | Why |
|---|---|
| MUSE bilingual dictionaries (Facebook) | CC BY-NC 4.0: no commercial use (LICENSE file checked) |
| FreeDict `eng-ara` | GPL 2.0 or later (TEI header checked): copyleft meant for programs, awkward to combine with app data. Other FreeDict files vary and were not checked one by one |
| Arabic WordNet (CC BY-SA 3.0), WOLF (CeCILL-C), MultiWordNet (CC BY 3.0), Chinese Open Wordnet | Licences are usable, but they add little over the Wiktionary translation tables and each adds its own obligations. Not used |
| German in Open Multilingual WordNet 1.0 | None listed |
| Tatoeba sentences (CC BY 2.0 FR, partly CC0) | Usable for text, but unmoderated sentences for children would need reading one by one. Not used. Its audio is per contributor and often not reusable |
| dict.cc, Google/DeepL results, scraped sites | No licence to redistribute |

## Safety filter and review status

- Imported entries are **unreviewed** and are marked so on screen. Nobody who speaks the language has checked them.
- The filter (`tools/dictionary/safety.mjs`) drops a whole entry when any of its languages, its English meaning or its labels touch sexual, profane, violent, drug, alcohol, gambling or insulting words. It is a word list, not judgement: some unsuitable entries can pass and some harmless ones are lost. The report button and a native reader are still needed.
- Arabic in imported entries is usually **Standard Arabic**; it is labelled «فصحى». It is labelled «مصري» only when Wiktionary marks it Egyptian.

## Building and uploading

```
node tools/dictionary/extract_wiktionary.mjs          # about 5 minutes, streams the dump
node tools/dictionary/build_big_dict.mjs              # writes D:\dev-work\dict_dist
```

Upload the contents of `D:\dev-work\dict_dist` to the R2 bucket `rehlaty-media` under `dict/v1/`:

```
python tools/r2_put.py --dir D:\dev-work\dict_dist dict/v1
```

(check the script's arguments first). The bucket's CORS rule today allows only the demo site. The app's pages come from `http://127.0.0.1:<port>`, so for phones the rule must allow `GET`/`HEAD` from any origin (`AllowedOrigins: ["*"]`). The files are public anyway. The same change is needed for the sentence translator.

## Sentence translator (audit 2026-12-25)

Engine: Bergamot (on the device) with 10 Mozilla models: ar, de, fr, it, zh each to and from English. All 30 directions between the six languages work; any pair without English goes through English (two models, more mistakes). Tried in node with the app's own module and model files: ar↔en, ar↔de, ar↔fr, ar↔it, ar↔zh and each language ↔ English.

- Arabic output is Standard Arabic, never Egyptian.
- Egyptian input is rewritten by a small word table (`translate/egyptian.js`); words it does not know go to the model as they are.
- Going through English loses detail: «我有一只小猫» came out as "I have a cat" (the "small" was lost).
- Download per language with Arabic: about 100 MB (four models: both directions through English); between two other languages about 50 MB.

Two problems found that stop it working on a phone (not fixed here, they are outside the dictionary files):
1. The R2 bucket's CORS rule allows only the demo site, so the app's pages (`http://127.0.0.1:<port>`) cannot fetch the models. Same for the big dictionary files.
2. `lib/games/web_games/game_server.dart` takes a random port at every app start, so the page's origin changes and IndexedDB is empty again: the models would be downloaded again each time, and the old copies would stay on the phone. A fixed first-choice port would fix it.

## Everyday words and ranking (2026-12-25)

- `tools/dictionary/everyday.csv`: hand-made (machine-written, not reviewed by a person) rows for family, body, food, animals, home, school, verbs, adjectives and greetings. `ar` is Egyptian; `also` holds other accepted ways to type it. These words rank first.
- `game_src/learn_games/test/dict_everyday.txt` + `test/dictionary_everyday.test.js`: 316 words typed in every language, in every section; the right word must come first. Words added there need a row in the bank or in `everyday.csv`.
- Order of results: a whole word in the section's language, then a whole word of the app through another language, then imported whole words, then forms (plurals, verbs) and beginnings. Pinyin outside the Chinese section comes after real words.
- The build now also: skips what `everyday.csv` already says, keeps up to two extra Standard Arabic words as search keys (column 12 of a row), drops translations that do not fit the part of speech or are notes, attaches an Egyptian word found by English meaning to the first sense only, and keeps common words that have Arabic alone.
- The latest build is in `D:\dev-work\dict_dist2` (`node tools/dictionary/build_big_dict.mjs D:/dev-cache/dict_raw D:/dev-work/dict_dist2`). It is **not uploaded**; the live files under `dict/v1` are the older build.

| Tatoeba (tatoeba.org) sentences and translations | Sentence pairs, filtered by tools/dictionary/build_tatoeba.mjs (no sex, slurs, profanity, self-harm); shown only for an exactly typed sentence; not reviewed | CC BY 2.0 FR | Allowed | Credit (Parent settings -> content rights) |
