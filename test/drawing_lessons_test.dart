import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/journey/ui/home_hubs.dart';
import 'package:kids_app/journey/ui/picture_screens.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/lessons_own/own_lessons.dart';
import 'package:kids_app/lessons_own/own_lessons_screens.dart';
import 'package:kids_app/lessons_own/section_lessons_screens.dart';
import 'package:kids_app/media/section_voice.dart';
import 'package:kids_app/studio/studio_screens.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _kid = ChildProfile(id: 'k1', nickname: 'سلمى', age: 5);
final _base = Uri.parse('https://videos.example.org/');

Map<String, Object?> _lesson(String id, {String category = 'drawing', int min = 4, int max = 5}) => {
      'id': id,
      'title': 'درس $id',
      'category': category,
      'minAge': min,
      'maxAge': max,
      'durationSec': 44,
      'video': 'videos/${id}_p.mp4',
      'poster': 'posters/$id.jpg',
      'videoLandscape': 'videos/${id}_l.mp4',
    };

final _plain = [_lesson('abc', category: 'letters', min: 2, max: 8), _lesson('count', category: 'math', min: 2, max: 8)];
final _drawings = [
  _lesson('draw_l1_sun', min: 2, max: 3),
  _lesson('draw_l2_fish'),
  _lesson('draw_l2_cat'),
  _lesson('draw_l3_garden', min: 6, max: 8),
];

class _Source implements LessonsSource {
  final String? text;
  _Source(this.text);
  @override
  Future<String> manifest() async {
    if (text == null) throw StateError('offline');
    return text!;
  }
}

Map<String, Object?> _episode(int n, {String series = 'زين وسلمى وميمو'}) => {
      'id': 'series_${series.length}_$n',
      'title': 'الحلقة $n',
      'category': 'series',
      'series': series,
      'episode': n,
      'minAge': 1,
      'maxAge': 8,
      'durationSec': 150,
      'video': 'videos/series_$n.mp4',
      'poster': 'posters/series_$n.jpg',
    };

void _serve(List<Map<String, Object?>>? lessons) => OwnLessons.sourceOverride = _Source(lessons == null ? null : jsonEncode(lessons));

Future<void> _settle(WidgetTester t) async {
  await t.pump();
  await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 150)));
  await t.pump(const Duration(milliseconds: 400));
  await t.pump(const Duration(milliseconds: 400));
}

Future<void> _show(WidgetTester t, Widget w, {Size size = const Size(1000, 1800)}) async {
  t.view.physicalSize = size;
  t.view.devicePixelRatio = 1;
  addTearDown(t.view.reset);
  await t.pumpWidget(MaterialApp(builder: (c, child) => Directionality(textDirection: TextDirection.rtl, child: child!), home: w));
  await _settle(t);
}

Future<void> _withStore(WidgetTester t) async {
  await t.runAsync(() async {
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    await store.addProfile(_kid);
    JourneyStore.instance = store;
  });
}

