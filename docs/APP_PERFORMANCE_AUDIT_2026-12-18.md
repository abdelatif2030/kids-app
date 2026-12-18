# App (Flutter side) performance audit, 2026-12-18

Read-only audit by reading code. Nothing was run (no flutter, no gradle, no profiler, no browser), so every number marked
"est." is an estimate from file counts/sizes, not a measurement. The JS games are out of scope. `docs/PERFORMANCE_QUALITY_AUDIT.md`
(2026-10-29) is partly stale: `assets/videos.json` is now 4 bytes (`[]`), so its P1 is moot.

What is already good (do not redo): `main()` runs the six start-up reads with `Future.wait` and starts Firebase in the background
(`lib/main.dart:44-60`); web `splash.js` preloads `main.dart.js`, CanvasKit and the font/asset manifests in parallel and removes the
splash on `flutter-first-frame`; the intro is skipped on web (`lib/design/app_intro.dart:75`); 7 libraries are deferred
(`lib/lazy_features.dart:14-20`) and warmed 3 s after the home appears (`prefetchGames`); `MemoryGuard` caps the image cache.

## Ranked findings

### 1. 55,182 bundled asset files (44,769 are learn_voice mp3s) inflate every manifest, the service worker and the 20k Pages limit
- Evidence: `git ls-files assets | wc -l` = 55182; `assets/games/learn_voice/{ar 9617, de 8835, en 8916, fr 8940, it 8456}`;
  `pubspec.yaml:236-241` lists all five languages; 659 asset lines in pubspec. `docs/CLOUDFLARE_PAGES.md:3` states Pages allows
  20,000 files. The Flutter code never reads these (only the JS games do, via `game_src/learn_games/src/kit/voice.js:32`).
- Impact (est.): `AssetManifest.bin.json` (fetched and preloaded at start by `web/splash.js:23`) has 55k entries, roughly 3-5 MB
  before compression; `flutter_service_worker.js` carries the same list; a web deploy with more than 20k files is rejected by
  Pages (unless the deploy script strips them: not found in `tools/`); Android APK/AAB size and install time grow. Biggest
  start-up and deploy risk in the app. Highest priority.
- Safe minimal fix: ship only what the build target needs. Easiest: keep `ar` in pubspec, move `en/de/fr/it` (and the arabic
  clips too on web) to the R2 media bucket (already exists per project memory) and have `voice.js` read `LESSONS`-style base URL
  for them. Smallest diff, per-language, in pubspec:
```diff
-    - assets/games/learn_voice/
-    - assets/games/learn_voice/ar/
-    - assets/games/learn_voice/en/
-    - assets/games/learn_voice/de/
-    - assets/games/learn_voice/fr/
-    - assets/games/learn_voice/it/
+    - assets/games/learn_voice/ar/        # web build only: serve ar from R2 too (see below)
+    - assets/games/learn_voice/manifest.js
```
  (the other four languages move to R2 and `voice.js` falls back to device voice when the fetch fails, which it already does
  for missing clips). For the web demo build do the same with a build step that deletes `assets/games/learn_voice/*` from the
  copy being built, never from the repo.

### 2. `_headers` rule order likely cancels the cache rules it is meant to add
- Evidence: `web/_headers:15-27`. On Cloudflare Pages every matching rule applies and same-name headers are merged. A file
  under `/assets/assets/games/art/x.webp` or `learn_voice/...` matches both `/assets/assets/games/art/*` (max-age=86400) and
  `/assets/assets/games/*` (`no-cache`), so the browser gets both values and `no-cache` wins: the "day of cache" for pictures,
  clips and voices (the 2026-11-18 speed note) probably does nothing, and every mp3/webp is revalidated each time.
- Impact (est.): one conditional request per asset on every game open; on a phone connection this is the main reason repeat
  opens feel slow. Needs checking with the response headers of a deployed file (not verifiable offline).
- Safe fix: make `no-cache` apply only to the files that change (scripts and pages), using placeholders instead of a
  catch-all splat:
```diff
-/assets/assets/games/*
-  Cache-Control: no-cache
+/assets/assets/games/:game/game.js
+  Cache-Control: no-cache
+/assets/assets/games/:game/index.html
+  Cache-Control: no-cache
+/assets/assets/games/:game/boot.js
+  Cache-Control: no-cache
+/assets/assets/games/three_shared.js
+  Cache-Control: no-cache
+/canvaskit/*
+  Cache-Control: public, max-age=86400
```
  (card/poster/panel webp then fall under no rule = Pages default revalidation; add `/assets/assets/games/:game/*.webp` with
  max-age=3600 if the pictures are not changed daily.)

