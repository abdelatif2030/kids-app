import 'package:flutter/material.dart';

import '../auth/auth_pictures.dart' show LoginPictureScreen;
import '../l10n/strings.dart';
import 'sync_service.dart';
import '../design/app_bar.dart';

/// «احفظ تقدّم طفلك»: it already happens by itself after sign-in; this page only says so in plain words (and lets a
/// parent who wants to stop it).
class SyncScreen extends StatefulWidget {
  const SyncScreen({super.key, required this.service});
  final SyncService service;

  @override
  State<SyncScreen> createState() => _SyncScreenState();
}

class _SyncScreenState extends State<SyncScreen> {
  bool _on = false, _busy = true;
  SyncResult? _result;
  DateTime? _last;

  SyncService get _s => widget.service;

  @override
  void initState() {
    super.initState();
    _refresh(sync: true);
  }

  Future<void> _refresh({bool sync = false}) async {
    var on = await _s.isOn();
    final result = sync && on ? await _s.syncNow() : _result;
    if (on) on = await _s.isOn(); // syncing may find the copy was erased from another device
    final last = await _s.lastSync();
    if (!mounted) return;
    setState(() {
      _on = on;
      _result = result;
      _last = last;
      _busy = false;
    });
  }

  Future<void> _start() async {
    if (_s.cloud.userId == null) {
      await Navigator.push(context, MaterialPageRoute<void>(builder: (c) => LoginPictureScreen(onDone: () => Navigator.pop(c))));
      if (!mounted || _s.cloud.userId == null) return;
    }
    setState(() => _busy = true);
    await _s.setOn(true);
    await _refresh(sync: true);
  }

  Future<void> _stop() async {
    final yes = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        title: Text(tr2('توقّف الحفظ؟', 'Stop saving?')),
        content: Text(tr2('هنمسح النسخة المحفوظة على الإنترنت. تقدّم طفلك هيفضل على الموبايل ده زي ما هو.',
            'The copy kept online is erased. Your child\'s progress stays on this phone as it is.')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(c, false), child: Text(tr2('لأ، سيبه', 'No, keep it'))),
          TextButton(key: const ValueKey('sync_stop_yes'), onPressed: () => Navigator.pop(c, true), child: Text(tr2('أيوه، امسح', 'Yes, erase'))),
        ],
      ),
    );
    if (yes != true || !mounted) return;
    setState(() => _busy = true);
    try {
      await _s.deleteCloudCopy();
      _result = null;
    } catch (_) {
      _result = SyncResult.failed;
    }
    await _refresh();
  }

  String _status() {
    if (_result == SyncResult.notAllowed) return tr2('الحفظ على الإنترنت لسه مش متاح. تقدّم طفلك محفوظ على الموبايل.', 'Online saving is not available yet. Your child\'s progress is safe on this phone.');
    if (_result == SyncResult.failed) return tr2('مقدرناش نحفظ دلوقتي. اتأكد من الإنترنت وجرّب تاني.', 'Could not save just now. Check the internet and try again.');
    final t = _last;
    if (t == null) return tr2('هنحفظ أول ما الإنترنت يشتغل.', 'It will save when the internet is on.');
    String two(int n) => n.toString().padLeft(2, '0');
    return tr2('محفوظ ✓  آخر مرة ${t.day}/${t.month} الساعة ${t.hour}:${two(t.minute)}', 'Saved ✓  last on ${t.day}/${t.month} at ${t.hour}:${two(t.minute)}');
  }

  @override
  Widget build(BuildContext context) {
    final ok = _on && _result != SyncResult.failed && _result != SyncResult.notAllowed;
    return Scaffold(
      appBar: RAppBar(title: Text(tr2('احفظ تقدّم طفلك', 'Keep your child\'s progress'))),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 460),
            child: Column(
              children: [
                Icon(ok ? Icons.cloud_done_rounded : Icons.cloud_upload_rounded, size: 88, color: ok ? Colors.green : Colors.blue),
                const SizedBox(height: 16),
                Text(
                  _on ? _status() : tr2('لو غيّرت الموبايل أو فتحت من جهاز تاني، هتلاقي نجوم طفلك ومراحله زي ما هي.', 'New phone or another device? Your child\'s stars and levels will be there.'),
                  key: const ValueKey('sync_text'),
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 20, height: 1.5, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 24),
                if (_busy)
                  const CircularProgressIndicator()
                else if (!_on) ...[
                  FilledButton(
                    key: const ValueKey('sync_start'),
                    onPressed: _start,
                    style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(64), textStyle: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900)),
                    child: Text(tr2('أيوه، احفظ', 'Yes, save it')),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    tr2('بنحفظ اسم الدلع والسن والتقدّم بس. صورة طفلك ورسوماته بتفضل على موبايلك.', 'Only the nickname, age and progress are saved. Your child\'s photo and drawings stay on your phone.'),
                    textAlign: TextAlign.center,
                  ),
                ] else ...[
                  if (!ok)
                    FilledButton(
                      onPressed: () {
                        setState(() => _busy = true);
                        _refresh(sync: true);
                      },
                      child: Text(tr2('جرّب تاني', 'Try again')),
                    ),
                  const SizedBox(height: 32),
                  TextButton(key: const ValueKey('sync_stop'), onPressed: _stop, child: Text(tr2('وقّف الحفظ وامسح النسخة', 'Stop and erase the online copy'))),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}
