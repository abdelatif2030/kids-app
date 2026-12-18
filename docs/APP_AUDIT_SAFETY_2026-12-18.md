# Safety / rule-compliance audit, 2026-12-18

Scope: `lib/`, `assets/games/**/*.js`, `game_src/*/src`, `web/index.html`, `web/_headers`. Read-only (grep and reading); no build,
no test run, no source edited. Snippets below are proposals, not applied.

Verdict: no blocker. The offline Release 1 holds on the main rules. Four should-fix items, a handful of nice-to-have.

## Checked and clean

- **External hosts / trackers (1).** No `url_launcher`, no `launchUrl`, no analytics package in `pubspec.yaml`. The only `http` use is
  `lib/lessons_own/own_lessons.dart` (owner's `LESSONS_BASE_URL`, https or localhost only, `safePath` stops absolute or `..` paths in
  `lessons.json`) and `lib/assistant/ai_advisor.dart` (parent-only, opt-in, endpoint empty unless `REHLATY_AI_ENDPOINT` is defined,
  sends age band and a scrubbed note only).
- **Bundled game JS.** `assets/games/**/*.js` has no `http(s)` host except the `w3.org` SVG namespace and one own R2 bucket in
  `assets/games/learn_voice/manifest.js` (voice clips, GET only). The only `fetch(` in the games loads sounds from `document.baseURI`.
  No `sendBeacon`, `WebSocket`, `XMLHttpRequest`, `window.open`, iframes, cookies or `localStorage` in the shipped bundles.
  `location.href` exists only in the story-book player pages (`game_src/book_stories_90/src/index.html:889,894`): same-origin
  `?story=` navigation.
- **Mobile WebView.** `lib/games/web_games/web_game_view_io.dart:47` and `lib/stories/book_view_io.dart:40` block every navigation
  except `file:`, `about:blank`, `data:`. Web: `web/_headers` CSP is `default-src 'self'`, `form-action 'none'`, `frame-ancestors 'self'`.
- **YouTube (2).** `YoutubeContent.enabled` is false unless `--dart-define=YOUTUBE_CONTENT=true`; `loadVideos` returns `[]` first
  (`lib/main.dart:207`); `assets/videos.json` is `[]`; there is no YouTube player package and no thumbnail URL left in `lib/`.
  Leftovers: see S3 and N1.
- **Stars (3).** One star per first finished activity, game, or video (`GameRewards.complete`, `VideoRewards.complete`, which also
  demands 70% really played). No star from a timer. No daily-login reward, no streak counter, no comeback notification (no
  notification package at all).
- **Online (4).** `kOnlineFeaturesIntended = false` (`lib/online_gate.dart:11`), plus `kAccountDeletionReady` and `kBackendVerified`
  false. `initFirebase()` returns before `Firebase.initializeApp` when the gate is closed (`lib/firebase_config.dart:44-46`). The
  family repository and the teacher repository are only assigned after that. Only the developer override (`ONLINE_DEV`, ignored in
  release) and the `DEMO_LOGIN` web demo open anything, and the latter opens sign-in only. Sign-up extras stay in `account_extras`.
- **Game-to-app bridge.** `speak` is capped at 200 chars and goes to the on-device voice; `open_game` only accepts ids in `kWebGames`.
- **PIN.** Settings, leaving child mode, adding a child and the subscription gate all go through `PinEntryScreen` when a PIN exists.

## Findings

### Should-fix

