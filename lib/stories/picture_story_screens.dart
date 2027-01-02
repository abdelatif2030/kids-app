import 'dart:async';

import 'package:flutter/material.dart';

import '../companion/companion_logic.dart';
import '../companion/companion_service.dart';
import '../design/focusable_tap.dart';
import '../design/worlds.dart';
import '../journey/models.dart';
import '../journey/ui/kit.dart';
import '../l10n/app_locale.dart';
import '../l10n/strings.dart';
import '../library/learning_records.dart';
import '../media/audio.dart';
import '../media/audio_gate.dart';
import 'picture_narrator.dart';
import 'picture_stories.dart';
import 'story_store.dart';
import '../design/app_bar.dart';

/// The way into the shelf, drawn over the stories choice picture. Nothing is shown while there is no story for this age.
class PictureStoriesButton extends StatelessWidget {
  final ChildProfile child;
  const PictureStoriesButton({super.key, required this.child});

  @override
  Widget build(BuildContext context) => FutureBuilder<List<PictureStory>>(
        future: PictureStories.all(),
        initialData: PictureStories.loaded,
        builder: (context, snap) {
          if (PictureStories.forAge(snap.data ?? const [], child.age).isEmpty) return const SizedBox.shrink();
          return FilledButton.icon(
            key: const ValueKey('picture_stories_open'),
            style: FilledButton.styleFrom(
              backgroundColor: const Color(0xFF7B3FE4),
              foregroundColor: Colors.white,
              minimumSize: const Size(64, 56),
              padding: const EdgeInsets.symmetric(horizontal: 18),
              side: const BorderSide(color: Color(0xFFFFD86B), width: 3),
              textStyle: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900),
            ),
            onPressed: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => PictureStoryShelf(child: child))),
            icon: const Text('📖', style: TextStyle(fontSize: 24)),
            label: Text(tr2('حكايات مصوّرة', 'Picture stories')),
          );
        },
      );
}

/// The shelf: one cover for each story of the child's age; a finished one has a check mark.
class PictureStoryShelf extends StatefulWidget {
  final ChildProfile child;
  const PictureStoryShelf({super.key, required this.child});

  @override
  State<PictureStoryShelf> createState() => _PictureStoryShelfState();
}

class _PictureStoryShelfState extends State<PictureStoryShelf> {
  List<PictureStory>? _stories;
  Set<String> _done = {};

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final stories = PictureStories.forAge(await PictureStories.all(), widget.child.age);
    final history = await StoryStore.history(widget.child.id);
    if (!mounted) return;
    setState(() {
      _stories = stories;
      _done = {for (final h in history) if (h.completed) h.storyId};
    });
  }

  Future<void> _open(PictureStory story) async {
    await Navigator.push(context, MaterialPageRoute<void>(builder: (_) => PictureStoryReader(child: widget.child, story: story)));
    if (mounted) _load();
  }

  @override
  Widget build(BuildContext context) {
    final stories = _stories;
    return Scaffold(
      backgroundColor: kWorldPalettes[RWorld.story]!.top,
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        foregroundColor: RC.ink,
        title: Text(tr2('حكايات مصوّرة', 'Picture stories'), style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
      ),
      body: PastelBackground(
        world: RWorld.story,
        quiet: true,
        child: SafeArea(
          child: stories == null
              ? const Center(child: CircularProgressIndicator())
              : GridView.builder(
                  key: const ValueKey('picture_shelf'),
                  padding: const EdgeInsets.all(16),
                  gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(maxCrossAxisExtent: 200, childAspectRatio: 0.62, crossAxisSpacing: 14, mainAxisSpacing: 14),
                  itemCount: stories.length,
                  itemBuilder: (context, i) => _card(stories[i]),
                ),
        ),
      ),
    );
  }

  Widget _card(PictureStory s) {
    final done = _done.contains(s.historyId);
    return FocusableTap(
      key: ValueKey('picture_story_${s.id}'),
      onTap: () => _open(s),
      semanticLabel: done ? '${s.title} ✓' : s.title,
      child: Container(
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20), border: Border.all(color: RC.outline, width: 2)),
        clipBehavior: Clip.antiAlias,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(
              child: Stack(
                fit: StackFit.expand,
                children: [
                  Image(
                    image: PictureStories.image(s.coverUrl),
                    fit: BoxFit.cover,
                    frameBuilder: (_, child, frame, sync) => sync || frame != null ? child : const _CoverPlaceholder(),
                    errorBuilder: (_, _, _) => const _CoverPlaceholder(),
                  ),
                  if (done)
                    PositionedDirectional(
                      top: 6,
                      end: 6,
                      child: CircleAvatar(key: ValueKey('picture_done_${s.id}'), radius: 16, backgroundColor: const Color(0xFF2E9E5B), child: const Icon(Icons.check_rounded, color: Colors.white, size: 22)),
                    ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(8),
              child: Text(s.title, textDirection: TextDirection.rtl, textAlign: TextAlign.center, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: RC.ink)),
            ),
          ],
        ),
      ),
    );
  }
}

