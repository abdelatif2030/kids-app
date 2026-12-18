# Store readiness audit (Google Play + App Store), 2026-12-18

Read-only audit of the repo at commit 256a40634. Nothing was built or run (no flutter/gradle), no source changed. Every claim below was read in the file named; items marked "not verifiable here" need a real build or device. Store policy wording changes: read each console question as worded on the day. This is not legal advice.

## 1. Findings, ranked

### BLOCKERS (cannot submit, or likely rejected)

**B1. Publisher identity and contact are empty everywhere.**
- `lib/legal/terms_screen.dart:70` `kPublisherContact = ''` (the terms screen shows a yellow "Draft" note, lines 40-49).
- `web/privacy/index.html:52` ("[publisher] · [e-mail]"), `web/support/index.html:27` ("[e-mail]"), `web/terms/index.html:29`.
- `docs/PRIVACY_POLICY_DRAFT.md` still has `[your name or company]`, `[email]`, `[date]`.
- Both stores need a working public privacy-policy URL and a support contact; Apple rejects a support page with a placeholder (APPLE_REVIEW_RULES row 9).
- Owner supplies: legal name (individual or company), support e-mail, country, the hosted URLs of privacy/terms/support, "last updated" date.

**B2. No store accounts, no Apple signing path verified.**
- Google Play Console and Apple Developer accounts: owner only (`docs/STORE_ACCOUNTS_INDIVIDUAL.md`). A new personal Play account must also run the closed test with testers before production (check the current requirement in the console).
- iOS has never been built or opened in Xcode (comment in `ios/Runner/PrivacyInfo.xcprivacy:5-6`; `ios/Podfile` does not exist yet, Flutter creates it on the first build). `codemagic.yaml` needs the App Store Connect API key `rehlaty_asc` and `APP_STORE_APPLE_ID`; builds go to TestFlight only (`codemagic.yaml:48`).
- Owner supplies: both accounts, Apple API key, Android upload keystore backup (see B3).

**B3. Android upload key: `.jks` backup not confirmed.** `android/key.properties` exists and is git-ignored (verified with `git check-ignore`). `android/app/build.gradle.kts:11-33` correctly FAILS a release build with no key (good). If the keystore file is lost, Play app signing recovery needs a support request. Owner: confirm the `.jks` and passwords are stored in two places, and enrol in Play App Signing.

**B4. Lesson videos need `LESSONS_BASE_URL`, which no build recipe passes.**
- `lib/lessons_own/own_lessons.dart:12` reads it with `String.fromEnvironment`; empty means nothing is requested (the whole video section is empty).
- `codemagic.yaml` sets only `BUNDLE_ID` and `LEARN_VOICE_R2_URL`, no `--dart-define=LESSONS_BASE_URL=...` in the `flutter build ipa` step. `docs/OWN_VIDEOS.md:41` documents it only for `flutter build apk`; nothing documents the `appbundle` command.
- Result: a store build made from the documented commands has no lesson videos, and an Apple reviewer sees empty lesson screens (guideline 2.1 / 4.2).
- Fix: add the define to the AAB command and to `codemagic.yaml`; give the owner the exact release commands. Owner supplies the real https base URL.

**B5. Empty tiles (Apple 4.2 / "coming soon" rule).** STORE_STATUS_2026-12-17 item 7 and APPLE_REVIEW_RULES row 8 say the Quran and Songs tiles open "no lessons for this section right now" until videos exist. `test/apple_review_test.dart` only greps for the phrase "coming soon", it cannot catch an empty list. Owner: add at least one video per section to `lessons.json` or hide the tile, then open every tile on a real iPhone and iPad.

**B6. Nothing has run on a real device.** The store status file says so (item 6, "Known limits"). The WebView games (`lib/games/web_games/web_game_view_io.dart`) load `file:///android_asset/flutter_assets/...` from an install-time asset pack on Android; this only works from a Play-installed bundle (or bundletool), not from `flutter run`. First real test must be a Play internal-testing install on at least one weak phone, one tablet and one iPhone/iPad. Also see S1 (size).

### SHOULD-FIX (likely friction or a wrong answer in a console form)

