# iOS build without a Mac (Codemagic) — prepared 2026-12-07

Apple only lets Xcode on macOS build, sign and upload an iOS app. This file prepares a cloud Mac build (`codemagic.yaml`). Nothing here was run: no Mac, no Apple account and no Codemagic account were available while it was written.

## What is already prepared in the repo
- `codemagic.yaml`: build, sign, upload to TestFlight (App Review is NOT submitted automatically).
- `tool/ios_remote_voices.sh prepare|restore`: en/de/fr/it voices stream from the R2 bucket (same idea as the Android asset pack), so the IPA is about 800 MB (80 MB code + 711 MB Arabic voices and pictures). Tested locally for the file edits; the iOS build itself is untested.
- iOS project: bundle id `com.rehlaty.app`, deployment target 15.0, `PrivacyInfo.xcprivacy` is in Copy Bundle Resources, `Info.plist` has camera / photo library / microphone / speech strings and `ITSAppUsesNonExemptEncryption=false`, launch screens and opaque icons are tested (`test/release_config_test.dart`).
- No Podfile in git: Flutter creates it on the first iOS build.

## What the owner must do (nobody can do it for him)
1. Apple Developer Program (individual, about US$99 a year), then create the App ID `com.rehlaty.app` and the app record in App Store Connect.
2. App Store Connect > Users and Access > Integrations > App Store Connect API: create a key (role App Manager), keep the `.p8`, Key ID and Issuer ID.
3. Codemagic account, connect the Git repo (it must be hosted on GitHub/GitLab/Bitbucket), add the key as an integration named `rehlaty_asc`, add the variable `APP_STORE_APPLE_ID`.
4. Check current Codemagic / GitHub Actions macOS prices and free minutes when signing up (not verified here).

## Things to verify at the first build (I could not)
- Xcode 26 is chosen by `xcode: latest` (Apple requires the iOS 26 SDK for uploads).
- The plugins build for iOS (webview_flutter, flutter_webrtc, record, speech_to_text, sign_in_with_apple, in_app_purchase, flutter_tts, just_audio, video_player, printing).
- Privacy answers in App Store Connect match `docs/STORE_PRIVACY_DISCLOSURES.md`; Kids Category needs the parental gate review (paywall is behind the parent PIN and switched off).
- Sign in with Apple is present in code; Google sign-in is already removed from the phone build.
- Real iPhone test through TestFlight: sound (see the iPhone sound notes in CLAUDE.md), landscape, voices from R2.

## Other routes
- GitHub Actions `macos-latest` runner with the same steps (needs the signing certificate and profile stored as repo secrets).
- A rented or owned Mac: `bash tool/ios_remote_voices.sh prepare`, `flutter build ipa --release`, `bash tool/ios_remote_voices.sh restore`, then upload with Xcode > Organizer or Transporter.
