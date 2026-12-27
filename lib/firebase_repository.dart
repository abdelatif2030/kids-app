import 'teachers_time.dart' show looksLikeContactDetails;
import 'sync/cloud_backup.dart';
import 'dart:convert';

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart' show kIsWeb, kReleaseMode;
import 'package:crypto/crypto.dart' show sha256;
import 'package:sign_in_with_apple/sign_in_with_apple.dart';
import 'dart:math' show Random;

import 'teachers_market.dart';
import 'account_deletion.dart' show removeUserRecord, runAccountDeletion;
import 'teachers_models.dart';
import 'teachers_portfolio.dart';
import 'l10n/strings.dart';

/// Firebase implementation. Data lives in three Firestore collections:
/// users/{uid} (role, name), teachers/{uid} (profile, status) and
/// bookings/{id}. Access is limited by firestore.rules.
/// Optional profile fields: cleared ones are deleted on update.
const _optionalKeys = [
  'photoB64', 'cvName', 'headline', 'philosophy', 'ageMin', 'ageMax', 'lessonMinutes', 'priceEgp',
  'experienceYears', 'qualifications', 'cancellationPolicy', 'introVideoUrl',
];

class FirebaseTeacherRepository implements TeacherRepository {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  @override
  AppUser? get currentUser {
    final u = _auth.currentUser;
    return u == null ? null : AppUser(u.uid, u.email ?? '');
  }

  DocumentReference<Map<String, dynamic>> get _userDoc =>
      _db.collection('users').doc(_auth.currentUser!.uid);

  @override
  Future<UserRole?> currentRole() async {
    final role = (await _userDoc.get()).data()?['role'] as String?;
    return UserRole.values.where((r) => r.name == role).firstOrNull;
  }

  @override
  Future<String> displayName() async =>
      ((await _userDoc.get()).data()?['name'] as String?) ?? '';

  String _authMessage(FirebaseAuthException e) => switch (e.code) {
        'email-already-in-use' => loc('هذا البريد مستخدم بالفعل'),
        'invalid-email' => loc('البريد الإلكتروني غير صحيح'),
        'weak-password' => loc('كلمة المرور ضعيفة (6 أحرف على الأقل)'),
        'wrong-password' ||
        'user-not-found' ||
        'invalid-credential' =>
          loc('البريد أو كلمة المرور غير صحيحة'),
        'too-many-requests' => loc('محاولات كثيرة، حاول لاحقاً'),
        'network-request-failed' => loc('لا يوجد اتصال بالإنترنت'),
        // In a development run the Firebase error code is shown too, so a setup problem (a disabled provider, a blocked
        // domain, a network cut) can be named. A release build shows only the plain message.
        _ => kReleaseMode ? loc('تعذر إكمال العملية، حاول مرة أخرى') : '${loc('تعذر إكمال العملية، حاول مرة أخرى')} (${e.code})',
      };

  Future<T> _guard<T>(Future<T> Function() run) async {
    try {
      return await run();
    } on FirebaseAuthException catch (e) {
      throw AccountException(_authMessage(e));
    } on FirebaseException catch (e) {
      throw AccountException(e.code == 'permission-denied'
          ? loc('ليس لديك صلاحية لهذه العملية')
          : loc('تعذر الاتصال بالخادم، حاول مرة أخرى'));
    }
  }

  @override
  Future<void> register({
    required String email,
    required String password,
    required String name,
    required UserRole role,
  }) =>
      _guard(() async {
        final cred = await _auth.createUserWithEmailAndPassword(
          email: email.trim(),
          password: password,
        );
        await _db.collection('users').doc(cred.user!.uid).set({
          'role': role.name,
          'name': name.trim(),
          'createdAt': FieldValue.serverTimestamp(),
        });
        // Ask Firebase to send the verification e-mail; failing to send it must not undo the registration.
        try {
          await cred.user!.sendEmailVerification();
        } catch (_) {}
      });

