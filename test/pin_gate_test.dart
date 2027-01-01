import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/journey/repository.dart';
import 'package:kids_app/parent_screens.dart';
import 'package:kids_app/journey/ui/onboarding.dart';
import 'package:kids_app/parent_settings.dart';
import 'package:shared_preferences/shared_preferences.dart';

Widget _app(Widget home) => MaterialApp(
      key: UniqueKey(),
      builder: (context, child) => Directionality(textDirection: TextDirection.rtl, child: child!),
      home: home,
    );

Future<void> _runOnboarding(WidgetTester tester) async {
  await tester.enterText(find.widgetWithText(TextField, 'اسم الطفل أو لقبه'), 'سلمى');
  await tester.tap(find.text('التالي'));
  await tester.pump();
  await tester.tap(find.text('التالي'));
  await tester.pump();
  await tester.tap(find.text('تخطي الاختبار'));
  await tester.pump();
  await tester.tap(find.text('التالي'));
  await tester.pump();
  await tester.tap(find.text('ابدأ رحلة طفلك'));
  await tester.runAsync(() => Future.delayed(const Duration(milliseconds: 300)));
  await tester.pump();
  await tester.runAsync(() => Future.delayed(const Duration(milliseconds: 300)));
  await tester.pump(const Duration(milliseconds: 800));
}

void main() {
  setUp(() => ParentSettings.trustedClock = () async => DateTime.now());
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    FlutterSecureStorage.setMockInitialValues({});
    (rootBundle as CachingAssetBundle).clear();
    final store = JourneyStore(LocalJourneyRepository());
    await store.load();
    JourneyStore.instance = store;
  });

  testWidgets('a device with no PIN asks the parent to create one when the first child is added', (tester) async {
    tester.view.physicalSize = const Size(800, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(_app(const OnboardingFlow()));
    await _runOnboarding(tester);
    expect(find.text('إنشاء رمز سري للوالدين'), findsOneWidget);
    expect(find.textContaining('قبل أن يبدأ طفلك'), findsOneWidget);
    expect(find.byType(BackButton), findsNothing); // cannot be skipped with a back arrow
    // A mismatch is refused.
    await tester.enterText(find.widgetWithText(TextField, 'الرمز الجديد'), '1234');
    await tester.enterText(find.widgetWithText(TextField, 'أعد إدخال الرمز'), '9999');
    await tester.tap(find.text('حفظ الرمز'));
    await tester.pump();
    expect(find.text('الرمزان غير متطابقين'), findsOneWidget);
    expect(await tester.runAsync(ParentSettings.instance.hasPin), isFalse);
    await tester.enterText(find.widgetWithText(TextField, 'أعد إدخال الرمز'), '1234');
    await tester.tap(find.text('حفظ الرمز'));
    await tester.pump();
    await tester.runAsync(() => Future.delayed(const Duration(milliseconds: 300)));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    await tester.runAsync(() => Future.delayed(const Duration(milliseconds: 300)));
    await tester.pump(const Duration(seconds: 1));
    expect(await tester.runAsync(ParentSettings.instance.hasPin), isTrue);
    expect(find.text('إنشاء رمز سري للوالدين'), findsNothing);
    expect(JourneyStore.instance.profiles.length, 1);
  });

  testWidgets('when a PIN already exists the parent is not asked again', (tester) async {
    tester.view.physicalSize = const Size(800, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.runAsync(() => ParentSettings.instance.setPin('4321'));
    await tester.pumpWidget(_app(const OnboardingFlow()));
    await _runOnboarding(tester);
    expect(find.text('إنشاء رمز سري للوالدين'), findsNothing);
    expect(JourneyStore.instance.profiles.length, 1);
  });

  testWidgets('a forgotten PIN: with no network the clock cannot be trusted, so nothing is asked or opened', (tester) async {
    await tester.runAsync(() => ParentSettings.instance.setPin('1111'));
    ParentSettings.trustedClock = () async => null;
    await tester.pumpWidget(_app(const PinEntryScreen()));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('pin_forgot')));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('parent_answer')), findsNothing);
    expect(await tester.runAsync(ParentSettings.instance.pinResetLeft), isNull);
    ParentSettings.trustedClock = () async => DateTime.now();
  });

  testWidgets('a forgotten PIN: a grown-up sum, then a new PIN; a wrong answer changes nothing', (tester) async {
    await tester.runAsync(() => ParentSettings.instance.setPin('1111'));
    await tester.pumpWidget(_app(const PinEntryScreen()));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('pin_forgot')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const ValueKey('parent_answer')), '1');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(find.text('إنشاء رمز سري للوالدين'), findsNothing);
    expect(await tester.runAsync(() => ParentSettings.instance.verifyPin('1111')), isTrue);
  });

  testWidgets('a forgotten PIN: the right sum only starts a day of waiting; nothing opens yet', (tester) async {
    await tester.runAsync(() => ParentSettings.instance.setPin('1111'));
    await tester.pumpWidget(_app(const PinEntryScreen()));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('pin_forgot')));
    await tester.pumpAndSettle();
    final sum = tester.widget<Text>(find.textContaining('×')).data!;
    final n = RegExp(r'(\d+) × (\d+)').firstMatch(sum)!;
    await tester.enterText(find.byKey(const ValueKey('parent_answer')), '${int.parse(n[1]!) * int.parse(n[2]!)}');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('pin_reset_wait')), findsOneWidget);
    expect(find.text('إنشاء رمز سري للوالدين'), findsNothing);
    expect(await tester.runAsync(ParentSettings.instance.pinResetLeft), isNotNull);
  });

  test('a new PIN can be made only a day after asking, and the right PIN cancels the request', () async {
    final s = ParentSettings.instance;
    await s.setPin('1111');
    expect(await s.pinResetLeft(), isNull);
    final asked = DateTime(2026, 12, 30, 10);
    await s.askPinReset(now: asked);
    expect(await s.pinResetLeft(now: asked.add(const Duration(hours: 23))), const Duration(hours: 1));
    expect(await s.pinResetLeft(now: asked.add(const Duration(hours: 25))), Duration.zero);
    expect(await s.pinResetLeft(now: asked.subtract(const Duration(days: 2))), ParentSettings.pinResetWait);
    expect(await s.verifyPin('2222'), isFalse);
    expect(await s.pinResetLeft(), isNotNull);
    expect(await s.verifyPin('1111'), isTrue);
    expect(await s.pinResetLeft(), isNull);
  });
}
