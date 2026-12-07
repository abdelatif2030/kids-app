import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

/// What the parent bought, kept APART from every child's progress (owner decision, plan v2.1): buying, restoring or an expired
/// subscription never touches a child's data, and erasing a child never touches this. Local only, no account, no server.
class Entitlement {
  final bool active;
  final String? productId;
  final DateTime? updatedAt;
  const Entitlement({required this.active, this.productId, this.updatedAt});
  static const none = Entitlement(active: false);

  /// How long a purchase stays valid without the store confirming it again. The app asks the store at every start, so a
  /// subscription that was cancelled or refunded stops unlocking content within this time (a month plus a few days of slack).
  /// Offline use is not punished inside the window.
  static const Duration confirmWindow = Duration(days: 35);

  /// True when the parent owns the subscription AND the store confirmed it recently ([updatedAt] is refreshed on every
  /// purchase and every restore the store reports).
  bool currentAt(DateTime now) => active && updatedAt != null && now.difference(updatedAt!) < confirmWindow;

  Map<String, Object?> toJson() => {'active': active, 'product': productId, 'at': updatedAt?.toIso8601String()};

  static Entitlement fromJson(Object? raw) {
    if (raw is! Map) return none;
    final at = raw['at'];
    return Entitlement(
      active: raw['active'] == true,
      productId: raw['product'] is String ? raw['product'] as String : null,
      updatedAt: at is String ? DateTime.tryParse(at) : null,
    );
  }
}

class EntitlementStore {
  static const key = 'entitlement_v1';

  static Future<Entitlement> load() async {
    final p = await SharedPreferences.getInstance();
    final s = p.getString(key);
    if (s == null) return Entitlement.none;
    try {
      return Entitlement.fromJson(_decode(s));
    } catch (_) {
      return Entitlement.none; // damaged storage never crashes the app
    }
  }

  static Future<void> save(Entitlement e) async {
    final p = await SharedPreferences.getInstance();
    await p.setString(key, _encode(e.toJson()));
  }

  static Object? _decode(String s) => jsonDecode(s);
  static String _encode(Object o) => jsonEncode(o);
}
