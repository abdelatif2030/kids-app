import 'dart:math';

import 'package:flutter/material.dart';

import '../design/picture_stage.dart';

import '../journey/models.dart';
import '../journey/ui/kit.dart';
import '../design/focusable_tap.dart';
import '../design/motion.dart';
import 'art.dart';
import 'autosave.dart';
import 'cheer.dart';
import 'creations.dart';
import '../l10n/strings.dart';

/// Design a friendly character: face, hair, hat and clothes. A made-up
/// character, not a picture of the child. Saved automatically. Every choice is a small picture of the character wearing
/// it, so no reading is needed.
class CharacterCreatorScreen extends StatefulWidget {
  final ChildProfile child;
  final Creation? initial;
  const CharacterCreatorScreen({super.key, required this.child, this.initial});

  @override
  State<CharacterCreatorScreen> createState() => _CharacterCreatorScreenState();
}

class _CharacterCreatorScreenState extends State<CharacterCreatorScreen> {
  late final CreationAutosaver _save = CreationAutosaver(widget.child, CreationKind.character, initial: widget.initial)
    ..onChanged = () {
      if (mounted) setState(() {});
    };
  late CharacterSpec _spec = widget.initial == null
      ? const CharacterSpec()
      : CharacterSpec.fromJson((widget.initial!.data['spec'] as Map).cast<String, dynamic>());
  final List<CharacterSpec> _before = [];
  String _tab = 'hair';
  bool _finished = false;

  void _set(CharacterSpec s) {
    _before.add(_spec);
    if (_before.length > 30) _before.removeAt(0);
    setState(() => _spec = s);
    _save.changed(() => {'spec': _spec.toJson()});
  }

  void _undo() {
    if (_before.isEmpty) return;
    setState(() => _spec = _before.removeLast());
    _save.changed(() => {'spec': _spec.toJson()});
  }

  void _surprise() {
    final r = Random();
    _set(CharacterSpec(
      skin: r.nextInt(kSkinTones.length),
      hairStyle: r.nextInt(kHairStyles.length),
      hairColor: r.nextInt(kHairColors.length),
      eyes: r.nextInt(kEyeStyles.length),
      mouth: r.nextInt(kMouthStyles.length),
      shirt: r.nextInt(kShirtColors.length),
      hat: r.nextInt(kHats.length),
    ));
  }

  @override
  void dispose() {
    _save.dispose();
    super.dispose();
  }

