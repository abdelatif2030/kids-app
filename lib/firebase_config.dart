import 'package:firebase_auth/firebase_auth.dart' show FirebaseAuth;
import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/foundation.dart' show ValueNotifier, kReleaseMode;

import 'online_gate.dart';

import 'firebase_options.dart';
import 'firebase_repository.dart';
import 'family/family_repository.dart';
import 'family/memory_family_repository.dart';
import 'family/firebase_family_repository.dart' deferred as family_firebase;
import 'teachers_models.dart';

/// The online features are NOT intended for release 1 (owner decision, latest — see `online_gate.dart`, which
/// supersedes the older note that said the opposite). They start only if a later phase flips that gate open:
/// a real Firebase configuration, account deletion that works, and a verified backend. While it is
/// closed — the shipped state — `initFirebase()` returns before `Firebase.initializeApp` is reached and
/// the app never touches Firebase; the teacher/family screens say the service is not available yet.
/// (Audit round 3, LG-07: the firebase/google_sign_in/webrtc packages stay in pubspec ONLY as this
/// gated, never-initialised code; see the SDK decision table in the round-3 audit report.)
bool get firebaseConfigured => DefaultFirebaseOptions.currentPlatform.apiKey != 'REPLACE_ME' && DefaultFirebaseOptions.currentPlatform.projectId != 'REPLACE_ME';

TeacherRepository? _repository;

/// The family chat service (parents, relatives). Null while Firebase is off. Set by the Firebase setup, or
/// by tests.
FamilyRepository? familyRepository;

/// The repository for accounts/teachers, or null when Firebase is off or failed
/// to start (the rest of the app works the same either way).
TeacherRepository? get teacherRepository => _repository;

/// How long start-up waits for Firebase before giving up and starting the app without it.
const Duration firebaseStartTimeout = Duration(seconds: 6);

/// False while Firebase is still starting in the background (the first screen is drawn without waiting for it; the page that
/// depends on it, sign-in or home, waits for this). True by default, so tests and offline builds never wait.
final ValueNotifier<bool> firebaseSettled = ValueNotifier<bool>(true);

/// Starts Firebase without making the caller wait: [firebaseSettled] says when it is done (or has given up).
void startFirebaseInBackground() {
  firebaseSettled.value = false;
  initFirebase().whenComplete(() => firebaseSettled.value = true);
}

Future<void> initFirebase() async {
  // The in-memory demo is a developer tool: it is ignored in release builds so a release can never show fake family data.
  if (kFamilyDemo && !kReleaseMode) familyRepository = demoParentRepo;
  lastOnlineGate = evaluateOnlineGate(firebaseConfigured: firebaseConfigured);
  if (!lastOnlineGate.open) return;
  try {
    // If the Firebase script cannot be downloaded (blocked network, ad blocker) this call can wait forever; the app must
    // still start, with the online features simply unavailable.
    await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform).timeout(firebaseStartTimeout);
    // The saved sign-in is restored asynchronously (on the web from IndexedDB): wait for the first auth-state event, otherwise
    // currentUser is still null and every page load looks signed out.
    try {
      await FirebaseAuth.instance.authStateChanges().first.timeout(const Duration(seconds: 4));
    } catch (_) {/* no saved sign-in or slow storage: carry on */}
    _repository = FirebaseTeacherRepository();
    // The hosted demo login opens accounts only: family chat, calls and voice messages stay off.
    if (!kDemoLogin) {
      await family_firebase.loadLibrary();
      familyRepository = family_firebase.FirebaseFamilyRepository();
    }
  } catch (_) {
    _repository = null;
  }
}
