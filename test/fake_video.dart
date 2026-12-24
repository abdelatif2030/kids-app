import 'dart:async';

import 'package:flutter/widgets.dart';
// ignore: depend_on_referenced_packages
import 'package:video_player_platform_interface/video_player_platform_interface.dart';

/// A video platform for widget tests: every video is two minutes long, opens at once and plays without a decoder.
class FakeVideoPlatform extends VideoPlayerPlatform {
  /// The addresses opened, in order.
  final List<String> opened = [];
  Duration position = Duration.zero;
  int _next = 0;

  @override
  Future<void> init() async {}
  @override
  Future<int?> createWithOptions(VideoCreationOptions options) async {
    opened.add(options.dataSource.uri ?? '');
    position = Duration.zero;
    return _next++;
  }

  @override
  Stream<VideoEvent> videoEventsFor(int playerId) =>
      Stream.value(VideoEvent(eventType: VideoEventType.initialized, duration: const Duration(minutes: 2), size: const Size(360, 640)));
  @override
  Future<void> dispose(int playerId) async {}
  @override
  Future<void> setLooping(int playerId, bool looping) async {}
  @override
  Future<void> play(int playerId) async {}
  @override
  Future<void> pause(int playerId) async {}
  @override
  Future<void> setVolume(int playerId, double volume) async {}
  @override
  Future<void> setPlaybackSpeed(int playerId, double speed) async {}
  @override
  Future<void> seekTo(int playerId, Duration to) async => position = to;
  @override
  Future<Duration> getPosition(int playerId) async => position;
  @override
  Future<void> setMixWithOthers(bool mixWithOthers) async {}
  @override
  Widget buildViewWithOptions(VideoViewOptions options) => const SizedBox.expand();
}
