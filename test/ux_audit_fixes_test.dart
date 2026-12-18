import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/error_guard.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/journey/ui/child_shell.dart';
import 'package:kids_app/lazy_features.dart';
import 'package:kids_app/media/welcome_voice.dart';
import 'package:kids_app/parent_screens.dart';
import 'package:kids_app/rest_screen.dart';
import 'package:kids_app/session_manager.dart';
import 'package:shared_preferences/shared_preferences.dart';

Widget _app(Widget home) => MaterialApp(
      key: UniqueKey(),
      builder: (context, child) => Directionality(textDirection: TextDirection.rtl, child: child!),
      home: home,
    );

void _small(WidgetTester tester, {double keyboard = 0}) {
  tester.view.physicalSize = const Size(740, 360);
  tester.view.devicePixelRatio = 1;
  tester.view.viewInsets = FakeViewPadding(bottom: keyboard);
  addTearDown(tester.view.reset);
}

void main() {
  setUpAll(WelcomeVoice.skipForTests);
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    FlutterSecureStorage.setMockInitialValues({});
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    await store.addProfile(const ChildProfile(id: 'kid1', nickname: 'سلمى', age: 5));
    JourneyStore.instance = store;
    SessionManager.instance.reason.value = null;
  });
  tearDown(() => SessionManager.instance.reason.value = null);

  testWidgets('rest screen on a small landscape phone: no overflow, the parent button can be reached', (tester) async {
    _small(tester);
    await tester.pumpWidget(_app(const RestScreen(reason: RestReason.limit)));
    expect(tester.takeException(), isNull);
    expect(find.byType(SingleChildScrollView), findsWidgets);
    await tester.ensureVisible(find.text('للوالدين'));
    await tester.pump();
    expect(tester.getRect(find.text('للوالدين')).bottom, lessThanOrEqualTo(360));
  });

  testWidgets('PIN screens scroll on a small landscape phone with the keyboard up', (tester) async {
    _small(tester, keyboard: 200);
    await tester.pumpWidget(_app(const PinEntryScreen(returnResult: true)));
    await tester.pump();
    expect(tester.takeException(), isNull);
    expect(find.byType(SingleChildScrollView), findsWidgets);
    await tester.pumpWidget(_app(const PinSetupScreen(popWhenDone: true)));
    await tester.pump();
    expect(tester.takeException(), isNull);
    expect(find.byType(SingleChildScrollView), findsWidgets);
  });

  testWidgets('PIN fields accept Arabic-Indic digits', (tester) async {
    _small(tester);
    await tester.pumpWidget(_app(const PinEntryScreen(returnResult: true)));
    await tester.pump();
    await tester.enterText(find.byType(TextField), '١٢٣٤');
    expect(tester.widget<TextField>(find.byType(TextField)).controller!.text, '1234');
    await tester.enterText(find.byType(TextField), '۱۲a٣');
    expect(tester.widget<TextField>(find.byType(TextField)).controller!.text, '123');
  });

  testWidgets('first-child PIN creation cannot be skipped with the system back button', (tester) async {
    _small(tester);
    await tester.pumpWidget(_app(const PinSetupScreen(popWhenDone: true)));
    expect(tester.widget<PopScope>(find.byType(PopScope).first).canPop, isFalse);
    await tester.pumpWidget(_app(const PinSetupScreen()));
    expect(tester.widget<PopScope>(find.byType(PopScope).first).canPop, isTrue);
  });

  testWidgets('child shell: when the timer runs out the rest screen replaces the home', (tester) async {
    tester.view.physicalSize = const Size(800, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(_app(const ChildShell(child: ChildProfile(id: 'kid1', nickname: 'سلمى', age: 5))));
    await tester.pump();
    expect(find.byType(RestScreen), findsNothing);
    SessionManager.instance.reason.value = RestReason.limit;
    await tester.pump();
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 300)));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(find.byType(RestScreen), findsOneWidget);
  });

  testWidgets('system Back on a non-home tab goes to the home tab, not the PIN', (tester) async {
    tester.view.physicalSize = const Size(800, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(_app(const ChildShell(child: ChildProfile(id: 'kid1', nickname: 'سلمى', age: 5))));
    await tester.pump();
    await tester.tap(find.byKey(const ValueKey('island_rewards')));
    await tester.pump();
    expect(find.byKey(const ValueKey('island_games')), findsNothing); // on the "me" tab
    await tester.binding.handlePopRoute();
    await tester.pump();
    expect(find.byKey(const ValueKey('island_games')), findsOneWidget);
    expect(find.byType(PinEntryScreen), findsNothing);
  });

  testWidgets('a lazy page that fails to load shows Try again and recovers', (tester) async {
    var calls = 0;
    await tester.pumpWidget(_app(LazyLoader(
      route: true,
      load: () async {
        if (++calls == 1) throw Exception('offline');
      },
      builder: (_) => const Text('loaded page'),
    )));
    await tester.pump();
    expect(find.byKey(const ValueKey('lazy_retry')), findsOneWidget);
    expect(find.byType(CircularProgressIndicator), findsNothing);
    await tester.tap(find.byKey(const ValueKey('lazy_retry')));
    await tester.pump();
    await tester.pump();
    expect(find.text('loaded page'), findsOneWidget);
    expect(calls, 2);
  });

  test('a throwing start-up loader does not stop the others or the app', () async {
    var ran = 0;
    await guardedAll([() async => throw StateError('bad'), () async => ran++, () async => ran++]);
    expect(ran, 2);
  });

  testWidgets('the child-safe error box has no text and no data leaves', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: SafeErrorBox()));
    expect(find.byType(Text), findsNothing);
  });
}
