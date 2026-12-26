import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart' show AssetBundle;
import 'package:flutter_tts/flutter_tts.dart';

import 'voice_choice.dart';
import 'package:just_audio/just_audio.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'audio_manifest.dart' hide AudioSource;
import 'audio_review.dart';
import 'audio_service.dart';
import 'recorded_speech.dart';

/// Where a piece of audio comes from. Content metadata only names a source;
/// the player decides how to play it, so a local file, an authorized remote
/// file, the device voice or "no recording yet" can be swapped without
/// touching the screens.
sealed class MediaRef {
  const MediaRef();
}

/// A file bundled with the app (assets/audio/...).
class AssetAudio extends MediaRef {
  final String path;
  const AssetAudio(this.path);
}

/// A file or stream on a server we are allowed to use. Needs `license`.
class RemoteAudio extends MediaRef {
  final String url;
  final String license;
  const RemoteAudio(this.url, this.license);
}

/// Text read aloud by the phone's own text-to-speech voice (on the device, no
/// upload). A stopgap until real recordings exist.
class DeviceVoice extends MediaRef {
  final String text;
  final String lang;
  const DeviceVoice(this.text, {this.lang = 'ar'});

  /// Read the owning story's own transcript, chapter by chapter.
  const DeviceVoice.transcript({this.lang = 'ar'}) : text = '';
}

/// There is no recording yet. Playback is disabled and says why.
class NoAudio extends MediaRef {
  final String reason;
  const NoAudio([this.reason = 'لم تتم إضافة التسجيل الصوتي بعد']);
}

// ---------------------------------------------------------------------------
// Reading text aloud (letters, words, story chapters).

abstract class SpeechBackend {
  Future<bool> isAvailable(String lang);

  /// Completes when the text has been spoken or [stop] was called.
  Future<void> speak(String text, {String lang = 'ar', double rate = 1.0});
  Future<void> stop();

  /// The voices this engine offers for [lang], best first. Engines that cannot list voices return an empty list.
  Future<List<VoiceInfo>> voices(String lang) async => const [];

  /// Uses the voice called [name] for [lang] from now on (null = the best one automatically).
  Future<void> preferVoice(String lang, String? name) async {}
}

/// Optional capability of a speech backend: shape the next lines (a character's pitch and pace, the narration volume).
/// Backends that cannot do it simply do not implement it; the engine then speaks with their defaults.
abstract interface class VoiceTunable {
  void tune({double pitchScale = 1.0, double rateScale = 1.0, double volume = 1.0});
}

class TtsSpeech extends SpeechBackend implements VoiceTunable {
  final FlutterTts _tts = FlutterTts();
  double _pitchScale = 1.0, _rateScale = 1.0, _volume = 1.0;

  @override
  void tune({double pitchScale = 1.0, double rateScale = 1.0, double volume = 1.0}) {
    _pitchScale = pitchScale;
    _rateScale = rateScale;
    _volume = volume;
  }
  bool _ready = false;
  final Map<String, String> _locales = {};

  /// Arabic is read as Modern Standard Arabic (ar-SA) when the device has that
  /// voice, otherwise any Arabic voice. A device with no Arabic voice reports
  /// "unavailable" instead of reading Arabic with another language's voice.
  Future<String?> _localeFor(String lang) async {
    final cached = _locales[lang];
    if (cached != null) return cached;
    final candidates = switch (lang) {
      'ar' => ['ar-SA', 'ar'],
      'ar-EG' => ['ar-EG', 'ar-SA', 'ar'], // the learning games speak Egyptian Arabic
      'en' => ['en-US', 'en'],
      'de' => ['de-DE', 'de'],
      'fr' => ['fr-FR', 'fr'],
      'it' => ['it-IT', 'it'],
      _ => [lang],
    };
    for (final c in candidates) {
      final r = await _tts.isLanguageAvailable(c);
      if (r == true || r == 1) return _locales[lang] = c;
    }
    return null;
  }

  Future<void> _init() async {
    if (_ready) return;
    await _tts.awaitSpeakCompletion(true);
    _ready = true;
  }

  @override
  Future<bool> isAvailable(String lang) async {
    try {
      await _init();
      return await _localeFor(lang) != null;
    } catch (_) {
      return false;
    }
  }

  @override
  Future<void> speak(String text, {String lang = 'ar', double rate = 1.0}) async {
    await _init();
    final locale = await _localeFor(lang);
    if (locale == null) throw StateError('No $lang voice on this device');
    await _tts.setLanguage(locale);
    final voice = await _voiceFor(lang);
    if (voice != null) {
      try {
        await _tts.setVoice(voice.toEngineMap());
      } catch (_) {
        // A voice that cannot be set: the engine keeps its default for this language.
      }
    }
    // Slightly slower than adult speed, and a touch warmer: easier for a young child to follow.
    await _tts.setSpeechRate((kChildSpeechRate * rate * _rateScale).clamp(0.2, 0.9));
    await _tts.setPitch((kChildSpeechPitch * _pitchScale).clamp(0.5, 2.0));
    await _tts.setVolume(_volume.clamp(0.0, 1.0));
    await _tts.speak(text);
  }

