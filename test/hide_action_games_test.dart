import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/games/fun_sections.dart';
import 'package:kids_app/games/games_choice.dart';
import 'package:kids_app/games/web_games/web_game_screen.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/parent_settings.dart';
import 'package:kids_app/parent_settings_screen.dart';
import 'package:kids_app/session_manager.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() async {
    // the pages may create a sound player; there is no audio plugin in a test
    TestWidgetsFlutterBinding.ensureInitialized().defaultBinaryMessenger.setMockMethodCallHandler(
          const MethodChannel('com.ryanheise.just_audio.methods'),
          (call) async => <String, dynamic>{},
        );
    SharedPreferences.setMockInitialValues({});
    await AppLocale.instance.set('en');
    SessionManager.instance.reason.value = null;
  });
  tearDown(() => AppLocale.instance.set('ar'));

  Future<void> settle(WidgetTester t) async {
    await t.pump();
    await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
    await t.pump(const Duration(milliseconds: 300));
  }

  test('the switch is off by default; the action games are the zombie, shooting, samurai and archer ones', () async {
    expect(await ParentSettings.instance.hideActionGames(), isFalse);
    for (final id in ['zombie_rooftop', 'squad_shooter', 'samurai', 'archer_bridge']) {
      expect(isActionGame(id), isTrue, reason: id);
    }
    expect(isActionGame('moto_race'), isFalse);
    expect(isActionGame('happy_farm'), isFalse);
  });

  testWidgets('by default the fun games page shows every section', (t) async {
    await t.pumpWidget(const MaterialApp(home: FunSectionsScreen()));
    await settle(t);
    for (final s in kFunSections) {
      expect(find.byKey(ValueKey('fun_section_${s.id}')), findsOneWidget, reason: s.id);
    }
  });

  testWidgets('switched on: no action section, and an action game does not open', (t) async {
    SharedPreferences.setMockInitialValues({'hide_action_games': true});
    await t.pumpWidget(const MaterialApp(home: FunSectionsScreen()));
    await settle(t);
    expect(find.byKey(const ValueKey('fun_section_action')), findsNothing);
    expect(find.byKey(const ValueKey('fun_section_racing')), findsOneWidget);
    await t.pumpWidget(
      MaterialApp(
        key: UniqueKey(),
        home: Scaffold(body: Builder(builder: (context) => TextButton(onPressed: () => openFunGame(context, null, kSamuraiAction), child: const Text('go')))),
      ),
    );
    await t.tap(find.text('go'));
    await settle(t);
    expect(find.byType(WebGameScreen), findsNothing);
  });

  testWidgets('Parent settings has the switch and saves it', (t) async {
    t.view.physicalSize = const Size(900, 1400);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    await t.pumpWidget(const MaterialApp(home: SettingsScreen()));
    await settle(t);
    final row = find.byKey(const ValueKey('hide_action_games'));
    await t.scrollUntilVisible(row, 200, scrollable: find.byType(Scrollable).first);
    await t.ensureVisible(row);
    await t.pump();
    expect(find.text('Hide action games'), findsOneWidget);
    await t.tap(row);
    await settle(t);
    expect((await t.runAsync(ParentSettings.instance.hideActionGames))!, isTrue);
    await t.pump(const Duration(seconds: 5)); // the «Saved» message leaves
  });
}
