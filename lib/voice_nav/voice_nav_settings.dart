import 'package:flutter/material.dart';

import '../design/components.dart' show showToast;
import '../design/layout.dart';
import '../journey/repository.dart';
import '../l10n/app_locale.dart';
import '../l10n/strings.dart';
import 'engine.dart';
import 'prefs.dart';

/// Parent area: switch the voice navigator on for a child (off by default) and see whether this phone can do it on the device.
/// Nothing the child says is stored; the screen says so.
class VoiceNavSettingsScreen extends StatefulWidget {
  const VoiceNavSettingsScreen({super.key});

  @override
  State<VoiceNavSettingsScreen> createState() => _VoiceNavSettingsScreenState();
}

class _VoiceNavSettingsScreenState extends State<VoiceNavSettingsScreen> {
  final Map<String, bool> _on = {};
  bool? _canListen;

  @override
  void initState() {
    super.initState();
    final lang = AppLocale.instance.code;
    newVoiceEngine().canListenOnDevice(lang).then((v) {
      if (mounted) setState(() => _canListen = v);
    });
    for (final c in JourneyStore.instance.profiles) {
      VoiceNavPrefs.enabledFor(c.id).then((v) {
        if (mounted) setState(() => _on[c.id] = v);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final kids = JourneyStore.instance.profiles;
    final can = _canListen;
    return Scaffold(
      appBar: AppBar(title: Text(tr2('الأوامر الصوتية', 'Voice commands'))),
      body: CenteredList(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(
              tr2(
                'زر ميكروفون على الشاشة الرئيسية: الطفل يقول مثلاً «عايز أرسم» فيفتح التطبيق الشاشة المناسبة ويشير للزر. التعرف على الكلام يتم على الجهاز نفسه، والصوت لا يُسجَّل ولا يُرسل، والكلام لا يُحفظ.',
                'A microphone button on the home screen: the child says something like "I want to draw" and the app opens the right screen and points at the button. Recognition happens on this device. Audio is not recorded or sent, and what is said is not kept.',
              ),
              style: const TextStyle(fontSize: 16, height: 1.5),
            ),
          ),
          ListTile(
            key: const ValueKey('voice_status'),
            leading: Icon(can == true ? Icons.check_circle_rounded : Icons.info_outline_rounded, color: can == true ? Colors.green : Colors.orange),
            title: Text(
              can == null
                  ? tr2('نفحص الجهاز…', 'Checking this device…')
                  : can
                  ? tr2('الأوامر الصوتية متاحة على هذا الجهاز', 'Voice commands are available on this device')
                  : tr2('الأوامر الصوتية غير متاحة هنا حالياً', 'Voice commands are not available here right now'),
            ),
            subtitle: can == false
                ? Text(
                    tr2(
                      'لتفعيل الأوامر الصوتية نزّل حزمة اللغة العربية من إعدادات الجهاز (إعدادات اللغة والإدخال ثم التعرف على الكلام دون اتصال). حتى ذلك الحين يرى الطفل بطاقات مصوّرة بدل الميكروفون.',
                      'To turn on voice commands, download the Arabic language pack in the device settings (language and input, then offline speech recognition). Until then the child sees picture cards instead of the microphone.',
                    ),
                  )
                : null,
          ),
          const Divider(),
          for (final c in kids)
            SwitchListTile(
              key: ValueKey('voice_switch_${c.id}'),
              title: Text(c.nickname),
              subtitle: Text(tr2('زر الميكروفون لهذا الطفل', 'Microphone button for this child')),
              value: _on[c.id] ?? false,
              onChanged: (v) async {
                setState(() => _on[c.id] = v);
                await VoiceNavPrefs.setEnabled(c.id, v);
                if (context.mounted) showToast(context, tr2('تم الحفظ', 'Saved'));
              },
            ),
          if (kids.isEmpty) Padding(padding: const EdgeInsets.all(16), child: Text(tr2('أضف طفلاً أولاً.', 'Add a child first.'))),
        ],
      ),
    );
  }
}
