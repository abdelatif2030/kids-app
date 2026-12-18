import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:kids_app/data_reset.dart';
import 'package:kids_app/games/web_games/web_game.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('delete all data removes the saves of every web game and learning game', () async {
    final keys = <String>{
      for (final g in kWebGames) g.storeKey,
      for (final g in kLearnWebGames.values) g.storeKey,
    };
    expect(keys, contains('summit_rush'));
    expect(keys.any((k) => k.startsWith('learn_')), isTrue);
    SharedPreferences.setMockInitialValues({
      for (final k in keys) k: '{"c1":{"x":1}}',
      'onboarding_draft': '{"name":"x"}',
      'parent_pin_hash': 'keep',
    });
    await deleteChildData();
    final p = await SharedPreferences.getInstance();
    for (final k in keys) {
      expect(p.containsKey(k), isFalse, reason: k);
    }
    expect(p.containsKey('onboarding_draft'), isFalse);
    expect(p.getString('parent_pin_hash'), 'keep');
  });
}