  @override
  Future<void> stop() async {
    try {
      await _tts.stop();
    } catch (_) {}
  }

  final Map<String, String?> _preferred = {};
  final Map<String, List<VoiceInfo>> _voiceCache = {};

  Future<List<VoiceInfo>> _allVoices(String lang) async {
    final cached = _voiceCache[lang];
    if (cached != null) return cached;
    try {
      await _init();
      final raw = await _tts.getVoices;
      final all = [
        if (raw is List)
          for (final m in raw)
            if (m is Map) VoiceInfo.fromMap(m),
      ];
      return _voiceCache[lang] = rankVoices(all, lang);
    } catch (_) {
      return const [];
    }
  }

  Future<VoiceInfo?> _voiceFor(String lang) async {
    final all = await _allVoices(lang);
    final pref = _preferred[lang] ?? (await _storedPreference(lang));
    return chooseVoice(all, lang, preferredName: pref);
  }

  Future<String?> _storedPreference(String lang) async {
    final p = AudioPrefs.instance;
    return lang == 'ar' ? p.voiceNameAr : (lang == 'en' ? p.voiceNameEn : null);
  }

  @override
  Future<List<VoiceInfo>> voices(String lang) => _allVoices(lang);

  @override
  Future<void> preferVoice(String lang, String? name) async {
    _preferred[lang] = name ?? '';
  }
}

// ---------------------------------------------------------------------------
// Playing audio files.

abstract class FilePlayer {
  /// Loads [ref] and returns its length, or null when it cannot be played.
  Future<Duration?> load(MediaRef ref);
  Future<void> play();
  Future<void> pause();
  Future<void> seek(Duration to);
  Future<void> setSpeed(double speed);
  Future<void> setVolume(double volume);
  Future<void> setLoop(bool loop);
  Stream<Duration> get positionStream;
  Stream<void> get completed;
  Duration get position;
  Future<void> dispose();
}

class JustAudioFilePlayer implements FilePlayer {
  final AudioPlayer _p = AudioPlayer();
  final StreamController<void> _done = StreamController.broadcast();
  StreamSubscription<PlayerState>? _sub;

  JustAudioFilePlayer() {
    _sub = _p.playerStateStream.listen((s) {
      if (s.processingState == ProcessingState.completed) _done.add(null);
    });
  }

  @override
  Future<Duration?> load(MediaRef ref) async {
    try {
      final source = switch (ref) {
        AssetAudio(:final path) => AudioSource.asset(path),
        RemoteAudio(:final url) => AudioSource.uri(Uri.parse(url)),
        _ => null,
      };
      if (source == null) return null;
      // On the web a reused player keeps its first source when a new one is "set" (just_audio_web caches the playlist
      // by its id), so every later clip replayed the first. Editing the playlist does reach the browser, and keeps the
      // same audio element, which iOS has already allowed to play.
      if (kIsWeb && _p.audioSources.isNotEmpty) {
        await _p.clearAudioSources();
        await _p.addAudioSource(source);
        return _p.duration ?? Duration.zero;
      }
      return await _p.setAudioSource(source);
    } catch (_) {
      return null;
    }
  }

  @override
  Future<void> play() => _p.play();
  @override
  Future<void> pause() => _p.pause();
  @override
  Future<void> seek(Duration to) => _p.seek(to);
  @override
  Future<void> setSpeed(double speed) => _p.setSpeed(speed);
  @override
  Future<void> setVolume(double volume) => _p.setVolume(volume);
  @override
  Future<void> setLoop(bool loop) => _p.setLoopMode(loop ? LoopMode.one : LoopMode.off);
  @override
  Stream<Duration> get positionStream => _p.positionStream;
  @override
  Stream<void> get completed => _done.stream;
  @override
  Duration get position => _p.position;

  @override
  Future<void> dispose() async {
    await _sub?.cancel();
    await _done.close();
    await _p.dispose();
  }
}

/// The app's audio entry points. Screens call these; tests replace them.
class AppAudio {
  static SpeechBackend _speech = RecordedSpeech();
  static SpeechBackend get speech => _speech;

  /// False in the app: only recordings are heard (owner rule: never the phone's own voice). Tests put a fake voice here.
  static bool get phoneVoice => _speech is! RecordedSpeech;

  /// Can these words be heard? A fake voice in tests can say anything.
  static bool hasRecording(String text, String lang) {
    final s = _speech;
    return s is! RecordedSpeech || s.has(text, lang);
  }
  static set speech(SpeechBackend s) {
    _speech = s;
    service.recheckVoices();
  }

  static FilePlayer Function() newPlayer = JustAudioFilePlayer.new;

  /// Every spoken item of the content and the state of its recording.
  static AudioManifest manifest = AudioManifest.builtIn();

  /// Tests replace the bundle the manifest is read from.
  static AssetBundle? manifestBundle;

