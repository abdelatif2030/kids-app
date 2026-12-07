# Store launch: what is done, what I need from the owner, what it costs (2026-12-06)

Sources for the rules: see `docs/STORE_REQUIREMENTS_AUDIT_2026-12-06.md` (Google Play and Apple pages; confirm each in the consoles).

## Done in the code (checked)
- targetSdk 36 / compileSdk 36, AGP 9.1.0 (16 KB page-size tooling OK), minSdk 24.
- Release AAB built and measured: 800 MB total, base module 80 MB (limit 200 MB), asset pack 711 MB (install-time limit 1 GB). Command: `bash tool/store_asset_pack.sh prepare`, `flutter build appbundle --release`, `bash tool/store_asset_pack.sh restore`. File: `build/rehlaty-release-1.0.0+1.aab`, signed with `android/key.properties`.
- English/German/French/Italian voice clips (44,763 clips total, all five languages) are complete in the R2 bucket (HEAD-checked, same sizes). They stream from there; Arabic is inside the app.
- `google_sign_in` removed from the phone app (Families Policy); web demo still signs in with Google through Firebase's pop-up.
- iOS `Info.plist`: camera, photo-library, microphone and speech strings; `ITSAppUsesNonExemptEncryption=false`.
- Android permissions: INTERNET, ACCESS_NETWORK_STATE, BILLING (the paid-plan code is switched off by `kSubscriptionEnabled=false`). No microphone/camera/location.
- Full test suite: 1636 pass; `flutter analyze` no errors.

## I could NOT do (and why)
1. **Run the app from the asset pack on a phone.** No Android device or emulator here. Play merges install-time packs into the app's AssetManager, so the same paths should work, but this is unproven. First real test: upload the AAB to Play internal testing and install from there (or build with bundletool `--local-testing`).
2. **Build for iOS.** Needs a Mac with Xcode 26 (Apple requires the iOS 26 SDK since 2026-04-28). Not possible on this Windows PC. The iOS project was never opened in Xcode: someone must confirm `PrivacyInfo.xcprivacy` is in Copy Bundle Resources, set the signing team, and archive.
3. **Any console work** (accounts, payments, store listing, Data safety, content rating, screenshots from a real device).

## What I need from you (in this order)
1. **Google Play Console account** (personal): legal name, ID verification, 2-step sign-in. Then create the app `com.rehlaty.app` and add yourself/testers. I cannot do this for you.
2. **Apple Developer Program** (individual): enrolment, then the App ID `com.rehlaty.app` and the app record.
3. **A Mac** with Xcode 26 for the iOS archive (your own, a rented cloud Mac, or a CI service that builds iOS). Tell me which and I will prepare the exact steps and scripts.
4. **A published privacy policy URL** and a **support e-mail/URL**. I can write the page from `docs/PRIVACY_POLICY_DRAFT.md` and host it on your Cloudflare Pages; you must approve the text and the contact details (I will not invent them). The policy must mention that the foreign-language voices are fetched from your Cloudflare R2 bucket (no account data; the host sees the device's IP).
5. **Real screenshots** from a phone (and a tablet if you list tablets), plus the icon and a 1024x500 feature graphic.
6. **Google closed testing**: 12 testers opted in for 14 continuous days before production access (new personal accounts).
7. **Decisions**: target audience bands (5 and under, 6-8), country list (EU "trader" status shows your address publicly), whether the paid plans ship in Release 1 (now off).

## What it costs (confirm current amounts at sign-up)
| Item | Cost |
|---|---|
| Google Play developer account | about US$25, once |
| Apple Developer Program | about US$99 per year |
| Mac access for iOS builds | your own Mac: 0; cloud Mac or CI: paid, varies |
| Privacy policy hosting | 0 (Cloudflare Pages) |
| R2 storage and downloads for voices | small; check Cloudflare pricing (free tier then per GB; egress is free on R2) |
| Content rating (IARC) | free |
| Tax/bank details | only when paid subscriptions go live |
| Optional custom domain | a few dollars per year |

## Still to review before publishing (I will keep working on these)
- Data safety and Apple privacy answers: copy from `docs/STORE_PRIVACY_DISCLOSURES.md`, adding the R2 audio requests.
- Apple Kids Category: no third-party analytics/ads (none), purchases behind a parental gate (the paywall is in the PIN-protected parent area), no external links (none).
- Offline promise: English/German/French/Italian voices need the internet the first time; the device voice is the offline fallback.
