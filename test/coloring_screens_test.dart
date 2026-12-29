import 'package:kids_app/coloring/coloring_books.dart';
import 'dart:io';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/coloring/coloring_canvas.dart';
import 'package:kids_app/coloring/coloring_controller.dart';
import 'package:kids_app/coloring/coloring_models.dart';
import 'package:kids_app/coloring/coloring_page_state.dart';
import 'package:kids_app/coloring/coloring_print.dart';
import 'package:kids_app/coloring/coloring_screens.dart';
import 'package:kids_app/coloring/coloring_store.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:shared_preferences/shared_preferences.dart';

// The tiny fixture page: 60x80, a box with a divider. Left half = region 0xC80A0A, right half = 0x0AC80A,
// outside = background (white in the mask), lines are black.
const _left = 0xC80A0A, _right = 0x0AC80A;
const _book = ColoringBook(id: 't1', title: 'كتاب تجريبي', ageMin: 3, ageMax: 6, pages: ['p01', 'p02']);
const _kid = ChildProfile(id: 'kid1', nickname: 'سلمى', age: 5);

Future<Uint8List> _fixtureLoader(String asset) => File(asset.contains('/masks/') ? 'test/fixtures/coloring_tiny/mask.png' : 'test/fixtures/coloring_tiny/art.png').readAsBytes();

class _Printed {
  final List<(String, String)> calls = [];
  bool allow = true;
  ColoringEnv env() => ColoringEnv(
        books: const [_book],
        loader: _fixtureLoader,
        parentGate: (_) async => allow,
        printPage: (b, p) async => calls.add((b.id, p)),
      );
}

/// Real async work (image decoding, the store) does not move under the fake clock: let it run, then pump.
Future<void> _settle(WidgetTester t) async {
  for (var i = 0; i < 12; i++) {
    await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 60)));
    await t.pump();
  }
  await t.pump(const Duration(milliseconds: 500)); // route transitions
}

/// Waits (real time, up to ~5 s) until [done] is true; for work whose length depends on how busy the machine is.
Future<void> _until(WidgetTester t, bool Function() done) async {
  for (var i = 0; i < 100 && !done(); i++) {
    await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 50)));
    await t.pump();
  }
}

Future<void> _tapFraction(WidgetTester t, Finder f, double fx, double fy) async {
  final r = t.getRect(f);
  await t.tapAt(Offset(r.left + r.width * fx, r.top + r.height * fy));
  await _settle(t);
}

