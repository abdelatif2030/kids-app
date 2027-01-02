import 'package:flutter/material.dart';

import 'family/family_repository.dart';
import 'firebase_config.dart' show familyRepository;
import 'journey/models.dart';
import 'l10n/strings.dart';
import 'teachers_models.dart';

// These parts of the app are downloaded only when they are first opened (Dart "deferred" libraries), so the first screen of
// the web app does not have to download them: the family chat and calls, and the teachers section. Nothing about how they
// work changes; the first time takes a moment longer, the next times they are already there.
import 'family/family_bubble.dart' deferred as bubble_lib;
import 'family/family_entry.dart' deferred as family_lib;
import 'teachers_screens.dart' deferred as teachers_lib;
import 'parent_settings_screen.dart' deferred as settings_lib;
import 'games/fun_sections.dart' deferred as fun_sections_lib;
import 'games/games_choice.dart' deferred as games_choice_lib;
import 'games/games_hub.dart' deferred as games_hub_lib;
import 'design/app_bar.dart';

/// Warms up the fun-games pages in the background a few seconds after the child's home appears (owner 2026-11-20: entering the fun games
/// felt slow because the part of the app that holds them was only downloaded when they were opened). It downloads the deferred parts of
/// the app and decodes the pictures of the hub, so that tapping «ألعاب للتسلية» opens at once. Never throws and does nothing in tests.
Future<void> prefetchGames(BuildContext context) async {
  if (WidgetsBinding.instance.runtimeType.toString().contains('Test')) return;
  try {
    await Future.wait([fun_sections_lib.loadLibrary(), games_choice_lib.loadLibrary(), games_hub_lib.loadLibrary()]);
    for (final a in ['bg_hub', 'racing', 'action', 'runners', 'build', 'puzzle', 'girls']) {
      if (!context.mounted) return;
      await precacheImage(AssetImage('assets/games/sections/$a.webp'), context, onError: (_, _) {});
      await Future<void>.delayed(const Duration(milliseconds: 40)); // one picture per beat: never a hitch on the map
    }
  } catch (_) {
    // offline or a missing part: it will simply load when it is opened
  }
}

/// Opens the family chat (loads it first when needed).
Future<void> openFamily(BuildContext context, {required bool asRelative, required TeacherRepository? auth, required FamilyRepository? family}) async {
  await family_lib.loadLibrary();
  if (!context.mounted) return;
  family_lib.openFamily(context, asRelative: asRelative, auth: auth, family: family);
}

/// The teachers section's first page, loaded when the page is opened.
class LazyTeachersEntry extends StatelessWidget {
  const LazyTeachersEntry({super.key});

  @override
  Widget build(BuildContext context) => LazyLoader(load: teachers_lib.loadLibrary, route: true, builder: (_) => teachers_lib.TeachersEntryScreen());
}

/// The round family bubble of the child's home (only built when the parent switched family chat on).
class LazyFamilyBubble extends StatelessWidget {
  final ChildProfile child;
  const LazyFamilyBubble({super.key, required this.child});

  @override
  Widget build(BuildContext context) => familyRepository == null
      ? const SizedBox.shrink() // no family service: nothing to show, so nothing is downloaded
      : FutureBuilder<void>(
          future: bubble_lib.loadLibrary(),
          builder: (context, snap) =>
              snap.connectionState == ConnectionState.done && !snap.hasError ? bubble_lib.FamilyBubbleButton(child: child) : const SizedBox.shrink(),
        );
}

/// The parent settings (opened behind the PIN): a big part of the app that a child never needs, so it is downloaded only
/// when a parent opens it.
class LazySettings extends StatelessWidget {
  const LazySettings({super.key});

  @override
  Widget build(BuildContext context) => LazyLoader(load: settings_lib.loadLibrary, route: true, builder: (_) => settings_lib.SettingsScreen());
}

/// Loads a deferred part of the app and shows it. While it loads: a spinner. If the download fails (offline, flaky network):
/// a friendly message with «Try again» and a way back, never a spinner that spins forever. The load is started once
/// (not on every rebuild) and again only when the child or parent taps «Try again».
class LazyLoader extends StatefulWidget {
  final Future<void> Function() load;
  final WidgetBuilder builder;

  /// A whole page (adds an app bar with a back arrow) rather than content inside a tab.
  final bool route;
  final VoidCallback? onBack;
  const LazyLoader({super.key, required this.load, required this.builder, this.route = false, this.onBack});

  @override
  State<LazyLoader> createState() => _LazyLoaderState();
}

class _LazyLoaderState extends State<LazyLoader> {
  late Future<void> _f = widget.load();

  void _retry() => setState(() {
    _f = widget.load();
  });

  @override
  Widget build(BuildContext context) => FutureBuilder<void>(
    future: _f,
    builder: (context, snap) {
      if (snap.connectionState == ConnectionState.done && !snap.hasError) return widget.builder(context);
      final failed = snap.hasError;
      final body = Center(
        child: failed
            ? SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(Icons.wifi_off_rounded, size: 48),
                    const SizedBox(height: 8),
                    Text(tr2('ما قدرناش نفتح الصفحة', 'This page could not open'), style: const TextStyle(fontSize: 18)),
                    const SizedBox(height: 12),
                    Wrap(
                      spacing: 12,
                      alignment: WrapAlignment.center,
                      children: [
                        FilledButton(key: const ValueKey('lazy_retry'), onPressed: _retry, child: Text(tr2('جرّب تاني', 'Try again'))),
                        if (!widget.route)
                          OutlinedButton(
                            key: const ValueKey('lazy_back'),
                            onPressed: widget.onBack ?? () => Navigator.maybePop(context),
                            child: Text(tr2('رجوع', 'Back')),
                          ),
                      ],
                    ),
                  ],
                ),
              )
            : const CircularProgressIndicator(),
      );
      if (!widget.route) return body;
      return Scaffold(appBar: RAppBar(backgroundColor: Colors.transparent, elevation: 0), body: body);
    },
  );
}

/// The Games tab's two-card page (learning / fun games). The games are downloaded when the tab is first opened.
class LazyGamesChoice extends StatelessWidget {
  final VoidCallback? onBack;
  final VoidCallback onEducational;
  final VoidCallback onFun;
  const LazyGamesChoice({super.key, this.onBack, required this.onEducational, required this.onFun});

  @override
  Widget build(BuildContext context) => LazyLoader(
    load: games_choice_lib.loadLibrary,
    onBack: onBack,
    builder: (_) => games_choice_lib.GamesChoiceScreen(key: const ValueKey('games_choice_page'), onBack: onBack, onEducational: onEducational, onFun: onFun),
  );
}

/// The page of fun games (opened from the Games tab).
class LazyFunGames extends StatelessWidget {
  final ChildProfile? child;
  const LazyFunGames({super.key, this.child});

  @override
  Widget build(BuildContext context) => LazyLoader(load: fun_sections_lib.loadLibrary, route: true, builder: (_) => fun_sections_lib.FunSectionsScreen(child: child));
}

/// The ten-island learning games hub.
class LazyGamesHub extends StatelessWidget {
  final ChildProfile child;
  final VoidCallback? onBack;
  const LazyGamesHub({super.key, required this.child, this.onBack});

  @override
  Widget build(BuildContext context) => LazyLoader(
    load: games_hub_lib.loadLibrary,
    onBack: onBack,
    builder: (_) => games_hub_lib.LearnLanguageGate(child: child, onBack: onBack), // every learning game on one page (owner request 2026-11-11)
  );
}
