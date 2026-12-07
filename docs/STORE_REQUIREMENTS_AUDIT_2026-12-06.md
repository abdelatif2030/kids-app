# Store requirements audit (2026-12-06)

Sources: official Google Play and Apple pages found by web search (links at the bottom). Snippets only: the live pages were not opened in full, so confirm each item in Play Console / App Store Connect before submitting.

## Checked and OK
| Rule | Source | Our state |
|---|---|---|
| New apps/updates must target API 36 (from 2026-08-31) | Play target API page | Flutter 3.47.8 sets targetSdk 36, compileSdk 36 (`android/app/build.gradle.kts` uses `flutter.targetSdkVersion`) |
| 16 KB page size for apps with native code (updates blocked from 2027-02-01) | developer.android.com page-sizes | AGP 9.1.0 (needs 8.5.1+). The final AAB must still be checked with a real build |
| Families: no ads, no non-approved SDKs, privacy policy link | Play Families Policies | No ads/analytics SDK; privacy policy draft exists (needs a published URL) |
| Apple SDK: Xcode 26 / iOS 26 SDK since 2026-04-28 | Apple upcoming requirements | Build must be made on a Mac with Xcode 26 (not possible on this PC) |
| Privacy manifest + required-reason APIs | Apple privacy manifest docs | `ios/Runner/PrivacyInfo.xcprivacy` exists (UserDefaults CA92.1, no tracking). Must be confirmed in Xcode under Copy Bundle Resources |
| Android permissions | Play permissions policy | Release 1 removes RECORD_AUDIO, CAMERA, MODIFY_AUDIO_SETTINGS from the merged manifest; allowBackup false; cleartext false |

## Fixed in this pass
- `ios/Runner/Info.plist`: added `NSCameraUsageDescription` and `NSPhotoLibraryUsageDescription`. The flutter_webrtc and image_picker plugins reference camera/photo APIs, and App Store Connect rejects uploads (ITMS-90683) when the purpose string is missing, even if the feature is off. Texts are honest (parent only, nothing stored).

## Needs the owner (not changed)
1. **Google Sign-In in a child-directed app (HIGH).** Play Families Policy: apps whose audience is only children must not include Google Sign-In or any OAuth Google API; apps for mixed audiences may only use it optionally behind a neutral age screen. `google_sign_in` is in pubspec and used by `lib/firebase_repository.dart`, so it ships in the binary even though online features are off. Options: (a) remove `google_sign_in` from Release 1 (the Google button is already online-only) and re-add in the online phase with a mixed-audience declaration; (b) declare mixed audience. Needs an owner decision because it was an approved package.
2. **Export compliance key.** `ITSAppUsesNonExemptEncryption` is missing, so App Store Connect asks the export questionnaire on every upload. Setting it to `false` is a legal declaration (standard HTTPS/OS encryption only is normally exempt, but flutter_webrtc is linked). Owner confirms, then I add it.
3. **Target audience declaration.** Ages 1-8 means "5 and under" and "6-8" bands in Play Console. Kids Category (Apple 1.3) forbids third-party analytics/ads and requires a parental gate for purchases and external links. The `in_app_purchase` package and subscription code exist: if Release 1 has no purchases, keep them off; if it sells subscriptions, the paywall must sit behind the PIN gate (already in the parent area) plus Apple IAP only.
4. **Play personal account:** a new personal developer account must run a closed test with 12+ testers opted in for 14 continuous days before production access. Plan it early.
5. **Real build checks I cannot do here:** AAB size and native library alignment (needs a release build), iOS build/Xcode 26, Data safety form answers, content rating (IARC), real screenshots, published privacy policy URL, and in-app account deletion test (only matters when accounts are on).

## Sources
- https://developer.android.com/google/play/requirements/target-sdk
- https://support.google.com/googleplay/android-developer/answer/9893335
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://developer.android.com/guide/practices/page-sizes
- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/news/upcoming-requirements/
- https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
- https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption

## BLOCKER found afterwards: bundle size
`assets/` is about 1.8 GB on disk and `pubspec.yaml` declares `assets/games/` (1.6 GB, of which `learn_voice` is about 1.28 GB: ar 271, en 238, de 255, fr 242, it 276 MB), `book_stories_90` (111 MB) and `book_stories` (91 MB). Google Play limits the base module of an AAB to 200 MB (more only through Play Asset Delivery packs, 4 GB total); Flutter puts all declared assets in the base module, so a Play upload of the current tree would be refused. Apple allows up to 4 GB but warns above 200 MB for cellular download. Options (owner decision): (a) download voice packs per language on first use from the owner's R2 bucket (`rehlaty-media`) and bundle only the Arabic core; (b) Play Asset Delivery install-time/on-demand packs; (c) trim/compress audio. Measure with a real `flutter build appbundle` before choosing. Not changed.

## Update (owner said: fix everything)
Done:
- Removed `google_sign_in` from pubspec and from `lib/firebase_repository.dart` (Families Policy). The Google button is now web-only (`kGoogleSignInAllowed` = `kIsWeb`; on the phone the Apple button hides with it). The web demo still signs in with Google through Firebase's own pop-up. Test override `debugGoogleSignInOverride`; auth, Apple-review and teacher tests pass (40), `flutter analyze` has no errors.
- Added `ITSAppUsesNonExemptEncryption=false` (only OS/standard encryption; no custom crypto), plus camera and photo usage strings, in `ios/Runner/Info.plist`.

Still open (needs a design choice, not a quick fix): the 1.8 GB bundle. Even with all non-Arabic voices removed the bundle is still about 0.8 GB, so the real fix is download-on-demand or Play Asset Delivery, and it must be tested on a real build.
