import '../design/app_logo.dart';
import 'dart:async';
import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:flutter/material.dart';

import '../design/focusable_tap.dart';
import '../design/layout.dart';
import '../design/tokens.dart';
import '../journey/models.dart' show ChildProfile;
import '../l10n/strings.dart';
import '../parent_screens.dart';
import '../parent_settings.dart';
import '../rest_screen.dart';
import '../studio/cheer.dart';
import 'coloring_books.dart';
import 'coloring_canvas.dart';
import 'coloring_controller.dart';
import 'coloring_models.dart';
import 'coloring_print.dart';
import 'coloring_store.dart';
import 'region_map.dart';
import '../design/app_bar.dart';

/// Everything the colouring screens depend on, so tests can swap the books, the asset loader and the print path.
class ColoringEnv {
  final List<ColoringBook> books;
  final AssetBytesLoader? loader;

  /// Asks the grown-up (PIN) before printing. True = allowed.
  final Future<bool> Function(BuildContext) parentGate;

  /// Prints the ORIGINAL page of [book].
  final Future<void> Function(ColoringBook book, String page) printPage;
  const ColoringEnv({this.books = kColoringBooks, this.loader, this.parentGate = askParentForPrint, this.printPage = printColoringPage});
}

/// Printing is for the parent: with a PIN set it asks for the PIN, before the first PIN it asks the grown-up question.
Future<bool> askParentForPrint(BuildContext context) async {
  final hasPin = await ParentSettings.instance.hasPin();
  if (!context.mounted) return false;
  if (!hasPin) {
    return askParentQuestion(context, purposeAr: 'لطباعة الصفحة', purposeEn: 'to print the page');
  }
  final ok = await Navigator.push<bool>(context, MaterialPageRoute(builder: (_) => const PinEntryScreen(returnResult: true)));
  return ok == true;
}

/// A pill that opens the colouring books, placed next to the free-drawing entry.
class ColoringEntryPill extends StatelessWidget {
  final ChildProfile child;
  final ColoringEnv env;
  const ColoringEntryPill({super.key, required this.child, this.env = const ColoringEnv()});

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: tr2('كتب التلوين', 'Colouring books'),
      child: FocusableTap(
        key: const ValueKey('coloring_entry'),
        radius: 30,
        onTap: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => ColoringBooksScreen(child: child, env: env))),
        child: Container(
          constraints: const BoxConstraints(minHeight: 56, minWidth: 56),
          padding: const EdgeInsets.symmetric(horizontal: DS.s24, vertical: DS.s8),
          decoration: BoxDecoration(
            gradient: const LinearGradient(colors: [Color(0xFFFF8A4C), Color(0xFFFF5E8A)]),
            borderRadius: BorderRadius.circular(30),
            border: Border.all(color: Colors.white, width: 2),
            boxShadow: const [BoxShadow(color: Color(0x55000000), blurRadius: 4, offset: Offset(0, 2))],
          ),
          // shrinks on a narrow phone with large text instead of overflowing
          child: FittedBox(
            fit: BoxFit.scaleDown,
            child: Row(mainAxisSize: MainAxisSize.min, children: [
              const Icon(Icons.palette_rounded, color: Colors.white, size: 28),
              const SizedBox(width: DS.s8),
              Text(tr2('كتب التلوين', 'Colouring books'), style: DS.button.copyWith(color: Colors.white)),
            ]),
          ),
        ),
      ),
    );
  }
}

Widget _artFallback() => Container(
      color: DS.highlightSoft,
      alignment: Alignment.center,
      child: const Icon(Icons.brush_rounded, size: 48, color: DS.warning),
    );

/// 1. The books.
class ColoringBooksScreen extends StatefulWidget {
  final ChildProfile child;
  final ColoringEnv env;
  const ColoringBooksScreen({super.key, required this.child, this.env = const ColoringEnv()});

  @override
  State<ColoringBooksScreen> createState() => _ColoringBooksScreenState();
}

/// The kinds of colouring book, so a child can find one among many without reading a long list.
enum BookGroup { all, stories, letters, numbers, colors, shapes }

