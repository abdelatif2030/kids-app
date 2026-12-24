import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/parent_settings.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Secure storage that works until [fail] is set.
class _Flaky extends FlutterSecureStorage {
  _Flaky();
  bool fail = false;
  final Map<String, String> values = {};
  void _check() {
    if (fail) throw StateError('keystore error');
  }

  @override
  Future<String?> read({required String key, iOptions, aOptions, lOptions, webOptions, mOptions, wOptions}) async {
    _check();
    return values[key];
  }

  @override
  Future<void> write({required String key, required String? value, iOptions, aOptions, lOptions, webOptions, mOptions, wOptions}) async {
    _check();
    values[key] = value!;
  }

  @override
  Future<void> delete({required String key, iOptions, aOptions, lOptions, webOptions, mOptions, wOptions}) async {
    _check();
    values.remove(key);
  }
}

void main() {
  late _Flaky storage;
  final settings = ParentSettings.instance;
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    storage = _Flaky();
    settings.useStorageForTest(storage);
  });
  tearDown(() => settings.useStorageForTest(const FlutterSecureStorage()));

  test('a storage error never means «no PIN»: locked until the storage answers again', () async {
    await settings.setPin('4821');
    storage.fail = true;
    expect(await settings.hasPin(), isTrue, reason: 'no one may create a new PIN');
    expect(await settings.pinUnavailable(), isTrue);
    expect(await settings.verifyPin('4821'), isFalse);
    expect(await settings.lockedSecondsLeft(), 0);
    await expectLater(settings.setPin('1111'), throwsA(isA<PinStoreUnavailable>()));
    storage.fail = false;
    expect(await settings.verifyPin('4821'), isTrue, reason: 'one error does not switch stores');
  });

  test('a PIN set by an older version is protected after it was read once', () async {
    await settings.setPin('4821');
    SharedPreferences.setMockInitialValues({}); // no marker yet, as after an update
    expect(await settings.hasPin(), isTrue);
    storage.fail = true;
    expect(await settings.hasPin(), isTrue);
  });
}
