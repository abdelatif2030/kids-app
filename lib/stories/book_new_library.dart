import 'dart:convert';

import '../content_flags.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../design/picture_stage.dart';
import '../journey/models.dart';
import '../l10n/strings.dart';
import 'book_library.dart';
import 'book_new_layout.dart';
import 'picture_story_screens.dart';

/// The 90 new stories (Muse, `assets/book_stories_90/library.json`): eight sections. Owner decision 2026-11-29: they live inside the stories island
/// behind a small choice screen («حكاياتنا الدينية» = the 62 stories, «حواديت جديدة» = these). These screens are drawn in code until Muse's pictures
/// for the new library arrive; the picture screens of the 62 are not touched.
class NewBookStory {
  final String id;
  final String title;
  final bool ready;

  /// Optional age range from library.json (`ageMin` / `ageMax`). A story without a tag is shown to every age.
  final int? ageMin;
  final int? ageMax;
  /// A story that is not on the section's card pictures brings its own cover (a path under `assets/book_stories_90/`).
  final String? cover;
  const NewBookStory(this.id, this.title, this.ready, {this.ageMin, this.ageMax, this.cover});

  bool fitsAge(int? age) => age == null || ((ageMin == null || age >= ageMin!) && (ageMax == null || age <= ageMax!));
}

class NewBookSection {
  final int n;
  final String name;
  final String emoji;

  /// The stories a child may see now.
  final List<NewBookStory> stories;

  /// Every story of the section in the order of the pictures (the pictures show all of them; only the visible ones can be tapped).
  final List<NewBookStory> all;
  NewBookSection(this.n, this.name, this.emoji, this.stories, {List<NewBookStory>? all}) : all = all ?? stories;
}

class NewBookLibrary {
  NewBookLibrary._();
  static const folder = 'book_stories_90';
  static const previewKey = 'book_new_preview';
  static Future<List<NewBookSection>>? _all;

  static List<NewBookSection> parse(String raw) {
    final lib = jsonDecode(raw) as Map<String, dynamic>;
    return [
      for (final sec in lib['sections'] as List)
        NewBookSection(
          (sec as Map<String, dynamic>)['n'] as int,
          sec['name'] as String,
          sec['emoji'] as String,
          [for (final s in sec['stories'] as List) NewBookStory((s as Map<String, dynamic>)['id'] as String, s['title'] as String, s['status'] == 'ready', ageMin: s['ageMin'] as int?, ageMax: s['ageMax'] as int?, cover: s['cover'] as String?)],
        ),
    ];
  }

  static List<NewBookSection>? _loaded; // the parsed library, kept after the first load so that opening the island again is instant

  static Future<List<NewBookSection>> all() => _all ??= rootBundle.loadString('assets/$folder/library.json').then(parse).catchError((Object _) => <NewBookSection>[]).then((v) => _loaded = v);

  static bool? _preview; // the switch, kept after the first read (and set at once when the parent flips it)

  /// The parent's «preview» switch (Parent settings -> Sound and learning): shows the stories that are not approved yet, so the owner can look at them.
  static Future<bool> previewOn() async {
    if (_preview != null) return _preview!;
    try {
      _preview = (await SharedPreferences.getInstance()).getBool(previewKey) ?? false;
    } catch (_) {
      _preview = false;
    }
    return _preview!;
  }

  static Future<void> setPreview(bool on) async {
    _preview = on;
    try {
      await (await SharedPreferences.getInstance()).setBool(previewKey, on);
    } catch (_) {}
  }

  /// Tests give the library directly (the real one has all 90 stories approved).
  @visibleForTesting
  static void useTestLibrary(List<NewBookSection> sections) {
    _loaded = sections;
    _all = Future.value(sections);
  }

  /// Tests set the switch directly (a real SharedPreferences read does not complete under the test's fake clock).
  @visibleForTesting
  static void useTestPreview(bool on) => _preview = on;

  @visibleForTesting
  static bool? get previewCached => _preview;

  /// What a child may see: only `ready` stories (a story that is not approved is never shown), or all of them while the parent's preview switch is on.
  /// A section with nothing to show is left out; with nothing at all the choice screen is skipped.
  static Future<List<NewBookSection>> visible({int? age}) async {
    final preview = await previewOn();
    final sections = await all();
    return _filter(sections, preview, age);
  }

  /// The same, at once, when the library and the switch were already read (null before that).
  static List<NewBookSection>? visibleNow({int? age}) => (_loaded == null || _preview == null) ? null : _filter(_loaded!, _preview!, age);

