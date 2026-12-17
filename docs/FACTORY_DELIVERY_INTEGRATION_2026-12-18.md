# Factory DAY1 delivery: integration (2026-12-18)

Source (read-only): Drive `GAMES_DAY1_DELIVERY_2026-12-17` (accepted by the factory, see its DELIVERY_DAY1_2026-12-17_FINAL.md). Review-only folders (WORD_AUDIO_PILOT, WORD_AUDIO_SENTENCES_REVIEW, AUDIO_REVIEW_ONLY) were NOT used. Nothing on Drive was changed.

## Rule applied
A recording may be played only when file + confirmed licence + audio reviewer AND language reviewer exist (`AudioAsset.approved`, docs/AUDIO_QA.md). None of the delivered clips has a named reviewer pair yet, so nothing was wired to play.

## What was added (all staged, none bundled, none played)
| What | Count | Where | Size |
|---|---|---|---|
| Arabic letter+vowel clips (wav, mono 44.1k) | 69 | assets/audio/ar/phonics69/ + phonics69.json (status present_not_approved) | 4.0 MB |
| Real animal sounds (CC0 wav) + licence texts | 16 + 16 | assets/audio/sounds/animals/ + licences/ + animals.json | 3.6 MB |
| Word pictures (webp 1024) | 80 | assets/games/learn_staged_words/ + staged.json | 4.8 MB |
| words_add v2 (141 rows), phonics tsv | 2 | assets/games/learn_staged_words/ | small |

Total added to the repo: about 12.4 MB. pubspec.yaml was NOT changed, so the APK/web bundle grows by 0 MB. Adding these folders to pubspec would add about 7.6 MB of audio (pictures would add 4.8 MB).

## Letters
The delivered ids (alif_fatha, ...) are letter+vowel syllables; the built-in manifest has no such ids (its overrides only touch existing ids), so they are listed in phonics69.json as "present, not approved". Eight clips (qaf x3, ta fatha/kasra, taa x3) need a listening ear for the letter identity (delivery note).

## Pictures vs recordings
Checked each word of words_add v2 with the game clip-id hash against assets/games/learn_voice/manifest.js. 80 delivered pictures: 62 are rows of words_add v2, 18 are extra (zip, coffee, classroom, ferry, golf, journalist, kiss, wife, 9 *_action).
- Picture AND existing recording: 2 (pasta, foal). Not wired: the words need a row in the new-words pipeline (docs/LEARN_NEW_ITEMS.csv, 5 languages, build_new_words.mjs), a separate factory flow.
- Waiting for audio: 78.

## Not shipped
The 46 other mp3 sounds in audio/ (instruments, vehicles, weather, house) and SAMPLE_rose_en.wav: outside the accepted 69+16+10 list of the FINAL note; their review is separate.

## Tests
game_src/learn_games `node --test`: 238 pass, 0 fail. No game source changed, so no rebuild was needed.