**S1. App size / delivery.** Last measured bundle (`docs/APP_SIZE_PLAN.md:35`): AAB 800 MB, base 80 MB (limit 200 MB), install-time pack `rehlaty_content` 711 MB. The pack limit and total limit change; confirm the current numbers on the Play "app size limits" page (recorded there as 1 GB per install-time pack). That is about 70% of the limit, and every game added since the build (many `assets/games/*` files are modified in the working tree) grows it. Risks: (a) a 700+ MB first download loses families on slow or capped data and Play shows a large-download warning; (b) the AAB was built BEFORE the current changes, so it is stale; (c) the recipe edits `pubspec.yaml` in place (`tool/store_asset_pack.sh prepare`, restore afterwards) so an interrupted run leaves a modified pubspec (the script refuses a second prepare while `build/store_pack_pubspec.orig` exists, good; add a check that the restore happened before any commit). Suggest: after the first internal test, move the rarely played games to fast-follow or on-demand packs, and re-encode voice mp3 (about half the size, needs the owner to listen to a sample first, plan item PF-05). Re-run the pack build and report the real numbers.

**S2. Android dictation vs removed RECORD_AUDIO.** `android/app/src/main/AndroidManifest.xml:8` removes RECORD_AUDIO, but `lib/assistant/dictation.dart` (speech_to_text, `onDevice: true`) is still in the build and the Android manifest keeps the `RecognitionService` query (line 54). On Android the dictation button cannot get the microphone; the code path must show "unavailable" and let the parent type. Not verifiable here: confirm on a device. Docs disagree with the manifest: `docs/STORE_PRIVACY_DISCLOSURES.md` section 7 and `docs/PLAY_STORE_CHECKLIST.md` say RECORD_AUDIO is declared; `docs/STORE_STATUS_2026-12-17.md` says it was removed. Pick one; the Data Safety answers below assume it is removed (no audio).

**S3. iOS purpose strings do not match the offline build.** `ios/Runner/Info.plist:72` NSCameraUsageDescription says the camera is used "when a parent starts a family video call or takes a profile photo". In Release 1 there are no calls (`kOnlineFeaturesIntended=false`, `lib/online_gate.dart:11`) and the picker is gallery-only (`lib/media_picker.dart:33`, `ImageSource.gallery`), so the sentence is inaccurate (Apple 5.1.1 checks that purpose strings describe real use). The string is there because `flutter_webrtc` links camera APIs (ITMS-90683 otherwise). Suggest wording that is true: "Reserved for optional family video calls, which are off in this version. The camera is not used." Also `NSMicrophoneUsageDescription` (line 76) is true only while dictation exists; keep in sync with S2. Better fix (needs owner approval, package change): remove `flutter_webrtc`, `record`, and, if not used, `firebase_*`, `in_app_purchase`, `sign_in_with_apple` from the Release 1 build so the binary and the permission strings match the offline product. All of these are linked but gated off (`pubspec.yaml:40-56`).

**S4. Dormant SDKs inside a children's app.** Firebase (core, auth, firestore), `in_app_purchase` (adds the BILLING permission, recorded in APP_SIZE_PLAN:35), `flutter_webrtc`, `record`, `sign_in_with_apple`. They are off: `initFirebase()` returns before `Firebase.initializeApp` unless the online gate is open (`lib/firebase_config.dart:46-50`), and there is no `google-services.json` / `GoogleService-Info.plist`. None is an advertising or analytics SDK, so Families Policy is not directly broken, but (a) a reviewer or scanner sees Firebase and billing code in a Kids app and will ask; (b) the Play Data Safety "no data collected" answer is only true because they are off. Mitigation without removing: describe them in reviewer notes ("not active in this version"), keep the guard test for the gate (`test/release_config_test.dart`). Removing them is cleaner for review.

