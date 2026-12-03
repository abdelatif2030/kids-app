# Local voice navigator («قول لرحلتي»)

Spec: `FROM_INSTINCT_LOCAL_VOICE_NAVIGATOR_SPEC.md` (owner-approved 2026-12-03, part one only). Branch `instinct-test-voice-nav`
(the spec's `instinct-test` is 235 commits away from `feature/rehlaty`, so a clean branch was cut from `feature/rehlaty`).

## What it does
One round mic button on the child's home (only when the parent switched it on for that child: Parent settings -> الأوامر الصوتية,
off by default). The child says what they want; the app opens the right screen and puts a calm spotlight on the button to press.
Voice in, navigation out. No generative model, no free answers, no network call, no analytics, nothing stored.

## Approved table (the contract; code: `lib/voice_nav/intents.dart`)
Each intent points to an existing screen and a widget key that already existed (no UI change was needed).
games, fun_games, learn_games, learn, draw, studio, cartoons, stories, quran, songs, math, speech, lang_ar/en/de/fr/it,
race, action, runners, farms, puzzles, girls, game_carnival_race, game_moto_race, game_jungle_adventure, game_happy_farm,
game_samurai, rewards, home. Phrases: Egyptian + standard Arabic, EN, DE, FR, IT. Three miss cards: games, drawing, cartoons.
Not added: «زيزو» / «آدم ونور» aliases (no screen for them was found in the route inventory; the spec forbids inventing one).

## Matching (rule-based, thresholds written in `matcher.dart`)
Normalise (no diacritics/tatweel, أإآ->ا, ى->ي, ة->ه, digits, lower case, accents), drop «ال» in a second pass, every word of a phrase
must be found (exact 1.0, one letter off 0.9 for words of 4+ letters), accept score 0.9, the more specific intent wins, an exact tie
is a miss. Arabic is always accepted besides the interface language.

## Listening (on device only)
`speech_to_text` 7.5.0 (already in pubspec) with `onDevice: true`. On Android that flag alone silently falls back to the phone's default
recognizer (which may use the network) when no model exists, so `MainActivity.kt` adds a tiny channel `rehlaty/on_device_speech`
that only asks `SpeechRecognizer.isOnDeviceRecognitionAvailable` (Android 12+) and, on Android 13+, which languages are installed.
No model for the language = the button opens the three picture cards. iOS refuses to listen when its on-device model is missing.
The web never listens (browser recognizers send audio away); the mic opens the picture cards.

## Privacy
Words live in memory only for the match. Test `voice_nav_ui_test.dart` greps `lib/voice_nav` for print, network packages, setString, URLs.
Store changes versus Release 1: Android `RECORD_AUDIO` is now declared (was stripped), CAMERA / MODIFY_AUDIO_SETTINGS stay stripped;
iOS reason strings reworded (`NSMicrophoneUsageDescription`, `NSSpeechRecognitionUsageDescription`); the Parent settings
«الأذونات» screen lists the microphone. This reverses the Release 1 "no microphone" line (2026-11-18): update
`docs/PRIVACY_POLICY_DRAFT.md` and the store forms before any submission. Two guard tests were updated on purpose.

## Spotlight
Never blocks touch (painted veil + translucent `Listener`), closes on: any touch, the 64 dp X, about 8 s, the target disappearing,
the screen changing. Reduced motion stops the pulse. A missing key opens the screen without a highlight (debug log only).

## Tests
`test/voice_nav_matcher_test.dart` (normalisation, every phrase of every language, near misses, ties) and `test/voice_nav_ui_test.dart`
(miss cards, spotlight, flow with a fake engine, privacy greps): all pass. `flutter analyze` clean on the changed files.

## NOT done / NOT verified
Real phones (Android and iOS), a real child's voice, success rates per language (spec section 11 items 13-15), airplane-mode and
network-inspector runs on a device, APK/IPA size before/after, an Android phone without the Arabic pack, iOS `ar.lproj` strings
(reason strings are English only; the Arabic wording is in the in-app explainer), a deep link to the device speech settings (no
package for it was added). The Kotlin channel was not compiled here (no Android SDK).

## Demo
The demo is a web build: it shows the parent switch, the mic button, the explainer and the three picture cards, and the spotlight/matching
only through the typed test box, which exists only in debug or with `--dart-define=VOICE_NAVIGATOR_TEXT_TEST` (name in code: `VOICE_NAV_TEXT_TEST=true`).
Publish step: the normal demo deploy (`deploy_nolessons.sh`, run by the assistant from `feature/rehlaty`) builds from `feature/rehlaty`, so the
feature reaches the demo only after the owner merges the PR. The assistant does not touch `demo-site` by hand.