  /// Re-reads the bundled manifest and the review decisions made on this device.
  static Future<void> reloadManifest() async {
    final s = _speech;
    if (s is RecordedSpeech) await s.load();
    manifest = await AudioManifest.load(bundle: manifestBundle, reviews: await AudioReviewStore.all());
  }

  /// The one audio service: one clip at a time, real playback state.
  static final AudioService service = AudioService(
    speech: () => _speech,
    newPlayer: () => newPlayer(),
    manifest: () => manifest,
  );

  /// Reads [text] aloud when the parent has the voice switched on. Never
  /// throws: when no voice exists the screen simply stays silent (the text is
  /// always on screen too).
  static Future<void> say(String text, {String lang = 'ar', bool slow = false, bool childVoice = false}) =>
      service.playText(text, lang: lang, slow: slow, childVoice: childVoice);

  static Future<void> stopSaying() => service.stop();
}

/// Parent-controlled sound settings. Stored on the device only.
class AudioPrefs extends ChangeNotifier {
  AudioPrefs._();
  static final AudioPrefs instance = AudioPrefs._();

  /// Read letters, words and instructions aloud.
  bool voiceOn = true;

  /// Small sounds when answering (none are shipped yet; the switch is kept so
  /// a parent's choice is respected once they are added).
  bool effectsOn = true;

  /// 0.75 slow, 1.0 normal, 1.25 fast.
  double speechRate = 1.0;

  /// May the phone's own voice stand in while a recording is missing? It is
  /// always labelled as a demo, and never used for isolated letter sounds.
  bool allowDeviceVoice = true;

  /// The voice the parent chose for each language (null/empty = the best installed voice, picked automatically).
  String? voiceNameAr;
  String? voiceNameEn;

  /// 'none', 'rain', 'waves' or 'wind'.
  String ambient = 'none';
  double ambientVolume = 0.35;

  /// Bedtime stories may be played during quiet hours.
  bool storiesInQuietHours = true;

  Future<void> load() async {
    final p = await SharedPreferences.getInstance();
    voiceOn = p.getBool('audio_voice') ?? true;
    effectsOn = p.getBool('audio_effects') ?? true;
    speechRate = p.getDouble('audio_rate') ?? 1.0;
    ambient = p.getString('audio_ambient') ?? 'none';
    ambientVolume = p.getDouble('audio_ambient_vol') ?? 0.35;
    storiesInQuietHours = p.getBool('audio_stories_quiet') ?? true;
    allowDeviceVoice = p.getBool('audio_device_voice') ?? true;
    voiceNameAr = p.getString('audio_voice_ar');
    voiceNameEn = p.getString('audio_voice_en');
    notifyListeners();
  }

  /// Saves the parent's voice choice for [lang] ('ar' or 'en'); null goes back to automatic.
  Future<void> setVoiceName(String lang, String? name) async {
    final clean = (name == null || name.isEmpty) ? null : name;
    if (lang == 'ar') {
      voiceNameAr = clean;
    } else if (lang == 'en') {
      voiceNameEn = clean;
    } else {
      return;
    }
    await AppAudio.speech.preferVoice(lang, clean);
    notifyListeners();
    final p = await SharedPreferences.getInstance();
    final key = 'audio_voice_$lang';
    if (clean == null) {
      await p.remove(key);
    } else {
      await p.setString(key, clean);
    }
  }

  Future<void> update({
    bool? voiceOn,
    bool? effectsOn,
    double? speechRate,
    String? ambient,
    double? ambientVolume,
    bool? storiesInQuietHours,
    bool? allowDeviceVoice,
  }) async {
    this.voiceOn = voiceOn ?? this.voiceOn;
    this.effectsOn = effectsOn ?? this.effectsOn;
    this.speechRate = speechRate ?? this.speechRate;
    this.ambient = ambient ?? this.ambient;
    this.ambientVolume = ambientVolume ?? this.ambientVolume;
    this.storiesInQuietHours = storiesInQuietHours ?? this.storiesInQuietHours;
    this.allowDeviceVoice = allowDeviceVoice ?? this.allowDeviceVoice;
    notifyListeners();
    final p = await SharedPreferences.getInstance();
    await p.setBool('audio_voice', this.voiceOn);
    await p.setBool('audio_effects', this.effectsOn);
    await p.setDouble('audio_rate', this.speechRate);
    await p.setString('audio_ambient', this.ambient);
    await p.setDouble('audio_ambient_vol', this.ambientVolume);
    await p.setBool('audio_stories_quiet', this.storiesInQuietHours);
    await p.setBool('audio_device_voice', this.allowDeviceVoice);
  }
}

/// The bundled ambient loops (real, original, synthetic noise).
const kAmbientSounds = <String, (String, String?)>{
  'none': ('بدون', null),
  'rain': ('مطر هادئ', 'assets/audio/rain.mp3'),
  'waves': ('أمواج', 'assets/audio/waves.mp3'),
  'wind': ('نسيم', 'assets/audio/wind.mp3'),
};
