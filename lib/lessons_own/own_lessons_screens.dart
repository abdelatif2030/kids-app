import 'dart:async';

import '../content_flags.dart';
import 'package:flutter/material.dart';
import '../subscription/free_taste.dart';
import '../subscription/gate.dart';
import 'package:video_player/video_player.dart';

import '../design/focusable_tap.dart';
import '../design/picture_stage.dart';
import '../journey/models.dart';
import '../l10n/strings.dart';
import '../rest_screen.dart';
import '../session_manager.dart';
import '../watch_history.dart';
import 'own_lessons.dart';
import 'video_rewards.dart';
import '../design/app_bar.dart';

const _ink = Color(0xFF3A2A6E);
const _purple = Color(0xFF5B2BB8);

/// «دروس الفيديو»: the owner's own lesson videos. Big thumbnail cards, one row of category tabs, and a calm message when
/// there is nothing to show (not connected yet, no internet, or no videos). The age of the child filters the list.
class OwnLessonsScreen extends StatefulWidget {
  final ChildProfile child;

  /// Start on one category (for example `songs`).
  final String? category;

  /// Show only these categories (the Maths tile shows `math`), or all but these (the speech tile shows everything but `math`).
  final Set<String>? only;
  final Set<String> exclude;

  /// Tests: load from here instead of [OwnLessons.load].
  final Future<LessonsResult> Function()? loader;
  const OwnLessonsScreen({super.key, required this.child, this.category, this.only, this.exclude = const {}, this.loader});

  @override
  State<OwnLessonsScreen> createState() => _OwnLessonsScreenState();
}