  @override
  Future<void> sendPasswordReset(String email) async {
    try {
      await _auth.sendPasswordResetEmail(email: email.trim());
    } on FirebaseAuthException catch (e) {
      // "user-not-found" is hidden on purpose; only a malformed address or a network problem is reported.
      if (e.code == 'invalid-email') throw const AccountException('اكتب بريداً إلكترونياً صحيحاً');
      if (e.code == 'network-request-failed') throw const AccountException('لا يوجد اتصال بالإنترنت');
    }
  }

  @override
  Future<void> signIn(String email, String password) => _guard(
        () => _auth.signInWithEmailAndPassword(email: email.trim(), password: password),
      );

  @override
  Future<void> signInWithGoogle({required UserRole role}) => _guard(() async {
        // Google Play Families Policy: an app for children must not ship the Google Sign-In SDK, so the phone app has no Google
        // sign-in. On the web Firebase opens Google's own pop-up (no SDK in the app).
        if (!kIsWeb) throw AccountException(tr2('الدخول بجوجل غير متاح في التطبيق', 'Google sign-in is not available in the app'));
        final cred = await _auth.signInWithPopup(GoogleAuthProvider());
        final user = cred.user!;
        final doc = _db.collection('users').doc(user.uid);
        // A brand-new Google account gets a users/{uid} record with the chosen role; an existing one is left as it is.
        if (!(await doc.get()).exists) {
          await doc.set({
            'role': role.name,
            'name': (user.displayName ?? '').trim(),
            'createdAt': FieldValue.serverTimestamp(),
          });
        }
      });

  /// Sign in with Apple (store rule 4.8: offered beside Google). On the web Firebase opens Apple's own pop-up; on iPhone the system
  /// sheet is used with a one-time nonce. A brand-new account gets a users/{uid} record with the chosen role.
  @override
  Future<void> signInWithApple({required UserRole role}) => _guard(() async {
        UserCredential cred;
        try {
          if (kIsWeb) {
            cred = await _auth.signInWithPopup(OAuthProvider('apple.com')..addScope('email')..addScope('name'));
          } else {
            final raw = _nonce();
            final apple = await SignInWithApple.getAppleIDCredential(
              scopes: [AppleIDAuthorizationScopes.email, AppleIDAuthorizationScopes.fullName],
              nonce: sha256.convert(utf8.encode(raw)).toString(),
            );
            final oauth = OAuthProvider('apple.com').credential(idToken: apple.identityToken, rawNonce: raw);
            cred = await _auth.signInWithCredential(oauth);
          }
        } on SignInWithAppleAuthorizationException catch (e) {
          throw AccountException(e.code == AuthorizationErrorCode.canceled
              ? tr2('تم إلغاء الدخول', 'Sign-in was cancelled')
              : tr2('تعذر الدخول بحساب أبل، حاول مرة أخرى', 'Apple sign-in failed, please try again'));
        }
        final user = cred.user!;
        final doc = _db.collection('users').doc(user.uid);
        if (!(await doc.get()).exists) {
          await doc.set({
            'role': role.name,
            'name': (user.displayName ?? '').trim(),
            'createdAt': FieldValue.serverTimestamp(),
          });
        }
      });

  static String _nonce([int length = 32]) {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-._';
    final r = Random.secure();
    return List.generate(length, (_) => chars[r.nextInt(chars.length)]).join();
  }

