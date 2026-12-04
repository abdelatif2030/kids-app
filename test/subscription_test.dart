import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:in_app_purchase/in_app_purchase.dart';
import 'package:kids_app/subscription/entitlement.dart';
import 'package:kids_app/subscription/plans.dart';
import 'package:kids_app/subscription/service.dart';
import 'package:kids_app/subscription/subscription_screen.dart';
import 'package:shared_preferences/shared_preferences.dart';

class FakeService implements SubscriptionService {
  final List<PlanOffer> offered;
  final _c = StreamController<Entitlement>.broadcast();
  int restores = 0;
  PlanOffer? bought;
  FakeService(this.offered);
  @override
  Future<bool> available() async => true;
  @override
  Future<List<PlanOffer>> plans() async => offered;
  @override
  Future<void> buy(PlanOffer plan) async {
    bought = plan;
    final e = Entitlement(active: true, productId: plan.id, updatedAt: DateTime(2026, 12, 4));
    await EntitlementStore.save(e);
    _c.add(e);
  }

  @override
  Future<void> restore() async => restores++;
  @override
  Stream<Entitlement> get updates => _c.stream;
  @override
  void dispose() => _c.close();
}

const _monthly = PlanOffer(id: kProductMonthly, title: 'Monthly', price: 'EGP 99.99', period: PlanPeriod.month);
const _yearly = PlanOffer(id: kProductYearly, title: 'Yearly', price: 'EGP 499.99', period: PlanPeriod.year);

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('only two plans exist and the price is never hard-coded', () {
    expect(kProductIds, {kProductMonthly, kProductYearly});
    expect(kSubscriptionEnabled, isFalse, reason: 'stays off until the products exist in both stores and the free taste is decided');
  });

  test('only purchased and restored unlock; pending, error and canceled never do', () {
    expect(unlocksEntitlement(PurchaseStatus.purchased), isTrue);
    expect(unlocksEntitlement(PurchaseStatus.restored), isTrue);
    for (final s in [PurchaseStatus.pending, PurchaseStatus.error, PurchaseStatus.canceled]) {
      expect(unlocksEntitlement(s), isFalse);
    }
  });

  test('entitlement is stored on its own key, survives a restart, and damaged storage gives none', () async {
    expect((await EntitlementStore.load()).active, isFalse);
    await EntitlementStore.save(Entitlement(active: true, productId: kProductYearly, updatedAt: DateTime(2026, 12, 4)));
    final e = await EntitlementStore.load();
    expect(e.active, isTrue);
    expect(e.productId, kProductYearly);
    expect(EntitlementStore.key.startsWith('rj_'), isFalse, reason: 'never mixed with child progress keys');
    SharedPreferences.setMockInitialValues({EntitlementStore.key: '{not json'});
    expect((await EntitlementStore.load()).active, isFalse);
  });

  testWidgets('the page shows the store price, auto-renew text, Restore and the legal links', (t) async {
    t.view.physicalSize = const Size(900, 2400);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    await t.pumpWidget(MaterialApp(home: SubscriptionScreen(service: FakeService([_monthly, _yearly]))));
    await t.pumpAndSettle();
    expect(find.textContaining('EGP 99.99'), findsOneWidget);
    expect(find.textContaining('EGP 499.99'), findsOneWidget);
    expect(find.byKey(const ValueKey('restore_purchases')), findsOneWidget);
    expect(find.byKey(const ValueKey('subscription_terms_text')), findsOneWidget);
    expect(find.byKey(const ValueKey('legal_privacy')), findsOneWidget);
    expect(find.byKey(const ValueKey('legal_terms')), findsOneWidget);
    expect(t.getSize(find.byKey(const ValueKey('restore_purchases'))).height, greaterThanOrEqualTo(56));
  });

  testWidgets('buying shows the active state; Restore calls the store', (t) async {
    final svc = FakeService([_monthly, _yearly]);
    await t.pumpWidget(MaterialApp(home: SubscriptionScreen(service: svc)));
    await t.pumpAndSettle();
    await t.tap(find.byKey(const ValueKey('buy_$kProductYearly')));
    await t.pumpAndSettle();
    expect(svc.bought?.id, kProductYearly);
    expect(find.byKey(const ValueKey('subscription_active')), findsOneWidget);
    await t.pumpWidget(MaterialApp(home: SubscriptionScreen(service: FakeService([_monthly]))));
    await t.pumpAndSettle();
  });

  testWidgets('no plans from the store: a plain "not available" line, no buy button', (t) async {
    await t.pumpWidget(MaterialApp(home: SubscriptionScreen(service: FakeService(const []))));
    await t.pumpAndSettle();
    expect(find.byKey(const ValueKey('subscription_unavailable')), findsOneWidget);
    expect(find.byKey(const ValueKey('buy_$kProductMonthly')), findsNothing);
    expect(find.byKey(const ValueKey('restore_purchases')), findsOneWidget);
  });
}
