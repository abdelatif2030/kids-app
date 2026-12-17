import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/coloring/coloring_page_state.dart';
import 'package:kids_app/coloring/coloring_store.dart';
import 'package:kids_app/data_reset.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  group('ColoringPageState', () {
    test('fill, undo (one step at a time, restores the previous colour) and reset', () {
      final s = ColoringPageState();
      expect(s.canUndo, isFalse);
      expect(s.undo(), isNull);
      expect(s.fill(0xAA0000, 0xFFFF0000), isTrue);
      expect(s.fill(0xAA0000, 0xFFFF0000), isFalse, reason: 'same colour again is not a new step');
      expect(s.fill(0xAA0000, 0xFF00FF00), isTrue); // recolour
      expect(s.fill(0x00BB00, 0xFF0000FF), isTrue);
      expect(s.fillCount, 2);

      expect(s.undo(), 0x00BB00);
      expect(s.colorOf(0x00BB00), isNull);
      expect(s.undo(), 0xAA0000);
      expect(s.colorOf(0xAA0000), 0xFFFF0000, reason: 'back to the first colour, not to empty');
      expect(s.undo(), 0xAA0000);
      expect(s.isEmpty, isTrue);
      expect(s.undo(), isNull);

      s.fill(1, 0xFF010101);
      s.fill(2, 0xFF020202);
      s.reset();
      expect(s.isEmpty, isTrue);
      expect(s.canUndo, isFalse);
    });

    test('JSON round trip keeps the fills (undo history is not stored)', () {
      final s = ColoringPageState()
        ..fill(0x123456, 0xFFE53935)
        ..fill(0xFEDCBA, 0xFF42A5F5);
      final back = ColoringPageState.fromJson(s.toJson());
      expect(back.fills, s.fills);
      expect(back.canUndo, isFalse);
    });

    test('damaged data never crashes: empty page, bad single entries are skipped', () {
      for (final bad in [null, '', 'not json', '[]', '{"fills": 5}', '{"fills": []}', '{', '12']) {
        expect(ColoringPageState.fromJson(bad).isEmpty, isTrue, reason: '$bad');
      }
      final partial = ColoringPageState.fromJson('{"v":1,"fills":{"100":4294901760,"x":1,"0":4294901760,"16777216":1,"200":"red","300":-5,"400":4278255360}}');
      expect(partial.fills.keys.toSet(), {100, 400});
      expect(partial.colorOf(100), 0xFFFF0000);
    });
  });

  group('ColoringStore', () {
    test('saves per child, book and page under coloring_<child>_<book>_<page>, and loads it back', () async {
      final s = ColoringPageState()..fill(0x112233, 0xFFE53935);
      await ColoringStore.save('kid1', 'b15', 'p03', s);
      final prefs = await SharedPreferences.getInstance();
      expect(prefs.containsKey('coloring_kid1_b15_p03'), isTrue);
      expect((await ColoringStore.load('kid1', 'b15', 'p03')).fills, s.fills);
      expect((await ColoringStore.load('kid2', 'b15', 'p03')).isEmpty, isTrue);
      expect((await ColoringStore.load('kid1', 'b15', 'p04')).isEmpty, isTrue);
    });

    test('an emptied page removes its key; progress counts pages with any fill', () async {
      await ColoringStore.save('kid1', 'b15', 'p01', ColoringPageState()..fill(1, 0xFF000001));
      await ColoringStore.save('kid1', 'b15', 'p02', ColoringPageState()..fill(2, 0xFF000002));
      await ColoringStore.save('kid1', 'b16', 'p01', ColoringPageState()..fill(3, 0xFF000003));
      expect((await ColoringStore.filledPages('kid1', 'b15')).keys.toSet(), {'p01', 'p02'});
      await ColoringStore.save('kid1', 'b15', 'p02', ColoringPageState());
      expect((await ColoringStore.filledPages('kid1', 'b15')).keys.toSet(), {'p01'});
      expect((await SharedPreferences.getInstance()).containsKey('coloring_kid1_b15_p02'), isFalse);
    });

    test('damaged or wrongly typed stored values load as an empty page', () async {
      SharedPreferences.setMockInitialValues({'coloring_kid1_b15_p01': '}{garbage', 'coloring_kid1_b15_p02': 42});
      expect((await ColoringStore.load('kid1', 'b15', 'p01')).isEmpty, isTrue);
      expect((await ColoringStore.load('kid1', 'b15', 'p02')).isEmpty, isTrue);
      expect(await ColoringStore.filledPages('kid1', 'b15'), isEmpty);
    });
  });

  group('erasing a child', () {
    Future<void> seed() async {
      await ColoringStore.save('a', 'b15', 'p01', ColoringPageState()..fill(1, 0xFF000001));
      await ColoringStore.save('a', 'b16', 'p07', ColoringPageState()..fill(2, 0xFF000002));
      await ColoringStore.save('b', 'b15', 'p01', ColoringPageState()..fill(3, 0xFF000003));
    }

    test('deleteOneChild removes that child\'s colouring and keeps the other child\'s', () async {
      await seed();
      await deleteOneChild('a');
      final keys = (await SharedPreferences.getInstance()).getKeys().where((k) => k.startsWith('coloring_')).toSet();
      expect(keys, {'coloring_b_b15_p01'});
    });

    test('deleteChildData removes the colouring of every child', () async {
      await seed();
      await deleteChildData();
      expect((await SharedPreferences.getInstance()).getKeys().where((k) => k.startsWith('coloring_')), isEmpty);
    });
  });
}
