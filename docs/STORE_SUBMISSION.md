# Store submission: Google Play and Apple App Store (2026-12-24)

One place for: what the code already does, what only the owner can do, the listing text, and the answers for the privacy forms. Official pages were read on 2026-12-24 (links at the end). Store rules change: read each console question as worded on the day. This is not legal advice.

**Verdict: not ready to submit.** The code is closer, but the publisher details, the store accounts, a real-phone test, an iOS build and (for release 1 with accounts) the Firebase project are all still missing.

## 1. Two builds: which one is being submitted

| | Offline build (what this source builds today) | Accounts build (owner decision 2026-12-23) |
|---|---|---|
| Switches in `lib/online_gate.dart` | all `false` | `kAccountsReleaseIntended = true`, `kAccountDeletionReady = true` |
| Sign-in | none | e-mail + password; Sign in with Apple on iPhone/iPad |
| Family chat, calls, teachers | off and not listed anywhere | still off (the accounts switch cannot turn them on) |
| Data safety / App Privacy | "No data collected" (section 6) | e-mail, name, user id (section 7) |
| Ready? | needs only the owner items | also needs Firebase, testing and the forms |

**About "Gmail" on Android.** A Google sign-in button cannot be used: Google's API Services User Data Policy says an app directed primarily at children "should not use Google Sign-In". The phone app therefore has no Google SDK. A parent with a Gmail address creates an account with that address and a password, which works on both phones. Apple sign-in is offered on iPhone/iPad only. Apple guideline 4.8 is met (our own e-mail account; no third-party social login on iOS).

## 2. Checklist audit

State: **OK** = seen in the code or config; **Fixed** = changed on branch `work/store-1224`; **Owner** = needs you; **Unverified** = needs a real build or device.

### Google Play
| Requirement | State | Note |
|---|---|---|
| Target API 36 (Android 16), required since 2026-08-31 | OK | `targetSdk` comes from Flutter (36); `minSdk` 24 |
| 16 KB page size | OK on the 12-23 bundle | re-check on the new AAB |
| Size | OK on the 12-23 bundle | base 80 MB (limit 500 MB), install-time pack 806 MB (limit 1.5 GB per pack, 4 GB total). Rebuild: the AAB is older than today's games |
| Families: no ads, no analytics, no advertising ID, no location | OK | no such SDK or permission |
| Families: only SDKs approved for child-directed apps | Unverified | Firebase, in-app purchase, WebRTC and record libraries are linked but switched off. Google Sign-In is not in the phone app. Read the Firebase children guidance before the accounts build |
| Families: Bluetooth only through Companion Device Manager | Fixed | `BLUETOOTH*` removed from the merged manifest (it came from the call library). Confirm in the built AAB |
| Permissions | OK / Unverified | declared by us: `INTERNET`, `ACCESS_NETWORK_STATE`. Libraries add `BILLING`, `WAKE_LOCK`, `READ_GSERVICES`. Camera and microphone are removed. Read the merged manifest of the new AAB |
| Privacy policy: public URL | Owner | pages are in `web/privacy`; contact fields are empty |
| Account deletion in the app | Fixed (accounts build) | Parent settings -> Privacy and data; asks for the password (or Apple) first |
| Account deletion web page | Fixed (page written) / Owner (host, e-mail) | `web/delete-account/index.html`; give its address in the Data safety form |
| No broken or empty features | Fixed in part | see "What was fixed" and "Empty sections" below |
| Target audience, content rating (IARC), Data safety forms | Owner | answers drafted below |
| New personal account: closed test, 12+ testers for 14 days in a row | Owner | plan this first, it sets the date |
| Developer identity verification and package registration | Owner | check the Play Console home page |
| Downloaded code | OK | the dictionary translator's engine runs inside the WebView, which Play's rule exempts |

