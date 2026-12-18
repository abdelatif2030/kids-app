import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/games/game_catalog.dart';

void main() {
  test('the learning world is offered to ages 1-8 and its message quotes that range', () {
    final g = gamesForAge(1).single;
    expect([g.minAge, g.maxAge], [1, 8]);
    for (var a = 1; a <= 8; a++) {
      expect(gamesForAge(a), isNotEmpty);
      expect(g.fitsAge(a), isTrue);
    }
    expect(learningWorldAgesEn(), '1 to 8');
    expect(learningWorldAgesAr(), '١ إلى ٨');
    expect(File('lib/games/learning_page.dart').readAsStringSync().contains('٣ إلى ٦'), isFalse);
  });

  test('pubspec no longer bundles the unreferenced assets/content folder', () {
    expect(File('pubspec.yaml').readAsStringSync().contains('assets/content/'), isFalse);
  });
}
