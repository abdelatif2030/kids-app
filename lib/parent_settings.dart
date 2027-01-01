import 'offline/net_time.dart';
import 'dart:convert';
import 'dart:math';

import 'package:crypto/crypto.dart';
import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Parent PIN (secure storage) and parent settings (shared preferences).
/// Only a salted hash of the PIN is stored, never the PIN itself.
class ParentSettings {
  ParentSettings._();
  static final instance = ParentSettings._();

  static const _maxAttempts = 5;
  /// Each new lockout is longer (plan B-16: a 4-digit PIN must not fall to patient guessing): 30 s, 1 min, 5 min, 15 min, then 1 hour.
  static const _lockouts = [Duration(seconds: 30), Duration(minutes: 1), Duration(minutes: 5), Duration(minutes: 15), Duration(hours: 1)];

  /// How long the lockout number [n] (0 = the first) lasts.
  static Duration lockoutFor(int n) => _lockouts[n.clamp(0, _lockouts.length - 1)];

  /// The PIN store. The phone's secure storage is used where it works. A browser page that is not served over HTTPS (for
  /// example a test over the local network, `http://192.168.x.x`) has no secure storage: the PIN is already salted and
  /// stretched, so it is kept in the page's ordinary local storage instead of failing silently.
  _PinStore _secure = _PinStore(const FlutterSecureStorage());

  /// Tests: replace the secure storage (for example with one that always fails).
  void useStorageForTest(FlutterSecureStorage storage) => _secure = _PinStore(storage);

  /// True also when a PIN is known to exist but cannot be read right now: never offer to create a new one then.
  Future<bool> hasPin() async {
    try {
      return await _secure.read(key: 'pin_hash') != null;
    } on PinStoreUnavailable {
      return true;
    }
  }

  /// The stored PIN cannot be read at the moment (locked, try again).
  Future<bool> pinUnavailable() async {
    try {
      await _secure.read(key: 'pin_hash');
      return false;
    } on PinStoreUnavailable {
      return true;
    }
  }

  /// «Forgot the PIN?» does not open anything at once: a new PIN can be made only a day after it was asked for, and the
  /// request dies the moment somebody enters the right PIN. A child can ask, but cannot get past a parent who uses the app.
  static const pinResetWait = Duration(hours: 24);
  static const _resetKey = 'pin_reset_asked_at';

  /// The clock the day of waiting is measured with: the network's, never the phone's (a child can set that forward).
  static Future<DateTime?> Function() trustedClock = fetchNetTime;

  /// Time still to wait, [Duration.zero] when a new PIN may be made, null when nothing was asked.
  Future<Duration?> pinResetLeft({DateTime? now}) async {
    final at = (await SharedPreferences.getInstance()).getInt(_resetKey);
    if (at == null) return null;
    final waited = (now ?? DateTime.now()).difference(DateTime.fromMillisecondsSinceEpoch(at));
    // a clock set back before the request starts the wait again
    if (waited.isNegative) return pinResetWait;
    return waited >= pinResetWait ? Duration.zero : pinResetWait - waited;
  }

  Future<void> askPinReset({DateTime? now}) async =>
      (await SharedPreferences.getInstance()).setInt(_resetKey, (now ?? DateTime.now()).millisecondsSinceEpoch);

  Future<void> cancelPinReset() async => (await SharedPreferences.getInstance()).remove(_resetKey);

  Future<void> setPin(String pin) async {
    await cancelPinReset();
    final salt = base64Encode(List.generate(16, (_) => Random.secure().nextInt(256)));
    await _secure.write(key: 'pin_salt', value: salt);
    await _secure.write(key: 'pin_hash', value: pinHashV2(salt, pin));
    await _secure.write(key: 'pin_v', value: '2');
    await _secure.delete(key: 'pin_failed');
    await _secure.delete(key: 'pin_locked_until');
    await _secure.delete(key: 'pin_locked_at');
    await _secure.delete(key: 'pin_lock_ms');
    await _secure.delete(key: 'pin_lockouts');
  }

