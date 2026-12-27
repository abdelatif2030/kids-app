import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/media/recorded_speech.dart';

/// The clip ids must be the same in the browser as in the games' JavaScript. The browser keeps whole numbers exact only
/// up to 2^53, so no step of the hash may ever go past that (it did, and the web app was silent).
void main() {
  test('ids match the ones the games were recorded with', () {
    expect(RecordedSpeech.clipId('زرافة', 'ar'), 'f1bb2447');
  });

  test('the two-halves step equals exact 32-bit FNV-1a', () {
    for (final text in ['ar|زرافة', 'en|giraffe', 'ar|أحسنت', 'zh|你好']) {
      var h = BigInt.from(0x811c9dc5);
      var fast = 0x811c9dc5;
      for (final b in utf8.encode(text)) {
        h = ((h ^ BigInt.from(b)) * BigInt.from(0x01000193)) & BigInt.from(0xffffffff);
        fast = RecordedSpeech.fnvStep(fast, b);
        expect(BigInt.from(fast), h, reason: text);
      }
    }
  });
}