  @override
  Future<void> deleteAccount({String? password}) => _guard(() async {
        final u = _auth.currentUser;
        if (u == null) return;
        final providers = {for (final p in u.providerData) p.providerId};
        String? appleCode;
        const wait = Duration(seconds: 15);
        final userDoc = _db.collection('users').doc(u.uid);
        await runAccountDeletion(
          confirmIdentity: () async {
            if (providers.contains('apple.com')) {
              if (kIsWeb) {
                await u.reauthenticateWithPopup(OAuthProvider('apple.com'));
              } else {
                appleCode = await _reauthenticateApple(u);
              }
            } else if (providers.contains('google.com')) {
              await u.reauthenticateWithPopup(GoogleAuthProvider()); // Google accounts exist on the web only
            } else {
              if (password == null || password.isEmpty) throw const AccountPasswordNeeded();
              await u.reauthenticateWithCredential(EmailAuthProvider.credential(email: u.email ?? '', password: password));
            }
          },
          removeRecords: () async {
            try {
              await FirestoreBackup().delete().timeout(wait);
            } on FirebaseException catch (e) {
              if (e.code != 'permission-denied') rethrow; // rules not published: nothing was ever written
            }
            try {
              final fam = await userDoc.collection('families').get().timeout(wait);
              for (final d in fam.docs) {
                await d.reference.delete().timeout(wait);
              }
            } on FirebaseException catch (e) {
              if (e.code != 'permission-denied') rethrow; // only relatives have these records
            }
            await removeUserRecord(
              exists: () async => (await userDoc.get().timeout(wait)).exists,
              delete: () => userDoc.delete().timeout(wait),
              blankName: () => userDoc.set({'name': ''}, SetOptions(merge: true)).timeout(wait),
              isPermissionDenied: (e) => e is FirebaseException && e.code == 'permission-denied',
            );
          },
          // Apple asks apps to revoke the Sign in with Apple token when the account is deleted. It needs the Apple key in
          // the Firebase console (docs/APPLE_SIGN_IN_SETUP.md); the account is deleted either way.
          revokeProvider: !providers.contains('apple.com')
              ? null
              : () async {
                  final code = appleCode;
                  if (code != null) await _auth.revokeTokenWithAuthorizationCode(code);
                },
          deleteSignIn: () => u.delete(),
        );
      });

  /// Apple's sheet again: proves who is deleting and gives the code used to revoke the token.
  Future<String> _reauthenticateApple(User u) async {
    final raw = _nonce();
    try {
      final apple = await SignInWithApple.getAppleIDCredential(scopes: const [], nonce: sha256.convert(utf8.encode(raw)).toString());
      await u.reauthenticateWithCredential(OAuthProvider('apple.com').credential(idToken: apple.identityToken, rawNonce: raw));
      return apple.authorizationCode;
    } on SignInWithAppleAuthorizationException catch (e) {
      throw AccountException(e.code == AuthorizationErrorCode.canceled
          ? tr2('تم إلغاء حذف الحساب', 'Account deletion was cancelled')
          : tr2('تعذر التأكد من حساب أبل، حاول مرة أخرى', 'Could not confirm your Apple account, please try again'));
    }
  }

  @override
  Future<void> signOut() async {
    await _auth.signOut();
  }

  @override
  Future<List<TeacherProfile>> approvedTeachers() => _guard(() async {
        final snap = await _db
            .collection('teachers')
            .where('status', isEqualTo: teacherStatusApproved)
            .get();
        return [for (final d in snap.docs) TeacherProfile.fromMap(d.id, d.data())];
      });

  @override
  Future<TeacherProfile?> myTeacherProfile() => _guard(() async {
        final uid = _auth.currentUser!.uid;
        final doc = await _db.collection('teachers').doc(uid).get();
        final data = doc.data();
        return data == null ? null : TeacherProfile.fromMap(uid, data);
      });

  @override
  Future<void> saveTeacherProfile(TeacherProfile p, {CvFile? newCv}) => _guard(() async {
        final uid = _auth.currentUser!.uid;
        if (newCv != null) {
          await _db.collection('teacherFiles').doc(uid).set({
            'cvName': newCv.name,
            'cvB64': base64Encode(newCv.bytes),
          });
        }
        final ref = _db.collection('teachers').doc(uid);
        final map = p.toMap();
        final existing = (await ref.get()).data();
        if (existing != null) {
          // A teacher can never lift a suspension. An old pending profile
          // becomes visible when saved.
          final write = teacherStatusToWrite(existing['status'] as String?);
          if (write != null) {
            map['status'] = write;
          } else {
            map.remove('status');
          }
          // A field the teacher cleared is removed; the verification badges are
          // never written from the app (only the owner sets them in the console).
          for (final key in _optionalKeys) {
            if (!map.containsKey(key)) map[key] = FieldValue.delete();
          }
          await ref.update(map);
        } else {
          map['status'] = teacherStatusToWrite(null)!;
          await ref.set(map);
        }
      });