class _OwnLessonsScreenState extends State<OwnLessonsScreen> {
  late Future<LessonsResult> _future = (widget.loader ?? OwnLessons.load)();
  late String? _category = widget.category == null ? null : normalizeLessonCategory(widget.category);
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
    await Navigator.push<void>(context, MaterialPageRoute<void>(builder: (_) => OwnLessonPlayer(playlist: list, index: index, childId: widget.child.id)));
    if (mounted) _checkRest();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      extendBodyBehindAppBar: true,
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        foregroundColor: Colors.white,
        centerTitle: true,
        title: Text(tr2('دروس الفيديو', 'Video lessons'), style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 26, color: Colors.white, shadows: [Shadow(color: Color(0x88000000), blurRadius: 6)])),
      ),
      body: PictureBackdrop(
        child: SafeArea(
          child: FutureBuilder<LessonsResult>(
            future: _future,
            builder: (context, snap) {
              if (snap.connectionState != ConnectionState.done) {
                return const Center(child: CircularProgressIndicator(key: ValueKey('lessons_loading'), color: Colors.white));
              }
              final r = snap.data ?? const LessonsResult(LessonsState.failed, []);
              switch (r.state) {
                case LessonsState.notConnected:
                  return LessonsMessage(keyName: 'lessons_not_connected', icon: Icons.cloud_off_rounded, title: tr2('الفيديوهات غير متاحة الآن', 'Videos are not available right now'), text: tr2('تعذّر الوصول لدروس الفيديو. جرّب مرة أخرى لاحقاً.', 'The video lessons could not be reached. Please try again later.'));
                case LessonsState.failed:
                  return LessonsMessage(keyName: 'lessons_failed', icon: Icons.wifi_off_rounded, title: tr2('لا يوجد اتصال', 'No connection'), text: tr2('تحتاج الدروس إلى الإنترنت. تحقق من الاتصال وحاول مرة أخرى.', 'The lessons need the internet. Check your connection and try again.'), onRetry: _retry);
                case LessonsState.empty:
                  return LessonsMessage(keyName: 'lessons_empty', icon: Icons.video_library_outlined, title: tr2('لا توجد دروس بعد', 'No lessons yet'), text: tr2('لا توجد دروس مناسبة لهذا القسم الآن.', 'There are no lessons for this section right now.'));
                case LessonsState.ready:
                  break;
              }
              final forAge = [
                for (final l in r.lessons)
                  // Drawing lessons and cartoon episodes have their own sections; they show here only when asked for by name.
                  if ((AllAges.on || l.fitsAge(widget.child.age)) && (widget.only?.contains(l.category) ?? !l.hasOwnSection) && !widget.exclude.contains(l.category)) l,
              ];
              if (forAge.isEmpty) {
                return LessonsMessage(keyName: 'lessons_empty', icon: Icons.video_library_outlined, title: tr2('لا توجد دروس لعمرك بعد', 'No lessons for this age yet'), text: tr2('لا توجد دروس مناسبة لهذا القسم الآن.', 'There are no lessons for this section right now.'));
              }
              final cats = [for (final c in kLessonCategories) if (forAge.any((l) => l.category == c)) c];
              final selected = _category != null && cats.contains(_category) ? _category : null;
              final shown = selected == null ? forAge : [for (final l in forAge) if (l.category == selected) l];
              return Column(
                children: [
                  if (cats.length > 1)
                    SizedBox(
                      height: 56,
                      child: ListView(
                        key: const ValueKey('lesson_chips'),
                        scrollDirection: Axis.horizontal,
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                        children: [
                          LessonChip(keyName: 'chip_all', label: tr2('الكل', 'All'), count: forAge.length, on: selected == null, onTap: () => setState(() => _category = null)),
                          for (final c in cats) LessonChip(keyName: 'chip_$c', label: '${lessonCategoryEmoji(c)} ${lessonCategoryLabel(c)}', count: forAge.where((l) => l.category == c).length, on: selected == c, onTap: () => setState(() => _category = c)),
                        ],
                      ),
                    ),
                  if (r.fromCache)
                    Container(
                      key: const ValueKey('lessons_cached'),
                      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(color: Colors.white.withAlpha(225), borderRadius: BorderRadius.circular(14)),
                      child: Text(tr2('لا يوجد اتصال الآن: هذه القائمة المحفوظة.', 'No connection right now: this is the saved list.'), style: const TextStyle(fontSize: 13, color: _ink, fontWeight: FontWeight.w700)),
                    ),
                  Expanded(
                    child: LayoutBuilder(
                      builder: (context, box) => GridView.builder(
                      key: const ValueKey('lesson_grid'),
                      padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                      gridDelegate: lessonGridDelegate(context, box.maxWidth - 32),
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
    );
  }
}

/// One choice in the row above the cards (also used by the drawing lessons).
class LessonChip extends StatelessWidget {
  final String keyName;
  final String label;
  final int count;
  final bool on;
  final VoidCallback onTap;
  const LessonChip({super.key, required this.keyName, required this.label, required this.count, required this.on, required this.onTap});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsetsDirectional.only(end: 8),
        child: FocusableTap(
          key: ValueKey(keyName),
          radius: 24,
          selected: on,
          semanticLabel: '$label ($count)',
          onTap: onTap,
          child: Container(
            alignment: Alignment.center,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            decoration: BoxDecoration(
              color: on ? _purple : Colors.white.withAlpha(235),
              borderRadius: BorderRadius.circular(24),
              border: Border.all(color: on ? Colors.white : _purple, width: 2),
              boxShadow: const [BoxShadow(color: Color(0x33000000), blurRadius: 4, offset: Offset(0, 2))],
            ),
            child: Text('$label  $count', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w900, color: on ? Colors.white : _purple)),
          ),
        ),
      );
}

/// Cards whose height follows their width: the whole 16:9 cover and a short strip for the name, no empty space.
/// [compact] is for a sideways phone: smaller cards, so two whole rows are on the screen at once.
SliverGridDelegate lessonGridDelegate(BuildContext context, double width, {bool compact = false}) {
  final gap = compact ? 12.0 : 16.0;
  final columns = (width / ((compact ? 230 : 300) + gap)).ceil().clamp(1, 8);
  final cardWidth = (width - gap * (columns - 1)) / columns;
  final nameHeight = MediaQuery.textScalerOf(context).scale(15) * 2.5 + 10; // two lines of the name
  return SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: columns,
    mainAxisSpacing: gap,
    crossAxisSpacing: gap,
    mainAxisExtent: cardWidth * 9 / 16 + nameHeight,
  );
}

/// The picture card of one lesson.
class LessonCard extends StatelessWidget {
  final OwnLesson lesson;
  final VoidCallback onTap;
  const LessonCard({super.key, required this.lesson, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return FocusableTap(
      key: ValueKey('lesson_${lesson.id}'),
      radius: 22,
      semanticLabel: '${lesson.title}, ${lesson.durationLabel}',
      onTap: onTap,
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(22),
          boxShadow: const [BoxShadow(color: Color(0x44000000), blurRadius: 8, offset: Offset(0, 4))],
        ),
        clipBehavior: Clip.antiAlias,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            AspectRatio(
              aspectRatio: 16 / 9,
              child: Stack(
                fit: StackFit.expand,
                children: [
                  ColoredBox(
                    color: const Color(0xFFE6DAFB),
                    child: ExcludeSemantics(
                      child: Image.network(
                        lesson.poster.toString(),
                        fit: BoxFit.cover,
                        loadingBuilder: (c, child, p) => p == null ? child : const Center(child: Icon(Icons.image_rounded, color: Color(0xFFB9A4EA), size: 36)),
                        errorBuilder: (_, _, _) => const Center(child: Icon(Icons.movie_rounded, color: Color(0xFFB9A4EA), size: 44)),
                      ),
                    ),
                  ),
                  // Bottom-start corner, so the big letter or word on the banner stays clear.
                  PositionedDirectional(
                    bottom: 6,
                    start: 6,
                    child: Container(
                      width: 44,
                      height: 44,
                      decoration: BoxDecoration(color: _purple.withAlpha(215), shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 3)),
                      child: const Icon(Icons.play_arrow_rounded, color: Colors.white, size: 30),
                    ),
                  ),
                  if (lesson.durationSec > 0)
                    PositionedDirectional(
                      bottom: 6,
                      end: 6,
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(color: Colors.black.withAlpha(170), borderRadius: BorderRadius.circular(10)),
                        child: Text(lesson.durationLabel, style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.w800)),
                      ),
                    ),
                ],
              ),
            ),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                child: Center(
                  child: Text(lesson.title, textAlign: TextAlign.center, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 15, height: 1.25, fontWeight: FontWeight.w900, color: _ink)),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// A calm full-page message (nothing to show, or no connection).
class LessonsMessage extends StatelessWidget {
  final String keyName;
  final IconData icon;
  final String title;
  final String text;
  final VoidCallback? onRetry;
  const LessonsMessage({super.key, required this.keyName, required this.icon, required this.title, required this.text, this.onRetry});

  @override
  Widget build(BuildContext context) => Center(
        child: SingleChildScrollView(
          child: Container(
            key: ValueKey(keyName),
            margin: const EdgeInsets.all(24),
            padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 22),
            constraints: const BoxConstraints(maxWidth: 460),
            decoration: BoxDecoration(color: Colors.white.withAlpha(235), borderRadius: BorderRadius.circular(28), border: Border.all(color: const Color(0xFF8A52E8), width: 3)),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Icon(icon, size: 56, color: _purple),
              const SizedBox(height: 10),
              Text(title, textAlign: TextAlign.center, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900, color: _ink)),
              const SizedBox(height: 6),
              Text(text, textAlign: TextAlign.center, style: const TextStyle(fontSize: 17, color: _ink)),
              if (onRetry != null) ...[
                const SizedBox(height: 14),
                FilledButton.icon(key: const ValueKey('lessons_retry'), onPressed: onRetry, icon: const Icon(Icons.refresh_rounded), label: Text(tr2('حاول مرة أخرى', 'Try again'))),
              ],
            ]),
          ),
        ),
      );
}

