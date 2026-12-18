# UX and flows audit, 2026-12-18

Scope: reading `lib/` only (no flutter/gradle/npm run, no source edits). Landscape-only Arabic-first app, ages 1-8. Store items already covered in `docs/STORE_READINESS_AUDIT_2026-12-18.md` (B4 `LESSONS_BASE_URL`, B5 empty Quran/Songs tiles) are not repeated, only cross-referenced. Nothing here was run on a device; "verified" means read in code.

Flow map used: `main()` -> `KidsApp` -> `AppIntro` (picture, skipped on web) -> `AuthGate` (sign-in only if online gate open; Release 1: never) -> `HomeEntry` -> `StartScreen` (`_Welcome` -> `OnboardingFlow`, or `_Picker`) -> `enterChildMode` (timer check) -> `ChildShell` (5 in-state tabs, no bottom bar) -> `PictureHome` islands -> pushed pages / web games. Language: no first-run language screen (`AppLocale.needsChoice` is always false, `LanguageScreen` is unused); Arabic is the default and English is switched in Parent settings. That is a deliberate owner change, noted only so nobody expects a language step.

---

## BLOCKER

### B1. The session timer never ends a session on the child home or inside any fun web game
Evidence: the only listeners of `SessionManager.reason` are `OwnLessonsScreen`/`OwnLessonPlayer` (`lib/lessons_own/own_lessons_screens.dart:48,347`) and the dormant `VideoListScreen` (`lib/main.dart:330`). Everything else calls `restIfTimeUp` only when a set finishes (`game_common.dart:444`, `color_game.dart:100`, `math_game.dart:118`, ...). `ChildShell` (`lib/journey/ui/child_shell.dart`) and `WebGameScreen` (`lib/games/web_games/web_game_screen.dart`) never look at it. `SessionManager` itself says "screens decide". The 34 fun web games (the bulk of the app) and the idle home screen therefore never show the "time to rest" screen. Daily limit and quiet hours are only enforced when entering child mode and when a learning game ends. This contradicts the rule "a timer ends the session gently".
Fix (minimal): ChildShell listens and goes to rest when it is the visible route; WebGameScreen shows a gentle overlay (a game is not a video, so there is no "finish playing" moment to wait for).
```diff
 // lib/journey/ui/child_shell.dart, _ChildShellState
+  final _session = SessionManager.instance;
+  void _checkRest() {
+    final r = _session.reason.value;
+    if (r == null || !mounted || ModalRoute.of(context)?.isCurrent != true) return;
+    goToRest(context, r);
+  }
   @override void initState() {
     super.initState();
+    _session.reason.addListener(_checkRest);
 ...
   @override void dispose() {
+    _session.reason.removeListener(_checkRest);
 // after any push() returns (home -> game -> back) also call _checkRest(): add RouteAware or `.then((_) => _checkRest())`
```
```diff
 // lib/games/web_games/web_game_screen.dart, _WebGameScreenState
+  void _timeUp() { if (SessionManager.instance.reason.value != null && mounted) setState(() => _rest = true); }
 // initState: SessionManager.instance.reason.addListener(_timeUp);  dispose: removeListener
 // build Stack: if (_rest) Positioned.fill(child: _RestOverlay(onDone: () => goToRest(context, SessionManager.instance.reason.value!)))
```
Add a test: set reason non-null while ChildShell / a WebGameScreen is shown, expect `RestScreen`. There is currently no test of `RestScreen`/`restIfTimeUp` at all (only `english_coverage_test.dart` mentions the strings).

### B2. Rest screen and both PIN screens overflow on a landscape phone, hiding the parent button
Evidence:
- `lib/rest_screen.dart:115-120`: `Center(Padding(32, Column(...)))` with no scroll. Heights: mascot 140 + icon 56 + title ~44 + text ~30 + stars 56 + story button 48 + 48 gap + parent button 48 + 64 padding = about 530 dp, a phone held sideways has 360-390 dp. The "للوالدين" button (the only way to extend or end the session, `rest_screen.dart:165`) is pushed off screen and `PopScope(canPop:false)` blocks the system back. A parent cannot get out of the rest screen on a small phone.
- `lib/parent_screens.dart:176-196` (`PinSetupScreen`) and `:279-286` (`PinEntryScreen`): `Scaffold(body: Padding(Column(...)))`, not scrollable. With the soft keyboard up in landscape (about 150 dp of room left) the 32 pt PIN fields, counters and the Save/Open button overflow; the button is hidden behind the keyboard. First-run PIN creation (required before the first child) is affected. `test/pin_gate_test.dart:44,73` only uses an 800x1600 portrait surface without keyboard inset.
Fix:
```diff
 // rest_screen.dart
-          child: Center(
-            child: Padding(
+          child: Center(
+            child: SingleChildScrollView(
+              child: Padding(
 ...
-                  const SizedBox(height: 48),
+                  const SizedBox(height: 24),
```
```diff
 // parent_screens.dart (both screens)
-      body: Padding(
-        padding: const EdgeInsets.all(24),
-        child: Column(
+      body: SafeArea(child: SingleChildScrollView(
+        padding: const EdgeInsets.all(24),
+        child: Column(
```
Add widget tests at `Size(844, 390)` with `viewInsets.bottom = 200` for the three screens.

