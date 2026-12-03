import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

import '../design/focusable_tap.dart';
import '../journey/models.dart';
import '../l10n/app_locale.dart';
import '../l10n/strings.dart';
import '../media/section_voice.dart';
import 'engine.dart';
import 'intents.dart';
import 'matcher.dart';
import 'navigator.dart';
import 'prefs.dart';

/// Typing a command to test the matching, only when the build is made with `--dart-define=VOICE_NAV_TEXT_TEST=true` (never for children,
/// off in every normal build). On the web there is no on-device speech, so this is the only way to try the matching in a browser.
const bool kVoiceNavTextTest = bool.fromEnvironment('VOICE_NAV_TEXT_TEST') || kDebugMode;

/// The one round microphone button on the child's home (only when the parent switched the voice navigator on for this child).
class VoiceMicButton extends StatefulWidget {
  final ChildProfile child;
  final void Function(int tab) setTab;
  final double size;
  const VoiceMicButton({super.key, required this.child, required this.setTab, this.size = 56});

  @override
  State<VoiceMicButton> createState() => _VoiceMicButtonState();
}

class _VoiceMicButtonState extends State<VoiceMicButton> {
  bool _on = false;
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    VoiceNavPrefs.enabledFor(widget.child.id).then((v) {
      if (mounted) setState(() => _on = v);
    });
  }

  Future<void> _tap() async {
    if (_busy) return;
    setState(() => _busy = true);
    try {
      await VoiceNavFlow.start(context, child: widget.child, setTab: widget.setTab);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (!_on) return const SizedBox.shrink();
    return Semantics(
      button: true,
      label: tr2('قول لرحلتي عايز إيه', 'Tell Rehlaty what you want'),
      child: FocusableTap(
        key: const ValueKey('voice_mic'),
        onTap: _tap,
        radius: widget.size / 2,
        semanticLabel: tr2('ميكروفون', 'Microphone'),
        child: Container(
          width: widget.size,
          height: widget.size,
          decoration: const BoxDecoration(
            shape: BoxShape.circle,
            gradient: LinearGradient(colors: [Color(0xFFFF8A3D), Color(0xFFFFC93D)], begin: Alignment.topLeft, end: Alignment.bottomRight),
            boxShadow: [BoxShadow(blurRadius: 10, color: Colors.black38, offset: Offset(0, 4))],
            border: Border.fromBorderSide(BorderSide(color: Colors.white, width: 4)),
          ),
          child: Icon(_busy ? Icons.hearing_rounded : Icons.mic_rounded, size: widget.size * 0.55, color: Colors.white),
        ),
      ),
    );
  }
}

/// What happens when the mic is pressed: check, explain once, listen, match, go. Every "no" ends in the three picture cards,
/// never in an error message, and never in a recognizer that is not on the device.
class VoiceNavFlow {
  VoiceNavFlow._();

  static Future<void> start(BuildContext context, {required ChildProfile child, required void Function(int) setTab, VoiceEngine? engine}) async {
    final nav = VoiceNavigator(setTab: setTab, child: child);
    final lang = AppLocale.instance.code;
    final eng = engine ?? newVoiceEngine();
    Future<void> again() => start(context, child: child, setTab: setTab, engine: eng);
    final canListen = await eng.canListenOnDevice(lang);
    final denied = await VoiceNavPrefs.micDenied();
    final explained = await VoiceNavPrefs.explained();
    if (!context.mounted) return;
    if (!canListen || denied) return _choices(context, nav, lang, again);
    if (!explained) {
      final go = await _explain(context);
      if (go != true) {
        if (!context.mounted) return;
        return _choices(context, nav, lang, again);
      }
      await VoiceNavPrefs.markExplained();
      if (!context.mounted) return;
    }
    if (!context.mounted) return;
    final listening = _showListening(context, eng);
    final heard = await eng.listenOnce(lang);
    if (context.mounted && Navigator.of(context, rootNavigator: true).canPop()) Navigator.of(context, rootNavigator: true).pop();
    await listening;
    if (heard.failure == VoiceFailure.permissionDenied) await VoiceNavPrefs.setMicDenied(true);
    final said = heard.text;
    if (!context.mounted) return;
    if (said == null) return _choices(context, nav, lang, again);
    final m = matchIntent(said, lang); // the words are used here and nowhere else
    if (m.intent == null) return _choices(context, nav, lang, again);
    await nav.go(context, m.intent!.target);
  }

