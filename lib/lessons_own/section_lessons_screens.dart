import 'package:flutter/material.dart';

import '../design/picture_stage.dart';
import '../journey/models.dart';
import '../l10n/strings.dart';
import '../rest_screen.dart';
import '../session_manager.dart';
import '../studio/studio_screens.dart' show StudioScreen;
import '../subscription/free_taste.dart';
import '../subscription/gate.dart';
import 'own_lessons.dart';
import 'own_lessons_screens.dart';
import '../design/app_bar.dart';

/// The owner's videos that have their own section: the drawing lessons («ارسم معايا») and the cartoon series. Both come
/// from lessons.json, so new ones appear without a new version of the app, and only the cards on screen are built (and
/// their pictures loaded), so hundreds of them stay light.

/// The name of a drawing level on screen. No ages are written: the child's own step simply comes first.
String drawingLevelLabel(DrawingLevel level) => switch (level) {
      DrawingLevel.first => tr2('🖍️ أول رسمة', '🖍️ First drawings'),
      DrawingLevel.second => tr2('🎨 رسمة وألوان', '🎨 Draw and colour'),
      DrawingLevel.third => tr2('🖼️ لوحة كاملة', '🖼️ Whole pictures'),
    };

/// «ارسم معايا»: one level at a time (the child's own first), with free drawing one tap away. A finished lesson earns the
/// usual video star.
class DrawingLessonsScreen extends StatelessWidget {
  final ChildProfile child;

  /// Tests: load from here instead of [OwnLessons.load].
  final Future<LessonsResult> Function()? loader;
  const DrawingLessonsScreen({super.key, required this.child, this.loader});

  @override
  Widget build(BuildContext context) => _SectionPage(
        title: tr2('ارسم معايا', 'Draw with me'),
        keyName: 'drawing',
        loader: loader,
        starsFor: child.id,
        groups: (lessons) => [
          for (final e in drawingByLevel(lessons, child.age).entries) (id: 'drawing_level_${e.key.name}', label: drawingLevelLabel(e.key), lessons: e.value),
        ],
        extra: _FreeDrawing(child: child),
      );
}

/// The cartoon series, episode after episode. Watching a cartoon earns no star (stars are for doing, not for watching a
/// film). First the shelf: one cover for each series; tapping a cover opens its episodes.
class CartoonSeriesScreen extends StatelessWidget {
  final ChildProfile child;

  /// Tests: load from here instead of [OwnLessons.load].
  final Future<LessonsResult> Function()? loader;
  const CartoonSeriesScreen({super.key, required this.child, this.loader});

  @override
  Widget build(BuildContext context) => _SectionPage(
        title: tr2('مسلسل كرتوني', 'Cartoon series'),
        keyName: 'series',
        loader: loader,
        shelf: true,
        groups: (lessons) => [
          for (final (i, e) in episodesBySeries(lessons, child.age).entries.indexed) (id: 'series_$i', label: e.key.isEmpty ? tr2('حلقات', 'Episodes') : e.key, lessons: e.value),
        ],
      );
}

typedef _Group = ({String id, String label, List<OwnLesson> lessons});

class _SectionPage extends StatefulWidget {
  final String title;
  final String keyName;
  final Future<LessonsResult> Function()? loader;
  final List<_Group> Function(List<OwnLesson>) groups;

  /// The child who earns a star for a video watched through; null = no stars here.
  final String? starsFor;

  /// A button in the top bar, always in sight.
  final Widget? extra;

  /// Show the groups as covers first, instead of tabs.
  final bool shelf;
  const _SectionPage({required this.title, required this.keyName, required this.groups, this.loader, this.starsFor, this.extra, this.shelf = false});

  @override
  State<_SectionPage> createState() => _SectionPageState();
}

class _SectionPageState extends State<_SectionPage> {
  late Future<LessonsResult> _future = (widget.loader ?? OwnLessons.load)();
  String? _group;
  final _session = SessionManager.instance;

  @override
  void initState() {
    super.initState();
    _session.reason.addListener(_checkRest);
  }

  @override
  void dispose() {
    _session.reason.removeListener(_checkRest);
    super.dispose();
  }

  /// Acts only while this list is the visible screen, so a video that is playing always finishes first.
  void _checkRest() {
    final reason = _session.reason.value;
    if (reason == null || !mounted) return;
    if (ModalRoute.of(context)?.isCurrent != true) return;
    goToRest(context, reason);
  }

  void _retry() => setState(() {
        _future = (widget.loader ?? OwnLessons.load)();
      });

  Future<void> _play(List<OwnLesson> list, int index) async {
    if (!await ensureUnlocked(context, TasteKind.video, 'lessons', list[index].id)) return;
    if (!mounted) return;
    if (_session.reason.value != null) return _checkRest(); // already up: the notifier only reports changes
    await Navigator.push<void>(context, MaterialPageRoute<void>(builder: (_) => OwnLessonPlayer(playlist: list, index: index, childId: widget.starsFor)));
    if (mounted) _checkRest();
  }

