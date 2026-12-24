import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/data_reset.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Damaged storage must not stop a child (or everything) from being deleted.
const _lists = ['skill_events', 'learning_records', 'home_tasks', 'family_gallery', 'watch_history'];
const _maps = ['story_state', 'literacy_state', 'video_completions', 'game_completions', 'learn_points', 'wordbook_seen'];

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  Future<void> seed() async {
    SharedPreferences.setMockInitialValues({
      for (final k in [..._lists, ..._maps]) k: '{not json',
      'skill_events__damaged': '[{"c":"a"}]',
    });
    await AppLocale.instance.set('ar');
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    await store.addProfile(const ChildProfile(id: 'a', nickname: 'x', age: 4));
    JourneyStore.instance = store;
  }

  Future<List<String>> damagedCopies() async => [
    for (final k in (await SharedPreferences.getInstance()).getKeys())
      if (k.endsWith('__damaged')) k,
  ];

  test('one child: export and deletion finish, and no recovery copy survives', () async {
    await seed();
    expect((await exportChildData('a'))['skillEvents'], isEmpty);
    await deleteOneChild('a');
    expect(JourneyStore.instance.profileById('a'), isNull);
    expect(await damagedCopies(), isEmpty);
  });

  test('delete all data removes the recovery copies too', () async {
    await seed();
    await deleteChildData();
    expect(await damagedCopies(), isEmpty);
  });
}
