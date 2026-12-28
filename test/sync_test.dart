import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/data_reset.dart';
import 'package:kids_app/sync/sync_merge.dart';
import 'package:kids_app/sync/sync_screen.dart';
import 'package:kids_app/sync/sync_service.dart';
import 'package:shared_preferences/shared_preferences.dart';

class MemoryBackup implements CloudBackup {
  MemoryBackup([this.userId = 'mum']);
  @override
  String? userId;
  String? data;
  Object? failure;
  @override
  Future<String?> read() async => failure == null ? data : throw failure!;
  @override
  Future<void> write(String d) async => data = d;
  @override
  Future<void> delete() async => data = null;
}

String profiles(List<String> ids) => jsonEncode([for (final i in ids) {'id': i}]);

void main() {
  test('a new phone gets the children; a child added on each side gives both', () {
    final got = mergeSnapshots({}, {}, {'rj_profiles': profiles(['a'])});
    expect(got['rj_profiles'], profiles(['a']));
    final both = mergeSnapshots({}, {'rj_profiles': profiles(['b'])}, {'rj_profiles': profiles(['a'])});
    expect((jsonDecode(both['rj_profiles'] as String) as List).map((e) => e['id']), unorderedEquals(['a', 'b']));
  });

  test('a child deleted on one phone stays deleted, even when the other also changed', () {
    final base = {'rj_profiles': profiles(['a', 'b'])};
    final got = mergeSnapshots(base, {'rj_profiles': profiles(['a'])}, {'rj_profiles': profiles(['a', 'b', 'c'])});
    expect((jsonDecode(got['rj_profiles'] as String) as List).map((e) => e['id']), unorderedEquals(['a', 'c']));
  });

  test('points changed on both phones keep the bigger number', () {
    final got = mergeSnapshots({'learn_points': '{"a":1}'}, {'learn_points': '{"a":5}'}, {'learn_points': '{"a":3}'});
    expect(jsonDecode(got['learn_points'] as String)['a'], 5);
  });

  test('on by itself after sign-in, never with photos or the PIN; a second account is not mixed in', () async {
    SharedPreferences.setMockInitialValues({'rj_profiles': profiles(['a']), 'child_photo_a': 'xxx', 'pin_hash': 'h'});
    final cloud = MemoryBackup();
    final sync = SyncService(cloud);
    expect(await sync.syncNow(), SyncResult.ok);
    expect(cloud.data, contains('rj_profiles'));
    expect(cloud.data, isNot(contains('child_photo')));
    expect(cloud.data, isNot(contains('pin_hash')));
    cloud.userId = 'someone else';
    expect(await sync.syncNow(), SyncResult.off);
  });

  test('stop erases the online copy and keeps the phone; signed out does nothing', () async {
    SharedPreferences.setMockInitialValues({'rj_profiles': profiles(['a'])});
    final cloud = MemoryBackup();
    final sync = SyncService(cloud);
    await sync.syncNow();
    await sync.deleteCloudCopy();
    expect(cloud.data, isNull);
    expect(await sync.syncNow(), SyncResult.off);
    expect((await SharedPreferences.getInstance()).getString('rj_profiles'), isNotNull);
    cloud.userId = null;
    expect(await sync.syncNow(), SyncResult.signedOut);
  });

  test('stopping on one phone never deletes the children from the other one', () async {
    SharedPreferences.setMockInitialValues({'rj_profiles': profiles(['a'])});
    final cloud = MemoryBackup();
    final otherPhone = SyncService(cloud);
    expect(await otherPhone.syncNow(), SyncResult.ok);
    cloud.data = null; // the other parent pressed «stop and erase»
    expect(await otherPhone.syncNow(), SyncResult.off);
    final p = await SharedPreferences.getInstance();
    expect(p.getString('rj_profiles'), profiles(['a']));
    expect(cloud.data, isNull, reason: 'the erased copy stays erased');
    await otherPhone.setOn(true);
    expect(await otherPhone.syncNow(), SyncResult.ok);
    expect(p.getString('rj_profiles'), profiles(['a']));
    expect(cloud.data, contains('rj_profiles'));
  });

  test('rules not published yet is reported as not available', () async {
    SharedPreferences.setMockInitialValues({});
    final cloud = MemoryBackup()..failure = Exception('[cloud_firestore/permission-denied]');
    expect(await SyncService(cloud).syncNow(), SyncResult.notAllowed);
  });

  test('delete all data erases the copy too, so nothing comes back', () async {
    SharedPreferences.setMockInitialValues({'rj_profiles': profiles(['a'])});
    final cloud = MemoryBackup();
    final sync = SyncService.instance = SyncService(cloud);
    addTearDown(() => SyncService.instance = null);
    await sync.syncNow();
    await deleteChildData();
    expect(cloud.data, isNull);
    await sync.syncNow();
    expect((await SharedPreferences.getInstance()).getString('rj_profiles'), isNull);
  });

  testWidgets('the parent page says it is saved, with no question to answer', (t) async {
    SharedPreferences.setMockInitialValues({'rj_profiles': profiles(['a'])});
    await t.pumpWidget(MaterialApp(home: SyncScreen(service: SyncService(MemoryBackup()))));
    await t.pumpAndSettle();
    expect(find.byKey(const ValueKey('sync_start')), findsNothing);
    expect(find.byKey(const ValueKey('sync_stop')), findsOneWidget);
  });
}
