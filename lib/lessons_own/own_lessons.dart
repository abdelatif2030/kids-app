import 'dart:convert';

import '../content_flags.dart';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

import '../age_scope.dart';
import '../l10n/strings.dart';

/// The owner's OWN lesson videos (made by the owner's family), streamed from the owner's own storage. This is not YouTube
/// and not a third party: the only host the app ever contacts for them is [kLessonsBaseUrl], set at build time with
/// `--dart-define=LESSONS_BASE_URL=https://...` (see docs/OWN_VIDEOS.md). While it is empty nothing is requested.
const String kLessonsBaseUrl = String.fromEnvironment('LESSONS_BASE_URL');

/// The categories a lesson can be in, in the order the filter shows them. «math» is the counting and numbers videos (the
/// Maths tile of «تعلم واكتشف»); all the others are shown on the «Learning to speak» tile (owner decision, 2026-11-07).
/// «drawing» and «series» are the exceptions: they live only in their own sections, «ارسم معايا» and the cartoon series
/// (section_lessons_screens.dart). «quran» and «songs» also fill their own tiles (without them as categories those two
/// tiles could never show anything).
const List<String> kLessonCategories = ['letters', 'words', 'animals', 'shapes', 'general', 'math', 'quran', 'songs', kDrawingCategory, kSeriesCategory];
const String kDrawingCategory = 'drawing';
const String kSeriesCategory = 'series';

/// Old ids still work: «letters_numbers» is letters, «numbers» is maths, «body» is «general».
String normalizeLessonCategory(Object? c) {
  if (c == 'letters_numbers') return 'letters';
  if (c == 'numbers') return 'math';
  if (c == 'body') return 'general';
  return c is String && kLessonCategories.contains(c) ? c : 'general';
}

String lessonCategoryLabel(String id) => switch (id) {
      'letters' => tr2('الحروف', 'Letters'),
      'words' => tr2('الكلمات', 'Words'),
      'animals' => tr2('الحيوانات', 'Animals'),
      'shapes' => tr2('الأشكال والألوان', 'Shapes & colours'),
      'math' => tr2('الحساب والأرقام', 'Counting & numbers'),
      'quran' => tr2('القرآن الكريم', 'The Holy Quran'),
      'songs' => tr2('أناشيد', 'Songs'),
      kDrawingCategory => tr2('ارسم معايا', 'Draw with me'),
      kSeriesCategory => tr2('مسلسل كرتوني', 'Cartoon series'),
      _ => tr2('الجسم وغيرها', 'Body & more'),
    };

String lessonCategoryEmoji(String id) => switch (id) {
      'letters' => '🔤',
      'words' => '💬',
      'animals' => '🦁',
      'shapes' => '🔷',
      'math' => '🔢',
      'quran' => '📖',
      'songs' => '🎵',
      kDrawingCategory => '✏️',
      kSeriesCategory => '📺',
      _ => '⭐',
    };

class OwnLesson {
  final String id;
  final String title;
  final String category;
  final int minAge;
  final int maxAge;
  final int durationSec;
  final Uri video;
  final Uri poster;
  /// Optional landscape cut (`videoLandscape` in lessons.json). `video` is the upright (portrait) file; a lesson without this
  /// field behaves exactly as before.
  final Uri? videoLandscape;

  /// For a cartoon episode: the name of its series and its number in it (`series` and `episode` in lessons.json).
  final String series;
  final int episode;

  /// The series' own cover, upright and sideways (`seriesCover`, `seriesCoverLandscape`), when the list gives them.
  final Uri? seriesCover;
  final Uri? seriesCoverWide;
  const OwnLesson({required this.id, required this.title, required this.category, required this.minAge, required this.maxAge, required this.durationSec, required this.video, required this.poster, this.videoLandscape, this.series = '', this.episode = 0, this.seriesCover, this.seriesCoverWide});

  bool fitsAge(int age) => age >= minAge && age <= maxAge;

  bool get isDrawing => category == kDrawingCategory;
  bool get isSeries => category == kSeriesCategory;

  /// The school subject a finished lesson counts for in the parent's plan and dashboard; cartoon episodes are not lessons.
  String? get subject => switch (category) {
        'letters' || 'words' => 'arabic',
        'math' || 'shapes' => 'math',
        kDrawingCategory => 'drawing',
        kSeriesCategory => null,
        _ => 'discover',
      };

