import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../design/worlds.dart';
import '../journey/models.dart';
import '../l10n/strings.dart';
import 'book_library.dart';

/// The 90 new stories (Muse, `assets/book_stories_90/library.json`): eight sections. Owner decision 2026-11-29: they live inside the stories island
/// behind a small choice screen («حكاياتنا الدينية» = the 62 stories, «حواديت جديدة» = these). These screens are drawn in code until Muse's pictures
/// for the new library arrive; the picture screens of the 62 are not touched.
class NewBookStory {
  final String id;
  final String title;
  final bool ready;
  const NewBookStory(this.id, this.title, this.ready);
}

class NewBookSection {
  final int n;
  final String name;
  final String emoji;
  final List<NewBookStory> stories;
  const NewBookSection(this.n, this.name, this.emoji, this.stories);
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
          [for (final s in sec['stories'] as List) NewBookStory((s as Map<String, dynamic>)['id'] as String, s['title'] as String, s['status'] == 'ready')],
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

  /// Tests set the switch directly (a real SharedPreferences read does not complete under the test's fake clock).
  @visibleForTesting
  static void useTestPreview(bool on) => _preview = on;

  @visibleForTesting
  static bool? get previewCached => _preview;

  /// What a child may see: only `ready` stories (a story that is not approved is never shown), or all of them while the parent's preview switch is on.
  /// A section with nothing to show is left out; with nothing at all the choice screen is skipped.
  static Future<List<NewBookSection>> visible() async {
    final preview = await previewOn();
    final sections = await all();
    return _filter(sections, preview);
  }

  /// The same, at once, when the library and the switch were already read (null before that).
  static List<NewBookSection>? visibleNow() => (_loaded == null || _preview == null) ? null : _filter(_loaded!, _preview!);

  static List<NewBookSection> _filter(List<NewBookSection> sections, bool preview) {
    return [
      for (final s in sections)
        if (s.stories.any((x) => preview || x.ready)) NewBookSection(s.n, s.name, s.emoji, [for (final x in s.stories) if (preview || x.ready) x]),
    ];
  }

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
    final now = NewBookLibrary.visibleNow();
    if (now != null) return pick(now);
    return FutureBuilder<List<NewBookSection>>(
      future: NewBookLibrary.visible(),
      builder: (context, snap) => snap.connectionState != ConnectionState.done ? const Scaffold(body: SizedBox.expand()) : pick(snap.data ?? const <NewBookSection>[]),
    );
  }
}

Widget _back(BuildContext context) => PositionedDirectional(
      start: 12,
      top: 12,
      child: IconButton.filled(
        key: const ValueKey('book_back'),
        tooltip: tr2('رجوع', 'Back'),
        iconSize: 30,
        style: IconButton.styleFrom(minimumSize: const Size(56, 56), backgroundColor: const Color(0xFF7B3FE4)),
        onPressed: () => Navigator.maybePop(context),
        icon: const Icon(Icons.arrow_forward_rounded, color: Colors.white),
      ),
    );

class _BigCard extends StatelessWidget {
  final Key cardKey;
  final String emoji;
  final String title;
  final String? subtitle;
  final List<Color> colors;
  final VoidCallback onTap;
  final double width;
  final double height;
  const _BigCard({required this.cardKey, required this.emoji, required this.title, this.subtitle, required this.colors, required this.onTap, required this.width, required this.height});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        label: title,
        child: SizedBox(
          width: width,
          height: height,
          child: Material(
            color: Colors.transparent,
            child: Ink(
              decoration: BoxDecoration(
                gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: colors),
                borderRadius: BorderRadius.circular(28),
                border: Border.all(color: Colors.white, width: 4),
                boxShadow: const [BoxShadow(color: Color(0x33000000), blurRadius: 10, offset: Offset(0, 5))],
              ),
              child: InkWell(
                key: cardKey,
                borderRadius: BorderRadius.circular(28),
                onTap: onTap,
                child: Padding(
                  padding: const EdgeInsets.all(10),
                  child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                    Flexible(child: FittedBox(child: Text(emoji, style: const TextStyle(fontSize: 64)))),
                    const SizedBox(height: 4),
                    Flexible(
                      child: FittedBox(
                        fit: BoxFit.scaleDown,
                        child: Text(title, textAlign: TextAlign.center, style: const TextStyle(color: Colors.white, fontSize: 24, fontWeight: FontWeight.w900, shadows: [Shadow(color: Color(0x66000000), blurRadius: 4)])),
                      ),
                    ),
                    if (subtitle != null) Text(subtitle!, textAlign: TextAlign.center, style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w700)),
                  ]),
                ),
              ),
            ),
          ),
        ),
      );
}

/// «مكتبة الحكايات»: the child chooses between the religious stories (the 62) and the new stories (the 90).
class BookChooseScreen extends StatelessWidget {
  final ChildProfile child;
  final List<NewBookSection> sections;
  const BookChooseScreen({super.key, required this.child, required this.sections});

