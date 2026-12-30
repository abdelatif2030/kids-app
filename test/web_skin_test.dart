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

  // A three.js game missing from the list shows an empty screen on the web (it happened with the three newest games).
  test('every game whose page loads three_shared.js loads it on the web too', () {
    final view = File('lib/games/web_games/web_game_view_web.dart').readAsStringSync();
    final list = view.substring(view.indexOf('_sharedThree = {'));
    final listed = list.substring(0, list.indexOf('};'));
    for (final dir in Directory('assets/games').listSync().whereType<Directory>()) {
      final page = File('${dir.path}/index.html');
      if (!page.existsSync() || !page.readAsStringSync().contains('three_shared.js')) continue;
      final folder = dir.uri.pathSegments.lastWhere((p) => p.isNotEmpty);
      expect(listed, contains("'$folder'"), reason: '$folder needs three_shared.js');
    }
  });

  test('every game whose page loads menubg.js shows its menu picture on the web too', () {
    final view = File('lib/games/web_games/web_game_view_web.dart').readAsStringSync();
    final list = view.substring(view.indexOf('_postered = {'));
    final listed = list.substring(0, list.indexOf('};'));
    for (final dir in Directory('assets/games').listSync().whereType<Directory>()) {
      final page = File('${dir.path}/index.html');
      final folder = dir.uri.pathSegments.lastWhere((p) => p.isNotEmpty);
      final wanted = page.existsSync() && page.readAsStringSync().contains('menubg.js');
      expect(listed.contains("'$folder'"), wanted, reason: folder);
    }
  });
}
