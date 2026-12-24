import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/account_deletion.dart';
import 'package:kids_app/assistant/dictation.dart';
import 'package:kids_app/auth/auth_pictures.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/journey/ui/privacy_screen.dart';
import 'package:kids_app/journey/ui/start_screen.dart';
import 'package:kids_app/online_gate.dart';
import 'package:kids_app/permissions_screen.dart';
import 'package:kids_app/teachers_models.dart';
import 'package:kids_app/teachers_screens.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'fake_teacher_repository.dart';

/// Store-submission behaviour (docs/STORE_SUBMISSION.md): the accounts-only release switch, in-app account deletion, the
/// grown-up question before an account is created, and no button that cannot work.
void main() {
  final savedGate = lastOnlineGate;
  setUp(() => SharedPreferences.setMockInitialValues({}));
  tearDown(() {
    lastOnlineGate = savedGate;
    debugGoogleSignInOverride = null;
  });

  group('the accounts-only release switch', () {
    test('it is off in this source, so nothing online starts', () {
      expect(kAccountsReleaseIntended, isFalse);
      expect(evaluateOnlineGate(firebaseConfigured: true).open, isFalse);
    });

    test('switched on, it still needs a real project and tested account deletion', () {
      final g = evaluateOnlineGate(firebaseConfigured: false, accounts: true, accountDeletion: false);
      expect(g.open, isFalse);
      expect(g.reasons, [OnlineGateReason.firebaseNotConfigured, OnlineGateReason.accountDeletionMissing]);
    });

    test('with both it opens the accounts only, never the family or teacher services', () {
      final g = evaluateOnlineGate(firebaseConfigured: true, accounts: true, accountDeletion: true);
      expect(g.open, isTrue);
      expect(g.accountsOnly, isTrue);
      expect(g.fullOnline, isFalse);
    });

    test('the full online release is unchanged and still needs the verified backend', () {
      expect(evaluateOnlineGate(firebaseConfigured: true, intended: true, accounts: true, accountDeletion: true).open, isFalse);
      final g = evaluateOnlineGate(firebaseConfigured: true, intended: true, accountDeletion: true, backendVerified: true);
      expect(g.fullOnline, isTrue);
    });

    test('the hosted demo login stays accounts-only', () {
      expect(evaluateOnlineGate(firebaseConfigured: true, demoLogin: true).accountsOnly, isTrue);
    });

    testWidgets('the first screen opens the parent sign-in page, not the teachers section', (t) async {
      t.view.physicalSize = const Size(900, 1600);
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      lastOnlineGate = const OnlineGateStatus([], accountsOnly: true);
      FlutterSecureStorage.setMockInitialValues({});
      await t.runAsync(() async {
        final store = JourneyStore(LocalJourneyRepository());
        await store.load();
        JourneyStore.instance = store;
      });
      await t.pumpWidget(const MaterialApp(home: StartScreen()));
      await t.pump(const Duration(milliseconds: 300));
      final door = find.byKey(const ValueKey('accounts_door'));
      await t.ensureVisible(door);
      expect(find.textContaining('Google'), findsNothing); // no Google sign-in on a phone
      await t.tap(door);
      await t.pumpAndSettle();
      expect(find.byType(LoginPictureScreen), findsOneWidget);
      expect(find.byType(TeachersEntryScreen), findsNothing);
    });
  });

  group('account deletion order', () {
    Future<List<String>> run({bool confirm = true, bool records = true, bool revoke = true}) async {
      final log = <String>[];
      try {
        await runAccountDeletion(
          confirmIdentity: () async => confirm ? log.add('confirm') : throw const AccountException('cancelled'),
          removeRecords: () async => records ? log.add('records') : throw const AccountException('offline'),
          revokeProvider: () async => revoke ? log.add('revoke') : throw const AccountException('no key'),
          deleteSignIn: () async => log.add('signIn'),
        );
      } on AccountException catch (e) {
        log.add('error:${e.message}');
      }
      return log;
    }

    test('fresh sign-in, then records, then the Apple token, then the sign-in', () async {
      expect(await run(), ['confirm', 'records', 'revoke', 'signIn']);
    });

    test('a cancelled confirmation erases nothing', () async {
      expect(await run(confirm: false), ['error:cancelled']);
    });

    test('if the records cannot be removed the sign-in is kept, so it can be retried', () async {
      expect(await run(records: false), ['confirm', 'error:offline']);
    });

    test('a failed token revocation never keeps the account alive', () async {
      expect(await run(revoke: false), ['confirm', 'records', 'signIn']);
    });

    Future<List<String>> record({bool exists = true, Object? deleteError}) async {
      final log = <String>[];
      try {
        await removeUserRecord(
          exists: () async => exists,
          delete: () async => deleteError == null ? log.add('deleted') : throw deleteError,
          blankName: () async => log.add('blanked'),
          isPermissionDenied: (e) => e == 'permission-denied',
        );
      } catch (e) {
        log.add('error');
      }
      return log;
    }

    test('the user record is deleted; if the rules refuse, the name is blanked; other failures are reported', () async {
      expect(await record(), ['deleted']);
      expect(await record(deleteError: 'permission-denied'), ['blanked']);
      expect(await record(deleteError: 'unavailable'), ['error']);
      expect(await record(exists: false), isEmpty);
    });
  });

  group('deleting an e-mail account from Privacy and data', () {
    Future<FakeTeacherRepository> open(WidgetTester t) async {
      t.view.physicalSize = const Size(900, 1800);
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      SharedPreferences.setMockInitialValues({'account_extras': '{"city":"x"}'});
      final repo = FakeTeacherRepository();
      await repo.register(email: 'mum@example.com', password: 'secret1', name: 'Mum', role: UserRole.parent);
      await t.pumpWidget(MaterialApp(home: PrivacyScreen(repo: repo)));
      await t.pumpAndSettle();
      final button = find.byKey(const ValueKey('delete_account'));
      await t.scrollUntilVisible(button, 200, scrollable: find.byType(Scrollable).first);
      await t.ensureVisible(button);
      await t.tap(button);
      await t.pumpAndSettle();
      await t.tap(find.byType(FilledButton).last); // "delete for good"
      await t.pumpAndSettle();
      expect(find.byKey(const ValueKey('delete_password')), findsOneWidget);
      return repo;
    }

    Future<bool> kept() async => (await SharedPreferences.getInstance()).containsKey('account_extras');

    testWidgets('the right password deletes the account and the local data', (t) async {
      final repo = await open(t);
      await t.enterText(find.byKey(const ValueKey('delete_password')), 'secret1');
      await t.tap(find.byKey(const ValueKey('delete_password_ok')));
      await t.pumpAndSettle();
      expect(repo.accountDeleted, isTrue);
      expect(await kept(), isFalse);
    });

    testWidgets('a wrong password erases nothing', (t) async {
      final repo = await open(t);
      await t.enterText(find.byKey(const ValueKey('delete_password')), 'wrong12');
      await t.tap(find.byKey(const ValueKey('delete_password_ok')));
      await t.pumpAndSettle();
      expect(repo.accountDeleted, isFalse);
      expect(await kept(), isTrue);
    });

    testWidgets('cancelling the password question erases nothing', (t) async {
      final repo = await open(t);
      await t.tap(find.byType(TextButton).last);
      await t.pumpAndSettle();
      expect(repo.accountDeleted, isFalse);
      expect(await kept(), isTrue);
    });
  });

  group('a child cannot create an account', () {
    Future<void> open(WidgetTester t) async {
      t.view.physicalSize = const Size(900, 1800);
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      await t.pumpWidget(MaterialApp(home: LoginPictureScreen(repo: FakeTeacherRepository(), onDone: () {})));
      await t.pumpAndSettle();
      final create = find.byKey(const ValueKey('login_create'));
      await t.ensureVisible(create);
      await t.tap(create);
      await t.pumpAndSettle();
    }

    testWidgets('with real accounts on a phone, a grown-up question stands before the sign-up page', (t) async {
      lastOnlineGate = const OnlineGateStatus([], accountsOnly: true);
      await open(t);
      expect(find.byType(RegisterPictureScreen), findsNothing);
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(find.textContaining('×'), findsOneWidget);
    });

    testWidgets('Apple sign-in waits for the same question', (t) async {
      debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
      lastOnlineGate = const OnlineGateStatus([], accountsOnly: true);
      final repo = FakeTeacherRepository();
      t.view.physicalSize = const Size(900, 1800);
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      await t.pumpWidget(MaterialApp(home: LoginPictureScreen(repo: repo, onDone: () {})));
      await t.pumpAndSettle();
      final apple = find.byKey(const ValueKey('login_apple'));
      await t.ensureVisible(apple);
      await t.tap(apple);
      await t.pumpAndSettle();
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(repo.appleSignIns, 0);
      debugDefaultTargetPlatformOverride = null;
    });
  });

  group('no button that cannot work', () {
    Future<void> teachers(WidgetTester t) async {
      t.view.physicalSize = const Size(900, 1800);
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      await t.pumpWidget(MaterialApp(home: TeachersEntryScreen(repo: FakeTeacherRepository())));
      await t.pumpAndSettle();
    }

    testWidgets('Android: neither a Google nor an Apple button', (t) async {
      await teachers(t);
      expect(find.byKey(const ValueKey('provider_google')), findsNothing);
      expect(find.byKey(const ValueKey('provider_apple')), findsNothing);
    });

    testWidgets('iPhone: a working Apple button and no Google button', (t) async {
      debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
      await teachers(t);
      expect(find.byKey(const ValueKey('provider_google')), findsNothing);
      expect(find.byKey(const ValueKey('provider_apple')), findsOneWidget);
      debugDefaultTargetPlatformOverride = null;
    });

    test('the in-app microphone exists only where the app may use it, and is then explained', () {
      debugDefaultTargetPlatformOverride = TargetPlatform.android;
      expect(dictationOffered, isFalse);
      expect(appPermissions.map((p) => p.id), ['storage']);
      debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
      expect(dictationOffered, isTrue);
      expect(appPermissions.map((p) => p.id), ['storage', 'microphone']);
      debugDefaultTargetPlatformOverride = null;
    });
  });

  group('what the store forms rely on', () {
    String read(String p) => File(p).readAsStringSync().replaceAll('\r\n', '\n');

    test('there is a public page about deleting an account (Google Play asks for its address)', () {
      final page = read('web/delete-account/index.html');
      expect(page, contains('Delete your account'));
      expect(page, contains('حذف حسابك'));
      expect(page.contains(RegExp(r'[\w.+-]+@[\w-]+\.\w+')), isFalse, reason: 'the owner writes the real address');
    });

    test('Android asks for no Bluetooth; iOS declares Arabic and English', () {
      final manifest = read('android/app/src/main/AndroidManifest.xml');
      for (final p in ['BLUETOOTH', 'BLUETOOTH_ADMIN', 'BLUETOOTH_CONNECT']) {
        expect(manifest, contains('android.permission.$p" tools:node="remove"'));
      }
      final plist = read('ios/Runner/Info.plist');
      expect(plist, contains(RegExp(r'<key>CFBundleLocalizations</key>\s*<array>\s*<string>ar</string>\s*<string>en</string>')));
    });

    test('a build with accounts or online features must declare the e-mail in the iOS privacy manifest', () {
      final manifest = read('ios/Runner/PrivacyInfo.xcprivacy');
      expect(manifest.contains('NSPrivacyCollectedDataTypeEmailAddress'), kAccountsReleaseIntended || kOnlineFeaturesIntended);
    });
  });
}