**S1. Full data reset misses web-game stores added later (privacy / erase coverage).**
`lib/data_reset.dart:34-127` removes keys from a hand-written list. These real `WebGame.storeKey` values are not in it:
`summit_rush`, `learn_animals`, `learn_ball`, `learn_counting`, `learn_day`, `learn_english`, `learn_french`, `learn_german`,
`learn_italian`, `learn_ladders`, `learn_letters`, `learn_maze`, `learn_pattern`, `learn_shapes`, `learn_sort`, `learn_treasure`.
So "delete all child data" and `deleteAccountAndData()` leave per-child game saves (keyed by child id) on the device.
`deleteOneChild` is fine (`WebGameStore.forgetChild` walks `kWebGames` plus `kLearnWebGames`).
Fix: derive the keys from the registry so the list can never go stale.
```diff
 import 'games/web_games/web_game_store.dart';
+import 'games/web_games/web_game.dart' show kWebGames, kLearnWebGames;
@@ Future<void> deleteChildData() async {
+  final gameKeys = {for (final g in [...kWebGames, ...kLearnWebGames.values]) g.storeKey};
   for (final key in prefs.getKeys().toList()) {
-    if (key == 'watch_history' || ... ) {
+    if (gameKeys.contains(key) || key == 'watch_history' || ... ) {
```
Add a test: every `storeKey` is removed by `deleteChildData`.

**S2. `deleteOneChild` leaves child-related device stores; full reset leaves the onboarding draft.**
- `wordbook_seen` (`lib/games/word_book_game.dart:66`, keyed by child id): not removed in `deleteOneChild` (`lib/data_reset.dart:138-185`).
- `onboarding_draft` (`lib/journey/ui/onboarding.dart:26`: nickname `n` and age `a`): not removed by `deleteChildData`.
- `watch_history` and `parent_notes` hold no child id, so they cannot be filtered per child; a parent note can name the child
  (`lib/notes_screen.dart:28`). Per-child deletion leaves them. Either say so in the delete dialog or add a child id to new entries.
```diff
   await dropKey('learn_points');
+  await WordBookProgress.reset(childId);
```
```diff
-        key == 'wordbook_seen' ||
+        key == 'wordbook_seen' ||
+        key == 'onboarding_draft' ||
```
Not erased on purpose or harmless: `used_/bonus_` (cleared on full reset), `plan_target_*`, `last_age`, display/audio prefs.

**S3. A YouTube DNS lookup runs every 20 s.**
`lib/offline/net_probe_io.dart:7`: `InternetAddress.lookup('www.youtube.com')`, driven by `ConnectivityMonitor.instance.start()`
(`lib/main.dart:58`) on all mobile builds. No payload, but a child device repeatedly resolves a YouTube name despite the
"no YouTube" rule, and it shows the resolver (and the network owner) a YouTube lookup. Use the owner's own host or a neutral one.
```diff
-    final r = await InternetAddress.lookup('www.youtube.com').timeout(const Duration(seconds: 4));
+    const host = String.fromEnvironment('NET_PROBE_HOST', defaultValue: 'one.one.one.one');
+    final r = await InternetAddress.lookup(host).timeout(const Duration(seconds: 4));
```
Better: when `kLessonsBaseUrl` is set use its host, and skip the probe completely when nothing online is configured.
Update the doc comment ("a host the app already uses for videos").

**S4. The "grown-up question" is a weak gate and is used even when a PIN exists.**
`askParentQuestion` is a times-table question 6-9 x 7-9 (`lib/parent_screens.dart:30-37`); a 7-8 year old can answer it.
Besides the intended no-PIN speed bump (`parent_screens.dart:19`, acceptable and documented), it is used with a PIN set to confirm
home tasks and family time: `lib/everyday/everyday_screen.dart:124`, `lib/family_time/family_time_screen.dart:57,63`, and for
print without a PIN (`lib/coloring/coloring_screens.dart:41`, fine). The effect is small (marking "done at home", planning), but
these are parent actions on the child's record. Reuse the print pattern:
```dart
Future<bool> askParentOrPin(BuildContext c) async {
  if (!await ParentSettings.instance.hasPin()) return askParentQuestion(c);
  final ok = await Navigator.push<bool>(c, MaterialPageRoute(builder: (_) => const PinEntryScreen(returnResult: true)));
  return ok == true;
}
```
and call it instead of `askParentQuestion` in those three places.

### Nice-to-have

**N1. Dormant YouTube code is still compiled.** `lib/lessons/lesson_rules.dart:8-24` (host allow-list, parser),
`lib/video_controls.dart:382` (builds a `youtube.com/watch` URL for the parent review screen), `Video.youtubeId`
(`lib/main.dart:144`). Unreachable while the flag is off (it also needs the define at build time). Keep the guard test that fails
if `YOUTUBE_CONTENT` appears in any build script, and remove the code when the old tests are retired.

