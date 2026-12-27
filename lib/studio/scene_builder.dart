import '../l10n/app_locale.dart';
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
import 'picker.dart';
import '../l10n/strings.dart';

/// Build a simple scene: pick a background, add pictures from the vocabulary,
/// drag them, make them bigger or smaller, undo. Saved automatically.
class SceneBuilderScreen extends StatefulWidget {
  final ChildProfile child;
  final Creation? initial;
  const SceneBuilderScreen({super.key, required this.child, this.initial});

  @override
  State<SceneBuilderScreen> createState() => _SceneBuilderScreenState();
}

class _SceneBuilderScreenState extends State<SceneBuilderScreen> {
  late final CreationAutosaver _save = CreationAutosaver(widget.child, CreationKind.scene, initial: widget.initial)
    ..onChanged = () {
      if (mounted) setState(() {});
    };
  late String _bg = widget.initial?.data['bg'] as String? ?? 'meadow';
  late final List<SceneItem> _items = widget.initial == null ? [] : sceneItemsOf(widget.initial!.data);
  int? _selected;
  String _category = 'animals';
  final List<(String, List<SceneItem>)> _before = [];
  Size _canvas = const Size(360, 360);
  bool _finished = false;
  static const _base = 56.0;

  void _changed() => _save.changed(() => sceneData(_bg, _items));

  /// Remember the scene as it is, before changing it.
  void _keep() {
    _before.add((_bg, List.of(_items)));
    if (_before.length > 30) _before.removeAt(0);
  }

  void _undo() {
    if (_before.isEmpty) return;
    final last = _before.removeLast();
    setState(() {
      _bg = last.$1;
      _items
        ..clear()
        ..addAll(last.$2);
      _selected = null;
    });
    _changed();
  }

  @override
  void dispose() {
    _save.dispose();
    super.dispose();
  }

  void _add(String emoji) {
    _keep();
    setState(() {
      // new pictures land in different places, so they do not hide each other
      final n = _items.length;
      _items.add(SceneItem(emoji, 0.5 + 0.22 * ((n % 3) - 1), 0.62 + 0.16 * (((n ~/ 3) % 3) - 1), 1.4));
      _selected = _items.length - 1;
    });
    _changed();
  }

  void _scale(double f) {
    final i = _selected;
    if (i == null) return;
    _keep();
    setState(() => _items[i] = _items[i].copyWith(scale: (_items[i].scale * f).clamp(0.6, 3.5)));
    _changed();
  }

  void _delete() {
    if (_selected == null) return;
    _keep();
    setState(() {
      _items.removeAt(_selected!);
      _selected = null;
    });
    _changed();
  }

