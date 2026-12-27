import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/content_flags.dart';
import 'package:kids_app/games/fun_games.dart';

/// Owner 2026-12-27: no limit by age.
void main() {
  setUp(() => AllAges.overrideForTest(null));
  tearDown(() => AllAges.overrideForTest(false));

  test('every age sees everything by default', () {
    expect(AllAges.on, isTrue);
    expect(funGamesForAge(1).length, kFunGames.length);
  });
}
