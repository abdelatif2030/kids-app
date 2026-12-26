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

  /// Says [urls] one after the other, stopping whatever was being said. True when the last of them was heard to its
  /// end: false when it has no recording, the voice is off, or it was stopped.
  Future<bool> say(List<String> urls) async {
    stop();
    final turn = _turn;
    var heard = false;
    for (final url in urls) {
      heard = false;
      if (!_allowed(turn)) return false;
      try {
        final player = _player ??= AppAudio.newPlayer();
        if (await player.load(RemoteAudio(url, 'owner')) == null) continue;
        if (!_allowed(turn)) return false;
        await player.play(); // ends when the clip finishes or is stopped
        if (turn != _turn) return false;
        heard = true;
        await player.pause(); // so that the next load waits for its own play()
      } catch (_) {
        return false;
      }
    }
    return heard;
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
