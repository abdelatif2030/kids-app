# App size plan (2026-12-04)

Measured on `feature/rehlaty` (asset folders, not the compiled app):

| Part | Size |
|---|---|
| `assets/games` | 1,590 MB |
| of which `learn_voice` (5 languages, 44,764 mp3) | 1,225 MB (ar 259, de 243, en 227, fr 230, it 263) |
| `assets/games/art` | 77 MB |
| biggest single game folder | 7 MB (coastal_drive); every web game 2-7 MB |
| `assets/book_stories*` | 221 MB |
| everything else under `assets` | about 11 MB |

So about 75 percent of what we would upload to a store is the voice clips, and all five languages are bundled although a child plays one at a time.

## What was done now (no sound was deleted, changed or re-encoded)
- `game_src/learn_games/src/kit/voice.js`: a clip URL can now come from `window.__learnVoiceBases[lang]` (per language), then `__learnVoiceBase` (the demo), then the folder inside the app. All 11 learn games were rebuilt; `npm test` 219 of 219 pass (the letters bundle stays under its budget).
- `tool/store_voice_pack.sh prepare|restore`: for a store build, MOVES the en/de/fr/it clips to `build/voice_stash`, keeps Arabic inside the app, and points the other four languages at the R2 bucket. `restore` puts every clip back and checks the file counts. Without running it nothing changes.
- The 309 new «مواقف» Arabic clips are installed in the app and uploaded to R2 (`learn_voice/ar`, 309 of 309).

## Effect if used for a store build (arithmetic, not measured on a build)
Voices inside the app go from 1,225 MB to 259 MB. Arabic still works offline. English, German, French and Italian voices need the internet the first time they are played.

## Decisions for the owner
1. Do en/de/fr/it voices load from the internet in the store build (recommended), or does the first release ship Arabic only? Shipping all five offline is not realistic: Google Play limits the base module and a 1.2 GB first download loses most families.
2. The remaining 259 MB Arabic voices plus the games are still big for the Play base limit (200 MB): they need Play Asset Delivery (install-time pack) or a smaller set. Not built.
3. Re-encoding the mp3 to a lower bitrate would save about half but changes every voice: it needs the owner to listen to a sample first (package item PF-05). Not done.

## Not yet measured (needs a Release build on the owner's machine)
Real installed size, first-launch time on a weak phone, FPS and heat on a real device.

## Android store build: measured 2026-12-06 (Play Asset Delivery, built and measured)
`bash tool/store_asset_pack.sh prepare` then `flutter build appbundle --release` then `bash tool/store_asset_pack.sh restore`.
- The script stages every folder under `assets/games/` plus `assets/book_stories` and `book_stories_90` as HARD LINKS in `android/rehlaty_content` (an install-time asset pack, module `:rehlaty_content`, wired in `settings.gradle.kts` and `app/build.gradle.kts` only when the staged folder exists) and removes those entries from `pubspec.yaml` for the build only. English, German, French and Italian clips are not in the pack: they load from the R2 bucket (`window.__learnVoiceBases`), so those four languages need the internet the first time (device voice is the offline fallback). Arabic stays inside the pack, offline.
- Result (AAB 800 MB, `build/rehlaty-release-1.0.0+1.aab`): base module 80 MB compressed (limit 200 MB), pack `rehlaty_content` 711 MB (install-time limit 1 GB), 9,617 Arabic clips in the pack, 0 en/de/fr/it clips. minSdk 24, targetSdk 36, permissions INTERNET, ACCESS_NETWORK_STATE, BILLING.
- NOT verified on a device: that the app and the WebView games read the pack's files (Play merges install-time packs into the app's AssetManager, so the same `flutter_assets/...` paths should work). Test on a real phone through Play internal testing before anything else. Run `restore` after every build: it puts `pubspec.yaml` back.
- Disk: a build needs several GB free on C:.
