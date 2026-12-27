import 'dart:math';

import 'package:flutter/material.dart';
import '../design/picture_stage.dart';

import '../journey/models.dart';
import '../journey/ui/kit.dart';
import '../library/vocab.dart';
import '../design/motion.dart';
import '../media/audio.dart';
import 'art.dart';
import 'autosave.dart';
import 'cheer.dart';
import 'creations.dart';
import 'picker.dart';
import '../l10n/app_locale.dart';
import '../l10n/strings.dart';

const _prompts = [
  ('البداية', 'من هو بطل القصة؟ وأين هو؟'),
  ('ثم ماذا حدث؟', 'ماذا فعل؟ هل قابل أحداً؟'),
  ('النهاية', 'كيف انتهت القصة؟ كيف شعر البطل؟'),
];

/// Tell a story from three pictures. The child chooses three pictures, puts
/// them in order and tells the story out loud to a parent: nothing is typed or
/// recorded. The three pictures are saved to the family gallery.
class PictureStoryScreen extends StatefulWidget {
  final ChildProfile child;
  final Creation? initial;
  const PictureStoryScreen({super.key, required this.child, this.initial});

  @override
  State<PictureStoryScreen> createState() => _PictureStoryScreenState();
}

class _PictureStoryScreenState extends State<PictureStoryScreen> {
  late final CreationAutosaver _save = CreationAutosaver(widget.child, CreationKind.story, initial: widget.initial)
    ..onChanged = () {
      if (mounted) setState(() {});
    };
  late final List<String> _pics = [
    for (final e in (widget.initial?.data['pics'] as List<dynamic>? ?? [])) e as String,
  ];
  String _category = 'animals';
  int _step = 0;
  bool _finished = false;

  static const _stepColors = [Color(0xFF2E9E5B), Color(0xFF1E88E5), Color(0xFFE5397B)];

  void _changed() => _save.changed(() => {'pics': List<String>.from(_pics)});

  @override
  void dispose() {
    _save.dispose();
    AppAudio.stopSaying();
    super.dispose();
  }

  void _add(String emoji) {
    if (_pics.length >= 3) return;
    setState(() => _pics.add(emoji));
    _changed();
  }

  String _nameOf(String emoji) {
    final arabic = AppLocale.instance.isArabic;
    for (final g in [_category, kFriendsCategory, for (final c in kVocabCategories) c.id]) {
      for (final p in picturesOf(g, arabic: arabic)) {
        if (p.$1 == emoji) return p.$2;
      }
    }
    return '';
  }

  /// Moves to part [i] of the story and names its picture.
  void _go(int i) {
    setState(() => _step = i);
    sayInStudio(_nameOf(_pics[i]));
  }

  /// Three different pictures from the group being looked at.
  void _surprise() {
    final pool = picturesOf(_category, arabic: AppLocale.instance.isArabic).map((p) => p.$1).toList()..shuffle(Random());
    setState(() {
      _pics
        ..clear()
        ..addAll(pool.take(3));
      _step = 0;
    });
    _changed();
  }

  void _new() => setState(() {
        _pics.clear();
        _step = 0;
        _finished = false;
      });