### Apple
| Requirement | State | Note |
|---|---|---|
| Built with Xcode 26 / iOS 26 SDK | Unverified | never built. `codemagic.yaml` is prepared |
| Kids Category: no links out, no purchases, no third-party ads or analytics | OK | web-game views refuse every outside address |
| Parental gate | OK + Fixed | PIN and multiplication for the parent area; now also before creating an account or using Apple sign-in |
| Kids Category: no personal or device data to third parties without parental consent | Unverified | offline build: only file requests to your own storage. Accounts build: the parent's e-mail goes to Firebase (your service provider) |
| "For kids/children" wording only inside the Kids Category (2.3.8) | Owner | pick the category, or remove those words from the listing |
| Sign in with Apple (4.8) | OK | entitlement present; needs the capability on the App ID |
| Delete account in the app (5.1.1(v)) | Fixed | plus Apple token revocation (needs the Apple key in Firebase) |
| Use without an account (5.1.1(v)) | OK | "Continue without an account" |
| No placeholder or "later" features (2.1) | Fixed | "later version" rows removed; dead microphone button and dead sign-in buttons removed |
| Privacy manifest | OK (offline) / Owner (accounts) | section 7 has the lines to add; a test fails until they are added |
| Purpose strings | OK | camera string says it is not used; microphone string is true (dictation on iPhone/iPad) |
| Export compliance | OK, you confirm | `ITSAppUsesNonExemptEncryption=false` |
| Languages declared | Fixed | `CFBundleLocalizations` = ar, en. The permission pop-ups are still in English only |
| Age rating questionnaire | **Risk** / Owner | the app has shooting and sword games, so "no violence" would be false. Apple: infrequent cartoon violence or weapons = 9+, frequent weapons = 13+ (section 8) |
| Self-contained app (2.5.2) | **Risk** | the dictionary's translator downloads its engine (`.wasm`, executable) from your storage. Safest: put that one file inside the app and download only the language data, or leave the translator out of the iOS build |
| EU trader status (DSA) | Owner | |

### Empty sections (fix before submitting)
* **Quran and Songs tiles.** Before today they could never show anything, even with videos uploaded: the categories `quran` and `songs` did not exist. Now they do. **Upload at least one video of each to `lessons.json`** (`"category": "quran"` / `"songs"`), or the tiles still open an empty list and Apple can reject it.
* The lesson videos, drawing lessons and cartoons need the build flag `LESSONS_BASE_URL` (in `codemagic.yaml`; add it to the Android command).

### Decisions for you
1. **Apple Kids Category, yes or no.** Guideline 5.1.4: apps outside it "cannot include any terms in app name, subtitle, icon, screenshots or description that imply the main audience for the app is children". So either join it (one age band: "5 and under", "6-8" or "9-11"; the app says 1-8), or publish a listing that never mentions children or ages, which is hard for this app.
2. **Action games** (at least zombie rooftop, squad shooter, archer bridge, samurai, ocean defence; the rest were not audited for this). They raise the age rating and may be refused for young bands. A parent switch that hides them is being added separately (branch `work/parent-1225`), but hidden content is still in the app, so expect it to count. For a 4+ rating, leave them out of the store build.
3. **Sign-up form:** it requires the parent's name. Apple prefers not to require data that is not needed; making it optional is a one-line change.

## 3. What was fixed on `work/store-1224`
1. Accounts-only release switch (off). Turning it on can no longer expose the unfinished family chat, calls or teacher service.
2. Account deletion: identity is confirmed first, the account record is removed (or the name blanked if the published rules refuse deletion), the Apple token is revoked, then the sign-in is deleted. A failure never reports "deleted".
3. Grown-up question before sign-up and Apple sign-in on phones.
4. Parent settings no longer lists "Family chat" or "Teachers" as coming later.
5. The dictation button is hidden on Android, where the app has no microphone permission; the permissions page lists the microphone on iPhone/iPad.
6. Teacher sign-in page: no Google button on phones, no disabled "Apple not available" button.
7. Android: Bluetooth permissions removed. iOS: languages declared.
8. Web pages: delete-account page added; the privacy page now describes the iPhone dictation and the translator download.
9. `tool/release_check.sh` lists empty publisher details and draft pages.

## 4. What still needs the owner

