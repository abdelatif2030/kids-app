import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/stories/book_new_library.dart';

List<NewBookSection> _lib() => NewBookLibrary.parse(File('assets/book_stories_90/library.json').readAsStringSync());
Set<String> _ids(List<NewBookSection> s) => {for (final x in s) for (final st in x.stories) st.id};

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUp(() => NewBookLibrary.resetForTests());

  test('the tags in library.json are only ageMin/ageMax, are sane, and untagged stories stay for every age', () {
    final raw = jsonDecode(File('assets/book_stories_90/library.json').readAsStringSync()) as Map<String, dynamic>;
    var tagged = 0, total = 0;
    for (final sec in (raw['sections'] as List).cast<Map<String, dynamic>>()) {
      for (final s in (sec['stories'] as List).cast<Map<String, dynamic>>()) {
        total++;
        final lo = s['ageMin'] as int?, hi = s['ageMax'] as int?;
        if (lo != null || hi != null) {
          tagged++;
          expect(lo ?? 1, inInclusiveRange(1, 8), reason: s['id'] as String);
          expect(hi ?? 8, inInclusiveRange(1, 8), reason: s['id'] as String);
          expect((lo ?? 1) <= (hi ?? 8), isTrue, reason: s['id'] as String);
        }
      }
    }
    expect(total, 93);
    expect(tagged, lessThan(total ~/ 2)); // a minority is tagged: the mechanism, not a re-sorting of the library
  });

  test('a tagged story is hidden below its ageMin and shown from it; no age shows all', () {
    final all = _lib();
    final a1 = _ids(NewBookLibrary.visibleNowForTest(all, age: 1));
    final a4 = _ids(NewBookLibrary.visibleNowForTest(all, age: 4));
    final none = _ids(NewBookLibrary.visibleNowForTest(all, age: null));
    expect(a1.contains('a9_dinosaurs'), isFalse);
    expect(a4.contains('a9_dinosaurs'), isTrue);
    expect(none.contains('a9_dinosaurs'), isTrue);
    expect(a1.contains('a1_lion_mouse'), isTrue); // untagged: every age
    expect(a1.length, lessThan(a4.length));
  });

  test('fitsAge honours ageMax too', () {
    const s = NewBookStory('x', 'x', true, ageMin: 2, ageMax: 5);
    expect([for (var a = 1; a <= 8; a++) s.fitsAge(a)], [false, true, true, true, true, false, false, false]);
    expect(const NewBookStory('y', 'y', true).fitsAge(1), isTrue);
  });
}