/// Plays one lesson (and can go to the next or the previous one in the list). Big play/pause, a seek bar, replay at the
/// end. A playing video is never cut off by the daily limit; a paused or finished one closes when the time is up.
class OwnLessonPlayer extends StatefulWidget {
  final List<OwnLesson> playlist;
  final int index;
  /// The child watching: a video watched to the end earns one star, once.
  final String? childId;
  const OwnLessonPlayer({super.key, required this.playlist, required this.index, this.childId});

  /// Tests: a stopwatch that does not need real seconds to pass.
  @visibleForTesting
  static Stopwatch Function() newStopwatch = Stopwatch.new;

  @override
  State<OwnLessonPlayer> createState() => _OwnLessonPlayerState();
}

class _OwnLessonPlayerState extends State<OwnLessonPlayer> with WidgetsBindingObserver {
  VideoPlayerController? _c;
  late int _i = widget.index;
  bool _failed = false;
  bool _closing = false;
  double _dtx = 0; // where the last double tap landed
  int _flash = 0; // +10 / -10 shown for a moment after a skip (0 = nothing)
  Timer? _flashT;
  bool _openedWide = false; // which cut (landscape or portrait) is loaded now
  bool _finished = false; // watched through: the star and the history's check mark
  OwnLesson? _logged; // the lesson the stopwatch is timing
  Timer? _next; // the next lesson starts by itself a moment after one ends
  int _count = 0; // drawing lessons: the seconds left of the countdown to the next one (0 = no countdown)
  bool _stayed = false; // the child chose to stay on the finished drawing
  Timer? _hide; // landscape: the controls fade away a moment after the video plays
  bool _ctl = true;
  // On a wide screen: null = automatic (a landscape cut fills the screen edge to edge, a tall one is shown whole); the corner
  // button sets it by hand (true = fill the screen and crop, false = the whole picture). Drawing lessons and cartoon
  // episodes are shown whole unless asked otherwise (cropping would cut the paper the child copies, or the film), and
  // remember their own choice.
  static bool? _fillPref;
  static bool? _fillSectionPref;
  bool _fillNow(VideoPlayerValue v) => _lesson.hasOwnSection ? (_fillSectionPref ?? false) : (_fillPref ?? (v.aspectRatio > 1));
  void _toggleFill(VideoPlayerValue v) => setState(() {
        final fill = !_fillNow(v);
        _lesson.hasOwnSection ? _fillSectionPref = fill : _fillPref = fill;
      });
  final _played = OwnLessonPlayer.newStopwatch(); // time the video was really playing (not dragged)
  final _session = SessionManager.instance;

