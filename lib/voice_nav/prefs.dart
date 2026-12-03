import 'package:shared_preferences/shared_preferences.dart';

import '../demo/demo_mode.dart';

/// The parent's switches for the voice navigator. Local only. Off by default, per child (only the web DEMO build, which cannot listen, starts with it on so the owner can see it without opening Parent settings). No words and no results are ever kept here:
/// only "is it on", "was the short explanation shown" and "did the adult say no to the microphone".
class VoiceNavPrefs {
  VoiceNavPrefs._();
  static String _on(String childId) => 'voice_nav_on_$childId';
  static const _explained = 'voice_nav_explained';
  static const _denied = 'voice_nav_denied';

  static Future<bool> enabledFor(String childId) async => (await SharedPreferences.getInstance()).getBool(_on(childId)) ?? DemoMode.enabled;
  static Future<void> setEnabled(String childId, bool v) async => (await SharedPreferences.getInstance()).setBool(_on(childId), v);

  static Future<bool> explained() async => (await SharedPreferences.getInstance()).getBool(_explained) ?? false;
  static Future<void> markExplained() async => (await SharedPreferences.getInstance()).setBool(_explained, true);

  /// True after the system microphone question was answered "no": the button then goes straight to the picture cards and never asks again.
  static Future<bool> micDenied() async => (await SharedPreferences.getInstance()).getBool(_denied) ?? false;
  static Future<void> setMicDenied(bool v) async => (await SharedPreferences.getInstance()).setBool(_denied, v);

  /// Removes the child's switch (called when the child is deleted).
  static Future<void> clearChild(String childId) async => (await SharedPreferences.getInstance()).remove(_on(childId));
}
