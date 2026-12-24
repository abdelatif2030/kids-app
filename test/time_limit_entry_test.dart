import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/games/fun_sections.dart';
import 'package:kids_app/games/web_games/web_game_screen.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/journey/ui/child_shell.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/media/welcome_voice.dart';
import 'package:kids_app/rest_screen.dart';
import 'package:kids_app/session_manager.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// The session limit must hold when the time was ALREADY up as a page opened (the notifier only reports changes).
const _kid = ChildProfile(id: 'kid1', nickname: 'سلمى', age: 5);

Widget _app(Widget home) => MaterialApp(
  builder: (c, child) => Directionality(textDirection: TextDirection.rtl, child: child!),
  home: home,
);

Future<void> _settle(WidgetTester t) async {
  await t.pump();
  await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 300)));
  await t.pump();
  await t.pump(const Duration(seconds: 1));
  await t.pump(const Duration(milliseconds: 100)); // the replaced pages leave the tree
}

/// Pushes [page] from a first route, like every page of child mode.
Future<void> _open(WidgetTester t, Widget page) async {
  await t.pumpWidget(
    _app(
      Builder(
        builder: (context) => TextButton(
          onPressed: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => page)),
          child: const Text('go'),
        ),
      ),
    ),
  );
  await t.tap(find.text('go'));
  await _settle(t);
}

void main() {
  setUpAll(WelcomeVoice.skipForTests);
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    FlutterSecureStorage.setMockInitialValues({});
    await AppLocale.instance.set('ar');
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    await store.addProfile(_kid);
    JourneyStore.instance = store;
    SessionManager.instance.reason.value = null;
  });
  tearDown(() => SessionManager.instance.reason.value = null);

  testWidgets('a web game opened after the time is up goes to the rest screen', (t) async {
    debugDefaultTargetPlatformOverride = TargetPlatform.windows; // no built-in browser view in tests
    SessionManager.instance.reason.value = RestReason.limit;
    await _open(t, WebGameScreen(game: kWebGames.first, childId: 'kid1', age: 5));
    expect(find.byType(RestScreen), findsOneWidget);
    expect(find.byType(WebGameScreen), findsNothing);
    debugDefaultTargetPlatformOverride = null;
  });

  testWidgets('a card on a fun-games page opens no game once the time is up', (t) async {
    await _open(t, FunSectionScreen(section: kFunSections.first, child: _kid));
    SessionManager.instance.reason.value = RestReason.limit;
    await t.tap(find.byKey(ValueKey('fun_game_${kFunSections.first.games.first}')));
    await _settle(t);
    expect(find.byType(RestScreen), findsOneWidget);
    expect(find.byType(WebGameScreen), findsNothing);
  });

  testWidgets('the child home opened while the time is already up goes to the rest screen', (t) async {
    t.view.physicalSize = const Size(800, 1200);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    SessionManager.instance.reason.value = RestReason.limit;
    await _open(t, const ChildShell(child: _kid));
    expect(find.byType(RestScreen), findsOneWidget);
  });

  test('extending gives 15 minutes from now, also when already far over the limit', () async {
    final d = DateTime.now();
    final day = '${d.year}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';
    SharedPreferences.setMockInitialValues({'daily_limit_min': 30, 'used_$day': 3600});
    final session = SessionManager.instance;
    expect(await session.check(), RestReason.limit);
    await session.extend();
    expect(session.reason.value, isNull);
    expect(session.remainingSeconds.value, SessionManager.extendMinutes * 60);
  });
}