### Both builds
- [ ] Legal name (or company), support e-mail, country. Put them in `kPublisherContact` (`lib/legal/terms_screen.dart`; until then the app shows a "Draft" note) and replace the draft boxes in `web/privacy`, `web/terms`, `web/support`, `web/delete-account`. Set the "last updated" date.
- [ ] Publish those four pages at public addresses.
- [ ] Decide the app name (another «رحلتي Rehlaty» is already on the App Store, section 5), the Kids Category, and whether the action games ship (section 2).
- [ ] Google Play account and Apple Developer account (`docs/STORE_ACCOUNTS_INDIVIDUAL.md`).
- [ ] Android upload keystore and its passwords saved in two places; enrol in Play App Signing.
- [ ] App Store Connect API key in Codemagic (name `rehlaty_asc`) and `APP_STORE_APPLE_ID`.
- [ ] Build the AAB: `bash tool/store_asset_pack.sh prepare`, then `flutter build appbundle --release --dart-define=LESSONS_BASE_URL=<your lessons address>`, then always `bash tool/store_asset_pack.sh restore`.
- [ ] Test on a weak Android phone (installed from Play internal testing), a tablet, an iPhone and an iPad: games (now served from the phone itself), sound, rotation, the parent gate.
- [ ] Videos for the Quran and Songs tiles (above). Watch cartoon episodes 5 and 7 (noted safety scenes) and add the sound-effect credits.
- [ ] A custom domain for the two storage buckets: the `r2.dev` addresses are meant for testing and are rate limited.
- [ ] Screenshots from the final build (landscape; phone, 7" and 10" tablet, iPhone, iPad), a 512 px icon and a 1024x500 feature graphic.

### Extra for the accounts build
- [ ] Firebase project; enable E-mail/Password and Apple; publish `firestore.rules` yourself.
- [ ] Apple: enable "Sign in with Apple" on `com.rehlaty.app`; create the key and add it to the Firebase Apple provider (without it the token cannot be revoked). See `docs/APPLE_SIGN_IN_SETUP.md`.
- [ ] Recommended rules change, not applied because it could not be tested here (no Java for the emulator). In `match /users/{uid}` replace `allow delete: if false;` with
      `allow delete: if signedIn() && request.auth.uid == uid && resource.data.role == 'parent' && !('username' in resource.data);`
      Test it with `rules_test` before publishing. Without it, deletion blanks the name and leaves the role and date under a random id.
- [ ] Put the four Firebase values in the build (`--dart-define=FIREBASE_API_KEY=... FIREBASE_APP_ID=... FIREBASE_SENDER_ID=... FIREBASE_PROJECT_ID=...`). The app id differs for Android and iOS. They are not in `codemagic.yaml` yet.
- [ ] Test with a throw-away account: sign up, sign in, password reset, delete (e-mail and Apple), then check the Firebase console that nothing is left.
- [ ] Only then set `kAccountsReleaseIntended` and `kAccountDeletionReady` to `true` (two tests expect `false` and must be changed on purpose).
- [ ] Update the privacy page: it says there are no accounts. Add: "A parent may create an optional account with an e-mail address and a name, or with Sign in with Apple. It is stored with Google Firebase. Children never create accounts. Delete it in the app or at the delete-account page. Children's data is not uploaded."
- [ ] Give Apple and Google a working test account in the review notes.
- [ ] The accounts are not checked by e-mail verification (a mail is sent; nothing depends on it).

## 5. Store listing drafts

Only use once the matching features are in the submitted build. **The Apple texts below say the app is for children, so they may only be used in the Kids Category** (guidelines 2.3.8 and 5.1.4). Outside it, remove every mention of children and ages from the name, subtitle, keywords, description and screenshots. Never use "Kids" in the Apple name outside that category. Google Play has no such reservation.

