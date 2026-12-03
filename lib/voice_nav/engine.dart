import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:speech_to_text/speech_recognition_result.dart';
import 'package:speech_to_text/speech_to_text.dart';

/// Why listening produced no words. None of these shows an error to the child: every one opens the three picture cards.
enum VoiceFailure { unsupported, permissionDenied, silence, error }

class VoiceHeard {
  /// The words heard. Lives only in memory for the moment of matching; the caller must not store or log it.
  final String? text;
  final VoiceFailure? failure;
  const VoiceHeard.text(String t) : text = t, failure = null;
  const VoiceHeard.failed(VoiceFailure f) : text = null, failure = f;
}

/// The phone's speech recognition, ON THE DEVICE ONLY. A fake replaces this in tests.
abstract class VoiceEngine {
  /// True when this phone can recognise [lang] on the device. Never asks for the microphone, never listens.
  Future<bool> canListenOnDevice(String lang);

  /// Asks for the microphone on first use, listens once, returns the words or why not. Never uses a recognizer that sends audio away.
  Future<VoiceHeard> listenOnce(String lang);

  Future<void> cancel();
}

/// TEST ONLY, web: the demo page opened with `?browservoice=1` lets the owner try real speech in the browser. The browser's recognizer
/// sends audio to the browser maker's servers (Apple/Google), so it is never on by default, never in the real app, and the explainer says so.
bool get browserVoiceTest => kIsWeb && Uri.base.queryParameters['browservoice'] == '1';

VoiceEngine Function() newVoiceEngine = () => DeviceVoiceEngine();

/// Locale ids to look for, best first (the recognizer lists ids like `ar_EG` or `ar-EG`).
List<String> preferredLocales(String lang) => switch (lang) {
  'ar' => const ['ar-EG', 'ar-SA', 'ar'],
  'de' => const ['de-DE', 'de'],
  'fr' => const ['fr-FR', 'fr'],
  'it' => const ['it-IT', 'it'],
  _ => const ['en-US', 'en'],
};

/// Picks the locale to listen in from [available] (null when the phone has none for this language).
String? pickLocale(String lang, Iterable<String> available) {
  final list = available.toList();
  String canon(String s) => s.replaceAll('_', '-').toLowerCase();
  for (final want in preferredLocales(lang)) {
    for (final a in list) {
      final c = canon(a);
      final w = canon(want);
      if (c == w || (w.length == 2 && c.startsWith('$w-'))) return a;
    }
  }
  return null;
}

class DeviceVoiceEngine implements VoiceEngine {
  static const _channel = MethodChannel('rehlaty/on_device_speech');
  final SpeechToText _stt = SpeechToText();
  Completer<VoiceHeard>? _done;
  Timer? _silence;

  bool get _mobile => !kIsWeb && (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

  @override
  Future<bool> canListenOnDevice(String lang) async {
    if (!_mobile) return browserVoiceTest; // the browser's recognizer sends audio to a server: only in the explicit test mode
    if (defaultTargetPlatform == TargetPlatform.android) {
      try {
        final r = await _channel.invokeMapMethod<String, Object?>('installedLanguages');
        if (r == null || r['available'] != true) return false;
        if (r['known'] != true) return true; // Android 12: the recognizer exists, languages cannot be listed
        final langs = (r['languages'] as List?)?.cast<String>() ?? const <String>[];
        return pickLocale(lang, langs) != null;
      } catch (_) {
        return false;
      }
    }
    return true; // iOS refuses to listen (it never falls back to a server) when its on-device model is missing; see listenOnce
  }

  @override
  Future<VoiceHeard> listenOnce(String lang) async {
    final done = _done = Completer<VoiceHeard>();
    void finish(VoiceHeard h) {
      _silence?.cancel();
      if (!done.isCompleted) done.complete(h);
    }

    try {
      final ok = await _stt.initialize(
        onError: (e) => finish(const VoiceHeard.failed(VoiceFailure.error)),
        onStatus: (s) {
          if (s == 'done' || s == 'notListening') finish(const VoiceHeard.failed(VoiceFailure.silence));
        },
      );
      if (!ok) {
        final has = await _stt.hasPermission;
        return VoiceHeard.failed(has ? VoiceFailure.unsupported : VoiceFailure.permissionDenied);
      }
      final locales = await _stt.locales();
      final locale = pickLocale(lang, locales.map((l) => l.localeId));
      if (locale == null) return const VoiceHeard.failed(VoiceFailure.unsupported);
      // about 6 seconds of silence = nothing was said
      _silence = Timer(const Duration(seconds: 6), () => finish(const VoiceHeard.failed(VoiceFailure.silence)));
      await _stt.listen(
        onResult: (SpeechRecognitionResult r) {
          if (r.recognizedWords.isNotEmpty) _silence?.cancel();
          if (r.finalResult) finish(r.recognizedWords.trim().isEmpty ? const VoiceHeard.failed(VoiceFailure.silence) : VoiceHeard.text(r.recognizedWords));
        },
        listenOptions: SpeechListenOptions(
          onDevice: !kIsWeb, // always on device in the apps (the web test mode cannot): the default on Android may send audio to Google's servers
          partialResults: true,
          cancelOnError: true,
          listenMode: ListenMode.search,
          localeId: locale,
          listenFor: const Duration(seconds: 10),
          pauseFor: const Duration(seconds: 3),
        ),
      );
      final heard = await done.future;
      await _stt.cancel();
      return heard;
    } catch (_) {
      return const VoiceHeard.failed(VoiceFailure.error);
    } finally {
      _silence?.cancel();
    }
  }

  @override
  Future<void> cancel() async {
    _silence?.cancel();
    if (!(_done?.isCompleted ?? true)) _done!.complete(const VoiceHeard.failed(VoiceFailure.silence));
    try {
      await _stt.cancel();
    } catch (_) {}
  }
}
