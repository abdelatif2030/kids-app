import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:in_app_purchase/in_app_purchase.dart';

import 'entitlement.dart';
import 'plans.dart';

/// The store, seen from the paywall. A fake replaces it in tests. Never touches child progress, never talks to any server of ours.
abstract class SubscriptionService {
  /// False on web, desktop, or when the store is not reachable: the paywall is then not offered at all.
  Future<bool> available();

  /// The plans the store really sells (empty when the ids are not set up in the store).
  Future<List<PlanOffer>> plans();

  Future<void> buy(PlanOffer plan);

  Future<void> restore();

  /// Every change of what the parent owns (also after buy and restore).
  Stream<Entitlement> get updates;

  void dispose();
}

bool get storeSupported => !kIsWeb && (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

/// Pure rule: which purchase states make the subscription active. Pending, error and canceled never unlock anything.
bool unlocksEntitlement(PurchaseStatus s) => s == PurchaseStatus.purchased || s == PurchaseStatus.restored;

class StoreSubscriptionService implements SubscriptionService {
  final InAppPurchase _iap;
  final _out = StreamController<Entitlement>.broadcast();
  StreamSubscription<List<PurchaseDetails>>? _sub;
  final Map<String, ProductDetails> _details = {};

  StoreSubscriptionService({InAppPurchase? iap}) : _iap = iap ?? InAppPurchase.instance {
    _sub = _iap.purchaseStream.listen(_onPurchases, onError: (_) {});
  }

  @override
  Stream<Entitlement> get updates => _out.stream;

  @override
  Future<bool> available() async {
    if (!storeSupported) return false;
    try {
      return await _iap.isAvailable();
    } catch (_) {
      return false;
    }
  }

  @override
  Future<List<PlanOffer>> plans() async {
    try {
      final r = await _iap.queryProductDetails(kProductIds);
      _details
        ..clear()
        ..addEntries(r.productDetails.map((d) => MapEntry(d.id, d)));
      final list = [
        for (final id in [kProductMonthly, kProductYearly])
          if (_details[id] != null)
            PlanOffer(
              id: id,
              title: _details[id]!.title,
              price: _details[id]!.price,
              period: id == kProductYearly ? PlanPeriod.year : PlanPeriod.month,
            ),
      ];
      return list;
    } catch (_) {
      return const [];
    }
  }

  @override
  Future<void> buy(PlanOffer plan) async {
    final d = _details[plan.id];
    if (d == null) return;
    await _iap.buyNonConsumable(purchaseParam: PurchaseParam(productDetails: d)); // the store's way to buy a subscription
  }

  @override
  Future<void> restore() async {
    await _iap.restorePurchases();
  }

  /// Asked once at every app start: the store replays the subscriptions that are still active as "restored", which
  /// refreshes the saved confirmation time. A cancelled or refunded one is not replayed, so it lapses (see Entitlement.confirmWindow).
  Future<void> refresh() async {
    if (await available()) {
      try {
        await _iap.restorePurchases();
      } catch (_) {}
    }
  }

  Future<void> _onPurchases(List<PurchaseDetails> list) async {
    for (final p in list) {
      if (!kProductIds.contains(p.productID)) continue;
      if (unlocksEntitlement(p.status)) {
        final e = Entitlement(active: true, productId: p.productID, updatedAt: DateTime.now());
        await EntitlementStore.save(e);
        _out.add(e);
      }
      // Google Play refunds a purchase that is not acknowledged within 3 days: always complete it.
      if (p.pendingCompletePurchase) {
        try {
          await _iap.completePurchase(p);
        } catch (_) {}
      }
    }
  }

  @override
  void dispose() {
    _sub?.cancel();
    _out.close();
  }
}

/// Keeps one store listener alive for the whole app run and re-confirms the subscription at start.
class SubscriptionBootstrap {
  static StoreSubscriptionService? _service;

  static void start() {
    if (!kSubscriptionEnabled || !storeSupported || _service != null) return;
    final s = StoreSubscriptionService();
    _service = s;
    s.refresh();
  }
}

/// DEVELOPMENT ONLY (see [subscriptionTestMode]): a pretend store. Fake prices, nothing charged, nothing leaves the device.
/// "Buying" saves an active entitlement exactly like the real service; restore re-sends what is saved.
class FakeSubscriptionService implements SubscriptionService {
  final _out = StreamController<Entitlement>.broadcast();

  @override
  Stream<Entitlement> get updates => _out.stream;

  @override
  Future<bool> available() async => true;

  @override
  Future<List<PlanOffer>> plans() async => const [
    PlanOffer(id: kProductMonthly, title: 'Rehlaty monthly (TEST)', price: 'EGP 150.00', period: PlanPeriod.month),
    PlanOffer(id: kProductYearly, title: 'Rehlaty yearly (TEST)', price: 'EGP 600.00', period: PlanPeriod.year),
  ];

  @override
  Future<void> buy(PlanOffer plan) async {
    await Future<void>.delayed(const Duration(milliseconds: 600));
    final e = Entitlement(active: true, productId: plan.id, updatedAt: DateTime.now());
    await EntitlementStore.save(e);
    _out.add(e);
  }

  @override
  Future<void> restore() async {
    await Future<void>.delayed(const Duration(milliseconds: 400));
    final e = await EntitlementStore.load();
    if (e.active) _out.add(e);
  }

  @override
  void dispose() => _out.close();
}
