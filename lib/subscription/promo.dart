import 'dart:convert';

import 'package:crypto/crypto.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart' show rootBundle;
import 'package:shared_preferences/shared_preferences.dart';

import 'entitlement.dart';

/// Owner-made promo codes (docs/PROMO_CODES.md). Offline: the app ships only SHA-256 HASHES of the codes (salted per batch,
/// made by tools/promo_codes.mjs), never the codes themselves, and no server is involved.
///
/// STORE RULE: Apple guideline 3.1.1 forbids unlocking subscription content with the app's own codes on iOS. On iOS the
/// only route is Apple Offer Codes (redeemed in Apple's own sheet). So the self-made redeem is [promoRouteFor] == ownCode
/// on every platform EXCEPT iOS.
///
/// The screen shows the redeem action only while subscriptions are on (see SubscriptionScreen.promoEnabled).
///
/// LIMITS (honest): with no server a code cannot be counted across devices. "Single use" means once per device; the owner
/// controls a batch by its expiry date and by revoking it (which needs an app update, since the list is bundled).

enum PromoResult { ok, invalid, expired, alreadyUsed, revoked, alreadySubscribed, notAvailableHere }

class PromoOutcome {
  final PromoResult result;
  final int days; // free days granted (ok only)
  final DateTime? until;
  const PromoOutcome(this.result, {this.days = 0, this.until});
}

enum PromoRoute { none, appleSheet, ownCode }

/// Pure rule. iOS never gets the self-made field: Apple's redeem sheet (when available) or nothing.
PromoRoute promoRouteFor({required bool isIos, required bool appleSheetAvailable}) {
  if (isIos) return appleSheetAvailable ? PromoRoute.appleSheet : PromoRoute.none;
  return PromoRoute.ownCode;
}

bool get isIosPlatform => !kIsWeb && defaultTargetPlatform == TargetPlatform.iOS;

/// Upper case, digits to ASCII, everything that is not a letter or digit removed ("abcd efgh-jklm" -> "ABCDEFGHJKLM").
String normalizePromoCode(String raw) {
  final b = StringBuffer();
  for (final r in raw.runes) {
    var c = r;
    if (c >= 0x0660 && c <= 0x0669) c = c - 0x0660 + 0x30; // Arabic-Indic digits
    if (c >= 0x06F0 && c <= 0x06F9) c = c - 0x06F0 + 0x30; // Persian digits
    final ch = String.fromCharCode(c).toUpperCase();
    if (RegExp(r'^[A-Z0-9]$').hasMatch(ch)) b.write(ch);
  }
  return b.toString();
}

String hashPromoCode(String salt, String normalized) => sha256.convert(utf8.encode('$salt:$normalized')).toString();

class PromoBatch {
  final String label;
  final String salt;
  final String kind;
  final int days;
  final int maxUses; // per device
  final DateTime? expires; // end of this day (UTC) is the last moment a code can be redeemed
  final bool revoked;
  final Set<String> hashes;
  const PromoBatch({required this.label, required this.salt, required this.kind, required this.days, required this.maxUses, required this.expires, required this.revoked, required this.hashes});

  static PromoBatch? tryParse(Object? raw) {
    if (raw is! Map) return null;
    final salt = raw['salt'];
    final days = raw['days'];
    final hashes = raw['hashes'];
    if (salt is! String || salt.isEmpty || days is! int || days <= 0 || hashes is! List) return null;
    if (raw['kind'] != 'free_days') return null; // unknown kinds are ignored, never guessed
    final exp = raw['expires'];
    return PromoBatch(
      label: raw['label'] is String ? raw['label'] as String : '',
      salt: salt,
      kind: 'free_days',
      days: days,
      maxUses: raw['maxUses'] is int && (raw['maxUses'] as int) > 0 ? raw['maxUses'] as int : 1,
      expires: exp is String ? DateTime.tryParse(exp) : null,
      revoked: raw['revoked'] == true,
      hashes: {for (final h in hashes) if (h is String) h},
    );
  }
}