### 3. `WebGameView` (web) has no failure path and no prefetch: a failed script load is an endless blank game
- Evidence: `lib/games/web_games/web_game_view_web.dart:59-91`: only a `load` listener is added to the `<script>`; no `error`
  listener, no timeout. If `three_shared.js` (688 KB) or `game.js` (up to 898 KB for `learn_letters`) fails or stalls, `_start` is
  never called. `web_game_screen.dart:63-65` hides the poster after a fixed 1.8 s (`_posterTimer`) whether or not the game is
  ready, so a slow phone sees the poster vanish and then a dead dark page. No `<link rel=prefetch>` for game scripts; `prefetchGames`
  warms only the Dart libraries and 7 section pictures (`lazy_features.dart:26-29`).
- Impact (est.): on a 3G/4G phone, first open of a 3D game downloads 0.7 + 0.5-0.9 MB serially (three_shared first, then game.js:
  `_whenLoaded` -> `_loadGame`), 2-6 s; the poster is gone before that.
- Safe fix (a) error/timeout, (b) keep poster until ready, (c) fetch both scripts in parallel:
```diff
 // web_game_view_web.dart, in _loadGame
-    script.callMethod<JSAny?>('addEventListener'.toJS, 'load'.toJS, (() => then()).toJS);
+    script.callMethod<JSAny?>('addEventListener'.toJS, 'load'.toJS, (() => then()).toJS);
+    script.callMethod<JSAny?>('addEventListener'.toJS, 'error'.toJS, (() {
+      script.callMethod<JSAny?>('remove'.toJS); // allow a retry on the next open
+      if (!_disposed) widget.onMessage('{"type":"load_failed"}');
+    }).toJS);
```
```diff
 // web_game_screen.dart
-      _posterTimer = Timer(const Duration(milliseconds: 1800), _hidePoster);
+      _posterTimer = Timer(const Duration(seconds: 15), _failedToLoad); // poster stays until the game says it is ready
...
+      case 'load_failed': _failedToLoad(); // show a "try again" panel with a back button
```
```diff
 // web_game_view_web.dart, _whenLoaded: start game.js at the same time as three_shared.js
-      ... three-shared load then _loadGame(then)
+      _appendScript('${widget.game.id}-js', widget.game.bundle, defer: false); // both download in parallel,
+      // game.js must still run after three_shared: use script.async = false on both so order is kept
```
  Prefetch: when a fun page opens, add `<link rel="prefetch" as="script" href=...>` for the visible cards' `bundle` (and
  `three_shared.js`), one per 300 ms, on web only.