  OwnLesson get _lesson => widget.playlist[_i];

  /// The screen is wider than tall: a lesson that has a landscape cut plays that one.
  bool get _wide {
    // Read straight from the window (safe in initState, where MediaQuery cannot be used yet).
    final s = WidgetsBinding.instance.platformDispatcher.views.first.physicalSize;
    return s.width > s.height;
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _session.reason.addListener(_timeUp);
    _open();
  }

  /// Skip by [secs] seconds (negative = back), like a double tap on YouTube; stays inside the video.
  void _skip(int secs) {
    final c = _c;
    if (c == null || !c.value.isInitialized) return;
    if (secs < 0 && _session.reason.value != null) return; // time is up: the video only runs to its end
    final end = c.value.duration;
    var to = c.value.position + Duration(seconds: secs);
    if (to < Duration.zero) to = Duration.zero;
    if (to > end) to = end;
    c.seekTo(to);
    _showControls();
    _flashT?.cancel();
    setState(() => _flash = secs);
    _flashT = Timer(const Duration(milliseconds: 700), () {
      if (mounted) setState(() => _flash = 0);
    });
  }

  /// Double tap: the left half goes back 10 s, the right half forward 10 s (the timeline always runs left to right).
  void _skipAt(double dx) => _skip(dx < MediaQuery.sizeOf(context).width / 2 ? -10 : 10);

  Widget _flashBadge() => Positioned.fill(
        child: IgnorePointer(
          child: Align(
            alignment: _flash < 0 ? const Alignment(-0.7, 0) : const Alignment(0.7, 0),
            child: AnimatedOpacity(
              duration: const Duration(milliseconds: 150),
              opacity: _flash == 0 ? 0 : 1,
              child: Container(
                key: const ValueKey('player_skip_flash'),
                padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
                decoration: BoxDecoration(color: Colors.black54, borderRadius: BorderRadius.circular(40)),
                child: Text(_flash < 0 ? '⏪ 10' : '10 ⏩', style: const TextStyle(color: Colors.white, fontSize: 24, fontWeight: FontWeight.w800)),
              ),
            ),
          ),
        ),
      );

  /// The phone was turned: a lesson that has both cuts switches to the matching one and goes on from the same second.
  @override
  void didChangeMetrics() {
    if (!mounted || _closing || _failed) return;
    if (_lesson.videoLandscape == null || _c == null || _wide == _openedWide) return;
    final at = _c!.value.isInitialized ? _c!.value.position : Duration.zero;
    _open(resume: at);
  }