  /// [age] (when the profile has one) also hides the stories tagged for other ages; untagged stories stay visible to everyone.
  static List<NewBookSection> _filter(List<NewBookSection> sections, bool preview, [int? age]) {
    bool show(NewBookStory x) => (preview || x.ready) && (AllAges.on || x.fitsAge(age));
    return [
      for (final s in sections)
        if (s.stories.any(show)) NewBookSection(s.n, s.name, s.emoji, [for (final x in s.stories) if (show(x)) x], all: s.all),
    ];
  }

  /// What a child of [age] sees from [sections] when every ready story is on (tests).
  @visibleForTesting
  static List<NewBookSection> visibleNowForTest(List<NewBookSection> sections, {int? age}) => _filter(sections, false, age);

  static void resetForTests() {
    _all = null;
    _loaded = null;
    _preview = null;
  }
}

/// The stories island opens here: the choice screen when there are new stories to show, otherwise straight the library of the 62 (as before).
class BookEntry extends StatelessWidget {
  final ChildProfile child;
  const BookEntry({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    Widget pick(List<NewBookSection> sections) => sections.isEmpty ? BookHubScreen(child: child) : BookChooseScreen(child: child, sections: sections);
    final now = NewBookLibrary.visibleNow(age: child.age);
    if (now != null) return pick(now);
    return FutureBuilder<List<NewBookSection>>(
      future: NewBookLibrary.visible(age: child.age),
      builder: (context, snap) => snap.connectionState != ConnectionState.done ? const Scaffold(body: SizedBox.expand()) : pick(snap.data ?? const <NewBookSection>[]),
    );
  }
}

PictureSpot _backSpot(BuildContext context) => PictureSpot('back', kNewBackSpot.center, kNewBackSpot.w, kNewBackSpot.h, tr2('رجوع', 'Back'), () => Navigator.maybePop(context), key: const ValueKey('book_back'), radius: 40);

PictureSpot _spotOf(String id, Spot s, String label, VoidCallback onTap, Key key) => PictureSpot(id, s.center, s.w, s.h, label, onTap, key: key);

/// «الحكايات»: the child chooses between the religious stories (the 62) and the new tales (the 90). Muse's picture (`choose.webp`).
class BookChooseScreen extends StatelessWidget {
  final ChildProfile child;
  final List<NewBookSection> sections;
  const BookChooseScreen({super.key, required this.child, required this.sections});

  @override
  Widget build(BuildContext context) => Scaffold(
        body: SafeArea(
          child: Stack(children: [
            Positioned.fill(
              child: PictureStage(
                key: const ValueKey('book_choose'),
                asset: kChooseAsset,
                aspect: kNewPictureAspect,
                spots: [
                  _backSpot(context),
                  _spotOf('religious', kChooseReligious, tr2('حكاياتنا الدينية', 'Our religious stories'), () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => BookHubScreen(child: child))), const ValueKey('book_choose_religious')),
                  _spotOf('new', kChooseNew, tr2('حواديت جديدة', 'New tales'), () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => NewBookHubScreen(child: child, sections: sections))), const ValueKey('book_choose_new')),
                ],
              ),
            ),
            // The picture has two islands; the picture stories get their own button in the free corner beside the title sign
            // (the painted back arrow is in the other one).
            Positioned(top: 8, right: 8, child: PictureStoriesButton(child: child)),
          ]),
        ),
      );
}

/// The new tales: Muse's picture with the eight section islands (`hub90.webp`).
class NewBookHubScreen extends StatelessWidget {
  final ChildProfile child;
  final List<NewBookSection> sections;
  const NewBookHubScreen({super.key, required this.child, required this.sections});

  @override
  Widget build(BuildContext context) => Scaffold(
        body: SafeArea(
          child: PictureStage(
            key: const ValueKey('book90_hub'),
            asset: kNewHubAsset,
            aspect: kNewPictureAspect,
            spots: [
              _backSpot(context),
              for (final s in sections)
                if (s.n >= 1 && s.n <= kNewHubSpots.length)
                  _spotOf('section${s.n}', kNewHubSpots[s.n - 1], s.name, () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => NewBookSectionScreen(child: child, section: s))), ValueKey('book90_section_${s.n}')),
            ],
          ),
        ),
      );
}

/// One section: Muse's picture of cards (the classic section has three pictures, turned like pages).
class NewBookSectionScreen extends StatefulWidget {
  final ChildProfile child;
  final NewBookSection section;
  const NewBookSectionScreen({super.key, required this.child, required this.section});

  @override
  State<NewBookSectionScreen> createState() => _NewBookSectionScreenState();
}

class _NewBookSectionScreenState extends State<NewBookSectionScreen> {
  final PageController _pages = PageController();
  int _page = 0;

  @override
  void dispose() {
    _pages.dispose();
    super.dispose();
  }