  /// Place [i]: the picture, or its number while empty.
  Widget _slot(int i, double size) {
    final ready = _pics.length == 3;
    final filled = i < _pics.length;
    final active = ready && i == _step;
    return RCard(
      color: active ? RC.yellow : RC.card,
      outline: _stepColors[i],
      padding: const EdgeInsets.all(6),
      semanticLabel: filled ? tr2('الصورة ${i + 1}', 'Picture ${i + 1}') : tr2('مكان فارغ ${i + 1}', 'Empty place ${i + 1}'),
      onTap: filled
          ? () {
              if (ready) {
                _go(i);
                return;
              }
              setState(() => _pics.removeAt(i));
              _changed();
            }
          : null,
      child: SizedBox(
        width: size,
        height: size,
        child: Center(
          child: filled
              ? Appear(key: ValueKey('$i${_pics[i]}'), child: WordPicture(_pics[i], size: size))
              : Text('${i + 1}', style: TextStyle(fontSize: size * 0.4, fontWeight: FontWeight.w900, color: _stepColors[i])),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final pool = picturesOf(_category, arabic: AppLocale.instance.isArabic);
    final ready = _pics.length == 3;
    Widget panel(Widget child) => Container(
          padding: const EdgeInsets.all(10),
          decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.94), borderRadius: BorderRadius.circular(24)),
          child: child,
        );
    return Scaffold(
      appBar: studioBar(loc('احكِ قصة بالصور')),
      body: StudioBackdrop(
        child: SafeArea(
          child: _finished
              ? StudioFinished(
                  aspect: 2.6,
                  picture: ColoredBox(
                    color: const Color(0xFFFFF6D6),
                    child: Padding(
                      padding: const EdgeInsets.all(8),
                      child: FittedBox(
                        child: Row(mainAxisSize: MainAxisSize.min, children: [
                          for (final p in _pics) Padding(padding: const EdgeInsets.all(4), child: WordPicture(p, size: 100)),
                        ]),
                      ),
                    ),
                  ),
                  title: tr2('يا لها من حكاية!', 'What a story!'),
                  actions: [
                    StudioButton(icon: Icons.replay_rounded, label: tr2('احكِها ثانية', 'Tell it again'), onPressed: () => setState(() {
                          _finished = false;
                          _step = 0;
                        })),
                    StudioButton(icon: Icons.add_rounded, label: loc('قصة جديدة'), color: const Color(0xFFE5397B), onPressed: _new),
                  ],
                )
              : LayoutBuilder(builder: (context, box) {
                  // sideways: the three places stay on screen beside the pictures (or the story)
                  final wide = box.maxWidth > box.maxHeight * 1.15;
                  final column = wide ? box.maxWidth * 0.42 : box.maxWidth;
                  final slot = ((column - 32 - 20 - 3 * 34) / 3).clamp(56.0, 110.0).toDouble();
                  final picture = (box.maxHeight * 0.3).clamp(80.0, 140.0).toDouble();
                  final places = panel(Column(children: [
                        Text(ready ? loc('احكِ قصتك لماما أو بابا بالترتيب') : tr2('اختر 3 صور لقصتك (${_pics.length} من 3)', 'Pick 3 pictures for your story (${_pics.length} of 3)'),
                            textAlign: TextAlign.center,
                            style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, color: RC.ink)),
                        const SizedBox(height: 10),
                        Wrap(spacing: 6, runSpacing: 6, alignment: WrapAlignment.center, children: [for (var i = 0; i < 3; i++) _slot(i, slot)]),
                        if (_pics.isNotEmpty && !ready)
                          Padding(
                            padding: const EdgeInsets.only(top: 8),
                            child: Text(loc('اضغط على صورة لتزيلها'), textAlign: TextAlign.center, style: const TextStyle(color: RC.ink)),
                          ),
                      ]));
                  final rest = <Widget>[
                    if (ready) ...[

                        RCard(
                          color: const Color(0xFFFFF3C4),
                          outline: _stepColors[_step],
                          child: Column(
                            children: [
                              WordPicture(_pics[_step], size: picture),
                              const SizedBox(height: 6),
                              Text(loc(_prompts[_step].$1),
                                  textAlign: TextAlign.center, style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900, color: _stepColors[_step])),
                              Text(loc(_prompts[_step].$2), textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, color: RC.ink)),
                              Wrap(
                                textDirection: TextDirection.ltr, // next on the right
                                spacing: 10,
                                runSpacing: 8,
                                alignment: WrapAlignment.center,
                                children: [
                                  Directionality(textDirection: TextDirection.ltr, child: StudioButton(icon: Icons.arrow_back_rounded, label: loc('السابق'), onPressed: _step == 0 ? null : () => _go(_step - 1))),
                                  Directionality(textDirection: TextDirection.ltr, child: StudioButton(icon: Icons.arrow_forward_rounded, label: loc('التالي'), onPressed: _step == 2 ? null : () => _go(_step + 1))),
                                  if (_step == 2)
                                    StudioButton(icon: Icons.check_rounded, label: tr2('خلصت الحكاية', 'I told it'), color: const Color(0xFF2E9E5B), onPressed: () => setState(() => _finished = true)),
                                ],
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 8),
                        if (_save.saved)
                          panel(Text(loc('حُفظت قصتك في معرض العائلة ✓'), textAlign: TextAlign.center, style: const TextStyle(color: RC.ink))),
                        const SizedBox(height: 8),
                        Center(child: StudioButton(icon: Icons.add_rounded, label: loc('قصة جديدة'), color: const Color(0xFFE5397B), onPressed: _new)),
                    ] else
                      panel(Column(children: [
                          CategoryRow(selected: _category, friends: true, onSelected: (c) => setState(() => _category = c)),
                          const SizedBox(height: 6),
                          StudioButton(icon: Icons.casino_rounded, label: tr2('فاجئني', 'Surprise me'), color: const Color(0xFFE5397B), onPressed: _surprise),
                          const SizedBox(height: 8),
                          Wrap(
                            spacing: 8,
                            runSpacing: 8,
                            alignment: WrapAlignment.center,
                            children: [for (final p in pool) PictureButton(emoji: p.$1, name: p.$2, size: 80, onTap: () => _add(p.$1))],
                          ),
                        ])),
                  ];
                  if (!wide) {
                    return ListView(padding: const EdgeInsets.all(16), children: [places, const SizedBox(height: 10), ...rest]);
                  }
                  return Row(textDirection: TextDirection.rtl, crossAxisAlignment: CrossAxisAlignment.start, children: [
                    SizedBox(width: column, child: SingleChildScrollView(padding: const EdgeInsets.all(10), child: places)),
                    Expanded(child: ListView(padding: const EdgeInsets.all(10), children: rest)),
                  ]);
                }),
        ),
      ),
    );
  }
}
