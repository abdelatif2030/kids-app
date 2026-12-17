import 'package:shared_preferences/shared_preferences.dart';

import 'coloring_page_state.dart';

/// Per-child colouring progress on this device only: one JSON value per page, key `coloring_<childId>_<book>_<page>`.
/// Erased with the child (deleteOneChild) or with all child data (deleteChildData).
class ColoringStore {
  ColoringStore._();

  static String key(String childId, String book, String page) => 'coloring_${childId}_${book}_$page';
  static String childPrefix(String childId) => 'coloring_${childId}_';

  static Future<ColoringPageState> load(String childId, String book, String page) async {
    final p = await SharedPreferences.getInstance();
    final k = key(childId, book, page);
    final raw = p.get(k); // a wrong type (not a string) must not crash either
    return ColoringPageState.fromJson(raw is String ? raw : null);
  }

  static Future<void> save(String childId, String book, String page, ColoringPageState state) async {
    final p = await SharedPreferences.getInstance();
    final k = key(childId, book, page);
    if (state.isEmpty) {
      await p.remove(k);
    } else {
      await p.setString(k, state.toJson());
    }
  }

  /// Page ids of [book] that hold at least one fill for this child (progress mark).
  static Future<Map<String, int>> filledPages(String childId, String book) async {
    final p = await SharedPreferences.getInstance();
    final prefix = '${childPrefix(childId)}${book}_';
    final out = <String, int>{};
    for (final k in p.getKeys()) {
      if (!k.startsWith(prefix)) continue;
      final raw = p.get(k);
      final n = ColoringPageState.fromJson(raw is String ? raw : null).fillCount;
      if (n > 0) out[k.substring(prefix.length)] = n;
    }
    return out;
  }

  /// Page ids of [book] whose every region this child coloured.
  static Future<Set<String>> donePages(String childId, String book) async {
    final p = await SharedPreferences.getInstance();
    final prefix = '${childPrefix(childId)}${book}_';
    final out = <String>{};
    for (final k in p.getKeys()) {
      if (!k.startsWith(prefix)) continue;
      final raw = p.get(k);
      if (ColoringPageState.fromJson(raw is String ? raw : null).done) out.add(k.substring(prefix.length));
    }
    return out;
  }

  /// Removes everything this child coloured.
  static Future<void> forgetChild(String childId) async {
    final p = await SharedPreferences.getInstance();
    final prefix = childPrefix(childId);
    for (final k in p.getKeys().toList()) {
      if (k.startsWith(prefix)) await p.remove(k);
    }
  }

  /// Removes the colouring of every child.
  static Future<void> forgetAll() async {
    final p = await SharedPreferences.getInstance();
    for (final k in p.getKeys().toList()) {
      if (k.startsWith('coloring_')) await p.remove(k);
    }
  }
}