Future<Map<int, int>> _saved(WidgetTester t, [String page = 'p01']) async => (await t.runAsync(() => ColoringStore.load('kid1', 't1', page)))!.fills;

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppLocale.instance.set('ar');
  });

  testWidgets('a page is done when every region is coloured; undo or reset clears it; the flag is stored', (t) async {
    final saved = <String>[];
    final c = ColoringPageController(childId: 'kid1', book: _book, page: 'p01', loader: _fixtureLoader, loadState: () async => ColoringPageState(), saveState: (st) async => saved.add(st.toJson()));
    addTearDown(c.dispose);
    await t.runAsync(c.load);
    final w = c.map!.width, h = c.map!.height;
    // left half and right half of the fixture are the two regions (see tap mapping tests)
    await t.runAsync(() => c.fillAt((w * 0.2).round(), h ~/ 2, 0xFFE53935));
    expect(c.state.done, isFalse);
    expect(c.justFinished, isFalse);
    await t.runAsync(() => c.fillAt((w * 0.8).round(), h ~/ 2, 0xFF42A5F5));
    expect(c.state.done, isTrue);
    expect(c.justFinished, isTrue, reason: 'the cheer fires once, on the fill that finished it');
    expect(ColoringPageState.fromJson(saved.last).done, isTrue);
    c.justFinished = false;
    await t.runAsync(() => c.fillAt((w * 0.8).round(), h ~/ 2, 0xFF00FF00)); // recolour: still done, no second cheer
    expect(c.state.done, isTrue);
    expect(c.justFinished, isFalse);
    await t.runAsync(c.undo);
    await t.runAsync(c.undo);
    expect(c.state.done, isFalse);
    expect(ColoringPageState.fromJson(saved.last).done, isFalse);
  });

  group('tap mapping', () {
    test('pagePixelFromLocal maps the shown page onto image pixels and rejects outside', () {
      const shown = Size(300, 400);
      expect(pagePixelFromLocal(const Offset(0, 0), shown, 60, 80), (x: 0, y: 0));
      expect(pagePixelFromLocal(const Offset(150, 200), shown, 60, 80), (x: 30, y: 40));
      expect(pagePixelFromLocal(const Offset(299.9, 399.9), shown, 60, 80), (x: 59, y: 79));
      expect(pagePixelFromLocal(const Offset(300, 10), shown, 60, 80), isNull);
      expect(pagePixelFromLocal(const Offset(-1, 10), shown, 60, 80), isNull);
      expect(pagePixelFromLocal(const Offset(10, 10), Size.zero, 60, 80), isNull);
    });

    test('fitAspect keeps the page proportions inside the box', () {
      expect(fitAspect(const Size(400, 400), 0.75), const Size(300, 400));
      expect(fitAspect(const Size(300, 800), 0.75), const Size(300, 400));
      expect(fitAspect(Size.zero, 0.75), Size.zero);
    });
  });

  testWidgets('tap mapping stays exact when the page is zoomed and panned', (t) async {
    final c = ColoringPageController(childId: 'kid1', book: _book, page: 'p01', loader: _fixtureLoader, loadState: () async => ColoringPageState(), saveState: (_) async {});
    final zoom = TransformationController();
    addTearDown(() {
      zoom.dispose();
      c.dispose();
    });
    await t.pumpWidget(MaterialApp(home: Scaffold(body: ColoringCanvas(controller: c, color: const Color(0xFFE53935), transform: zoom))));
    await t.runAsync(c.load);
    await _settle(t);
    final page = find.byKey(const ValueKey('coloring_page'));
    expect(page, findsOneWidget);

    // unzoomed: right of the divider fills the right region only
    await _tapFraction(t, page, 0.7, 0.5);
    expect(c.state.fills.keys, [_right]);
    await t.runAsync(c.undo);
    await _settle(t);

    // zoom 2.5x around the middle of the viewport, then the same page fractions must hit the same regions
    final vp = t.getRect(find.byType(InteractiveViewer));
    const s = 2.5;
    zoom.value = Matrix4.identity()
      ..translateByDouble(vp.center.dx * (1 - s), vp.center.dy * (1 - s), 0, 1)
      ..scaleByDouble(s, s, 1, 1);
    await t.pump();
    final zoomed = t.getRect(page);
    expect(vp.contains(Offset(zoomed.left + zoomed.width * 0.3, zoomed.top + zoomed.height * 0.5)), isTrue);
    await _tapFraction(t, page, 0.3, 0.5);
    expect(c.state.fills.keys, [_left]);
    await _tapFraction(t, page, 0.7, 0.45);
    expect(c.state.fills.keys.toSet(), {_left, _right});

    // a panned view (shifted 60 px left): still the same fraction -> same region
    await t.runAsync(c.reset);
    zoom.value = Matrix4.identity()
      ..translateByDouble(vp.center.dx * (1 - s) - 60, vp.center.dy * (1 - s), 0, 1)
      ..scaleByDouble(s, s, 1, 1);
    await t.pump();
    await _tapFraction(t, page, 0.3, 0.5);
    expect(c.state.fills.keys, [_left]);

    // outside the box (the background) and on the box line fill nothing new
    await t.runAsync(c.reset);
    await _tapFraction(t, page, 0.04, 0.5);
    expect(c.state.isEmpty, isTrue, reason: 'background is paper, not fillable');
  });

  testWidgets('line art stays above the fills: the painter multiplies the art over the fill layer', (t) async {
    final c = ColoringPageController(childId: 'kid1', book: _book, page: 'p01', loader: _fixtureLoader, loadState: () async => ColoringPageState(), saveState: (_) async {});
    addTearDown(c.dispose);
    await t.pumpWidget(MaterialApp(home: Scaffold(body: ColoringCanvas(controller: c, color: Colors.red, transform: TransformationController()))));
    await t.runAsync(c.load);
    await _settle(t);
    await _tapFraction(t, find.byKey(const ValueKey('coloring_page')), 0.7, 0.5);
    final paint = t.widget<CustomPaint>(find.descendant(of: find.byKey(const ValueKey('coloring_page')), matching: find.byType(CustomPaint)).first);
    final painter = paint.painter! as ColoringPainter;
    expect(painter.fills, isNotNull);
    expect(painter.art.width, 60);
    // read back the composed pixels: the box line (x=50, y=40) stays black, the inside right of the divider is red
    await t.runAsync(() async {
      final rec = (await _compose(painter));
      int px(int x, int y) {
        final o = (y * 60 + x) * 4;
        return (rec[o] << 16) | (rec[o + 1] << 8) | rec[o + 2];
      }

      expect(px(50, 40), 0x000000, reason: 'the outer line is still black');
      expect(px(30, 40), 0x000000, reason: 'the divider is still black');
      expect(px(40, 40) >> 16, greaterThan(200), reason: 'filled area is red');
      expect(px(20, 40), 0xFFFFFF, reason: 'the left region was not filled');
      expect(px(3, 3), 0xFFFFFF, reason: 'paper stays white');
    });
  });

  group('screens', () {
    Future<void> openBooks(WidgetTester t, _Printed p) async {
      await t.pumpWidget(MaterialApp(home: ColoringBooksScreen(child: _kid, env: p.env())));
      await _settle(t);
    }

    testWidgets('books list -> page grid -> colouring screen; a fill autosaves and shows as progress', (t) async {
      final p = _Printed();
      await openBooks(t, p);
      expect(find.text('كتاب تجريبي'), findsOneWidget);
      expect(find.byKey(const ValueKey('book_progress_t1')), findsOneWidget);
      expect(t.widget<Text>(find.byKey(const ValueKey('book_progress_t1'))).data, '0/2');

      await t.tap(find.byKey(const ValueKey('book_t1')));
      await _settle(t);
      expect(find.byKey(const ValueKey('page_p01')), findsOneWidget);
      expect(find.byKey(const ValueKey('page_p02')), findsOneWidget);

      await t.tap(find.byKey(const ValueKey('page_p01')));
      await _settle(t);
      expect(find.byKey(const ValueKey('coloring_page')), findsOneWidget);
      expect(find.byKey(const ValueKey('swatch_11')), findsOneWidget, reason: '12 large swatches');

      await t.tap(find.byKey(const ValueKey('swatch_6')));
      await t.pump();
      await _tapFraction(t, find.byKey(const ValueKey('coloring_page')), 0.3, 0.5);
      expect(await _saved(t), {_left: 0xFF42A5F5}, reason: 'autosaved after the fill');
      expect(await _saved(t, 'p02'), isEmpty);

      // back to the grid: the page is marked; back to the books: progress 1/2
      await t.tap(find.byType(BackButton));
      await _settle(t);
      expect(find.byKey(const ValueKey('page_p01')), findsOneWidget);
      expect(find.descendant(of: find.byKey(const ValueKey('page_p01')), matching: find.byIcon(Icons.brush_rounded)), findsOneWidget);
      expect(find.descendant(of: find.byKey(const ValueKey('page_p02')), matching: find.byIcon(Icons.brush_rounded)), findsNothing);
      final thumb = find.descendant(of: find.byKey(const ValueKey('page_p01')), matching: find.byType(CustomPaint));
      await _until(t, () => t.widgetList<CustomPaint>(thumb).any((w) => w.painter is ColoringPainter));
      expect(thumb, findsWidgets);
      expect(t.widgetList<CustomPaint>(thumb).any((w) => w.painter is ColoringPainter && (w.painter! as ColoringPainter).fills != null), isTrue, reason: 'thumbnail shows the child\'s colours');
      final painted = find.descendant(of: find.byKey(const ValueKey('page_p01')), matching: find.byWidgetPredicate((w) => w is CustomPaint && w.painter is ColoringPainter));
      final art = (t.widget<CustomPaint>(painted).painter! as ColoringPainter).art;
      final box = t.getSize(painted);
      expect(box.width / box.height, closeTo(art.width / art.height, 0.02), reason: 'the coloured thumbnail is not stretched');
      await t.tap(find.byType(BackButton));
      await _settle(t);
      expect(t.widget<Text>(find.byKey(const ValueKey('book_progress_t1'))).data, '1/2');
    });

    testWidgets('reopening the page restores the colours; undo and reset (with confirm) work', (t) async {
      await t.runAsync(() => ColoringStore.save('kid1', 't1', 'p01', ColoringPageState()..fill(_right, 0xFFE53935)));
      final p = _Printed();
      await t.pumpWidget(MaterialApp(home: ColoringPageScreen(child: _kid, book: _book, page: 'p01', env: p.env())));
      await _settle(t);
      expect(await _saved(t), {_right: 0xFFE53935});
      final page = find.byKey(const ValueKey('coloring_page'));

      // undo is not available for fills from a previous visit, reset is
      expect(t.widget<FilledButton>(find.byKey(const ValueKey('undo'))).onPressed, isNull);
      await _tapFraction(t, page, 0.3, 0.5);
      expect((await _saved(t)).length, 2);
      await t.tap(find.byKey(const ValueKey('undo')));
      await _settle(t);
      expect(await _saved(t), {_right: 0xFFE53935}, reason: 'undo removed only the last fill');

      await t.tap(find.byKey(const ValueKey('reset')));
      await t.pumpAndSettle();
      await t.tap(find.byKey(const ValueKey('reset_cancel')));
      await _settle(t);
      expect((await _saved(t)).length, 1, reason: 'cancel keeps the colours');

      await t.tap(find.byKey(const ValueKey('reset')));
      await t.pumpAndSettle();
      await t.tap(find.byKey(const ValueKey('reset_yes')));
      await _settle(t);
      expect(await _saved(t), isEmpty);
      expect((await t.runAsync(() => SharedPreferences.getInstance()))!.containsKey('coloring_kid1_t1_p01'), isFalse);
    });

    testWidgets('print is parent-only: refused without the parent, prints the ORIGINAL page when allowed', (t) async {
      final p = _Printed()..allow = false;
      await t.pumpWidget(MaterialApp(home: ColoringPageScreen(child: _kid, book: _book, page: 'p02', env: p.env())));
      await _settle(t);
      await t.tap(find.byKey(const ValueKey('print')));
      await _settle(t);
      expect(p.calls, isEmpty);
      p.allow = true;
      await t.tap(find.byKey(const ValueKey('print')));
      await _settle(t);
      expect(p.calls, [('t1', 'p02')]);
    });

    for (final (name, size) in [('phone portrait', const Size(360, 740)), ('phone landscape', const Size(740, 360)), ('tablet', const Size(1024, 768)), ('narrow 320', const Size(320, 568))]) {
      testWidgets('colouring screen fits $name without overflow, in Arabic and English', (t) async {
        t.view.physicalSize = size;
        t.view.devicePixelRatio = 1;
        addTearDown(t.view.reset);
        for (final lang in ['ar', 'en']) {
          await AppLocale.instance.set(lang);
          await t.pumpWidget(const SizedBox()); // a fresh page (and controller) for each language
          await t.pumpWidget(MaterialApp(home: ColoringPageScreen(child: _kid, book: _book, page: 'p01', env: _Printed().env())));
          await _settle(t);
          expect(t.takeException(), isNull, reason: '$name $lang');
          await _tapFraction(t, find.byKey(const ValueKey('coloring_page')), 0.7, 0.5);
          expect((await _saved(t)).keys, [_right], reason: '$name $lang');
          await t.runAsync(() => ColoringStore.forgetChild('kid1'));
        }
        await AppLocale.instance.set('ar');
      });
    }
  });

  group('print source separation', () {
    const book = ColoringBook(id: 'b15', title: 'x', ageMin: 4, ageMax: 6, pages: ['p01']);

    test('the print source is the original page asset, never the mask', () {
      expect(coloringPrintSource(book, 'p01'), 'assets/coloring/b15/p01.png');
      expect(coloringPrintSource(book, 'p01'), isNot(contains('masks')));
      expect(isPrintablePageAsset(book.pageAsset('p01')), isTrue);
      expect(isPrintablePageAsset(book.maskAsset('p01')), isFalse);
      expect(isPrintablePageAsset(book.bannerAsset), isFalse);
      expect(isPrintablePageAsset('assets/other/p01.png'), isFalse);
    });

    test('the PDF is built from exactly the page asset and refuses a mask', () async {
      final asked = <String>[];
      Future<ByteData> loader(String a) async {
        asked.add(a);
        final b = await File('test/fixtures/coloring_tiny/art.png').readAsBytes();
        return ByteData.sublistView(b);
      }

      final pdf = await buildColoringPrintPdf(coloringPrintSource(book, 'p01'), loader: loader);
      expect(asked, ['assets/coloring/b15/p01.png']);
      expect(String.fromCharCodes(pdf.sublist(0, 5)), '%PDF-');
      await expectLater(buildColoringPrintPdf(book.maskAsset('p01'), loader: loader), throwsArgumentError);
      expect(asked.length, 1, reason: 'a mask is never even loaded');
    });

    test('the colouring screen code never hands a mask or the fills to the printer', () {
      final src = File('lib/coloring/coloring_screens.dart').readAsStringSync();
      expect(RegExp(r'printPage\(widget\.book, widget\.page\)').hasMatch(src), isTrue, reason: 'only (book, page) goes to the print callback');
      final printSrc = File('lib/coloring/coloring_print.dart').readAsStringSync();
      expect(printSrc.contains('maskAsset'), isFalse);
      expect(printSrc.contains('RegionMap'), isFalse);
      expect(printSrc.contains('ColoringPageState'), isFalse);
    });
  });
}

