# Store readiness status, 2026-12-17

What was checked today (by running it, not by reading old notes) and what only the owner can do.

## Verified today
| Area | Result |
|---|---|
| Web games | 78 games opened in headless Chrome: 0 console errors (sweep in `game_src/_perf_play.mjs`). |
| Level robots | `npm test` of every game folder with a robot (61): all pass, i.e. every level is finished start to end. |
| App tests | `flutter test`: 1642 pass. `flutter analyze`: no errors (15 old info/warning notes). |
| Speed | 20+ heavy 3D games cut from 150-1000 draw calls to under about 120 (merged static scenery, skinned characters, instancing). Measured by draw calls, because frame rate in headless software GL is meaningless. NOT measured on a real phone. |
| Download size | The 11 learn games share one three.js build (each 570-700 KB -> 54-152 KB), learn_letters 1887 -> 897 KB. |
| Android manifest | Only INTERNET and ACCESS_NETWORK_STATE; CAMERA, RECORD_AUDIO, MODIFY_AUDIO_SETTINGS removed. Application id `com.rehlaty.app`. |
| Release switches | `kOnlineFeaturesIntended = false`, `kSubscriptionEnabled = false` (Release 1 is offline/local). |
| Lessons | All 32 lessons have portrait and landscape cuts live on R2; the player now switches cut when the phone is turned and has 10 s skip (double tap or buttons). |

## Only the owner can do (cannot be done from here)
1. Google Play Console developer account and Apple Developer account (see `STORE_ACCOUNTS_INDIVIDUAL.md`).
2. Upload keystore for Android (`android/key.properties` exists; confirm the .jks is backed up) and Apple signing (needs a Mac with Xcode, or Codemagic: `codemagic.yaml`, `IOS_BUILD_CI.md`).
3. `kPublisherContact` (name + e-mail) in `lib/legal/terms_screen.dart` is empty on purpose; fill before publishing. A public privacy-policy URL is needed by both stores.
4. Store listing: screenshots from the real build, feature graphic, descriptions (`STORE_LISTING_DRAFT.md`), Data Safety / App Privacy answers (`STORE_PRIVACY_DISCLOSURES.md`), Families / Kids category questionnaires.
5. Subscriptions (only when switched on): create products `rehlaty_monthly` / `rehlaty_yearly` in both stores. Promo codes: Apple Offer Codes in App Store Connect, Google Play promo codes / offers in Play Console (see `PROMO_CODES.md`).
6. Test on a real Android phone and a real iPhone: install-time asset pack, game speed and sound, rotation in the lesson player. No device or emulator is available here.
7. Empty features: Apple rejects empty "coming soon" screens. Check the Quran and Songs tiles before submission (hide or fill).
8. Deploying the web demo goes through the `demo-site` branch (owner only, see `AI_HANDOFF.md`); the portrait/landscape player fix reaches the live demo only after that deploy.

## Known limits
- Build size: AAB is about 800 MB (base 80 MB + install-time asset pack). Rebuild it after the game changes (`tool/store_asset_pack.sh prepare` -> `flutter build appbundle --release` -> `restore`).
- Games are not tested on real hardware; sound was not listened to by a person.
