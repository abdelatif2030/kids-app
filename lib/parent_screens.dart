
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'l10n/strings.dart';
import 'parent_settings.dart';
import 'lazy_features.dart';
import 'design/app_bar.dart';

/// Entry point from the child-facing screens: creates a PIN the first time,
/// otherwise asks for it, then opens the settings.
Future<void> openParentArea(BuildContext context) async {
  final settings = ParentSettings.instance;
  final hasPin = await settings.hasPin();
  if (!context.mounted) return;
  // OWNER DECISION 2026-12-27: no sum before the first PIN (parents found it annoying); it goes straight to the PIN page.
  Navigator.push(
    context,
    MaterialPageRoute(
      builder: (_) => hasPin ? const PinEntryScreen() : const PinSetupScreen(),
    ),
  );
}

/// Parent check for confirming something for a child: the PIN when one is set (a times-table question is only
/// a speed bump a 7-8 year old can pass), otherwise the grown-up question.
Future<bool> confirmAsParent(BuildContext context, {String? purposeAr, String? purposeEn}) async {
  var hasPin = false;
  try {
    hasPin = await ParentSettings.instance.hasPin();
  } catch (_) {
    // secure storage unavailable: fall back to the grown-up question
  }
  if (hasPin) {
    if (!context.mounted) return false;
    final ok = await Navigator.push<bool>(
      context,
      MaterialPageRoute(builder: (_) => const PinEntryScreen(returnResult: true)),
    );
    return ok == true;
  }
  if (!context.mounted) return false;
  return askParentQuestion(context, purposeAr: purposeAr, purposeEn: purposeEn);
}

/// A multiplication question that small children cannot answer. True when answered correctly.
Future<bool> askParentQuestion(BuildContext context, {int? a, int? b, String? purposeAr, String? purposeEn}) async {
  final x = a ?? 6 + DateTime.now().second % 4; // 6..9
  final y = b ?? 7 + DateTime.now().millisecond % 3; // 7..9
  final ok = await showDialog<bool>(
    context: context,
    builder: (_) => _ParentQuestionDialog(a: x, b: y, purposeAr: purposeAr, purposeEn: purposeEn),
  );
  return ok == true;
}

class _ParentQuestionDialog extends StatefulWidget {
  final int a, b;
  final String? purposeAr, purposeEn;
  const _ParentQuestionDialog({required this.a, required this.b, this.purposeAr, this.purposeEn});

  @override
  State<_ParentQuestionDialog> createState() => _ParentQuestionDialogState();
}

class _ParentQuestionDialogState extends State<_ParentQuestionDialog> {
  final _c = TextEditingController();
  bool _wrong = false;

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  void _check() {
    if (int.tryParse(_c.text.trim()) == widget.a * widget.b) {
      Navigator.pop(context, true);
    } else {
      setState(() => _wrong = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      scrollable: true,
      title: Text(tr2('سؤال للكبار', 'A question for grown-ups')),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            tr2(
              '${widget.purposeAr ?? 'لفتح إعدادات الوالدين'}: كم ناتج ${widget.a} × ${widget.b}؟',
              '${widget.purposeEn ?? 'To open the parent settings'}: what is ${widget.a} × ${widget.b}?',
            ),
          ),
          const SizedBox(height: 12),
          TextField(
            key: const ValueKey('parent_answer'),
            controller: _c,
            autofocus: true,
            keyboardType: TextInputType.number,
            inputFormatters: kPinFormatters,
            decoration: InputDecoration(
              errorText: _wrong
                  ? tr2('إجابة غير صحيحة', 'That is not right')
                  : null,
            ),
            onSubmitted: (_) => _check(),
          ),
        ],
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context, false),
          child: Text(tr2('إلغاء', 'Cancel')),
        ),
        FilledButton(onPressed: _check, child: Text(tr2('متابعة', 'Continue'))),
      ],
    );
  }
}

