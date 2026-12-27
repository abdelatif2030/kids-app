import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/family/family_bubble.dart';
import 'package:kids_app/family/memory_family_repository.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/ui/start_screen.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/online_unavailable.dart';
import 'package:kids_app/parent_settings_screen.dart';
import 'package:kids_app/teachers_screens.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Every way into an online feature, checked while the online release gate is closed: each one must end on the honest
/// "not available" page (never a sign-in form that cannot work), and the code paths must stay inside the known entry points.
Iterable<File> dartFiles(String dir) => Directory(dir).listSync(recursive: true).whereType<File>().where((f) => f.path.endsWith('.dart'));
String _slash(String path) => path.replaceAll(r'\', '/'); // Windows lists files with backslashes
List<String> users(Pattern p, {Set<String> except = const {}}) => [for (final f in dartFiles('lib')) if (!except.contains(_slash(f.path)) && f.readAsStringSync().contains(p)) _slash(f.path)]..sort();

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppLocale.instance.set('en');
  });
  tearDown(() => AppLocale.instance.set('ar'));

  group('static: the doors', () {
    test('only the known entry points open the teacher or family screens', () {
      // lib/lazy_features.dart opens the teachers section (loaded on first use); start_screen and parent_screens go through it
      expect(users('TeachersEntryScreen('), ['lib/lazy_features.dart', 'lib/teachers_screens.dart']);
      expect(users('LazyTeachersEntry('), ['lib/journey/ui/start_screen.dart', 'lib/lazy_features.dart', 'lib/parent_settings_screen.dart']);
      expect(users('openFamily('), ['lib/family/family_entry.dart', 'lib/journey/ui/start_screen.dart', 'lib/lazy_features.dart', 'lib/parent_settings_screen.dart']);
      expect(users('FamilyEntryScreen('), ['lib/family/family_entry.dart']);
      expect(users('RelativeHomeScreen('), ['lib/family/family_entry.dart', 'lib/family/family_screens.dart']); // family_screens.dart holds its class declaration
      expect(users('FamilyParentScreen('), ['lib/family/family_entry.dart', 'lib/family/family_screens.dart']);
      expect(users('ChildFamilyScreen('), ['lib/family/family_bubble.dart', 'lib/family/family_screens.dart']);
      // the same libraries are loaded only on first use
      expect(File('lib/lazy_features.dart').readAsStringSync(), allOf(contains("family_entry.dart' deferred as"), contains("teachers_screens.dart' deferred as"), contains("family_bubble.dart' deferred as")));
      expect(users('ParentTeachersScreen('), ['lib/teachers_parent.dart', 'lib/teachers_screens.dart']); // + its own declaration
      expect(users('TeacherHomeScreen('), ['lib/teachers_screens.dart', 'lib/teachers_teacher.dart']); // + its own declaration
      expect(users('AuthScreen('), ['lib/family/family_entry.dart', 'lib/teachers_screens.dart']);
      expect(users('startCallScreen('), ['lib/family/call_screens.dart', 'lib/family/family_screens.dart']);
    });

    test('Firebase is initialised in exactly one place, after the gate check, and the in-memory family demo cannot run in a release build', () {
      expect(users('Firebase.initializeApp'), ['lib/firebase_config.dart']);
      expect(users('FirebaseFirestore.instance'), ['lib/family/firebase_family_repository.dart', 'lib/firebase_repository.dart', 'lib/sync/cloud_backup.dart']);
      // lib/firebase_config.dart only waits (max 4 s) for the saved session to be restored right after initialising Firebase
      expect(users('FirebaseAuth.instance'), ['lib/family/firebase_family_repository.dart', 'lib/firebase_config.dart', 'lib/firebase_repository.dart', 'lib/sync/cloud_backup.dart']);
      expect(users('FirebaseTeacherRepository('), ['lib/firebase_config.dart']);
      expect(users('FirebaseFamilyRepository('), ['lib/firebase_config.dart']);
      expect(File('lib/family/memory_family_repository.dart').readAsStringSync(), contains("!bool.fromEnvironment('dart.vm.product')"));
    });

    test('the family bubble and the "I am family" doors appear only when a family repository exists', () {
      final bubble = File('lib/family/family_bubble.dart').readAsStringSync();
      expect(bubble, contains('familyRepository'));
      final start = File('lib/journey/ui/start_screen.dart').readAsStringSync();
      expect(RegExp(r'if \(familyRepository != null\)').allMatches(start).length, 2);
    });

    test('all network code stays in the known places', () {
      // lib/lessons_own/own_lessons.dart reads the owner's lesson list from the ONE host set at build time (LESSONS_BASE_URL);
      // it asks nothing of any other address (test/own_lessons_test.dart checks that no address is written in the code).
      expect(users("package:http/http.dart"), ['lib/assistant/ai_advisor.dart', 'lib/lessons_own/own_lessons.dart']);
      // The video player package is used only for the owner's lesson videos (the intro video was taken out on 2026-11-07).
      expect(users('package:video_player'), ['lib/lessons_own/own_lessons_screens.dart']);
      expect(users('package:cloud_firestore'), ['lib/family/firebase_family_repository.dart', 'lib/firebase_repository.dart', 'lib/sync/cloud_backup.dart']);
      expect(users('package:firebase_auth'), ['lib/family/firebase_family_repository.dart', 'lib/firebase_config.dart', 'lib/firebase_repository.dart', 'lib/sync/cloud_backup.dart']); // firebase_config: session restore only
      expect(users('package:flutter_webrtc'), ['lib/family/call_engine.dart']);
    });
  });

  group('behaviour: every door ends on the honest "not available" page', () {
    Future<void> show(WidgetTester t, Widget w, {String lang = 'en', Size size = const Size(900, 1400)}) async {
      t.view.physicalSize = size;
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      await AppLocale.instance.set(lang);
      await t.pumpWidget(MaterialApp(key: UniqueKey(), home: w));
      await t.pump();
    }

    testWidgets('teachers service: opened directly it says not available; Parent settings does not list it or the family chat', (t) async {
      for (final lang in ['ar', 'en']) {
        await show(t, const TeachersEntryScreen(), lang: lang);
        expect(find.byType(OnlineUnavailableView), findsOneWidget);
        expect(find.byType(TextField), findsNothing);
        await show(t, const SettingsScreen(), lang: lang);
        await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
        await t.pump(const Duration(milliseconds: 300));
        final more = find.byKey(const ValueKey('more_settings')); // the teachers row lives under the collapsed advanced section
        await t.scrollUntilVisible(more, 300);
        final moreTitle = find.text(lang == 'ar' ? 'المزيد (للمتقدمين)' : 'More (advanced)');
        await t.ensureVisible(moreTitle);
        await t.pumpAndSettle();
        await t.tap(moreTitle);
        await t.pumpAndSettle();
        // the list is built lazily: walk to the row after the hidden ones, so their place is really on screen
        await t.scrollUntilVisible(find.byKey(const ValueKey('permissions_tile')), 200, scrollable: find.byType(Scrollable).first);
        // nothing that is not part of this version is listed at all (a "later version" row is refused by the stores)
        expect(find.byKey(const ValueKey('teachers_tile')), findsNothing, reason: 'Parent settings -> teachers ($lang)');
        expect(find.byKey(const ValueKey('family_chat_tile')), findsNothing);
        expect(find.textContaining(lang == 'ar' ? 'يأتي لاحقاً' : 'planned for later'), findsNothing);
      }
    });

    testWidgets('the first screen has no family door while no family repository exists', (t) async {
      expect(familyRepositoryIsNull(), isTrue);
      await show(t, const StartScreen());
      expect(find.byKey(const ValueKey('i_am_family_welcome')), findsNothing);
    });

    testWidgets('the child home has no family bubble without a family repository', (t) async {
      await show(t, const Scaffold(body: FamilyBubbleButton(child: ChildProfile(id: 'c', nickname: 'L', age: 4))));
      await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
      await t.pump();
      expect(find.byType(InkWell), findsNothing);
    });
  });
}

bool familyRepositoryIsNull() => !kFamilyDemo; // the demo is the only other way to get a repository, and it is off here
