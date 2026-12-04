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
