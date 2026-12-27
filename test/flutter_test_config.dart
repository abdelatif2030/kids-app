import 'dart:async';

import 'package:kids_app/content_flags.dart';

/// The older tests check the age ranges themselves, so they run with «every age sees everything» switched off
/// (test/all_ages_test.dart checks the switched-on app).
Future<void> testExecutable(FutureOr<void> Function() testMain) async {
  AllAges.overrideForTest(false);
  await testMain();
}
