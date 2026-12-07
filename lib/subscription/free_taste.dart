import 'package:flutter/foundation.dart';

import 'entitlement.dart';
import 'plans.dart';

/// Free Taste (owner decision 2026-12-04): 3 games + 2 stories + 1 educational video per section, everything else needs the
/// subscription. ONE settings list: change the allowed ids here only, never inside a screen. Nothing is gated while
/// [kSubscriptionEnabled] is false (Release 1): [isUnlocked] then answers true for everything.
const int kTasteGamesPerSection = 3;
const int kTasteStoriesPerSection = 2;
const int kTasteVideosPerSection = 1;

/// Fun-games sections (ids from lib/games/fun_sections.dart) -> allowed game ids.
const Map<String, List<String>> kTasteGames = {
  'racing': ['moto_race', 'carnival_race', 'air_race'],
  'action': ['samurai', 'squad_shooter', 'hero_tower'],
  'runners': ['jungle_adventure', 'cloud_dash', 'golden_tail'],
  'build': ['happy_farm', 'pumpkin_pie', 'honey_farm'],
  'puzzle': ['marble_dozer', 'frost_coil', 'hungry_frog'],
  'girls': ['fashion_queen', 'girls_world'],
};

/// Stories (story ids from lib/stories/story_data.dart). The story library is one section.
const Map<String, List<String>> kTasteStories = {
  'stories': ['moon_star', 'three_apples'],
};

/// Educational videos: the owner's own lesson videos (ids from lessons.json at LESSONS_BASE_URL, streamed, never bundled).
/// 2026-12-07: the 32 lessons were re-compressed and re-numbered; lesson_01 is now «الحروف — أ ب ت مع نور» (letters, ages 2-8, 6.7 min, 16 MB). The live list was read on that day;
/// a lesson id that is not in the owner's list simply shows nothing, so a stale id can never open anything else.
const Map<String, List<String>> kTasteVideos = {
  'lessons': ['lesson_01'],
};

enum TasteKind { game, story, video }

Map<String, List<String>> _listFor(TasteKind k) => switch (k) {
      TasteKind.game => kTasteGames,
      TasteKind.story => kTasteStories,
      TasteKind.video => kTasteVideos,
    };

/// True when the child may open [id]: always while the store subscription is off, or when it is active, or when [id] is in
/// the Free Taste list of its [section].
bool isUnlocked(TasteKind kind, String section, String id, {Entitlement entitlement = Entitlement.none}) {
  if (!kSubscriptionEnabled || entitlement.active) return true;
  return _listFor(kind)[section]?.contains(id) ?? false;
}

/// Sections that do not reach their quota with the CATALOG as it is. Logged (debug) so a gap is seen, never hidden.
/// [catalog] maps section -> the ids that exist there.
List<String> tasteShortages(TasteKind kind, Map<String, Iterable<String>> catalog) {
  final want = switch (kind) {
    TasteKind.game => kTasteGamesPerSection,
    TasteKind.story => kTasteStoriesPerSection,
    TasteKind.video => kTasteVideosPerSection,
  };
  final list = _listFor(kind);
  final out = <String>[];
  for (final e in catalog.entries) {
    final exists = e.value.toSet();
    final have = (list[e.key] ?? const <String>[]).where(exists.contains).length;
    // A section smaller than the quota (girls: 2 games, owner 2026-12-04) gives ALL its items free: that is not a shortage.
    final need = want < exists.length ? want : exists.length;
    if (have < need) out.add('${kind.name}:${e.key} has $have of $need');
  }
  if (out.isNotEmpty) debugPrint('Free Taste shortages: ${out.join('; ')}');
  return out;
}