  @override
  Future<CvFile?> loadCv(String teacherUid) => _guard(() async {
        final data = (await _db.collection('teacherFiles').doc(teacherUid).get()).data();
        if (data == null) return null;
        return CvFile(data['cvName'] as String, base64Decode(data['cvB64'] as String));
      });

  @override
  Future<List<PortfolioItem>> portfolioOf(String teacherUid) => _guard(() async {
        final mine = _auth.currentUser?.uid == teacherUid;
        // Parents may only ask for published items (the rules require it); the teacher reads all of their own.
        final q = mine
            ? _db.collection('portfolio').where('teacherUid', isEqualTo: teacherUid)
            : _db.collection('portfolio').where('teacherUid', isEqualTo: teacherUid).where('status', isEqualTo: portfolioPublished);
        final snap = await q.get();
        final list = [
          for (final d in snap.docs) (PortfolioItem.fromMap(d.id, d.data()), (d.data()['createdAt'] as Timestamp?)?.millisecondsSinceEpoch ?? 0),
        ]..sort((a, b) => b.$2.compareTo(a.$2));
        return [for (final e in list) e.$1];
      });

  @override
  Future<void> savePortfolioItem(PortfolioItem item) => _guard(() async {
        final problem = validatePortfolioItem(item);
        if (problem != null) throw AccountException(problem);
        final col = _db.collection('portfolio');
        if (item.id.isEmpty) {
          await col.add({...item.toMap(), 'createdAt': FieldValue.serverTimestamp()});
        } else {
          final map = item.toMap();
          map.remove('teacherUid');
          map['imageB64'] ??= FieldValue.delete();
          await col.doc(item.id).update({...map, 'updatedAt': FieldValue.serverTimestamp()});
        }
      });

  @override
  Future<void> deletePortfolioItem(String id) => _guard(() => _db.collection('portfolio').doc(id).delete());

  @override
  Future<void> reportTeacher(String teacherUid, String reason) => _guard(() async {
        await _db.collection('reports').add({
          'teacherUid': teacherUid,
          'reporterUid': _auth.currentUser!.uid,
          'reason': reason,
          'createdAt': FieldValue.serverTimestamp(),
        });
      });

  @override
  Future<void> requestBooking(Booking b) => _guard(() async {
        await _db.collection('bookings').add({
          ...b.toMap(),
          'createdAt': FieldValue.serverTimestamp(),
        });
      });

  @override
  Future<List<Booking>> myBookings() => _guard(() async {
        final uid = _auth.currentUser!.uid;
        final field = await currentRole() == UserRole.teacher ? 'teacherUid' : 'parentUid';
        final snap = await _db.collection('bookings').where(field, isEqualTo: uid).get();
        final list = [for (final d in snap.docs) (Booking.fromMap(d.id, d.data()), d.data())];
        // Newest first, sorted here so no Firestore index is needed.
        list.sort((a, b) {
          final ta = a.$2['createdAt'] as Timestamp?;
          final tb = b.$2['createdAt'] as Timestamp?;
          return (tb?.millisecondsSinceEpoch ?? 0).compareTo(ta?.millisecondsSinceEpoch ?? 0);
        });
        return [for (final e in list) e.$1];
      });

  @override
  Future<void> updateBooking(String id, {required String status, String? lessonLink}) =>
      _guard(() => _db.collection('bookings').doc(id).update({
            'status': status,
            'lessonLink': ?lessonLink,
          }));

  // --- availability and scheduled bookings ---------------------------------

  String get _uid => _auth.currentUser!.uid;