  static const _retry = VoiceIntent('__retry', VoiceTarget(VoiceScreen.home, ''), 0, {});

  static Future<void> _choices(BuildContext context, VoiceNavigator nav, String lang, Future<void> Function() again) async {
    if (!context.mounted) return;
    final picked = await Navigator.of(context).push<VoiceIntent>(MaterialPageRoute(builder: (_) => VoiceChoicesScreen(lang: lang), fullscreenDialog: true));
    if (picked == null || !context.mounted) return;
    if (picked.id == _retry.id) return again();
    await nav.go(context, picked.target);
  }

  static Future<bool?> _explain(BuildContext context) => showDialog<bool>(
    context: context,
    builder: (c) => AlertDialog(
      key: const ValueKey('voice_explainer'),
      title: Text(tr2('نكلّم رحلتي؟', 'Talk to Rehlaty?'), textAlign: TextAlign.center),
      content: Text(
        browserVoiceTest
            ? tr2(
                'وضع تجربة فقط: المتصفح بيبعت صوتك لخوادم صانع المتصفح (Apple أو Google) عشان يفهمه. التطبيق الحقيقي بيسمع على الجهاز بس.',
                'Test mode only: your browser sends your voice to the browser maker (Apple or Google) to understand it. The real app listens on the device only.',
              )
            : tr2(
                'نستخدم الميكروفون عشان تقول لرحلتي عايز تروح فين، والصوت بيفضل على جهازك ومبيتبعتش لأي حد.',
                'We use the microphone so you can tell Rehlaty where you want to go. Audio stays on your device and is never sent anywhere.',
              ),
        style: const TextStyle(fontSize: 20, height: 1.5),
        textAlign: TextAlign.center,
      ),
      actionsAlignment: MainAxisAlignment.spaceEvenly,
      actions: [
        TextButton(onPressed: () => Navigator.pop(c, false), child: Text(tr2('مش دلوقتي', 'Not now'), style: const TextStyle(fontSize: 20))),
        FilledButton(onPressed: () => Navigator.pop(c, true), child: Text(tr2('يلا', 'Go'), style: const TextStyle(fontSize: 22))),
      ],
    ),
  );

