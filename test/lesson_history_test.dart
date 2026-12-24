import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/data_reset.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/lessons_own/own_lessons.dart';
import 'package:kids_app/lessons_own/own_lessons_screens.dart';
import 'package:kids_app/progress_report.dart';
import 'package:kids_app/session_manager.dart';
import 'package:kids_app/watch_history.dart';
import 'package:shared_preferences/shared_preferences.dart';
// ignore: depend_on_referenced_packages
import 'package:video_player_platform_interface/video_player_platform_interface.dart';

import 'fake_video.dart';

/// A minute of playing as soon as it was started.
class _Minute implements Stopwatch {
  bool _ran = false;
  bool _running = false;
  @override
  void start() => _ran = _running = true;
  @override
  void stop() => _running = false;
  @override
  void reset() => _ran = false;
  @override
  bool get isRunning => _running;
  @override
  Duration get elapsed => _ran ? const Duration(minutes: 1) : Duration.zero;
  @override
  int get elapsedMicroseconds => elapsed.inMicroseconds;
  @override
  int get elapsedMilliseconds => elapsed.inMilliseconds;
  @override
  int get elapsedTicks => elapsed.inMicroseconds;
  @override
  int get frequency => 1000000;
}

OwnLesson _lesson(String id, String category) => OwnLesson(
  id: id,
  title: id,
  category: category,
  minAge: 1,
  maxAge: 6,
  durationSec: 120,
  video: Uri.parse('https://videos.example.org/$id.mp4'),
  poster: Uri.parse('https://videos.example.org/$id.jpg'),
);

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppLocale.instance.set('ar');
    SessionManager.instance.reason.value = null;
  });

  test('lesson categories map to subjects; a cartoon is not a lesson', () {
    expect(_lesson('a', 'letters').subject, 'arabic');
    expect(_lesson('a', 'shapes').subject, 'math');
    expect(_lesson('a', 'animals').subject, 'discover');
    expect(_lesson('a', 'drawing').subject, 'drawing');
    expect(_lesson('a', 'series').subject, isNull);
  });

  testWidgets('leaving the lesson player records what was watched, for that child', (t) async {
    VideoPlayerPlatform.instance = FakeVideoPlatform();
    OwnLessonPlayer.newStopwatch = _Minute.new;
    addTearDown(() => OwnLessonPlayer.newStopwatch = Stopwatch.new);
    t.view.physicalSize = const Size(600, 900);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    await t.pumpWidget(
      MaterialApp(
        home: Builder(
          builder: (context) => TextButton(
            onPressed: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => OwnLessonPlayer(playlist: [_lesson('abc', 'math')], index: 0, childId: 'k1'))),
            child: const Text('go'),
          ),
        ),
      ),
    );
    await t.tap(find.text('go'));
    await t.pump();
    await t.pump(const Duration(milliseconds: 400));
    await t.pump(const Duration(milliseconds: 400));
    await t.pageBack();
    await t.pump();
    await t.pump(const Duration(seconds: 4));
    await t.pump(const Duration(milliseconds: 100)); // the closed player is disposed
    final e = (await t.runAsync(WatchHistory.load))!.single;
    expect((e.videoId, e.subject, e.childId, e.seconds, e.completed), ('own:abc', 'math', 'k1', 60, false));
  });

  test('the dashboard counts a finished own lesson under its subject, without any bundled video list', () async {
    await WatchHistory.record(videoId: 'own:abc', title: 'x', seconds: 90, completed: true, subject: 'math', childId: 'k1');
    final r = buildReport(end: DateTime.now(), events: const [], watch: await WatchHistory.load(), usedSeconds: const {}, videos: const [], targets: const {'math': 2}, age: 4);
    expect(r.videosFinished, 1);
    expect(r.lessonsPerSubject['math'], 1);
  });

  test('deleting a child removes their viewing history and keeps the other child\'s', () async {
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    JourneyStore.instance = store;
    await WatchHistory.record(videoId: 'own:a', title: 'a', seconds: 30, completed: true, childId: 'k1');
    await WatchHistory.record(videoId: 'own:b', title: 'b', seconds: 30, completed: false, childId: 'k2');
    expect(((await exportChildData('k1'))['watched'] as List).length, 1);
    await deleteOneChild('k1');
    expect([for (final e in await WatchHistory.load()) e.videoId], ['own:b']);
  });
}
