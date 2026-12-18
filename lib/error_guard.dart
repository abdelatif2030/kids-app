import 'dart:ui' show PlatformDispatcher;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

/// Runs every start-up loader together; one that throws is ignored (it keeps its defaults), so the app always reaches the first screen.
Future<void> guardedAll(List<Future<void> Function()> loaders) => Future.wait<void>([
  for (final l in loaders)
    () async {
      try {
        await l();
      } catch (e) {
        debugPrint('start-up loader failed: $e');
      }
    }(),
]);

/// A calm, child-safe stand-in for a widget that failed to build (replaces the grey/red error box in release builds).
class SafeErrorBox extends StatelessWidget {
  const SafeErrorBox({super.key});

  @override
  Widget build(BuildContext context) => const ColoredBox(
    color: Color(0xFFE8EAF6),
    child: Center(child: Icon(Icons.cloud_queue_rounded, size: 48, color: Color(0xFF9FA8DA))),
  );
}

/// Global error handling: errors are printed in debug only; nothing is uploaded or sent anywhere (no crash reporting).
void installErrorGuards() {
  FlutterError.onError = (details) {
    if (kDebugMode) FlutterError.dumpErrorToConsole(details);
  };
  PlatformDispatcher.instance.onError = (error, stack) {
    if (kDebugMode) debugPrint('uncaught: $error');
    return true; // handled: the app keeps running
  };
  ErrorWidget.builder = (details) => const SafeErrorBox();
}