BookGroup bookGroupOf(ColoringBook b) => b.title.startsWith('حروفي') || b.id == 'b01'
    ? BookGroup.letters
    : b.title.startsWith('أرقامي')
        ? BookGroup.numbers
        : b.title.startsWith('ألواني')
            ? BookGroup.colors
            : b.title.startsWith('أشكالي')
                ? BookGroup.shapes
                : BookGroup.stories;

class _ColoringBooksScreenState extends State<ColoringBooksScreen> {
  BookGroup _group = BookGroup.all;
  final Map<String, int> _filled = {}; // book id -> pages with any fill
  final Map<String, int> _finished = {}; // book id -> pages coloured completely

  @override
  void initState() {
    super.initState();
    _reload();
  }

  Future<void> _reload() async {
    final out = <String, int>{}, fin = <String, int>{};
    for (final b in widget.env.books) {
      out[b.id] = (await ColoringStore.filledPages(widget.child.id, b.id)).length;
      fin[b.id] = (await ColoringStore.donePages(widget.child.id, b.id)).length;
    }
    if (mounted) {
      setState(() {
        _filled..clear()..addAll(out);
        _finished..clear()..addAll(fin);
      });
    }
  }

  Future<void> _open(ColoringBook b) async {
    if (await restIfTimeUp(context)) return;
    if (!mounted) return;
    await Navigator.push(context, MaterialPageRoute<void>(builder: (_) => ColoringPagesScreen(child: widget.child, book: b, env: widget.env)));
    _reload();
  }