---

## SHOULD-FIX

### S1. System Back on tabs 1-4 of the child shell asks for the parent PIN instead of going home
`child_shell.dart:94-97`: `PopScope(canPop:false)` always calls `_exit()`. `_tab` (games / create / me / more) is plain state, so Android back or an iPad edge swipe from "games" opens the PIN screen, though each tab has its own on-screen back arrow to the home. Same for `_GamesTab._learning` (`child_shell.dart:129`). Pushed routes pop normally, so this only hits the tab pages.
```diff
-      onPopInvokedWithResult: (didPop, _) { if (!didPop) _exit(); },
+      onPopInvokedWithResult: (didPop, _) {
+        if (didPop) return;
+        if (_tab != 0) { setState(() => _tab = 0); return; }
+        _exit();
+      },
```

### S2. Parent exit lock and gear are under 48 dp on small landscape phones
`lib/journey/ui/picture_screens.dart:82-85`: the lock is `w * 0.05` wide; the picture is drawn at most `height * 1.78` wide. At 844x390 (w = 693) the lock is 35 dp; at an iPhone SE-class 667x375 it is 33 dp. The gear spot is `0.075 * w` = 52 dp wide but only `0.13 * h` = 51 dp high. Fine for a parent, but below the 56 dp rule and fiddly for the one control that matters. The invisible island spots are large (0.22 x 0.35), back is 57 dp.
```diff
-            w * 0.05,
+            math.max(w * 0.05, 48.0),
```
(and give the gear spot `0.075, 0.13` -> `0.085, 0.15`; keep the same centres).

### S3. Lazy-loaded pages spin forever when the download fails, with no way back
`lib/lazy_features.dart:93-135`: `LazyGamesChoice`, `LazyFunGames`, `LazyGamesHub` show `_loading()` on `snap.hasError` too. `LazyFunGames` returns `Scaffold(body: spinner)` with no AppBar and no back button (line 120); on iPad/iPhone there is no system back, and on the hosted demo a flaky network after load makes this reachable. `LazyTeachersEntry`/`LazySettings` show a wifi-off icon but also no retry. Also, `future: x.loadLibrary()` inside `build` re-requests on every rebuild.
```diff
 Widget _loading() => const Center(child: CircularProgressIndicator());
+Widget _failed(VoidCallback retry, BuildContext c) => Scaffold(
+  appBar: AppBar(),
+  body: Center(child: Column(mainAxisSize: MainAxisSize.min, children: [
+    const Icon(Icons.wifi_off_rounded, size: 48),
+    FilledButton(onPressed: retry, child: Text(tr2('جرّب تاني', 'Try again'))),
+  ])));
 // convert the four widgets to StatefulWidgets that hold the Future in initState and rebuild it on retry
```

### S4. Startup can end in a blank screen: no guard around the start-up reads, no global error handler
`lib/main.dart:48-56` `Future.wait([JourneyStore.load, DisplayPrefs.load, AppLocale.load, AudioPrefs.load, EnginePrefs.load, AppAudio.reloadManifest])`. One exception (prefs platform error, a bad manifest asset) means `runApp` is never reached: white screen on launch. No `FlutterError.onError`, `PlatformDispatcher.onError` or custom `ErrorWidget.builder` anywhere in `lib/` (so a release build shows grey boxes on a widget error).
```diff
-  await Future.wait<void>([ ... ]);
+  await Future.wait<void>([ ... ].map((f) => f.catchError((_) {}))); // each loader keeps its defaults on failure
+  ErrorWidget.builder = (d) => const SizedBox.shrink();
+  PlatformDispatcher.instance.onError = (e, s) => true; // never crash the child's screen; nothing is uploaded
```
(`JourneyStore.ready` must still become true on failure, or `StartScreen` spins forever, see `start_screen.dart:46`.)