class PromoBook {
  final List<PromoBatch> batches;
  const PromoBook(this.batches);
  static const empty = PromoBook([]);

  /// Damaged, empty or missing data gives an empty book: every code is then "invalid", the app never crashes.
  static PromoBook parse(String? json) {
    if (json == null) return empty;
    try {
      final m = jsonDecode(json);
      if (m is! Map || m['batches'] is! List) return empty;
      return PromoBook([for (final b in m['batches'] as List) ?PromoBatch.tryParse(b)]);
    } catch (_) {
      return empty;
    }
  }

  static Future<PromoBook> loadAsset() async {
    try {
      return parse(await rootBundle.loadString('assets/promo/promo_hashes.json'));
    } catch (_) {
      return empty;
    }
  }
}

class PromoUsedStore {
  static const key = 'promo_used_v1'; // {hash: times}, never the code itself

  static Future<Map<String, int>> load() async {
    final p = await SharedPreferences.getInstance();
    final s = p.getString(key);
    if (s == null) return {};
    try {
      final m = jsonDecode(s);
      if (m is! Map) return {};
      return {for (final e in m.entries) if (e.key is String && e.value is int) e.key as String: e.value as int};
    } catch (_) {
      return {};
    }
  }

  static Future<void> save(Map<String, int> used) async {
    final p = await SharedPreferences.getInstance();
    await p.setString(key, jsonEncode(used));
  }
}

class PromoRedeemer {
  final Future<PromoBook> Function() _loadBook;
  final DateTime Function() _now;
  final bool Function() _allowedHere;

  PromoRedeemer({Future<PromoBook> Function()? loadBook, DateTime Function()? now, bool Function()? allowedHere})
      : _loadBook = loadBook ?? PromoBook.loadAsset,
        _now = now ?? DateTime.now,
        _allowedHere = allowedHere ?? (() => !isIosPlatform);

  Future<PromoOutcome> redeem(String raw) async {
    if (!_allowedHere()) return const PromoOutcome(PromoResult.notAvailableHere);
    final code = normalizePromoCode(raw);
    if (code.length != 12) return const PromoOutcome(PromoResult.invalid);
    final book = await _loadBook();
    PromoBatch? batch;
    String? hash;
    for (final b in book.batches) {
      final h = hashPromoCode(b.salt, code);
      if (b.hashes.contains(h)) {
        batch = b;
        hash = h;
        break;
      }
    }
    if (batch == null || hash == null) return const PromoOutcome(PromoResult.invalid);
    if (batch.revoked) return const PromoOutcome(PromoResult.revoked);
    final now = _now();
    final exp = batch.expires;
    if (exp != null) {
      final last = DateTime.utc(exp.year, exp.month, exp.day).add(const Duration(days: 1));
      if (!now.toUtc().isBefore(last)) return const PromoOutcome(PromoResult.expired);
    }
    final owned = await EntitlementStore.load();
    if (owned.currentAt(now) && !owned.isPromo) return const PromoOutcome(PromoResult.alreadySubscribed); // a real purchase wins
    final used = await PromoUsedStore.load();
    if ((used[hash] ?? 0) >= batch.maxUses) return const PromoOutcome(PromoResult.alreadyUsed);
    // Another code while a promo is still running continues after it; the same code can never be used twice.
    final base = owned.isPromo && owned.currentAt(now) ? owned.until! : now;
    final until = base.add(Duration(days: batch.days));
    used[hash] = (used[hash] ?? 0) + 1;
    await PromoUsedStore.save(used);
    await EntitlementStore.save(Entitlement(active: true, productId: 'promo:${batch.label}', updatedAt: now, source: Entitlement.sourcePromo, until: until));
    return PromoOutcome(PromoResult.ok, days: batch.days, until: until);
  }
}