### 4. Card/background pictures decode at full size; 22+ cards plus backdrops exceed the 60 MB image cache
- Evidence: only 2 `cacheWidth/ResizeImage` uses in all of `lib` vs 27 `Image.asset`. `fun_sections.dart:315` decodes each
  768x768 `card.webp` (2.36 MB decoded) for a tile of about 250 dp; a section page shows up to about 25 cards (`fun_sections.dart:274-281`,
  `GridView.count` builds all children at once) next to a 1536x1024 backdrop (6.3 MB). `memory_guard.dart:25-26` limits the cache to
  60 MB / 120 images, so a full page nearly fills it and scrolling back re-decodes (jank, the owner's earlier "app closed by itself").
- Impact (est.): 40-60 MB decoded on one page; 20-60 ms decode hitches per card on low-end phones; memory pressure on 2-3 GB devices.
- Safe fix:
```diff
-            Image.asset('assets/games/${game.folder}/card.webp', fit: BoxFit.cover, errorBuilder: ...),
+            Image.asset('assets/games/${game.folder}/card.webp', fit: BoxFit.cover,
+                cacheWidth: (300 * MediaQuery.devicePixelRatioOf(context)).round().clamp(200, 768), errorBuilder: ...),
```
  and `GridView.count(children: [...])` -> `GridView.builder(gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(maxCrossAxisExtent: 300, childAspectRatio: 1.25, ...), itemBuilder: ...)`
  so off-screen cards are not built. Same `cacheWidth` idea for the scene backdrops (`picture_stage.dart:92,168,195,222`: cap at
  1600 px wide).

### 5. Start-up still waits for the slowest of six reads, and two of them are bigger than needed
- Evidence: `main.dart:48-55`. `JourneyStore.load` (`journey/repository.dart:171-182`) decodes profiles, up to 3000 attempts
  (`maxAttempts = 3000`, line 160), custom questions and settings; `AppAudio.reloadManifest` (`media/audio.dart:282`) loads a 360-item
  manifest plus all review states. All run on the main isolate; `jsonDecode` of the attempts string is the largest.
  `saveAttempts` (`repository.dart:106`) re-encodes the whole list on each answer (est. 200-400 KB at the cap).
- Impact (est.): 20-60 ms of main-thread work on a phone, more on web (single thread); each recorded answer costs a few ms.
  Minor, but it is on the critical path before `runApp`.
- Safe fix: run `AppAudio.reloadManifest()` and `EnginePrefs.load()` after `runApp` (the home does not need them for its first frame:
  the engine already tolerates an empty manifest, verify with `test/audio_*`), and keep the other four in `Future.wait`:
```diff
-    AudioPrefs.instance.load(),
-    EnginePrefs.instance.load(),
-    AppAudio.reloadManifest(),
   ]);
+  runApp(const KidsApp());
+  unawaited(Future.wait([EnginePrefs.instance.load(), AppAudio.reloadManifest()]).then((_) => RehlatyAudioEngine.instance.attachGameCues()));
```
  Follow-up: debounce `saveAttempts` (write at most once per second and on pause).

### 6. Deferred loading: heavy feature areas still ship in `main.dart.js`
- Evidence: only 7 deferred imports (`lazy_features.dart:14-20`). Not deferred: `stories/`, `studio/`, `literacy/`, `library/`,
  `museum/`, `coloring/` (imports `pdf`/`printing` via `coloring_print.dart:2-4`, `coloring_screens.dart:19`), `subscription/`, the
  parent dashboards (`dashboard_screen.dart`, `plan_screen.dart`, `summary_screen.dart`). The older audit measured `main.dart.js` at
  5.47 MB before several of these existed (not re-measured).
- Impact (est.): pdf+printing and the coloring/studio code are likely 0.5-1.2 MB of JS that a child never needs to start the home.
- Safe fix: add the same pattern as `lazy_features.dart`:
```diff
+import 'coloring/coloring_screens.dart' deferred as coloring_lib;
+import 'studio/studio_screens.dart' deferred as studio_lib;
+import 'stories/story_screens.dart' deferred as stories_lib;
```
  with a `Future<void> openColoring(BuildContext c) async { await coloring_lib.loadLibrary(); ... }` wrapper at each entry point
  (each entry has to stop referring to the class directly, or the deferral does nothing; `flutter build web --dump-info` shows the
  split). Start with `coloring` because it carries the PDF packages.

### 7. Web build flags: 37 MB of CanvasKit shipped from the app origin
- Evidence: `docs/CLOUDFLARE_PAGES.md:10` builds with `--no-web-resources-cdn` (needed by the CSP in `web/_headers:8`), so the
  engine is served from the page. `splash.js:18-20` preloads the right variant (good). No `canvaskit/*` cache rule exists (see 2).
- Impact (est.): the 6-7 MB wasm is fetched on first visit only if cached properly; today it is revalidated each load.
- Safe fix: the `/canvaskit/*` max-age rule in finding 2. Do not switch renderer without measuring.

### 8. `ListView(children: [...])` in 30 places, all built eagerly
- Evidence (grep): `family_screens.dart:1580,1727,1743`, `stories/story_screens.dart:443,483`, `studio/studio_screens.dart:269`,
  `museum/museum_screen.dart:38`, `lessons_own/own_lessons_screens.dart:121`, `journey/ui/home_tab.dart:449-477`, etc.
- Impact (est.): negligible for settings-style screens (under 30 items); real only for the family chat list (newest 80, bounded by
  design) and the story/museum/lesson lists if they grow. Only 12 builder-based lists exist.
- Safe fix: convert only the lists that take data from a store to `ListView.builder` when they can exceed about 40 items; leave the rest.

### 9. Minor
- `island_home.dart:262-265` runs `AnimationController.repeat()` for the whole home; it is gated by reduced-motion (good), but
  consider `TickerMode`/pause when a game is pushed on top (the home is still mounted under the game page).
- `picture_stage.dart` uses `BoxFit.fill` + `FilterQuality.medium` on 1536x1024 scenes: fine, but double the work of `low` on web.
- `_VideoCard`/`loadVideos` are dormant (YouTube is off), no cost.

## Top 5 by impact
1. 55k bundled files (44.7k learn_voice mp3s): manifest size, service-worker list, Pages 20k limit, APK size (finding 1).
2. `_headers` merge: `no-cache` on `/assets/assets/games/*` cancels the day-long cache rules (finding 2; verify on a deployed file).
3. `WebGameView`: no script error path, poster hides at a fixed 1.8 s, serial 0.7 MB + 0.9 MB script fetches, no prefetch (finding 3).
4. Full-size decoding of 768 px cards plus eager `GridView.count` against a 60 MB cache (finding 4).
5. Start-up waits for audio manifest/engine prefs, and `main.dart.js` still contains coloring/pdf/studio/stories (findings 5-6).

## Not verified here
No frame times, no bundle sizes from a fresh build (no `build/web` exists in the tree), no real response headers from Pages, no
device. Every "est." needs one `flutter build web --release --dump-info` and a profile on a mid-range Android phone to confirm.