  Future<void> _open({Duration? resume}) async {
    final old = _c;
    _openedWide = _wide;
    _next?.cancel();
    _next = null;
    _count = 0;
    _stayed = false;
    if (resume == null) {
      _record(); // the lesson watched until now
      _logged = _lesson;
      _finished = false;
      _played
        ..stop()
        ..reset();
    } else {
      _played.stop();
    }
    setState(() {
      _c = null;
      _failed = false;
    });
    old?.removeListener(_tick);
    unawaited(old?.dispose());
    try {
      final c = VideoPlayerController.networkUrl(_lesson.fileFor(wide: _openedWide), videoPlayerOptions: VideoPlayerOptions(mixWithOthers: true));
      _c = c;
      await c.initialize().timeout(const Duration(seconds: 20));
      if (!mounted || _c != c) return;
      c.addListener(_tick);
      if (resume != null && resume > Duration.zero && resume < c.value.duration) await c.seekTo(resume);
      setState(() {});
      try {
        await c.play();
      } catch (_) {
        await c.setVolume(0); // a browser that refuses sound before a tap: start muted, the child can tap to continue
        await c.play();
      }
    } catch (_) {
      if (mounted) setState(() => _failed = true);
    }
  }

  void _tick() {
    if (!mounted) return;
    setState(() {});
    final v = _c?.value;
    if (v != null && v.isPlaying) {
      if (_ctl && !(_hide?.isActive ?? false)) {
        _hide = Timer(const Duration(seconds: 3), () {
          if (mounted) setState(() => _ctl = false);
        });
      }
      if (!_played.isRunning) _played.start();
    } else if (_played.isRunning) {
      _played.stop();
    }
    if (v != null && !_finished && v.isInitialized && v.duration > Duration.zero && v.position >= v.duration && videoWatchedEnough(played: _played.elapsed, length: v.duration)) {
      _finished = true;
      if (widget.childId != null) _earn();
    }
    final ended = v != null && v.isInitialized && v.duration > Duration.zero && v.position >= v.duration && !v.isPlaying;
    final more = _i < widget.playlist.length - 1 && _session.reason.value == null;
    if (_count > 0 && (!ended || _session.reason.value != null)) _stopCountdown(); // replayed, sought back or time is up
    if (!ended) _stayed = false;
    if (ended && more && _next == null && !_lesson.isDrawing) {
      // the lesson reached its end: the next one plays by itself (never when the daily time is up)
      _next = Timer(const Duration(milliseconds: 1500), () {
        _next = null;
        if (mounted && _session.reason.value == null && !_closing) _go(1);
      });
    } else if (ended && more && _next == null && _lesson.isDrawing && !_stayed) {
      // a drawing lesson counts ten seconds first (owner 2026-12-25): a child who is still drawing can press «stay»
      _count = _countFrom;
      _next = Timer.periodic(const Duration(seconds: 1), (_) {
        if (!mounted || _closing || _session.reason.value != null) return _stopCountdown();
        setState(() => _count--);
        if (_count <= 0) {
          _stopCountdown();
          _go(1);
        }
      });
    }
    if (v != null && v.hasError) setState(() => _failed = true);
    if (_session.reason.value != null && v != null && !v.isPlaying) _timeUp();
  }

  static const _countFrom = 10;

  void _stopCountdown() {
    _next?.cancel();
    _next = null;
    _count = 0;
  }