  @override
  Future<void> addSlots(List<Slot> slots) => _guard(() async {
        // One batch (max 500 writes). create-only: a slot that already exists is skipped.
        final existing = {for (final s in await slotsOf(_uid)) s.id};
        final batch = _db.batch();
        var n = 0;
        for (final s in slots.take(400)) {
          if (existing.contains(s.id)) continue;
          batch.set(_db.collection('slots').doc(s.id), s.toMap());
          n++;
        }
        if (n > 0) await batch.commit();
      });

  @override
  Future<List<Slot>> slotsOf(String teacherUid) => _guard(() async {
        final snap = await _db.collection('slots').where('teacherUid', isEqualTo: teacherUid).get();
        final list = [for (final d in snap.docs) Slot.fromMap(d.data())]..sort((a, b) => a.startMs.compareTo(b.startMs));
        return list;
      });

  @override
  Future<void> setSlotBlocked(String slotId, bool blocked) => _guard(
        () => _db.collection('slots').doc(slotId).update({'status': blocked ? slotBlocked : slotOpen}),
      );

  @override
  Future<void> deleteSlot(String slotId) => _guard(() => _db.collection('slots').doc(slotId).delete());

  @override
  Future<void> bookSlot(Booking booking) async {
    try {
      await _guard(() async {
        final ref = _db.collection('bookings').doc();
        final batch = _db.batch();
        batch.set(ref, {...booking.toMap(), 'createdAt': FieldValue.serverTimestamp()});
        batch.update(_db.collection('slots').doc(booking.slotId), {'status': slotBooked, 'bookingId': ref.id});
        await batch.commit();
      });
    } on AccountException catch (e) {
      // The slot was taken or changed meanwhile.
      if (e.message == 'ليس لديك صلاحية لهذه العملية') {
        throw AccountException(loc('هذا الموعد لم يعد متاحاً، اختر موعداً آخر'));
      }
      rethrow;
    }
  }

  @override
  Future<void> cancelOrDecline(Booking booking, {required String status}) => _guard(() async {
        final batch = _db.batch();
        batch.update(_db.collection('bookings').doc(booking.id), {'status': status});
        if (booking.slotId != null) {
          batch.update(_db.collection('slots').doc(booking.slotId), {'status': slotOpen, 'bookingId': FieldValue.delete()});
        }
        await batch.commit();
      });

  @override
  Future<void> finishLesson(Booking booking, {required String status}) =>
      _guard(() => _db.collection('bookings').doc(booking.id).update({'status': status}));

  // --- reports, reviews, messages --------------------------------------------

  @override
  Future<void> saveLessonReport(LessonReport r) => _guard(
        () => _db.collection('lessonReports').doc(r.bookingId).set({...r.toMap(), 'updatedAt': FieldValue.serverTimestamp()}),
      );

  @override
  Future<LessonReport?> lessonReportFor(String bookingId) => _guard(() async {
        final doc = await _db.collection('lessonReports').doc(bookingId).get();
        final data = doc.data();
        return data == null ? null : LessonReport.fromMap(bookingId, data);
      });

  @override
  Future<void> submitReview(Review r) => _guard(
        () => _db.collection('reviews').doc(r.bookingId).set({
          'bookingId': r.bookingId,
          'teacherUid': r.teacherUid,
          'parentUid': r.parentUid,
          'rating': r.rating,
          'text': r.text,
          'createdAt': FieldValue.serverTimestamp(),
        }),
      );

  @override
  Future<List<Review>> reviewsFor(String teacherUid) => _guard(() async {
        final snap = await _db.collection('reviews').where('teacherUid', isEqualTo: teacherUid).get();
        return [for (final d in snap.docs) Review.fromMap(d.data())];
      });

  @override
  Future<List<Review>> allReviews() => _guard(() async {
        final snap = await _db.collection('reviews').limit(1000).get();
        return [for (final d in snap.docs) Review.fromMap(d.data())];
      });