/// Maps Arabic-Indic and Persian digits to 0-9, so number pads that type them are not silently ignored.
class WesternDigits extends TextInputFormatter {
  const WesternDigits();
  @override
  TextEditingValue formatEditUpdate(TextEditingValue oldValue, TextEditingValue newValue) => newValue.copyWith(
        text: newValue.text.replaceAllMapped(RegExp('[٠-٩۰-۹]'), (m) {
          final c = m[0]!.codeUnitAt(0);
          return '${c >= 0x06F0 ? c - 0x06F0 : c - 0x0660}';
        }),
      );
}

const List<TextInputFormatter> kPinFormatters = [WesternDigits(), _DigitsOnly()];

class _DigitsOnly extends TextInputFormatter {
  const _DigitsOnly();
  @override
  TextEditingValue formatEditUpdate(TextEditingValue o, TextEditingValue n) =>
      FilteringTextInputFormatter.digitsOnly.formatEditUpdate(o, n);
}

Widget _pinField(
  TextEditingController controller,
  String label, {
  String? error,
}) {
  return TextField(
    controller: controller,
    autofocus: true,
    obscureText: true,
    keyboardType: TextInputType.number,
    maxLength: 4,
    textAlign: TextAlign.center,
    style: const TextStyle(fontSize: 32, letterSpacing: 12),
    inputFormatters: kPinFormatters,
    decoration: InputDecoration(labelText: label, errorText: error),
  );
}

class PinSetupScreen extends StatefulWidget {
  /// True when shown at the end of onboarding: after saving, go back instead of
  /// opening the settings.
  final bool popWhenDone;
  const PinSetupScreen({super.key, this.popWhenDone = false});

  @override
  State<PinSetupScreen> createState() => _PinSetupScreenState();
}

class _PinSetupScreenState extends State<PinSetupScreen> {
  final _pin = TextEditingController();
  final _confirm = TextEditingController();
  String? _error;

  @override
  void dispose() {
    _pin.dispose();
    _confirm.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (_pin.text.length != 4) {
      setState(() => _error = loc('يجب أن يتكون الرمز من 4 أرقام'));
      return;
    }
    if (_pin.text != _confirm.text) {
      setState(() => _error = loc('الرمزان غير متطابقين'));
      return;
    }
    try {
      await ParentSettings.instance.setPin(_pin.text);
    } on PinStoreUnavailable {
      if (mounted) setState(() => _error = tr2('تعذر حفظ الرمز الآن، حاول مرة أخرى.', 'The PIN could not be saved now, please try again.'));
      return;
    }
    if (!mounted) return;
    if (widget.popWhenDone) {
      Navigator.pop(context);
      return;
    }
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (_) => const LazySettings()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: !widget.popWhenDone, // the first PIN cannot be skipped with the system back button
      child: Scaffold(
      appBar: RAppBar(
        title: Text(loc('إنشاء رمز سري للوالدين')),
        automaticallyImplyLeading: !widget.popWhenDone,
      ),
      body: SafeArea(child: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            if (widget.popWhenDone)
              Padding(
                padding: EdgeInsets.only(bottom: 12),
                child: Text(
                  loc(
                    'قبل أن يبدأ طفلك، أنشئ رمزاً سرياً من 4 أرقام. بدونه لا يمكن لأحد الدخول إلى إعدادات الوالدين أو الخروج من وضع الطفل.',
                  ),
                  style: TextStyle(fontSize: 16),
                ),
              ),
            _pinField(_pin, loc('الرمز الجديد')),
            TextField(
              controller: _confirm,
              obscureText: true,
              keyboardType: TextInputType.number,
              maxLength: 4,
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 32, letterSpacing: 12),
              inputFormatters: kPinFormatters,
              decoration: InputDecoration(
                labelText: loc('أعد إدخال الرمز'),
                errorText: _error,
              ),
            ),
            const SizedBox(height: 16),
            FilledButton(onPressed: _save, child: Text(loc('حفظ الرمز'))),
          ],
        ),
      )),
    ));
  }
}

class PinEntryScreen extends StatefulWidget {
  /// When true, pops with `true` on a correct PIN instead of opening settings.
  final bool returnResult;
  const PinEntryScreen({super.key, this.returnResult = false});

  @override
  State<PinEntryScreen> createState() => _PinEntryScreenState();
}

class _PinEntryScreenState extends State<PinEntryScreen> {
  final _pin = TextEditingController();
  String? _error;
  Timer? _ticker;