  /// Shown only in its own section, never among the other lessons.
  bool get hasOwnSection => isDrawing || isSeries;

  /// The file to stream: the landscape cut on a screen wider than tall (when there is one), else the upright one. An
  /// upright screen never gets the landscape file.
  Uri fileFor({required bool wide}) => wide ? videoLandscape ?? video : video;

  /// "3:05" (or "12:03:00" for a very long one).
  String get durationLabel {
    final m = durationSec ~/ 60, s = durationSec % 60;
    return '$m:${s.toString().padLeft(2, '0')}';
  }
}

/// The three steps of the drawing lessons, by the youngest age of the lesson: 2-3, 4-5 and 6-8.
enum DrawingLevel {
  first,
  second,
  third;

  static DrawingLevel ofAge(int age) => age >= 6 ? third : (age >= 4 ? second : first);
}

/// The drawing lessons by level, in reading order for a child of [age]: their own level first, then the nearest ones. Only
/// levels that have lessons are there; inside a level the order of lessons.json is kept. Other categories are left out.
Map<DrawingLevel, List<OwnLesson>> drawingByLevel(List<OwnLesson> lessons, int age) {
  final own = DrawingLevel.ofAge(age).index;
  final order = [...DrawingLevel.values]..sort((a, b) {
      final d = (a.index - own).abs().compareTo((b.index - own).abs());
      return d != 0 ? d : a.index.compareTo(b.index);
    });
  final byLevel = <DrawingLevel, List<OwnLesson>>{};
  for (final l in lessons) {
    if (l.isDrawing) (byLevel[DrawingLevel.ofAge(l.minAge)] ??= []).add(l);
  }
  return {for (final level in order) level: ?byLevel[level]};
}

/// The cartoon episodes for a child of [age], by series (in the order the series first appear in lessons.json) and, inside
/// one, by episode number.
Map<String, List<OwnLesson>> episodesBySeries(List<OwnLesson> lessons, int age) {
  final bySeries = <String, List<OwnLesson>>{};
  for (final l in lessons) {
    if (l.isSeries && (AllAges.on || l.fitsAge(age))) (bySeries[l.series] ??= []).add(l);
  }
  for (final list in bySeries.values) {
    list.sort((a, b) => a.episode.compareTo(b.episode));
  }
  return bySeries;
}

/// Where the lessons come from. The app uses [HttpLessonsSource]; tests use a fake.
abstract class LessonsSource {
  /// The text of `lessons.json`, or throws.
  Future<String> manifest();
}

class HttpLessonsSource implements LessonsSource {
  final Uri url;
  final http.Client? client;
  const HttpLessonsSource(this.url, {this.client});

  @override
  Future<String> manifest() async {
    final c = client ?? http.Client();
    try {
      final r = await c.get(url).timeout(const Duration(seconds: 12));
      if (r.statusCode != 200) throw StateError('lessons.json: ${r.statusCode}');
      return utf8.decode(r.bodyBytes);
    } finally {
      if (client == null) c.close();
    }
  }
}

enum LessonsState { notConnected, ready, empty, failed }

class LessonsResult {
  final LessonsState state;
  final List<OwnLesson> lessons;

  /// True when the list came from the copy saved on this device because the service could not be reached.
  final bool fromCache;
  const LessonsResult(this.state, this.lessons, {this.fromCache = false});
}

class OwnLessons {
  OwnLessons._();

  static const cacheKey = 'own_lessons_manifest';

  /// Tests: a different base URL / source.
  static String baseUrl = kLessonsBaseUrl;
  static LessonsSource? sourceOverride;

  /// A base URL is accepted only when it is https (http only for a local test server). Anything else means "not connected".
  static Uri? get base {
    final b = baseUrl.trim();
    if (b.isEmpty) return null;
    final u = Uri.tryParse(b.endsWith('/') ? b : '$b/');
    if (u == null || !u.hasAuthority) return null;
    final local = u.host == 'localhost' || u.host == '127.0.0.1';
    if (u.scheme == 'https' || (u.scheme == 'http' && local)) return u;
    return null;
  }

  static final _idPattern = RegExp(r'^[a-z0-9][a-z0-9_-]{0,39}$');

  /// A relative path like `videos/lesson_01.mp4`: no scheme, no `..`, no leading slash, only safe characters.
  static bool safePath(Object? p) => p is String && p.length <= 120 && RegExp(r'^[A-Za-z0-9][A-Za-z0-9_./-]*$').hasMatch(p) && !p.contains('..') && !p.contains('//');

