import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../design/picture_stage.dart';
import '../journey/models.dart';
import '../l10n/strings.dart';
import '../media/page_voice.dart';
import '../media/hub_music.dart' show isTestBinding;
import 'book_layout.dart';
import 'book_view.dart';

/// The story book library (Muse's 62 stories, `assets/book_stories/library.json`): which stories are `ready`.
/// A story that is not ready is never shown (nothing is promised for later).
class BookLibrary {
  BookLibrary._();
  static Future<Set<String>>? _ready;

  /// The ids of the stories whose narration exists.
  static Future<Set<String>> readyIds() => _ready ??= rootBundle.loadString('assets/book_stories/library.json').then((raw) {
        final lib = jsonDecode(raw) as Map<String, dynamic>;
        return {
          for (final sec in lib['sections'] as List)
            for (final s in (sec as Map<String, dynamic>)['stories'] as List)
              if ((s as Map<String, dynamic>)['status'] == 'ready') s['id'] as String,
        };
      }).catchError((Object _) => <String>{});

  static void resetForTests() => _ready = null;
}

/// The cartoon voice (Puck) that welcomes the child to the library and to each section (assets/book_stories_ui/nav/). A missing file is silent.
class BookNavVoice {
  BookNavVoice._();
  static const hub = 'assets/book_stories_ui/nav/book_nav_hub.mp3';
  static const _sections = {1: 's1_rahmah', 2: 's2_sabr', 3: 's3_bidaya', 4: 's4_quran', 5: 's5_hadith', 6: 's6_sahaba', 7: 's7_ibadat', 8: 's8_akhlaq'};
  static String section(int n) => 'assets/book_stories_ui/nav/book_nav_${_sections[n]}.mp3';

  static void say(String asset) {
    if (isTestBinding()) return; // no audio plugin in widget tests
    PageVoice.say(asset);
  }

  static void stop() {
    if (isTestBinding()) return;
    PageVoice.stop();
  }
}

PictureSpot _backSpot(BuildContext context) => PictureSpot('back', const Offset(0.07, 0.15), 0.14, 0.30, tr2('رجوع', 'Back'), () => Navigator.maybePop(context), key: const ValueKey('book_back'), radius: 40);

/// «مكتبة الحكايات»: Muse's picture with the eight section islands. It opens when a child taps the stories island.
class BookHubScreen extends StatefulWidget {
  final ChildProfile child;
  const BookHubScreen({super.key, required this.child});

  @override
  State<BookHubScreen> createState() => _BookHubScreenState();
}

class _BookHubScreenState extends State<BookHubScreen> {
  ChildProfile get child => widget.child;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => BookNavVoice.say(BookNavVoice.hub));
  }

  @override
  void dispose() {
    BookNavVoice.stop();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final names = ['حكايات الرحمة والطبيعة', 'الصبر والأمل', 'من البداية: آدم وإبراهيم', 'حكايات وعبر من القرآن', 'من أحاديث النبي ﷺ', 'الصحابة', 'أتعلّم عباداتي', 'أخلاقي الحلوة'];
    return Scaffold(
      body: SafeArea(
        child: PictureStage(
          key: const ValueKey('book_hub'),
          asset: kBookHub.asset,
          aspect: kBookHub.aspect,
          spots: [
            _backSpot(context),
            for (var i = 0; i < kBookHub.ids.length; i++)
              () {
                final s = islandSpot(kBookHub.pills[i], up: kBookHub.up, down: kBookHub.down);
                final n = int.parse(kBookHub.ids[i]);
                return PictureSpot('section$n', s.center, s.w, s.h, names[i], () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => BookSectionScreen(child: child, section: n))), key: ValueKey('book_section_$n'));
              }(),
          ],
        ),
      ),
    );
  }
}

/// One section of the library: Muse's picture with its story islands.
class BookSectionScreen extends StatefulWidget {
  final ChildProfile child;
  final int section;
  const BookSectionScreen({super.key, required this.child, required this.section});

  @override
  State<BookSectionScreen> createState() => _BookSectionScreenState();
}

class _BookSectionScreenState extends State<BookSectionScreen> {
  Set<String>? _ready;

  @override
  void initState() {
    super.initState();
    BookLibrary.readyIds().then((r) {
      if (mounted) setState(() => _ready = r);
    });
    WidgetsBinding.instance.addPostFrameCallback((_) => BookNavVoice.say(BookNavVoice.section(widget.section)));
  }

  @override
  void dispose() {
    BookNavVoice.stop();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final pic = kBookSections[widget.section]!;
    return Scaffold(
      body: SafeArea(
        child: PictureStage(
          key: ValueKey('book_section_screen_${widget.section}'),
          asset: pic.asset,
          aspect: pic.aspect,
          spots: [
            _backSpot(context),
            for (var i = 0; i < pic.ids.length; i++)
              if (_ready == null || _ready!.contains(pic.ids[i]))
                () {
                  final id = pic.ids[i];
                  final s = islandSpot(pic.pills[i], up: pic.up, down: pic.down);
                  return PictureSpot('story_$id', s.center, s.w, s.h, id, () {
                    BookNavVoice.stop();
                    Navigator.push(context, MaterialPageRoute<void>(builder: (_) => BookPlayerScreen(storyId: id)));
                  }, key: ValueKey('book_story_$id'));
                }(),
          ],
        ),
      ),
    );
  }
}

/// A story, read aloud with its words appearing on the book page. The book's own «library» buttons close it.
class BookPlayerScreen extends StatelessWidget {
  final String storyId;

  /// `book_stories` (the 62) or `book_stories_90` (the new stories).
  final String collection;
  const BookPlayerScreen({super.key, required this.storyId, this.collection = 'book_stories'});

  @override
  Widget build(BuildContext context) => Scaffold(
        backgroundColor: const Color(0xFF40240F),
        body: SafeArea(
          child: bookViewSupported
              ? BookView(key: ValueKey('book_view_$storyId'), storyId: storyId, collection: collection, onClose: () => Navigator.maybePop(context))
              : Center(
                  child: Column(mainAxisSize: MainAxisSize.min, children: [
                    Text(tr2('الحكاية تفتح على الموبايل والتابلت والويب', 'Stories open on phones, tablets and the web'), key: const ValueKey('book_unsupported'), style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800), textAlign: TextAlign.center),
                    const SizedBox(height: 16),
                    FilledButton(key: const ValueKey('book_unsupported_back'), onPressed: () => Navigator.maybePop(context), child: Text(tr2('رجوع', 'Back'))),
                  ]),
                ),
        ),
      );
}
