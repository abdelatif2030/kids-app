import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/stories/book_layout.dart';
import 'package:kids_app/stories/book_library.dart';
import 'package:kids_app/stories/book_new_library.dart';
import 'package:kids_app/stories/story_screens.dart';

const _kid = ChildProfile(id: 'k', nickname: 'ليلى', age: 5);

Map<String, dynamic> _lib() => jsonDecode(File('assets/book_stories/library.json').readAsStringSync()) as Map<String, dynamic>;

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  group('the story book files (Muse\'s 62 stories)', () {
    test('62 stories are ready and every one has its story.json and every narration clip', () {
      final lib = _lib();
      var ready = 0;
      for (final sec in lib['sections'] as List) {
        for (final s in (sec as Map<String, dynamic>)['stories'] as List) {
          if (s['status'] != 'ready') continue;
          ready++;
          final dir = 'assets/book_stories/${s['id']}';
          final story = jsonDecode(File('$dir/story.json').readAsStringSync()) as Map<String, dynamic>;
          for (final p in story['pages'] as List) {
            expect(File('$dir/${story['audioDir']}/${p['audio']}').existsSync(), isTrue, reason: '${s['id']} ${p['audio']}');
          }
        }
      }
      expect(ready, 62);
    });

    test('the pubspec lists the book folders (an unlisted folder is not shipped)', () {
      final pubspec = File('pubspec.yaml').readAsStringSync().replaceAll('\r\n', '\n');
      expect(pubspec, contains('- assets/book_stories/\n'));
      expect(pubspec, contains('- assets/book_stories_ui/\n'));
      for (final sec in _lib()['sections'] as List) {
        for (final s in (sec as Map<String, dynamic>)['stories'] as List) {
          expect(pubspec, contains('- assets/book_stories/${s['id']}/\n'), reason: s['id'] as String);
          expect(pubspec, contains('- assets/book_stories/${s['id']}/ar/\n'), reason: s['id'] as String);
        }
      }
    });

    test('the player page has no inline script (the site allows scripts only from its own files) and tells the app to close', () {
      final html = File('assets/book_stories/index.html').readAsStringSync();
      expect(RegExp(r'<script(?![^>]*\bsrc=)[^>]*>').hasMatch(html), isFalse, reason: 'an inline script would be blocked by the Content-Security-Policy');
      expect(html, contains('<script src="book.js"></script>'));
      final js = File('assets/book_stories/book.js').readAsStringSync();
      expect(js, contains("type: 'book-close'"));
      expect(js, isNot(contains('speechSynthesis.speak')), reason: 'the narrator is the only voice');
    });

    test('the nine cartoon welcome voices exist and are listed in the pubspec', () {
      final pubspec = File('pubspec.yaml').readAsStringSync().replaceAll('\r\n', '\n');
      expect(pubspec, contains('- assets/book_stories_ui/nav/\n'));
      expect(File(BookNavVoice.hub).lengthSync(), greaterThan(50000));
      for (var n = 1; n <= 8; n++) {
        expect(File(BookNavVoice.section(n)).lengthSync(), greaterThan(50000), reason: 'section $n');
      }
    });

    test('the layout lists exactly the stories of library.json, once each, in the right sections', () {
      final fromLib = <int, List<String>>{};
      for (final sec in _lib()['sections'] as List) {
        fromLib[sec['n'] as int] = [for (final s in (sec as Map<String, dynamic>)['stories'] as List) if (s['status'] == 'ready') s['id'] as String];
      }
      expect(kBookSections.keys.toSet(), fromLib.keys.toSet());
      for (final n in fromLib.keys) {
        final pic = kBookSections[n]!;
        expect(pic.ids.length, pic.pills.length);
        expect(pic.ids.toSet(), fromLib[n]!.toSet(), reason: 'section $n');
        expect(pic.ids.toSet().length, pic.ids.length, reason: 'no story twice');
      }
      expect(kBookHub.pills.length, 8);
    });

    test('every tap area stays inside its picture and the islands of one picture do not overlap', () {
      final all = [kBookHub, ...kBookSections.values];
      for (final pic in all) {
        expect(File(pic.asset).existsSync(), isTrue, reason: pic.asset);
        final rects = [for (final p in pic.pills) (() {
              final s = islandSpot(p, up: pic.up, down: pic.down);
              return Rect.fromCenter(center: s.center, width: s.w, height: s.h);
            })()];
        for (final r in rects) {
          expect(r.left, greaterThanOrEqualTo(0));
          expect(r.top, greaterThanOrEqualTo(0));
          expect(r.right, lessThanOrEqualTo(1.0001));
          expect(r.bottom, lessThanOrEqualTo(1.0001));
        }
        for (var i = 0; i < rects.length; i++) {
          for (var j = i + 1; j < rects.length; j++) {
            expect(rects[i].overlaps(rects[j]), isFalse, reason: '${pic.asset}: island $i overlaps $j');
          }
        }
      }
    });
  });

  group('the screens', () {
    testWidgets('the stories island opens the library hub with eight sections', (tester) async {
      tester.view.physicalSize = const Size(1600, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      NewBookLibrary.resetForTests();
      NewBookLibrary.useTestPreview(false);
      NewBookLibrary.useTestLibrary(const <NewBookSection>[]); // no new tales: the island opens the library of the 62 directly // a real file read does not complete under the test's fake clock
      await tester.pumpWidget(MaterialApp(home: StoriesHomeScreen(child: _kid)));
      await tester.pumpAndSettle(); // the entry looks first at whether new stories are approved
      expect(find.byKey(const ValueKey('book_hub')), findsOneWidget);
      for (var n = 1; n <= 8; n++) {
        expect(find.byKey(ValueKey('book_section_$n')), findsOneWidget, reason: 'section $n');
      }
    });

    testWidgets('a section opens its stories, a story opens the book, back returns', (tester) async {
      tester.view.physicalSize = const Size(1600, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      BookLibrary.resetForTests();
      debugDefaultTargetPlatformOverride = TargetPlatform.windows; // the test host reports Android, which has the browser view
      await tester.pumpWidget(MaterialApp(home: BookHubScreen(child: _kid)));
      await tester.tap(find.byKey(const ValueKey('book_section_6')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_section_screen_6')), findsOneWidget);
      for (final id in kBookSections[6]!.ids) {
        expect(find.byKey(ValueKey('book_story_$id')), findsOneWidget, reason: id);
      }
      await tester.tap(find.byKey(const ValueKey('book_story_r6_47_bilal')));
      await tester.pumpAndSettle();
      expect(find.byType(BookPlayerScreen), findsOneWidget);
      expect(find.byKey(const ValueKey('book_unsupported')), findsOneWidget, reason: 'the test host has no browser view');
      await tester.tap(find.byKey(const ValueKey('book_unsupported_back')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_section_screen_6')), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('book_back')));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('book_hub')), findsOneWidget);
      debugDefaultTargetPlatformOverride = null; // must be unset before the test ends
    });
  });
}
