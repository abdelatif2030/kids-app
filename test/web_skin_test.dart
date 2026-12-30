import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

/// The web build runs a game inside the app's page and links its skin.css itself: a game missing from that list
/// shows its pictures at full size, over the buttons (the owner's farm tool shed, 2026-12-30).
void main() {
  test('every game with a skin.css is linked by the web view', () {
    final view = File('lib/games/web_games/web_game_view_web.dart').readAsStringSync();
    final skinned = view.substring(view.indexOf('_skinned = {'), view.indexOf('void _addSkin'));
    final folders = Directory('assets/games')
        .listSync()
        .whereType<Directory>()
        .where((d) => File('${d.path}/skin.css').existsSync())
        .map((d) => d.uri.pathSegments.lastWhere((s) => s.isNotEmpty));
    expect(folders, isNotEmpty);
    for (final f in folders) {
      expect(skinned, contains("'$f'"), reason: f);
    }
  });
}
