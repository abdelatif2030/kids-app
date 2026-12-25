import 'dart:async';

import '../media/audio.dart';
import '../media/audio_gate.dart';

/// Plays the recorded narration of a picture story, streamed from the owner's media storage. A missing recording or no
/// network leaves the page silent: the device voice is never used. Respects the parent's "voice on" switch and is silenced
/// by a family call or by the app leaving the screen.
class PictureNarrator {
  PictureNarrator() {
    AudioGate.instance.addListener(_onGate);
  }

  FilePlayer? _player;
  int _turn = 0;

  void _onGate() {
    if (AudioGate.instance.silenced) stop();
  }

  bool _allowed(int turn) => turn == _turn && AudioPrefs.instance.voiceOn && !AudioGate.instance.silenced;

  /// Says [urls] one after the other, stopping whatever was being said.
  Future<void> say(List<String> urls) async {
    stop();
    final turn = _turn;
    for (final url in urls) {
      if (!_allowed(turn)) return;
      try {
        final player = _player ??= AppAudio.newPlayer();
        if (await player.load(RemoteAudio(url, 'owner')) == null) continue;
        if (!_allowed(turn)) return;
        await player.play(); // ends when the clip finishes or is stopped
        if (turn != _turn) return;
        await player.pause(); // so that the next load waits for its own play()
      } catch (_) {
        return;
      }
    }
  }

  void stop() {
    _turn++;
    unawaited(_player?.pause().catchError((Object _) {}));
  }

  void dispose() {
    AudioGate.instance.removeListener(_onGate);
    _turn++;
    unawaited(_player?.dispose().catchError((Object _) {}));
    _player = null;
  }
}