### S5. Native web-game view has no load-failure path (blank page after the poster)
`lib/games/web_games/web_game_view_io.dart:37-48`: no `onWebResourceError` and no timeout. Only the web build posts `load_failed` (`web_game_view_web.dart:_failedLoad`), so on Android/iOS a missing or crashing game gives: poster for 6 s (`web_game_screen.dart:77`), then a dark empty screen, and only the game's own back button (inside the failed page) or system back. The `_LoadFailed` screen exists but is never triggered on native.
```diff
 NavigationDelegate(
+  onWebResourceError: (e) { if (e.isForMainFrame ?? true) widget.onMessage('{"type":"load_failed"}'); },
   onNavigationRequest: ...
```
Plus: if no `loaded` message arrives within ~12 s, post `load_failed` from `_WebGameScreenState`.

### S6. Double tap on a child card (or "play") stacks two child shells
`start_screen.dart:271-287` `enterChildMode` awaits `session.check()`/`setActive`/`start()` before `Navigator.push`, no re-entrancy guard. Two quick taps push two `ChildShell`s; the parent PIN then pops only one and the child's home is still showing under it ("I typed the PIN and nothing happened", the same symptom as the 2026-12-05 report). `HomeEntry._decide` has the same shape.
```diff
+bool _entering = false;
 Future<void> enterChildMode(...) async {
+  if (_entering) return; _entering = true;
+  try { ... } finally { _entering = false; }
```

### S7. PIN fields drop Arabic-Indic digits
`parent_screens.dart:87,121,198`: `FilteringTextInputFormatter.digitsOnly` uses `\d`, which is ASCII only in Dart. Some Arabic Gboard/Samsung number pads produce ٠-٩; those keystrokes are silently swallowed, so the field looks dead. Add a formatter that maps ٠-٩ and ۰-۹ to 0-9 before `digitsOnly` (same for the grown-up question and the demo form). No such mapping exists in `lib/` (grep `٠` finds only unrelated strings).
```dart
class WesternDigits extends TextInputFormatter {
  @override
  TextEditingValue formatEditUpdate(TextEditingValue o, TextEditingValue n) => n.copyWith(
    text: n.text.replaceAllMapped(RegExp('[٠-٩]'), (m) => '${m[0]!.codeUnitAt(0) - 0x0660}'));
}
```
Also: the PIN screen does not submit on the fourth digit and shows no hint that "فتح" is needed.

### S8. First-child PIN creation can be skipped with the system back button
`onboarding.dart:190-197` pushes `PinSetupScreen(popWhenDone: true)`; the AppBar back arrow is hidden (`parent_screens.dart:174`) but there is no `PopScope`, so Android back leaves the child with no PIN, contradicting "PIN required when the first child is added". `ChildShell._exit` then falls back to the grown-up question only.
```diff
-    return Scaffold(
+    return PopScope(canPop: !widget.popWhenDone, child: Scaffold(
 ```

### S9. «الكرتون» tile opens the same page as «التعلم والاكتشاف»
`picture_screens.dart:213`: the `cartoons` spot pushes `LessonsPictureScreen`, the same page the home's Learn island opens. The child can reach Quran/Songs/Speech/Drawing/Maths from the cartoons page too, and the stories slot is the only real difference. Together with B5 of the store audit (Quran and Songs tiles empty until `lessons.json` has entries; `own_lessons_screens.dart:106` shows only "no lessons for this age yet" with no retry), a child hits several dead ends from the main home. Either point the tile to a cartoons-only list (`OwnLessonsScreen(only: {...})`) or hide it until content exists. `notConnected` / `empty` states also have no retry button (only `failed` does, line 103/105/108).