  static Future<void> _showListening(BuildContext context, VoiceEngine eng) => showDialog<void>(
    context: context,
    barrierDismissible: false,
    builder: (c) => PopScope(
      canPop: false,
      child: Dialog(
        key: const ValueKey('voice_listening'),
        backgroundColor: const Color(0xFFFFF6DC),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(32)),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.mic_rounded, size: 88, color: Color(0xFFFF8A3D)),
              const SizedBox(height: 8),
              Text(tr2('قول عايز إيه', 'Say what you want'), style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w900)),
              const SizedBox(height: 16),
              FocusableTap(
                key: const ValueKey('voice_listening_cancel'),
                onTap: () async {
                  await eng.cancel();
                },
                radius: 32,
                semanticLabel: tr2('إلغاء', 'Cancel'),
                child: const SizedBox(width: 64, height: 64, child: Icon(Icons.close_rounded, size: 44)),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

/// The three big picture cards (games, drawing, cartoons) shown whenever nothing was understood or voice is not available.
class VoiceChoicesScreen extends StatefulWidget {
  final String lang;
  const VoiceChoicesScreen({super.key, required this.lang});

  @override
  State<VoiceChoicesScreen> createState() => _VoiceChoicesScreenState();
}

class _VoiceChoicesScreenState extends State<VoiceChoicesScreen> {
  final _text = TextEditingController();

  @override
  void dispose() {
    _text.dispose();
    super.dispose();
  }

  static const _cards = <(String, String, String, Color, Offset)>[
    // intent id, voice clip id, emoji, colour, where the island sits in the home picture (for the cut-out)
    ('games', 'games', '🎮', Color(0xFF5B8CFF), Offset(0.158, 0.605)),
    ('draw', 'coloring', '🎨', Color(0xFFFF7AAE), Offset(0.857, 0.63)),
    ('cartoons', 'stories', '📺', Color(0xFFFFA23D), Offset(0.388, 0.61)),
  ];

  String _name(String id) => switch (id) {
    'games' => tr2('ألعاب', 'Games'),
    'draw' => tr2('رسم', 'Draw'),
    _ => tr2('كرتون وقصص', 'Cartoons'),
  };

  void _pick(String id) => Navigator.pop(context, voiceIntentById(id));

  void _retry() => Navigator.pop(context, VoiceNavFlow._retry);

  void _tryText() {
    final m = matchIntent(_text.text, widget.lang);
    _text.clear(); // the typed words are not kept
    if (m.intent != null) Navigator.pop(context, m.intent);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      key: const ValueKey('voice_choices'),
      backgroundColor: const Color(0xFFFFF6DC),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            children: [
              Row(
                children: [
                  IconButton(
                    key: const ValueKey('voice_choices_close'),
                    iconSize: 44,
                    onPressed: () => Navigator.pop(context),
                    icon: const Icon(Icons.close_rounded),
                    tooltip: tr2('إغلاق', 'Close'),
                  ),
                  const Spacer(),
                ],
              ),
              Expanded(
                child: Row(
                  children: [
                    for (final c in _cards)
                      Expanded(
                        child: Padding(
                          padding: const EdgeInsets.all(8),
                          child: FocusableTap(
                            key: ValueKey('voice_choice_${c.$1}'),
                            onTap: () {
                              SectionVoice.say(c.$2);
                              _pick(c.$1);
                            },
                            radius: 32,
                            semanticLabel: _name(c.$1),
                            child: Container(
                              decoration: BoxDecoration(
                                color: c.$4,
                                borderRadius: BorderRadius.circular(32),
                                boxShadow: const [BoxShadow(blurRadius: 10, color: Colors.black26, offset: Offset(0, 5))],
                              ),
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Flexible(child: FittedBox(child: Text(c.$3, style: const TextStyle(fontSize: 110)))),
                                  const SizedBox(height: 8),
                                  Padding(
                                    padding: const EdgeInsets.symmetric(horizontal: 8),
                                    child: FittedBox(child: Text(_name(c.$1), style: const TextStyle(fontSize: 34, fontWeight: FontWeight.w900, color: Colors.white))),
                                  ),
                                  const SizedBox(height: 12),
                                ],
                              ),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
              const SizedBox(height: 8),
              if (kVoiceNavTextTest)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  child: Row(
                    children: [
                      Expanded(
                        child: TextField(
                          key: const ValueKey('voice_text_test'),
                          controller: _text,
                          decoration: const InputDecoration(border: OutlineInputBorder(), labelText: 'test: type a command (not for children)'),
                          onSubmitted: (_) => _tryText(),
                        ),
                      ),
                      const SizedBox(width: 8),
                      FilledButton(onPressed: _tryText, child: const Text('Go')),
                    ],
                  ),
                ),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(tr2('اختار اللي نفسك فيه', 'Pick what you like'), style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                  const SizedBox(width: 16),
                  FocusableTap(
                    key: const ValueKey('voice_retry'),
                    onTap: _retry,
                    radius: 40,
                    semanticLabel: tr2('حاول تاني', 'Try again'),
                    child: Container(
                      width: 80,
                      height: 80,
                      decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFFFF8A3D)),
                      child: const Icon(Icons.mic_rounded, size: 48, color: Colors.white),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