  @override
  Widget build(BuildContext context) {
    // A sideways phone is short: the tabs move up into the top bar and the cards get smaller, so two rows show whole.
    final short = MediaQuery.sizeOf(context).height < 500;
    return FutureBuilder<LessonsResult>(
      future: _future,
      builder: (context, snap) {
        final waiting = snap.connectionState != ConnectionState.done;
        final r = snap.data ?? const LessonsResult(LessonsState.failed, []);
        final groups = waiting ? const <_Group>[] : widget.groups(r.lessons);
        final selected = groups.isEmpty ? null : groups.firstWhere((g) => g.id == _group, orElse: () => groups.first);
        final onShelf = widget.shelf && selected != null && !groups.any((g) => g.id == _group);
        final inSeries = widget.shelf && selected != null && !onShelf;
        final tabs = !widget.shelf && groups.length > 1
            ? SizedBox(
                height: short ? 56 : 64,
                child: ListView(
                  key: ValueKey('${widget.keyName}_chips'),
                  scrollDirection: Axis.horizontal,
                  padding: EdgeInsets.symmetric(horizontal: short ? 0 : 16, vertical: short ? 4 : 8),
                  children: [
                    for (final g in groups) LessonChip(keyName: g.id, label: g.label, count: g.lessons.length, on: g.id == selected!.id, onTap: () => setState(() => _group = g.id)),
                  ],
                ),
              )
            : null;
        return PopScope(
          canPop: !inSeries,
          onPopInvokedWithResult: (popped, _) {
            if (!popped) setState(() => _group = null);
          },
          child: Scaffold(
          extendBodyBehindAppBar: true,
          appBar: RAppBar(
            leading: inSeries ? BackButton(key: const ValueKey('series_back'), onPressed: () => setState(() => _group = null)) : null,
            backgroundColor: Colors.transparent,
            elevation: 0,
            foregroundColor: Colors.white,
            centerTitle: true,
            titleSpacing: short && tabs != null ? 0 : null,
            title: short && tabs != null
                ? tabs
                : Text(inSeries ? selected.label : widget.title, style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 26, color: Colors.white, shadows: [Shadow(color: Color(0x88000000), blurRadius: 6)])),
            actions: [if (widget.extra != null) Padding(padding: const EdgeInsetsDirectional.only(start: 8, end: 8), child: widget.extra)],
          ),
          body: PictureBackdrop(
            child: SafeArea(
              child: Builder(
                builder: (context) {
                  if (waiting) return const Center(child: CircularProgressIndicator(color: Colors.white));
                  if (selected == null) {
                    final offline = r.state == LessonsState.failed;
                    return LessonsMessage(
                      keyName: offline ? 'lessons_failed' : 'lessons_empty',
                      icon: offline ? Icons.wifi_off_rounded : Icons.video_library_outlined,
                      title: offline ? tr2('لا يوجد اتصال', 'No connection') : tr2('لا توجد فيديوهات بعد', 'No videos yet'),
                      text: offline ? tr2('تحتاج الفيديوهات إلى الإنترنت. تحقق من الاتصال وحاول مرة أخرى.', 'The videos need the internet. Check your connection and try again.') : tr2('لا توجد فيديوهات في هذا القسم الآن.', 'There are no videos in this section right now.'),
                      onRetry: offline ? _retry : null,
                    );
                  }
                  if (onShelf) return _SeriesShelf(groups: groups, onTap: (id) => setState(() => _group = id));
                  final shown = selected.lessons;
                  return Column(
                    children: [
                      if (!short && tabs != null) tabs,
                      if (r.fromCache)
                        Container(
                          key: const ValueKey('lessons_cached'),
                          margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                          decoration: BoxDecoration(color: Colors.white.withAlpha(225), borderRadius: BorderRadius.circular(14)),
                          child: Text(tr2('لا يوجد اتصال الآن: هذه القائمة المحفوظة.', 'No connection right now: this is the saved list.'), style: const TextStyle(fontSize: 13, color: Color(0xFF3A2A6E), fontWeight: FontWeight.w700)),
                        ),
                      Expanded(
                        child: LayoutBuilder(
                          builder: (context, box) => GridView.builder(
                            // a key per tab: another one starts at its top
                            key: ValueKey('${widget.keyName}_grid_${selected.id}'),
                            padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                            gridDelegate: lessonGridDelegate(context, box.maxWidth - 32, compact: short),
                            itemCount: shown.length,
                            itemBuilder: (context, i) => LessonCard(lesson: shown[i], onTap: () => _play(shown, i)),
                          ),
                        ),
                      ),
                    ],
                  );
                },
              ),
            ),
          ),
          ),
        );
      },
    );
  }
}

/// The series, one cover each.
class _SeriesShelf extends StatelessWidget {
  final List<_Group> groups;
  final void Function(String id) onTap;
  const _SeriesShelf({required this.groups, required this.onTap});