  Widget _groups(Set<BookGroup> present) {
    (IconData, String, Color) look(BookGroup g) => switch (g) {
          BookGroup.all => (Icons.apps_rounded, tr2('الكل', 'All'), const Color(0xFF6D3FD1)),
          BookGroup.stories => (Icons.auto_stories_rounded, tr2('حكايات', 'Stories'), const Color(0xFFE5397B)),
          BookGroup.letters => (Icons.abc_rounded, tr2('حروف', 'Letters'), const Color(0xFF1E88E5)),
          BookGroup.numbers => (Icons.pin_rounded, tr2('أرقام', 'Numbers'), const Color(0xFF2E9E5B)),
          BookGroup.colors => (Icons.color_lens_rounded, tr2('ألوان', 'Colours'), const Color(0xFFE8730C)),
          BookGroup.shapes => (Icons.category_rounded, tr2('أشكال', 'Shapes'), const Color(0xFF00897B)),
        };
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.fromLTRB(DS.s12, DS.s8, DS.s12, 0),
      child: Row(children: [
        for (final g in BookGroup.values)
          if (g == BookGroup.all || present.contains(g))
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: DS.s4),
              child: FocusableTap(
                key: ValueKey('group_${g.name}'),
                radius: DS.rLarge,
                semanticLabel: look(g).$2,
                onTap: () => setState(() => _group = g),
                child: ExcludeSemantics(
                  child: Container(
                    constraints: const BoxConstraints(minWidth: 76, minHeight: 68),
                    padding: const EdgeInsets.symmetric(horizontal: DS.s8, vertical: DS.s4),
                    decoration: BoxDecoration(
                      color: _group == g ? look(g).$3 : Colors.white,
                      borderRadius: BorderRadius.circular(DS.rLarge),
                      border: Border.all(color: look(g).$3, width: 3),
                    ),
                    child: Column(mainAxisSize: MainAxisSize.min, children: [
                      Icon(look(g).$1, size: 32, color: _group == g ? Colors.white : look(g).$3),
                      Text(look(g).$2, style: DS.label.copyWith(color: _group == g ? Colors.white : DS.ink)),
                    ]),
                  ),
                ),
              ),
            ),
      ]),
    );
  }

  @override
  Widget build(BuildContext context) {
    final present = {for (final b in widget.env.books) bookGroupOf(b)};
    final books = [for (final b in widget.env.books) if (_group == BookGroup.all || bookGroupOf(b) == _group) b];
    return Scaffold(
      backgroundColor: DS.cream,
      appBar: RAppBar(title: Text(tr2('كتب التلوين', 'Colouring books')), centerTitle: true),
      body: Column(children: [
        if (present.length > 1) _groups(present),
        Expanded(child: LayoutBuilder(builder: (context, box) {
        // The card is sized from the screen: the whole cover is visible without scrolling and no white space is left
        // under the title, on a sideways phone and on a big screen alike.
        const logoBand = 40.0, titleHeight = 64.0, border = 4.0;
        final width = box.maxWidth - DS.s16 * 2;
        final coverRoom = (box.maxHeight - DS.s16 * 2 - logoBand - titleHeight - border).clamp(150.0, 420.0);
        final ideal = math.max(150.0, coverRoom * 0.75);
        final cols = ((width + DS.s16) / (ideal + DS.s16)).floor().clamp(2, 8);
        final tile = (width - DS.s16 * (cols - 1)) / cols;
        final cardHeight = logoBand + math.min(tile * 4 / 3, coverRoom) + titleHeight + border;
        if (books.isEmpty) {
          return Center(child: Text(tr2('لا توجد كتب بعد', 'No books yet'), style: DS.heading));
        }
        return GridView.builder(
          key: ValueKey('books_${_group.name}'),
          padding: const EdgeInsets.all(DS.s16),
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: cols, crossAxisSpacing: DS.s16, mainAxisSpacing: DS.s16, mainAxisExtent: cardHeight),
          itemCount: books.length,
          itemBuilder: (_, i) {
            final b = books[i];
            final done = _filled[b.id] ?? 0;
            final finished = _finished[b.id] ?? 0;
            return FocusableTap(
              key: ValueKey('book_${b.id}'),
              radius: DS.rLarge,
              semanticLabel: b.title,
              onTap: () => _open(b),
              child: Container(
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(DS.rLarge), border: Border.all(color: DS.border, width: 2), boxShadow: const [BoxShadow(color: Color(0x22000000), blurRadius: 6, offset: Offset(0, 3))]),
                clipBehavior: Clip.antiAlias,
                child: Column(children: [
                  // The logo sits on a purple band so it is always clear, then the WHOLE cover (never cropped), then the title.
                  Container(
                    width: double.infinity,
                    height: logoBand,
                    decoration: const BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF8A5CFF), DS.primary])),
                    child: Center(child: FittedBox(child: AppLogo(width: 80, key: ValueKey('book_logo_${b.id}')))),
                  ),
                  Expanded(
                    child: ExcludeSemantics(child: Image.asset(b.bannerAsset, key: ValueKey('book_cover_${b.id}'), fit: BoxFit.contain, width: double.infinity, errorBuilder: (_, _, _) => _artFallback())),
                  ),
                  SizedBox(
                    height: titleHeight,
                    width: double.infinity,
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: DS.s8, vertical: DS.s4),
                      child: FittedBox(
                        fit: BoxFit.scaleDown,
                        child: Column(mainAxisSize: MainAxisSize.min, children: [
                          Text(b.title, textAlign: TextAlign.center, maxLines: 2, overflow: TextOverflow.ellipsis, style: DS.cardTitle),
                          const SizedBox(height: DS.s4),
                          Row(mainAxisSize: MainAxisSize.min, children: [
                            const Icon(Icons.brush_rounded, size: 18, color: DS.accent),
                            const SizedBox(width: DS.s4),
                            Text('$done/${b.pages.length}', key: ValueKey('book_progress_${b.id}'), style: DS.label),
                            if (finished > 0) ...[
                              const SizedBox(width: DS.s8),
                              const Icon(Icons.check_circle_rounded, size: 18, color: Color(0xFF2E9E5B)),
                              const SizedBox(width: DS.s4),
                              Text('$finished', key: ValueKey('book_finished_${b.id}'), style: DS.label),
                            ],
                          ]),
                        ]),
                      ),
                    ),
                  ),
                ]),
              ),
            );
          },
        );
        })),
      ]),
    );
  }
}

/// 2. The pages of one book, each thumbnail showing the child's own colours.
class ColoringPagesScreen extends StatefulWidget {
  final ChildProfile child;
  final ColoringBook book;
  final ColoringEnv env;
  const ColoringPagesScreen({super.key, required this.child, required this.book, this.env = const ColoringEnv()});

  @override
  State<ColoringPagesScreen> createState() => _ColoringPagesScreenState();
}