**N2. Title mismatch for the squad game.** `lib/games/web_games/web_game.dart:328` calls it «فرقة الجنود / Squad Shooter` (and
`lib/games/games_choice.dart:363` the English card label) while the game itself is "Rescue Squad" with life rings
(`game_src/lane_shooter/src/game.js:19`). The title reads more violent than the content. Rename to «فرقة الإنقاذ» / "Rescue Squad".

**N3. Violent-sounding titles on ages 4+.** `web_game.dart:177` «Zombie Rooftop Shooter» (zombies, launchers; docs say no blood, green
puffs), `:548` «معركة الكروت النيون / Neon Card Battle», `:568` «معركة حلبة الجليد / Ice Rink Brawl», `:578` «لغز المقبرة / Tomb
Puzzle» (graveyard), the section «أكشن ومعارك / Action & Battles» with a crossed-swords emoji (`lib/games/fun_sections.dart:26`),
and `game_src/hamster_warrior/src/main.js:86` draws a skull icon. I found no blood or gore wording in the game source or assets.
These are the owner's design call; for a 1-8 audience consider «مغامرة الأسطح», "Rooftop Rescue", «تحدّي الكروت», «حلبة الجليد»,
«لغز الكنز», and a smile or star in place of the skull.

**N4. Plain comeback wording.** `lib/media/audio_catalog.dart:32`: Adam's line «يا أهلاً! وحشتنا!» on reopening the app. A greeting,
not a nudge, and no notification is tied to it; the Arabic "we missed you" can read as a guilt cue. Optional: «يا أهلاً! يلا نلعب».
`game_src/creator_tycoon` has an in-session "hot streak" combo (resets on a bad item, not across days): fine.

**N5. Third-party host on web.** `web/_headers` allows `fonts.gstatic.com` (Flutter's emoji/rare-glyph fallback). No child data,
but the visitor's IP reaches Google. Bundle a Noto Emoji font and remove the host from `font-src` and `connect-src` if you want a
fully self-contained demo.

**N6. Own R2 voice host hard-coded.** `assets/games/learn_voice/manifest.js` points to `pub-0be2...r2.dev`. It is the owner's bucket and
GET-only, but the web CSP (`media-src 'self'`) blocks it, and the CLAUDE.md "single allowed host" is `LESSONS_BASE_URL`. Decide whether
the voice host needs a line in the docs or should come from the same define.

**N7. No size cap on a game's `save`.** `lib/games/web_games/web_game_screen.dart:120-123` stores whatever map the page sends. The page
is local, so this is robustness only: reject saves over about 64 KB.
```diff
-        if (save is Map<String, dynamic>) _store.save(widget.childId, save);
+        if (save is Map<String, dynamic> && jsonEncode(save).length < 65536) _store.save(widget.childId, save);
```

## Key coverage (shared_preferences keys written in `lib/`, checked against `data_reset.dart`)

Erased with the child (`deleteOneChild`): `rj_*` profile and attempts, `skill_events`, `learning_records`, `home_tasks`,
`family_gallery`, `story_state`, `literacy_state`, `video_completions`, `game_completions`, `learn_points`, every web-game key,
coloring, `child_photo_*`, `resume_state`, `feeling_log`, `world_seen`, `world_look`, `companion_state`, `adventures`,
`everyday_done`, `family_time`, `favorites`, `family_prefs`, `video_hidden_child`, `family_seen`, `family_outbox`, `notifications`.

NOT erased with one child: `wordbook_seen` (S2), `watch_history` and `parent_notes` (no child id), `onboarding_draft` (full reset too),
`last_age`, `plan_target_*`, `used_*`, `bonus_*` (per device by design).
NOT erased by the full reset: the 16 game keys in S1, `onboarding_draft`, `literacy_config`, `teacher_favorites`, `own_lessons_manifest`
(cache), `video_added`, `video_reviews`, `video_hidden` (parent content settings: acceptable).