  void _open(NewBookStory s) => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => BookPlayerScreen(storyId: s.id, collection: NewBookLibrary.folder)));

  Widget _picture(NewScreen screen, int offset) {
    final visible = {for (final x in widget.section.stories) x.id};
    final spots = screen.spots;
    return PictureStage(
      asset: screen.asset,
      aspect: kNewPictureAspect,
      spots: [
        _backSpot(context),
        for (var i = 0; i < spots.length; i++)
          if (offset + i < widget.section.all.length && visible.contains(widget.section.all[offset + i].id))
            _spotOf('story_${widget.section.all[offset + i].id}', spots[i], widget.section.all[offset + i].title, () => _open(widget.section.all[offset + i]), ValueKey('book90_story_${widget.section.all[offset + i].id}')),
      ],
    );
  }

  Widget _covers(List<NewBookStory> stories) => ColoredBox(
        color: const Color(0xFFFFF3DC),
        child: Stack(children: [
          Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(16, 72, 16, 40),
              child: Wrap(spacing: 16, runSpacing: 16, alignment: WrapAlignment.center, children: [
                for (final s in stories)
                  Semantics(
                    button: true,
                    label: s.title,
                    child: GestureDetector(
                      key: ValueKey('book90_story_${s.id}'),
                      onTap: () => _open(s),
                      child: SizedBox(
                        width: 180,
                        child: Card(
                          clipBehavior: Clip.antiAlias,
                          child: Column(mainAxisSize: MainAxisSize.min, children: [
                            Image.asset('assets/${NewBookLibrary.folder}/${s.cover}', height: 190, width: 180, fit: BoxFit.cover, alignment: Alignment.topCenter),
                            Padding(padding: const EdgeInsets.all(8), child: Text(s.title, textAlign: TextAlign.center, maxLines: 2, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800))),
                          ]),
                        ),
                      ),
                    ),
                  ),
              ]),
            ),
          ),
          Positioned(top: 8, left: 8, child: IconButton.filled(tooltip: tr2('رجوع', 'Back'), iconSize: 32, onPressed: () => Navigator.maybePop(context), icon: const Icon(Icons.arrow_back, textDirection: TextDirection.ltr))),
        ]),
      );

  @override
  Widget build(BuildContext context) {
    final screens = kNewScreens[widget.section.n] ?? const <NewScreen>[];
    var offset = 0;
    final pages = <Widget>[];
    for (final s in screens) {
      pages.add(_picture(s, offset));
      offset += s.count;
    }
    // Stories that are not on the pictures get one more page with their own covers.
    final covered = [for (final s in widget.section.stories) if (s.cover != null) s];
    if (covered.isNotEmpty) pages.add(_covers(covered));
    return Scaffold(
      body: SafeArea(
        key: ValueKey('book90_section_screen_${widget.section.n}'),
        child: Stack(children: [
          Positioned.fill(child: PageView(controller: _pages, onPageChanged: (i) => setState(() => _page = i), children: pages)),
          if (pages.length > 1)
            PositionedDirectional(
              bottom: 6,
              start: 0,
              end: 0,
              child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                for (var i = 0; i < pages.length; i++)
                  GestureDetector(
                    key: ValueKey('book90_page_$i'),
                    onTap: () => _pages.animateToPage(i, duration: const Duration(milliseconds: 250), curve: Curves.easeOut),
                    child: Container(width: 22, height: 22, margin: const EdgeInsets.all(6), decoration: BoxDecoration(shape: BoxShape.circle, color: i == _page ? const Color(0xFF7B3FE4) : Colors.white70, border: Border.all(color: const Color(0xFF7B3FE4), width: 2))),
                  ),
              ]),
            ),
        ]),
      ),
    );
  }
}

/// A switch in Parent settings: look at the new stories before the owner approves them.
class NewStoriesPreviewTile extends StatefulWidget {
  const NewStoriesPreviewTile({super.key});

  @override
  State<NewStoriesPreviewTile> createState() => _NewStoriesPreviewTileState();
}

class _NewStoriesPreviewTileState extends State<NewStoriesPreviewTile> {
  bool _on = NewBookLibrary.previewCached ?? false;

  @override
  void initState() {
    super.initState();
    NewBookLibrary.previewOn().then((v) {
      if (mounted) setState(() => _on = v);
    });
  }

  @override
  Widget build(BuildContext context) => SwitchListTile(
        key: const ValueKey('new_stories_preview'),
        secondary: const Icon(Icons.visibility_rounded),
        title: Text(tr2('معاينة الحواديت الجديدة (قبل الاعتماد)', 'Preview the new tales (before approval)')),
        subtitle: Text(tr2('تظهر لابنك الحكايات التي لم تُعتمد بعد، لتراجعها. أطفئها بعد المراجعة.', 'Shows the stories that are not approved yet so you can review them. Turn it off after.')),
        value: _on,
        onChanged: (v) async {
          setState(() => _on = v);
          await NewBookLibrary.setPreview(v);
        },
      );
}
