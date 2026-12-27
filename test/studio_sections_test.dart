import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/coloring/coloring_screens.dart';
import 'package:kids_app/drawing_screen.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/ui/quiz_view.dart';
import 'package:kids_app/studio/art.dart';
import 'package:kids_app/studio/character_creator.dart';
import 'package:kids_app/studio/creations.dart';
import 'package:kids_app/studio/drawing_model.dart';
import 'package:kids_app/studio/picture_order.dart';
import 'package:kids_app/studio/scene_builder.dart';
import 'package:kids_app/studio/story_pictures.dart';
import 'package:kids_app/studio/studio_screens.dart';
import 'package:kids_app/studio/word_builder.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:io';

const _kid = ChildProfile(id: 'k1', nickname: 'سلمى', age: 5);

const _sizes = [(Size(320, 568), 1.6), (Size(390, 844), 1.0), (Size(844, 390), 1.0)];

Future<void> _show(WidgetTester t, Widget page, {Size size = const Size(390, 844), double scale = 1, bool still = false}) async {
  t.view.physicalSize = size;
  t.view.devicePixelRatio = 1;
  addTearDown(t.view.reset);
  await t.pumpWidget(MaterialApp(
    key: UniqueKey(),
    builder: (context, child) => MediaQuery(
      data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale), disableAnimations: still),
      child: Directionality(textDirection: TextDirection.rtl, child: child!),
    ),
    home: page,
  ));
  await t.pump(const Duration(seconds: 1));
}

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('every studio picture and scene background is in the app', () {
    for (final p in [...studioWordPictures, ...kScenePictures.values.map(studioArt), for (final r in kPictureSteps) for (final s in r.steps) studioArt(s.$1)]) {
      expect(File(p).existsSync(), isTrue, reason: p);
    }
    expect(kScenePictures.keys.toSet(), kSceneBackgrounds.keys.toSet());
    expect(emojiArt('🐱'), studioArt('cat'));
    expect(emojiArt('🎩'), isNull);
  });

  final pages = <String, Widget Function()>{
    'drawing': () => const DrawingScreen(child: _kid),
    'scene': () => const SceneBuilderScreen(child: _kid),
    'character': () => const CharacterCreatorScreen(child: _kid),
    'story': () => const PictureStoryScreen(child: _kid),
    'word': () => const WordBuilderScreen(child: _kid),
    'order': () => Scaffold(body: PictureOrderView(onFinished: (_) {})),
    'gallery': () => const ChildGalleryScreen(child: _kid),
    'books': () => const ColoringBooksScreen(child: _kid),
  };

  testWidgets('every section fits a small phone with large text, an upright phone and a sideways one', (t) async {
    for (final e in pages.entries) {
      for (final (size, scale) in _sizes) {
        await _show(t, e.value(), size: size, scale: scale);
        expect(t.takeException(), isNull, reason: '${e.key} at $size x$scale');
      }
    }
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 2));
  });

  testWidgets('drawing: the finished page frames the picture, and the child can keep drawing', (t) async {
    await _show(t, const DrawingScreen(), still: true);
    await t.drag(find.byWidgetPredicate((w) => w is GestureDetector && w.onPanDown != null), const Offset(80, 60));
    await t.pump();
    await t.tap(find.text('خلصت'));
    await t.pump();
    expect(find.byKey(const ValueKey('drawing_framed')), findsOneWidget);
    expect(find.byKey(const ValueKey('cheer_confetti')), findsNothing, reason: 'reduced motion: no confetti');
    await t.tap(find.byKey(const ValueKey('drawing_continue')));
    await t.pump();
    expect(find.byKey(const ValueKey('drawing_framed')), findsNothing);
  });

  testWidgets('drawing: the shapes are offered as pictures', (t) async {
    await _show(t, const DrawingScreen());
    await t.tap(find.byIcon(Icons.category_rounded));
    await t.pump(const Duration(milliseconds: 600));
    for (final id in kTemplates.keys) {
      expect(find.byKey(ValueKey('template_$id')), findsOneWidget, reason: id);
    }
  });

  testWidgets('character: surprise, undo and finished', (t) async {
    await _show(t, const CharacterCreatorScreen(child: _kid));
    VoidCallback? undo() => t.widget<FilledButton>(find.ancestor(of: find.text('تراجع'), matching: find.bySubtype<FilledButton>())).onPressed;
    expect(undo(), isNull);
    await t.scrollUntilVisible(find.text('فاجئني'), 120, scrollable: find.byType(Scrollable).last);
    await t.tap(find.text('فاجئني'));
    await t.pump();
    expect(undo(), isNotNull);
    await t.tap(find.text('خلصت'));
    await t.pump(const Duration(seconds: 3));
    expect(find.byKey(const ValueKey('studio_finished')), findsOneWidget);
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 2));
  });

  testWidgets('scene: pictures are added, a new place chosen, undone, and finished', (t) async {
    await _show(t, const SceneBuilderScreen(child: _kid), size: const Size(390, 844));
    await t.tap(find.byTooltip('قطة'));
    await t.pump(const Duration(seconds: 1));
    expect(find.byKey(const ValueKey('scene_item_0')), findsOneWidget);
    await t.tap(find.byTooltip('تراجع'));
    await t.pump();
    expect(find.byKey(const ValueKey('scene_item_0')), findsNothing);
    await t.tap(find.byTooltip('كلب'));
    await t.pump(const Duration(seconds: 1));
    await t.tap(find.text('خلصت'));
    await t.pump(const Duration(seconds: 3));
    expect(find.byKey(const ValueKey('studio_finished')), findsOneWidget);
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 2));
  });

  testWidgets('order the pictures: three rounds by pictures only give three results', (t) async {
    List<ItemResult>? results;
    final rounds = kPictureSteps.take(3).toList();
    await _show(t, Scaffold(body: PictureOrderView(random: Random(3), rounds: rounds, onFinished: (r) => results = r)));
    for (var i = 0; i < 3; i++) {
      // a wrong picture first in the first round
      if (i == 0) {
        await t.tap(find.byKey(ValueKey('order_card_${rounds[i].steps[2].$1}')));
        await t.pump();
      }
      for (final s in rounds[i].steps) {
        await t.tap(find.byKey(ValueKey('order_card_${s.$1}')));
        await t.pump(const Duration(milliseconds: 400));
      }
      await t.pump(const Duration(seconds: 2));
      await t.pump(const Duration(seconds: 2));
    }
    expect(results!.map((r) => r.skill), everyElement('sequence'));
    expect(results!.map((r) => r.ok), [false, true, true]);
  });

  testWidgets('picture story: surprise picks three and the story has an ending', (t) async {
    await _show(t, const PictureStoryScreen(child: _kid));
    await t.tap(find.text('فاجئني'));
    await t.pump(const Duration(seconds: 1));
    for (var i = 0; i < 2; i++) {
      await t.ensureVisible(find.text('التالي'));
      await t.tap(find.text('التالي'));
      await t.pump();
    }
    await t.ensureVisible(find.text('خلصت الحكاية'));
    await t.tap(find.text('خلصت الحكاية'));
    await t.pump(const Duration(seconds: 3));
    expect(find.byKey(const ValueKey('studio_finished')), findsOneWidget);
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 2));
  });

  testWidgets('empty gallery offers to start making', (t) async {
    await _show(t, const ChildGalleryScreen(child: _kid));
    await t.tap(find.byKey(const ValueKey('gallery_make')));
    await t.pump(const Duration(milliseconds: 100));
    await t.pump(const Duration(milliseconds: 600));
    expect(find.byType(DrawingScreen), findsOneWidget);
  });

  testWidgets('colouring books can be narrowed by kind', (t) async {
    await _show(t, const ColoringBooksScreen(child: _kid));
    expect(find.byKey(const ValueKey('book_b01')), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('group_numbers')));
    await t.pump();
    expect(find.byKey(const ValueKey('book_b01')), findsNothing);
    expect(find.byKey(const ValueKey('book_b40')), findsOneWidget);
  });
}