  Widget _colors(List<int> colors, int selected, void Function(int) pick, String what) => Wrap(
        spacing: 10,
        runSpacing: 10,
        alignment: WrapAlignment.center,
        children: [
          for (var i = 0; i < colors.length; i++)
            Semantics(
              button: true,
              selected: i == selected,
              label: '$what ${i + 1}',
              child: GestureDetector(
                onTap: () => pick(i),
                child: Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: Color(colors[i]),
                    shape: BoxShape.circle,
                    border: Border.all(color: i == selected ? RC.ink : Colors.white, width: i == selected ? 5 : 3),
                    boxShadow: const [BoxShadow(color: Color(0x33000000), blurRadius: 4, offset: Offset(0, 2))],
                  ),
                  child: i == selected ? const Icon(Icons.check_rounded, color: Colors.white, size: 28, shadows: [Shadow(color: Colors.black87, blurRadius: 4)]) : null,
                ),
              ),
            ),
        ],
      );

  /// One choice per card: the character as it would look, with its name under it.
  Widget _choices(List<String> labels, int selected, CharacterSpec Function(int) lookOf, {bool names = true}) => Wrap(
        spacing: 10,
        runSpacing: 10,
        alignment: WrapAlignment.center,
        children: [
          for (var i = 0; i < labels.length; i++)
            FocusableTap(
              radius: 18,
              onTap: () => _set(lookOf(i)),
              semanticLabel: labels[i].isEmpty ? loc('بدون') : loc(labels[i]),
              child: ExcludeSemantics(
                child: Container(
                  width: 88,
                  padding: const EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    color: i == selected ? RC.yellow : const Color(0xFFEAF4FF),
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: i == selected ? const Color(0xFF6D3FD1) : Colors.white, width: 3),
                  ),
                  child: Column(mainAxisSize: MainAxisSize.min, children: [
                    SizedBox(width: 72, height: 80, child: ClipRect(child: CustomPaint(painter: CharacterPainter(lookOf(i))))),
                    if (names)
                      SizedBox(
                        height: 24,
                        child: FittedBox(
                          fit: BoxFit.scaleDown,
                          child: Text(labels[i].isEmpty ? loc('بدون') : loc(labels[i]), style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: RC.ink)),
                        ),
                      ),
                  ]),
                ),
              ),
            ),
        ],
      );

  static const _tabs = <(String, IconData, String, Color)>[
    ('hair', Icons.content_cut_rounded, 'الشعر', Color(0xFF8D5A32)),
    ('skin', Icons.back_hand_rounded, 'البشرة', Color(0xFFD9822B)),
    ('eyes', Icons.visibility_rounded, 'العيون', Color(0xFF1E88E5)),
    ('mouth', Icons.sentiment_very_satisfied_rounded, 'الفم', Color(0xFFE5397B)),
    ('shirt', Icons.checkroom_rounded, 'القميص', Color(0xFF2E9E5B)),
    ('hat', Icons.auto_awesome_rounded, 'القبعة', Color(0xFF7B4BD8)),
  ];

  Widget _options() => switch (_tab) {
        'skin' => _colors(kSkinTones, _spec.skin, (i) => _set(_spec.copyWith(skin: i)), loc('لون بشرة')),
        'eyes' => _choices(kEyeStyles, _spec.eyes, (i) => _spec.copyWith(eyes: i)),
        'mouth' => _choices(kMouthStyles, _spec.mouth, (i) => _spec.copyWith(mouth: i)),
        'shirt' => _colors(kShirtColors, _spec.shirt, (i) => _set(_spec.copyWith(shirt: i)), loc('لون قميص')),
        'hat' => _choices(kHats, _spec.hat, (i) => _spec.copyWith(hat: i), names: false),
        _ => Column(mainAxisSize: MainAxisSize.min, children: [
            _choices(kHairStyles, _spec.hairStyle, (i) => _spec.copyWith(hairStyle: i)),
            const SizedBox(height: 12),
            _colors(kHairColors, _spec.hairColor, (i) => _set(_spec.copyWith(hairColor: i)), loc('لون شعر')),
          ]),
      };

  Widget _portrait() => Stack(fit: StackFit.expand, children: [
        Image.asset(studioArt('rainbow_pano'), fit: BoxFit.cover, excludeFromSemantics: true, errorBuilder: (_, _, _) => const ColoredBox(color: Color(0xFFEAF4FF))),
        Padding(
          padding: const EdgeInsets.only(top: 14),
          child: Center(child: AspectRatio(aspectRatio: 220 / 260, child: CustomPaint(painter: CharacterPainter(_spec)))),
        ),
      ]);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: studioBar(loc('صمّم شخصية'), actions: [
        if (_save.saved)
          Padding(
            padding: const EdgeInsetsDirectional.only(end: 12),
            child: Center(child: Icon(Icons.cloud_done_rounded, color: RC.good, semanticLabel: loc('تم الحفظ ✓'))),
          ),
      ]),
      body: StudioBackdrop(
        child: SafeArea(
          child: _finished
              ? StudioFinished(
                  picture: _portrait(),
                  title: tr2('شخصيتك رائعة!', 'What a great character!'),
                  actions: [
                    StudioButton(icon: Icons.edit_rounded, label: tr2('غيّر شيئاً', 'Change it'), onPressed: () => setState(() => _finished = false)),
                    StudioButton(icon: Icons.check_rounded, label: tr2('خلاص', 'Done'), color: const Color(0xFF2E9E5B), onPressed: () => Navigator.maybePop(context)),
                  ],
                )
              : LayoutBuilder(builder: (context, box) {
                  final wide = box.maxWidth > box.maxHeight * 1.1;
                  final preview = Padding(
                    padding: const EdgeInsets.all(8),
                    child: Semantics(
                      label: loc('شخصيتك'),
                      child: AspectRatio(
                        aspectRatio: 0.92,
                        child: PopOnChange(
                          trigger: _spec.toJson().toString(),
                          child: Container(
                            key: const ValueKey('character_preview'),
                            decoration: BoxDecoration(borderRadius: BorderRadius.circular(28), border: Border.all(color: Colors.white, width: 5)),
                            clipBehavior: Clip.antiAlias,
                            child: _portrait(),
                          ),
                        ),
                      ),
                    ),
                  );
                  final buttons = Wrap(spacing: 8, runSpacing: 8, alignment: WrapAlignment.center, children: [
                          StudioButton(icon: Icons.undo_rounded, label: tr2('تراجع', 'Undo'), color: const Color(0xFF1565C0), onPressed: _before.isEmpty ? null : _undo),
                          StudioButton(icon: Icons.casino_rounded, label: tr2('فاجئني', 'Surprise me'), color: const Color(0xFFE5397B), onPressed: _surprise),
                          StudioButton(icon: Icons.check_rounded, label: loc('خلصت'), color: const Color(0xFF2E9E5B), onPressed: () => setState(() => _finished = true)),
                        ]);
                  final panel = Container(
                    margin: const EdgeInsets.fromLTRB(8, 0, 8, 8),
                    decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.94), borderRadius: BorderRadius.circular(24)),
                    child: LayoutBuilder(builder: (context, room) {
                      // the three buttons stay on screen while the choices scroll, unless there is no height for that
                      final fixed = room.maxHeight >= 320;
                      return Column(children: [
                        Expanded(
                          child: ListView(
                            padding: const EdgeInsets.all(10),
                            children: [
                        Wrap(spacing: 6, runSpacing: 6, alignment: WrapAlignment.center, children: [
                          for (final t in _tabs)
                            IconButton(
                              key: ValueKey('tab_${t.$1}'),
                              tooltip: loc(t.$3),
                              iconSize: 30,
                              isSelected: _tab == t.$1,
                              style: IconButton.styleFrom(
                                minimumSize: const Size(52, 52),
                                backgroundColor: _tab == t.$1 ? t.$4 : t.$4.withValues(alpha: 0.14),
                                foregroundColor: _tab == t.$1 ? Colors.white : t.$4,
                              ),
                              onPressed: () => setState(() => _tab = t.$1),
                              icon: Icon(t.$2),
                            ),
                        ]),
                        const SizedBox(height: 12),
                        _options(),
                              if (!fixed) ...[const SizedBox(height: 14), buttons],
                            ],
                          ),
                        ),
                        if (fixed) Padding(padding: const EdgeInsets.fromLTRB(8, 4, 8, 10), child: buttons),
                      ]);
                    }),
                  );
                  if (wide) {
                    return Row(children: [
                      SizedBox(width: box.maxWidth * 0.38, child: Center(child: preview)),
                      Expanded(child: Padding(padding: const EdgeInsets.only(top: 8), child: panel)),
                    ]);
                  }
                  return Column(children: [
                    SizedBox(height: box.maxHeight * 0.38, child: preview),
                    Expanded(child: panel),
                  ]);
                }),
        ),
      ),
    );
  }
}