  /// Seconds left on a lockout after too many wrong tries, or 0. Setting the phone's clock BACK does not shorten it: if the
  /// clock is earlier than the moment the lock began, the whole lock counts again.
  Future<int> lockedSecondsLeft() async {
    try {
      return await _lockedSecondsLeft();
    } on PinStoreUnavailable {
      return 0;
    }
  }

  Future<int> _lockedSecondsLeft() async {
    final until = int.tryParse(await _secure.read(key: 'pin_locked_until') ?? '');
    if (until == null) return 0;
    final now = DateTime.now().millisecondsSinceEpoch;
    final at = int.tryParse(await _secure.read(key: 'pin_locked_at') ?? '');
    final ms = int.tryParse(await _secure.read(key: 'pin_lock_ms') ?? '');
    final left = (at != null && ms != null && now < at) ? ms : until - now;
    return left > 0 ? (left / 1000).ceil() : 0;
  }

  Future<bool> verifyPin(String pin) async {
    try {
      return await _verifyPin(pin);
    } on PinStoreUnavailable {
      return false;
    }
  }

  Future<bool> _verifyPin(String pin) async {
    if (await lockedSecondsLeft() > 0) return false;
    final salt = await _secure.read(key: 'pin_salt');
    final hash = await _secure.read(key: 'pin_hash');
    final v2 = await _secure.read(key: 'pin_v') == '2';
    if (salt != null && hash != null && constantTimeEquals(hash, v2 ? pinHashV2(salt, pin) : _hash(salt, pin))) {
      await _secure.delete(key: 'pin_failed');
      await _secure.delete(key: 'pin_lockouts');
      await cancelPinReset();
      if (!v2) {
        // An older PIN (single SHA-256) is upgraded to the stretched hash the first time it is entered correctly.
        try {
          await _secure.write(key: 'pin_hash', value: pinHashV2(salt, pin));
          await _secure.write(key: 'pin_v', value: '2');
        } on PinStoreUnavailable {
          // the PIN was right; upgrade it another time
        }
      }
      return true;
    }
    final failed = (int.tryParse(await _secure.read(key: 'pin_failed') ?? '') ?? 0) + 1;
    if (failed >= _maxAttempts) {
      await _secure.delete(key: 'pin_failed');
      final n = int.tryParse(await _secure.read(key: 'pin_lockouts') ?? '') ?? 0;
      final len = lockoutFor(n);
      final now = DateTime.now();
      await _secure.write(key: 'pin_lockouts', value: '${n + 1}');
      await _secure.write(key: 'pin_lock_ms', value: '${len.inMilliseconds}');
      await _secure.write(key: 'pin_locked_at', value: '${now.millisecondsSinceEpoch}');
      await _secure.write(key: 'pin_locked_until', value: '${now.add(len).millisecondsSinceEpoch}');
    } else {
      await _secure.write(key: 'pin_failed', value: '$failed');
    }
    return false;
  }

  /// The first format (kept only to accept and upgrade PINs set by older versions).
  String _hash(String salt, String pin) =>
      sha256.convert(utf8.encode('$salt:$pin')).toString();

  // --- Non-secret settings ---

  /// «Hide action games» on this device. Off by default: everything is shown.
  Future<bool> hideActionGames() async =>
      (await SharedPreferences.getInstance()).getBool('hide_action_games') ?? false;

  Future<void> setHideActionGames(bool v) async =>
      (await SharedPreferences.getInstance()).setBool('hide_action_games', v);

  Future<int> dailyLimitMinutes() async =>
      (await SharedPreferences.getInstance()).getInt('daily_limit_min') ?? 60;

  Future<void> setDailyLimitMinutes(int minutes) async =>
      (await SharedPreferences.getInstance()).setInt('daily_limit_min', minutes);

  Future<bool> quietEnabled() async =>
      (await SharedPreferences.getInstance()).getBool('quiet_enabled') ?? false;

