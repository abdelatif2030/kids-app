import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/stories/book_new_library.dart';
import 'package:kids_app/stories/picture_stories.dart';
import 'package:kids_app/stories/picture_story_screens.dart';
import 'package:kids_app/stories/story_store.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:kids_app/media/audio.dart';
import 'package:kids_app/stories/picture_narrator.dart';
import 'fake_audio.dart';

const _kid = ChildProfile(id: 'k', nickname: 'ليلى', age: 4);

/// A picture that is there at once, or one that fails as it does with no network. No request is made.
class _FakeImage extends ImageProvider<_FakeImage> {
  final ui.Image? picture;
  final String url;
  const _FakeImage(this.url, this.picture);

  @override
  Future<_FakeImage> obtainKey(ImageConfiguration configuration) => SynchronousFuture<_FakeImage>(this);

  @override
  ImageStreamCompleter loadImage(_FakeImage key, ImageDecoderCallback decode) => OneFrameImageStreamCompleter(
        picture == null ? Future<ImageInfo>.error(StateError('offline')) : SynchronousFuture<ImageInfo>(ImageInfo(image: picture!.clone())),
      );

  @override
  bool operator ==(Object other) => other is _FakeImage && other.url == url && other.picture == picture;

  @override
  int get hashCode => Object.hash(url, picture);
}