void main() {
  SectionVoice.testing = true; // no audio plugin in widget tests

  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    FlutterSecureStorage.setMockInitialValues({});
    OwnLessons.baseUrl = 'https://videos.example.org';
    OwnLessons.sourceOverride = null;
    await AppLocale.instance.set('ar');
  });
  tearDown(() {
    OwnLessons.baseUrl = kLessonsBaseUrl;
    OwnLessons.sourceOverride = null;
  });

  group('the list', () {
    test('drawing keeps its ages up to 8; the other categories are read as before (up to 6)', () {
      final l = OwnLessons.parse(jsonEncode([..._drawings, ..._plain]), _base);
      final garden = l.firstWhere((e) => e.id == 'draw_l3_garden');
      expect((garden.category, garden.minAge, garden.maxAge), ('drawing', 6, 8));
      expect(l.firstWhere((e) => e.id == 'abc').maxAge, 6);
    });

    test('grouped by level: the child\'s own first, then the nearest; file order inside; other categories left out', () {
      final l = OwnLessons.parse(jsonEncode([..._plain, ..._drawings]), _base);
      List<DrawingLevel> order(int age) => drawingByLevel(l, age).keys.toList();
      expect(order(1), [DrawingLevel.first, DrawingLevel.second, DrawingLevel.third]);
      expect(order(3), [DrawingLevel.first, DrawingLevel.second, DrawingLevel.third]);
      expect(order(4), [DrawingLevel.second, DrawingLevel.first, DrawingLevel.third]);
      expect(order(8), [DrawingLevel.third, DrawingLevel.second, DrawingLevel.first]);
      expect(drawingByLevel(l, 5)[DrawingLevel.second]!.map((e) => e.id), ['draw_l2_fish', 'draw_l2_cat']);
      expect(drawingByLevel(l, 5).values.expand((e) => e).length, 4);
      expect(drawingByLevel(OwnLessons.parse(jsonEncode(_plain), _base), 5), isEmpty);
    });

    test('an upright screen gets the upright file, a wide one the landscape cut (the upright one when there is none)', () {
      final l = OwnLessons.parse(jsonEncode([_lesson('a'), _lesson('b')..remove('videoLandscape')]), _base);
      expect(l[0].fileFor(wide: false), l[0].video);
      expect(l[0].fileFor(wide: true), l[0].videoLandscape);
      expect(l[1].fileFor(wide: true), l[1].video);
    });

    test('whether to offer drawing: the saved list answers, else the load that is running', () async {
      _serve(_plain);
      expect(await OwnLessons.has((l) => l.isDrawing, OwnLessons.load()), isFalse);
      _serve([..._plain, ..._drawings]);
      expect(await OwnLessons.has((l) => l.isDrawing, OwnLessons.load()), isTrue);
      _serve(null);
      expect(await OwnLessons.has((l) => l.isDrawing, OwnLessons.load()), isTrue, reason: 'offline with a saved list');
      OwnLessons.baseUrl = '';
      expect(await OwnLessons.has((l) => l.isDrawing, OwnLessons.load()), isFalse);
    });
  });

  testWidgets('drawing lessons are not mixed into the other lesson pages', (t) async {
    _serve([..._plain, ..._drawings]);
    await _show(t, const OwnLessonsScreen(child: _kid));
    expect(find.byKey(const ValueKey('lesson_abc')), findsOneWidget);
    expect(find.byKey(const ValueKey('lesson_count')), findsOneWidget);
    expect(find.byKey(const ValueKey('chip_drawing')), findsNothing);
    for (final d in _drawings) {
      expect(find.byKey(ValueKey('lesson_${d['id']}')), findsNothing);
    }
  });

  group('the cartoon series', () {
    test('episodes keep their series, are ordered by number, and a wide or upright screen gets the one file there is', () {
      final l = OwnLessons.parse(jsonEncode([_episode(10), _episode(2), _episode(1, series: 'لفة ولفة'), ..._plain]), _base);
      final by = episodesBySeries(l, 8);
      expect(by.keys, ['زين وسلمى وميمو', 'لفة ولفة']);
      expect(by.values.first.map((e) => e.episode), [2, 10]);
      expect(l.first.fileFor(wide: false), l.first.video);
      expect(l.first.fileFor(wide: true), l.first.video);
    });

    testWidgets('not among the other lessons; its page shows the episodes in order and earns no star', (t) async {
      _serve([..._plain, _episode(2), _episode(1)]);
      await _show(t, const OwnLessonsScreen(child: _kid));
      expect(find.byKey(const ValueKey('chip_series')), findsNothing);
      expect(find.text('الحلقة 1'), findsNothing);

      await _show(t, CartoonSeriesScreen(key: UniqueKey(), child: _kid), size: const Size(844, 390));
      // the shelf first: one cover for the series, its episodes behind it
      expect(find.text('الحلقة 1'), findsNothing);
      await t.tap(find.byKey(const ValueKey('series_cover_series_0')));
      await t.pump(const Duration(milliseconds: 400));
      expect(find.byKey(const ValueKey('series_back')), findsOneWidget);
      final first = t.getCenter(find.text('الحلقة 1')), second = t.getCenter(find.text('الحلقة 2'));
      expect(first.dx, greaterThan(second.dx), reason: 'right to left: episode 1 first');
      await t.tap(find.text('الحلقة 1'));
      await _settle(t);
      expect(t.widget<OwnLessonPlayer>(find.byType(OwnLessonPlayer)).childId, isNull);
      expect(t.takeException(), isNull);
    });

    testWidgets('one cover for each series, on an upright and a sideways phone', (t) async {
      _serve([_episode(1), _episode(1, series: 'بيم وبي وبو')..['seriesCover'] = 'posters/c.jpg']);
      final l = OwnLessons.parse(jsonEncode([_episode(1)..['seriesCover'] = 'posters/c.jpg'..['seriesCoverLandscape'] = '../x.jpg']), _base);
      expect(l.single.seriesCover.toString(), endsWith('posters/c.jpg'));
      expect(l.single.seriesCoverWide, isNull);
      for (final size in const [Size(390, 844), Size(844, 390)]) {
        await _show(t, CartoonSeriesScreen(key: UniqueKey(), child: _kid), size: size);
        expect(find.byKey(const ValueKey('series_cover_series_0')), findsOneWidget);
        expect(find.byKey(const ValueKey('series_cover_series_1')), findsOneWidget);
        expect(t.takeException(), isNull);
      }
    });

    testWidgets('the cartoons island opens the series when there are episodes, else the video lessons as before', (t) async {
      for (final (lessons, page) in [([_episode(1)], CartoonSeriesScreen), (_plain, LessonsPictureScreen)]) {
        SharedPreferences.setMockInitialValues({});
        _serve(lessons);
        await _show(t, CartoonsPictureScreen(key: UniqueKey(), child: _kid), size: const Size(1672, 941));
        await t.tap(find.byKey(const ValueKey('hub_cartoons')));
        await _settle(t);
        expect(find.byType(page), findsOneWidget);
        Navigator.of(t.element(find.byType(page))).pop();
        await _settle(t);
      }
    });
  });

  group('the drawing page', () {
    testWidgets('opens on the child\'s level, the other levels one tap away, and writes no ages', (t) async {
      _serve([..._plain, ..._drawings]);
      await _show(t, const DrawingLessonsScreen(child: _kid));
      expect(find.byKey(const ValueKey('lesson_draw_l2_fish')), findsOneWidget);
      expect(find.byKey(const ValueKey('lesson_draw_l1_sun')), findsNothing);
      expect(find.byKey(const ValueKey('lesson_abc')), findsNothing);
      double x(String level) => t.getCenter(find.byKey(ValueKey('drawing_level_$level'))).dx;
      expect(x('second'), greaterThan(x('first')), reason: 'right to left: the child\'s level is first');
      expect(find.textContaining(RegExp(r'[2-8٢-٨]\s*[-–]\s*[2-8٢-٨]')), findsNothing);

      await t.tap(find.byKey(const ValueKey('drawing_level_third')));
      await _settle(t);
      expect(find.byKey(const ValueKey('lesson_draw_l3_garden')), findsOneWidget);
      expect(find.byKey(const ValueKey('lesson_draw_l2_fish')), findsNothing);
    });

    testWidgets('a card opens the player; free drawing opens the studio', (t) async {
      _serve(_drawings);
      await _show(t, const DrawingLessonsScreen(child: _kid), size: const Size(844, 390));
      await t.tap(find.byKey(const ValueKey('lesson_draw_l2_fish')));
      await _settle(t);
      expect(find.byType(OwnLessonPlayer), findsOneWidget);
      await t.pageBack();
      await _settle(t);
      await t.tap(find.byKey(const ValueKey('drawing_free')));
      await _settle(t);
      expect(find.byType(StudioScreen), findsOneWidget);
      expect(t.takeException(), isNull);
    });

    testWidgets('a sideways phone: the tabs sit in the top bar and two whole rows of cards show', (t) async {
      _serve([..._drawings, for (var i = 0; i < 20; i++) _lesson('d$i')]);
      await _show(t, const DrawingLessonsScreen(child: _kid), size: const Size(844, 390));
      expect(find.descendant(of: find.byType(AppBar), matching: find.byKey(const ValueKey('drawing_chips'))), findsOneWidget);
      final cards = find.byType(LessonCard);
      final tops = <double>{for (var i = 0; i < 8; i++) t.getRect(cards.at(i)).top};
      expect(tops.length, 2, reason: 'four cards in a row');
      expect(t.getRect(cards.at(7)).bottom, lessThanOrEqualTo(390));
      expect(t.takeException(), isNull);
    });

    testWidgets('hundreds of lessons: only the cards near the screen are built', (t) async {
      _serve([for (var i = 0; i < 600; i++) _lesson('d$i')]);
      await _show(t, const DrawingLessonsScreen(child: _kid), size: const Size(844, 390));
      expect(find.byType(LessonCard), findsWidgets);
      expect(t.widgetList(find.byType(LessonCard)).length, lessThan(20));
    });

    testWidgets('no list and no connection: it says so, and free drawing is still there', (t) async {
      _serve(null);
      await _show(t, const DrawingLessonsScreen(child: _kid));
      expect(find.byKey(const ValueKey('lessons_failed')), findsOneWidget);
      expect(find.byKey(const ValueKey('drawing_free')), findsOneWidget);
    });
  });

  group('the way in', () {
    testWidgets('the learn hub has no drawing entry without drawing lessons', (t) async {
      await _withStore(t);
      _serve(_plain);
      await _show(t, const LearnHubScreen(child: _kid));
      expect(find.byKey(const ValueKey('hub_words')), findsOneWidget);
      expect(find.byKey(const ValueKey('hub_drawing')), findsNothing);
    });

    testWidgets('the learn hub shows it when there are drawing lessons, and it opens them', (t) async {
      await _withStore(t);
      _serve([..._plain, ..._drawings]);
      await _show(t, const LearnHubScreen(child: _kid));
      await t.tap(find.byKey(const ValueKey('hub_drawing')));
      await _settle(t);
      expect(find.byType(DrawingLessonsScreen), findsOneWidget);
    });

    testWidgets('the drawing tile of the picture opens the lessons when there are some, else the studio', (t) async {
      for (final (lessons, page) in [(_drawings, DrawingLessonsScreen), (_plain, StudioScreen)]) {
        SharedPreferences.setMockInitialValues({});
        _serve(lessons);
        await _show(t, LessonsPictureScreen(key: UniqueKey(), child: _kid), size: const Size(1672, 941));
        await t.tap(find.byKey(const ValueKey('lesson_drawing')));
        await _settle(t);
        expect(find.byType(page), findsOneWidget);
        Navigator.of(t.element(find.byType(page))).pop();
        await _settle(t);
      }
    });
  });
}