  Future<void> setQuietEnabled(bool v) async =>
      (await SharedPreferences.getInstance()).setBool('quiet_enabled', v);

  /// Quiet hours default to 19:00-07:00.
  Future<TimeOfDay> quietStart() => _time('quiet_start_min', 19 * 60);
  Future<TimeOfDay> quietEnd() => _time('quiet_end_min', 7 * 60);

  Future<void> setQuietStart(TimeOfDay t) => _setTime('quiet_start_min', t);
  Future<void> setQuietEnd(TimeOfDay t) => _setTime('quiet_end_min', t);

  Future<TimeOfDay> _time(String key, int fallback) async {
    final m = (await SharedPreferences.getInstance()).getInt(key) ?? fallback;
    return TimeOfDay(hour: m ~/ 60, minute: m % 60);
  }

  Future<void> _setTime(String key, TimeOfDay t) async =>
      (await SharedPreferences.getInstance()).setInt(key, t.hour * 60 + t.minute);
}

const kPinIterations = 20000;

/// PBKDF2-HMAC-SHA256 (one 32-byte block) of the PIN with the salt. Stretching makes each guess cost
/// [kPinIterations] hashes. A 4-6 digit PIN still has a small space: this slows an attacker who has
/// extracted the stored value, it does not make a short PIN strong. The app's lockout is the main defence.
String pinHashV2(String salt, String pin, {int iterations = kPinIterations}) {
  final mac = Hmac(sha256, utf8.encode(pin));
  var u = mac.convert([...utf8.encode(salt), 0, 0, 0, 1]).bytes;
  final out = List<int>.of(u);
  for (var i = 1; i < iterations; i++) {
    u = mac.convert(u).bytes;
    for (var k = 0; k < out.length; k++) {
      out[k] ^= u[k];
    }
  }
  return base64Encode(out);
}

/// Compares two strings without stopping at the first difference.
bool constantTimeEquals(String a, String b) {
  if (a.length != b.length) return false;
  var d = 0;
  for (var i = 0; i < a.length; i++) {
    d |= a.codeUnitAt(i) ^ b.codeUnitAt(i);
  }
  return d == 0;
}

/// The secure storage failed and a PIN is known to live there.
class PinStoreUnavailable implements Exception {
  const PinStoreUnavailable();
}

/// Secure storage, with ordinary preferences only for a device where no PIN was ever kept securely (a web page without
/// HTTPS). One storage error never switches stores: every call tries the secure storage again.
class _PinStore {
  final FlutterSecureStorage _storage;
  _PinStore(this._storage);

  /// Set once a PIN has been seen in secure storage here. From then on a storage error means «locked, try again».
  static const _marker = 'pin_in_secure_storage';

  static String _k(String key) => 'sec_$key';

  Future<String?> read({required String key}) async {
    final prefs = await SharedPreferences.getInstance();
    try {
      final v = await _storage.read(key: key);
      if (v != null && key == 'pin_hash') await prefs.setBool(_marker, true);
      return v ?? prefs.getString(_k(key));
    } catch (_) {
      if (prefs.getBool(_marker) ?? false) throw const PinStoreUnavailable();
      return prefs.getString(_k(key));
    }
  }

  Future<void> write({required String key, required String value}) async {
    final prefs = await SharedPreferences.getInstance();
    try {
      await _storage.write(key: key, value: value);
      if (key == 'pin_hash') await prefs.setBool(_marker, true);
      await prefs.remove(_k(key));
    } catch (_) {
      final isPin = key == 'pin_hash' || key == 'pin_salt' || key == 'pin_v';
      if (isPin && (prefs.getBool(_marker) ?? false)) throw const PinStoreUnavailable();
      await prefs.setString(_k(key), value);
    }
  }

  Future<void> delete({required String key}) async {
    try {
      await _storage.delete(key: key);
    } catch (_) {
      // nothing secure to delete
    }
    await (await SharedPreferences.getInstance()).remove(_k(key));
  }
}
