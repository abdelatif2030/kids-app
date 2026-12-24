import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/games/web_games/web_game_screen.dart';
import 'package:kids_app/journey/learn_points.dart';
import 'package:kids_app/session_manager.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    SessionManager.instance.reason.value = null;
  });

  testWidgets('the screen passes a finished level\'s points and stars on to the child\'s profile', (t) async {
    debugDefaultTargetPlatformOverride = TargetPlatform.windows; // no built-in browser view in tests
    await t.pumpWidget(MaterialApp(home: WebGameScreen(game: kLearnLetters, childId: 'kid', age: 5)));
    await t.pumpAndSettle();
    (t.state(find.byType(WebGameScreen)) as dynamic).receive(jsonEncode({'type': 'points', 'points': 23, 'stars': 3, 'level': 'shapes'}));
    await t.pumpAndSettle();
    final p = (await t.runAsync(() => LearnPoints.of('kid')))!;
    expect((p.points, p.stars, p.plays), (23, 3, 1));
    debugDefaultTargetPlatformOverride = null;
  });
}