**S5. Kids Category / Families questionnaires: what is true in code today.**
- No ads, analytics or tracking SDK in `pubspec.yaml`; no `url_launcher` anywhere in `lib/` (Grep for `launchUrl|url_launcher|canLaunch` finds nothing). The only http(s) host in Dart code is the review sheet text `https://www.youtube.com/watch?v=...` shown as selectable text, never opened (`lib/video_controls.dart:382`). OK for "no external links".
- Web games: WebView navigation is locked to `file:`, `about:blank`, `data:` (`web_game_view_io.dart:47,53`). JavaScript is unrestricted (line 41) but only bundled pages load. Subresources are not blocked by that delegate: the games load voice clips from R2 for en/de/fr/it (see data below). Not verifiable here: a repo-wide grep of `game_src` for `window.open`/outbound links timed out; run `rg "window.open|target=\"_blank\"|location.href *=" game_src assets/games --glob "*.js"` once and attach the empty result to the review notes.
- Parental gate: the parent area is behind a PIN, and a multiplication question precedes the first PIN (`docs/APPLE_REVIEW_RULES.md` checklist). There are no purchases or links out to gate. Photo-library access is in the parent's child-profile editor (check on a device that a child cannot reach `media_picker.dart` without the PIN).
- Subscriptions off: `lib/subscription/plans.dart:14` `kSubscriptionEnabled = false`. If switched on: Apple IAP only, Restore, price/period text, privacy+terms links (guard tests exist), and own promo codes are never built on iOS (`test/apple_review_test.dart`).
- Target audience: product is ages 1-8, so declare "5 and under" and "6-8" in Play (Families Policy then applies). Apple Kids Category: pick 5 and Under and 6-8 (age band is per Apple's list; confirm wording). Content rating: expect Everyone / 4+; the web games include cartoon action (samurai, zombie rooftop, shooters). They are written without blood (CLAUDE.md), but answer the IARC "cartoon violence" question as YES and let the rating land where it lands; do not answer "no violence" on the assumption that it is cute. Review the shooter-style titles ("البقاء على قيد الحياة", squad shooter, archer bridge, samurai) against the Kids Category rule that content must suit the declared age; consider removing the shooters from the 1-8 build or restricting them by age.

**S6. Google Sign-In / Apple Sign-In.** `google_sign_in` is not in `pubspec.yaml` (removed 2026-12-06). `kGoogleSignInAllowed` is `kIsWeb` only (`lib/auth/auth_pictures.dart:890`), so the phone app has no social login; `sign_in_with_apple` is linked but unreachable (`kAppleSignInAllowed = kGoogleSignInAllowed`, line 891). No `Runner.entitlements` exists and none is referenced in `project.pbxproj`, which is fine while the capability is unused; if an account feature opens later, add the Sign in with Apple capability and the In-App Purchase capability in the Apple developer portal first.

**S7. 16 KB page size and plugin native libraries.** AGP 9.1.0 (`android/settings.gradle.kts:22`), targetSdk 36 via Flutter defaults. `flutter_webrtc`, `record` and others ship native `.so`; Play enforces 16 KB alignment for updates from 2027-02-01 (`docs/STORE_REQUIREMENTS_AUDIT_2026-12-06.md:9`). Not verifiable here: after the real AAB is built run Play Console's pre-launch report or `zipalign -c -P 16 4 app.apk` on the arm64 split.

**S8. Data Safety / privacy manifest consistency checks.**
- `ios/Runner/PrivacyInfo.xcprivacy` declares tracking false, no collected data, and only the UserDefaults accessed-API reason CA92.1; it is referenced 4 times in `project.pbxproj` (Resources phase). Plugins ship their own manifests. Confirm in Xcode: Build Phases > Copy Bundle Resources lists it (file comment says never opened in Xcode).
- `docs/STORE_PRIVACY_DISCLOSURES.md:15` says BILLING is declared and CAMERA/MODIFY_AUDIO_SETTINGS removed, which matches the manifest and the 2026-12-17 AAB result. RECORD_AUDIO text is inconsistent (see S2).
- Network: the app contacts only the lessons host and the R2 voice bucket (en/de/fr/it) in the offline release. The R2 URL appears in `codemagic.yaml` and the pack script as a public `pub-...r2.dev` address; a custom domain on your own Cloudflare zone is better for a store listing and removes dependency on an `r2.dev` dev URL (Cloudflare documents r2.dev as rate-limited and not for production; verify on the Cloudflare docs).

### NICE-TO-HAVE
- N1. Add a test that fails when `kPublisherContact` is empty or a hosted page contains `[e-mail]`, run only by `tool/release_check.sh` (not by `flutter test`), so the blocker B1 cannot ship by accident.
- N2. Add the permission set to a guard test: parse `AndroidManifest.xml` and assert only INTERNET and ACCESS_NETWORK_STATE are added (plus the three `tools:node="remove"` lines), mirroring `test/apple_review_test.dart`.
- N3. `ios/Runner/Info.plist` CFBundleDisplayName is "Rehlaty", the Android label is "رحلتي" (`AndroidManifest.xml:15`); decide whether the home-screen name should match.
- N4. Info.plist has no localizations; App Store Connect lists Arabic and English metadata, but the system dialogs (microphone, photos) show English strings only. Add `InfoPlist.strings` for Arabic.
- N5. `android/hs_err_pid10440.log` and `android/replay_pid16748.log` are JVM crash dumps in the tree (not ignored?). Delete them and make sure they are in `.gitignore`; they can leak local paths.
- N6. Landscape-only on phones (`AndroidManifest.xml:22` sensorLandscape; Info.plist `UISupportedInterfaceOrientations` landscape only): Play's quality guidance prefers portrait support on phones; a conscious owner decision. Make sure store screenshots are landscape and sized to Apple's current iPhone and iPad sets.

## 2. Verified OK (read in code)
| Item | Evidence |
|---|---|
| applicationId / bundle id | `com.rehlaty.app` (`android/app/build.gradle.kts`, `project.pbxproj:390,571`) |
| targetSdk/compileSdk 36, minSdk 24, Java 17 | `build.gradle.kts` uses `flutter.*Version` (Flutter 3.47: 36/36/24) |
| Release signing fails closed | `build.gradle.kts:11-33` |
| Android backup off, cleartext off | `AndroidManifest.xml:13-14` |
| Only INTERNET + ACCESS_NETWORK_STATE declared by the app; CAMERA, RECORD_AUDIO, MODIFY_AUDIO_SETTINGS removed | `AndroidManifest.xml:3-11`; BILLING arrives from `in_app_purchase` (APP_SIZE_PLAN:35); the merged manifest is not in `build/` so not re-verified today |
| No ads, no analytics, no tracking SDK | `pubspec.yaml:36-56` |
| No external link launcher | no `url_launcher`, no `launchUrl` in `lib/` |
| WebView locked to local files | `web_game_view_io.dart:47,53` |
| Online features, subscriptions off | `lib/online_gate.dart:11`, `lib/subscription/plans.dart:14`, `lib/firebase_config.dart:46` |
| Export compliance answered | `Info.plist` `ITSAppUsesNonExemptEncryption=false` (line 70) |
| iPad full-screen, landscape | `Info.plist:56`, test in `apple_review_test.dart` |
| `PrivacyInfo.xcprivacy` present, no tracking | file read |
| Account deletion in app | Parent settings -> Privacy and data, test in `apple_review_test.dart` (account creation is off in Release 1 anyway) |
| iOS min version 15.0 | `project.pbxproj:367,494,546` |

## 3. Apple review rules guard test (`test/apple_review_test.dart`, 80 lines)
Covers: (1) no outside payment names in `pubspec.yaml` or `lib/`; (2) promo codes not built for iOS; (3) no "coming soon" strings; (4) `UIRequiresFullScreen`; (5) Google sign-in implies Apple sign-in; (6) `web/privacy/index.html` exists; (7) privacy screen has delete button and legal links; (8) legal links open terms. It was not run in this audit.
Gaps (not tested): empty lesson tiles; placeholder `[e-mail]`/empty `kPublisherContact`; Info.plist purpose strings vs real features (S3); manifest permission set (N2); external links in web games; Kids Category items; presence of `LESSONS_BASE_URL` in the release command (B4).

## 4. What the owner must supply (checklist)
1. Legal name, support e-mail, country; hosted URLs for privacy, terms, support (B1).
2. Google Play and Apple Developer accounts; Apple App Store Connect API key for Codemagic; upload keystore backed up (B2, B3).
3. The https `LESSONS_BASE_URL` (B4) and at least one video each for Quran and Songs, or remove those tiles (B5).
4. Real-device test results: one weak Android phone, one tablet, one iPhone, one iPad (B6).
5. Store listing: icon 512, feature graphic 1024x500, screenshots from the real build (phone + 7/10-inch + iPhone + iPad sizes), descriptions (`docs/STORE_LISTING_DRAFT.md`).
6. Decisions: shooter-style games in a 1-8 Kids build (S5); remove unused SDKs or keep with reviewer notes (S3/S4); custom domain for R2 (S8).
7. Questionnaire answers below, checked against the console wording on the day.

## 5. Draft Play Data Safety answers (Release 1 build, verified in code)
Basis: no analytics/ads SDK; Firebase gated off and not initialised (`firebase_config.dart:46`); child data in `shared_preferences` / secure storage only; Android backup disabled.
| Question | Draft answer | Code basis |
|---|---|---|
| Does the app collect or share any of the required user data types? | No data collected, no data shared. Owner's decision: see note 1. | Local-only storage; no analytics |
| Is all data encrypted in transit? | Yes | `usesCleartextTraffic=false`, all hosts https |
| Can users request data deletion? | Yes, in the app: delete one child or everything (Parent settings -> Privacy and data); uninstall also removes it | `lib/data_reset.dart`, `test/apple_review_test.dart` |
| Account creation | Not offered in this version | online gate off |
| Location, contacts, photos/videos, audio, files, health, financial info, messages, app activity, web browsing, device IDs | None collected or sent | permissions: INTERNET, ACCESS_NETWORK_STATE, BILLING only; picker is local-only |
| Ads | None | no ads SDK |
| Target audience | 5 and under; 6-8 (Families) | product 1-8 |
| Privacy policy URL | Required: owner's hosted page | B1 |
Note 1 (decision for the owner): lesson videos and en/de/fr/it voice clips are file requests to the owner's own host and Cloudflare R2; those hosts see the device's IP address and the file name, nothing else (no account, name, age or app id sent). Google lets data that is only processed ephemerally be left out of the form, but IP addresses kept in server or Cloudflare logs may count. The conservative choice is to declare nothing and say so in the privacy policy; the safe-side alternative is to answer "Device or other IDs / IP: collected, App functionality, not shared, processed ephemerally". Choose with the policy text, and make the policy say the same.
Switch to the online table in `docs/STORE_PRIVACY_DISCLOSURES.md` section 6 (e-mail, display name, messages, audio, teacher profile) if the online gate ever opens.

## 6. Draft Apple App Privacy answers (Release 1 build)
- "Do you or your third-party partners collect data from this app?" -> **No, we do not collect data from this app**, with tracking: **No**. Matches `PrivacyInfo.xcprivacy` (`NSPrivacyTracking=false`, empty `NSPrivacyCollectedDataTypes`). Same IP-address note as above: Apple counts data transmitted off the device and kept longer than needed for the request; the lesson and R2 hosts are the owner's own, so the answer stays "not collected" only if the owner does not keep identifying logs. Check Cloudflare/R2 log settings.
- Age rating: expect 4+ (check the questionnaire's cartoon/fantasy-violence answers; see S5). Kids Category: 5 and Under + 6-8.
- Privacy policy URL and support URL: required (B1). User privacy choices URL: not needed.
- Review notes to write: parent area behind a PIN (give the reviewer the exact gate steps), no accounts, no purchases (subscriptions off), no external links, camera/speech strings exist only because linked plugins require them and the features are off or on-device, lessons stream from the owner's host.
- If the online gate opens later: App Privacy must list Contact Info (e-mail, name), User Content (messages, audio), Identifiers (user id) as "App Functionality", linked to user, not tracking, and `PrivacyInfo.xcprivacy` must be updated first (comment at `PrivacyInfo.xcprivacy:5-10`).

## 7. Top blockers in one line
B1 placeholders for publisher/contact/privacy URL; B4 no `LESSONS_BASE_URL` in any store build command, so the video section would be empty; B5 empty Quran/Songs tiles; B6 no real-device test (install-time pack, WebView games); B2/B3 accounts, signing, iOS never built; plus S1 AAB is stale and large, and S3 inaccurate iOS camera string.