  /// The app left the screen: nothing starts by itself behind the child's back.
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed || _count == 0) return;
    setState(() {
      _stopCountdown();
      _stayed = true;
    });
  }

  Widget _countdownCard() => Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        child: Center(
          child: Container(
            key: const ValueKey('next_countdown'),
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: _purple.withAlpha(235), borderRadius: BorderRadius.circular(24), border: Border.all(color: Colors.white, width: 3)),
            child: Wrap(
              alignment: WrapAlignment.center,
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: 12,
              runSpacing: 8,
              children: [
                CircleAvatar(radius: 26, backgroundColor: Colors.white, child: Text('$_count', key: const ValueKey('next_count'), style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900, color: _purple))),
                Text('${tr2('الدرس اللي بعده', 'Next lesson')}: ${widget.playlist[_i + 1].title}', style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w800)),
                FilledButton(key: const ValueKey('next_now'), style: FilledButton.styleFrom(minimumSize: const Size(96, 56)), onPressed: () => _go(1), child: Text(tr2('شغّل دلوقتي', 'Play now'))),
                OutlinedButton(
                  key: const ValueKey('next_wait'),
                  style: OutlinedButton.styleFrom(minimumSize: const Size(96, 56), foregroundColor: Colors.white, side: const BorderSide(color: Colors.white, width: 2)),
                  onPressed: () => setState(() {
                    _stopCountdown();
                    _stayed = true;
                  }),
                  child: Text(tr2('استنى', 'Wait')),
                ),
              ],
            ),
          ),
        ),
      );

  /// Writes what was watched to the parent's history (this device only; views of a few seconds are ignored there).
  void _record() {
    final l = _logged;
    if (l == null) return;
    unawaited(WatchHistory.record(videoId: 'own:${l.id}', title: l.title, seconds: _played.elapsed.inSeconds, completed: _finished, subject: l.subject, childId: widget.childId).catchError((Object _) {}));
  }

  Future<void> _earn() async {
    final first = await VideoRewards.complete(widget.childId!, _lesson.id);
    if (first && mounted) {
      ScaffoldMessenger.of(context)
        ..hideCurrentSnackBar()
        ..showSnackBar(SnackBar(key: const ValueKey('video_star'), content: Text(tr2('برافو! شاهدت الدرس كاملاً وكسبت نجمة ⭐', 'Well done! You watched the whole lesson and earned a star ⭐'))));
    }
  }

  /// Time is up: a playing video finishes first; once it is paused or has ended the player closes.
  void _timeUp() {
    if (_closing || !mounted || _session.reason.value == null) return;
    final v = _c?.value;
    if (v != null && v.isPlaying && !v.isCompleted) return;
    _closing = true;
    Navigator.of(context).maybePop();
  }

  @override
  void dispose() {
    _record();
    _flashT?.cancel();
    WidgetsBinding.instance.removeObserver(this);
    _next?.cancel();
    _hide?.cancel();
    _session.reason.removeListener(_timeUp);
    _c?.removeListener(_tick);
    _c?.dispose();
    super.dispose();
  }

  void _go(int delta) {
    final n = _i + delta;
    if (n < 0 || n >= widget.playlist.length) return;
    if (_session.reason.value != null) {
      // time is up: previous / next never start another video, the player closes (to the rest screen)
      if (_closing) return;
      _closing = true;
      Navigator.of(context).maybePop();
      return;
    }
    setState(() => _i = n);
    _open();
  }

  void _showControls() {
    _hide?.cancel();
    setState(() => _ctl = true);
    if (_c?.value.isPlaying ?? false) {
      _hide = Timer(const Duration(seconds: 3), () {
        if (mounted) setState(() => _ctl = false);
      });
    }
  }

  String _t(Duration d) => '${d.inMinutes}:${(d.inSeconds % 60).toString().padLeft(2, '0')}';

  @override
  Widget build(BuildContext context) {
    final c = _c;
    final v = c?.value;
    final ready = v != null && v.isInitialized;
    final ended = ready && v.duration > Duration.zero && v.position >= v.duration;
    final controlsW = !ready
        ? const SizedBox.shrink()
        : Padding(
                padding: const EdgeInsets.fromLTRB(16, 4, 16, 14),
                child: Directionality(
                  textDirection: TextDirection.ltr, // a video timeline always runs left to right
                  child: Column(mainAxisSize: MainAxisSize.min, children: [
                    Row(children: [
                      Text(_t(v.position), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
                      Expanded(
                        child: Slider(
                          key: const ValueKey('player_seek'),
                          value: v.position.inMilliseconds.clamp(0, v.duration.inMilliseconds == 0 ? 1 : v.duration.inMilliseconds).toDouble(),
                          max: (v.duration.inMilliseconds == 0 ? 1 : v.duration.inMilliseconds).toDouble(),
                          activeColor: const Color(0xFFB98CFF),
                          inactiveColor: Colors.white24,
                          onChanged: (x) {
                            if (_session.reason.value != null && x < v.position.inMilliseconds) return; // no rewinding past the limit
                            c!.seekTo(Duration(milliseconds: x.round()));
                          },
                        ),
                      ),
                      Text(_t(v.duration), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
                    ]),
                    Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                      IconButton(key: const ValueKey('player_prev'), iconSize: 40, color: Colors.white, tooltip: tr2('السابق', 'Previous'), onPressed: _i > 0 ? () => _go(-1) : null, icon: const Icon(Icons.skip_previous_rounded)),
                      IconButton(key: const ValueKey('player_back10'), iconSize: 40, color: Colors.white, tooltip: tr2('رجوع ١٠ ثواني', 'Back 10 seconds'), onPressed: () => _skip(-10), icon: const Icon(Icons.replay_10_rounded)),
                      const SizedBox(width: 12),
                      IconButton(
                        key: const ValueKey('player_play'),
                        iconSize: 56,
                        color: Colors.white,
                        tooltip: v.isPlaying ? tr2('إيقاف مؤقت', 'Pause') : (ended ? tr2('إعادة', 'Replay') : tr2('تشغيل', 'Play')),
                        onPressed: () async {
                          if (ended) await c!.seekTo(Duration.zero);
                          v.isPlaying ? await c!.pause() : await c!.play();
                        },
                        icon: Icon(v.isPlaying ? Icons.pause_circle_filled_rounded : (ended ? Icons.replay_circle_filled_rounded : Icons.play_circle_fill_rounded)),
                      ),
                      const SizedBox(width: 12),
                      IconButton(key: const ValueKey('player_fwd10'), iconSize: 40, color: Colors.white, tooltip: tr2('تقديم ١٠ ثواني', 'Forward 10 seconds'), onPressed: () => _skip(10), icon: const Icon(Icons.forward_10_rounded)),
                      const SizedBox(width: 12),
                      IconButton(key: const ValueKey('player_next'), iconSize: 40, color: Colors.white, tooltip: tr2('التالي', 'Next'), onPressed: _i < widget.playlist.length - 1 ? () => _go(1) : null, icon: const Icon(Icons.skip_next_rounded)),
                    ]),
                  ]),
                ),
              );
    // A wide screen (phone held sideways, tablet, browser): the video fills the whole screen and the controls float over it
    // (the landscape cut fills it edge to edge; a tall one is shown whole, or cropped with the corner button).
    final size = MediaQuery.sizeOf(context);
    if (ready && size.width > size.height && v.aspectRatio > 0) {
      final show = _ctl || !v.isPlaying;
      return Scaffold(
        backgroundColor: const Color(0xFF1B1238),
        extendBodyBehindAppBar: true,
        appBar: RAppBar(
          backgroundColor: Colors.transparent,
          foregroundColor: Colors.white,
          elevation: 0,
          actions: [
            if (show)
              IconButton(
                key: const ValueKey('player_fit'),
                tooltip: _fillNow(v) ? tr2('الصورة كاملة', 'Show the whole picture') : tr2('املأ الشاشة', 'Fill the screen'),
                onPressed: () => _toggleFill(v),
                icon: Icon(_fillNow(v) ? Icons.fit_screen_rounded : Icons.zoom_out_map_rounded),
              ),
          ],
          title: show ? Text(_lesson.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: Colors.white)) : null,
        ),
        body: GestureDetector(
          key: const ValueKey('player_surface'),
          behavior: HitTestBehavior.opaque,
          onDoubleTapDown: (d) => _dtx = d.globalPosition.dx,
          onDoubleTap: () => _skipAt(_dtx),
          onTap: () {
            if (!show) {
              _showControls();
              return;
            }
            v.isPlaying ? c.pause() : c.play();
            _showControls();
          },
          child: Stack(
            fit: StackFit.expand,
            children: [
              // Default: the WHOLE picture at full height (nothing is cut). The corner button switches to filling the screen,
              // which crops the top and bottom of an upright video.
              if (_fillNow(v))
                ClipRect(
                  child: FittedBox(
                    fit: BoxFit.cover,
                    alignment: v.aspectRatio > 1 ? Alignment.center : const Alignment(0, -0.3),
                    child: SizedBox(width: v.size.width, height: v.size.height, child: VideoPlayer(c!)),
                  ),
                )
              else
                Center(child: AspectRatio(aspectRatio: v.aspectRatio, child: VideoPlayer(c!))),
              if (!v.isPlaying)
                Center(
                  child: Container(
                    width: 84,
                    height: 84,
                    decoration: BoxDecoration(color: _purple.withAlpha(220), shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 4)),
                    child: Icon(ended ? Icons.replay_rounded : Icons.play_arrow_rounded, color: Colors.white, size: 58),
                  ),
                ),
              // On the web the <video> element swallows touches unless something is painted above it: this almost invisible
              // layer (alpha 1/255) makes taps, double taps and the controls reach Flutter.
              const Positioned.fill(child: ColoredBox(color: Color(0x01000000))),
              _flashBadge(),
              if (_count > 0) Positioned(left: 0, right: 0, top: 64, child: _countdownCard()),
              if (show)
                Positioned(
                  left: 0,
                  right: 0,
                  bottom: 0,
                  child: Container(
                    decoration: const BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x001B1238), Color(0xCC1B1238)])),
                    child: SafeArea(top: false, child: controlsW),
                  ),
                ),
            ],
          ),
        ),
      );
    }
    return Scaffold(
      backgroundColor: const Color(0xFF1B1238),
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        foregroundColor: Colors.white,
        elevation: 0,
        title: Text(_lesson.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: Colors.white)),
      ),
      body: Container(
        key: const ValueKey('player_upright'),
        width: double.infinity,
        decoration: _lesson.seriesCover == null
            ? null
            : BoxDecoration(image: DecorationImage(image: NetworkImage(_lesson.seriesCover.toString()), fit: BoxFit.cover, colorFilter: const ColorFilter.mode(Color(0x99150E2E), BlendMode.srcATop), onError: (_, _) {})),
        child: SafeArea(
        child: Column(
          children: [
            Expanded(
              child: Center(
                child: _failed
                    ? Padding(
                        key: const ValueKey('player_failed'),
                        padding: const EdgeInsets.all(24),
                        child: Column(mainAxisSize: MainAxisSize.min, children: [
                          const Icon(Icons.wifi_off_rounded, color: Colors.white, size: 56),
                          const SizedBox(height: 10),
                          Text(tr2('تعذّر تشغيل الفيديو. تحقق من الإنترنت.', 'The video could not play. Check the internet.'), textAlign: TextAlign.center, style: const TextStyle(color: Colors.white, fontSize: 18)),
                          const SizedBox(height: 14),
                          FilledButton.icon(key: const ValueKey('player_retry'), onPressed: _open, icon: const Icon(Icons.refresh_rounded), label: Text(tr2('حاول مرة أخرى', 'Try again'))),
                        ]),
                      )
                    : !ready
                        ? const CircularProgressIndicator(key: ValueKey('player_loading'), color: Colors.white)
                        : GestureDetector(
                            key: const ValueKey('player_surface'),
                            behavior: HitTestBehavior.opaque,
                            onDoubleTapDown: (d) => _dtx = d.globalPosition.dx,
                            onDoubleTap: () => _skipAt(_dtx),
                            onTap: () => v.isPlaying ? c.pause() : c.play(),
                            child: AspectRatio(
                              aspectRatio: v.aspectRatio == 0 ? 16 / 9 : v.aspectRatio,
                              child: Stack(
                                fit: StackFit.expand,
                                children: [
                                  VideoPlayer(c!),
                                  // On the web the <video> element swallows touches unless something is painted above it: this almost invisible
                                  // layer (alpha 1/255) makes taps, double taps and the controls reach Flutter.
                                  const Positioned.fill(child: ColoredBox(color: Color(0x01000000))),
                                  _flashBadge(),
                                  if (!v.isPlaying)
                                    Center(
                                      child: Container(
                                        width: 84,
                                        height: 84,
                                        decoration: BoxDecoration(color: _purple.withAlpha(220), shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 4)),
                                        child: Icon(ended ? Icons.replay_rounded : Icons.play_arrow_rounded, color: Colors.white, size: 58),
                                      ),
                                    ),
                                ],
                              ),
                            ),
                          ),
              ),
            ),
            if (_count > 0) _countdownCard(),
            if (ready) controlsW,
          ],
        ),
        ),
      ),
    );
  }
}
