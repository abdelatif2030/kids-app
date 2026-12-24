import 'dart:convert';

import 'package:crypto/crypto.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/parent_settings.dart';
import 'package:shared_preferences/shared_preferences.dart';

String hex(String b64) => base64Decode(b64).map((x) => x.toRadixString(16).padLeft(2, '0')).join();

void main() {
  test('stretched hash matches the PBKDF2-HMAC-SHA256 reference vectors', () {
    expect(hex(pinHashV2('salt', 'password', iterations: 1)), '120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b');
    expect(hex(pinHashV2('salt', 'password', iterations: 2)), 'ae4d0c95af6b46d32d0adff928f06dd02a303f8ef3c251dfd6e2d85a95474c43');
  });

  test('constantTimeEquals', () {
    expect(constantTimeEquals('abc', 'abc'), isTrue);
    expect(constantTimeEquals('abc', 'abd'), isFalse);
    expect(constantTimeEquals('abc', 'ab'), isFalse);
  });

  group('parent PIN', () {
    setUp(() {
      SharedPreferences.setMockInitialValues({});
      FlutterSecureStorage.setMockInitialValues({});
    });

    test('a new PIN verifies, a wrong one does not, and it is stored stretched', () async {
      final s = ParentSettings.instance;
      await s.setPin('1234');
      expect(await s.verifyPin('1234'), isTrue);
      expect(await s.verifyPin('0000'), isFalse);
      expect(await const FlutterSecureStorage().read(key: 'pin_v'), '2');
    });

    test('a PIN stored by the older version still works and is upgraded on first use', () async {
      const salt = 'c2FsdA==';
      final legacy = sha256.convert(utf8.encode('$salt:4321')).toString();
      FlutterSecureStorage.setMockInitialValues({'pin_salt': salt, 'pin_hash': legacy});
      final s = ParentSettings.instance;
      expect(await s.verifyPin('1111'), isFalse);
      expect(await s.verifyPin('4321'), isTrue);
      const st = FlutterSecureStorage();
      expect(await st.read(key: 'pin_v'), '2');
      expect(await st.read(key: 'pin_hash'), pinHashV2(salt, '4321'));
      expect(await s.verifyPin('4321'), isTrue);
    });

    test('five wrong tries lock it for a while', () async {
      final s = ParentSettings.instance;
      await s.setPin('1234');
      for (var i = 0; i < 5; i++) {
        await s.verifyPin('9999');
      }
      expect(await s.lockedSecondsLeft(), greaterThan(0));
      expect(await s.verifyPin('1234'), isFalse);
    });

    test('each new lockout is longer: 30 s, 1 min, 5 min, 15 min, then 1 hour', () {
      expect([for (var i = 0; i < 7; i++) ParentSettings.lockoutFor(i).inSeconds], [30, 60, 300, 900, 3600, 3600, 3600]);
    });

    test('the second lockout lasts a minute, and a correct PIN resets the escalation', () async {
      final s = ParentSettings.instance;
      const st = FlutterSecureStorage();
      await s.setPin('1234');
      for (var i = 0; i < 5; i++) {
        await s.verifyPin('9999');
      }
      expect(await st.read(key: 'pin_lock_ms'), '30000');
      await st.delete(key: 'pin_locked_until'); // the 30 s are over
      for (var i = 0; i < 5; i++) {
        await s.verifyPin('9999');
      }
      expect(await st.read(key: 'pin_lock_ms'), '60000');
      await st.delete(key: 'pin_locked_until');
      expect(await s.verifyPin('1234'), isTrue);
      expect(await st.read(key: 'pin_lockouts'), isNull);
    });

    test('putting the phone clock back does not shorten a lockout', () async {
      final s = ParentSettings.instance;
      const st = FlutterSecureStorage();
      await s.setPin('1234');
      for (var i = 0; i < 5; i++) {
        await s.verifyPin('9999');
      }
      // the clock now reads EARLIER than the moment the lock began
      await st.write(key: 'pin_locked_at', value: '${DateTime.now().add(const Duration(days: 1)).millisecondsSinceEpoch}');
      await st.write(key: 'pin_locked_until', value: '${DateTime.now().subtract(const Duration(hours: 1)).millisecondsSinceEpoch}');
      expect(await s.lockedSecondsLeft(), 30);
      expect(await s.verifyPin('1234'), isFalse);
    });
  });
}
