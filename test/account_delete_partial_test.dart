import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/account_deletion.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/teachers_models.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'fake_teacher_repository.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('data left on the server is never reported as success, and the device is still erased', () async {
    SharedPreferences.setMockInitialValues({'watch_history': '[]'});
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    JourneyStore.instance = store;
    final repo = FakeTeacherRepository()..deleteLeavesData = true;
    await repo.register(email: 'a@example.com', password: 'secret12', name: 'x', role: UserRole.parent);
    await expectLater(deleteAccountAndData(repo: repo), throwsA(isA<AccountPartlyDeletedException>()));
    expect(repo.accountDeleted, isTrue);
    expect((await SharedPreferences.getInstance()).containsKey('watch_history'), isFalse);
  });
}