**Name clash:** another app is already on the App Store as «رحلتي (Rehlaty)», Education, for children 5-8, developer "ibrahim Hasan" (https://apps.apple.com/eg/app/id6832008689). Check that your name is accepted in App Store Connect, do a trademark check, and consider a more distinct name before printing or advertising it. The titles below are drafts.

### Google Play
**Title (30):**
* AR: `رحلتي: تعلّم والعب`
* EN: `Rehlaty: Learn and Play`

**Short description (80):**
* AR: `حروف وأرقام ولغات وقصص وألعاب بالعربية للأطفال من سنة إلى ٨ سنوات`
* EN: `Arabic-first letters, numbers, languages, stories and games for ages 1 to 8`

**Full description, Arabic:**
```
رحلتي مدرسة صغيرة في البيت، بالعربية أولاً، للأطفال من سنة إلى ٨ سنوات. تختار عمر طفلك فتظهر له الأنشطة المناسبة.

ماذا يجد طفلك:
• الحروف العربية والكلمات والقراءة خطوة بخطوة
• الأرقام والعدّ والحساب والأشكال والألوان
• كلمات أولى بالإنجليزية والألمانية والفرنسية والإيطالية
• قصص مصوّرة وكتب تلوين ورسم
• ألعاب للتعلّم وألعاب للتسلية، مع تشجيع لطيف
• دروس فيديو من إنتاجنا

للأهل:
• منطقة محمية برقم سري
• متابعة تقدّم الطفل، وحد يومي للوقت، وأوقات هدوء
• أوراق عمل للطباعة
• حذف بيانات الطفل في أي وقت

بلا إعلانات، بلا تتبّع، بلا روابط خارجية في شاشات الطفل. النجوم تُمنح عند إنهاء النشاط فقط، ولا نضغط على الطفل ليعود.

الأصوات العربية داخل التطبيق. أصوات اللغات الأخرى وفيديوهات الدروس تحتاج إلى الإنترنت. الأصوات المنطوقة مولَّدة بالحاسوب.
```
**Full description, English:**
```
Rehlaty is a small school at home, Arabic first, for children aged 1 to 8. Choose your child's age and they see the activities that fit.

For your child:
• Arabic letters, words and reading, step by step
• Numbers, counting, sums, shapes and colours
• First words in English, German, French and Italian
• Picture stories, colouring books and drawing
• Learning games and fun games, with gentle encouragement
• Our own video lessons

For parents:
• An area protected by a PIN
• Your child's progress, a daily time limit and quiet hours
• Printable worksheets
• Delete your child's data at any time

No ads, no tracking, no links out of the child's screens. Stars come only from finishing an activity; nothing nags a child to come back.

Arabic voices are inside the app. Voices for other languages and the video lessons need the internet. Spoken voices are computer generated.
```
For the accounts build add one line: AR `يمكن لولي الأمر إنشاء حساب اختياري، وحذفه من داخل التطبيق.` / EN `A parent can create an optional account and delete it inside the app.`
If the Chinese world is in the build, add it to the list of languages.

### Apple App Store
| Field | Arabic | English |
|---|---|---|
| Name (30) | `رحلتي: تعلّم والعب` | `Rehlaty: Learn and Play` |
| Subtitle (30) | `حروف وأرقام وقصص وألعاب` | `Letters, numbers and stories` |
| Keywords (100) | `حروف,أرقام,عربي,أطفال,تعليم,قراءة,قصص,تلوين,رسم,حضانة,العاب` | `arabic,alphabet,letters,numbers,reading,stories,colouring,drawing,preschool,learning` |
| Promotional text (170) | `مدرسة صغيرة في البيت: حروف وأرقام ولغات وقصص وألعاب، بلا إعلانات.` | `A small school at home: letters, numbers, languages, stories and games, with no ads.` |
| Description | the Play text above | the Play text above |

`أطفال` in the keywords only with the Kids Category.

**Category:** Education. **Price:** free; no in-app purchases in this release (paid plans are switched off; keep it that way in the forms).

**Review notes (both stores):**
> The app is used in landscape. The parent area opens from the parent button: answer the multiplication question, then set a PIN. No ads, no links out, no purchases. Subscription, chat, call and teacher code is present but switched off and cannot be reached. Camera, photo and microphone purpose strings are required by linked libraries: the camera is not used; the microphone is used only for a parent's dictation on iPhone/iPad. Lesson videos, foreign-language voices and translation files are downloaded from our own storage. (Accounts build: add the test account and "Parent settings, Privacy and data, Delete my account and data".)

## 6. Privacy forms: offline build

**Play Data safety**
| Question | Answer |
|---|---|
| Collects or shares user data? | No |
| Encrypted in transit | Yes (only HTTPS; the one exception is the phone talking to itself, 127.0.0.1) |
| Account creation | None |
| Deletion | In the app (children's data); uninstalling removes it |
| Ads | None |
| Target age | 5 and under; 6-8 |

**Apple App Privacy:** "Data Not Collected"; tracking: No.

Both answers rest on this: the only network requests are for your own files (lesson list and videos, en/de/fr/it voices, translation files), with no identifier. The storage host sees the IP address. Keep no logs that identify a device and use no web analytics on those buckets; if you do, these answers change.

## 7. Privacy forms: accounts build

**Play Data safety** (collected, not shared; Firebase is a service provider; all encrypted in transit; all optional because the account is optional; deletion by the user: yes, app and web page)
| Data type | Purpose |
|---|---|
| Personal info: e-mail address | Account management, app functionality |
| Personal info: name | Account management |
| Personal info: user IDs | Account management, app functionality |
| Device or other IDs | Fraud prevention and security. Firebase Authentication collects IP address, user agent and app id automatically: check Google's current Firebase disclosure page when filling this in |

Child nickname, age, progress, drawings, notes and photo: **not collected** (they never leave the device). The optional child gender, age and city on the sign-up form also stay on the device.

**Apple App Privacy:** Contact Info (Name, Email Address) and Identifiers (User ID): linked to the user, App Functionality, not used for tracking.

**Lines for `ios/Runner/PrivacyInfo.xcprivacy`** (inside `NSPrivacyCollectedDataTypes`; a test requires them once the switch is on):
```xml
<dict>
  <key>NSPrivacyCollectedDataType</key><string>NSPrivacyCollectedDataTypeEmailAddress</string>
  <key>NSPrivacyCollectedDataTypeLinked</key><true/>
  <key>NSPrivacyCollectedDataTypeTracking</key><false/>
  <key>NSPrivacyCollectedDataTypePurposes</key>
  <array><string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string></array>
</dict>
```
Repeat the block for `NSPrivacyCollectedDataTypeName` and `NSPrivacyCollectedDataTypeUserID`.

## 8. Content rating answers
**Do not answer "no violence".** With the action games in the build: cartoon or fantasy violence **yes**, guns or other weapons **yes** (shooting, launchers, bows, swords; enemies pop or fall, no blood). Choose "infrequent" or "frequent" honestly: they are a handful of many games, but you decide how they read. Apple's definitions: infrequent = at least **9+**, frequent weapons = **13+** (13+ cannot be in the Kids Category). Google's IARC questionnaire computes its own rating. Without those games, answer from what is left after checking it. Fear: no. Sex, language, drugs, gambling: no. Users talking to each other: no. Sharing location: no. Purchases: no. Unrestricted web access: no. Machine translation of typed text: yes (on the device, filtered, may be wrong).

## 9. Packages
None needed for this release. Possibly later, each only with your approval: `cloud_functions` (server-side clean-up once family or teacher accounts open); a plugin or native code for Apple's Declared Age Range and Google's Play Age Signals, if you distribute where state age laws apply (Texas, Utah and others; not checked for this app).

## 10. Tests and what is not verified
Run on 2026-12-24/25, one file at a time: `store_readiness`, `apple_review`, `release_config`, `online_release_gate`, `online_entry_points`, `permissions_screen`, `assistant`, `auth_intro`, `journey_flow`, `teachers`, `teachers_marketplace`, `marketplace_flow`, `portfolio`, `family_screens`, `parent_settings_release`, `own_lessons`, `drawing_lessons`, `security_hardening`, `demo_mode`, `demo_videos`, `localization`, `ux_pass`, `accessibility`, `responsive_matrix`, `notifications`, `boot_wait`, and the asset checks of `picture_screens`. Not the whole suite.

One failure remains that this branch did not cause: `english_coverage_test` "stories home" (Arabic accessibility labels hard-coded in `lib/stories/book_library.dart`).

The widget tests were run with the voice clips, game folders, story pictures and colouring pages left out of `pubspec.yaml` (copying all 58,000 files for a test run took too long on this computer); the file was restored afterwards.

No phone, tablet, emulator or Mac was used; nothing was built today. The Firebase sign-in and deletion code has only run against a test stand-in. The merged Android manifest of a new bundle, the iOS build, Firebase's suitability for a child-directed app, and the store forms themselves still need checking.

## Sources read
* https://developer.apple.com/app-store/review/guidelines/
* https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions
* https://developer.apple.com/kids/
* https://developer.apple.com/news/upcoming-requirements/
* https://developer.apple.com/support/offering-account-deletion-in-your-app/
* https://support.google.com/googleplay/android-developer/answer/9893335 (Families)
* https://support.google.com/googleplay/android-developer/answer/13327111 (account deletion)
* https://support.google.com/googleplay/android-developer/answer/10787469 (Data safety)
* https://support.google.com/googleplay/android-developer/answer/14151465 (testing for new accounts)
* https://support.google.com/googleplay/android-developer/answer/9859372 (size limits)
* https://support.google.com/googleplay/android-developer/answer/9888379 (downloaded code)
* https://developers.google.com/terms/api-services-user-data-policy
* https://firebase.google.com/docs/android/play-data-disclosure
* Target API level (search result of the Play and Android pages): https://developer.android.com/google/play/requirements/target-sdk
