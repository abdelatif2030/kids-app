import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/parent/credits_screen.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _Bundle extends CachingAssetBundle {
  final String sounds;
  _Bundle(this.sounds);

  @override
  Future<ByteData> load(String key) async {
    if (key != 'assets/credits/sounds.json') return rootBundle.load(key);
    return ByteData.sublistView(Uint8List.fromList(utf8.encode(sounds)));
  }
}

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppLocale.instance.set('en');
  });
  tearDown(() => AppLocale.instance.set('ar'));

  Future<void> open(WidgetTester t, {AssetBundle? bundle}) async {
    t.view.physicalSize = const Size(900, 3000);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    await t.pumpWidget(MaterialApp(home: CreditsScreen(bundle: bundle)));
    await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
    await t.pump(const Duration(milliseconds: 300));
  }

  testWidgets('lists the sources as plain text, and hides the empty sound section', (t) async {
    await open(t);
    expect(find.text('Credits'), findsOneWidget);
    for (final line in kDictionaryCredits) {
      expect(find.text(line), findsOneWidget);
    }
    expect(find.textContaining('Tajawal'), findsOneWidget);
    expect(find.byKey(const ValueKey('sound_credits')), findsNothing); // the bundled file starts empty
    expect(find.text('Sounds in the lesson episodes'), findsNothing);
    expect(find.byKey(const ValueKey('software_licences')), findsOneWidget);
  });

  testWidgets('a sound credit in the file is shown with its author, licence and source', (t) async {
    await open(
      t,
      bundle: _Bundle(jsonEncode({
        'items': [
          {'title': 'Meow', 'author': 'someone', 'licence': 'CC BY 4.0', 'source': 'freesound.org/s/1', 'changes': 'trimmed'},
          {'title': 'no licence, so not shown'},
        ],
      })),
    );
    expect(find.byKey(const ValueKey('sound_credits')), findsOneWidget);
    expect(find.text('"Meow" by someone. CC BY 4.0.\nSource: freesound.org/s/1\nChanges: trimmed'), findsOneWidget);
    expect(find.textContaining('no licence'), findsNothing);
  });

  test('a damaged credits file gives no credits instead of an error', () {
    expect(SoundCredit.parse('not json'), isEmpty);
    expect(SoundCredit.parse('{"items": "x"}'), isEmpty);
    expect(SoundCredit.parse('[]'), isEmpty);
    expect(SoundCredit.parse('{"items": [1, null]}'), isEmpty);
  });

  testWidgets('Arabic title, and the licence page opens', (t) async {
    await AppLocale.instance.set('ar');
    await open(t);
    expect(find.text('حقوق المحتوى'), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('software_licences')));
    await t.pump();
    await t.pump(const Duration(seconds: 1));
    expect(find.byType(LicensePage), findsOneWidget);
  });
}