class _ColoringPagesScreenState extends State<ColoringPagesScreen> {
  int _round = 0; // bumped after a page closes so thumbnails reload
  Map<String, int> _filled = {};
  Set<String> _done = {};

  @override
  void initState() {
    super.initState();
    _reload();
  }

  Future<void> _reload() async {
    final f = await ColoringStore.filledPages(widget.child.id, widget.book.id);
    final d = await ColoringStore.donePages(widget.child.id, widget.book.id);
    if (mounted) {
      setState(() {
        _filled = f;
        _done = d;
        _round++;
      });
    }
  }

  Future<void> _open(String page) async {
    if (await restIfTimeUp(context)) return;
    if (!mounted) return;
    await Navigator.push(context, MaterialPageRoute<void>(builder: (_) => ColoringPageScreen(child: widget.child, book: widget.book, page: page, env: widget.env)));
    _reload();
  }

  @override
  Widget build(BuildContext context) {
    final b = widget.book;
    return Scaffold(
      backgroundColor: DS.cream,
      appBar: RAppBar(title: Text(b.title), centerTitle: true),
      body: LayoutBuilder(builder: (context, box) {
        final cols = columnsFor(box.maxWidth - DS.s16 * 2, minTileWidth: 130, maxColumns: 8, gap: DS.s12);
        return GridView.builder(
          padding: const EdgeInsets.all(DS.s16),
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: cols, crossAxisSpacing: DS.s12, mainAxisSpacing: DS.s12, childAspectRatio: 0.74),
          itemCount: b.pages.length,
          itemBuilder: (_, i) {
            final p = b.pages[i];
            final started = (_filled[p] ?? 0) > 0;
            final finished = _done.contains(p);
            return FocusableTap(
              key: ValueKey('page_$p'),
              radius: DS.rMedium,
              semanticLabel: tr2('صفحة ${i + 1}', 'Page ${i + 1}'),
              onTap: () => _open(p),
              child: Container(
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(DS.rMedium), border: Border.all(color: started ? DS.accent : DS.border, width: started ? 3 : 2)),
                clipBehavior: Clip.antiAlias,
                child: Column(children: [
                  Expanded(child: ColoringThumbnail(key: ValueKey('thumb_${p}_$_round'), childId: widget.child.id, book: b, page: p, hasFills: started, loader: widget.env.loader)),
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: DS.s4),
                    child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                      Text('${i + 1}', style: DS.cardTitle),
                      if (finished) ...[const SizedBox(width: DS.s4), const Icon(Icons.check_circle_rounded, key: ValueKey('page_done_mark'), size: 18, color: Color(0xFF2E9E5B))] else if (started) ...[const SizedBox(width: DS.s4), const Icon(Icons.brush_rounded, size: 16, color: DS.accent)],
                    ]),
                  ),
                ]),
              ),
            );
          },
        );
      }),
    );
  }
}

/// The page picture; with colours it is composed from the page and the child's fills (cheap: sampled, not flood-filled).
class ColoringThumbnail extends StatefulWidget {
  final String childId;
  final ColoringBook book;
  final String page;
  final bool hasFills;
  final AssetBytesLoader? loader;
  const ColoringThumbnail({super.key, required this.childId, required this.book, required this.page, required this.hasFills, this.loader});

  @override
  State<ColoringThumbnail> createState() => _ColoringThumbnailState();
}

class _ColoringThumbnailState extends State<ColoringThumbnail> {
  ui.Image? _art, _fills;

  @override
  void initState() {
    super.initState();
    if (widget.hasFills) _compose();
  }

