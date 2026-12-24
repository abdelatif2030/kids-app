import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/stories/book_library.dart';
import 'package:kids_app/stories/book_new_layout.dart';
import 'package:kids_app/stories/book_new_library.dart';
import 'package:kids_app/stories/story_screens.dart';

const _kid = ChildProfile(id: 'k', nickname: 'ليلى', age: 5);
const _dir = 'assets/book_stories_90';

Map<String, dynamic> _lib() => jsonDecode(File('$_dir/library.json').readAsStringSync()) as Map<String, dynamic>;

/// The new tales as they were before the owner's approval: nothing is ready.
List<NewBookSection> _nothingApproved() => NewBookLibrary.parse(jsonEncode({
      'sections': [
        for (final sec in (_lib()['sections'] as List).cast<Map<String, dynamic>>())
          {
            ...sec,
            'stories': [for (final x in sec['stories'] as List) {...(x as Map<String, dynamic>), 'status': 'pending'}],
          },
      ],
    }));

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  group('the 90 new stories (Muse): files', () {
    test('eight sections with 37/12/10/9/8/6/6/5 stories, 93 in all, unique ids', () {
      final secs = (_lib()['sections'] as List).cast<Map<String, dynamic>>();
      expect(secs.map((s) => (s['stories'] as List).length).toList(), [37, 12, 10, 9, 8, 6, 6, 5]);
      final ids = [for (final s in secs) for (final x in s['stories'] as List) (x as Map<String, dynamic>)['id'] as String];
      expect(ids.length, 93);
      expect(ids.toSet().length, 93);
    });

    test('all 90 are approved (the owner, 2026-11-29): every story is ready, so every story is shown', () {
      final secs = (_lib()['sections'] as List).cast<Map<String, dynamic>>();
      expect({for (final s in secs) for (final x in s['stories'] as List) (x as Map<String, dynamic>)['status']}, {'ready'});
    });

    test('every story has its story.json and every narration clip', () {
      var clips = 0;
      for (final sec in (_lib()['sections'] as List).cast<Map<String, dynamic>>()) {
        for (final s in (sec['stories'] as List).cast<Map<String, dynamic>>()) {
          final dir = '$_dir/${s['id']}';
          final story = jsonDecode(File('$dir/story.json').readAsStringSync()) as Map<String, dynamic>;
          for (final p in story['pages'] as List) {
            // S02 and S03 came without a clip for their title page (the player shows the title in silence)
            if (p['audio'] == null && p['id'] == 'title') continue;
            final f = File('$dir/${story['audioDir']}/${p['audio']}');
            expect(f.existsSync() && f.lengthSync() > 3000, isTrue, reason: '${s['id']} ${p['audio']}');
            clips++;
          }
        }
      }
      expect(clips, 865);
    });

    test('the player has no inline script (the page rules allow scripts only from the app itself) and loads book.js', () {
      final html = File('$_dir/index.html').readAsStringSync();
      final scripts = RegExp(r'<script([^>]*)>(.*?)</script>', dotAll: true).allMatches(html).toList();
      expect(scripts, hasLength(1));
      expect(scripts.first.group(1), contains('src="book.js"'));
      expect(scripts.first.group(2)!.trim(), isEmpty);
      expect(File('$_dir/book.js').readAsStringSync(), contains("type: 'book-close'"));
    });

    test('the pubspec lists the folder of every story and its narration (an unlisted folder is not shipped)', () {
      final pubspec = File('pubspec.yaml').readAsStringSync().replaceAll(String.fromCharCode(13), '');
      expect(pubspec, contains('- assets/book_stories_90/\n'));
      for (final sec in (_lib()['sections'] as List).cast<Map<String, dynamic>>()) {
        for (final s in (sec['stories'] as List).cast<Map<String, dynamic>>()) {
          expect(pubspec, contains('- assets/book_stories_90/${s['id']}/\n'), reason: '${s['id']}');
          expect(pubspec, contains('- assets/book_stories_90/${s['id']}/ar/\n'), reason: '${s['id']}');
        }
      }
    });

    test('parse: only a story marked ready is ready', () {
      final secs = NewBookLibrary.parse(jsonEncode({
        'sections': [
          {'n': 1, 'name': 'x', 'emoji': '📖', 'stories': [{'id': 'a', 'title': 'A', 'status': 'ready'}, {'id': 'b', 'title': 'B', 'status': 'pending'}]},
        ],
      }));
      expect(secs.single.stories.map((s) => s.ready).toList(), [true, false]);
    });
  });

  group('the pictures of the new tales (Muse, V4): layout', () {
    Rect rect(Spot s) => Rect.fromCenter(center: Offset(s.center.dx, s.center.dy), width: s.w, height: s.h);

    test('every picture file exists', () {
      final files = [kChooseAsset, kNewHubAsset, for (final l in kNewScreens.values) for (final s in l) s.asset];
      expect(files.toSet().length, 12);
      for (final f in files) {
        expect(File(f).existsSync(), isTrue, reason: f);
      }
    });

    test('the cards of the pictures are exactly the stories of each section, 90 in all', () {
      final secs = (_lib()['sections'] as List).cast<Map<String, dynamic>>();
      var total = 0;
      for (var i = 0; i < secs.length; i++) {
        final n = secs[i]['n'] as int;
        final cards = kNewScreens[n]!.fold<int>(0, (a, s) => a + s.count);
        // a story with its own `cover` is not on the pictures (it has a page of its own after them), and it comes after the pictured ones
        final stories = (secs[i]['stories'] as List).cast<Map<String, dynamic>>();
        expect(cards, stories.where((s) => s['cover'] == null).length, reason: 'section $n');
        expect(stories.take(cards).every((s) => s['cover'] == null), isTrue, reason: 'section $n');
        for (final s in stories.where((s) => s['cover'] != null)) {
          expect(File('$_dir/${s['cover']}').existsSync(), isTrue, reason: '${s['cover']}');
        }
        total += cards;
      }
      expect(total, 90);
    });

    test('tap areas are inside their picture and never overlap (each other or the back arrow)', () {
      void check(String name, List<Spot> spots) {
        final rs = [kNewBackSpot, ...spots].map(rect).toList();
        for (var i = 0; i < rs.length; i++) {
          expect(rs[i].left >= 0 && rs[i].top >= 0 && rs[i].right <= 1 && rs[i].bottom <= 1, isTrue, reason: '$name: spot $i is outside the picture ${rs[i]}');
          for (var j = i + 1; j < rs.length; j++) {
            expect(rs[i].overlaps(rs[j]), isFalse, reason: '$name: spot $i overlaps $j');
          }
        }
      }

      check('choose', [kChooseNew, kChooseReligious]);
      check('hub', kNewHubSpots);
      expect(kNewHubSpots, hasLength(8));
      for (final e in kNewScreens.entries) {
        for (var i = 0; i < e.value.length; i++) {
          check('section ${e.key} picture $i', e.value[i].spots);
        }
      }
    });
  });

  group('the screens', () {
    setUp(() {
      NewBookLibrary.resetForTests();
      BookLibrary.resetForTests();
    });

    testWidgets('while nothing is approved the stories island still opens the library of the 62, with no choice screen', (tester) async {
      NewBookLibrary.useTestPreview(false);
      NewBookLibrary.useTestLibrary(_nothingApproved());
      tester.view.physicalSize = const Size(1600, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      await tester.pumpWidget(MaterialApp(home: StoriesHomeScreen(child: _kid)));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_hub')), findsOneWidget);
      expect(find.byKey(const ValueKey('book_choose')), findsNothing);
    });

    testWidgets('the 90 are approved: a child sees the choice screen and the new tales without any switch', (tester) async {
      NewBookLibrary.useTestPreview(false);
      tester.view.physicalSize = const Size(1600, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      await tester.runAsync(() => NewBookLibrary.all()); // a real file read does not complete under the test's fake clock
      await tester.pumpWidget(const MaterialApp(home: BookEntry(child: _kid)));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_choose')), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('book_choose_new')));
      await tester.pumpAndSettle();
      for (var n = 1; n <= 8; n++) {
        expect(find.byKey(ValueKey('book90_section_$n')), findsOneWidget, reason: 'section $n');
      }
    });

    testWidgets('with the parent\'s preview switch on: choice screen, new tales hub with 8 sections, a section lists its stories, a story opens, back returns', (tester) async {
      NewBookLibrary.useTestPreview(true);
      tester.view.physicalSize = const Size(1600, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      debugDefaultTargetPlatformOverride = TargetPlatform.windows; // the test host reports Android, which has the browser view
      await tester.runAsync(() => NewBookLibrary.all());
      await tester.pumpWidget(const MaterialApp(home: BookEntry(child: _kid)));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_choose')), findsOneWidget);

      // the religious stories: the library of the 62, untouched
      await tester.tap(find.byKey(const ValueKey('book_choose_religious')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_hub')), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('book_back')));
      await tester.pumpAndSettle();

      // the new tales
      await tester.tap(find.byKey(const ValueKey('book_choose_new')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book90_hub')), findsOneWidget);
      for (var n = 1; n <= 8; n++) {
        expect(find.byKey(ValueKey('book90_section_$n')), findsOneWidget, reason: 'section $n');
      }
      await tester.tap(find.byKey(const ValueKey('book90_section_8')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book90_section_screen_8')), findsOneWidget);
      final stories = ((_lib()['sections'] as List)[7] as Map<String, dynamic>)['stories'] as List;
      expect(stories, hasLength(5));
      for (final s in stories.cast<Map<String, dynamic>>()) {
        expect(find.byKey(ValueKey('book90_story_${s['id']}')), findsOneWidget, reason: '${s['id']}');
      }
      await tester.tap(find.byKey(ValueKey('book90_story_${(stories.first as Map<String, dynamic>)['id']}')));
      await tester.pumpAndSettle();
      expect(find.byType(BookPlayerScreen), findsOneWidget);
      expect(tester.widget<BookPlayerScreen>(find.byType(BookPlayerScreen)).collection, 'book_stories_90');
      await tester.tap(find.byKey(const ValueKey('book_unsupported_back')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book90_section_screen_8')), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('book_back')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book90_hub')), findsOneWidget);
      debugDefaultTargetPlatformOverride = null; // must be unset before the test ends
    });

    testWidgets('the preview switch in Parent settings is saved', (tester) async {
      NewBookLibrary.useTestPreview(false);
      await tester.pumpWidget(const MaterialApp(home: Scaffold(body: NewStoriesPreviewTile())));
      await tester.pumpAndSettle();
      expect(tester.widget<SwitchListTile>(find.byKey(const ValueKey('new_stories_preview'))).value, isFalse);
      await tester.tap(find.byKey(const ValueKey('new_stories_preview')));
      await tester.pumpAndSettle();
      expect(NewBookLibrary.previewCached, isTrue);
      expect(tester.widget<SwitchListTile>(find.byKey(const ValueKey('new_stories_preview'))).value, isTrue);
    });
  });
}
