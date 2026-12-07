import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/subscription/entitlement.dart';
import 'package:kids_app/subscription/free_taste.dart';
import 'package:kids_app/subscription/gate.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('pure rule: free items open, others need a subscription, everything opens while it is off', () {
    final now = DateTime(2026, 12, 8);
    const none = Entitlement.none;
    final on = Entitlement(active: true, productId: 'rehlaty_yearly', updatedAt: DateTime(2026, 12, 7));
    expect(isUnlockedWith(true, TasteKind.game, 'racing', 'moto_race', none, now: now), isTrue);
    expect(isUnlockedWith(true, TasteKind.game, 'racing', 'dune_titans', none, now: now), isFalse);
    expect(isUnlockedWith(true, TasteKind.game, 'racing', 'dune_titans', on, now: now), isTrue);
    expect(isUnlockedWith(true, TasteKind.story, 'stories', 'moon_star', none, now: now), isTrue);
    expect(isUnlockedWith(true, TasteKind.story, 'stories', 'other', none, now: now), isFalse);
    expect(isUnlockedWith(true, TasteKind.video, 'lessons', 'lesson_02', none, now: now), isFalse);
    expect(isUnlockedWith(false, TasteKind.game, 'racing', 'dune_titans', none, now: now), isTrue);
  });

  test('a confirmation older than 35 days stops unlocking; a fresh one keeps it', () {
    final fresh = Entitlement(active: true, productId: 'rehlaty_monthly', updatedAt: DateTime(2026, 12, 1));
    final stale = Entitlement(active: true, productId: 'rehlaty_monthly', updatedAt: DateTime(2026, 10, 1));
    final now = DateTime(2026, 12, 8);
    expect(fresh.currentAt(now), isTrue);
    expect(stale.currentAt(now), isFalse);
    expect(isUnlockedWith(true, TasteKind.game, 'racing', 'dune_titans', stale, now: now), isFalse);
    expect(const Entitlement(active: true).currentAt(now), isFalse, reason: 'no time on record: not trusted');
  });

  test('section lookup: only fun-games sections are limited', () {
    final secs = [MapEntry('racing', ['a', 'b']), MapEntry('action', ['c'])];
    expect(tasteSectionOfGame('c', secs), 'action');
    expect(tasteSectionOfGame('maze', secs), isNull);
  });

  testWidgets('a locked item shows the ask-a-grown-up card and does not open', (t) async {
    bool? result;
    await t.pumpWidget(MaterialApp(
      home: Builder(builder: (c) => Scaffold(body: TextButton(onPressed: () async => result = await ensureUnlocked(c, TasteKind.game, 'racing', 'dune_titans', enabled: true), child: const Text('go')))),
    ));
    await t.tap(find.text('go'));
    await t.pumpAndSettle();
    expect(find.byKey(const ValueKey('locked_dialog')), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('locked_close')));
    await t.pumpAndSettle();
    expect(result, isFalse);
  });

  testWidgets('a free item opens at once and nothing is shown', (t) async {
    bool? result;
    await t.pumpWidget(MaterialApp(
      home: Builder(builder: (c) => Scaffold(body: TextButton(onPressed: () async => result = await ensureUnlocked(c, TasteKind.game, 'racing', 'moto_race', enabled: true), child: const Text('go')))),
    ));
    await t.tap(find.text('go'));
    await t.pumpAndSettle();
    expect(result, isTrue);
    expect(find.byKey(const ValueKey('locked_dialog')), findsNothing);
  });
}