  Future<void> _compose() async {
    try {
      final load = widget.loader ?? (a) async => (await DefaultAssetBundle.of(context).load(a)).buffer.asUint8List();
      final state = await ColoringStore.load(widget.childId, widget.book.id, widget.page);
      final artBytes = await load(widget.book.pageAsset(widget.page));
      final maskBytes = await load(widget.book.maskAsset(widget.page));
      final codecA = await ui.instantiateImageCodec(artBytes, targetWidth: 240);
      final art = (await codecA.getNextFrame()).image;
      codecA.dispose();
      final codecM = await ui.instantiateImageCodec(maskBytes);
      final mask = (await codecM.getNextFrame()).image;
      codecM.dispose();
      final data = await mask.toByteData(format: ui.ImageByteFormat.rawRgba);
      final tw = art.width, th = art.height;
      final px = sampleFillThumbnail(maskWidth: mask.width, maskHeight: mask.height, maskRgba: data!.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes), fills: state.fills, thumbWidth: tw, thumbHeight: th);
      mask.dispose();
      final done = Completer<ui.Image>();
      ui.decodeImageFromPixels(px, tw, th, ui.PixelFormat.rgba8888, done.complete);
      final fills = await done.future;
      if (!mounted) {
        art.dispose();
        fills.dispose();
        return;
      }
      setState(() {
        _art = art;
        _fills = fills;
      });
    } catch (_) {
      // keep the plain picture
    }
  }

  @override
  void dispose() {
    _art?.dispose();
    _fills?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_art != null) {
      // the page keeps its own shape (like the plain picture below); b09's half page is tall and narrow
      return ExcludeSemantics(
        child: Center(
          child: AspectRatio(
            aspectRatio: _art!.width / _art!.height,
            child: RepaintBoundary(child: CustomPaint(painter: ColoringPainter(_art!, _fills), size: Size.infinite)),
          ),
        ),
      );
    }
    final asset = widget.book.pageAsset(widget.page);
    return ExcludeSemantics(
      child: widget.loader != null
          ? Container(color: Colors.white)
          : Image.asset(asset, fit: BoxFit.contain, cacheWidth: 300, filterQuality: FilterQuality.medium, errorBuilder: (_, _, _) => _artFallback()),
    );
  }
}

/// 3. One page to colour.
class ColoringPageScreen extends StatefulWidget {
  final ChildProfile child;
  final ColoringBook book;
  final String page;
  final ColoringEnv env;
  const ColoringPageScreen({super.key, required this.child, required this.book, required this.page, this.env = const ColoringEnv()});

  @override
  State<ColoringPageScreen> createState() => _ColoringPageScreenState();
}

class _ColoringPageScreenState extends State<ColoringPageScreen> {
  late final ColoringPageController _c = ColoringPageController(childId: widget.child.id, book: widget.book, page: widget.page, loader: widget.env.loader);
  final TransformationController _zoom = TransformationController();
  int _selected = 0;
  int _cheers = 0;

  @override
  void initState() {
    super.initState();
    _c.load();
  }

  /// The page after this one, or null on the last page.
  String? get _nextPage {
    final i = widget.book.pages.indexOf(widget.page);
    return i < 0 || i + 1 >= widget.book.pages.length ? null : widget.book.pages[i + 1];
  }

  Future<void> _openNext(String page) async {
    if (await restIfTimeUp(context)) return;
    if (!mounted) return;
    await Navigator.pushReplacement(context, MaterialPageRoute<void>(builder: (_) => ColoringPageScreen(child: widget.child, book: widget.book, page: page, env: widget.env)));
  }

  @override
  void dispose() {
    _zoom.dispose();
    _c.dispose();
    super.dispose();
  }

  /// A calm cheer the moment the last region is coloured. No score, no star pile: finishing is the reward.
  void _cheer() {
    if (!_c.justFinished || !mounted) return;
    _c.justFinished = false;
    setState(() => _cheers++);
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(SnackBar(
        key: const ValueKey('page_finished_cheer'),
        backgroundColor: const Color(0xFF2E9E5B),
        duration: const Duration(seconds: 4),
        content: Text(tr2('برافو! لوّنت الصفحة كلها 🎉', 'Well done! You coloured the whole page 🎉'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: Colors.white)),
      ));
  }

