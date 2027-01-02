import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

// Picture level cards: one table (assets/games/levelart.js) serves the game pages on phones and the app page on the web.
void main() {
  final script = File('assets/games/levelart.js').readAsStringSync();
  final games = [for (final m in RegExp(r'^    (\w+): \{cards:', multiLine: true).allMatches(script)) m[1]!];

  test('every game with picture cards ships its pictures and loads the script on its own page', () {
    expect(games, isNotEmpty);
    final pubspec = File('pubspec.yaml').readAsStringSync();
    for (final g in games) {
      expect(File('assets/games/$g/levels/0.webp').existsSync(), isTrue, reason: g);
      expect(pubspec, contains('assets/games/$g/levels/'), reason: g);
      expect(File('assets/games/$g/index.html').readAsStringSync(), contains('data-game="$g"'), reason: g);
    }
  });

  test('the web game view starts the cards itself (it never loads a game page)', () {
    final view = File('lib/games/web_games/web_game_view_web.dart').readAsStringSync();
    expect(view, contains("'levelart'"));
    expect(view, contains("'rkLevelArt'"));
  });
}