class _CoverPlaceholder extends StatelessWidget {
  const _CoverPlaceholder();

  @override
  Widget build(BuildContext context) => const ColoredBox(color: Color(0xFFEDE4FF), child: Center(child: Text('📖', style: TextStyle(fontSize: 40))));
}

/// The full-screen reader. The stories are Arabic, so the pages always turn right to left, whatever the interface language.
/// Finishing (the last page's button) is what counts the story as read.
class PictureStoryReader extends StatefulWidget {
  final ChildProfile child;
  final PictureStory story;
  const PictureStoryReader({super.key, required this.child, required this.story});

  /// A moment to look at the picture after its words. Tests set it longer than their screen transitions.
  @visibleForTesting
  static Duration afterVoice = const Duration(milliseconds: 300);

  @override
  State<PictureStoryReader> createState() => _PictureStoryReaderState();
}

class _PictureStoryReaderState extends State<PictureStoryReader> {
  final PageController _pages = PageController();
  final GlobalKey _pageViewKey = GlobalKey(); // the pages keep their place when the screen turns
  final Map<int, int> _attempts = {}; // page index -> retries
  int _page = 0;
  bool _finished = false;
  bool _saving = false;
  String? _praise;
  final PictureNarrator _narrator = PictureNarrator();

  /// The pages turn by themselves; the middle button stops that and the child turns them.
  bool _auto = true;

  /// The speaker button: this story goes quiet, the pages keep turning.
  bool _muted = false;
  Timer? _turnTimer;
  int _reading = 0;

  /// A moment to look at the picture after its words, and the time a page without a recording stays open.
  static const Duration _quietPage = Duration(seconds: 5);

  PictureStory get _story => widget.story;

  @override
  void initState() {
    super.initState();
    AudioGate.instance.addListener(_onGate);
    _read([_story.titleAudioUrl, _story.pageAudioUrl(1)]);
  }

  /// A family call or leaving the app stops the story, and it does not start again by itself.
  void _onGate() {
    if (AudioGate.instance.silenced && _auto && mounted) _pause();
  }

  /// Says [urls] and, when the pages turn by themselves, turns to the next one. The last page waits for the child.
  Future<void> _read(List<String> urls) async {
    _turnTimer?.cancel();
    final reading = ++_reading;
    if (_muted) _narrator.stop();
    final heard = !_muted && await _narrator.say(urls);
    if (!mounted || reading != _reading || !_auto || _finished || _page + 1 >= _story.pages) return;
    _turnTimer = Timer(heard ? PictureStoryReader.afterVoice : _quietPage, () {
      if (!mounted || !_auto || _finished || AudioGate.instance.silenced) return;
      if (ModalRoute.of(context)?.isCurrent == false) return; // something else is on top of the story
      _go(_page + 1);
    });
  }

  void _sayPage() => _read([_story.pageAudioUrl(_page + 1)]);

  void _toggleMute() {
    setState(() => _muted = !_muted);
    _sayPage(); // quiet: only the wait for the next page starts again; loud: this page is said from its start
  }

  void _hush() {
    _turnTimer?.cancel();
    _reading++;
    _narrator.stop();
  }

  void _pause() {
    _hush();
    setState(() => _auto = false);
  }

  void _resume() {
    setState(() => _auto = true);
    _sayPage();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _fetchNext();
  }

  @override
  void dispose() {
    AudioGate.instance.removeListener(_onGate);
    _turnTimer?.cancel();
    _narrator.dispose();
    _pages.dispose();
    super.dispose();
  }

  /// The next page is fetched while this one is read. A failure is shown when that page is opened.
  void _fetchNext() {
    if (_page + 1 >= _story.pages) return;
    precacheImage(PictureStories.image(_story.pageUrl(_page + 2)), context, onError: (_, _) {});
  }

  void _go(int page) => _pages.animateToPage(page, duration: const Duration(milliseconds: 300), curve: Curves.easeOut);