  Widget _board() => Padding(
        padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
        child: Container(
          key: const ValueKey('scene_board'),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(24),
            border: Border.all(color: Colors.white, width: 5),
          ),
          clipBehavior: Clip.antiAlias,
          child: LayoutBuilder(
            builder: (context, box) {
              _canvas = Size(box.maxWidth, box.maxHeight);
              return Stack(
                children: [
                  Positioned.fill(
                    child: GestureDetector(onTap: () => setState(() => _selected = null), child: SceneView(bg: _bg, items: const [])),
                  ),
                  for (var i = 0; i < _items.length; i++)
                    Positioned(
                      left: _items[i].x * box.maxWidth - _base * _items[i].scale / 2 - 6,
                      top: _items[i].y * box.maxHeight - _base * _items[i].scale / 2 - 6,
                      child: GestureDetector(
                        key: ValueKey('scene_item_$i'),
                        onTap: () => setState(() => _selected = i),
                        onPanStart: (_) {
                          _keep();
                          setState(() => _selected = i);
                        },
                        onPanUpdate: (d) {
                          setState(() {
                            _items[i] = _items[i].copyWith(
                              x: (_items[i].x + d.delta.dx / box.maxWidth).clamp(0.02, 0.98),
                              y: (_items[i].y + d.delta.dy / box.maxHeight).clamp(0.02, 0.98),
                            );
                          });
                        },
                        onPanEnd: (_) => _changed(),
                        child: Semantics(
                          label: loc('عنصر في المشهد'),
                          child: Container(
                            padding: const EdgeInsets.all(3),
                            decoration: BoxDecoration(
                              color: _selected == i ? Colors.white.withValues(alpha: 0.45) : null,
                              border: Border.all(color: _selected == i ? RC.pinkDeep : Colors.transparent, width: 3),
                              borderRadius: BorderRadius.circular(16),
                            ),
                            child: Appear(distance: 24, child: WordPicture(_items[i].emoji, size: _base * _items[i].scale)),
                          ),
                        ),
                      ),
                    ),
                  if (_items.isEmpty)
                    Center(
                      child: Container(
                        margin: const EdgeInsets.all(16),
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                        decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.9), borderRadius: BorderRadius.circular(20)),
                        child: Text(loc('اختر صورة لتضعها في مشهدك'),
                            textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: RC.ink)),
                      ),
                    ),
                ],
              );
            },
          ),
        ),
      );

  Widget _places({double height = 76}) => SizedBox(
        height: height,
        child: ListView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 6),
          children: [
            for (final key in kSceneBackgrounds.keys)
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                child: FocusableTap(
                  key: ValueKey('place_$key'),
                  radius: 16,
                  semanticLabel: sceneName(key),
                  onTap: () {
                    _keep();
                    setState(() => _bg = key);
                    sayInStudio(sceneName(key));
                    _changed();
                  },
                  child: ExcludeSemantics(
                    child: Container(
                      width: height + 8,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: _bg == key ? RC.pinkDeep : Colors.white, width: _bg == key ? 4 : 2),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(fit: StackFit.expand, children: [
                        SceneView(bg: key, items: const []),
                        Align(
                          alignment: Alignment.bottomCenter,
                          child: Container(
                            width: double.infinity,
                            height: 24,
                            color: Colors.black54,
                            child: FittedBox(
                              fit: BoxFit.scaleDown,
                              child: Text(sceneName(key), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 15)),
                            ),
                          ),
                        ),
                      ]),
                    ),
                  ),
                ),
              ),
          ],
        ),
      );

  Widget _toolbar({bool compact = false}) {
    Widget tool(IconData icon, String tip, Color color, VoidCallback? onTap) => IconButton(
          iconSize: compact ? 24 : 30,
          tooltip: tip,
          style: IconButton.styleFrom(minimumSize: Size.square(compact ? 44 : 52), backgroundColor: color.withValues(alpha: 0.16), foregroundColor: color, disabledForegroundColor: Colors.black26),
          onPressed: onTap,
          icon: Icon(icon),
        );
    final on = _selected != null;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Wrap(
        spacing: 4,
        runSpacing: 4,
        alignment: WrapAlignment.center,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          tool(Icons.zoom_in_rounded, loc('تكبير'), const Color(0xFF2E9E5B), on ? () => _scale(1.25) : null),
          tool(Icons.zoom_out_rounded, loc('تصغير'), const Color(0xFF2E9E5B), on ? () => _scale(0.8) : null),
          tool(Icons.delete_outline_rounded, loc('حذف العنصر المحدد'), const Color(0xFFC62828), on ? _delete : null),
          tool(Icons.undo_rounded, tr2('تراجع', 'Undo'), const Color(0xFF1565C0), _before.isEmpty ? null : _undo),
          StudioButton(icon: Icons.check_rounded, label: loc('خلصت'), color: const Color(0xFF2E9E5B), onPressed: _items.isEmpty ? null : () => setState(() => _finished = true)),
        ],
      ),
    );
  }

  Widget _panel(List<Widget> children) => Container(
        margin: const EdgeInsets.fromLTRB(8, 0, 8, 8),
        padding: const EdgeInsets.symmetric(vertical: 6),
        decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.94), borderRadius: BorderRadius.circular(24)),
        child: Column(mainAxisSize: MainAxisSize.min, children: children),
      );

  @override
  Widget build(BuildContext context) {
    final pool = picturesOf(_category, arabic: AppLocale.instance.isArabic);
    Widget categories() => CategoryRow(selected: _category, friends: true, onSelected: (c) => setState(() => _category = c));
    return Scaffold(
      appBar: studioBar(loc('ابنِ مشهدك'), actions: [
        if (_save.tooLarge || _save.saved)
          Padding(
            padding: const EdgeInsetsDirectional.only(end: 12),
            child: Center(
              child: _save.tooLarge
                  ? Text(loc('المشهد كبير جداً للحفظ'), style: const TextStyle(color: RC.ink, fontSize: 12))
                  : Icon(Icons.cloud_done_rounded, color: RC.good, semanticLabel: loc('تم الحفظ ✓')),
            ),
          ),
      ]),
      body: StudioBackdrop(
        child: SafeArea(
          child: _finished
              ? StudioFinished(
                  aspect: _canvas.isEmpty ? 1 : _canvas.width / _canvas.height,
                  picture: FittedBox(
                    child: SizedBox(width: _canvas.width, height: _canvas.height, child: SceneView(bg: _bg, items: _items, baseSize: _base)),
                  ),
                  title: tr2('مشهدك جميل!', 'What a lovely scene!'),
                  actions: [
                    StudioButton(icon: Icons.edit_rounded, label: tr2('أكمّل', 'Keep going'), onPressed: () => setState(() => _finished = false)),
                    StudioButton(
                      icon: Icons.add_rounded,
                      label: tr2('مشهد جديد', 'New scene'),
                      color: const Color(0xFFE5397B),
                      onPressed: () => Navigator.pushReplacement(context, MaterialPageRoute<void>(builder: (_) => SceneBuilderScreen(child: widget.child))),
                    ),
                  ],
                )
              : LayoutBuilder(builder: (context, box) {
                  final wide = box.maxWidth > box.maxHeight * 1.1;
                  if (wide) {
                    final side = (box.maxWidth * 0.36).clamp(250.0, 380.0).toDouble();
                    return Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                      Expanded(child: _board()),
                      SizedBox(
                        width: side,
                        child: SingleChildScrollView(
                          padding: const EdgeInsets.only(top: 8),
                          child: _panel([
                            _toolbar(compact: box.maxHeight < 420),
                            _places(height: box.maxHeight < 420 ? 54 : 76),
                            categories(),
                            Wrap(spacing: 6, runSpacing: 6, alignment: WrapAlignment.center, children: [
                              for (final p in pool) PictureButton(emoji: p.$1, name: p.$2, size: box.maxHeight < 420 ? 58 : 68, onTap: () => _add(p.$1)),
                            ]),
                          ]),
                        ),
                      ),
                    ]);
                  }
                  final tile = box.maxHeight < 560 ? 64.0 : 80.0;
                  return Column(
                    children: [
                      Expanded(child: _board()),
                      _panel([
                        _toolbar(),
                        _places(),
                        categories(),
                        SizedBox(
                          height: tile + 8,
                          child: ListView(
                            scrollDirection: Axis.horizontal,
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                            children: [
                              for (final p in pool)
                                Padding(padding: const EdgeInsets.symmetric(horizontal: 3), child: PictureButton(emoji: p.$1, name: p.$2, size: tile, onTap: () => _add(p.$1))),
                            ],
                          ),
                        ),
                      ]),
                    ],
                  );
                }),
        ),
      ),
    );
  }
}