  Future<void> _confirmReset() async {
    final yes = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr2('نمسح كل الألوان؟', 'Clear all the colours?')),
        content: Text(tr2('الصفحة هترجع بيضاء من الأول.', 'The page will be white again.')),
        actionsAlignment: MainAxisAlignment.spaceEvenly,
        actions: [
          FilledButton(key: const ValueKey('reset_cancel'), style: FilledButton.styleFrom(minimumSize: const Size(110, 56)), onPressed: () => Navigator.pop(ctx, false), child: Text(tr2('لا', 'No'))),
          FilledButton.tonal(key: const ValueKey('reset_yes'), style: FilledButton.styleFrom(minimumSize: const Size(110, 56)), onPressed: () => Navigator.pop(ctx, true), child: Text(tr2('امسح', 'Clear'))),
        ],
      ),
    );
    if (yes == true) await _c.reset();
  }

  Future<void> _print() async {
    final allowed = await widget.env.parentGate(context);
    if (!allowed || !mounted) return;
    await widget.env.printPage(widget.book, widget.page);
  }

  Widget _buttons() {
    Widget btn(Key k, IconData icon, String label, VoidCallback? onTap) => FilledButton.tonalIcon(
          key: k,
          style: FilledButton.styleFrom(minimumSize: const Size(120, 56), textStyle: DS.button.copyWith(fontSize: 16)),
          onPressed: onTap,
          icon: Icon(icon),
          label: Text(label),
        );
    return ListenableBuilder(
      listenable: _c,
      builder: (_, _) => Wrap(alignment: WrapAlignment.center, spacing: DS.s8, runSpacing: DS.s8, children: [
        btn(const ValueKey('undo'), Icons.undo_rounded, tr2('تراجع', 'Undo'), _c.state.canUndo ? _c.undo : null),
        btn(const ValueKey('reset'), Icons.layers_clear_rounded, tr2('ابدأ من جديد', 'Start over'), _c.state.isEmpty ? null : _confirmReset),
        if (_c.state.done && _nextPage != null) btn(const ValueKey('next_page'), Icons.arrow_forward_rounded, tr2('الصفحة التالية', 'Next page'), () => _openNext(_nextPage!)),
      ]),
    );
  }

  @override
  Widget build(BuildContext context) {
    final index = widget.book.pages.indexOf(widget.page) + 1;
    final canvas = Stack(fit: StackFit.expand, children: [
      ColoringCanvas(controller: _c, color: Color(kColoringSwatches[_selected].$1), transform: _zoom, onFilled: _cheer),
      // a burst of confetti over the page the moment it is finished; it takes no touches
      if (_cheers > 0) IgnorePointer(child: Cheer(key: ValueKey('page_cheer_$_cheers'), child: const SizedBox.expand())),
    ]);
    return Scaffold(
      backgroundColor: DS.cream,
      appBar: RAppBar(
        title: Text('${widget.book.title}  ·  $index'),
        actions: [
          ListenableBuilder(
            listenable: _zoom,
            builder: (_, _) => _zoom.value.getMaxScaleOnAxis() > 1.01
                ? IconButton(key: const ValueKey('zoom_reset'), iconSize: 30, tooltip: tr2('الصفحة كاملة', 'Whole page'), icon: const Icon(Icons.fit_screen_rounded), onPressed: () => _zoom.value = Matrix4.identity())
                : const SizedBox.shrink(),
          ),
          IconButton(key: const ValueKey('print'), iconSize: 30, tooltip: tr2('اطبع الصفحة (للأهل)', 'Print the page (parents)'), icon: const Icon(Icons.print_rounded), onPressed: _print),
        ],
      ),
      body: SafeArea(
        child: LayoutBuilder(builder: (context, box) {
          final wide = box.maxWidth > box.maxHeight * 1.1;
          final palette = ColoringPalette(selected: _selected, onSelect: (i) => setState(() => _selected = i), size: wide ? 52 : 50);
          if (wide) {
            return Row(children: [
              Expanded(child: canvas),
              Container(
                width: 232,
                color: Colors.white,
                child: SingleChildScrollView(padding: const EdgeInsets.all(DS.s12), child: Column(children: [palette, const SizedBox(height: DS.s16), _buttons()])),
              ),
            ]);
          }
          return Column(children: [
            Expanded(child: canvas),
            Container(
              color: Colors.white,
              padding: const EdgeInsets.fromLTRB(DS.s8, DS.s8, DS.s8, DS.s8),
              child: Column(mainAxisSize: MainAxisSize.min, children: [palette, const SizedBox(height: DS.s8), _buttons()]),
            ),
          ]);
        }),
      ),
    );
  }
}