  Future<void> _retry(int index) async {
    await PictureStories.image(_story.pageUrl(index + 1)).evict();
    if (mounted) setState(() => _attempts[index] = (_attempts[index] ?? 0) + 1);
  }

  Future<void> _finish() async {
    if (_saving || _finished) return;
    _saving = true;
    _hush();
    final id = widget.child.id;
    await StoryStore.addListening(id, _story.historyId, 0, completed: true);
    // Reading is exposure only: it is never counted as understanding.
    await LearningRecords.add(id, RecordType.story, _story.historyId, Evidence.exposure);
    final said = await CompanionService.react(id, CompanionMoment.storyDone, eventId: 'story:${_story.historyId}', age: widget.child.age, speak: false);
    if (!mounted) return;
    setState(() {
      _finished = true;
      _praise = said?.text(AppLocale.instance.code);
    });
  }

  void _again() {
    setState(() {
      _finished = false;
      _saving = false;
      _page = 0;
    });
    _sayPage();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        backgroundColor: const Color(0xFFFFF3DC),
        body: SafeArea(
          child: Directionality(
            textDirection: TextDirection.rtl,
            child: _finished ? _donePanel() : _reader(),
          ),
        ),
      );

  Widget _reader() => LayoutBuilder(
        builder: (context, box) {
          final wide = box.maxWidth > box.maxHeight;
          final last = _page == _story.pages - 1;
          final previous = _NavButton(
            key: const ValueKey('picture_prev'),
            icon: Icons.arrow_back_rounded,
            label: tr2('السابق', 'Back'),
            onPressed: _page == 0 ? null : () => _go(_page - 1),
          );
          final next = last
              ? _NavButton(key: const ValueKey('picture_finish'), icon: Icons.check_rounded, label: tr2('خلصت الحكاية', 'I finished'), color: const Color(0xFF2E9E5B), onPressed: _finish)
              : _NavButton(key: const ValueKey('picture_next'), icon: Icons.arrow_forward_rounded, label: tr2('التالي', 'Next'), onPressed: () => _go(_page + 1));
          // On the last page there is nothing to turn to.
          final auto = last
              ? const SizedBox(width: 56)
              : IconButton.filled(
                  key: const ValueKey('picture_auto'),
                  tooltip: _auto ? tr2('إيقاف التقليب', 'Stop turning') : tr2('تقليب تلقائي', 'Turn by itself'),
                  iconSize: 36,
                  style: IconButton.styleFrom(backgroundColor: const Color(0xFFF29B1D), foregroundColor: Colors.white, minimumSize: const Size(64, 64)),
                  onPressed: _auto ? _pause : _resume,
                  icon: Icon(_auto ? Icons.pause_rounded : Icons.play_arrow_rounded),
                );
          // «next» is on the right in every language (owner 2026-12-27), so the pages also move left to right.
          final rtl = Directionality.of(context) == TextDirection.rtl;
          final pages = PageView.builder(
            reverse: rtl,
            key: _pageViewKey,
            controller: _pages,
            itemCount: _story.pages,
            onPageChanged: (i) {
              setState(() => _page = i);
              _fetchNext();
              _sayPage();
            },
            itemBuilder: (context, i) => _pageBody(i, wide),
          );
          return Column(
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                child: Row(
                  children: [
                    IconButton.filled(key: const ValueKey('picture_close'), tooltip: tr2('رجوع', 'Back'), iconSize: 28, onPressed: () => Navigator.maybePop(context), icon: const Icon(Icons.close_rounded)),
                    const SizedBox(width: 8),
                    IconButton.filled(
                      key: const ValueKey('picture_mute'),
                      tooltip: _muted ? tr2('شغّل الصوت', 'Sound on') : tr2('اقفل الصوت', 'Mute'),
                      iconSize: 28,
                      style: _muted ? IconButton.styleFrom(backgroundColor: const Color(0xFFC0392B), foregroundColor: Colors.white) : null,
                      onPressed: _toggleMute,
                      icon: Icon(_muted || !AudioPrefs.instance.voiceOn ? Icons.volume_off_rounded : Icons.volume_up_rounded),
                    ),
                    const SizedBox(width: 8),
                    Expanded(child: Text(_story.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, color: RC.ink))),
                    Text('${_page + 1} / ${_story.pages}', key: const ValueKey('picture_page_number'), textDirection: TextDirection.ltr, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: RC.ink)),
                  ],
                ),
              ),
              if (wide)
                Expanded(
                  child: Row(
                    textDirection: TextDirection.ltr,
                    children: [
                      Padding(padding: const EdgeInsets.all(8), child: Directionality(textDirection: TextDirection.ltr, child: previous)),
                      Expanded(child: Stack(children: [Positioned.fill(child: pages), Positioned(left: 0, right: 0, bottom: 8, child: Center(child: auto))])),
                      Padding(padding: const EdgeInsets.all(8), child: Directionality(textDirection: TextDirection.ltr, child: next)),
                    ],
                  ),
                )
              else ...[
                Expanded(child: pages),
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 4, 16, 12),
                  child: Row(textDirection: TextDirection.ltr, mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                    Directionality(textDirection: TextDirection.ltr, child: previous),
                    auto,
                    Directionality(textDirection: TextDirection.ltr, child: next),
                  ]),
                ),
              ],
            ],
          );
        },
      );

  Widget _pageBody(int i, bool wide) {
    final caption = Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        child: Text(
          _story.captions[i],
          key: ValueKey('picture_caption_${i + 1}'),
          textAlign: TextAlign.center,
          style: TextStyle(fontSize: wide ? 22 : 24, height: 1.6, fontWeight: FontWeight.w800, color: RC.ink),
        ),
      ),
    );
    final picture = Padding(padding: const EdgeInsets.all(8), child: _picture(i));
    return wide
        ? Row(children: [Expanded(flex: 5, child: picture), Expanded(flex: 4, child: caption)])
        : Column(children: [Expanded(child: picture), SizedBox(height: 140, width: double.infinity, child: caption)]);
  }

  Widget _picture(int i) => Image(
        key: ValueKey('picture_page_${i + 1}_${_attempts[i] ?? 0}'),
        image: PictureStories.image(_story.pageUrl(i + 1)),
        fit: BoxFit.contain,
        semanticLabel: _story.captions[i],
        frameBuilder: (_, child, frame, sync) => sync || frame != null ? child : const Center(child: CircularProgressIndicator(key: ValueKey('picture_loading'))),
        errorBuilder: (_, _, _) => Center(
          child: SingleChildScrollView(
            child: Column(
              key: const ValueKey('picture_failed'),
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.wifi_off_rounded, size: 48, color: RC.outline),
                const SizedBox(height: 8),
                Text(tr2('الصورة لسه ما وصلتش. اتأكدوا من الإنترنت وجرّبوا تاني.', 'The picture has not arrived. Check the internet and try again.'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: RC.ink)),
                const SizedBox(height: 8),
                FilledButton.icon(key: const ValueKey('picture_retry'), onPressed: () => _retry(i), icon: const Icon(Icons.refresh_rounded), label: Text(tr2('حاول مرة أخرى', 'Try again'))),
              ],
            ),
          ),
        ),
      );

  Widget _donePanel() => Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            key: const ValueKey('picture_done'),
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('🌟', style: TextStyle(fontSize: 72)),
              Text(tr2('خلصت الحكاية!', 'You finished the story!'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900, color: RC.ink)),
              if (_praise != null) Padding(padding: const EdgeInsets.only(top: 8), child: Text(_praise!, textAlign: TextAlign.center, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: RC.ink))),
              const SizedBox(height: 24),
              Wrap(
                spacing: 16,
                runSpacing: 12,
                alignment: WrapAlignment.center,
                children: [
                  FilledButton.icon(key: const ValueKey('picture_back_to_shelf'), style: FilledButton.styleFrom(minimumSize: const Size(64, 56)), onPressed: () => Navigator.maybePop(context), icon: const Icon(Icons.auto_stories_rounded), label: Text(tr2('حكاية تانية', 'Another story'))),
                  OutlinedButton.icon(key: const ValueKey('picture_again'), style: OutlinedButton.styleFrom(minimumSize: const Size(64, 56)), onPressed: _again, icon: const Icon(Icons.replay_rounded), label: Text(tr2('اقرأها من تاني', 'Read it again'))),
                ],
              ),
            ],
          ),
        ),
      );
}

class _NavButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback? onPressed;
  final Color color;
  const _NavButton({super.key, required this.icon, required this.label, required this.onPressed, this.color = const Color(0xFF7B3FE4)});

  @override
  Widget build(BuildContext context) => IconButton.filled(
        tooltip: label,
        iconSize: 40,
        style: IconButton.styleFrom(backgroundColor: color, foregroundColor: Colors.white, minimumSize: const Size(72, 72)),
        onPressed: onPressed,
        icon: Icon(icon, textDirection: TextDirection.ltr),
      );
}
