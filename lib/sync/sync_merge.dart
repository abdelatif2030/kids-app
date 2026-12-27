import 'dart:convert';

/// Three-way merge of the synced device data (no Flutter, no Firebase).
///
/// A snapshot is `{preference key: value}`; values are what shared_preferences holds (most are JSON text). [base] is what
/// this device and the cloud agreed on at the last sync, so a change on one side only is simply taken, and something that
/// was in [base] and is gone from one side was deleted there and stays deleted.
Map<String, Object> mergeSnapshots(Map<String, Object> base, Map<String, Object> local, Map<String, Object> remote) {
  final out = <String, Object>{};
  for (final key in {...local.keys, ...remote.keys}) {
    final b = base[key], l = local[key], r = remote[key];
    if (l == null || r == null) {
      final only = l ?? r!;
      // Removed on the other side since the last sync, and untouched here: it stays removed.
      if (b != null && _same(b, only)) continue;
      out[key] = only;
    } else if (_same(l, r)) {
      out[key] = l;
    } else if (b != null && _same(l, b)) {
      out[key] = r;
    } else if (b != null && _same(r, b)) {
      out[key] = l;
    } else {
      out[key] = _mergeValue(b, l, r);
    }
  }
  return out;
}

bool _same(Object a, Object b) => jsonEncode(a) == jsonEncode(b);

Object _mergeValue(Object? base, Object local, Object remote) {
  if (local is String && remote is String) {
    final l = _decode(local), r = _decode(remote);
    if (l == null || r == null) return local;
    final b = base is String ? _decode(base) : null;
    return jsonEncode(mergeJson(b, l, r));
  }
  if (local is num && remote is num) return local > remote ? local : remote;
  return local;
}

Object? _decode(String s) {
  try {
    final v = jsonDecode(s);
    return v is Map || v is List ? v as Object : null;
  } catch (_) {
    return null;
  }
}

/// Both sides changed. Lists are joined (items with an `id` are matched by it), maps are merged entry by entry, the bigger
/// number wins (points, stars, counts), and any other clash keeps this device's value.
Object? mergeJson(Object? base, Object? local, Object? remote) {
  if (local is Map && remote is Map) {
    final b = base is Map ? base : const {};
    final out = <String, Object?>{};
    for (final k in {...local.keys, ...remote.keys}.cast<String>()) {
      final inL = local.containsKey(k), inR = remote.containsKey(k);
      if (inL && inR) {
        out[k] = _pick(b.containsKey(k), b[k], local[k], remote[k]);
      } else {
        final only = inL ? local[k] : remote[k];
        if (b.containsKey(k) && jsonEncode(b[k]) == jsonEncode(only)) continue; // deleted on the other side
        out[k] = only;
      }
    }
    return out;
  }
  if (local is List && remote is List) {
    Map<String, Object?> index(Object? list) => {
          if (list is List)
            for (final e in list) (e is Map && e['id'] != null ? 'id:${e['id']}' : jsonEncode(e)): e,
        };
    final b = index(base), l = index(local), r = index(remote);
    final out = <Object?>[];
    for (final k in {...r.keys, ...l.keys}) {
      final inL = l.containsKey(k), inR = r.containsKey(k);
      if (inL && inR) {
        out.add(_pick(b.containsKey(k), b[k], l[k], r[k]));
      } else {
        final only = inL ? l[k] : r[k];
        if (b.containsKey(k) && jsonEncode(b[k]) == jsonEncode(only)) continue;
        out.add(only);
      }
    }
    return out;
  }
  if (local is num && remote is num) return local > remote ? local : remote;
  return local;
}

Object? _pick(bool hasBase, Object? base, Object? local, Object? remote) {
  final l = jsonEncode(local), r = jsonEncode(remote);
  if (l == r) return local;
  if (hasBase && jsonEncode(base) == l) return remote;
  if (hasBase && jsonEncode(base) == r) return local;
  return mergeJson(hasBase ? base : null, local, remote);
}
