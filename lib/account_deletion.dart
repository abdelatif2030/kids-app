import 'package:shared_preferences/shared_preferences.dart';

import 'auth/account_extras.dart';
import 'data_reset.dart';
import 'firebase_config.dart' show teacherRepository;
import 'teachers_models.dart';

/// The order in which an online account is removed. Kept apart from Firebase so it can be tested:
/// 1. [confirmIdentity] (a fresh sign-in) - if it fails or is cancelled, nothing at all is erased;
/// 2. [removeRecords] - if it fails, the sign-in is kept so the parent can try again (never "deleted" while data remains);
/// 3. [revokeProvider] (Sign in with Apple token) - best effort: it never keeps the account alive;
/// 4. [deleteSignIn].
Future<void> runAccountDeletion({
  required Future<void> Function() confirmIdentity,
  required Future<void> Function() removeRecords,
  Future<void> Function()? revokeProvider,
  required Future<void> Function() deleteSignIn,
}) async {
  await confirmIdentity();
  await removeRecords();
  if (revokeProvider != null) {
    try {
      await revokeProvider();
    } catch (_) {}
  }
  await deleteSignIn();
}

/// Removes the parent's own record. The published rules may refuse deleting it; then what identifies the person (the
/// name) is blanked, which the same rules allow. Any other failure is thrown.
Future<void> removeUserRecord({
  required Future<bool> Function() exists,
  required Future<void> Function() delete,
  required Future<void> Function() blankName,
  required bool Function(Object error) isPermissionDenied,
}) async {
  if (!await exists()) return;
  try {
    await delete();
  } catch (e) {
    if (!isPermissionDenied(e)) rethrow;
    await blankName();
  }
}

/// «حذف حسابي وبياناتي» (store rule: an account made in the app can be deleted in the app). Deletes the signed-in account (when
/// there is one), then everything this app kept on the device: the children's data and what was typed at sign-up.
/// Throws [AccountException] when the account service needs the password or fails (nothing local is erased in that case).
Future<void> deleteAccountAndData({TeacherRepository? repo, String? password}) async {
  final r = repo ?? teacherRepository;
  if (r != null && r.currentUser != null) await r.deleteAccount(password: password);
  await deleteChildData();
  final prefs = await SharedPreferences.getInstance();
  await prefs.remove(AccountExtras.key);
}
