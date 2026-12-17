import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/subscription/entitlement.dart';
import 'package:kids_app/subscription/plans.dart';
import 'package:kids_app/subscription/promo.dart';
import 'package:kids_app/subscription/service.dart';
import 'package:kids_app/subscription/subscription_screen.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _salt = 'abc';
const _code = 'ABCDEFGHJKMN';
const _other = 'PQRSTUVWXYZ2';

PromoBook _book({String? expires, bool revoked = false, int uses = 1, int days = 30}) => PromoBook([
      PromoBatch(
        label: 'early',
        salt: _salt,
        kind: 'free_days',
        days: days,
        maxUses: uses,
        expires: expires == null ? null : DateTime.parse(expires),
        revoked: revoked,
        hashes: {hashPromoCode(_salt, _code), hashPromoCode(_salt, _other)},
      ),
    ]);

PromoRedeemer _r(PromoBook b, {DateTime? now, bool allowed = true}) =>
    PromoRedeemer(loadBook: () async => b, now: () => now ?? DateTime.utc(2026, 12, 20), allowedHere: () => allowed);

class _Fake implements SubscriptionService {
  @override
  Future<bool> available() async => true;
  @override
  Future<List<PlanOffer>> plans() async => const [PlanOffer(id: kProductMonthly, title: 'M', price: 'EGP 150.00', period: PlanPeriod.month)];
  @override
  Future<void> buy(PlanOffer plan) async {}
  @override
  Future<void> restore() async {}
  @override
  Stream<Entitlement> get updates => const Stream.empty();
  @override
  void dispose() {}
}

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('normalisation: case, spaces, dashes, Arabic digits', () {
    expect(normalizePromoCode(' abcd-efgh jklm '), 'ABCDEFGHJKLM');
    expect(normalizePromoCode('ab٢٣-cd'), 'AB23CD');
  });

  test('hash matches the Node tool (shared test vector)', () {
    expect(hashPromoCode(_salt, _code), 'c3728d097daab8ec41f71b630f866a1bea65b990b763ba71306885f9b6c95464');
  });

  test('missing or damaged hash file never crashes: every code is invalid', () async {
    for (final s in [null, '', '{bad', '[]', '{"batches":5}', '{"batches":[1,"x",{"salt":"s"}]}']) {
      expect(PromoBook.parse(s).batches, isEmpty);
    }
    final o = await _r(PromoBook.parse('{bad')).redeem('ABCD-EFGH-JKMN');
    expect(o.result, PromoResult.invalid);
  });

  test('the bundled asset parses (empty list at first)', () {
    final b = PromoBook.parse(File('assets/promo/promo_hashes.json').readAsStringSync());
    expect(jsonDecode(File('assets/promo/promo_hashes.json').readAsStringSync())['version'], 1);
    expect(b.batches, isA<List<PromoBatch>>());
  });

  test('ok: grants N days, stores only the hash, entitlement is current then expires', () async {
    final now = DateTime.utc(2026, 12, 20);
    final o = await _r(_book(), now: now).redeem('abcd-efgh-jkmn');
    expect(o.result, PromoResult.ok);
    expect(o.days, 30);
    final e = await EntitlementStore.load();
    expect(e.isPromo, isTrue);
    expect(e.currentAt(now.add(const Duration(days: 29))), isTrue);
    expect(e.currentAt(now.add(const Duration(days: 31))), isFalse, reason: 'no store confirmation needed, but the end date is honoured');
    final raw = (await SharedPreferences.getInstance()).getString(PromoUsedStore.key)!;
    expect(raw.contains(_code), isFalse);
    expect(raw.contains(hashPromoCode(_salt, _code)), isTrue);
  });

  test('invalid, short and unknown codes', () async {
    expect((await _r(_book()).redeem('')).result, PromoResult.invalid);
    expect((await _r(_book()).redeem('ABCD-EFGH')).result, PromoResult.invalid);
    expect((await _r(_book()).redeem('AAAA-AAAA-AAAA')).result, PromoResult.invalid);
  });

  test('single use per device; the same code cannot extend the grant', () async {
    final now = DateTime.utc(2026, 12, 20);
    expect((await _r(_book(), now: now).redeem(_code)).result, PromoResult.ok);
    final before = (await EntitlementStore.load()).until;
    expect((await _r(_book(), now: now).redeem(_code)).result, PromoResult.alreadyUsed);
    expect((await EntitlementStore.load()).until, before);
  });

  test('uses 2 allows two redemptions, not three', () async {
    final r = _r(_book(uses: 2));
    expect((await r.redeem(_code)).result, PromoResult.ok);
    expect((await r.redeem(_code)).result, PromoResult.ok);
    expect((await r.redeem(_code)).result, PromoResult.alreadyUsed);
  });

  test('a second different code continues after the first', () async {
    final now = DateTime.utc(2026, 12, 20);
    await _r(_book(), now: now).redeem(_code);
    final o = await _r(_book(), now: now).redeem(_other);
    expect(o.until, now.add(const Duration(days: 60)));
  });

  test('expired batch (last day still works) and revoked batch', () async {
    expect((await _r(_book(expires: '2026-12-20'), now: DateTime.utc(2026, 12, 20, 23)).redeem(_code)).result, PromoResult.ok);
    SharedPreferences.setMockInitialValues({});
    expect((await _r(_book(expires: '2026-12-19')).redeem(_code)).result, PromoResult.expired);
    expect((await _r(_book(revoked: true)).redeem(_code)).result, PromoResult.revoked);
  });

  test('notAvailableHere when not allowed (iOS) and nothing is written', () async {
    expect((await _r(_book(), allowed: false).redeem(_code)).result, PromoResult.notAvailableHere);
    expect((await EntitlementStore.load()).active, isFalse);
  });

  test('a real store purchase wins: no promo on top of a current purchase', () async {
    final now = DateTime.utc(2026, 12, 20);
    await EntitlementStore.save(Entitlement(active: true, productId: kProductYearly, updatedAt: now.subtract(const Duration(days: 2))));
    expect((await _r(_book(), now: now).redeem(_code)).result, PromoResult.alreadySubscribed);
    final e = await EntitlementStore.load();
    expect(e.isPromo, isFalse);
    expect((await PromoUsedStore.load()), isEmpty, reason: 'the code is not consumed');
  });

  test('old Entitlement JSON still loads as a store entitlement with the 35-day rule', () {
    final e = Entitlement.fromJson({'active': true, 'product': 'rehlaty_monthly', 'at': '2026-12-01T00:00:00.000'});
    expect(e.isPromo, isFalse);
    expect(e.until, isNull);
    expect(e.currentAt(DateTime(2026, 12, 20)), isTrue);
    expect(e.currentAt(DateTime(2027, 2, 1)), isFalse);
    expect(Entitlement.fromJson({'active': true, 'source': 'promo'}).currentAt(DateTime(2026, 12, 20)), isFalse, reason: 'promo without an end date is not trusted');
    expect(Entitlement.fromJson(Entitlement(active: true, source: Entitlement.sourcePromo, until: DateTime(2027, 1, 1)).toJson()).isPromo, isTrue);
  });

  test('route rule: iOS never gets the own-code field', () {
    expect(promoRouteFor(isIos: true, appleSheetAvailable: true), PromoRoute.appleSheet);
    expect(promoRouteFor(isIos: true, appleSheetAvailable: false), PromoRoute.none);
    expect(promoRouteFor(isIos: false, appleSheetAvailable: false), PromoRoute.ownCode);
  });

  testWidgets('field shown off-iOS; hidden when subscriptions are off; iOS opens Apple sheet, no text field', (t) async {
    t.view.physicalSize = const Size(900, 2400);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    Future<void> show(Widget w) async {
      await t.pumpWidget(MaterialApp(home: w));
      await t.pumpAndSettle();
    }

    await show(SubscriptionScreen(service: _Fake(), promoEnabled: false, isIos: false));
    expect(find.byKey(const ValueKey('have_code')), findsNothing);
    expect(find.byKey(const ValueKey('restore_purchases')), findsOneWidget);

    await show(SubscriptionScreen(service: _Fake(), promoEnabled: true, isIos: false, redeemer: _r(_book())));
    expect(find.byKey(const ValueKey('have_code')), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('have_code')));
    await t.pumpAndSettle();
    await t.enterText(find.byKey(const ValueKey('promo_field')), 'zzzz-zzzz-zzzz');
    await t.tap(find.byKey(const ValueKey('promo_apply')));
    await t.pumpAndSettle();
    expect(find.byKey(const ValueKey('promo_error')), findsOneWidget);
    await t.enterText(find.byKey(const ValueKey('promo_field')), 'abcd-efgh-jkmn');
    await t.tap(find.byKey(const ValueKey('promo_apply')));
    await t.pumpAndSettle();
    expect(find.byKey(const ValueKey('promo_dialog')), findsNothing);
    expect(find.byKey(const ValueKey('subscription_active')), findsOneWidget);
    expect(find.textContaining('30'), findsWidgets);
    expect(find.byKey(const ValueKey('legal_terms')), findsOneWidget);

    var sheet = 0;
    await show(SubscriptionScreen(service: _Fake(), promoEnabled: true, isIos: true, appleRedeem: () async { sheet++; return true; }));
    expect(find.byKey(const ValueKey('have_code')), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('have_code')));
    await t.pumpAndSettle();
    expect(sheet, 1);
    expect(find.byKey(const ValueKey('promo_field')), findsNothing);
    expect(find.byKey(const ValueKey('promo_dialog')), findsNothing);
  });

  test('release defaults stay off', () {
    expect(kSubscriptionEnabled, isFalse);
    expect(isIosPlatform, defaultTargetPlatform == TargetPlatform.iOS && !kIsWeb);
  });
}
