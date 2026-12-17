import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/coloring/coloring_screens.dart';
import 'package:kids_app/journey/models.dart';
import 'package:kids_app/journey/ui/create_choice.dart';
import 'package:kids_app/l10n/app_locale.dart';
import 'package:kids_app/studio/studio_screens.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _kid = ChildProfile(id: 'kid1', nickname: 'سلمى', age: 5);

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppLocale.instance.set('ar');
  });

  for (final (name, screen) in [
    ('creative choice', const CreateChoiceScreen(child: _kid) as Widget),
    ('creative studio', const StudioScreen(child: _kid)),
  ]) {
    testWidgets('$name has the colouring books entry next to the free drawing and opens the books', (t) async {
      await t.pumpWidget(MaterialApp(home: screen));
      await t.pump();
      expect(find.byKey(const ValueKey('coloring_entry')), findsOneWidget);
      expect(t.getSize(find.byKey(const ValueKey('coloring_entry'))).height, greaterThanOrEqualTo(56));
      await t.tap(find.byKey(const ValueKey('coloring_entry')));
      await t.pump();
      await t.pump(const Duration(milliseconds: 600));
      expect(find.byType(ColoringBooksScreen), findsOneWidget);
    });
  }

  testWidgets('the free drawing spot is still there and unchanged', (t) async {
    await t.pumpWidget(const MaterialApp(home: CreateChoiceScreen(child: _kid)));
    await t.pump();
    expect(find.byKey(const ValueKey('create_drawing')), findsOneWidget);
    expect(find.byKey(const ValueKey('create_studio')), findsOneWidget);
  });
}
