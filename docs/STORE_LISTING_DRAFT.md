# Store listing drafts (Google Play and App Store): DRAFT, not submitted

> **Newer drafts are in `docs/STORE_SUBMISSION.md` section 5.** On Apple, "Kids" in the name and any wording that says the app is for children are allowed only in the Kids Category (guidelines 2.3.8 and 5.1.4). Another app already uses «رحلتي Rehlaty» on the App Store.

Rules for this text: describe only what the app really does today; no claim of review, safety certification, recorded voices, or online features that are not switched on; no medical or learning-outcome promises. Keep these edits true if the build changes (see "What not to write").

## Facts to keep consistent (updated 2026-12-06)
App name **Rehlaty (رحلتي)** · Publisher: individual (your legal name) · Ages **1-8** (owner decision 2026-11-28) · Interface **Arabic and English**; learning words in Arabic, English, German, French and Italian · Landscape · Arabic voices and games work offline; the English/German/French/Italian voices and the owner's lesson videos need the internet · No ads, no tracking, no in-app purchases in Release 1 (the paid plans are switched off) · No YouTube · Parent area behind a PIN · Voices are synthetic (generated), not recorded by actors.

## English (draft)
**Title (<= 30):** Rehlaty: Learn and Play
**Short description (<= 80):** Learning games, stories and activities in Arabic and more languages, ages 1-8.
**Full description:**
Rehlaty is a learning journey for children aged 1 to 8, made for parents and children to use together. The app is in Arabic and English, and children can also meet first words in English, German, French and Italian.
- Learning games for letters, numbers, shapes, colours, animals, listening and thinking, with gentle encouragement and no losing.
- Fun games to play and enjoy: racing, adventures, farms and puzzles, with no scores that punish and no ads.
- Lessons on topics from everyday life, with voices that say each word.
- Original stories for bedtime and for learning.
- A parent area (PIN protected): progress, a daily time limit and quiet hours, printable worksheets, data export and deletion.
- No ads, no tracking, no links out of the child screens. Child information stays on the device.
Arabic voices are inside the app. Voices for other languages and the lesson videos are loaded from the internet when a child plays them. All voices are synthetic.

## Arabic (draft)
**العنوان:** رحلتي: تعلّم والعب
**وصف قصير:** ألعاب وقصص وأنشطة تعليمية بالعربية ولغات أخرى للأطفال من سنة إلى ٨ سنوات.
**الوصف الكامل:**
رحلتي رحلة تعلّم للأطفال من سنة إلى ٨ سنوات، مصمَّمة ليستخدمها الأهل مع أطفالهم. التطبيق بالعربية والإنجليزية، ويتعرّف الطفل أيضاً على أولى الكلمات بالإنجليزية والألمانية والفرنسية والإيطالية.
- ألعاب تعليمية للحروف والأرقام والأشكال والألوان والحيوانات والاستماع والتفكير، مع تشجيع لطيف وبلا خسارة.
- ألعاب للتسلية: سباقات ومغامرات ومزارع وألغاز، بلا إعلانات.
- دروس من الحياة اليومية بأصوات تنطق كل كلمة.
- قصص أصلية للنوم وللتعلّم.
- منطقة للأهل محمية برقم سري: المتابعة، وحد الوقت اليومي، وأوراق للطباعة، وتصدير البيانات وحذفها.
- بلا إعلانات ولا تتبّع ولا روابط خارجية في شاشات الطفل. معلومات الطفل تبقى على الجهاز.
الأصوات العربية داخل التطبيق. أصوات اللغات الأخرى وفيديوهات الدروس تُحمَّل من الإنترنت عند لعب الطفل. كل الأصوات مولَّدة صناعياً.

## What NOT to write (until it is true and verified)
- "All videos are reviewed / safe / curated by experts" (none is verified; the parent reviews).
- "Professional voices / recorded by actors" (the voices are synthetic; say so).
- "Works fully offline" (foreign-language voices and lesson videos need the internet).
- Any YouTube wording (the app has no YouTube content).
- "Chat with grandparents / video calls / find a teacher" (online features are behind the closed release gate).
- "Sign in with Google/Apple", "push notifications", "cloud sync".
- "Approved by Google/Apple", "COPPA/GDPR-K compliant", or any legal or medical claim.
- Exact learning outcomes ("your child will read in a month").

## Category and ratings (decisions, see the Kids Category evaluation below)
Google Play: Education; target audience 5 and under and 6-8 (declare honestly; Families policy applies). Apple: Education category (primary), age rating by the questionnaire (expect 9+ or higher because of the shooting and sword games); Kids Category is a separate decision.

## Apple Kids Category: evaluation against the actual app (no category was chosen)
| Requirement or risk | The app today | Assessment |
|---|---|---|
| No third-party advertising or analytics | none | meets |
| No links out or purchases without a parental gate | no external links on child screens; the game WebViews are locked to the bundled pages (`web_game_view_io.dart` blocks every other address) | meets (confirm on a device) |
| Third-party web content | none: no YouTube and no embedded third-party pages; audio files (not pages) load from the owner's R2 bucket | meets |
| Parental gate | PIN for the parent area; multiplication question before the first PIN; a parent approves each video | likely meets; Apple may test it |
| Human interaction / communication | family chat/calls exist in code but are behind the closed gate | if enabled in the first build, Kids Category review is much harder |
| Privacy | no data collected in the default build; manifest present | meets for the default build |
| **Recommendation** | Release 1: **Education category**, age rating by questionnaire. Kids Category is now realistic (no YouTube, no ads, no analytics, no Google Sign-In in the phone app): read Apple's guidelines 1.3 and 5.1.4 and decide; if chosen, the paid plans (when switched on) must sit behind the parental gate. | owner's decision |
