import 'dart:convert';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/media/audio.dart';
import 'package:kids_app/media/recorded_speech.dart';

import 'fake_audio.dart';

class _Bundle extends CachingAssetBundle {
  _Bundle(this.text);
  final String text;
  @override
  Future<ByteData> load(String key) async => ByteData.sublistView(utf8.encode(text));
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  String manifest({String base = ''}) =>
      '// list\nwindow.__learnVoice = {"ar":["ac45673f"],"en":["3167e43a"],"_remote":{"en":["3167e43a"]}};\n$base';

  test('the clip id is the one the games use', () {
    expect(RecordedSpeech.clipId('قطة', 'ar'), 'ac45673f');
    expect(RecordedSpeech.clipId('  a red  apple 🍎', 'en-US'), '3167e43a');
  });

  test('knows what is recorded and where to play it from', () async {
    final s = RecordedSpeech(bundle: _Bundle(manifest()));
    expect(s.has('قطة', 'ar'), isFalse); // not loaded yet
    await s.load();
    expect(s.has('قطة', 'ar-EG'), isTrue);
    expect(s.has('كلب', 'ar'), isFalse);
    expect((s.sources('قطة', 'ar').first as AssetAudio).path, 'assets/games/learn_voice/ar/ac45673f.mp3');
    expect((s.sources('a red apple', 'en').single as RemoteAudio).url, endsWith('/learn_voice/en/3167e43a.mp3'));
  });

  test('the hosted demo streams every clip from the address in the list', () async {
    final s = RecordedSpeech(bundle: _Bundle(manifest(base: 'window.__learnVoiceBase="https://example.org/v/";\n')));
    await s.load();
    expect((s.sources('قطة', 'ar').single as RemoteAudio).url, 'https://example.org/v/ar/ac45673f.mp3');
  });

  test('says a recorded line and refuses one with no recording', () async {
    final players = <FakePlayer>[];
    final old = AppAudio.newPlayer;
    AppAudio.newPlayer = () {
      final p = FakePlayer();
      players.add(p);
      return p;
    };
    addTearDown(() => AppAudio.newPlayer = old);
    final s = RecordedSpeech(bundle: _Bundle(manifest()));
    await s.speak('قطة');
    expect(players.single.loaded, isA<AssetAudio>());
    await expectLater(s.speak('كلب'), throwsStateError);
  });
}