  @override
  Widget build(BuildContext context) {
    final count = sections.fold<int>(0, (a, s) => a + s.stories.length);
    return Scaffold(
      body: WorldBackground(
        world: RWorld.story,
        logo: false,
        child: SafeArea(
          key: const ValueKey('book_choose'),
          child: Stack(children: [
            Center(
              child: LayoutBuilder(builder: (context, c) {
                final w = ((c.maxWidth - 96) / 2).clamp(150.0, 420.0);
                final h = (c.maxHeight * 0.62).clamp(170.0, 340.0);
                return Wrap(
                  alignment: WrapAlignment.center,
                  spacing: 32,
                  runSpacing: 20,
                  children: [
                    _BigCard(
                      cardKey: const ValueKey('book_choose_religious'),
                      emoji: '🕌',
                      title: tr2('حكاياتنا الدينية', 'Our religious stories'),
                      colors: const [Color(0xFF3FB6A8), Color(0xFF1E8C84)],
                      width: w,
                      height: h,
                      onTap: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => BookHubScreen(child: child))),
                    ),
                    _BigCard(
                      cardKey: const ValueKey('book_choose_new'),
                      emoji: '🌟',
                      title: tr2('حواديت جديدة', 'New tales'),
                      subtitle: tr2('$count حكاية', '$count stories'),
                      colors: const [Color(0xFFFF9A4D), Color(0xFFE5602A)],
                      width: w,
                      height: h,
                      onTap: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => NewBookHubScreen(child: child, sections: sections))),
                    ),
                  ],
                );
              }),
            ),
            _back(context),
          ]),
        ),
      ),
    );
  }
}

/// The new stories: their eight sections.
class NewBookHubScreen extends StatelessWidget {
  final ChildProfile child;
  final List<NewBookSection> sections;
  const NewBookHubScreen({super.key, required this.child, required this.sections});

  static const _colors = [
    [Color(0xFFFF9A4D), Color(0xFFE5602A)],
    [Color(0xFFB66CFF), Color(0xFF7B3FE4)],
    [Color(0xFFFFC94D), Color(0xFFE8A010)],
    [Color(0xFF4DB6FF), Color(0xFF1E88E5)],
    [Color(0xFF7ED957), Color(0xFF3FA535)],
    [Color(0xFFFF7BAC), Color(0xFFE0457F)],
    [Color(0xFF6C7BFF), Color(0xFF3F4FD0)],
    [Color(0xFF3FB6A8), Color(0xFF1E8C84)],
  ];

  @override
  Widget build(BuildContext context) => Scaffold(
        body: WorldBackground(
          world: RWorld.story,
          logo: false,
          child: SafeArea(
            key: const ValueKey('book90_hub'),
            child: Stack(children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 80, 16, 16),
                child: Center(
                  child: SingleChildScrollView(
                    child: Wrap(
                      alignment: WrapAlignment.center,
                      spacing: 18,
                      runSpacing: 18,
                      children: [
                        for (final s in sections)
                          _BigCard(
                            cardKey: ValueKey('book90_section_${s.n}'),
                            emoji: s.emoji,
                            title: s.name,
                            subtitle: tr2('${s.stories.length} حكاية', '${s.stories.length} stories'),
                            colors: _colors[(s.n - 1) % _colors.length],
                            width: 190,
                            height: 150,
                            onTap: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => NewBookSectionScreen(child: child, section: s))),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
              _back(context),
              PositionedDirectional(
                top: 18,
                start: 84,
                end: 84,
                child: Text(tr2('حواديت جديدة', 'New tales'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 30, fontWeight: FontWeight.w900, color: Color(0xFF5A2D82))),
              ),
            ]),
          ),
        ),
      );
}

/// One section: a card for each story.
class NewBookSectionScreen extends StatelessWidget {
  final ChildProfile child;
  final NewBookSection section;
  const NewBookSectionScreen({super.key, required this.child, required this.section});

  @override
  Widget build(BuildContext context) => Scaffold(
        body: WorldBackground(
          world: RWorld.story,
          logo: false,
          child: SafeArea(
            key: ValueKey('book90_section_screen_${section.n}'),
            child: Stack(children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 80, 16, 16),
                child: SingleChildScrollView(
                  child: Center(
                    child: Wrap(
                      alignment: WrapAlignment.center,
                      spacing: 14,
                      runSpacing: 14,
                      children: [
                        for (final s in section.stories)
                          _BigCard(
                            cardKey: ValueKey('book90_story_${s.id}'),
                            emoji: s.ready ? section.emoji : '👀',
                            title: s.title,
                            subtitle: s.ready ? null : tr2('معاينة', 'Preview'),
                            colors: s.ready ? const [Color(0xFFFFB347), Color(0xFFE8892B)] : const [Color(0xFF9AA5B8), Color(0xFF6C7A90)],
                            width: 200,
                            height: 130,
                            onTap: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => BookPlayerScreen(storyId: s.id, collection: NewBookLibrary.folder))),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
              _back(context),
              PositionedDirectional(
                top: 18,
                start: 84,
                end: 84,
                child: Text(section.name, textAlign: TextAlign.center, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900, color: Color(0xFF5A2D82))),
              ),
            ]),
          ),
        ),
      );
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