### S10. Web games: learning games do not honour the timer on completion; `open_game` resets the system bars
- `web_game_screen.dart:290-306` `LearnBridge` complete records the star but never calls `restIfTimeUp`, unlike the old games (covered by B1's fix for the screen, but a "play again" inside the 3D learning games also bypasses it).
- `web_game_screen.dart:130` `pushReplacement` for `open_game`: the new screen's `initState` sets `immersiveSticky` (line 75) and then the old screen's `dispose` sets `edgeToEdge` (line 101), so the system bars come back for the second game. Move the restore to the screen that stays (or guard with a static counter of open game screens).

### S11. Back arrow direction and side are inconsistent (RTL)
- `lib/auth/auth_shell.dart:190` uses `Icons.arrow_forward_rounded` for Back. Material arrows mirror with the text direction, so it points forward (left in Arabic, right in English). Use `arrow_back_rounded` as every other page does.
- `Positioned(left: 8)` back buttons in `fun_sections.dart:191,284` (and `games_choice.dart:60`, `web_game` overlay) use a mirrored arrow in RTL, which points right but sits at the left corner; `learning_page.dart:250` uses `PositionedDirectional(start: 8)` (right side in Arabic). The picture pages put Back at the top-left (the owner's art), so the left side is intentional there; at least make the three Flutter-drawn ones agree with each other.
- `auth_shell.dart:131` `EdgeInsets.fromLTRB(0, 16, 16, 16)` on the sideways card hugs the left screen edge in RTL; use `EdgeInsetsDirectional`.

---

## NICE-TO-HAVE

- N1. `main.dart:102` rebuilds the text scaler to `TextScaler.linear(prefs.textScale)` whenever the parent picks a size, which replaces (not multiplies) the OS font scale. At the default 1.0 the OS scale passes through unbounded, so an OS scale of 2.0 can break the code-positioned picture overlays and ribbons. Clamp: `media.textScaler.clamp(minScaleFactor: 1, maxScaleFactor: 1.6)` for child routes.
- N2. `home_tab.dart:101-160` (More page header): the star/bell/gear/lock row is inside `FittedBox(scaleDown)`, so on a narrow window the buttons shrink below 48 dp.
- N3. `start_screen.dart:213-229` `_Picker` card `SizedBox(width:150)` and `maxLines:1` names: long nicknames are cut with an ellipsis, fine, but the grid has no scroll hint when 5+ children exist (the Column is in a `SingleChildScrollView`, OK).
- N4. `app_intro.dart`: intro skipped on web by design; on native the 0.8 s picture needs no change. `_BootWait` (`auth_pictures.dart:963`) uses `Image.network('splash.webp')`, a relative URL; on native it only falls to the error builder. Harmless, but use a bundled asset image there.
- N5. `web_game_view_web.dart:51` `_sharedThree` is a hand-kept list; a new shared-three game missing from it throws on load. `tools/register_game.py` should write it, or derive it from `WebGame` (a `usesSharedThree` flag).
- N6. `RestScreen` colours/fonts are fixed (`0xFFE8EAF6`, 36/24 pt); it ignores the world look and the text-size setting limits. A calm night variant for quiet hours would fit the rest of the design.
- N7. `onboarding.dart` is a scroll page, good for landscape phones; the only gap is that `_finish` pops with the profile but `_Welcome` ignores it (`start_screen.dart:97-100`), so after onboarding the parent lands on the picker and must tap the child again. Acceptable (parent starts child mode) but a "Start playing" button on the done step would shorten the first run.

## Missing tests for key flows
1. Rest flow: `RestScreen` at 844x390 and at text x1.6 (button reachable), PIN -> extend -> back in `ChildShell`; `restIfTimeUp`; ChildShell/WebGameScreen reacting to `reason` (B1, B2).
2. PIN screens with `viewInsets.bottom` in landscape, Arabic-Indic digits, system back during first-PIN creation (B2, S7, S8).
3. `ChildShell` back behaviour: tab 2 back returns to tab 0; tab 0 back asks the PIN (S1).
4. Double tap on a child card yields one `ChildShell` (S6).
5. Lazy pages failing `loadLibrary` show a retry (S3); startup with a throwing loader still reaches `runApp` (S4).
6. Native `WebGameView` load failure shows `web_game_load_failed` (S5, needs a fake view or a seam like `webGameViewSupported`).
7. Touch-target test over the picture pages at 667x375 and 844x390: every `FocusableTap` >= 48 dp (S2). `test/accessibility_test.dart` and `responsive_matrix_test.dart` run at 320 px and phone widths but skip web games and picture overlays.

## Checked and fine
- Every `PictureSpot` has a spoken label; the home islands (games, stories, learn, create, rewards, gear, bell, avatar, lock) all lead to a built screen. Games / create / me / more tabs each have their own back arrow to the home.
- `_exit` handles "no PIN yet" and demo mode (parent area opens instead of silently doing nothing).
- `OwnLessonsScreen`: loading, failed (with retry), cached-list note, per-age empty state; a playing video is never cut off by the timer; double tap seeks assume a left-to-right timeline on purpose.
- Web game load failure (web build) has a Try again / Back screen; poster safety timer; learning games record events only once per opening (`LearnBridge._completed`).
- RTL: EdgeInsets are almost all symmetric (`fromLTRB` with equal sides); chips and lesson cards use `EdgeInsetsDirectional`/`PositionedDirectional`; `Positioned(left:)` in the picture pages and `hub_art` are pixel positions on non-mirrored art (correct).