  @override
  void initState() {
    super.initState();
    _refreshLock();
  }

  @override
  void dispose() {
    _ticker?.cancel();
    _pin.dispose();
    super.dispose();
  }

  Future<void> _refreshLock() async {
    final left = await ParentSettings.instance.lockedSecondsLeft();
    if (!mounted) return;
    setState(
      () => _error = left > 0
          ? tr2(
              'محاولات كثيرة. انتظر $left ثانية.',
              'Too many attempts. Wait $left seconds.',
            )
          : null,
    );
    _ticker?.cancel();
    if (left > 0) {
      _ticker = Timer(const Duration(seconds: 1), _refreshLock);
    }
  }

  /// A PIN nobody knows must not lock the parents out, and a child must not be able to replace it: after the grown-up
  /// question a day has to pass (see [ParentSettings.pinResetWait]) before a new PIN can be made.
  Future<void> _forgot() async {
    // measured on the network's clock: setting the phone's date forward must not shorten the wait
    final time = await ParentSettings.trustedClock();
    if (!mounted) return;
    if (time == null) {
      return _say(tr2(
        'عشان تعمل رمز جديد لازم الإنترنت (بنتأكد من الوقت). وصّل النت وحاول تاني.',
        'Making a new PIN needs the internet (to check the time). Connect and try again.',
      ));
    }
    final left = await ParentSettings.instance.pinResetLeft(now: time);
    if (!mounted) return;
    if (left != null && left > Duration.zero) return _say(_waitText(left));
    final now = DateTime.now();
    final ok = await askParentQuestion(context, a: 13 + now.second % 7, b: 6 + now.millisecond % 4, purposeAr: 'لعمل رمز جديد', purposeEn: 'to make a new PIN');
    if (!ok || !mounted) return;
    if (left == null) {
      await ParentSettings.instance.askPinReset(now: time);
      if (mounted) await _say(_waitText(ParentSettings.pinResetWait));
      return;
    }
    Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const PinSetupScreen()));
  }

  String _waitText(Duration left) {
    final hours = (left.inMinutes / 60).ceil().clamp(1, 24);
    return tr2(
      'طلب رمز جديد اتسجل. للأمان، افتح «نسيت الرمز؟» تاني بعد $hours ساعة. لو افتكرت الرمز ودخلته قبلها الطلب بيتلغي.',
      'Your request for a new PIN is saved. For safety, open “Forgot the PIN?” again in $hours hours. Entering the right PIN before then cancels the request.',
    );
  }

  Future<void> _say(String text) => showDialog<void>(
        context: context,
        builder: (c) => AlertDialog(
          scrollable: true,
          content: Text(text, key: const ValueKey('pin_reset_wait')),
          actions: [TextButton(onPressed: () => Navigator.pop(c), child: Text(tr2('تمام', 'OK')))],
        ),
      );

  Future<void> _submit() async {
    if (_pin.text.length != 4) return;
    final ok = await ParentSettings.instance.verifyPin(_pin.text);
    if (!mounted) return;
    if (ok && widget.returnResult) {
      Navigator.pop(context, true);
    } else if (ok) {
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (_) => const LazySettings()),
      );
    } else {
      _pin.clear();
      await _refreshLock();
      final unreadable = await ParentSettings.instance.pinUnavailable();
      if (!mounted) return;
      if (unreadable) {
        setState(() => _error = tr2('تعذرت قراءة الرمز الآن، حاول مرة أخرى.', 'The PIN could not be read now, please try again.'));
      } else if (_error == null) {
        setState(() => _error = loc('رمز خاطئ'));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: RAppBar(title: Text(loc('رمز الوالدين'))),
      body: SafeArea(child: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            _pinField(_pin, loc('أدخل الرمز'), error: _error),
            const SizedBox(height: 16),
            FilledButton(onPressed: _submit, child: Text(loc('فتح'))),
            if (!widget.returnResult) ...[
              const SizedBox(height: 24),
              TextButton(key: const ValueKey('pin_forgot'), onPressed: _forgot, child: Text(tr2('نسيت الرمز؟', 'Forgot the PIN?'))),
            ],
          ],
        ),
      )),
    );
  }
}