/// Composes what the painter draws into RGBA bytes (the same calls the canvas makes) to check the layering.
Future<Uint8List> _compose(ColoringPainter p) async {
  final recorder = PictureRecorder();
  final canvas = Canvas(recorder);
  p.paint(canvas, Size(p.art.width.toDouble(), p.art.height.toDouble()));
  final img = await recorder.endRecording().toImage(p.art.width, p.art.height);
  final data = await img.toByteData(format: ImageByteFormat.rawRgba);
  return data!.buffer.asUint8List();

  for (final size in const [Size(844, 390), Size(932, 430), Size(1366, 1024), Size(1536, 760), Size(390, 844)]) {
    testWidgets('books: the whole cover is on screen and nothing is left empty at ${size.width}x${size.height}', (t) async {
      t.view.physicalSize = size;
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      SharedPreferences.setMockInitialValues({});
      await t.pumpWidget(const MaterialApp(home: ColoringBooksScreen(child: _kid)));
      await t.pumpAndSettle();
      final book = kColoringBooks.first.id;
      final card = t.getRect(find.byKey(ValueKey('book_$book')));
      final cover = t.getRect(find.byKey(ValueKey('book_cover_$book')));
      expect(card.bottom, lessThanOrEqualTo(size.height));
      expect(cover.height, greaterThanOrEqualTo(150 - 0.5));
      expect(card.bottom - cover.bottom, lessThanOrEqualTo(68));
      expect(t.takeException(), isNull);
    });
  }
}