  @override
  Future<void> reportReview(String bookingId, String reason) => _guard(
        () => _db.collection('reviewReports').add({
          'bookingId': bookingId,
          'reporterUid': _uid,
          'reason': reason,
          'createdAt': FieldValue.serverTimestamp(),
        }),
      );

  @override
  Future<List<ChatMessage>> messagesOf(String bookingId) => _guard(() async {
        final snap = await _db.collection('bookings').doc(bookingId).collection('messages').orderBy('createdAt').get();
        return [
          for (final d in snap.docs)
            ChatMessage(
              id: d.id,
              senderUid: d.data()['senderUid'] as String,
              text: d.data()['text'] as String,
              createdMs: (d.data()['createdAt'] as Timestamp?)?.millisecondsSinceEpoch ?? 0,
            ),
        ];
      });

  @override
  Future<void> sendMessage(String bookingId, String text) => _guard(
        () async {
          // Defence in depth (S4): the screen already checks, and the proposed server rule checks again.
          if (looksLikeContactDetails(text)) throw const AccountException('لا ترسل أرقام هاتف أو بريداً أو روابط.');
          await _db.collection('bookings').doc(bookingId).collection('messages').add({
          'senderUid': _uid,
          'text': text,
          'createdAt': FieldValue.serverTimestamp(),
          });
        },
      );

  // --- requests and proposals --------------------------------------------------

  LearningRequest _request(QueryDocumentSnapshot<Map<String, dynamic>> d) => LearningRequest.fromMap(
        d.id,
        d.data(),
        createdMs: (d.data()['createdAt'] as Timestamp?)?.millisecondsSinceEpoch ?? 0,
      );

  @override
  Future<void> createRequest(LearningRequest r) => _guard(
        () => _db.collection('requests').add({...r.toMap(), 'createdAt': FieldValue.serverTimestamp()}),
      );

  @override
  Future<List<LearningRequest>> myRequests() => _guard(() async {
        final snap = await _db.collection('requests').where('parentUid', isEqualTo: _uid).get();
        return [for (final d in snap.docs) _request(d)]..sort((a, b) => b.createdMs.compareTo(a.createdMs));
      });

  @override
  Future<List<LearningRequest>> openRequests() => _guard(() async {
        final snap = await _db.collection('requests').where('status', isEqualTo: requestOpen).get();
        final now = DateTime.now();
        return [for (final d in snap.docs) _request(d)]
            .where((r) => !r.isExpired(now))
            .toList()
          ..sort((a, b) => b.createdMs.compareTo(a.createdMs));
      });

  @override
  Future<void> closeRequest(String requestId) =>
      _guard(() => _db.collection('requests').doc(requestId).update({'status': requestClosed}));

  @override
  Future<void> submitProposal(Proposal p) => _guard(
        () => _db.collection('proposals').doc(p.id).set({...p.toMap(), 'createdAt': FieldValue.serverTimestamp()}),
      );

  @override
  Future<List<Proposal>> proposalsForRequest(String requestId) => _guard(() async {
        final snap = await _db
            .collection('proposals')
            .where('requestId', isEqualTo: requestId)
            .where('parentUid', isEqualTo: _uid)
            .get();
        return [for (final d in snap.docs) Proposal.fromMap(d.data())];
      });

  @override
  Future<List<Proposal>> myProposals() => _guard(() async {
        final snap = await _db.collection('proposals').where('teacherUid', isEqualTo: _uid).get();
        return [for (final d in snap.docs) Proposal.fromMap(d.data())];
      });

  @override
  Future<void> setProposalStatus(String proposalId, String status) =>
      _guard(() => _db.collection('proposals').doc(proposalId).update({'status': status}));

  @override
  Future<void> acceptProposal(Proposal proposal, Booking booking) => _guard(() async {
        final batch = _db.batch();
        batch.update(_db.collection('proposals').doc(proposal.id), {'status': proposalAccepted});
        batch.set(_db.collection('bookings').doc(), {...booking.toMap(), 'createdAt': FieldValue.serverTimestamp()});
        await batch.commit();
      });
}