PictureStory _story(String id, {int min = 3, int max = 8}) => PictureStory(
      id: id,
      title: 'حكاية $id',
      minAge: min,
      maxAge: max,
      captions: [for (var i = 1; i <= 12; i++) 'سطر $i من $id'],
    );

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late ui.Image picture;
  var online = true;
  var said = <FakePlayer>[];

  setUpAll(() async => picture = await createTestImage(width: 30, height: 40));

  setUp(() {
    // the fake player finishes at once: a real clip takes seconds, so a page must not turn while a screen is opening
    PictureStoryReader.afterVoice = const Duration(seconds: 3);
    SharedPreferences.setMockInitialValues({});
    PaintingBinding.instance.imageCache.clear();
    PaintingBinding.instance.imageCache.clearLiveImages();
    PictureStories.resetForTests();
    PictureStories.useTestStories([_story('S04'), _story('S31', min: 5)]);
    final players = <FakePlayer>[];
    said = players;
    AppAudio.newPlayer = () {
      final p = FakePlayer();
      players.add(p);
      return p;
    };
    online = true;
    PictureStories.image = (url) => _FakeImage(url, online ? picture : null);
  });

  void screen(WidgetTester tester, Size size) {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
  }

  group('the bundled list', () {
    final stories = PictureStories.parse(File(PictureStories.indexAsset).readAsStringSync());

    test('S04 to S55 with twelve pages, then the longer books with twenty-four', () {
      const books = ['S56', 'S57', 'S58', 'S59', 'S60', 'S61', 'S62', 'S63', 'S64', 'S65', 'S66', 'S67', 'S68', 'S69', 'S70', 'S71', 'S72'];
      expect(stories.map((s) => s.id).toList(), [for (var n = 4; n <= 55; n++) 'S${n.toString().padLeft(2, '0')}', ...books]);
      for (final s in stories) {
        expect(s.pages, books.contains(s.id) ? 24 : 12, reason: s.id);
      }
    });

    test('ages 3 to 8, and the dark night story from 5', () {
      for (final s in stories) {
        expect((s.minAge, s.maxAge), s.id == 'S31' ? (5, 8) : (3, 8), reason: s.id);
      }
    });

    test('pages stream from the media storage; only the list is bundled', () {
      expect(stories.first.pageUrl(3), '$kPictureStoriesBaseUrl/stories_s04/S04/p03.webp');
      expect(stories.first.coverUrl, '$kPictureStoriesBaseUrl/stories_s04/S04/cover.webp');
      final pubspec = File('pubspec.yaml').readAsStringSync();
      expect(pubspec, contains('- assets/picture_stories/index.json'));
      expect(Directory('assets/picture_stories').listSync().map((f) => f.uri.pathSegments.last), ['index.json']);
    });

    test('a damaged list or entry is skipped, never thrown', () {
      expect(PictureStories.parse('{'), isEmpty);
      expect(PictureStories.parse('{"stories":[{"id":"../x","title":"a","pages":1,"minAge":3,"maxAge":8,"captions":["a"]},{"id":"S1"}]}'), isEmpty);
    });
  });

  testWidgets('the stories choice screen has the shelf button; the shelf shows only the child\'s age', (tester) async {
    screen(tester, const Size(780, 360));
    await tester.pumpWidget(MaterialApp(home: BookChooseScreen(child: _kid, sections: const [])));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('picture_stories_open')));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('picture_story_S04')), findsOneWidget);
    expect(find.byKey(const ValueKey('picture_story_S31')), findsNothing);
  });

  testWidgets('no story for the age: no button', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: PictureStoriesButton(child: ChildProfile(id: 'b', nickname: 'ب', age: 2)))));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('picture_stories_open')), findsNothing);
  });

  testWidgets('reading: buttons and swipe turn the pages; only finishing counts, and the shelf marks it', (tester) async {
    screen(tester, const Size(390, 780));
    await tester.pumpWidget(const MaterialApp(home: PictureStoryShelf(child: _kid)));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('picture_story_S04')));
    await tester.pumpAndSettle();
    expect(find.text('سطر 1 من S04'), findsOneWidget);
    expect(find.text('1 / 12'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('picture_next')));
    await tester.pumpAndSettle();
    expect(find.text('سطر 2 من S04'), findsOneWidget);
    // Next is on the right (owner 2026-12-27): dragging to the left brings the next page.
    await tester.fling(find.byType(PageView), const Offset(-300, 0), 1200);
    await tester.pumpAndSettle();
    expect(find.text('3 / 12'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('picture_prev')));
    await tester.pumpAndSettle();
    expect(find.text('2 / 12'), findsOneWidget);

    // Leaving half way records nothing.
    await tester.tap(find.byKey(const ValueKey('picture_close')));
    await tester.pumpAndSettle();
    expect(await StoryStore.history('k'), isEmpty);
    expect(find.byKey(const ValueKey('picture_done_S04')), findsNothing);

    await tester.tap(find.byKey(const ValueKey('picture_story_S04')));
    await tester.pumpAndSettle();
    for (var i = 0; i < 11; i++) {
      await tester.tap(find.byKey(const ValueKey('picture_next')));
      await tester.pumpAndSettle();
    }
    expect(find.byKey(const ValueKey('picture_next')), findsNothing);
    await tester.tap(find.byKey(const ValueKey('picture_finish')));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('picture_done')), findsOneWidget);
    final history = await StoryStore.history('k');
    expect([for (final h in history) (h.storyId, h.completed)], [('pic_S04', true)]);

    await tester.tap(find.byKey(const ValueKey('picture_back_to_shelf')));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('picture_done_S04')), findsOneWidget);
  });

  test('every story has a narration address for its title and each page', () {
    final s = _story('S04');
    expect(s.titleAudioUrl, endsWith('/stories_s04/narration/S04_title.mp3'));
    expect(s.pageAudioUrl(7), endsWith('/stories_s04/narration/S04_p07.mp3'));
  });

  testWidgets('the narrator says the open page, and nothing when the voice is off', (tester) async {
    final narrator = PictureNarrator();
    final s = _story('S04');
    await narrator.say([s.titleAudioUrl, s.pageAudioUrl(1)]);
    expect((said.single.loaded! as RemoteAudio).url, s.pageAudioUrl(1));
    narrator.dispose();

    AudioPrefs.instance.voiceOn = false;
    addTearDown(() => AudioPrefs.instance.voiceOn = true);
    final quiet = PictureNarrator();
    await quiet.say([s.pageAudioUrl(2)]);
    expect(said.length, 1);
    quiet.dispose();
  });

  testWidgets('the pages turn by themselves; the middle button stops that and starts it again', (tester) async {
    screen(tester, const Size(780, 360));
    await tester.pumpWidget(MaterialApp(home: PictureStoryReader(child: _kid, story: _story('S04'))));
    await tester.pumpAndSettle();
    Future<void> wait() async {
      await tester.pump(const Duration(seconds: 8));
      await tester.pumpAndSettle();
    }

    await wait();
    expect(find.text('2 / 12'), findsOneWidget);
    await wait();
    expect(find.text('3 / 12'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('picture_auto')));
    await tester.pumpAndSettle();
    await wait();
    expect(find.text('3 / 12'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('picture_next')));
    await tester.pumpAndSettle();
    await wait();
    expect(find.text('4 / 12'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('picture_auto')));
    await tester.pumpAndSettle();
    await wait();
    expect(find.text('5 / 12'), findsOneWidget);

    for (var i = 0; i < 10; i++) {
      await wait();
    }
    expect(find.text('12 / 12'), findsOneWidget); // the last page waits for the child
    expect(find.byKey(const ValueKey('picture_auto')), findsNothing);
    expect(find.byKey(const ValueKey('picture_done')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the speaker button mutes the story, the pages keep turning, and it brings the voice back', (tester) async {
    screen(tester, const Size(780, 360));
    await tester.pumpWidget(MaterialApp(home: PictureStoryReader(child: _kid, story: _story('S04'))));
    await tester.pumpAndSettle();
    String heard() => (said.single.loaded! as RemoteAudio).url.split('/').last;

    await tester.tap(find.byKey(const ValueKey('picture_mute')));
    await tester.pumpAndSettle();
    final before = heard();
    await tester.pump(const Duration(seconds: 8));
    await tester.pumpAndSettle();
    expect(find.text('2 / 12'), findsOneWidget);
    expect(heard(), before); // nothing new was said
    expect(find.byTooltip('شغّل الصوت'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('picture_mute')));
    await tester.pumpAndSettle();
    expect(heard(), 'S04_p02.mp3');
    expect(tester.takeException(), isNull);
  });

  testWidgets('offline: a gentle message and retry; the caption stays readable', (tester) async {
    screen(tester, const Size(780, 360));
    online = false;
    await tester.pumpWidget(MaterialApp(home: PictureStoryReader(child: _kid, story: _story('S04'))));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('picture_failed')), findsOneWidget);
    expect(find.text('سطر 1 من S04'), findsOneWidget);
    online = true;
    await tester.ensureVisible(find.byKey(const ValueKey('picture_retry')));
    await tester.tap(find.byKey(const ValueKey('picture_retry')));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('picture_failed')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('turning the screen keeps the page; small screens do not overflow, in English too', (tester) async {
    await AppLocale.instance.set('en');
    addTearDown(() => AppLocale.instance.set('ar'));
    screen(tester, const Size(320, 640));
    await tester.pumpWidget(MaterialApp(home: PictureStoryReader(child: _kid, story: _story('S04'))));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('picture_next')));
    await tester.pumpAndSettle();
    tester.view.physicalSize = const Size(640, 320);
    await tester.pumpAndSettle();
    expect(find.text('2 / 12'), findsOneWidget);
    expect(find.text('سطر 2 من S04'), findsOneWidget);
    expect(find.byTooltip('Next'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
