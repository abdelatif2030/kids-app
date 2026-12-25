import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/lessons_own/own_lessons.dart';
import 'package:kids_app/lessons_own/own_lessons_screens.dart';
import 'package:kids_app/session_manager.dart';
import 'package:shared_preferences/shared_preferences.dart';
// ignore: depend_on_referenced_packages
import 'package:video_player_platform_interface/video_player_platform_interface.dart';

import 'fake_video.dart';

/// Previous / next / rewind never start or repeat a video once the session time is up.
OwnLesson _lesson(String id) => OwnLesson(
  id: id,
  title: id,
  category: 'letters',
  minAge: 1,
  maxAge: 6,
  durationSec: 120,
  video: Uri.parse('https://videos.example.org/$id.mp4'),
  poster: Uri.parse('https://videos.example.org/$id.jpg'),
);

void main() {
  late FakeVideoPlatform video;
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    video = FakeVideoPlatform();
    VideoPlayerPlatform.instance = video;
    await AppLocale.instance.set('ar');
    SessionManager.instance.reason.value = null;
  });
  tearDown(() => SessionManager.instance.reason.value = null);

  Future<void> openPlayer(WidgetTester t) async {
    t.view.physicalSize = const Size(600, 900); // upright: the controls stay on screen
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    await t.pumpWidget(
      MaterialApp(
        home: Builder(
          builder: (context) => TextButton(
            onPressed: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => OwnLessonPlayer(playlist: [_lesson('a'), _lesson('b')], index: 0))),
            child: const Text('go'),
          ),
        ),
      ),
    );
    await t.tap(find.text('go'));
    await t.pump();
    await t.pump(const Duration(milliseconds: 400));
    await t.pump(const Duration(milliseconds: 400));
    expect(find.byKey(const ValueKey('player_next')), findsOneWidget);
  }

  testWidgets('next starts the next video while there is time', (t) async {
    await openPlayer(t);
    await t.tap(find.byKey(const ValueKey('player_next')));
    await t.pump();
    await t.pump(const Duration(milliseconds: 400));
    expect(video.opened.length, 2);
    await t.pageBack();
    await t.pump();
    await t.pump(const Duration(seconds: 4));
    await t.pump(const Duration(milliseconds: 100));
  });

  testWidgets('time up during a video: it plays on, but no rewind and next closes the player', (t) async {
    await openPlayer(t);
    video.position = const Duration(seconds: 50);
    await t.pump(const Duration(milliseconds: 300)); // the player reads the position
    SessionManager.instance.reason.value = RestReason.limit;
    await t.pump();
    expect(find.byType(OwnLessonPlayer), findsOneWidget, reason: 'a playing video is not cut off');
    await t.tap(find.byKey(const ValueKey('player_back10')));
    await t.pump();
    expect(video.position, const Duration(seconds: 50));
    await t.tap(find.byKey(const ValueKey('player_next')));
    await t.pump();
    await t.pump(const Duration(seconds: 1));
    await t.pump(const Duration(milliseconds: 100));
    expect(video.opened.length, 1, reason: 'no new video');
    expect(find.byType(OwnLessonPlayer), findsNothing);
  });

  testWidgets('a finished drawing lesson counts ten seconds, then the next starts; «wait» keeps the drawing', (t) async {
    OwnLesson draw(String id) => OwnLesson(id: id, title: id, category: 'drawing', minAge: 1, maxAge: 6, durationSec: 120, video: Uri.parse('https://videos.example.org/$id.mp4'), poster: Uri.parse('https://videos.example.org/$id.jpg'));
    t.view.physicalSize = const Size(600, 900);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    await t.pumpWidget(MaterialApp(home: OwnLessonPlayer(playlist: [draw('a'), draw('b'), draw('c')], index: 0)));
    await t.pump();
    await t.pump(const Duration(milliseconds: 400));
    Future<void> finish() async {
      await t.tap(find.byKey(const ValueKey('player_play'))); // pause
      await t.pump(const Duration(milliseconds: 100));
      t.widget<Slider>(find.byKey(const ValueKey('player_seek'))).onChanged!(120000);
      await t.pump(const Duration(milliseconds: 100));
    }

    await finish();
    expect(find.byKey(const ValueKey('next_countdown')), findsOneWidget);
    expect(find.text('10'), findsOneWidget);
    await t.pump(const Duration(seconds: 9));
    expect(video.opened.length, 1);
    await t.pump(const Duration(seconds: 1));
    await t.pump(const Duration(milliseconds: 400));
    expect(video.opened.length, 2);

    await finish();
    await t.tap(find.byKey(const ValueKey('next_wait')));
    await t.pump(const Duration(seconds: 12));
    expect(video.opened.length, 2);
    expect(find.byKey(const ValueKey('next_countdown')), findsNothing);
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 4));
  });
}
