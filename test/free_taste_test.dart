import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/games/fun_sections.dart';
import 'package:kids_app/games/web_games/web_game.dart';
import 'package:kids_app/stories/story_data.dart';
import 'package:kids_app/subscription/entitlement.dart';
import 'package:kids_app/subscription/free_taste.dart';

void main() {
  test('every Free Taste game exists in the catalog and in the section it is listed under', () {
    final ids = {for (final g in kWebGames) g.id};
    final sections = {for (final s in kFunSections) s.id: s.games};
    kTasteGames.forEach((section, games) {
      expect(sections.containsKey(section), isTrue, reason: section);
      for (final g in games) {
        expect(ids.contains(g), isTrue, reason: g);
        expect(sections[section]!.contains(g), isTrue, reason: '$g in $section');
      }
    });
  });

  test('every Free Taste story exists', () {
    final ids = {for (final s in kStories) s.id};
    for (final l in kTasteStories.values) {
      for (final id in l) {
        expect(ids.contains(id), isTrue, reason: id);
      }
    }
  });

  test('girls has only 2 games and both are free (owner), so no game shortage; a missing video is reported', () {
    final catalog = {for (final s in kFunSections) s.id: s.games};
    expect(tasteShortages(TasteKind.game, catalog), isEmpty);
    expect(kTasteGames['girls'], ['fashion_queen', 'girls_world']);
    expect(tasteShortages(TasteKind.video, {'stories': ['x']}), ['video:stories has 0 of 1']);
    expect(tasteShortages(TasteKind.video, {'lessons': ['lesson_01', 'lesson_02']}), isEmpty);
  });

  test('the free video id is a valid own-lesson id (same pattern as lessons.json parsing)', () {
    final pattern = RegExp(r'^[a-z0-9][a-z0-9_-]{0,39}$');
    expect(kTasteVideos['lessons'], ['lesson_01']);
    for (final l in kTasteVideos.values) {
      for (final id in l) {
        expect(pattern.hasMatch(id), isTrue, reason: id);
      }
    }
  });

  test('nothing is locked while the subscription is off (Release 1)', () {
    expect(isUnlocked(TasteKind.game, 'racing', 'dune_titans'), isTrue);
    expect(isUnlocked(TasteKind.game, 'racing', 'dune_titans', entitlement: const Entitlement(active: true)), isTrue);
  });
}
