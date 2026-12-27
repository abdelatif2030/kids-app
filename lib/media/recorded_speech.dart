import 'dart:async';
import 'dart:convert';

import 'package:flutter/services.dart';

import 'audio.dart';

/// The app's "voice": the recorded clips of the learning games, found by the words themselves (owner rule, 2026-12-25: the
/// phone's own voice is never used). A line without a recording stays silent and its text stays on the screen.
///
/// The list of clips is assets/games/learn_voice/manifest.js. A clip is bundled with the app, or streamed from the owner's
/// media storage (the newer ones, all Chinese ones, and everything in the hosted web demo).
class RecordedSpeech extends SpeechBackend {
  RecordedSpeech({this.bundle});

  final AssetBundle? bundle;

  static const manifestAsset = 'assets/games/learn_voice/manifest.js';
  static const remoteRoot = 'https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev/learn_voice/';

  Map<String, Set<String>> _clips = const {};
  Map<String, Set<String>> _remote = const {};
  String? _base; // set by the hosted demo: every clip is streamed from here
  Future<void>? _loading;
  FilePlayer? _player;

  static String langOf(String lang) {
    final l = lang.split('-').first;
    return const {'en', 'de', 'fr', 'it', 'zh'}.contains(l) ? l : 'ar';
  }

  static final _symbols = RegExp(r'[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{25A0}-\u{25FF}⭐]', unicode: true);

  /// The same stable id as the games (game_src/learn_games/src/kit/voice.js): FNV-1a over `<lang>|<spoken text>`.
  static String clipId(String text, String lang) {
    final spoken = text.replaceAll(_symbols, '').replaceAll(RegExp(r'\s+'), ' ').trim();
    var h = 0x811c9dc5;
    for (final b in utf8.encode('${langOf(lang)}|$spoken')) {
      h = fnvStep(h, b);
    }
    return h.toRadixString(16).padLeft(8, '0');
  }

  /// One FNV-1a step in 32 bits. The product is made in two halves: on the web a number is exact only up to 2^53, and
  /// `hash * prime` goes far past that, so the plain form gave other ids in the browser and every clip was "missing".
  static int fnvStep(int h, int byte) {
    const prime = 0x01000193;
    final x = (h ^ byte) & 0xffffffff;
    final low = (x & 0xffff) * prime;
    final high = (((x >> 16) * prime) & 0xffff) * 0x10000;
    return (low + high) & 0xffffffff;
  }

  Future<void> load() => _loading ??= _read();

  Future<void> _read() async {
    try {
      final raw = await (bundle ?? rootBundle).loadString(manifestAsset);
      final start = raw.indexOf('{'), end = raw.lastIndexOf('}');
      final data = jsonDecode(raw.substring(start, end + 1)) as Map<String, dynamic>;
      Map<String, Set<String>> sets(Object? m) => {
            if (m is Map)
              for (final e in m.entries)
                if (e.value is List) e.key as String: {for (final id in e.value as List) id as String},
          };
      _clips = sets(data);
      _remote = sets(data['_remote']);
      _base = RegExp(r'__learnVoiceBase="([^"]+)"').firstMatch(raw)?.group(1);
    } catch (_) {
      _loading = null; // no list: silent now, look again next time
    }
  }

  /// Is there a recording of exactly these words? (False until [load] has finished.)
  bool has(String text, String lang) => _clips[langOf(lang)]?.contains(clipId(text, lang)) ?? false;

  @override
  Future<bool> isAvailable(String lang) async {
    await load();
    return _clips[langOf(lang)]?.isNotEmpty ?? false;
  }

  /// Where the clip is played from, first choice first.
  List<MediaRef> sources(String text, String lang) {
    final l = langOf(lang), id = clipId(text, lang);
    final path = '$l/$id.mp3';
    final streamed = RemoteAudio('${_base ?? remoteRoot}$path', 'owner');
    if (_base != null || l == 'zh' || (_remote[l]?.contains(id) ?? false)) return [streamed];
    return [AssetAudio('assets/games/learn_voice/$path'), streamed];
  }

  @override
  Future<void> speak(String text, {String lang = 'ar', double rate = 1.0}) async {
    await load();
    if (!has(text, lang)) throw StateError('no recording');
    final player = _player ??= AppAudio.newPlayer();
    for (final ref in sources(text, lang)) {
      if (await player.load(ref) == null) continue;
      // recordings have their own pace: only the "slow" button changes it
      await player.setSpeed(rate < AudioPrefs.instance.speechRate ? 0.8 : 1.0);
      await player.play(); // ends when the clip finishes or is stopped
      await player.pause(); // so that the next load waits for its own play()
      return;
    }
    throw StateError('the recording could not be loaded');
  }

  @override
  Future<void> stop() async => _player?.pause();
}