  @override
  Widget build(BuildContext context) => LayoutBuilder(
        builder: (context, box) {
          final sideways = box.maxWidth > box.maxHeight;
          final columns = box.maxWidth > 900 ? 3 : (sideways || box.maxWidth > 560 ? 2 : 1);
          return GridView.builder(
            key: const ValueKey('series_shelf'),
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
            gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: columns, crossAxisSpacing: 16, mainAxisSpacing: 16, childAspectRatio: 1.45),
            itemCount: groups.length,
            itemBuilder: (context, i) {
              final g = groups[i];
              final first = g.lessons.first;
              final cover = (first.seriesCoverWide ?? first.seriesCover ?? first.poster).toString();
              return Semantics(
                button: true,
                label: g.label,
                child: GestureDetector(
                  key: ValueKey('series_cover_${g.id}'),
                  onTap: () => onTap(g.id),
                  child: Container(
                    clipBehavior: Clip.antiAlias,
                    decoration: BoxDecoration(color: const Color(0xFF3A2A6E), borderRadius: BorderRadius.circular(24), border: Border.all(color: Colors.white, width: 4), boxShadow: const [BoxShadow(color: Color(0x55000000), blurRadius: 10, offset: Offset(0, 5))]),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Expanded(child: Image.network(cover, fit: BoxFit.cover, errorBuilder: (_, _, _) => const Icon(Icons.movie_rounded, color: Colors.white, size: 60))),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                          child: FittedBox(fit: BoxFit.scaleDown, child: Text('${g.label} · ${tr2('${g.lessons.length} حلقات', '${g.lessons.length} episodes')}', style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w900))),
                        ),
                      ],
                    ),
                  ),
                ),
              );
            },
          );
        },
      );
}

/// The way to the studio, to draw without a lesson.
class _FreeDrawing extends StatelessWidget {
  final ChildProfile child;
  const _FreeDrawing({required this.child});

  @override
  Widget build(BuildContext context) {
    final label = tr2('ارسم لوحدك', 'Draw on your own');
    void open() => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => StudioScreen(child: child)));
    const pink = Color(0xFFD6336C);
    // A narrow screen keeps only the brush, so the title is not squeezed.
    if (MediaQuery.sizeOf(context).width < 600) {
      return IconButton.filled(
        key: const ValueKey('drawing_free'),
        style: IconButton.styleFrom(minimumSize: const Size(48, 48), backgroundColor: pink, foregroundColor: Colors.white),
        tooltip: label,
        onPressed: open,
        icon: const Icon(Icons.brush_rounded),
      );
    }
    return Center(
      child: FilledButton.icon(
        key: const ValueKey('drawing_free'),
        style: FilledButton.styleFrom(minimumSize: const Size(56, 48), backgroundColor: pink, foregroundColor: Colors.white),
        onPressed: open,
        icon: const Icon(Icons.brush_rounded),
        label: Text(label, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w900)),
      ),
    );
  }
}

/// Shows [child] only while there are drawing lessons (no empty section): the saved list answers at once, then the list
/// from the service corrects it.
class WhenDrawingLessons extends StatefulWidget {
  final Widget child;
  const WhenDrawingLessons({super.key, required this.child});

  @override
  State<WhenDrawingLessons> createState() => _WhenDrawingLessonsState();
}

class _WhenDrawingLessonsState extends State<WhenDrawingLessons> {
  bool _any = false;

  @override
  void initState() {
    super.initState();
    _ask();
  }

  Future<void> _ask() async {
    _show(await OwnLessons.saved());
    final fresh = await OwnLessons.load();
    if (fresh.state == LessonsState.ready || fresh.state == LessonsState.empty) _show(fresh.lessons);
  }

  void _show(List<OwnLesson> lessons) {
    final any = lessons.any((l) => l.isDrawing);
    if (mounted && any != _any) setState(() => _any = any);
  }

  @override
  Widget build(BuildContext context) => _any ? widget.child : const SizedBox.shrink();
}

/// Behind a tile painted in one of the owner's pictures: opens [section] when lessons.json has a [wanted] video, else
/// [otherwise], so there is never an empty page. [builder] gets the tap action; the list is asked for when the picture
/// appears, so it is ready at the tap.
class LessonsDoor extends StatefulWidget {
  final bool Function(OwnLesson) wanted;
  final WidgetBuilder section;
  final WidgetBuilder otherwise;
  final Widget Function(VoidCallback open) builder;
  const LessonsDoor({super.key, required this.wanted, required this.section, required this.otherwise, required this.builder});

  @override
  State<LessonsDoor> createState() => _LessonsDoorState();
}

class _LessonsDoorState extends State<LessonsDoor> {
  late final Future<LessonsResult> _fresh = OwnLessons.load();
  bool _opening = false;

  @override
  void initState() {
    super.initState();
    _fresh.ignore(); // started now; read at the tap
  }

  Future<void> _open() async {
    if (_opening) return;
    _opening = true;
    final there = await OwnLessons.has(widget.wanted, _fresh);
    _opening = false;
    if (!mounted) return;
    await Navigator.push<void>(context, MaterialPageRoute<void>(builder: there ? widget.section : widget.otherwise));
  }

  @override
  Widget build(BuildContext context) => widget.builder(_open);
}