  /// Reads and validates the manifest text. A bad entry is skipped; the rest still load. Never throws for bad content.
  static List<OwnLesson> parse(String text, Uri base) {
    Object? raw;
    try {
      raw = jsonDecode(text);
    } catch (_) {
      return const [];
    }
    if (raw is! List) return const [];
    final seen = <String>{};
    final out = <OwnLesson>[];
    for (final e in raw) {
      if (e is! Map) continue;
      final id = e['id'];
      final title = e['title'];
      if (id is! String || !_idPattern.hasMatch(id) || !seen.add(id)) continue;
      if (title is! String || title.trim().isEmpty) continue;
      if (!safePath(e['video']) || !safePath(e['poster'])) continue;
      final cat = e['category'];
      // Drawing has a level for ages 6-8 and the series is for everyone, so both are read up to the product's oldest age;
      // the other lessons as before.
      final oldest = cat == kDrawingCategory || cat == kSeriesCategory ? kProductMaxAge : 6;
      var minAge = e['minAge'] is int ? e['minAge'] as int : 1;
      var maxAge = e['maxAge'] is int ? e['maxAge'] as int : 6;
      minAge = minAge.clamp(1, oldest);
      maxAge = maxAge.clamp(1, oldest);
      if (maxAge < minAge) maxAge = minAge;
      final dur = e['durationSec'];
      final t = title.trim();
      final series = e['series'] is String ? (e['series'] as String).trim() : '';
      final episode = e['episode'];
      out.add(OwnLesson(
        id: id,
        title: t.runes.length > 120 ? String.fromCharCodes(t.runes.take(120)) : t,
        category: normalizeLessonCategory(cat),
        minAge: minAge,
        maxAge: maxAge,
        durationSec: dur is int && dur >= 0 ? dur : 0,
        video: base.resolve(e['video'] as String),
        poster: base.resolve(e['poster'] as String),
        // An empty, absolute or unsafe value is ignored: the lesson still loads with `video`.
        videoLandscape: safePath(e['videoLandscape']) ? base.resolve(e['videoLandscape'] as String) : null,
        series: series.runes.length > 60 ? String.fromCharCodes(series.runes.take(60)) : series,
        episode: episode is int && episode > 0 ? episode : 0,
        seriesCover: safePath(e['seriesCover']) ? base.resolve(e['seriesCover'] as String) : null,
        seriesCoverWide: safePath(e['seriesCoverLandscape']) ? base.resolve(e['seriesCoverLandscape'] as String) : null,
      ));
    }
    return out;
  }

  /// The list saved on this device by the last [load]. Asks nothing of the network.
  static Future<List<OwnLesson>> saved() async {
    final b = base;
    if (b == null) return const [];
    try {
      final text = (await SharedPreferences.getInstance()).getString(cacheKey);
      return text == null ? const [] : parse(text, b);
    } catch (_) {
      return const [];
    }
  }

  /// Whether to offer a section: yes at once when the saved list has a [wanted] lesson; else what [fresh] (a [load]
  /// already running) brings, waiting at most [wait].
  static Future<bool> has(bool Function(OwnLesson) wanted, Future<LessonsResult> fresh, {Duration wait = const Duration(seconds: 2)}) async {
    if ((await saved()).any(wanted)) return true;
    try {
      return (await fresh.timeout(wait)).lessons.any(wanted);
    } catch (_) {
      return false;
    }
  }

  /// Loads the list: from the service when it can be reached (and saves a copy), else from the saved copy.
  static Future<LessonsResult> load() async {
    final b = base;
    if (b == null) return const LessonsResult(LessonsState.notConnected, []);
    final source = sourceOverride ?? HttpLessonsSource(b.resolve('lessons.json'));
    String? text;
    var cached = false;
    try {
      text = await source.manifest();
      try {
        await (await SharedPreferences.getInstance()).setString(cacheKey, text);
      } catch (_) {}
    } catch (e) {
      if (kDebugMode) debugPrint('lessons: $e');
      try {
        text = (await SharedPreferences.getInstance()).getString(cacheKey);
        cached = text != null;
      } catch (_) {}
    }
    if (text == null) return const LessonsResult(LessonsState.failed, []);
    final lessons = parse(text, b);
    return LessonsResult(lessons.isEmpty ? LessonsState.empty : LessonsState.ready, lessons, fromCache: cached);
  }
}
