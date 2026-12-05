import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:kids_app/subscription/entitlement.dart';
import 'package:kids_app/subscription/plans.dart';
import 'package:kids_app/subscription/service.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('test mode is off unless SUBS_TEST is passed, and the real switch stays off', () {
    expect(subscriptionTestMode, isFalse);
    expect(kSubscriptionEnabled, isFalse);
  });

  test('fake store: two plans, buy activates and saves, restore re-sends it', () async {
    final s = FakeSubscriptionService();
    final plans = await s.plans();
    expect(plans.map((p) => p.id), [kProductMonthly, kProductYearly]);

    final got = <Entitlement>[];
    final sub = s.updates.listen(got.add);
    await s.restore();
    await Future<void>.delayed(Duration.zero);
    expect(got, isEmpty, reason: 'nothing owned yet, nothing restored');

    await s.buy(plans.first);
    await Future<void>.delayed(Duration.zero);
    expect(got.single.active, isTrue);
    expect((await EntitlementStore.load()).productId, kProductMonthly);

    await s.restore();
    await Future<void>.delayed(Duration.zero);
    expect(got.length, 2);
    await sub.cancel();
    s.dispose();
  });
}
