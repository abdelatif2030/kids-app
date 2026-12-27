import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

import 'sync_service.dart';

/// The parent's copy in Firestore: `users/{uid}/backup/p0..p9`, readable and writable only by that account
/// (firestore.rules). Split in parts because one document is limited to 1 MB.
class FirestoreBackup implements CloudBackup {
  static const partSize = 300000;
  static const maxParts = 10;

  @override
  String? get userId => FirebaseAuth.instance.currentUser?.uid;

  CollectionReference<Map<String, dynamic>> get _parts => FirebaseFirestore.instance.collection('users').doc(userId).collection('backup');

  @override
  Future<String?> read() async {
    final docs = (await _parts.get(const GetOptions(source: Source.server))).docs.toList()..sort((a, b) => a.id.compareTo(b.id));
    if (docs.isEmpty) return null;
    return docs.map((d) => d.data()['data'] as String? ?? '').join();
  }

  @override
  Future<void> write(String data) async {
    final count = (data.length / partSize).ceil().clamp(1, maxParts + 1);
    if (count > maxParts) throw StateError('too much data to copy');
    final old = (await _parts.get()).docs;
    final batch = FirebaseFirestore.instance.batch();
    for (var i = 0; i < count; i++) {
      final end = (i + 1) * partSize;
      batch.set(_parts.doc('p$i'), {'data': data.substring(i * partSize, end < data.length ? end : data.length), 'updatedAt': FieldValue.serverTimestamp()});
    }
    for (final d in old) {
      if (int.tryParse(d.id.substring(1)) case final n? when n >= count) batch.delete(d.reference);
    }
    await batch.commit();
  }

  @override
  Future<void> delete() async {
    final batch = FirebaseFirestore.instance.batch();
    for (final d in (await _parts.get()).docs) {
      batch.delete(d.reference);
    }
    await batch.commit();
  }
}
