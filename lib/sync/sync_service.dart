import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../games/web_games/web_game.dart' show kWebGames, kLearnWebGames;
import '../journey/repository.dart';
import 'sync_merge.dart';

/// Where the parent's copy lives. The real one is Firestore (cloud_backup.dart); tests use one in memory.
abstract class CloudBackup {
  /// The signed-in parent, or null.
  String? get userId;
  Future<String?> read();
  Future<void> write(String data);
  Future<void> delete();
}

/// What is copied: the children's profiles and progress, and game saves. NOT copied: the child's photo, drawings and
/// gallery, the parent PIN, notes, time limits, device settings.
const List<String> kSyncedKeys = [
  'rj_profiles',
  'rj_attempts',
  'skill_events',
  'watch_history',
  'home_tasks',
  'learning_records',
  'literacy_state',
  'story_state',
  'video_completions',
  'game_completions',
  'learn_points',
  'wordbook_seen',
  'favorites',
  'world_seen',
  'world_look',
  'companion_state',
  'adventures',
  'everyday_done',
  'family_time',
];

Set<String> syncedKeys() => {
      ...kSyncedKeys,
      for (final g in kWebGames) g.storeKey,
      for (final g in kLearnWebGames.values) g.storeKey,
    };

enum SyncResult { ok, off, signedOut, notAllowed, failed }

/// The copy of the children's progress between the parent's devices. On by itself once a parent is signed in (owner
/// 2026-12-27: parents are not bothered with it; the sign-in page says so); the parent can stop it on this device.
class SyncService extends ChangeNotifier {
  SyncService(this.cloud);

  /// Set when accounts are available (firebase_config.dart); null in the offline app.
  static SyncService? instance;

  static const offKey = 'sync_off'; // the account that stopped it on this device
  static const userKey = 'sync_uid'; // whose progress is on this device
  static const baseKey = 'sync_base';
  static const timeKey = 'sync_time';

  final CloudBackup cloud;
  Future<SyncResult>? _running;

  /// On for the signed-in parent unless they stopped it, or the device already holds another account's family (then
  /// nothing is mixed until this parent says yes).
  Future<bool> isOn() async {
    final uid = cloud.userId;
    if (uid == null) return false;
    final p = await SharedPreferences.getInstance();
    final owner = p.getString(userKey);
    return p.getString(offKey) != uid && (owner == null || owner == uid);
  }

  Future<DateTime?> lastSync() async => DateTime.tryParse((await SharedPreferences.getInstance()).getString(timeKey) ?? '');

  Future<void> setOn(bool value) async {
    final p = await SharedPreferences.getInstance();
    final uid = cloud.userId;
    await p.remove(baseKey);
    await p.remove(timeKey);
    if (uid != null) {
      if (value) {
        await p.remove(offKey);
        await p.setString(userKey, uid);
      } else {
        await p.setString(offKey, uid);
      }
    }
    notifyListeners();
  }

  Future<SyncResult> syncNow() => _running ??= _sync().whenComplete(() => _running = null);

  Future<SyncResult> _sync() async {
    if (cloud.userId == null) return SyncResult.signedOut;
    if (!await isOn()) return SyncResult.off;
    try {
      final p = await SharedPreferences.getInstance();
      final stored = await cloud.read();
      // No copy at all although this device had synced: the parent erased it from another device. That is «stop
      // saving», never «the children were deleted»: switch off here too and keep everything on this device.
      if (stored == null && p.getString(baseKey) != null) {
        await setOn(false);
        return SyncResult.off;
      }
      final remote = decodeSnapshot(stored);
      final local = _read(p);
      final merged = mergeSnapshots(decodeSnapshot(p.getString(baseKey)), local, remote);
      // Something may have been saved while the cloud was being read: then leave the device as it is and try next time.
      await p.reload();
      if (jsonEncode(_read(p)) != jsonEncode(local)) return SyncResult.failed;
      for (final key in syncedKeys()) {
        final v = merged[key];
        if (v == null) {
          if (local.containsKey(key)) await p.remove(key);
        } else if (jsonEncode(v) != jsonEncode(local[key])) {
          await _put(p, key, v);
        }
      }
      await cloud.write(jsonEncode(merged));
      await p.setString(baseKey, jsonEncode(merged));
      await p.setString(timeKey, DateTime.now().toIso8601String());
      await p.setString(userKey, cloud.userId!);
      if (jsonEncode(merged) != jsonEncode(local)) await JourneyStore.instance.load();
      notifyListeners();
      return SyncResult.ok;
    } catch (e) {
      debugPrint('sync failed: $e');
      return '$e'.contains('permission-denied') ? SyncResult.notAllowed : SyncResult.failed;
    }
  }

  /// Part of «delete all data». False when there is a copy that could not be erased.
  Future<bool> eraseForDeleteAll() async {
    if (cloud.userId == null || !await isOn()) return true;
    try {
      await cloud.delete().timeout(const Duration(seconds: 10));
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Removes the cloud copy and switches sync off on this device. The data on the device stays.
  Future<void> deleteCloudCopy() async {
    if (cloud.userId != null) await cloud.delete();
    await setOn(false);
  }

  static Map<String, Object> _read(SharedPreferences p) => {
        for (final key in syncedKeys())
          if (p.get(key) != null) key: p.get(key) is List ? p.getStringList(key)! : p.get(key)!,
      };

  static Future<void> _put(SharedPreferences p, String key, Object v) async {
    if (v is String) {
      await p.setString(key, v);
    } else if (v is bool) {
      await p.setBool(key, v);
    } else if (v is int) {
      await p.setInt(key, v);
    } else if (v is double) {
      await p.setDouble(key, v);
    } else if (v is List) {
      await p.setStringList(key, v.cast<String>());
    }
  }

  /// Only known keys are ever taken from the cloud; anything unreadable counts as empty.
  static Map<String, Object> decodeSnapshot(String? text) {
    if (text == null || text.isEmpty) return {};
    try {
      final map = jsonDecode(text) as Map<String, dynamic>;
      final known = syncedKeys();
      return {
        for (final e in map.entries)
          if (known.contains(e.key) && e.value != null) e.key: e.value as Object,
      };
    } catch (_) {
      return {};
    }
  }
}
