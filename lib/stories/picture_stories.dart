import 'dart:convert';

import '../content_flags.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import 'package:flutter/services.dart';

/// Picture stories («حكايات مصوّرة»): twelve drawn pages with a caption under each and a recorded narration. The app never
/// reads them with the device voice. Pictures and recordings are not bundled: they stream from the owner's media storage
/// (folder `stories_s04`, made by tools/picture_stories/build.py). The list of titles and captions is bundled.
const String kPictureStoriesBaseUrl = String.fromEnvironment(
  'STORIES_BASE_URL',
  defaultValue: 'https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev',
);

class PictureStory {
  final String id;
  final String title;
  final int minAge;
  final int maxAge;

  /// One line per page, exactly as written; the number of lines is the number of pages.
  final List<String> captions;
  const PictureStory({
    required this.id,
    required this.title,
    required this.minAge,
    required this.maxAge,
    required this.captions,
  });

  int get pages => captions.length;

  bool fitsAge(int age) => age >= minAge && age <= maxAge;

  /// The id in the child's story history (kept apart from the other story libraries).
  String get historyId => 'pic_$id';

  String get coverUrl => PictureStories.url('$id/cover.webp');

  /// [page] counts from 1.
  String pageUrl(int page) => PictureStories.url('$id/p${page.toString().padLeft(2, '0')}.webp');

  String get titleAudioUrl => PictureStories.url('narration/${id}_title.mp3');

  String pageAudioUrl(int page) => PictureStories.url('narration/${id}_p${page.toString().padLeft(2, '0')}.mp3');
}

class PictureStories {
  PictureStories._();
  static const indexAsset = 'assets/picture_stories/index.json';

  /// Where a picture comes from. Tests put a fake here.
  static ImageProvider Function(String url) image = _network;
  static ImageProvider _network(String url) => NetworkImage(url);

  static String url(String path) => '$kPictureStoriesBaseUrl/stories_s04/$path';

  static Future<List<PictureStory>>? _all;
  static List<PictureStory>? _loaded;

  /// A bad entry is skipped; the others still load. Never throws for bad content.
  static List<PictureStory> parse(String raw) {
    Object? data;
    try {
      data = jsonDecode(raw);
    } catch (_) {
      return const [];
    }
    final list = data is Map ? data['stories'] : null;
    if (list is! List) return const [];
    final safeId = RegExp(r'^[A-Za-z0-9_-]{1,20}$');
    final out = <PictureStory>[];
    for (final e in list) {
      if (e is! Map) continue;
      final id = e['id'], title = e['title'], captions = e['captions'];
      final min = e['minAge'], max = e['maxAge'];
      if (id is! String || !safeId.hasMatch(id)) continue;
      if (title is! String || title.trim().isEmpty) continue;
      if (captions is! List || captions.isEmpty || captions.any((c) => c is! String || c.trim().isEmpty)) continue;
      if (captions.length != e['pages'] || min is! int || max is! int) continue;
      out.add(PictureStory(id: id, title: title, minAge: min, maxAge: max, captions: captions.cast<String>()));
    }
    return out;
  }

  static Future<List<PictureStory>> all() {
    final loaded = _loaded;
    if (loaded != null) return Future.value(loaded);
    return _all ??= rootBundle
        .loadString(indexAsset)
        .then(parse)
        .catchError((Object _) => <PictureStory>[])
        .then((v) => _loaded = v);
  }

  /// The list at once when it was already read (null before that).
  static List<PictureStory>? get loaded => _loaded;

  static List<PictureStory> forAge(List<PictureStory> stories, int age) =>
      [for (final s in stories) if (AllAges.on || s.fitsAge(age)) s];

  @visibleForTesting
  static void useTestStories(List<PictureStory> stories) => _loaded = stories;

  @visibleForTesting
  static void resetForTests() {
    _all = null;
    _loaded = null;
    image = _network;
  }
}
