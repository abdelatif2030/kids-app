import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../parent_screens.dart';
import 'entitlement.dart';
import 'free_taste.dart';
import 'plans.dart';
import 'service.dart';
import 'subscription_screen.dart';

/// The one place that decides whether a child may open a game, story or lesson video.
/// Free Taste items and everything while a subscription is active (or while [kSubscriptionEnabled] is off) open at once.
/// Otherwise the child sees a kind "ask a grown-up" card; only the parent PIN leads on to the subscription page, so a child
/// never reaches a purchase (store rule for kids apps). Returns true when the content may open now.
Future<bool> ensureUnlocked(
  BuildContext context,
  TasteKind kind,
  String section,
  String id, {
  bool? enabled,
  SubscriptionService? service,
}) async {
  final on = enabled ?? kSubscriptionEnabled;
  if (!on) return true;
  final owned = await EntitlementStore.load();
  if (isUnlockedWith(on, kind, section, id, owned, now: DateTime.now())) return true;
  if (!context.mounted) return false;
  final askParent = await showDialog<bool>(
    context: context,
    builder: (c) => AlertDialog(
      key: const ValueKey('locked_dialog'),
      title: Text(tr2('ده للمشتركين 🌟', 'This one is for subscribers 🌟')),
      content: Text(tr2('اطلب من ماما أو بابا يفتحوه ليك.', 'Ask mum or dad to open it for you.')),
      actions: [
        TextButton(key: const ValueKey('locked_close'), onPressed: () => Navigator.pop(c, false), child: Text(tr2('تمام', 'OK'))),
        FilledButton(key: const ValueKey('locked_parent'), onPressed: () => Navigator.pop(c, true), child: Text(tr2('ولي الأمر', 'Parent'))),
      ],
    ),
  );
  if (askParent != true || !context.mounted) return false;
  final ok = await Navigator.push<bool>(context, MaterialPageRoute<bool>(builder: (_) => const PinEntryScreen(returnResult: true)));
  if (ok != true || !context.mounted) return false;
  final svc = service ?? StoreSubscriptionService();
  await Navigator.push<void>(context, MaterialPageRoute<void>(builder: (_) => SubscriptionScreen(service: svc)));
  if (service == null) svc.dispose();
  return (await EntitlementStore.load()).currentAt(DateTime.now());
}

/// Pure rule (testable without the compile-time flag).
bool isUnlockedWith(bool enabled, TasteKind kind, String section, String id, Entitlement owned, {required DateTime now}) {
  if (!enabled || owned.currentAt(now)) return true;
  return switch (kind) {
    TasteKind.game => kTasteGames,
    TasteKind.story => kTasteStories,
    TasteKind.video => kTasteVideos,
  }[section]?.contains(id) ??
      false;
}

/// The fun-games section that lists [gameId], or null (learning games and other items are not part of the Free Taste rule).
String? tasteSectionOfGame(String gameId, Iterable<MapEntry<String, List<String>>> sections) {
  for (final s in sections) {
    if (s.value.contains(gameId)) return s.key;
  }
  return null;
}
