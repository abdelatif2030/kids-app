/// The app has NO YouTube content (owner decision, 2026-11-06): no bundled videos, no video lists, no thumbnails from
/// YouTube, no parent-added YouTube links reaching a child. The old video machinery (player, parent review, lesson flow)
/// is kept only as dormant code behind this switch; with it off nothing in the app can reach it.
///
/// A build can switch it back on with `--dart-define=YOUTUBE_CONTENT=true`; tests that exercise the old machinery set it
/// through [overrideForTest].
class YoutubeContent {
  YoutubeContent._();

  static const bool _compile = bool.fromEnvironment('YOUTUBE_CONTENT');
  static bool? _override;

  static bool get enabled => _override ?? _compile;

  /// Tests only.
  static void overrideForTest(bool? value) => _override = value;
}

/// Owner decision 2026-12-27: no limit by age. Every child can open everything in the app; the age still sets how hard a
/// game plays and what is suggested first. (The parent's own switches and the daily time limit are unchanged.)
class AllAges {
  AllAges._();

  static bool? _override;

  static bool get on => _override ?? true;

  /// Tests only.
  static void overrideForTest(bool? value) => _override = value;
}
