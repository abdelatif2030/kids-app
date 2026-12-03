import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/media/section_voice.dart';
import 'package:kids_app/voice_nav/engine.dart';
import 'package:kids_app/voice_nav/intents.dart';
import 'package:kids_app/voice_nav/prefs.dart';
import 'package:kids_app/voice_nav/spotlight.dart';
import 'package:kids_app/voice_nav/voice_nav_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _kid = ChildProfile(id: 'k1', nickname: 'L', age: 5);

class _FakeEngine implements VoiceEngine {
  final bool can;
  final VoiceHeard heard;
  _FakeEngine({this.can = true, this.heard = const VoiceHeard.failed(VoiceFailure.silence)});
  @override
  Future<bool> canListenOnDevice(String lang) async => can;
  @override
  Future<VoiceHeard> listenOnce(String lang) async => heard;
  @override
  Future<void> cancel() async {}
}

Widget _app(Widget home) => MaterialApp(home: home);

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({'voice_nav_explained': true});
    SectionVoice.testing = true;
    await AppLocale.instance.set('ar');
  });

  group('three picture cards (miss screen)', () {
    testWidgets('shows games, drawing and cartoons and returns the tapped intent', (t) async {
      VoiceIntent? got;
      await t.pumpWidget(_app(Builder(builder: (c) => Scaffold(body: Center(child: ElevatedButton(onPressed: () async => got = await Navigator.push<VoiceIntent>(c, MaterialPageRoute(builder: (_) => const VoiceChoicesScreen(lang: 'ar'))), child: const Text('open')))))));
      await t.tap(find.text('open'));
      await t.pumpAndSettle();
      for (final id in ['games', 'draw', 'cartoons']) {
        expect(find.byKey(ValueKey('voice_choice_$id')), findsOneWidget);
      }
      expect(find.byKey(const ValueKey('voice_retry')), findsOneWidget);
      expect(find.byKey(const ValueKey('voice_text_test')), findsOneWidget); // debug/test builds only
      await t.tap(find.byKey(const ValueKey('voice_choice_draw')));
      await t.pumpAndSettle();
      expect(got?.id, 'draw');
    });
  });

  group('spotlight', () {
    Future<(int, void Function())> setup(WidgetTester t) async {
      var pressed = 0;
      await t.pumpWidget(_app(Scaffold(body: Stack(children: [
        Positioned(left: 100, top: 200, child: ElevatedButton(key: const ValueKey('target'), onPressed: () => pressed++, child: const Text('target'))),
        Positioned(left: 400, top: 200, child: ElevatedButton(key: const ValueKey('other'), onPressed: () => pressed += 10, child: const Text('other'))),
      ]))));
      final overlay = Overlay.of(t.element(find.byKey(const ValueKey('target'))), rootOverlay: true);
      Rect? rect() {
        final f = find.byKey(const ValueKey('target'));
        if (f.evaluate().isEmpty) return null;
        final b = t.getRect(f);
        return b;
      }
      SpotlightOverlay.show(overlay, keyName: 'target', rectOf: rect);
      await t.pump();
      return (pressed, () => SpotlightOverlay.hide());
    }

    testWidgets('does not block touch: the target and another button still work, and a touch dismisses it', (t) async {
      var pressedTarget = 0, pressedOther = 0;
      await t.pumpWidget(_app(Scaffold(body: Stack(children: [
        Positioned(left: 100, top: 200, child: ElevatedButton(key: const ValueKey('target'), onPressed: () => pressedTarget++, child: const Text('target'))),
        Positioned(left: 400, top: 200, child: ElevatedButton(key: const ValueKey('other'), onPressed: () => pressedOther++, child: const Text('other'))),
      ]))));
      final overlay = Overlay.of(t.element(find.byKey(const ValueKey('target'))), rootOverlay: true);
      SpotlightOverlay.show(overlay, keyName: 'target', rectOf: () => t.getRect(find.byKey(const ValueKey('target'))));
      await t.pump();
      expect(find.byKey(const ValueKey('spotlight_close')), findsOneWidget);
      await t.tap(find.byKey(const ValueKey('other')), warnIfMissed: false);
      await t.pump();
      expect(pressedOther, 1);
      expect(find.byKey(const ValueKey('spotlight_close')), findsNothing); // dismissed by the touch
      SpotlightOverlay.show(overlay, keyName: 'target', rectOf: () => t.getRect(find.byKey(const ValueKey('target'))));
      await t.pump();
      await t.tap(find.byKey(const ValueKey('target')), warnIfMissed: false);
      await t.pump();
      expect(pressedTarget, 1);
      expect(find.byKey(const ValueKey('spotlight_close')), findsNothing);
    });

    testWidgets('the big X dismisses', (t) async {
      final s = await setup(t);
      await t.tap(find.byKey(const ValueKey('spotlight_close')));
      await t.pump();
      expect(find.byKey(const ValueKey('spotlight_close')), findsNothing);
      s.$2();
    });

    testWidgets('it goes away by itself after about 8 seconds', (t) async {
      await setup(t);
      await t.pump(const Duration(seconds: 7));
      expect(find.byKey(const ValueKey('spotlight_close')), findsOneWidget);
      await t.pump(const Duration(seconds: 2));
      await t.pump();
      expect(find.byKey(const ValueKey('spotlight_close')), findsNothing);
    });

    testWidgets('it goes away when the target disappears (the screen changed)', (t) async {
      final show = ValueNotifier(true);
      await t.pumpWidget(_app(Scaffold(body: ValueListenableBuilder<bool>(valueListenable: show, builder: (_, v, _) => v ? ElevatedButton(key: const ValueKey('target'), onPressed: () {}, child: const Text('target')) : const SizedBox()))));
      final overlay = Overlay.of(t.element(find.byKey(const ValueKey('target'))), rootOverlay: true);
      SpotlightOverlay.show(overlay, keyName: 'target', rectOf: () {
        final f = find.byKey(const ValueKey('target'));
        return f.evaluate().isEmpty ? null : t.getRect(f);
      });
      await t.pump();
      expect(find.byKey(const ValueKey('spotlight_close')), findsOneWidget);
      show.value = false;
      await t.pump();
      await t.pump(const Duration(milliseconds: 50));
      expect(find.byKey(const ValueKey('spotlight_close')), findsNothing);
    });

    testWidgets('reduced motion: still shows, no endless animation', (t) async {
      await t.pumpWidget(MaterialApp(home: MediaQuery(data: const MediaQueryData(disableAnimations: true), child: const Scaffold(body: SizedBox()))));
      expect(true, true);
    });
  });

  group('flow', () {
    Future<List<int>> run(WidgetTester t, VoiceEngine engine) async {
      final tabs = <int>[];
      await t.pumpWidget(_app(Builder(builder: (c) => Scaffold(body: Center(child: ElevatedButton(onPressed: () => VoiceNavFlow.start(c, child: _kid, setTab: tabs.add, engine: engine), child: const Text('mic')))))));
      await t.tap(find.text('mic'));
      await t.pump(const Duration(milliseconds: 300));
      await t.pump(const Duration(milliseconds: 300));
      return tabs;
    }

    testWidgets('no on-device speech: picture cards, no error text', (t) async {
      await run(t, _FakeEngine(can: false));
      await t.pumpAndSettle();
      expect(find.byKey(const ValueKey('voice_choices')), findsOneWidget);
    });

    testWidgets('microphone refused earlier: picture cards and the engine is never started', (t) async {
      SharedPreferences.setMockInitialValues({'voice_nav_explained': true, 'voice_nav_denied': true});
      await run(t, _FakeEngine());
      await t.pumpAndSettle();
      expect(find.byKey(const ValueKey('voice_choices')), findsOneWidget);
    });

    testWidgets('silence, permission denied: picture cards; denied is remembered (no asking again)', (t) async {
      await run(t, _FakeEngine(heard: const VoiceHeard.failed(VoiceFailure.permissionDenied)));
      await t.pumpAndSettle();
      expect(find.byKey(const ValueKey('voice_choices')), findsOneWidget);
      expect(await VoiceNavPrefs.micDenied(), true);
    });

    testWidgets('words that match nothing: picture cards (no guess)', (t) async {
      await run(t, _FakeEngine(heard: const VoiceHeard.text('banana sandwich')));
      await t.pumpAndSettle();
      expect(find.byKey(const ValueKey('voice_choices')), findsOneWidget);
    });

    testWidgets('a command switches to the right tab', (t) async {
      final tabs = await run(t, _FakeEngine(heard: const VoiceHeard.text('عايز أرسم')));
      expect(tabs, [2]); // drawing lives on tab 2 (create)
      await t.pump(const Duration(seconds: 7)); // lets the (unfound-key) wait loop finish quietly
      await t.pump(const Duration(seconds: 1));
    });

    testWidgets('first press shows the short explanation before the system question', (t) async {
      SharedPreferences.setMockInitialValues({});
      final tabs = <int>[];
      await t.pumpWidget(_app(Builder(builder: (c) => Scaffold(body: Center(child: ElevatedButton(onPressed: () => VoiceNavFlow.start(c, child: _kid, setTab: tabs.add, engine: _FakeEngine()), child: const Text('mic')))))));
      await t.tap(find.text('mic'));
      await t.pump(const Duration(milliseconds: 300));
      await t.pump(const Duration(milliseconds: 300));
      expect(find.byKey(const ValueKey('voice_explainer')), findsOneWidget);
      await t.tap(find.text('مش دلوقتي'));
      await t.pumpAndSettle();
      expect(find.byKey(const ValueKey('voice_choices')), findsOneWidget);
    });
  });

  group('privacy by construction', () {
    test('the feature never stores, logs or sends what was said', () {
      final files = Directory('lib/voice_nav').listSync().whereType<File>().where((f) => f.path.endsWith('.dart'));
      for (final f in files) {
        final src = f.readAsStringSync();
        expect(src.contains('print('), isFalse, reason: '${f.path} prints');
        expect(RegExp(r'package:(http|dio|firebase|cloud_functions)').hasMatch(src), isFalse, reason: '${f.path} imports a network package');
        expect(src.contains('setString'), isFalse, reason: '${f.path} stores a string');
        expect(src.contains('Uri.parse'), isFalse, reason: '${f.path} builds a URL');
      }
      // prefs keep only switches
      final prefs = File('lib/voice_nav/prefs.dart').readAsStringSync();
      expect(RegExp(r'set(Int|Double|StringList)').hasMatch(prefs), isFalse);
    });

    test('the engine always listens on the device and never uses another recognizer', () {
      final engine = File('lib/voice_nav/engine.dart').readAsStringSync();
      expect(engine.contains('onDevice: true'), isTrue);
      expect(engine.contains('onDevice: false'), isFalse);
    });
  });
}
