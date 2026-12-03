import 'dart:async';

import 'package:flutter/material.dart';

import '../games/learning_page.dart' show LearnLanguageGate;
import '../journey/models.dart';
import '../journey/ui/picture_screens.dart' show CartoonsPictureScreen, LessonsPictureScreen;
import '../lazy_features.dart';
import 'intents.dart';
import 'spotlight.dart';

/// Opens the screen of a [VoiceTarget] and puts a spotlight on its button. The only things this class ever does: switch a tab, push an
/// existing screen, show the overlay. It runs from the child's home (the mic button lives there), so the home map is the screen below.
class VoiceNavigator {
  /// The shell's tab switcher (0 home, 1 games, 2 create, 3 me).
  final void Function(int tab) setTab;
  final ChildProfile child;
  VoiceNavigator({required this.setTab, required this.child});

  /// The widget of [key] that is on screen right now, or null (layout changed, screen not built yet).
  static Element? findKeyed(String key) {
    final root = WidgetsBinding.instance.rootElement;
    if (root == null) return null;
    Element? found;
    void visit(Element e) {
      if (found != null) return;
      final w = e.widget;
      if (w.key is ValueKey<String> && (w.key! as ValueKey<String>).value == key) {
        final ro = e.renderObject;
        if (ro is RenderBox && ro.attached && ro.hasSize && ro.size.width > 0) {
          found = e;
          return;
        }
      }
      e.visitChildren(visit);
    }

    root.visitChildren(visit);
    return found;
  }

  /// Screen rect (global) of [key], or null.
  static Rect? rectOf(String key) {
    final e = findKeyed(key);
    final ro = e?.renderObject;
    if (e == null || !e.mounted || ro is! RenderBox || !ro.attached || !ro.hasSize) return null;
    return ro.localToGlobal(Offset.zero) & ro.size;
  }

  /// Opens the screen, then spotlights the button. A missing key means the screen is still shown, without a highlight and without a
  /// crash (the spec: never guess another button). That case only goes to the debug console.
  Future<void> go(BuildContext context, VoiceTarget t) async {
    final nav = Navigator.of(context);
    switch (t.screen) {
      case VoiceScreen.home:
        setTab(0);
      case VoiceScreen.gamesChoice:
        setTab(1);
      case VoiceScreen.create:
        setTab(2);
      case VoiceScreen.funSections:
        unawaited(nav.push(MaterialPageRoute<void>(builder: (_) => LazyFunGames(child: child))));
      case VoiceScreen.funSection:
        unawaited(nav.push(MaterialPageRoute<void>(builder: (_) => LazyFunSection(sectionId: t.param ?? 'racing', child: child))));
      case VoiceScreen.languageGate:
        unawaited(nav.push(MaterialPageRoute<void>(builder: (_) => LearnLanguageGate(child: child, onBack: () => Navigator.maybePop(context)))));
      case VoiceScreen.cartoonsHub:
        unawaited(nav.push(MaterialPageRoute<void>(builder: (_) => CartoonsPictureScreen(child: child))));
      case VoiceScreen.lessons:
        unawaited(nav.push(MaterialPageRoute<void>(builder: (_) => LessonsPictureScreen(child: child))));
    }
    // wait for the new screen (deferred libraries load first), then spotlight
    final overlay = Overlay.of(context, rootOverlay: true);
    for (var i = 0; i < 60; i++) {
      await Future<void>.delayed(const Duration(milliseconds: 100));
      if (rectOf(t.key) != null) {
        SpotlightOverlay.show(overlay, keyName: t.key, rectOf: () => rectOf(t.key));
        return;
      }
    }
    assert(() {
      debugPrint('voice_nav: key ${t.key} not found, screen opened without a highlight');
      return true;
    }());
  }
}
